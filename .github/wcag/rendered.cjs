'use strict';

// Run from any working directory with node .github/wcag/rendered.cjs.
// The current checkout must already have been built. No files are generated here.
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const axePath = require.resolve('axe-core/axe.min.js');
const root = fs.realpathSync(path.resolve(__dirname, '../..'));
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const failures = [];
let scans = 0, reviews = 0;

// Serve only the homepage, its declared dependencies and published reading assets.
// Never map arbitrary URLs to the working directory, .github, tools or node_modules.
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const published = new Set(['/app.webmanifest','/offline.html','/offline.js','/service-worker.js','/index.html', '/reading.css', '/sitemap.xml', '/robots.txt']);
for (const [, file] of home.matchAll(/<(?:script|link)\b[^>]*\b(?:href|src)="\/?([\w-]+\.(?:js|css))(?:\?[^"]*)?"/gi)) {
  published.add('/' + file);
}
for (const file of ['history.js','compare.js','midterm-data.js','general-data.js','congress.js','special-data.js','special.js','returns.css']) published.add('/assets/elections/'+file);
published.add('/assets/officeholders/terms.js');
published.add('/assets/officeholders/history.js');
published.add('/assets/officeholders/roster.css');
const types = {
  webmanifest: 'application/manifest+json',
  html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8',
  svg: 'image/svg+xml', jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', ttf: 'font/ttf',
  woff2: 'font/woff2', json: 'application/json', xml: 'application/xml', txt: 'text/plain'
};
function serve(request, response) {
  const missing = () => response.writeHead(404).end();
  if (!['HEAD', 'GET'].includes(request.method)) return missing();
  let resource = request.url.split('?')[0];
  if (resource === '/') resource = '/index.html';
  const reading = /^\/atlas\/(?:[\w-]+\/)*[\w-]+\.(?:html|json)$/;
  const asset = /^\/(?:assets|fonts|flags)\/(?:[\w-]+\/)*[\w.-]+\.(?:svg|jpg|png|webp|ttf|woff2|json)$/;
  if (!published.has(resource) && !reading.test(resource) && !asset.test(resource)) return missing();
  const file = path.join(root, resource);
  try {
    if (fs.realpathSync(file) !== file || !fs.statSync(file).isFile()) return missing();
    const data = fs.readFileSync(file);
    response.writeHead(200, {
      'Content-Type': types[path.extname(file).slice(1)], 'Content-Length': data.length,
      'X-Content-Type-Options': 'nosniff',
      // Match the public host so a fresh browser cache can exercise offline behavior.
      'Cache-Control': 'max-age=600'
    });
    response.end(request.method === 'GET' ? data : undefined);
  } catch { missing(); }
}

