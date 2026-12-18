/* Dated election reporting is kept distinct from certified presidential allocations. */
(() => {
'use strict';
const A=window.ATLAS_DATA,U=window.ATLAS_UPDATES;if(!A||!U?.senate)return;
const $=s=>document.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const snapshotDate=U.research.snapshot.asOfDate,snapshotLabel=new Date(snapshotDate+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
const G=A.geometry.states,colors={D:'#376b9a',R:'#b65b4c',unresolved:'#d4ad53',no_election:'#dce1dd'},names={D:'Democratic',R:'Republican'};
function link(url){try{const u=new URL(url);return ['http:','https:'].includes(u.protocol)?u.href:'#'}catch{return '#'}}
function el(tag,attrs={},text){const n=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));if(text)n.textContent=text;return n}
function record(id){return U.senate.states[id]||{status:'no_election',electionHeld:false,note:'No U.S. Senate election is included for this jurisdiction.'}}
function status(r){if(r.stateCode==='DC')return 'No voting U.S. Senate seat';return r.status==='projected'?'AP-called winner':r.status==='unresolved'?'Uncalled in this snapshot':'No Senate election'}
function description(g){const r=record(g.id);return `${g.name} (${g.id}). 2026 U.S. Senate. ${status(r)}.${r.status==='projected'&&(r.displayName||r.candidate)?' '+(r.displayName||r.candidate)+', '+(names[r.party]||r.party)+'.':''} Snapshot ${snapshotLabel}.`}
function tableData() {
  return {
    title: '2026 U.S. Senate results by state',
    caption: 'U.S. Senate races on November 3, 2026. Associated Press projections as of ' + snapshotLabel + ', before official certification.',
    columns: ['Contest', 'Race status', 'Projected winner and party'],
    cells(id) {
      const race = record(id);
      const type = !race.electionHeld ? 'None' : race.electionType === 'special' ? 'Special' : 'Regular';
      const result = race.status === 'projected'
        ? (race.displayName || race.candidate) + ', ' + (names[race.party] || race.party)
        : race.electionHeld ? 'No projection' : 'Not applicable';
      return [type, status(race), result];
    }
  };
}
function renderMap({selectedState,onSelectState}){
 const races=U.senate.races||[],called=races.filter(r=>r.status==='projected').length,uncalled=races.filter(r=>r.status==='unresolved').length;
 const svg=$('#us-map');svg.innerHTML='';svg.setAttribute('viewBox',A.geometry.viewBox);svg.setAttribute('aria-label',`2026 United States Senate race calls, ${snapshotLabel} snapshot`);svg.append(el('title',{},`2026 U.S. Senate · called winners${uncalled?' and uncalled races':''} · ${snapshotLabel} snapshot`));
 G.forEach(g=>{const r=record(g.id),color=colors[r.status==='projected'?r.party:r.status]||colors.no_election;const path=el('path',{d:g.d,fill:color,class:'state-path'+(selectedState===g.id?' selected':''),tabindex:-1,role:'button','aria-controls':'story-content','aria-label':description(g),'aria-pressed':String(selectedState===g.id),'data-state':g.id});path.addEventListener('click',()=>onSelectState(g.id));path.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();onSelectState(g.id)}});svg.append(path)});
 const external={RI:[1005,194],DE:[1000,258],DC:[965,294],MD:[1000,278],NJ:[1001,238],MA:[1007,170],CT:[1000,215],NH:[991,134]};G.forEach(g=>{const p=external[g.id]||[g.cx,g.cy];if(external[g.id])svg.append(el('line',{x1:g.cx,y1:g.cy,x2:p[0]-10,y2:p[1]-3,stroke:'#879b9f','stroke-width':.7}));svg.append(el('text',{x:p[0],y:p[1]+3,'text-anchor':'middle',class:'state-label'+(record(g.id).status!=='projected'||external[g.id]?' inactive':'')},g.id))});svg.append(el('text',{x:170,y:616,'text-anchor':'middle',fill:'#718085','font-size':9},'ALASKA'),el('text',{x:380,y:616,'text-anchor':'middle',fill:'#718085','font-size':9},'HAWAII'));
 $('#map-kicker').textContent='2026 MIDTERM ELECTION · U.S. SENATE';$('#map-heading').textContent='Senate race calls';
 $('#map-context').innerHTML=`<b>${snapshotLabel} snapshot</b> · Select a state for the race status and dated source. Media calls are separate from official certification.`;
 $('#map-legend').innerHTML=[['D','Democratic · AP called'],['R','Republican · AP called'],['unresolved','Uncalled in this snapshot'],['no_election','No Senate election']].filter(([key])=>key!=='unresolved'||uncalled>0).map(([key,text])=>`<span class="legend-item"><i class="legend-swatch" style="background:${colors[key]}"></i>${text}</span>`).join('');
 $('#map-note').innerHTML=`<p><b>How to read:</b> Color identifies the AP-called winner of a U.S. Senate contest held November 3, 2026. ${called} of ${races.length} races have a recorded AP call in this snapshot. ${uncalled?'Gold marks races still uncalled in the cited reporting; gray marks jurisdictions without a Senate election.':'No races remain uncalled in this snapshot; gray marks jurisdictions without a Senate election.'}</p><p>Florida and Ohio held special elections. This layer does not show presidential electoral votes, House district results, both sitting senators, vote margins, or certified returns. Race statuses are frozen to this dated snapshot.</p><p><button class="text-button" data-source="N26_METHOD">About this update and its sources →</button></p>`;
 $('#compare-controls').hidden=true;document.querySelectorAll('.map-top [data-mapmode]').forEach(b=>{b.classList.toggle('active',b.dataset.mapmode==='changes');b.setAttribute('aria-pressed',String(b.dataset.mapmode==='changes'))});$('#reset-state').hidden=!selectedState;$('#download-csv').textContent='Download Senate snapshot ↓';
}
function supportingSources(r){const seen=new Set([r.sourceUrl]);return (r.sourceIds||[]).filter(id=>id.startsWith('N26_NOV')).map(id=>A.content.sources.find(s=>s.id===id)).filter(s=>{if(!s||seen.has(s.url))return false;seen.add(s.url);return true}).map(s=>`<a class="source-link" href="${esc(link(s.url))}" target="_blank" rel="noopener"><small>${esc(s.publisher)}${s.date?' · '+esc(s.date):''}</small>${esc(s.title)} ↗</a>`).join('')}
function renderState(out,id){
 const g=G.find(x=>x.id===id),r=record(id);
 if(!g){
   out.innerHTML='<h2>Explore a Senate race</h2><p>Select a state for its projection status and the original reporting.</p>';
   return;
 }
 out.innerHTML=`<h2>${esc(g.name)}</h2><p class="result-status result-${esc(r.status)}">${esc(status(r))}</p>${r.status==='projected'?`<div class="allocation-row"><span class="candidate"><i class="legend-swatch" style="background:${colors[r.party]}"></i><span>${esc(r.displayName||r.candidate)}<br><span class="muted">${esc(names[r.party]||r.party)}</span></span></span></div>`:''}<p>${esc(r.note||'')}</p>${supportingSources(r)}${r.electionHeld?`<p><b>Contest:</b> ${r.electionType==='special'?'Special election':'Regular election'}${r.seatClass?' · Class '+esc(r.seatClass):''}.</p>`:''}${r.sourceUrl?`<a class="source-link" href="${esc(link(r.sourceUrl))}" target="_blank" rel="noopener"><small>${esc(r.electionHeld?(r.sourcePublisher||'ASSOCIATED PRESS'):'U.S. SENATE · ELECTION COVERAGE')}${(r.sourceUpdatedAt||r.sourcePublishedAt)?' · '+esc(r.sourceUpdatedAt||r.sourcePublishedAt):''}</small>${esc(r.sourceTitle||'Original race reporting')} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>`:''}<h3 class="section-label">Keep the time frame in view</h3><p>Media race calls are projections. They precede official certification. Winners of regular Senate elections take their new terms on January 3, 2027; special-election seating follows the applicable process.</p><p>This map records a contest outcome, not the political beliefs of every resident or a measured change in individual party identification.</p><button class="quiet-button" type="button" data-mapmode="election" aria-controls="us-map story-content">Compare with the 2024 presidential map →</button>`;
}
function csv(){const rows=[['election_date','office','state','state_name','status','projected_winner','party','election_type','snapshot_date','source_url']];G.forEach(g=>{const r=record(g.id);rows.push(['2026-11-03','U.S. Senate',g.id,g.name,r.status,r.displayName||r.candidate||'',r.party||'',r.electionType||'',snapshotDate,r.sourceUrl||''])});return '\ufeff'+rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\r\n')}
function summaryCards(){return `<div class="midterm-control"><div><span>U.S. HOUSE</span><b>Democratic</b><small>AP called control</small></div><div><span>U.S. SENATE</span><b>Democratic</b><small>AP called control</small></div></div><p class="snapshot-note">Called control of the incoming Congress · January 3, 2027. Final seat totals and certification remain separate questions. <button class="source-cite" data-source="N26_CONTROL" aria-label="[N26_CONTROL] View the congressional control source">[N26_CONTROL]</button></p>`}
window.ATLAS_UPDATE=Object.freeze({renderMap,renderState,tableData,csv,summaryCards});
})();
