/* Questions are resolved locally against prepared explanations and the source register. */
(() => {
'use strict';
const $=s=>document.querySelector(s), data=window.ATLAS_DATA, answers=window.ATLAS_QUESTIONS||[];
const dialog=$('#ask-dialog'), input=$('#ask-input'), result=$('#ask-result'), launcher=$('#ask-launcher');
if(!dialog||!window.AtlasQuestions||!data)return;
const engine=window.AtlasQuestions.create({answers,sources:data.content.sources,chapters:data.content.chapters,elections:data.elections.elections});
const sourceMap=new Map(data.content.sources.map(s=>[s.id,s])), answerMap=new Map(answers.map(a=>[a.id,a]));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const recent=[];let previousFocus=null;
// Do not let the fixed shortcut cover keyboard focus. Check after the browser
// has scrolled the newly focused element into view, including nested scrollers.
function clearFocusedControl() {
  const active=document.activeElement;
  if (!active || active===launcher || active===document.body || active===document.documentElement || dialog.open) {
    launcher.removeAttribute('data-overlap');
    return;
  }
  const box=active.getBoundingClientRect(), shortcut=launcher.getBoundingClientRect();
  const overlap=box.bottom+8>shortcut.top && box.top-8<shortcut.bottom &&
    box.right+8>shortcut.left && box.left-8<shortcut.right;
  if (overlap) launcher.setAttribute('data-overlap','');
  else launcher.removeAttribute('data-overlap');
}
let overlapQueued=false;
function scheduleOverlapCheck(){
  if(overlapQueued)return;
  overlapQueued=true;
  window.requestAnimationFrame(()=>{overlapQueued=false;clearFocusedControl()});
}
document.addEventListener('focusin',scheduleOverlapCheck);
document.addEventListener('focusout',scheduleOverlapCheck);
document.addEventListener('scroll',scheduleOverlapCheck,{passive:true,capture:true});
window.addEventListener('resize',scheduleOverlapCheck);
const limitNote=document.createElement('p');
limitNote.id='ask-limit';
limitNote.setAttribute('role','status');
$('#ask-form').append(limitNote);
const finish=document.createElement('button');
finish.type='button';
finish.className='ask-finish';
finish.textContent='Close Ask the Atlas';
finish.onclick=close;
$('.ask-body').append(finish);
const stars=document.createElement('span');stars.className='ask-bg-stars';stars.setAttribute('aria-hidden','true');stars.textContent='★ ★ ★ ★ ★ ★ ★ ★ ★';$('.ask-header').prepend(stars);
const nav=document.createElement('button');nav.type='button';nav.className='nav-btn ask-nav-button';nav.textContent='ASK THE ATLAS';nav.setAttribute('aria-haspopup','dialog');nav.setAttribute('aria-controls','ask-dialog');nav.setAttribute('aria-expanded','false');$('.site-header nav').append(nav);
function open(e){if(dialog.open)return;previousFocus=e.currentTarget;dialog.showModal();document.body.classList.add('ask-no-scroll');launcher.setAttribute('aria-expanded','true');nav.setAttribute('aria-expanded','true');$('#ask-scroll').scrollTop=0;input.focus();input.scrollIntoView({block:'nearest',behavior:'instant'})}
function close(){dialog.close()}
function leaveDialog(){previousFocus=null;close()}
dialog.addEventListener('close',()=>{if(dialog.open)return;document.body.classList.remove('ask-no-scroll');launcher.setAttribute('aria-expanded','false');nav.setAttribute('aria-expanded','false');if(previousFocus && document.activeElement!==previousFocus)previousFocus.focus();previousFocus=null});
launcher.onclick=open;nav.onclick=open;$('#ask-close').onclick=close;
dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()});
function safeUrl(value){try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)?u.href:null}catch{return null}}
function citations(text){return esc(text).replace(/\[([^\]]+)\]/g,(all,group)=>{const ids=group.split(/[;,]/).map(s=>s.trim());if(!ids.some(id=>sourceMap.has(id)))return all;return ids.map(id=>sourceMap.has(id)?`<a class="ask-inline-cite" href="#ask-source-${esc(id)}" data-ask-cite="${esc(id)}" aria-label="[${esc(id)}] ${esc(sourceMap.get(id).title)}">[${esc(id)}]</a>`:esc(id)).join(' ')})}
function paragraphs(value){return (Array.isArray(value)?value:[value]).filter(Boolean).map(p=>`<p>${citations(p)}</p>`).join('')}
function sourceCards(ids){return [...new Set(ids)].map(id=>typeof id==='string'?sourceMap.get(id):id).filter(Boolean).map(s=>{const u=safeUrl(s.url);return `<article class="ask-source-card" id="ask-source-${esc(s.id)}" aria-label="${esc(s.id)} · ${esc(s.title)}" tabindex="-1"><span>${esc(s.id)} · ${esc(s.kind||'Source')}</span>${u?`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${window.atlasSourceTitle(s,esc)} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a><span class="ask-source-domain">${esc(new URL(u).hostname.replace(/^www\./,''))} · Open original source</span>`:`<p>${window.atlasSourceTitle(s,esc)}</p>`}</article>`}).join('')}
function collectIds(a){return [...new Set([...(a.sourceIds||[]),...(a.paragraphs||[]).flatMap(p=>[...p.matchAll(/\[([^\]]+)\]/g)].flatMap(m=>m[1].split(/[;,]/).map(s=>s.trim())))])].filter(id=>sourceMap.has(id))}
function yearButton(year,stateCode){return Number.isFinite(Number(year))&&Number(year)>=1789&&Number(year)<=2026?`<button type="button" class="ask-timeline-link" data-ask-year="${Number(year)}"${stateCode?` data-ask-state="${esc(stateCode)}"`:""}>Explore ${Number(year)} on the timeline <span aria-hidden="true">→</span></button>`:''}
function choiceButtons(items){return items.slice(0,5).map(item=>{const a=typeof item==='string'?answerMap.get(item):item.answer||item;return a?.id&&answerMap.has(a.id)?`<button type="button" class="ask-candidate" data-ask-answer="${esc(a.id)}">${esc(a.question)} <span aria-hidden="true">→</span></button>`:''}).join('')}
function renderAnswer(a){const ids=collectIds(a);return `<article class="ask-answer"><div class="ask-answer-kicker">FROM THE ATLAS RESEARCH · MATCHED QUESTION</div><h3 id="ask-answer-title" tabindex="-1">${esc(a.question)}</h3>${paragraphs(a.paragraphs)}${yearButton(a.year,a.stateCode)?`<div class="ask-answer-actions">${yearButton(a.year,a.stateCode)}</div>`:''}</article>${ids.length?`<h4 class="ask-source-heading">CHECK THE SOURCES · ${ids.length} ${ids.length===1?'REFERENCE':'REFERENCES'}</h4><div class="ask-sources">${sourceCards(ids)}</div>`:''}${a.related?.length?`<div class="ask-related"><h4 class="ask-section-label">KEEP EXPLORING</h4>${choiceButtons(a.related.slice(0,3))}</div>`:''}`}
function renderSearch(response){const evidence=(response.evidence||[]).slice(0,4),sources=response.sources||[];let html=`<p class="ask-results-note">${esc(response.message||'I found related material, but no prepared answer that clearly matches the whole question. Choose a question below or examine the evidence in context.')}</p>`;if(response.candidates?.length)html+=`<h4 class="ask-section-label">RELATED QUESTIONS · CHOOSE ONE TO EXPLORE</h4>${choiceButtons(response.candidates)}`;if(evidence.length)html+='<p class="ask-section-label">RELATED EVIDENCE FROM THE ATLAS</p>'+evidence.slice(0,4).map(e=>`<article class="ask-evidence-card"><h4>${esc(e.title)}</h4>${paragraphs(e.excerpt||e.text||'')}${yearButton(e.year)}</article>`).join('');const inline = collectIds({paragraphs:evidence.map(e=>e.excerpt||e.text||'')});const relatedIds=[...new Set([...sources.map(s=>typeof s==='string'?s:s.id),...evidence.flatMap(e=>e.sourceIds||[])])].filter(id=>sourceMap.has(id)).slice(0,8);const ids=[...new Set([...inline,...relatedIds])];if(ids.length)html+=`<h4 class="ask-source-heading">RELATED SOURCES · READ IN CONTEXT</h4><div class="ask-sources">${sourceCards(ids)}</div>`;if(!response.candidates?.length&&!evidence.length&&!ids.length)html+=`<div class="ask-related"><h4 class="ask-section-label">TRY A QUESTION THE ATLAS COVERS</h4>${choiceButtons(answers.filter(a=>/switch|1964|lincoln/i.test(a.question)).slice(0,3))}</div>`;return html}
function directorySuggestions(query){const entries=window.ATLAS_PARTY_DIRECTORY?.matchQuery(query,4)||[];if(!entries.length)return '';return '<section class="directory-ask-matches"><h4>PARTY HISTORY PROFILES</h4><p>Choose a matching party to read its history and sources.</p>'+entries.map(p=>`<button type="button" data-ask-profile="${esc(p.id)}"><strong>${esc(p.title)} <span aria-hidden="true">→</span></strong><small>${esc(p.dateLabel)} · ${esc(p.scopeLabel)}</small></button>`).join('')+'</section>'}
function focusInDialog(node) {
  if (!node) return;
  node.focus({preventScroll:true});
  node.scrollIntoView({block:'center',behavior:'instant'});
}
function ask(query,selected) {
  query=String(query||'').trim().slice(0,600);
  const status=$('#ask-status');
  if(!query){
    const message='Enter a question or choose one of the suggested questions.';
    result.hidden=true;
    status.textContent='';
    input.setAttribute('aria-invalid','true');
    input.setAttribute('aria-describedby','ask-error ask-input-note');
    $('#ask-error').textContent=message;
    input.setCustomValidity(message);
    // The inline error remains available after focus returns to the question.
    $('#ask-error').scrollIntoView({block:'nearest',behavior:'instant'});
    input.focus();
    input.scrollIntoView({block:'nearest',behavior:'instant'});
    return;
  }
  clearAskError();
  input.value=query;
  const response=selected?{kind:'answer',answer:selected}:engine.ask(query);
  const answer=response.kind==='answer'&&response.answer;
  const profiles=directorySuggestions(query);
  const heading=answer?'':'<h3 id="ask-answer-title" tabindex="-1">Search results</h3>';
  const material=answer?renderAnswer(answer)+profiles:profiles+renderSearch(response);
  result.hidden=false;
  result.innerHTML='<p class="ask-you-asked"><b>YOUR QUESTION</b>'+esc(query)+'</p>'+heading+material+
    '<button type="button" class="ask-candidate" data-ask-again>Ask another question</button>';
  const at=recent.indexOf(query);
  if(at>=0)recent.splice(at,1);
  recent.unshift(query);
  recent.splice(5);
  renderRecent();
  const count=result.querySelectorAll('.ask-source-card').length;
  status.textContent=count?count+' '+(count===1?'source follows':'sources follow')+' the results.':'';
  focusInDialog($('#ask-answer-title'));
}
function renderRecent(){const node=$('#ask-recent');node.hidden=recent.length<2;node.innerHTML='<h3 class="ask-section-label">RECENT QUESTIONS · THIS TAB ONLY</h3><div class="ask-chips">'+recent.slice(1).map(q=>`<button type="button" data-ask-query="${esc(q)}">${esc(q)}</button>`).join('')+'</div>'}
function clearAskError(){
  input.setCustomValidity('');
  limitNote.textContent='';
  input.removeAttribute('aria-invalid');
  input.setAttribute('aria-describedby','ask-input-note');
  $('#ask-error').textContent='';
}
input.addEventListener('input',()=>{
  clearAskError();
  if(input.maxLength>0 && input.value.length>=input.maxLength){
    limitNote.textContent=input.maxLength+' characters reached. Shorten your question to add more text.';
    input.setAttribute('aria-describedby','ask-input-note ask-limit');
  }
});
$('#ask-form').addEventListener('submit',e=>{e.preventDefault();ask(input.value)});
dialog.addEventListener('click',e=>{
  const cite=e.target.closest('[data-ask-cite]');
  if(cite){
    e.preventDefault();
    const source=document.getElementById('ask-source-'+cite.dataset.askCite);
    if (source) {
      result.querySelector('[data-ask-return]')?.remove();
      const back=document.createElement('button');
      back.type='button';
      back.className='ask-candidate';
      back.dataset.askReturn='';
      back.textContent='Return to citation';
      back.onclick=()=>{focusInDialog(cite);back.remove()};
      source.append(back);
      focusInDialog(source);
    }
    return;
  }
  const b=e.target.closest('button');
  if(!b)return;
  if (b.hasAttribute('data-ask-again')) {focusInDialog(input);input.select()}
  if (b.dataset.askQuery)ask(b.dataset.askQuery);
  if (b.dataset.askAnswer){const a=answerMap.get(b.dataset.askAnswer);if(a)ask(a.question,a)}
  if (b.dataset.askProfile){leaveDialog();window.ATLAS_NAV?.openParty(b.dataset.askProfile)}
  if (b.dataset.askYear){leaveDialog();window.ATLAS_NAV?.jumpToYear(Number(b.dataset.askYear),{state:b.dataset.askState})}
});
})();