const archiveViews = new Map([
  ['Berkeley mayor-elect', ['aph-socialist-party-of-berkeley', 'LOCAL_CA_CIVIC_PHOTO']],
  ['Chicago ward victories', ['aph-socialist-party-of-chicago', 'LOCAL_IL_CIVIC_WARD']],
  ['Davenport ferry', ['aph-socialist-party-of-davenport', 'LOCAL_IA_CIVIC_RIVER']],
  ['Syracuse state platform', ['aph-progressive-party-of-new-york', 'LOCAL_NY_CIVIC_BOOK']],
  ['Indiana candidate Beveridge', ['aph-progressive-party-of-indiana', 'LOCAL_IN_CIVIC_PHOTO']],
  ['Washington congressional roster', ['aph-progressive-party-of-washington', 'LOCAL_WA_CIVIC_ROSTER']],
  ['Louisiana cane field', ['aph-progressive-party-of-louisiana', 'LOCAL_LA_CIVIC_FIELD']],
  ['Owen campaign front page', ['aph-peoples-party-of-minnesota', 'LOCAL_MN_POP_OWEN']],
  ['North Dakota fusion returns', ['aph-independent-party-of-north-dakota', 'LOCAL_ND_POP_VOTE']],
  ['Westfall ticket', ['aph-peoples-party-of-iowa', 'LOCAL_IA_POP_TICKET']],
  ['Cocke campaign address', ['aph-peoples-party-of-virginia', 'LOCAL_VA_POP_ADDRESS']],
  ['Oklahoma delegate engraving', ['aph-peoples-party-of-oklahoma-territory', 'LOCAL_OK_POP_PRINT']],
  ['Burkitt portrait', ['aph-peoples-party-of-mississippi', 'LOCAL_MS_POP_EDITOR']],
  ['Louisiana Populist first issue', ['aph-peoples-party-of-louisiana', 'LOCAL_LA_POP_FIRST']],
  ['archive', ['aph-hawaiian-independent-home-rule-party', 'DIR_102C']],
  ['Lockwood archive', ['aph-equal-rights-and-national-equal-rights-presidential-tickets', 'HIST_LOCKWOOD_PORTRAIT']],
  ['Utah suffrage act', ['aph-people-s-party-of-utah-territory', 'HIST_UT_FIRST_BALLOTS']],
  ['Pennsylvania Capitol dedication', ['aph-lincoln-party-of-pennsylvania', 'LOCAL_PA_CAPITOL_PHOTO']],
  ['Walton inaugural barbecue', ['aph-farmer-labor-reconstruction-league-of-oklahoma', 'LOCAL_OK_FLRL_BARBECUE_PHOTO']],
  ['Morrison campaign letterhead', ['aph-crescent-city-democratic-association-of-new-orleans', 'LOCAL_LA_CRESCENT_LETTERHEAD']],
  ['Taylor’s 1907 portrait', ['aph-good-government-league-of-san-francisco', 'LOCAL_CA_SF_GGL_TAYLOR_PORTRAIT']],
  ['New York mayoral cartoon', ['aph-new-york-county-democracy', 'LOCAL_NY_CD_MAYORAL_CARTOON']],
  ['Washington railroad map', ['aph-farmer-labor-party-of-washington', 'LOCAL_WA_FL_RAIL_MAP_1922']],
  ['South Dakota official returns', ['aph-farmer-labor-party-of-south-dakota', 'LOCAL_SD_FL_1922_CANVASS']],
  ['Reading newspaper', ['aph-socialist-party-of-reading', 'LOCAL_PA_RD_STUMP_1927']],
  ['Gregory and Lane brochure', ['aph-freedom-and-peace-party-of-new-york', 'LOCAL_NY_FPE_BROCHURE_FRONT']],
  ['Bloomington Labor Party handbill', ['aph-farmer-labor-party-of-illinois', 'LOCAL_IL_FL_BLOOMINGTON']],
  ['Colorado La Follette poster', ['aph-farmer-labor-party-of-colorado', 'LOCAL_CO_FL_LAFOLLETTE_POSTER']],
  ['Schenectady strikers photograph', ['aph-socialist-party-of-schenectady', 'LOCAL_NY_SCH_STRIKERS_CITY_HALL']],
  ['Oklahoma Socialist ticket', ['aph-socialist-party-of-oklahoma', 'LOCAL_OK_SOC_TICKET_1914']],
  ['Tijerina campaign poster', ['aph-peoples-constitutional-party-of-new-mexico', 'LOCAL_NM_PCP_POSTER_1968']],
  ['Seidel family photograph', ['aph-social-democratic-party-of-milwaukee', 'LOCAL_WI_SDP_FAMILY']],
  ['Yellow Mill Bridge plan', ['aph-socialist-party-of-bridgeport', 'LOCAL_CT_BPT_DRAWING']],
  ['Anna Maley portrait', ['aph-socialist-party-of-washington', 'LOCAL_WA_SP_MALEY']],
  ['South Dakota Independent ticket', ['aph-independent-party-of-south-dakota', 'LOCAL_SD_IND_GOVERNOR']],
  ['Sheridan County ticket', ['aph-farmer-labor-party-of-sheridan-county', 'LOCAL_MT_SH_TICKET']],
  ['Simpson election entry', ['aph-peoples-party-of-kansas', 'LOCAL_KS_POP_SIMPSON']],
  ['Butcher convention photograph', ['aph-peoples-independent-party-of-nebraska', 'LOCAL_NE_POP_CONVENTION']],
  ['Cripple Creek work schedules', ['aph-peoples-party-of-colorado', 'LOCAL_CO_POP_START']],
  ['Watson directory entry', ['aph-peoples-party-of-georgia', 'LOCAL_GA_POP_ENTRY']],
  ['Nugent frontispiece', ['aph-peoples-party-of-texas', 'LOCAL_TX_POP_PORTRAIT']],
  ['Brown portrait plate', ['aph-liberal-republican-party-of-missouri', 'LOCAL_MO_LR_SITTING']],
  ['Hearst portrait plate', ['aph-municipal-ownership-league-of-new-york-city', 'LOCAL_NY_MOL_PORTRAIT']],
  ['Johnson state portrait', ['aph-progressive-party-of-california', 'LOCAL_CA_BM_BLUE']],
  ['Umatilla officers', ['aph-womens-ticket-of-umatilla', 'LOCAL_OR_UM_PORTRAITS']],
  ['Jackson council photograph', ['aph-womens-ticket-of-jackson', 'LOCAL_WY_JH_GROUP']],
  ['Garcelon portrait', ['aph-greenback-party-of-maine', 'LOCAL_ME_GB_PORTRAIT']],
  ['Iowa legislature table', ['aph-greenback-party-of-iowa', 'LOCAL_IA_GB_SEATS']],
  ['Waco convention roll', ['aph-greenback-party-of-texas', 'LOCAL_TX_GB_WACO']],
  ['Bay View rolling mills', ['aph-peoples-party-of-milwaukee', 'LOCAL_WI_MKE_PP_MILLS']],
  ['Haymarket handbill', ['aph-united-labor-party-of-chicago', 'LOCAL_IL_CHI_UL_NOTICE']],
  ['Eastman portrait', ['aph-liberty-party-of-chicago', 'LOCAL_IL_CHI_LIB_EASTMAN']],
  ['Barnburner cartoon', ['aph-barnburner-democrats-of-new-york', 'LOCAL_NY_BARN_SMOKE']],
  ['Adams portrait', ['aph-free-soil-party-of-massachusetts', 'LOCAL_MA_FS_ADAMS']],
  ['Cleveland from Ohio City', ['aph-free-soil-party-of-ohio', 'LOCAL_OH_FS_CITY']],
  ['Milwaukee County map', ['aph-free-soil-party-of-wisconsin', 'LOCAL_WI_FS_COUNTYMAP']],
  ['Haverhill shoe district', ['aph-social-democratic-party-of-haverhill', 'LOCAL_MA_HAV_SHOES']],
  ['Van Lear portrait', ['aph-socialist-party-of-minneapolis', 'LOCAL_MN_MPLS_PORTRAIT']],
  ['Debs and Harriman ticket', ['aph-socialist-party-of-los-angeles', 'LOCAL_CA_LA_SP_TICKET']],
  ['Maurer, Hillquit and London', ['aph-socialist-party-of-new-york-city', 'LOCAL_NY_NYC_SP_THREE']],
  ['The Rebel land headline', ['aph-socialist-party-of-texas', 'LOCAL_TX_SPT_FRONT']],
  ['School fund apportionment', ['aph-peoples-party-of-washington', 'LOCAL_WA_POP_ACT']],
  ['Sylvester Pennoyer portrait', ['aph-peoples-party-of-oregon', 'LOCAL_OR_POP_PENNOYER']],
  ['Weaver campaign button', ['aph-peoples-party-of-idaho', 'LOCAL_ID_POP_BUTTON']],
  ['Ella Knowles portrait', ['aph-peoples-party-of-montana', 'LOCAL_MT_POP_PORTRAIT']],
  ['On the Wharf in Seattle', ['aph-peoples-party-of-seattle', 'LOCAL_WA_SEA_PP_DOCK']],
  ['Oskaloosa council engraving', ['aph-womens-ticket-of-oskaloosa', 'LOCAL_KS_OSK_VIEW']],
  ['Kanab board portrait', ['aph-womens-ticket-of-kanab', 'LOCAL_UT_KAN_GROUP']],
  ['Yoncalla officials on the porch', ['aph-womens-ticket-of-yoncalla', 'LOCAL_OR_YON_PORCH']],
  ['Frank Funk trade journal', ['aph-progressive-party-of-illinois', 'LOCAL_IL_BM_TRADE']],
  ['Roosevelt and Pinchot together', ['aph-washington-party-of-pennsylvania', 'LOCAL_PA_WASH_PAIR']],
  ['Philadelphia newspaper notice', ['aph-working-mens-party-of-philadelphia', 'LOCAL_PA_WORK_NOTICE']],
  ['New York ten-hour resolutions', ['aph-working-mens-party-of-new-york-city', 'LOCAL_NYC_WORK_APRIL']],
  ['William Morgan drawing', ['aph-anti-masonic-party-of-new-york', 'LOCAL_NY_ANTI_MORGAN']],
  ['First Vermont State House', ['aph-anti-masonic-party-of-vermont', 'LOCAL_VT_ANTI_WOOD']],
  ['Governor Ritner portrait', ['aph-anti-masonic-party-of-pennsylvania', 'LOCAL_PA_ANTI_RITNER']],
  ['Harrison and Tyler emblem', ['aph-whig-party', 'ARCH_HARRISON_TYLER_EMBLEM']],
  ['Radical Democracy banner', ['aph-radical-democracy-party-of-1864', 'ARCH_RADICAL_DEMOCRACY_LOC_BANNER']],
  ['Wallace Dust Bowl photograph', ['aph-progressive-party-of-henry-a-wallace', 'ARCH_HENRY_WALLACE_DUST_BOWL']]
]);
const interactive = [
  ['timeline', '/#y=1964', '#map-heading'],
  ['midterms', '/', '#map-kicker'],
  ['evolution', '/#y=1964&view=evolution', '#evolution-content h2'],
  ['guide', '/#view=guide', '#guide-content .guide-nav'],
  ['library', '/#view=library', '#source-results .source-card'],
  ['parties', '/#view=parties', '#party-results .party-card'],
  ...Array.from(archiveViews, ([name, [id]]) => [name, '/#view=parties&party=' + id, '#party-profile .profile-archive']),
  ['profile', '/#view=parties&party=aph-federalist-party', '#party-profile-title']
];
const historySections = [
  ['aph-socialist-party-of-berkeley', 'two-wilsons'],
  ['aph-socialist-party-of-chicago', 'ward-vote'],
  ['aph-socialist-party-of-davenport', 'first-seats'],
  ['aph-progressive-party-of-new-york', 'state-platform'],
  ['aph-progressive-party-of-indiana', 'indiana-convention'],
  ['aph-progressive-party-of-washington', 'at-large'],
  ['aph-progressive-party-of-louisiana', 'cane'],
  ['aph-peoples-party-of-minnesota', 'the-editor-and-the-alliance'],
  ['aph-independent-party-of-north-dakota', 'along-the-railroad'],
  ['aph-peoples-party-of-iowa', 'the-heading-over-westfall'],
  ['aph-peoples-party-of-virginia', 'from-richmond-to-omaha'],
  ['aph-peoples-party-of-oklahoma-territory', 'five-seats'],
  ['aph-peoples-party-of-mississippi', 'when-cotton-could-not-wait'],
  ['aph-peoples-party-of-louisiana', 'a-weekly-in-cotton-country'],
  ['aph-rhode-island-peoples-party-and-the-dorr-movement', 'who-counted-as-a-voter'],
  ['aph-free-soil-party', 'the-plow-on-the-campaign-banner'],
  ['aph-free-state-party-of-kansas-territory', 'two-questions-at-topeka'],
  ['aph-readjuster-party-of-virginia', 'paying-taxes-with-a-bond-coupon'],
  ['aph-hawaiian-independent-home-rule-party', 'a-certificate-for-two-terms'],
  ['aph-national-woman-s-party', 'thirty-six-stars-and-a-new-campaign'],
  ['aph-city-fusion-party-of-new-york', 'ranking-candidates-for-the-city-council'],
  ['aph-mississippi-freedom-democratic-party-mfdp', 'what-two-seats-would-have-meant'],
  ['aph-toleration-party-of-connecticut', 'leaving-a-church-tax'],
  ['aph-greenback-independent-and-greenback-labor-party', 'what-congress-did-with-the-greenbacks'],
  ['aph-national-labor-reform-party', 'the-eight-hour-day-at-annapolis'],
  ['aph-equal-rights-and-national-equal-rights-presidential-tickets', 'asking-congress-to-count-the-votes'],
  ['aph-socialist-party-of-america', 'milwaukee-elected-victor-berger-again'],
  ['aph-national-democratic-party-of-alabama', 'two-rules-that-kept-candidates-off-the-ballot'],
  ['aph-d-c-statehood-party', 'two-routes-to-representation'],
  ['aph-popular-democratic-party-of-puerto-rico-ppd', 'when-the-governor-went-on-the-ballot'],
  ['aph-relief-and-anti-relief-parties-of-kentucky', 'the-bank-behind-the-relief-program'],
  ['aph-law-and-order-party-of-rhode-island', 'a-trespass-suit-over-two-governments'],
  ['aph-people-s-party-of-utah-territory', 'who-could-cast-a-territorial-ballot'],
  ['aph-citizens-league-of-new-orleans', 'who-could-vote-to-pay-for-clean-water'],
  ['aph-citizens-union-of-new-york-city', 'inspecting-the-city-s-tenements'],
  ['aph-city-party-of-philadelphia', 'two-reform-tickets-in-one-election'],
  ['aph-municipal-ownership-party-of-seattle', 'when-city-power-lit-the-streets'],
  ['aph-socialist-party-of-butte', 'the-court-removes-an-elected-mayor'],
  ['aph-fireproof-party-of-chicago', 'after-the-fire'],
  ['aph-law-and-order-party-of-kansas-territory', 'two-versions-of-one-constitution'],
  ['aph-union-republican-party-of-delaware', 'one-senator-from-each-faction'],
  ['aph-lincoln-party-of-pennsylvania', 'checking-the-capitol-bills'],
  ['aph-union-labor-party-of-san-francisco', 'a-relief-committee-after-the-earthquake'],
  ['aph-harold-washington-party', 'how-special-elections-changed-the-council'],
  ['aph-minnesota-farmer-labor-party', 'more-time-to-redeem-a-mortgage'],
  ['aph-citizens-charter-association-of-dallas', 'from-eight-districts-to-fourteen'],
  ['aph-city-reform-association-of-baltimore', 'a-new-board-and-a-reform-slate'],
  ['aph-good-government-organization-of-los-angeles', 'the-first-mayoral-vote-for-women'],
  ['aph-keystone-party-of-pennsylvania', 'the-fusion-that-won-philadelphia'],
  ['aph-farmer-labor-reconstruction-league-of-oklahoma', 'winning-the-democratic-primary'],
  ['aph-peoples-party-of-chicago', 'sunday-closing-and-the-1873-election'],
  ['aph-reform-party-of-wisconsin', 'railroad-rates-and-the-potter-law'],
  ['aph-union-reform-party-of-south-carolina', 'the-returns-and-butler-s-later-career'],
  ['aph-crescent-city-democratic-association-of-new-orleans', 'the-entire-ticket-on-one-letterhead'],
  ['aph-union-labor-party-of-arkansas', 'the-disputed-1888-returns'],
  ['aph-silver-republican-party-of-idaho', 'the-fusion-ticket-of-1898'],
  ['aph-good-government-league-of-san-francisco', 'one-ticket-with-separate-campaigns'],
  ['aph-citizens-association-of-kansas-city', 'the-clean-sweep-slate-at-city-hall'],
  ['aph-oregon-independent-ticket-of-1874', 'the-june-canvass'],
  ['aph-jeffersonian-democrats-of-alabama', 'two-oaths-in-1894'],
  ['aph-new-york-county-democracy', 'one-democratic-ticket-in-1886'],
  ['aph-milwaukee-fusion-ticket', 'from-fusion-to-nonpartisan-ballots'],
  ['aph-farmer-labor-party-of-washington', 'the-trade-routes-behind-the-coalition'],
  ['aph-farmer-labor-party-of-south-dakota', 'reading-the-ballot-labels'],
  ['aph-socialist-party-of-reading', 'stump-and-the-1927-ticket'],
  ['aph-freedom-and-peace-party-of-new-york', 'what-new-york-counted'],
  ['aph-farmer-labor-party-of-illinois', 'bloomington-tests-a-local-ticket'],
  ['aph-farmer-labor-party-of-colorado', 'two-senate-contests'],
  ['aph-socialist-party-of-schenectady', 'the-little-falls-textile-strike'],
  ['aph-socialist-party-of-oklahoma', 'a-statewide-ticket-in-1914'],
  ['aph-peoples-constitutional-party-of-new-mexico', 'what-the-court-certified'],
  ['aph-social-democratic-party-of-milwaukee', 'a-majority-at-city-hall'],
  ['aph-socialist-party-of-bridgeport', 'who-could-authorize-another-bond-issue'],
  ['aph-socialist-party-of-washington', 'an-editor-runs-for-governor'],
  ['aph-independent-party-of-south-dakota', 'a-ticket-of-their-own'],
  ['aph-farmer-labor-party-of-sheridan-county', 'nominations-at-the-farmer-labor-temple'],
  ['aph-peoples-party-of-kansas', 'a-separate-ticket-for-alliance-voters'],
  ['aph-peoples-independent-party-of-nebraska', 'a-photograph-from-columbus'],
  ['aph-peoples-party-of-colorado', 'the-price-of-two-hours'],
  ['aph-peoples-party-of-georgia', 'why-the-records-give-watson-two-parties'],
  ['aph-peoples-party-of-texas', 'who-would-lend-at-harvest'],
  ['aph-liberal-republican-party-of-missouri', 'a-former-radical-changes-course'],
  ['aph-municipal-ownership-league-of-new-york-city', 'off-course-in-williamsburg'],
  ['aph-progressive-party-of-california', 'before-there-was-a-separate-ticket'],
  ['aph-womens-ticket-of-umatilla', 'seven-names-to-write-in'],
  ['aph-womens-ticket-of-jackson', 'the-price-of-a-passable-street'],
  ['aph-greenback-party-of-maine', 'how-third-place-won-the-governorship'],
  ['aph-greenback-party-of-iowa', 'a-bargain-made-after-the-conventions'],
  ['aph-greenback-party-of-texas', 'what-a-dollar-should-buy'],
  ['aph-peoples-party-of-milwaukee', 'from-the-rolling-mills-to-a-milwaukee-march'],
  ['aph-united-labor-party-of-chicago', 'two-languages-on-one-handbill'],
  ['aph-liberty-party-of-chicago', 'five-dollars-a-share'],
  ['aph-barnburner-democrats-of-new-york', 'why-set-fire-to-a-barn'],
  ['aph-free-soil-party-of-massachusetts', 'a-meeting-for-voters-without-a-nominee'],
  ['aph-free-soil-party-of-ohio', 'a-whig-newspaper-backs-a-democrat'],
  ['aph-free-soil-party-of-wisconsin', 'send-a-delegate-and-find-a-substitute'],
  ['aph-social-democratic-party-of-haverhill', 'a-strike-in-the-shoe-district'],
  ['aph-socialist-party-of-minneapolis', 'two-machinists-on-the-council'],
  ['aph-socialist-party-of-los-angeles', 'a-party-looks-for-allies'],
  ['aph-socialist-party-of-new-york-city', 'whose-vote-was-it-in-congress'],
  ['aph-socialist-party-of-texas', 'a-weekly-for-a-scattered-party'],
  ['aph-peoples-party-of-washington', 'six-dollars-for-each-child'],
  ['aph-peoples-party-of-oregon', 'the-governor-and-the-farm-alliance'],
  ['aph-peoples-party-of-idaho', 'a-state-for-weaver-but-no-seat-for-gunn'],
  ['aph-peoples-party-of-montana', 'a-candidate-who-could-not-vote-for-herself'],
  ['aph-peoples-party-of-seattle', 'a-deadline-to-leave-seattle'],
  ['aph-womens-ticket-of-oskaloosa', 'six-names-for-a-street-repair-campaign'],
  ['aph-womens-ticket-of-kanab', 'an-empty-field-on-election-morning'],
  ['aph-womens-ticket-of-yoncalla', 'five-women-on-the-city-hall-porch'],
  ['aph-progressive-party-of-illinois', 'a-state-ticket-takes-shape-in-chicago'],
  ['aph-washington-party-of-pennsylvania', 'why-pennsylvania-used-washington'],
  ['aph-working-mens-party-of-philadelphia', 'what-two-dollars-bought'],
  ['aph-working-mens-party-of-new-york-city', 'keeping-the-ten-hour-day'],
  ['aph-anti-masonic-party-of-new-york', 'a-test-for-candidates-in-the-towns'],
  ['aph-anti-masonic-party-of-vermont', 'a-nomination-the-candidate-declined'],
  ['aph-anti-masonic-party-of-pennsylvania', 'the-farmer-with-a-plow']
];
const reading = [
  ['index', 'main a[href="/atlas/years/index.html"]'],
  ['years/1796', '#changes'], ['years/1790', '#house'], ['years/1800', '#changes'],
  ['years/1824', '#map'], ['years/1844', '.election-plates'], ['years/1872', '#changes'],
  ['years/1892', '#changes'], ['years/2000', '#changes'], ['years/2024', '.elector-docs'],
  ['states/MD', 'main table caption'], ['sources/MAP_HOUSE_2','main h1'],
  ['years/1964', '#allocation-table'],
  ['years/1794', '#special'], ['years/1814', '#event-1814-ny-house-15-isaac-williams-jr-contest'],
  ['years/1837', '#special'], ['years/1873', '#special'], ['years/1882', '#special'],
  ['years/1898', '#special'], ['states/NY', '#special'], ['sources/NEXT_PRECEDENT_1_876','main h1'],
  ['years/1817','#event-1817-mo-house-territorial-delegate-john-scott-special'],
  ['years/1827','#special'], ['years/1826','#event-1826-mi-house-territorial-delegate-austin-eli-wing-ruling-march-20-1826'],
  ['years/1848','#event-1848-ia-senate-class-3-augustus-c-dodge-delayed'],
  ['years/1849','#event-1849-wi-house-territorial-delegate-henry-hastings-sibley-ruling-january-15-1849'],
  ['years/1856','#event-1856-ks-house-territorial-delegate-john-wilkins-whitfield-special'],
  ['years/1850','#event-1850-pa-house-11-john-brisbin-special'],
  ['years/1854','#event-1854-ny-house-29-davis-carpenter-special'],
  ['years/1857','#event-1857-ia-senate-class-3-james-harlan-vacancy'],
  ['years/1860','#event-1860-ne-house-territorial-delegate-samuel-gordon-daily-contest'],
  ['years/1864','#event-1864-sd-house-territorial-delegate-john-blair-smith-todd-contest'],
  ['years/1867','#event-1867-ks-senate-class-2-edmund-g-ross-special'],
  ['years/1870','#event-1870-ms-senate-class-2-hiram-r-revels-delayed'],
  ['years/1870','#event-1870-sc-house-1-joseph-rainey-special'],
  ['years/1873','#event-1873-or-house-at-large-james-w-nesmith-special'],
  ['years/1877','#event-1877-la-senate-class-3-james-b-eustis-ruling-december-10-1877'],
  ['years/1791','#event-1791-ma-house-8-george-thacher-delayed'],
  ['years/1793','#event-1793-pa-senate-class-1-albert-gallatin-delayed'],
  ['years/1798','#special'], ['years/1809','#event-1809-ma-house-7-william-baylies-revote'],
  ['years/1797','#special'], ['years/1834','#special'], ['years/1848','#special'], ['years/1859','#special'],
  ['years/1862','#event-1862-la-house-2-michael-hahn-special'], ['years/1863','#special'],
  ['years/1869','#special'], ['years/1880','#special'], ['years/1897','#special'],
  ['years/1792','#special'], ['years/1801','#event-1801-ma-house-12-orchard-cook-ballot-september-25-1801'],
  ['years/1804','#special'], ['years/1823','#special'], ['years/1842','#special'], ['years/1850','#special'],
  ['years/1791','#special'], ['years/1820','#special'], ['years/1851','#special'],
  ['years/1868','#event-1868-la-house-2-john-willis-menard-dispute'], ['years/1869','#special'],
  ['years/1903','#special'], ['years/1926','#special'], ['states/LA','#special'], ['states/DE','#special'],
  ['sources/GAP_TUFTS_SX61DN07B','main h1'],
  ['years/1974', '#special'], ['years/2001', '#special'], ['states/VT', '#special'],
  ['sources/SP_FEC', 'main h1'],
  ['years/1816', '#event-1816-va-house-23-john-tyler-special'], ['years/1822', '#event-1822-ky-house-8-james-d-breckinridge-special'],
  ['years/1856', '#special'], ['years/1861', '#special'], ['years/1870', '#special'],
  ['years/1904', '#event-1904-sc-house-2-theodore-g-croft-special'], ['states/VA', '#special'],
  ['sources/EAR_NNV_65123', 'main h1'], ['sources/EAR_CONG_174','main h1'], ['sources/EAR_MAINE_HAMLIN','main h1'],
  ['years/2026', '#allocation-table'],
  ['states/CA', 'main table caption'],
  ['years/evolution', 'main table caption'],
  ['events/index', 'main h2'],
  ['flags/index', 'main table caption'],
  ['guide/index', 'main table caption'],
  ['parties/index', '#state-local'],
  ['parties/aph-federalist-party', '#evidence'],
  ['questions/black-voters', 'main h2'],
  ['sources/S01', 'main a'],
  ['sources/APH_AGR06', 'main h1'],
  ['sources/REF_334', 'main h1 [lang="es"]'],
  ['sources/REF_304', 'main h1 [lang="haw"]'],
  ['sources/page-157', 'main a[href*="/atlas/sources/"]'],
  ['people/index', 'main a'],
  ['officeholders/index', '.officeholder-index a'],
  ['officeholders/timothy-pickering', '#war-1795 .office-evidence'],
  ['officeholders/joel-roberts-poinsett', '#war-1837 .bio-context'],
  ['officeholders/george-m-dallas', '#vice-president-1845 .bio-documents'],
  ['officeholders/robert-todd-lincoln', '#war-1881 .office-evidence'],
  ['officeholders/james-william-good', '#war-1929 .office-evidence'],
  ['officeholders/eric-holder', '#justice-2009 .bio-context'],
  ['officeholders/wayne-macveagh', '#justice-1881 .bio-documents'],
  ['officeholders/donald-regan', '#treasury-1981 .office-evidence'],
  ['officeholders/griffin-bell', '#justice-1977 .bio-context'],
  ['officeholders/lloyd-bentsen', '#treasury-1993 .bio-documents'],
  ['officeholders/william-henry-moody', '#justice-1904 .office-evidence'],
  ['officeholders/samuel-dexter', '#war-1800 .office-evidence'],
  ['officeholders/samuel-dexter', '#treasury-1801 .bio-context'],
  ['officeholders/a-mitchell-palmer', '#justice-1919 .office-evidence'],
  ['officeholders/abel-p-upshur', '#state-1843 .bio-context'],
  ['officeholders/james-r-schlesinger', '#defense-1973 .office-evidence'],
  ['officeholders/william-rufus-king', '#vice-president-1853 .office-evidence'],
  ['officeholders/merrick-garland', '#justice-2021 .bio-context'],
  ['officeholders/thomas-jefferson', '#state-1790'],
  ['officeholders/john-jay', '#state-1789'],
  ['officeholders/garret-a-hobart', '#vice-president-1897 .bio-context'],
  ['officeholders/joseph-w-barr', '#treasury-1968 .bio-context'],
  ['officeholders/alben-w-barkley', '#vice-president-1949 .bio-context'],
  ['officeholders/henry-d-gilpin', '#justice-1840 .office-evidence'],
  ['officeholders/richard-olney', '#state-1895 .office-evidence'],
  ['officeholders/luke-edward-wright', '#war-1908 .office-evidence'],
  ['officeholders/james-forrestal', '#defense-1947 .office-evidence'],
  ['officeholders/joe-biden', '#president-2021 .bio-documents'],
  ['officeholders/lyndon-b-johnson', '#vice-president-1961 .office-evidence'],
  ['officeholders/aaron-burr', '#vice-president-1801 .office-evidence'],
  ['officeholders/benjamin-franklin-butler', '#justice-1833 .bio-context'],
  ['officeholders/robert-f-kennedy', '#justice-1961 .bio-context'],
  ['officeholders/john-adams-dix', '#treasury-1861 .bio-context'],
  ['officeholders/les-aspin', '#defense-1993 .bio-context'],
  ['officeholders/james-madison-porter', '#war-1843 .bio-context'],
  ['officeholders/colin-powell', '#state-2001 .office-evidence'],
  ['officeholders/henry-l-stimson', '#war-1940 .office-evidence'],
  ['officeholders/robert-mcnamara', '#defense-1961 .office-evidence'],
  ['officeholders/william-p-fessenden', '#treasury-1864 .bio-documents'],
  ['officeholders/nicholas-katzenbach', '#justice-1965 .office-evidence'],
  ['officeholders/kamala-harris', '#vice-president-2021 .office-evidence'],
  ['officeholders/edwin-m-stanton', '#war-1862 .office-evidence'],
  ['officeholders/john-aaron-rawlins', '#war-1869 .office-evidence'],
  ['officeholders/daniel-s-lamont', '#war-1893 .bio-documents'],
  ['officeholders/charles-w-fairbanks', '#vice-president-1905 .bio-context'],
  ['officeholders/madeleine-albright', '#state-1997 .office-evidence'],
  ['officeholders/lawrence-summers', '#treasury-1999 .office-evidence'],
  ['officeholders/charles-bonaparte', '#justice-1906 .bio-documents'],
  ['officeholders/charles-erwin-wilson', '#defense-1953 .office-evidence'],
  ['officeholders/levi-lincoln-sr', '#justice-1801 .bio-documents'],
  ['officeholders/george-c-marshall', '#defense-1950 .bio-context'],
  ['officeholders/george-c-marshall', '#state-1947 .office-evidence'],
  ['officeholders/james-monroe', '#state-1811 .bio-context'],
  ['officeholders/james-monroe', '#president-1817 .bio-documents'],
  ['officeholders/lloyd-austin', '#defense-2021 .bio-context'],
  ['officeholders/jd-vance', '#vice-president-2025 .bio-documents'],
  ['officeholders/steven-mnuchin', '#treasury-2017 .office-evidence'],
  ['officeholders/todd-blanche', '#justice-2026'],
  ['officeholders/walter-q-gresham', '#state-1893 .bio-documents'],
  ['officeholders/g-william-miller', '#treasury-1979 .office-evidence'],
  ['officeholders/james-f-byrnes', '#state-1945 .office-evidence'],
  ['officeholders/henry-wilson', '#vice-president-1873 .bio-context'],
  ['officeholders/jacob-m-dickinson', '#war-1909 .office-evidence'],
  ['officeholders/robert-rubin', '#treasury-1995 .office-evidence'],
  ['officeholders/george-clinton', '#vice-president-1805 .bio-documents'],
  ['officeholders/charles-devens', '#justice-1877 .bio-documents'],
  ['officeholders/james-s-sherman', '#vice-president-1909 .bio-documents'],
  ['officeholders/nelson-a-rockefeller', '#vice-president-1974 .bio-documents'],
  ['officeholders/charles-curtis', '#vice-president-1929 .bio-documents'],
  ['officeholders/charles-j-folger', '#treasury-1881 .bio-documents'],
  ['officeholders/henry-stanbery', '#justice-1866 .bio-documents'],
  ['officeholders/cyrus-vance', '#state-1977 .bio-documents'],
  ['officeholders/joe-biden', '#vice-president-2009 .bio-documents'],
  ['officeholders/elliot-richardson', '#justice-1973 .bio-documents'],
  ['officeholders/henry-l-stimson', '#state-1929 .bio-documents'],
  ['officeholders/john-adams', '#vice-president-1789 .bio-documents'],
  ['officeholders/franklin-macveagh', '#treasury-1909 .bio-documents'],
  ['officeholders/theodore-roosevelt', '#vice-president-1901 .bio-documents'],
  ['officeholders/loretta-lynch', '#justice-2015 .bio-documents'],
  ['officeholders/elihu-b-washburne', '#state-1869 .bio-documents'],
  ['officeholders/caspar-weinberger', '#defense-1981 .bio-documents'],
  ['officeholders/james-monroe', '#war-1814 .bio-documents'],
  ['officeholders/condoleezza-rice', '#state-2005 .bio-documents'],
  ['officeholders/henry-a-wallace', '#vice-president-1941 .bio-documents'],
  ['officeholders/charles-evans-hughes', '#state-1921 .bio-documents'],
  ['officeholders/albert-gallatin', '#treasury-1801 .bio-documents'],
  ['officeholders/peter-buell-porter', '#war-1828 .bio-documents'],
  ['officeholders/william-m-evarts', '#state-1877 .bio-documents'],
  ['officeholders/lewis-cass', '#war-1831 .office-evidence'],
  ['officeholders/lewis-cass', '#state-1857 .bio-documents'],
  ['officeholders/john-forsyth', '#state-1834 .office-evidence'],
  ['officeholders/thomas-jefferson', '#vice-president-1797 .office-evidence'],
  ['officeholders/benjamin-h-brewster', '#justice-1881 .bio-context'],
  ['officeholders/walter-f-mondale', '#vice-president-1977 .bio-documents'],
  ['officeholders/william-barr', '#justice-1991 .office-evidence'],
  ['officeholders/grover-cleveland', '#president-1893'],
  ['years/1790','#delegations'],
  ['years/1866','#senators'],
  ['years/1994','#midterm-map'],
  ['years/2026','#midterm-map'],
  ['states/CO','#midterms'],
  ['years/1789', '#allocation-table'],
  ['years/1841', '#officeholders'],
  ['years/1947', '#officeholders'],
  ['years/1974', '#officeholders'],
  ['parties/aph-puerto-rican-autonomist-party-and-its-divided-successors', '#evidence'],
  ['sources/index', 'main a[href*="/atlas/sources/"]'],
  ['data/index', 'main a[href$=".json"]'],
  ...historySections.map(([id, suffix])=>['parties/' + id, '#' + id + '-' + suffix + ' h2'])
];

