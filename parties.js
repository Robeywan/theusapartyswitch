/* The companion is a dated research directory, distinct from electoral map data. */
(() => {
'use strict';
const C=window.ATLAS_COMPANION,A=window.ATLAS_DATA;if(!C||!A)return;
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const themeArt = {
  'aph-section-the-early-parties-and-the-civil-war': {
    name: 'founding', title: 'The early parties and the Civil War',
    caption: 'The Capitol dome under construction, Washington, D.C., July 1860',
    credit: 'John Wood', catalog: '2009631499'
  },
  'aph-section-farm-labor-and-reform-parties': {
    name: 'farm', title: 'Farm, labor and reform parties',
    caption: 'Harvesting grain near Beach, North Dakota, circa 1900–1930',
    credit: 'Chas. Welch', catalog: '2012646393'
  },
  'aph-section-state-and-regional-parties': {
    name: 'state', title: 'State and regional parties',
    caption: 'Minnesota State Capitol, St. Paul, 1907',
    credit: 'F. L. Wright', catalog: '2013647321'
  },
  'aph-section-socialist-labor-and-liberation-parties': {
    name: 'march', title: 'Socialist, labor and liberation parties',
    caption: 'The March on Washington for Jobs and Freedom, August 28, 1963',
    credit: 'Warren K. Leffler', catalog: '2003654394'
  },
  'aph-section-modern-national-parties-and-electoral-projects': {
    name: 'polls', title: 'Modern national parties and electoral projects',
    caption: 'Voting at Wilson High School, Arlington, Virginia, November 7, 1944',
    credit: 'Maria Ealand', catalog: '2017868143'
  },
  'aph-section-additional-state-and-national-parties': {
    name: 'oregon', title: 'Additional state and national parties',
    caption: 'Mount Hood, Oregon, 1898',
    credit: 'Photochrom Co.', catalog: '2008678211'
  },
  'aph-section-hawaiian-and-territorial-party-systems': {
    name: 'islands', title: 'Hawaiian and territorial party systems',
    caption: 'The port city of Honolulu, 1913',
    credit: 'R. W. Perkins', catalog: '2007662085'
  }
};

function catalogLink(art) {
  return `<a href="https://www.loc.gov/item/${art.catalog}/" target="_blank" rel="noopener">${esc(art.caption)} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>`;
}

function themeIllustration(sectionId) {
  const art = themeArt[sectionId];
  return `<figure class="profile-illustration" data-art="${art.name}">
    <img src="assets/theme-${art.name}.jpg" alt="">
    <figcaption>${catalogLink(art)} · ${esc(art.credit)}, Library of Congress</figcaption>
  </figure>`;
}

$('#theme-credits').innerHTML = `<h2>Party directory photographs and prints</h2>
  <p>Library of Congress, Prints and Photographs Division. Each image illustrates a theme in the directory.</p>
  <ul>${Object.values(themeArt).map(art =>
    `<li>${catalogLink(art)} · ${esc(art.credit)}</li>`).join('')}</ul>`;
const sources=new Map(A.content.sources.map(s=>[s.id,s])),profiles=C.profiles,byId=new Map(profiles.map(p=>[p.id,p])),themes=new Map(C.sections.map(s=>[s.id,s]));
const normal=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const textOf=p=>[p.title,p.dateLabel,p.scopeLabel,p.summary,...(p.aliases||[]),...(p.sections||[]).flatMap(s=>[s.heading,...s.paragraphs])].join(' ');
const index=profiles.map(p=>({p,title:normal(p.title+' '+(p.aliases||[]).join(' ')),text:normal(textOf(p))}));
const initialFilters = {profile:null,q:'',section:'all',scope:'all',period:'all',added:false,limit:18};
const state = {...initialFilters};
$('#profile-count').textContent = profiles.length;
$('#added-count').textContent = '(' + profiles.filter(p => p.isLocalAddition).length + ')';
const periods={early:[0,1865],reform:[1866,1919],midcentury:[1920,1964],modern:[1965,2026]};
function safeUrl(s){try{const u=new URL(s);return /^https?:$/.test(u.protocol)?u.href:'#'}catch{return '#'}}
function scopeOf(p){const s=normal((p.classification?.label||'')+' '+p.scopeLabel);if(/hawaiian-and-territorial/.test(p.sectionId)||/territor|puerto rico|guam|virgin islands|samoa|mariana|hawaiian kingdom/.test(s))return 'territorial';if(/national|presidential|nationwide/.test(s)||p.coverage?.nationalLabel)return 'national';if(/state|regional|local|county|municipal/.test(s)||(p.coverage?.stateCodes||[]).length)return 'state';return 'other'}
function cites(s){return esc(s).replace(/\[([^\]]+)\]/g,(m,raw)=>raw.split(/[;,]/).map(id=>id.trim()).map(id=>sources.has(id)?`<button type="button" class="source-cite" data-party-cite="${esc(id)}" aria-label="[${esc(id)}] ${esc(sources.get(id).title)}">[${esc(id)}]</button>`:esc('['+id+']')).join(' '))}
function paragraphs(a){return (Array.isArray(a)?a:[a]).filter(Boolean).map(s=>`<p>${cites(s)}</p>`).join('')}
function matches(p){if(state.added && !p.isLocalAddition)return false;const terms=normal(state.q).split(' ').filter(Boolean),i=index.find(x=>x.p.id===p.id);if(terms.some(t=>!i.text.includes(t)))return false;if(state.section!=='all'&&p.sectionId!==state.section)return false;if(state.scope!=='all'&&scopeOf(p)!==state.scope)return false;if(state.period!=='all'){const [a,b]=periods[state.period],span=p.indexedPeriod;if(!span||span.from>b||span.to<a)return false}return true}
function route(){return {added:state.added?'1':'',party:state.profile||'',q:state.q,theme:state.section==='all'?'':state.section,scope:state.scope==='all'?'':state.scope,period:state.period==='all'?'':state.period}}
function restore(params){state.added=params.get('added')==='1';state.profile=byId.has(params.get('party'))?params.get('party'):null;state.q=(params.get('q')||'').slice(0,250);state.section=themes.has(params.get('theme'))?params.get('theme'):'all';state.scope=['national','state','territorial','other'].includes(params.get('scope'))?params.get('scope'):'all';state.period=Object.hasOwn(periods,params.get('period'))?params.get('period'):'all';state.limit=18}
function selectProfile(id){state.profile=byId.has(id)?id:null}
let returnCard = null;
function reset(){returnCard=null;Object.assign(state,initialFilters)}
function focusResult(target) {
  if (!target) return;
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'center',behavior:'instant'});
}
function sourceCard(id, profile) {
  const s = sources.get(id);
  if (!s) return '';
  const local = profile.referenceNotes?.find(ref => ref.id === id);
  const note = local?.note || s.description;
  const publisher = s.profiles || local ? s.publisher : '';
  return `<article id="directory-source-${esc(id)}" class="directory-source" tabindex="-1" aria-labelledby="directory-title-${esc(id)}">
    <span>${esc(id)} · ${esc(publisher || s.kind || 'Source')}</span>
    <a id="directory-title-${esc(id)}" href="${esc(safeUrl(local?.url || s.url))}" target="_blank" rel="noopener">${window.atlasSourceTitle(s,esc)} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>
    ${note ? `<p>${esc(note)}</p>` : ''}
    <button class="text-button" data-source="${esc(id)}" aria-label="Source library record for ${esc(s.title)}">Source library record →</button> <a class="text-button" href="/atlas/sources/${esc(id)}.html">Cite ${esc(id)}</a>
  </article>`;
}

