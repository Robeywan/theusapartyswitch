/* Archival case studies and image records for existing directory profiles. */
(() => {
  'use strict';

  const additions = [
    {
      "id": "ARCH_CLAY_DAGUERREOTYPE",
      "title": "[Henry Clay, head-and-shoulders portrait, facing front]",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/2004663904/",
      "description": "Mathew B. Brady made this portrait of Henry Clay in 1850, after Clay’s National Republican years.",
      "profiles": [
        "National Republican Party"
      ]
    },
    {
      "id": "ARCH_HARRISON_TYLER_EMBLEM",
      "title": "[\"Harrison & Tyler\" campaign emblem]",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/2008661359/",
      "description": "An emblem from the Whig campaign for William Henry Harrison and John Tyler in 1840.",
      "profiles": [
        "Whig Party"
      ]
    },
    {
      "id": "ARCH_JACKSON_COFFIN_HANDBILL",
      "title": "Some account of some of the bloody deeds of General Jackson",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/2008661734/",
      "description": "John Binns’s 1828 anti-Jackson broadside is commonly called a coffin handbill.",
      "profiles": [
        "Democratic Party Institutional Origins"
      ]
    },
    {
      "id": "ARCH_FREMONT_REPUBLICAN_PRINT",
      "title": "Col. John C. Fremont, Republican candidate for the President of the United States",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/2003689275/",
      "description": "Baker & Godwin promoted John C. Frémont as the Republican presidential candidate in 1856.",
      "profiles": [
        "Republican Party Institutional Origins"
      ]
    },
    {
      "id": "ARCH_CALHOUN_DICK_ENGRAVING",
      "title": "J.C. Calhoun / from a miniature by Blanchard ; engraved by A.L. Dick.",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/91705240/",
      "description": "Archibald L. Dick engraved this portrait of John C. Calhoun after a miniature by Blanchard.",
      "profiles": [
        "Nullifier Party and South Carolina Nullification Movement"
      ]
    },
    {
      "id": "ARCH_BIRNEY_CURRIER",
      "title": "James G. Birney",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/2002699741/",
      "description": "N. Currier issued this portrait of abolitionist presidential candidate James G. Birney in 1844.",
      "profiles": [
        "Liberty Party"
      ]
    },
    {
      "id": "ARCH_CITIZEN_KNOW_NOTHING",
      "title": "Uncle Sam's youngest son, Citizen Know Nothing / Sarony & Co., lith., 117 Fulton St., N.Y.",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/2003689281/",
      "description": "An 1854 lithograph personifies the movement as Uncle Sam’s youngest son.",
      "profiles": [
        "American Party or Know Nothings"
      ]
    },
    {
      "id": "ARCH_BELL_EVERETT_OHIO_TICKET",
      "title": "Union electoral ticket. For President, John Bell, of Tennessee. For Vice-President, Edward Everett, of Massachusetts. [Ohio campaign ticket]",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/scsm000841/",
      "description": "This Ohio ticket lists the electors for John Bell and Edward Everett in 1860.",
      "profiles": [
        "Constitutional Union Party"
      ]
    },
    {
      "id": "ARCH_LOCOFOCO_TAMMANY_PRINT",
      "title": "The death of old Tammany and his wife Loco Foco",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/2008661301/",
      "description": "This 1837 caricature uses the names Tammany and Loco Foco to ridicule Democratic divisions in New York.",
      "profiles": [
        "Equal Rights Party or Locofocos"
      ]
    },
    {
      "id": "ARCH_LINCOLN_JOHNSON_TICKET",
      "title": "Lincoln and Johnson Union Ticket. One flag, one country, one government. [Massachusetts campaign ticket]",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/scsm000292/",
      "description": "A Massachusetts ticket carries the Union label and lists Abraham Lincoln and Andrew Johnson in 1864.",
      "profiles": [
        "National Union Ticket and Coalition of 1864"
      ]
    },
    {
      "id": "ARCH_RADICAL_DEMOCRACY_LOC_BANNER",
      "title": "Grand banner of the radical democracy, for 1864",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/2003656576/",
      "description": "Currier & Ives issued this banner for Frémont and Cochrane’s Radical Democracy ticket in 1864.",
      "profiles": [
        "Radical Democracy Party of 1864"
      ]
    },
    {
      "id": "ARCH_GREELEY_BROWN_BANNER",
      "title": "Grand National Liberal Republican banner for 1872",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/2003656592/",
      "description": "A Currier & Ives banner presents the Liberal Republican nominees in 1872.",
      "profiles": [
        "Liberal Republican Party"
      ]
    },
    {
      "id": "ARCH_PALMER_BUCKNER_PUCK",
      "title": "True democracy is safe! / C.J. Taylor.",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/2012648475/",
      "description": "Charles Jay Taylor’s cartoon “True democracy is safe!” depicts the Palmer–Buckner ticket in September 1896.",
      "profiles": [
        "National Democratic Party or Gold Democrats"
      ]
    },
    {
      "id": "ARCH_ROOSEVELT_CHICAGO_CROWD",
      "title": "Crowd listening to T.R. [Theodore Roosevelt] speak, Chicago",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/2014690550/",
      "description": "Bain News Service photographed a Chicago audience gathered to hear Theodore Roosevelt in 1912.",
      "profiles": [
        "Progressive Party of 1912 or Bull Moose Party"
      ]
    },
    {
      "id": "ARCH_JEFFERSON_SAINT_MEMIN",
      "title": "[Thomas Jefferson, head-and-shoulders portrait, right profile]",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/2007675300/",
      "description": "Saint-Mémin made this portrait of Thomas Jefferson in Washington in 1804.",
      "profiles": [
        "Democratic Republican Party or Jeffersonian Republicans"
      ]
    },
    {
      "id": "ARCH_ANTIMASONIC_CONVENTION_SATIRE",
      "title": "AntiMasonic Convention in Valdimor [on the] corner-stone march",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/2008661749/",
      "description": "David Claypoole Johnston satirized the Anti-Masonic convention in an illustration published in Boston in 1832.",
      "profiles": [
        "Anti Masonic Party"
      ]
    },
    {
      "id": "ARCH_HENRY_WALLACE_DUST_BOWL",
      "title": "Henry A. Wallace and the southwestern Dust Bowl program, 1937",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/2016871774/",
      "description": "Secretary of Agriculture Henry A. Wallace announced a southwestern rehabilitation program in June 1937.",
      "profiles": [
        "Progressive Party of Henry A Wallace"
      ]
    },
    {
      "id": "ARCH_HAWAII_LILIUOKALANI_PORTRAIT",
      "title": "[Liliuokalani, the last sovereign of the Kalakaua dynasty that ruled the Hawaiian kingdom]",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/2017658685/",
      "description": "The Library of Congress dates the portrait of Queen Liliʻuokalani to about 1891. The print bears a later dedication.",
      "profiles": [
        "Reform National Reform and National Liberal parties in the Hawaiian Kingdom"
      ]
    },
    {
      "id": "ARCH_DORR_BAILLIE_CARTOON",
      "title": "Tyrants prostrate liberty triumphant",
      "publisher": "Library of Congress",
      "kind": "Archival image",
      "url": "https://www.loc.gov/item/2008661420/",
      "description": "An 1844 campaign cartoon places Thomas Wilson Dorr at the center of a national political contest.",
      "profiles": [
        "Rhode Island People’s Party and the Dorr movement"
      ]
    },
    {
      id: 'HIST_DORR_NIGER', title: 'Rhode Island’s pre-1900 civil rights history',
      publisher: 'Rhode Island Historical Preservation & Heritage Commission', kind: 'State historical survey',
      url: 'https://preservation.ri.gov/sites/g/files/xkgbur406/files/2025-01/RI%20Pre-1900%20Civil%20Rights%20Survey%20Report%20FINAL.pdf#page=13',
      description: 'The survey describes Alfred Niger’s effort to vote in the 1841 election of convention delegates and Black Rhode Islanders’ campaign for voting rights.'
    },
    {
      id: 'HIST_DORR_BROADSIDE', title: 'Citizens of Rhode-Island! Read! Mark! Learn!', date: '1842-02-18',
      publisher: 'Library of Congress, Printed Ephemera Collection', kind: 'Campaign broadside',
      url: 'https://tile.loc.gov/storage-services/service/rbc/rbpe/rbpe16/rbpe169/16901000/16901000.pdf',
      description: 'An opponent of the People’s Constitution reproduces part of its suffrage article and argues against putting naturalized and native-born white men on the same terms. Read the quoted provision separately from the author’s warning.'
    },
    {
      id: 'HIST_DORR_PRINT', title: 'Tyrants prostrate liberty triumphant', date: '1844',
      publisher: 'Library of Congress, Prints and Photographs Division', kind: 'Political lithograph',
      url: 'https://www.loc.gov/item/2008661420/',
      description: 'H. Bucholzer drew this sympathetic depiction of Dorr in chains. James S. Baillie published the print during the 1844 presidential campaign. The catalog describes the allegory and identifies the political figures.'
    },
    {
      id: 'HIST_FREE_SOIL_PRINT', title: 'Grand democratic free soil banner', date: '1848',
      publisher: 'Library of Congress, Prints and Photographs Division', kind: 'Campaign lithograph',
      url: 'https://www.loc.gov/item/2001700249/',
      description: 'The N. Currier lithograph promotes the Van Buren–Adams ticket with portraits, a farm scene and an abbreviated party motto. The Library lists no known restrictions on publication. Reproduction LC-DIG-pga-08990.'
    },
    {
      id: 'HIST_FREE_SOIL_HOUSE', title: '31st Congress, 1849–1851',
      publisher: 'U.S. House of Representatives, History, Art & Archives', kind: 'Official congressional history',
      url: 'https://history.house.gov/Congressional-Overview/Profiles/31st/',
      description: 'The House lists nine Free Soilers in its election-day party divisions and describes how sectional conflict delayed the election of a Speaker.'
    },
    {
      id: 'HIST_KANSAS_TOPEKA', title: 'Topeka Constitution', date: '1855',
      publisher: 'Kansas Historical Society, Kansas Memory', kind: 'Proposed constitution',
      url: 'https://www.kansasmemory.gov/item/221061',
      description: 'The surviving copy was prepared for Congress. The archive describes the proposed voting qualifications and records the December 15 vote on the constitution itself.'
    },
    {
      id: 'HIST_KANSAS_TWO_VOTES', title: 'The Wyandotte Constitution, historical introduction',
      publisher: 'Humanities Kansas', kind: 'Historical interpretation and referendum results',
      url: 'https://www.humanitieskansas.org/doccenter/f2b67db932f24802a91c3621ddf85fc0#page=2',
      description: 'The introduction gives separate totals for the Topeka Constitution and the proposition to bar free Black residents, and explains the proslavery boycott.'
    },
    {
      id: 'HIST_KANSAS_HALL', title: 'Constitution Hall, Topeka, nomination documentation',
      publisher: 'National Park Service, National Register of Historic Places', kind: 'Historic-property documentation',
      url: 'https://npgallery.nps.gov/GetAsset/7f58a4f1-468b-40ce-82b1-fb5bc4e9c6b6/#page=16',
      description: 'The documentation traces the exclusion proposition to instructions from a Lawrence meeting and distinguishes it from the text of the Topeka Constitution.'
    },
    {
      id: 'HIST_READJUSTER_COUPONS', title: 'Poindexter v. Greenhow, 114 U.S. 270', date: '1885',
      publisher: 'U.S. Supreme Court, United States Reports', kind: 'Historical court opinion',
      url: 'https://www.govinfo.gov/content/pkg/USREPORTS-114/pdf/USREPORTS-114-270.pdf#page=10',
      description: 'The opinion explains why Virginia’s 1871 bondholders could use coupons to pay taxes and why the state’s later laws could not undo that promise.'
    },
    {
      id: 'HIST_READJUSTER_MAHONE', title: 'William Mahone, Brady-Handy portrait', date: 'Between 1865 and 1880',
      publisher: 'Library of Congress, Prints and Photographs Division', kind: 'Archival photograph',
      url: 'https://www.loc.gov/item/2017895085/',
      description: 'The Library dates this portrait between 1865 and 1880 and identifies the Brady-Handy Collection as public domain. Digital ID cwpbh.04844.'
    },
    {
      id: 'HIST_WILCOX_ACT', title: 'Hawaiian Organic Act, 31 Stat. 141', date: '1900-04-30',
      publisher: 'U.S. Congress, United States Statutes at Large', kind: 'Territorial statute',
      url: 'https://www.govinfo.gov/content/pkg/STATUTE-31/pdf/STATUTE-31-Pg141.pdf',
      description: 'Section 85 authorizes a delegate from the Territory of Hawaiʻi and specifies a seat with the privileges granted to other territorial delegates.'
    },
    {
      id: 'HIST_WILCOX_HOUSE', title: 'Credentials and oath of Robert W. Wilcox, December 15, 1900', date: '1900-12-15',
      publisher: 'U.S. Congress, Congressional Record', kind: 'Official proceedings',
      url: 'https://www.govinfo.gov/content/pkg/GPO-CRECB-1901-pt1-v34/pdf/GPO-CRECB-1901-pt1-v34-12-2.pdf#page=1',
      description: 'The House clerk reads the certificate for the unexpired term of the Fifty-sixth Congress, and the Speaker administers the oath of office.'
    },
    {
      id: 'HIST_NWP_BANNER', title: 'Alice Paul unfurls the ratification banner, 1920', date: '1920',
      publisher: 'Library of Congress, Harris & Ewing Collection', kind: 'Archival photograph',
      url: 'https://www.loc.gov/resource/hec.30267/',
      description: 'The completed banner carries a star for each of the thirty-six ratifying states. The Library provides reuse information for the Harris & Ewing Collection. Digital ID hec.30267.'
    },
    {
      id: 'HIST_NWP_CERTIFICATION', title: 'Nineteenth Amendment ratification fact sheet',
      publisher: 'National Archives', kind: 'Federal archival guide',
      url: 'https://www.archives.gov/files/exhibits/nates/files/19th-amendment-ratification-fact-sheet.pdf#page=2',
      description: 'The fact sheet distinguishes Tennessee’s August 18 ratification from Secretary of State Bainbridge Colby’s certification on August 26, 1920.'
    },
    {
      id: 'HIST_CITY_FUSION_CHARTER', title: 'Charters in the Municipal Library', date: '2022-11-04',
      publisher: 'New York City Department of Records & Information Services', kind: 'Municipal archive research',
      url: 'https://www.archives.nyc/blog/2022/11/4/charters-in-the-municipal-library',
      description: 'The city archive traces the 1936 charter revision and the separate ballot question on proportional representation for the new Council.'
    },
    {
      id: 'HIST_CITY_FUSION_COUNCIL', title: 'Proportional representation in New York City',
      publisher: 'FairVote', kind: 'Municipal election study',
      url: 'https://fairvote.org/wp-content/uploads/2024/03/Proportional-Representation-in-NYC.pdf#page=13',
      description: 'The study describes the borough-wide ranked count and follows City Fusion, the American Labor Party and other tickets in the first Council election and later contests.'
    },
    {
      id: 'HIST_CITY_FUSION_RETURNS', title: 'Choice voting in New York City Council elections, 1937–1947',
      publisher: 'FairVote', kind: 'Historical election tables',
      url: 'https://archive.fairvote.org/rcv/brochures/NYC_Success_of_Choice_Voting.pdf#page=1',
      description: 'The first table lists the seats won by individual parties in 1937, including three for Fusion and five for the American Labor Party.'
    },
    {
      id: 'HIST_MFDP_TESTIMONY', title: 'Testimony of Fannie Lou Hamer, August 22, 1964', date: '1964-08-22',
      publisher: 'Civil Rights Movement Archive', kind: 'Convention testimony transcript',
      url: 'https://www.crmvet.org/docs/flh_ac.htm',
      description: 'Hamer tells the Democratic National Convention’s Credentials Committee what happened when she tried to register to vote in Mississippi.'
    },
    {
      id: 'HIST_MFDP_PHOTO', title: 'Fannie Lou Hamer at the Democratic National Convention', date: '1964-08',
      publisher: 'Library of Congress, Prints and Photographs Division', kind: 'Archival photograph',
      url: 'https://www.loc.gov/resource/ds.07134/',
      description: 'Warren K. Leffler photographs Hamer in Atlantic City for U.S. News & World Report. The catalog gives the month and place and states that there are no known restrictions on publication. Reproduction LC-DIG-ds-07134.'
    },
    {
      id: 'HIST_CT_CONVENTION', title: 'Connecticut constitutional history, 1818',
      publisher: 'Connecticut State Library', kind: 'Research guide',
      url: 'https://libguides.ctstatelibrary.org/law/connecticut-constitutional-history/1818',
      description: 'The State Library traces the convention, approval and proclamation of the 1818 constitution.'
    },
    {
      id: 'HIST_CT_WOLCOTT', title: 'John Vanderlyn’s portrait of Oliver Wolcott Jr.',
      publisher: 'Yale University Art Gallery, via Wikimedia Commons', kind: 'Archival painting',
      url: 'https://commons.wikimedia.org/wiki/File:John_Vanderlyn_-_Oliver_Wolcott,_Jr._(1760-1833),_B.A._1778,_LL.D._1819_-_1830.2_-_Yale_University_Art_Gallery.jpg',
      description: 'John Vanderlyn painted Connecticut Governor Oliver Wolcott Jr. around 1820. Yale University Art Gallery accession 1830.2. The digital reproduction is marked public domain.'
    },
    {
      id: 'HIST_GREENBACK_RESUMPTION', title: 'Specie Payment Resumption Act, 18 Stat. 296', date: '1875-01-14',
      publisher: 'U.S. Statutes at Large via GovInfo', kind: 'Federal statute',
      url: 'https://www.govinfo.gov/content/pkg/STATUTE-18/pdf/STATUTE-18-PgC296.pdf#page=1',
      description: 'Chapter 15 sets January 1, 1879 as the date when the Treasury must begin redeeming United States notes in coin on demand under the act’s terms.'
    },
    {
      id: 'HIST_GREENBACK_REISSUE', title: 'Act to forbid the further retirement of U.S. legal-tender notes, 20 Stat. 87', date: '1878-05-31',
      publisher: 'U.S. Statutes at Large via GovInfo', kind: 'Federal statute',
      url: 'https://www.govinfo.gov/content/pkg/STATUTE-20/pdf/STATUTE-20-Pg87.pdf',
      description: 'Chapter 146 prohibits the Treasury from retiring more United States legal-tender notes and directs that received notes be reissued.'
    },
    {
      id: 'HIST_GREENBACK_PLATFORM', title: '1880 Greenback-Labor national platform',
      publisher: 'Conspectus of the History of Political Parties and the Federal Government, via Wikisource', kind: 'Party platform transcript',
      url: 'https://en.wikisource.org/wiki/Conspectus_of_the_History_of_Political_Parties_and_the_Federal_Government/1880_National_%28Greenback%29_Party_Platform',
      description: 'The first two planks of the 1880 platform lay out the party’s proposals for currency and national banks.'
    },
    {
      id: 'HIST_GREENBACK_WEAVER', title: 'James B. Weaver, Brady-Handy portrait',
      publisher: 'Library of Congress, Prints and Photographs Division', kind: 'Archival photograph',
      url: 'https://www.loc.gov/item/2017893439/',
      description: 'The seated portrait of the 1880 Greenback-Labor presidential nominee is dated between 1870 and 1880 in the Library of Congress portrait guide. Reproduction LC-DIG-cwpbh-03668.'
    },
    {
      id: 'HIST_EIGHT_HOUR_ACT', title: 'Eight-Hour Act of 1868, 15 Stat. 77', date: '1868-06-25',
      publisher: 'U.S. Statutes at Large via GovInfo', kind: 'Federal statute',
      url: 'https://www.govinfo.gov/content/pkg/STATUTE-15/pdf/STATUTE-15-Pg77.pdf',
      description: 'Chapter 72 sets an eight-hour workday for laborers, workmen and mechanics employed by or on behalf of the United States.'
    },
    {
      id: 'HIST_EIGHT_HOUR_PROCLAMATION', title: 'Ulysses S. Grant’s eight-hour law proclamation', date: '1869-05-19',
      publisher: 'U.S. Statutes at Large via GovInfo', kind: 'Presidential proclamation',
      url: 'https://www.govinfo.gov/content/pkg/STATUTE-16/pdf/STATUTE-16-Pg1127.pdf',
      description: 'Grant directs that covered workers’ daily wages not be reduced because Congress has set an eight-hour day.'
    },
    {
      id: 'HIST_EIGHT_HOUR_MARTIN', title: 'United States v. Martin, 94 U.S. 400',
      publisher: 'U.S. Reports via GovInfo', kind: 'Supreme Court opinion',
      url: 'https://www.govinfo.gov/content/pkg/USREPORTS-94/pdf/USREPORTS-94-400.pdf#page=1',
      description: 'The opinion records work schedules at the U.S. Naval Academy and addresses a worker’s claim for pay for hours beyond the eight-hour day.'
    },
    {
      id: 'HIST_LOCKWOOD_PETITION', title: 'Congressional Record index entry for Belva Lockwood’s petition',
      publisher: 'U.S. Congress via GovInfo', kind: 'Congressional record',
      url: 'https://www.govinfo.gov/content/pkg/GPO-CRECB-1885-pt4-v16/pdf/GPO-CRECB-1885-pt4-v16-1.pdf#page=83',
      description: 'The entry under Senator George F. Hoar identifies Lockwood’s petition to count ballots cast for her and points readers to volume 16, page 621.'
    },
    {
      id: 'HIST_LOCKWOOD_ELECTORS', title: 'Official 1884 Electoral College results',
      publisher: 'National Archives and Records Administration', kind: 'Official election results',
      url: 'https://www.archives.gov/electoral-college/1884',
      description: 'The state-by-state table records electoral votes, including Indiana’s 15 for Grover Cleveland and none for Lockwood.'
    },
    {
      id: 'HIST_LOCKWOOD_PORTRAIT', title: 'Belva Lockwood, Brady-Handy portraits',
      publisher: 'Library of Congress, Prints and Photographs Division', kind: 'Archival photograph',
      url: 'https://loc.gov/pictures/resource/cwpbh.04374/',
      description: 'Two poses on the same negative show lawyer and future presidential candidate Belva Lockwood. The Library dates the portraits between 1865 and 1880. Reproduction LC-DIG-cwpbh-04374.'
    },
    {
      id: 'HIST_BERGER_CONTEST', title: 'Deschler’s Precedents on Victor Berger’s contested elections',
      publisher: 'U.S. House of Representatives via GovInfo', kind: 'Congressional precedent',
      url: 'https://www.govinfo.gov/content/pkg/GPO-HPREC-DESCHLERS-V2/html/GPO-HPREC-DESCHLERS-V2-3-15-1.htm',
      description: 'The sections on Berger’s 1918 election and December 1919 special election reproduce the committee reports, vote totals and House actions.'
    },
    {
      id: 'HIST_BERGER_OPINION', title: 'Berger v. United States, 255 U.S. 22', date: '1921-01-31',
      publisher: 'U.S. Reports via GovInfo', kind: 'Supreme Court opinion',
      url: 'https://www.govinfo.gov/content/pkg/USREPORTS-255/pdf/USREPORTS-255-22.pdf',
      description: 'The Court answers certified questions about the defendants’ affidavit of bias and rules that it required the trial judge to step aside.'
    },
    {
      id: 'HIST_BERGER_HOUSE', title: 'House biography and service dates for Victor Luitpold Berger',
      publisher: 'U.S. House of Representatives, History, Art & Archives', kind: 'Congressional biography',
      url: 'https://history.house.gov/People/Detail/9304',
      description: 'The biography records Berger’s exclusions and his congressional service from March 1923 through March 1929.'
    },
    {
      id: 'HIST_BERGER_GROUP', title: 'Victor Berger, Bertha Hale White and Eugene V. Debs', date: '1924-12-13',
      publisher: 'Library of Congress, Prints and Photographs Division', kind: 'Archival photograph',
      url: 'https://www.loc.gov/item/2016839013/',
      description: 'The National Photo Company photograph shows the three Socialist figures together after Berger returned to the House. The Library lists no known restrictions on publication. Reproduction LC-DIG-npcc-12745.'
    },
    {
      id: 'HIST_AL_VOTING_RIGHTS_ACT', title: 'Voting Rights Act of 1965, original text', date: '1965-08-06',
      publisher: 'National Archives and Records Administration', kind: 'Federal statute',
      url: 'https://www.archives.gov/milestone-documents/voting-rights-act',
      description: 'The transcript includes Section 5’s original procedure for reviewing voting changes in covered jurisdictions.'
    },
    {
      id: 'HIST_DC_CONSTITUTION_VOTE', title: 'Certified 1982 New Columbia constitution vote',
      publisher: 'Council of the District of Columbia, D.C. Law Library', kind: 'District code and election note',
      url: 'https://code.dccouncil.gov/us/dc/council/code/sections/1-121',
      description: 'The note under the District’s convention law records the certified referendum totals of 61,405 in favor and 54,964 against.'
    },
    {
      id: 'HIST_DC_PETITION', title: 'Congressional chronology of New Columbia’s petition for statehood',
      publisher: 'U.S. Congressional Serial Set via GovInfo', kind: 'Congressional report',
      url: 'https://www.govinfo.gov/content/pkg/SERIALSET-13806_00_00-033-0305-0000/pdf/SERIALSET-13806_00_00-033-0305-0000.pdf#page=18',
      description: 'The chronology traces the local initiative, delegate elections, the 1982 vote and the introduction of congressional admission bills.'
    },
    {
      id: 'HIST_DC_REPRESENTATION', title: 'Proposed District of Columbia Voting Rights Amendment, H.J.Res. 554',
      publisher: 'U.S. Statutes at Large via GovInfo', kind: 'Proposed constitutional amendment',
      url: 'https://www.govinfo.gov/content/pkg/STATUTE-92/pdf/STATUTE-92-Pg3795.pdf#page=3',
      description: 'The 1978 proposal would treat the District as a state for congressional representation, presidential elections and the process of amending the Constitution.'
    },
    {
      id: 'HIST_DC_RATIFICATION', title: 'D.C. statehood and the 1978 amendment’s ratification campaign',
      publisher: 'League of Women Voters of the District of Columbia', kind: 'Historical timeline',
      url: 'https://lwvdc.org/content.aspx?club_id=263021&module_id=725326&page_id=22',
      description: 'Entries for 1978 to 1985 distinguish the proposed national voting-rights amendment from the New Columbia petition and list the 16 states that ratified the amendment.'
    },
    {
      id: 'HIST_PR_PINERO', title: 'Jesús T. Piñero, resident commissioner and appointed governor',
      publisher: 'U.S. House of Representatives, History, Art & Archives', kind: 'Congressional biography',
      url: 'https://history.house.gov/People/Detail/19726',
      description: 'Piñero’s biography documents his selection as governor in 1946, his work for an elective governorship and the first gubernatorial election under the new law.'
    },
    {
      id: 'HIST_PR_ELECTIVE_ACT', title: 'Puerto Rico Elective Governor Act, 61 Stat. 770', date: '1947-08-05',
      publisher: 'U.S. Statutes at Large via GovInfo', kind: 'Federal statute',
      url: 'https://www.govinfo.gov/content/pkg/STATUTE-61/pdf/STATUTE-61-Pg770-2.pdf#page=1',
      description: 'The act amends Section 12 of the 1917 Organic Act to provide for an elected governor, beginning with the November 1948 general election.'
    },
    {
      id: 'HIST_PR_FIRST_RETURNS', title: 'Puerto Rico’s 1948 gubernatorial vote in the 1949 Interior Department report',
      publisher: 'U.S. Department of the Interior via GovInfo', kind: 'Government report and election data',
      url: 'https://www.govinfo.gov/content/pkg/GOVPUB-I-4f6c823991cb86cc408b64d4a5998ab6/html/GOVPUB-I-4f6c823991cb86cc408b64d4a5998ab6.htm#:~:text=392%2C386%20votes',
      description: 'The Puerto Rico section on page 382 gives the vote totals and shares for Luis Muñoz Marín, Martín Travieso and Francisco M. Susoni.'
    },
    {
      id: 'HIST_PR_SIGNING', title: 'President Truman signs the Puerto Rico Elective Governor Act', date: '1947-08-05',
      publisher: 'Harry S. Truman Presidential Library & Museum', kind: 'Archival photograph',
      url: 'https://www.trumanlibrary.gov/photograph-records/73-2547',
      description: 'Abbie Rowe photographed Truman signing H.R. 3309 in the Oval Office. The archive identifies appointed governor Jesús T. Piñero and Resident Commissioner Antonio Fernós-Isern among those present. Accession 73-2547, public domain.'
    },
    {
      id: 'HIST_KY_RELIEF_BANK', title: 'Chartering the Bank of the Commonwealth of Kentucky', date: '1820-11-29',
      publisher: 'Kentucky Legislative Research Commission', kind: 'Legislative history',
      url: 'https://apps.legislature.ky.gov/LegislativeMoments/moments06RS/12_web_leg_moments.htm',
      description: 'The legislative history records when Kentucky chartered the bank and explains its lending and note-issuing powers.'
    },
    {
      id: 'HIST_KY_FIRST_BANK', title: 'Chartering the Bank of Kentucky in 1806',
      publisher: 'Kentucky Legislative Research Commission', kind: 'Legislative history',
      url: 'https://apps.legislature.ky.gov/LegislativeMoments/moments06RS/05_web_leg_moments.htm',
      description: 'Background on the earlier, separately chartered Bank of Kentucky and how its board was selected.'
    },
    {
      id: 'HIST_KY_BRISCOE', title: 'Briscoe v. Bank of the Commonwealth of Kentucky, 36 U.S. 257 (1837)',
      publisher: 'U.S. Reports via the Library of Congress', kind: 'Supreme Court opinion',
      url: 'https://tile.loc.gov/storage-services/service/ll/usrep/usrep036/usrep036257/usrep036257.pdf#page=1',
      description: 'The Court considers who was legally responsible for the bank’s notes and whether they amounted to state-issued bills of credit.'
    },
    {
      id: 'HIST_RI_LUTHER', title: 'Luther v. Borden, 48 U.S. 1 (1849)',
      publisher: 'U.S. Reports via the Library of Congress', kind: 'Supreme Court opinion',
      url: 'https://tile.loc.gov/storage-services/service/ll/usrep/usrep048/usrep048001/usrep048001.pdf#page=1',
      description: 'The trespass litigation arising from Rhode Island’s rival governments. Pages 34 to 44 give Chief Justice Roger B. Taney’s account of which institutions could recognize a state government.'
    },
    {
      id: 'HIST_RI_RIVAL_CONSTITUTIONS', title: 'Rhode Island’s competing constitutions and the end of charter government',
      publisher: 'Providence College, Dorr Rebellion project', kind: 'Document collection',
      url: 'https://library.providence.edu/dorr/constitutions/',
      description: 'The exhibit compares the People’s Constitution and the Law and Order constitution and dates the replacement of charter government to 1843.'
    },
    {
      id: 'HIST_UT_FRANCHISE_ACT', title: 'Utah’s Act Conferring upon Women the Elective Franchise', date: '1870-02-12',
      publisher: 'Utah Division of Archives and Records Service', kind: 'Territorial statute and transcript',
      url: 'https://www.fromthepage.com/utaharchives/utah-women-suffrage/1870-acts-and-bills-women-the-elective-franchise',
      description: 'The territorial bill and transcription set out the age, residency, citizenship and family qualifications for women to vote.'
    },
    {
      id: 'HIST_UT_FIRST_BALLOTS', title: 'Utah Archives on the first Salt Lake City ballots cast by women',
      publisher: 'Utah Division of Archives and Records Service', kind: 'Archival exhibit',
      url: 'https://archives.utah.gov/2020/02/14/150-years-of-utah-suffrage-stories-of-utah-women/',
      description: 'An archival scan of the signed 1870 act accompanies the history of Seraph Young’s municipal ballot and the revocation of territorial voting rights for women. Utah Territorial Legislative Records, series 3150.'
    },
    {
      id: 'HIST_UT_EDMUNDS_TUCKER', title: 'Edmunds-Tucker Act, 24 Stat. 635 (1887), section 20',
      publisher: 'U.S. Statutes at Large via GovInfo', kind: 'Federal statute',
      url: 'https://www.govinfo.gov/content/pkg/STATUTE-24/pdf/STATUTE-24-Pg635.pdf#page=5',
      description: 'Section 20 bars women from voting in Utah territorial elections and annuls the territorial statute that enfranchised them.'
    },
    {
      id: 'HIST_UT_EQUAL_RIGHTS', title: 'Utah Constitution, Article IV, Section 1',
      publisher: 'Utah State Legislature', kind: 'State constitution',
      url: 'https://le.utah.gov/xcode/ArticleIV/UC_AIV_S1_1800010118000101.pdf',
      description: 'The equal political rights provision adopted in the state constitution protects voting and officeholding irrespective of sex.'
    },
    {
      id: 'HIST_UT_SUFFRAGE_ORGANIZING', title: 'The campaign to restore woman suffrage in Utah',
      publisher: 'Utah Historical Society, History to Go', kind: 'Historical essay',
      url: 'https://historytogo.utah.gov/post/woman-sufrage/',
      description: 'Yvette D. Ison traces the creation of the Woman Suffrage Association of Utah and women’s organizing around the 1895 constitutional convention.'
    },
    {
      id: 'HIST_NOLA_WATER_ACTS', title: 'New Orleans sewerage and water acts of 1899',
      publisher: 'Law Library of Louisiana', kind: 'Legislative source guide',
      url: 'https://lasc.libguides.com/c.php?g=1327588&p=9774127',
      description: 'The 1899 acts establish a Sewerage and Water Board and authorize bonds payable from the special property tax.'
    },
    {
      id: 'HIST_NOLA_TAX_ACT', title: 'Louisiana Act No. 6, 1899 extra session, on the New Orleans utility tax',
      publisher: 'Louisiana General Assembly, digitized by Water Works History', kind: 'State statute',
      url: 'https://www.waterworkshistory.us/LA/New_Orleans/1899LAact6.pdf#page=3',
      description: 'The act records the June 6 vote and explains how the special tax backed bonds for sewerage, water and drainage.'
    },
    {
      id: 'HIST_NOLA_TAX_SUFFRAGE', title: 'Women’s tax suffrage and the 1899 New Orleans referendum',
      publisher: 'Louisiana Law Review, via LSU Law Digital Commons', kind: 'Historical legal scholarship',
      url: 'https://digitalcommons.law.lsu.edu/lalrev/vol62/iss2/5/',
      description: 'Armantine M. Smith explains the 1898 property-tax franchise and Kate Gordon’s organizing around the first city utility tax vote under it.'
    },
    {
      id: 'HIST_NOLA_ERA_CLUB', title: 'Kate Gordon and the Equal Rights Association of New Orleans',
      publisher: 'Historic New Orleans Collection', kind: 'Museum exhibit',
      url: 'https://hnoc.org/virtual-exhibitions/voices-progress/advocating-all-nineteenth-century-women',
      description: 'The exhibit discusses the club’s public health and suffrage work and Gordon’s opposition to extending voting rights to Black Americans.'
    },
    {
      id: 'HIST_CU_TENEMENT_REPORT', title: 'First Report of the Tenement House Department of the City of New York, 1902–1903',
      publisher: 'New York City Tenement House Department, digitized by Google Books', kind: 'Municipal report',
      url: 'https://books.google.com/books?id=V2wAAAAAYAAJ',
      description: 'The department’s first report documents inspections, citizen complaints and repairs with photographs and examples from the city.'
    },
    {
      id: 'HIST_CU_TENEMENT_CERTIFICATE', title: 'New York City Tenement House Department circular on certificates of occupancy', date: '1902-07-31',
      publisher: 'New York City Tenement House Department, preserved by Village Preservation', kind: 'Municipal circular',
      url: 'https://buildingblocks.villagepreservation.org/wp-content/uploads/2012/07/469_23_HISTORICPERMITS_Part2-1.pdf#page=1',
      description: 'Commissioner Robert W. de Forest’s circular explains when a newly built tenement needed a certificate before tenants could move in.'
    },
    {
      id: 'HIST_CU_TENEMENT_ORIGINS', title: 'Origins of New York City’s Tenement House Department',
      publisher: 'Jane Addams Digital Edition, Ramapo College of New Jersey', kind: 'Research entry',
      url: 'https://digital.janeaddams.ramapo.edu/items/show/399',
      description: 'An overview of the state commission, the 1901 law and the city department responsible for enforcing it.'
    },
    {
      id: 'HIST_CU_LOW_PORTRAIT', title: 'Bain News Service photograph of Seth Low', date: '1908-05',
      publisher: 'Library of Congress, via Wikimedia Commons', kind: 'Archival photograph',
      url: 'https://commons.wikimedia.org/wiki/File:Seth_Low.jpg',
      description: 'A portrait of the former mayor of Brooklyn and New York City from the George Grantham Bain Collection, dated May 1908.'
    },
    {
      id: 'HIST_PHILA_REFORM_ELECTION', title: 'Lloyd M. Abernethy on the Philadelphia and Pennsylvania elections of 1905',
      publisher: 'The Pennsylvania Magazine of History and Biography', kind: 'Historical scholarship',
      url: 'https://journals.psu.edu/pmhb/article/download/41832/41553#page=17',
      description: 'The study describes the City Party coalition and the Lincoln Party nomination. The results on page 19 cite the official totals on page 362 of the 1906 Smull legislative handbook.'
    },
    {
      id: 'HIST_PHILA_ELECTION_DAY', title: 'The Morning Oregonian reports the City Party’s 1905 victory', date: '1905-11-08',
      publisher: 'The Morning Oregonian, via Historic Oregon Newspapers', kind: 'Contemporary newspaper',
      url: 'https://oregonnews.uoregon.edu/lccn/sn83025138/1905-11-08/ed-1/seq-1/ocr/',
      description: 'The morning-after paper reports early returns for the City Party’s Philadelphia slate and William H. Berry’s statewide campaign.'
    },
    {
      id: 'HIST_PHILA_WEAVER', title: 'Gutekunst’s portrait of Philadelphia Mayor John Weaver',
      publisher: 'The World’s Work, via Wikimedia Commons', kind: 'Archival photograph',
      url: 'https://commons.wikimedia.org/wiki/File:Portrait_of_John_Weaver,_Mayor_of_Philadelphia.jpg',
      description: 'A seated portrait published in 1905 of the mayor who broke with the city’s Republican organization over the proposed gas lease.'
    },
    {
      id: 'HIST_SEATTLE_ELECTRIC_ARCHIVE', title: 'Seattle Municipal Archives on the city’s first power system',
      publisher: 'Seattle Municipal Archives', kind: 'Municipal exhibit',
      url: 'https://www.seattle.gov/city-archives/exhibits-and-education/online-exhibits/a-city-at-work/electric-power',
      description: 'The exhibit traces public power from the Cedar River generating facility to the later creation of the separate Lighting Department.'
    },
    {
      id: 'HIST_SEATTLE_CITY_LIGHT_START', title: 'City Light’s birth and Seattle’s early power struggles',
      publisher: 'HistoryLink', kind: 'Historical essay',
      url: 'https://www.historylink.org/File/2318',
      description: 'The essay follows the 1902 bond election, the Cedar Falls plant, the purchase of street-lighting equipment and early competition for customers.'
    },
    {
      id: 'HIST_SEATTLE_CEDAR_ENGINEERING', title: 'Cedar Falls Hydroelectric Works, Historic American Engineering Record',
      publisher: 'Historic American Engineering Record via the Library of Congress', kind: 'Engineering history',
      url: 'https://cdn.loc.gov/master/pnp/habshaer/wa/wa0200/wa0217/data/wa0217data.pdf#page=3',
      description: 'The federal record documents the use of Seattle’s water supply to generate electricity and the private utility’s position in the local market.'
    },
    {
      id: 'HIST_SEATTLE_CEDAR_PHOTO', title: 'Seattle City Light’s first powerhouse at Cedar Falls', date: '1912',
      publisher: 'Museum of History and Industry, via Wikimedia Commons', kind: 'Archival photograph',
      url: 'https://commons.wikimedia.org/wiki/File:Seattle_City_Light%27s_first_plant_at_Cedar_Falls,_1912_(MOHAI_547).jpg',
      description: 'The Cedar River runs past the powerhouse in this 1912 photograph. Museum of History and Industry accession 547.'
    },
    {
      id: 'HIST_BUTTE_DISTRICT_REPORT', title: 'Butte–Anaconda Historic District account of the 1914 labor crisis',
      publisher: 'National Park Service, National Historic Landmarks Program', kind: 'Historic district documentation',
      url: 'https://npgallery.nps.gov/pdfhost/docs/NRHP/Text/66000438.pdf#page=140',
      description: 'The report follows the break within organized labor in Butte, Governor Samuel Stewart’s intervention and the grand jury proceedings against the local officials.'
    },
    {
      id: 'HIST_BUTTE_MAYOR_CHRONOLOGY', title: 'Lewis J. Duncan in the chronology of Butte mayors',
      publisher: 'Silver Bow County MTGenWeb', kind: 'Local historical reference',
      url: 'https://mtgenweb.com/silverbow/mayors_of_butte.htm',
      description: 'The chronology identifies District Judge Roy E. Ayers and dates Duncan’s removal to October 6, 1914.'
    },
    {
      id: 'HIST_SF_RELIEF_COMMITTEE', title: 'San Francisco’s Citizens’ Committee of Fifty',
      publisher: 'Museum of the City of San Francisco',
      kind: 'Municipal disaster history',
      url: 'https://sfmuseum.org/1906/morse2.html',
      description: 'The historical report records Mayor Schmitz’s appointment of a citizens’ committee and its early work after the 1906 earthquake.'
    },
    {
      id: 'HIST_SF_CONGRESS_RELIEF', title: 'Congressional records on the 1906 San Francisco earthquake',
      publisher: 'National Archives, Center for Legislative Archives',
      kind: 'Congressional records',
      url: 'https://www.archives.gov/legislative/features/sf',
      description: 'The exhibit identifies emergency federal appropriations for food, water, shelter and other necessities and shows later claims reaching Congress.'
    },
    {
      id: 'HIST_SF_RELIEF_ADMIN', title: 'Dealing with Disaster: The San Francisco Earthquake of 1906',
      publisher: 'University of California, Berkeley, via eScholarship',
      kind: 'Historical research',
      url: 'https://escholarship.org/uc/item/9gd2v192',
      description: 'The study follows the roles of city leaders, relief volunteers, the Red Cross and federal authorities during the response.'
    },
    {
      id: 'HIST_SF_BREAD_LINE', title: 'Bread line during relief distribution after the San Francisco earthquake', date: '1906',
      publisher: 'National Archives, Records of the U.S. Senate, via Wikimedia Commons',
      kind: 'Archival photograph',
      url: 'https://commons.wikimedia.org/wiki/File:Photograph_of_a_Typical_Bread_Line_in_the_Early_Stages_of_Relief_Distribution_After_the_1906_San_Francisco_Earthquake_-_NARA_-_306190.jpg',
      description: 'The photograph shows residents waiting for bread during earthquake relief, preserved in Senate committee records. National Archives identifier 306190.'
    },
    {
      id: 'HIST_CHI_WARD_MAP', title: 'The 1986 special aldermanic elections in Harold Washington’s campaign records',
      publisher: 'Chicago Public Library, Harold Washington Archives and Collections',
      kind: 'Archival finding aid',
      url: 'https://www.chipublib.org/fa-washington-harold-political-education-project-records/',
      description: 'The collection traces the court challenge to Chicago’s ward boundaries and Washington’s organization around the resulting special elections.'
    },
    {
      id: 'HIST_CHI_WARD_RUNOFF', title: 'Four Washington allies change the balance on the Chicago City Council', date: '1986-05-01',
      publisher: 'The Christian Science Monitor',
      kind: 'Contemporary newspaper',
      url: 'https://www.csmonitor.com/1986/0501/awind.html',
      description: 'Reports the decisive April runoffs and the change from an opposition majority to a tie that let the mayor cast the deciding vote.'
    },
    {
      id: 'HIST_CHI_WASHINGTON_PHOTO', title: 'Congressional portrait of Harold Washington',
      publisher: 'Biographical Directory of the United States Congress, via Wikimedia Commons',
      kind: 'Archival photograph',
      url: 'https://commons.wikimedia.org/wiki/File:Washington_h_(1).jpg',
      description: 'The official portrait dates to Washington’s congressional service in the early 1980s, before he became Chicago’s mayor.'
    },
    {
      id: 'HIST_MN_MORTGAGE_ACT', title: 'Minnesota’s 1933 mortgage moratorium, chapter 339',
      publisher: 'Minnesota Office of the Revisor of Statutes',
      kind: 'State statute',
      url: 'https://www.revisor.mn.gov/laws/1933/0/Session%2BLaw/Chapter/339/pdf/',
      description: 'The law lets courts postpone mortgage sales or extend redemption periods during the emergency, subject to terms and a May 1935 time limit.'
    },
    {
      id: 'HIST_MN_BLAISDELL', title: 'Home Building & Loan Association v. Blaisdell, 290 U.S. 398 (1934)',
      publisher: 'U.S. Reports via GovInfo',
      kind: 'Supreme Court opinion',
      url: 'https://www.govinfo.gov/content/pkg/USREPORTS-290/pdf/USREPORTS-290-398.pdf#page=23',
      description: 'The opinion describes the Minneapolis property, the conditional relief ordered by the state court and the ruling on the temporary law.'
    },
    {
      id: 'HIST_DALLAS_WILLIAMS', title: 'Williams v. City of Dallas, 734 F. Supp. 1317 (1990)', date: '1990-03-28',
      publisher: 'U.S. District Court for the Northern District of Texas, via Dallas Municipal Archives',
      kind: 'Federal court opinion',
      url: 'https://dallascityhall.com/government/citysecretary/archives/Documents/14-1_Williams_v_City_of_Dallas_734_F_Supp_1317_ND_TX_1990.pdf#page=1',
      description: 'The court considers how the mix of district and citywide positions affected Black and Hispanic voters under the Voting Rights Act.'
    },
    {
      id: 'HIST_DALLAS_WARD_TIMELINE', title: 'Dallas Municipal Archives chronology of the 14–1 council plan',
      publisher: 'Dallas Municipal Archives',
      kind: 'Municipal election history',
      url: 'https://dallascityhall.com/government/citysecretary/archives/Pages/Archives_14-1home.aspx',
      description: 'The chronology follows the voting-rights litigation, the ten-district proposal and the transition to fourteen districts with a citywide mayor.'
    },
    {
      id: 'HIST_DALLAS_ELECTING_COUNCIL', title: 'Dallas council election records and previous election systems',
      publisher: 'Dallas Municipal Archives',
      kind: 'Municipal records guide',
      url: 'https://dallascityhall.com/government/citysecretary/archives/Pages/Archives_PF_10Elections.aspx',
      description: 'Describes successive ways of electing the council and identifies the citywide role that the mayor retained after the move to fourteen districts.'
    }
  ];

  const studies = [
    {
      "profileId": "aph-national-republican-party",
      "after": "origins-in-the-disputed-succession",
      "slug": "henry-clay-and-the-american-system",
      "heading": "Henry Clay and the American System",
      "sourceIds": [
        "ARCH_CLAY_DAGUERREOTYPE",
        "REF_007",
        "APH_EAR05"
      ],
      "paragraphs": [
        "Clay gave economic development a memorable name when he defended the American System. His proposals for a national bank, protective tariffs and transportation improvements connected his years in the National Republican opposition to the later Whig coalition. [ARCH_CLAY_DAGUERREOTYPE; REF_007; APH_EAR05]"
      ],
      "image": {
        "src": "/assets/party-history/archive-clay.jpg",
        "width": 821,
        "height": 1024,
        "sourceId": "ARCH_CLAY_DAGUERREOTYPE",
        "alt": "Henry Clay faces the camera in a dark coat in a daguerreotype with a worn image surface.",
        "caption": "Mathew B. Brady made this portrait of Henry Clay in 1850, after Clay’s National Republican years.",
        "credit": "Mathew B. Brady, Library of Congress",
        "rights": "No known restrictions on publication."
      }
    },
    {
      "profileId": "aph-whig-party",
      "after": "a-coalition-against-executive-power",
      "slug": "the-log-cabin-as-a-campaign-symbol",
      "heading": "The log cabin as a campaign symbol",
      "sourceIds": [
        "ARCH_HARRISON_TYLER_EMBLEM",
        "REF_010",
        "REF_011"
      ],
      "paragraphs": [
        "Whig organizers used log cabins and hard cider to give Harrison a recognizable public image. Supporters could carry symbols like these into rallies and print them on campaign material, making a national ticket visible far from Washington. [ARCH_HARRISON_TYLER_EMBLEM; REF_010; REF_011]"
      ],
      "image": {
        "src": "/assets/party-history/archive-whigharrison1840.jpg",
        "width": 1024,
        "height": 482,
        "sourceId": "ARCH_HARRISON_TYLER_EMBLEM",
        "alt": "A black-and-white emblem shows men beside a log cabin, a barrel marked Hard Cider and a flag for Harrison and Tyler.",
        "caption": "An emblem from the Whig campaign for William Henry Harrison and John Tyler in 1840.",
        "credit": "Creator uncredited, Library of Congress",
        "rights": "No known restrictions on publication."
      }
    },
    {
      "profileId": "aph-democratic-party-institutional-origins",
      "after": "how-the-party-formed",
      "slug": "an-attack-on-jackson-in-print",
      "heading": "An attack on Jackson in print",
      "sourceIds": [
        "ARCH_JACKSON_COFFIN_HANDBILL",
        "REF_014",
        "APH_EAR05"
      ],
      "paragraphs": [
        "Newspapers and handbills widened the contest over Jackson’s reputation in 1828. Binns used printed coffins to publicize allegations about Jackson’s military record. The broadside preserves an opponent’s charge and the way it was presented to voters. [ARCH_JACKSON_COFFIN_HANDBILL; REF_014; APH_EAR05]"
      ],
      "image": {
        "src": "/assets/party-history/archive-jackson-coffin.jpg",
        "width": 459,
        "height": 640,
        "sourceId": "ARCH_JACKSON_COFFIN_HANDBILL",
        "alt": "Rows of coffin silhouettes frame the text of an 1828 handbill condemning Andrew Jackson.",
        "caption": "John Binns’s 1828 anti-Jackson broadside is commonly called a coffin handbill.",
        "credit": "John Binns, Library of Congress",
        "rights": "No known restrictions on publication."
      }
    },
    {
      "profileId": "aph-republican-party-institutional-origins",
      "after": "a-founding-process-across-states",
      "slug": "the-first-republican-presidential-campaign",
      "heading": "The first Republican presidential campaign",
      "sourceIds": [
        "ARCH_FREMONT_REPUBLICAN_PRINT",
        "REF_016",
        "APH_EAR11"
      ],
      "paragraphs": [
        "The Republicans nominated Frémont in 1856, four years before Lincoln won the presidency. The artist cast Frémont as a western explorer. The convention and platform records explain the party’s position against the extension of slavery into federal territories. [ARCH_FREMONT_REPUBLICAN_PRINT; REF_016; APH_EAR11]"
      ],
      "image": {
        "src": "/assets/party-history/archive-fremont1856.jpg",
        "width": 1024,
        "height": 737,
        "sourceId": "ARCH_FREMONT_REPUBLICAN_PRINT",
        "alt": "A print shows Republican candidate John C. Frémont on a rearing horse in a rocky landscape.",
        "caption": "Baker & Godwin promoted John C. Frémont as the Republican presidential candidate in 1856.",
        "credit": "Baker & Godwin, publisher, Library of Congress",
        "rights": "No known restrictions on publication."
      }
    },
    {
      "profileId": "aph-nullifier-party-and-south-carolina-nullification-movement",
      "after": "the-constitutional-claim",
      "slug": "calhoun-and-the-south-carolina-challenge",
      "heading": "Calhoun and the South Carolina challenge",
      "sourceIds": [
        "ARCH_CALHOUN_DICK_ENGRAVING",
        "DIR_008A",
        "REF_022",
        "APH_EAR15"
      ],
      "paragraphs": [
        "Calhoun resigned as vice president in December 1832 and soon represented South Carolina in the Senate. The state ordinance and Jackson’s proclamation show how a disagreement over tariffs became a dispute over federal authority. [ARCH_CALHOUN_DICK_ENGRAVING; DIR_008A; REF_022; APH_EAR15]"
      ],
      "image": {
        "src": "/assets/party-history/archive-calhoun-lithograph.jpg",
        "width": 763,
        "height": 1024,
        "sourceId": "ARCH_CALHOUN_DICK_ENGRAVING",
        "alt": "An engraved half-length portrait shows John C. Calhoun in a dark coat, with his name beneath the portrait.",
        "caption": "Archibald L. Dick engraved this portrait of John C. Calhoun after a miniature by Blanchard.",
        "credit": "Archibald L. Dick, engraver, after Blanchard, Library of Congress",
        "rights": "No known restrictions on publication."
      }
    },
    {
      "profileId": "aph-liberty-party",
      "after": "why-abolitionists-formed-a-party",
      "slug": "birney-s-1844-campaign-portrait",
      "heading": "Birney’s 1844 campaign portrait",
      "sourceIds": [
        "ARCH_BIRNEY_CURRIER",
        "DIR_009A",
        "DIR_009B",
        "APH_EAR41"
      ],
      "paragraphs": [
        "Birney ran for president on the Liberty ticket in 1840 and 1844. The party’s Buffalo platform and Birney’s campaign record help explain how political abolitionists made slavery an issue on a separate presidential ballot. [ARCH_BIRNEY_CURRIER; DIR_009A; DIR_009B; APH_EAR41]"
      ],
      "image": {
        "src": "/assets/party-history/archive-birney.jpg",
        "width": 795,
        "height": 1024,
        "sourceId": "ARCH_BIRNEY_CURRIER",
        "alt": "James G. Birney stands wearing a dark coat and red drape beside a green curtain, with his name printed below.",
        "caption": "N. Currier issued this portrait of abolitionist presidential candidate James G. Birney in 1844.",
        "credit": "N. Currier, publisher, Library of Congress",
        "rights": "No known restrictions on publication."
      }
    },
    {
      "profileId": "aph-american-party-or-know-nothings",
      "after": "from-secret-societies-to-open-politics",
      "slug": "how-a-print-presented-know-nothing-identity",
      "heading": "How a print presented Know-Nothing identity",
      "sourceIds": [
        "ARCH_CITIZEN_KNOW_NOTHING",
        "APH_EAR37",
        "APH_EAR21",
        "APH_EAR22"
      ],
      "paragraphs": [
        "The print uses patriotic imagery to give a public face to a movement known for secrecy. The party’s admission questions and its 1856 platform show how the appeal defined political belonging through birthplace, immigration and religion. [ARCH_CITIZEN_KNOW_NOTHING; APH_EAR37; APH_EAR21; APH_EAR22]"
      ],
      "image": {
        "src": "/assets/party-history/archive-citizen-know-nothing.jpg",
        "width": 796,
        "height": 1024,
        "sourceId": "ARCH_CITIZEN_KNOW_NOTHING",
        "alt": "A man in a broad hat appears within an ornamental frame with American symbols and the words Citizen Know Nothing.",
        "caption": "An 1854 lithograph personifies the movement as Uncle Sam’s youngest son.",
        "credit": "Sarony & Co., lithographers, Williams, Stevens, Williams & Co., publisher, Library of Congress",
        "rights": "No known restrictions on publication."
      }
    },
    {
      "profileId": "aph-constitutional-union-party",
      "after": "who-created-it",
      "slug": "a-constitutional-union-ticket-in-ohio",
      "heading": "A Constitutional Union ticket in Ohio",
      "sourceIds": [
        "ARCH_BELL_EVERETT_OHIO_TICKET",
        "APH_EAR24",
        "E1860"
      ],
      "paragraphs": [
        "A presidential ticket also identified the people who would cast the state’s electoral votes. The Ohio print shows how the national Bell–Everett campaign appeared on a state ticket. The Electoral College totals identify the states that awarded Bell votes. [ARCH_BELL_EVERETT_OHIO_TICKET; APH_EAR24; E1860]"
      ],
      "image": {
        "src": "/assets/party-history/archive-bell-everett.jpg",
        "width": 1072,
        "height": 1912,
        "sourceId": "ARCH_BELL_EVERETT_OHIO_TICKET",
        "alt": "An Ohio Union electoral ticket names John Bell for president, Edward Everett for vice president and a slate of electors.",
        "caption": "This Ohio ticket lists the electors for John Bell and Edward Everett in 1860.",
        "credit": "Creator uncredited, Alfred Whital Stern Collection of Lincolniana, Library of Congress",
        "rights": "No known restrictions on use or reproduction."
      }
    },
    {
      "profileId": "aph-equal-rights-party-or-locofocos",
      "after": "the-party-and-the-match-story",
      "slug": "the-locofocos-in-a-partisan-cartoon",
      "heading": "The Locofocos in a partisan cartoon",
      "sourceIds": [
        "ARCH_LOCOFOCO_TAMMANY_PRINT",
        "REF_040",
        "APH_EAR40"
      ],
      "paragraphs": [
        "The cartoon turns a struggle over city politics into a noisy scene around a ballot box. Its jokes are evidence of political rivalry. The Locofoco platform gives the group’s own explanation of what it opposed, including special privileges and monopolies. [ARCH_LOCOFOCO_TAMMANY_PRINT; REF_040; APH_EAR40]"
      ],
      "image": {
        "src": "/assets/party-history/archive-loco-foco-tammany.jpg",
        "width": 640,
        "height": 498,
        "sourceId": "ARCH_LOCOFOCO_TAMMANY_PRINT",
        "alt": "A political cartoon shows men tussling around a ballot box as others hold up papers and exchange words in speech bubbles.",
        "caption": "This 1837 caricature uses the names Tammany and Loco Foco to ridicule Democratic divisions in New York.",
        "credit": "Edward Williams Clay, artist, Henry R. Robinson, publisher, Library of Congress",
        "rights": "No known restrictions on publication."
      }
    },
    {
      "profileId": "aph-national-union-ticket-and-coalition-of-1864",
      "after": "the-purpose-of-the-name",
      "slug": "a-massachusetts-national-union-ticket",
      "heading": "A Massachusetts National Union ticket",
      "sourceIds": [
        "ARCH_LINCOLN_JOHNSON_TICKET",
        "APH_EAR32",
        "APH_EAR33"
      ],
      "paragraphs": [
        "The ticket put a Republican president and a War Democrat on the same state slate. Its flag and Union slogan show how the campaign presented the wartime alliance to Massachusetts voters. [ARCH_LINCOLN_JOHNSON_TICKET; APH_EAR32; APH_EAR33]"
      ],
      "image": {
        "src": "/assets/party-history/archive-lincoln-johnson.jpg",
        "width": 1647,
        "height": 3668,
        "sourceId": "ARCH_LINCOLN_JOHNSON_TICKET",
        "alt": "A Massachusetts ticket names Lincoln and Johnson above a United States flag and lists the slate of electors.",
        "caption": "A Massachusetts ticket carries the Union label and lists Abraham Lincoln and Andrew Johnson in 1864.",
        "credit": "Creator uncredited, Alfred Whital Stern Collection of Lincolniana, Library of Congress",
        "rights": "No known restrictions on use or reproduction."
      }
    },
    {
      "profileId": "aph-radical-democracy-party-of-1864",
      "after": "why-dissidents-organized",
      "slug": "the-rival-unionist-ticket-in-print",
      "heading": "The rival Unionist ticket in print",
      "sourceIds": [
        "ARCH_RADICAL_DEMOCRACY_LOC_BANNER",
        "APH_EAR47",
        "DIR_017A"
      ],
      "paragraphs": [
        "The banner used Union symbols familiar from other wartime campaigns. Frémont’s withdrawal letter shows how a ticket could have a convention, a platform and printed publicity even when its nominee left the contest before November. [ARCH_RADICAL_DEMOCRACY_LOC_BANNER; APH_EAR47; DIR_017A]"
      ],
      "image": {
        "src": "/assets/party-history/archive-radical-democracy-banner.jpg",
        "width": 774,
        "height": 1024,
        "sourceId": "ARCH_RADICAL_DEMOCRACY_LOC_BANNER",
        "alt": "A color campaign banner frames John C. Frémont and John Cochrane beneath an eagle and between United States flags.",
        "caption": "Currier & Ives issued this banner for Frémont and Cochrane’s Radical Democracy ticket in 1864.",
        "credit": "Currier & Ives, Library of Congress",
        "rights": "No known restrictions on publication."
      }
    },
    {
      "profileId": "aph-liberal-republican-party",
      "after": "why-it-formed",
      "slug": "greeley-and-brown-on-a-campaign-banner",
      "heading": "Greeley and Brown on a campaign banner",
      "sourceIds": [
        "ARCH_GREELEY_BROWN_BANNER",
        "APH_AGR01",
        "APH_AGR02",
        "APH_AGR47"
      ],
      "paragraphs": [
        "Greeley and Brown began as the nominees of Republican dissidents and became the candidates of most Democrats as well. The lithograph records the ticket’s Liberal Republican identity, while the national returns document the outcome of the coalition. [ARCH_GREELEY_BROWN_BANNER; APH_AGR01; APH_AGR02; APH_AGR47]"
      ],
      "image": {
        "src": "/assets/party-history/archive-liberal-republican-banner.jpg",
        "width": 800,
        "height": 1024,
        "sourceId": "ARCH_GREELEY_BROWN_BANNER",
        "alt": "An ornamental banner holds portraits of Horace Greeley and B. Gratz Brown beneath flags, shields and a Liberty figure.",
        "caption": "A Currier & Ives banner presents the Liberal Republican nominees in 1872.",
        "credit": "Currier & Ives, Library of Congress",
        "rights": "No known restrictions on publication."
      }
    },
    {
      "profileId": "aph-national-democratic-party-or-gold-democrats",
      "after": "a-dispute-over-the-meaning-of-democracy",
      "slug": "how-puck-pictured-the-gold-democrats",
      "heading": "How Puck pictured the gold Democrats",
      "sourceIds": [
        "ARCH_PALMER_BUCKNER_PUCK",
        "DIR_028A",
        "APH_AGR17"
      ],
      "paragraphs": [
        "The cartoon’s title takes a side in a dispute over who represented Democratic principles. Gold Democrats had held a separate convention in Indianapolis after the Democratic nomination of Bryan, and their campaign textbook laid out the arguments behind the new ticket. [ARCH_PALMER_BUCKNER_PUCK; DIR_028A; APH_AGR17]"
      ],
      "image": {
        "src": "/assets/party-history/archive-gold-democrats-cartoon.jpg",
        "width": 790,
        "height": 1024,
        "sourceId": "ARCH_PALMER_BUCKNER_PUCK",
        "alt": "A Puck cartoon shows a man holding a blue banner bearing portraits and the names Palmer and Buckner.",
        "caption": "Charles Jay Taylor’s cartoon “True democracy is safe!” depicts the Palmer–Buckner ticket in September 1896.",
        "credit": "Charles Jay Taylor, Puck, Library of Congress",
        "rights": "No known restrictions on publication."
      }
    },
    {
      "profileId": "aph-progressive-party-of-1912-or-bull-moose-party",
      "after": "a-breakaway-with-a-new-governing-program",
      "slug": "the-progressive-campaign-s-public-audience",
      "heading": "The Progressive campaign’s public audience",
      "sourceIds": [
        "ARCH_ROOSEVELT_CHICAGO_CROWD",
        "DIR_031A",
        "APH_AGR30"
      ],
      "paragraphs": [
        "The Progressive campaign used large public appearances to build recognition for its new ticket. The photograph shows a campaign audience, and Jane Addams’s nomination speech records the case some reformers made inside the convention. [ARCH_ROOSEVELT_CHICAGO_CROWD; DIR_031A; APH_AGR30]"
      ],
      "image": {
        "src": "/assets/party-history/archive-roosevelt-chicago.jpg",
        "width": 1024,
        "height": 747,
        "sourceId": "ARCH_ROOSEVELT_CHICAGO_CROWD",
        "alt": "An elevated view shows a dense crowd of people gathered in a Chicago street to hear Theodore Roosevelt.",
        "caption": "Bain News Service photographed a Chicago audience gathered to hear Theodore Roosevelt in 1912.",
        "credit": "Bain News Service, George Grantham Bain Collection, Library of Congress",
        "rights": "No known restrictions on publication."
      }
    },
    {
      "profileId": "aph-progressive-party-and-la-follette-campaign-of-1924",
      "after": "an-independent-coalition-in-a-conservative-election",
      "slug": "la-follette-s-name-on-the-national-campaign-s-poster",
      "heading": "La Follette’s name on the national campaign’s poster",
      "sourceIds": [
        "LOCAL_CO_FL_LAFOLLETTE_POSTER",
        "APH_AGR32",
        "DIR_032A",
        "LOCAL_CO_FL_1924_PRES"
      ],
      "paragraphs": [
        "The national poster carried La Follette’s portrait and the Progressive label. State election documents could use more specific combinations, including Progressive, Farmer–Labor and La Follette designations. The national platform, state returns and campaign poster each record a different part of the coalition’s public identity. [LOCAL_CO_FL_LAFOLLETTE_POSTER; APH_AGR32; DIR_032A; LOCAL_CO_FL_1924_PRES]"
      ],
      "image": {
        "src": "/assets/party-history/lafollette-progressive-campaign-poster-1924.jpg",
        "width": 772,
        "height": 1024,
        "sourceId": "LOCAL_CO_FL_LAFOLLETTE_POSTER",
        "alt": "A sepia campaign poster shows Robert M. La Follette surrounded by Liberty Bells and calls him the Progressive candidate for president.",
        "caption": "The national Progressive poster for Robert M. La Follette in 1924. The portrait is credited to Underwood & Underwood.",
        "credit": "Underwood & Underwood (portrait), Library of Congress",
        "rights": "Public domain in the United States."
      }
    },
    {
      "profileId": "aph-democratic-republican-party-or-jeffersonian-republicans",
      "after": "formation-and-program",
      "slug": "jefferson-as-an-incumbent",
      "heading": "Jefferson as an incumbent",
      "sourceIds": [
        "ARCH_JEFFERSON_SAINT_MEMIN",
        "DIR_002A",
        "DIR_002B",
        "REF_006",
        "APH_EAR02"
      ],
      "paragraphs": [
        "This profile dates from Jefferson’s presidency and a different stage of party competition from the disputed election of 1800. Comparing the portrait’s date with the inauguration and election records places Jefferson in office during the period when Republican organizers began to consolidate national power. [ARCH_JEFFERSON_SAINT_MEMIN; DIR_002A; DIR_002B; REF_006; APH_EAR02]"
      ],
      "image": {
        "src": "/assets/party-history/archive-jefferson-profile.jpg",
        "width": 875,
        "height": 1024,
        "sourceId": "ARCH_JEFFERSON_SAINT_MEMIN",
        "alt": "Thomas Jefferson faces right in an oval profile portrait with his name printed beneath.",
        "caption": "Saint-Mémin made this portrait of Thomas Jefferson in Washington in 1804.",
        "credit": "Charles Balthazar Julien Févret de Saint-Mémin, Library of Congress",
        "rights": "No known restrictions on publication."
      }
    },
    {
      "profileId": "aph-anti-masonic-party",
      "after": "from-the-morgan-affair-to-electoral-organization",
      "slug": "a-convention-seen-by-its-critics",
      "heading": "A convention seen by its critics",
      "sourceIds": [
        "ARCH_ANTIMASONIC_CONVENTION_SATIRE",
        "APH_EAR13",
        "APH_EAR14"
      ],
      "paragraphs": [
        "The caricature depicts a convention that critics could recognize and ridicule. The published Baltimore proceedings give the delegates’ own account of the meeting and record the organization behind William Wirt’s presidential nomination. [ARCH_ANTIMASONIC_CONVENTION_SATIRE; APH_EAR13; APH_EAR14]"
      ],
      "image": {
        "src": "/assets/party-history/archive-anti-masonic-convention.jpg",
        "width": 466,
        "height": 640,
        "sourceId": "ARCH_ANTIMASONIC_CONVENTION_SATIRE",
        "alt": "A satirical illustration on a title page shows animal-headed delegates gathered around a long table at the Anti-Masonic convention.",
        "caption": "David Claypoole Johnston satirized the Anti-Masonic convention in an illustration published in Boston in 1832.",
        "credit": "David Claypoole Johnston, artist, Charles Bradlee, publisher, Library of Congress",
        "rights": "No known restrictions on publication."
      }
    },
    {
      "profileId": "aph-progressive-party-of-henry-a-wallace",
      "after": "origins-and-people",
      "slug": "wallace-s-record-before-the-progressive-campaign",
      "heading": "Wallace’s record before the Progressive campaign",
      "sourceIds": [
        "ARCH_HENRY_WALLACE_DUST_BOWL",
        "APH_MOD44",
        "APH_MOD06"
      ],
      "paragraphs": [
        "Before his Progressive campaign, Wallace held office in the New Deal. This photograph records an announcement about soil conservation and resettlement in the Dust Bowl. His 1948 platform places that earlier experience alongside the different civil-rights and foreign-policy issues of his presidential campaign. [ARCH_HENRY_WALLACE_DUST_BOWL; APH_MOD44; APH_MOD06]"
      ],
      "image": {
        "src": "/assets/party-history/archive-wallace-soil.jpg",
        "width": 1024,
        "height": 818,
        "sourceId": "ARCH_HENRY_WALLACE_DUST_BOWL",
        "alt": "Henry A. Wallace stands at left beside Roy I. Kimmel and M. L. Wilson at the announcement of a federal soil program.",
        "caption": "Secretary of Agriculture Henry A. Wallace announced a southwestern rehabilitation program in June 1937.",
        "credit": "Harris & Ewing, Library of Congress",
        "rights": "No known restrictions on publication."
      }
    },
    {
      "profileId": "aph-reform-national-reform-and-national-liberal-parties-in-the-hawaiian-kingdom",
      "after": "origins-and-political-base",
      "slug": "lili-uokalani-as-sovereign",
      "heading": "Liliʻuokalani as sovereign",
      "sourceIds": [
        "ARCH_HAWAII_LILIUOKALANI_PORTRAIT",
        "DIR_101A",
        "APH_TER02",
        "REF_300"
      ],
      "paragraphs": [
        "Liliʻuokalani became sovereign in 1891 while parties competed for influence under the kingdom’s 1887 constitution. Her own published account gives one perspective on the constitutional dispute. The election documents and legislative records show how Reform and Liberal factions organized around it. [ARCH_HAWAII_LILIUOKALANI_PORTRAIT; DIR_101A; APH_TER02; REF_300]"
      ],
      "image": {
        "src": "/assets/party-history/archive-hawaii-liliuokalani.jpg",
        "width": 806,
        "height": 1024,
        "sourceId": "ARCH_HAWAII_LILIUOKALANI_PORTRAIT",
        "alt": "Queen Liliʻuokalani sits in a dark dress with a sash and holds a fan. A handwritten dedication appears beside her.",
        "caption": "The Library of Congress dates the portrait of Queen Liliʻuokalani to about 1891. The print bears a later dedication.",
        "credit": "Photographer uncredited, Library of Congress",
        "rights": "No known restrictions on publication."
      }
    },
    {
      "profileId": "aph-rhode-island-peoples-party-and-the-dorr-movement",
      "after": "1",
      "slug": "the-dorr-movement-in-an-1844-campaign-cartoon",
      "heading": "The Dorr movement in an 1844 campaign cartoon",
      "sourceIds": [
        "ARCH_DORR_BAILLIE_CARTOON",
        "REF_355",
        "REF_356",
        "REF_359",
        "HIST_DORR_PRINT"
      ],
      "paragraphs": [
        "The cartoon casts Dorr as a symbol of popular liberty and places him alongside candidates in the presidential campaign of 1844. Its political imagery offers one reading of the Rhode Island conflict. The competing constitutional texts and Dorr’s papers document the struggle behind the image. [ARCH_DORR_BAILLIE_CARTOON; REF_355; REF_356; REF_359; HIST_DORR_PRINT]"
      ],
      "image": {
        "src": "/assets/party-history/archive-dorr-triumphant.jpg",
        "width": 640,
        "height": 429,
        "sourceId": "ARCH_DORR_BAILLIE_CARTOON",
        "alt": "Dorr lifts broken chains beneath an eagle in a cartoon with Polk and Dallas on one side and Clay and his allies on the other.",
        "caption": "An 1844 campaign cartoon places Thomas Wilson Dorr at the center of a national political contest.",
        "credit": "H. Bucholzer, artist, James S. Baillie, publisher, Library of Congress",
        "rights": "No known restrictions on publication."
      }
    },
    {
      profileId: 'aph-rhode-island-peoples-party-and-the-dorr-movement', after: '3',
      slug: 'who-counted-as-a-voter', heading: 'Who counted as a voter?',
      sourceIds: ['HIST_DORR_NIGER', 'HIST_DORR_BROADSIDE', 'HIST_DORR_PRINT', 'REF_355', 'REF_359'],
      paragraphs: [
        'In August 1841, Alfred Niger tried to vote in the election of delegates to the suffrage convention. The organizers turned him away. Niger, a Black Providence resident, had already petitioned against taxing Black citizens while denying them a vote. The convention’s People’s Constitution would have given native-born and naturalized white men the vote on the same terms, subject to age and residency requirements. A hostile broadside quoted that provision and warned readers that naturalized voters could outnumber native-born voters. [HIST_DORR_NIGER; HIST_DORR_BROADSIDE; REF_355]',
        'The state constitution adopted in 1842 drew the lines differently. Native-born Black men could qualify to vote under its terms. Naturalized men still faced a real-property requirement. The rivalry put race, birthplace and property at the center of a dispute over who had the authority to write the rules. A lithograph published in 1844 offers another way to read the aftermath. H. Bucholzer’s drawing puts Dorr in chains and makes his imprisonment a cause for that year’s Democratic presidential ticket. [HIST_DORR_NIGER; REF_359; HIST_DORR_PRINT]'
      ]
    },
    {
      profileId: 'aph-free-soil-party', after: 'what-free-soil-meant',
      slug: 'the-plow-on-the-campaign-banner', heading: 'The plow on the campaign banner',
      sourceIds: ['HIST_FREE_SOIL_PRINT', 'APH_EAR18', 'HIST_FREE_SOIL_HOUSE'],
      paragraphs: [
        'Nathaniel Currier’s 1848 lithograph places Martin Van Buren and Charles Francis Adams above a farmer guiding a horse-drawn plow. An eagle and flags crown the design. A pair of overflowing cornucopias frames the field. The image connects the campaign’s free-labor language to a future of independent farming. The Buffalo platform put a policy behind that appeal by calling for free grants of public land to actual settlers. [HIST_FREE_SOIL_PRINT; APH_EAR18]',
        'The coalition also gained a foothold at the Capitol. The House’s election-day roster for the Thirty-first Congress lists nine Free Soilers alongside 113 Democrats and 108 Whigs. Both major parties were short of a majority in that tally. The House took three weeks to elect a Speaker as members disputed the status of slavery in land acquired from Mexico. The print and the roster show the different ways Free Soil entered public life, through a presidential campaign and a small group in Congress. [HIST_FREE_SOIL_HOUSE; HIST_FREE_SOIL_PRINT]'
      ],
      image: {
        src: '/assets/party-history/free-soil-banner.jpg', width: 472, height: 640, sourceId: 'HIST_FREE_SOIL_PRINT',
        alt: 'Lithograph with portraits of Van Buren and Adams, an eagle above them and a farmer plowing between cornucopias below.',
        caption: 'The Free Soil presidential ticket in Nathaniel Currier’s Grand Democratic Free Soil Banner, 1848.',
        credit: 'N. Currier, Library of Congress', rights: 'No known restrictions on publication.'
      }
    },
    {
      profileId: 'aph-free-state-party-of-kansas-territory', after: '3',
      slug: 'two-questions-at-topeka', heading: 'Two questions at Topeka',
      sourceIds: ['HIST_KANSAS_TOPEKA', 'HIST_KANSAS_TWO_VOTES', 'HIST_KANSAS_HALL'],
      paragraphs: [
        'The December 15, 1855 election asked Free-State voters two separate questions. They approved the proposed Topeka Constitution 1,731 to 46. They also approved a separate proposal to exclude free Black people from living in Kansas, 1,287 to 453. The second question grew from instructions adopted at a meeting in Lawrence. Its result was intended to guide the legislature that would convene under the proposed constitution. [HIST_KANSAS_TOPEKA; HIST_KANSAS_TWO_VOTES; HIST_KANSAS_HALL]',
        'The proposed constitution barred slavery and reserved voting for white men and a narrow class of Indigenous men who met its assimilation conditions. Proslavery voters boycotted the election. The two tallies record what those who participated decided on two different questions. Congress declined to admit Kansas under the Topeka proposal, so neither vote created a state government recognized by Congress. [HIST_KANSAS_TOPEKA; HIST_KANSAS_TWO_VOTES]'
      ]
    },
    {
      profileId: 'aph-readjuster-party-of-virginia', after: 'why-it-formed',
      slug: 'paying-taxes-with-a-bond-coupon', heading: 'Paying taxes with a bond coupon',
      sourceIds: ['HIST_READJUSTER_COUPONS', 'REF_105', 'HIST_READJUSTER_MAHONE'],
      paragraphs: [
        'Virginia’s 1871 Funding Act gave a bond coupon two uses. It represented interest owed by the state, and a taxpayer could also hand it to the tax collector at face value. Someone who bought a coupon below face value could pay a tax bill at a discount. Each coupon the collector took in reduced the cash the state received. Readjusters tied that loss of revenue to the problem of keeping public schools open. William Mahone helped organize their campaign over the debt. [HIST_READJUSTER_COUPONS; REF_105; HIST_READJUSTER_MAHONE]',
        'The 1882 debt settlement provided for new bonds paying 3 percent interest. Legislators also tried to restrict the use of old coupons for taxes. In 1885, the U.S. Supreme Court held that Virginia’s promise to accept those coupons was part of its contract with the bondholders. The settlement lowered the cost of refinanced debt. The lawsuit showed why the earlier promise remained an issue for tax collectors and holders of the old bonds. [REF_105; HIST_READJUSTER_COUPONS]'
      ],
      image: {
        src: '/assets/party-history/william-mahone.jpg', width: 516, height: 640, sourceId: 'HIST_READJUSTER_MAHONE',
        alt: 'William Mahone stands in a wide-brimmed hat and dark suit with a long beard and one hand resting on a cane.',
        caption: 'William Mahone, a leader of Virginia’s Readjusters, photographed between 1865 and 1880.',
        credit: 'Brady-Handy Photograph Collection, Library of Congress', rights: 'Public domain.'
      }
    },
    {
      profileId: 'aph-hawaiian-independent-home-rule-party', after: 'origins-and-supporters',
      slug: 'a-certificate-for-two-terms', heading: 'Two terms from one election',
      sourceIds: ['HIST_WILCOX_ACT', 'HIST_WILCOX_HOUSE', 'DIR_102C', 'APH_TER05'],
      paragraphs: [
        'On November 6, 1900, Hawaiʻi elected Robert W. Wilcox to serve the remaining months of the Fifty-sixth Congress and the full term of the Fifty-seventh. The certificate shown here covers the shorter term. Governor Sanford B. Dole signed it at Honolulu on November 30. On December 15 the House clerk read that certificate and the Speaker administered the oath. [DIR_102C; HIST_WILCOX_HOUSE; APH_TER05]',
        'Section 85 of the Organic Act set up the office. It gave the territory one delegate with a seat in the House and the privileges of other territorial delegates. Wilcox could speak and introduce bills. Final votes on legislation belonged to voting representatives. The certificate and the law document two sides of the Home Rule victory, an electoral mandate from Hawaiʻi and the powers Congress assigned to the office. [HIST_WILCOX_ACT; DIR_102C]'
      ],
      image: {
        src: '/assets/party-history/wilcox-election-certificate.jpg', width: 1757, height: 3000, sourceId: 'DIR_102C',
        alt: 'Typewritten certificate naming Robert W. Wilcox as delegate, with the territorial seal and Sanford B. Dole’s signature.',
        caption: 'The election certificate for Wilcox’s partial term in the Fifty-sixth Congress, issued on November 30, 1900.',
        credit: 'Records of the U.S. House of Representatives, National Archives', rights: 'Public domain.'
      }
    },
    {
      profileId: 'aph-national-woman-s-party', after: 'supporters-and-public-protest',
      slug: 'thirty-six-stars-and-a-new-campaign', heading: 'Thirty-six stars and a new campaign',
      sourceIds: ['HIST_NWP_BANNER', 'HIST_NWP_CERTIFICATION', 'H22', 'DIR_034B'],
      paragraphs: [
        'Tennessee became the thirty-sixth state to ratify the Nineteenth Amendment on August 18, 1920. That met the three-fourths requirement. At National Woman’s Party headquarters in Washington, D.C., Alice Paul unfurled a banner with one star for each ratifying state. Secretary of State Bainbridge Colby certified the amendment on August 26. Its text barred the United States and the states from denying or abridging citizens’ voting rights because of sex. [HIST_NWP_BANNER; HIST_NWP_CERTIFICATION; H22]',
        'In July 1923, the party returned to Seneca Falls for the seventy-fifth anniversary of the 1848 women’s rights convention. Paul presented a proposed federal equal rights amendment there. Kansas Senator Charles Curtis and Representative Daniel Anthony Jr. introduced it in Congress that December. The proposed amendment also divided reformers. Florence Kelley had warned that a broad equality amendment could take away labor protections written for women. Paul supported labor standards based on the work itself. [DIR_034B]'
      ],
      image: {
        src: '/assets/party-history/suffrage-ratification-banner.jpg', width: 640, height: 462, sourceId: 'HIST_NWP_BANNER',
        alt: 'Alice Paul holds a long banner with rows of stars from a balcony while women below raise their arms.',
        caption: 'The completed ratification banner at National Woman’s Party headquarters, Washington, D.C., in 1920.',
        credit: 'Harris & Ewing, Library of Congress', rights: 'Public domain.'
      }
    },
    {
      profileId: 'aph-city-fusion-party-of-new-york', after: '2',
      slug: 'ranking-candidates-for-the-city-council', heading: 'Ranking candidates for the City Council',
      sourceIds: ['HIST_CITY_FUSION_CHARTER', 'HIST_CITY_FUSION_COUNCIL', 'HIST_CITY_FUSION_RETURNS'],
      paragraphs: [
        'New Yorkers answered two separate questions in November 1936. One approved a new city charter and the other adopted proportional representation for the City Council. In the first Council election the following year, voters ranked candidates in borough-wide contests that filled several seats. A ballot could transfer to its next available candidate when the count eliminated a candidate or when an elected candidate had votes to spare. This system gave concentrated groups of voters a way to elect someone with support from a portion of the borough. [HIST_CITY_FUSION_CHARTER; HIST_CITY_FUSION_COUNCIL]',
        'City Fusion won three Council seats in 1937. The American Labor Party won five. The mayoral contest still elected a single citywide winner, and electing councilmembers depended on voters’ rankings and the borough count. New Yorkers repealed the Council system in 1947 after five elections under the proportional rules. [HIST_CITY_FUSION_COUNCIL; HIST_CITY_FUSION_RETURNS]'
      ]
    },
    {
      profileId: 'aph-mississippi-freedom-democratic-party-mfdp', after: 'the-convention-and-congressional-challenges',
      slug: 'what-two-seats-would-have-meant', heading: 'What two seats would have meant',
      sourceIds: ['HIST_MFDP_TESTIMONY', 'HIST_MFDP_PHOTO', 'APH_EXT02', 'APH_EXT03'],
      paragraphs: [
        'Before the Credentials Committee on August 22, 1964, Fannie Lou Hamer went back to her first attempt to register two summers earlier. She told the committee that eighteen people traveled from Ruleville to the courthouse in Indianola and that only two could attempt the literacy test. Hamer said the owner of the plantation where she worked demanded she withdraw her application or leave. Her testimony put the consequences of Mississippi’s registration rules before the people deciding whom the state could send to the convention. [HIST_MFDP_TESTIMONY; APH_EXT03; HIST_MFDP_PHOTO]',
        'The Freedom Democrats asked to be seated as Mississippi’s delegation. The compromise offered them two seats at large. It would allow regular delegates to keep their places if they pledged support for the national ticket, and it proposed rules against segregated delegations for the next convention. The Freedom Democrats rejected the offer. The dispute concerned who could speak and vote for Mississippi inside the party, a claim the Freedom Democrats had built through their own precinct, county and state meetings. [APH_EXT02; APH_EXT03]'
      ],
      image: {
        src: '/assets/party-history/fannie-lou-hamer-atlantic-city.jpg', width: 436, height: 640, sourceId: 'HIST_MFDP_PHOTO',
        alt: 'Fannie Lou Hamer leans forward beside a microphone at the Democratic convention in Atlantic City.',
        caption: 'Freedom Democratic delegate Fannie Lou Hamer in Atlantic City, August 1964.',
        credit: 'Warren K. Leffler, U.S. News & World Report Photograph Collection, Library of Congress',
        rights: 'No known restrictions on publication.'
      }
    },
    {
      profileId: 'aph-toleration-party-of-connecticut', after: '2',
      slug: 'leaving-a-church-tax', heading: 'Leaving a church tax',
      sourceIds: ['LOCAL_018', 'HIST_CT_CONVENTION', 'HIST_CT_WOLCOTT'],
      paragraphs: [
        'Connecticut’s 1818 constitution gave the Toleration coalition’s religious reforms practical effect. Article Seventh barred the law from compelling anyone to belong to or support a church. It gave Christian denominations equal institutional powers and let a religious society tax its own members to pay ministers and maintain houses of worship. The tax could be adopted by a majority at a properly called society meeting. [LOCAL_018; HIST_CT_CONVENTION]',
        'An existing member stayed on the society’s rolls until leaving. To withdraw, the member left a written notice with the society clerk. That ended liability for future expenses while leaving earlier assessments due. Governor Oliver Wolcott Jr., painted by John Vanderlyn around 1820, was in office when voters adopted these rules. [LOCAL_018; HIST_CT_CONVENTION; HIST_CT_WOLCOTT]'
      ],
      image: {
        src: '/assets/party-history/oliver-wolcott-jr.jpg', width: 1606, height: 1920, sourceId: 'HIST_CT_WOLCOTT',
        alt: 'Painted portrait of Oliver Wolcott Jr. in a dark coat and white cravat, shown from the chest up.',
        caption: 'John Vanderlyn’s portrait of Connecticut Governor Oliver Wolcott Jr., circa 1820.',
        credit: 'John Vanderlyn, Yale University Art Gallery', rights: 'Public domain.'
      }
    },
    {
      profileId: 'aph-greenback-independent-and-greenback-labor-party', after: 'its-supporters-and-program',
      slug: 'what-congress-did-with-the-greenbacks', heading: 'What Congress did with the greenbacks',
      sourceIds: ['HIST_GREENBACK_RESUMPTION', 'HIST_GREENBACK_REISSUE', 'HIST_GREENBACK_PLATFORM', 'HIST_GREENBACK_WEAVER'],
      paragraphs: [
        'Congress changed two different things about federal paper money in the 1870s. In 1875 it told the Treasury to begin redeeming United States notes in coin on January 1, 1879. In 1878 it stopped the Treasury from retiring any more of those legal-tender notes. Notes handed in for redemption or otherwise received by the Treasury were to go back into circulation. Holders could exchange paper for coin under the 1875 law while the 1878 law kept the notes in use. [HIST_GREENBACK_RESUMPTION; HIST_GREENBACK_REISSUE]',
        'The Greenback-Labor platform of 1880 called for the federal government to issue and control both coin and paper currency. Its delegates wanted government-issued legal tender to replace notes issued by national banks. That plank put the authority to issue money at the center of the campaign led by James B. Weaver. [HIST_GREENBACK_PLATFORM; HIST_GREENBACK_WEAVER]'
      ],
      image: {
        src: '/assets/party-history/james-b-weaver.jpg', width: 418, height: 640, sourceId: 'HIST_GREENBACK_WEAVER',
        alt: 'A bearded James B. Weaver sits in a wooden chair in a three-piece suit.',
        caption: 'James B. Weaver, the Greenback-Labor nominee in 1880, photographed between 1870 and 1880.',
        credit: 'Brady-Handy Photograph Collection, Library of Congress', rights: 'Public domain.'
      }
    },
    {
      profileId: 'aph-national-labor-reform-party', after: '2',
      slug: 'the-eight-hour-day-at-annapolis', heading: 'The eight-hour day at Annapolis',
      sourceIds: ['HIST_EIGHT_HOUR_ACT', 'HIST_EIGHT_HOUR_PROCLAMATION', 'HIST_EIGHT_HOUR_MARTIN', 'REF_365'],
      paragraphs: [
        'Congress had set an eight-hour day for workers employed by or on behalf of the federal government in 1868. In May 1869, President Ulysses S. Grant directed agencies to preserve daily pay when the law shortened a worker’s day. At the U.S. Naval Academy, a foreman added a worker to shorten shifts in the gas works. Martin, a laborer on the steam-heating side, still regularly worked twelve hours for the same daily pay. [HIST_EIGHT_HOUR_ACT; HIST_EIGHT_HOUR_PROCLAMATION; HIST_EIGHT_HOUR_MARTIN]',
        'Martin sought compensation for hours beyond eight. The Supreme Court treated the law as a directive to federal officials and held that it gave him no right to extra pay on its own. The dispute gives concrete stakes to the Labor Reform delegates’ demand in 1872 that the federal government secure an eight-hour day for workers hired by its contractors. [HIST_EIGHT_HOUR_MARTIN; REF_365]'
      ]
    },
    {
      profileId: 'aph-equal-rights-and-national-equal-rights-presidential-tickets', after: 'lockwood-in-1884-and-1888',
      slug: 'asking-congress-to-count-the-votes', heading: 'Asking Congress to count the votes',
      sourceIds: ['DIR_024A', 'HIST_LOCKWOOD_PETITION', 'HIST_LOCKWOOD_ELECTORS', 'HIST_LOCKWOOD_PORTRAIT'],
      paragraphs: [
        'After the 1884 election, Belva Lockwood petitioned Congress to count votes she said had been cast for her ticket. Senator George F. Hoar presented the petition. In her later account of the campaign, Lockwood reproduced the appeal and recalled complaints about discarded ballots. Her account records what the candidate and her supporters claimed. The congressional proceedings record the appeal itself. [DIR_024A; HIST_LOCKWOOD_PETITION]',
        'Lockwood also claimed Indiana’s electors had changed their choice to her. The official electoral tally records all 15 Indiana votes for Grover Cleveland and no electoral votes for Lockwood. A voter’s ballot, a state’s popular returns and the votes Congress counts from presidential electors are three different records. The portraits here were made before Lockwood ran for president. [DIR_024A; HIST_LOCKWOOD_ELECTORS; HIST_LOCKWOOD_PORTRAIT]'
      ],
      image: {
        src: '/assets/party-history/belva-lockwood.jpg', width: 640, height: 516, sourceId: 'HIST_LOCKWOOD_PORTRAIT',
        alt: 'Two views of Belva Lockwood seated in a dark jacket with a lace collar, looking aside and then facing the camera.',
        caption: 'Two portraits of Belva Lockwood on one negative, photographed between 1865 and 1880.',
        credit: 'Brady-Handy Photograph Collection, Library of Congress', rights: 'Public domain.'
      }
    },
    {
      profileId: 'aph-socialist-party-of-america', after: 'war-repression-and-competing-strategies',
      slug: 'milwaukee-elected-victor-berger-again', heading: 'Milwaukee elected Victor Berger again',
      sourceIds: ['HIST_BERGER_CONTEST', 'HIST_BERGER_OPINION', 'HIST_BERGER_HOUSE', 'HIST_BERGER_GROUP'],
      paragraphs: [
        'Milwaukee voters elected Socialist Victor Berger to the U.S. House in 1918 while he was under indictment under the Espionage Act. After his conviction in 1919, the House refused him the seat on November 10. Wisconsin called a special election. On December 19, Berger won with 24,350 votes to 19,566 for Henry H. Bodenstab, a Republican whom local Democrats endorsed. The House excluded Berger again in January 1920. [HIST_BERGER_CONTEST; HIST_BERGER_HOUSE]',
        'The criminal case took a separate course. In January 1921 the Supreme Court ruled that Judge Kenesaw Mountain Landis should have stepped aside after the defendants submitted a legally sufficient affidavit of bias. Berger won election in 1922 and returned to the House in 1923. A 1924 photograph shows him with fellow Socialists Bertha Hale White and Eugene V. Debs during that term. [HIST_BERGER_OPINION; HIST_BERGER_HOUSE; HIST_BERGER_GROUP]'
      ],
      image: {
        src: '/assets/party-history/berger-white-debs.jpg', width: 640, height: 519, sourceId: 'HIST_BERGER_GROUP',
        alt: 'Victor Berger, Bertha Hale White and Eugene V. Debs stand side by side in coats and hats.',
        caption: 'From left, Victor Berger, Bertha Hale White and Eugene V. Debs on December 13, 1924.',
        credit: 'National Photo Company Collection, Library of Congress', rights: 'No known restrictions on publication.'
      }
    },
    {
      profileId: 'aph-national-democratic-party-of-alabama', after: '2',
      slug: 'two-rules-that-kept-candidates-off-the-ballot', heading: 'Two rules that kept candidates off the ballot',
      sourceIds: ['LOCAL_088', 'HIST_AL_VOTING_RIGHTS_ACT', 'LOCAL_086'],
      paragraphs: [
        'Two rules shaped the party’s 1968 ballot challenge. Alabama’s Garrett Act moved the filing deadline for independent candidates to March 1, before the May meetings that could nominate them. The Supreme Court held that Alabama could not enforce that change without obtaining federal clearance under Section 5 of the Voting Rights Act as it then applied. In Greene County, the probate judge also demanded a second campaign-finance filing from National Democratic Party candidates. He did not require a second filing from the white regular Democratic nominees. The Court found that unequal treatment unconstitutional. [LOCAL_088; HIST_AL_VOTING_RIGHTS_ACT]',
        'The remedy depended on what voters had been allowed to do. The Court directed that winning party candidates in Etowah, Marengo and Sumter counties receive their offices. In Greene County the party’s candidates had been kept off the ballot, so the Court directed a new election with those names included. The new vote opened county offices to the Black candidates whom the party had organized to elect. [LOCAL_088; LOCAL_086]'
      ]
    },
    {
      profileId: 'aph-d-c-statehood-party', after: '3',
      slug: 'two-routes-to-representation', heading: 'Two routes to representation',
      sourceIds: ['HIST_DC_CONSTITUTION_VOTE', 'HIST_DC_PETITION', 'HIST_DC_REPRESENTATION', 'HIST_DC_RATIFICATION'],
      paragraphs: [
        'The statehood campaign gave the District’s 1980 convention initiative a concrete purpose. In 1981 voters elected 45 delegates, five from each ward and five at large. The convention drafted a constitution for a proposed state called New Columbia. On November 2, 1982, District voters approved it by 61,405 votes to 54,964. The District then petitioned Congress for admission. Local approval supplied a constitution for the petition, and admission still required action in Congress. [HIST_DC_CONSTITUTION_VOTE; HIST_DC_PETITION]',
        'A separate route ran through the states. In 1978 Congress had proposed a federal amendment that would treat the District as a state for representation in Congress, presidential elections and federal constitutional amendments. It needed approval from 38 states within seven years. Only 16 ratified before the deadline in 1985. The admission petition and the proposed amendment therefore depended on different decisions by different governments. [HIST_DC_REPRESENTATION; HIST_DC_RATIFICATION]'
      ]
    },
    {
      profileId: 'aph-popular-democratic-party-of-puerto-rico-ppd', after: 'episode',
      slug: 'when-the-governor-went-on-the-ballot', heading: 'When the governor went on the ballot',
      sourceIds: ['HIST_PR_PINERO', 'HIST_PR_ELECTIVE_ACT', 'HIST_PR_FIRST_RETURNS', 'HIST_PR_SIGNING', 'APH_TER14'],
      paragraphs: [
        'In 1946 President Harry S. Truman appointed Jesús T. Piñero governor of Puerto Rico. Piñero had served in Washington as the island’s resident commissioner and supported choosing the governor by election. He stood beside Truman on August 5, 1947, when the president signed the law creating an elective governorship. The act amended Puerto Rico’s existing Organic Act and scheduled the first vote for November 1948. [HIST_PR_PINERO; HIST_PR_ELECTIVE_ACT; HIST_PR_SIGNING]',
        'On November 2, 1948, voters elected Popular Democratic Party candidate Luis Muñoz Marín. The U.S. Interior Department reported 392,386 votes for him, or 61.2 percent of the votes cast for governor. The election gave the PPD control of the governorship through a territory-wide vote. Four more years passed before the constitution associated with the Commonwealth of Puerto Rico took effect. [HIST_PR_FIRST_RETURNS; HIST_PR_PINERO; APH_TER14]'
      ],
      image: {
        src: '/assets/party-history/puerto-rico-elective-governor-act.jpg', width: 800, height: 631, sourceId: 'HIST_PR_SIGNING',
        alt: 'President Truman signs the bill at his desk while Jesús T. Piñero and five other people stand behind him.',
        caption: 'President Truman signs the Elective Governor Act on August 5, 1947. Jesús T. Piñero is second from right.',
        credit: 'Abbie Rowe, National Park Service, Harry S. Truman Presidential Library & Museum', rights: 'Public domain.'
      }
    },
    {
      profileId: 'aph-relief-and-anti-relief-parties-of-kentucky', after: '1',
      slug: 'the-bank-behind-the-relief-program', heading: 'The bank behind the relief program',
      sourceIds: ['HIST_KY_RELIEF_BANK', 'HIST_KY_FIRST_BANK', 'HIST_KY_BRISCOE', 'LOCAL_006'],
      paragraphs: [
        'In November 1820, Kentucky’s legislature chartered the Bank of the Commonwealth to make loans and put more money into circulation. The state owned the bank, and the bank issued notes in its own name. Those notes could be used for payments to the state. Kentucky already had a similarly named institution, the Bank of Kentucky, with a separate charter dating to 1806. It was the newer bank that supplied paper for the Relief program. [HIST_KY_RELIEF_BANK; HIST_KY_FIRST_BANK; HIST_KY_BRISCOE]',
        'Years after the parties’ dispute over the Kentucky Court of Appeals, a Kentucky debt case put the bank itself before the U.S. Supreme Court. In 1837 the justices distinguished notes issued by the bank from money issued directly on the credit of the state. The bank’s promise to pay was enforceable against the bank, even though the state owned it. The ruling upheld the notes and addressed a different question from Kentucky’s earlier disputes over how long debtors could postpone collection. [HIST_KY_BRISCOE; LOCAL_006]'
      ]
    },
    {
      profileId: 'aph-law-and-order-party-of-rhode-island', after: '3',
      slug: 'a-trespass-suit-over-two-governments', heading: 'A trespass suit over two governments',
      sourceIds: ['HIST_RI_LUTHER', 'HIST_RI_RIVAL_CONSTITUTIONS', 'REF_359'],
      paragraphs: [
        'During the 1842 conflict, men acting under Rhode Island’s charter government entered the Warren home of Martin Luther, a supporter of Thomas Dorr. Luther sued for trespass. Luther M. Borden, one of the defendants, claimed authority from the charter government. The plaintiff argued that the People’s Constitution had already put a different government in power. To rule on the entry, the federal court had to decide whose authority it would recognize. [HIST_RI_LUTHER; HIST_RI_RIVAL_CONSTITUTIONS]',
        'In 1849 the Supreme Court said that under the Constitution’s guarantee of republican government, recognition of a state government was a decision for Congress. The justices also discussed the president’s role when federal aid was requested. The Court accepted the charter government as lawful at the time of the incident. Rhode Island was already operating under the constitution promoted by the Law and Order coalition, adopted in 1842 and put into effect in 1843. [HIST_RI_LUTHER; HIST_RI_RIVAL_CONSTITUTIONS; REF_359]'
      ]
    },
    {
      profileId: 'aph-people-s-party-of-utah-territory', after: 'religion-participation-and-opposition',
      slug: 'who-could-cast-a-territorial-ballot', heading: 'Who could cast a territorial ballot?',
      sourceIds: ['HIST_UT_FRANCHISE_ACT', 'HIST_UT_FIRST_BALLOTS', 'HIST_UT_EDMUNDS_TUCKER', 'HIST_UT_SUFFRAGE_ORGANIZING', 'HIST_UT_EQUAL_RIGHTS', 'APH_REG35'],
      paragraphs: [
        'On February 12, 1870, Utah Territory opened its elections to women aged 21 or older who had lived there for six months and met the law’s citizenship or family qualifications. The act covered women born or naturalized in the United States and the wives, widows and daughters of citizens. Schoolteacher Seraph Young cast a ballot two days later in Salt Lake City’s municipal election. The new law widened the electorate in the city where the People’s Party was taking shape. [HIST_UT_FRANCHISE_ACT; HIST_UT_FIRST_BALLOTS; APH_REG35]',
        'Congress took the territorial vote away from women in 1887 under the Edmunds-Tucker Act. Utah suffragists organized to restore it, forming a territorial association in 1889. Their campaign continued after the People’s Party dissolved. The 1895 state constitution included a provision protecting citizens’ rights to vote and hold office without regard to sex. That provision took effect with statehood in 1896. [HIST_UT_EDMUNDS_TUCKER; HIST_UT_SUFFRAGE_ORGANIZING; HIST_UT_EQUAL_RIGHTS]'
      ],
      image: {
        src: '/assets/party-history/utah-elective-franchise-act.jpg', width: 625, height: 1024, sourceId: 'HIST_UT_FIRST_BALLOTS',
        alt: 'Handwritten 1870 Utah suffrage act with a red ribbon at the top and officials’ signatures below the two sections.',
        caption: 'The signed Utah territorial act extending the vote to women who met its qualifications, February 12, 1870.',
        credit: 'Utah Division of Archives and Records Service, territorial legislative records', rights: 'Public domain.'
      }
    },
    {
      profileId: 'aph-citizens-league-of-new-orleans', after: '2',
      slug: 'who-could-vote-to-pay-for-clean-water', heading: 'Who could vote to pay for clean water?',
      sourceIds: ['HIST_NOLA_TAX_ACT', 'HIST_NOLA_WATER_ACTS', 'HIST_NOLA_TAX_SUFFRAGE', 'HIST_NOLA_ERA_CLUB', 'LOCAL_045'],
      paragraphs: [
        'While the Citizens’ League’s mayor Walter C. Flower was in office, New Orleans property taxpayers approved a special tax on June 6, 1899. The tax was two dollars for every thousand dollars of assessed property value. Louisiana lawmakers authorized the city to issue bonds backed by that revenue and created the Sewerage and Water Board. The arrangement let the city pay for water, sewerage and drainage work over many years. [LOCAL_045; HIST_NOLA_TAX_ACT; HIST_NOLA_WATER_ACTS]',
        'The state constitution had given women who owned taxable property a vote on taxes that affected it. Kate Gordon and the Equal Rights Association organized for the utility proposal, collecting authorizations from women who wanted another person to cast a ballot for them. This was a limited right in a special election. The property qualification excluded residents without taxable property. Gordon later opposed a federal women’s suffrage amendment in part because she opposed enfranchising Black women. [HIST_NOLA_TAX_SUFFRAGE; HIST_NOLA_ERA_CLUB]'
      ]
    },
    {
      profileId: 'aph-citizens-union-of-new-york-city', after: '2',
      slug: 'inspecting-the-city-s-tenements', heading: 'Inspecting the city’s tenements',
      sourceIds: ['HIST_CU_TENEMENT_ORIGINS', 'HIST_CU_TENEMENT_REPORT', 'HIST_CU_TENEMENT_CERTIFICATE', 'HIST_CU_LOW_PORTRAIT', 'LOCAL_049'],
      paragraphs: [
        'The state passed New York’s new tenement law in 1901. When the Citizens Union–backed mayor Seth Low took office in January 1902, the city’s new Tenement House Department began enforcing it. Robert W. de Forest led the department. Its first report put tenant complaints, inspectors’ findings and conditions such as cellar dwellings and shared outdoor toilets into a public record. [HIST_CU_TENEMENT_ORIGINS; HIST_CU_TENEMENT_REPORT; LOCAL_049]',
        'One rule connected inspections to whether a landlord could rent a new tenement. A July 1902 circular warned that owners had to obtain an occupancy certificate before moving tenants into covered buildings. It documented cases where owners had already rented homes before finding out that work was still needed to bring them up to code. The reports show what enforcing a state housing law required of the city under Low. [HIST_CU_TENEMENT_CERTIFICATE; HIST_CU_TENEMENT_REPORT; HIST_CU_LOW_PORTRAIT]'
      ],
      image: {
        src: '/assets/party-history/seth-low.jpg', width: 290, height: 396, sourceId: 'HIST_CU_LOW_PORTRAIT',
        alt: 'Seth Low stands outdoors in a bowler hat and a double-breasted coat.',
        caption: 'Former New York City mayor Seth Low, photographed in May 1908.',
        credit: 'Bain News Service, Library of Congress', rights: 'Public domain.'
      }
    },
    {
      profileId: 'aph-city-party-of-philadelphia', after: '2',
      slug: 'two-reform-tickets-in-one-election', heading: 'Two reform tickets in one election',
      sourceIds: ['HIST_PHILA_REFORM_ELECTION', 'HIST_PHILA_ELECTION_DAY', 'HIST_PHILA_WEAVER', 'LOCAL_052'],
      paragraphs: [
        'On November 7, 1905, the reform campaign faced separate tests in Philadelphia County and across Pennsylvania. The City Party’s county slate drew support from Democrats and Republicans who had broken with the organization. The Morning Oregonian reported a strong City Party lead as the returns came in. The City Party went on to win its entire county ticket. [HIST_PHILA_ELECTION_DAY; HIST_PHILA_REFORM_ELECTION; LOCAL_052]',
        'In the statewide race for treasurer, insurgent Republicans formed the Lincoln Party and joined the Democrats in backing William H. Berry. Berry defeated Republican J. Lee Plummer by 546,892 votes to 458,698. Of Berry’s total, 127,512 came from the Lincoln Party line. The returns show how the same reform movement could use a county ticket in Philadelphia and a different ballot line for a statewide office. Mayor John Weaver remained a prominent ally of the city campaign. [HIST_PHILA_REFORM_ELECTION; HIST_PHILA_WEAVER; LOCAL_052]'
      ],
      image: {
        src: '/assets/party-history/john-weaver-philadelphia.jpg', width: 1045, height: 1563, sourceId: 'HIST_PHILA_WEAVER',
        alt: 'John Weaver sits in an armchair in profile, holding a paper.',
        caption: 'Philadelphia Mayor John Weaver in a portrait published during the 1905 reform campaign.',
        credit: 'Gutekunst, The World’s Work', rights: 'Public domain.'
      }
    },
    {
      profileId: 'aph-municipal-ownership-party-of-seattle', after: '1',
      slug: 'when-city-power-lit-the-streets', heading: 'When city power lit the streets',
      sourceIds: ['HIST_SEATTLE_ELECTRIC_ARCHIVE', 'HIST_SEATTLE_CITY_LIGHT_START', 'HIST_SEATTLE_CEDAR_ENGINEERING', 'HIST_SEATTLE_CEDAR_PHOTO', 'LOCAL_059'],
      paragraphs: [
        'Seattle voters approved public power bonds in 1902, four years before the Municipal Ownership Party ran its mayoral ticket. The city could use the Cedar River water system to generate electricity. In January 1905 electricity from the Cedar Falls plant began lighting city streets. That year Seattle also bought the private utility’s street-lighting equipment. The generating plant and the equipment serving the streets became parts of the same municipal system. [HIST_SEATTLE_ELECTRIC_ARCHIVE; HIST_SEATTLE_CITY_LIGHT_START; HIST_SEATTLE_CEDAR_ENGINEERING]',
        'Supporters of municipal ownership could therefore point to a working utility during the 1906 campaign. The private company continued to sell electricity in the city, and the public system began serving private customers too. The campaign took place while Seattle was deciding how widely to extend an operation already supplying public lights. The photograph shows the original powerhouse as it stood in 1912. [HIST_SEATTLE_CITY_LIGHT_START; HIST_SEATTLE_CEDAR_PHOTO; LOCAL_059]'
      ],
      image: {
        src: '/assets/party-history/cedar-falls-powerhouse-1912.jpg', width: 640, height: 502, sourceId: 'HIST_SEATTLE_CEDAR_PHOTO',
        alt: 'Seattle’s first municipal powerhouse stands beside the rocky Cedar River below a wooded hillside.',
        caption: 'The Cedar Falls powerhouse in 1912. Its electricity first lit Seattle’s streets in 1905.',
        credit: 'Museum of History and Industry', rights: 'Public domain.'
      }
    },
    {
      profileId: 'aph-socialist-party-of-butte', after: '2',
      slug: 'the-court-removes-an-elected-mayor', heading: 'The court removes an elected mayor',
      sourceIds: ['HIST_BUTTE_DISTRICT_REPORT', 'HIST_BUTTE_MAYOR_CHRONOLOGY', 'LOCAL_141', 'LOCAL_142', 'LOCAL_143'],
      paragraphs: [
        'Lewis Duncan’s second term put an elected Socialist mayor between rival groups of miners, the mining company and state officials. A split in the miners’ union led to months of unrest in 1914. Governor Samuel V. Stewart declared martial law and sent the Montana National Guard to Butte. An investigation then turned to how Duncan and Silver Bow County Sheriff Timothy Driscoll had performed their duties during the conflict. [HIST_BUTTE_DISTRICT_REPORT; LOCAL_141]',
        'On October 6, District Judge Roy E. Ayers removed both officials after proceedings over neglect of duty. The judgment ended Duncan’s mayoralty while the local Socialist organization continued to operate. In 1916 the party opened the hall on Harrison Avenue, where the local and state organizations shared space with the party’s publishing company. Holding city office and sustaining a local party proved to be different kinds of work. [HIST_BUTTE_MAYOR_CHRONOLOGY; LOCAL_141; LOCAL_142; LOCAL_143]'
      ]
    },
    {
      profileId: 'aph-union-labor-party-of-san-francisco', after: '3',
      slug: 'a-relief-committee-after-the-earthquake', heading: 'A relief committee after the earthquake',
      sourceIds: ['HIST_SF_RELIEF_COMMITTEE', 'HIST_SF_CONGRESS_RELIEF', 'HIST_SF_RELIEF_ADMIN', 'HIST_SF_BREAD_LINE', 'REF_405'],
      paragraphs: [
        'The earthquake of April 18, 1906, came only months after the Union Labor ticket swept the San Francisco supervisors’ races. Mayor Eugene Schmitz called together a Citizens’ Committee of Fifty. He drew on city officials and other civic leaders to organize relief while fires continued to disrupt municipal offices. The committee began with immediate problems such as where to get supplies and how to coordinate their distribution. [REF_405; HIST_SF_RELIEF_COMMITTEE; HIST_SF_RELIEF_ADMIN]',
        'The city’s efforts soon overlapped with military and Red Cross relief. Congress appropriated money for food, tents, blankets and other necessities. As mayor, Schmitz had to coordinate the city’s work with agencies outside municipal control. The photograph records a bread line during that relief effort. [HIST_SF_RELIEF_ADMIN; HIST_SF_CONGRESS_RELIEF; HIST_SF_BREAD_LINE]'
      ],
      image: {
        src: '/assets/party-history/san-francisco-earthquake-relief.jpg', width: 960, height: 682, sourceId: 'HIST_SF_BREAD_LINE',
        alt: 'People stand in a long outdoor bread line after the San Francisco earthquake.',
        caption: 'A bread line during the early relief effort after the 1906 San Francisco earthquake.',
        credit: 'Records of the U.S. Senate, National Archives', rights: 'Public domain.'
      }
    },
    {
      profileId: 'aph-harold-washington-party', after: '1',
      slug: 'how-special-elections-changed-the-council', heading: 'How special elections changed the council',
      sourceIds: ['HIST_CHI_WARD_MAP', 'HIST_CHI_WARD_RUNOFF', 'HIST_CHI_WASHINGTON_PHOTO', 'LOCAL_106', 'LOCAL_107'],
      paragraphs: [
        'The party took its name from a mayor whose coalition had been built ward by ward. After Harold Washington’s election in 1983, twenty-nine of Chicago’s fifty aldermen opposed him. A court challenge to the ward map led to special elections in seven wards in 1986. Victories by Washington allies, including Luis Gutiérrez and Marlene Carter in April runoffs, brought his side to twenty-five seats. He could then break tied council votes. [HIST_CHI_WARD_MAP; HIST_CHI_WARD_RUNOFF; HIST_CHI_WASHINGTON_PHOTO]',
        'Those ward races show how Washington’s supporters had shared power before the succession battle after his death. In 1989 Timothy Evans drew on some of that coalition to run for mayor through the new party, while other Washington supporters had backed Eugene Sawyer in the council. The party’s name tied it to the earlier administration, and the split over the next mayor changed who worked together. [HIST_CHI_WARD_MAP; LOCAL_106; LOCAL_107]'
      ],
      image: {
        src: '/assets/party-history/harold-washington.jpg', width: 960, height: 1276, sourceId: 'HIST_CHI_WASHINGTON_PHOTO',
        alt: 'Harold Washington faces the camera in a dark suit and striped tie.',
        caption: 'Harold Washington during his service in Congress, before his election as mayor of Chicago.',
        credit: 'Biographical Directory of the United States Congress', rights: 'Public domain.'
      }
    },
    {
      profileId: 'aph-minnesota-farmer-labor-party', after: 'governing-during-the-depression',
      slug: 'more-time-to-redeem-a-mortgage', heading: 'More time to redeem a mortgage',
      sourceIds: ['HIST_MN_MORTGAGE_ACT', 'HIST_MN_BLAISDELL', 'APH_REG09'],
      paragraphs: [
        'Under Farmer-Labor governor Floyd Olson, Minnesota passed a mortgage moratorium in 1933. A judge could postpone a foreclosure sale or give an owner more time to redeem a property after its sale. For an extension, the judge could require payments based on the property’s rental value. The state set May 1, 1935 as the latest date to which the law could extend redemption. [APH_REG09; HIST_MN_MORTGAGE_ACT]',
        'The Blaisdell family obtained more time to redeem their home in Minneapolis. They had to make court-ordered payments to the lender during the extension, generally forty dollars a month. In 1934 the U.S. Supreme Court upheld the Minnesota law as a temporary response to the emergency. The case shows how a Farmer-Labor policy made room for people to remain in their homes while leaving the underlying mortgage debt in place. [HIST_MN_BLAISDELL; HIST_MN_MORTGAGE_ACT]'
      ]
    },
    {
      profileId: 'aph-citizens-charter-association-of-dallas', after: '3',
      slug: 'from-eight-districts-to-fourteen', heading: 'From eight districts to fourteen',
      sourceIds: ['HIST_DALLAS_WILLIAMS', 'HIST_DALLAS_WARD_TIMELINE', 'HIST_DALLAS_ELECTING_COUNCIL', 'LOCAL_071'],
      paragraphs: [
        'The Citizens Charter Association dissolved in 1977, while Dallas continued using the council system that helped end its control. Eight council seats were elected in districts. The mayor and two more members still faced the whole city’s electorate. In 1988 Roy Williams and Marvin Crenshaw challenged that system. The federal court found that it diluted Black and Hispanic voting strength in violation of the Voting Rights Act. [LOCAL_071; HIST_DALLAS_WILLIAMS; HIST_DALLAS_WARD_TIMELINE]',
        'In 1991 Dallas began electing fourteen council members in separate districts. Only the mayor remained on the citywide ballot. The change settled a dispute that had started under the earlier association-backed system. Candidates for all council seats could now win by securing support in their own district. [HIST_DALLAS_WARD_TIMELINE; HIST_DALLAS_ELECTING_COUNCIL]'
      ]
    }
  ];

  const {content} = window.ATLAS_DATA;
  const sources = new Map(content.sources.map(source => [source.id, source]));
  for (const source of additions) {
    if (sources.has(source.id)) throw new Error('Duplicate profile source ' + source.id);
    sources.set(source.id, source);
    content.sources.push(source);
  }

  const profiles = new Map(window.ATLAS_COMPANION.profiles.map(profile => [profile.id, profile]));
  for (const {profileId, after, slug, heading, paragraphs, sourceIds, image} of studies) {
    const profile = profiles.get(profileId);
    const index = profile?.sections.findIndex(section => section.id === profileId + '-' + after);
    if (!profile || index < 0) throw new Error('Missing history section for ' + profileId);
    if (sourceIds.some(id => !sources.has(id) || !paragraphs.some(text => text.includes(id)))) {
      throw new Error('Unlinked profile evidence for ' + profileId);
    }
    if (image && (!sourceIds.includes(image.sourceId) || !/^\/assets\/party-history\/[a-z0-9-]+\.jpg$/.test(image.src) ||
      !image.alt || !image.caption || !image.credit || !image.rights ||
      ![image.width, image.height].every(size => Number.isInteger(size) && size > 0))) {
      throw new Error('Incomplete archival image for ' + profileId);
    }
    profile.sections.splice(index + 1, 0, {id: profileId + '-' + slug, heading, paragraphs, image, isEpisode: true});
    profile.sourceIds = [...new Set([...profile.sourceIds, ...sourceIds])];
  }

  const escape = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  function renderFigure(image) {
    if (!image) return '';
    const source = sources.get(image.sourceId);
    return `<figure class="profile-archive">
      <img src="${escape(image.src)}" width="${image.width}" height="${image.height}" alt="${escape(image.alt)}" loading="lazy" decoding="async">
      <figcaption>${escape(image.caption)} <span class="profile-archive-credit">${escape(image.credit)}. ${escape(image.rights)}
      <a href="/atlas/sources/${escape(source.id)}.html" aria-label="${escape('Image source and rights for ' + source.title)}">Image source and rights</a></span></figcaption>
    </figure>`;
  }

  window.ATLAS_PROFILE_EVIDENCE = Object.freeze({renderFigure});
})();
