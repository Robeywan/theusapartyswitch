/* The atlas is buildless and works without a network connection; primary-source links require internet. */
(() => {
'use strict';
const F=window.ATLAS_FLAGS, A=window.ATLAS_DATA, E=A.elections.elections.slice().sort((a,b)=>a.year-b.year), C=A.content.chapters.slice().sort((a,b)=>a.year-b.year), G=A.geometry.states, P=A.elections.parties;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const updateDate=A.content.update.asOfDate,updateLabel=new Date(updateDate+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
const sourceMap=new Map(A.content.sources.map(s=>[s.id,s])), stateMap=new Map(G.map(s=>[s.id,s]));
const guideFragment = hash => /^#guide-(?:[0-6]|companion|manuscript)$/.test(hash);
const firstGuideSection = guideFragment(location.hash) ? location.hash : '';
const params = new URLSearchParams(firstGuideSection ? 'view=guide' : location.hash.slice(1));
let lastRoute = location.hash;
const HOME_YEAR = 2026, comparisons = window.ATLAS_COMPARISON, congress = window.ATLAS_CONGRESS, special = window.ATLAS_SPECIAL;
function comparisonBase() {
  return model.baseline ? E.find(item => item.year === model.baseline) : comparisons.previous(election());
}
function comparisonCell(row) {
  return row ? leadingParty(row) + ' · ' + row.electoralVotes + (row.electoralVotes===1 ? ' elector listed · ' : ' electors listed · ') + comparisons.votes(row) : 'No recorded allocation';
}
function houseResult() {
  const entry = comparisons.houseAt(model.year);
  return '<h3 class="section-label">U.S. House · ' + entry.year + ' cycle</h3>' + comparisons.houseText(entry,esc);
}
function timelineRoute(route) {
  const year = clamp(Number(route.get('y')) || HOME_YEAR);
  const mode = route.get('mode');
  const historical = (mode==='special'||mode==='general') ? mode :
    mode==='congress' || (!mode && year!==HOME_YEAR && congress.stops.includes(year)) ? 'congress' : null;
  const midterms = mode === 'midterms' || (year === HOME_YEAR && !route.has('mode'));
  return {
    year: mode==='special' ? year : historical ? congress.at(year,historical) : midterms ? HOME_YEAR : year,
    chamber: route.get('chamber')==='senate'?'senate':'house',
    mode: historical ? historical : midterms ? 'midterms' : mode === 'changes' ? 'changes' : 'election',
    baseline: E.find(e => e.year === Number(route.get('b')))?.year || null,
  };
}
const model={...timelineRoute(params),state:stateMap.has(params.get('s'))?params.get('s'):null,panel:stateMap.has(params.get('s'))?'state':'story',view:['atlas','parties','evolution','library','guide'].includes(params.get('view'))?params.get('view'):'atlas',timer:null};
if (['story', 'evidence', 'state'].includes(params.get('panel'))) model.panel = params.get('panel');
function clamp(y){return Math.min(2026,Math.max(1789,Math.round(y)))}
function election(y=model.year){return E.filter(e=>e.year<=y).at(-1)||E[0]}
function chapter(y=model.year){return C.filter(c=>c.year<=y&&(c.year!==1959||y===1959)).at(-1)||C[0]}
function party(code){return P[code]||{name:code||'No electoral votes',color:'#cbd1cf'}}
function bodyArray(x){return Array.isArray(x)?x:typeof x==='string'?[x]:[]}
function citationText(text){return esc(text).replace(/\[([^\]]+)\]/g,(whole,keys)=>{let ids=keys.split(/[;,]/).map(x=>x.trim());if(!ids.some(x=>sourceMap.has(x)))return whole;return ids.map(id=>sourceMap.has(id)?`<button class="source-cite" data-source="${esc(id)}" aria-label="[${esc(id)}] View source ${esc(sourceMap.get(id).title)}" title="View source ${esc(id)}">[${esc(id)}]</button>`:esc(id)).join(' ')});}
function paragraphs(x,limit){let a=bodyArray(x);return(limit?a.slice(0,limit):a).map(p=>`<p>${citationText(p)}</p>`).join('')}
function safeUrl(u){try{let x=new URL(u);return ['http:','https:'].includes(x.protocol)?x.href:'#'}catch{return '#'}}
function sourceDateText(s){if(s.sourceDateLabel)return s.sourceDateLabel;const value=s.publishedAt||s.updatedAt||s.date;return value?'Source date: '+value:s.year?'Document year: '+s.year:''}
function sourceCard(s,compact=false){let url=safeUrl(s.url||''),kind=s.kind||'Source';if(compact)return `<a class="source-link" href="${esc(url)}" target="_blank" rel="noopener"><small>${esc(s.id)} · ${esc(kind)}</small>${window.atlasSourceTitle(s,esc)} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>`;return `<article class="source-card" id="source-${esc(s.id)}" aria-labelledby="source-title-${esc(s.id)}"><p class="eyebrow">${esc(s.id)} <span class="document-kind">${esc(kind)}</span></p><h2 id="source-title-${esc(s.id)}"><a class="record-link" href="/atlas/sources/${encodeURIComponent(s.id)}.html">${window.atlasSourceTitle(s,esc)}</a></h2>${sourceDateText(s)?`<p class="source-record-date">${esc(sourceDateText(s))}</p>`:""}${s.profiles?`<p class="source-byline">${esc(s.publisher)} · ${esc(s.profiles.join(" / "))}</p>`:""}${s.description?`<p>${esc(s.description)}</p>`:''}${url!=='#'?`<a href="${esc(url)}" target="_blank" rel="noopener" >Open original source <span aria-hidden="true">↗</span><span class="sr-only"> for ${window.atlasSourceTitle(s,esc)} in a new tab</span></a>`:'<span class="muted">See manuscript source register for access details.</span>'}</article>`}
function chapterSources(c=chapter()){if(isCongress() && c===chapter())return midterm().sourceIds.map(id=>sourceMap.get(id)).filter(Boolean);let ids=new Set();if(model.mode==='changes'&&c===chapter()&&comparisonBase())ids.add('E'+comparisonBase().year);(c.sourceIds||[]).forEach(id=>ids.add(id));let en=(A.content.elections||[]).find(x=>x.year===election(c===chapter()?model.year:c.year).year);(en?.sourceIds||[]).forEach(id=>ids.add(id));(c.primarySourceIds||[]).forEach(id=>ids.add(id));if(c===chapter()){let mt=(A.content.midterms||[]).find(x=>x.year===model.year);(mt?.sourceIds||[]).forEach(id=>ids.add(id))}return [...ids].map(id=>sourceMap.get(id)).filter(Boolean)}
const era=(y)=>y<1824?'The first party system':y<1854?'Democrats and Whigs':y<1877?'Slavery, Civil War & Reconstruction':y<1929?'Industry, reform & the Solid South':y<1964?'The New Deal coalition':y<1994?'Civil rights & conservative mobilization':'Regional and ideological sorting';
const quick=[1789,1828,1860,1877,1896,1932,1948,1964,1968,1980,1994,2008,2016,2024,2025,2026];
const checkpointYears=[...new Set([...C.map(c=>c.year),...E.map(e=>e.year),...(A.content.midterms||[]).map(x=>x.year),1959,1965,2026])].sort((a,b)=>a-b);
$('#checkpoint-select').innerHTML='<option value="" disabled>Choose a checkpoint</option>'+checkpointYears.map(y=>`<option value="${y}">${y} · ${esc(C.find(c=>c.year===y)?.shortTitle||C.find(c=>c.year===y)?.title||(E.some(e=>e.year===y)?'Presidential election':y===2026?'Midterm election snapshot':'Midterm / historical checkpoint'))}</option>`).join('');
$$('.range-labels span').forEach((n,i,arr)=>{n.style.left=((Number(n.textContent)-1789)/237*100)+'%';n.style.transform=i===0?'none':i===arr.length-1?'translateX(-100%)':'translateX(-50%)'});
$('#quick-stops').innerHTML=quick.map(y=>`<button data-year="${y}" aria-label="${y}, show this year on the timeline" aria-controls="us-map story-content">${y}</button>`).join('');
$('#quick-stops').setAttribute('role', 'group');
$('#checkpoint-select').setAttribute('aria-label', 'Jump to a checkpoint');
$('#period-title').setAttribute('aria-describedby', 'year-label');
$('#checkpoint-select').setAttribute('aria-controls', 'us-map story-content');
$('#compare-year').setAttribute('aria-controls', 'us-map');
$('#year-range').setAttribute('aria-controls', 'us-map story-content');
for (const control of $$('.map-top [data-mapmode]')) control.setAttribute('aria-controls', 'us-map story-content');
$('#evolution-content').insertAdjacentHTML('beforebegin',
  '<span id="evolution-status" role="status" aria-atomic="true" class="sr-only"></span>');
$('#previous-year').setAttribute('aria-label', 'Previous year, back 1 yr');
$('#flag-info-toggle').removeAttribute('aria-label');
$('#flag-info-toggle').setAttribute('aria-labelledby', 'period-flag-label');
$('#flag-info-toggle').setAttribute('aria-describedby', 'flag-description');
$('#flag-info-toggle').insertAdjacentHTML('afterend', '<span class="sr-only" id="flag-description"></span>');
$('#next-year').setAttribute('aria-label', 'Next year, forward 1 yr');
for (const [view, path, label] of [
  ['library', 'sources', 'Browse the complete source index'],
  ['guide', 'guide', 'Open the full reading guide']
]) {
  const link = document.createElement('a');
  link.href = '/atlas/' + path + '/index.html';
  link.className = 'reading-link';
  link.textContent = label;
  $('#' + view + '-view .page-intro > p:not(.eyebrow)').after(link);
}
$('#compare-year').innerHTML='<option value="auto">Previous election</option>'+E.map(e=>`<option value="${e.year}">${e.year}</option>`).join('');
$('#evolution-select').innerHTML=C.map(c=>`<option value="${esc(c.id)}">${c.year} · ${esc(c.title)}</option>`).join('');
$('#source-kind').innerHTML+=[...new Set(A.content.sources.map(s=>s.kind||'Source'))].sort().map(k=>`<option value="${esc(k)}">${esc(k)}</option>`).join('');
function updateHash() {
  const p = new URLSearchParams({y: model.year});
  if (model.state) p.set('s', model.state);
  if (model.panel !== (model.state ? 'state' : 'story')) p.set('panel', model.panel);
  if (model.mode !== 'election' || congress.stops.includes(model.year)) {
    p.set('mode', model.mode);
    if (isCongress() && model.chamber==='senate') p.set('chamber',model.chamber);
    if (model.mode === 'changes' && model.baseline) p.set('b', model.baseline);
  }
  if (model.view !== 'atlas') p.set('view', model.view);
  if (model.view === 'parties') {
    for (const [key, value] of Object.entries(window.ATLAS_PARTY_DIRECTORY?.route() || {})) {
      if (value) p.set(key, value);
    }
  }
  history.replaceState(null, '', '#' + p.toString());
  lastRoute = location.hash;
}
function setYear(y,sync=true){
  const old=model.year;
  model.year=clamp(Number(y));
  if (isCongress() && !chamberStops().includes(model.year)) model.mode='election';
  if (!isCongress() && model.year===2026 && old!==2026) model.mode='midterms';
  else if (model.year!==2026 && model.mode==='midterms') model.mode='election';
  render();
  if(sync)updateHash();
}
function chooseCheckpoint(value){
  const y=Number(value);
  if (congress.stops.includes(y) && y!==HOME_YEAR && model.mode!=='changes' && !isGeneral() && !isSpecial()) model.mode='congress';
  setYear(y);
}
function currentHeading() {
  if (model.view === 'parties' && $('#party-directory-index').hidden) return $('#party-profile-title');
  return $('#' + model.view + '-view h1');
}
function focusHeading(target, reveal = false) {
  if (!target) return;
  target.tabIndex = -1;
  target.focus({preventScroll: true});
  // At high zoom a page heading may begin below the entire navigation bar.
  if (reveal) target.scrollIntoView({block: 'nearest', behavior: 'instant'});
}

function showView(view, scroll = true, moveFocus = scroll) {
  if (scroll && view !== model.view) history.pushState(null, '', location.href);
  model.view = view;
  document.body.dataset.view = view;
  $$('.view').forEach(n => n.hidden = n.id !== view + '-view');
  for (const n of $$('.nav-btn')) {
    const active = n.dataset.view === view;
    n.classList.toggle('active', active);
    if (active) n.setAttribute('aria-current', 'page');
    else n.removeAttribute('aria-current');
  }
  if (view === 'parties') window.ATLAS_PARTY_DIRECTORY?.render();
  if (view === 'evolution') renderEvolution();
  if (view === 'library') renderLibrary();
  if (view === 'guide') renderGuide();
  if (view !== 'atlas') stop();
  updateHash();
  const heading = currentHeading();
  const titles = {atlas: 'Map and timeline', parties: 'Party directory', guide: 'Reading the atlas',
    evolution: 'Party evolution', library: 'Source library'};
  const title = view === 'parties' && heading?.id === 'party-profile-title' ? heading.textContent : titles[view];
  document.title = title + ' | American Political History';
  if (scroll) {
    window.scrollTo({top: 0, behavior: 'instant'});
  }
  if (moveFocus) focusHeading(heading, true);

}
function goHome(){stop();Object.assign(model,timelineRoute(new URLSearchParams()),{state:null});window.ATLAS_PARTY_DIRECTORY?.reset();setPanel('story');render();showView('atlas')}
const panelTabs = $$('.panel-tabs [data-panel]');
const panelBody = $('#story-content');
panelBody.setAttribute('role', 'tabpanel');
panelBody.tabIndex = 0;
for (const tab of panelTabs) {
  tab.id = 'tab-' + tab.dataset.panel;
  tab.setAttribute('aria-controls', panelBody.id);
}

function setPanel(panel) {
  model.panel = panel;
  renderPanel();
}

$('.panel-tabs').addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const i = panelTabs.indexOf(event.target);
  const n = panelTabs.length;
  const target = {ArrowLeft: (i+n-1)%n, ArrowRight: (i+1)%n, Home: 0, End: n-1}[event.key];
  if (i < 0 || !Number.isInteger(target)) return;
  event.preventDefault();
  setPanel(panelTabs[target].dataset.panel);
  panelTabs[target].focus();
  updateHash();
});
function inactiveReason(id,e=election()){
 const info=A.states?.states?.[id]||A.states?.[id]||{}, admission=Number(info.year||info.admissionYear||info.admitted||0);
 if(e.excludedStates?.[id]?.note)return e.excludedStates[id].note;
 if(id==='AK'&&model.year<1959)return 'Alaska entered the Union January 3, 1959; first presidential election in 1960.';
 if(id==='HI'&&model.year<1959)return 'Hawaii entered the Union August 21, 1959; first presidential election in 1960.';
 if((id==='AK'||id==='HI')&&model.year===1959)return 'A state since 1959; first presidential electoral votes in 1960.';
 if(id==='DC'&&e.year<1964)return 'Washington, DC first cast presidential electoral votes in 1964 under the Twenty-third Amendment.';
 if(e.year===1789&&id==='NY')return 'New York failed to appoint electors in time for this election.';
 if(e.year===1789&&id==='NC')return 'North Carolina had not yet ratified the Constitution when this election occurred.';
 if(e.year===1789&&id==='RI')return 'Rhode Island ratified the Constitution in 1790.';
 if([1864,1868,1872].includes(e.year)&&['AL','AR','FL','GA','LA','MS','NC','SC','TN','TX','VA'].includes(id))return 'No accepted presidential electoral votes in this official table. Civil War, Reconstruction, or rejected returns affected participation.';
 if(admission&&admission>model.year)return 'Not yet a state in '+model.year+'; statehood in '+admission+'.';
 return 'No accepted presidential electoral votes recorded for this area in the '+e.year+' table. The outline is a modern geographic reference.';
}
function allocationText(s) {
  return (s?.allocations || []).map(a =>
    a.candidate + ', ' + party(a.party).name + ', ' + a.votes + (a.votes === 1 ? ' electoral vote' : ' electoral votes')
  ).join('. ');
}
const isGeneral = () => model.mode==='general';
const isSpecial = () => model.mode==='special';
const isCongress = () => isSpecial() || isGeneral() || model.mode==='congress';
const presidentialCycle = () => congress.presidentialStops.includes(model.year);
const chamberStops = () => isSpecial()?special.stops:congress.cycles(model.mode);
const cycleLabel = () => isSpecial()?'special elections and party changes':presidentialCycle()?'presidential year':'midterms';
const chamberName = () => model.chamber==='house'?'House':'Senate';
const midtermPath = (y,k) => '/atlas/years/'+y+'.html#'+(isSpecial()?'special':k?(model.chamber==='house'?'delegations-':'senators-')+k:presidentialCycle()?'congress-map':'midterm-map');
const midterm = () => isSpecial()?special.years[model.year]:presidentialCycle()?congress.years[model.year]:A.content.midterms.find(m=>m.year===model.year);
const midtermTable = () => isSpecial()?special.table(model.year,model.chamber):congress.table(model.year,model.chamber);
function midtermLegend(k){
  const {year,chamber}=model;
  if(isSpecial())return special.mark(year,chamber,k);
  return congress.mark(congress.row(year,chamber,k).category,year,chamber);
}
function midtermSummary(y){
  return ['house','senate'].map(ch=>'<div><b>'+(ch==='house'?'House':'Senate')+'</b> '+
    esc(congress.summary(y,ch))+'</div>').join('');
}
function drawCongressKey(){
  const {year:y,chamber}=model;
  const select=$('#midterm-year');
  if(select.dataset.mode!==model.mode){
    $('#cycle-name').textContent=isSpecial()?'Event year':isGeneral()?'Election year':'Midterm';
    select.innerHTML=chamberStops().map(t=>'<option value="'+t+'">'+t+'</option>').join('');
    select.dataset.mode=model.mode;
  }
  $('#midterm-year').value=String(y);
  $('#midterm-chamber').value=chamber;
  $('#congress-read').setAttribute('href',midtermPath(y));
  if(isSpecial()){specialKey();return}
  const b=congress.prior(y);
  const groups=new Map();
  for(const {id} of G){
    const key=congress.row(y,chamber,id).category;
    groups.set(key,(groups.get(key)||0)+1);
  }
  $('#map-kicker').textContent=(presidentialCycle()?'PRESIDENTIAL YEAR':'CONGRESSIONAL MIDTERMS')+' · '+(b?b+' → ':'')+y;
  $('#map-heading').textContent=chamberName()+(chamber==='house'?' delegations':y===2026?' contests':' rosters');
  $('#map-context').innerHTML='<div class="balance-lines">'+midtermSummary(y)+'</div><p class="balance-caption">'+
    (y===2026?'Reported incoming seats':'House returns and Senate opening counts')+(b?' · Change since the '+b+' cycle in parentheses':' · First Congress')+'</p>';
  $('#map-legend').innerHTML=[...groups].map(([key,n])=>{
    const [label,color,symbol]=congress.mark(key,y,chamber);
    return '<span class="legend-item"><i class="legend-swatch" style="background:'+color+'"></i><b aria-hidden="true">'+symbol+'</b> '+esc(label)+' · '+n+'</span>';
  }).join('');
  $('#map-note').innerHTML='<p>'+esc(congress.method(y,chamber))+'</p><p>'+(b?'National changes compare matching labels across Congresses. ':'')+'<a href="'+midtermPath(y)+'">See both national counts and the state tables</a></p>';
}
function specialKey(){
  const {year:y,chamber}=model;
  $('#map-kicker').textContent='BETWEEN REGULAR ELECTIONS · '+y;
  $('#map-heading').textContent=chamberName()+' events';
  $('#map-context').innerHTML='<div class="balance-lines">'+['house','senate'].map(ch=>
    '<div><b>'+(ch==='house'?'House':'Senate')+'</b> '+esc(special.count(special.list(y,ch)))+'</div>').join('')+'</div>';
  const groups=new Map();
  for(const {id} of G){
    const key=special.category(special.list(y,chamber,id));
    groups.set(key,(groups.get(key)||0)+1);
  }
  $('#map-legend').innerHTML=[...groups].map(([key,n])=>{
    const [label,color,symbol]=special.marks[key];
    return '<span class="legend-item"><i class="legend-swatch" style="background:'+color+'"></i><b aria-hidden="true">'+symbol+'</b> '+esc(label)+' · '+n+'</span>';
  }).join('');
  $('#map-note').innerHTML='<p>'+esc(special.scope)+' <a href="'+midtermPath(y)+'">Read the events and sources for both chambers</a></p>';
}
function specialStory(out,k){
  const y=model.year, events=special.list(y,null,k);
  const pictures=special.years[y].images.filter(p=>!k||p.states?.includes(k));
  const gallery=pictures.length?comparisons.figures(pictures,esc):'';
  const first=model.chamber, second=first==='house'?'senate':'house';
  const place=k?stateMap.get(k).name:'Congress';
  if(k)$('#state-context').textContent=y+' · SPECIAL ELECTIONS AND PARTY CHANGES';
  out.innerHTML='<p class="eyebrow">'+y+' · '+esc(place)+'</p><h2>Special elections and party changes</h2>'+
    '<p>'+esc(special.method)+'</p>'+(!k?gallery:'')+
    [first,second].map(ch=>{
      const items=events.filter(e=>e.chamber===ch);
      return '<h3 class="section-label">'+(ch==='house'?'House':'Senate')+' · '+esc(special.count(items))+'</h3>'+
        (ch==='senate'&&items.length&&y<=1913?'<p>'+esc(special.senate)+'</p>':'')+
        items.map(e=>'<p><b><a href="'+special.path(e)+'">'+esc(special.title(e))+'</a></b><br>'+esc(special.account(e))+'</p>').join('');
    }).join('')+
    (k?gallery:'')+
    '<p>'+esc(special.scope)+' <a href="'+midtermPath(y)+'">'+y+' records and sources</a></p>'+
    (k?'<p><a href="/atlas/states/'+k+'.html#special">More events in '+esc(place)+'</a></p>':'')+
    (events.length?'<button class="text-button" data-show-evidence>See event sources →</button>':'');
}
function downloadSpecial(){
  const {year:y,chamber}=model;
  const rows=[['Date','State','Seat','Event','Earlier member','Earlier affiliation','Interim appointees','Member, claimant or ballot leader','Affiliation or seat status','Notes','Record','Sources']];
  for(const e of special.list(y,chamber)){
    rows.push([e.date,stateMap.get(e.state).name,special.seat(e),special.labels[e.kind],e.before||'',e.from||'',
      (e.interim||[]).join(' | '),e.name,e.to,e.note||'','https://americanpoliticalhistory.com'+special.path(e),e.sourceIds.map(id=>sourceMap.get(id).url).join(' | ')]);
  }
  download('special-'+chamber+'-'+y+'.csv','\ufeff'+rows.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\r\n'),'text/csv;charset=utf-8');
}
function midtermStory(out){
  if(isSpecial()){specialStory(out);return}
  const y=model.year, m=midterm(), r=congress.years[y];
  out.innerHTML='<p class="eyebrow">'+y+' '+cycleLabel().toUpperCase()+' · CONGRESS '+A.content.house[y].congress+'</p>'+
    '<h2>'+esc(m.title)+'</h2><div class="lead">'+paragraphs(r.account)+'</div>'+
    comparisons.figures(r.images,esc)+(presidentialCycle()?'':'<h3 class="section-label">The election in context</h3>'+paragraphs(m.body.slice(0,-1)))+
    '<h3 class="section-label">Reading the two chambers</h3>'+paragraphs(congress.notes(y))+
    '<p><a href="'+midtermPath(y)+'">Compare the '+y+' returns and read the sources</a></p>'+
    (y===2026?'<p><a href="/atlas/years/2026.html#senate">Senate calls and certification records</a></p>':'')+
    '<button class="text-button" data-show-evidence>See election documents →</button>';
}
function midtermState(out,id){
  if(isSpecial()){specialStory(out,id);return}
  const y=model.year;
  $('#state-context').textContent=y+' '+cycleLabel().toUpperCase()+' · '+chamberName().toUpperCase();
  if(!id){out.innerHTML='<h2>Compare a delegation</h2><p>Choose a state to read its House returns and Senate records for this period.</p>';return}
  const chambers=model.chamber==='house'?['house','senate']:['senate','house'];
  out.innerHTML='<h2>'+esc(stateMap.get(id).name)+'</h2>'+chambers.map(ch=>{
    const {columns,cells,caption}=congress.table(y,ch), [before,after,change]=cells(id);
    return '<h3 class="section-label">'+(ch==='house'?'House':'Senate')+' · '+esc(change)+'</h3>'+
      '<p><b>'+esc(columns[0])+'</b><br>'+esc(before)+'</p><p><b>'+esc(columns[1])+'</b><br>'+esc(after)+'</p><p>'+esc(caption)+'</p>';
  }).join('')+'<p><a href="'+midtermPath(y,id)+'">Read the state comparison in context</a></p>'+
    (y===2026?'<p><a href="/atlas/years/2026.html#senate">Senate results and certification sources</a></p>':'')+
    '<h3 class="section-label">Delegation sources</h3>'+
    [...congress.years[y].tables,...congress.years[y].sourceIds.filter(key=>['MID_MEMBERS','MID_TERMS','MID_ALFORD','MID_CT'].includes(key)),congress.roster[id]].filter(Boolean).map(key=>sourceCard(sourceMap.get(key),true)).join('');
}
function downloadMidterm(){
  if(isSpecial()){downloadSpecial();return}
  const {year:y,chamber}=model,{cells,columns,caption}=midtermTable();
  const rows=[['State','Name',...columns,'Measure','Earlier House table','Later House table','Senate roster','Cycle and sources']];
  const urls=congress.years[y].tables.map(id=>sourceMap.get(id).url);
  if(!congress.prior(y))urls.unshift('');
  for(const {id,name} of statesByName)rows.push([id,name,...cells(id),caption,...urls,
    sourceMap.get(congress.roster[id])?.url||'', 'https://americanpoliticalhistory.com'+midtermPath(y,id)]);
  download((presidentialCycle()?'congress-':'midterm-')+chamber+'-'+y+'.csv','\ufeff'+rows.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\r\n'),'text/csv;charset=utf-8');
}

$('#midterm-year').onchange=ev=>{stop();setYear(ev.target.value)};
$('#midterm-chamber').onchange=ev=>{stop();model.chamber=ev.target.value;render();updateHash()};
function stateDescription(g, e = election()) {
  if(isCongress()){
    const {columns,cells}=midtermTable();
    return g.name+' ('+g.id+'). '+model.year+' '+cycleLabel()+'. '+cells(g.id).map((v,i)=>columns[i]+'. '+v).join('. ');
  }
  const s = e.states[g.id];
  let label = g.name + ' (' + g.id + '). ' + e.year + ' presidential election. ' + (s ? allocationText(s) : inactiveReason(g.id, e));
  if (s?.note) label += ' ' + s.note;
  if (model.mode === 'changes') {
    const base = comparisonBase();
    if (base) label += ' ' + base.year + ' baseline. ' + comparisonCell(base.states[g.id]) + '.';
    label += ' ' + comparisons.describe(base,e,g.id) + '.';

  }
  return label;
}
function svgEl(tag,attrs={},text=''){let n=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));if(text)n.textContent=text;return n}
$('#view-state').onclick = () => {
  setPanel('state');
  $('[data-panel="state"]').focus({preventScroll: true});
  updateHash();
  $('.story-panel').scrollIntoView({block: 'start', behavior: 'instant'});
};