function evidenceFor(profile) {
  const additional = profile.furtherReading || [];
  const cited = profile.sourceIds.filter(id => !additional.includes(id));
  const cards = ids => ids.map(id => sourceCard(id, profile)).join('');
  return `<aside class="directory-evidence" id="profile-sources" aria-labelledby="sources-title">
    <h2 id="sources-title" tabindex="-1">Follow the evidence</h2>
    ${additional.length ? `<h3>Further reading</h3>${cards(additional)}<h3>Profile references</h3>` : ''}
    ${cards(cited)}
    <button class="text-button" data-party-return-cite hidden>Return to citation</button>
    <button class="text-button" data-party-jump="party-profile-title">Back to the history ↑</button>
  </aside>`;
}
function profileHTML(p) {
 const related=(p.relatedIds||[]).map(id=>byId.get(id)).filter(Boolean);
 const year=Number(p.timelineYear??p.indexedPeriod?.from??p.startYear);
 const canMap=Number.isFinite(year)&&year>=1789&&year<=2026;
 const sections=(p.sections||[]).map(section=>{
   const connection = section.connection;
   const history = connection ? byId.get(connection.id) : null;
   const context = history ? `<p><b>${esc(connection.kind)}</b> · <a data-party-open="${esc(history.id)}" data-party-connection href="/atlas/parties/${esc(history.id)}.html">${esc(history.title)}</a></p>` : '';
   return `<section id="${esc(section.id)}"${section.isEpisode?' class="profile-episode"':''}>
   <h2>${esc(section.heading)}</h2>${context}${paragraphs(section.paragraphs)}${window.ATLAS_PROFILE_EVIDENCE.renderFigure(section.image)}
 </section>`;
 }).join('');
 return `<div class="directory-profile-top"><button class="text-button" data-party-back>← Back to the directory</button><a id="party-permalink" href="/atlas/parties/${esc(p.id)}.html">Permanent reading page</a><button class="quiet-button" data-party-copy>Copy profile link ↗</button><span id="party-copy-status" role="status"></span></div><div class="directory-profile-layout"><article class="directory-reading">
 ${themeIllustration(p.sectionId)}
 <p class="eyebrow">${esc(themes.get(p.sectionId)?.title||'PARTY HISTORY')}</p><h1 id="party-profile-title" tabindex="-1">${esc(p.title)}</h1><div class="party-labels"><span>${esc(p.dateLabel)}</span><span>${esc(p.scopeLabel)}</span><button class="text-button" data-party-jump="sources-title" aria-controls="profile-sources">View ${p.sourceIds.length} sources →</button></div><p class="directory-lead">${esc(p.summary)}</p>${paragraphs((p.overviewParagraphs||[]).slice(1))}${sections}${canMap?`<div class="directory-map-link"><p class="eyebrow">RETURN TO THE MAP</p><p>Compare this history with the ${Math.max(1789,year)} timeline checkpoint. The map displays presidential electoral allocations, rather than the geographic membership of this organization.</p><button class="quiet-button" data-party-year="${year}">Explore ${year} on the timeline →</button></div>`:''}${related.length?`<section class="directory-related"><h2>Connected histories</h2>${related.map(r=>`<a data-party-open="${esc(r.id)}" href="/atlas/parties/${esc(r.id)}.html">${esc(r.title)} <span aria-hidden="true">→</span></a>`).join('')}</section>`:''}<p><button class="text-button" data-view="guide">Read about parties and repeated names →</button></p></article>${evidenceFor(p)}</div>`;
}
function card(p){return `<article class="party-card" data-art="${themeArt[p.sectionId].name}"><p class="eyebrow">${esc(themes.get(p.sectionId)?.shortTitle||themes.get(p.sectionId)?.title||'PARTY PROFILE')}</p><h2><a data-party-open="${esc(p.id)}" href="/atlas/parties/${esc(p.id)}.html">${esc(p.title)}</a></h2><p class="party-card-date">${esc(p.dateLabel)}</p><span class="party-scope">${esc(p.scopeLabel)}</span><p class="party-card-summary">${esc(p.summary)}</p><a class="party-read" data-party-open="${esc(p.id)}" data-party-evidence href="/atlas/parties/${esc(p.id)}.html#evidence" aria-label="View ${p.sourceIds.length} sources for ${esc(p.title)}">View ${p.sourceIds.length} sources <span aria-hidden="true">→</span></a></article>`}
function resultLabel(shown, total) {
  const filters = ['party-section','party-scope','party-period'].map(id => $('#'+id))
    .filter(control => control.value !== 'all')
    .map(control => control.selectedOptions[0]?.textContent).filter(Boolean);
  const count = 'Showing ' + shown + ' of ' + total + ' ' + (total === 1 ? 'profile' : 'profiles');
  const details = filters.length ? ' · ' + filters.join(' · ') : '';
  return count + (state.q ? ' matching your search' : '') + details;
}
function renderResults(){const all=profiles.filter(matches);if(state.q){const tokens=normal(state.q).split(' ').filter(Boolean),score=p=>tokens.filter(t=>index.find(x=>x.p.id===p.id).title.includes(t)).length;all.sort((a,b)=>score(b)-score(a)||a.order-b.order)}const shown=all.slice(0,state.limit);$('#party-result-count').textContent=resultLabel(shown.length,all.length);$('#party-results').innerHTML=shown.length?shown.map(card).join(''):'<div class="party-empty"><h2>No matching profiles</h2><p>Try a broader name, remove a filter, or search a place such as Puerto Rico or Virginia.</p><button class="quiet-button" data-party-clear>Clear filters</button></div>';$('#party-more').hidden=shown.length>=all.length;$('#party-more').textContent=`Show more profiles (${all.length-shown.length} remaining)`;document.querySelectorAll('[data-party-theme]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.partyTheme===state.section)))}
function render() {
  const profile = byId.get(state.profile);
  $('#party-directory-index').hidden = !!profile;
  $('#party-profile').hidden = !profile;
  if (profile) {
    $('#party-profile').innerHTML = profileHTML(profile);
    return;
  }
  $('#party-profile').replaceChildren();
  $('#party-added').checked = state.added;
  $('#party-search').value = state.q;
  $('#party-section').value = state.section;
  $('#party-scope').value = state.scope;
  $('#party-period').value = state.period;
  $('#party-themes').innerHTML = C.sections.map(section => {
    const art = themeArt[section.id];
    const count = profiles.filter(p => p.sectionId === section.id).length;
    return `<button type="button" aria-controls="party-results" data-party-theme="${esc(section.id)}" data-art="${art.name}" aria-label="${esc(art.title)} ${count} profiles" aria-pressed="${state.section === section.id}">
      <img src="assets/theme-${art.name}.jpg" alt="">
      <b>${esc(art.title)}</b>
      <span>${count} profiles <i aria-hidden="true">→</i></span>
    </button>`;
  }).join('');
  renderResults();
}
function guideHTML(){const gp=a=>paragraphs(a).replaceAll('data-party-cite=','data-source='),topics=a=>a.map(t=>`<details class="read-more"><summary>${esc(t.title||t.heading)}</summary><div class="longread">${gp(t.paragraphs||t.body||[])}${(t.sections||[]).map(s=>`<h3>${esc(s.heading)}</h3>${gp(s.paragraphs)}`).join('')}</div></details>`).join('');return `<article id="guide-companion"><h2>Parties, organizations and repeated names</h2>${gp(C.guide?.introParagraphs||[])}${topics(C.guide?.topics||[])}<h3>Historical party names</h3>${gp(C.historicalNames?.introParagraphs||[])}${topics(C.historicalNames?.topics||[])}<p>The directory includes ${profiles.length} profiles. Some cover several organizations, factions or temporary tickets. The dates show the periods discussed in each profile. Activity may have been intermittent.</p></article>`}
function periodLinks(year){const matches=profiles.filter(p=>p.indexedPeriod&&p.indexedPeriod.from<=year&&p.indexedPeriod.to>=year).sort((a,b)=>Math.abs((a.timelineYear||a.indexedPeriod.from)-year)-Math.abs((b.timelineYear||b.indexedPeriod.from)-year)).slice(0,4);return matches.length?`<div class="period-party-links"><div class="section-label">PARTIES AND COALITIONS IN CONTEXT</div><p>Related companion profiles use different organizational histories and geographies. These links do not add party-membership data to the map.</p>${matches.map(p=>`<a data-party-open="${esc(p.id)}" href="/atlas/parties/${esc(p.id)}.html"><b>${esc(p.title)}</b><small>${esc(p.scopeLabel)}</small></a>`).join('')}<button class="text-button" data-view="parties" data-directory-reset>Explore all ${profiles.length} profiles →</button></div>`:''}
function matchQuery(query,limit=4){
 const years=[...String(query).matchAll(/\b(1[7-9]\d{2}|20\d{2})\b/g)].map(m=>Number(m[1]));
 const stopWords=new Set(['what','was','is','are','were','the','a','an','tell','me','about','history','of','did','does','political','how','when','who','in','and','to']);
 const tokens=normal(query).split(' ').filter(t=>!stopWords.has(t)&&!/^\d{4}$/.test(t));
 if(!tokens.length||(tokens.length===1&&['party','parties','american','united','national','state'].includes(tokens[0])))return [];
 const name=tokens.join(' ');
 return profiles.filter(p=>!years.length||years.every(y=>p.indexedPeriod&&p.indexedPeriod.from<=y&&p.indexedPeriod.to>=y)).map(p=>{
  let best={score:0,coverage:0};
  for(const variant of [p.title,...(p.aliases||[])]){const v=normal(variant),words=new Set(v.split(' ')),hit=tokens.filter(t=>words.has(t)).length,coverage=hit/tokens.length,score=coverage+(v===name?2:v.includes(name)?.5:0);if(score>best.score)best={score,coverage}}
  return {p,...best};
 }).filter(x=>x.coverage>=.85).sort((a,b)=>b.score-a.score||a.p.order-b.p.order).slice(0,limit).map(x=>x.p);
}
$('#party-result-count').setAttribute('aria-atomic','true');
$('#party-filters').setAttribute('role','search');
$('#party-filters').setAttribute('aria-label','Party directory');
const searchHelp = document.createElement('span');
searchHelp.className = 'directory-search-help';
searchHelp.id = 'party-search-help';
searchHelp.textContent = 'Results update as you type. Press Enter to jump to the first result.';
$('#party-filters').append(searchHelp);
$('#party-search').setAttribute('aria-describedby',searchHelp.id);
$('#party-search').addEventListener('keydown', event => {
  if (event.key !== 'Enter' || event.isComposing) return;
  event.preventDefault();
  const first = $('#party-results').querySelector('h2 a, [data-party-clear]');
  focusResult(first);
});
$('#party-results').setAttribute('role','region');
$('#party-results').setAttribute('aria-label','Matching party histories');
for (const id of ['party-search','party-section','party-scope','party-period','party-added','party-more']) {
  $('#'+id).setAttribute('aria-controls','party-results');
}
function filterChanged(){state.added=$('#party-added').checked;state.q=$('#party-search').value.slice(0,250);state.section=$('#party-section').value;state.scope=$('#party-scope').value;state.period=$('#party-period').value;state.limit=18;renderResults();window.ATLAS_NAV?.directoryChanged()}
$('#party-section').innerHTML='<option value="all">All themes</option>'+C.sections.map(s=>`<option value="${esc(s.id)}">${esc(s.title)}</option>`).join('');
$('#party-search').addEventListener('input',filterChanged);for(const id of ['party-section','party-scope','party-period','party-added'])$('#'+id).addEventListener('change',filterChanged);
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a[data-party-open]');if(!b)return;
 if(b.tagName==='A'){if(e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !window.ATLAS_NAV)return;e.preventDefault()}
 if (b.dataset.partyOpen) {
   if (!state.profile) returnCard = $('#party-results').contains(b)
     ? {id:b.dataset.partyOpen, evidence:b.hasAttribute('data-party-evidence')} : null;
   window.ATLAS_NAV?.openParty(b.dataset.partyOpen);
   if (b.hasAttribute('data-party-evidence')) focusResult($('#sources-title'));
 }
 if (b.hasAttribute('data-party-back')) {
   window.ATLAS_NAV?.openParty(null);
   if (returnCard) {
     const target = [...$('#party-results').querySelectorAll('[data-party-open]')].find(node =>
       node.dataset.partyOpen === returnCard.id && node.hasAttribute('data-party-evidence') === returnCard.evidence);
     focusResult(target || $('#party-search'));
     returnCard = null;
   }
 }
  if(b.dataset.partyTheme){
  const selected = b.dataset.partyTheme;
  $('#party-section').value = state.section === selected ? 'all' : selected;
  filterChanged();
  b.focus({preventScroll:true});
 }
 if(b.hasAttribute('data-party-clear')){reset();render();window.ATLAS_NAV?.directoryChanged();focusResult($('#party-search'))}
 if(b.hasAttribute('data-party-more')){
   const first = state.limit;
   state.limit += 18;
   renderResults();
   focusResult($('#party-results').querySelectorAll('h2 a')[first]);
 }
 if(b.dataset.partyYear)window.ATLAS_NAV?.jumpToYear(Number(b.dataset.partyYear));
 if (b.dataset.partyJump) {
   focusResult(document.getElementById(b.dataset.partyJump));
 }
 if (b.dataset.partyCite) {
   const target = document.getElementById('directory-source-' + b.dataset.partyCite);
   if (target) {
     const back = $('[data-party-return-cite]');
     back.hidden = false;
     back.onclick = () => { focusResult(b); back.hidden = true; };
     target.append(back);
     focusResult(target);
   }
 }
 if (b.hasAttribute('data-party-copy')) {
   const status = $('#party-copy-status');
   status.textContent = '';
   Promise.resolve().then(() => navigator.clipboard.writeText($('#party-permalink').href))
     .then(() => { status.textContent='Profile link copied.'; })
     .catch(() => { status.textContent='Use the permanent reading page link.'; });
 }
});
restore(new URLSearchParams(location.hash.slice(1)));
window.ATLAS_PARTY_DIRECTORY=Object.freeze({render,route,restore,selectProfile,reset,guideHTML,matchQuery,profileHTML,matches,scopeOf,periodLinks});
})();
