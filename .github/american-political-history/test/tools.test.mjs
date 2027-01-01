import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createServer} from 'node:http';
import {Readable} from 'node:stream';
import {unzipSync} from 'fflate';
import {Client, StreamableHTTPClientTransport} from '@modelcontextprotocol/client';
import worker from '../dist/worker.mjs';
import manifest from '../package/plugin.json' with {type:'json'};

const atlas = 'https://americanpoliticalhistory.com/';
const listing = manifest.extensions['com.openai'].interface;

async function start() {
  const configured = process.env.APH_TEST_URL;
  if (configured) {
    assert.equal(configured,new URL(listing.websiteURL).origin,'Only test the named public plugin');
    return {origin:configured,close(){}};
  }
  const server = createServer(async (req,res) => {
    try {
      const options = {method:req.method, headers:req.headers};
      if (!['GET','HEAD'].includes(req.method)) {
        options.body = Readable.toWeb(req);
        options.duplex = 'half';
      }
      const response = await worker.fetch(new Request('http://' + req.headers.host + req.url,options));
      res.writeHead(response.status,Object.fromEntries(response.headers));
      if (response.body) Readable.fromWeb(response.body).pipe(res);
      else res.end();
    } catch (error) {
      res.writeHead(500).end(String(error.message));
    }
  });
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  return {origin:'http://127.0.0.1:' + server.address().port,close(){server.closeAllConnections();server.close();}};
}

const legacyHeaders = {'Content-Type':'application/json','Accept':'application/json, text/event-stream'};
async function legacy(origin,method,params, version) {
  const headers = {...legacyHeaders};
  if (version) headers['MCP-Protocol-Version'] = version;
  const response = await fetch(origin + '/mcp', {
    method:'POST', headers, body:JSON.stringify({jsonrpc:'2.0',id:14,method,params})
  });
  assert(response.ok,'Legacy response status ' + response.status);
  const content = await response.text();
  if (response.headers.get('content-type').includes('application/json')) return JSON.parse(content);
  const message = content.split('\n').find(line => line.startsWith('data: '));
  assert(message,'Missing SSE data');
  return JSON.parse(message.slice(6));
}