// Keep one Tab stop on the map in both the presidential and Senate layers.
const map = $('#us-map');
const statesByName = [...G].sort((a,b) => a.name.localeCompare(b.name));
const stateOptions = statesByName.map(state =>
  `<option value="${state.id}">${esc(state.name)}</option>`).join('');
const mapPath = id => map.querySelector('[data-state="' + id + '"]');
let mapCursor = model.state || statesByName[0].id;
map.setAttribute('aria-describedby', 'map-keys');
// Keep the same selection controls mounted across map and timeline changes.
$('#view-state').insertAdjacentHTML('beforebegin', `
  <details id="map-results">
    <summary id="map-results-title">View map data by state</summary>
    <label for="map-state-select">Select a state or district on the map</label>
    <select id="map-state-select" aria-controls="us-map story-content">
      <option value="">Select a state…</option>${stateOptions}
    </select>
    <div class="table-scroll" id="map-results-scroll" tabindex="0" role="region"
         aria-labelledby="map-results-title"><table id="map-results-table"></table></div>
  </details>`);
$('#map-results').addEventListener('toggle', () => {
  if ($('#map-results').open && model.timer) stop();
});

function leadingParty(state) {
  return state ? party(state.party).name : 'No recorded allocation';
}

// This table uses the map's actual election year, even between elections.
// Keep cells as plain text until the final HTML escaping step.
function mapTableData() {
  if (isCongress()) return midtermTable();
  if (model.mode === 'midterms' && window.ATLAS_UPDATE) return window.ATLAS_UPDATE.tableData();
  const current = election();
  if (model.mode === 'changes') {
    const baseline = comparisonBase();
    if (!baseline) return {
      title: '1789 · First election in the series',
      caption: 'Each elector made two choices. There is no previous election to compare.',
      columns: ['1789 allocation','Comparison'],
      cells: id => [comparisonCell(current.states[id]), comparisons.describe(null,current,id)]
    };
    return {
      title: 'Compare ' + baseline.year + ' and ' + current.year + ' by state',
      caption: 'Electors and recorded votes by candidate. Through 1800 each elector made two choices. The leading group can stay the same when the nominee changes.',
      columns: [baseline.year + ' baseline', current.year + ' election', 'What changed'],
      cells(id) {
        const prior = baseline.states[id], result = current.states[id];
        return [comparisonCell(prior), comparisonCell(result), comparisons.describe(baseline,current,id)];
      }
    };
  }
  return {
    title: current.year + ' presidential results by state',
    caption: 'Recorded electoral votes for president in ' + current.year + '. ' +
      (current.year < 1804 ? 'Each elector cast two undifferentiated votes under the original rules.' : 'All recipients are listed, including split allocations.'),
    columns: ['Leading party or affiliation', 'Electoral votes by candidate'],
    cells(id) {
      const result = current.states[id];
      const description = result ? allocationText(result) : inactiveReason(id, current);
      return [leadingParty(result), description + (result?.note ? '. ' + result.note : '')];
    }
  };
}

