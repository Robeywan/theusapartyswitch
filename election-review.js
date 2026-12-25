/* State records verified against the 2026 congressional results through December 25. */
(() => {
  'use strict';
  const data = window.ATLAS_DATA.content;
  const {senate, research} = window.ATLAS_UPDATES;
  const reviewedOn = '2026-12-25';
  const dateLabel = 'December 25, 2026';
  const congressionalId = 'N26_DEC_CONGRESS';

  // Each record gives the authority and the document supporting certification.
  // The date is the actual certification date where the record establishes it.
  const official = {
    AK: ['Alaska Division of Elections', 'Official Alaska general election summary, first choices', 'https://www.elections.alaska.gov/enr/26GENR/results/ElectionSummaryReportRPT.pdf#page=1', '2026-11-23'],
    AL: ['Alabama Secretary of State', 'Certified statewide election results, U.S. Senator', 'https://www.sos.alabama.gov/sites/default/files/election-2026/2026StateCertificationofGeneralElectionResults-Canvassing.pdf#page=7'],
    CO: ['Colorado Secretary of State', 'Certification of the Colorado general election and statewide abstract', 'https://coloradosos.gov/pubs/newsRoom/pressReleases/2026/PR20261127GeneralCertified.html', '2026-11-27'],
    IA: ['Iowa Secretary of State', 'State Board of Canvassers certifies midterm election results', 'https://sos.iowa.gov/news-resources/iowa-state-board-canvassers-certifies-2026-midterm-election-results'],
    KS: ['Kansas Secretary of State', 'Official Kansas general election vote totals', 'https://www.kssos.org/elections/26elec/2026-General-Election-Official-Vote-Totals.pdf#page=1', '2026-12-01'],
    KY: ['Kentucky State Board of Elections', 'Official Kentucky general election certification, U.S. Senate', 'https://elect.ky.gov/results/2020-2029/Documents/2026%20General%20Certification%20of%20Vote%20Totals%20Final.pdf#page=147'],
    MA: ['Secretary of the Commonwealth of Massachusetts', 'Massachusetts election statistics, 2026 general election', 'https://electionstats.state.ma.us/elections/search/year_from:2026/year_to:2026'],
    ME: ['Maine Secretary of State', 'Official results of the November 2026 Maine general election', 'https://www3.maine.gov/sos/news/official-results-november-2026-general-election'],
    MI: ['Michigan Department of State', 'Michigan Board of State Canvassers certifies the general election', 'https://www.michigan.gov/sos/resources/news/2026/11/23/michigan-board-of-state-canvassers-certifies-record-breaking-2026-general-election', '2026-11-23'],
    MN: ['Minnesota Secretary of State', 'State Canvassing Board certifies the general election', 'https://www.sos.mn.gov/about-the-office/news-room/state-canvassing-board-certifies-results-of-the-2026-general-election/'],
    MS: ['Mississippi Secretary of State', 'Certification of vote for United States Senate', 'https://www.sos.ms.gov/elections/electionresults/2026GeneralCertified/Certification%20of%20Vote%20for%20United%20States%20Senate.pdf#page=2'],
    MT: ['Montana Secretary of State', 'Montana general election state canvass, U.S. Senate', 'https://sosmt.gov/wp-content/uploads/wpfd/preview_files/2026-General-Election-State-Canvass%28da3adaf606ca4192b8d335998841e8e5%29.pdf#page=2'],
    NC: ['North Carolina State Board of Elections', 'State certification of winners, 2026 general election', 'https://s3.amazonaws.com/dl.ncsbe.gov/State_Board_Meeting_Docs/2026-11-24/Canvass/State_Certification_of_Winner-redacted_NCH62_DA21.pdf#page=1', '2026-11-24'],
    NE: ['Nebraska Secretary of State', 'Nebraska general election official canvass book, U.S. Senate', 'https://sos.nebraska.gov/sites/default/files/doc/elections/2026/2026_General_Canvass_Book.pdf#page=12'],
    NJ: ['New Jersey Division of Elections', 'Official general election results for U.S. Senate', 'https://nj.gov/state/elections/assets/pdf/election-results/2026/2026-official-general-results-us-senate.pdf#page=1'],
    NM: ['New Mexico Secretary of State', 'State Canvassing Board certifies 2026 general election results', 'https://www.sos.nm.gov/2026/11/24/state-canvassing-board-certifies-2026-general-election-results/', '2026-11-24'],
    OH: ['Ohio Secretary of State', 'Official Ohio canvass, U.S. Senator (unexpired term)', 'https://www.ohiosos.gov/assets/2026-11-03-certified-election-results.pdf#page=2', '2026-12-04'],
    OK: ['Oklahoma State Election Board', 'November election review documenting statewide certification', 'https://oklahoma.gov/content/dam/ok/en/elections/election-results/2026-election-results/20261103-reporting-issues-review.pdf#page=8', '2026-11-10'],
    OR: ['Oregon Secretary of State', 'Oregon general election official results, U.S. Senator', 'https://sos.oregon.gov/elections/Documents/statistics/2026-November-General-Election-Official-Results.pdf#page=1'],
    SC: ['South Carolina State Election Commission', 'State Board of Canvassers general election certification minutes', 'https://scvotes.gov/wp-content/uploads/2026/11/11.10.2026-SBC-Minutes_Approved.pdf#page=1', '2026-11-10'],
    TX: ['Texas Secretary of State', 'Governor’s statement of canvass, U.S. Senator', 'https://txsos-prod.sos.texas.gov/sites/default/files/form-library/documents/governor-statement-of-canvass-nov-3-2026-general-elec.pdf#page=3'],
    WY: ['Wyoming Secretary of State', 'Wyoming general election official results, U.S. Senate', 'https://sos.wyo.gov/Elections/Docs/2026/Results/General/2026_Wyoming_General_Election_Results.pdf#page=27'],
  };
  const newSource = (id, title, publisher, url, description, kind = 'Official election record') => {
    data.sources.push({id, title, publisher, url, description, kind, year: 2026});
  };
  newSource(congressionalId, 'Election results, 2026: U.S. Congress', 'Ballotpedia',
    'https://ballotpedia.org/Election_results,_2026:_U.S._Congress',
    'Independent race chronology for all 35 U.S. Senate contests and the reported balance of the incoming House and Senate.',
    'Election results research');

  function voteTotals(id, round, rows) {
    const totalVotes = rows.reduce((sum, [, , votes]) => sum + votes, 0);
    return {round, totalVotes, status: 'certified', certified: true, sourceIds: [id],
      candidates: rows.map(([candidate, party, votes]) => ({
        candidate, party, votes, percent: Math.round(10000 * votes / totalVotes) / 100
      }))
    };
  }

  const alaskaSenate = 'Alaska’s certified count gives Democrat Mary Peltola 144,583 first-choice votes (50.14%) and Republican Dan Sullivan 132,022 (45.78%) out of 288,365 votes, including write-ins. Peltola’s first-choice majority ended the count without eliminations.';
  const alaskaHouse = 'In Alaska’s certified at-large House count, Republican Nick Begich defeated nonpartisan Bill Hill in the third round, 140,412 to 133,044. His 51.35% share uses the 273,456 votes continuing in the final round.';
  const alaskaGovernor = 'Alaska’s certified first-choice count gives the ticket of Jonathan Kreiss-Tomkins and Zac Johnson 145,546 votes (51.09%) of 284,905. The state lists Kreiss-Tomkins as Democratic and Johnson as nonpartisan.';
  const kansasGovernor = 'Kansas certified its results on December 1. Democrats Cindy Holscher and KC Ohaebosim received 562,367 votes (50.50%) for governor and lieutenant governor.';
  const ncRecounts = 'North Carolina certified Democrat Chuck Hubbard in the 5th Congressional District and Republican Pat Harrigan in the 10th on November 24 after both districts held recounts.';
  const california = 'California certified its general election on December 11. The official statement of vote reports that Democrat Eric Jones defeated Democrat Mike Thompson in the 4th Congressional District.';
  const colorado = 'Colorado certified the election on November 27. The statewide abstract records Democrat Eileen Laubacher’s win over Republican Lauren Boebert in the 4th Congressional District.';
  const maine = 'Maine’s official general election results confirmed Republican Paul LePage’s victory over Democrat Matthew Dunlap in the 2nd Congressional District. The Secretary of State’s earlier ranked-choice report listed 170,890 votes for LePage and 165,432 for Dunlap.';
  const maryland = 'Maryland approved Question 3 with 1,352,309 votes in favor (62.13%) and 824,320 against in the official statewide results. The amendment changes constitutional rules for congressional redistricting. A new map would require a separate act. [N26_DEC_MD_Q3; N26_NOV5_MD_TEXT]';
  const noteByState = {
    AK: alaskaSenate,
    OH: 'Ohio’s official canvass gives Sherrod Brown 2,352,197 votes and Jon Husted 2,103,611 in the Senate special election. The published contest totals include minor-party and write-in candidates.'
  };

  for (const race of senate.races) {
    const code = race.stateCode;
    const evidence = official[code];
    if (evidence) {
      const [publisher, title, url, certifiedOn] = evidence;
      const id = 'N26_DEC_CERT_' + code;
      newSource(id, title, publisher, url, 'Official state evidence for the 2026 U.S. Senate result in ' + race.state + '.');
      race.initialCallSourceId = race.sourceIds[0];
      if (certifiedOn) race.certifiedOn = certifiedOn;
      Object.assign(race, {
        status: 'certified', certified: true,
        sourceIds: [id, congressionalId, ...race.sourceIds],
        sourceUrl: url, sourceTitle: title, sourcePublisher: publisher,
        sourcePublishedAt: null, sourceUpdatedAt: null,
        note: noteByState[code] || race.candidate + ' won the U.S. Senate ' + (race.electionType === 'special' ? 'special election.' : 'election.')
      });
      if (code === 'AK') {
        race.voteTotals = voteTotals(id, 'first-choice', [
          ['Mary Peltola', 'D', 144583], ['Dan Sullivan', 'R', 132022], ['Gerald L. Heikes', 'R', 6107],
          ['Daniel J. Sullivan Jr.', null, 4767], ['Write-in', null, 886]
        ]);
      }
      if (code === 'OH') {
        race.voteTotals = voteTotals(id, 'contest', [
          ['Sherrod Brown', 'D', 2352197], ['Jon Husted', 'R', 2103611],
          ['William B. Redpath', 'LIB', 130870], ['Greg Levy', null, 96491],
          ['Stephen Faris (write-in)', null, 301], ['Anthony Holliman (write-in)', null, 41],
          ['Timothy Telymonde (write-in)', null, 30]
        ]);
      }
    } else {
      race.sourceIds = [...race.sourceIds, congressionalId];
    }
    Object.assign(senate.states[code], race, {contests: [race]});
  }

  senate.reviewedOn = reviewedOn;
  senate.statusDefinitions.certified = 'The atlas verified an official state canvass or certification for the Senate contest.';
  senate.coverage.certifiedRaces = senate.races.filter(r => r.certified).length;
  senate.coverage.projectedRaces = senate.races.filter(r => r.status === 'projected').length;
  const totals = senate.coverage;
  const evidenceSummary = 'The atlas checked all ' + totals.contestedStates + ' Senate winners against the national results and verified ' + totals.certifiedRaces + ' state certifications. Its other ' + totals.projectedRaces + ' Senate entries retain AP calls. [N26_DEC_CONGRESS; N26_METHOD]';
  const majority = 'The reported incoming House balance is 260 Democrats to 175 Republicans. The reported incoming Senate balance is 56 in the Democratic caucus, including two independents, to 44 Republicans. Regular congressional terms begin January 3, 2027. [N26_DEC_CONGRESS; N26_TERMS]';

  newSource('N26_DEC_AK_HOUSE', 'Official ranked-choice report for Alaska’s at-large U.S. House election', 'Alaska Division of Elections',
    'https://www.elections.alaska.gov/enr/26GENR/results/RCV-USRep.pdf#page=3',
    'The final round reports the votes for Begich and Hill plus separate inactive and overvoted ballots.');
  newSource('N26_DEC_CA_CANVASS', 'California statement of vote, November 3, 2026', 'California Secretary of State',
    'https://www.sos.ca.gov/elections/prior-elections/statewide-election-results/general-election-november-3-2026/statement-vote',
    'Official congressional district results, including the same-party race in California’s 4th District.');
  newSource('N26_DEC_CA_CERT', 'California certifies the November 3, 2026 general election', 'California Secretary of State',
    'https://www.sos.ca.gov/administration/news-releases-and-advisories/2026-news-releases-and-advisories/california-secretary-state-shirley-n-weber-phd-has-certified-results-november-3-2026-general-election',
    'Certification announcement accompanying the state’s statement of vote.');
  newSource('N26_DEC_MD_Q3', 'Official Maryland 2026 general election results for Question 3', 'Maryland State Board of Elections',
    'https://www.elections.maryland.gov/elections/2026/General_results/gen_qresults_2026_3.html',
    'Final results for the constitutional amendment about congressional redistricting, including provisional votes.');

  data.update.asOfDate = reviewedOn;
  Object.assign(data.sources.find(s => s.id === 'N26_METHOD'), {
    title: 'December 25, 2026 election review: scope and sources',
    date: reviewedOn,
    description: 'Scope of the state certification review, all 35 cross-checked Senate winners and selected House, governor and ballot-measure evidence.'
  });
  const chapters = [data.chapters.find(c => c.year === 2026), data.midterms.find(m => m.year === 2026)];
  const summary = 'Democrats won 22 of the 35 U.S. Senate contests on the ballot, and Republicans won 13. The incoming Congress has Democratic majorities in both chambers. [N26_DEC_CONGRESS; N26_TERMS]';
  const evidence = {
    alaskaSenate: alaskaSenate + ' [N26_DEC_CERT_AK]',
    alaskaHouse: alaskaHouse + ' [N26_DEC_AK_HOUSE]',
    alaskaGovernor: alaskaGovernor + ' [N26_DEC_CERT_AK]',
    kansasGovernor: kansasGovernor + ' [N26_DEC_CERT_KS]',
    ncRecounts: ncRecounts + ' [N26_DEC_CERT_NC; N26_NOV18_NC05_RECOUNT; N26_NOV18_NC10_RECOUNT]',
    california: california + ' [N26_DEC_CA_CANVASS; N26_DEC_CA_CERT]',
    colorado: colorado + ' [N26_DEC_CERT_CO]',
    maine: maine + ' [N26_DEC_CERT_ME; N26_NOV13_ME2_AUTHORITY]',
    alaskaBallot: 'Alaska rejected Ballot Measure 2, keeping its open primary and ranked-choice general election rules in place. [N26_NOV16_AK_BALLOT2; N26_DEC_CERT_AK]',
    otherBallots: 'AP’s November reporting recorded the defeat of two Missouri measures on abortion and redistricting, passage of abortion-rights measures in Virginia and Nevada, and defeat of Idaho’s abortion-rights initiative. [N26_NOV7_BALLOT]'
  };
  const body = [
    evidenceSummary,
    evidence.alaskaSenate,
    evidence.alaskaHouse,
    majority,
    evidence.alaskaGovernor,
    evidence.kansasGovernor,
    evidence.ncRecounts,
    evidence.california,
    evidence.colorado,
    evidence.maine,
    evidence.alaskaBallot,
    'The National Conference of State Legislatures reported six new Democratic trifectas on November 6: Arizona, Michigan, Minnesota, Nevada, Pennsylvania and Wisconsin. A trifecta means the same party holds the governorship and both legislative chambers. [N26_NOV7_NCSL; N26_NOV7_AZ]',
    evidence.otherBallots,
    maryland,
    'AP’s November 7 account reported strong Democratic support among voters under 30, drawing on the AP Voter Poll and interviews. Evidence from later elections would help establish whether the pattern persists. [N26_NOV7_YOUTH; V02; S02]',
    'Texas, North Carolina and South Carolina elected Democratic senators two years after all three states backed Donald Trump for president. Cross-year results for different offices cannot establish how many voters personally switched parties. [E2024; N26_DEC_CERT_TX; N26_DEC_CERT_NC; N26_DEC_CERT_SC]'
  ];
  const sourceIds = text => [...new Set(Array.from(text.matchAll(/\[([^\]]+)\]/g), ([, ids]) => ids.split('; ')).flat())];
  const chapterSourceIds = sourceIds([summary, ...body].join(' '));
  for (const chapter of chapters) {
    chapter.summary = summary;
    chapter.body = body;
    chapter.sourceIds = [...new Set([...chapterSourceIds, ...chapter.sourceIds])];
  }
  Object.assign(chapters[0], {
    era: 'Election results reviewed ' + dateLabel,
    democrats: 'Alaska’s Senate result was the ninth net Democratic pickup in the November Senate election. Democrats also won the incoming House. [N26_DEC_CERT_AK; N26_DEC_CONGRESS]',
    republicans: 'Nick Begich held Alaska’s at-large House seat for Republicans in the third round of the ranked-choice count. [N26_DEC_AK_HOUSE]',
    coalition: 'Alaska voters elected a Democratic senator, a Republican House member and a Democratic governor on the same ballot. Compare those offices over several cycles to assess how durable the changes are. [N26_DEC_CERT_AK; N26_DEC_AK_HOUSE; S02; V02]',
    primarySourceIds: ['N26_DEC_CERT_AK', 'N26_DEC_AK_HOUSE', 'N26_DEC_CERT_NC', 'N26_DEC_CERT_OH', 'N26_DEC_CERT_KS']
  });

  // Keep the November snapshot and event IDs as a dated record of early reporting.
  const currentAnswers = {
    'midterms-2026': [summary, majority, evidenceSummary],
    'senate-2026-status': [evidenceSummary, 'The Senate layer covers 33 regular elections and two special elections, in Florida and Ohio. Gray marks jurisdictions without a contest. [N26_SEN_SCOPE; N26_METHOD]'],
    'state-government-2026': [evidence.alaskaGovernor, evidence.kansasGovernor, 'The National Conference of State Legislatures reported its earlier state-government balance on November 6. That report is a dated snapshot. [N26_NOV7_NCSL]'],
    'ballot-measures-2026': [evidence.alaskaBallot, evidence.otherBallots, maryland],
    'counting-2026': [
      'The Alaska Division of Elections certified results on November 23, and Kansas certified on December 1. [N26_DEC_CERT_AK; N26_DEC_CERT_KS]',
      evidence.ncRecounts, evidence.california,
      'California accepted properly postmarked mail ballots through November 10. Its mail deadline, canvass and final certification were distinct stages. [N26_NOV7_CA_COUNT; N26_DEC_CA_CERT]'
    ],
    'kansas-governor-2026': [evidence.kansasGovernor],
    'alaska-governor-2026': [evidence.alaskaGovernor],
    'alaska-house-2026': [evidence.alaskaHouse],
    'alaska-ballot-measure-2-2026': [evidence.alaskaBallot],
    'maine-house-2-2026': [evidence.maine],
    'california-house-4-2026': [evidence.california],
    'colorado-house-4-2026': [evidence.colorado]
  };
  research.preparedAnswers = research.preparedAnswers.filter(answer => answer.id !== 'senate-2026-AK');
  for (const answer of research.preparedAnswers) {
    const paragraphs = currentAnswers[answer.id];
    if (paragraphs) Object.assign(answer, {paragraphs, sourceIds: sourceIds(paragraphs.join(' '))});
  }
  research.events.push(
    {id:'certified-alaska-2026', date:'2026-11-23', year:2026, state:'AK', title:'Alaska certifies the general election', sourceIds:['N26_DEC_CERT_AK', 'N26_DEC_AK_HOUSE']},
    {id:'certified-north-carolina-2026', date:'2026-11-24', year:2026, state:'NC', title:'North Carolina certifies congressional winners after recounts', sourceIds:['N26_DEC_CERT_NC']},
    {id:'certified-colorado-2026', date:'2026-11-27', year:2026, state:'CO', title:'Colorado certifies the general election', sourceIds:['N26_DEC_CERT_CO']},
    {id:'certified-kansas-2026', date:'2026-12-01', year:2026, state:'KS', title:'Kansas certifies the general election', sourceIds:['N26_DEC_CERT_KS']},
    {id:'certified-ohio-2026', date:'2026-12-04', year:2026, state:'OH', title:'Ohio certifies the U.S. Senate special election', sourceIds:['N26_DEC_CERT_OH']},
    {id:'certified-california-2026', date:'2026-12-11', year:2026, state:'CA', title:'California certifies the general election', sourceIds:['N26_DEC_CA_CERT', 'N26_DEC_CA_CANVASS']}
  );
})();
