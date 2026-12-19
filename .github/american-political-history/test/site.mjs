import assert from 'node:assert/strict';
import {Readable} from 'node:stream';
import {createServer} from 'node:http';
import {createRequire} from 'node:module';
import worker from '../dist/worker.mjs';

const require = createRequire(new URL('../.wcag/package.json',import.meta.url));
const {chromium} = require('playwright');
const parse = require('parse5').parse;
const server = createServer(async (req,res) => {
  const response = await worker.fetch(new Request('http://' + req.headers.host + req.url));
  res.writeHead(response.status,Object.fromEntries(response.headers));
  return response.body ? Readable.fromWeb(response.body).pipe(res) : res.end();
});
await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
const base = 'http://127.0.0.1:' + server.address().port;
let browser;
try {
  const pages = ['/','/install.html','/examples.html','/support.html','/privacy.html','/terms.html','/review.html'];
  const sitemap = await (await fetch(base + '/sitemap.xml')).text();
  for (const route of pages) {
    const doc = parse(await (await fetch(base + route)).text());
    const links = [];
    let h1s = 0;
    function inspect(element) {
      if (element.tagName === 'h1') h1s++;
      const href = element.attrs?.find(attr => attr.name === 'href')?.value;
      if (element.tagName === 'a' && href?.startsWith('/')) links.push(href);
      for (const child of element.childNodes || []) inspect(child);
    }
    inspect(doc);
    assert.equal(h1s,1,route);
    assert(sitemap.includes('workers.dev' + route + '</loc>'),route + ' absent from sitemap');
    for (const link of links) assert.equal((await fetch(base + link,{method:'HEAD'})).status,200,link);
  }

  browser = await chromium.launch({executablePath:process.env.WCAG_BROWSER || undefined,args:['--mute-audio']});
  for (const width of [1366,320]) {
    const context = await browser.newContext({viewport:{width,height:780},javaScriptEnabled:false,hasTouch:width === 320,
      serviceWorkers:'block',reducedMotion:'reduce'});
    await context.route('**/*',route => route.request().url().startsWith(base + '/') ? route.continue() : route.abort());
    const page = await context.newPage();
    await page.goto(base + '/');
    await page.keyboard.press('Tab');
    assert.equal(await page.locator('.skip').evaluate(el => el === document.activeElement),true);
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('main').evaluate(el => el === document.activeElement),true);
    await page.getByRole('link',{name:'Install the plugin',exact:true}).press('Enter');
    await page.getByRole('heading',{name:'Install American Political History',exact:true}).waitFor();
    const download = page.waitForEvent('download');
    await page.getByRole('link',{name:/Download American Political History/}).press('Enter');
    assert.match((await download).suggestedFilename(),/^american-political-history-\d+\.\d+\.\d+\.zip$/);
    await page.getByRole('link',{name:'Examples',exact:true}).press('Enter');
    await page.getByRole('heading',{name:'Research examples',exact:true}).waitFor();
    assert.equal(await page.getByRole('table').count(),3);
    for (const route of pages) {
      await page.goto(base + route);
      const result = await page.evaluate(() => {
        const original = [...document.querySelectorAll('body *:not(script)')].map(el => [el,parseFloat(getComputedStyle(el).fontSize)]);
        for (const [el, size] of original) el.style.setProperty('font-size',2 * size + 'px');
        for (const [el] of original) {
          el.style.setProperty('line-height','1.5');
          el.style.setProperty('letter-spacing','.12em');
          el.style.setProperty('word-spacing','.16em');
          if (el.localName === 'p') el.style.setProperty('margin-bottom','2em');
        }
        const subject = document.querySelector('main h1');
        return {over:document.documentElement.scrollWidth-innerWidth,size:parseFloat(getComputedStyle(subject).fontSize)};
      });
      assert(result.size > 50,route + ' enlarged text');
      assert(result.over <= 1,route + ' overflow with enlarged text at ' + width + ' pixels');
    }
    await context.close();
  }
  console.log('Verified all site links, keyboard travel, download, script-disabled reading and enlarged text at two widths.');
} finally {
  await browser?.close();
  server.closeAllConnections();
  server.close();
}