let renderedTable = '';
function renderMapTable() {
  const select = $('#map-state-select');
  if (select.value !== (model.state || '')) select.value = model.state || '';
  const key = [model.mode, model.year, model.chamber, model.baseline].join('/');
  if (key === renderedTable) return;
  const {title, caption, columns, cells} = mapTableData();
  $('#map-results-title').textContent = 'View table · ' + title;
  const headers = ['State or district', ...columns].map(label =>
    `<th scope="col">${esc(label)}</th>`).join('');
  const rows = statesByName.map(state => {
    const data = cells(state.id).map(value => `<td>${esc(value)}</td>`).join('');
    return `<tr><th scope="row">${esc(state.name)} (${state.id})</th>${data}</tr>`;
  });
  $('#map-results-table').innerHTML = `<caption>${esc(caption)}</caption>
    <thead><tr>${headers}</tr></thead><tbody>${rows.join('')}</tbody>`;
  renderedTable = key;
}

const mapReadout = $('#map-tooltip');
mapReadout.setAttribute('aria-hidden', 'true');
mapReadout.removeAttribute('role');
function showReadout(path) {
  if (!path?.dataset.state) return;
  mapReadout.textContent = path.getAttribute('aria-label');
  mapReadout.hidden = false;
}
function hideReadout() {
  mapReadout.hidden = true;
  mapReadout.textContent = '';
}
// The readout stays below the SVG, so the pointer can move onto it without
// obscuring a state or losing the text. Touch uses explicit state selection.
map.addEventListener('pointerover', event => {
  if (event.pointerType !== 'touch') showReadout(event.target);
});
$('.map-canvas').addEventListener('pointerleave', () => {
  if (map.contains(document.activeElement)) showReadout(document.activeElement);
  else hideReadout();
});
map.addEventListener('focusout', hideReadout);
$('.map-canvas').insertAdjacentHTML('beforebegin',
  '<button type="button" class="skip" id="map-skip" aria-controls="story-content">Choose a state from a list</button>');
$('#map-skip').onclick = () => {
  stop();
  setPanel('state');
  $('#state-select').focus();
  updateHash();
};
$('.map-canvas').insertAdjacentHTML('afterend', `
  <div id="map-keys">Use arrow keys or a first letter to browse states alphabetically. Press Enter or Space to select.</div>
  <span id="map-status" class="sr-only" role="status" aria-live="polite" aria-atomic="true"></span>`);
$('.map-footer').insertAdjacentHTML('afterend', `
  <nav id="map-tables" aria-label="Read map data as text and tables"></nav>`);
$('#view-state').setAttribute('aria-controls', 'story-content');

map.addEventListener('focusin', event => {
  const id = event.target.dataset.state;
  if (!id) return;
  if (model.timer) stop();
  if (id !== mapCursor) mapPath(mapCursor)?.setAttribute('tabindex', '-1');
  mapCursor = id;
  event.target.setAttribute('tabindex', '0');
  showReadout(event.target);
});