async function visible(page, selector, exact) {
  const elements = page.locator(selector);
  await elements.first().waitFor({state: 'visible'});
  if (exact !== undefined) assert.equal(await elements.count(), exact, selector + ' unexpected count');
  return elements.first();
}

async function focusIs(page, selector, checkExposure = true) {
  try {
    await page.waitForFunction(s => document.activeElement?.matches(s), selector);
  } catch (error) {
    const found = await page.evaluate(() => document.activeElement?.outerHTML.slice(0, 150));
    throw new Error('Expected focus on ' + selector + ', found ' + found + '. ' + error.message);
  }
  const exposed = await page.evaluate(async () => {
    // Allow scroll and the fixed Ask launcher's focus protection to settle.
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const el = document.activeElement;
    return [...el.getClientRects()].some(box => {
      const left = Math.max(0, box.left), right = Math.min(innerWidth, box.right);
      const top = Math.max(0, box.top), bottom = Math.min(innerHeight, box.bottom);
      if (right <= left || bottom <= top) return false;
      return el.contains(document.elementFromPoint((left + right) / 2, (top + bottom) / 2));
    });
  });
  if (checkExposure) assert(exposed, selector + ' focused but outside the viewport or covered');
  assert(await page.locator(selector + ':focus').count(), selector + ' lost focus');
}

