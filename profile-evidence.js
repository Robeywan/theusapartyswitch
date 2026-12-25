/* Archival case studies and image records for existing directory profiles. */
(() => {
  'use strict';

  const additions = [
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
    }
  ];

  const studies = [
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
