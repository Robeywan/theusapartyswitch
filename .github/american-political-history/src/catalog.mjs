import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';
import {join} from 'node:path';
import {normalize} from './text.mjs';

export const atlasOrigin = 'https://americanpoliticalhistory.com';

function atlasUrl(value) {
  const url = new URL(value, atlasOrigin);
  assert.equal(url.origin, atlasOrigin);
  assert.match(url.pathname, /^\/atlas\/[\w/-]+\.html$/);
  assert(!url.username && !url.password && !url.search);
  return url.href;
}

function originalUrl(value) {
  if (!value) return null;
  const url = new URL(value);
  return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : null;
}

function present(items) {
  return items.filter(Boolean);
}

export async function buildCatalog(atlasData) {
  const files = await readdir(atlasData);
  const load = async name => JSON.parse(await readFile(join(atlasData, name), 'utf8'));
  const group = async pattern => {
    const names = files.filter(name => pattern.test(name)).sort((a, b) => a.localeCompare(b, 'en', {numeric: true}));
    assert(names.length, 'Missing public Atlas data ' + pattern);
    return (await Promise.all(names.map(load))).flat();
  };
  const [parties, sources, {states}, candidates, questions, events, years, electionFiles, senateData] = await Promise.all([
    group(/^parties-\d+\.json$/),
    group(/^sources-\d+\.json$/),
    load('states.json'),
    load('candidates.json'),
    load('questions.json'),
    load('events.json'),
    load('years.json'),
    group(/^elections-\d+-\d+\.json$/),
    load('senate-2026.json')
  ]);
  const changes = new Map((await group(/^special-\d+-\d+\.json$/)).flatMap(file=>file.records).map(r=>[r.year,r.events]));
  const records = Object.create(null);
  const search = [];
  const sourceIds = new Set(sources.map(source => source.id));
  const partiesById = new Map(parties.map(party => [party.id,party]));
  const partyNames = Object.assign({}, ...electionFiles.map(file => file.parties));
  const stateNames = Object.fromEntries(states.map(state => [state.abbr, state.name]));
  const idSet = ids => [...new Set(ids || [])].filter(id => sourceIds.has(id));
  const nameForParty = code => code ? partyNames[code] || code : null;
  const linkFor = (title, value) => ({title, url:atlasUrl(value)});

  function add(type, rawId, title, path, paragraphs, metadata = {}, terms = []) {
    const id = type + ':' + rawId;
    assert(!Object.hasOwn(records, id) && title?.trim() && paragraphs.some(Boolean), 'Invalid public record ' + id);
    const url = atlasUrl(path);
    const body = present(paragraphs).join('\n\n');
    records[id] = {id, title, url, text:body, metadata:{type, ...metadata}};
    const headline = normalize([title, rawId, ...terms].join(' '));
    search.push([id, normalize(title), headline, normalize(body.slice(0, 820))]);
  }

  for (const p of parties) {
    const places = (p.stateCodes || []).map(code => stateNames[code] || code);
    const connections = p.sections.filter(section => section.connection).map(section => {
      const {id,kind,sourceIds} = section.connection;
      const other = partiesById.get(id);
      assert(other, 'Unknown connected party ' + id);
      return {
        id:'party:' + id, title:other.title, url:atlasUrl(other.url), kind,
        explanation:section.paragraphs.join(' '),
        explanationUrl:atlasUrl(p.url + '#' + section.id),
        citations:idSet(sourceIds).map(sourceId => atlasUrl('/atlas/sources/' + sourceId + '.html'))
      };
    });
    const images = p.sections.filter(section => section.image).map(({image}) => {
      const url = new URL(image.src);
      assert.equal(url.origin, atlasOrigin);
      assert.match(url.pathname, /^\/assets\/party-history\/[\w-]+\.(?:jpg|png|webp)$/);
      assert(!url.username && !url.password && !url.search && !url.hash);
      return {
        url:url.href, caption:image.caption, alt:image.alt, credit:image.credit, rights:image.rights,
        sourceUrl:atlasUrl('/atlas/sources/' + image.sourceId + '.html')
      };
    });
    add('party', p.id, p.title, p.url, present([
      p.scope, p.period, ...p.overview,
      ...p.sections.flatMap(section => [section.heading, ...section.paragraphs])
    ]), {
      scope:p.scope, period:p.period, places, sourceIds:idSet(p.sourceIds),
      relatedIds:(p.relatedProfileIds || []).map(id => 'party:' + id).filter(id => id !== 'party:' + p.id),
      ...(connections.length > 0 && {connections}),
      ...(images.length > 0 && {images})
    }, [p.theme, ...places, ...(p.searchTerms || [])]);
  }

  for (const source of sources) {
    add('source', source.id, source.title, source.url, present([
      source.citation, source.description !== source.citation ? source.description : null
    ]).length ? present([source.citation, source.description !== source.citation ? source.description : null]) : [source.title],
    {kind:source.kind, date:source.date ?? null, originalUrl:originalUrl(source.original)},
    [source.kind, String(source.date || '')]);
  }

  for (const state of states) {
    const related = (state.parties || []).map(record => linkFor(record.title, record.path));
    const studies = (state.regionalStudies || []).filter(study => study.path && study.title).map(study => linkFor(study.title, study.path));
    add('state', state.abbr, state.name, state.path, [
      state.admissionYear ? 'Admitted to the Union in ' + state.admissionYear + '.' :
        'Washington, DC first participated in a presidential election in 1964.',
      ...state.results.map(row => row.year + ' · ' + nameForParty(row.party) + (row.split ? ' · Split allocation' : '')),
      'The timeline uses recorded presidential electoral allocations.'
    ], {related:[...related, ...studies], sourceIds:idSet(state.results.slice(-4).flatMap(row => row.sourceIds))}, [state.abbr]);
  }

  const biographies = await load('officeholders.json');
  for (const profile of biographies) {
    const {name, id, path, terms} = profile;
    assert(terms.length && path === '/atlas/officeholders/' + id + '.html');
    const service = terms.map(({label, dates, party, note, path, history, detail, context, documents, illustrations, references, portrait}) => ({
      label, dates, party, ...(note ? {note} : {}), url:atlasUrl(path), history, detail, ...(context ? {context} : {}),
      documents:documents.map(r=>({label:r.label, url:originalUrl(r.url)})),
      illustrations:illustrations.map(({src, alt, caption, credit, rights, sourceUrl})=>({
        url:new URL(src,atlasOrigin).href, alt, caption, credit, rights, sourceUrl:originalUrl(sourceUrl)
      })),
      references:references.map(r=>({label:r.label, url:originalUrl(r.url)})),
      portrait:{url:portrait.src, credit:portrait.credit, rights:portrait.rights, sourceUrl:portrait.sourceUrl}
    }));
    add('officeholder', id, name, path, service.flatMap(t => [
      present([t.label, t.dates, t.party, t.note]).join(' · '), t.history, t.detail, ...(t.context ? [t.context] : []),
      ...t.documents.map(r=>'Primary source · '+r.label+' · '+r.url),
      ...t.illustrations.map(a=>a.caption+' · '+a.credit+' · '+a.rights+' · '+a.sourceUrl),
      ...t.references.map(r=>r.label+' · '+r.url)
    ]), {
      service, sourceIds:idSet(terms.flatMap(t=>t.sourceIds)),
      related:terms.map(t=>linkFor(t.label+' · '+t.dates, t.path))
    }, ['biography', 'in office', ...terms.flatMap(t=>[t.label, t.party])]);
  }

  for (const item of candidates) {
    const personId = new URL(item.path, atlasOrigin).hash.slice(1);
    assert.match(personId, /^person-[\w-]+$/);
    const appearances = item.appearances.map(row =>
      row.year + ' · ' + row.office + ' · ' + row.votes + ' · ' + row.metric);
    add('person', personId, item.name, item.path, appearances,
      {sourceIds:idSet(item.appearances.flatMap(row => row.sourceIds)),
       related:item.appearances.map(row => linkFor(String(row.year), row.path))});
  }

  for (const q of questions) {
    add('question', q.id, q.question, q.path, q.paragraphs,
      {sourceIds:idSet(q.sourceIds), relatedIds:(q.related || []).map(id => 'question:' + id)});
  }

  for (const event of events) {
    add('event', event.id, event.title, event.path, [
      [event.date, stateNames[event.state], event.office].filter(Boolean).join(' · '),
      'This event is indexed in the Atlas timeline. See its linked records for the reporting date and supporting evidence.'
    ], {sourceIds:idSet(event.sourceIds)}, [String(event.year), event.office, stateNames[event.state]]);
  }

  const elections = Object.fromEntries(electionFiles.flatMap(file => file.elections).map(e => {
    const states = Object.fromEntries(Object.entries(e.states).map(([code, row]) => [code, {
      total:row.electoralVotes ?? null,
      leadingParty:row.party === 'TIE' ? null : nameForParty(row.party),
      note:row.note || null,
      certificates:row.certificates ? {ascertainment:originalUrl(row.certificates.ascertainment),vote:originalUrl(row.certificates.vote)} : null,
      split:row.split === true,
      allocations:row.allocations.map(a => ({
        candidate:a.candidate, party:nameForParty(a.party), partyCode:a.party || null, votes:a.votes
      })),
      url:atlasUrl(row.path)
    }]));
    const result = {
      year:e.year, winner:e.winner, winnerParty:nameForParty(e.winnerParty), metric:e.metric,
      reading:e.body.at(-1),
      images:e.images.map(p => ({
        caption:p.caption,alt:p.alt,credit:p.credit,rights:p.rights,originalUrl:originalUrl(p.sourceUrl),
        sourceId:p.sourceId, imageUrl:new URL(p.src,atlasOrigin).href
      })),
      excluded:e.excludedStates,
      details:present(e.notes || []), url:atlasUrl(e.path), sourceIds:idSet(e.sourceIds),
      totals:e.totals.map(row => ({candidate:row.candidate, votes:row.votes, url:atlasUrl(row.path)})), states
    };
    add('election', e.year, e.year + ' presidential election', e.path, [
      e.title, ...e.body, ...result.details, e.metric + '.',
      ...result.totals.map(row => row.candidate + ' · ' + row.votes)
    ], {year:e.year, winner:e.winner, metric:e.metric, images:result.images, changes:e.changes, sourceIds:result.sourceIds}, [e.winner, e.title]);
    return [e.year, result];
  }));

  for (const cycle of years.houseElections) {
    const midterm = years.midterms.find(m=>m.year===cycle.year);
    const record = midterm || years.presidentialCongresses.find(m=>m.year===cycle.year);
    const year = years.years.find(y=>y.year===cycle.year);
    add('house',cycle.year,cycle.year+' U.S. House '+(midterm ? 'midterm ' : '')+'election · Congress '+cycle.congress,
      midterm ? year.path+'#house' : record.mapPath,[
        record.title,...(record.body || [record.account]),
        'Senate party division · '+record.senate.filter(g=>g.to!==null).map(g=>g.group+' '+g.to).join(', ')+
          '. '+(cycle.year===2026?'Reported incoming balance.':'Opening counts and exceptions can differ from March state rosters.'),
        'State tables and historical evidence · '+atlasUrl(record.mapPath),
        'The House lists '+cycle.seats+' seats. Initial results by affiliation follow.',
        ...cycle.groups.map(([party,n])=>party+' · '+n),...cycle.notes,
        'Voting in a cycle could extend across calendar years. Later vacancies, special elections and party switches are excluded.'
      ],{year:cycle.year,congress:cycle.congress,groups:cycle.groups,previous:cycle.previous,seatChanges:cycle.changes,
        senate:record.senate,[midterm?'midtermMap':'congressMap']:atlasUrl(record.mapPath),
        images:record.images.map(p=>({
            caption:p.caption,alt:p.alt,credit:p.credit,rights:p.rights,originalUrl:originalUrl(p.sourceUrl),
            sourceId:p.sourceId,imageUrl:new URL(p.src,atlasOrigin).href
        })),
        sourceIds:idSet([...cycle.sourceIds,...record.sourceIds])},[record.title,midterm?'Senate midterm changes':'House and Senate in presidential years',...cycle.groups.map(g=>g[0])]);
  }

  const monthLabel = new Intl.DateTimeFormat('en-US', {month:'long',year:'numeric',timeZone:'UTC'});
  for (const {year,path,officeholders} of years.years) {
    assert(officeholders?.president.length && officeholders.vicePresident.length, 'Missing officeholders for ' + year);
    const describe = terms => terms.map(({name,from}) =>
      (name ?? 'Vacant') + (from && terms.length > 1 ? ' from ' + monthLabel.format(new Date(from + '-01T00:00:00Z')) : '')
    ).join('; ');
    const {president, vicePresident, cabinet, notes, coverage} = officeholders;
    assert(cabinet.length >= 4 && cabinet.every(group => group.members.length), 'Missing cabinet for ' + year);
    const affiliations = [...president, ...vicePresident].filter(term => term.name)
      .map(term => term.name + ' (' + term.party + ')');
    const describeMember = member => {
      const details = [member.party, member.service, member.transition].filter(Boolean);
      return member.name + ' (' + details.join(', ') + ')';
    };
    const labels = cabinet.map(group => group.label);
    const congressionalEvents = changes.get(year).map(e=>({
      date:e.date, state:stateNames[e.state], chamber:e.chamber, seat:e.seat, kind:e.kind,
      before:e.before, from:e.from, interim:e.interim || [], name:e.name, to:e.to, note:e.note,
      url:atlasUrl(e.path), citations:idSet(e.sourceIds).map(id=>atlasUrl('/atlas/sources/'+id+'.html'))
    }));
    add('year', year, 'President and vice president in ' + year + ' · Cabinet and parties', path + '#officeholders', [
      'President: ' + describe(president) + '.',
      'Vice president: ' + describe(vicePresident) + '.',
      'Affiliations: ' + [...new Set(affiliations)].join(', ') + '.',
      ...cabinet.map(group => group.label + ': ' + group.members.map(describeMember).join(', ') + '.'),
      ...notes, coverage,
      congressionalEvents.length && 'Selected special elections and party changes in Congress. See congressionalEvents for dates, appointments, party labels and individual citations.'
    ], {year, officeholders, congressionalEvents, sourceIds:idSet(officeholders.sourceIds),
      related:[...president,...vicePresident,...cabinet.flatMap(group=>group.members)]
        .filter(m=>m.name).map(m=>linkFor(m.name+' · Biography',m.profilePath))},
      ['officeholders', 'served', 'United States', 'succession', ...labels,
        ...(congressionalEvents.length?['special elections','party switches',...congressionalEvents.map(e=>e.name+' '+e.state)]:[])]);
  }

  for (const ch of years.chapters) {
    const yearRow = years.years.find(row => row.year === ch.year);
    assert(yearRow, 'Missing year ' + ch.year);
    add('era', ch.year, ch.title, yearRow.path, [ch.summary, ...ch.body],
      {year:ch.year, endYear:ch.endYear, sourceIds:idSet(ch.sourceIds)}, ['party realignment', String(ch.endYear || '')]);
  }

  const senate = {
    asOfDate:senateData.asOfDate, electionDate:senateData.electionDate, warning:senateData.warning,
    coverage:senateData.coverage, url:atlasUrl('/atlas/years/2026.html'),
    contests:senateData.contests.map(r => ({
      stateCode:r.stateCode, state:r.state, electionHeld:r.electionHeld, electionDate:r.electionDate || null,
      status:r.status, candidate:r.candidate || null, party:nameForParty(r.party), certified:r.certified === true,
      certifiedOn:r.certifiedOn || null,
      note:r.note || null, url:atlasUrl(r.path), sourceIds:idSet([...(r.sourceIds || []), ...(r.voteTotals?.sourceIds || [])]),
      voteTotals:r.voteTotals ? {
        status:r.voteTotals.status, round:r.voteTotals.round, certified:r.voteTotals.certified === true,
        totalVotes:r.voteTotals.totalVotes,
        candidates:r.voteTotals.candidates.map(row => ({
          candidate:row.candidate, party:nameForParty(row.party), votes:row.votes, percent:row.percent
        }))
      } : null
    }))
  };
  for (const row of senate.contests.filter(contest => contest.electionHeld)) {
    add('senate', row.stateCode, '2026 U.S. Senate · ' + row.state, row.url, [
      senate.warning, 'Snapshot date ' + senate.asOfDate + '.', row.note
    ], {asOfDate:senate.asOfDate, status:row.status, sourceIds:row.sourceIds}, [row.stateCode, row.candidate]);
  }

  return {records, search, stateNames, elections, senate};
}
