/* Shared by the map, static reader and public datasets. Only compare like measures. */
(() => {
  'use strict';
  const {years:midterms, house, inSession, terms, national, roster, sources} = window.ATLAS_MIDTERM_RECORDS;
  const {content, states:{states}} = window.ATLAS_DATA;
  const races = window.ATLAS_UPDATES.senate.states;
  const general = window.ATLAS_GENERAL_RECORDS;
  const years = {...midterms,...general.years};
  const stops = Object.keys(midterms).map(Number);
  const presidentialStops = Object.keys(general.years).map(Number);
  const allStops = Object.keys(years).map(Number);
  const cycles = mode => mode==='general' ? allStops : stops;
  const at = (y,mode) => cycles(mode).filter(t => t <= y).at(-1) || cycles(mode)[0];
  content.sources.push(...sources,...general.sources);
  for (const m of content.midterms) {
    const r = years[m.year];
    m.sourceIds = [...new Set([...m.sourceIds,...r.sourceIds])];
    m.body.push(r.account);
  }
  const total = g => Object.values(g || {}).reduce((a,n)=>a+n,0);
  const count = (g,label) => g[label] || 0;
  const prior = y => years[y].previous;
  const getDate = y => 'March 4, ' + (y===1789 ? y : y+1);
  const label = (year,chamber) => chamber==='house' ? year+' House seats' :
    year===2026 ? '2026 Senate contests' : 'Senate · '+getDate(year);
  function divisions(y,chamber) {
    const series = chamber==='house' ? content.house : national;
    const before = series[prior(y)], after = series[y];
    function counts(record){
      const items=new Map(record.groups);
      const missing=record.seats-record.groups.reduce((sum,[,n])=>sum+n,0);
      if(missing>0)items.set('Unclassified in table',missing);
      return items;
    }
    const base = before ? counts(before) : new Map(), current = counts(after);
    return [...new Set([...current.keys(),...base.keys()])].map(group=>{
      const from = base.get(group) ?? null, to = current.get(group) ?? null;
      const change = from===null || to===null ? null : to-from;
      return {group,from,to,change};
    });
  }
  const signed = n => n>0 ? '+'+n : n<0 ? '−'+Math.abs(n) : '0';
  function summary(y,chamber) {
    return divisions(y,chamber).filter(g=>g.to!==null).map(g=>g.group+' '+g.to+
      (g.change===null?'':' ('+signed(g.change)+')')).join(' · ');
  }
  const categories = {
    pro:['Pro-Administration majority','#245483','P'],
    anti:['Anti-Administration majority','#815422','A'],
    split:['Evenly divided','#604780','='],
    recorded:['Senators recorded','#265665','S'],
    absent:['No senators on this date','#dce1dd','·'],
    blue:['Democratic gain','#245483','D'],
    red:['Republican gain','#953a39','R'],
    moved:['Party counts changed','#604780','↔'],
    names:['Different senator','#815422','*'],
    size:['Different number of seats reported','#11655f','#'],
    added:['Only later record','#265665','+'],
    lost:['Only earlier record','#794553','−'],
    same:['Same counts','#4d5d67','='],
    empty:['No comparable record','#dce1dd','·']
  };
  const same = (a,b) => Object.keys({...a,...b}).every(key=>a[key]===b[key]);
  function shift(a,b,y) {
    if(same(a,b))return 'same';
    if(y>=1862){
      const d=count(b,'Democratic')-count(a,'Democratic'),r=count(b,'Republican')-count(a,'Republican');
      if(d>0 && r<=0)return 'blue';
      if(r>0 && d<=0)return 'red';
    }
    return 'moved';
  }
  function mark(code,y,chamber) {
    if(chamber==='house')return categories[code];
    if(code==='same')return [y===2026?'Same party in contest':'Same senators',...categories.same.slice(1)];
    if(code==='empty'&&y===2026)return ['No contest',...categories.empty.slice(1)];
    if(code==='size')return ['Number of senators recorded changed',...categories.size.slice(1)];
    return categories[code];
  }
  function houseCell(g,k,t) {
    if(k==='DC')return 'No voting House seats';
    if(!g)return states[k].admissionYear>t+2 ? 'Before statehood' : 'No voting return in this cycle table';
    return Object.entries(g).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).map(([p,n])=>p+' '+n).join(' · ') + (inSession[t]?.[k]?' · '+inSession[t][k]:'');
  }
  function houseRow(y,k){
    const b=prior(y),a=house[b]?.[k],z=house[y][k];
    if(!b){
      const margin=z&&count(z,'Pro-Administration')-count(z,'Anti-Administration');
      return {before:null,after:houseCell(z,k,y),category:!z?'empty':margin>0?'pro':margin<0?'anti':'split'};
    }
    const category=!a ? (z?'added':'empty') : !z?'lost' : total(a)!==total(z)?'size':shift(a,z,y);
    return {before:houseCell(a,k,b),after:houseCell(z,k,y),category};
  }
  function senateCell(g,k,t){
    if(k==='DC')return 'No Senate seats';
    if(!g)return states[k].admissionYear>(t===1789?t:t+1)?'Before statehood':'No senator recorded on this date';
    const values=Object.entries(g).map(([cl,[name,p]])=>'Class '+cl+' · '+name+(p?' ('+p+')':''));
    if(values.length===1)values.push('Second seat unrecorded on this date');
    return values.join('. ');
  }
  function affiliations(g){
    const counts={};
    for(const [,p] of Object.values(g))counts[p]=(counts[p]||0)+1;
    return counts;
  }
  function senateRow(y,k) {
    const b=prior(y),a=terms[b]?.[k],z=terms[y]?.[k];
    if(!b)return {before:null,after:senateCell(z,k,y),category:z?'recorded':'absent'};
    if(y===2026){
      const race=races[k];
      if(!race?.electionHeld)return {before:senateCell(a,k,b), after:k==='DC'?'No Senate seats':'No Senate election',category:'empty'};
      const p=race.party==='D'?'Democratic':'Republican',cl=race.seatClass,old=a[cl];
      return {before:'Class '+cl+' · '+old[0]+' ('+old[1]+')',after:'Class '+cl+' · '+race.candidate+' ('+p+'), '+
        (race.electionType==='special'?'special':'regular')+' · '+(race.status==='certified'?'certified':'AP call'),
        category:p===old[1]?'same':race.party==='D'?'blue':'red'};
    }
    let category;
    if(!a||!z)category=a?'lost':z?'added':'empty';
    else if(Object.keys(a).length!==Object.keys(z).length)category='size';
    else {
      category=y<1914?'same':shift(affiliations(a),affiliations(z),y);
      if(category==='same' && Object.keys(z).some(c=>z[c][0]!==a[c]?.[0]))category='names';
    }
    return {before:senateCell(a,k,b),after:senateCell(z,k,y),category};
  }
  function row(y,chamber,k){
    const r=chamber==='house'?houseRow(y,k):senateRow(y,k);
    return {...r,change:mark(r.category,y,chamber)[0]};
  }
  function method(y,chamber) {
    if(!prior(y))return chamber==='house' ?
      'First Congress, 1788–90 returns. The map shows which faction held more voting seats in each delegation, including states seated later.' :
      'First Senate, March 4, 1789. The map uses recorded terms by class. Senators arrived over several months. The Senate reached its first quorum on April 6.';
    if(chamber==='house')return 'Voting seats by state, '+prior(y)+' and '+y+' cycles. A gain compares party counts in the delegation. # marks a change in the number reported. The same counts can conceal offsetting district changes.';
    if(y===2026)return 'The 35 regular and special contests compare the party in each seat on March 4, 2025 with the reported winner. No contest means the state had no Senate race. Select a state for the call or certification.';
    return 'State rosters on '+getDate(prior(y))+' and '+getDate(y)+'. '+
      (y<1914?'Legislatures generally chose senators. The map tracks names because early affiliations changed.':'Party gains compare both Senate seats together. An asterisk marks a change of senator with the same party counts.')+
      ' Terms are staggered. Appointments and vacancies also affect the comparison.';
  }
  function notes(y){
    const b=prior(y);
    if(!b)return [
      'This is the first Congress under the Constitution. There is no previous election to compare. The House groups members by support for the administration, including later returns from North Carolina and Rhode Island.',
      'The Senate’s national breakdown counts 22 members including New York. The four unclassified seats reflect the later arrival of North Carolina and Rhode Island. The March roster follows recorded service dates, not attendance.'
    ];
    const extra=[b,y].some(t=>Object.values(inSession[t]||{}).some(v=>/delegation|restored/.test(v)));
    const coverage=[b,y].map(t=>t+' · '+Object.values(house[t]).reduce((n,g)=>n+total(g),0)+' in state records, '+content.house[t].seats+' in the House series').join('. ');
    return [
      'National changes compare the two Congresses under matching labels. The House counts initial results. The Senate uses its published opening figures and exceptions. Other includes members outside the two named groups. Caucuses can decide control.',
      coverage+'. State returns come from separate election tables. Voting could span calendar years. New states, contested seats and coalition labels can produce differences even when the seat totals agree. Missing returns are never counted as zero.',
      ...[b,y].flatMap(t=>content.house[t].notes.map(note=>t+' · '+note)),
      ...(extra?['The House comparison also counts first voting delegations seated later in the Congress. Each is marked with its year and checked against Voteview and historical membership records.']:[]),
      ...([1860,1862].includes(y)?['The 1860 state records include nine winners from Arkansas, Florida and South Carolina who did not take seats after secession.']:[]),
      y===2026?'The incoming balance uses reported results. The certification status of each Senate contest appears in the 2026 results table.':
      'The Senate roster follows service dates by seat class, including recorded terms that began before a senator took the oath. Senate terms now begin in January. A March snapshot can differ from the national count. The Seventeenth Amendment made direct election the rule in 1913.',
      ...([1790,1876,1878].includes(y)?['Unclassified is the difference between the Senate’s listed seats and the categories for that Congress. See its notes on delayed representation and disputed seats.']:[]),
      ...([1794,1822,1824,1828,1830,1836,1856,1864,1866].includes(y)?['The election tables change their faction or coalition labels between these cycles. A change in the listed breakdown can reflect a change of labels.']:[]),
      ...(y===1926?['The Illinois roster dates Frank Smith’s term to 1927, but his contested seat appears vacant in the Senate’s national division.']:[])
    ];
  }
  function table(y,chamber){
    const title=y+(midterms[y]?' midterms':' presidential year')+' · '+(chamber==='house'?'House':'Senate')+' by state';
    return {title,caption:method(y,chamber),columns:[prior(y)?label(prior(y),chamber):'Earlier record',label(y,chamber),prior(y)?'What changed':'First Congress'],
      cells:k=>{const r=row(y,chamber,k);return [r.before??'No earlier Congress',r.after,r.change]}};
  }
  window.ATLAS_CONGRESS={years,stops,presidentialStops,cycles,at,prior,roster,row,mark,table,method,notes,summary,divisions,signed};
})();