async function press(page, selector, key = 'Enter') {
  const control = await visible(page, selector);
  await control.scrollIntoViewIfNeeded();
  await control.focus();
  await focusIs(page, selector);
  await page.keyboard.press(key);
}

// Run the test engine through Playwright, outside the page's script tags.
// The text edition intentionally blocks executable scripts by policy.
const axeSource = fs.readFileSync(axePath,'utf8');
async function audit(page, label) {
  if (!await page.evaluate(() => Boolean(window.axe?.run))) await page.evaluate(axeSource);
  const result = await page.evaluate(async standards => {
    for (const tag of standards) {
      if (!window.axe.getRules([tag]).length) throw new Error('axe-core has no rules for ' + tag);
    }
    const report = await window.axe.run(document, {
      runOnly: {type: 'tag', values: standards},
      resultTypes: ['violations', 'incomplete']
    });
    return {
      passes: report.passes.length, incomplete: report.incomplete.map(rule =>
        rule.id + ' (' + rule.nodes.length + ') ' + rule.nodes.slice(0,8).map(n => n.target.join(' > ')).join(', ')),
      issues: report.violations.flatMap(rule => rule.nodes.map(node => ({
        rule: rule.id, selector: node.target.join(' > '), summary: node.failureSummary || rule.help
      })))
    };
  }, tags);
  assert(result.passes > 0, label + ' axe returned no passing rules');
  scans++;
  reviews += result.incomplete.length;
  if (result.incomplete.length) console.log(label, 'needs review', result.incomplete.join(' | '));
  for (const finding of result.issues) {
    failures.push(label + ' [' + finding.rule + '] ' + finding.selector + ' ' + finding.summary);
  }
}

// WCAG 1.4.12 overrides. Test both the baseline and the stressed layout.
// A table may scroll within its own region. Page-wide horizontal scrolling fails.
const spacing = [
  '* { line-height:1.5 !important; letter-spacing:.12em !important; word-spacing:.16em !important; }',
  'p { margin-block-end:2em !important; }'
].join('\n');

async function layout(page, label, ticks = false) {
  // Double each computed text size once so fixed-pixel declarations also enlarge.
  for (const variation of ['reflow', 'text spacing', '200% text']) {
    const spaced = variation === 'text spacing';
    const doubled = variation === '200% text';
    if (doubled) await page.evaluate(() => {
      const items = [...document.querySelectorAll('body *:not(svg,svg *,script,style,link,br)')]
        .filter(el => el.getClientRects().length)
        .map(el => [el, el.getAttribute('style'), parseFloat(getComputedStyle(el).fontSize)]);
      window.restoreTextSizes = () => {
        for (const [el, original] of items) {
          if (original === null) el.removeAttribute('style');
          else el.setAttribute('style', original);
        }
        delete window.restoreTextSizes;
      };
      for (const [el, , size] of items) el.style.setProperty('font-size', 2 * size + 'px', 'important');
      const title = items.find(([el]) => el.matches('main h1'));
      if (!title || Math.abs(parseFloat(getComputedStyle(title[0]).fontSize) - 2 * title[2]) > .1)
        throw new Error('Text enlargement did not apply');
    });
    const css = spaced ? await page.evaluateHandle(text => {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(text);
      document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
      return sheet;
    }, spacing) : null;
    const problems = await page.evaluate(async ({ticks, spaced}) => {
      await document.fonts.ready;
      const root = document.documentElement;
      const problems = [];
      const selector = el => el.id ? '#' + el.id :
        el.localName + [...el.classList].map(name => '.' + name).join('') +
        ' ' + (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 38);
      if (root.scrollWidth > root.clientWidth + 1) {
        const offender = [...document.querySelectorAll('body *')].find(el =>
          el.getBoundingClientRect().right > root.clientWidth + 1 && !el.closest('table,.sr-only'));
        problems.push('html scroll width ' + root.scrollWidth + ' > ' + root.clientWidth +
          (offender ? ' near ' + selector(offender) : ''));
      }
      if (spaced) {
        const example = document.querySelector('main h1');
        const style = getComputedStyle(example);
        if (!(parseFloat(style.letterSpacing) >= parseFloat(style.fontSize) * .119)) {
          problems.push('main h1 letter spacing override did not apply');
        }
      }
      for (const el of document.querySelectorAll('a,button,label,summary,p,h1,h2,h3,h4,li')) {
        if (el.clientWidth < 4 || el.clientHeight < 4 || el.closest('.sr-only,[aria-hidden=true]')) continue;
        const style = getComputedStyle(el);
        const clips = value => ['hidden', 'clip'].includes(value);
        if ((clips(style.overflowX) && el.scrollWidth > el.clientWidth + 2) ||
            (clips(style.overflowY) && el.scrollHeight > el.clientHeight + 2)) {
          // A decorative, absolutely positioned photo fills each tile beyond its edges.
          // Check the actual text rectangles, then measure overflow without the photo.
          const art = [...el.querySelectorAll('img[alt=""]')].filter(img => getComputedStyle(img).position === 'absolute');
          const bounds = el.getBoundingClientRect();
          const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
          let clipped = false;
          for (let node; (node = walker.nextNode());) {
            if (!node.data.trim() || node.parentElement.closest('.sr-only')) continue;
            const range = document.createRange();
            range.selectNodeContents(node);
            for (const r of range.getClientRects()) {
              if (r.left < bounds.left - 1 || r.right > bounds.right + 1 ||
                  r.top < bounds.top - 1 || r.bottom > bounds.bottom + 1) clipped = true;
            }
          }
          const saved = art.map(img => img.style.cssText);
          art.forEach(img => img.style.setProperty('display','none','important'));
          if (clipped || (clips(style.overflowX) && el.scrollWidth > el.clientWidth + 2) ||
              (clips(style.overflowY) && el.scrollHeight > el.clientHeight + 2)) {
            problems.push(selector(el) + ' clips content');
          }
          art.forEach((img,i) => { img.style.cssText = saved[i]; });
        }
      }
      const bio = document.querySelector('#office-bio[open]');
      if (bio && bio.scrollWidth > bio.clientWidth + 1) problems.push('#office-bio has horizontal overflow');
      const modal = document.querySelector('#ask-dialog[open] #ask-scroll');
      if (modal && modal.scrollWidth > modal.clientWidth + 1) problems.push('#ask-scroll has horizontal overflow');
      if (ticks) {
        const items = [...document.querySelectorAll('.range-labels span')].filter(el =>
          el.getBoundingClientRect().width > 0 && getComputedStyle(el).visibility !== 'hidden');
        if (items.length < 2 || items[0].textContent !== '1789' || items.at(-1).textContent !== '2026') {
          problems.push('.range-labels missing timeline endpoints');
        }
        for (const [i, el] of items.entries()) {
          const box = el.getBoundingClientRect();
          if (box.left < -1 || box.right > root.clientWidth + 1) problems.push(selector(el) + ' outside viewport');
          for (const other of items.slice(i + 1)) {
            const next = other.getBoundingClientRect();
            if (box.left < next.right && box.right > next.left && box.top < next.bottom && box.bottom > next.top) {
              problems.push('.range-labels overlap at ' + el.textContent + ' and ' + other.textContent);
            }
          }
        }
      }
      return problems;
    }, {ticks, spaced});
    if (doubled) await page.evaluate(() => window.restoreTextSizes());
    for (const issue of problems) failures.push(label + ' [' + variation + '] ' + issue);
    if (css) {
      await css.evaluate(sheet => {
        document.adoptedStyleSheets = document.adoptedStyleSheets.filter(item => item !== sheet);
      });
      await css.dispose();
    }
  }
}

async function checkOffices(page, grid) {
  const roster = page.locator(grid);
  const [president, vicePresident] = await Promise.all([
    roster.locator('.office-president').boundingBox(),
    roster.locator('.office-vice-president').boundingBox()
  ]);
  assert(president && vicePresident && Math.abs(president.y - vicePresident.y) < 2 &&
    president.x + president.width <= vicePresident.x + 1, 'President and vice president must sit side by side');
  const photos = roster.locator('img');
  assert(await photos.count() >= 5, 'Missing officeholder portraits');
  assert.equal(await photos.count(), await roster.locator('.officer-party').count());
  assert(await photos.evaluateAll(async images => {
    await Promise.all(images.map(img => img.decode()));
    return images.every(img => img.naturalWidth && img.getBoundingClientRect().width >= 30);
  }), 'Portrait did not load');
  if (grid === '.year-officeholders') {
    await visible(page, '.office-credits');
    assert(await page.locator('.office-credits a[href^="https://commons.wikimedia.org/wiki/File:"]').count() >= 5);
  }
}