map.addEventListener('keydown', event => {
  if (event.target !== document.activeElement || event.altKey || event.ctrlKey || event.metaKey) return;
  const id = event.target.dataset.state;
  if (!id) return;
  const i = statesByName.findIndex(g => g.id === id);
  const n = statesByName.length;
  const prev = (i+n-1)%n, next = (i+1)%n;
  const at = {ArrowLeft: prev, ArrowUp: prev, ArrowRight: next, ArrowDown: next, Home: 0, End: n-1}[event.key];
  let state = statesByName[at];
  if (/^[a-z]$/i.test(event.key)) {
    state = [...statesByName.slice(i+1), ...statesByName.slice(0,i+1)]
      .find(g => g.name.toLowerCase().startsWith(event.key.toLowerCase()));
  }
  if (!state) return;
  event.preventDefault();
  mapPath(state.id).focus();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    hideReadout();
    if (model.timer) stop();
  }
});

function announceMap(message) {
  const status = $('#map-status');
  if (status.textContent !== message) status.textContent = message;
}

function renderMap(announce = true) {
  $('#congress-controls').hidden=!isCongress();
  $('.map-top [data-mapmode="midterms"]').hidden = model.year !== HOME_YEAR;
  const focused = map.contains(document.activeElement) && document.activeElement.dataset.state;
  drawMap();
  renderMapTable();
  mapCursor = focused || model.state || mapCursor;
  mapPath(mapCursor).setAttribute('tabindex', '0');
  for (const node of map.querySelectorAll('text, line')) node.setAttribute('aria-hidden', 'true');
  if (focused) mapPath(focused).focus({preventScroll: true});

  const year = isCongress()?model.year:election().year;
  const senate = model.mode === 'midterms';
  const compare = model.mode === 'changes';
  const base = comparisonBase()?.year;
  const selected = stateMap.get(model.state);

  const years = new Set([model.year]);
  if (!senate) years.add(year);
  if (compare && base) years.add(base);
  $('#map-tables').innerHTML = [...years].map(y =>
    `<a href="/atlas/years/${y}.html">${y} in text and tables</a>`
  ).join('') + (selected ? `<a href="/atlas/states/${selected.id}.html">${esc(selected.name)} election history</a>` : '');

  if (isCongress()) $('#map-tables').innerHTML+='<a href="'+midtermPath(year)+'">House and Senate tables</a>';
  $('#download-csv').setAttribute('aria-label', isCongress()?'Download map data for the '+year+(isSpecial()?' special elections and party changes ':presidentialCycle()?' presidential year ':' midterm ')+chamberName()+' as CSV':senate
    ? 'Download Senate snapshot for 2026 as CSV'
    : compare ? 'Download map data for ' + (base ? base + ' and ' : '') + year + ' as CSV'
    : 'Download map data for the ' + year + ' presidential election as CSV');
  $('#tab-state').setAttribute('aria-label', 'State detail' + (selected ? ', ' + selected.name : ''));
  $('#map-heading').setAttribute('aria-label', compare && base
    ? base + ' to ' + year + ', changes in electoral allocations by state'
    : $('#map-heading').textContent + ', ' + (senate ? model.year : year));

  // Let the slider announce its own value. Keep playback updates short enough
  // to finish before the next frame. State selection has a separate announcement.
  if (!announce) return;
  if (model.timer) announceMap(String(model.year));
  else if (document.activeElement !== $('#year-range') && model.view === 'atlas') {
    const context = !senate && model.year !== year ? model.year + ' checkpoint. ' : '';
    const comparison = compare ? '. ' + comparisonSummary() : '';
    announceMap(context + map.getAttribute('aria-label') + comparison +
      (selected ? '. ' + selected.name + ' selected.' : '.'));
  }
}

function comparisonSummary() {
  const base = comparisonBase();
  if (base === election()) return 'Both columns show the same election. Choose another baseline to compare years';
  if (!base) return '1789 is the first election in the series. Choose a later election for a comparison';
  const {groups,comparable} = comparisons.compare(base,election());
  return groups.changed.length + ' of ' + comparable + ' comparable jurisdictions had different leading groups' +
    (groups.divided.length ? ' · ' + groups.divided.length + ' kept the same leading group with a different division of votes' : '') +
    (groups.weight.length ? ' · ' + groups.weight.length + ' kept their distribution with a different elector count' : '');

}

