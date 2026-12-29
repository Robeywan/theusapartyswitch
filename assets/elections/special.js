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
  const method = 'Follow one seat through vacancies, appointments and elections. An expulsion removed a member. A seat decision records what happened to a claim or proposed expulsion, including petitions the chamber set aside. An inconclusive ballot required another vote. A rerun records a second poll that could face a challenge. A special election fills a vacancy, including one left by a member-elect. For nonvoting territorial delegates, the modern state locates the event. The notes identify the territory and flag dates based on seating or service. A delayed election fills a term that began without a choice. A challenger took office in a contested seat. A disputed election left the claim unresolved or the seat open. Party switches follow members. Alignments compare labels across Congresses, including the emergence of parties from Washington-era coalitions. Historical rosters sometimes disagree. An alignment year marks the new Congress. A single statewide dispute can cover several seats. Count each seat once.';
  const senate = 'Before direct elections, state legislatures usually chose senators. A Senate class identifies the term, even when the people holding that seat change.';
  const labels = {special:'Special election',appointment:'Interim appointment',ballot:'Inconclusive ballot',revote:'Election rerun',vacancy:'Vacancy',expulsion:'Expulsion',ruling:'Seat decision',delayed:'Delayed election',dispute:'Disputed election',switch:'Party switch',contest:'Contested seat',alignment:'Party alignment',succession:'Statutory succession'};
  const marks = {
    special:['Special election','#256477','E'], switch:['Party switch','#794280','S'],
    appointment:['Interim appointment','#29536a','I'], ballot:['Inconclusive ballot','#664568','B'],
    revote:['Election rerun','#634226','U'],
    expulsion:['Expulsion','#743346','X'], ruling:['Seat decision','#405076','J'],
    vacancy:['Vacancy','#704126','V'], delayed:['Delayed election','#385b79','L'], dispute:['Disputed election','#784415','D'],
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
    const first = e.kind==='ballot'?before(e)+'. Ballot leader · '+e.name+' ('+e.to+'). No choice on this ballot.':
      e.kind==='revote'?'Rerun winner · '+e.name+' ('+e.to+').':
      e.kind==='expulsion'?before(e)+'. Expelled.':
      e.kind==='ruling'?e.name+' ('+e.to+').':
      e.kind==='vacancy'?before(e)+'. Seat vacated.':
      e.kind==='appointment'?before(e)+' → Appointed: '+e.name+' ('+e.to+').':
      e.kind==='dispute'?before(e)+'. Claimant: '+e.name+' ('+e.to+').':
      e.kind==='alignment'?e.name+' · '+e.from+' → '+e.to+'.':
      e.kind==='switch'?e.name+' changed from '+e.from+' to '+e.to+'.':
      [before(e),...(e.interim||[]).map(n=>'Appointed: '+n),
        (e.kind==='special'||e.kind==='delayed'?'Elected: ':e.kind==='contest'?'Seated after challenge: ':'Successor: ')+e.name+' ('+e.to+')'].join(' → ')+'.';
    return first+(e.note?' '+e.note:'');
  }
  function count(events) {
    if(!events.length)return empty;
    return Object.keys(labels).map(key=>{
      const n=events.filter(e=>e.kind===key).length;
      return n?n+' '+(n>1&&key==='vacancy'?'vacancies':labels[key].toLowerCase())+(n===1?'':key==='switch'?'es':key==='vacancy'?'':'s'):'';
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