async function exercise(page, name, label) {
  const table = '#map-results-table tbody th[scope="row"]';
  if (name === 'timeline' || name === 'midterms') {
    assert.equal(await page.inputValue('#year-range'), name === 'timeline' ? '1964' : '2026');
    await checkOffices(page, '#timeline-officeholders');
    if (name === 'midterms') {
      assert.equal(await page.locator('#map-heading').textContent(), 'U.S. Senate results');
      await press(page, '.map-top [data-mapmode="general"]');
      assert.equal(await page.inputValue('#year-range'),'2026');
      assert.equal(await page.inputValue('#midterm-year'),'2026');
      assert.match(await page.innerText('#map-context'),/Reported incoming seats/);
      assert.match(page.url(),/y=2026/);
      await layout(page,label+' 2026 House and Senate',true);
      await audit(page,label+' 2026 House and Senate');
      await press(page,'.map-top [data-mapmode="special"]');
      assert.equal(await page.inputValue('#midterm-year'),'2026');
      assert.match(await page.innerText('#story-content'),/Kevin Kiley/);
      assert.match(await page.getAttribute('#us-map [data-state="CA"]','aria-label'),/Party switch/);
      await layout(page,label+' events House',true);
      await audit(page,label+' events House');
      await page.selectOption('#midterm-chamber','senate');
      assert.match(await page.getAttribute('#us-map [data-state="OH"]','aria-label'),/Husted.*Brown/);
      await page.selectOption('#midterm-year','2001');
      await press(page,'#map-results > summary');
      assert.match(await page.innerText('#map-results-table'),/Jeffords/);
      assert.equal(await page.locator(table).count(),51);
      await checkArchiveImages(page,'.election-plates img');
      await layout(page,label+' events Senate',true);
      await audit(page,label+' events Senate');
      await page.selectOption('#midterm-year','1856');
      assert.match(await page.innerText('#map-results-table'),/Hannibal Hamlin changed from Democratic to Republican/);
      assert.match(await page.getAttribute('#us-map [data-state="ME"]','aria-label'),/Hamlin/);
      await checkArchiveImages(page,'.election-plates img');
      await layout(page,label+' early party changes',true);
      await audit(page,label+' early party changes');
      await page.selectOption('#map-state-select','ME');
      const localArt = '#story-content .election-plates img';
      assert.equal(await page.locator(localArt).count(),1);
      assert.match(await page.getAttribute(localArt,'alt'),/Hannibal Hamlin/);
      assert.match(await page.innerText('#story-content figcaption'),/Julian Vannerson/);
      await checkArchiveImages(page,localArt);
      await layout(page,label+' Maine event and portrait',true);
      await audit(page,label+' Maine event and portrait');
      await press(page,'#reset-state');
      assert.equal(await page.locator(localArt).count(),11);
      assert.match(await page.locator(localArt).nth(3).getAttribute('alt'),/Charles Sumner/);
      assert.match(await page.locator(localArt).nth(8).getAttribute('alt'),/Allen and to Archer/);
      assert.match(await page.locator(localArt).last().getAttribute('alt'),/Trumbull/);
      await checkArchiveImages(page,localArt);
      await page.selectOption('#midterm-year','1873');
      assert.match(await page.innerText('#map-results-table'),/Fenton.*Liberal Republican/);
      assert.match(await page.innerText('#map-legend'),/Party alignment/);
      await layout(page,label+' Senate party alignments',true);
      await audit(page,label+' Senate party alignments');
      await page.selectOption('#midterm-chamber','house');
      await page.selectOption('#midterm-year','1814');
      assert.match(await page.innerText('#map-results-table'),/Contested seat.*Bowers.*Isaac Williams Jr/);
      assert.match(await page.getAttribute('#us-map [data-state="NY"]','aria-label'),/Isaac Williams/);
      await page.selectOption('#map-state-select','NY');
      assert.match(await page.innerText('#story-content'),/322 votes/);
      assert.match(await page.getAttribute(localArt,'alt'),/Williams/);
      await checkArchiveImages(page,localArt);
      await layout(page,label+' House contest and record',true);
      await audit(page,label+' House contest and record');
      await press(page,'#reset-state');
      await page.selectOption('#midterm-year','1868');
      assert.match(await page.innerText('#map-results-table'),/Claimant: John Willis Menard.*left the seat empty/);
      assert.match(await page.getAttribute('#us-map [data-state="LA"]','aria-label'),/Disputed election.*Menard/);
      await page.selectOption('#map-state-select','LA');
      assert.match(await page.innerText('#story-content'),/Caleb Hunt/);
      assert(await page.locator(localArt+'[alt*="Menard"]').count());
      await checkArchiveImages(page,localArt);
      await layout(page,label+' disputed return',true);
      await audit(page,label+' disputed return');
      await press(page,'#reset-state');
      await page.selectOption('#midterm-chamber','senate');
      await page.selectOption('#midterm-year','1851');
      assert.match(await page.innerText('#map-results-table'),/Delayed election.*Charles Sumner/);
      await page.selectOption('#map-state-select','MA');
      assert.match(await page.innerText('#story-content'),/Free Soilers/);
      await checkArchiveImages(page,localArt);
      await layout(page,label+' delayed Senate election',true);
      await audit(page,label+' delayed Senate election');
      await press(page,'#reset-state');
      await page.selectOption('#midterm-year','1850');
      await page.selectOption('#map-state-select','SC');
      assert.match(await page.innerText('#story-content'),/Elmore/);
      assert.match(await page.innerText('#story-content'),/Robert W. Barnwell/);
      assert.match(await page.innerText('#map-results-table'),/Interim appointment/);
      await checkArchiveImages(page,localArt);
      await layout(page,label+' interim appointments',true);
      await audit(page,label+' interim appointments');
      await press(page,'#reset-state');
      await page.selectOption('#midterm-chamber','house');
      await page.selectOption('#midterm-year','1801');
      await page.selectOption('#map-state-select','MA');
      assert.match(await page.innerText('#story-content'),/Ballot leader · Orchard Cook/);
      assert.match(await page.innerText('#map-results-table'),/Inconclusive ballot/);
      await checkArchiveImages(page,localArt);
      await layout(page,label+' repeat ballots',true);
      await audit(page,label+' repeat ballots');
      await press(page,'#reset-state');
      await page.selectOption('#midterm-year','1842');
      await page.selectOption('#map-state-select','OH');
      assert.match(await page.innerText('#story-content'),/Seat vacated/);
      await checkArchiveImages(page,localArt);
      await layout(page,label+' return after censure',true);
      await audit(page,label+' return after censure');
      for (const [year,chamber,state,event,people] of [
        ['1835','senate','TN','Party alignment',['Hugh Lawson White','Anti-Jacksonian']],
        ['1840','house','NJ','Seat decision',['July 16, 1840','111 to 82','102 to 22']],
        ['1848','house','WI','Special election',['Henry Hastings Sibley','John Hubbard Tweedy','St. Croix']],
        ['1848','senate','IA','Delayed election',['George W. Jones','Augustus C. Dodge','38 to 19']],
        ['1856','house','KS','Special election',['John Wilkins Whitfield','Reeder','110 to 92']],
        ['1850','house','NH','Special election',['Morrison','Perkins','247']],
        ['1850','house','PA','Special election',['Brisbin','Danville','363']],
        ['1852','senate','KY','Seat decision',['Dixon','Meriwether','December 20, 1852']],
        ['1857','senate','IA','Special election',['Harlan','28 to 18','January 29']],
        ['1859','house','NE','Seat decision',['Ferguson','Chapman','99 to 93']],
        ['1860','house','NE','Contested seat',['Daily','Estabrook','Calhoun County']],
        ['1864','house','SD','Contested seat',['William Jayne','Todd','64 to 31']],
        ['1867','senate','KS','Special election',['Edmund G. Ross','68 votes']],
        ['1870','house','SC','Special election',['Whittemore','Joseph Rainey','130 votes to 76']],
        ['1870','senate','MS','Seat decision',['Hiram R. Revels','Adelbert Ames','48 to 8']],
        ['1873','house','OR','Special election',['James W. Nesmith','October 13']],
        ['1877','senate','LA','Seat decision',['William P. Kellogg','James B. Eustis']],
        ['1798','house','MD','Special election',['Joshua Seney','William Hindman','Joseph Hopper Nicholson']],
        ['1817','house','MO','Special election',['John Scott','Rufus Easton','2,406','2,014']],
        ['1826','house','MI','Seat decision',['Austin Eli Wing','Sault Ste. Marie']],
        ['1829','house','TN','Party alignment',['David Crockett','Anti-Jacksonian']],
        ['1832','senate','SC','Special election',['John C. Calhoun','December 12, 1832','Robert Y. Hayne']],
        ['1791','house','MA','Inconclusive ballot',['Phanuel Bishop','George Thacher','1,039','1,038']],
        ['1794','senate','DE','Seat decision',['Kensey Johns','March 28, 1794']],
        ['1795','senate','GA','Party alignment',['James Gunn','James Jackson']],
        ['1809','house','MA','Election rerun',['William Baylies','Charles Turner Jr.']],
        ['1834','house','KY','Seat decision',['Letcher','June 12, 1834','December 1, 1834']],
        ['1862','house','LA','Special election',['Benjamin F. Flanders','Michael Hahn']],
        ['1862','senate','MO','Expulsion',['Trusten Polk','Waldo P. Johnson','John B. Henderson','Robert Wilson']]
      ]) {
        await press(page,'#reset-state');
        await page.selectOption('#midterm-chamber',chamber);
        await page.selectOption('#midterm-year',year);
        await page.selectOption('#map-state-select',state);
        const story=await page.innerText('#story-content');
        const table=await page.innerText('#map-results-table');
        assert(table.includes(event)&&story.includes(event));
        for(const text of people)assert(story.includes(text)&&table.includes(text),text);
        await checkArchiveImages(page,localArt);
        await layout(page,label+' '+state+' '+year,true);
        await audit(page,label+' '+state+' '+year);
      }
      await press(page,'#reset-state');
      await page.selectOption('#midterm-chamber','house');
      await page.selectOption('#midterm-year','1814');
      await page.selectOption('#map-state-select','NY');
      await press(page,'#reset-state');
      await press(page,'#map-results > summary');
      await page.selectOption('#midterm-chamber','house');
      await page.selectOption('#midterm-year','2024');
      await press(page,'.map-top [data-mapmode="general"]');
      assert.equal(await page.inputValue('#midterm-year'),'2024');
      assert.match(await page.locator('#map-context').innerText(),/Republicans 220/);
      await checkArchiveImages(page,'.election-plates img');
      await layout(page,label+' presidential year House',true);
      await audit(page,label+' presidential year House');
      await page.selectOption('#midterm-year','1789');
      assert.match(await page.locator('#map-context').innerText(),/First Congress/);
      await page.selectOption('#midterm-chamber','senate');
      await page.selectOption('#midterm-year','2020');
      assert.match(await page.locator('#us-map [data-state="GA"]').getAttribute('aria-label'),/Ossoff.*Warnock/);
      await press(page,'#map-results > summary');
      assert.equal(await page.locator(table).count(),51);
      await layout(page,label+' presidential year Senate',true);
      await audit(page,label+' presidential year Senate');
      await press(page,'#map-results > summary');
      await page.selectOption('#midterm-chamber','house');
      await page.selectOption('#midterm-year','2024');
      await press(page, '.map-top [data-mapmode="congress"]');
      await page.selectOption('#midterm-year','2026');
      assert.equal(await page.inputValue('#midterm-year'),'2026');
      await page.selectOption('#midterm-year','1994');
      assert.match(await page.locator('#map-context').innerText(),/Republicans 230/);
      await checkArchiveImages(page,'.election-plates img');
      await layout(page,label+' House delegations',true);
      await audit(page,label+' House delegations');
      await page.selectOption('#midterm-chamber','senate');
      assert.match(await page.locator('#us-map [data-state="CO"]').getAttribute('aria-label'),/Campbell.*Republican/);
      await press(page,'#map-results > summary');
      assert.equal(await page.locator(table).count(),51);
      await layout(page,label+' Senate rosters',true);
      await audit(page,label+' Senate rosters');
      await press(page,'#map-results > summary');
      await page.selectOption('#midterm-year','2026');
      await press(page, '.map-top [data-mapmode="midterms"]');
      await press(page, '.map-top [data-mapmode="changes"]');
      assert.equal(await page.locator('#map-heading').innerText(),'2020 → 2024');
      assert.match(await page.locator('#map-note').innerText(),/Arizona.*Georgia.*Michigan.*Nevada.*Pennsylvania.*Wisconsin/);
      await checkArchiveImages(page, '.election-plates img');
      await layout(page,label+' latest changes',true);
      await audit(page,label+' latest changes');
      await press(page, '.map-top [data-mapmode="midterms"]');
      assert.equal(await page.locator('#map-heading').innerText(), 'U.S. Senate results');
      assert.match(await page.locator('.office-justice').innerText(), /Pam Bondi.*Todd Blanche.*August/s);
      assert.match(await page.locator('#timeline-officeholders').innerText(), /President.*Donald J\. Trump.*Vice president.*JD Vance/s);
    }
    if (name === 'timeline') {
      const slider = page.locator('#year-range');
      await press(page, '#year-range', 'ArrowLeft');
      assert.equal(await slider.inputValue(), '1963');
      const offices = page.locator('#timeline-officeholders');
      await checkOffices(page, '#timeline-officeholders');
      assert.match(await offices.locator('.office-treasury').innerText(), /C\. Douglas Dillon.*Republican/s);
      assert.match(await offices.innerText(), /John F\. Kennedy.*Lyndon B\. Johnson.*November.*Vice president.*Lyndon B\. Johnson.*Vacant/s);
      assert.equal(await page.locator('#timeline-officeholders-source').getAttribute('href'), '/atlas/years/1963.html#officeholders');
      const vp = offices.locator('.office-vice-president a.officer-link');
      const dialog = page.getByRole('dialog', {name:'Lyndon B. Johnson'});
      assert.equal(await offices.getByRole('link', {name:/Vacant/}).count(),0);
      await vp.press('Enter');
      await dialog.waitFor();
      assert.match(await dialog.innerText(),/Vice president.*Space Council.*Sources/s);
      assert.equal(await dialog.locator('a.bio-more').getAttribute('href'),'/atlas/officeholders/lyndon-b-johnson.html#vice-president-1961');
      assert(await dialog.getByRole('button', {name:'Close biography'}).evaluate(b=>b===document.activeElement));
      await layout(page,label + ' vice president biography');
      await audit(page,label + ' vice president biography');
      await page.keyboard.press('Escape');
      await dialog.waitFor({state:'hidden'});
      assert(await vp.evaluate(a=>a===document.activeElement),'Restore the portrait link');
      const president = offices.locator('.office-president a.officer-link').last();
      await president.locator('img').click();
      await dialog.waitFor();
      assert.match(await dialog.innerText(),/Civil Rights Act of 1964/);
      await dialog.getByRole('button').click();
      await dialog.waitFor({state:'hidden'});
      assert(await president.evaluate(a=>a===document.activeElement));
      await offices.locator('.office-treasury .officer-name').click();
      const cabinetBio = page.getByRole('dialog', {name:'C. Douglas Dillon'});
      await cabinetBio.waitFor();
      assert.match(await cabinetBio.innerText(),/Revenue Act/);
      assert.match(await cabinetBio.locator('.bio-account').innerText(),/investment credit.*\$10,000.*\$700/s);
      assert.match(await cabinetBio.locator('.bio-detail').innerText(),/Operation Twist/);
      assert.match(await cabinetBio.locator('.bio-context').innerText(),/gold backing.*February 1964/s);
      const illustrations = cabinetBio.locator('.office-evidence img');
      assert.equal(await illustrations.count(),5);
      for (const illustration of await illustrations.all()) {
        assert(await illustration.evaluate(async img=>{await img.decode();return !!img.alt && img.naturalWidth>0}));
      }
      assert(await cabinetBio.locator('.bio-documents a').count()>=8);
      assert.equal(await cabinetBio.locator('.bio-documents a[href$="STATUTE-76-Pg960.pdf#page=4"]').count(),1);
      const captions = (await cabinetBio.locator('figcaption').allInnerTexts()).join(' ');
      assert.match(captions,/Knudsen/);
      assert.match(captions,/Statutes at Large/);
      assert.match(captions,/Federal Open Market Committee/);
      assert(await cabinetBio.locator('a[href^="https://"]').count() >= 2);
      await audit(page,label + ' cabinet biography');
      await page.keyboard.press('Escape');
      await cabinetBio.waitFor({state:'hidden'});
      await slider.focus();
      assert.match(await page.locator('#checkpoint-select option:checked').innerText(), /Choose a checkpoint/);
      await page.keyboard.press('ArrowRight');
      assert.equal(await slider.inputValue(), '1964');
      await press(page, '#flag-info-toggle');
      await visible(page, '#flag-details');
      await audit(page, label + ' flag details');
      await press(page, '#flag-info-toggle');
      await press(page, '#play');
      assert.match(await page.locator('#play').getAttribute('aria-label'), /Pause/);
      await page.keyboard.press('Escape');
      assert.match(await page.locator('#play').getAttribute('aria-label'), /Play/);
    }
    await page.locator('#map-skip').focus();
    await focusIs(page, '#map-skip');
    assert(await page.locator('#map-skip').evaluate(el => el.offsetWidth >= 24 && el.offsetHeight >= 24 &&
      el.scrollWidth <= el.clientWidth + 1 && el.scrollHeight <= el.clientHeight + 1), 'Skip label must fit on focus');
    await press(page, '#map-results > summary');
    await visible(page, table, 51);
    await focusIs(page, '#map-results > summary');
    if (name === 'timeline') {
      await press(page, '.map-top [data-mapmode="changes"]');
      await visible(page, '#compare-year');
      assert.equal(await page.inputValue('#compare-year'),'auto');
      assert.equal(await page.locator('#map-heading').innerText(),'1960 → 1964');
      await page.selectOption('#compare-year', '1952');
      assert.match(await page.locator('#map-heading').innerText(),/1952/);
      await page.selectOption('#compare-year', '1960');
      await press(page,'.change-groups summary');
      assert.match(await page.locator('.change-groups').innerText(),/District of Columbia/);
      const values = await page.locator('#map-results-table tbody').innerText();
      for (const text of ['Changed', 'Unchanged', 'No comparable allocation']) {
        assert(values.includes(text), '#map-results-table missing ' + text);
      }
    } else {
      assert.match(await page.locator('#map-results-table caption').innerText(), /2026.*Certified returns and Associated Press calls/);
      const alaska = page.locator('#map-results-table tbody tr').filter({hasText: 'Alaska'});
      assert.match(await alaska.innerText(), /Certified winner.*Mary Peltola/s);
    }
    await layout(page, label + ' expanded map', true);
    await audit(page, label + ' expanded map');
    await press(page, '#map-results > summary');
    await press(page, '#us-map [data-state="AL"]', 'ArrowRight');
    // Alaska's bounding box includes the sea, so a midpoint hit test is inappropriate.
    await focusIs(page, '#us-map [data-state="AK"]', false);
    await page.keyboard.press('Enter');
    await focusIs(page, '#us-map [data-state="AK"][aria-pressed="true"]', false);
    assert.equal(await page.inputValue('#state-select'), 'AK', '#state-select did not follow the map');
    if (name === 'midterms') {
      assert.match(await page.locator('#story-content').innerText(), /Certified winner.*144,583/s);
      assert.equal(await page.locator('#story-content a[href="/atlas/years/2026.html#senate-count-AK"]').count(), 1);
    }
    await press(page, '#tab-state', 'ArrowLeft');
    await focusIs(page, '#tab-evidence[aria-selected="true"]');
    if (name === 'timeline') {
      await ask(page, label);
      if (page.viewportSize().width === 320) {
        await page.setViewportSize({width: 768, height: 390});
        const summary = page.locator('#map-results > summary');
        await summary.tap();
        await visible(page, table, 51);
        await page.locator('#map-state-select').selectOption('RI');
        assert.equal(await page.locator('#state-select').inputValue(), 'RI');
        await summary.tap();
        assert.equal(await page.locator('#map-results').getAttribute('open'), null);
        await layout(page, label + ' landscape touch', true);
      }
      await page.emulateMedia({forcedColors:'active'});
      await press(page, '#year-range', 'ArrowRight');
      await focusIs(page, '#year-range');
      assert(await page.evaluate(() => matchMedia('(forced-colors:active)').matches &&
        getComputedStyle(document.activeElement).outlineStyle !== 'none'), 'Missing high contrast focus');
      await page.emulateMedia({forcedColors:'none'});
    }
  } else if (name === 'library') {
    await visible(page, '#source-results .source-card', 10);
    const next = '.library-status button:last-child';
    await press(page, next);
    await focusIs(page, next);
    assert.match(await page.locator('#source-result-count').innerText(), /11–20/);
    await page.fill('#source-search', 'no matching record 999998877');
    await visible(page, '#source-results .no-results');
    await page.fill('#source-search', 'Why Did the Democrats Lose the South');
    await page.selectOption('#source-kind', {label: 'Historical scholarship'});
    await visible(page, '#source-S01 a.record-link', 1);
    await page.selectOption('#source-kind', {index:0});
    await page.fill('#source-search', 'Were the Populists Prophets?');
    await visible(page, '#source-APH_AGR06 a.record-link', 1);
    await page.fill('#source-search', 'REF_334');
    await visible(page, '#source-REF_334 a.record-link [lang="es"]', 1);
    await page.fill('#source-search', 'REF_304');
    await visible(page, '#source-REF_304 a.record-link [lang="haw"]', 1);
  } else if (name === 'parties') {
    await page.fill('#party-search', 'no matching party 999998877');
    await visible(page, '#party-results .party-empty');
    await page.fill('#party-search', 'Federalist Party');
    await page.selectOption('#party-scope', 'national');
    const card = '#party-results h2 [data-party-open="aph-federalist-party"]';
    await press(page, card);
    await focusIs(page, '#party-profile-title');
    const rival = '#party-profile [data-party-connection][data-party-open="aph-democratic-republican-party-or-jeffersonian-republicans"]';
    assert.match(await (await visible(page, rival)).evaluate(link => link.closest('section').innerText), /first transfer of presidential power/i);
    await press(page, rival);
    await focusIs(page, '#party-profile-title');
    assert.match(await page.locator('#party-profile-title').innerText(), /Jeffersonian Republicans/);
    await press(page, '[data-party-back]');
    await focusIs(page, card);
    await page.selectOption('#party-scope', 'all');
    await page.fill('#party-search', 'Fireproof Party');
    await press(page, '#party-added', 'Space');
    assert(await page.locator('#party-added').isChecked());
    const newCard = '#party-results h2 [data-party-open="aph-fireproof-party-of-chicago"]';
    await press(page, newCard);
    await focusIs(page, '#party-profile-title');
    assert.equal(await page.locator('#party-profile-title').textContent(), 'Fireproof Party of Chicago');
    await press(page, '[data-party-back]');
    await focusIs(page, newCard);
    await page.fill('#party-search', 'Shawnee platform coalition');
    const oklahoma = '#party-results h2 [data-party-open="aph-farmer-labor-reconstruction-league-of-oklahoma"]';
    await press(page, oklahoma);
    await focusIs(page, '#party-profile-title');
    assert.equal(await page.locator('#party-profile-title').textContent(), 'Farmer-Labor Reconstruction League of Oklahoma');
    await press(page, '[data-party-back]');
    await focusIs(page, oklahoma);
    for (const [person, id] of [
      ['Emil Seidel', 'aph-social-democratic-party-of-milwaukee'],
      ['Jasper McLevy', 'aph-socialist-party-of-bridgeport'],
      ['Anna Maley', 'aph-socialist-party-of-washington'],
      ['Henry L. Loucks', 'aph-independent-party-of-south-dakota'],
      ['Clair Stoner', 'aph-farmer-labor-party-of-sheridan-county'],
      ['William A. Peffer', 'aph-peoples-party-of-kansas'],
      ['Omer Kem', 'aph-peoples-independent-party-of-nebraska'],
      ['Davis Hanson Waite', 'aph-peoples-party-of-colorado'],
      ['Tom Watson', 'aph-peoples-party-of-georgia'],
      ['Thomas Nugent', 'aph-peoples-party-of-texas'],
      ['B. Gratz Brown', 'aph-liberal-republican-party-of-missouri'],
      ['William Randolph Hearst', 'aph-municipal-ownership-league-of-new-york-city'],
      ['Hiram Johnson', 'aph-progressive-party-of-california'],
      ['Laura Starcher', 'aph-womens-ticket-of-umatilla'],
      ['Grace Miller', 'aph-womens-ticket-of-jackson'],
      ['Solon Chase', 'aph-greenback-party-of-maine'],
      ['Edward Hooker Gillette', 'aph-greenback-party-of-iowa'],
      ['William Harrison Hamman', 'aph-greenback-party-of-texas'],
      ['Henry Smith', 'aph-peoples-party-of-milwaukee'],
      ['Robert Nelson', 'aph-united-labor-party-of-chicago'],
      ['Philo Carpenter', 'aph-liberty-party-of-chicago'],
      ['John Van Buren', 'aph-barnburner-democrats-of-new-york'],
      ['Charles Sumner', 'aph-free-soil-party-of-massachusetts'],
      ['Norton Strange Townshend', 'aph-free-soil-party-of-ohio'],
      ['Charles Durkee', 'aph-free-soil-party-of-wisconsin'],
      ['John C. Chase', 'aph-social-democratic-party-of-haverhill'],
      ['Thomas Van Lear', 'aph-socialist-party-of-minneapolis'],
      ['Job Harriman', 'aph-socialist-party-of-los-angeles'],
      ['Morris Hillquit', 'aph-socialist-party-of-new-york-city'],
      ['Reddin Andrews', 'aph-socialist-party-of-texas'],
      ['John Rankin Rogers', 'aph-peoples-party-of-washington'],
      ['Nathan Pierce', 'aph-peoples-party-of-oregon'],
      ['James Gunn', 'aph-peoples-party-of-idaho'],
      ['Ella Knowles', 'aph-peoples-party-of-montana'],
      ['William H. Shoudy', 'aph-peoples-party-of-seattle'],
      ['Mary D. Lowman', 'aph-womens-ticket-of-oskaloosa'],
      ['Mary Elizabeth Woolley Chamberlain', 'aph-womens-ticket-of-kanab'],
      ['Mary Goodell Burt', 'aph-womens-ticket-of-yoncalla'],
      ['Margaret Dreier Robins', 'aph-progressive-party-of-illinois'],
      ['Willis J. Hulings', 'aph-washington-party-of-pennsylvania'],
      ['George W. Jones', 'aph-working-mens-party-of-philadelphia'],
      ['Ebenezer Ford', 'aph-working-mens-party-of-new-york-city'],
      ['Solomon Southwick', 'aph-anti-masonic-party-of-new-york'],
      ['Aaron Leland', 'aph-anti-masonic-party-of-vermont'],
      ['Henry A. Muhlenberg', 'aph-anti-masonic-party-of-pennsylvania'],
    ]) {
      await page.fill('#party-search', person);
      const result = '#party-results h2 [data-party-open="' + id + '"]';
      await press(page, result);
      await focusIs(page, '#party-profile-title');
      await checkArchiveImages(page, '#party-profile .profile-archive img:visible');
      await press(page, '[data-party-back]');
      await focusIs(page, result);
    }
  } else if (name === 'profile') {
    await press(page, '[data-party-jump="sources-title"]');
    await focusIs(page, '#sources-title');
  } else if (archiveViews.has(name)) {
    const [id, sourceId] = archiveViews.get(name);
    const credit = '#party-profile .profile-archive a[href="/atlas/sources/' + sourceId + '.html"]';
    await press(page, credit);
    await page.waitForURL(url => url.pathname === '/atlas/sources/' + sourceId + '.html');
    await visible(page, 'main a[href="/atlas/parties/' + id + '.html"]');
  } else if (name === 'guide') {
    await press(page, '#table-heading-0');
    await visible(page, '#guide-content details[open] table caption');
    await layout(page, label + ' expanded guide table');
    await audit(page, label + ' expanded guide table');
  } else if (name === 'evolution') {
    await press(page, '#evolution-select', 'Home');
    await focusIs(page, '#evolution-select');
    assert.match(await page.locator('#evolution-status').textContent(), /1789/, '#evolution-status did not update');
    const select = page.locator('#evolution-select');
    const periods = await select.locator('option').evaluateAll(options=>options.map(option=>({
      id:option.value, year:option.textContent.slice(0,4)
    })));
    let previous;
    for (const {id,year} of periods) {
      await select.selectOption(id);
      const gallery = '#evolution-images-' + year;
      const images = gallery + ' .evolution-archive img';
      await visible(page,images,3);
      const current = await page.locator(images).evaluateAll(nodes=>nodes.map(node=>node.getAttribute('src')).join(' '));
      assert.notEqual(current,previous,'Gallery did not update for '+year);
      previous = current;
      await checkArchiveImages(page,images);
      if (['1789','1959','2026'].includes(year)) {
        await layout(page,label+' period '+year);
        await audit(page,label+' period '+year);
      }
    }
    await select.selectOption(periods.find(period=>period.year==='1959').id);
    const source = '/atlas/sources/EVOLUTION_ALASKA.html';
    const credit = '#evolution-images-1959 a[href="' + source + '"]';
    await page.locator(credit).focus();
    await focusIs(page,credit);
    await page.keyboard.press('Enter');
    await page.waitForURL(url=>url.pathname===source);
    await visible(page,'main a[href="/atlas/years/evolution.html"]');
  } else throw new Error('No keyboard scenario for ' + name);
}

