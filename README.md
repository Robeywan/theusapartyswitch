# American Political History

Canonical site: [americanpoliticalhistory.com](https://americanpoliticalhistory.com/).

An expanding atlas of American political party history, with party change and Democratic–Republican realignment at its center. The original October 29, 2026 study is joined by the November 11, 2026 national, state and territorial party-history companion.

## Run or publish

The repository root contains the static website published through GitHub Pages. Serve this directory at the web root for local previews. The public pages require no server runtime, database or analytics. Fonts, map paths and educational data are included locally. Original publications require internet access.

## Reading pages and development checks

See the [WCAG review and remaining manual checks](.github/wcag/AUDIT.md). Install the locked test dependencies with `npm ci --prefix .github/wcag --ignore-scripts` and the headless browser with `npm run --prefix .github/wcag browser`. On a Linux build agent, append `-- --with-deps` to the browser installation. No test dependency is loaded by the website.

Follow [AGENTS.md](AGENTS.md) for accessibility, evidence, privacy, historical accuracy and testing. The [Atlas index](https://americanpoliticalhistory.com/atlas/index.html) connects the public HTML collections and [data catalog](https://americanpoliticalhistory.com/atlas/data/index.html). Links use permanent record IDs. The interactive view still supports the original hash routes.

Use Node.js 24 from the project root. Run `node tools/build.cjs` to regenerate the reading pages, structured data, indexes, sitemap and robots file. Run `node tools/check.cjs` before publishing. It checks freshness, crawls links without executing client scripts, tests the data and exercises the keyboard, search and citation flows. It runs axe-core in Chromium at desktop and narrow widths, verifies script-disabled reading and fails on violations or test errors. Review incomplete rules and complete manual checks before publishing.

To enable automatic local regeneration on a new checkout with no other hooks configured, use `git config --local core.hooksPath tools/hooks`. The pre-commit hook checks for unstaged inputs before rebuilding. It stages generated files only after tests pass. Keep handwritten source files outside `atlas/` and review any newly published fields. Preserve permanent links even when reorganizing records.

## Contents

- 243 research profiles across seven themes, with cited histories and related profiles
- National, state, regional and territorial organizations, including factions and electoral projects
- 60 presidential election allocation maps, 1789–2024
- All 50 states and Washington, DC; Alaska and Hawaii statehood in 1959
- 32 narrative checkpoints and illustrated House and Senate records in 60 presidential years and 60 midterms
- 3,085 manuscript, companion, institutional, and election-reporting source records
- Party comparisons, demographic readings and tables, and nine regional case studies
- Per-state electoral histories, split-elector details, and CSV export

`profile-research.js` adds a historical episode to each of the original 117 profiles and 249 records to the shared register. `directory-additions.js` provides 353 further reading links for those profiles and 24 new profiles with 103 references. The two groups share some sources and add 446 distinct records to the library. The library shows ten results per page and exports the full register.

`local-parties.js` contributes 28 state and local histories with 154 references. Seven references use existing records, bringing the number of new source records to 147. Each profile connects to its evidence, related histories and geographic context.

Use `#view=parties&added=1` to browse the additions. The directory includes groups that won office, fielded tickets, contested ballot access or shaped how candidates and voters took part in elections. Each profile identifies the organization’s scope and the period covered. Some describe factions or coalitions. A shared name alone does not establish continuity.

The map and timeline share playback controls for stepping by year or election. Play advances through presidential elections and ends at the 2026 midterm overview.

The timeline covers 1789–2026 and opens on the 2026 Senate results. The December 25 review cross-checks all 35 Senate winners and links to official state records where certification was verified. The 2026 year page includes a readable results table and a JSON download. The dated November reports document the earlier calls and counts.

## Map methodology

Choose **House & Senate** to explore Congress in all regular election years, including [presidential years](https://americanpoliticalhistory.com/#y=2024&mode=general). Each cycle compares the incoming Congress with the preceding midterm. The first Congress starts the series in 1789. Switch chambers to see [senators by class](https://americanpoliticalhistory.com/#y=2020&mode=general&chamber=senate). The national Senate count follows the Senate Historical Office and can differ from the state rosters on March 4. The [reading pages](https://americanpoliticalhistory.com/atlas/years/1916.html#congress-map) and [public data](https://americanpoliticalhistory.com/atlas/data/congress.json) include both chambers, methods and sources.

Choose **Midterms** for the intervening elections. The map follows a single midterm series from 1790 to 2026. The chamber selector, election arrows and playback stay within that series. Selecting an off-cycle year restores the presidential view. Permanent examples include the [1994 House map](https://americanpoliticalhistory.com/#y=1994&mode=congress), [Senate map](https://americanpoliticalhistory.com/#y=1994&mode=congress&chamber=senate) and [text tables](https://americanpoliticalhistory.com/atlas/years/1994.html#midterm-map).

The national House series follows the House Historian’s initial counts. The state delegations follow the cited state and district tables, including at-large winners. Marked later delegations were checked against UCLA Voteview and historical legislator records. Territorial delegates are excluded. Keep the national and state counts independent. Compare the labels and missing observations before interpreting differences as gains.

The Senate series follows the Senate Historical Office’s opening figures and exceptions. State rows compare service records by seat class on March 4 after each cycle, using March 4, 1789 for the first baseline. The early map compares names. The direct-election era adds affiliation and accounts for documented party switches. The 2026 comparison uses reported winners in contested seats with the published certification status. It does not assume a future roster.

Maintain the reviewed counts, roster observations, notes, source IDs and credited plates in `assets/elections/midterm-data.js` and `assets/elections/general-data.js` with the comparison logic in `assets/elections/congress.js`. Add credits to `assets/sources.json` and keep the matched year, state and source links in the reading edition. The [midterm data index](https://americanpoliticalhistory.com/atlas/data/midterms.json) links to six chronological datasets. The research service exposes the Senate comparison, image credits and the state-table URL on each corresponding `house:YYYY` record.


In the presidential layer, map colors identify leading party/faction allocations of counted electoral votes, rather than popular-vote winners. Before 1804 the color follows the leading candidate affiliation, with nonpartisan Washington used in 1789 and 1792; all original undifferentiated elector choices are retained in state details. Split votes are hatched. Current state boundaries provide a geographic reference throughout; they do not reconstruct historical territories.

Changes follows the previous presidential election unless the reader selects a fixed year. The map and annual reading pages use the same comparisons. A change in nominee alone does not move the leading group. The map reports ties, missing records, differences in the division of votes, and changes in the number of electors listed. Early returns can omit electors who did not vote. See `assets/elections/compare.js` for the rules and `assets/elections/history.js` for 60 illustrated readings, elector records and 120 House cycles. National House figures reflect initial results across the cycle.

Official electoral tables: https://www.archives.gov/electoral-college

Documented corrections: the Archives 1800 table omits Burr’s Virginia 21 votes (restored using the Library of Congress and national totals); the 1824 summary mislabels Jackson as President (the House elected John Quincy Adams). See election notes and the included validation report for details.

## Source and reuse notes

The starting manuscript refers to an additional packet of 115 map reproductions, which was not supplied. This website renders new interactive maps and links to original records. Links extracted from the manuscript are not all independently checked. Targeted historical checks and full structural data validation are documented in the accompanying research notes. The original source publishers retain rights in their materials.

Map geometry is Census-derived us-atlas 3.0.1 under ISC; see `map-license.txt`. Fonts use the SIL Open Font License; licenses are in `fonts/`.

## Editing

`app.js` contains interface behavior; `style.css` contains layout and styling; `data.js` defines `window.ATLAS_DATA`. The data object separates content, elections, states, and geometry. No compilation is required after editing. Preserve the electoral metric and historical exceptions when revising.

`companion-data.js` defines `window.ATLAS_COMPANION`; `parties.js` and `parties.css` provide the directory and full-profile reading view. Companion source IDs use an `APH_` prefix and are merged into the source register in `data.js` before the app and question panel initialize. Directory links preserve profile/filter routes and browser Back navigation. Period filters index years and decades stated in profile date labels; they do not assert uninterrupted existence. A profile can cover several organizations without treating them as one continuing party.

## Historical flags and photographs

The timeline shows 27 historical national flag versions, chosen as of July 4 in the selected year. Star counts follow the Department of Veterans Affairs chronology. Early arrangements are identified as representative because star placement and proportions were not standardized before 1912. The 1795 flag has 15 stripes; the 1959 flag has 49 stars. Select the flag for exact effective dates and institutional sources.

Photo sources and public domain licensing are recorded in `assets/credits.json` and the page’s Image credits. The eagle photograph is by Matt Poole/USFWS; the flag photograph was dedicated to the public domain by its creator, Scrumshus. Background photographs are contemporary decoration rather than historical flag evidence.

## Patriotic visual edition

The visual design uses a navy masthead, crimson and gold details, a historical flag ribbon, an eagle portrait, and a gallery of historical artwork, an original document, and a historic photograph. Full gallery source and rights information is in `assets/sources.json`. `patriotic.css` layers the visual design over the base layout. Reduced-motion preferences disable decorative animation. Election data and historical flag chronology are unchanged.

## Custom domain

The root `CNAME` file specifies `americanpoliticalhistory.com` as the GitHub Pages custom domain. The root `.nojekyll` file disables Jekyll processing so GitHub Pages serves this static website directly. Keep both files in the published branch’s root. Repository publication, GitHub Pages settings, and domain DNS configuration are separate setup steps.

## Ask the atlas

A patriotic “Have a question?” button and navigation tab open a local research companion. `questions-data.js` contains 28 starting historical explanations; `updates-questions.js` adds the 2026 supplement and state-specific Senate answers with citations to the expanded source register. `questions-engine.js` matches freeform questions conservatively and retrieves related source records and atlas passages when it cannot identify one clear answer. `questions.js` renders the accessible dialog, citations, related questions, and timeline links; `questions.css` styles it.

This feature does not call an AI service or search the live web. It needs no API key, account, or server. Questions and recent-question history stay in memory in the current tab; no question is written to storage, a URL, or a network request. Linked original sources open separately. The panel labels its prepared-answer and related-evidence modes so that a lexical match is not presented as a newly researched answer.

The question panel also retrieves named companion profiles. It compares each title or alias separately and uses dated-name checks to reduce confusion among different Progressive, American and other repeated labels. These are labeled profile suggestions, rather than newly generated answers. Opening a profile does not put the question text into its URL.

To add a question, supply a unique ID, canonical question, aliases, keywords, cited paragraphs, valid `sourceIds`, a timeline year, and optional related answer IDs. Check claims against the cited materials before publishing.



## November 4 supplement and November 5, 2026 refresh

`updates-data.js` holds the separately typed Senate snapshot and national event metadata. `updates.js` renders its map, statuses, source links, and office-specific CSV; `updates.css` styles the update. There was no presidential election in 2026, and the 60 presidential allocation tables remain unchanged. The 2025 and 2026 narrative checkpoints explain different offices, incoming terms, preliminary calls, and the evidence needed to distinguish a wave from durable realignment. The same static payload is prepared for GitHub Pages and the original Sites host.

The November 5 refresh adds 11 source records, expanded state-government results, selected ballot measures, an official preliminary Maryland Question 3 count, and two prepared Ask answers. It preserves original publication dates on reports reviewed again today. Governor totals cover all 50 offices; Senate map counts cover only the 35 contested seats. No final national House or whole-Senate seat tally is asserted. The source library and research notes identify the limits of the reporting.

The map retains two controls, **Presidential** and **Changes**, with the Senate snapshot integrated into the 2026 checkpoint. `map-panel.css` supplies the red, white, and blue panel treatment while preserving party and unresolved-race colors.

## November 7, 2026 refresh

Fourteen source records add newer reporting, official count-process references and preliminary ballot returns. State coverage adds Arizona's two legislative chamber flips and Georgia's House flip; NCSL now identifies six new Democratic trifectas. Maryland Question 3 uses the official November 7 displayed refresh, still unofficial with provisional ballots not reported. A qualitative youth-voter report is identified as survey evidence, without estimating individual switching.

The 86 prepared answers include a new explanation of continuing vote counts and California's scheduled canvass deadlines. `updates-data.js` now carries reviewed editorial answer patches in `research.preparedAnswers`; `updates-questions.js` applies those patches after generating state answers, retaining established question aliases. Dates, citations, state details and CSV use the same frozen snapshot. No final national House or whole-Senate count is supplied.

## November 11 companion expansion

The new supplied companion adds 117 profiles, 348 source records, six guide topics and three explanations of repeated party names. The full profile text and citations are preserved. The directory distinguishes party organizations from coalitions, advocacy groups and temporary electoral efforts; Hawaiian and territorial histories retain their different political contexts. Inclusion does not assign presidential electoral votes to a territory or reconstruct a historical membership map.

The 348 companion records retain original citation and access descriptions. Targeted checks covered selected contemporary recognition and organizational-identity claims; every claim and external link was not independently re-researched. The register counts source records, including separately dated reviews of some shared URLs. This is substantial, expanding coverage rather than a complete census of every American local party or ticket.

The separately reviewed election update changes Mississippi's Senate status to an AP call for Scott Colom. Alaska Senate and Alaska/Kansas governor contests remain uncalled in their cited reports. There are no newly invented presidential results, certified final Senate tallies or final House counts. All 60 presidential election objects are unchanged.


## November 16, 2026 election review

Ten evidence records bring the source register to 724. Alaska’s AP governor call is distinct from the earlier CNN projection; its official Senate report remains unofficial and includes write-ins. California 4 is an intraparty Democratic result; Colorado 4 is a newly verified November 13 call, not a new November 16 result. The current snapshot preserves every prior Senate call and the 117-profile companion unchanged.

## Special elections, party changes and the start of the timeline

Use [House and Senate](https://americanpoliticalhistory.com/#y=2026&mode=general) to move through regular elections, including 2026. The Midterms filter limits the list to midterms. [Special elections and switches](https://americanpoliticalhistory.com/#y=2026&mode=special) follows the selected calendar year, including years between cycles. Choose a chamber and a state, or use the table, the CSV download and the [annual reading pages](https://americanpoliticalhistory.com/atlas/years/index.html). The top navigation contains Install app. On the interactive homepage the timeline follows the navigation.

The [data index](https://americanpoliticalhistory.com/atlas/data/special.json) links to dated records with stable year-page anchors, state codes and source identifiers. Edit the reviewed public entries in `assets/elections/special-data.js`. The annual record carries images and their credits. Add new images to `assets/sources.json` too. The shared descriptions and selection logic are in `assets/elections/special.js`. Regenerate and run both the site and research plugin checks after changes.

The selection currently covers 1,976 special elections, 90 delayed elections in both chambers, 179 interim appointments, 46 inconclusive ballots, one rerun later set aside, 246 vacancies, 18 expulsions, 29 seat decisions, 58 changes of affiliation, 124 changes in party classifications, 108 contested seats, 6 stages of disputes that left seats open and one statutory succession. For early territorial delegates, the present-day state locates the event. The note names the territory and distinguishes an election from a documented start of service or seating date. Delegates had no floor vote. Some earlier contests are dated to a month or a year. The earlier member may be a member-elect or a predecessor in the previous Congress. Some interim appointees also appear in the later election record. The election date can differ from the beginning of service. Resignations followed by reelection under a different label count once. Convention departures and changes in party membership can precede changes in committee assignments. These records do not measure the daily balance of power. Earlier coverage is selective, particularly legislative selection of senators. Missing records do not establish that nothing changed.

For early returns see Philip J. Lampi’s [A New Nation Votes](https://elections.lib.tufts.edu/), American Antiquarian Society and Tufts University, and the [Mapping Early American Elections XML edition](https://github.com/mapping-elections/nnv-xml). Compare ballots with the numbered notes in the [Biographical Directory of the United States Congress](https://www.govinfo.gov/content/pkg/GPO-CDOC-108hdoc222/pdf/GPO-CDOC-108hdoc222.pdf). The directory often dates the oath or the start of service. Keep election dates at year or month precision when the day is uncertain. A new ballot for the same vacancy counts once. Report different party labels used in the returns and in congressional biographies where relevant.

For inconclusive ballots, the named candidate led the recorded count without gaining the seat in that round. A record can cover repeated legislative votes. For a series recorded together, the date identifies the contest or the final choice. Use the note for earlier rounds. A candidate’s party may be missing from the returns. Vacancies and expulsions name the departing member or member-elect. A seat decision identifies the member or claimant. The note explains how the chamber ruled on the seat or a proposed expulsion. A rerun identifies the winner of a second poll, even when the House ultimately accepted the original result. The name and party on that row identify the person involved. A decision alone does not establish a gain or loss. Appointments generally use the Senate roster’s service start. Oaths, poll dates and legislative choices can fall in different months or years. Follow the notes and linked evidence for exceptions. References to the original officeholder and interim appointees in later election rows trace the same seat. Never add these records to a party seat total. Earlier anchors remain stable after a correction. Read the current event field for classification.

A delayed election fills a term already under way. Examples include state legislatures that had yet to choose senators and House districts still voting to reach a majority. In a redrawn district the earlier member can be a returning representative whose district number changed. Early alignments follow the cited Congress-by-Congress classifications. The 1795 labels trace the formation of organized parties. Disagreements with biographical sources are noted in the entries. An appointee sometimes bridged the interval. A disputed election records a claim that did not lead to service, and a single case can have a return and a decision in different years. The entry for Osmyn Baker dates his seating because the sources give no polling day. Use the Tufts catalog URLs to distinguish individual returns when different records share a legacy identifier.

For contests that seated a challenger use the directory’s date of seating. Cite the House decision separately where the dates differ. See [Hinds’ Precedents, volume 1](https://www.govinfo.gov/content/pkg/GPO-HPREC-HINDS-V1/pdf/GPO-HPREC-HINDS-V1.pdf) and [volume 2](https://www.govinfo.gov/content/pkg/GPO-HPREC-HINDS-V2/pdf/GPO-HPREC-HINDS-V2.pdf). For Senate party alignments, compare the [minor-party chronology](https://www.senate.gov/senators/SenatorsRepresentingThirdorMinorParties.htm) with state rosters. A change in classification can be dated only to a year and may differ from a caucus decision or a party announcement.

The source links distinguish the Senate Historical Office, House Historian, Clerk, Federal Election Commission, election tables and credited archival materials. Tables compiled by Wikipedia contributors are attributed in the source register, with individual links to article histories and [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0). The records use factual fields and original explanatory text.
