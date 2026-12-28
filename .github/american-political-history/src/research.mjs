import {normalize} from './text.mjs';

const stopWords = new Set(('a an and are as at be by can cite could did do does for from find give had has have how i in is it me ' +
  'of on or please show tell than that the their them there these they this through to was were what when which who why will with would you about').split(' '));

export class ResearchError extends Error {}

export function searchRecords(catalog, query) {
  const exactId = query.trim();
  if (Object.hasOwn(catalog.records, exactId)) return {results:[identity(catalog.records[exactId])]};
  const full = normalize(query);
  const tokens = [...new Set(full.split(' ').filter(token => token && !stopWords.has(token)))];
  if (!tokens.length) return {results:[]};
  const meaningful = tokens.join(' ');
  const ranked = [];
  for (const [id, title, labels, excerpt] of catalog.search) {
    let matches = 0;
    let score = 0;
    for (const token of tokens) {
      if (containsWord(title, token)) score += 12;
      else if (containsWord(labels, token)) score += 6;
      else if (containsWord(excerpt, token)) score += 1;
      else continue;
      matches++;
    }
    if (matches < Math.ceil(tokens.length * .65)) continue;
    if (id.startsWith('year:') && tokens.includes(id.slice(5)) &&
        tokens.some(word => ['president', 'cabinet', 'secretary', 'attorney', 'officeholders'].includes(word))) {
      score += 40;
    }
    if (title === full) score += 120;
    else if (labels.includes(meaningful)) score += 45;
    if (id.startsWith('source:') && normalize(id.slice(7)) === full) score += 140;
    ranked.push({id, score});
  }
  ranked.sort((a, b) => b.score - a.score || (a.id > b.id ? 1 : -1));
  return {results:ranked.slice(0, 10).map(({id}) => identity(catalog.records[id]))};
}

function containsWord(text, word) {
  let after = 0;
  for (let at; (at = text.indexOf(word, after)) !== -1; after = at + word.length) {
    if ((!at || text[at - 1] === ' ') && (at + word.length === text.length || text[at + word.length] === ' ')) return true;
  }
  return false;
}

function identity(record) {
  return {id:record.id, title:record.title, url:record.url};
}

function citations(catalog, ids) {
  return [...new Set(ids || [])].flatMap(id => {
    const source = catalog.records['source:' + id];
    return source ? [{id, title:source.title, url:source.url, originalUrl:source.metadata.originalUrl || null}] : [];
  });
}

export function fetchRecord(catalog, id) {
  const record = Object.hasOwn(catalog.records, id) ? catalog.records[id] : null;
  if (!record) throw new ResearchError('The Atlas has no record with that ID. Use search to find a public record.');
  const sources = citations(catalog, record.metadata.sourceIds);
  const related = [...(record.metadata.related || [])];
  for (const key of record.metadata.relatedIds || []) {
    const item = catalog.records[key];
    if (item) related.push(identity(item));
  }
  const text = [record.text,
    record.metadata.originalUrl ? 'Original publication: ' + record.metadata.originalUrl : null,
    sources.length ? 'Sources\n' + sources.map(s => s.id + ' · ' + s.title + ' · ' + s.url).join('\n') : null
  ].filter(Boolean).join('\n\n');
  const {sourceIds, relatedIds, related: publicRelated, ...metadata} = record.metadata;
  return {...identity(record), text, metadata:{...metadata, sources, related}};
}

function electionFor(catalog, year) {
  if (!Object.hasOwn(catalog.elections, year)) {
    throw new ResearchError('There is no completed presidential election in the Atlas for that year. The presidential series contains 60 elections from 1789 through 2024. Use get_senate_2026 for the dated 2026 Senate snapshot.');
  }
  return catalog.elections[year];
}

function stateFor(catalog, code) {
  if (!code) return undefined;
  const normalized = code.toUpperCase();
  if (!Object.hasOwn(catalog.stateNames, normalized)) throw new ResearchError('Enter a two-letter code for a U.S. state or DC.');
  return normalized;
}

function describeAllocation(election, stateCode, stateName) {
  const row = election.states[stateCode];
  if (!row) {
    return {stateCode, state:stateName, status:'no-recorded-allocation', total:null, split:false, leadingParty:null,
      note:election.excluded[stateCode]?.note || null, certificates:null, allocations:[], url:election.url + '#state-' + stateCode};
  }
  // Follow the Atlas rule for each era, including Washington and paired choices.
  const tied = row.leadingParty === null;
  return {stateCode, state:stateName, status:tied ? 'tied-leading-groups' : 'recorded',
    total:row.total, split:row.split, leadingParty:row.leadingParty,
    note:row.note, certificates:row.certificates,
    allocations:row.allocations, url:row.url};
}

function selectedStates(catalog, code) {
  const selected = stateFor(catalog, code);
  return selected ? [selected] : Object.keys(catalog.stateNames);
}

const electoralCaveat = 'Counts are recorded presidential electoral allocations. They do not measure the popular vote, margins, voter identities or lower-office results. Before 1804, electors made two choices. The first two maps follow Washington, then the leading candidate affiliation through 1800, then the largest party allocation.';

export function presidentialElection(catalog, {year, stateCode}) {
  const election = electionFor(catalog, year);
  return {
    year, metric:election.metric, winner:election.winner, winnerParty:election.winnerParty,
    caveat:electoralCaveat, url:election.url, details:election.details, reading:election.reading, images:election.images, nationalTotals:election.totals,
    states:selectedStates(catalog, stateCode).map(code => describeAllocation(election, code, catalog.stateNames[code])),
    sources:citations(catalog, election.sourceIds)
  };
}

export function compareElections(catalog, {earlierYear, laterYear, stateCode}) {
  if (earlierYear >= laterYear) throw new ResearchError('Choose an earlier and later presidential election, in that order.');
  const earlier = electionFor(catalog, earlierYear);
  const later = electionFor(catalog, laterYear);
  const states = selectedStates(catalog, stateCode).map(code => {
    const a = describeAllocation(earlier, code, catalog.stateNames[code]);
    const b = describeAllocation(later, code, catalog.stateNames[code]);
    const metricChanged = earlier.metric !== later.metric;
    const status = metricChanged || !a.leadingParty || !b.leadingParty ? 'not-comparable' :
      a.leadingParty === b.leadingParty ? 'unchanged' : 'changed';
    const pattern = row => row.allocations.map(x=>x.partyCode+':'+x.votes/row.total).sort().join(',');
    const comparable = a.total !== null && b.total !== null;
    return {stateCode:code, state:a.state, status, earlier:a, later:b,
      electorChange:comparable ? b.total-a.total : null,
      distributionChanged:comparable && !metricChanged ? pattern(a)!==pattern(b) : null};
  });
  return {
    earlierYear, laterYear, earlierMetric:earlier.metric, laterMetric:later.metric,
    caveat:electoralCaveat + ' A change describes the group with the most recorded electoral votes, not a switch by individual voters. Tied leaders, missing allocations and different counting metrics are marked not comparable.',
    earlierUrl:earlier.url, laterUrl:later.url, states,
    sources:citations(catalog, [...earlier.sourceIds, ...later.sourceIds])
  };
}

export function senateSnapshot(catalog, {stateCode}) {
  const code = stateFor(catalog, stateCode);
  const {contests, ...info} = catalog.senate;
  const matches = contests.filter(row => code ? row.stateCode === code : row.electionHeld);
  return {...info, contests:matches, sources:citations(catalog, matches.flatMap(row => row.sourceIds))};
}