async function ask(page, label) {
  await press(page, '.ask-nav-button');
  await visible(page, '#ask-dialog[open]');
  await focusIs(page, '#ask-input');
  await press(page, '.ask-submit');
  await focusIs(page, '#ask-input[aria-invalid="true"][aria-describedby~="ask-error"]');
  assert((await page.locator('#ask-error[role="alert"]').innerText()).trim(), '#ask-error empty');
  await layout(page, label + ' Ask error');
  await audit(page, label + ' Ask error');
  await page.fill('#ask-input', 'Why did Black voters move toward the Democratic Party?');
  assert.equal(await page.getAttribute('#ask-input', 'aria-invalid'), null, '#ask-input still invalid');
  await press(page, '.ask-submit');
  await focusIs(page, '#ask-answer-title');
  await visible(page, '#ask-result .ask-answer');
  await layout(page, label + ' Ask answer');
  await audit(page, label + ' Ask answer');
  await page.keyboard.press('Escape');
  await focusIs(page, '.ask-nav-button');
}

async function noScripts(page, origin, width) {
  assert.equal(await page.getAttribute('body', 'data-ready'), null, 'body initialized with scripts disabled');
  assert(!await page.locator('.atlas-grid').isVisible(), '.atlas-grid should be hidden without scripts');
  await page.locator('.reading-start a[href="/atlas/years/2026.html#senate"]').press('Enter');
  await page.waitForURL(origin + '/atlas/years/2026.html#senate');
  await visible(page, '#officeholders');
  await checkOffices(page, '.year-officeholders');
  assert.match(await page.locator('.year-officeholders').innerText(), /Donald J\. Trump.*JD Vance/s);
  await page.locator('.year-officeholders .office-state a').press('Enter');
  await page.waitForURL(origin+'/atlas/officeholders/marco-rubio.html#state-2025');
  await visible(page, '#state-2025 .bio-account');
  await visible(page, '#state-2025 .bio-detail');
  await visible(page, '#state-2025 figure figcaption a');
  const figures = page.locator('#state-2025 figure');
  assert(await figures.count() >= 2);
  for (const figure of await figures.all()) {
    const img = figure.locator('img');
    assert(await img.evaluate(async el=>{await el.decode();return !!el.alt && el.naturalWidth>0 && el.naturalHeight>0}));
    assert.match(await figure.locator('figcaption a').getAttribute('href'),/^https:\/\//);
    assert((await figure.locator('.evidence-credit').innerText()).trim());
  }
  assert.match(await page.locator('main').innerText(),/Marco Rubio.*Panama.*Sources/s);
  assert(await page.locator('.service-entry li a[href^="https://"]').count() >= 2);
  await page.locator('.service-entry a[href="/atlas/years/2025.html#officeholders"]').press('Enter');
  await page.waitForURL(origin + '/atlas/years/2025.html#officeholders');
  await checkOffices(page,'.year-officeholders');
  await page.goto(origin + '/atlas/years/2026.html#senate');
  await visible(page, '#senate-count-AK');
  assert.match(await page.locator('#senate-AK').locator('xpath=ancestor::tr').innerText(), /Mary Peltola.*certified/s);
  await page.goto(origin + '/');
  const timeline = await visible(page, '.reading-start a[href="/atlas/years/index.html"]');
  await timeline.click();
  await page.waitForURL(origin + '/atlas/years/index.html');
  const year = await visible(page, 'main a[href="/atlas/years/1964.html"]');
  await year.click();
  await page.waitForURL(origin + '/atlas/years/1964.html');
  await visible(page, '#allocation-table');
  await visible(page, 'main table caption');
  assert.equal(await page.locator('main a[href^="#state-"]').count(), 51, 'No-script map links');
  assert(await page.evaluate(() => document.documentElement.scrollWidth) <= width + 1, 'No-script year reflow');

  await page.locator('header nav a[href="/atlas/parties/index.html"]').click();
  const freeSoil = '/atlas/parties/aph-free-soil-party.html';
  await page.locator('main a[href="' + freeSoil + '"]').click();
  await page.waitForURL(origin + freeSoil);
  await visible(page, '#aph-free-soil-party-the-plow-on-the-campaign-banner h2');
  await checkArchiveImages(page);
  const sourceLink = await visible(page, 'main .profile-archive a');
  await sourceLink.scrollIntoViewIfNeeded();
  await sourceLink.focus();
  // A script-disabled document cannot settle an assertion with page animation callbacks.
  assert(await sourceLink.evaluate(link => {
    const box = link.getBoundingClientRect();
    return document.activeElement === link && box.top >= 0 && box.bottom <= innerHeight &&
      link.contains(document.elementFromPoint((box.left + box.right) / 2, (box.top + box.bottom) / 2));
  }), 'The archival source link must have unobscured keyboard focus without JavaScript');
  await sourceLink.press('Enter');
  await page.waitForURL(origin + '/atlas/sources/HIST_FREE_SOIL_PRINT.html');
  await visible(page, 'main a[href="' + freeSoil + '"]');

  const liberty = '/atlas/parties/aph-liberty-party.html';
  await page.goto(origin + liberty);
  const comparison = '#aph-liberty-party-connection-free-soil-party';
  await (await visible(page, comparison + ' a[href="' + freeSoil + '"]')).press('Enter');
  await page.waitForURL(origin + freeSoil);
  await visible(page, '#aph-free-soil-party-connection-liberty-party a[href="' + liberty + '"]');

  await page.locator('header nav a[href="/atlas/parties/index.html"]').click();
  const fireproof = '/atlas/parties/aph-fireproof-party-of-chicago.html';
  const newProfile = await visible(page, 'main a[href="' + fireproof + '"]');
  await newProfile.press('Enter');
  await page.waitForURL(origin + fireproof);
  await visible(page, '#aph-fireproof-party-of-chicago-after-the-fire h2');
  const electionRecord = await visible(page,
    '#aph-fireproof-party-of-chicago-after-the-fire a[href="/atlas/sources/LOCAL_FIRE_ELECTION.html"]');
  await electionRecord.press('Enter');
  await page.waitForURL(origin + '/atlas/sources/LOCAL_FIRE_ELECTION.html');
  await visible(page, 'main a[href="' + fireproof + '"]');

  await page.locator('header nav a[href="/atlas/parties/index.html"]').click();
  const baltimore = '/atlas/parties/aph-city-reform-association-of-baltimore.html';
  const baltimoreEntry = await visible(page, 'main a[href="' + baltimore + '"]');
  await baltimoreEntry.press('Enter');
  await page.waitForURL(origin + baltimore);
  await visible(page, '#aph-city-reform-association-of-baltimore-a-new-board-and-a-reform-slate h2');
  await checkArchiveImages(page);
  await page.locator('main .profile-archive a[href="/atlas/sources/LOCAL_BAL_BROWN_PORTRAIT.html"]').press('Enter');
  await page.waitForURL(origin + '/atlas/sources/LOCAL_BAL_BROWN_PORTRAIT.html');
  await visible(page, 'main a[href="' + baltimore + '"]');

  await page.locator('header nav a[href="/atlas/parties/index.html"]').press('Enter');
  const crescentCity = '/atlas/parties/aph-crescent-city-democratic-association-of-new-orleans.html';
  const crescentCityEntry = await visible(page, 'main a[href="' + crescentCity + '"]');
  await crescentCityEntry.press('Enter');
  await page.waitForURL(origin + crescentCity);
  await visible(page, 'main .profile-archive img', 2);
  await checkArchiveImages(page);
  const letterhead = '/atlas/sources/LOCAL_LA_CRESCENT_LETTERHEAD.html';
  await page.locator('main .profile-archive a[href="' + letterhead + '"]').press('Enter');
  await page.waitForURL(origin + letterhead);
  const crescentCityBacklink = await visible(page, 'main a[href="' + crescentCity + '"]');
  await crescentCityBacklink.press('Enter');
  await page.waitForURL(origin + crescentCity);

  await page.locator('header nav a[href="/atlas/parties/index.html"]').press('Enter');
  const kansasCity = '/atlas/parties/aph-citizens-association-of-kansas-city.html';
  const kansasCityEntry = await visible(page, 'main a[href="' + kansasCity + '"]');
  await kansasCityEntry.press('Enter');
  await page.waitForURL(origin + kansasCity);
  await visible(page, 'main .profile-archive img', 1);
  await checkArchiveImages(page);
  const gagePortrait = '/atlas/sources/LOCAL_MO_KC_CA_GAGE_PORTRAIT.html';
  await page.locator('main .profile-archive a[href="' + gagePortrait + '"]').press('Enter');
  await page.waitForURL(origin + gagePortrait);
  const kansasCityBacklink = await visible(page, 'main a[href="' + kansasCity + '"]');
  await kansasCityBacklink.press('Enter');
  await page.waitForURL(origin + kansasCity);

  await page.locator('header nav a[href="/atlas/parties/index.html"]').press('Enter');
  const oregon1874 = '/atlas/parties/aph-oregon-independent-ticket-of-1874.html';
  const oregon1874Entry = await visible(page, 'main a[href="' + oregon1874 + '"]');
  await oregon1874Entry.press('Enter');
  await page.waitForURL(origin + oregon1874);
  await visible(page, 'main .profile-archive img', 1);
  await checkArchiveImages(page);
  const oregonTicketCredit = '/atlas/sources/LOCAL_OR_1874_TICKET_PRINT.html';
  await page.locator('main .profile-archive a[href="' + oregonTicketCredit + '"]').press('Enter');
  await page.waitForURL(origin + oregonTicketCredit);
  const oregon1874Backlink = await visible(page, 'main a[href="' + oregon1874 + '"]');
  await oregon1874Backlink.press('Enter');
  await page.waitForURL(origin + oregon1874);

  await page.locator('header nav a[href="/atlas/parties/index.html"]').press('Enter');
  const newMexico = '/atlas/parties/aph-peoples-constitutional-party-of-new-mexico.html';
  await (await visible(page, 'main a[href="' + newMexico + '"]')).press('Enter');
  await page.waitForURL(origin + newMexico);
  await visible(page, 'main .profile-archive img', 2);
  await checkArchiveImages(page);
  const tijerinaPoster = '/atlas/sources/LOCAL_NM_PCP_POSTER_1968.html';
  await (await visible(page, 'main .profile-archive a[href="' + tijerinaPoster + '"]')).press('Enter');
  await page.waitForURL(origin + tijerinaPoster);
  await visible(page, 'main a[href^="https://lemoorecollege.edu/oer/documents/"]');
  await (await visible(page, 'main a[href="' + newMexico + '"]')).press('Enter');
  await page.waitForURL(origin + newMexico);

  await page.locator('header nav a[href="/atlas/years/index.html"]').press('Enter');
  const evolution = '/atlas/years/evolution.html';
  await page.locator('main a[href="' + evolution + '"]').press('Enter');
  await page.waitForURL(origin + evolution);
  await page.locator('main a[href="#year-1959"]').press('Enter');
  await page.waitForURL(origin + evolution + '#year-1959');
  const gallery = '#evolution-images-1959';
  await visible(page, gallery + ' img', 3);
  await checkArchiveImages(page, gallery + ' img');
  await page.locator(gallery + ' a[href="/atlas/sources/EVOLUTION_ALASKA.html"]').press('Enter');
  await page.waitForURL(origin + '/atlas/sources/EVOLUTION_ALASKA.html');
  await visible(page,'main a[href="' + evolution + '"]');
}

async function checkArchiveImages(page, selector = 'figure.profile-archive img:visible') {
  const images = await page.locator(selector).all();
  for (const image of images) {
    await image.scrollIntoViewIfNeeded();
    const result = await image.evaluate(async node => {
      await node.decode();
      const bounds = node.getBoundingClientRect();
      return {
        src: node.getAttribute('src'), alt: node.getAttribute('alt'),
        width: node.naturalWidth, height: node.naturalHeight,
        declaredWidth: Number(node.getAttribute('width')), declaredHeight: Number(node.getAttribute('height')),
        fits: bounds.width > 0 && bounds.right <= document.documentElement.clientWidth + 1 && bounds.left >= -1
      };
    });
    assert(result.alt && result.width > 0 && result.height > 0 && result.fits, 'Missing or clipped archival image ' + result.src);
    assert.equal(result.width, result.declaredWidth, 'Image width ' + result.src);
    assert.equal(result.height, result.declaredHeight, 'Image height ' + result.src);
  }
  if (images.length) await page.evaluate(() => window.scrollTo(0, 0));
}

async function contextFor(browser, origin, width, scripts) {
  const context = await browser.newContext({
    viewport: {width, height: 900}, hasTouch: width === 320, reducedMotion: 'reduce', locale: 'en-US',
    javaScriptEnabled: scripts, serviceWorkers: 'block'
  });
  context.setDefaultTimeout(7000);
  context.setDefaultNavigationTimeout(20000);
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin === origin) return route.continue();
    failures.push('Blocked nonlocal request on ' + route.request().frame().url() + ' to ' + url.origin);
    return route.abort();
  });
  await context.routeWebSocket('**/*', socket => {
    failures.push('Blocked WebSocket ' + socket.url());
    return socket.close();
  });
  return context;
}

