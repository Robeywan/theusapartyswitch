# American Political History accessibility review

Reviewed 18 December 2026 against [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/), Levels A and AA. This is a record of the work performed on [the Atlas](https://americanpoliticalhistory.org/). Human verification remains incomplete. No certification or claim of full conformance is made.

## Scope and observations

- The build checked 2,297 generated HTML pages, 24 datasets, 104,466 internal links and 612 tables. It checked title uniqueness, document structure, map link names, references, data, structured metadata and sitemap membership. All 238 year pages contain links for 51 jurisdictions, a total of 12,138 map links.
- Scripted interaction checks covered all 238 timeline years, 60 presidential elections, 169 party profiles, 93 question answers and 1,577 source records. They checked keyboard behavior, focus, citations, updates, map data and the source export.
- Playwright 1.62.1 and axe-core 4.14.1 ran against a local build with Chromium. Each viewport, 1366 and 320 CSS pixels wide, included seven interactive views, 21 representative reading pages and six expanded or changed states. These include a presidential comparison, Senate projections, historical flag information, a guide table, invalid input and a question answer. Static samples include a party, a territory, an early election, a state, the people index, translated titles and a later page of sources. Both widths also followed links from the script-disabled homepage to the year index and 1964 results.
- Browser checks included keyboard focus and visibility, a landscape touch simulation, forced-colors focus, reduced motion, [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), doubled computed text sizes and [text spacing overrides](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html). Enlarging text by CSS is a simulation. The visual review also covered the slider between checkpoints, playback, first and last years, reading order, state selection and the placement of the Ask shortcut.
- Scope ends at outgoing links to third-party sites. No external source publication, operating-system dialog, browser extension or third-party reader is assessed here.

## Reading the results

**Fixed** means a specific barrier was corrected and the affected behavior was checked. **Checked** means the review found no other issue in the sampled behavior. **Open** identifies a remaining human check, including where fixes have already been tested. **N/A** means the applicable feature or situation was absent. These are findings within scope. The 55 rows cover all current A and AA criteria. WCAG 2.2 removed obsolete criterion 4.1.1.

## Perceivable

| Criterion | Level | Result and evidence |
| --- | --- | --- |
| 1.1.1 Non-text Content | A | Fixed, open. Map entries have names and text results. Each map mode has a state table and state picker. Flags have accompanying descriptions and decorative images use empty alternatives or are hidden. Human editorial review of every image in context remains open. |
| 1.2.1 Audio-only and Video-only (Prerecorded) | A | N/A. No prerecorded audio or video player. |
| 1.2.2 Captions (Prerecorded) | A | N/A. No synchronized media. |
| 1.2.3 Audio Description or Media Alternative (Prerecorded) | A | N/A. No synchronized media. |
| 1.2.4 Captions (Live) | AA | N/A. No live media. |
| 1.2.5 Audio Description (Prerecorded) | AA | N/A. No synchronized media. |
| 1.3.1 Info and Relationships | A | Fixed. Results use captions, column and row headers. The table names identify years and projections. Headings, groups and labels are checked on generated pages and interactive examples. |
| 1.3.2 Meaningful Sequence | A | Checked. Navigation, timeline, results, narrative and citations have a usable reading order. Reviewed the narrow layout and script-disabled index route. |
| 1.3.3 Sensory Characteristics | A | Fixed. Map instructions and named states provide a route independent of location, size or color. |
| 1.3.4 Orientation | AA | Checked. Responsive portrait and landscape views, no orientation lock. |
| 1.3.5 Identify Input Purpose | AA | N/A. Search and question fields collect no designated personal data. |
| 1.4.1 Use of Color | A | Fixed. Active controls have a second cue. Links are underlined where needed. Results and changes are explicit in tables, including missing and split results. |
| 1.4.2 Audio Control | A | N/A. No site audio starts automatically. |
| 1.4.3 Contrast (Minimum) | AA | Fixed, open. Strengthened muted text, link and image-overlay colors. Sampled palette calculations are below. All image crops, hover states and browser variations still need human verification. |
| 1.4.4 Resize Text | AA | Fixed, open. Text now wraps in flexible controls and headings. Tested doubled font sizes. Actual browser text-only zoom and platform select menus still need review. |
| 1.4.5 Images of Text | AA | Checked. Headings, article text, button labels and table data are text. Historical illustrations retain contextual labels. |
| 1.4.10 Reflow | AA | Fixed. Flexible layouts and locally scrollable tables replace page overflow. The timeline keeps both endpoints and hides intermediate decorative ticks as space runs out. |
| 1.4.11 Non-text Contrast | AA | Fixed, open. Strengthened input borders, slider thumb, map labels and focus indicators. A forced-colors focus test runs in Chromium. Verify real high-contrast themes and state boundaries with users. |
| 1.4.12 Text Spacing | AA | Fixed. Tested line height 1.5, paragraph spacing 2em, letter spacing .12em and word spacing .16em, including expanded tables and answers. |
| 1.4.13 Content on Hover or Focus | AA | Fixed. State details appear in a stationary readout outside the map. The readout can be dismissed with Escape. Equivalent results remain in the table and state history. |

## Operable

| Criterion | Level | Result and evidence |
| --- | --- | --- |
| 2.1.1 Keyboard | A | Fixed. Checked timeline keys, state navigation, state list, comparison selection, directory return, search, pagination, guide and Ask actions. |
| 2.1.2 No Keyboard Trap | A | Checked. The modal can be closed from the keyboard, restores focus and has visible close controls. Map navigation can be left with Tab. |
| 2.1.4 Character Key Shortcuts | A | Fixed. Single-character map commands are limited to the focused map control. Text fields accept normal typing. |
| 2.2.1 Timing Adjustable | A | N/A. No task deadline, session expiry or timed response requirement. |
| 2.2.2 Pause, Stop, Hide | A | Fixed. Stopped continuous flag motion. Timeline playback is user-started and can be paused by the playback control or Escape. Focus on controls for reading results also pauses playback. |
| 2.3.1 Three Flashes or Below Threshold | A | Checked. No flashing sequence found in the reviewed styles or transitions. |
| 2.4.1 Bypass Blocks | A | Fixed. Skip links become visible on focus. A shortcut reaches the state selector. Static years offer a direct jump past the map links. |
| 2.4.2 Page Titled | A | Fixed. Reviewed dynamic titles, checked unique static titles and recovered 15 incomplete publication names from the records’ own citations. |
| 2.4.3 Focus Order | A | Fixed. Verified focus after changing state, entering and leaving a profile, pagination, invalid input, viewing an answer and closing the dialog. |
| 2.4.4 Link Purpose (In Context) | A | Fixed. Publication names accompany citation IDs. Pagination labels indicate the remaining result count. State links include the jurisdiction and recorded result. |
| 2.4.5 Multiple Ways | AA | Checked. Permanent index pages, search, years, state links, directory filters, evidence links and related records provide several entry routes. |
| 2.4.6 Headings and Labels | AA | Fixed. Source headings identify the work. Fields have names and instructions. A non-checkpoint year now displays a prompt in the checkpoint selector. |
| 2.4.7 Focus Visible | AA | Fixed. Added contrasting outlines and inset indicators where containers could clip focus. Inspected the slider, buttons, skip link and selector. |
| 2.4.11 Focus Not Obscured (Minimum) | AA | Fixed. The Ask shortcut moves below content on short or narrow screens and yields to focused controls elsewhere. Tests check focused elements at their viewport positions. |
| 2.5.1 Pointer Gestures | A | Checked. Controls use single-pointer actions. No multipoint gesture or path is necessary. |
| 2.5.2 Pointer Cancellation | A | Checked. Reviewed native controls and click activation. Moving the pointer over a state previews information without committing a selection. |
| 2.5.3 Label in Name | A | Checked. Reviewed icon-only buttons, abbreviated year steps, visible map abbreviations, directory themes and alphabetical links. |
| 2.5.4 Motion Actuation | A | N/A. No physical movement of a device or user is required. |
| 2.5.7 Dragging Movements | AA | Fixed. Single presses, step buttons, quick jumps, the year picker and state selector provide alternatives to dragging or precise map targeting. |
| 2.5.8 Target Size (Minimum) | AA | Fixed, open. Enlarged or separated small controls, map references, reading links and grid entries. Small map shapes have a selector alternative. Physical touch verification remains open. |

## Understandable and robust

| Criterion | Level | Result and evidence |
| --- | --- | --- |
| 3.1.1 Language of Page | A | Checked. English is declared throughout the site. |
| 3.1.2 Language of Parts | AA | Fixed, open. Added Spanish and Hawaiian language markup to 38 identified titles or portions of titles. Other quotations and pronunciations need editorial and assistive technology review. |
| 3.2.1 On Focus | A | Checked. Tabbing to a control does not automatically navigate away. State focus previews are dismissible. |
| 3.2.2 On Input | A | Checked. Filters and year controls update the relevant content in place. Profile navigation and opening links require deliberate activation. |
| 3.2.3 Consistent Navigation | AA | Checked. Shared navigation is ordered consistently within the interactive and reading templates. |
| 3.2.4 Consistent Identification | AA | Checked. Shared controls and repeated links identify the same actions across views. |
| 3.2.6 Consistent Help | A | Checked. The header Ask control retains its position among other navigation items. The extra shortcut has a consistent placement for the current viewport. |
| 3.3.1 Error Identification | A | Fixed. Blank and over-limit questions provide textual feedback associated with the input. Empty searches provide status text. |
| 3.3.2 Labels or Instructions | A | Fixed. Required input and the 600-character question limit are described before submission. Search, year and state controls have specific labels. |
| 3.3.3 Error Suggestion | AA | Fixed. The question form explains what to enter or shorten and allows revision. Tested recovery from invalid input to an answer. |
| 3.3.4 Error Prevention (Legal, Financial, Data) | AA | N/A. No binding submission, transaction, stored record change or test submission. |
| 3.3.7 Redundant Entry | A | N/A. No multistep task requires re-entry of previously supplied information. |
| 3.3.8 Accessible Authentication (Minimum) | AA | N/A. Public reading and search have no sign-in step. |
| 4.1.2 Name, Role, Value | A | Fixed, open. Verified control names, selected, pressed and expanded states, tab relationships and modal controls. Native assistive technology behavior still requires review. |
| 4.1.3 Status Messages | AA | Checked, open. Status text covers changes in map year, selection, search results and errors. Actual speech timing and repetition need listening tests. |

## Test results and further verification

The release run completed 68 rendered axe scans with zero reported violations under the WCAG A and AA tags. The two separate script-disabled reading journeys also passed. The browser suite treats failed scans, missing dependencies, execution errors, failed focus or layout assertions and reported violations as release failures.

Axe marked 45 rule results incomplete across the scans. Those are repeated review requests across widths and states. The 14 label checks concerned previous and next election chevrons, the dialog close symbol, and alphabetical links. The symbols have action names, and alphabet links include the visible letter in the accessible name. The remaining 31 checks concerned contrast, including layered backgrounds. CSS review and spot calculations found a text contrast of 13.16 to 1 for the cream brand on navy, 11.31 to 1 for its gold subtitle, and 7.25 to 1 for the blue links on alternating reading table rows. These calculations use the declared solid colors. They cannot verify every photograph, gradient, interactive state or device.

Before a conformance determination, complete the following checks with people using assistive technologies.

1. With a desktop and a mobile screen reader, follow a year through a state comparison, find a party and citation, then return to the originating result. Listen for table headers, language changes, state and year announcements, and focus placement. Screen reader speech was kept off during this review.
2. Use physical phones and tablets in both orientations, real browser zoom up to 400%, text resizing to 200%, high contrast themes and keyboard-only navigation. Check controls near viewport edges, native selection menus and scrollable data regions.
3. Verify all illustrations in context, color samples over imagery in every state, and language changes within historical quotations. Review any new findings against the [W3C guidance](https://www.w3.org/WAI/WCAG22/Understanding/).

The [release instructions](../../README.md#reading-pages-and-development-checks) describe installation. Run `node tools/build.cjs` and `node tools/check.cjs` from the repository root. The [browser checks](rendered.cjs) enumerate the tested pages and interactions. Extend the sample whenever a layout, content type or workflow changes.

## Archival party-profile expansion

The release adds eight profile sections, nineteen source records and five images with captions, contextual alternatives and rights information. The figures appear in the interactive directory and in the initial HTML of their permanent reading pages. The public party data and Article structured data link the images to their source records.

The release suite covers all eight new reading sections and the Hawaiʻi certificate in the interactive directory at 1,366 and 320 CSS pixels. It checks that the images decode at their stated dimensions and fit the viewport. It exercises keyboard focus on an archival citation in the interactive directory and follows the Free Soil image citation from a script-disabled reading page to its record and backlink. The local run completed 86 axe scans with zero automated violations. Axe returned 47 review results across the site.

The image subjects and wording were checked against the five archival files and their descriptions. The Free Soil print was visually reviewed in the narrow reading layout, and the Wilcox certificate and credit were reviewed in the interactive desktop layout. Physical-device and native screen-reader checks remain open. Narrator stayed off.

## Party profiles on ballots and governing rules

Eight additional sections and 25 citations were added to the party directory. Five archival images have contextual alternatives, visible captions and credits, and links to their source records and rights. The reading pages, public datasets and structured data were regenerated from the same records.

The release checks verified 2,346 HTML pages, 24 public datasets and 1,621 sources. There were 104 rendered axe scans at 1,366 and 320 CSS pixels with zero automated violations, plus two script-disabled reading journeys. The browser suite covered all eight new sections and followed the Lockwood image credit by keyboard in the interactive directory. Axe reported 49 rule results for manual review across the site, including shared contrast and label checks.

The five image alternatives were checked against the archival files and catalog descriptions. The rendered Lockwood figure was reviewed on desktop. The Puerto Rico section was reviewed at 320 CSS pixels, where keyboard activation followed the image credit to its source and backlink with JavaScript disabled. Native screen-reader and physical-device checks remain open. Narrator stayed off.

## State, territorial and municipal party histories

This expansion covers eight party sections, 27 source records and four archival figures. The initial HTML and corresponding public data include the new text, captions, alternative text and citations. The Utah figure links to its archival exhibit, with the act’s transcript cited in the section.

The release checks verified 2,375 HTML pages, 24 public datasets and 1,648 sources. The rendered suite covered all eight sections at 1,366 and 320 CSS pixels. It ran 122 axe scans with zero violations, plus both script-disabled reading journeys. The interactive test followed the Utah document credit to its record and backlink with the keyboard. Axe reported 51 rule results for manual review across the site, including shared contrast and label checks.

All four image alternatives were compared with the archival images and their catalog information. The Seattle figure and credit were reviewed on desktop. The Utah reading layout, image and focused credit were reviewed at 320 CSS pixels, and the image credit and backlink worked with scripting disabled. Native screen-reader and physical-device checks remain open. Narrator stayed off.

## New state and local organization profiles

The release adds four party profiles, expands four existing profiles, and includes 33 source records and five archival figures. The new profiles are linked from the directory and from related histories. The same records generate the sitemap, structured data and downloadable catalog.

The checks verified 2,416 HTML pages, 24 public datasets, 1,681 source records and 173 party profiles. The browser suite ran 140 axe scans at 1,366 and 320 CSS pixels with zero reported violations. It exercised keyboard search and the new-profiles filter, then followed a new party’s image credit to the record and backlink. The script-disabled journeys followed new and existing directory links to their citations. Axe returned 53 rule results for manual review across the site, primarily shared contrast and labeling checks.

All five image alternatives were reviewed against the photographs and catalog descriptions. Visual checks covered the Chicago courthouse photograph on desktop and the Pennsylvania Capitol stereograph with its focused credit at 320 CSS pixels. Following that credit to its source and backlink worked with JavaScript disabled. Native screen-reader and physical-device checks remain open. Narrator stayed off.

## Party Evolution images and four state and local parties

The directory adds four profiles, 31 historical source records and four credited images. Party Evolution presents three images in each of its 32 periods. The illustrations, captions, rights and image records are accessible from the reading edition and the public years dataset. The release verifies 2,497 HTML pages, 24 datasets, 1,751 source records and 177 party profiles.

The rendered release suite runs 156 axe scans at 1,366 and 320 CSS pixels. The interaction checks switch every period, decode the three assigned images, verify their dimensions and layout, and follow an image citation by keyboard. The script-disabled journeys follow the Baltimore directory record and the 1959 gallery through their image records and backlinks. Axe identified 61 incomplete rule results for human review across the suite, including shared layered-background contrast and label checks.

Visual review covered the default gallery in both viewports, the first period’s portrait and focus treatment, and the new Baltimore and Philadelphia profile figures. The alternatives were compared with the archival images and their catalog records. The gallery has visible captions, descriptive records and license links for the two Creative Commons photographs. Native screen-reader and physical-device checks remain open. Narrator stayed off.

## Chicago, Wisconsin, South Carolina and New Orleans profiles

Four new directory profiles have seven citations apiece, drawing on 27 additional source records and one existing record. Five archival figures have contextual alternatives, visible captions and provenance. The site checks verified 2,530 HTML pages, 24 public datasets, 1,778 source records and 181 profiles.

Chromium and axe ran 166 scans across the 1,366 and 320 CSS pixel viewports with zero reported violations. The suite decoded all five figures, checked the Morrison campaign credit by keyboard in the interactive directory, and followed its credit and backlink with JavaScript disabled. Axe returned 63 incomplete rule results for human review, including shared contrast and label checks. The public plugin passed nine protocol tests and 21 browser accessibility cases.

All five alternatives were checked against the images and archival records. Visual review covered the Morrison letterhead at both widths and the Taylor and Butler portraits at 320 CSS pixels. All four new profiles reflowed with increased text spacing at 320 CSS pixels and with 200 percent text sizing at 683 CSS pixels. Native screen-reader and physical-device checks remain open. Narrator stayed off.

## Arkansas, Idaho, San Francisco and Kansas City party profiles

The four profiles use 29 new source records and two existing records. Each page includes an archival portrait with contextual alternative text, a caption, a credit and provenance. The site checks verified 2,566 HTML pages, 25 datasets, 1,807 source records and 185 profiles.

Chromium and axe ran 176 scans across the 1,366 and 320 CSS pixel viewports with zero reported violations. The rendered checks decoded the four portraits, followed the Taylor portrait credit by keyboard in the interactive directory, and followed the Gage portrait citation and backlink with JavaScript disabled. Axe reported 65 incomplete rule results for human review, including shared contrast and label checks. The public plugin passed nine protocol tests and 21 browser accessibility cases.

The portraits and image alternatives were reviewed against the archival records. Visual review covered the Taylor portrait on desktop and the Gage and Dubois portraits at 320 CSS pixels. All four pages reflowed with increased text spacing at 320 CSS pixels and with 200 percent text sizing at 683 CSS pixels. Several original archive hosts restricted direct automated requests. The cited records were identified through archive catalogs and indexed copies. Native screen-reader and physical-device checks remain open. Narrator stayed off.

## Oregon Independents, Alabama Jeffersonians, County Democracy and Milwaukee Fusion

Four new profiles use 29 source records. Five archival figures have contextual alternative text, visible captions and credits, and links to the original evidence and rights. The checks verified 2,602 HTML pages, 25 public datasets, 1,836 source records and 189 profiles.

Chromium and axe ran 186 scans at 1,366 and 320 CSS pixels with zero reported violations. The rendered suite decoded the images, followed the New York cartoon credit by keyboard in the interactive directory, and followed the Oregon newspaper credit and backlink with JavaScript disabled. Axe reported 67 incomplete results for human review, including shared contrast and label checks. The public plugin passed nine protocol tests and 21 browser accessibility cases.

## December 25 election review and four state and local party profiles

The automated checks verified 2,670 HTML pages, 25 datasets, 112,035 internal links, 613 tables, 1,894 sources and 193 profiles. The updated coverage includes the 2026 homepage, its Senate table and Alaska’s state-selection panel, historical deep links, and the new Washington, South Dakota, Reading and New York profiles. The script-disabled journey follows the home link to the 2026 Senate reading page and reaches the certified Alaska result. The public plugin passed nine protocol tests and 21 browser accessibility cases.

Chromium and axe ran 202 scans at 1,366 and 320 CSS pixels with zero reported violations. Axe returned 75 incomplete rule results, including contrast over shared layered backgrounds and label checks, for manual review.

Visual and keyboard review covered the initial 2026 map, the previous and next election buttons, the Home link from 1964, and the ten figures with their credits and source links. The four profiles reflowed at 320 CSS pixels with custom text spacing and at 683 CSS pixels with 200 percent CSS text sizing. All ten alternatives were checked against the archival records and the displayed images. Third-party archive viewers, physical devices and native screen-reader testing remain outside the completed checks. Narrator stayed off.

The five alternatives were checked against the archival images and source records. Visual review covered the New York cartoon at desktop width and the Oregon newspaper and Kolb portrait at 320 CSS pixels. All four profiles reflowed with increased text spacing at 320 CSS pixels and with 200 percent text sizing at 683 CSS pixels. Some original archive URLs restricted direct scripted requests. Their catalogs and indexed records provided independent reference points. Native screen-reader and physical-device checks remain open. Narrator stayed off.

## Illinois and Colorado Farmer–Labor, Schenectady and Oklahoma Socialists, and New Mexico’s People’s Constitutional Party

This update adds five permanent profiles, 43 source records and 11 archival figures. The build produced 2,722 HTML pages and 25 public datasets with 198 profiles and 1,937 sources. Release checks cover structured data, sitemap discovery, source and related-profile links, and Chromium with axe at 1,366 and 320 CSS pixels.

The rendered suite covers all five profiles in the interactive directory and in the reading edition. It checks image loading and dimensions and follows archive credits to their source records. The script-disabled keyboard journey opens the New Mexico profile from the directory, follows the Tijerina poster credit and returns along the source backlink.

The archival review compared all 11 alternatives and captions against the images and records. The browser review covers keyboard focus on credits, desktop and narrow layouts, increased text spacing at 320 CSS pixels and simulated 200 percent text resizing at 683 CSS pixels. Native screen-reader testing, physical-device testing, and the human follow-up to incomplete axe contrast and label results remain open. Narrator stayed off.

## Presidential and vice-presidential officeholders on the timeline

The timeline shows who served in each calendar year from 1789 through 2026. The year pages and public year dataset carry the same names, month of a transition and source citations. This includes non-election successions and vice-presidential vacancies. The research plugin can find and cite these year records through its existing search and fetch tools.

The release checks exercise the 2026 homepage, moving backward by keyboard from 1964 to the 1963 succession, and reading the current year with scripts disabled. The keyboard suite checks the source link and rendered officeholder entries for all 238 years. Visual review covers the 1974 succession and vice-presidential vacancy at 1,366 and 320 CSS pixels, including following the officeholder source link by keyboard. Native screen-reader and physical-device checks remain open. Narrator stayed off.

## Party connections and archival evidence across the directory

The directory’s 198 profiles now contain 120 cited comparisons, coalitions, rivalries, splits or other documented connections. Each connection has a paired link in the reading pages and the interactive directory. The public party datasets and the research plugin return the relationship with citations. The update adds 20 archival figures, including 19 new images and one archival poster used in a second relevant profile. The generator checks image credit, provenance, alternative text, structured metadata and citation backlinks.

The release suite checks the roster of linked records and the new directory workflow. It follows a party connection by keyboard in the interactive directory, follows the Liberty and Free Soil comparison with scripts disabled, and decodes representative new figures and opens their cited sources at 1,366 and 320 CSS pixels. The manual browser review covers each added figure and its alternative, visible credit and rights link in the reading edition. Native screen-reader and physical-device checks remain open, together with human review of incomplete axe results on labels and contrast. Narrator stayed off.

## Annual executive roster and portraits

The timeline and all 238 reading pages pair the president and vice president with four cabinet portfolios. The 1947 page distinguishes the War and Defense posts. The year data includes appointments, parties, biographies and portrait rights. Elected terms retain the month of succession or vacancy. The cabinet records cover principal service by calendar year, with John Jay’s interim role and Todd Blanche’s acting service labeled.

The release checks cover names and office order for every year, the 401 portrait records and their public source and rights links, JSON-LD image credits, cabinet coverage, party changes, successions and vacancies. Chromium and axe cover the shared header and reading pages at 1,366 and 320 CSS pixels, including the 1841, 1947 and 1974 records. The script-disabled path checks the 2026 names, layout and portrait credits. The research plugin checks include cabinet searches and year record retrieval.

Visual review covered the thumbnails and the interactive and reading layouts. Chromium touch emulation, keyboard year changes, the accessibility tree, focus on the sources link, portrait decoding and travel to the reading page passed at 1,366, 768, 390 and 320 CSS pixels. At tablet width the 1947 comparison initially split some party labels within words. The revised layout wraps portraits above the text in tight columns and aligns office headings. The lowest measured text contrast on the roster background was 10.22 to 1 across five sampled widths. Forced colors were spot-checked. Native screen-reader and physical-device testing and human review of axe’s incomplete items remain open. Narrator stayed off.

## Officeholder biographies and quick views

The timeline and all 238 year pages link the name and portrait together, with one focus stop per appointment and no link for a vacancy. The directory and 361 static biographies cover 422 periods of service. A person can appear twice in the same year in different jobs. The public data and research catalog identify the term, its historical account, its sources and the credited portrait.

The release check verifies every annual link, every term, sources, credits, unique accounts, structured data and the sitemap. Chromium and axe exercise both officeholder dialogs, the new surname index and representative profiles at 1,366 and 320 CSS pixels, including enlarged text and text spacing. The script-disabled test follows a cabinet biography from the 2026 page and returns to a year through the service record. The plugin test follows separate terms for the same person and checks citations.

Keyboard and touch-emulation checks at 1,366, 768, 390 and 320 pixels covered both of Johnson’s 1963 offices, opening by name or portrait, closing by button or Escape, restored focus, a cabinet permalink, the directory and Jefferson’s three roles. Review of the first scan identified link names that did not match the visible text. The revised link derives its name from its contents. Chromium’s accessibility tree and the focused axe retest confirmed the change. Portraits on the reading pages use local URLs and the release check verifies decoding. Native screen-reader and physical-device review and human review of remaining automated uncertainties are still open. Narrator stayed off.

## Federal service histories and archival illustrations, December 2026

The review covers 361 people and 422 separate appointments. The same history and documentary references appear in the year selector’s dialog, the permanent biography with JavaScript disabled, the public data and the research catalog. The 116 additions include 64 historical photographs, 51 archival records and a map. Each has a local copy, an alternative, context, a credit and a link to its source. Source links point outside the Atlas and the receiving institutions control the accessibility of their scans.

Local Chromium checks exercised every year and every appointment at 320 CSS pixels, including names, portraits, detail text, citation targets and keyboard focus return. They also exercised 320, 390, 768 and 1366 pixel layouts with simulated touch, keyboard navigation, forced colors, reduced motion and enlarged text with additional spacing. Screenshots were reviewed for the dialog, full profile, and inline photographs. The local checks passed. The public release requires the complete generated-output, keyboard, discovery and axe suites. The checks compare each term with the source record, credits and JSON-LD, and exercise representative photo, manuscript, multiple-office and script-free paths at both release widths.

Human verification remains incomplete. A screen-reader user should confirm reading order, heading travel, repeated figure links and focus return. Physical touch devices, browser zoom and high contrast should be checked on real hardware. Windows Narrator remains off. Automated results do not establish WCAG conformance.

The illustrated release completed 260 axe scans at 1366 and 320 pixels with no automated violations and both script-disabled reading paths passed. The 94 incomplete rule results still require human review. The log identified none on the new biography or dialog checks. An additional script-disabled pass checked the text, links, image dimensions, credits and horizontal fit of all 361 biographies at both widths. Keyboard checks followed all seven links in Jefferson’s illustrated dialog at 320, 740 and 1366 pixels, including landscape orientation, and confirmed focus return and the accessible names. After reviewing external access, we selected the White House transcript of Powell’s U.N. address, the GovInfo copy of the Doha agreement and the National Archives photograph of the Fort Myer crash. The release workflow reruns all required checks after these source changes.


## 26 December 2026 · Installable atlas and additional biography evidence

The new material covers 170 terms for 159 people with 195 credited images, including 84 document facsimiles. Each of the 422 terms now has a primary-source section. The install link on the home page, browser-specific instructions, standalone state, offline fallback, recent reading list and its clear action use native controls and text. Offline reading is limited to this browser on this device. The atlas stores its shell and a bounded set of recent public readings and images. Outside archives require a connection.

Local Playwright checks visited all 361 profiles at both 320 and 1366 CSS pixels with scripts disabled. All 722 visits, 622 image checks, and 844 service sections passed. Separate tests exercised 953 search queries, 1,781 timeline links across 238 years and the 422 distinct appointment dialogs at narrow width. Keyboard, playback, focus return, forced colors, enlarged text, reflow and simulated touch paths passed at the tested sizes. We visually checked selected mobile layouts and reviewed image sheets, page numbers and caption accuracy. The research service passed 11 tests plus 21 browser cases and its keyboard and script-disabled checks.

The Chromium installability check and six desktop and narrow axe scans for the app passed locally. These paths exercise keyboard cancellation and focus return using a simulated prompt, installation guidance, an offline biography and picture, offline fallback and clearing saved pages. The release checks also run these paths with the complete site and retain the final counts, errors and incomplete rule results in the build log. Review incomplete results manually.

Human verification is incomplete. Test with screen-reader users, real mobile and tablet devices, native browser installation and removal, platform zoom, contrast settings and offline relaunch. Check announcement order, focus and the distinction between reading locally and following an external citation. Windows Narrator was left off. Automated scans do not establish WCAG conformance.

An initial release run halted on the old single-image assumption in the script-disabled path. Reviewing the photographs revealed five repeated images on individual biographies and a sixth repeated elsewhere. Six distinct archive selections now replace those copies. Tests guard against duplicate source records within a term and duplicate image files, and verify each Rubio photograph, alternative and credit. The release suite must pass again with these fixes. Additional isolated Chromium checks confirmed a cold offline restart with two saved illustrations, an update preserving recent reading, replacement of the oldest reading past 40 pages, a 160-image limit and clearing both reading stores. At 320 and 1366 pixels the new installation panel had text contrast of at least 11:1 against its background. Visual and accessibility-tree inspection confirmed the controls and status text at both widths. The first run's incomplete results and any remaining manual work should be reviewed alongside the final release log.

## 26 December 2026 · Additional evidence for every remaining portrait-only term

This change adds 201 distinct illustrations with credits and alternatives across 166 service histories for 155 people. The generator now accepts JPEG and PNG archive files. Checks require at least one historical figure for each of the 422 entries and retain title, source, rights, image identity, citation, HTML and structured data checks. Added eight representative accounts to the desktop and narrow rendered suite and a research tool regression test for Joseph Barr’s 1969 testimony.

The local Chromium checks opened all 361 permanent biographies with scripts disabled at 320 and 1366 CSS pixels. All 722 pages and 1,024 evidence image loads passed checks of text, headings and links, picture dimensions, captions, credits and reflow. Across 238 years, all 1,781 name and portrait links and 422 distinct dialog accounts were checked at 320 pixels. The keyboard, focus return, simulated touch, playback, forced colors, text enlargement and link workflows passed at the tested sizes. At 320, 390, 768 and 1366 pixels, ten selected new accounts also passed checks of accessible link names, image loading, focus travel, 200% type with WCAG text spacing, and forced colors without scripts. The first extra test stalled during stylesheet injection on a script-disabled page. Applying the same spacing and size changes through the test harness and checking the computed size resolved the stall. All 40 cases ran again successfully.

Inspected the new source pages, image contact sheets and selected narrow and desktop layouts, including Gilpin, Johnson and Fessenden. The research plugin passed 11 automated tests and 21 browser cases, plus name and year lookups for 361 biographies and 953 cabinet queries. Full release checks run on the generated output before publication and again in CI. See the release log for the final scan count and any axe results needing review. Narrator was left off. Live screen-reader testing, physical touch devices, and human evaluation of incomplete rules and untested combinations remain outstanding. Automated results do not establish WCAG conformance.

## 26 December 2026 · App installation and offline biographies

The app now shares its manifest, icon and installation path across the homepage and all 3,127 public reading pages. The offline collection is generated from the public biography pages and retains their headings, service anchors, descriptions, citations and credits. The existing limits on recent reading and images remain in effect. Clearing recent reading preserves the collection. An internet connection is still needed for external archives and unsaved pictures.

Chromium and Playwright checks covered a direct visit to a biography, manifest discovery, keyboard and simulated touch access, prompt cancellation, a simulated installation event, offline shortcuts, a first-time biography visit offline, saved pictures, the fallback page, clearing recent pages and reconnecting. Ten focused axe scans at 320 and 1366 CSS pixels reported no violations. Four incomplete results concerned contrast over images and timeline control names. The full release checks run again locally and in CI. The tests check all public links, term anchors and evidence in the generated offline collection and run axe and text spacing tests without allowing scripts in the offline pages.

All 361 offline biographies and 422 terms were checked in Chromium at both widths for response policy, headings, service anchors, stylesheet availability and reflow. An upgrade test using the previous release confirmed that the update notice appeared while the previous tab was open. After closing and reopening, the browser retained the saved reading list, activated the new offline collection and removed the old app cache.

Inspected the launcher, installation instructions and offline text layouts. The launcher uses a solid background with a calculated text contrast of 11.3 to 1. Additional tests covered offline navigation and skip links in forced colors at 320, 390, 768 and 1366 CSS pixels. Physical installation, OS-specific shortcuts, real assistive technology, touch devices and other browsers still need human checks. Narrator remained off. Automated checks alone do not establish conformance.

### Public cache behavior

The first production check found that Chromium could supply a recent HTTP response for ten minutes and repopulate the app’s recent list after clearing it offline. The test server now sends the same cache lifetime as the host. The worker requests revalidation for recent pages and images before recording them. The checks wait for both the page and portrait to be stored, verify deletion of both recent caches and require the text edition on a fresh offline request for the cleared biography. A separate local upgrade check confirmed that the app continues to preserve existing reading lists on an ordinary update.

## 26 December 2026 · Biographical evidence for the remaining 86 short accounts

The 82 affected people include four with two distinct offices or appointments in this batch. A check now requires a separate context paragraph for every one of the 422 appointments. The generator and release tests compare each narrative, image, credit, original link and cited document across the permanent pages, structured records and offline text. Only public educational material was used. Descriptions and dates distinguish contemporary photographs from later illustrations and published transcriptions.

Chromium and Playwright exercised all 361 biographies at 320 and 1366 CSS pixels with JavaScript disabled. The checks compared the 422 service sections, 619 credited illustrations, captions and source links at each width, decoded each image and checked reflow. Both widths passed. Tests of the timeline covered 1,781 profile links from 1789 through 2026, all 422 dialogs, navigation by name or portrait, citation and image parity, automatic pause and keyboard focus on return. Twelve sample terms also passed at 320, 390, 768 and 1366 pixels with simulated touch available, increased text spacing, 200% type, forced colors, reduced motion and keyboard travel between original sources.

The visual review included the historical image and document sheets, then desktop and narrow screenshots of the airlift photographs, Monroe letter, Stanton notice and White House signing. Captions, sources and multiline credits remained readable in the reviewed states. The research plugin checks include the text, illustration credit, alternative text and sources for Stanton and the statute in Jefferson’s presidential term.

The release hook regenerates the site and runs the static, data, offline, keyboard and rendered axe checks before committing. Findings marked incomplete by axe still need human review. Accessibility tree checks do not establish the behavior of an actual screen reader. Narrator stayed off. Live screen-reader review, physical touch devices, real browser zoom and a manual audit of third-party viewers remain unverified. No WCAG conformance claim is made.

## 27 December 2026 · Officeholders with limited primary evidence

Revised 30 accounts, from John Marshall at State through Lawrence Summers at Treasury. The release checks now protect a minimum of 676 illustrations and 852 distinct primary record URLs across the biographies. Seven additional terms are part of the rendered release suite. The plugin test also checks the Brooklyn Bridge decision in John Rawlins’s text, archival credit and court record.

Playwright and Chromium checked all 361 pages with JavaScript off at 320 and 1366 CSS pixels. All 422 terms matched the underlying accounts and links at both widths. All 676 illustrations decoded with the expected dimensions, alternatives, captions and credits. A separate axe scan of all 30 changed pages at both widths returned no violations, incomplete rules or test errors. Measured contrast for the checked narrative, source and caption text ranged from 7.85 to 13.36 against the page background.

Sixteen revised terms passed keyboard, accessibility tree, reflow, doubled type, text spacing, forced colors and reduced motion checks at 320, 390, 768 and 1366 pixels with touch enabled. The timeline checks covered 1,781 links and 422 distinct dialogs at each of two widths, including opening a profile, pausing playback and returning focus. The plugin release checks passed 11 tool tests and 21 browser cases, including keyboard navigation, enlarged text and reading with scripts disabled.

Visual review compared the scans and pictures with their descriptions. For example, the Suez share itself reads 250 francs. Desktop and narrow screenshots included the bridge print and court opinion, the Charleston marble invoice, the Army damage report, the Kosovo briefing and the Senate debate. Narrator remained off. A live screen reader, physical touch devices, real browser zoom and external archive viewers still require human review. The separate sitewide release scan also reports incomplete rules for manual review. These results do not establish WCAG conformance.

## 27 December 2026 · Cabinet and vice presidential records

Revised 30 terms on 29 pages, including Lewis Cass at War and at State. The release tests protect at least 736 illustrations and 906 distinct primary source URLs and include seven more term views. The plugin regression test checks that Cass’s two accounts retain their own records and credits.

In Chromium with Playwright and scripts disabled, all 361 biographies at 320 and 1366 CSS pixels matched the public data for 422 terms. The images decoded with the expected dimensions, alternatives and credits. Axe returned no violations, incomplete results or test errors on the 58 revised page views or the 60 corresponding timeline dialogs. Text contrast measured 7.85 to 13.36 on the pages and 8.23 to 13.95 in the dialogs. Each dialog illustration was scrolled into view and decoded. Checks included emulated touch, keyboard opening, Escape and focus restoration, dialog names and links to full accounts.

At both widths, the timeline tests covered 1,781 links and 422 distinct dialogs across 238 years, with playback pause, focus return and reflow. Sixteen revised terms also passed at 320, 390, 768 and 1366 pixels with 200% text, adjusted spacing, forced colors, reduced motion, accessible names and keyboard traversal. Visual inspection of source images, desktop and narrow screenshots included the Georgia map, Cinqué portrait, 1800 electoral tally, Cass’s ship rescue letter, Nixon’s motorcade and a White House meeting.

The plugin test caught a lost explanation of minority rights in Jefferson’s manual. That explanation was restored. All 11 tool tests and 21 browser cases passed. The offline test now forces a new navigation when revisiting two fragments of the same document. It verified all 30 updated accounts, links and credits offline with nine direct visits at 320 pixels.

Run the separate sitewide build and accessibility checks before publishing. Incomplete contrast and label checks on other surfaces still require human review. Narrator stayed off. Live screen-reader behavior, physical touch devices, real browser zoom and accessibility of third-party archives remain unverified. This review does not establish WCAG conformance.

## 27 December 2026 · Cabinet decisions and William Rufus King

Expanded 29 terms for 28 people, including separate accounts of Samuel Dexter’s work at War and Treasury. Seven more term views are now part of the release check. The evidence tests require at least 794 illustrations and 959 distinct primary source URLs. The plugin checks both Dexter letters and the repository credits for each.

Playwright checked all 361 biography pages without JavaScript in Chromium at 320 and 1366 CSS pixels. The 722 page visits covered 422 terms at each width and verified 1,588 image instances against the public records. Axe reported no violations, incomplete results or execution errors on the 56 changed page views and 58 corresponding dialog views. Measured text contrast ranged from 7.85 to 13.36 on the pages and 8.23 to 13.95 in the dialogs.

The timeline test exercised 1,781 links and 422 unique appointments across 238 years at each width. The focused tests covered keyboard and emulated touch opening, Escape, focus restoration, names, links, pause and all dialog illustrations. Sixteen terms also passed at 320, 390, 768 and 1366 pixels with 200% text, spacing overrides, forced colors, keyboard traversal and scripts disabled. Image and screenshot review included Dexter’s manuscript, the Maine banknote, four 1919 front pages, Taft’s report and the Mayaguez photographs.

The local offline test verified all 29 changed accounts, documents and image credits plus nine direct visits at 320 pixels. The plugin passed 11 tool tests and 21 browser cases. Keep the full release check in place for publication. Other sitewide contrast and label results await human review. Narrator stayed off. Live screen-reader checks, real device touch and browser zoom and the accessibility of external archives remain incomplete. These results do not establish WCAG conformance.

## 27 December 2026 · Primary documents for every term

Expanded 37 biographies with 74 illustrations and 80 new primary source URLs. The release test now requires two separate primary documents per term, disregarding page fragments when counting documents. It also checks for at least 868 illustrations and 1,039 distinct primary links. Eleven additional term views joined the rendered release checks. The plugin test covers Robert Todd Lincoln’s harbor survey, the cited page and the map credit.

Playwright visited all 361 biographies in Chromium with scripts disabled at 320 and 1366 CSS pixels. All 722 visits passed, covering 422 terms at each width and 1,736 illustration instances. Axe found no violations, incomplete checks or test errors across 74 updated page views and 74 corresponding dialogs. Text contrast measurements ranged from 7.85 to 13.36 on the pages and from 8.23 to 13.95 in the dialogs.

At each width, the timeline tests exercised 1,781 name and picture links across 238 years and 422 unique appointments. Dialog checks included keyboard and simulated touch, accessible names, citations, image loading, Escape, pause and focus return. Twenty-one terms passed checks at 320, 390, 768 and 1366 pixels with scripts disabled, keyboard traversal, forced colors, doubled text sizes and spacing overrides. Visual review included the Saco River map, Polk’s diary, the War Department letters, the West Point print, Bell’s reporting provisions and the Shipp opinion.

All 37 accounts passed the local offline check for text, citations, captions and credits. Fourteen direct offline visits passed at 320 pixels. The plugin passed 11 tool tests and 21 browser cases. Other sitewide contrast and label findings remain open for human review. Narrator stayed off. Live screen-reader use, physical touch devices, browser zoom and external archives remain unverified. These checks do not establish full WCAG conformance.

## 27 December 2026 · Shorter cabinet and vice presidential biographies

Expanded 24 terms and added 48 credited pictures. The new citations include 61 primary source URLs new to the atlas, counting separate pages within a volume. The release checks now require at least 916 illustrations and 1,100 primary source links. Seven more officeholder views joined the rendered checks. The plugin test verifies James Byrnes’s account of the wheat negotiations, the diplomatic record and Abbie Rowe’s photograph.

Playwright and Chromium checked all 361 biographies with scripts disabled at 320 and 1366 CSS pixels. The 722 visits covered 422 appointments per width and 1,832 illustration instances. Axe found no violations, test errors or incomplete checks on the 48 changed page views and 48 corresponding timeline dialogs. Measured text contrast ranged from 7.85 to 13.36 on reading pages and 8.23 to 13.95 in dialogs.

At both widths the timeline checks exercised 1,781 name and picture links across 238 years and all 422 appointment dialogs. Tests included keyboard and simulated touch, accessible names, images, citations, pause, Escape and focus return. Sixteen updated accounts passed script-disabled checks at 320, 390, 768 and 1366 pixels with keyboard navigation, doubled type, spacing overrides and forced colors. Visual review included the Port Clinton survey, Byrnes’s occupation map, the Wilson and Armstrong engravings and the reconstruction of Coolidge’s oath.

Offline tests verified the text, citations, captions and credits for all 24 accounts and eleven direct visits at 320 pixels. The plugin passed 11 tool tests and 21 browser cases. Existing sitewide contrast and label findings still require human review. Narrator remained off. A live screen reader, physical touch devices, browser zoom and external archive accessibility remain unverified. These checks do not establish full WCAG conformance.

## 27 December 2026 · Cabinet and vice presidential decisions in the records

Expanded 24 accounts with 51 credited images, including 22 document pages. Added 81 primary source links to 65 distinct web pages or files, counting links to specific PDF pages separately. The automated checks now require at least 967 illustrations and 1,181 primary source links across the officeholders. Seven additional appointments joined the rendered tests. A plugin regression test checks Charles Devens’s opinion on Army pay, the link to his reply and the Library of Congress credit.

Chromium and Playwright loaded all 361 biography pages without JavaScript at 320 and 1366 CSS pixels. All 722 visits passed, covering 422 terms at each width and 1,934 illustration instances. Axe found zero violations, errors or incomplete checks in the 48 revised page views and 48 corresponding timeline dialogs. Text contrast measured 7.85 to 13.36 on the pages and 8.23 to 13.95 in the dialogs.

At each width, checks exercised 1,781 timeline name and picture links across 238 years and 422 appointment dialogs, including keyboard and simulated touch, image loading, source links, automatic pause, Escape and focus restoration. Sixteen revised entries also passed at 320, 390, 768 and 1366 pixels with scripts disabled, doubled type, spacing overrides, keyboard navigation and forced colors. Visual review covered the 1922 railroad workers, Devens’s pay certificate, the Cherokee Phoenix, Hughes and the unfinished Washington, Harmon’s payroll request and the treaty on Chinese immigration.

Offline checks verified all 24 accounts, citations, captions and credits and eleven direct navigations at 320 pixels. The plugin passed 11 tool tests and 21 browser cases. Sitewide contrast and label checks that require manual assessment remain open. Narrator stayed off. Screen reader use, physical touch devices, browser zoom and access within third-party archives remain unverified. These results do not establish full WCAG conformance.

## 27 December 2026 · Archival evidence for 24 shorter biographies

Revised 24 accounts of service in the Cabinet and vice presidency. The additions include 58 credited illustrations, 23 of them document pages. The 92 new primary source links point to 57 distinct pages or files when PDF page numbers are ignored. The release checks require at least 1,025 illustrations and 1,273 primary source links. Seven more appointments now run in the shared rendered checks. The plugin test checks MacVeagh’s description of washing currency, the relevant page of the 1912 report and the photograph’s credit.

Chromium and Playwright tested all 361 biographies with scripts disabled at 320 and 1366 CSS pixels. All 722 visits passed, covering 422 terms per width and 2,050 illustration instances. Axe reported no violations, test errors or incomplete results in the 48 revised page views and 48 corresponding timeline dialogs. Measured text contrast ranged from 7.85 to 13.36 on the pages and 8.23 to 13.95 in the dialogs.

At both widths the timeline checks exercised 1,781 links across 238 years and opened 422 appointment dialogs. Tests covered name and portrait activation, simulated touch, pause on opening, Escape and focus return. All 24 revised entries also passed keyboard, accessible name, 200% type, spacing, reflow and forced color tests with scripts disabled at 320, 390, 768 and 1366 CSS pixels. Visual review included the Sherman postcard and votes, the currency machinery, the sugar advertisement, the Treaty of Ghent painting, the Herter and Castro photograph, Roosevelt’s oath and Lynch’s naturalization address.

The offline app passed checks of all 24 changed narratives, citations, captions and credits and eleven direct navigations at 320 pixels. The plugin passed 11 tool tests and 21 browser cases. Sitewide manual reviews for contrast and labeling remain open. Narrator stayed off. Screen reader use, physical touch devices, browser zoom and accessibility within external archives remain unverified. These tests cannot establish full WCAG conformance.

## 27 December 2026 · Twenty-four biographies from John Adams to Antony Blinken

The 24 accounts now include 58 more credited illustrations, including 27 pages of archival records. Readers have 97 additional primary source links pointing into 69 distinct files or pages when PDF fragments are ignored. The shared checks require at least 1,083 illustrations and 1,370 primary source links. Nine more appointments run in the rendered release tests. The plugin regression test follows the 1930 clothespin tariff vote from Charles Curtis’s narrative to the Senate proceedings and checks the Harris & Ewing photograph’s attribution.

The first script-disabled test overlapped a revision of the Northern Pacific citation and six image credits. Five desktop pages differed from the earlier dataset during that run. After the rebuild, Chromium and Playwright tested all 361 biographies at 320 and 1366 CSS pixels without JavaScript. The repeat run passed all 722 visits, 844 terms across both widths and 2,166 illustration instances. All 24 revised biographies and their timeline dialogs passed axe at both widths with zero violations, errors or incomplete results. Text contrast ranged from 7.85 to 13.36 on the biographies and 8.23 to 13.95 in the dialogs.

Timeline tests exercised 1,781 links over 238 years and 422 dialogs per width, including name and portrait activation, pause on opening, Escape and return of focus. Tests on the edited entries covered simulated touch, keyboard navigation, accessible names, spacing, enlarged type at 200%, reflow and forced colors at 320, 390, 768 and 1366 CSS pixels. The six updated credits received a second check at all four widths. Visual review included the railroad map, Curtis’s roll call, the camp in Louisiana, the illustration of Washington’s oath, the photograph of troops entering Tsitsihar and the images from the Rockefeller commission.

The release suite initially expected Dillon’s investment credit in the closing paragraph and two illustrations. The expanded account opens with a worked example. The test now checks the dollar amounts there, the gold reserve discussion in the closing paragraph, five illustrations with credits and the specific statutory page among eight primary sources. Both timeline layouts were retested before restarting the full release suite.

Offline checks covered text, citations, captions and credits for all 24 appointments and eleven direct navigations at 320 pixels. The plugin passed 11 tool tests and 21 browser cases. Sitewide manual contrast and labeling reviews remain open. Narrator stayed off. Screen reader use, physical touch devices, browser zoom and accessibility within external archives remain unverified. Automated results alone cannot establish WCAG conformance.

## 27 December 2026 · Five state and local party histories

The directory now includes the Social Democrats of Milwaukee, the Socialists of Bridgeport and Washington state, the South Dakota Independents and the Sheridan County Farmer–Labor Party. The build totals 203 profiles. The release suite now exercises all five interactive and static profiles and searches by candidate name, including return focus. The plugin test checks the records, sources, archival credits and connections.

Supplemental Playwright and axe checks at 320 and 1366 CSS pixels covered the directory search, the 39 new source records and five other profiles with reciprocal links. The 90 scans found no violations or test errors. Axe left the directory contrast review open at both widths. The first no-script check stalled on test stylesheet insertion. A synchronous stylesheet with verified 200% type and forced colors allowed all 20 no-script journeys at 320, 390, 768 and 1366 pixels to complete. Checks covered text spacing, reflow, keyboard navigation, emulated taps, accessible names, the 12 credited pictures and scans, image dimensions, links to sources and travel in both directions between related parties. Visual inspection included the Oregonian, the Yellow Mill Bridge plan, Anna Maley, the South Dakota history page and the Daily Worker.

The plugin passed 12 tool tests and 21 browser cases. The full release check remains mandatory. Sitewide contrast and name reviews, physical touch, actual browser zoom, screen reader use and accessibility within the archives still require human review. Narrator remained off. Automated checks alone cannot establish conformance.

## 27 December 2026 · Populist campaigns in five states

The directory now contains 208 profiles. Kansas, Nebraska, Colorado, Georgia and Texas have new histories with 44 new source records, 15 credited images and seven reciprocal connections. Tests now cover their interactive and static URLs, search by candidate and focus on return, archive credits and related records in the plugin.

Supplemental Playwright and axe runs at 320 and 1366 CSS pixels checked the directory search, 44 source records and five earlier profiles with new links. All 100 scans finished with zero violations and no test errors. The two incomplete contrast results for the illustrated directory were followed up with rendered background sampling. The lowest sampled text contrast on the directory and five new profiles was 4.95 to 1. All 20 script-disabled journeys passed at 320, 390, 768 and 1366 pixels. They included image decoding, accessible names, emulated taps, keyboard travel to the source and back, reciprocal navigation, forced colors, 200% type, spacing and reflow. Visual review included the Columbus convention, Thomas Nugent, the congressional entries, the Cripple Creek agreement and the Peffer and Watson cartoons. The offline tests reopened each saved profile and a linked source, including all 15 images across the five histories, at both widths.

The first plugin tool run stopped after a local connection reset. The complete tool suite passed on the next run. Browser checks must also pass before release. The sitewide release suite and deployment checks also remain mandatory. Screen reader use, physical touch devices, actual browser zoom, external archive accessibility and sitewide contrast and label reviews remain open. Narrator stayed off. Automated tests alone cannot establish conformance.

## 27 December 2026 · State parties and municipal tickets

The directory contains 213 profiles after the addition of the Missouri Liberal Republicans, New York City Municipal Ownership League, California Progressives and the local women's tickets of Umatilla and Jackson. The update includes 52 new source records, 17 credited images and seven reciprocal connections. The permanent rendered checks now exercise keyboard search and return focus, archive credits and individual reading pages for each addition. The plugin checks exercise all seven connections.

Supplemental Playwright and axe checks at 320 and 1366 CSS pixels included the directory, 52 new source pages and five earlier related profiles (116 scans). A second group covered the five state pages, 13 updated source pages, the five additions, Seattle, the two indexes and the final two source lists (56 scans). The initial second-group test incorrectly expected the size of the first group. After correcting its separate count assertion, both complete groups passed with zero violations or test errors. Rendered sampling followed up the directory's two incomplete contrast results at both widths and checked the five profiles. The lowest sampled ratio was 4.95 to 1.

All 20 script-disabled journeys passed at 320, 390, 768 and 1366 pixels. Checks included alternate text in the accessibility tree, image loading, keyboard navigation to a source and back, reciprocal links, emulated taps, forced colors, 200% text, increased spacing and reflow. Visual checks included the two municipal groups, portraits, convention banners, map, editorial cartoon, campaign lithograph, state enrollment and St. Louis returns. Ten offline checks reopened saved profiles with credits and images and a linked source. All 12 plugin tool tests passed locally.

The main release suite and publication checks remain required. Human screen reader, physical touch, browser zoom and full-site contrast and label reviews remain open. The accessibility of external archives has not been audited. Narrator stayed off. These results do not establish conformance.

## 28 December 2026 UTC · Greenback and local labor campaigns

Five new profiles cover Maine, Iowa, Texas, Milwaukee and Chicago. Added 56 records to the source library, 20 credited images and eight reciprocal connections. The permanent tests open all five profiles, verify an image credit in each, exercise directory searches with keyboard return and check the plugin’s citation and connection data.

Before the full release run, Chromium and axe checked both 320 and 1366 CSS pixels. One group covered the 56 new source pages, five existing profiles with new connections and the directory at each width (124 scans). A second group checked all five additions, the five state pages, nine updated source records, the Union Labor profile, three indexes and source lists 2 and 211–217 (62 scans). Both groups passed with no violations or test errors. Pixel sampling covered all elements flagged for contrast review in the directory and the new interactive profiles at both widths. The lowest sampled ratio exceeded 4.95 to 1.

Twenty journeys without scripts passed at 320, 390, 768 and 1366 pixels. Checks included heading and image names in the accessibility tree, keyboard focus, emulated touch, 200% text size, increased spacing, forced colors, reflow, source links and return trips between profiles. With scripts off, Enter at 1366 pixels and emulated taps at 320 traversed all 217 source pages per width. Both passes found precisely 2,167 distinct local records in groups of ten, with seven on the last page, including all new sources. Ten offline cases covered saved text, sources, images and credits. Visual review included the Waco proceedings, Weaver and Chambers ribbon, Garcelon portrait, Chicago handbill, newspaper clippings and Bay View panorama. All 12 local plugin tests and 21 browser cases passed.

The sitewide release checks and public verification remain mandatory. Human testing with a screen reader, physical touch devices and browser zoom remains open, along with sitewide label and contrast review. Narrator stayed off. External repositories’ accessibility was outside the review. These checks do not establish WCAG conformance.

## 28 December 2026 UTC · Antislavery tickets and state coalitions

Five profiles follow the Liberty Party of Chicago, New York’s Barnburner Democrats and the Free Soil parties in Massachusetts, Ohio and Wisconsin. They add 64 records to the source library, 21 credited archival images and eight reciprocal connections. The permanent checks cover the five profiles, their image credits, directory searches, keyboard return and the plugin’s sources and relationships.

Playwright, Chromium and axe ran at 320 and 1366 CSS pixels. The first 140 scans covered every new source record, five existing profiles with new connections and the party directory. Another 68 covered the five new profiles, five state pages, eleven existing source records, three indexes and source lists 2 and 216 through 224. The two sets passed without violations or test errors. For the directory and the five interactive profiles, pixel sampling measured every item flagged for contrast review at both widths. The minimum sampled ratio exceeded 4.95 to 1.

With scripts off, all twenty profile journeys passed at 320, 390, 768 and 1366 pixels. Checks covered accessible names and headings, visible keyboard focus, source and reciprocal links, emulated touch, reflow with 200% text size and increased spacing, and forced colors. Navigation by keyboard at 1366 pixels and emulated touch at 320 reached all 224 source pages in order each time. Each run found 2,231 distinct records in groups of ten with one on the last page. Ten offline checks verified the saved histories, pictures, credits and sources. Visual inspection included the Eastman and Adams portraits, Currier’s burning barn, Hill’s Cleveland view and Walling’s Milwaukee County map. The plugin passed 12 local tests and 21 browser cases.

The full release checks and verification of the public files remain required. Human checks with a screen reader, a physical touchscreen and browser zoom are still open, as are sitewide label and contrast review. Narrator stayed off. The review did not cover accessibility at external archives. These results do not establish WCAG conformance.

## 28 December 2026 UTC · Socialists in four cities and the Texas gubernatorial campaigns

This addition covers Haverhill, Minneapolis, Los Angeles, New York City and Texas. The five profiles add 46 paragraphs, 73 source records, 22 credited archival images and eight two-way connections. Permanent browser and plugin tests exercise each profile, its lead image credit, a person search, keyboard return and the documented relationships. Checks against the generated records matched every new paragraph, image, source and 28 PDF page references. Seven external records were verified through the web research tool, including the Texas Almanac and Historic New England.

Playwright with Chromium and axe ran at 320 and 1366 CSS pixels. The first 158 scans covered all 73 new source pages, five existing profiles with new connections and the interactive directory at each width. Another 112 covered the five new profiles, four other linked profiles, five state pages, thirteen updated source records, three indexes, and source lists 2 and 207–231 at each width. Both groups passed without violations or test errors. Pixel measurements for all 1,230 contrast review items in the directory and the five interactive profiles at both widths gave a minimum sampled ratio above 4.95 to 1.

All 20 script-disabled journeys passed at 320, 390, 768 and 1366 pixels. Checks included the accessibility tree, visible keyboard focus, enlarged text at 200%, increased spacing, forced colors, reflow, emulated touch and return trips through sources and linked profiles. Enter at desktop width and emulated taps at 320 reached all 231 source lists in order. Each pass found 2,304 distinct records, ten per page and four on the last page. Ten offline checks covered saved histories, images, credits and sources. Visual review included the Haverhill shoe district, Van Lear portrait, Debs and Harriman ticket, New York delegation, election cartoon and Texas newspaper pages. All 12 plugin tests and 21 plugin browser cases passed locally.

The full release gate and verification of the public files remain required. Human screen-reader testing, a physical touch device, actual browser zoom and broader label and contrast review are outstanding. Narrator stayed off. External archives’ accessibility was outside the scope. No WCAG conformance claim follows from automated testing.

## 28 December 2026 UTC · People’s Party campaigns in the Northwest

Washington, Oregon, Idaho, Montana and the 1886 Seattle municipal ticket have separate profiles. The addition includes 52 historical paragraphs, 77 source records for 67 distinct external addresses before PDF page fragments, 24 credited illustrations and ten two-way connections. The archive check matched the generated records, each image and credit, the source links and 30 PDF page references. The web reader verified Doris Buck Ward’s Montana State University thesis on PDF pages 46–47. The local downloader received HTTP 429 from that repository. The other references were checked locally. The Seattle municipal returns retain their existing source identifier.

Playwright and Chromium with scripting disabled passed all 20 journeys at 320, 390, 768 and 1366 CSS pixels. The checks cover the accessibility tree, keyboard navigation, visible focus, emulated touch, 200% text, reflow, extra text spacing, forced colors and return journeys from sources and linked histories. Visual review included the mobile captions, image credits, the sample ballot and the seating keys of the 1897 and 1901 Senate maps. All ten offline reading checks for profiles, images and credits passed. Both runs through 239 source lists reached all 2,381 distinct records, ten per page and one on the last page. The directory and five interactive profiles had 1,362 text contrast items for supplemental pixel checks at desktop and narrow widths. No sample fell below 4.95 to 1.

Permanent checks cover the five histories, archive links, searches by name and party connections. The plugin passed all 13 tool tests and 21 browser cases, including a jurisdiction search and a check of the corresponding evidence for each new title. The initial sitewide run had 582 axe scans with zero violations and 168 incomplete rule results. Two additional Senate plans and text corrections were added after that build. The final release run, focused scans of affected pages and public file verification are recorded separately in the private release log.

Human screen-reader use, physical touchscreen use, browser zoom and wider contrast and label review remain open. Narrator stayed off. External archive accessibility was not assessed. These results do not establish WCAG conformance.

## 28 December 2026 UTC · Municipal tickets and state Progressives

The additions cover Oskaloosa, Kanab, Yoncalla, Illinois and Pennsylvania. The archive checks matched all 54 paragraphs, 63 new source records, 21 PDF page references and 22 illustrations with credits to the generated pages and data. The new records use 52 distinct external addresses before PDF page numbers. Eleven connections were checked in both directions, including their evidence, and all five permanent links appear in the sitemap and article metadata. The histories distinguish the two accounts of who opposed the Yoncalla slate and attribute Kanab’s account of displacement to the board chair.

Chromium and Playwright completed 20 journeys without scripting at 320, 390, 768 and 1366 CSS pixels. These tested keyboard navigation, emulated touch, the accessibility tree, focus, forced colors, 200% text, spacing overrides, reflow, sources and linked profiles. Visual checks included the five narrow lead illustrations with focused credit links, the Yoncalla newspaper captions, the Illinois committee’s report and the district and Senate tables. All ten offline tests passed. At 320 and 1366 pixels the source index reached each of the 2,444 records through 245 lists with ten links per full list. All 1,062 supplemental contrast samples on the interactive directory and profiles met their text thresholds. The lowest was above 4.95 to 1.

Permanent browser and plugin tests now include all five profiles and the new connections. All 13 plugin tests and 21 browser cases passed. The private release record tracks the final sitewide and additional page scans and deployed file checks. Manual screen-reader use, physical touch, browser zoom and wider review of contrast and labels remain outstanding. Narrator remained off. The accessibility of external collections is outside these tests. Automated results alone cannot establish WCAG conformance.

## 28 December 2026 UTC · Labor tickets and state Anti-Masonic parties

Five additions cover the Philadelphia and New York City workingmen and the New York, Vermont and Pennsylvania Anti-Masons. Checks matched 57 narrative paragraphs, 23 illustrations with credits and 74 new source entries to the generated articles. The citations use 47 distinct external addresses before page fragments. All 38 PDF page references were checked against the archived files, including the 1834 executive address on page 672. All five articles have sitemap and structured data entries. Tests followed each of the twelve connections in both directions and compared their evidence.

Playwright and Chromium completed 20 script-disabled journeys at 320, 390, 768 and 1366 CSS pixels, covering keyboard and emulated touch, accessibility trees, focus, forced colors, text spacing, 200% text, source links and related articles. The five narrow-width previews showed the complete opening illustrations and visible focus on their credit links. Visual checks included the carpenters’ resolutions, the Utica ballot, the Vermont address and the House committee’s questions. In a separate Chromium profile, browser zoom at 200% and 400% passed all 20 static and interactive cases with 92 image checks. Ten offline journeys passed. At 320 and 1366 pixels, each source index run reached all 2,518 records in 252 lists. All 1,232 sampled directory and profile text contrast checks met their thresholds, with a minimum ratio above 4.95 to 1.

Permanent accessibility and plugin tests now cover the five articles and related records. All 13 plugin tests and 21 plugin browser cases passed. The private release record tracks the final automated scans, review flags and publication checks. Manual screen-reader testing, physical-device touch and broader human review of contrast, names and focus remain open. Narrator stayed off. Third-party collections are outside the accessibility review. These results do not establish full WCAG conformance.

## 28 December 2026 UTC · Presidential and congressional maps

The review covered all 60 presidential elections, all 238 timeline years, 120 House cycles and 51 jurisdictions. The state comparison distinguishes group changes, vote distribution, elector counts, ties and missing observations. Checks reconciled 2,340 recorded rows with the National Archives tables, retaining the documented Virginia correction for 1800. Automated checks matched candidate totals, election images, credits, JSON-LD, House totals by cycle, state links and the 408 National Archives certificate addresses. The end-to-end suite now includes the previous and pinned comparison settings, a comparison from the 2026 home view, the separate Senate layer and additional script-independent reading pages.

Playwright with Chromium exercised 952 timeline selections at 320 and 1366 CSS pixels, checking each map and table, including the first election and the 2026 Senate transition. Visual inspection covered the 1800 and 2024 comparisons, the 1844 prints and the narrow legend and figures. Offline tests passed for ten annual reading paths and the comparison controls at both widths. The source index reached all 2,597 records in 260 lists at each width. Plugin checks passed all 13 tests and 21 browser cases.

The initial background sampler flagged outlined SVG lettering, decorative graphics and a timeline date. Checks against the actual outline gave a ratio above 14 to 1 on each state label. The inset text and timeline backing were strengthened. Retesting covered 958 text samples across six views and two widths, with the lowest measured ratio above 4.59 to 1. Broader human review of contrast, labels, focus, physical touch and screen readers remains open. Narrator remained off. External archives and their PDFs are outside this review. The private release record tracks the final automated runs, incomplete rules and deployment checks. No conformance claim is made.

## 28 December 2026 UTC · Congressional midterms

The Midterms layer, permanent links, year and state tables, source register, download, reading edition and research service now cover both chambers for 60 cycles. The time series distinguishes opening national counts from dated Senate service records, unfilled seats and the reported 2026 contests. The checks reconcile the national categories, including unclassified seats, and retain different state totals when the underlying election records differ.

The structural pass checked 4,194 pages, 38 datasets, 2,905 sources, 903 tables and 186,826 internal links. It covers 6,120 chamber and jurisdiction comparisons and the 62 new image credits. The keyboard suite traversed every midterm with both chamber settings. Additional Playwright runs compared all 120 map views with the table and JSON records at 320 and 1366 CSS pixels. Checks included programmatic touch, keyboard traversal, previous and next midterms, pause, state selection, document links, CSV files, image dimensions and reloading a selected state. The script-disabled review covered 1,194 page loads across 238 years, 51 jurisdictions and 308 new reference pages at both widths.

Visual review covered the national counts, 1994 map, controls, narrow legend, image credits and archival contact sheets. A contrast sampler flagged the upper right of the opening counts during an early trial. A solid backing now separates the totals from the decorative background. The final sample covered 747 text measurements and separately checked SVG labels against their outlines. No sample fell below the applicable contrast requirement. The full rendered suite is required at commit and before Pages deployment. Its logs and the private release record track results, including inconclusive axe rules.

Human verification remains incomplete for physical devices, screen readers, magnification and manual review of every document and contrast pair. Narrator remained off. Scripted checks cannot establish full WCAG conformance. External facsimiles, PDFs and other sites are outside the test scope.

## Congressional elections in presidential years

The map, reading edition, state histories, CSV exports, public datasets and research records now cover the first Congress and 59 subsequent presidential cycles. The scripts verify national seat totals, missing baselines, March rosters, state history links, archive records, image dimensions, credits, accessible names and keyboard operation. The permanent Chromium suite includes the 2024 House and the 2020 Senate with the state table expanded, plus a change to 1789, at both widths.

The preflight checked 4,392 HTML pages, 46 datasets, 3,085 source records, 1,193 tables and 209,620 internal links. At 1,366 and 320 CSS pixels, 240 Playwright map cases compared each state's visible cells and accessible name with the data, decoded illustrations and checked reflow. The additional 28 axe scans found no violations. The 47 incomplete rule results include contrast and controls marked with arrows. Keyboard, emulated touch, reduced motion, playback and pause, state and source navigation, downloads, return links and 24 offline cases passed. The research package passed its tool tests and 21 browser cases.

Visual review covered the 2024 map, the archival plates and the mobile controls. At 320 pixels the first layout split button labels within words. The revised grid keeps the controls legible. Sampled contrast, forced colors and doubled text checks supplement the rendered suite. The full release check runs on the staged site, including the script-disabled reading paths.

Manual verification remains incomplete for physical touch devices, screen readers, magnification, every alternative and unresolved automated review items. Narrator stayed off. Automated checks alone cannot establish WCAG conformance.

## Homepage navigation and congressional changes between election cycles

The homepage now places installation help in the main navigation, uses the same script-free reading introduction and starts the interactive view with the timeline. The 2026 House and Senate regression check starts at the default map and verifies the URL, year controls and reported incoming seat counts. The general chamber view accepts both regular election series. Special elections and switches use calendar years. The new layer has keyboard controls, state names, text markers, a table, an event CSV and stable links to the year and state editions. The year pages distinguish election dates, appointments and changes of affiliation.

The first structural run verified 4,505 public HTML documents, 57 datasets, 3,188 sources, 1,783 event anchors and 36 distinct credited images. Additional review identified missing source-page backlinks for illustrations. The annual template now links their catalog records. Territorial delegates are explicitly labeled. Regression checks cover each event in both a state and a year, credit metadata, 238 years of map states for both chambers, year-to-year navigation and the header install control. The rendered checks include the House and Senate maps for 2026, the 2001 switch, the 1974 records, Vermont, and the FEC source. The standard pre-commit and publishing gates recheck generated files and the full rendered suite. See release logs for the final totals.

Local Chromium checks at 1,366 and 320 CSS pixels exercised the header, keyboard and emulated touch activation, 2026 year retention, CSV content, a Vermont state selection with reload and installation help. All 18 focused axe scans reported zero violations or test errors. Screenshots were reviewed for desktop and narrow layout. The compact navigation grid keeps Install app and the timeline visible on narrow screens. The site and research tools use the same public records.

Human verification remains incomplete for screen-reader output, physical touch devices, magnification, all image alternatives and axe review items including contrast over photographs and gradients. Narrator stayed off. Automated results alone do not establish conformance.

The final reading sample covered all 238 year pages, 51 jurisdictions and 103 new source pages at each width, 784 visits in total. They passed reflow, heading, archive loading and backlink checks where applicable. The preflight counted 222,326 internal links and 1,480 tables. The PWA test now verifies both the exact underlying label and the uppercase navigation styling after installation. Plugin testing passed 13 tool and protocol tests plus 21 rendered cases.

## Early congressional vacancies and changes of affiliation

The release adds 175 special elections and seven changes of affiliation. The special-election collection now has 1,965 events and 104 distinct illustrations. The year and state views share picture credits. A state selection keeps only pictures linked to that state. Returning to the national view restores the annual selection. Historic links from Kentucky in 1822 and South Carolina in 1904 remain available after corrections.

The generated-site preflight verified 5,340 HTML pages, 60 datasets, 241,980 links within the site, 1,481 tables, 3,947 registered sources, year and state references, illustrations and source citations. The additional Chromium reading checks covered all 238 years, 51 jurisdictions and 862 event source pages at both 1,366 and 320 CSS pixels. All 2,302 visits passed the applicable title, reflow, image decoding and backlink checks. These tests cover the local source pages. External collections and their document readers are outside this review.

The first state selection exposed a missing portrait. The map now filters the annual gallery by state. The repeat Playwright checks passed for Virginia and the House CSV in 1816, Maine and its portrait after selecting a state and reloading in 1856, both Virginia senators in 1861, the two historic links and a direct return from the John Tyler record. Desktop keyboard and narrow touch simulation were exercised. I reviewed screenshots of the artwork and credits at both widths. Focused axe runs covered 22 map states with zero violations or test errors. The research plugin passed 13 protocol and tool tests and 21 rendered checks.

The required build and release suites also cover year-by-year keyboard traversal, the script-free edition, structured data, image credits, focus, contrast rules, text scaling, text spacing and the two map views. New regression cases include the Maine portrait and restored national gallery, year and source pages, and plugin citations. Human review of screen-reader speech, physical touch and zoom, all image alternatives and axe review items including contrast over artwork and the arrow button names remains incomplete. Narrator stayed off. No conformance claim is made.

## Earlier congressional elections and disputed seats

The map now distinguishes a House contest from a special election and a documented party switch from a Senate roster classification. The selection adds 44 special elections, 78 House contests, 20 Senate alignments and 36 credited illustrations. It revises 45 entries and keeps their original permanent links. Map labels, the legend, the text account, accessible tables and CSV use the same categories. Annual and state records, the source index, JSON and the public plugin use the same events.

Playwright with Chromium checked all 187 new or revised records at 1366 and 320 CSS pixels. All 374 checks passed for accessible state names, chamber tables, state accounts, permanent links and horizontal reflow. Browser journeys checked New York’s 1814 dispute, CSV contents, changing chambers and years, reloading a selected state in 1873, Tennessee credentials in 1898, a direct link to Hinds’ Precedents and Virginia’s 1885 gallery. Both widths passed. The plugin suite passed 13 tests and 21 browser cases. A separate review checked the returned titles of 188 House biography links.

The release checks add the Senate alignment and selected New York contest to the rendered accessibility suite, including keyboard focus, reflow, text spacing, 200% text and axe. The reading sample now includes those records, a House precedents source, Mississippi in 1837 and the 1882 and 1898 galleries. The year, state, source and structured data checks remain required before deployment. The release log records the automated results and items needing review.

Desktop and narrow screenshots were inspected for readable captions, credits, source links and alignment text. Narrator remained off. Listening with a screen reader, physical touch and browser zoom, full alternative text review and axe’s incomplete items including contrast over artwork still need human review. These checks do not establish WCAG conformance.

## Early congressional elections, delayed terms and Senate alignments

The map now includes 138 more calendar entries from 1791 through 1926. These include ten House vacancy elections, 65 Senate elections held after the start of the term, 30 successful contests, three stages of disputes that left seats open, two party switches and 28 changes of historical classification. All 2,107 earlier event identifiers remain in use. We revised 33 earlier accounts or citations. A congressional classification can indicate a broad grouping rather than a formal change of party. The date on Baker’s Massachusetts record is his seating date. The two Menard records identify a claimant and preserve the vacancy.

The map, accessible state selector and tables, CSV, reading pages, structured downloads and read-only plugin share these records. The site has 152 additional source records and 34 new placements of credited images. Twenty-five files are new to the library. Duplicate legacy identifiers in four Tufts records had pointed to the wrong contests. The replacement links use the individual catalog URLs and include public XML copies. A separate check matched 59 House biography titles. Several Tufts connections reset during direct requests. Searchable catalog entries and the four alternative transcriptions were checked independently. These tests cannot guarantee continued availability of third-party archives.

The static suite checked 5,895 HTML pages, 61 datasets, 4,451 sources, 256,142 internal links and 1,481 tables. It caught three unused drafts from a test build, which were removed before the successful rerun. The release suite now covers Menard’s disputed return and Sumner’s delayed election with keyboard, reflow, text spacing, enlarged text, image and axe checks. The reading sample includes the early alignments, House and Senate challenges, Louisiana, Delaware and a corrected Pennsylvania election source. The release log records the results and remaining items for review.

At 1366 and 320 CSS pixels, Playwright with Chromium passed 326 checks on all 138 additions and the 25 records with changed text or names. These checked state labels, the table, descriptions, stable links and reflow. All 340 state gallery checks passed. Keyboard and emulated touch journeys covered Louisiana in 1868, Massachusetts in 1851 and Delaware in 1903, as well as CSV download, reload and source navigation. The test used exposed points inside the small state outlines since the center of the Massachusetts bounding rectangle lies outside the state. Equivalent state selection was exercised independently. The plugin passed 13 tests and 21 rendered cases. The full reading-page sweep covers all 238 years, 51 jurisdictions and 1,366 congressional source pages at both widths.

The reading-page sweep passed 3,310 cases. The keyboard check initially parsed “nullify” in the 1831 South Carolina account as a missing value. It now checks whole missing-value tokens, blank cells and the number of values for each state. The regression examples and keyboard checks passed for all 238 years.

Checked desktop and narrow screenshots for legibility, caption placement and credits, and reviewed portraits and document scans against their descriptions. Narrator remained off. Live screen-reader listening, physical touch, browser zoom, complete alternative review and axe’s incomplete contrast checks over artwork still need human review. Automated results alone do not establish WCAG conformance.

## Earlier House and Senate vacancies, party changes and app name

The map now has 130 additional entries in 27 states from 1790 through 1859. Another 44 entries have revised notes, evidence or classifications. Separate rows distinguish leads on inconclusive ballots, vacancies, appointments, elections, challenges, changes of party and historical classifications. The evidence includes 238 new source records and 36 credited image placements across 23 years. Existing event anchors are preserved. The calendar remains selective.

The web manifest now uses American Political History for both names. The home and offline pages also specify the application and Apple web app titles. App ID, scope, start URL, existing shortcuts and saved reading cache names are unchanged. The PWA tests check those identifiers, the matching names and both page title fields. Fresh Chromium contexts passed the install and offline reading journeys at 1366 and 320 CSS pixels. Updating a previously installed launcher label depends on the device and browser and was not verified.

The static checks covered 6,156 HTML pages, 62 datasets, 4,689 source records, 262,961 internal links, 1,481 tables and all 2,375 congressional events. New assertions cover the five Massachusetts polls, the two Virginia appointments followed by elections to opposite classes, the Maryland terms, the Delaware and Louisiana dates, the Ohio censure and return, South Carolina’s succession, the Georgia representatives and Free Soil alignments. The release suite now exercises the corresponding reading pages and three more interactive map states with axe, reflow, spacing and enlarged text checks.

Playwright and Chromium passed 348 record checks at desktop and narrow widths, including the accessible state names, tables, notes, links and reflow for every added or revised event. All 386 state gallery cases passed with image credits, links and alternatives. Keyboard and emulated touch checks covered Ohio in 1842, South Carolina in 1850 and Virginia in 1804, plus CSV, reload and a link from the Massachusetts ballots to the election source. All 238 years passed the keyboard suite. At both widths, 3,786 checks passed for 238 year pages, 51 state and district pages and 1,604 source pages, including working links back to event years, decoded illustrations and reflow. The plugin passed 13 transport and tool tests and 21 browser cases, including static reading and keyboard navigation.

Checked desktop and narrow screenshots and compared portrait, map and document descriptions with the images. Narrator stayed off. Live assistive technology, physical touch, browser zoom, complete review of alternatives and axe’s incomplete contrast checks over artwork still require human review. These checks do not establish complete WCAG conformance.

## Early elections, congressional decisions and changes of affiliation

The selection adds 170 records across 40 states and 56 calendar years, from 1789 through 1913. The 54 House and 116 Senate additions include seven House special elections, 94 Senate appointments, 21 changes in House party labels, 15 vacancies, 18 expulsions and 15 decisions on House seats. Another 23 existing records have revised dates, classifications, notes or evidence. The release adds 123 source pages and 41 image placements in 16 years, including 32 new archival files. A record of a chamber decision identifies the claimant and gives the outcome in the text. Counting the entries as gains or losses would double count seats.

The Kentucky rerun follows the June 12 date in the House votes and Hinds and calls out the discrepancy in the congressional directory. The two accounts of the Breckinridge vote agree on unanimity and differ by one on the tally. The Iowa entries distinguish the initial vote from reconsideration and postponement. Old anchors remain available, including the Ohio appointment that previously appeared as a special election. Election dates, recorded starts of service and days of seating can differ. The coverage remains selective.

After regeneration the static suite verified 6,292 HTML pages, 63 datasets, 4,812 sources, 267,563 internal links, 1,481 tables and 2,545 congressional events with 235 distinct credited images. New checks distinguish House decisions from vacancies and expulsions, compare both Missouri Senate successions, and check the Virginia, Louisiana, Kentucky, Georgia, Ohio and Iowa sequences. The plugin passed 13 tool and transport tests and 21 browser cases. The keyboard suite passed across all 238 years and the source export.

Chromium and Playwright tested every changed record at 1366 and 320 CSS pixels. All 386 checks passed for accessible state names, map tables, narratives, event links and reflow. All 444 state gallery checks passed for images, alternatives, credits, source links and clearing the selection. The focused rendered suite passed 42 axe scans, including Kentucky in 1834 and both chambers in 1862. Additional keyboard and emulated touch runs covered Louisiana, Missouri and Virginia, including map shapes, reload, CSV download and the link from Hahn’s entry to the election proclamation. A separate reading pass covers the 238 year pages, 51 state and district pages and 1,727 special election source pages at both widths. The full release suite checks the rendered pages, layout, text resizing, keyboard routes and offline use.

Reviewed desktop and phone screenshots and compared the added illustrations with the captions and credits. Computed text contrast on solid backgrounds in the event text, legend and visible results for South Carolina in 1789, Texas in 1861, Iowa and Louisiana in 1862 measured at least 5.15 to 1. The new legend colors measured above 7 to 1 against the panel. Each entry has a symbol and label. The empty swatch has a dark border. The arrow controls exposed Previous event year and Next event year in the accessibility tree. Narrator remained off. Physical touch, live screen reader behavior, actual browser zoom, the full set of image descriptions and unresolved axe contrast checks over artwork still need human review. Automated passes do not establish WCAG conformance.

## Early congressional vacancies, ballots and changes of party

The map adds 176 entries across 19 states and 36 years between 1789 and 1854. The 55 House and 121 Senate entries include 103 vacancies, 25 records of inconclusive voting, 20 delayed elections, 17 changes of historical party classification, 10 decisions on seats and one rerun later set aside. Another 36 records have expanded notes or evidence. The release adds 152 source pages and 31 illustrations in 19 years, with 25 new files and six placements of images already in the collection. Repeated use of a seat or an image is counted separately from distinct memberships or works.

The Senate vacancy series follows the state service rosters through 1815. The map distinguishes an election, an interim appointment and an oath. See the 1803 Massachusetts and 1811 Tennessee records for legislative votes before the recorded change of service, and the Louisiana records for a choice in 1812 followed by seating in 1813. Dates on groups of ballots identify the contest. The Plymouth notes use the June 27 and 28 roll calls and explain the difference in Hinds. The 1795 labels trace emerging party coalitions. Affiliation disputes include Rhode Island in 1801 and Connecticut in 1819. Coverage is selective.

The static suite verified 6,459 HTML pages, 63 datasets, 4,964 sources, 272,992 internal links, 1,481 tables and 2,721 congressional events with 264 distinct credited images. Regression checks cover ballot order, the two Virginia seats, challenges, a rerun, Senate vacancies, party classifications, source links and equivalent text. The interactive release checks include Massachusetts in 1791 and 1809, Delaware in 1794 and Georgia in 1795. The plugin passed 13 tool and transport tests and 21 browser cases. Coverage includes both chambers and events with multiple citations.

Playwright checked all 212 new and revised records at 1366 and 320 CSS pixels. All 424 checks passed for accessible map names, the table, event links, narrative and reflow. The gallery checks passed 486 cases covering image delivery, alternative text, attribution, clearing selections and links. The focused run passed 50 axe scans. Keyboard and emulated touch checks included activating the Massachusetts, Delaware and Virginia map shapes, reloading a Senate selection, CSV download and following a link from the Preston case to a numbered page of Hinds. An initial script-disabled reading pass checked 4,324 cases across years, jurisdictions and congressional sources. After adding more ballots the final reading pass completed 882 checks without errors across all 238 year pages, 51 state and district pages and 152 new source pages at both widths. The release suite also checks keyboard travel, offline reading, text enlargement, layout and rendered pages.

Reviewed desktop and narrow screenshots and compared archival material with captions and credits. The sampled text in the story, legend and visible results on solid backgrounds measured at least 5.15 to 1 in the four new interactive cases. Event labels and symbols supplement color. The arrow buttons exposed Previous event year and Next event year in Chromium’s accessibility tree. Narrator stayed off. Manual review is still needed for live screen reader behavior, physical touch, browser zoom, all image descriptions and axe results requiring judgment, including contrast over artwork. Automated checks do not establish WCAG conformance.

## Territorial elections, Senate vacancies and party affiliations, 1792–1835

This update adds 82 House and 79 Senate entries across 26 present-day states and 33 calendar years. The six territorial special elections, 123 vacancies, four seat decisions and 28 classification changes are distinct events. Another 45 existing entries have new evidence or corrections. The 130 new source pages include congressional biographies, returns, parliamentary evidence, historical party data and image records. The galleries add 59 placements across 32 years, including 34 new local files. Each illustration has a caption, credit, rights information, descriptive alternative and link to the original record.

The Senate vacancy review follows state service rosters for deaths and resignations in 1816–35. New Jersey’s Dickerson moved from Class 2 into Class 1. The Class 2 seat stayed vacant for the rest of the term. The map distinguishes election from seating for Ohio in 1822, South Carolina in 1832 and Louisiana in 1833. Joshua Seney died as a Maryland member-elect, so Nicholson’s election filled a vacancy in the next term. Territorial delegates did not vote on the House floor. Modern state outlines only locate them. Entries note differences in historical dates and party labels. The selection does not claim to include every change.

The permanent checks cover territorial vacancies, congressional succession, differences between terms, affiliation and dated results. The release requires the project build and full accessibility suite, including both widths, enlarged text, keyboard travel, offline access and scripted and script-disabled pages. Plugin tests cover the Missouri delegate’s return, the Tennessee alignment and the South Carolina election. All 13 plugin tests and 21 plugin browser cases passed locally.

Playwright checked 206 new and revised entries at 1366 and 320 CSS pixels. All 412 checks passed for accessible map labels, equivalent tables, narratives, stable links and reflow. The focused map run passed 60 axe scans. Keyboard and emulated touch checks covered Missouri, South Carolina and New Jersey, reloading a Senate selection, CSV download and the Michigan contest’s link to the printed proceedings. Images on the year pages and map were tested with the actual local files. All 606 gallery checks passed for the images, alternatives, original links, credits and resets. The 838 script-disabled checks passed across 238 year pages, 51 state and district pages and all 130 new source pages at both widths.

Sampled the layout in desktop and narrow screenshots and compared the historical pictures with their captions and attribution. Sampled text on solid backgrounds in the story, legend and visible results measured at least 5.15 to 1 across five new map selections. Symbols and text accompany color. Chromium exposed the arrow controls as Previous event year and Next event year. Narrator remained off. Manual checks remain open for live screen readers, physical touch, browser zoom, full editorial review of image alternatives and axe results requiring judgment, particularly contrast over images. Automated results alone do not establish WCAG conformance.