function drawMap() {
 const selected = stateMap.get(model.state);
 $('#view-state').hidden = !selected;
 if (selected) $('#view-state').textContent = 'View ' + selected.name + ' details ↓';
 hideReadout();
 if(model.mode==='midterms'&&window.ATLAS_UPDATE){window.ATLAS_UPDATE.renderMap({selectedState:model.state,onSelectState:selectState});return}
 $('#download-csv').textContent='Download map data ↓';
 let e=election(),base=comparisonBase(),svg=$('#us-map');svg.innerHTML='';svg.setAttribute('viewBox',A.geometry.viewBox);
 svg.setAttribute('aria-label', model.mode === 'changes'
   ? base ? 'Electoral allocations by state, comparing ' + base.year + ' and ' + e.year : 'First presidential election by state, 1789'
   : 'Presidential electoral votes by state, ' + e.year);
 if (isCongress()) svg.setAttribute('aria-label',midtermTable().title);
 let title=svgEl('title',{},isCongress()?midtermTable().title:`Presidential electoral allocations by state, ${e.year}`);svg.append(title);
 let defs=svgEl('defs');svg.append(defs);
 G.forEach(g=>{let s=e.states[g.id],active=!!s;
 let color=isCongress()?midtermLegend(g.id)[1]:model.mode==='changes'?comparisons.categories[comparisons.classify(base,e,g.id)][1]:active?party(s.party).color:'#dce1dd';
 let split=(s?.allocations||[]).filter(x=>x.votes>0).length>1,fill=color;
 if(split&&model.mode==='election'){let id='split-'+g.id,pattern=svgEl('pattern',{id,patternUnits:'userSpaceOnUse',width:7,height:7,patternTransform:'rotate(35)'});pattern.append(svgEl('rect',{width:7,height:7,fill:color}),svgEl('line',{x1:0,y1:0,x2:0,y2:7,stroke:'#ffffff', 'stroke-opacity':'.7','stroke-width':2}));defs.append(pattern);fill=`url(#${id})`}
 let path=svgEl('path',{d:g.d,fill,class:'state-path'+(model.state===g.id?' selected':''),tabindex:-1,role:'button','aria-controls':'story-content','aria-label':stateDescription(g,e),'aria-pressed':String(model.state===g.id),'data-state':g.id});
 path.addEventListener('click',()=>selectState(g.id));path.addEventListener('keydown',ev=>{if(['Enter',' '].includes(ev.key)){ev.preventDefault();selectState(g.id)}});
 svg.append(path);
 });
 const symbols={changed:'↔', divided:'÷', weight:'#', tie:'=', gained:'+', lost:'−', none:'·', first:'•', same:''};
 svg.setAttribute('data-layer',model.mode);
 const external={RI:[1005,194],DE:[1000,258],DC:[965,294],MD:[1000,278],NJ:[1001,238],MA:[1007,170],CT:[1000,215],NH:[991,134]};
 G.forEach(g=>{let pos=external[g.id]||[g.cx,g.cy];if(external[g.id])svg.append(svgEl('line',{x1:g.cx,y1:g.cy,x2:pos[0]-10,y2:pos[1]-3,stroke:'#879b9f','stroke-width':.7}));let t=svgEl('text',{x:pos[0],y:pos[1]+3,'text-anchor':'middle',class:'state-label'+(!e.states[g.id]||external[g.id]?' inactive':'')},g.id + (isCongress()?' '+midtermLegend(g.id)[2]:model.mode==='changes' ? symbols[comparisons.classify(base,e,g.id)] : ''));svg.append(t)});
 svg.append(svgEl('text',{x:170,y:616,'text-anchor':'middle',fill:'#718085','font-size':9},model.year<1959?'ALASKA · STATEHOOD 1959':'ALASKA'),svgEl('text',{x:380,y:616,'text-anchor':'middle',fill:'#718085','font-size':9},model.year<1959?'HAWAII · STATEHOOD 1959':'HAWAII'));
 if (isCongress()) drawCongressKey();
 else {
 const report = model.mode==='changes' ? comparisons.compare(base,e) : null;
 let codes=[...new Set(Object.values(e.states).map(x=>x.party))];
 $('#map-legend').innerHTML = report ? Object.entries(report.groups).filter(([,ids])=>ids.length).map(([key,ids])=>{
   const [name,color] = comparisons.categories[key];
   return '<span class="legend-item"><i class="legend-swatch" style="background:'+color+'"></i>'+(symbols[key]?'<b aria-hidden="true">'+symbols[key]+'</b> ':'')+esc(name)+' · '+ids.length+'</span>';
 }).join('') : codes.sort((a,b)=>Object.values(e.states).filter(s=>s.party===b).length-Object.values(e.states).filter(s=>s.party===a).length).map(code=>`<span class="legend-item"><i class="legend-swatch" style="background:${esc(party(code).color)}"></i>${esc(party(code).name)}</span>`).join('');
 if (!report)  $('#map-legend').innerHTML+=`<span class="legend-item"><i class="legend-swatch" style="background:#dce1dd"></i>No recorded allocation</span>`+(model.mode==='election'&&Object.values(e.states).some(s=>(s.allocations||[]).length>1)?'<span class="legend-item"><i class="legend-swatch" style="background:repeating-linear-gradient(35deg,#7893a1 0 3px,#fff 3px 5px)"></i>Multiple recipients</span>':'');
 $('#map-kicker').textContent=(model.mode==='changes'?'ELECTORAL COMPARISON':'PRESIDENTIAL ELECTION')+' · '+e.year;
 $('#map-heading').textContent=report?(base ? base.year+' → '+e.year : '1789 · First election'):'Electoral votes by state';
 $('#map-context').innerHTML=`${model.year!==e.year?`<b>${model.year} checkpoint</b> · Map shows the latest completed presidential election: ${e.year}.`:`<b>${e.year} official electoral allocation</b> · Select a state to inspect the votes.`}`;
 if (model.mode === 'changes') {
   $('#map-context').textContent = (model.year!==e.year ? model.year+' checkpoint · ' : '') + comparisonSummary() + '. The table identifies each result by state.';
 }
 const notes=bodyArray(e.notes).filter(Boolean);$('#map-note').innerHTML=`<p><b>How to read:</b> ${e.year<1804?'Color follows the leading candidate’s affiliation; in 1789 and 1792 it identifies nonpartisan Washington.':'Color identifies the party with the most recorded presidential electoral votes in a state.'} Hatching marks votes for more than one candidate. This is not a popular-vote or margin map.</p>${e.year<1804?'<p><b>Early election rules:</b> Each elector cast two undifferentiated votes before the Twelfth Amendment. Multiple recipients do not mean a split popular vote.</p>':''}${notes.length?`<details><summary>Election-specific notes (${notes.length})</summary>${paragraphs(notes)}</details>`:''}<p><a href="${esc(safeUrl(e.sourceUrl))}" target="_blank" rel="noopener">National Archives electoral table ↗</a></p>`;
 if (model.mode === 'changes') {
   $('#map-note p').textContent = 'A new nominee alone does not change a group’s lead. Counts refer to electors listed in each return. The map cannot show how individual voters moved.';
   $('#map-note').innerHTML += comparisons.directions(report,esc) + '<details class="change-groups"><summary>See jurisdictions by type of change</summary>' +
     comparisons.changesText(report,esc) + '</details>' + (base ? '<p><a href="'+esc(safeUrl(base.sourceUrl))+'">'+base.year+' National Archives baseline</a></p>' : '');
 }
 }
 $('#compare-controls').hidden=model.mode!=='changes';$('#compare-year').value=String(model.baseline||'auto');$$('.map-top [data-mapmode]').forEach(b=>{b.classList.toggle('active',b.dataset.mapmode===model.mode);b.setAttribute('aria-pressed',String(b.dataset.mapmode===model.mode))});$('#reset-state').hidden=!model.state;
}
function renderFlag(){
 const v=F.versions.filter(f=>f.fromYear<=model.year).at(-1)||F.versions[0],img=$('#period-flag'),next=F.versions[F.versions.indexOf(v)+1],formatDate=s=>new Date(s+'T00:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}),until=next?new Date(Date.parse(next.effectiveFrom+'T00:00:00Z')-86400000).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}):null;
 img.src=v.image||v.asset;img.alt=`United States flag as of July 4, ${model.year}: ${v.stars} stars and ${v.stripes} stripes${v.representativeArrangement?', representative historical star arrangement':''}`;
 $('#period-flag-label').textContent=`${v.stars}-star flag`;
 $('#flag-info-toggle').title=`${v.label}. Select for historical dates and sources.`;
 $('#flag-description').textContent = 'Historical details and sources for July 4, ' + model.year + '. ' + v.stripes + ' stripes.';
 $('#flag-details').innerHTML=`<p><b>The U.S. flag on July 4, ${model.year}</b> · ${esc(v.label)}. This version took effect ${esc(formatDate(v.effectiveFrom))}${until?' and remained in use through '+esc(until):' and remains the current design'}.</p><p>${esc(v.description)} The timeline uses July 4 as its annual reference date, so a flag change during a year is shown consistently.</p>${v.representativeArrangement?'<p>Before 1912, star arrangements and proportions varied. This is a representative period design; the star and stripe counts follow the official chronology.</p>':''}<p>${F.sources.map(x=>`<a href="${esc(safeUrl(x.url))}" target="_blank" rel="noopener">${esc(x.title)} ↗</a>`).join(' · ')}</p>`;
}
function render() {
  const focused = document.activeElement;
  renderFlag();
  const c = chapter();
  $('#year-label').textContent = model.year;
  const offices = $('#timeline-officeholders');
  const yearLabel = String(model.year);
  if (offices.dataset.year !== yearLabel) {
    offices.innerHTML = window.ATLAS_OFFICEHOLDERS.render(model.year, esc);
    offices.dataset.year = yearLabel;
    offices.setAttribute('aria-label', 'Officeholders in ' + yearLabel);
    $('#timeline-officeholders-source').setAttribute('href', '/atlas/years/' + yearLabel + '.html#officeholders');
  }
  $('#year-range').value = model.year;
  $('#year-range').setAttribute('aria-valuetext', model.year + '. ' + c.title);
  $('#period-title').textContent = c.shortTitle || c.title;
  $('#era-label').textContent = c.era || era(model.year);
  $('#previous-year').disabled = model.year === 1789;
  $('#previous-election').disabled = model.year === (isCongress()?chamberStops()[0]:1789);
  for (const dir of ['previous','next']) {
    const button=$('#'+dir+'-election');
    button.title=(dir==='previous'?'Previous':'Next')+(isSpecial()?' event year':isGeneral()?' congressional election':isCongress()?' midterm':' election');
    button.setAttribute('aria-label',button.title);
  }
  $('#next-year').disabled = model.year === 2026;
  $('#next-election').disabled = model.year === (isCongress()?chamberStops().at(-1):2026);
  if (focused?.disabled && focused.closest('.map-playback')) $('#year-range').focus();
  $('#checkpoint-select').value = checkpointYears.includes(model.year) ? model.year : '';
  for (const button of $$('#quick-stops [data-year]')) {
    const active = Number(button.dataset.year) === model.year;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'date');
    else button.removeAttribute('aria-current');
  }
  $('#doc-count').textContent = chapterSources().length;
  $('#tab-evidence').setAttribute('aria-label', 'Documents, ' + $('#doc-count').textContent + ' sources for ' + model.year);
  renderMap();
  renderPanel();
  if (model.view === 'evolution') renderEvolution();
}
function renderPanel() {
  const previousFocus = document.activeElement;
  for (const tab of panelTabs) {
    const selected = tab.dataset.panel === model.panel;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected) panelBody.setAttribute('aria-labelledby', tab.id);
  }
  renderPanelContent();
  if (model.panel === 'story' && model.year <= 2024 && window.ATLAS_PARTY_DIRECTORY) {
    panelBody.insertAdjacentHTML('beforeend', window.ATLAS_PARTY_DIRECTORY.periodLinks(model.year));
  }

  if (previousFocus?.dataset.historyYear) {
    const row = panelBody.querySelector('[data-history-year="' + previousFocus.dataset.historyYear + '"]');
    row?.focus();
  }
}
function renderPanelContent(){const out=$('#story-content'),c=chapter(),e=election();if(isCongress() && model.panel==='story'){midtermStory(out);return}if(model.panel==='evidence'&&isSpecial()){
   const docs=chapterSources(c);
   out.innerHTML='<h2>'+model.year+' · Sources for special elections and party changes</h2><p><a href=\"'+midtermPath(model.year)+'\">Events in both chambers</a></p>'+(docs.length?docs.map(s=>sourceCard(s,true)).join(''):'<p>'+esc(special.scope)+'</p>');
   return;
 }if(model.panel==='evidence'&&isGeneral()){
   out.innerHTML='<p class="eyebrow">'+model.year+' · CONGRESS '+A.content.house[model.year].congress+'</p><h2>House and Senate sources</h2>'+
     '<p><a href="'+midtermPath(model.year)+'">State tables and Senate rosters</a></p>'+chapterSources(c).map(s=>sourceCard(s,true)).join('');
   return;
 }if(model.panel==='evidence'&&model.mode==='midterms'){let docs=chapterSources(c);out.innerHTML=`<p class="eyebrow">2026 MIDTERM SOURCE PACKET</p><h2>Read the update evidence</h2><p>Reporting reviewed ${esc(updateLabel)}. Select a state on the Senate map for the winner, the certification status and the original sources.</p>${docs.map(s=>sourceCard(s,true)).join('')}<h3 class="section-label">A dated supplement</h3><p>The original manuscript was completed October 29. The new reporting is recorded separately, with the publication date and source preserved. No final 2026 presidential electoral count exists because this was a midterm election.</p>`;return}if(model.panel==='story'&&model.mode==='midterms'&&window.ATLAS_UPDATE){const docs=chapterSources(c);out.innerHTML=`<p class="eyebrow">2026 MIDTERMS · ${esc(updateLabel.toUpperCase())} SNAPSHOT</p><h2>${esc(c.title)}</h2><p class="report-dateline">Election held November 3, 2026 · Certification shown by contest</p><div class="lead">${paragraphs(c.summary)}</div>${window.ATLAS_UPDATE.summaryCards()}${houseResult()}${paragraphs(c.body.slice(0,3))}<details class="read-more"><summary>What this means for realignment</summary><div class="longread">${paragraphs(c.body.slice(3))}</div></details><h3 class="section-label">Read the election reporting</h3>${docs.slice(0,4).map(s=>sourceCard(s,true)).join('')}<button class="text-button" data-show-evidence>View the update source packet →</button><div class="question"><h3 class="section-label">A question to investigate</h3><p>${esc(c.question)}</p></div>`;return}if(model.panel==='story'){
 const en=(A.content.elections||[]).find(x=>x.year===e.year),mt=(A.content.midterms||[]).find(x=>x.year===model.year);let docs=chapterSources(c),primary=(c.primarySourceIds||[]).map(id=>sourceMap.get(id)).filter(Boolean);if(!primary.length)primary=docs.filter(s=>/primary|platform|law|election|government|speech|order|amendment/i.test(s.kind+' '+s.title));if(!primary.length)primary=docs;
 const midterm = mt ? `${mt.year} midterm · ${esc(mt.title)}` : '';
 out.innerHTML=`${mt ? `<p class="eyebrow">CONGRESSIONAL ELECTION</p><h2>${midterm}</h2>${paragraphs(mt.body)}${houseResult()}` : ''}
 <p class="eyebrow">${e.year} · ${model.year===e.year?'PRESIDENTIAL ELECTION':'MOST RECENT PRESIDENTIAL ELECTION'}</p>
 <${mt?'h3':'h2'}>${esc(en.title)}</${mt?'h3':'h2'}>
 <div class="election-summary"><b>${esc(e.winner||e.label||'Presidential election')}</b><span>${esc(party(e.winnerParty).name)}${e.year===1824?' · House contingent election':''}</span></div>${paragraphs(en?.body||e.summary,1)}${en.body.length>2?`<details class="read-more"><summary>Why this election matters</summary><div class="longread">${paragraphs(en.body.slice(1,-1))}${en.mapSources?.length?'<h3 class="section-label">Additional historical maps</h3>'+en.mapSources.map(m=>`<a class="source-link" target="_blank" rel="noopener" href="${esc(safeUrl(m.url))}">${esc(m.attribution)} ↗</a>`).join(''):''}</div></details>`:''}<h3 class="section-label">Reading the ${e.year} map</h3>${paragraphs(en.body.at(-1))}
 ${comparisons.figures(en.images,esc)}
 <p><a href="/atlas/years/${e.year}.html#president">${e.year} national totals, state returns and sources</a></p>
 ${mt?'':houseResult()}
 <p class="eyebrow">${esc(c.year)}${c.endYear?'—'+esc(c.endYear):''} · ${esc(c.era||era(c.year))}</p><h3>${esc(c.title)}</h3><div class="mini-rule"></div><p class="lead">${citationText(c.summary)}</p><details class="read-more"><summary>Read the full historical explanation</summary><div class="longread">${paragraphs(c.body)}</div></details><h3 class="section-label">Read the period’s evidence</h3>${primary.slice(0,3).map(s=>sourceCard(s,true)).join('')}${docs.length>3?`<button class="text-button" data-show-evidence>View all ${docs.length} period sources →</button>`:''}<div class="question"><h3 class="section-label">A question to investigate</h3><p>${esc(c.question||'What does the electoral map show, and what additional evidence would explain why voters and parties changed?')}</p></div>`;
 }else if(model.panel==='evidence'){
 let docs=chapterSources(c);out.innerHTML=`<p class="eyebrow">SOURCE PACKET · ${esc(c.year)}${c.endYear?'—'+esc(c.endYear):''}</p><h2>Read the evidence</h2><p>Sources cited in this chapter and the ${e.year} election discussion. Links open the original institutional record or publication; they are not full-text copies stored in the atlas.</p><a class="source-link" target="_blank" rel="noopener" href="${esc(safeUrl(e.sourceUrl))}"><small>OFFICIAL ELECTION RECORD · ${e.year}</small>National Archives electoral vote table ↗</a>${docs.map(s=>sourceCard(s,true)).join('')}<h3 class="section-label">How to use a source</h3><p>Identify its author, date, audience, and purpose. A party platform records an official position, but it does not establish that every member agreed or that the policy was carried out.</p>`;
 }else renderState(out,e);
}
function stateComparison(id,current) {
  const base = comparisonBase();
  if (model.mode!=='changes' || !base || base===current) return '';
  const row = base.states[id];
  return `<h3 class="section-label">${base.year} compared with ${current.year}</h3>
    <p>${esc(comparisons.describe(base,current,id))}. ${esc(comparisonCell(row))} in ${base.year}.${row?.note?' '+esc(row.note):''}</p>
    ${comparisons.documents(base,id,esc)}
    <p><a href="/atlas/years/${base.year}.html#state-${id}">${base.year} returns and sources</a></p>`;
}
function selectState(id) {
  stop();
  model.state = stateMap.has(id) ? id : null;
  renderMap(false);
  setPanel('state');
  updateHash();
  if (!model.state) announceMap('State selection cleared.');
  else if (document.activeElement === $('#state-select') || document.activeElement === $('#map-state-select')) {
    announceMap(mapPath(model.state).getAttribute('aria-label'));
  } else {
    announceMap(stateMap.get(model.state).name + ' selected. State details are in the State detail tab.');
  }
}
function renderState(panel, e) {
  // A native select must stay mounted while its value changes, including when
  // assistive technology steps through options without closing the list.
  const id = model.state, g = stateMap.get(id), s = e.states[id];
  if (!panel.querySelector('#state-select')) {
    panel.innerHTML = `<p class="eyebrow" id="state-context"></p>
      <label class="sr-only" for="state-select">Choose a state or Washington, DC</label>
      <select id="state-select" class="state-selector" aria-controls="state-data us-map">
        <option value="">Select a state…</option>${stateOptions}
      </select><div id="state-data"></div>`;
  }
  const select = $('#state-select');
  if (select.value !== (id || '')) select.value = id || '';
  const out = $('#state-data');
  if(isCongress()){midtermState(out,id);return}
  const senate = model.mode === 'midterms' && window.ATLAS_UPDATE;
  $('#state-context').textContent = senate
    ? '2026 U.S. SENATE · ' + updateLabel.toUpperCase() + ' SNAPSHOT'
    : 'FOLLOW A STATE THROUGH TIME';
  if (senate) {
    window.ATLAS_UPDATE.renderState(out, id);
    return;
  }
 if(!g){out.innerHTML='<h2>A closer look</h2><p>Select a state on the map or from the list above to see its recorded electoral votes, regional context, and election history.</p>';return}
 let regional=(A.content.regionalStudies||[]).filter(x=>x.state===id||x.state===g.name),info=A.states?.states?.[id]||A.states?.[id],admission=info?.date||info?.admissionDate||info?.year||info?.admissionYear;
 out.innerHTML=`<h2>${esc(g.name)}</h2><p class="muted">${id==='DC'?'Federal district · electoral participation since 1964':admission?'Statehood: '+esc(admission):'Modern boundary shown for geographic reference'}</p><h3 class="section-label">${e.year} recorded presidential electoral votes</h3>${s?(s.allocations||[]).map(a=>`<div class="allocation-row"><span class="candidate"><i class="legend-swatch" style="background:${esc(party(a.party).color)}"></i><span>${esc(a.candidate)}<br><span class="muted">${esc(party(a.party).name)}</span></span></span><b>${esc(a.votes)}<span class="sr-only">${a.votes===1?' electoral vote':' electoral votes'}</span></b></div>`).join(''):`<p>${esc(inactiveReason(id,e))}</p>`}${s?.note?`<p style="margin-top:12px">${esc(s.note)}</p>`:''}${e.year<1804?'<p class="muted">Electors cast two undifferentiated votes under the original constitutional rules.</p>':''}${comparisons.documents(e,id,esc)}${stateComparison(id,e)}${regional.map(r=>`<details class="read-more"><summary>${esc(r.title||'Regional case study')}</summary><div class="longread">${paragraphs(r.body)}</div></details>`).join('')}<h3 class="section-label">Electoral history · ${s?'select a year to compare':'available allocations'}</h3><p class="muted">These rows describe electoral votes, including split or faithless votes. They do not measure each resident’s views.</p><button class="skip" type="button" id="history-skip">Skip electoral history</button><div class="state-history" role="group" aria-label="${esc(g.name)} presidential elections">${E.filter(x=>x.states[id]).map(x=>`<button class="history-row ${x.year===e.year?'active':''}" data-history-year="${x.year}" aria-controls="state-data us-map" aria-describedby="allocations-${x.year}" ${x.year===e.year?'aria-current="date"':''}><span>${x.year}</span><i class="legend-swatch" style="background:${esc(party(x.states[id].party).color)}"></i><span>${esc(x.states[id].candidate || "Recorded allocation")} · ${esc(leadingParty(x.states[id]))}${(x.states[id].allocations||[]).length>1?' · multiple recipients':''}<span id="allocations-${x.year}" hidden>${esc(allocationText(x.states[id]))}</span></span></button>`).join('')}</div>`;
 $('#history-skip').onclick = () => {
   const heading = $('#heritage-title');
   focusHeading(heading);
   heading.scrollIntoView({block: 'start', behavior: 'instant'});
 };
}
function renderEvolution() {
  const select = $('#evolution-select');
  const selected = select.dataset.userSelected && C.find(entry => entry.id === select.value);
  const c = selected || chapter();
  select.value = c.id;
  const democraticHeading = c.year < 1828 ? 'Before the modern Democrats' : 'Democratic Party';
  const republicanHeading = c.year < 1854 ? 'Before the modern Republicans' : 'Republican Party';
  $('#evolution-content').innerHTML = `
    <section class="evolution-period-intro" aria-labelledby="evolution-period-title">
      <p class="eyebrow">${esc(c.year)}${c.endYear ? '—' + esc(c.endYear) : ''} · ${esc(c.era || era(c.year))}</p>
      <h2 id="evolution-period-title">${esc(c.title)}</h2>
      ${window.ATLAS_EVOLUTION.render(c.year,esc,'eager')}
      <p class="lead">${citationText(c.summary)}</p>
      <div class="evolution-reading-links">
        <a class="reading-link" href="/atlas/years/evolution.html#year-${c.year}">Permanent link to this period</a>
        <a class="reading-link" href="/atlas/years/evolution.html">Browse all historical periods</a>
      </div>
    </section>
    <div class="evolution-grid">
      <article class="evolution-card">
        <p class="eyebrow">${c.year < 1828 ? 'ORIGINS AND PREDECESSORS' : 'DEMOCRATIC COALITION'}</p>
        <h2>${democraticHeading}</h2>
        ${paragraphs(c.democrats || 'Read the period narrative below for the organizations and factions operating at this date.')}
      </article>
      <article class="evolution-card">
        <p class="eyebrow">${c.year < 1854 ? 'EARLIER RIVALS' : 'REPUBLICAN COALITION'}</p>
        <h2>${republicanHeading}</h2>
        ${paragraphs(c.republicans || 'The modern Republican Party formed in the 1850s. Earlier organizations used different party identities.')}
      </article>
    </div>
    <article class="full-narrative">
      <p class="eyebrow">HOW CHANGE HAPPENED</p>
      <h2>Coalitions in context</h2>
      ${c.year < 1860 ? '<p>Jefferson’s Republican organization took shape in the 1790s. The modern Republican Party formed in the 1850s.</p>' : ''}
      ${paragraphs(c.coalition || c.summary)}${paragraphs(c.body)}
      <h3>Explore the evidence</h3>${chapterSources(c).map(s=>sourceCard(s,true)).join('')}
      <button class="quiet-button" data-return-year="${c.year}">Explore ${c.year} on the map →</button>
    </article>`;
}
const sourcesPerPage = 10;
$('#source-results').setAttribute('role', 'region');
$('#source-results').setAttribute('aria-label', 'Source search results');

