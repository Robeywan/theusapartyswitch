'use strict';

// Construct each public record explicitly. Search terms, editorial fields, review
// logs, map geometry and embedded image data do not belong in the downloads.
module.exports = function studies({A, C, U, F, Q, page, data, h, link, paras, refs, table, source, slug}) {
  const {content} = A;
  const states = A.states.states;
  const reviewed = content.update.asOfDate;
  const guidePath = '/atlas/guide/index.html';
  const questionsPath = '/atlas/questions/index.html';
  const flagsPath = '/atlas/flags/index.html';
  const eventsPath = '/atlas/events/index.html';
  const dateLabel = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', {
    timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric'
  });
  const date = d => `<time datetime="${h(d)}">${h(dateLabel(d))}</time>`;
  const list = items => `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
  const nav = (title, items) => `<nav aria-label="${h(title)}">${list(items)}</nav>`;
  const yearLink = year => link(`/atlas/years/${year}.html`, `${year} in the atlas`);
  const stateLink = code => link(`/atlas/states/${code}.html`, states[code].name);
  const anchor = (path, id) => `${path}#${id}`;
  const unique = items => [...new Set(items)];
  const sources = ids => ids.length ? `<h2>Sources</h2>${refs(ids)}` : '';
  const index = config => page({type: 'CollectionPage', ...config});

  // Keep the case of question IDs (including state abbreviations) in URLs.
  const questions = Q.map(({id, question, paragraphs, sourceIds, year, stateCode, related}) => {
    if (!/^[a-zA-Z0-9_-]+$/.test(id) || id.toLowerCase() === 'index') throw Error('Invalid question ID');
    return {
      id, question, paragraphs, sourceIds, year, stateCode, related: related || [],
      path: `/atlas/questions/${id}.html`
    };
  });
  const byQuestion = new Map(questions.map(q => [q.id, q]));
  const questionLink = q => link(q.path, q.question);
  const questionData = data('questions', questions, 'All questions',
    'Published questions, answers, source identifiers and links to related questions.');
  const groups = [
    {id: 'history', title: 'Political parties, voting and historical elections', items: questions.filter(q => q.year !== 2026)},
    {id: 'midterms', title: 'The 2026 midterms and vote counting', items: questions.filter(q => q.year === 2026 && !q.stateCode)},
    {id: 'jurisdictions', title: 'The 2026 Senate by jurisdiction', items: questions.filter(q => q.year === 2026 && q.stateCode)}
  ].filter(group => group.items.length);
  for (const group of groups) {
    for (const q of group.items) {
      const next = [yearLink(q.year)];
      if (q.stateCode) next.push(stateLink(q.stateCode));
      if (q.year === 2026) next.push(link(eventsPath, 'Election reporting by date'));
      next.push(link(anchor(questionsPath, group.id), group.title), link(questionsPath, 'All questions'));
      const related = q.related.map(id => {
        if (!byQuestion.has(id)) throw Error(`Unknown related question ${id} on ${q.id}`);
        return questionLink(byQuestion.get(id));
      });
      const answer = q.paragraphs.map(p => p.replace(/\s*\[[^\]]+\]/g, '')).join('\n\n');
      page({
        path: q.path, title: q.question, section: 'Questions and answers', type: 'WebPage',
        description: answer.split('\n')[0],
        mainEntity: {
          '@type': 'Question', name: q.question,
          acceptedAnswer: {'@type': 'Answer', text: answer}
        },
        body: `<h2>Answer</h2>${q.year === 2026 ? `<p>Election evidence reviewed ${date(reviewed)}. See the dates and status of individual sources below.</p>` : ''}
          ${paras(q.paragraphs)}${sources(q.sourceIds)}
          ${related.length ? `<h2>Related questions</h2>${list(related)}` : ''}
          ${nav('Continue reading', next)}`
      });
    }
  }
  index({
    path: questionsPath, title: 'Questions and answers', section: 'Research questions',
    description: 'Read sourced answers on party history, elections and individual Senate contests.',
    body: `<p>Browse ${questions.length} answers. Each links to its evidence, related questions and a year in the atlas.</p>
      ${nav('Question groups', groups.map(g => link(anchor(questionsPath, g.id), g.title)))}
      <p>${link(questionData, 'Download all questions and answers as JSON')}</p>
      ${groups.map(group => `<section id="${group.id}"><h2>${h(group.title)}</h2>
        ${group.id === 'jurisdictions' ? '<p>Includes jurisdictions without a Senate contest in this cycle.</p>' : ''}
        ${list(group.items.map(questionLink))}</section>`).join('')}`
  });

  // A report date describes what was known then. Carry forward neither internal
  // verification notes nor the editor's comparison with a previous review.
  const events = U.research.events.map(({id, date, year, state, city, district, office, title, sourceIds}) => {
    const key = id || slug([date, state, sourceIds[0]].filter(Boolean).join('-'));
    const publicTitle = id === 'nov16-co4-verified' ? 'Laubacher defeats Boebert' : title;
    return {
      id: key, date, year, state, city, district, office, title: publicTitle, sourceIds,
      path: anchor(eventsPath, key)
    };
  }).sort((a, b) => a.date.localeCompare(b.date));
  if (new Set(events.map(e => e.id)).size !== events.length) throw Error('Duplicate event ID');
  const eventData = data('events', events, 'Dated election reports',
    'Off-year and midterm reporting by date, jurisdiction when identified, and supporting source.');
  const eventYears = unique(events.map(e => e.year));
  index({
    path: eventsPath, title: 'Election reporting by date', section: 'Election reports',
    description: 'Follow the 2025 off-year elections and the 2026 midterm reports, projections and canvasses.',
    body: `<p>These entries preserve the reports available on different dates through ${date(reviewed)}.
      A news projection, an unofficial count and a certified result describe different stages of an election.
      Later entries can resolve earlier open contests.</p>
      ${nav('Reporting years', eventYears.map(y => link(anchor(eventsPath, 'reports-' + y), `${y} reports`)))}
      <p>${link(eventData, 'Download dated election reports as JSON')}</p>
      ${eventYears.map(year => `<section id="reports-${year}"><h2>${year} election reports</h2>
        <p>${yearLink(year)}</p>
        ${events.filter(e => e.year === year).map(e => {
          const context = [e.state && stateLink(e.state), e.city && h(e.city), e.office && h(e.office), e.district && h(e.district)];
          return `<article id="${h(e.id)}"><h3>${h(e.title)}</h3>
            <p>${[link(e.path, dateLabel(e.date), dateLabel(e.date)+' · '+e.title), ...context].filter(Boolean).join(' · ')}</p>
            ${refs(e.sourceIds)}</article>`;
        }).join('')}</section>`).join('')}
      <p>${link(anchor(questionsPath, 'midterms'), 'Questions about the 2026 election')}</p>`
  });

  // An asset path is always a local file. The July 4 ranges are distinct
  // from the actual dates of adoption of the earliest versions.
  const flagSources = F.sources.map(({title, url}) => {
    if (new URL(url).protocol !== 'https:') throw Error('Unexpected flag reference URL');
    return {title, url};
  });
  const versions = F.versions.map(({
    fromYear, throughYear, effectiveFrom, stars, stripes, asset, label, description, rowCounts, representativeArrangement
  }) => {
    if (asset !== `flags/us-${stars}.svg` || !Number.isInteger(stars)) throw Error('Invalid flag asset');
    const id = `flag-${stars}`;
    return {
      id, path: anchor(flagsPath, id), asset: '/' + asset, label, description, effectiveFrom,
      fromYear, throughYear, stars, stripes, rowCounts, representativeArrangement
    };
  });
  const flagData = data('flags', {
    referenceDate: F.referenceDate, description: F.description, versions, sources: flagSources
  }, 'United States flags by year', 'Flag illustrations, effective dates, star and stripe counts, row arrangements and references.');
  const flagRange = f => f.throughYear == null ? `Since ${f.fromYear}` :
    f.fromYear === f.throughYear ? String(f.fromYear) : `${f.fromYear}–${f.throughYear}`;
  index({
    path: flagsPath, section: 'National symbols', title: 'United States flags by year',
    description: F.description,
    body: `<p>${h(F.description)}</p>
      <p>${link(flagData, 'Download the flag chronology as JSON')} · ${link(anchor(flagsPath, 'references'), 'Historical references')}</p>
      <h2 id="chronology">Flag chronology</h2>
      ${table('United States flags in use on July 4, by year', ['Years', 'Effective date', 'Stars', 'Stripes'],
        versions.map(f => [link(f.path, flagRange(f)), date(f.effectiveFrom), h(f.stars), h(f.stripes)]))}
      <h2>Flag illustrations</h2>
      ${versions.map(f => `<section id="${h(f.id)}"><h3>${h(flagRange(f))} · ${h(f.label)}</h3>
        <figure><img src="${h(f.asset)}" width="380" height="200" loading="lazy"
          alt="${h(`United States flag with ${f.stars} stars and ${f.stripes} stripes`)}">
          <figcaption>${h(f.description.replace(f.label+'. ',''))} Stars per row from top to bottom, ${h(f.rowCounts.join(', '))}.</figcaption>
        </figure><p>${link(f.asset, `Open the ${f.stars}-star flag as SVG`)} · ${link(anchor(flagsPath, 'chronology'), 'Back to the chronology')}</p></section>`).join('')}
      <h2 id="references">Historical references</h2>
      ${list(flagSources.map(s => link(s.url, s.title)))}
      <p>${link(guidePath, 'Read about statehood and historical geography')}</p>`
  });

  // The same map conventions as the interactive reading guide, with links
  // that lead directly to the equivalent text records.
  const mapTopics = [
    ['map-layers', 'What this atlas shows', [
      'The presidential maps follow the National Archives’ recorded electoral votes for 60 elections from 1789 through 2024. From 1804 onward, a state’s color identifies the party with the largest electoral allocation. Earlier colors follow the leading candidate’s affiliation. The 1789 and 1792 maps treat George Washington as nonpartisan.',
      'A state can allocate votes to more than one candidate. The state record gives the allocations, including district results and faithless votes. The statewide popular vote can tell a different story.',
      'Between presidential elections the map carries forward the last completed contest. The year slider advances one year at a time. The checkpoint menu also reaches midterms and historical turning points. Changes compares the leading parties in two presidential elections.',
      'At the 2026 checkpoint, Changes opens the dated Senate report. Presidential still shows the 2024 allocation. The Senate layer distinguishes projected outcomes, uncalled races and jurisdictions without a contest. A media call can precede certification.'
    ]],
    ['geography', 'Statehood and historical geography', [
      'The outlines follow modern boundaries. Alaska and Hawaii appear as resized insets. Alaska entered the Union on January 3, 1959, and Hawaii on August 21, 1959. Both first voted for president as states in 1960. The District of Columbia has cast electoral votes since 1964.',
      'A muted outline means the official table records no accepted allocation for that election. People could live there and take part in political life long before statehood. Michigan’s conditional votes appear in the 1836 table even though admission came in 1837.'
    ]],
    ['electoral-rules', 'Electoral rules changed', [
      'Before the Twelfth Amendment each elector cast two votes without designating one for president and one for vice president. In 1824 the atlas distinguishes rival Democratic-Republican factions by color. No candidate won an electoral majority, and the House chose John Quincy Adams.',
      'Hatching identifies allocations to multiple candidates. District voting, an unpledged slate, faithless electors or early voting rules can all produce that pattern. Some states were absent from the accepted returns during the Civil War and Reconstruction. The 1876 count was disputed.'
    ]],
    ['realignment', 'Realignment has several meanings', [
      'A shift in group support, a change in party positions, a turnover of officeholders and a new pattern of geographic victories can happen at different times. Ideological sorting describes the concentration of liberals and conservatives within the parties.',
      'A change of color can reflect turnout, migration, generational change or a new party entering a race. It cannot establish how the same individuals voted twice. Blue and red are modern display conventions. Early Republican and Democratic-Republican labels do not identify the modern Republican Party.',
      'The chapters trace the formation of the modern Democrats, Republican opposition to the extension of slavery, Reconstruction and disfranchisement, the New Deal, civil rights conflicts and conservative organizing.'
    ]],
    ['participation', 'Who could participate', [
      'Enslaved people could not vote. Most women faced exclusion before suffrage reforms. Native citizenship and access to voting varied. After Reconstruction, violence, threats, poll taxes, literacy tests and other barriers suppressed Black voting.',
      'Land area tells us little about population. State color leaves out turnout, local differences, the victory margin and votes for other candidates. Estimates of how groups voted require other evidence, and historical estimates differ from modern surveys.'
    ]],
    ['investigation', 'A classroom investigation', [
      'Choose a turning point and describe what changes on the map. Compare a party platform or law with evidence about voter behavior. Who produced each document, for whom, and what could it establish?',
      'Follow Mississippi and Virginia through the same contests and compare them with Vermont or California. Does a single account of the South explain both states? Test it against 1976 and compare presidential outcomes with the 1994 congressional change. Evidence that an event occurred cannot by itself establish its electoral effect.'
    ]],
    ['evidence', 'Sources and editorial checks', [
      'The chapters, election histories, source register, demographic studies and regional studies draw on United States Political Party Realignment, research edition of October 29, 2026. The atlas adds editorial summaries and dated reports on the 2025 elections and the 2026 midterms.',
      'The atlas renders its own maps from National Archives electoral tables. Checks covered the structure of the allocations and selected historical exceptions. Institutional sources were consulted for selected claims about party origins, Reconstruction, demographic shifts, civil rights, election geography, congressional control and statehood. These checks do not constitute a full peer review.',
      'The original manuscript refers to a separate packet of 115 map reproductions. Those scans were unavailable for this edition. Geometry comes from us-atlas 3.0.1, based on 2017 Census Bureau cartographic boundaries and distributed under the ISC license. Online documents may change. Consult each publisher for rights to linked material.'
    ]]
  ].map(([id, title, paragraphs]) => ({id, title, paragraphs, sourceIds: []}));

  const mapEvidence = {
    'map-layers': ['N26_METHOD', 'N26_AP_COUNTING'],
    geography: ['STATEHOOD1959', 'STATEHOODHI'],
    realignment: ['S02', 'S08', 'H01', 'H03'],
    participation: ['H07', 'H21', 'H22', 'S16', 'V07'],
    investigation: ['H15', 'S01']
  };
  for (const t of mapTopics) t.sourceIds = mapEvidence[t.id] || [];
  const readingLinks = {
    'map-layers': [yearLink(2024), yearLink(2026), link(eventsPath, 'Dated election reports')],
    geography: [yearLink(1836), stateLink('MI'), stateLink('AK'), stateLink('HI'), stateLink('DC'), link(flagsPath, 'Flag history')],
    'electoral-rules': [yearLink(1789), yearLink(1824), yearLink(1876)],
    investigation: [...[1860, 1932, 1948, 1964, 1968, 1976, 1994].map(yearLink), ...['MS', 'VA', 'VT', 'CA'].map(stateLink)],
    evidence: [
      link('https://www.archives.gov/electoral-college', 'National Archives Electoral College records'),
      link('https://www.census.gov/dataviz/visualizations/048/508.php', 'Census Bureau state admission chronology'),
      link('https://github.com/topojson/us-atlas', 'Map geometry'),
      link('/map-license.txt', 'Map license')
    ]
  };

  // Older manuscript sections have no IDs. Keep their published anchors
  // fixed when revising headings, reordering chapters or adding new topics.
  const legacyAnchors = {
    'What the party switch story actually explains': 'party-switch',
    'Reading parties and maps across time': 'reading-maps',
    'Mechanisms that connect the eras': 'connections',
    'What the whole sequence supports': 'conclusions',
    'How this interactive edition uses evidence': 'editorial-method',
    'Reading party platforms as evidence': 'party-platforms',
    'Democrats in 1840 and Republicans in 1860': 'platforms-1840-1860',
    'Free Soil in 1848 and the Whigs in 1852': 'platforms-1848-1852',
    'Democratic economic promises in 1932 and 1936': 'platforms-1932-1936',
    'The competing Democratic claims of 1948': 'platforms-1948',
    'Eisenhower Republicanism in 1956': 'platforms-1956',
    'Gender and abortion in 1976 and 1980': 'platforms-1976-1980',
    'Republican positions in 2016 and 2024': 'platforms-2016-2024',
    'What a civil rights roll call can establish': 'roll-calls',
    'Newspapers show arguments as well as results': 'newspapers',
    'Read three different quantities separately': 'denominators',
    'Black voters': 'black-voters',
    'White Southern voters': 'white-southern-voters',
    'Immigrant communities and Catholics': 'immigration',
    'Hispanic and Latino voters': 'latino-voters',
    'Asian American voters': 'asian-american-voters',
    'Native voters': 'native-voters',
    'Workers income and education': 'workers',
    'Women men and family politics': 'gender',
    'Religion and secularization': 'religion',
    'Age generations and participation': 'generations',
    'Veterans and other intersecting identities': 'veterans',
    'What changed within a group and what changed in the coalition': 'coalitions',
    'How to evaluate a demographic explanation': 'demographic-analysis'
  };
  function topic(t) {
    const id = t.id || legacyAnchors[t.title];
    if (!id) throw Error(`Assign a stable guide ID for ${t.title}`);
    return {
      id, path: anchor(guidePath, id), title: t.title, paragraphs: t.paragraphs || t.body,
      sourceIds: t.sourceIds || [], aliases: t.aliases
    };
  }
  const section = (id, title, items, intro = []) => ({
    id, path: anchor(guidePath, id), title, paragraphs: intro, topics: items.map(topic)
  });
  const guide = [
    section('map', 'How to read the maps', mapTopics),
    section('methodology', 'Methods and evidence', content.methodology),
    ...[C.guide, C.historicalNames].map(g => section(g.id, g.title, g.topics, g.introParagraphs)),
    section('documents', 'Reading historical documents', content.documentGuides),
    section('demographics', 'Demographic change and evidence', content.demographics)
  ];
  const guideData = data('guide', guide, 'Reading guide',
    'Map conventions, methodology, political organizations and historical names, document guides and demographic readings.');

  const surveyTables = [
    ['preferences', 'Racial and ethnic group preferences, 1976–2024',
      'Within each group, the Democratic and Republican shares of the presidential vote, in percent. The source column links to each election’s survey.'],
    ['households', 'Gender and union household preferences, 1976–2024',
      'Within each group, the Democratic and Republican shares of the presidential vote, in percent. Union household refers to the household category used in each survey.'],
    ['validated-voters', 'Trump’s support among validated voters, 2020 and 2024',
      'Percentage of validated voters within each racial or ethnic group who reported voting for Trump. This Pew series uses a different survey method from the exit polls above.', ['V03']],
    ['coalition-composition', 'Composition of the 2024 presidential coalitions',
      'Percentage of each candidate’s voters with the stated characteristic. A voter can appear in multiple rows, such as an education category and a residence category.', ['V04']]
  ];
  if (surveyTables.length !== content.demographicTables.length) throw Error('Check demographic table definitions');
  const tables = surveyTables.map(([id, title, description, studies], i) => {
    const [headers, ...rows] = content.demographicTables[i];
    const sourceCol = headers.indexOf('Source');
    if (rows.some(row => row.length !== headers.length) || (!studies && sourceCol < 0)) {
      throw Error(`Check survey columns for ${title}`);
    }
    return {
      id, path: anchor(guidePath, id), title, description, headers, rows,
      sourceIds: studies || unique(rows.map(row => row[sourceCol]))
    };
  });
  const surveyNote = 'D / R gives the Democratic share followed by the Republican share. These are rounded survey estimates. Other candidates, nonresponse and rounding may keep totals below or above 100%. Missing estimates appear as “Not reported.” Survey methods and group definitions differ across years.';
  const tableData = data('demographic-tables', {description: surveyNote, tables}, 'Demographic tables',
    'Group preferences, validated-voter estimates and the composition of candidate coalitions, with denominators and sources.');
  const guideIndex = anchor(guidePath, 'contents');
  const back = `<p>${link(guideIndex, 'Back to guide contents')}</p>`;
  function guideTopic(t) {
    const extra = readingLinks[t.id] || [];
    return `<article id="${h(t.id)}"><h3>${h(t.title)}</h3>
      ${paras(t.paragraphs)}
      ${t.aliases?.length ? '<p>Names discussed in this section</p>' + list(t.aliases.map(h)) : ''}
      ${extra.length ? list(extra) : ''}
      ${t.sourceIds.length ? `<p>Related evidence</p>${refs(t.sourceIds)}` : ''}
    </article>`;
  }
  const tableHTML = t => {
    const rows = t.rows.map(row => row.map((cell, i) => {
      if (t.headers[i] === 'Source') return source(cell);
      if (t.headers[i] === 'Year') return link(`/atlas/years/${cell}.html`, String(cell));
      const pair = /^(\d+) \/ (\d+)$/.exec(cell);
      if (pair) {
        return `<span aria-hidden="true">${h(cell)}</span><span class="sr-only">${pair[1]} percent Democratic, ${pair[2]} percent Republican</span>`;
      }
      if (/^\d+$/.test(cell)) return h(cell)+'<span class="sr-only"> percent</span>';
      return h(cell);
    }));
    return `<article id="${h(t.id)}"><h3>${h(t.title)}</h3><p>${h(t.description)}</p>
      ${table(t.title, t.headers, rows)}
      ${t.headers.includes('Source') ? '' : refs(t.sourceIds)}
    </article>`;
  };
  index({
    path: guidePath, section: 'Reading guide', title: 'How to read the atlas',
    description: 'Interpret electoral allocations, distinguish party organizations and compare voter preferences with the composition of candidate coalitions.',
    body: `<p>Start with a map, a party name or a historical document. The survey tables distinguish how a group voted from who made up a candidate’s coalition.</p>
      <h2 id="contents">Guide contents</h2>
      ${nav('Guide contents', [...guide.map(g => link(g.path, g.title)), link(anchor(guidePath, 'tables'), 'Demographic tables')])}
      <p>${link(guideData, 'Download the reading guide as JSON')} · ${link(tableData, 'Download the demographic tables as JSON')}</p>
      ${guide.map(g => `<section id="${h(g.id)}"><h2>${h(g.title)}</h2>
        ${paras(g.paragraphs)}
        ${nav(g.title, g.topics.map(t => link(t.path, t.title)))}
        ${g.topics.map(guideTopic).join('')}${back}</section>`).join('')}
      <section id="tables"><h2>Demographic tables</h2><p>${h(surveyNote)}</p>
        ${nav('Demographic tables', tables.map(t => link(t.path, t.title)))}
        ${tables.map(tableHTML).join('')}${back}
      </section>`
  });
};
