/* Shared text for the map, state histories, year pages and downloads. */
(() => {
  'use strict';
  const {years, sources} = window.ATLAS_SPECIAL_RECORDS;
  const {content,geometry} = window.ATLAS_DATA;
  content.sources.push(...sources);
  const names = new Map(geometry.states.map(s=>[s.id,s.name]));
  const stops = Array.from({length:2026-1789+1},(_,i)=>1789+i);
  const empty = 'No entry in this selection';
  const scope = 'Selected events by calendar year. A blank state means no entry here. Coverage varies, especially in the nineteenth century.';
  const method = 'A special election fills part of an existing term. It can share a ballot with a regular election. Read from the earlier member through any recorded appointments to the winner. A contested seat marks when the House seated a challenger after reviewing an earlier vote. A party switch follows one member without a new vote. A party alignment marks a change in the Senate’s historical classification. Its year can differ from a public announcement or a caucus decision. These entries can overlap the regular returns and should not be added to the seat totals.';
  const senate = 'Before direct elections, state legislatures usually chose senators. A Senate class identifies the term, even when the people holding that seat change.';
  const labels = {special:'Special election',switch:'Party switch',contest:'Contested seat',alignment:'Party alignment',succession:'Statutory succession'};
  const marks = {
    special:['Special election','#256477','E'], switch:['Party switch','#794280','S'],
    contest:['Contested seat','#833941','C'], alignment:['Party alignment','#285937','A'],
    succession:['Statutory succession','#86501f','R'], multiple:['Multiple events','#253e62','+'],
    empty:[empty,'#deddd5','·']
  };
  for(const y of stops) {
    const r = years[y] ||= {events:[],images:[]};
    r.sourceIds = [...new Set([...r.events.flatMap(e=>e.sourceIds),...r.images.map(p=>p.sourceId)])];
  }
  const list = (y,ch,k) => years[y].events.filter(e=>(!ch||e.chamber===ch)&&(!k||e.state===k));
  const category = events => events.length>1?'multiple':events[0]?.kind||'empty';
  const mark = (year,chamber,k) => marks[category(list(year,chamber,k))];
  const seat = e => (e.chamber==='senate'?'Senate · ':'House · '+(/^\d+$/.test(e.seat)?'District ':''))+e.seat;
  const before = e => e.before ? e.before+(e.from?' ('+e.from+')':'') : 'Earlier member not listed';
  function account(e){
    const first = e.kind==='alignment'?e.name+' · '+e.from+' → '+e.to+'.':
      e.kind==='switch'?e.name+' changed from '+e.from+' to '+e.to+'.':
      [before(e),...(e.interim||[]).map(n=>'Appointed: '+n),
        (e.kind==='special'?'Elected: ':e.kind==='contest'?'Seated after challenge: ':'Successor: ')+e.name+' ('+e.to+')'].join(' → ')+'.';
    return first+(e.note?' '+e.note:'');
  }
  function count(events) {
    if(!events.length)return empty;
    return Object.keys(labels).map(key=>{
      const n=events.filter(e=>e.kind===key).length;
      return n?n+' '+labels[key].toLowerCase()+(n===1?'':key==='switch'?'es':'s'):'';
    }).filter(Boolean).join(' · ');
  }
  const path = e => '/atlas/years/'+e.year+'.html#'+e.id;
  const title = e => e.date+' · '+names.get(e.state)+' · '+seat(e)+' · '+labels[e.kind];
  function table(y,ch){
    const chamber = ch==='house'?'House':'Senate';
    return {title:chamber+' special elections and party changes, '+y,caption:scope,
      columns:['Events','Dates, seats and changes'],cells(k){
        const events = list(y,ch,k);
        return [count(events),events.map(e=>e.date+' · '+seat(e)+' · '+labels[e.kind]+'. '+account(e)).join(' / ')||'—'];
      }};
  }
  window.ATLAS_SPECIAL = {years,stops,scope,method,senate,labels,marks,category,list,mark,seat,before,account,count,path,title,table};
})();