function renderLibrary(requestedPage = 1) {
  const query = $('#source-search').value.trim().toLowerCase();
  const kind = $('#source-kind').value;
  const sources = A.content.sources.filter(source => {
    if (kind !== 'all' && source.kind !== kind) return false;
    return [source.id, source.title, source.publisher, source.description, source.url, ...(source.profiles || [])]
      .join(' ').toLowerCase().includes(query);
  });
  const pages = Math.ceil(sources.length / sourcesPerPage);
  const page = Math.max(1, Math.min(requestedPage, pages));
  const start = (page - 1) * sourcesPerPage;
  const visible = sources.slice(start, start + sourcesPerPage);
  $('#source-result-count').textContent = sources.length
    ? `Showing ${start + 1}–${start + visible.length} of ${sources.length} ${sources.length === 1 ? 'source' : 'sources'}`
    : 'No matching sources';
  $('#source-results').innerHTML = visible.length
    ? visible.map(source => sourceCard(source)).join('')
    : '<p class="no-results">Try a different name, year, source key or type.</p>';

  for (const pager of $$('.source-pagination')) {
    pager.hidden = pages < 2;
    if (pager.hidden) {
      pager.replaceChildren();
      continue;
    }
    const options = Array.from({length: pages}, (_, index) => {
      const number = index + 1;
      return `<option value="${number}" ${number === page ? 'selected' : ''}>${number}</option>`;
    });
    pager.innerHTML = `
      <button type="button" aria-label="Previous page of sources" aria-controls="source-results" data-page="${page - 1}" ${page === 1 ? 'disabled' : ''}>← Previous</button>
      <label>Page <select aria-label="Page of source results" aria-controls="source-results">${options.join('')}</select> of ${pages}</label>
      <button type="button" aria-label="Next page of sources" aria-controls="source-results" data-page="${page + 1}" ${page === pages ? 'disabled' : ''}>Next →</button>`;
  }
}

function changeSourcePage(number, focusSelector) {
  renderLibrary(number);
  const status = $('.library-status');
  const target = status.querySelector(focusSelector);
  (target?.disabled ? status.querySelector('select') : target)?.focus({preventScroll: true});
  status.scrollIntoView({block: 'start', behavior: 'instant'});
}

for (const pager of $$('.source-pagination')) {
  pager.addEventListener('click', event => {
    const button = event.target.closest('[data-page]');
    if (button) changeSourcePage(Number(button.dataset.page), button === pager.firstElementChild ? 'button:first-child' : 'button:last-child');
  });
  pager.addEventListener('change', event => changeSourcePage(Number(event.target.value), 'select'));
}
function guideTable(table, index) {
  const titles = [
    'Reported group preferences, 1976–2024',
    'Gender and union household preferences, 1976–2024',
    'Trump’s share of validated voters in each group (%), 2020 and 2024',
    'Composition of the 2024 candidate coalitions'
  ];
  const title = esc(titles[index] || 'Demographic table');
  const columns = table[0].map(value => `<th scope="col">${esc(value)}</th>`).join('');
  const rows = table.slice(1).map(([rowLabel, ...cells]) => {
    const values = cells.map(value => {
      const pair = /^(\d+) \/ (\d+)$/.exec(value);
      if (pair) return `<td><span aria-hidden="true">${esc(value)}</span><span class="sr-only">${pair[1]} percent Democratic, ${pair[2]} percent Republican</span></td>`;
      if (/^\d+$/.test(value)) return `<td>${esc(value)}<span class="sr-only"> percent</span></td>`;
      const source = sourceMap.get(String(value));
      const cell = source
        ? `<button class="source-cite" data-source="${esc(value)}" aria-label="${esc(value)}, view source ${esc(source.title)}">${esc(value)}</button>`
        : citationText(value);
      return `<td>${cell}</td>`;
    });
    return `<tr><th scope="row">${esc(rowLabel)}</th>${values.join('')}</tr>`;
  });
  return `<details class="read-more"><summary id="table-heading-${index}">${title}</summary>
    <div class="table-scroll" role="group" aria-label="Scrollable table" tabindex="0">
      <table><caption class="sr-only">${title}</caption><thead><tr>${columns}</tr></thead>
      <tbody>${rows.join('')}</tbody></table>
    </div></details>`;
}