async function visit(context, origin, width, route, selector, name) {
  const page = await context.newPage();
  const label = width + 'px ' + route + ' (' + name + ')';
  page.on('pageerror', error => failures.push(label + ' runtime error ' + error.message));
  page.on('console', msg => {
    if (msg.type() === 'error') failures.push(label + ' console error ' + msg.text());
  });
  page.on('response', res => {
    if (res.status() >= 400) failures.push(label + ' HTTP ' + res.status() + ' ' + res.url());
  });
  page.on('requestfailed', req => {
    const reason = req.failure()?.errorText;
    if (reason === 'net::ERR_ABORTED' && req.resourceType() === 'image') return;
    failures.push(label + ' failed request ' + req.url() + ' ' + reason);
  });
  try {
    const response = await page.goto(origin + route, {waitUntil: 'load'});
    assert.equal(response?.status(), 200, 'Page status');
    await visible(page, selector);
    if (name === 'no scripts') return await noScripts(page, origin, width);
    if (name !== 'reading') await visible(page, 'body[data-ready="true"]');
    await visible(page, 'main h1:visible', 1);
    await layout(page, label, name === 'timeline' || name === 'midterms');
    await checkArchiveImages(page);
    await checkArchiveImages(page, '.election-plates img:visible');
    if (await page.locator('.service-entry').count()) {
      const entries = page.locator('.service-entry');
      assert.equal(await entries.locator('.bio-detail').count(),await entries.count());
      const figures = entries.locator('figure.office-evidence');
      assert.equal(await figures.locator('figcaption a[href^="https://"]').count(),await figures.count());
      assert.equal(await figures.locator('img').count(),await figures.count());
      assert.equal(await entries.locator('img').count(),await entries.count()+await figures.count());
      assert(await figures.evaluateAll(async all => {
        for (const figure of all) {
          const img=figure.querySelector('img');
          await img.decode();
          if (!img.alt || !img.naturalWidth || !img.naturalHeight || new URL(img.src).origin!==location.origin) return false;
          if (!figure.querySelector('.evidence-credit')?.textContent.trim()) return false;
        }
        return true;
      }));
      const portraits = page.locator('.service-entry .bio-intro img');
      assert.equal(await portraits.count(), await page.locator('.service-entry').count());
      assert(await portraits.evaluateAll(async images => {
        await Promise.all(images.map(img=>img.decode()));
        return images.every(img=>img.alt && img.naturalWidth && new URL(img.src).origin===location.origin);
      }));
    }
    if (await page.locator('.year-officeholders').count()) await checkOffices(page, '.year-officeholders');
    await audit(page, label);
    if (name !== 'reading') await exercise(page, name, label);
  } catch (error) {
    failures.push(label + ' ' + selector + ' ' + error.stack);
  } finally {
    await page.close();
  }
}