test('public plugin tools and transport', async t => {
  const {origin,close} = await start();
  const client = new Client({name:'atlas-release-check',version:'1.0.0'});
  try {
    await client.connect(new StreamableHTTPClientTransport(new URL(origin + '/mcp')));
    const {tools} = await client.listTools();
    assert.equal(tools.length,5);
    for (const tool of tools) {
      assert(tool.description && tool.title && tool.inputSchema && tool.outputSchema);
      assert.equal(tool.annotations.readOnlyHint,true);
      assert.equal(tool.annotations.destructiveHint,false);
      assert.equal(tool.annotations.openWorldHint,false);
      assert.deepEqual(tool._meta.securitySchemes,[{type:'noauth'}]);
    }
    async function call(name, args = {}) {
      const result = await client.callTool({name,arguments:args});
      assert.equal(result.isError,undefined,name + ': ' + JSON.stringify(result.content).slice(0,350));
      assert.deepEqual(result.structuredContent,JSON.parse(result.content[0].text));
      return result.structuredContent;
    }
    await t.test('party and evidence discovery', async () => {
      const found = await call('search',{query:'Mississippi Freedom Democratic Party'});
      assert.equal(found.results[0].id,'party:aph-mississippi-freedom-democratic-party-mfdp');
      const party = await call('fetch',{id:found.results[0].id});
      assert.match(party.text,/Freedom|delegation/i);
      assert(party.metadata.sources.length >= 3);
      assert(party.metadata.sources.every(source => source.url.startsWith(atlas + 'atlas/sources/')));
      const connection = party.metadata.connections.find(record => record.id === 'party:aph-freedom-now-party');
      assert.equal(connection.kind, 'Historical comparison');
      assert.match(connection.explanation, /Michigan.*Mississippi/);
      assert(connection.citations.every(url => url.startsWith(atlas + 'atlas/sources/')));
      assert(party.metadata.images.some(image => /Fannie Lou Hamer/.test(image.alt) && image.credit && image.rights));
    });
    await t.test('local tickets, archival credits and connections across directory pages', async () => {
      const records = [
        ['aph-socialist-party-of-berkeley', 'socialist-party-of-chicago', 'John A. Wilson'],
        ['aph-socialist-party-of-chicago', 'socialist-party-of-davenport', 'William E. Rodriguez'],
        ['aph-socialist-party-of-davenport', 'socialist-party-of-berkeley', 'George J. Peck'],
        ['aph-progressive-party-of-new-york', 'progressive-party-of-indiana', 'Oscar S. Straus'],
        ['aph-progressive-party-of-indiana', 'progressive-party-of-louisiana', 'Albert J. Beveridge'],
        ['aph-progressive-party-of-washington', 'progressive-party-of-new-york', 'James Wesley Bryan'],
        ['aph-progressive-party-of-louisiana', 'progressive-party-of-washington', 'Whitmell Pugh Martin'],
        ['aph-peoples-party-of-minnesota', 'independent-party-of-north-dakota', 'Sidney M. Owen'],
        ['aph-independent-party-of-north-dakota', 'peoples-party-of-minnesota', 'Eli C. D. Shortridge'],
        ['aph-peoples-party-of-iowa', 'peoples-party-of-virginia', 'A. J. Westfall'],
        ['aph-peoples-party-of-virginia', 'peoples-party-of-iowa', 'Edmund R. Cocke'],
        ['aph-peoples-party-of-oklahoma-territory', 'peoples-party-of-louisiana', 'James Yancy Callahan'],
        ['aph-peoples-party-of-mississippi', 'peoples-party-of-virginia', 'Frank Burkitt'],
        ['aph-peoples-party-of-louisiana', 'peoples-party-of-mississippi', 'Hardy L. Brian'],
        ['aph-social-democratic-party-of-milwaukee', 'milwaukee-fusion-ticket', 'Emil Seidel'],
        ['aph-socialist-party-of-bridgeport', 'socialist-party-of-reading', 'Jasper McLevy'],
        ['aph-socialist-party-of-washington', 'farmer-labor-party-of-washington', 'Anna Maley'],
        ['aph-independent-party-of-south-dakota', 'farmer-labor-party-of-south-dakota', 'James H. Kyle'],
        ['aph-farmer-labor-party-of-sheridan-county', 'farmer-labor-party-of-colorado', 'Clair Stoner'],
        ['aph-peoples-party-of-kansas', 'union-labor-party', 'William A. Peffer'],
        ['aph-peoples-independent-party-of-nebraska', 'independent-party-of-south-dakota', 'Omer Kem'],
        ['aph-peoples-party-of-colorado', 'silver-republican-party-of-idaho', 'Davis Hanson Waite'],
        ['aph-peoples-party-of-georgia', 'peoples-party-or-populist-party', 'Tom Watson'],
        ['aph-peoples-party-of-texas', 'greenback-independent-and-greenback-labor-party', 'Thomas Nugent'],
        ['aph-peoples-party-of-kansas', 'peoples-independent-party-of-nebraska', 'William A. Peffer'],
        ['aph-peoples-party-of-texas', 'peoples-party-of-georgia', 'Thomas Nugent'],
        ['aph-liberal-republican-party-of-missouri', 'liberal-republican-party', 'B. Gratz Brown'],
        ['aph-municipal-ownership-league-of-new-york-city', 'independence-party-and-hearsts-independence-league', 'William Randolph Hearst'],
        ['aph-progressive-party-of-california', 'progressive-party-of-1912-or-bull-moose-party', 'Hiram Johnson'],
        ['aph-womens-ticket-of-umatilla', 'national-woman-s-party', 'Laura Starcher'],
        ['aph-womens-ticket-of-jackson', 'equal-rights-and-national-equal-rights-presidential-tickets', 'Grace Miller'],
        ['aph-womens-ticket-of-umatilla', 'womens-ticket-of-jackson', 'Laura Starcher'],
        ['aph-municipal-ownership-league-of-new-york-city', 'municipal-ownership-party-of-seattle', 'William Randolph Hearst'],
        ['aph-greenback-party-of-maine', 'greenback-independent-and-greenback-labor-party', 'Solon Chase'],
        ['aph-greenback-party-of-iowa', 'peoples-party-or-populist-party', 'Edward Hooker Gillette'],
        ['aph-greenback-party-of-texas', 'peoples-party-of-texas', 'William Harrison Hamman'],
        ['aph-peoples-party-of-milwaukee', 'social-democratic-party-of-milwaukee', 'Henry Smith'],
        ['aph-united-labor-party-of-chicago', 'united-labor-party-and-the-henry-george-coalition', 'Robert Nelson'],
        ['aph-greenback-party-of-maine', 'greenback-party-of-iowa', 'Solon Chase'],
        ['aph-greenback-party-of-iowa', 'greenback-party-of-texas', 'Edward Hooker Gillette'],
        ['aph-peoples-party-of-milwaukee', 'united-labor-party-of-chicago', 'Henry Smith'],
        ['aph-liberty-party-of-chicago', 'liberty-party', 'Philo Carpenter'],
        ['aph-barnburner-democrats-of-new-york', 'democratic-party-institutional-origins', 'John Van Buren'],
        ['aph-free-soil-party-of-massachusetts', 'free-soil-party', 'Charles Sumner'],
        ['aph-free-soil-party-of-ohio', 'anti-nebraska-coalitions-of-1854', 'Norton Strange Townshend'],
        ['aph-free-soil-party-of-wisconsin', 'republican-party-institutional-origins', 'Charles Durkee'],
        ['aph-barnburner-democrats-of-new-york', 'free-soil-party-of-massachusetts', 'John Van Buren'],
        ['aph-liberty-party-of-chicago', 'free-soil-party-of-ohio', 'Philo Carpenter'],
        ['aph-free-soil-party-of-massachusetts', 'free-soil-party-of-ohio', 'Charles Sumner'],
        ['aph-social-democratic-party-of-haverhill', 'socialist-labor-party', 'John C. Chase'],
        ['aph-socialist-party-of-minneapolis', 'social-democratic-party-of-milwaukee', 'Thomas Van Lear'],
        ['aph-socialist-party-of-los-angeles', 'good-government-organization-of-los-angeles', 'Job Harriman'],
        ['aph-socialist-party-of-new-york-city', 'socialist-party-of-schenectady', 'Morris Hillquit'],
        ['aph-socialist-party-of-texas', 'socialist-party-of-oklahoma', 'Reddin Andrews'],
        ['aph-socialist-party-of-minneapolis', 'socialist-party-of-new-york-city', 'Thomas Van Lear'],
        ['aph-social-democratic-party-of-haverhill', 'socialist-party-of-los-angeles', 'John C. Chase'],
        ['aph-socialist-party-of-texas', 'socialist-party-of-los-angeles', 'Reddin Andrews'],
        ['aph-peoples-party-of-washington', 'peoples-party-or-populist-party', 'John Rankin Rogers'],
        ['aph-peoples-party-of-oregon', 'peoples-party-or-populist-party', 'Nathan Pierce'],
        ['aph-peoples-party-of-idaho', 'silver-republican-party-of-idaho', 'James Gunn'],
        ['aph-peoples-party-of-montana', 'peoples-party-of-colorado', 'Ella Knowles'],
        ['aph-peoples-party-of-seattle', 'workingmens-party-of-california', 'William H. Shoudy'],
        ['aph-peoples-party-of-seattle', 'peoples-party-of-washington', 'William H. Shoudy'],
        ['aph-womens-ticket-of-oskaloosa', 'womens-ticket-of-umatilla', 'Mary D. Lowman'],
        ['aph-womens-ticket-of-kanab', 'womens-ticket-of-jackson', 'Mary Elizabeth Woolley Chamberlain'],
        ['aph-womens-ticket-of-yoncalla', 'womens-ticket-of-umatilla', 'Mary Goodell Burt'],
        ['aph-progressive-party-of-illinois', 'progressive-party-of-1912-or-bull-moose-party', 'Margaret Dreier Robins'],
        ['aph-washington-party-of-pennsylvania', 'keystone-party-of-pennsylvania', 'Willis J. Hulings'],
        ['aph-working-mens-party-of-philadelphia', 'workingmen-s-parties-of-the-1820s-and-1830s', 'George W. Jones'],
        ['aph-working-mens-party-of-new-york-city', 'working-mens-party-of-philadelphia', 'Ebenezer Ford'],
        ['aph-anti-masonic-party-of-new-york', 'anti-masonic-party', 'Solomon Southwick'],
        ['aph-anti-masonic-party-of-vermont', 'anti-masonic-party-of-new-york', 'Aaron Leland'],
        ['aph-anti-masonic-party-of-pennsylvania', 'anti-masonic-party', 'Henry A. Muhlenberg'],
        ['aph-working-mens-party-of-new-york-city', 'workingmen-s-parties-of-the-1820s-and-1830s', 'Ebenezer Ford'],
        ['aph-working-mens-party-of-new-york-city', 'anti-masonic-party-of-new-york', 'Ebenezer Ford'],
        ['aph-anti-masonic-party-of-pennsylvania', 'working-mens-party-of-philadelphia', 'Henry A. Muhlenberg'],
        ['aph-anti-masonic-party-of-pennsylvania', 'anti-masonic-party-of-vermont', 'Henry A. Muhlenberg'],
        ['aph-anti-masonic-party-of-vermont', 'anti-masonic-party', 'Aaron Leland'],
        ['aph-anti-masonic-party-of-new-york', 'whig-party', 'Solomon Southwick'],
        ['aph-anti-masonic-party-of-vermont', 'whig-party', 'Aaron Leland'],
        ['aph-womens-ticket-of-oskaloosa', 'womens-ticket-of-kanab', 'Mary D. Lowman'],
        ['aph-womens-ticket-of-yoncalla', 'womens-ticket-of-oskaloosa', 'Mary Goodell Burt'],
        ['aph-womens-ticket-of-yoncalla', 'womens-ticket-of-jackson', 'Mary Goodell Burt'],
        ['aph-progressive-party-of-illinois', 'washington-party-of-pennsylvania', 'Margaret Dreier Robins'],
        ['aph-washington-party-of-pennsylvania', 'progressive-party-of-1912-or-bull-moose-party', 'Willis J. Hulings'],
        ['aph-progressive-party-of-illinois', 'progressive-party-of-california', 'Margaret Dreier Robins'],
        ['aph-peoples-party-of-idaho', 'peoples-party-of-washington', 'James Gunn'],
        ['aph-peoples-party-of-oregon', 'peoples-party-of-idaho', 'Nathan Pierce'],
        ['aph-peoples-party-of-oregon', 'peoples-party-of-washington', 'Nathan Pierce'],
        ['aph-peoples-party-of-montana', 'peoples-party-of-idaho', 'Ella Knowles'],
      ];
      for (const [id, other, candidate] of records) {
        const party = await call('fetch',{id:'party:' + id});
        assert(party.text.includes(candidate), id);
        assert(party.metadata.sources.length >= 6, id);
        assert(party.metadata.images.length >= 2 && party.metadata.images.every(img=>img.alt && img.credit && img.rights),id);
        const link = party.metadata.connections.find(c=>c.id==='party:aph-'+other);
        assert(link && link.citations.length >= 2 && link.explanation, id);
      }
    });
    await t.test('People’s Party names resolve by jurisdiction with their own primary evidence', async () => {
      for (const [place, evidence, detail] of [
        ['Washington', 'WA_POP_DESKS', /Turner at 70/],
        ['Oregon', 'OR_POP_BALLOT', /Precinct No\. 1/],
        ['Idaho', 'ID_POP_DESKS', /desk 10/],
        ['Montana', 'MT_POP_GUARD', /erroneous report/],
        ['Seattle', 'WA_SEA_PP_STREET', /dock/],
      ]) {
        const id = 'party:aph-peoples-party-of-' + place.toLowerCase();
        const search = await call('search', {query: 'People’s Party of ' + place});
        assert.equal(search.results[0].id, id);
        const record = await call('fetch', {id});
        const source = atlas + 'atlas/sources/LOCAL_' + evidence + '.html';
        const item = record.metadata.images.find(image => image.sourceUrl === source);
        assert(item && item.credit && item.rights && item.caption, place);
        assert.match(item.alt, detail);
        assert(record.metadata.sources.some(ref => ref.url === source), place);
      }
    });
    await t.test('sitting presidents, vice presidents and vacancies by year', async () => {
      const found = await call('search',{query:'President and vice president in 1974'});
      assert.equal(found.results[0].id,'year:1974');
      const year = await call('fetch',{id:found.results[0].id});
      assert.equal(year.url,atlas + 'atlas/years/1974.html#officeholders');
      assert.match(year.text,/Richard Nixon.*Gerald R\. Ford from August 1974/);
      assert.match(year.text,/Vice president: Gerald R\. Ford; Vacant from August 1974; Nelson A\. Rockefeller from December 1974/);
      assert.deepEqual(year.metadata.sources.map(source=>source.id), [
        'OFFICE_PRESIDENTS', 'OFFICE_VICE_PRESIDENTS', 'OFFICE_PRESIDENT_PARTIES',
        'OFFICE_STATE', 'OFFICE_TREASURY', 'OFFICE_AG', 'OFFICE_DEFENSE'
      ]);
      assert.match(year.text, /Secretary of State: Henry Kissinger \(Republican\)/);
      const cabinet = await call('search',{query:'Secretary of War 1789'});
      assert.equal(cabinet.results[0].id,'year:1789');
      const founding = await call('fetch',{id:'year:1789'});
      assert.match(founding.text, /Henry Knox \(Federalist\)/);
      assert.match(founding.text, /John Jay \(Federalist, Interim\)/);
      const current = await call('fetch',{id:'year:2026'});
      assert.match(current.text,/Pam Bondi.*Todd Blanche/);
      assert.match(current.text,/JD Vance \(Republican\)/);
      const tyler = (await call('fetch',{id:'year:1816'})).metadata.congressionalEvents.find(e=>e.name==='John Tyler');
      assert.equal(tyler.before,'John Clopton');
      assert(tyler.citations.includes(atlas+'atlas/sources/EAR_NNV_65123.html'));
      const challenge = (await call('fetch',{id:'year:1814'})).metadata.congressionalEvents.find(e=>e.kind==='contest'&&e.state==='New York');
      assert.equal(challenge.before,'John M. Bowers');
      assert.equal(challenge.name,'Isaac Williams Jr.');
      assert(challenge.citations.some(s=>s.includes('NEXT_PRECEDENT_1_876')));
      const alignments = (await call('fetch',{id:'year:1873'})).metadata.congressionalEvents.filter(e=>e.kind==='alignment');
      assert(alignments.some(e=>e.name==='Reuben E. Fenton'&&e.from==='Republican'&&e.to==='Liberal Republican'));
      const disputed = (await call('fetch',{id:'year:1868'})).metadata.congressionalEvents.find(e=>e.name==='John Willis Menard');
      assert.equal(disputed.kind,'dispute');
      assert.match(disputed.note,/seat empty/);
      assert(disputed.citations.length>=3);
      const mass = (await call('fetch',{id:'year:1851'})).metadata.congressionalEvents.filter(e=>e.state==='Massachusetts'&&e.chamber==='senate');
      assert(mass.some(e=>e.name==='Charles Sumner'&&e.to==='Free Soil'&&e.kind==='delayed'));
      assert(mass.some(e=>e.name==='Robert Rantoul Jr.'&&e.kind==='special'));
      const cook = (await call('fetch',{id:'year:1801'})).metadata.congressionalEvents.filter(e=>e.name==='Orchard Cook');
      assert.equal(cook.length,2);
      assert(cook.every(e=>e.kind==='ballot'&&e.citations.length>=3));
      const carolina = (await call('fetch',{id:'year:1850'})).metadata.congressionalEvents.filter(e=>e.state==='South Carolina'&&e.chamber==='senate');
      assert.deepEqual(carolina.map(e=>e.kind),['vacancy','appointment','vacancy','appointment','special']);
      assert(carolina.every(e=>e.citations.length>=3));
      const giddings = (await call('fetch',{id:'year:1842'})).metadata.congressionalEvents.filter(e=>e.name==='Joshua Reed Giddings');
      assert.deepEqual(giddings.map(e=>e.kind),['vacancy','special']);
      const war = (await call('fetch',{id:'year:1862'})).metadata.congressionalEvents;
      const missouri = war.filter(e=>e.state==='Missouri'&&e.chamber==='senate');
      assert.deepEqual(missouri.map(e=>e.kind),['expulsion','expulsion','appointment','appointment']);
      assert(missouri.every(e=>e.citations.length>=4));
      assert.deepEqual(war.filter(e=>e.state==='Louisiana'&&e.kind==='special'&&e.chamber==='house').map(e=>e.name),['Benjamin F. Flanders','Michael Hahn']);
      const kentucky = (await call('fetch',{id:'year:1834'})).metadata.congressionalEvents.filter(e=>e.name==='Robert P. Letcher');
      assert.deepEqual(kentucky.map(e=>e.kind),['ruling','special']);
      const early = async year => (await call('fetch',{id:'year:'+year})).metadata.congressionalEvents;
      const ma = (await early(1791)).filter(e=>e.state==='Massachusetts'&&e.chamber==='house');
      assert.equal(ma.filter(e=>e.name==='Phanuel Bishop'&&e.kind==='ballot').length,5);
      assert(ma.some(e=>e.name==='George Thacher'&&e.kind==='delayed'&&e.citations.length>=4));
      assert((await early(1794)).some(e=>e.name==='Kensey Johns'&&e.kind==='ruling'&&e.citations.length>=4));
      assert((await early(1795)).some(e=>e.kind==='alignment'&&e.name==='James Gunn'));
      assert.deepEqual((await early(1809)).filter(e=>e.state==='Massachusetts'&&e.chamber==='house').map(e=>e.kind),['revote','ruling','contest']);
      const scott = (await early(1817)).filter(e=>e.state==='Missouri'&&e.chamber==='house');
      assert.deepEqual(scott.map(e=>[e.kind,e.name]),[['vacancy','John Scott'],['special','John Scott']]);
      assert.equal(scott[1].date,'August 4, 1817');
      assert(scott[1].citations.length>=5);
      assert((await early(1829)).some(e=>e.kind==='alignment'&&e.name==='David Crockett'&&e.to==='Anti-Jacksonian'));
      assert((await early(1832)).some(e=>e.kind==='special'&&e.name==='John C. Calhoun'&&e.date==='December 12, 1832'));
      const iowa=(await early(1848)).filter(e=>e.chamber==='senate'&&e.state==='Iowa'&&e.kind==='delayed');
      assert.deepEqual(iowa.map(e=>e.name).sort(),['Augustus C. Dodge','George W. Jones']);
      assert(iowa.every(e=>e.date==='December 7, 1848'&&e.citations.length>=5));
      assert((await early(1835)).some(e=>e.name==='Hugh Lawson White'&&e.kind==='alignment'&&e.to==='Anti-Jacksonian'));
      assert((await early(1849)).some(e=>e.name==='Henry Hastings Sibley'&&e.kind==='ruling'));
      assert.deepEqual((await early(1856)).filter(e=>e.state==='Kansas'&&e.chamber==='house').map(e=>e.kind),['vacancy','special']);
      const winter=await early(1850);
      assert(winter.some(e=>e.name==='John Brisbin'&&e.to==='Democratic'&&e.note.includes('Danville')&&e.citations.some(c=>c.endsWith('/UNION_DANVILLE.html'))));
      assert(winter.some(e=>e.name==='John Bell'&&e.to==='Whig'&&e.state==='Ohio'));
      assert((await early(1853)).some(e=>e.name==='Davis Carpenter'&&e.date==='November 8, 1853'));
      assert.deepEqual((await early(1857)).filter(e=>e.name==='James Harlan').map(e=>e.kind),['vacancy','special']);
      assert((await early(1860)).some(e=>e.kind==='contest'&&e.name==='Samuel Gordon Daily'&&e.note.includes('Calhoun County')));
      const reconstruction = await early(1870);
      assert.deepEqual(reconstruction.filter(e=>e.name==='Benjamin F. Whittemore').map(e=>e.kind),['vacancy','special','ruling']);
      assert(reconstruction.some(e=>e.name==='Hiram R. Revels'&&e.note.includes('48 to 8')&&e.citations.some(c=>c.endsWith('/REBUILD_REVELS.html'))));
      assert((await early(1864)).some(e=>e.kind==='contest'&&e.before==='William Jayne'&&e.note.includes('Dakota Territory')));
      assert((await early(1867)).some(e=>e.name==='Edmund G. Ross'&&e.note.includes('68 votes')));
      assert.deepEqual((await early(1873)).filter(e=>e.state==='Oregon'&&e.kind==='special').map(e=>e.date),['October 13, 1873']);
      const switches = (await call('fetch',{id:'year:1856'})).metadata.congressionalEvents.filter(e=>e.kind==='switch');
      assert(switches.some(e=>e.name==='Hannibal Hamlin' && e.date==='June 12, 1856' && e.from==='Democratic' && e.to==='Republican'));
      assert(switches.some(e=>e.name==='Galusha A. Grow' && e.chamber==='house'));
      const wartime = (await call('fetch',{id:'year:1861'})).metadata.congressionalEvents;
      const virginiaSenate = wartime.filter(e=>e.state==='Virginia' && e.chamber==='senate');
      assert.deepEqual(virginiaSenate.map(e=>[e.kind,e.name]),[
        ['special','Waitman T. Willey'],['special','John S. Carlile'],
        ['expulsion','James M. Mason'],['expulsion','Robert M. T. Hunter']
      ]);
      const kiley = current.metadata.congressionalEvents.find(e=>e.name==='Kevin Kiley');
      assert(kiley.kind==='switch' && kiley.from==='Republican' && kiley.to==='Independent');
      assert(kiley.url.startsWith(atlas+'atlas/years/2026.html#event-'));
      assert(kiley.citations.every(link=>link.startsWith(atlas+'atlas/sources/')) && kiley.citations.length>=2);
      const georgia = (await call('fetch',{id:'year:2021'})).metadata.congressionalEvents
        .filter(e=>e.state==='Georgia'&&e.chamber==='senate');
      assert.equal(georgia.length,1);
      assert.match(georgia[0].interim[0],/Loeffler/);
      assert.equal(georgia[0].name,'Raphael Warnock');
      for (const group of current.metadata.officeholders.cabinet) {
        for (const {portrait, party} of group.members) {
          assert(party && portrait.credit && portrait.rights && portrait.src.startsWith(atlas+'assets/officeholders/'));
          assert(portrait.sourceUrl.startsWith('https://commons.wikimedia.org/wiki/File:'));
        }
      }
    });
    await t.test('source library and territorial results', async () => {
      const results = await call('search',{query:'Why Did the Democrats Lose the South?'});
      assert.equal(results.results[0].id,'source:S01');
      const source = await call('fetch',{id:'source:S01'});
      assert.match(source.text,/Ilyana Kuziemko and Ebonya Washington/);
      assert.match(source.metadata.originalUrl,/^https:\/\//);
      assert((await call('search',{query:'Puerto Rican Autonomist Party'})).results.some(item => item.id.startsWith('party:')));
      assert((await call('search',{query:'Santa Monicans for Renters’ Rights'})).results.some(item => item.title.includes('Santa Monicans')));
    });
    await t.test('Maine split and early election boundary', async () => {
      const result = await call('get_presidential_election',{year:2020,stateCode:'me'});
      assert.equal(result.states.length,1);
      assert.equal(result.states[0].split,true);
      assert.deepEqual(result.states[0].allocations.map(row => row.votes),[3,1]);
      assert.equal(result.states[0].total,4);
      const early = await call('get_presidential_election',{year:1789,stateCode:'AK'});
      assert.match(early.metric,/Combined elector choices/);
      assert.equal(early.states[0].status,'no-recorded-allocation');
      assert.equal(early.states[0].total,null);
      const mostRecent = await call('get_presidential_election',{year:2024});
      assert.equal(mostRecent.states.length,51);
      assert.match(mostRecent.reading,/Nevada/);
      assert.equal(mostRecent.images.length,2);
      assert(mostRecent.images.every(pic=>pic.credit && pic.alt && pic.rights && pic.originalUrl.startsWith('https:')));
      assert(mostRecent.states.every(row=>row.certificates.vote.endsWith('.pdf') && row.certificates.ascertainment.endsWith('.pdf')));
      for (const [year,stateCode] of [[1796,'SC'],[1800,'MD'],[1892,'ND']]) {
        const {states:[row]} = await call('get_presidential_election',{year,stateCode});
        assert.equal(row.status,'tied-leading-groups');
        assert.equal(row.leadingParty,null);
      }
      const cycle = await call('fetch',{id:'house:1790'});
      assert.equal(cycle.metadata.congress,2);
      assert.match(cycle.text,/Treasury/);
      assert(cycle.metadata.images.length>=2);
      assert(cycle.metadata.sources.some(s=>s.id==='MID_SENATE'));
      const congress = await call('fetch',{id:'house:1994'});
      assert.match(congress.text,/Campbell/);
      assert.equal(congress.metadata.senate.find(s=>s.group==='Republicans').to,53);
      assert(congress.metadata.midtermMap.endsWith('/atlas/years/1994.html#midterm-map'));
      assert(congress.metadata.images.every(p=>p.credit&&p.alt&&p.originalUrl.startsWith('https://')));
      const general = await call('fetch',{id:'house:1992'});
      assert.match(general.text,/Feinstein/);
      assert.equal(general.metadata.senate.find(s=>s.group==='Democrats').to,57);
      assert(general.metadata.congressMap.endsWith('/atlas/years/1992.html#congress-map'));
      assert(general.metadata.images.length>=2 && general.metadata.images.every(p=>p.credit&&p.alt&&p.originalUrl.startsWith('https://')));
      assert((await call('fetch',{id:'house:1789'})).metadata.senate.every(g=>g.from===null && g.change===null));
      const recent=await call('fetch',{id:'house:2024'});
      assert.equal(recent.metadata.senate.find(s=>s.group==='Republicans').change,4);
      const {states:[nebraska]} = await call('compare_presidential_elections',{earlierYear:2004,laterYear:2008,stateCode:'NE'});
      assert.equal(nebraska.status,'unchanged');
      assert.equal(nebraska.electorChange,0);
      assert.equal(nebraska.distributionChanged,true);
      assert(mostRecent.states.every(row => row.url.startsWith(atlas)));
    });
    await t.test('officeholder histories and sources distinguish service in multiple offices', async () => {
      const results = await call('search',{query:'Thomas Jefferson'});
      assert.equal(results.results[0].id,'officeholder:thomas-jefferson');
      const item = await call('fetch',{id:results.results[0].id});
      assert.equal(item.metadata.service.length,3);
      assert.match(item.text,/Genêt.*Louisiana Purchase/s);
      assert(item.metadata.service.every(t=>t.references.length >= 2 && t.portrait.credit));
      assert(item.metadata.service.every(t=>t.detail.length > 100));
      const vicePresident = item.metadata.service.find(t=>t.label==='Vice president');
      assert.match(vicePresident.context,/minority/);
      assert(item.text.includes(vicePresident.context));
      assert(vicePresident.illustrations.some(a=>a.credit.includes('Thomas Jefferson') && a.alt && a.rights));
      assert(vicePresident.documents.some(d=>d.url.includes('govinfo.gov') && d.label.includes('Manual')));
      const presidency = item.metadata.service.find(t=>t.label==='President');
      assert.match(presidency.detail,/Meriwether Lewis/);
      assert.match(presidency.context,/domestic trade in enslaved people/);
      assert(presidency.documents.some(d=>d.label.includes('1807') && d.url.includes('STATUTE-2-Pg426.pdf')));
      const stanton = await call('fetch',{id:'officeholder:edwin-m-stanton'});
      const war = stanton.metadata.service.find(t=>t.context?.includes('John Wilkes Booth'));
      assert(war && stanton.text.includes(war.context));
      assert(war.illustrations.some(a=>a.credit.includes('Stern Collection') && a.alt.includes('Herold')));
      assert(war.documents.some(d=>d.url.includes('loc.gov/') && d.label.includes('reward notice')));
      const rawlins = await call('fetch',{id:'officeholder:john-aaron-rawlins'});
      const bridge = rawlins.metadata.service.find(t=>t.detail?.includes('135 feet'));
      assert(bridge && rawlins.text.includes(bridge.detail));
      assert(bridge.documents.some(d=>d.url.includes('USREPORTS-109-385.pdf#page=4')));
      assert(bridge.illustrations.some(a=>a.credit.includes('Currier & Ives') && a.alt.includes('Brooklyn Bridge') && a.rights));
      assert.match(item.text,/Meriwether Lewis/);
      assert(presidency.documents.some(doc=>doc.url.startsWith('https://www.archives.gov/')));
      assert(presidency.illustrations.some(a=>a.alt && a.credit && a.rights && a.url.includes('/assets/office-evidence/')));
      const cass = await call('fetch',{id:'officeholder:lewis-cass'});
      const cassWar = cass.metadata.service.find(t=>t.context?.includes('Lewis Ross'));
      const cassState = cass.metadata.service.find(t=>t.context?.includes('$7,788.75'));
      assert(cassWar && cassState && cassWar !== cassState);
      assert(cass.text.includes(cassWar.context) && cass.text.includes(cassState.context));
      assert(cassWar.documents.some(d=>d.url.includes('dlg.usg.edu/record/dlg_zlna_pa0227')));
      assert(cassWar.illustrations.some(a=>a.alt.includes('Cherokee') && a.credit.includes('Royce') && a.rights));
      assert(cassState.documents.some(d=>d.url.endsWith('SERIALSET-01064_00_00-016-0026-0000.pdf#page=1')));
      assert(cassState.illustrations.some(a=>a.alt.includes('Northumberland') && a.credit.includes('Cass') && a.rights));
      const dexter = await call('fetch',{id:'officeholder:samuel-dexter'});
      const dexterWar = dexter.metadata.service.find(t=>t.detail?.includes('Lieutenant Pratt'));
      const dexterTreasury = dexter.metadata.service.find(t=>t.detail?.includes('William Simmons'));
      assert(dexterWar && dexterTreasury && dexterWar !== dexterTreasury);
      for (const [term,record,archive] of [[dexterWar,'76151','Historical Society of Pennsylvania'],[dexterTreasury,'77714','Massachusetts Historical Society']]) {
        const url = 'https://wardepartmentpapers.org/document/'+record+'/';
        assert(dexter.text.includes(term.context));
        assert(term.documents.some(d=>d.url===url));
        assert(term.illustrations.some(a=>a.credit.includes(archive) && a.alt.includes('Dexter') && a.rights));
      }
      const lincoln = await call('fetch',{id:'officeholder:robert-todd-lincoln'});
      const harbors = lincoln.metadata.service.find(t=>t.detail?.includes('stone jetty'));
      assert(harbors && lincoln.text.includes(harbors.detail));
      assert(harbors.documents.some(d=>d.url.endsWith('SERIALSET-02162_00_00-043-0044-0000.pdf#page=12')));
      assert(harbors.illustrations.some(a=>a.credit.includes('Berrer') && a.alt.includes('Saco') && a.rights));
      const byrnes = await call('fetch',{id:'officeholder:james-f-byrnes'});
      const wheat = byrnes.metadata.service.find(t=>t.detail?.includes('Lucius Clay'));
      assert(wheat && byrnes.text.includes(wheat.detail));
      assert.match(byrnes.text,/50,000 tons of wheat/);
      assert(wheat.documents.some(d=>d.url.endsWith('frus1946v05/d419')));
      assert(wheat.illustrations.some(a=>a.credit.includes('Abbie Rowe') && a.alt.includes('Byrnes') && a.rights));
      const devens = await call('fetch',{id:'officeholder:charles-devens'});
      const pay = devens.metadata.service.find(t=>t.detail?.includes('pay officials'));
      assert(pay && devens.text.includes(pay.detail));
      assert(pay.documents.some(d=>d.url.endsWith('SERIALSET-01866_00_00-137-0138-0000.pdf#page=8')));
      assert(pay.illustrations.some(a=>a.credit.includes('Library of Congress') && a.alt.includes('Devens') && a.rights));
      const curtis = await call('fetch',{id:'officeholder:charles-curtis'});
      const pins = curtis.metadata.service.find(t=>t.detail?.includes('spring clothespins'));
      assert(pins && curtis.text.includes(pins.detail));
      assert(pins.documents.some(d=>d.url.endsWith('GPO-CRECB-1930-pt5-v72-9-1.pdf#page=6')));
      assert(pins.illustrations.some(a=>a.credit.includes('Harris') && a.alt && a.rights));
      const macveagh = await call('fetch',{id:'officeholder:franklin-macveagh'});
      const washing = macveagh.metadata.service.find(t=>t.detail?.includes('washing machine'));
      assert(washing && macveagh.text.includes(washing.detail));
      assert(washing.documents.some(d=>d.url.endsWith('AR_TREASURY_1912.pdf#page=63')));
      assert(washing.illustrations.some(a=>a.credit.includes('Library of Congress') && a.alt.includes('washing') && a.rights));
      const barr = await call('fetch',{id:'officeholder:joseph-w-barr'});
      const treasury = barr.metadata.service.find(t=>t.context?.includes('21 returns'));
      assert(treasury && barr.text.includes(treasury.context));
      assert.match(barr.text,/155 high-income returns in 1967/);
      assert(treasury.illustrations.some(a=>a.alt && a.credit && a.rights));
      assert(treasury.documents.some(doc=>doc.url.endsWith('AR_TREASURY_1969.pdf#page=232')));
      const year = await call('fetch',{id:'year:1963'});
      const both = [year.metadata.officeholders.president.at(-1), year.metadata.officeholders.vicePresident[0]];
      assert.deepEqual(both.map(p=>p.profilePath.split('#')[1]),['president-1963','vice-president-1961']);
      assert(year.metadata.related.some(ref=>ref.url.endsWith(both[0].profilePath)));
    });

    await t.test('Mississippi comparison and two historical counting systems', async () => {
      const result = await call('compare_presidential_elections',{earlierYear:1960,laterYear:1964,stateCode:'MS'});
      assert.equal(result.states[0].status,'changed');
      assert.equal(result.states[0].earlier.allocations[0].candidate,'Harry F. Byrd');
      assert.equal(result.states[0].earlier.allocations[0].votes,8);
      assert.equal(result.states[0].later.allocations[0].candidate,'Barry M. Goldwater');
      assert.equal(result.states[0].later.allocations[0].votes,7);
      const different = await call('compare_presidential_elections',{earlierYear:1800,laterYear:1804});
      assert(different.states.every(row => row.status === 'not-comparable'));
    });
    await t.test('dated reporting and certified state returns', async () => {
      const single = await call('get_senate_2026',{stateCode:'AK'});
      const row = single.contests[0];
      assert.match(single.asOfDate,/^\d{4}-\d{2}-\d{2}$/);
      assert.equal(row.status,'certified');
      assert.equal(row.certified,true);
      assert.equal(row.certifiedOn,'2026-11-23');
      assert.equal(row.voteTotals.status,'certified');
      assert.equal(row.voteTotals.round,'first-choice');
      assert.equal(row.voteTotals.totalVotes,288365);
      assert(row.sourceIds.includes('N26_DEC_CERT_AK'));
      assert(row.sourceIds.includes('N26_NOV18_AK_COUNTS'));
      const nationwide = await call('get_senate_2026');
      assert.equal(nationwide.contests.length,35);
      assert(nationwide.contests.every(contest => contest.electionHeld));
      assert.equal(nationwide.coverage.certifiedRaces,nationwide.contests.filter(contest=>contest.certified).length);
      assert.equal(nationwide.coverage.projectedRaces,nationwide.contests.filter(contest=>contest.status==='projected').length);
      assert(nationwide.sources.every(source => source.url.startsWith(atlas)));
    });
    await t.test('unsupported or unknown records, years, states and writes', async () => {
      assert.deepEqual(await call('search',{query:'xzzz-no-record-436595'}),{results:[]});
      for (const [name,args] of [
        ['get_presidential_election',{year:2026}], ['get_presidential_election',{year:2020,stateCode:'ZZ'}],
        ['compare_presidential_elections',{earlierYear:2024,laterYear:1964}], ['fetch',{id:'source:UNKNOWN'}]
      ]) {
        const res = await client.callTool({name,arguments:args});
        assert.equal(res.isError,true);
        assert(!res.structuredContent);
      }
      await assert.rejects(client.callTool({name:'edit_record',arguments:{id:'source:S01'}}));
      const oversized = await fetch(origin + '/mcp',{method:'POST',headers:legacyHeaders,body:' '.repeat(17*1024)});
      assert.equal(oversized.status,413);
      const wrongOrigin = await fetch(origin + '/mcp',{method:'POST',headers:{...legacyHeaders,Origin:'https://example.org'},
        body:JSON.stringify({jsonrpc:'2.0',id:1,method:'ping'})});
      assert.equal(wrongOrigin.status,403);
    });
    await t.test('legacy ChatGPT and Codex protocol', async () => {
      const init = await legacy(origin,'initialize',{
        protocolVersion:'2025-11-25',capabilities:{},clientInfo:{name:'atlas-legacy-check',version:'1.0'}
      });
      assert.equal(init.result.serverInfo.name,'american-political-history');
      assert.match(init.result.protocolVersion,/^2025-/);
      const list = await legacy(origin,'tools/list',{},init.result.protocolVersion);
      assert.equal(list.result.tools.length,5);
      const result = await legacy(origin,'tools/call',{name:'search',arguments:{query:'Federalist Party'}},init.result.protocolVersion);
      assert(result.result.structuredContent.results.some(record => record.id === 'party:aph-federalist-party'));
    });
    await t.test('release website, download and private path isolation', async () => {
      for (const [path,heading] of [
        ['/','American Political History'],['/install.html','Install American Political History'],
        ['/examples.html','Research examples'],['/support.html','Support and corrections'],
        ['/privacy.html','Plugin privacy'],['/terms.html','Plugin terms of use'],['/review.html','plugin walkthrough']
      ]) {
        const result = await fetch(origin + path);
        assert.equal(result.status,200,path);
        assert.match(result.headers.get('content-security-policy'),/frame-ancestors 'none'/);
        assert((await result.text()).includes(heading),path);
      }
      const video = await fetch(origin + '/review/atlas-walkthrough.webm',{headers:{Range:'bytes=0-3'}});
      assert.equal(video.status,206);
      assert.deepEqual([...new Uint8Array(await video.arrayBuffer())],[26,69,223,163]);
      const tracks = await fetch(origin + '/review/atlas-walkthrough-en.vtt');
      assert.match(await tracks.text(),/^WEBVTT/);
      const zip = await fetch(origin + '/american-political-history-' + manifest.version + '.zip');
      assert.equal(zip.status,200);
      assert.match(zip.headers.get('content-disposition'),/attachment/);
      const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
      assert.deepEqual(Object.keys(files).sort(),[
        'assets/atlas-compass.png','mcp.json','plugin.json','skills/american-political-history/SKILL.md'
      ]);
      const connection = JSON.parse(new TextDecoder().decode(files['mcp.json']));
      assert.deepEqual(connection.mcpServers, {
        'american-political-history':{
          type:'streamable-http',url:new URL('/mcp',listing.websiteURL).href,
          extensions:{'com.openai':{auth:{type:'none'}}}
        }
      });
      for (const path of ['/AGENTS.md','/test/tools.test.mjs','/src/worker.mjs','/.wcag/config.json','/catalog.gz']) {
        assert.equal((await fetch(origin + path)).status,404,path);
      }
    });
  } finally {
    await client.close();
    close();
  }
});
