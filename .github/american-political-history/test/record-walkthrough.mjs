import assert from 'node:assert/strict';
import {readFile, mkdir, copyFile} from 'node:fs/promises';
import {createRequire} from 'node:module';

const require = createRequire(new URL('../.wcag/package.json',import.meta.url));
const {chromium} = require('playwright');
const logPath = process.argv[2] || 'dist/codex-review.jsonl';
const calls = (await readFile(logPath,'utf8')).split(/\r?\n/).filter(Boolean).map(row => JSON.parse(row))
  .filter(event => event.type === 'item.completed' && event.item?.type === 'mcp_tool_call'
    && event.item.server === 'american_political_history' && event.item.status === 'completed')
  .map(event => event.item);

function returned(tool, test = () => true) {
  const row = calls.find(call => call.tool === tool && test(call.arguments));
  const data = row?.result?.structured_content;
  assert(data && !row.error,'Missing verified Codex result for ' + tool);
  return data;
}
const partyResults = returned('search',args => args.query.includes('Mississippi Freedom'));
const sourceResults = returned('search',args => args.query.includes('Lose the South'));
const party = returned('fetch',args => args.id === partyResults.results[0].id);
const article = returned('fetch',args => args.id === sourceResults.results.find(item => item.id === 'source:S01').id);
const maine = returned('get_presidential_election',args => args.year === 2020 && args.stateCode === 'ME').states[0];
const ms = returned('compare_presidential_elections',args => args.earlierYear === 1960 && args.stateCode === 'MS').states[0];
const senate = returned('get_senate_2026',args => args.stateCode === 'AK');
const ak = senate.contests[0];

const frames = [
  {step:'Read-only research in Codex', title:'American Political History',
   lead:'Five examples from a recorded Codex run against the public Atlas MCP endpoint.',
   lines:['Search parties and source records','Read electoral allocations and compare years','Interpret a dated election report'],
   link:'americanpoliticalhistory.org'},
  {step:'Search and read a party record', title:'What was the Mississippi Freedom Democratic Party?',
   lead:'Codex searched the directory and opened the matching profile.',
   lines:[party.title, party.metadata.period, party.metadata.sources[0].title], link:party.url},
  {step:'Read presidential electoral votes', title:'How did Maine split its 2020 electoral votes?',
   lead:'The Atlas returned both recipients of the state’s ' + maine.total + ' electoral votes.',
   lines:maine.allocations.map(row => row.candidate + ' · ' + row.votes + ' electoral votes'), link:maine.url},
  {step:'Compare two presidential elections', title:'Who received Mississippi’s electoral votes in 1960 and 1964?',
   lead:'The two allocations come from their respective election records.',
   lines:['1960 · ' + ms.earlier.allocations[0].candidate + ' · ' + ms.earlier.total + ' electoral votes',
     '1964 · ' + ms.later.allocations[0].candidate + ' · ' + ms.later.total + ' electoral votes'],
   link:'americanpoliticalhistory.org/atlas/states/MS.html'},
  {step:'Read the dated 2026 Senate snapshot', title:'What did the Atlas report for Alaska?',
   lead:'Snapshot date ' + senate.asOfDate + '. The archive distinguishes a race call from certification.',
   lines:[ak.candidate + ' · AP race-call status: ' + ak.status,
     'Vote tally · ' + ak.voteTotals.status + ' ' + ak.voteTotals.round + ' count'],
   link:ak.url},
  {step:'Locate and cite a publication', title:'Where can I find the study on Southern Democratic decline?',
   lead:'Codex found the work in the Source Library and fetched its citation.',
   lines:[article.title,'Ilyana Kuziemko and Ebonya Washington · ' + article.metadata.date,
     'The record links to the original publication.'], link:article.url}
];

const browser = await chromium.launch({executablePath:process.env.WCAG_BROWSER || undefined,args:['--mute-audio']});
let recording;
try {
  await mkdir('dist/recordings',{recursive:true});
  const context = await browser.newContext({viewport:{width:900,height:506},
    recordVideo:{dir:'dist/recordings',size:{width:900,height:506}}});
  const page = await context.newPage();
  await page.setContent(`<!doctype html><html lang="en"><title>Atlas walkthrough</title><style>
    *{box-sizing:border-box}body{margin:0;background:#102c50;color:#fff7e8;font:19px/1.4 system-ui,sans-serif}
    main{height:506px;padding:32px 49px;border-top:6px solid #b82f46;display:flex;flex-direction:column}
    #tag{color:#ffdda0;letter-spacing:.08em;font-size:14px;font-weight:680;margin:0 0 16px;text-transform:uppercase}
    h1{font:bold 42px/1.12 Georgia,serif;margin:0 0 12px;color:#fff8e8}
    #lead{color:#eaf0f8;margin:0 0 16px}
    ul{padding:16px 22px 16px 41px;margin:0;background:#f8f0df;color:#182f44;border-left:5px solid #d8b577;border-radius:3px;font-size:19px}
    #source{color:#ffdda0;margin-top:auto;padding-top:12px;font:14px/1.4 system-ui,sans-serif;overflow-wrap:anywhere}
    </style><main><p id="tag"></p><h1></h1><p id="lead"></p><ul></ul><p id="source"></p></main></html>`);
  for (const [i, frame] of frames.entries()) {
    await page.evaluate(({step,title,lead,lines,link}) => {
      for (const [selector,text] of [['#tag',step],['h1',title],['#lead',lead],['#source',link.replace(/^https:\/\//,'')]]) {
        document.querySelector(selector).textContent = text;
      }
      document.querySelector('ul').replaceChildren(...lines.map(line => {
        const li = document.createElement('li');
        li.textContent = line;
        return li;
      }));
    },frame);
    assert(await page.evaluate(() => document.querySelector('#source').getBoundingClientRect().bottom <= innerHeight),'Cropped frame ' + i);
    if (i === 2) await page.screenshot({path:'dist/recordings/sample.png'});
    await new Promise(resolve => setTimeout(resolve,i === 0 ? 4500 : 5300));
  }
  recording = page.video();
  await context.close();
  await mkdir('review',{recursive:true});
  await copyFile(await recording.path(),'review/atlas-walkthrough.webm');
  console.log('Recorded ' + frames.length + ' cards using verified Codex tool results.');
} finally {
  await browser.close();
}
