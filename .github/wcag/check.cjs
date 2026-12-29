'use strict';
// Run against the same reviewed data as the generator and the files actually on disk.
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const {root,files,pages,origin,A,C,Q,G,sources,build,h} = require('../../tools/build.cjs');
build(true);
const read = p=>fs.readFileSync(path.join(root,p),'utf8');
const home = read('index.html');
assert.equal('https://' + read('CNAME').trim(), origin, 'The custom domain and published origin must match');
const titles = new Set();
const docs = new Map([['/',home],...[...pages.keys()].map(f=>[f,files.get(f)])]);
const seen = new Set(['/']), queue = ['/'], fragments = new Map();
const repeated = (str,re)=>[...str.matchAll(re)].map(m=>m[1]);
const expected = [...docs.keys()].map(p=>origin+p).sort();
const listed = repeated(files.get('/sitemap.xml'),/<loc>([^<]+)<\/loc>/g).sort();
assert(listed.length===expected.length && listed.every((s,i)=>s===expected[i]),'Sitemap must list each public page once');
assert(files.get('/robots.txt').includes('Sitemap: '+origin+'/sitemap.xml'));
const paths = fs.readdirSync(path.join(root,'atlas'),{recursive:true,withFileTypes:true});
for (const entry of paths) if (entry.isFile()) {
  const p = '/'+path.relative(root,path.join(entry.parentPath,entry.name)).replaceAll('\\','/');
  assert(files.has(p),'Unexpected file in the public atlas. Check privacy and preserve old URLs. '+p);
}
function inspect(data,p) {
  if (!data || typeof data!=='object') return;
  for (const [k,v] of Object.entries(data)) {
    assert(!/^(?:provenance|verification|verificationStatus|sourceBlock.*|raw|internal.*|latitude|longitude|coordinates|geometry|lat|lng|long|lon|token|password|private.*|restricted.*|historyQueries|userQuery)$/i.test(k),'Unapproved field '+p+' '+k);
    inspect(v,p);
  }
}
for (const [p,txt] of files) {
  assert(!/[\u0000\ufffd]|(?:["'\s])file:\/\/|[a-z]:[\\/]+Users[\\/]|[?&](?:access_token|api_key|auth_token|password)=|\[object Object\]/i.test(txt),'Unsafe or incomplete output '+p);
  if(p.endsWith('.json')) inspect(JSON.parse(txt),p);
}
let tables=0;
for (const [file,html] of docs) {
  const ids = repeated(html,/\sid="([^"]+)"/g);
  assert.equal(ids.length,new Set(ids).size,'Duplicate id on '+file);
  fragments.set(file,new Set(ids));
  for (const required of ['<html lang="en">','<title>','<main id="main" tabindex="-1">','href="#main"','<nav aria-label=','<h1','<link rel="canonical" href="'+origin+file+'"']) {
    assert(html.includes(required),file+' missing '+required);
  }
  const ld = repeated(html,/<script type="application\/ld\+json">(.+?)<\/script>/gs);
  assert.equal(ld.length,1,file);
  const meta = JSON.parse(ld[0]);
  assert(meta['@context']==='https://schema.org' && meta.url===origin+file && meta['@type'] && meta.name, file);
  inspect(meta,file);
  for (const tag of html.match(/<img\b[^>]*>/gi)||[]) assert(/\salt="[^"]*"/.test(tag),'Missing alt '+file);
  for (const tag of html.match(/<nav\b[^>]*>/gi)||[]) assert(/\saria-label(?:ledby)?="/.test(tag),'Unnamed navigation '+file);
  const title = html.match(/<title>([^<]+)<\/title>/)[1];
  assert(!titles.has(title),'Indistinguishable page title '+title);
  titles.add(title);
  assert(html.includes('rel="manifest" href="/app.webmanifest"') && html.includes('rel="apple-touch-icon" href="/assets/app/atlas-180.png"'),file+' app identity');
  if(file==='/') continue;
  assert(html.includes('href="/#install-app">Install app</a>') && html.includes('href="/offline.html">Offline reading</a>'),file+' app links');
  for (const [,id,name] of html.matchAll(/<a href="\/atlas\/sources\/([\w-]+)\.html"([^>]*)>\[[\w-]+\]<\/a>/g)) {
    assert(name.includes('aria-label="['+id+'] '+h(sources.get(id).title)+'"'),'Opaque citation '+id+' on '+file);
  }
  if (/^\/atlas\/years\/\d+\.html$/.test(file)) {
    const skip=html.indexOf('href="#allocation-table"'), first=html.indexOf('href="#state-');
    assert(skip>=0 && first>skip && html.indexOf('id="allocation-table" tabindex="-1"')>first, 'Missing state table shortcut '+file);
    const tiles = [...html.matchAll(/href="#state-([A-Z]{2})" aria-label="([^"]+)">([^<]+)<\/a>/g)];
    assert.equal(tiles.length,Object.keys(A.states.states).length,'Missing map link names '+file);
    for(const [,code,label,marker] of tiles) {
      assert(label.includes(A.states.states[code].name) && label.includes(marker),'Incomplete map name '+code+' on '+file);
    }
  }
  assert(!/<script(?! type="application\/ld\+json")|<button|<details|<iframe|<[a-z][^>]*\s(?:hidden\b|on\w+=)/i.test(html),'Reading page must stand alone '+file);
  const headings = repeated(html,/<h([1-6])(?:\s|>)/g).map(Number);
  assert(headings[0]===1 && headings.filter(x=>x===1).length===1 && headings.every((x,i)=>!i||x<=headings[i-1]+1),'Heading levels '+file);
  assert(!/\[[A-Z][A-Z0-9_]+\](?!<\/a>)/.test(html.replace(/ aria-label="[^"]+"/g,'')),'Unlinked reference '+file);
  for(const t of html.match(/<table\b.*?<\/table>/gs)||[]) {
    tables++;
    assert(t.includes('<caption>') && t.includes('<th scope="col">') && t.includes('<th scope="row">'),file);
  }
  for (const id of pages.get(file).ids) if(!file.startsWith('/atlas/sources/')) {
    assert(meta.citation?.includes(origin+'/atlas/sources/'+id+'.html'),'Missing structured citation '+file+' '+id);
    assert(files.get('/atlas/sources/'+id+'.html').includes('href="'+file+'"'),'Missing citation backlink '+file+' '+id);
  }
}
// Follow regular links only. Neither scripts nor the sitemap can rescue an orphan page.
let edges=0;
while(queue.length) {
  const file = queue.shift();
  for(const [tag,href,body] of docs.get(file).matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>(.*?)<\/a>/gs)) {
    assert(body.replace(/<[^>]*>/g,'').trim()||tag.includes('aria-label='),'Unnamed link '+file);
    const u = new URL(href.replaceAll('&amp;','&'),origin+file);
    assert(/^https?:$/.test(u.protocol) && !u.username && !u.password, file+' '+href);
    if(u.origin!==origin) continue;
    const target = u.pathname;
    edges++;
    assert(docs.has(target)||files.has(target)||fs.existsSync(path.join(root,target)),'Broken link from '+file+' to '+href);
    if(u.hash && !(target==='/'&&u.hash.includes('='))) {
      assert(fragments.get(target)?.has(decodeURIComponent(u.hash.slice(1))), 'Broken fragment '+file+' '+href);
    }
    if(!seen.has(target)) {seen.add(target); if(docs.has(target)) queue.push(target);}
  }
}
// The service worker is executable infrastructure reached via registration, like robots.txt via the crawler.
assert(home.includes('id="install-link"') && home.includes('src="/install.js?v=2"'));
assert(seen.has('/offline.html') && read('install.js').includes("register('/service-worker.js'"));
assert.equal(files.get('/service-worker.js'),read('service-worker.js').replaceAll('\r\n','\n'));
// The public reading bundle is reached only via the registered worker.
const bundlePath = '/assets/app/biographies.json';
const worker = files.get('/service-worker.js');
const cached = JSON.parse(worker.match(/const shell = new Set\((\[.*?\])\);/s)[1]);
assert(worker.includes("const biographies = '"+bundlePath+"';") && cached.includes(bundlePath));
for (const {url} of JSON.parse(read('app.webmanifest')).shortcuts) {
  assert(seen.has(url) && cached.includes(url),'Unreachable app shortcut '+url);
}
seen.add(bundlePath);
for (const file of files.keys()) if(!['/robots.txt','/sitemap.xml','/service-worker.js'].includes(file)) assert(seen.has(file),'Orphan: '+file);
const credits = new Map(JSON.parse(read('assets/sources.json')).map(credit=>['/assets/'+credit.file,credit]));
// Both the quick view and the reading edition must identify the right
// appointment, including service in two offices during the same year.
const bios = JSON.parse(files.get('/atlas/data/officeholders.json'));
const library = JSON.parse(files.get(bundlePath));
assert.deepEqual(Object.keys(library).sort(),bios.map(profile=>profile.path).sort());
const bioIndex = files.get('/atlas/officeholders/index.html');
const appointments = new Set();
const narratives = new Set();
const imageDigests = new Map();
const contexts = new Set(), serviceDetails = new Set(), evidenceFiles = new Set(), documentUrls = new Set();
assert.equal(bios.length, new Set(Object.values(window.ATLAS_EXECUTIVE_TERMS).flat().map(o=>o.personId).filter(Boolean)).size);
for (const profile of bios) {
  const html = files.get(profile.path);
  const offline = library[profile.path];
  assert(offline.includes('<strong>Offline edition</strong>') && !/<img\b|<script(?! type="application\/ld\+json")/i.test(offline),profile.path);
  assert.deepEqual(repeated(offline,/\shref="([^"]+)"/g),repeated(html,/\shref="([^"]+)"/g),profile.path+' offline links');
  assert.deepEqual(repeated(offline,/\sid="([^"]+)"/g),repeated(html,/\sid="([^"]+)"/g),profile.path+' offline anchors');
  const ld = JSON.parse(repeated(html,/<script type="application\/ld\+json">(.+?)<\/script>/gs)[0]);
  assert(bioIndex.includes('href="'+profile.path+'"') && profile.terms.length > 0);
  assert.equal(ld['@type'],'ProfilePage');
  assert.equal(ld.mainEntity['@type'],'Person');
  assert.equal(ld.mainEntity.name,profile.name);
  for (const term of profile.terms) {
    const address = profile.path + '#' + term.fragment;
    const record = window.ATLAS_OFFICEHOLDERS.profiles.get(address);
    assert.equal(record.record.name,profile.name);
    assert.equal(term.path,address);
    assert.equal(term.history,record.account.history);
    assert(term.references.length >= 2 && term.sourceIds.length);
    const section = html.split('id="'+term.fragment+'"')[1]?.split('</section>')[0];
    const offlineTerm = offline.split('id="'+term.fragment+'"')[1]?.split('</section>')[0];
    for (const text of [term.dates,term.history,term.detail,term.context,term.portrait.credit,
      ...term.illustrations.flatMap(a=>[a.alt,a.caption,a.credit,a.rights])].filter(Boolean)) {
      assert(offlineTerm.includes(h(text)),'Missing offline evidence '+address);
    }
    assert(section && section.includes(h(term.history)) && section.includes(h(term.dates)));
    assert(section.includes(h(term.portrait.credit)) && section.includes(h(term.portrait.sourceUrl)));
    assert.equal(term.detail,record.account.detail);
    assert.equal(term.context,record.account.context);
    assert(term.context?.length > 100 && !contexts.has(term.context) && term.context!==term.detail,address);
    contexts.add(term.context);
    assert(section.includes('class="bio-context">'+h(term.context)+'</p>'),address);
    assert(term.detail.length>100 && !serviceDetails.has(term.detail) && section.includes(h(term.detail)), address);
    serviceDetails.add(term.detail);
    assert.equal((section.match(/<figure class="office-evidence">/g)||[]).length,term.illustrations.length,address);
    assert.equal((section.match(/class="bio-documents"/g)||[]).length,Number(term.documents.length>0),address);
    assert(term.illustrations.length>0, 'Missing archival illustration '+address);
    // Links to separate pages in one report are useful, but still cite one document.
    const primaryDocuments = new Set(term.documents.map(d=>d.url.split('#')[0]));
    assert(primaryDocuments.size>=2, 'Each term needs at least two primary documents '+address);
    assert.equal(new Set(term.documents.map(d=>d.url)).size,term.documents.length,address);
    term.documents.forEach(d=>documentUrls.add(d.url));
    assert.equal(new Set(term.illustrations.map(a=>a.sourceUrl)).size,term.illustrations.length,'Repeated illustration source '+address);
    for (const a of term.illustrations) {
      const digest = require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(root,a.src))).digest('hex');
      assert.equal(imageDigests.get(digest) ?? a.src, a.src, 'Reuse the existing asset for identical photographs '+address);
      imageDigests.set(digest,a.src);
      const credit = credits.get(a.src);
      assert(credit && credit.creator===a.credit && credit.sourceUrl===a.sourceUrl && credit.license===a.rights,address);
      assert(a.alt.length>15 && a.caption!==a.alt && section.includes('alt="'+h(a.alt)+'"') && section.includes(h(a.caption)),address);
      assert(section.includes('src="'+h(a.src)+'"') && section.includes(h(a.credit)) && section.includes(h(a.rights)),address);
      assert(section.includes('href="'+h(a.sourceUrl)+'"') && ld.citation.includes(a.sourceUrl),address);
      assert(ld.image.some(img=>new URL(img.contentUrl).pathname===a.src && img.creditText===a.credit),address);
      assert(fs.statSync(path.join(root,a.src)).size>1000 && credit.imageUrl.startsWith('https://'),address);
      evidenceFiles.add(a.src);
    }
    for (const ref of [...term.references,...term.documents]) {
      assert(ld.citation.includes(ref.url) && section.includes('href="'+h(ref.url)+'"'),address);
    }
    assert(!narratives.has(term.history) && !appointments.has(address),'Repeated history '+address);
    appointments.add(address);
    narratives.add(term.history);
  }
}
assert.equal(appointments.size,window.ATLAS_OFFICEHOLDERS.profiles.size);
assert.equal(serviceDetails.size,appointments.size);
assert.deepEqual(evidenceFiles,new Set([...credits.keys()].filter(k=>k.startsWith('/assets/office-evidence/'))));
  assert.equal(contexts.size,appointments.size, 'Each term needs its own historical context');
  assert(evidenceFiles.size>=1083 && documentUrls.size>=1370,'Missing archival evidence');
console.log('Verified '+serviceDetails.size+' service histories, '+evidenceFiles.size+' archival illustrations and '+documentUrls.size+' distinct primary source links.');
const linkedAppointments = new Set();
// Reconcile every candidate with the state returns and every election with its illustrations.
const yearData = JSON.parse(files.get('/atlas/data/years.json'));
const specialYears=JSON.parse(files.get(yearData.specialData)).flatMap(r=>JSON.parse(files.get(r.path)).records);
const eventIds=new Set(),portraitsSpecial=new Set();
assert.deepEqual(specialYears.map(r=>r.year),yearData.years.map(a=>a.year));
for(const row of specialYears){
  const html=files.get(row.path.split('#')[0]);
  assert(html.includes('id="special"')&&html.includes('mode=special&amp;chamber=senate'));
  assert.equal(yearData.years.find(a=>a.year===row.year).special.events,row.events.length);
  for(const e of row.events){
    assert(!eventIds.has(e.id)&&e.year===row.year&&e.date.endsWith(String(e.year))&&e.name&&e.seat&&e.to);
    eventIds.add(e.id);
    assert(html.includes('id="'+e.id+'"')&&html.includes(h(e.name))&&files.get(e.statePath.split('#')[0]).includes(e.path));
    assert(e.sourceIds.length&&e.sourceIds.every(id=>sources.has(id)&&html.includes('/sources/'+id+'.html')));
    if((e.state==='AK'||e.state==='HI')&&e.year<1959)assert.equal(e.seat,'territorial delegate');
    if(e.kind==='contest'){
      assert(['house','senate'].includes(e.chamber)&&e.before&&e.before!==e.name&&e.sourceIds.length>=3&&e.note);
      if(e.chamber==='senate'||!e.from||e.from===e.to)assert(e.sourceIds.some(id=>id.startsWith('GAP_')));
    }
    if(e.kind==='dispute')assert(e.chamber==='house'&&e.before&&e.from&&e.sourceIds.length>=3&&e.note&&html.includes('Claimant: '+h(e.name)));
    if(e.kind==='delayed'){
      assert(e.before&&e.sourceIds.length>=3&&e.note);
      if(e.chamber==='senate')assert(/^Class [123]$/.test(e.seat)&&(e.from||e.before==='New seat'));
      else assert(e.chamber==='house'&&e.sourceIds.includes('MID_TERMS')&&e.sourceIds.includes('MID_MEMBERS')&&e.sourceIds.some(id=>/RETURN_|NNV_|XML_/.test(id)));
    }
    if(e.kind==='revote')assert(e.chamber==='house'&&e.before&&e.note&&e.sourceIds.length>=4&&html.includes('Rerun winner · '+h(e.name)));
    if(e.kind==='alignment'){
      assert(e.date===String(e.year)&&e.sourceIds.length>=2&&e.note);
      if(e.chamber==='house')assert(e.sourceIds.includes('MID_TERMS')&&e.sourceIds.includes('MID_MEMBERS')&&e.sourceIds.length>=3);
      else assert.equal(e.chamber,'senate');
    }
    if(e.kind==='ballot')assert(e.note&&e.before&&e.from&&e.sourceIds.length>=3&&html.includes('Ballot leader · '+h(e.name)));
    if(e.kind==='appointment')assert(e.note&&e.chamber==='senate'&&/^Class [123]$/.test(e.seat)&&e.before&&e.from&&e.sourceIds.length>=4&&html.includes('Appointed: '+h(e.name)));
    if(e.kind==='vacancy'||e.kind==='expulsion'){
      assert(e.name===e.before&&e.from&&e.to==='Vacant'&&e.note&&e.sourceIds.length>=3);
      if(e.chamber==='senate')assert(/^Class [123]$/.test(e.seat)&&e.sourceIds.length>=4);
      else assert.equal(e.chamber,'house');
      assert(html.includes(e.kind==='vacancy'?'Seat vacated.':'Expelled.'));
    }
    if(e.kind==='ruling'){
      assert(e.before===e.name&&e.from&&e.from===e.to&&e.note&&e.sourceIds.length>=4);
      if(e.chamber==='senate')assert(/^Class [123]$/.test(e.seat)&&e.sourceIds.includes('MID_SENATE'));
      else assert.equal(e.chamber,'house');
      assert(html.includes('Seat decision')&&html.includes(h(e.name)+' ('+h(e.to)+').'));
    }
    if(e.kind==='switch'||e.kind==='alignment')assert(e.before===e.name&&e.from&&e.from!==e.to&&!e.interim);
    if(e.interim)assert.equal(e.chamber,'senate');
  }
  for(const pic of row.images){
    const file=new URL(pic.src).pathname;
    assert(pic.alt&&pic.credit&&pic.rights&&sources.has(pic.sourceId)&&html.includes(h(pic.alt)));
    assert.equal(credits.get(file).sourceUrl,pic.sourceUrl);
    assert(fs.statSync(path.join(root,file)).size>1000);
    portraitsSpecial.add(file);
  }
}
const eventsOf=y=>specialYears.find(r=>r.year===y).events;
const challenged=eventsOf(1814).find(e=>e.name==='Isaac Williams Jr.');
assert.equal(challenged.kind,'contest');
assert.equal(challenged.before,eventsOf(1813).find(e=>e.state==='NY'&&e.seat==='15').name);
assert(challenged.sourceIds.includes('NEXT_PRECEDENT_1_876'));
assert.equal(eventsOf(1837).filter(e=>e.kind==='special'&&e.state==='MS'&&e.chamber==='house').length,2);
assert.equal(eventsOf(1838).filter(e=>e.kind==='special'&&e.state==='MS'&&e.chamber==='house').length,2);
assert.deepEqual(eventsOf(1839).filter(e=>e.name==='Felix Grundy').map(e=>e.date),['November 19, 1839','December 14, 1839']);
assert.equal(eventsOf(1874).find(e=>e.name==='Samuel M. Fite').date,'December 31, 1874');
assert.equal(eventsOf(1883).find(e=>e.name==='Joseph Wheeler').date,'January 3, 1883');
assert.equal(eventsOf(1896).find(e=>e.name==='J. William Stokes').date,'November 3, 1896');
assert.deepEqual(eventsOf(1860).filter(e=>e.state==='MO'&&e.seat==='1').map(e=>e.kind),['contest','vacancy','special']);
assert.equal(eventsOf(1873).filter(e=>e.kind==='alignment'&&e.to==='Liberal Republican').length,5);
assert.equal(eventsOf(1898).filter(e=>e.chamber==='senate'&&['MS','SC','TN'].includes(e.state)&&e.interim?.length===1).length,3);
const allEvents=specialYears.flatMap(r=>r.events);
assert(allEvents.filter(e=>e.kind==='contest'&&e.chamber==='house'&&e.from&&e.from!==e.to).length>=78);
assert(allEvents.filter(e=>e.kind==='contest').length>=108);
assert(allEvents.filter(e=>e.kind==='delayed'&&e.chamber==='senate'&&e.from).length>=70);
assert.equal(eventsOf(1791).filter(e=>e.kind==='alignment'&&e.chamber==='senate').length,3);
assert(eventsOf(1791).some(e=>e.kind==='alignment'&&e.name==='Samuel Griffin'&&e.chamber==='house'&&e.to==='Anti-Administration'));
assert(allEvents.filter(e=>e.kind==='appointment').length>=84);
assert(allEvents.filter(e=>e.kind==='ballot').length>=20);
assert(eventsOf(1822).some(e=>e.name==='Ethan Allen Brown'&&e.sourceIds.length>=10&&e.note.includes('51 to 50')));
const sameSeat=(y,state,seat)=>eventsOf(y).filter(e=>e.state===state&&e.seat===seat);
assert.deepEqual([1801,1802].flatMap(y=>sameSeat(y,'MA','12')).map(e=>[e.kind,e.name]),[
 ['vacancy','Silas Lee'],['ballot','Orchard Cook'],['ballot','Orchard Cook'],['ballot','Orchard Cook'],['ballot','Martin Kinsley'],['special','Samuel Thatcher']]);
for(const [seat,first,second] of [['Class 1','William B. Giles','Andrew Moore'],['Class 2','Andrew Moore','William B. Giles']]){
  assert.deepEqual(sameSeat(1804,'VA',seat).map(e=>[e.kind,e.name]),[
    ['vacancy',seat==='Class 1'?'Abraham B. Venable':'Wilson C. Nicholas'],['appointment',first],['special',second]]);
}
assert.deepEqual(sameSeat(1850,'SC','Class 2').map(e=>e.kind),['vacancy','appointment','vacancy','appointment','special']);
assert.deepEqual(sameSeat(1842,'OH','16').map(e=>e.kind),['vacancy','special']);
assert.equal(sameSeat(1823,'MD','5').filter(e=>e.name==='Isaac McKim').length,2);
assert.equal(sameSeat(1824,'DE','Class 1')[0].date,'January 8, 1824');
assert.equal(sameSeat(1813,'LA','Class 2')[0].date,'February 5, 1813');
assert.equal(eventsOf(1840).filter(e=>e.kind==='switch'&&e.state==='GA'&&e.to==='Democratic').length,3);
assert.equal(eventsOf(1849).filter(e=>e.kind==='alignment'&&e.chamber==='house'&&e.to==='Free Soil').length,3);
assert.equal(eventsOf(1796).find(e=>e.name==='Isaac Tichenor').state,'VT');
for(const [year,name,citation] of [[1800,'John Armstrong Jr.','M326M350S'],[1813,'Edward Crouch','3B591898R'],[1813,'John Rea','SX61DN07B'],[1822,'Daniel Udree','ZS25X937M']]){
  const ids=eventsOf(year).find(e=>e.name===name).sourceIds;
  assert(ids.includes('GAP_TUFTS_'+citation)&&!ids.some(k=>k.startsWith('EAR_NNV_')));
}
assert.equal(eventsOf(1820).find(e=>e.name.includes('Guyon')).kind,'contest');
assert.equal(eventsOf(1830).find(e=>e.name.startsWith('Silas Wright')).kind,'dispute');
assert.deepEqual(eventsOf(1851).filter(e=>e.chamber==='senate'&&e.state==='MA').map(e=>[e.date,e.kind]),[['January 29, 1851','special'],['April 24, 1851','delayed']]);
for(const y of [1868,1869]){
  const menard=eventsOf(y).filter(e=>e.name==='John Willis Menard');
  assert.equal(menard.length,1);
  assert.equal(menard[0].kind,'dispute');
}
assert.equal(eventsOf(1891).find(e=>e.name==='Alfred C. Chapin').seat,'2');
assert.equal(eventsOf(1899).find(e=>e.name==='William M. Stewart').to,'Republican');
assert.equal(eventsOf(1903).filter(e=>e.kind==='delayed'&&e.state==='DE').length,2);
assert.equal(eventsOf(1926).find(e=>e.name==='Daniel F. Steck').kind,'contest');
assert.equal(eventsOf(1804).find(e=>e.name==='Gurdon S. Mumford').before,'Daniel D. Tompkins');
const tyler=eventsOf(1816).find(e=>e.name==='John Tyler');
assert(tyler.before==='John Clopton'&&tyler.sourceIds.includes('EAR_NNV_65123')&&tyler.sourceIds.includes('EAR_CONG_91'));
assert.equal(eventsOf(1821).find(e=>e.name==='James D. Breckinridge').date,'November 21, 1821');
assert(!eventsOf(1822).some(e=>e.name==='James D. Breckinridge'));
assert(files.get('/atlas/years/1822.html').includes('id="event-1822-ky-house-8-james-d-breckinridge-special"'));
assert.equal(eventsOf(1850).find(e=>e.name==='Robert B. Rhett').interim.length,2);
assert.equal(eventsOf(1855).filter(e=>e.name==='Henry Wilson').length,2);
assert.equal(eventsOf(1856).find(e=>e.name==='Hannibal Hamlin'&&e.kind==='switch').date,'June 12, 1856');
assert.deepEqual(eventsOf(1857).filter(e=>e.name==='James Harlan').map(e=>e.kind),['vacancy','special']);
assert.deepEqual(eventsOf(1861).filter(e=>e.chamber==='senate'&&e.state==='VA').map(e=>[e.seat,e.kind,e.name]),[
  ['Class 1','special','Waitman T. Willey'],['Class 2','special','John S. Carlile'],
  ['Class 1','expulsion','James M. Mason'],['Class 2','expulsion','Robert M. T. Hunter']
]);
assert.equal(eventsOf(1870).find(e=>e.name==='Joseph Rainey').date,'November 8, 1870');
assert.equal(eventsOf(1904).filter(e=>e.state==='SC'&&e.seat==='2').length,1);
assert.equal(eventsOf(1904).find(e=>e.state==='SC'&&e.seat==='2').name,'Theodore G. Croft');
assert(files.get('/atlas/years/1904.html').includes('id="event-1904-sc-house-2-james-o-patterson-special"'));
for (const row of specialYears) for (const pic of row.images) {
  assert(pic.states.length&&pic.states.every(code=>row.events.some(e=>e.state===code)),pic.src);
}
assert(specialYears.filter(t=>t.year<=1913&&t.images.length).length>=50);
assert([...sources.keys()].filter(s=>s.startsWith('EAR_NNV_')).length>=310);
assert(eventsOf(2001).some(e=>e.name==='James Jeffords'&&e.kind==='switch'));
assert(eventsOf(2020).some(e=>e.state==='AZ'&&e.interim?.length===2));
assert.equal(eventsOf(2021).filter(e=>e.chamber==='senate'&&e.state==='GA').length,1);
assert(eventsOf(2026).some(e=>e.name==='Kevin Kiley'&&e.kind==='switch'));
assert.equal(sameSeat(1798,'MD','7').find(e=>e.kind==='special').before,'Joshua Seney');
assert.deepEqual(sameSeat(1798,'MD','7').map(e=>[e.name,e.kind]),[['Joshua Seney','vacancy'],['Joseph Hopper Nicholson','special']]);
const territorial=specialYears.filter(r=>r.year<1836).flatMap(r=>r.events.filter(e=>e.seat==='territorial delegate'));
for(const [year,state,person] of [[1800,'OH','William McMillan'],[1802,'MS','Thomas Marston Greene'],[1808,'IN','Jesse Burgess Thomas'],[1817,'MO','John Scott'],[1820,'MI','Solomon Sibley'],[1827,'AR','Ambrose Hundley Sevier']]){
  const events=territorial.filter(e=>e.state===state&&e.year===year);
  assert.deepEqual(events.map(e=>e.kind),['vacancy','special']);
  assert.equal(events[1].name,person);
  assert(events.every(e=>e.chamber==='house'&&e.note.includes('nonvoting')&&e.sourceIds.length>=4));
  assert(specialYears.find(r=>r.year===year).images.some(i=>i.states.includes(state)));
}
assert.equal(sameSeat(1817,'MO','territorial delegate')[1].date,'August 4, 1817');
assert(sameSeat(1826,'MI','territorial delegate').some(e=>e.kind==='ruling'&&e.note.includes('Sault Ste. Marie')));
assert.equal(sameSeat(1822,'OH','Class 3').find(e=>e.name==='Ethan Allen Brown').date,'January 3, 1822');
assert.deepEqual(sameSeat(1829,'NJ','Class 1').map(e=>e.kind),['vacancy','special']);
assert(sameSeat(1829,'NJ','Class 2').some(e=>e.kind==='vacancy'&&e.name==='Mahlon Dickerson'));
assert(sameSeat(1829,'TN','9').some(e=>e.kind==='alignment'&&e.name==='David Crockett'&&e.to==='Anti-Jacksonian'));
assert.equal(sameSeat(1832,'SC','Class 2').find(e=>e.kind==='special').date,'December 12, 1832');
assert.equal(sameSeat(1833,'LA','Class 3').find(e=>e.kind==='special').date,'December 19, 1833');
assert(eventsOf(1833).some(e=>e.name==='John Quincy Adams'&&e.kind==='alignment'&&e.to==='Anti-Masonic'));
assert(sameSeat(1835,'IL','Class 3').some(e=>e.note.includes('twelfth ballot')));
assert(allEvents.filter(e=>e.year>=1816&&e.year<=1835&&e.kind==='vacancy'&&e.chamber==='senate').length>=78);
assert(eventIds.size>=3488&&portraitsSpecial.size>=447);
assert.deepEqual(sameSeat(1870,'SC','1').map(e=>[e.name,e.kind]),[
  ['Benjamin F. Whittemore','vacancy'],['Benjamin F. Whittemore','special'],
  ['Benjamin F. Whittemore','ruling'],['Joseph Rainey','special']
]);
assert.deepEqual(sameSeat(1870,'MS','Class 2').map(e=>[e.date,e.kind]),[['January 20, 1870','delayed'],['February 25, 1870','ruling']]);
assert(sameSeat(1864,'SD','territorial delegate').some(e=>e.kind==='contest'&&e.before==='William Jayne'&&e.note.includes('64 to 31')));
assert(sameSeat(1869,'NM','territorial delegate').some(e=>e.name==='José Francisco Chaves'&&e.kind==='contest'));
assert(sameSeat(1867,'KS','Class 2').some(e=>e.sourceIds.includes('REBUILD_ROSS')&&e.note.includes('68 votes')));
assert.deepEqual(sameSeat(1866,'NJ','Class 2').map(e=>e.kind),['vacancy','special']);
assert.deepEqual(eventsOf(1873).filter(e=>e.state==='OR'&&e.chamber==='house').map(e=>[e.kind,e.seat,e.date]),[['vacancy','at-large','July 2, 1873'],['special','at-large','October 13, 1873']]);
assert(files.get('/atlas/years/1873.html').includes('id="event-1873-or-house-at-large-james-w-nesmith-special"'));
assert(sameSeat(1877,'LA','Class 3').some(e=>e.name==='James B. Eustis'&&e.date==='December 10, 1877'));
assert(sameSeat(1867,'MD','3').some(e=>e.kind==='alignment'&&e.to==='Conservative'));
for(const state of ['AL','AR','FL','GA','LA','MS','NC','SC','TN','TX','VA']){
  const seats=[1866,1868,1870,1871].flatMap(eventsOf).filter(e=>e.state===state&&e.chamber==='senate'&&['delayed','ruling'].includes(e.kind));
  assert(new Set(seats.map(e=>e.seat)).size>=2,state+' returning delegation');
}
assert.deepEqual(sameSeat(1841,'VA','13').map(e=>e.kind),['dispute','special']);
assert.equal(sameSeat(1844,'OH','21').find(e=>e.kind==='special').to,'Whig');
assert.deepEqual(sameSeat(1850,'NH','3').map(e=>e.kind),['vacancy','special','ruling']);
assert(sameSeat(1850,'PA','11').some(e=>e.kind==='special'&&e.to==='Democratic'&&e.sourceIds.includes('UNION_DANVILLE')&&e.note.includes('363')));
assert(sameSeat(1850,'OH','6').some(e=>e.kind==='special'&&e.to==='Whig'&&e.date==='December 23, 1850'));
assert(sameSeat(1852,'KY','Class 3').some(e=>e.kind==='ruling'&&e.date==='December 20, 1852'));
assert(sameSeat(1853,'NY','29').some(e=>e.date==='November 8, 1853'&&e.name==='Davis Carpenter'));
assert(files.get('/atlas/years/1854.html').includes('id="event-1854-ny-house-29-davis-carpenter-special"'));
assert(files.get('/atlas/years/1854.html').includes('/atlas/years/1853.html#event-1853-ny-house-29-davis-carpenter-special'));
assert(!eventsOf(1854).some(e=>e.name==='Davis Carpenter'));
assert(sameSeat(1855,'OH','20').some(e=>e.to==='Opposition'&&e.from==='Free Soil'&&e.kind==='alignment'));
assert(sameSeat(1856,'IL','8').some(e=>e.kind==='vacancy'&&e.note.includes('135 to 5')));
assert(sameSeat(1857,'IA','Class 3').some(e=>e.kind==='vacancy'&&e.note.includes('28 to 18')));
for(const y of [1858,1859])assert.equal(eventsOf(y).filter(e=>e.kind==='ruling'&&e.state==='IN'&&e.chamber==='senate').length,2);
assert(sameSeat(1859,'SD','territorial delegate').some(e=>e.kind==='dispute'&&e.name==='Jefferson P. Kidder'));
assert(sameSeat(1860,'NE','territorial delegate').some(e=>e.kind==='contest'&&e.sourceIds.includes('UNION_ABSTRACT')&&e.name==='Samuel Gordon Daily'));
assert(allEvents.filter(e=>e.kind==='vacancy'&&e.chamber==='senate'&&e.year>=1851&&e.year<=1859).length>=27);
assert(allEvents.filter(e=>e.kind==='vacancy'&&e.chamber==='senate'&&e.year>=1836&&e.year<=1850).length>=70);
assert(sameSeat(1835,'TN','Class 2').some(e=>e.name==='Hugh Lawson White'&&e.kind==='alignment'&&e.to==='Anti-Jacksonian'));
assert.equal(sameSeat(1836,'MS','at-large').find(e=>e.kind==='special').from,'Anti-Jacksonian');
assert.deepEqual(sameSeat(1836,'NY','30').map(e=>e.to),['Vacant','Whig']);
assert.equal(sameSeat(1838,'MS','at-large').filter(e=>e.kind==='vacancy'&&e.date==='February 5, 1838').length,2);
assert.deepEqual(sameSeat(1840,'NJ','at-large').filter(e=>e.kind==='ruling').map(e=>e.date),['March 10, 1840','July 16, 1840']);
assert(sameSeat(1842,'TN','Class 1').some(e=>e.kind==='vacancy'&&e.name==='Alfred O. P. Nicholson'));
assert.deepEqual(sameSeat(1848,'WI','territorial delegate').map(e=>e.kind),['vacancy','special']);
assert(sameSeat(1849,'WI','territorial delegate').some(e=>e.kind==='ruling'&&e.note.includes('124 to 62')));
const iowaFirst=eventsOf(1848).filter(e=>e.state==='IA'&&e.chamber==='senate'&&e.kind==='delayed');
assert.deepEqual(iowaFirst.map(e=>e.seat+' '+e.name).sort(),['Class 2 George W. Jones','Class 3 Augustus C. Dodge']);
assert(iowaFirst.every(e=>e.date==='December 7, 1848'&&e.note.includes('38 to 19')&&e.sourceIds.includes('JOURNAL_IOWA_ROLL')&&e.sourceIds.includes('JOURNAL_IALEG')));
assert.deepEqual(sameSeat(1849,'IL','Class 3').map(e=>e.kind),['vacancy','special']);
assert.deepEqual(sameSeat(1856,'KS','territorial delegate').map(e=>e.kind),['vacancy','special']);
assert(sameSeat(1856,'NM','territorial delegate').some(e=>e.kind==='contest'&&e.name==='Miguel Antonio Otero'));
assert(sameSeat(1857,'KS','territorial delegate').some(e=>e.kind==='ruling'&&e.note.includes('96 to 87')));
assert.deepEqual(sameSeat(1799,'NJ','Class 1').map(e=>e.kind),['ballot','ballot','special']);
assert.deepEqual(sameSeat(1814,'OH','Class 1').map(e=>e.kind),['vacancy','ballot','ballot','special']);
for(const [y,k,cl] of [[1816,'NC','Class 2'],[1818,'GA','Class 2']]){
  assert.deepEqual(sameSeat(y,k,cl).map(e=>e.kind),['vacancy','ballot','ballot','special']);
}
assert(sameSeat(1812,'LA','Class 2').some(e=>e.kind==='vacancy'&&e.note.includes('second ballot in 1812')));
const sixth = [1790,1791,1792].flatMap(y=>sameSeat(y,'MA','6'));
assert.deepEqual(sixth.map(e=>e.kind),[...Array(8).fill('ballot'),'delayed']);
assert.equal(sixth.at(-1).date,'April 2, 1792');
assert(sixth[3].note.includes('1,039')&&sixth[3].note.includes('1,038'));
assert.deepEqual(sameSeat(1809,'MA','7').map(e=>e.kind),['revote','ruling','contest']);
assert.deepEqual(sameSeat(1794,'PA','Class 1').map(e=>e.kind),['vacancy','special']);
assert.deepEqual(sameSeat(1808,'OH','Class 1').map(e=>e.kind),['ruling','vacancy','special']);
assert.deepEqual(sameSeat(1814,'NJ','3').map(e=>e.kind),['vacancy','special']);
assert(eventsOf(1795).some(e=>e.kind==='alignment'&&e.name==='James Gunn'&&e.to==='Federalist'));
assert(eventsOf(1794).some(e=>e.kind==='ruling'&&e.name==='Kensey Johns'&&e.note.includes('refused')));
assert.equal(allEvents.filter(e=>e.kind==='vacancy'&&e.year<=1815&&e.chamber==='senate'&&/ (died|resigned)\./.test(e.note)).length,95);
assert.equal(allEvents.filter(e=>e.kind==='expulsion').length,18);
assert.deepEqual(sameSeat(1863,'IA','2').map(e=>[e.kind,e.date]),[['ruling','January 20, 1863'],['ruling','January 21, 1863']]);
assert(eventsOf(1861).some(e=>e.name==='John C. Breckinridge'&&e.sourceIds.includes('TRACE_ROLL_S037')&&e.note.includes('37 votes')));
assert(allEvents.filter(e=>e.kind==='appointment').length>=178);
assert(eventsOf(1797).some(e=>e.kind==='expulsion'&&e.name==='William Blount'));
assert.deepEqual(sameSeat(1834,'KY','5').map(e=>[e.kind,e.date]),[['ruling','June 12, 1834'],['special','December 1, 1834']]);
assert.equal(eventsOf(1859).filter(e=>e.kind==='alignment'&&e.to==='Anti-Lecompton Democrat').length,5);
assert.equal(eventsOf(1861).filter(e=>e.date==='July 11, 1861'&&e.kind==='expulsion'&&e.chamber==='senate').length,10);
assert.equal(eventsOf(1861).filter(e=>e.date==='March 14, 1861'&&e.kind==='vacancy'&&e.chamber==='senate').length,6);
assert.deepEqual(eventsOf(1862).filter(e=>e.state==='LA'&&e.kind==='special'&&e.chamber==='house').map(e=>e.name),['Benjamin F. Flanders','Michael Hahn']);
for(const [seat,leaving,appointed] of [['Class 1','Trusten Polk','John B. Henderson'],['Class 3','Waldo P. Johnson','Robert Wilson']]){
  assert.deepEqual(sameSeat(1862,'MO',seat).map(e=>[e.kind,e.name]),[['expulsion',leaving],['appointment',appointed]]);
}
assert(eventsOf(1869).some(e=>e.state==='AR'&&e.name==='James T. Elliott'&&e.before==='James Hinds'&&e.kind==='special'));
assert.deepEqual(sameSeat(1880,'GA','Class 3').map(e=>[e.kind,e.date]),[['appointment','May 26, 1880'],['special','November 16, 1880']]);
assert.deepEqual([1897,1898].flatMap(y=>sameSeat(y,'OH','Class 1')).map(e=>e.kind),['appointment','special']);
console.log('Verified '+eventIds.size+' congressional events and '+portraitsSpecial.size+' credited images across '+specialYears.length+' years.');
const ranges = JSON.parse(files.get('/atlas/data/elections.json'));
const contests = ranges.flatMap(r=>JSON.parse(files.get(r.path)).elections);
assert.deepEqual(contests.map(e=>e.year),[1789,...Array.from({length:59},(_,i)=>1792+4*i)]);
assert.deepEqual(yearData.midterms.map(m=>m.year),Array.from({length:60},(_,i)=>1790+4*i));
assert.equal(yearData.houseElections.length,120);
const archivePDFs = new Set();
let rowsChecked=0;
for (const [index,e] of contests.entries()) {
  const html = files.get(e.path);
  const previous = contests[index-1];
  assert.equal(e.changes.baseline,previous?.year??null);
  const groups = Object.values(e.changes.groups).flat();
  assert.deepEqual(groups.sort(),Object.keys(A.states.states).sort());
  assert.deepEqual(e.changes.directions.flatMap(group=>group.states).sort(),e.changes.groups.changed.slice().sort());
  assert(e.sourceIds.includes('E'+e.year) && (!previous || e.sourceIds.includes('E'+previous.year)));
  const totals = new Map();
  for(const [code,row] of Object.entries(e.states)) {
    ++rowsChecked;
    assert(row.allocations.length && row.electoralVotes>0);
    assert.equal(row.split,row.allocations.length>1);
    for(const {candidate,votes} of row.allocations) totals.set(candidate,(totals.get(candidate)||0)+votes);
    if(e.year>=2012) for(const key of ['ascertainment','vote']) {
      const pdf = row.certificates[key];
      assert.equal(new URL(pdf).origin,'https://www.archives.gov');
      assert(pdf.endsWith('.pdf') && html.includes(h(pdf)) && files.get('/atlas/states/'+code+'.html').includes(h(pdf)));
      archivePDFs.add(pdf);
    }
  }
  assert.deepEqual(Object.fromEntries(totals),Object.fromEntries(e.totals.map(t=>[t.candidate,t.votes])),String(e.year));
  assert.equal(e.images.length,2);
  const ld = JSON.parse(repeated(html, /<script type="application\/ld\+json">(.+?)<\/script>/gs)[0]);
  for (const pic of e.images) {
    const credit = credits.get(pic.src);
    assert(credit && pic.credit.includes(credit.creator) && credit.license===pic.rights);
    assert(pic.alt && fs.statSync(path.join(root,pic.src)).size>1000);
    assert.equal(sources.get(pic.sourceId).url,credit.sourceUrl);
    assert(e.sourceIds.includes(pic.sourceId));
    assert(ld.image.some(node=>node.contentUrl===origin+pic.src && node.creditText===pic.credit));
  }
}
assert.equal(rowsChecked,2340);
assert.equal(archivePDFs.size,408);
// Every midterm is a public reading record as well as an interactive comparison.
const midtermMaps=JSON.parse(files.get(yearData.midtermData)).flatMap(chunk=>JSON.parse(files.get(chunk.path)).records);
assert.deepEqual(midtermMaps.map(r=>r.year),yearData.midterms.map(r=>r.year));
const chamberTotals = (rows,key) => rows.reduce((n,g)=>n+(g[key]??0),0);
const houseSize = y=>yearData.houseElections.find(t=>t.year===y).seats;
const senateSize = y=>window.ATLAS_MIDTERM_RECORDS.national[y].seats;
const generalMaps=JSON.parse(files.get(yearData.congressData)).flatMap(chunk=>JSON.parse(files.get(chunk.path)).records);
assert.deepEqual(generalMaps.map(r=>r.year),Array.from({length:60},(_,i)=>i?1788+4*i:1789));
assert.deepEqual(generalMaps.map(r=>r.year),yearData.presidentialCongresses.map(r=>r.year));
const generalImages=new Set(),midtermImages=new Set();
for(const map of [...midtermMaps,...generalMaps]) {
  const presidential=window.ATLAS_CONGRESS.presidentialStops.includes(map.year);
  const series=presidential?yearData.presidentialCongresses:yearData.midterms;
  const m=series.find(t=>t.year===map.year);
  if(!presidential)assert.equal(m.path.split('#')[0],m.mapPath.split('#')[0]);
  const html=files.get(m.mapPath.split('#')[0]);
  const ld=JSON.parse(repeated(html, /<script type="application\/ld\+json">(.+?)<\/script>/gs)[0]);
  assert.equal(map.previous,map.year===1789?null:map.year===1790?1789:map.year-2);
  assert.equal(map.states.length,51);
  assert.equal(new Set(map.states.map(s=>s.code)).size,51);
  assert(map.sourceIds.includes('H15') && map.sourceIds.includes('MID_SENATE'));
  assert(map.sourceIds.every(id=>sources.has(id)));
  assert(html.includes(presidential?'id="congress-map"':'id="midterm-map"') && html.includes('href="'+m.mapData+'"'));
  for(const [chamber,size] of [[map.house,houseSize],[map.senate,senateSize]]){
    assert.equal(chamberTotals(chamber.national,'from'),map.previous?size(map.previous):0);
    assert.equal(chamberTotals(chamber.national,'to'),size(map.year));
    for(const {from,to,change} of chamber.national)
      assert.equal(change,from===null||to===null?null:to-from);
  }
  for(const s of map.states) {
    if(s.code!=='DC')assert(sources.has(s.senate.rosterSourceId));
    for(const [type,record] of [['delegations',s.house],['senators',s.senate]]){
      assert(html.includes('id="'+type+'-'+s.code+'"'));
      if(!map.previous)assert.equal(record.before,null);
      else assert(record.before);
      for(const value of [record.before??'No earlier Congress',record.after,record.change])assert(value&&html.includes('<td>'+h(value)+'</td>'));
    }
    for(const seats of [s.house.seats,s.house.priorSeats])
      if(seats)assert(Object.values(seats).every(n=>Number.isInteger(n)&&n>0));
    for(const group of [s.senate.classes,s.senate.priorClasses])
      if(group)assert(Object.keys(group).length<=2 && Object.entries(group).every(([key,[name]])=>/^[123]$/.test(key)&&name));
  }
  if(map.year>=1920)assert.equal(map.states.reduce((n,s)=>n+Object.values(s.house.seats||{}).reduce((p,v)=>p+v,0),0),map.year===1960?437:map.year===1958?436:map.year===2018?434:435);
  assert(m.images.length>=2);
  if(presidential)assert(m.account.length>115 && html.includes(h(m.account)));
  if(presidential)assert(html.includes('mode=general') && html.includes('mode=general&amp;chamber=senate'));
  assert.deepEqual(m.senate,map.senate.national);
  assert(map.house.returnIds.length===(map.previous?2:1));
  for(const pic of m.images){
    const credit=credits.get(pic.src);
    assert(pic.alt && pic.credit===credit.creator && pic.rights===credit.license);
    assert.equal(credit.sourceUrl,sources.get(pic.sourceId).url);
    assert(m.sourceIds.includes(pic.sourceId) && html.includes('alt="'+h(pic.alt)+'"'));
    assert(fs.statSync(path.join(root,pic.src)).size>1000);
    assert(ld.image.some(i=>i.contentUrl===origin+pic.src&&i.creditText===pic.credit));
    if(pic.src.startsWith('/assets/elections/'))(presidential?generalImages:midtermImages).add(pic.src);
  }
}
const generalState=(year,code)=>generalMaps.find(t=>t.year===year).states.find(t=>t.code===code);
assert.equal(generalState(1789,'NY').house.category,'split');
assert.equal(generalState(1789,'NY').senate.classes,null);
assert.equal(generalState(1800,'VA').house.seats['Democratic-Republican'],18);
assert.equal(generalState(1980,'WA').senate.category,'red');
assert.match(generalState(2020,'GA').senate.after,/Ossoff.*Warnock/);
assert(generalImages.size>=110);
console.log('Verified 60 presidential cycles in both chambers, 6,120 state records, sources and '+generalImages.size+' congressional images.');
const midState=(year,code)=>midtermMaps.find(t=>t.year===year).states.find(s=>s.code===code);
assert.equal(midState(1866,'AL').house.seats.Republican,6);
assert.match(midState(1866,'AL').house.after,/1868/);
assert.match(midState(1974,'NH').senate.after,/unrecorded/);
assert.equal(midState(1994,'CO').senate.category,'red');
assert.equal(midState(2018,'NC').house.category,'size');
assert.equal(midtermMaps.at(-1).states.filter(s=>s.senate.candidate).length,35);
assert.equal(midtermMaps.at(-1).states.filter(s=>s.senate.status==='certified').length,22);
assert(midtermImages.size>=62);
console.log('Verified both chambers for 60 midterms, 6,120 jurisdiction comparisons and '+midtermImages.size+' historical plates.');

for (const [year,code] of [[1796,'SC'],[1800,'MD'],[1892,'ND']])
  assert.equal(contests.find(e=>e.year===year).states[code].party,'TIE');
assert.deepEqual(contests.at(-1).changes.groups.changed,['AZ','GA','MI','NV','PA','WI']);
assert(contests.find(e=>e.year===1964).changes.groups.gained.includes('DC'));
assert(contests.find(e=>e.year===2008).changes.groups.divided.includes('NE'));
for (const row of yearData.years) {
  const html = files.get(row.path);
  const cycle = yearData.houseElections.findLast(c=>c.year<=row.year);
  assert.equal(row.houseYear,cycle.year);
  assert(cycle.groups.length && cycle.changes.length===cycle.groups.length);
  assert(html.includes('id="house"') && html.includes('id="changes"') && html.includes('href="/atlas/sources/H15.html"'));
  for (const image of contests.find(e=>e.year===row.presidentialYear).images)
    assert(html.includes('src="'+h(image.src)+'"') && html.includes('alt="'+h(image.alt)+'"') && html.includes('href="'+h(image.sourceUrl)+'"'));
}
console.log('Verified 2,340 allocations, 408 certificate links, 120 House cycles and 60 illustrated elections.');
const rosterPortraits = new Set();
for (const {year, officeholders: record} of JSON.parse(files.get('/atlas/data/years.json')).years) {
  const html = files.get('/atlas/years/' + year + '.html');
  const meta = JSON.parse(repeated(html, /<script type="application\/ld\+json">(.+?)<\/script>/gs)[0]);
  const members = [...record.president, ...record.vicePresident, ...record.cabinet.flatMap(group => group.members)];
  for (const member of members.filter(member => member.name)) {
    const {portrait, party, biographyUrl} = member;
    const asset = new URL(portrait.src).pathname;
    const credit = credits.get(asset);
    assert(asset.startsWith('/assets/officeholders/') && fs.statSync(path.join(root, asset)).isFile());
    assert(party && html.includes(h(party)) && html.includes(h(biographyUrl)), 'Missing biography in ' + year);
    assert(credit && credit.license && credit.sourceUrl === portrait.sourceUrl && credit.creator === portrait.credit);
    assert(html.includes('alt="' + h(portrait.alt) + '" src="' + asset + '"') &&
      html.includes(h(credit.creator)) && html.includes(h(credit.sourceUrl)) && html.includes(h(credit.rightsSourceUrl)));
    assert(meta.image.some(img => img.contentUrl === portrait.src && img.creditText === portrait.credit));
    assert(appointments.has(member.profilePath), 'Missing profile in ' + year);
    assert(html.includes('href="' + member.profilePath + '"'), 'Missing biography link in ' + year);
    linkedAppointments.add(member.profilePath);
    rosterPortraits.add(asset);
  }
}
assert.deepEqual(linkedAppointments,appointments);
assert.equal(rosterPortraits.size, Array.from(credits.keys()).filter(key => key.startsWith('/assets/officeholders/')).length);
const evolutionPath = '/atlas/years/evolution.html';
const evolutionPage = files.get(evolutionPath);
const evolutionSchema = JSON.parse(repeated(evolutionPage,/<script type="application\/ld\+json">(.+?)<\/script>/gs)[0]);
const evolutionChapters = JSON.parse(files.get('/atlas/data/years.json')).chapters;
assert.deepEqual(Object.keys(G.byYear).map(Number),A.content.chapters.map(chapter=>chapter.year).sort((a,b)=>a-b));
for (const chapter of evolutionChapters) {
  const images = G.byYear[chapter.year];
  assert.equal(new Set(images.map(image=>image.src)).size,3,'Three distinct archival images for '+chapter.year);
  assert.deepEqual(chapter.images,images.map(image=>({...image,src:origin+image.src})));
  const period = evolutionPage.split('id="year-'+chapter.year+'"')[1]?.split(/<h2 id="year-\d+"/)[0];
  for (const image of images) {
    const credit = credits.get(image.src);
    assert(credit?.license && credit?.rightsSourceUrl && credit.sourceUrl===sources.get(image.sourceId)?.url,
      'Missing gallery provenance for '+image.src);
    assert(image.alt && fs.statSync(path.join(root,image.src)).isFile(),'Missing gallery asset or alternative '+image.src);
    assert(period?.includes('src="'+h(image.src)+'"') && period.includes('alt="'+h(image.alt)+'"') &&
      period.includes('href="/atlas/sources/'+image.sourceId+'.html"'),'Missing image or record in '+chapter.year);
    assert(evolutionSchema.image.some(item=>item['@type']==='ImageObject' && item.contentUrl===origin+image.src &&
      item.caption===image.caption && item.creditText===image.credit),'Gallery metadata for '+image.src);
  }
}
const partyData = new Map([...files].filter(([file])=>/^\/atlas\/data\/parties-\d+\.json$/.test(file))
  .flatMap(([,text])=>JSON.parse(text)).map(record=>[record.id,record]));
for (const p of C.profiles) {
  const f = '/atlas/parties/'+p.id+'.html', ids = pages.get(f).ids;
  assert(p.sourceIds.length && p.sourceIds.every(id=>ids.includes(id)),'Evidence '+f);
  for (const section of p.sections.filter(section=>section.connection)) {
    const comparison = section.connection;
    const other = partyData.get(comparison.id);
    assert(other?.sections.some(candidate => candidate.connection?.id===p.id &&
      candidate.connection.kind===comparison.kind && candidate.heading===section.heading),'Missing reciprocal party connection '+section.id);
    assert(comparison.sourceIds.every(id=>ids.includes(id) &&
      section.paragraphs.some(paragraph=>paragraph.includes(id))),'Uncited party connection '+section.id);
    assert.deepEqual(partyData.get(p.id).sections.find(candidate=>candidate.id===section.id)?.connection,
      comparison,'Missing structured party connection '+section.id);
    assert(files.get(f).includes('href="/atlas/parties/'+other.id+'.html"'),'Missing related party link '+section.id);
  }
  for (const section of p.sections.filter(section=>section.image)) {
    const image = section.image, credit = credits.get(image.src);
    assert(credit?.license && credit?.rightsSourceUrl && credit.sourceUrl===sources.get(image.sourceId).url,'Missing archival credit '+image.src);
    assert(fs.statSync(path.join(root,image.src)).isFile() && ids.includes(image.sourceId),'Missing archival image or citation '+f);
    const structured = JSON.parse(repeated(files.get(f),/<script type="application\/ld\+json">(.+?)<\/script>/gs)[0]);
    assert(structured.image?.some(item=>item['@type']==='ImageObject' && item.contentUrl===origin+image.src &&
      item.caption===image.caption && item.creditText===image.credit),'Missing structured image description '+f);
    const documented = partyData.get(p.id).sections.find(item=>item.id===section.id)?.image;
    assert.deepEqual(documented,{...image,src:origin+image.src},'Missing public image data '+f);
  }
  if (p.isLocalAddition) {
    assert(new Set(p.sourceIds).size>=4 && p.sections.length>=3 && p.coverage.stateCodes.length,'Local record '+f);
    assert(p.sourceIds.every(id=>p.sections.some(s=>s.paragraphs.some(v=>v.includes(id)))),'Unused local reference '+f);
  }
}
for(const id of sources.keys()) assert(pages.has('/atlas/sources/'+id+'.html'),id);
for (const q of Q) assert(pages.has('/atlas/questions/'+q.id+'.html'),q.id);
for (const code of Object.keys(A.states.states)) assert(pages.has('/atlas/states/'+code+'.html'),code);
for (let y=1789;y<=2026;y++) assert(pages.has('/atlas/years/'+y+'.html'),String(y));
assert(/<nav [^>]*>[^\n]*id="install-link"[^\n]*<\/nav>/.test(home));
assert(!/patriotic-hero|profile-count|hero-flag-ribbon|hero-facts/.test(home));
assert(home.includes('class="timeline-panel"')&&home.includes('data-mapmode="special"'));
assert(home.includes('<section class="reading-start"') && home.includes('href="/atlas/index.html"') && home.includes('href="/atlas/years/index.html"'));
const labels = require('../../source-labels.js');
for (const [id, s] of sources) {
  const html = files.get('/atlas/sources/' + id + '.html');
  const part = labels.passage(id, s.title);
  if (part) assert(html.includes('<span lang="' + part.lang + '">' + h(part.text) + '</span>'), 'Title language ' + id);
  assert(!/^\d{1,2}$/.test(s.title), 'Check for an issue number used as the source title ' + id);
}
assert.equal(sources.get('APH_AGR06').title, 'Were the Populists Prophets?');
assert.equal(labels.language('REF_304'), 'haw');
assert.equal(labels.language('REF_334'), 'es');
console.log('Crawled',edges,'internal links and',tables,'tables. Checked accessibility, JSON-LD, data, evidence and sitemap.');
// Browser errors, missing dependencies and accessibility violations must stop the release.
for (const suite of ['keyboard.cjs','discovery-check.cjs','rendered.cjs']) {
  require('node:child_process').execFileSync(process.execPath,[path.join(__dirname,suite)],{stdio:'inherit'});
}
