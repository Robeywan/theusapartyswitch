'use strict';

// Build a text-first atlas. Election and chapter records are shared by year
// through keys so off-year pages never imply a fresh presidential vote.
module.exports = function ({ A, C:companion, U, F, G, page, data, h, link, paras, refs, table, source, slug, origin }) {
  const C = A.content;
  const E = A.elections;
  const compare = window.ATLAS_COMPARISON;
  const offices = window.ATLAS_OFFICEHOLDERS;
  const pick = (o, fields) => Object.fromEntries(fields.split(' ').filter(k => o[k] !== undefined).map(k => [k, o[k]]));
  const distinct = list => [...new Set(list.filter(Boolean))];
  const ids = (...items) => distinct(items.flatMap(x => [...(x?.sourceIds || []), ...(x?.primarySourceIds || [])]));
  const byYear = list => new Map(list.map(item => [item.year, item]));
  const at = (list, year) => list.filter(o => o.year <= year).at(-1);
  const yearPath = year => '/atlas/years/' + year + '.html';
  const statePath = code => '/atlas/states/' + code + '.html';
  const yearsPath = '/atlas/years/index.html';
  const evolutionPath = '/atlas/years/evolution.html';
  const statesPath = '/atlas/states/index.html';
  const peoplePath = '/atlas/people/index.html';
  const flagsPath = '/atlas/flags/index.html';
  const names = name => name === 'Donald Trump' ? 'Donald J. Trump' : name;
  const personId = name => 'person-' + slug(names(name));
  const person = name => link(peoplePath + '#' + personId(name), name);
  const join = items => items.filter(Boolean).join(' · ');
  const nav = (...items) => '<p class="jump-links">' + join(items) + '</p>';
  const heading = (id, text) => '<h2 id="' + h(id) + '">' + h(text) + '</h2>';
  const tag = (id, html) => '<span id="' + h(id) + '">' + html + '</span>';
  const citations = (numbers, topic) => numbers.length ? '<h3>Sources for ' + h(topic) + '</h3>' + refs(numbers) : '';
  const missing = meaning => '<span aria-hidden="true">—</span><span class="sr-only">' + h(meaning) + '</span>';
  const pretty = n => n.toLocaleString('en-US');
  const party = code => E.parties[code]?.name || code || '—';
  const statehood = A.states.sourceUrl;
  const dateLabel = value => new Date(value + 'T12:00:00Z').toLocaleDateString('en-US', { timeZone:'UTC', month:'long', day:'numeric', year:'numeric' });
  const snapshot = U.senate.reviewedOn;
  const date = dateLabel(snapshot);
  const warning = 'Reviewed ' + date + '. Certified rows cite an official canvass or certification record. AP calls are shown where the atlas has yet to verify a certification record.';
  const candidates = new Map();
  function indexCandidate(name, entry) {
    const key = names(name);
    if (!candidates.has(key)) candidates.set(key, { name:key, path:peoplePath + '#' + personId(key), appearances:[] });
    candidates.get(key).appearances.push(entry);
  }

  // Do not copy build metadata, historical review logs or geometry to public files.
  const narratives = byYear(C.elections);
  const elections = E.elections.map(e => {
    const article = narratives.get(e.year);
    const path = yearPath(e.year);
    const totals = Object.entries(e.candidateTotals).sort((a,b) => b[1] - a[1]).map(([candidate,votes]) => {
      indexCandidate(candidate,{ year:e.year, office:'President', votes, metric:e.metric, path:path + '#' + personId(candidate), sourceIds:article.sourceIds });
      return { candidate, votes, path:peoplePath + '#' + personId(candidate) };
    });
    const states = Object.fromEntries(Object.entries(e.states).map(([code,s]) => [code, {
      ...pick(s,'party electoralVotes note'),
      split:s.allocations.length > 1,
      ...(s.certificates ? {certificates:pick(s.certificates,'ascertainment vote')} : {}),
      allocations:s.allocations.map(a => pick(a,'candidate party votes')),
      path:statePath(code) + '#year-' + e.year
    }]));
    const excludedStates = Object.fromEntries(Object.entries(e.excludedStates || {}).map(([code,s]) => [code, pick(s,'note')]));
    return {
      ...pick(e,'year winner winnerParty metric fillRule notes sourceUrl additionalSourceUrls'),
      ...pick(article,'title body sourceIds'),
      images:article.images.map(p=>pick(p,'src width height caption alt credit rights sourceUrl sourceId')),
      changes:compare.compare(compare.previous(e),e),
      mapSources: (article.mapSources || []).map(m => pick(m,'attribution url')),
      path, totals, states, excludedStates
    };
  });
  const parties = Object.fromEntries(Object.entries(E.parties).map(([code,p]) => [code, p.name]));
  // Bound download sizes without duplicating an allocation in the year or state exports.
  function electoralData(list, key) {
    const payload = { parties, changeCategories:Object.fromEntries(Object.entries(compare.categories).map(([key,[name]])=>[key,name])), elections:list };
    // Preserve the two published election ranges as records grow.
    if (key === 'elections' || (Buffer.byteLength(JSON.stringify(payload)) > 830000 && list.length > 1)) {
      const middle = key === 'elections' ? list.findIndex(e=>e.year===1908) : Math.floor(list.length / 2);
      const chunks = [list.slice(0,middle), list.slice(middle)];
      return data(key, chunks.map(chunk => {
        const from = chunk[0].year, to = chunk.at(-1).year;
        return { from, to, path:electoralData(chunk, 'elections-' + from + '-' + to) };
      }), 'Electoral allocations, ' + list[0].year + '–' + list.at(-1).year, 'Find national totals and state allocations by election year.');
    }
    return data(key, payload, 'Electoral allocations, ' + list[0].year + '–' + list.at(-1).year, 'Presidential election narratives, national totals, party codes and electoral votes by state.');
  }
  const electionJSON = electoralData(elections,'elections');
  const studies = C.regionalStudies.map(s => pick(s,'state stateName title body sourceIds'));
  const states = Object.values(A.states.states).sort((a,b) => a.name.localeCompare(b.name,'en')).map(s => {
    const code = s.abbr;
    const regionalStudies = studies.filter(r => r.state === code);
    const parties = (companion?.profiles || []).filter(p => p.coverage?.stateCodes?.includes(code))
      .map(p => ({ title:p.title, path:'/atlas/parties/' + p.id + '.html' }));
    const results = elections.filter(e => e.states[code] || e.excludedStates[code]).map(e => ({
      year:e.year, party:e.states[code]?.party ?? null, split:e.states[code]?.split ?? false,
      path:e.path + '#state-' + code, sourceIds:['E' + e.year]
    }));
    return {
      ...pick(s,'abbr name admissionYear admissionDate electorYear note'),
      path:statePath(code), regionalStudies, parties, results, sourceIds:ids(...regionalStudies, U.senate.states[code])
    };
  });
  const stateJSON = data('states',{ statehoodSource:statehood, elections:electionJSON, states },'States and the District of Columbia','Statehood, regional studies and links to the presidential allocations in each jurisdiction.');

  // Preserve the dates, certification status and tabulation denominator independently.
  const senate = U.senate;
  const contests = states.map(({abbr}) => {
    const r = senate.states[abbr];
    const path = yearPath(2026) + '#senate-' + abbr;
    const race = { ...pick(r,'stateCode state electionHeld electionDate electionType seatClass status candidate party sourceIds sourceUrl certified certifiedOn'), path };
    if (r.electionHeld) {
      race.note = r.note;
      if (r.candidates) {
        race.candidates = r.candidates.map(c => pick(c,'candidate party'));
        race.candidatesComplete = r.candidatesComplete;
      }
      for (const c of r.candidates || (r.candidate ? [r] : [])) {
        indexCandidate(c.candidate,{ year:2026, office:'U.S. Senate', state:r.state, party:c.party, projected:r.status === 'projected' && r.candidate === c.candidate, path, sourceIds:r.sourceIds });
      }
      if (r.voteTotals) {
        race.voteTotals = { ...pick(r.voteTotals,'status round certified totalVotes sourceIds'),
          candidates:r.voteTotals.candidates.map(c => pick(c,'candidate party votes percent')) };
      }
    }
    return race;
  });
  const coverage = pick(senate.coverage,'regularElections specialElections certifiedRaces projectedRaces unresolvedRaces noElectionStates calledDemocratic calledRepublican');
  const senateJSON = data('senate-2026',{ asOfDate:snapshot, electionDate:senate.electionDate, warning, coverage, contests },'2026 U.S. Senate results','Reported winners and verified state certifications as of ' + date + '.');
  const people = [...candidates.values()].sort((a,b) => a.name.localeCompare(b.name,'en'));
  const candidateJSON = data('candidates',people,'Candidate index','Names in electoral allocations and the 2026 Senate snapshot, with links to the relevant contests and their sources.');

  const chapters = C.chapters.map(c => ({
    ...pick(c,'year endYear title summary democrats republicans coalition question sourceIds primarySourceIds'),
    body:c.body.filter(t => !/starting manuscript|archive’s previous review|The review also verifies|November 16 snapshot|November 13 review|November 13 archive|not a new November 16 result|previous archive|should remain visually distinct/i.test(t)),
    images:G.byYear[c.year].map(image=>({...image,src:origin+image.src})),
    path:yearPath(c.year) + '#chapter'
  }));
  const midterms = C.midterms.map(m => ({...pick(m,'year title summary body sourceIds'),path:yearPath(m.year) + '#midterm'}));
  const midterm = byYear(midterms);
  const portraitCredits = new Map(require('../assets/sources.json')
    .filter(item => item.file.startsWith('officeholders/'))
    .map(item => ['/assets/' + item.file, item]));
  const partyHistories = {
    Democratic: 'democratic-party-institutional-origins',
    Republican: 'republican-party-institutional-origins',
    Federalist: 'federalist-party',
    Whig: 'whig-party',
    'Democratic-Republican': 'democratic-republican-party-or-jeffersonian-republicans',
    'National Republican': 'national-republican-party',
    'Jacksonian Democrat': 'democratic-party-institutional-origins'
  };
  function publicMember(member) {
    if (!member.name) return member;
    const credit = portraitCredits.get(member.portrait);
    if (!credit || !credit.creator || !credit.license || !credit.sourceUrl) {
      throw new Error('Missing portrait credit for ' + member.name);
    }
    const partySlug = partyHistories[member.party];
    const portrait = {
      src: origin + member.portrait, alt: credit.description, credit: credit.creator,
      sourceUrl: credit.sourceUrl, rights: credit.license, rightsUrl: credit.rightsSourceUrl
    };
    if (credit.collectionUrl) portrait.collectionUrl = credit.collectionUrl;
    return {
      ...member, portrait,
      ...(partySlug ? {partyUrl: origin + '/atlas/parties/aph-' + partySlug + '.html'} : {})
    };
  }
  const bioIndex = '/atlas/officeholders/index.html';
  require('./officeholders.cjs')({offices, publicMember, bioIndex, page, data, h, link, refs, origin, yearPath});
  function annualOffices(year) {
    const record = offices.forYear(year);
    return {
      ...record,
      president: record.president.map(publicMember),
      vicePresident: record.vicePresident.map(publicMember),
      cabinet: record.cabinet.map(group => ({...group, members: group.members.map(publicMember)})),
      coverage: 'The cabinet list covers principal officeholders who served during the year. It omits temporary appointments except where indicated.'
    };
  }
  function portraitList(record) {
    const people = [...record.president, ...record.vicePresident, ...record.cabinet.flatMap(group => group.members)];
    return Array.from(new Map(people.filter(p => p.name).map(p => [p.portrait.src, p])).values());
  }
  function officeSection(year, record) {
    const people = portraitList(record);
    const partyLinks = new Map();
    for (const p of people) {
      if (p.partyUrl) partyLinks.set(p.partyUrl, p.party);
    }
    const histories = Array.from(partyLinks, ([url,name]) => link(url, name + ' history'));
    const credits = people.map(p => {
      const pic = p.portrait;
      const license = pic.rightsUrl === pic.sourceUrl ? h(pic.rights) : link(pic.rightsUrl, pic.rights);
      const recordLinks = [
        link(p.biographyUrl, p.name + ' biography'),
        p.departmentUrl && link(p.departmentUrl, 'State Department record for ' + p.name)
      ];
      const imageLinks = [
        link(pic.sourceUrl, 'Portrait of ' + p.name) + ' · ' + h(pic.credit),
        pic.collectionUrl && link(pic.collectionUrl, 'Treasury collection entry for ' + p.name), license
      ];
      return '<li>' + join(recordLinks) + '<br>' + join(imageLinks) + '</li>';
    }).join('');
    return '<section aria-labelledby="officeholders">' + heading('officeholders', 'President, vice president and cabinet in ' + year)
      + '<p>Choose a name or portrait for a biography and sources, or ' + link(bioIndex, 'browse all officeholders') + '.</p>'
      + '<dl class="year-officeholders officer-grid">' + offices.render(year, h, true) + '</dl>'
      + paras(record.coverage + ' The president and vice president are listed in order of service. Party labels describe individual affiliations or historical alliances.')
      + paras(record.notes)
      + (histories.length ? nav(...histories) : '')
      + '<h3>Biographies and portrait credits</h3>'
      + '<p>Portraits come from Wikimedia Commons and may show the person at a different point in life. The links below lead to file records and rights information.</p>'
      + '<ul class="office-credits">' + credits + '</ul>'
      + '<h3>Officeholder sources</h3>' + refs(record.sourceIds) + '</section>';
  }
  // The chamber histories, map, CSV and plugin share these comparisons.
  const mid = window.ATLAS_CONGRESS;
  const {house:delegations, terms} = window.ATLAS_MIDTERM_RECORDS;
  const presidentialCongresses = mid.presidentialStops.map(y=>pick(mid.years[y],'year previous title account sourceIds'));
  const general = byYear(presidentialCongresses);
  const mode = y => general.has(y)?'general':'congress';
  const comparisonLinks = y => nav(link('/#y='+y+'&mode='+mode(y),'Interactive House map'),
    link('/#y='+y+'&mode='+mode(y)+'&chamber=senate','Interactive Senate map'),
    link('#delegations','House by state'),link('#senators','Senate by state'));
  const seat = n => n===null ? 'Not listed' : String(n);
  function chamberTable(y,chamber) {
    const title=chamber==='house'?'House':'Senate', previous=mid.prior(y);
    if(!previous)return table(title+' · first national party division',['Group','First Congress'],
      mid.divisions(y,chamber).map(g=>[h(g.group),seat(g.to)]));
    return table(title+' · national party division',['Group',previous+' cycle',y+' cycle','Change in seats'],
      mid.divisions(y,chamber).map(g=>[h(g.group),seat(g.from),seat(g.to),g.change===null?'No matched label':mid.signed(g.change)]));
  }
  function stateReturns(y,chamber) {
    const house=chamber==='house', t=mid.table(y,chamber);
    const section=house?'delegations':'senators';
    const title=(house?'House seats':'Senate seats')+' by state';
    return '<h3 id="'+section+'">'+title+'</h3>'+paras(t.caption)
      +(house?refs(mid.years[y].tables):'')
      +table(t.title,['Jurisdiction',...t.columns],states.map(s=>{
        const k=s.abbr;
        return [tag(section+'-'+k,link(s.path+(general.has(y)?'#congress':'#midterms'),s.name))+
          (!house && mid.roster[k]?'<br>'+link('/atlas/sources/'+mid.roster[k]+'.html',s.name+' roster'):''),
          ...t.cells(k).map(h)];
      }));
  }
  function midtermSection(m) {
    const y=m.year;
    return heading('midterm','Midterm elections of '+y)+comparisonLinks(y)
      +'<h3>'+h(m.title)+'</h3>'+paras(mid.years[y].account)
      +compare.figures(m.images,h)+heading('midterm-map','House and Senate changes · '+y)
      +nav(y>1790&&link(yearPath(y-4)+'#midterm-map','Previous midterm · '+(y-4)),
        y<2026&&link(yearPath(y+4)+'#midterm-map','Next midterm · '+(y+4)),link(m.mapData,'Download state comparisons (JSON)'))
      +paras(mid.notes(y))+chamberTable(y,'house')+chamberTable(y,'senate')
      +'<h3>Inside the '+y+' election cycle</h3>'+paras(m.body.slice(0,-1))
      +stateReturns(y,'house')+stateReturns(y,'senate')+citations(m.sourceIds,'the '+y+' midterms');
  }
  function generalSection(m){
    const y=m.year,i=mid.presidentialStops.indexOf(y),previous=mid.presidentialStops[i-1],next=mid.presidentialStops[i+1];
    return heading('congress-map','House and Senate · '+y)+comparisonLinks(y)
      +'<h3>'+h(m.title)+'</h3>'+paras(m.account)+compare.figures(m.images,h)
      +nav(previous&&link(yearPath(previous)+'#congress-map','Previous presidential year · '+previous),
        next&&link(yearPath(next)+'#congress-map','Next presidential year · '+next),
        m.previous&&link(yearPath(m.previous)+'#midterm-map','Preceding midterm · '+m.previous),
        link(m.mapData,'Download state comparisons (JSON)'))
      +paras(mid.notes(y))+chamberTable(y,'house')+chamberTable(y,'senate')
      +stateReturns(y,'house')+stateReturns(y,'senate')+citations(m.sourceIds,'Congress in '+y);
  }
  function publishCycles(series,stops,keyPrefix,fragment,title){
    const ranges=[];
    for(let i=0;i<stops.length;i+=10){
      const group=stops.slice(i,i+10),from=group[0],to=group.at(-1),key=keyPrefix+'-'+from+'-'+to;
      const records=group.map(year=>{
        const m=series.get(year),r=mid.years[year],previous=r.previous;
        m.mapPath=yearPath(year)+fragment;
        m.mapData='/atlas/data/'+key+'.json';
        m.senate=mid.divisions(year,'senate');
        m.images=r.images.map(p=>pick(p,'src alt caption credit rights sourceId sourceUrl rightsUrl width height'));
        const columns=ch=>mid.table(year,ch).columns;
        return {year,previous,path:m.mapPath,sourceIds:m.sourceIds,notes:mid.notes(year),
          house:{columns:columns('house'),method:mid.method(year,'house'),national:mid.divisions(year,'house'),returnIds:r.tables},
          senate:{columns:columns('senate'),method:mid.method(year,'senate'),national:m.senate},
          states:states.map(({abbr:code,name})=>{
            const result=U.senate.states[code];
            return {code,name,house:{...mid.row(year,'house',code),priorSeats:delegations[previous]?.[code]||null,seats:delegations[year][code]||null},
              senate:{...mid.row(year,'senate',code),rosterSourceId:mid.roster[code]||null,
                ...(year===2026 && result?.electionHeld?pick(result,'sourceIds candidate party status seatClass electionType'):{}),
                priorClasses:terms[previous]?.[code]||null,classes:terms[year]?.[code]||null}};
          })};
      });
      const path=data(key,{records},title+', '+from+'–'+to,
        'State House counts and Senate rosters by class. Each class lists the name and, from the 1912 baseline, affiliation. Missing observations are null.'+(series===midterm?' For 2026 see the contest and status fields.':' The first Congress has no previous observation.'));
      ranges.push({from,to,path});
    }
    return ranges;
  }
  const ranges=publishCycles(midterm,mid.stops,'midterms','#midterm-map','Congressional midterms');
  const generalRanges=publishCycles(general,mid.presidentialStops,'congress','#congress-map','Congress in presidential years');
  const congressData=data('congress',generalRanges,'House and Senate in presidential years, 1789–2024','Initial House results and Senate rosters compared with the preceding midterm. The first Congress supplies the baseline.');
  const midtermData=data('midterms',ranges,'House and Senate midterms, 1790–2026','State comparisons, national changes, methods and evidence by midterm cycle.');
  function stateChambers(s,presidential){
    const k=s.abbr,period=presidential?'presidential year':'midterm';
    const title=presidential?'Congress in presidential years':'Congressional midterms';
    return heading(presidential?'congress':'midterms',title)+(k==='DC'?paras('The district has no voting seats in the House or Senate. The comparisons cover voting seats only.'):
      paras((presidential?'Each presidential year after 1789 compares with the preceding midterm.':'Each row compares the midterm to the previous election cycle.')+' Senate changes include appointments. Follow a year for both sets of returns and the historical context.')
      +refs([mid.roster[k]])+table(s.name+' · '+period+' changes',[presidential?'Presidential year':'Midterm','House delegation','Senate change','Senate record'],
        (presidential?mid.presidentialStops:mid.stops).filter(y=>delegations[y][k]||delegations[mid.prior(y)]?.[k]||terms[y]?.[k]||terms[mid.prior(y)]?.[k]).map(y=>{
          const sr=mid.row(y,'senate',k);
          return [link(yearPath(y)+'#delegations-'+k,y+' House'),h(mid.row(y,'house',k).after),h(sr.change),
            link(yearPath(y)+'#senators-'+k,y+' Senate')+' · '+h(sr.after)];
        })));
  }
  // Between-cycle events have their own dates. Never roll them into the regular totals.
  const sp = window.ATLAS_SPECIAL;
  const rangesSpecial = [], allSpecial = sp.stops.flatMap(y=>sp.years[y].events);
  const labelSpecial = 'Special elections and party changes';
  for(let start=1789;start<=2026;start+=25){
    const end=Math.min(2026,start+24), key='special-'+start+'-'+end;
    const records=sp.stops.filter(y=>y>=start&&y<=end).map(year=>{
      const {events,images,sourceIds}=sp.years[year];
      return {year,path:yearPath(year)+'#special',sourceIds,
        events:events.map(e=>({...e,path:sp.path(e),statePath:statePath(e.state)+'#special'})),
        images:images.map(p=>({...p,src:origin+p.src}))};
    });
    const path=data(key,{scope:sp.scope,method:sp.method,senate:sp.senate,records},
      labelSpecial+' · '+start+'–'+end,'Dated House and Senate entries, documented interim appointments, images and sources.');
    rangesSpecial.push({start,end,path});
    for(const r of records)sp.years[r.year].data=path;
  }
  const specialData=data('special',rangesSpecial,labelSpecial+' · 1789–2026',sp.scope);
  function annualSpecial(y){
    const {events,images,data:path}=sp.years[y];
    const links=nav(link('/#y='+y+'&mode=special','Interactive House events'),
      link('/#y='+y+'&mode=special&chamber=senate','Interactive Senate events'),link(path,'Download the event records (JSON)'));
    const start=heading('special',labelSpecial+' · '+y)+links+paras([sp.scope,sp.method,...(y<=1913?[sp.senate]:[])]);
    if(!events.length)return start+paras('No events listed for this year.');
    // Keep the original annual links usable after correcting a date or a winner.
    const earlier = y===1873 ? '<p>'+tag('event-1873-or-house-at-large-james-w-nesmith-special',
      'Oregon held one special election. James W. Nesmith took the oath on December 1 after winning the '+
      link(yearPath(1873)+'#event-1873-or-house-1-james-nesmith-special','October 13 election')+'.')+'</p>' : y===1854 ? '<p>'+tag('event-1854-ny-house-29-davis-carpenter-special',
      'Davis Carpenter had already taken his seat by December 5, 1853. See the '+
      link(yearPath(1853)+'#event-1853-ny-house-29-davis-carpenter-special','1853 New York special election')+'.')+'</p>' : y===1822 ? '<p>'+tag('event-1822-ky-house-8-james-d-breckinridge-special',
      'James D. Breckinridge took his seat on January 2, 1822. See the '+
      link(yearPath(1821)+'#event-1821-ky-house-8-james-d-breckinridge-special','1821 Kentucky special election')+'.')+'</p>' : '';
    const datedLink = e=>{
      const date = tag(e.id,link(sp.path(e),e.date,sp.title(e)));
      return e.id==='event-1904-sc-house-2-theodore-g-croft-special'
        ? tag('event-1904-sc-house-2-james-o-patterson-special',date) : date;
    };
    return start+earlier+compare.figures(images,h)+citations(images.map(p=>p.sourceId),'the illustrations')
      +table('Selected events in '+y+' · '+sp.count(events),
      ['When and where','Seat and event','What happened','Sources'],events.map(e=>[
        datedLink(e)+'<br>'+link(statePath(e.state)+'#special',A.geometry.states.find(s=>s.id===e.state).name),
        h(sp.seat(e))+'<br>'+h(sp.labels[e.kind]),h(sp.account(e)),refs(e.sourceIds)
      ]));
  }
  function stateSpecial(s){
    const events=allSpecial.filter(e=>e.state===s.abbr);
    return heading('special',labelSpecial)+paras(sp.scope)+(events.length?
      table(s.name+' · dated congressional records',['Date and sources','Seat and event','What happened'],events.map(e=>[
        link(sp.path(e),e.date,sp.title(e)),h(sp.seat(e))+'<br>'+h(sp.labels[e.kind]),h(sp.account(e))
      ])):paras('No voting House or Senate events listed here.'));
  }
  const houseElections = Object.values(C.house).map(entry=>pick(entry,'year congress groups changes seats notes previous sourceIds'));
  const annual = Array.from({length:2026-1789+1}, (_,i) => {
    const year = 1789+i;
    const chapter = at(chapters.filter(c => c.year !== 1959 || year === 1959),year);
    const election = at(elections,year);
    const flag = F.versions.filter(f => f.fromYear <= year).at(-1);
    const officeholders = annualOffices(year);
    return {
      year, path:yearPath(year), chapterYear:chapter.year, presidentialYear:election.year, houseYear:compare.houseAt(year).year,
      midterm:midterm.has(year), flag:{...pick(flag,'label stars stripes fromYear effectiveFrom'),path:flagsPath},
      special:{path:yearPath(year)+"#special",events:sp.years[year].events.length,data:sp.years[year].data},
      officeholders, sourceIds:ids(sp.years[year],chapter,midterm.get(year)||general.get(year),election,officeholders)
    };
  });
  const yearJSON = data('years',{ years:annual, chapters, midterms, midtermData, specialData, presidentialCongresses, congressData, houseElections, evolution:evolutionPath, elections:electionJSON, senate2026:senateJSON },'Year guide, 1789–2026','Each year connects to its chapter, flag, president, vice president, cabinet members, portraits, party affiliations and most recent presidential election. House returns and Senate records cover presidential years and midterms. Changes align with the listed groups and compare the same affiliation labels across consecutive cycles.');
  const chapterByYear = byYear(chapters);
  const electionByYear = byYear(elections);
  const partyResult = (s, previous = false) => !s ? missing(previous ? 'No previous allocation' : 'No party allocation')
    : h(party(s.party)) + (s.split && s.party !== 'TIE' ? ' (multiple recipients)' : '');
  const allocation = s => s.allocations.map(a => person(a.candidate) + ' (' + h(party(a.party)) + ') ' + h(pretty(a.votes))).join('<br>') + (s.note ? '<br>' + h(s.note) : '');
  const noContest = row => row.stateCode === 'DC' ? 'No U.S. Senate seats' : 'No Senate election in 2026';
  const call = row => {
    if (!row.electionHeld) return noContest(row);
    if (!row.candidate) return 'Uncalled';
    const result = row.certified ? 'certified' : 'AP-called';
    const stamp = row.certifiedOn ? ' ' + h(dateLabel(row.certifiedOn)) : '';
    return person(row.candidate) + ' (' + h(party(row.party)) + '), ' + result + stamp;
  };
  function senateTable() {
    const o = coverage;
    let html = heading('senate','U.S. Senate elections on November 3, 2026') + paras(warning)
      + '<p>' + o.regularElections + ' regular elections and ' + o.specialElections + ' special elections. Democrats won ' + o.calledDemocratic + ' of these contests and Republicans won ' + o.calledRepublican + '. The atlas has verified ' + o.certifiedRaces + ' state certifications. ' + source('N26_DEC_CONGRESS') + '</p>'
      + table('U.S. Senate results reviewed ' + date,['Jurisdiction','Contest','Result and status','Source'],contests.map(r => [
        tag('senate-' + r.stateCode,link(statePath(r.stateCode) + '#senate',r.state,r.state + ', 2026 U.S. Senate snapshot')),
        r.electionHeld ? h(r.electionType + ', Class ' + r.seatClass) : missing('No contest'), call(r),source(r.sourceIds[0])
      ]));
    for (const totals of contests.filter(c => c.voteTotals)) {
      const vote = totals.voteTotals;
      const label = h(totals.state + ' · ' + vote.status + ' ' + vote.round + ' count');
      html += '<h3 id="senate-count-' + h(totals.stateCode) + '">' + label + '</h3>'
        + table(totals.state + ' · ' + pretty(vote.totalVotes) + ' ' + vote.round + ' votes',['Candidate','Party','Votes','Share'],vote.candidates.map(c => [
          candidates.has(names(c.candidate)) ? person(c.candidate) : h(c.candidate),
          c.party ? h(party(c.party)) : missing('No party listed'),pretty(c.votes),h(c.percent + '%')
        ])) + refs(vote.sourceIds);
    }
    return html + nav(link(senateJSON,'Download the Senate snapshot (JSON)'));
  }

  function chapterText(c,m) {
    const body = c.body.filter(t => t !== c.summary && !m?.body.includes(t));
    const headingD = c.year < 1828 ? 'Before the modern Democrats' : 'Democratic Party';
    const headingR = c.year < 1854 ? 'Before the modern Republicans' : 'Republican Party';
    const title = c.title === m?.title ? 'Party coalitions in ' + c.year : c.title;
    return heading('chapter',title) + paras(c.summary) + (body.length ? paras(body) : '')
      + '<h3>' + headingD + '</h3>' + paras(c.democrats)
      + '<h3>' + headingR + '</h3>' + paras(c.republicans)
      + '<h3>Coalitions</h3>' + paras(c.coalition)
      + (c.question ? '<h3>Question for study</h3>' + paras(c.question) : '') + citations(ids(c),'party history');
  }

  // Real grid cells keep the geography intact under custom text and word
  // spacing. The adjacent table carries the full allocation for each link.
  const grid = [
    'AK .. .. .. .. .. .. .. .. .. .. ME',
    '.. .. .. .. .. .. .. .. .. VT NH ..',
    'WA ID MT ND MN WI .. MI .. NY MA ..',
    'OR NV WY SD IA IL IN OH PA NJ CT RI',
    'CA UT CO NE MO KY WV VA MD DE .. ..',
    '.. AZ NM KS AR TN NC SC DC .. .. ..',
    '.. .. .. OK LA MS AL GA .. .. .. ..',
    'HI .. .. TX .. .. .. .. FL .. .. ..'
  ];
  function tileMap(e) {
    const codes = new Set();
    const layout = grid.map(line => line.split(' ').map(code => {
      if (code === '..') return '<span aria-hidden="true"></span>';
      const s = e.states[code];
      if (s) codes.add(s.party);
      const marker = code + ':' + (s?.party || '–') + (s?.split ? '*' : '');
      const result = !s ? 'no recorded allocation' : party(s.party) + (s.split && s.party !== 'TIE' ? ', multiple recipients' : '');
      const label = marker + ' · ' + A.states.states[code].name + ', ' + result;
      return link('#state-' + code, marker, label);
    }).join(' ')).join('\n');
    const key = [...codes].map(c => h(c + ' = ' + party(c))).join(' · ');
    return nav(link('#allocation-table','Skip the map and go to the full state table'))
      + '<figure><figcaption>' + h(e.year) + ' electoral map by party or faction. Each map abbreviation links to its row in the results table.</figcaption>'
      + '<div class="scroll" role="group" aria-label="Scrollable electoral map" tabindex="0"><div class="electoral-grid">' + layout + '</div></div><p>' + key + ' · * multiple recipients · – no recorded allocation</p></figure>';
  }

  function presidentialText(e,year) {
    const index = elections.indexOf(e);
    const prev = elections[index-1], next = elections[index+1];
    const caption = e.year === year ? 'Presidential election of ' + e.year : 'Most recent presidential election, ' + e.year;
    const context = e.year === year ? '' : '<p>The ' + link(e.path,e.year + ' election') + ' supplies the presidential map for ' + year + '.</p>';
    let html = heading('president',caption) + context
      + '<h3>' + h(e.title) + '</h3>' + paras(e.body.slice(0,-1))
      + '<h3>Reading the '+e.year+' map</h3>' + paras(e.body.at(-1)) + compare.figures(e.images,h)
      + '<p>President elected · ' + person(e.winner) + ' (' + h(party(e.winnerParty)) + ')</p>'
      + table(e.metric,['Candidate','Total'],e.totals.map(t => [tag(personId(t.candidate),person(t.candidate)),pretty(t.votes)]))
      + (e.notes?.length ? '<h3>How to read this result</h3>' + paras(e.notes) : '')
      + heading('map', e.year + ' electoral allocations') + paras(e.fillRule) + tileMap(e)
      + nav(prev && link(prev.path + '#map','Compare ' + prev.year), next && link(next.path + '#map','Compare ' + next.year),link(statesPath,'All state histories'));
    html += heading('changes', prev ? 'What changed from '+prev.year+' to '+e.year : 'The first election')
      + (prev ? paras('Among '+e.changes.comparable+' jurisdictions with a single leading group in each election, '+e.changes.groups.changed.length+' changed their leading party or faction. A different nominee alone does not count as a change. The comparison uses electoral votes. It cannot tell us how individual voters moved.') : paras('This is the first presidential election in the series. There is no earlier result to compare.'))
      + compare.directions(e.changes,h) + compare.changesText(e.changes,h)
      + nav(link('/#y='+e.year+'&mode=changes','Explore changes on the interactive map'),link('#allocation-table','Compare the state returns'));
    const columns = ['Jurisdiction','Electoral votes','Party or faction','Allocation by candidate'];
    if (prev) columns.push(prev.year + ' party, electors and votes','What changed');
    html += '<h3 id="allocation-table" tabindex="-1">State results for ' + h(e.year) + '</h3>'
      + table(e.year + ' · ' + e.metric, columns,states.map(s => {
      const code = s.abbr;
      const r = e.states[code];
      const hasRow = r || e.excludedStates[code];
      const stateLabel = s.name + (hasRow ? ', ' + e.year + ' presidential allocation' : ', electoral history');
      const cells = [tag('state-' + code,link(s.path + (hasRow ? '#year-' + e.year : ''),s.name,stateLabel)),
        r ? pretty(r.electoralVotes) : missing('No recorded votes'),partyResult(r),r ? allocation(r) + compare.documents(e,code,h) : h(e.excludedStates[code]?.note || 'No recorded allocation')];
      if (prev) {
        const prior = prev.states[code];
        cells.push(partyResult(prior,true) + (prior ? '<br>'+prior.electoralVotes+' electors<br>'+h(compare.votes(prior)) : ''),
          h(compare.describe(prev,e,code)));
      }
      return cells;
    }));
    html += nav(...e.mapSources.map(m => link(m.url,m.attribution)),...(e.additionalSourceUrls || []).map(url => link(url,'Further reading on ' + e.year)))
      + citations(distinct([...e.sourceIds,...(prev ? ['E' + prev.year] : [])]),'the ' + e.year + ' presidential election')
      + nav(link(electionJSON,'Electoral allocations (JSON)'),link(peoplePath,'Candidate index'));
    return html;
  }

  const decades = distinct(annual.map(a => Math.floor(a.year / 10)*10));
  const yearNav = nav(...decades.map(d => link('#decade-' + d,d + 's')));
  const evolutionImages = [...new Map(chapters.flatMap(c=>c.images.map(image=>[image.src,image]))).values()];
  page({path:evolutionPath,title:'Party evolution, 1789–2026',section:'Elections',
    description:'Compare how the Democratic and Republican coalitions changed over time, beginning with the political factions that preceded them.',
    stylesheet:'/evolution.css?v=1',
    image:evolutionImages.map(image=>({'@type':'ImageObject',contentUrl:image.src,caption:image.caption,
      description:image.alt,creditText:image.credit,width:image.width,height:image.height})),
    body:'<p>Compare party coalitions at each turning point. Follow a chapter title for the full account, electoral map and sources.</p>'
      + nav(link(yearsPath,'Year index'),link('/atlas/parties/index.html','Party directory'),link(yearJSON,'Chapters and years (JSON)'))
      + nav(...chapters.map(c => link('#year-' + c.year,String(c.year))))
      + chapters.map(c => heading('year-' + c.year,String(c.year)) + '<p>' + link(c.path,c.title) + '</p>'
        + G.render(c.year,h)
        + (c.year === 2026 ? paras(warning) : '')
        + table('Parties and coalitions in ' + c.year,['Perspective','Historical context'],[
          [c.year < 1828 ? 'Before the modern Democrats' : 'Democratic Party',paras(c.democrats)],
          [c.year < 1854 ? 'Before the modern Republicans' : 'Republican Party',paras(c.republicans)],
          ['Coalitions',paras(c.coalition)]
        ]) + paras(c.question) + citations(ids(c),String(c.year))).join('')});

  function annualLink(a) {
    if (a.midterm) return join([link(a.path + '#midterm','Midterm','Midterm elections of ' + a.year),link(a.path + '#midterm-map','House and Senate','House and Senate changes in '+a.year)]);
    if (a.presidentialYear === a.year) return join([link(a.path + '#president','Presidential','Presidential election of ' + a.year),link(a.path + '#changes',a.year === 1789 ? 'First count' : 'Changes',(a.year === 1789 ? 'First count' : 'Changes') + ' in ' + a.year),link(a.path+'#congress-map','House and Senate','House and Senate in '+a.year)]);
    const label = a.presidentialYear + ' map';
    return link(a.path + '#map',label,label + ' in the ' + a.year + ' chapter');
  }

  page({ path:yearsPath, title:'Year by year, 1789–2026', section:'Elections',
    description:'Browse every year from 1789 through 2026 by chapter, presidential election and midterm.',
    body:'<p>Each year includes the most recent presidential map. Compare House and Senate records for presidential years and midterms, beginning with the first Congress.</p>'
      + nav(link(evolutionPath,'Party evolution'),link(bioIndex,'Officeholder biographies'),link(statesPath,'State histories'),link(peoplePath,'Candidates'),link(flagsPath,'U.S. flags'),link(yearJSON,'Year guide (JSON)'),link(midtermData,'Midterms (JSON)'),link(congressData,'Congress in presidential years (JSON)'))
      + yearNav + decades.map(d => heading('decade-' + d,d + 's')
        + table('Years in the ' + d + 's',['Year','Chapter','Election covered'],annual.filter(a => a.year>=d && a.year<d+10).map(a => [
          tag('year-' + a.year,link(a.path,String(a.year))),h(chapterByYear.get(a.chapterYear).title),join([annualLink(a),link(a.special.path,'Special elections and switches ('+a.special.events+')')])
        ]))).join('') });

  for (const a of annual) {
    const y = a.year, c = chapterByYear.get(a.chapterYear), e = electionByYear.get(a.presidentialYear), m = midterm.get(y), g = general.get(y);
    const topic = m?.title || (y === e.year ? e.title : c.title);
    const title = topic.includes(String(y)) ? topic : y + ' · ' + topic;
    const navigation = nav(y > 1789 && link(yearPath(y-1),'Previous year · ' + (y-1)),link(yearsPath + '#year-' + y,'Year index'),y < 2026 && link(yearPath(y+1),'Next year · ' + (y+1)));
    const body = '<p class="jump-links" id="year-' + y + '">' + join([
        link('#officeholders','President, vice president and cabinet'),link('#chapter','Party history'),link(evolutionPath + '#year-' + c.year,'Party evolution'), g && link('#congress-map','House and Senate'), m && link('#midterm','Midterms'),m && link('#midterm-map','House and Senate changes'), y===2026 && link('#senate','U.S. Senate'),
        link('#special',labelSpecial),link('#house',a.houseYear+' House returns'),link('#president',e.year + ' presidential election'),link('#changes','Election changes'),link('#map','State allocations'),link('#allocation-table','State results table'),
        link(flagsPath + '#flag-' + a.flag.stars,'U.S. flag · ' + a.flag.label)
      ]) + '</p>' + navigation
      + officeSection(y, a.officeholders)
      + (y === 2026 ? paras(warning) : '')
      + (m ? midtermSection(m) : g ? generalSection(g) : '')
      + (y === 2026 ? senateTable() : '')
      + annualSpecial(y)
      + heading('house', 'U.S. House · ' + a.houseYear + ' election cycle')
      + compare.houseText(C.house[a.houseYear],h)
      + chapterText(c,m) + presidentialText(e,y) + navigation;
    const images = portraitList(a.officeholders).map(({portrait}) => ({
      '@type': 'ImageObject', contentUrl: portrait.src, caption: portrait.alt,
      creditText: portrait.credit, url: portrait.sourceUrl, license: portrait.rightsUrl
    }));
    for (const p of [...e.images,...(m?.images||g?.images||[]),...sp.years[y].images]) images.push({
      '@type':'ImageObject',contentUrl:origin+p.src,caption:p.caption,creditText:p.credit,url:p.sourceUrl,
      description:p.alt, width:p.width,height:p.height
    });
    page({path:a.path,title,section:'Elections',stylesheet:['/assets/officeholders/roster.css?v=2','/assets/elections/returns.css?v=1'],image:images,
      description:'Political history in ' + y + ' with ' + (m ? 'midterm coverage, ' : g ? 'House and Senate elections, ' : '') + 'party coalitions and the ' + e.year + ' presidential electoral map.',body});
  }

  const admission = s => s.abbr === 'DC' ? h(s.note) : h(s.admissionDate || s.admissionYear);
  page({path:statesPath,title:'States and the District of Columbia',section:'Elections',
    description:'Follow electoral allocations over time in the 50 states and the District of Columbia.',
    body:nav(link(yearsPath,'Year index'),link(peoplePath,'Candidates'),link(stateJSON,'State guide (JSON)'),link(statehood,'Statehood dates from the U.S. Census Bureau'))
      + table('Presidential election histories',['Jurisdiction','Statehood or district status','Regional study'],states.map(s => [
        link(s.path,s.name),admission(s),s.regionalStudies.map(r => link(s.path + '#regional',r.title)).join('<br>') || missing('No regional study')
      ]))});
  for (const s of states) {
    const code = s.abbr;
    const race = contests.find(r => r.stateCode === code);
    const studiesHTML = s.regionalStudies.length ? heading('regional','Regional history') + s.regionalStudies.map(r => '<h3>' + h(r.title) + '</h3>' + paras(r.body) + citations(r.sourceIds,'regional history')).join('') : '';
    const intro = code === 'DC' ? paras(s.note) : '<p>' + link(statehood,'Statehood') + ' · ' + admission(s) + '</p>';
    const body = intro + nav(link(statesPath,'All jurisdictions'),link(yearsPath,'Year index'),s.regionalStudies.length && link('#regional','Regional history'),link('#special',labelSpecial),link('#president','Presidential history'),link('#congress','Congress in presidential years'),link('#midterms','Congressional midterms'),link('#senate','2026 Senate snapshot'))
      + (s.parties.length ? heading('parties','State and local parties') + nav(...s.parties.map(p => link(p.path,p.title))) : '')
      + studiesHTML + stateSpecial(s) + stateChambers(s,true) + stateChambers(s,false) + heading('president','Presidential election history')
      + '<p>Open a year to see its national totals and election notes. Through 1800, the totals include two undifferentiated choices per elector.</p>'
      + table(s.name + ' · Electoral allocations',['Year','Electoral votes','Party or faction','Candidate totals','Since previous election','Source'],s.results.map(result => {
        const e = electionByYear.get(result.year);
        const r = e.states[code];
        return [tag('year-' + e.year,link(result.path,String(e.year),e.year + ' presidential results for ' + s.name)),
          r ? pretty(r.electoralVotes) : missing('No recorded votes'),partyResult(r),
          r ? allocation(r) + compare.documents(e,code,h) : h(e.excludedStates[code].note),
          h(compare.describe(electionByYear.get(e.changes.baseline),e,code)),source(result.sourceIds[0])];
      }))
      + heading('senate','U.S. Senate · ' + date) + '<p>' + call(race) + '</p>'
      + (race.electionHeld ? paras(warning) + (race.note ? paras(race.note) : '') : '')
      + (race.candidates ? '<h3>' + (race.candidatesComplete ? 'Candidates' : 'Selected candidates') + '</h3>' + nav(...race.candidates.map(c => person(c.candidate))) : '')
      + nav(link(race.path,'Compare the 2026 Senate contests')) + citations(race.sourceIds,'the 2026 Senate snapshot')
      + nav(link(stateJSON,'State guide (JSON)'),link(electionJSON,'Electoral allocations (JSON)'));
    page({path:s.path,title:s.name + ' · Electoral history',section:'States',description:'Presidential electoral allocations and the 2026 Senate snapshot for ' + s.name + '.',body});
  }

  const letters = distinct(people.map(p => p.name[0].toUpperCase()));
  page({path:peoplePath,title:'Candidate index',section:'Elections',
    description:'Find names in presidential electoral votes and the 2026 Senate snapshot, with links to each election.',
    body:'<p>Names appear alphabetically by first name. This index covers recipients of electoral votes and candidates named in the 2026 Senate snapshot. It is a partial list of candidates who ran for office.</p>'
      + paras(warning) + nav(link(yearsPath,'Year index'),link(statesPath,'State histories'),link(bioIndex,'Officeholder biographies'),link(candidateJSON,'Candidate index (JSON)'))
      + nav(...letters.map(l => link('#letter-' + l,l,'Names beginning with ' + l)))
      + letters.map(l => heading('letter-' + l,l) + table('Names beginning with ' + l,['Name','Election and office'],people.filter(p => p.name[0].toUpperCase() === l).map(p => [
        tag(personId(p.name),h(p.name)),p.appearances.map(a => {
          const label = a.year + ' · ' + (a.state ? a.state + ' U.S. Senate' : 'Presidential election');
          return link(a.path,label,label + ', ' + p.name);
        }).join('<br>')
      ]))).join('')});
};