function renderGuide(){let sections=[
 {title:'What this atlas shows',body:[`The presidential map uses the National Archives’ recorded electoral votes for all 60 elections from 1789 through 2024. The home timeline opens on the 2026 Senate layer. It shows state-certified results or AP calls and labels jurisdictions without an election. From 1804 onward, state color identifies the party with the largest recorded allocation. Before 1804, color follows the leading candidate’s affiliation; the 1789 and 1792 fills identify nonpartisan Washington. Select a state for every candidate’s allocation. This metric is different from a statewide popular-vote winner and includes faithless votes, district allocations, and historical exceptions.`,`The year slider moves one year at a time. Between presidential elections, the presidential layer retains the most recent completed contest. Moving to the 2026 checkpoint opens the Senate snapshot within the timeline. At 2026, Senate shows that snapshot. Presidential and Changes use the 2024 presidential allocation. A checkpoint dropdown also reaches presidential elections, midterms, and narrative turning points.`, `Changes follows the preceding presidential election as the timeline advances. Choose a fixed year to keep one baseline. The legend separates changes in leading group, division of votes and number of electors. Ties and missing results are shown separately. A change in this display does not establish that the same individuals changed their votes. It can also reflect changing participation, migration, generation replacement, or different parties entering a contest.`]},
 {title:'Statehood and historical geography',body:[`All 50 modern state outlines remain visible as geographic references, with Alaska and Hawaii in separate insets. Both became states in 1959 (Alaska on January 3; Hawaii on August 21) and first voted for president as states in 1960. Before then they remain muted and carry statehood labels. Other nonparticipating areas are also muted. Washington, DC is a federal district, shown because it has cast electoral votes since 1964.`,`These are current state boundaries, not reconstructions of early territories or borders. Alaska and Hawaii are resized and relocated insets. A gray outline means no accepted allocation is recorded in that election, not that a territory was politically uninhabited or historically unimportant. Michigan’s conditional 1836 votes are included in the official table before its 1837 admission.`]},
 {title:'Electoral rules changed',body:[`Before the Twelfth Amendment, electors cast two undifferentiated votes rather than separate votes for president and vice president. The early maps therefore show multiple recipients in many states. The 1824 candidates belonged to rival factions of the Democratic-Republican family; separate display colors distinguish these factions. The House selected John Quincy Adams after no candidate won an electoral majority.`,`The blue and red display colors are a modern convention; they do not imply that party identities or principles were constant. Hatching means more than one candidate received recorded votes. It can reflect district allocation, a faithless elector, an unpledged-elector slate, or early constitutional rules. It does not necessarily show divided popular support. Accepted official returns omit some Civil War and Reconstruction states, and the 1876 count was disputed. Election-specific notes preserve these qualifications.`]},
 {title:'Realignment has several meanings',body:[`Voter realignment concerns durable shifts in group support. Issue realignment concerns party positions. Organizational change concerns leaders, candidates, and officeholders. Geographic change concerns where parties win. Ideological sorting concerns the concentration of liberals and conservatives within the parties. These processes occurred at different times.`,`The familiar phrase “party switch” compresses this long sequence. The atlas follows the formation of the modern Democrats, the rise of Republicans against slavery’s extension, Reconstruction and disfranchisement, New Deal economic changes, civil-rights conflicts, conservative organizing, and later sorting. Earlier Republican or Democratic-Republican names should not be equated with the modern Republican Party.`]},
 {title:'Who could participate',body:[`Historical election maps describe a restricted electorate. Enslaved people had no vote; most women could not vote before suffrage reforms; Native citizenship and voting access varied. Violence, intimidation, poll taxes, literacy tests, and other measures suppressed Black voting after Reconstruction. A state color cannot represent the freely expressed preferences of every resident.`,`Land area is not population. A state’s color also omits victory margin, turnout, local variation, and voters who supported losing candidates. State returns cannot tell us how every demographic group voted. The manuscript’s demographic analysis distinguishes voter preference, coalition composition, and turnout; historical estimates are not equivalent to modern exit polls.`]},
 {title:'A classroom investigation',body:[`Start with 1860, 1932, 1948, 1964, 1968, or 1994. Describe what changes on the map, then compare a party platform or law with a source about voter behavior. Ask who created each source, who its audience was, and whether it documents a result, a position, or an interpretation.`,`Track Mississippi and Virginia across the same elections, then inspect a contrasting state such as Vermont or California. Test whether a story about “the South” explains every case. Use 1976 to challenge a straight-line interpretation. Compare presidential patterns with the 1994 midterm account to investigate why change at other levels of government took longer.`,`A source may confirm that an event occurred without proving its electoral effect. For research, follow the original institutional record and the scholarly discussion, and distinguish the evidence from a causal interpretation.`]},
 {title:'Provenance and editorial checks',body:[`The starting source is United States Political Party Realignment: Origins Elections Demographics and Voting Maps 1789 to 2026, research edition October 29, 2026. Narrative chapters, election discussions, midterm entries, source keys, demographic analysis, and regional studies are adapted from that supplied manuscript. Editorial summaries connect those materials to the interface.`,`The interactive map’s allocations were transcribed programmatically from National Archives electoral tables and checked for structural consistency and selected historical exceptions. Targeted institutional checks cover Republican origins, Reconstruction, the 1936 Black electoral shift, 1948, the 1964 Civil Rights Act, Goldwater’s and Wallace’s geography, the Voting Rights Act, the 1994 congressional change, and 1959 statehood. These checks are not a peer review of every claim or source in the manuscript.`,`The manuscript refers to a companion packet with 115 map reproductions. That packet was not supplied; the atlas provides newly rendered maps and links to the source records. It does not include or claim to reproduce those missing scans. Linked documents require internet access and their availability can change. The manuscript’s original cutoff was October 29, 2026. A dated supplement adds election reporting reviewed ${updateLabel}, including 2025 off-year elections and the November 3, 2026 midterms. AP projections, unresolved races, and official certification are different statuses. The Senate layer is a frozen reporting snapshot; presidential electoral allocations still end in 2024.`,`State geometry uses us-atlas 3.0.1, derived from Census Bureau 2017 cartographic boundaries, under its included ISC license. The source register and selected election allocations can be exported from the atlas; consult original publishers for rights in linked documents.`]}
 ];
 $('#guide-content').innerHTML=`<nav class="guide-nav" aria-label="Reading guide sections">${sections.map((s,i)=>`<a href="#guide-${i}">${esc(s.title)}</a>`).join('')}<a href="#guide-companion">Parties and repeated names</a><a href="#guide-manuscript">Further reading from the manuscript</a></nav><div class="guide-copy">${sections.map((s,i)=>`<article id="guide-${i}"><h2>${esc(s.title)}</h2>${paragraphs(s.body)}</article>`).join('')}${window.ATLAS_PARTY_DIRECTORY?.guideHTML()||''}<article id="guide-manuscript"><h2>Further reading from the manuscript</h2>${(A.content.methodology||[]).map(s=>`<details class="read-more"><summary>${esc(s.title)}</summary><div class="longread">${paragraphs(s.body)}</div></details>`).join('')}<h2 style="margin-top:30px">Demographic change and evidence</h2>${(A.content.documentGuides||[]).map(s=>`<details class="read-more"><summary>${esc(s.title)}</summary><div class="longread">${paragraphs(s.body)}</div></details>`).join('')}${(A.content.demographics||[]).map(s=>`<details class="read-more"><summary>${esc(s.title)}</summary><div class="longread">${paragraphs(s.body)}</div></details>`).join('')}</article><article><h2>Demographic tables from the manuscript</h2><p>These tables preserve the manuscript’s estimates. D / R entries are percentages supporting the Democratic / Republican candidate within a named group. They are distinct from the share of a party’s coalition belonging to that group. Survey methods and category definitions differ; totals may include other candidates and rounding.</p>${(A.content.demographicTables||[]).map(guideTable).join('')}</article><article><h2>Primary reference links</h2><p><a href="https://www.archives.gov/electoral-college" target="_blank" rel="noopener">National Archives Electoral College records ↗</a><br><a href="https://www.census.gov/dataviz/visualizations/048/508.php" target="_blank" rel="noopener">Census Bureau state admission chronology ↗</a><br><a href="https://github.com/topojson/us-atlas" target="_blank" rel="noopener">Map geometry and license ↗</a></p></article></div>`;
}
function download(name,text,type){let u=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function csv(){if(isCongress()){downloadMidterm();return}if(model.mode==='midterms'&&window.ATLAS_UPDATE){download(`2026-senate-snapshot-${updateDate}.csv`,window.ATLAS_UPDATE.csv(),'text/csv;charset=utf-8');return}let e=election();
 if (model.mode==='changes') {
   const base=comparisonBase();
   const rows=[['state','state_name','baseline_year','baseline_electors','baseline_group','baseline_votes','baseline_source','election_year','electors','leading_group','votes','source','change']];
   for (const {id,name} of statesByName) {
     const fields = x => !x ? ['','','','',''] : [x.year,x.states[id]?.electoralVotes,comparisons.party(x.states[id]),comparisons.votes(x.states[id]),x.sourceUrl];
     rows.push([id,name,...fields(base),...fields(e),comparisons.describe(base,e,id)]);
   }
   download('changes-'+(base?base.year+'-':'')+e.year+'.csv','\ufeff'+rows.map(row=>row.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n'),'text/csv;charset=utf-8');
   return;
 }
 let rows=[['election_year','state','state_name','candidate','party','electoral_votes','source_url','notes']];G.forEach(g=>{let s=e.states[g.id];if(!s)rows.push([e.year,g.id,g.name,'','','',e.sourceUrl,inactiveReason(g.id,e)]);else(s.allocations||[]).forEach(a=>rows.push([e.year,g.id,g.name,a.candidate,party(a.party).name,a.votes,e.sourceUrl,s.note||'']))});download(`electoral-allocations-${e.year}.csv`,'\ufeff'+rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n'),'text/csv;charset=utf-8')}
const electionStops = [...E.map(election => election.year), 2026];
function scrollToMap(moveFocus = true) {
  if (moveFocus) focusHeading($('#period-title'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('.map-panel').scrollIntoView({behavior: reducedMotion ? 'instant' : 'smooth', block: 'start'});
}

function setPlaybackLabel(playing) {
  const label = playing ? 'Pause' : 'Play';
  $('#play').innerHTML = `<span aria-hidden="true">${playing ? 'Ⅱ' : '▶'}</span> ${label}`;
  $('#play').setAttribute('aria-label', label + ' timeline');
  $('#play').setAttribute('aria-controls', 'year-range us-map map-results-table');
}
setPlaybackLabel(false);
function stop() {
  const wasPlaying = Boolean(model.timer);
  clearInterval(model.timer);
  model.timer = null;
  if (wasPlaying) {
    setPlaybackLabel(false);
    announceMap((model.year === 2026 ? 'Timeline finished at ' : 'Timeline paused at ') + model.year + '.');
  }
}

// Leave the real page link intact for modified clicks, older browsers and
// direct citations. The quick view uses the same term and sources offline.
const bio = $('#office-bio');
const roster = $('#timeline-officeholders');
let opener;
roster.addEventListener('focusin', stop);
roster.addEventListener('pointerdown', stop);
roster.addEventListener('click', ev => {
  const link = ev.target.closest('a.officer-link');
  if (!link || !plainClick(ev) || !bio?.showModal) return;
  const entry = window.ATLAS_OFFICEHOLDERS.profiles.get(link.getAttribute('href'));
  if (!entry?.account) return;
  const {record, label, dates, account, path, sourceId} = entry;
  const citations = [...account.references, {
    label: sourceMap.get(sourceId).title, url: '/atlas/sources/' + sourceId + '.html'
  }];
  const note = [record.service, record.transition].filter(Boolean).join(' · ');
  const portrait = '/assets/officeholders/' + record.portrait;
  ev.preventDefault();
  stop();
  opener = link;
  $('#office-bio-body').innerHTML =
    '<div class="bio-intro"><img src="' + esc(portrait) + '" alt="" width="92" height="114">'
    + '<div><h2 id="office-bio-title">' + esc(record.name) + '</h2><p class="bio-role">' + esc(label) + '</p>'
    + '<p>' + esc(dates) + '</p><p>' + esc(link.querySelector('.officer-party').textContent) + '</p></div></div>'
    + (note ? '<p class="bio-note">' + esc(note) + '</p>' : '')
    + '<p class="bio-account">' + esc(account.history) + '</p>'
    + (window.ATLAS_OFFICEHOLDERS.evidence?.(account, esc) || '')
    + '<h3>Sources</h3><ul>' + citations.map(ref => '<li><a href="' + esc(ref.url) + '">' + esc(ref.label) + '</a></li>').join('') + '</ul>'
    + '<a class="bio-more" href="' + esc(path) + '">Full profile and portrait credits</a>';
  bio.showModal();
  bio.scrollTop = 0;
});
bio.addEventListener('close', () => {
  if (opener?.isConnected && document.activeElement !== opener) opener.focus({preventScroll:true});
  opener = null;
});

function advanceElection() {
  const next = (isCongress()?chamberStops():electionStops).find(year => year > model.year);
  if (next !== undefined) setYear(next);
  if (model.year === (isCongress()?chamberStops().at(-1):2026)) stop();
}

$('#previous-election').onclick = () => {
  stop();
  const previous = (isCongress()?chamberStops():electionStops).findLast(year => year < model.year);
  if (previous !== undefined) setYear(previous);
};
$('#next-election').onclick = () => {
  stop();
  advanceElection();
};
$('#play').onclick = () => {
  if (model.timer) {
    stop();
    return;
  }
  if (model.year === (isCongress()?chamberStops().at(-1):2026)) setYear(isCongress()?chamberStops()[0]:1789);
  const map = $('.map-canvas').getBoundingClientRect();
  if (map.bottom > window.innerHeight) scrollToMap(false);
  setPlaybackLabel(true);
  announceMap('Playing the timeline from ' + model.year + '. Press Escape to pause.');
  model.timer = setInterval(advanceElection, 3500);
};
$('#previous-year').onclick=()=>{stop();setYear(model.year-1)};$('#next-year').onclick=()=>{stop();setYear(model.year+1)};$('#year-range').oninput=ev=>{stop();setYear(ev.target.value)};$('#checkpoint-select').onchange=ev=>{stop();chooseCheckpoint(ev.target.value)};$('#compare-year').onchange=ev=>{stop();model.baseline=Number(ev.target.value)||null;render();updateHash()};

$('#reset-state').onclick = () => {
  stop();
  model.state = null;
  setPanel('story');
  renderMap(false);
  mapPath(mapCursor).focus();
  announceMap('State selection cleared. The story tab is selected.');
  updateHash();
};
$('#download-csv').onclick = csv;
$('#download-sources').onclick = () => {
  // Only bibliographic fields and public profile titles belong in the download.
  const records = A.content.sources.map(source => {
    const {id, title, publisher, kind, url, description, year, date, profiles} = source;
    return {id, title, publisher, kind, url: safeUrl(url), description, year, date,
      sourceDateLabel: sourceDateText(source) || undefined, profiles};
  });
  download('realignment-atlas-sources.json', JSON.stringify(records, null, 2), 'application/json');
};
$('#source-search').oninput = () => renderLibrary();
$('#source-kind').onchange = () => renderLibrary();
$('#evolution-select').onchange = () => {
  const select = $('#evolution-select');
  select.dataset.userSelected = 'true';
  renderEvolution();
  $('#evolution-status').textContent = 'Updated party comparison and archival images for ' + select.selectedOptions[0].textContent + '.';
};
$('#share-link').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);$('#share-status').textContent='Link copied.'}catch{$('#share-status').textContent='Copy the URL from your address bar.'}};
$('#flag-info-toggle').onclick=()=>{let open=$('#flag-details').hidden;$('#flag-details').hidden=!open;$('#flag-info-toggle').setAttribute('aria-expanded',String(open))};$('#photo-credits-toggle').onclick=()=>{let open=$('#visual-credits').hidden;$('#visual-credits').hidden=!open;$('#photo-credits-toggle').setAttribute('aria-expanded',String(open))};
$('#print-view').onclick=()=>window.print();document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
// Let the browser handle new-tab gestures and external links normally.
function plainClick(ev) {
  return !ev.defaultPrevented && ev.button === 0 && !ev.ctrlKey && !ev.metaKey && !ev.altKey && !ev.shiftKey;
}

function focusGuideSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  focusHeading(target.querySelector('h2') || target);
  target.scrollIntoView({block: 'start', behavior: 'instant'});
}

document.addEventListener('click', ev => {
  const b = ev.target.closest('button, a[href]');
  if (!b) return;
  if (b.matches('a')) {
    if (!plainClick(ev)) return;
    if (b.matches('a[href="#main"]')) {
      ev.preventDefault();
      focusHeading($('#main'));
      $('#main').scrollIntoView({behavior: 'instant'});
      return;
    }
    if (b.matches('a[href^="#guide-"]')) {
      ev.preventDefault();
      if (location.hash !== b.hash) history.pushState(null, '', b.hash);
      lastRoute = location.hash;
      focusGuideSection(b.hash.slice(1));
      return;
    }
    if (!b.matches('[data-view], [data-home], [data-lens]')) return;
    ev.preventDefault();
  }
  if (b.hasAttribute('data-home')) {
    goHome();
    return;
  }
  if (b.dataset.view) {
    if (b.dataset.view === 'parties') {
      if (b.hasAttribute('data-directory-reset')) window.ATLAS_PARTY_DIRECTORY?.reset();
      else window.ATLAS_PARTY_DIRECTORY?.selectProfile(null);
    }
    showView(b.dataset.view, true, b.dataset.view !== 'atlas');
    if (b.dataset.view === 'atlas') scrollToMap();
  }
  if (b.dataset.lens) showView(b.dataset.lens);
  if (b.dataset.year) { stop(); chooseCheckpoint(b.dataset.year); }
  if (b.dataset.mapmode) {
    stop();
    model.mode = b.dataset.mapmode;
    if(isCongress()&&!isSpecial())model.year=congress.at(model.year,model.mode);
    if((isGeneral()||isSpecial())&&!model.state)model.panel='story';
    if (model.mode === 'midterms') model.year = HOME_YEAR;
    render();

    if (!b.isConnected) $('.map-top [data-mapmode="election"]').focus();
    updateHash();
  }
  if (b.dataset.panel) { setPanel(b.dataset.panel); updateHash(); }
  if (b.hasAttribute('data-show-evidence')) {
    setPanel('evidence');
    $('#tab-evidence').focus();
    updateHash();
  }
  if (b.dataset.source) {
    $('#source-search').value = b.dataset.source;
    $('#source-kind').value = 'all';
    showView('library', true, false);
    $('#source-search').focus();
  }
  if (b.dataset.historyYear) { stop(); setYear(b.dataset.historyYear); }
  if (b.dataset.returnYear) {
    delete $('#evolution-select').dataset.userSelected;
    setYear(b.dataset.returnYear, false);
    showView('atlas', true, false);
    scrollToMap();
  }
});
document.addEventListener('change', ev => {
  if (ev.target.id === 'state-select' || ev.target.id === 'map-state-select') selectState(ev.target.value);
});
// Pause before playback can replace a focused link or change a control while
// someone operates it. The question dialog should have uninterrupted focus.
for (const section of [
  '.story-panel', '#map-tables', '#map-note', '#flag-details', '#map-results',
  '#congress-controls', '#compare-controls', '#year-range', '#checkpoint-select', '#flag-info-toggle',
  '.map-top', '#ask-dialog'
]) {
  $(section).addEventListener('focusin', () => {
    if (model.timer) stop();
  });
}
$('.brand').onclick = ev => {
  if (!plainClick(ev)) return;
  ev.preventDefault();
  goHome();
};
function restoreRoute() {
  // A history traversal may dispatch both events. Render and move focus once.
  if (location.hash === lastRoute) return;
  const fragment = location.hash;
  if (guideFragment(fragment)) {
    if (model.view !== 'guide') showView('guide', false);
    history.replaceState(null, '', fragment);
    lastRoute = fragment;
    focusGuideSection(fragment.slice(1));
    return;
  }
  const p = new URLSearchParams(fragment.slice(1));
  if (fragment && !['view','y','s','mode','b','panel'].some(key => p.has(key))) return;
  stop();
  model.view = ['atlas','parties','evolution','library','guide'].includes(p.get('view')) ? p.get('view') : 'atlas';
  Object.assign(model, timelineRoute(p));
  model.state = stateMap.has(p.get('s')) ? p.get('s') : null;
  model.panel = ['story','evidence','state'].includes(p.get('panel')) ? p.get('panel') : (model.state ? 'state' : 'story');
  window.ATLAS_PARTY_DIRECTORY?.restore(p);
  render();
  showView(model.view, false);
  focusHeading(model.view === 'atlas' ? $('#period-title') : currentHeading(), true);
}
window.addEventListener('hashchange',restoreRoute);window.addEventListener('popstate',restoreRoute);
window.ATLAS_NAV=Object.freeze({
 showView(view){if(['atlas','parties','evolution','library','guide'].includes(view))showView(view)},
 openParty(id){const d=window.ATLAS_PARTY_DIRECTORY;if(!d)return;stop();if(model.view==='parties')history.pushState(null,'',location.href);d.selectProfile(id);showView('parties');},
 directoryChanged(){updateHash()},
 jumpToYear(year,options={}){if(!Number.isFinite(Number(year)))return;stop();model.state=stateMap.has(options.state)?options.state:null;model.panel=model.state?'state':'story';if(Number(year)===2026)model.mode='midterms';setYear(year, false);showView('atlas', true, false);scrollToMap()},
 searchSources(query){$('#source-search').value=String(query||'').slice(0,600);$('#source-kind').value='all';showView('library', true, false);$('#source-search').focus()}
});
render();showView(model.view,false);
document.body.dataset.ready = 'true';
if (firstGuideSection) {
  history.replaceState(null, '', firstGuideSection);
  lastRoute = firstGuideSection;
  focusGuideSection(firstGuideSection.slice(1));
}
})();