async function run() {
  const server = http.createServer(serve);
  await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
  const origin = 'http://127.0.0.1:' + server.address().port;
  let browser;
  try {
    browser = await chromium.launch({
      headless: true, executablePath: process.env.WCAG_CHROMIUM_PATH || undefined,
      args: ['--mute-audio', '--disable-background-networking', '--disable-component-update',
        '--disable-sync', '--no-first-run', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']
    });
    for (const width of [1366, 320]) {
      await require('./pwa.cjs')(browser, origin, width, audit, layout);
      const enabled = await contextFor(browser, origin, width, true);
      for (const [name, route, selector] of interactive) {
        await visit(enabled, origin, width, route, selector, name);
      }
      for (const [record, selector] of reading) {
        await visit(enabled, origin, width, '/atlas/' + record + '.html', selector, 'reading');
      }
      await enabled.close();
      const disabled = await contextFor(browser, origin, width, false);
      await visit(disabled, origin, width, '/', '.reading-start', 'no scripts');
      await disabled.close();
      console.log(width + 'px complete. ' + scans + ' axe scans so far, ' + failures.length + ' findings.');
    }
    // Install help, offline fallback, saved pages, offline directory and profile, two biographies, seven congressional maps, two expanded maps, flag details, three period galleries, expanded guide, Ask error and Ask answer.
    const expected = 2 * (interactive.length + reading.length + 62);
    if (scans !== expected) failures.push('Expected ' + expected + ' axe runs, got ' + scans);
    console.log('Axe returned ' + reviews + ' incomplete rule results requiring human review.');
    if (failures.length) throw new Error([...new Set(failures)].join('\n'));
    console.log('Rendered checks passed for ' + scans + ' scans plus both script-disabled reading paths.');
  } finally {
    try { await browser?.close(); }
    finally { server.closeAllConnections(); server.close(); }
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
