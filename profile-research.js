/* Additional case studies keyed by the original companion profile IDs. */
(() => {
  'use strict';
  const sources = [
    {
      "id": "DIR_001A",
      "title": "The Sedition Act Trials",
      "publisher": "Federal Judicial Center",
      "kind": "Party history research",
      "url": "https://www.fjc.gov/sites/default/files/trials/seditionacts.pdf#page=7",
      "description": "Federal Judicial Center · Federalist Party — A Vermont election from jail"
    },
    {
      "id": "DIR_001B",
      "title": "Punishment and Expulsion of Members, section 1284",
      "publisher": "U.S. House of Representatives",
      "kind": "Party history research",
      "url": "https://www.govinfo.gov/content/pkg/GPO-HPREC-HINDS-V2/html/GPO-HPREC-HINDS-V2-16.htm",
      "description": "U.S. House of Representatives · Federalist Party — A Vermont election from jail"
    },
    {
      "id": "DIR_001C",
      "title": "Alien and Sedition Acts of 1798",
      "publisher": "National Archives",
      "kind": "Party history research",
      "url": "https://www.archives.gov/milestone-documents/alien-and-sedition-acts",
      "description": "National Archives · Federalist Party — A Vermont election from jail"
    },
    {
      "id": "DIR_002A",
      "title": "Tally of Electoral Votes for the 1800 Presidential Election",
      "publisher": "National Archives",
      "kind": "Party history research",
      "url": "https://www.archives.gov/legislative/features/1800-election/1800-election.html",
      "description": "National Archives · Democratic Republican Party or Jeffersonian Republicans — When running mates tied"
    },
    {
      "id": "DIR_002B",
      "title": "Presidential Election of 1800",
      "publisher": "Library of Congress",
      "kind": "Party history research",
      "url": "https://guides.loc.gov/presidential-election-1800",
      "description": "Library of Congress · Democratic Republican Party or Jeffersonian Republicans — When running mates tied"
    },
    {
      "id": "DIR_003A",
      "title": "The Bank War",
      "publisher": "Miller Center, University of Virginia",
      "kind": "Party history research",
      "url": "https://millercenter.org/the-presidency/educational-resources/bank-war",
      "description": "Miller Center, University of Virginia · National Republican Party — The gamble on an early bank vote"
    },
    {
      "id": "DIR_003B",
      "title": "King Andrew and the Bank",
      "publisher": "National Endowment for the Humanities",
      "kind": "Party history research",
      "url": "https://www.neh.gov/humanities/2008/januaryfebruary/feature/king-andrew-and-the-bank",
      "description": "National Endowment for the Humanities · National Republican Party — The gamble on an early bank vote"
    },
    {
      "id": "DIR_004A",
      "title": "John Tyler Event Timeline",
      "publisher": "American Presidency Project, UC Santa Barbara",
      "kind": "Party history research",
      "url": "https://www.presidency.ucsb.edu/documents/john-tyler-event-timeline",
      "description": "American Presidency Project, UC Santa Barbara · Whig Party — Two vetoes and a cabinet revolt"
    },
    {
      "id": "DIR_004B",
      "title": "John Tyler’s bank veto message, August 16, 1841",
      "publisher": "American Presidency Project, UC Santa Barbara",
      "kind": "Party history research",
      "url": "https://www.presidency.ucsb.edu/documents/veto-message-462",
      "description": "American Presidency Project, UC Santa Barbara · Whig Party — Two vetoes and a cabinet revolt"
    },
    {
      "id": "DIR_005A",
      "title": "New York in the Senate, 1832",
      "publisher": "U.S. Senate",
      "kind": "Party history research",
      "url": "https://www.senate.gov/states/NY/timeline.shtml",
      "description": "U.S. Senate · Democratic Party Institutional Origins — From a rejected nomination to the vice presidency"
    },
    {
      "id": "DIR_005C",
      "title": "Martin Van Buren",
      "publisher": "White House Archives",
      "kind": "Party history research",
      "url": "https://obamawhitehouse.archives.gov/1600/presidents/martinvanburen",
      "description": "White House Archives · Democratic Party Institutional Origins — From a rejected nomination to the vice presidency"
    },
    {
      "id": "DIR_006A",
      "title": "William B. Archer to Abraham Lincoln, June 21, 1856",
      "publisher": "Papers of Abraham Lincoln",
      "kind": "Party history research",
      "url": "https://papersofabrahamlincoln.org/documents/D292440",
      "description": "Papers of Abraham Lincoln · Republican Party Institutional Origins — A late start for Lincoln in Philadelphia"
    },
    {
      "id": "DIR_006B",
      "title": "Abraham Lincoln to John Van Dyke, June 27, 1856",
      "publisher": "Papers of Abraham Lincoln",
      "kind": "Party history research",
      "url": "https://papersofabrahamlincoln.org/documents/D200891",
      "description": "Papers of Abraham Lincoln · Republican Party Institutional Origins — A late start for Lincoln in Philadelphia"
    },
    {
      "id": "DIR_007A",
      "title": "Governor William A. Palmer",
      "publisher": "National Governors Association",
      "kind": "Party history research",
      "url": "https://www.nga.org/governor/william-a-palmer/",
      "description": "National Governors Association · Anti Masonic Party — Vermont’s legislature chooses a governor"
    },
    {
      "id": "DIR_007B",
      "title": "Vermont gubernatorial election of September 1, 1835",
      "publisher": "Vermont Secretary of State",
      "kind": "Party history research",
      "url": "https://electionarchive.vermont.gov/contest/82860",
      "description": "Vermont Secretary of State · Anti Masonic Party — Vermont’s legislature chooses a governor"
    },
    {
      "id": "DIR_008A",
      "title": "South Carolina Ordinance of Nullification, November 24, 1832",
      "publisher": "San Diego State University",
      "kind": "Party history research",
      "url": "https://loveman.sdsu.edu/docs/1832SouthCarolinaOrdinanceofNullification.pdf#page=2",
      "description": "San Diego State University · Nullifier Party and South Carolina Nullification Movement — A loyalty test in the jury box"
    },
    {
      "id": "DIR_008B",
      "title": "Andrew Jackson’s message on nullification, January 16, 1833",
      "publisher": "Avalon Project, Yale Law School",
      "kind": "Party history research",
      "url": "https://avalon.law.yale.edu/19th_century/ajack001.asp",
      "description": "Avalon Project, Yale Law School · Nullifier Party and South Carolina Nullification Movement — A loyalty test in the jury box"
    },
    {
      "id": "DIR_009A",
      "title": "Liberty Party platform adopted at Buffalo in 1843",
      "publisher": "Wikisource, Conspectus of the History of Political Parties",
      "kind": "Party history research",
      "url": "https://en.wikisource.org/wiki/Conspectus_of_the_History_of_Political_Parties_and_the_Federal_Government/1843_Liberty_Party_Platform",
      "description": "Wikisource, Conspectus of the History of Political Parties · Liberty Party — Abolitionists debate the oath of office"
    },
    {
      "id": "DIR_009B",
      "title": "James G. Birney and the Liberty Party",
      "publisher": "Civil War Encyclopedia",
      "kind": "Party history research",
      "url": "https://www.civilwarencyclopedia.org/liberty-party-ab",
      "description": "Civil War Encyclopedia · Liberty Party — Abolitionists debate the oath of office"
    },
    {
      "id": "DIR_010A",
      "title": "Charles Sumner and the Free Soil Party",
      "publisher": "House Divided, Dickinson College",
      "kind": "Party history research",
      "url": "https://hd.housedivided.dickinson.edu/node/18442",
      "description": "House Divided, Dickinson College · Free Soil Party — A petition reaches the Senate"
    },
    {
      "id": "DIR_010B",
      "title": "Charles Sumner’s speech on repeal of the Fugitive Slave Bill, August 26, 1852",
      "publisher": "Wikisource",
      "kind": "Party history research",
      "url": "https://en.wikisource.org/wiki/Freedom_National%3B_Slavery_Sectional",
      "description": "Wikisource · Free Soil Party — A petition reaches the Senate"
    },
    {
      "id": "DIR_011A",
      "title": "Henry Joseph Gardner, 1818–1892",
      "publisher": "Dorchester Athenaeum",
      "kind": "Party history research",
      "url": "https://www.dorchesteratheneum.org/project/henry-joseph-gardner-1818-1892/",
      "description": "Dorchester Athenaeum · American Party or Know Nothings — A sweep in Massachusetts"
    },
    {
      "id": "DIR_011B",
      "title": "Governor Henry Joseph Gardner",
      "publisher": "National Governors Association",
      "kind": "Party history research",
      "url": "https://www.nga.org/governor/henry-joseph-gardner/",
      "description": "National Governors Association · American Party or Know Nothings — A sweep in Massachusetts"
    },
    {
      "id": "DIR_012A",
      "title": "Atlas of the Historical Geography of the United States, presidential elections",
      "publisher": "University of Richmond",
      "kind": "Party history research",
      "url": "https://dsl.richmond.edu/historicalatlas/114/c",
      "description": "University of Richmond · Constitutional Union Party — Ten places on a New York ticket"
    },
    {
      "id": "DIR_013A",
      "title": "Phyllis Mentzell Ryder, Critical Literacy Subverted",
      "publisher": "ERIC, Institute of Education Sciences",
      "kind": "Party history research",
      "url": "https://files.eric.ed.gov/fulltext/ED386693.pdf#page=3",
      "description": "ERIC, Institute of Education Sciences · Workingmen s Parties of the 1820s and 1830s — Should children live at school?"
    },
    {
      "id": "DIR_013B",
      "title": "Arthur G. Wirth on workingmen’s educational demands",
      "publisher": "ERIC, Institute of Education Sciences",
      "kind": "Party history research",
      "url": "https://files.eric.ed.gov/fulltext/ED051002.pdf#page=68",
      "description": "ERIC, Institute of Education Sciences · Workingmen s Parties of the 1820s and 1830s — Should children live at school?"
    },
    {
      "id": "DIR_014A",
      "title": "Flour Riot of 1837",
      "publisher": "CultureNOW, Museum Without Walls",
      "kind": "Party history research",
      "url": "https://culturenow.org/site/flour-riot-of-1837",
      "description": "CultureNOW, Museum Without Walls · Equal Rights Party or Locofocos — The price of flour in New York"
    },
    {
      "id": "DIR_014B",
      "title": "Michele H. Bogart, Public Space and Public Memory in New York’s City Hall Park",
      "publisher": "Journal of Urban History",
      "kind": "Party history research",
      "url": "https://www.nypap.org/wp-content/uploads/2024/11/Public-Space-and-Public-Memory-in-New-Yorks-City-Hall-Park.pdf#page=29",
      "description": "Journal of Urban History · Equal Rights Party or Locofocos — The price of flour in New York"
    },
    {
      "id": "DIR_015A",
      "title": "The Third Constitution of New York, 1846, Article I",
      "publisher": "Historical Society of the New York Courts",
      "kind": "Party history research",
      "url": "https://history.nycourts.gov/wp-content/uploads/2019/01/Publications_1846-NY-Constitution-compressed.pdf#page=2",
      "description": "Historical Society of the New York Courts · Anti Rent Political Movement and Electoral Organizations — A twelve-year limit on farm leases"
    },
    {
      "id": "DIR_016A",
      "title": "Lincoln’s Blind Memorandum",
      "publisher": "Library of Congress",
      "kind": "Party history research",
      "url": "https://guides.loc.gov/manuscript-resources-for-teachers/blind-memo",
      "description": "Library of Congress · National Union Ticket and Coalition of 1864 — Lincoln’s sealed election pledge"
    },
    {
      "id": "DIR_016B",
      "title": "Lincoln, Grant, and the 1864 Election",
      "publisher": "National Park Service",
      "kind": "Party history research",
      "url": "https://www.nps.gov/features/liho/1864/50.htm",
      "description": "National Park Service · National Union Ticket and Coalition of 1864 — Lincoln’s sealed election pledge"
    },
    {
      "id": "DIR_017A",
      "title": "John C. Frémont’s letter of withdrawal, September 21, 1864",
      "publisher": "House Divided, Dickinson College",
      "kind": "Party history research",
      "url": "https://hd.housedivided.dickinson.edu/node/42767",
      "description": "House Divided, Dickinson College · Radical Democracy Party of 1864 — Frémont explains his withdrawal"
    },
    {
      "id": "DIR_017B",
      "title": "Democratic Party platform adopted at Chicago in 1864",
      "publisher": "American Presidency Project, UC Santa Barbara",
      "kind": "Party history research",
      "url": "https://www.presidency.ucsb.edu/documents/1864-democratic-party-platform",
      "description": "American Presidency Project, UC Santa Barbara · Radical Democracy Party of 1864 — Frémont explains his withdrawal"
    },
    {
      "id": "DIR_017C",
      "title": "The People’s Candidate, Lincoln’s Presidential Elections",
      "publisher": "University of Illinois Urbana-Champaign",
      "kind": "Party history research",
      "url": "https://publish.illinois.edu/ihlc-blog/exhibits/lincolns-elections/",
      "description": "University of Illinois Urbana-Champaign · Radical Democracy Party of 1864 — Frémont explains his withdrawal"
    },
    {
      "id": "DIR_018A",
      "title": "Maryland’s presidential elections, 1872 returns and proceedings",
      "publisher": "Maryland State Board of Elections",
      "kind": "Party history research",
      "url": "https://www.elections.maryland.gov/elections/documents/Presidential%20Elections%201796%20to%202016_final.pdf#page=68",
      "description": "Maryland State Board of Elections · Liberal Republican Party — Maryland’s electors choose a substitute"
    },
    {
      "id": "DIR_018B",
      "title": "Presidential Electors in Maryland, historical list",
      "publisher": "Maryland State Archives",
      "kind": "Party history research",
      "url": "https://www.msa.maryland.gov/msa/speccol/sc2600/sc2685/html/electors.html",
      "description": "Maryland State Archives · Liberal Republican Party — Maryland’s electors choose a substitute"
    },
    {
      "id": "DIR_019A",
      "title": "Governor Harris Merrill Plaisted",
      "publisher": "National Governors Association",
      "kind": "Party history research",
      "url": "https://www.nga.org/governor/harris-merrill-plaisted/",
      "description": "National Governors Association · Greenback Independent and Greenback Labor Party — Maine’s Greenback governor"
    },
    {
      "id": "DIR_019B",
      "title": "Former governors of Maine",
      "publisher": "National Governors Association",
      "kind": "Party history research",
      "url": "https://www.nga.org/former-governors/maine/",
      "description": "National Governors Association · Greenback Independent and Greenback Labor Party — Maine’s Greenback governor"
    },
    {
      "id": "DIR_019C",
      "title": "Maine’s 1880 vote recalled, September 11, 1884",
      "publisher": "Ann Arbor District Library, Ann Arbor Register",
      "kind": "Party history research",
      "url": "https://aadl.org/files/documents/pdf/aa_register/aa_register_18840911.pdf#page=6",
      "description": "Ann Arbor District Library, Ann Arbor Register · Greenback Independent and Greenback Labor Party — Maine’s Greenback governor"
    },
    {
      "id": "DIR_020A",
      "title": "Alexander K. McClure, Our Presidents and How We Make Them",
      "publisher": "Project Gutenberg",
      "kind": "Party history research",
      "url": "https://www.gutenberg.org/files/75024/75024-h/75024-h.htm",
      "description": "Project Gutenberg · Anti Monopoly Party — A convention leaves second place open"
    },
    {
      "id": "DIR_020B",
      "title": "Benjamin Butler’s letter of acceptance, Chatsworth Plaindealer, May 30, 1884",
      "publisher": "Chatsworth Area Public Library",
      "kind": "Party history research",
      "url": "https://www.chatswortharealibraryil.org/files/b6c0f997b/1884-05-30.pdf#page=2",
      "description": "Chatsworth Area Public Library · Anti Monopoly Party — A convention leaves second place open"
    },
    {
      "id": "DIR_021A",
      "title": "Legislative War",
      "publisher": "Kansas Historical Society",
      "kind": "Party history research",
      "url": "https://www.kansashistory.gov/kansapedia/legislative-war/12174",
      "description": "Kansas Historical Society · Peoples Party or Populist Party — A sledgehammer at the Kansas Statehouse"
    },
    {
      "id": "DIR_021B",
      "title": "Legislative War Artifacts",
      "publisher": "Kansas Historical Society",
      "kind": "Party history research",
      "url": "https://www.kansashistory.gov/kansapedia/legislative-war-artifacts/10324",
      "description": "Kansas Historical Society · Peoples Party or Populist Party — A sledgehammer at the Kansas Statehouse"
    },
    {
      "id": "DIR_022A",
      "title": "Charles M. Norwood",
      "publisher": "Encyclopedia of Arkansas",
      "kind": "Party history research",
      "url": "https://encyclopediaofarkansas.net/entries/charles-m-norwood-5692/",
      "description": "Encyclopedia of Arkansas · Union Labor Party — An Arkansas coalition tested at the polls"
    },
    {
      "id": "DIR_022B",
      "title": "Agricultural Wheel",
      "publisher": "Encyclopedia of Arkansas",
      "kind": "Party history research",
      "url": "https://encyclopediaofarkansas.net/entries/Agricultural-Wheel-2091/",
      "description": "Encyclopedia of Arkansas · Union Labor Party — An Arkansas coalition tested at the polls"
    },
    {
      "id": "DIR_023A",
      "title": "Father Edward McGlynn and the Dr. McGlynn Monument Association",
      "publisher": "Henry George School of Social Science",
      "kind": "Party history research",
      "url": "https://hgarchives.org/historical-collections-2/father-edward-mcglynn-and-the-dr-mcglynn-monument-association/",
      "description": "Henry George School of Social Science · United Labor Party and the Henry George coalition — A parish rallies behind Henry George’s ally"
    },
    {
      "id": "DIR_023B",
      "title": "Edward McGlynn on Henry George, 1886",
      "publisher": "Cooperative Individualism",
      "kind": "Party history research",
      "url": "https://www.cooperative-individualism.org/mcglynn-edward_henry-george-1886.htm",
      "description": "Cooperative Individualism · United Labor Party and the Henry George coalition — A parish rallies behind Henry George’s ally"
    },
    {
      "id": "DIR_024A",
      "title": "Belva Lockwood, How I Ran for the Presidency",
      "publisher": "The Green Bag",
      "kind": "Party history research",
      "url": "https://www.greenbag.org/v23n2/v23n1_from_the_bag_%20lockwood.pdf#page=3",
      "description": "The Green Bag · Equal Rights and National Equal Rights presidential tickets — A newspaper letter becomes a nomination"
    },
    {
      "id": "DIR_024B",
      "title": "Belva Lockwood",
      "publisher": "Federal Judicial Center",
      "kind": "Party history research",
      "url": "https://www.fjc.gov/history/spotlight-judicial-history/belva-lockwood",
      "description": "Federal Judicial Center · Equal Rights and National Equal Rights presidential tickets — A newspaper letter becomes a nomination"
    },
    {
      "id": "DIR_025A",
      "title": "John Edward Jones",
      "publisher": "Carson City, Nevada",
      "kind": "Party history research",
      "url": "https://www.carsoncity.gov/government/departments-g-z/parks-recreation-open-space/cemeteries/lone-mountain-cemetery/politicians-buried-in-lone-mountain-cemetery/john-edward-jones",
      "description": "Carson City, Nevada · Silver Party and Silver Democrats of Nevada — Two Silver governors from Eureka"
    },
    {
      "id": "DIR_025B",
      "title": "Governor Reinhold Sadler",
      "publisher": "National Governors Association",
      "kind": "Party history research",
      "url": "https://www.nga.org/governor/reinhold-sadler/",
      "description": "National Governors Association · Silver Party and Silver Democrats of Nevada — Two Silver governors from Eureka"
    },
    {
      "id": "DIR_026A",
      "title": "Bryan’s reply to the National Silver notification committee, September 8, 1896",
      "publisher": "University of Nebraska–Lincoln",
      "kind": "Party history research",
      "url": "https://railroads.unl.edu/student_projects/nsanderson/speeches/Trip2/Sept8_Lincoln%2CNE2.html",
      "description": "University of Nebraska–Lincoln · National Silver Party — Two silver clubs meet Bryan’s train"
    },
    {
      "id": "DIR_026B",
      "title": "Bryan returns to Lincoln, The Dalles Weekly Chronicle, September 12, 1896",
      "publisher": "Historic Oregon Newspapers, University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/2003260222/1896-09-12/ed-1/seq-1/",
      "description": "Historic Oregon Newspapers, University of Oregon · National Silver Party — Two silver clubs meet Bryan’s train"
    },
    {
      "id": "DIR_027A",
      "title": "The Republican walkout, Daily Morning Astorian, June 19, 1896",
      "publisher": "Historic Oregon Newspapers, University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn96061150/1896-06-19/ed-1/seq-1.pdf#page=1",
      "description": "Historic Oregon Newspapers, University of Oregon · Silver Republican Party and movement — The brief push for a Teller ticket"
    },
    {
      "id": "DIR_027B",
      "title": "Silver Men Confer, The Dalles Weekly Chronicle, June 24, 1896",
      "publisher": "Historic Oregon Newspapers, University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/2003260222/1896-06-24/ed-1/seq-1/",
      "description": "Historic Oregon Newspapers, University of Oregon · Silver Republican Party and movement — The brief push for a Teller ticket"
    },
    {
      "id": "DIR_028A",
      "title": "Indianapolis Convention, Oregon City Enterprise, September 4, 1896",
      "publisher": "Historic Oregon Newspapers, University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn00063700/1896-09-04/ed-1/seq-6.pdf#page=1",
      "description": "Historic Oregon Newspapers, University of Oregon · National Democratic Party or Gold Democrats — A cabinet member declares for Palmer"
    },
    {
      "id": "DIR_028B",
      "title": "Secretary Lamont’s telegram, The Dalles Daily Chronicle, September 11, 1896",
      "publisher": "Historic Oregon Newspapers, University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn85042448/1896-09-11/ed-1/seq-1/",
      "description": "Historic Oregon Newspapers, University of Oregon · National Democratic Party or Gold Democrats — A cabinet member declares for Palmer"
    },
    {
      "id": "DIR_028C",
      "title": "Palmer and Buckner, Hood River Glacier, September 11, 1896",
      "publisher": "Historic Oregon Newspapers, University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn97071110/1896-09-11/ed-1/seq-4.pdf#page=1",
      "description": "Historic Oregon Newspapers, University of Oregon · National Democratic Party or Gold Democrats — A cabinet member declares for Palmer"
    },
    {
      "id": "DIR_029A",
      "title": "Charles Hiram Randall",
      "publisher": "History, Art & Archives, U.S. House of Representatives",
      "kind": "Party history research",
      "url": "https://history.house.gov/People/Detail/20120/",
      "description": "History, Art & Archives, U.S. House of Representatives · Prohibition Party — One congressman, four nominations"
    },
    {
      "id": "DIR_029B",
      "title": "Congressional Directory, January 1917, California delegation",
      "publisher": "U.S. Government Publishing Office",
      "kind": "Party history research",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1917-01-01/pdf/CDIR-1917-01-01.pdf#page=31",
      "description": "U.S. Government Publishing Office · Prohibition Party — One congressman, four nominations"
    },
    {
      "id": "DIR_030A",
      "title": "Chicago convention report, Morning Astorian, July 29, 1908",
      "publisher": "Historic Oregon Newspapers, University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn85042400/1908-07-29/ed-1/seq-1/",
      "description": "Historic Oregon Newspapers, University of Oregon · Independence Party and Hearsts Independence League — A challenge from the convention floor"
    },
    {
      "id": "DIR_030B",
      "title": "Hisgen and Graves, The People, August 6, 1908",
      "publisher": "University of South Carolina Libraries",
      "kind": "Party history research",
      "url": "https://historicnewspapers.sc.edu/lccn/sn92065554/1908-08-06/ed-1/seq-1/",
      "description": "University of South Carolina Libraries · Independence Party and Hearsts Independence League — A challenge from the convention floor"
    },
    {
      "id": "DIR_031A",
      "title": "Jane Addams, Nominating Speech for Theodore Roosevelt, August 7, 1912",
      "publisher": "Jane Addams Digital Edition, Ramapo College",
      "kind": "Party history research",
      "url": "https://digital.janeaddams.ramapo.edu/items/show/9187",
      "description": "Jane Addams Digital Edition, Ramapo College · Progressive Party of 1912 or Bull Moose Party — Jane Addams speaks for herself"
    },
    {
      "id": "DIR_031B",
      "title": "Jane Addams, Why I Seconded Roosevelt’s Nomination, August 17, 1912",
      "publisher": "Jane Addams Digital Edition, Ramapo College",
      "kind": "Party history research",
      "url": "https://digital.janeaddams.ramapo.edu/items/show/8300",
      "description": "Jane Addams Digital Edition, Ramapo College · Progressive Party of 1912 or Bull Moose Party — Jane Addams speaks for herself"
    },
    {
      "id": "DIR_032A",
      "title": "Conference for Progressive Political Action",
      "publisher": "Encyclopedia of Cleveland History, Case Western Reserve University",
      "kind": "Party history research",
      "url": "https://case.edu/ech/articles/c/conference-progressive-political-action-cppa",
      "description": "Encyclopedia of Cleveland History, Case Western Reserve University · Progressive Party and La Follette campaign of 1924 — Two conventions in Cleveland"
    },
    {
      "id": "DIR_032B",
      "title": "Socialist Convention of 1924",
      "publisher": "Encyclopedia of Cleveland History, Case Western Reserve University",
      "kind": "Party history research",
      "url": "https://case.edu/ech/articles/s/socialist-convention",
      "description": "Encyclopedia of Cleveland History, Case Western Reserve University · Progressive Party and La Follette campaign of 1924 — Two conventions in Cleveland"
    },
    {
      "id": "DIR_033A",
      "title": "Chicago merger vote, Daily Capital Journal, March 7, 1918",
      "publisher": "Historic Oregon Newspapers, University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn99063957/1918-03-07/ed-1/seq-1/ocr/",
      "description": "Historic Oregon Newspapers, University of Oregon · National Party of 1917 1919 — An eight-state compromise in Chicago"
    },
    {
      "id": "DIR_033B",
      "title": "National Party convention report, Medford Mail Tribune, March 9, 1918",
      "publisher": "Historic Oregon Newspapers, University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn97071090/1918-03-09/ed-1/seq-5/ocr/",
      "description": "Historic Oregon Newspapers, University of Oregon · National Party of 1917 1919 — An eight-state compromise in Chicago"
    },
    {
      "id": "DIR_034A",
      "title": "Democracy Limited, the Prison Special",
      "publisher": "National Park Service",
      "kind": "Party history research",
      "url": "https://www.nps.gov/articles/democracy-limited-the-prison-special.htm",
      "description": "National Park Service · National Woman s Party — The Prison Special takes to the rails"
    },
    {
      "id": "DIR_034B",
      "title": "Detailed Chronology of the National Woman’s Party",
      "publisher": "Library of Congress, hosted by the University of Washington",
      "kind": "Party history research",
      "url": "https://depts.washington.edu/moves/images/nwp/detchron.pdf#page=20",
      "description": "Library of Congress, hosted by the University of Washington · National Woman s Party — The Prison Special takes to the rails"
    },
    {
      "id": "DIR_035A",
      "title": "Alfred William Harris",
      "publisher": "Library of Virginia",
      "kind": "Party history research",
      "url": "https://www.lva.virginia.gov/collections/dvb/bio/harris-alfred-william",
      "description": "Library of Virginia · Readjuster Party of Virginia — A college charter for Black Virginians"
    },
    {
      "id": "DIR_035B",
      "title": "Virginia Normal and Collegiate Institute, 1882 charter",
      "publisher": "Virginia State University Special Collections and University Archives",
      "kind": "Party history research",
      "url": "https://libguides.vsu.edu/c.php?g=427088&p=6200411",
      "description": "Virginia State University Special Collections and University Archives · Readjuster Party of Virginia — A college charter for Black Virginians"
    },
    {
      "id": "DIR_036A",
      "title": "Military Rule Election Records, 1867 and 1869",
      "publisher": "Library of Virginia",
      "kind": "Party history research",
      "url": "https://search.arvasarchive.org/catalog/vi_vi04851",
      "description": "Library of Virginia · Conservative Party of Virginia — Two separate votes on former Confederates"
    },
    {
      "id": "DIR_036B",
      "title": "Gilbert Carlton Walker",
      "publisher": "Encyclopedia Virginia",
      "kind": "Party history research",
      "url": "https://encyclopediavirginia.org/entries/gilbert-carlton-walker-august-1-1832-may-11-1885/",
      "description": "Encyclopedia Virginia · Conservative Party of Virginia — Two separate votes on former Confederates"
    },
    {
      "id": "DIR_037A",
      "title": "Hiram Revels, first African American senator",
      "publisher": "U.S. Senate",
      "kind": "Party history research",
      "url": "https://www.senate.gov/artandhistory/senate-stories/First-African-American-Senator.htm",
      "description": "U.S. Senate · Southern Unionists and Reconstruction Republican Organizations — From Natchez to the U.S. Senate"
    },
    {
      "id": "DIR_037B",
      "title": "Hiram Rhodes Revels",
      "publisher": "History, Art & Archives, U.S. House of Representatives",
      "kind": "Party history research",
      "url": "https://history.house.gov/PEOPLE/LISTING/R/REVELS%2C-HIRAM-RHODES-%28R000166%29/",
      "description": "History, Art & Archives, U.S. House of Representatives · Southern Unionists and Reconstruction Republican Organizations — From Natchez to the U.S. Senate"
    },
    {
      "id": "DIR_038A",
      "title": "George H. White, historical marker E-116",
      "publisher": "North Carolina Department of Natural and Cultural Resources",
      "kind": "Party history research",
      "url": "https://www.dncr.nc.gov/blog/2023/12/13/george-h-white-1852-1918-e-116",
      "description": "North Carolina Department of Natural and Cultural Resources · Populist Republican Fusion in North Carolina — A seat in the Second District"
    },
    {
      "id": "DIR_038B",
      "title": "Toward a “Temporary Farewell”",
      "publisher": "History, Art & Archives, U.S. House of Representatives",
      "kind": "Party history research",
      "url": "https://history.house.gov/Exhibitions-and-Publications/BAIC/Historical-Essays/Fifteenth-Amendment/Temporary-Farewell/",
      "description": "History, Art & Archives, U.S. House of Representatives · Populist Republican Fusion in North Carolina — A seat in the Second District"
    },
    {
      "id": "DIR_038C",
      "title": "George Henry White",
      "publisher": "NCpedia",
      "kind": "Party history research",
      "url": "https://www.ncpedia.org/biography/white-george-henry",
      "description": "NCpedia · Populist Republican Fusion in North Carolina — A seat in the Second District"
    },
    {
      "id": "DIR_039A",
      "title": "Minneapolis Teamsters’ Strike, 1934",
      "publisher": "Minnesota Historical Society",
      "kind": "Party history research",
      "url": "https://www.mnhs.org/mnopedia/search/index/event/minneapolis-teamsters-strike-1934",
      "description": "Minnesota Historical Society · Minnesota Farmer Labor Party — Who could drive a truck in Minneapolis?"
    },
    {
      "id": "DIR_039B",
      "title": "Iric Nathanson on the Minneapolis truckers’ strike",
      "publisher": "University of Minnesota",
      "kind": "Party history research",
      "url": "https://minneapolis1934.umn.edu/learn-more-about-strikes/essay-iric-nathanson",
      "description": "University of Minnesota · Minnesota Farmer Labor Party — Who could drive a truck in Minneapolis?"
    },
    {
      "id": "DIR_040A",
      "title": "The Birth of the Bank",
      "publisher": "Bank of North Dakota",
      "kind": "Party history research",
      "url": "https://thebndstory.nd.gov/the-early-years/the-birth-of-the-bank/",
      "description": "Bank of North Dakota · Nonpartisan League and North Dakota Democratic NPL — Where the public money went"
    },
    {
      "id": "DIR_040B",
      "title": "1976 annual report, historical account of the bank",
      "publisher": "Bank of North Dakota",
      "kind": "Party history research",
      "url": "https://bnd.nd.gov/pdf/1976_bnd_annual_report.pdf#page=38",
      "description": "Bank of North Dakota · Nonpartisan League and North Dakota Democratic NPL — Where the public money went"
    },
    {
      "id": "DIR_040C",
      "title": "State agency records of the Bank of North Dakota",
      "publisher": "State Historical Society of North Dakota",
      "kind": "Party history research",
      "url": "https://www.history.nd.gov/archives/stateagencies/bankofND.html",
      "description": "State Historical Society of North Dakota · Nonpartisan League and North Dakota Democratic NPL — Where the public money went"
    },
    {
      "id": "DIR_041A",
      "title": "Violations of Free Speech and Rights of Labor, Senate Report 46, part 3",
      "publisher": "U.S. Senate",
      "kind": "Party history research",
      "url": "https://www.govinfo.gov/content/pkg/SERIALSET-10231_00_00-002-0046-0003/pdf/SERIALSET-10231_00_00-002-0046-0003.pdf#page=7",
      "description": "U.S. Senate · Progressive Party of Wisconsin — La Follette investigates labor spying"
    },
    {
      "id": "DIR_041B",
      "title": "La Follette Civil Liberties Committee",
      "publisher": "Encyclopedia of the Great Depression",
      "kind": "Party history research",
      "url": "https://www.encyclopedia.com/economics/encyclopedias-almanacs-transcripts-and-maps/la-follette-civil-liberties-committee",
      "description": "Encyclopedia of the Great Depression · Progressive Party of Wisconsin — La Follette investigates labor spying"
    },
    {
      "id": "DIR_042A",
      "title": "Progressive members of the Vermont House",
      "publisher": "Vermont Progressive Party",
      "kind": "Party history research",
      "url": "https://new.progressiveparty.org/files/documents/LegacyProgTimelineState.pdf#page=1",
      "description": "Vermont Progressive Party · Vermont Progressive Party — Burlington’s delegation in Montpelier"
    },
    {
      "id": "DIR_042B",
      "title": "Vermont House membership by party since 1965",
      "publisher": "Vermont General Assembly",
      "kind": "Party history research",
      "url": "https://legislature.vermont.gov/assets/Clerk-of-the-House-Documents/Historical/Statistical-Documents/2024-House-Membership-by-Party.pdf#page=1",
      "description": "Vermont General Assembly · Vermont Progressive Party — Burlington’s delegation in Montpelier"
    },
    {
      "id": "DIR_043A",
      "title": "Representative Vito Marcantonio of New York",
      "publisher": "History, Art & Archives, U.S. House of Representatives",
      "kind": "Party history research",
      "url": "https://history.house.gov/Historical-Highlights/1901-1950/Representative-Vito-Marcantonio-of-New-York/",
      "description": "History, Art & Archives, U.S. House of Representatives · American Labor Party of New York — Two ballot lines in East Harlem"
    },
    {
      "id": "DIR_043B",
      "title": "Vito Marcantonio papers",
      "publisher": "New York Public Library",
      "kind": "Party history research",
      "url": "https://archives.nypl.org/mss/1871",
      "description": "New York Public Library · American Labor Party of New York — Two ballot lines in East Harlem"
    },
    {
      "id": "DIR_044A",
      "title": "Around City Hall, September 1969",
      "publisher": "The New Yorker",
      "kind": "Party history research",
      "url": "https://www.newyorker.com/magazine/1969/09/13/around-city-hall",
      "description": "The New Yorker · Liberal Party of New York — A mayor loses his primary and keeps his office"
    },
    {
      "id": "DIR_044B",
      "title": "The Conversion of John Lindsay",
      "publisher": "Time",
      "kind": "Party history research",
      "url": "https://content.time.com/time/subscriber/article/0%2C33009%2C877241-2%2C00.html",
      "description": "Time · Liberal Party of New York — A mayor loses his primary and keeps his office"
    },
    {
      "id": "DIR_044C",
      "title": "Elections 1969, The Moderates Have It",
      "publisher": "Time",
      "kind": "Party history research",
      "url": "https://content.time.com/time/subscriber/article/0%2C33009%2C840349-1%2C00.html",
      "description": "Time · Liberal Party of New York — A mayor loses his primary and keeps his office"
    },
    {
      "id": "DIR_045A",
      "title": "Statistics of the Congressional Election of November 3, 1970",
      "publisher": "Clerk of the U.S. House of Representatives",
      "kind": "Party history research",
      "url": "https://clerk.house.gov/member_info/electioninfo/1970election.pdf#page=23",
      "description": "Clerk of the U.S. House of Representatives · Conservative Party of New York State — Counting James Buckley’s votes"
    },
    {
      "id": "DIR_045B",
      "title": "Buckley Takes N.Y. Senate Seat",
      "publisher": "The Harvard Crimson",
      "kind": "Party history research",
      "url": "https://www.thecrimson.com/article/1970/11/4/buckley-takes-ny-senate-seat-goldberg/",
      "description": "The Harvard Crimson · Conservative Party of New York State — Counting James Buckley’s votes"
    },
    {
      "id": "DIR_046A",
      "title": "2001 general election, statement and return for mayor",
      "publisher": "New York City Board of Elections",
      "kind": "Party history research",
      "url": "https://vote.nyc/sites/default/files/downloads/pdf/results/2001/generalelection/general2001.pdf#page=1",
      "description": "New York City Board of Elections · Independence Party of New York — Two ways to vote for Michael Bloomberg"
    },
    {
      "id": "DIR_046B",
      "title": "The Impact of High-Spending Non-Participants on the Campaign Finance Program",
      "publisher": "New York City Campaign Finance Board",
      "kind": "Party history research",
      "url": "https://www.nyccfb.info/PDF/news_media/reports/issue_report_2006_high-spending_non-participants.pdf#page=13",
      "description": "New York City Campaign Finance Board · Independence Party of New York — Two ways to vote for Michael Bloomberg"
    },
    {
      "id": "DIR_047A",
      "title": "2010 general election results for governor and lieutenant governor",
      "publisher": "Minnesota Secretary of State",
      "kind": "Party history research",
      "url": "https://www.sos.mn.gov/elections-voting/election-results/2010/2010-general-election-results/",
      "description": "Minnesota Secretary of State · Independence Reform Independence Alliance Party of Minnesota — A third ticket in a close race"
    },
    {
      "id": "DIR_047B",
      "title": "Governor, 2010",
      "publisher": "Minnesota Historical Election Archive, University of Minnesota",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/election/2320101099920600/",
      "description": "Minnesota Historical Election Archive, University of Minnesota · Independence Reform Independence Alliance Party of Minnesota — A third ticket in a close race"
    },
    {
      "id": "DIR_048A",
      "title": "Alaskan Independence Party v. Alaska, opinion",
      "publisher": "U.S. Court of Appeals for the Ninth Circuit",
      "kind": "Party history research",
      "url": "https://cdn.ca9.uscourts.gov/datastore/opinions/2008/10/06/0735186.pdf#page=3",
      "description": "U.S. Court of Appeals for the Ninth Circuit · Alaskan Independence Party — Who could choose a party nominee?"
    },
    {
      "id": "DIR_048B",
      "title": "Alaska’s primary election history",
      "publisher": "Alaska Division of Elections",
      "kind": "Party history research",
      "url": "https://www.elections.alaska.gov/research/primary-election-history/",
      "description": "Alaska Division of Elections · Alaskan Independence Party — Who could choose a party nominee?"
    },
    {
      "id": "DIR_049A",
      "title": "Ranked-choice voting in Ann Arbor, the mayoral election of 1975",
      "publisher": "FairVote, via ProGov21",
      "kind": "Party history research",
      "url": "https://www.progov21.org/Download/Document/9E9F43#page=8",
      "description": "FairVote, via ProGov21 · Human Rights Party of Michigan especially Ann Arbor — Carol Ernst and the second choices"
    },
    {
      "id": "DIR_049B",
      "title": "Stephenson v. Ann Arbor Board of Canvassers",
      "publisher": "Washtenaw County Circuit Court, via Ohio State University",
      "kind": "Party history research",
      "url": "https://law.osu.edu/electionlaw/litigation/documents/Baber181.pdf#page=10",
      "description": "Washtenaw County Circuit Court, via Ohio State University · Human Rights Party of Michigan especially Ann Arbor — Carol Ernst and the second choices"
    },
    {
      "id": "DIR_050A",
      "title": "Hinds’ Precedents, volume 1, chapter 15, the Utah delegate contest",
      "publisher": "U.S. House of Representatives",
      "kind": "Party history research",
      "url": "https://www.govinfo.gov/content/pkg/GPO-HPREC-HINDS-V1/html/GPO-HPREC-HINDS-V1-16.htm",
      "description": "U.S. House of Representatives · People s Party of Utah Territory — A landslide and an empty seat"
    },
    {
      "id": "DIR_050B",
      "title": "Congressional Record, April 19, 1882, page 3075",
      "publisher": "U.S. Congress",
      "kind": "Party history research",
      "url": "https://www.govinfo.gov/content/pkg/GPO-CRECB-1882-pt4-v13/pdf/GPO-CRECB-1882-pt4-v13-2.pdf#page=50",
      "description": "U.S. Congress · People s Party of Utah Territory — A landslide and an empty seat"
    },
    {
      "id": "DIR_051A",
      "title": "The American and Liberal Anti-Mormon Parties",
      "publisher": "Mapping Salt Lake City",
      "kind": "Party history research",
      "url": "https://www.mappingslc.org/this-was-here/item/117-the-american-and-liberal-anti-mormon-parties",
      "description": "Mapping Salt Lake City · Liberal Party of Utah Territory — The Salt Lake City breakthrough"
    },
    {
      "id": "DIR_051B",
      "title": "Wilford Woodruff and the Manifesto of 1890",
      "publisher": "Religious Studies Center, Brigham Young University",
      "kind": "Party history research",
      "url": "https://rsc.byu.edu/voice-lord/odyssey-latter-day-prophet-wilford-woodruff-manifesto-1890",
      "description": "Religious Studies Center, Brigham Young University · Liberal Party of Utah Territory — The Salt Lake City breakthrough"
    },
    {
      "id": "DIR_051C",
      "title": "George Montgomery Scott in History of Utah",
      "publisher": "Utah USGenWeb",
      "kind": "Party history research",
      "url": "https://usgenwebsites.org/UTBiosproject/History_of_Utah_Biographical.pdf#page=340",
      "description": "Utah USGenWeb · Liberal Party of Utah Territory — The Salt Lake City breakthrough"
    },
    {
      "id": "DIR_052A",
      "title": "National Executive Committee annual report, 1891",
      "publisher": "Socialist Labor Party · Marxists Internet Archive",
      "kind": "Party history research",
      "url": "https://www.marxists.org/history/usa/parties/slp/1891/1218-necslp-annualreport.pdf#page=1",
      "description": "Socialist Labor Party · Marxists Internet Archive · Socialist Labor Party — Two papers called The People"
    },
    {
      "id": "DIR_052B",
      "title": "The People, 1891–2008",
      "publisher": "Marxists Internet Archive",
      "kind": "Party history research",
      "url": "https://www.marxists.org/history/usa/pubs/the-people-slp/",
      "description": "Marxists Internet Archive · Socialist Labor Party — Two papers called The People"
    },
    {
      "id": "DIR_053A",
      "title": "Milwaukee Socialism and the Emil Seidel papers",
      "publisher": "University of Wisconsin–Milwaukee Libraries",
      "kind": "Party history research",
      "url": "https://uwm.edu/lib-collections/mke-socialism/",
      "description": "University of Wisconsin–Milwaukee Libraries · Socialist Party of America — From Milwaukee City Hall to the national ticket"
    },
    {
      "id": "DIR_053B",
      "title": "A new collection on Milwaukee socialism and Emil Seidel",
      "publisher": "University of Wisconsin–Milwaukee",
      "kind": "Party history research",
      "url": "https://uwm.edu/news/new-uwm-libraries-digital-collection-offers-insight-into-history-of-socialism-in-milwaukee/",
      "description": "University of Wisconsin–Milwaukee · Socialist Party of America — From Milwaukee City Hall to the national ticket"
    },
    {
      "id": "DIR_054A",
      "title": "Anniversary journal on the party’s return to elections",
      "publisher": "Socialist Party USA",
      "kind": "Party history research",
      "url": "https://www.socialistparty-usa.org/anniversaryjournal.pdf#page=3",
      "description": "Socialist Party USA · Socialist Party successors SPUSA SDUSA DSOC and DSA — A Milwaukee mayor heads the 1976 ticket"
    },
    {
      "id": "DIR_054B",
      "title": "Zeidler and Brisben campaign button, 1976",
      "publisher": "University of Idaho Library",
      "kind": "Party history research",
      "url": "https://www.lib.uidaho.edu/digital/buttons/items/mg660_box2_8_0762.html",
      "description": "University of Idaho Library · Socialist Party successors SPUSA SDUSA DSOC and DSA — A Milwaukee mayor heads the 1976 ticket"
    },
    {
      "id": "DIR_054C",
      "title": "Minnesota presidential returns, 1976",
      "publisher": "University of Minnesota",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/election/2319761099910600/",
      "description": "University of Minnesota · Socialist Party successors SPUSA SDUSA DSOC and DSA — A Milwaukee mayor heads the 1976 ticket"
    },
    {
      "id": "DIR_055A",
      "title": "The case of the Scottsboro Boys",
      "publisher": "University of Pennsylvania",
      "kind": "Party history research",
      "url": "https://www.writing.upenn.edu/~afilreis/88/scottsboro.html",
      "description": "University of Pennsylvania · Communist Party USA — The fight to defend the Scottsboro defendants"
    },
    {
      "id": "DIR_055B",
      "title": "Scottsboro, an American tragedy",
      "publisher": "PBS American Experience",
      "kind": "Party history research",
      "url": "https://www.pbs.org/wgbh/americanexperience/films/scottsboro/",
      "description": "PBS American Experience · Communist Party USA — The fight to defend the Scottsboro defendants"
    },
    {
      "id": "DIR_056A",
      "title": "Brown v. Socialist Workers ’74 Campaign Committee, 1982",
      "publisher": "U.S. Supreme Court · Cornell Legal Information Institute",
      "kind": "Party history research",
      "url": "https://www.law.cornell.edu/supremecourt/text/459/87",
      "description": "U.S. Supreme Court · Cornell Legal Information Institute · Socialist Workers Party — When a campaign check exposed a supporter"
    },
    {
      "id": "DIR_056B",
      "title": "Advisory Opinion 2012-38 on reporting exemptions",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/updates/ao-2012-38-socialist-workers-party/",
      "description": "Federal Election Commission · Socialist Workers Party — When a campaign check exposed a supporter"
    },
    {
      "id": "DIR_057A",
      "title": "Presidential ballot access, October 1980",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/resources/news_releases/1980/19801022_PresBallot.pdf#page=2",
      "description": "Federal Election Commission · Workers World Party — Four socialist tickets in Minnesota"
    },
    {
      "id": "DIR_057B",
      "title": "Minnesota presidential returns, 1980",
      "publisher": "University of Minnesota",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/election/2319801099910600/",
      "description": "University of Minnesota · Workers World Party — Four socialist tickets in Minnesota"
    },
    {
      "id": "DIR_058A",
      "title": "Al-Bari v. Pigg, 2024",
      "publisher": "Supreme Court of Georgia · Justia",
      "kind": "Party history research",
      "url": "https://law.justia.com/cases/georgia/supreme-court/2024/s25a0177.html",
      "description": "Supreme Court of Georgia · Justia · Party for Socialism and Liberation — The Georgia ballots that went to press"
    },
    {
      "id": "DIR_058B",
      "title": "Georgia court rejects counting votes for West and De la Cruz",
      "publisher": "Associated Press · KESQ",
      "kind": "Party history research",
      "url": "https://kesq.com/news/ap-national-news/2024/09/25/georgia-court-rejects-counting-presidential-votes-for-cornel-west-and-claudia-de-la-cruz/",
      "description": "Associated Press · KESQ · Party for Socialism and Liberation — The Georgia ballots that went to press"
    },
    {
      "id": "DIR_059A",
      "title": "Coverage of the SDS split, June 24, 1969",
      "publisher": "The Daily Iowan · University of Iowa",
      "kind": "Party history research",
      "url": "https://dailyiowan.lib.uiowa.edu/DI/1969/di1969-06-24.pdf#page=1",
      "description": "The Daily Iowan · University of Iowa · Progressive Labor Party — The walkout at the Chicago Coliseum"
    },
    {
      "id": "DIR_059B",
      "title": "Students for a Democratic Society printed ephemera collection",
      "publisher": "Tamiment Library · New York University",
      "kind": "Party history research",
      "url": "https://findingaids.library.nyu.edu/tamwag/pe_035/",
      "description": "Tamiment Library · New York University · Progressive Labor Party — The walkout at the Chicago Coliseum"
    },
    {
      "id": "DIR_060A",
      "title": "Roseanne Barr wins Peace and Freedom nomination",
      "publisher": "Ballot Access News",
      "kind": "Party history research",
      "url": "https://ballot-access.org/2012/08/04/roseanne-barr-wins-peace-freedom-party-nomination/",
      "description": "Ballot Access News · Peace and Freedom Party — Two ballots to nominate Roseanne Barr"
    },
    {
      "id": "DIR_060B",
      "title": "Certified list of candidates, November 2012",
      "publisher": "California Secretary of State",
      "kind": "Party history research",
      "url": "https://elections.cdn.sos.ca.gov/statewide-elections/2012-general/certified-list-candidates.pdf#page=2",
      "description": "California Secretary of State · Peace and Freedom Party — Two ballots to nominate Roseanne Barr"
    },
    {
      "id": "DIR_061A",
      "title": "New party picks candidate, April 14, 1980",
      "publisher": "The Washington Post",
      "kind": "Party history research",
      "url": "https://www.washingtonpost.com/archive/politics/1980/04/14/new-party-picks-candidate/078de147-c739-4c34-9d42-9f6a6f20bd2a/",
      "description": "The Washington Post · Citizens Party of the Commoner era — A campaign slogan takes shape in Cleveland"
    },
    {
      "id": "DIR_062A",
      "title": "Freedom Now Party files in Michigan, 1964",
      "publisher": "World Outlook",
      "kind": "Party history research",
      "url": "https://www.themilitant.com/Intercontinental_Press/1964/WO0220.pdf#page=24",
      "description": "World Outlook · Freedom Now Party — Petitions on the road to Lansing"
    },
    {
      "id": "DIR_062B",
      "title": "Michigan ballot certification report, 1964",
      "publisher": "The Militant",
      "kind": "Party history research",
      "url": "https://www.themilitant.com/1964/2823/MIL2823.pdf#page=1",
      "description": "The Militant · Freedom Now Party — Petitions on the road to Lansing"
    },
    {
      "id": "DIR_063A",
      "title": "Alice Moore",
      "publisher": "SNCC Digital Gateway",
      "kind": "Party history research",
      "url": "https://snccdigital.org/people/alice-moore/",
      "description": "SNCC Digital Gateway · Lowndes County Freedom Organization — Alice Moore makes the case for tax reform"
    },
    {
      "id": "DIR_063B",
      "title": "SNCC’s voter education efforts in Lowndes",
      "publisher": "SNCC Digital Gateway",
      "kind": "Party history research",
      "url": "https://snccdigital.org/events/snccs-voter-education-efforts-in-lowndes/",
      "description": "SNCC Digital Gateway · Lowndes County Freedom Organization — Alice Moore makes the case for tax reform"
    },
    {
      "id": "DIR_064A",
      "title": "Breakfast for Children, April 27, 1969",
      "publisher": "The Black Panther · Marxists Internet Archive",
      "kind": "Party history research",
      "url": "https://www.marxists.org/history/usa/pubs/black-panther/03n01-apr%2027%201969.pdf#page=3",
      "description": "The Black Panther · Marxists Internet Archive · Black Panther Party for Self Defense — Breakfast at St. Augustine’s"
    },
    {
      "id": "DIR_064B",
      "title": "Charles Bursey serving children breakfast",
      "publisher": "The Berkeley Revolution · University of California, Berkeley",
      "kind": "Party history research",
      "url": "https://revolution.berkeley.edu/charles-bursey-serving-children-free-breakfast-children-program/",
      "description": "The Berkeley Revolution · University of California, Berkeley · Black Panther Party for Self Defense — Breakfast at St. Augustine’s"
    },
    {
      "id": "DIR_065A",
      "title": "Crystal City, Texas, 1969 · The Chicano Student Walkouts",
      "publisher": "City University of New York",
      "kind": "Party history research",
      "url": "https://cuny.manifoldapp.org/read/1969-chicano-student-walkouts/section/cd8f54ca-1cfa-4b4a-8803-639f88852e7e",
      "description": "City University of New York · Raza Unida Party — A school walkout in Crystal City"
    },
    {
      "id": "DIR_065B",
      "title": "Crystal City Revolts",
      "publisher": "Texas State Historical Association",
      "kind": "Party history research",
      "url": "https://www.tshaonline.org/handbook/entries/crystal-city-revolts",
      "description": "Texas State Historical Association · Raza Unida Party — A school walkout in Crystal City"
    },
    {
      "id": "DIR_066A",
      "title": "Electoral strategy adopted in November 1998",
      "publisher": "Labor Party",
      "kind": "Party history research",
      "url": "https://www.thelaborparty.org/d_electoral.htm",
      "description": "Labor Party · Labor Party of the 1996 founding convention — When would Labor run candidates?"
    },
    {
      "id": "DIR_066B",
      "title": "Labor Party Time? Not Yet.",
      "publisher": "Labor Party",
      "kind": "Party history research",
      "url": "https://www.thelaborparty.org/LaborPartyTime.pdf#page=6",
      "description": "Labor Party · Labor Party of the 1996 founding convention — When would Labor run candidates?"
    },
    {
      "id": "DIR_067A",
      "title": "Citizens Handbook, 2023",
      "publisher": "Philadelphia City Commissioners",
      "kind": "Party history research",
      "url": "https://vote.phila.gov/files/department-reports/CITIZENS_HANDBOOK_2023_English.pdf#page=29",
      "description": "Philadelphia City Commissioners · Working Families Party — Two seats on Philadelphia’s City Council"
    },
    {
      "id": "DIR_067B",
      "title": "Working Families wins Philadelphia’s two minority council seats",
      "publisher": "WHYY",
      "kind": "Party history research",
      "url": "https://whyy.org/articles/philadelphia-election-2023-nicolas-orourke-kendra-brooks-working-families-party-city-council-at-large-race/",
      "description": "WHYY · Working Families Party — Two seats on Philadelphia’s City Council"
    },
    {
      "id": "DIR_067C",
      "title": "Philadelphia at-large council returns, November 2023",
      "publisher": "Philadelphia City Commissioners",
      "kind": "Party history research",
      "url": "https://vote-results.phila.gov/resultsSW.aspx?cid=04&eid=53&map=CTY&type=PCC",
      "description": "Philadelphia City Commissioners · Working Families Party — Two seats on Philadelphia’s City Council"
    },
    {
      "id": "DIR_068A",
      "title": "Influential women in City Light history",
      "publisher": "Seattle City Light",
      "kind": "Party history research",
      "url": "https://powerlines.seattle.gov/2022/03/10/influential-women-in-city-light-history/",
      "description": "Seattle City Light · Freedom Socialist Party — Ten trainees at Seattle City Light"
    },
    {
      "id": "DIR_068B",
      "title": "Megan Cornish and the Electrical Trades Trainee program",
      "publisher": "Labor Archives of Washington · University of Washington",
      "kind": "Party history research",
      "url": "https://guides.lib.uw.edu/research/laborarchives",
      "description": "Labor Archives of Washington · University of Washington · Freedom Socialist Party — Ten trainees at Seattle City Light"
    },
    {
      "id": "DIR_069A",
      "title": "Kishore v. Whitmer, August 2020",
      "publisher": "U.S. Court of Appeals for the Sixth Circuit · Justia",
      "kind": "Party history research",
      "url": "https://law.justia.com/cases/federal/appellate-courts/ca6/20-1661/20-1661-2020-08-24.html",
      "description": "U.S. Court of Appeals for the Sixth Circuit · Justia · Socialist Equality Party — A petition drive during the pandemic"
    },
    {
      "id": "DIR_069B",
      "title": "Kishore’s response to the Michigan petition ruling",
      "publisher": "World Socialist Web Site",
      "kind": "Party history research",
      "url": "https://www.wsws.org/en/articles/2020/07/10/pers-j10.html",
      "description": "World Socialist Web Site · Socialist Equality Party — A petition drive during the pandemic"
    },
    {
      "id": "DIR_070A",
      "title": "Unity and Struggle · The Twilight of Maoism in the United States",
      "publisher": "Modern American History · Cambridge University Press",
      "kind": "Party history research",
      "url": "https://www.cambridge.org/core/journals/modern-american-history/article/unity-and-struggle-the-twilight-of-maoism-in-the-united-states/700A260CA263B30D232CD68FC6881374",
      "description": "Modern American History · Cambridge University Press · Revolutionary Communist Party USA — A protest during Deng Xiaoping’s visit"
    },
    {
      "id": "DIR_070B",
      "title": "17 Maoists freed by D.C. judge, November 1979",
      "publisher": "The Washington Post",
      "kind": "Party history research",
      "url": "https://www.washingtonpost.com/archive/local/1979/11/16/17-maoists-freed-by-dc-judge/405f2392-08b8-4bf1-bc0d-8b4208d65e9f/",
      "description": "The Washington Post · Revolutionary Communist Party USA — A protest during Deng Xiaoping’s visit"
    },
    {
      "id": "DIR_071A",
      "title": "Fulani v. League of Women Voters Education Fund, 1989",
      "publisher": "U.S. Court of Appeals for the Second Circuit · Justia",
      "kind": "Party history research",
      "url": "https://law.justia.com/cases/federal/appellate-courts/F2/882/621/207462/",
      "description": "U.S. Court of Appeals for the Second Circuit · Justia · New Alliance Party — Who could join the televised debates?"
    },
    {
      "id": "DIR_071B",
      "title": "Case summary in the United States Attorneys’ Bulletin, 1989",
      "publisher": "U.S. Department of Justice",
      "kind": "Party history research",
      "url": "https://www.justice.gov/sites/default/files/usao/legacy/2010/10/12/usab3709.pdf#page=28",
      "description": "U.S. Department of Justice · New Alliance Party — Who could join the televised debates?"
    },
    {
      "id": "DIR_072A",
      "title": "The MFDP congressional challenge",
      "publisher": "SNCC Digital Gateway",
      "kind": "Party history research",
      "url": "https://snccdigital.org/events/mfdp-congressional-challenge/",
      "description": "SNCC Digital Gateway · Mississippi Freedom Democratic Party MFDP — Five busloads and six hundred depositions"
    },
    {
      "id": "DIR_072B",
      "title": "House record of the Mississippi depositions, May 1965",
      "publisher": "Congressional Record · U.S. Government Publishing Office",
      "kind": "Party history research",
      "url": "https://www.govinfo.gov/content/pkg/GPO-CRECB-1965-pt8/pdf/GPO-CRECB-1965-pt8-7.pdf#page=13",
      "description": "Congressional Record · U.S. Government Publishing Office · Mississippi Freedom Democratic Party MFDP — Five busloads and six hundred depositions"
    },
    {
      "id": "DIR_073A",
      "title": "Elmore v. Rice, 1947",
      "publisher": "U.S. District Court for the Eastern District of South Carolina · Justia",
      "kind": "Party history research",
      "url": "https://law.justia.com/cases/federal/district-courts/FSupp/72/516/2238812/",
      "description": "U.S. District Court for the Eastern District of South Carolina · Justia · Progressive Democratic Party of South Carolina — George Elmore asks for a ballot"
    },
    {
      "id": "DIR_073B",
      "title": "Rice v. Elmore, 1947",
      "publisher": "U.S. Court of Appeals for the Fourth Circuit · Justia",
      "kind": "Party history research",
      "url": "https://law.justia.com/cases/federal/appellate-courts/F2/165/387/1499267/",
      "description": "U.S. Court of Appeals for the Fourth Circuit · Justia · Progressive Democratic Party of South Carolina — George Elmore asks for a ballot"
    },
    {
      "id": "DIR_074A",
      "title": "William Lemke Papers",
      "publisher": "University of North Dakota, Chester Fritz Library",
      "kind": "Party history research",
      "url": "https://archives.und.edu/repositories/2/resources/884/",
      "description": "University of North Dakota, Chester Fritz Library · Union Party of 1936 — A second chance for farmers in debt"
    },
    {
      "id": "DIR_074B",
      "title": "Wright v. Vinton Branch of Mountain Trust Bank, 300 U.S. 440 (1937)",
      "publisher": "U.S. Supreme Court via Cornell Legal Information Institute",
      "kind": "Party history research",
      "url": "https://www.law.cornell.edu/supremecourt/text/300/440",
      "description": "U.S. Supreme Court via Cornell Legal Information Institute · Union Party of 1936 — A second chance for farmers in debt"
    },
    {
      "id": "DIR_075A",
      "title": "Dixiecrats",
      "publisher": "Encyclopedia of Alabama",
      "kind": "Party history research",
      "url": "https://encyclopediaofalabama.org/article/dixiecrats/",
      "description": "Encyclopedia of Alabama · States Rights Democratic Party the Dixiecrats — Who controlled the Democratic line in Alabama?"
    },
    {
      "id": "DIR_075B",
      "title": "Dixiecrats in Georgia",
      "publisher": "New Georgia Encyclopedia",
      "kind": "Party history research",
      "url": "https://www.georgiaencyclopedia.org/articles/government-politics/dixiecrats/",
      "description": "New Georgia Encyclopedia · States Rights Democratic Party the Dixiecrats — Who controlled the Democratic line in Alabama?"
    },
    {
      "id": "DIR_076A",
      "title": "Third Parties — Am I in America? September 6, 1948",
      "publisher": "TIME",
      "kind": "Party history research",
      "url": "https://time.com/archive/6776367/third-parties-am-i-in-america/",
      "description": "TIME · Progressive Party of Henry A Wallace — A hostile reception in North Carolina"
    },
    {
      "id": "DIR_076B",
      "title": "Henry Wallace on the campaign trail in Burlington, North Carolina, 1948",
      "publisher": "Library of Congress, Prints and Photographs Division",
      "kind": "Party history research",
      "url": "https://www.loc.gov/item/2004672507/",
      "description": "Library of Congress, Prints and Photographs Division · Progressive Party of Henry A Wallace — A hostile reception in North Carolina"
    },
    {
      "id": "DIR_077A",
      "title": "Williams v. Rhodes, 393 U.S. 23 (1968)",
      "publisher": "U.S. Supreme Court via Cornell Legal Information Institute",
      "kind": "Party history research",
      "url": "https://www.law.cornell.edu/supremecourt/text/393/23",
      "description": "U.S. Supreme Court via Cornell Legal Information Institute · American Independent Party and the Wallace campaign — Two challengers and one Ohio ballot"
    },
    {
      "id": "DIR_077B",
      "title": "Statistics of the presidential and congressional election of November 5, 1968",
      "publisher": "Office of the Clerk, U.S. House of Representatives",
      "kind": "Party history research",
      "url": "https://clerk.house.gov/member_info/electionInfo/1968election.pdf",
      "description": "Office of the Clerk, U.S. House of Representatives · American Independent Party and the Wallace campaign — Two challengers and one Ohio ballot"
    },
    {
      "id": "DIR_078A",
      "title": "American Party of Texas v. White, 415 U.S. 767 (1974)",
      "publisher": "U.S. Supreme Court via Cornell Legal Information Institute",
      "kind": "Party history research",
      "url": "https://www.law.cornell.edu/supremecourt/text/415/767",
      "description": "U.S. Supreme Court via Cornell Legal Information Institute · American Party after the Wallace campaign — The absentee ballot dispute in Texas"
    },
    {
      "id": "DIR_078B",
      "title": "American Party of Texas v. White, oral argument and decision",
      "publisher": "Oyez",
      "kind": "Party history research",
      "url": "https://www.oyez.org/cases/1973/72-887",
      "description": "Oyez · American Party after the Wallace campaign — The absentee ballot dispute in Texas"
    },
    {
      "id": "DIR_079A",
      "title": "Dick Randolph and the history of Alaska statehood",
      "publisher": "University of Alaska Fairbanks",
      "kind": "Party history research",
      "url": "https://www.uaf.edu/news/archives/news-archives-2010-2021/speaker-to-discuss-history-of-alaskas-statehood.php",
      "description": "University of Alaska Fairbanks · Libertarian Party — A seat in the Alaska House"
    },
    {
      "id": "DIR_079B",
      "title": "Alaska income tax repeal, Chapter 1, Second Special Session, 1980",
      "publisher": "Alaska State Legislature",
      "kind": "Party history research",
      "url": "https://www.akleg.gov/pdf/billfiles/SLAs/SLA%201980/CH%201%20SSSLA%201980.pdf",
      "description": "Alaska State Legislature · Libertarian Party — A seat in the Alaska House"
    },
    {
      "id": "DIR_080A",
      "title": "1996 Green presidential nominating convention",
      "publisher": "Green Party of the United States",
      "kind": "Party history research",
      "url": "https://www.gp.org/1996_convention",
      "description": "Green Party of the United States · Green parties and the Green Party of the United States — From a convention to a Virginia farmhouse"
    },
    {
      "id": "DIR_080B",
      "title": "Founding meeting of the Association of State Green Parties, November 1996",
      "publisher": "Green Party of the United States",
      "kind": "Party history research",
      "url": "https://www.gp.org/1996_founding_meeting",
      "description": "Green Party of the United States · Green parties and the Green Party of the United States — From a convention to a Virginia farmhouse"
    },
    {
      "id": "DIR_080C",
      "title": "Green Party nominates Nader for president",
      "publisher": "Los Angeles Times",
      "kind": "Party history research",
      "url": "https://www.latimes.com/archives/la-xpm-1996-08-20-mn-35931-story.html",
      "description": "Los Angeles Times · Green parties and the Green Party of the United States — From a convention to a Virginia farmhouse"
    },
    {
      "id": "DIR_081A",
      "title": "Minnesota governor, 1998 general election",
      "publisher": "University of Minnesota, Minnesota Historical Election Archive",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/election/2319981099920600/",
      "description": "University of Minnesota, Minnesota Historical Election Archive · Reform Party of the United States — A wrestler, a teacher and a campaign toy"
    },
    {
      "id": "DIR_081B",
      "title": "Advisory Opinion 306 on campaign materials and commercial use",
      "publisher": "Minnesota Campaign Finance and Public Disclosure Board",
      "kind": "Party history research",
      "url": "https://cfb.mn.gov/pdf/advisory_opinions/AO306.pdf",
      "description": "Minnesota Campaign Finance and Public Disclosure Board · Reform Party of the United States — A wrestler, a teacher and a campaign toy"
    },
    {
      "id": "DIR_082A",
      "title": "Chuck Baldwin wins the Constitution Party nomination, April 26, 2008",
      "publisher": "Ballot Access News",
      "kind": "Party history research",
      "url": "https://ballot-access.org/2008/04/26/chuck-baldwin-is-constitution-party-nominee-for-president/",
      "description": "Ballot Access News · U S Taxpayers Party and Constitution Party — The 2008 convention roll call"
    },
    {
      "id": "DIR_082B",
      "title": "Official results of the 2008 Kansas general election",
      "publisher": "Kansas Secretary of State",
      "kind": "Party history research",
      "url": "https://www.kssos.org/elections/08elec/2008_general_official_results.pdf",
      "description": "Kansas Secretary of State · U S Taxpayers Party and Constitution Party — The 2008 convention roll call"
    },
    {
      "id": "DIR_083A",
      "title": "Hagelin and Goldhaber announce a coalition nomination, September 2000",
      "publisher": "Natural Law Party campaign archive",
      "kind": "Party history research",
      "url": "https://www.natural-law.org/news/news_flash/2000_09_07.html",
      "description": "Natural Law Party campaign archive · Natural Law Party — Two claims to the Reform nomination"
    },
    {
      "id": "DIR_084A",
      "title": "September 21, 1980 presidential debate transcript",
      "publisher": "Commission on Presidential Debates",
      "kind": "Party history research",
      "url": "https://www.debates.org/voter-education/debate-transcripts/september-21-1980-debate-transcript/",
      "description": "Commission on Presidential Debates · John Anderson s National Unity campaign — An independent on the debate stage"
    },
    {
      "id": "DIR_084B",
      "title": "1980 general election debates in Baltimore and Cleveland",
      "publisher": "Commission on Presidential Debates",
      "kind": "Party history research",
      "url": "https://www.debates.org/debate-history/1980-debates/",
      "description": "Commission on Presidential Debates · John Anderson s National Unity campaign — An independent on the debate stage"
    },
    {
      "id": "DIR_085A",
      "title": "Americans Elect ends online primary after no candidates qualify",
      "publisher": "ABC News",
      "kind": "Party history research",
      "url": "https://abcnews.com/blogs/politics/2012/05/americans-elect-ends-online-primary-after-no-candidates-qualify-to-run",
      "description": "ABC News · Americans Elect — The ten-state test"
    },
    {
      "id": "DIR_085B",
      "title": "Americans Elect fails to produce a candidate",
      "publisher": "CBS News",
      "kind": "Party history research",
      "url": "https://www.cbsnews.com/news/americans-elect-fails-to-produce-a-candidate/",
      "description": "CBS News · Americans Elect — The ten-state test"
    },
    {
      "id": "DIR_086A",
      "title": "American Solidarity Party fights for ballot access state by state",
      "publisher": "Catholic News Agency via EWTN News",
      "kind": "Party history research",
      "url": "https://www.ewtnnews.com/world/us/american-solidarity-party-fights-for-ballot-access-state-by-state",
      "description": "Catholic News Agency via EWTN News · American Solidarity Party — Where voters could find the ticket"
    },
    {
      "id": "DIR_086B",
      "title": "2024 presidential returns for Colorado",
      "publisher": "Colorado Secretary of State",
      "kind": "Party history research",
      "url": "https://historicalelectiondata.coloradosos.gov/contest/26499",
      "description": "Colorado Secretary of State · American Solidarity Party — Where voters could find the ticket"
    },
    {
      "id": "DIR_086C",
      "title": "Wisconsin statewide canvass for president and vice president, 2024",
      "publisher": "Wisconsin Elections Commission via the American Presidency Project",
      "kind": "Party history research",
      "url": "https://www.presidency.ucsb.edu/sites/default/files/election-maps/2024/2024_wi.pdf",
      "description": "Wisconsin Elections Commission via the American Presidency Project · American Solidarity Party — Where voters could find the ticket"
    },
    {
      "id": "DIR_087A",
      "title": "Forward Party gains ballot access in Utah",
      "publisher": "KSL",
      "kind": "Party history research",
      "url": "https://www.ksl.com/article/news/politics/forward-party-gains-ballot-access-in-utah-with-focus-on-democracy-reforms/50803647",
      "description": "KSL · Forward Party — A ballot line in Utah"
    },
    {
      "id": "DIR_087B",
      "title": "Utah 2024 voter information pamphlet, party statements",
      "publisher": "Office of the Utah Lieutenant Governor",
      "kind": "Party history research",
      "url": "https://vote.utah.gov/wp-content/uploads/2024/10/2024-VIP-final.pdf#page=45",
      "description": "Office of the Utah Lieutenant Governor · Forward Party — A ballot line in Utah"
    },
    {
      "id": "DIR_088A",
      "title": "No Labels Party of Arizona v. Fontes, district court order, January 2024",
      "publisher": "U.S. District Court for Arizona via Arizona Secretary of State",
      "kind": "Party history research",
      "url": "https://azsos.gov/sites/default/files/2024-01/NoLabels_Order_20240116.pdf",
      "description": "U.S. District Court for Arizona via Arizona Secretary of State · No Labels and the 2024 Unity ticket project — Who could run under the name in Arizona?"
    },
    {
      "id": "DIR_088B",
      "title": "No Labels Party of Arizona v. Fontes, appellate opinion, July 11, 2025",
      "publisher": "U.S. Court of Appeals for the Ninth Circuit",
      "kind": "Party history research",
      "url": "https://cdn.ca9.uscourts.gov/datastore/opinions/2025/07/11/24-563.pdf",
      "description": "U.S. Court of Appeals for the Ninth Circuit · No Labels and the 2024 Unity ticket project — Who could run under the name in Arizona?"
    },
    {
      "id": "DIR_089A",
      "title": "Vermont’s historical U.S. Senate returns",
      "publisher": "Vermont Secretary of State",
      "kind": "Party history research",
      "url": "https://electionarchive.vermont.gov/elections/get_source_documentation/83296#page=5",
      "description": "Vermont Secretary of State · Liberty Union Green Mountain Peace and Justice Party — Two Vermont Senate races"
    },
    {
      "id": "DIR_089B",
      "title": "Governor’s election, November 1972",
      "publisher": "Vermont Secretary of State",
      "kind": "Party history research",
      "url": "https://electionarchive.vermont.gov/contest/82946",
      "description": "Vermont Secretary of State · Liberty Union Green Mountain Peace and Justice Party — Two Vermont Senate races"
    },
    {
      "id": "DIR_089C",
      "title": "U.S. Senate election, November 1974",
      "publisher": "Vermont Secretary of State",
      "kind": "Party history research",
      "url": "https://electionarchive.vermont.gov/contest/75975",
      "description": "Vermont Secretary of State · Liberty Union Green Mountain Peace and Justice Party — Two Vermont Senate races"
    },
    {
      "id": "DIR_090A",
      "title": "Sal Peralta’s testimony on Senate Bill 1510 and the 2016 voter notice",
      "publisher": "Oregon State Legislature",
      "kind": "Party history research",
      "url": "https://apps.oregonlegislature.gov/liz/2018R1/Downloads/CommitteeMeetingDocument/141885",
      "description": "Oregon State Legislature · Independent Party of Oregon — An invitation to unaffiliated voters"
    },
    {
      "id": "DIR_090B",
      "title": "Richardson drops primary instructions for nonaffiliated voters",
      "publisher": "Oregon Public Broadcasting",
      "kind": "Party history research",
      "url": "https://www.opb.org/news/article/oregon-nonaffiliated-voter-primary-dennis-richardson/",
      "description": "Oregon Public Broadcasting · Independent Party of Oregon — An invitation to unaffiliated voters"
    },
    {
      "id": "DIR_091A",
      "title": "Peace Party qualifies for 2010 ballot",
      "publisher": "Oregon Progressive Party",
      "kind": "Party history research",
      "url": "https://old.progparty.org/node/5",
      "description": "Oregon Progressive Party · Oregon Progressive Party — A narrow path to the 2010 ballot"
    },
    {
      "id": "DIR_091B",
      "title": "Presidential election returns, 2008",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/resources/cms-content/documents/2008pres.pdf#page=12",
      "description": "Federal Election Commission · Oregon Progressive Party — A narrow path to the 2010 ballot"
    },
    {
      "id": "DIR_092A",
      "title": "Request for recognition of the state executive committee, 2000",
      "publisher": "United Citizens Party · Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/files/legal/aos/2000-27/996348.pdf#page=1",
      "description": "United Citizens Party · Federal Election Commission · United Citizens Party of South Carolina — Two House nominees with two ballot lines"
    },
    {
      "id": "DIR_092B",
      "title": "Advisory Opinion 2000-27 on the United Citizens Party",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/files/legal/aos/2000-27/2000-27.pdf#page=1",
      "description": "Federal Election Commission · United Citizens Party of South Carolina — Two House nominees with two ballot lines"
    },
    {
      "id": "DIR_093A",
      "title": "Candidates kept off South Carolina ballots in 2022 file for the legislature",
      "publisher": "South Carolina Daily Gazette",
      "kind": "Party history research",
      "url": "https://scdailygazette.com/2024/03/22/candidates-kept-off-ballots-in-22-start-new-3rd-party-file-to-run-for-legislature/",
      "description": "South Carolina Daily Gazette · South Carolina Workers Party — From a disputed convention to three legislative races"
    },
    {
      "id": "DIR_093B",
      "title": "Our upcoming candidates, 2024",
      "publisher": "South Carolina Workers Party",
      "kind": "Party history research",
      "url": "https://scworkers.org/news/",
      "description": "South Carolina Workers Party · South Carolina Workers Party — From a disputed convention to three legislative races"
    },
    {
      "id": "DIR_094A",
      "title": "Minnesota state auditor election returns",
      "publisher": "University of Minnesota",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/office/auditor/",
      "description": "University of Minnesota · Legal Marijuana Now Party — The auditor’s race that changed party status"
    },
    {
      "id": "DIR_094B",
      "title": "Legalization parties gain major status in Minnesota",
      "publisher": "CBS Minnesota",
      "kind": "Party history research",
      "url": "https://www.cbsnews.com/minnesota/news/pro-marijuana-party-gets-major-party-status-in-minnesota/",
      "description": "CBS Minnesota · Legal Marijuana Now Party — The auditor’s race that changed party status"
    },
    {
      "id": "DIR_095A",
      "title": "Minnesota attorney general voter guide and October endorsement update",
      "publisher": "MPR News",
      "kind": "Party history research",
      "url": "https://www.mprnews.org/story/2018/10/12/ellison-wardlow-voter-guide",
      "description": "MPR News · Minnesota Grassroots Grassroots Legalize Cannabis — An endorsement in the middle of the race"
    },
    {
      "id": "DIR_095B",
      "title": "Minnesota attorney general returns, 2018",
      "publisher": "University of Minnesota",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/election/2320181099923600/",
      "description": "University of Minnesota · Minnesota Grassroots Grassroots Legalize Cannabis — An endorsement in the middle of the race"
    },
    {
      "id": "DIR_096A",
      "title": "Third Congressional District special election canvass, 2017",
      "publisher": "Utah Lieutenant Governor’s Office",
      "kind": "Party history research",
      "url": "https://vote.utah.gov/wp-content/uploads/sites/42/2023/09/2017-General-Election-Statewide-Canvass-1.pdf",
      "description": "Utah Lieutenant Governor’s Office · United Utah Party — Where Jim Bennett found votes"
    },
    {
      "id": "DIR_096B",
      "title": "Advisory Opinion 2018-10 on United Utah",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/files/legal/aos/2018-10/2018-10.pdf#page=1",
      "description": "Federal Election Commission · United Utah Party — Where Jim Bennett found votes"
    },
    {
      "id": "DIR_097A",
      "title": "Colorado presidential ballot and returns, 2020",
      "publisher": "Colorado Secretary of State",
      "kind": "Party history research",
      "url": "https://historicalelectiondata.coloradosos.gov/contest/3640",
      "description": "Colorado Secretary of State · Unity Party of America — A three-state presidential campaign"
    },
    {
      "id": "DIR_097B",
      "title": "Federal Elections 2020",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/resources/cms-content/documents/federalelections2020.pdf#page=31",
      "description": "Federal Election Commission · Unity Party of America — A three-state presidential campaign"
    },
    {
      "id": "DIR_098A",
      "title": "Roque “Rocky” De La Fuente’s Minnesota campaigns",
      "publisher": "University of Minnesota",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/candidate/roque-rocky-de-la-fuente/",
      "description": "University of Minnesota · Alliance Party — The Independence-Alliance ticket in Minnesota"
    },
    {
      "id": "DIR_098B",
      "title": "Darcy Richardson’s Minnesota campaign",
      "publisher": "University of Minnesota",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/candidate/darcy-richardson/",
      "description": "University of Minnesota · Alliance Party — The Independence-Alliance ticket in Minnesota"
    },
    {
      "id": "DIR_099A",
      "title": "History of the Massachusetts Pirate Party",
      "publisher": "Massachusetts Pirate Party",
      "kind": "Party history research",
      "url": "https://masspirates.org/blog/about/",
      "description": "Massachusetts Pirate Party · United States Pirate Party — A Pirate on the Somerville ballot"
    },
    {
      "id": "DIR_099B",
      "title": "State representative, 27th Middlesex District, 2016",
      "publisher": "Massachusetts Secretary of the Commonwealth",
      "kind": "Party history research",
      "url": "https://electionstats.state.ma.us/elections/view/130470/",
      "description": "Massachusetts Secretary of the Commonwealth · United States Pirate Party — A Pirate on the Somerville ballot"
    },
    {
      "id": "DIR_100A",
      "title": "All aboard the Immortality Bus",
      "publisher": "The Guardian",
      "kind": "Party history research",
      "url": "https://www.theguardian.com/technology/2016/jun/16/transhumanist-party-immortality-zoltan-istvan-presidential-campaign",
      "description": "The Guardian · U S Transhumanist Party — The Immortality Bus reaches Washington"
    },
    {
      "id": "DIR_100B",
      "title": "Istvan on his presidential campaign and the Bill of Rights",
      "publisher": "WIRED",
      "kind": "Party history research",
      "url": "https://www.wired.com/story/the-transhumanist-age/",
      "description": "WIRED · U S Transhumanist Party — The Immortality Bus reaches Washington"
    },
    {
      "id": "DIR_100C",
      "title": "Transhumanist Bill of Rights",
      "publisher": "Zoltan Istvan",
      "kind": "Party history research",
      "url": "https://zoltanistvan.com/transhumanist-bill-of-rights/",
      "description": "Zoltan Istvan · U S Transhumanist Party — The Immortality Bus reaches Washington"
    },
    {
      "id": "DIR_101A",
      "title": "James Blount’s report on Hawaiian affairs, including the 1887 constitution",
      "publisher": "Office of the Historian, U.S. Department of State",
      "kind": "Party history research",
      "url": "https://history.state.gov/historicaldocuments/frus1894app2/d265",
      "description": "Office of the Historian, U.S. Department of State · Reform National Reform and National Liberal parties in the Hawaiian Kingdom — Who chose the nobles?"
    },
    {
      "id": "DIR_101B",
      "title": "Hawaiian election documents and the Reform platform of 1890",
      "publisher": "Office of the Historian, U.S. Department of State",
      "kind": "Party history research",
      "url": "https://history.state.gov/historicaldocuments/frus1894app2/d126",
      "description": "Office of the Historian, U.S. Department of State · Reform National Reform and National Liberal parties in the Hawaiian Kingdom — Who chose the nobles?"
    },
    {
      "id": "DIR_102A",
      "title": "Imua, Me Ka Hopo Ole, the Wilcox school bill",
      "publisher": "University of Wisconsin–Madison Libraries",
      "kind": "Party history research",
      "url": "https://asset.library.wisc.edu/1711.dl/GC3T2P2RQGJ5T8M/R/file-d5633.pdf#page=8",
      "description": "University of Wisconsin–Madison Libraries · Hawaiian Independent Home Rule Party — Home rule for the schoolhouse"
    },
    {
      "id": "DIR_102B",
      "title": "Territorial Hawaiʻi education timeline, 1900–1959",
      "publisher": "College of Education, University of Hawaiʻi at Mānoa",
      "kind": "Party history research",
      "url": "https://coe.hawaii.edu/territorial-history-of-schools/timeline/20th-century/",
      "description": "College of Education, University of Hawaiʻi at Mānoa · Hawaiian Independent Home Rule Party — Home rule for the schoolhouse"
    },
    {
      "id": "DIR_102C",
      "title": "Certificate of election for Robert W. Wilcox",
      "publisher": "U.S. Capitol Visitor Center",
      "kind": "Party history research",
      "url": "https://www.visitthecapitol.gov/artifact/certificate-election-robert-w-wilcox-delegate-territory-hawaii-november-30-1900",
      "description": "U.S. Capitol Visitor Center · Hawaiian Independent Home Rule Party — Home rule for the schoolhouse"
    },
    {
      "id": "DIR_103A",
      "title": "La Carta Autonómica de Puerto Rico y las elecciones del gobierno, 1897–1898",
      "publisher": "EnciclopediaPR",
      "kind": "Party history research",
      "url": "https://enciclopediapr.org/content/la-carta-autonomica-de-1897/",
      "description": "EnciclopediaPR · Puerto Rican Autonomist Party and its divided successors — A shared cabinet, then rival tickets"
    },
    {
      "id": "DIR_103B",
      "title": "Carta Autonómica de 1897 de Puerto Rico",
      "publisher": "LexJuris Puerto Rico",
      "kind": "Party history research",
      "url": "https://www.lexjuris.com/lexlex/lexotras/lexcartaautonomica.htm",
      "description": "LexJuris Puerto Rico · Puerto Rican Autonomist Party and its divided successors — A shared cabinet, then rival tickets"
    },
    {
      "id": "DIR_103C",
      "title": "History of the House of Representatives",
      "publisher": "House of Representatives of Puerto Rico",
      "kind": "Party history research",
      "url": "https://www.camara.pr.gov/en/history/",
      "description": "House of Representatives of Puerto Rico · Puerto Rican Autonomist Party and its divided successors — A shared cabinet, then rival tickets"
    },
    {
      "id": "DIR_104A",
      "title": "Resultados electorales desde 1900 hasta 1914",
      "publisher": "Comisión Estatal de Elecciones de Puerto Rico",
      "kind": "Party history research",
      "url": "https://ww2.ceepur.org/sites/ComisionEE/es-pr/Informe%20Estadstico/ESTADISTICAS%20DE%20LAS%20ELECCIONES%201972.pdf#page=122",
      "description": "Comisión Estatal de Elecciones de Puerto Rico · Puerto Rican Federal and Republican parties — Thirty-five seats in one chamber"
    },
    {
      "id": "DIR_105A",
      "title": "Una década inquieta, the Union Party and its rivals",
      "publisher": "Rutgers Puerto Rico Archival Collaboration",
      "kind": "Party history research",
      "url": "https://prac.rutgers.edu/una-decada-inquieta-introduccion-al-libro-de-actas-del-comite-de-san-juan-del-partido-republicano-puro-1928-1932/",
      "description": "Rutgers Puerto Rico Archival Collaboration · Union Party of Puerto Rico Alliance and Liberal successors — Labor candidates on the Union ticket"
    },
    {
      "id": "DIR_105B",
      "title": "Celosías de casa antigua, las Actas de la Cámara de Delegados de Puerto Rico",
      "publisher": "Microjuris Puerto Rico",
      "kind": "Party history research",
      "url": "https://aldia.microjuris.com/2013/08/21/celosias-de-casa-antigua-las-actas-de-la-camara-de-delegados-de-puerto-rico-1905-y-1906/",
      "description": "Microjuris Puerto Rico · Union Party of Puerto Rico Alliance and Liberal successors — Labor candidates on the Union ticket"
    },
    {
      "id": "DIR_106A",
      "title": "Santiago Iglesias Pantín, 1917–1932",
      "publisher": "Senado de Puerto Rico",
      "kind": "Party history research",
      "url": "https://senado.pr.gov/biografias/santiago-iglesias-pantin",
      "description": "Senado de Puerto Rico · Puerto Rican Socialist Party of 1915 and Republican Socialist coalitions — The Senate seat decided by a recount"
    },
    {
      "id": "DIR_106B",
      "title": "Santiago Iglesias Pantín",
      "publisher": "EnciclopediaPR",
      "kind": "Party history research",
      "url": "https://enciclopediapr.org/content/santiago-iglesias-pantin/",
      "description": "EnciclopediaPR · Puerto Rican Socialist Party of 1915 and Republican Socialist coalitions — The Senate seat decided by a recount"
    },
    {
      "id": "DIR_107A",
      "title": "Four Puerto Rican Nationalists Opened Fire Onto the House Floor",
      "publisher": "History, Art & Archives, U.S. House of Representatives",
      "kind": "Party history research",
      "url": "https://history.house.gov/HistoricalHighlight/Detail/36823?current_search_qs=%3FCommand%3D41%26Curre%3D%26CurrentPage%3D39%26PreviousSearch%3DSearch%252cAll%252cFalse%252cFalse%252cFalse%252cFalse%252cFalse%252c%252cmm%252fdd%252fyyyy%252cmm%252fdd%252fyyyy%252cDate%26SortOrder%3DDate%26ret%3DTrue",
      "description": "History, Art & Archives, U.S. House of Representatives · Nationalist Party of Puerto Rico — Gunfire in the House gallery"
    },
    {
      "id": "DIR_107B",
      "title": "1954 Shooting in the House Chamber, oral histories and news footage",
      "publisher": "Office of the Historian, U.S. House of Representatives",
      "kind": "Party history research",
      "url": "https://history.house.gov/Oral-History/Events/1954-Shooting/",
      "description": "Office of the Historian, U.S. House of Representatives · Nationalist Party of Puerto Rico — Gunfire in the House gallery"
    },
    {
      "id": "DIR_108A",
      "title": "Autoridad de Tierras de Puerto Rico",
      "publisher": "Departamento de Agricultura de Puerto Rico",
      "kind": "Party history research",
      "url": "https://agricultura.pr.gov/agencias?tab=fida",
      "description": "Departamento de Agricultura de Puerto Rico · Popular Democratic Party of Puerto Rico PPD — A lottery for land"
    },
    {
      "id": "DIR_108B",
      "title": "Reforma agraria de 1941",
      "publisher": "EnciclopediaPR",
      "kind": "Party history research",
      "url": "https://enciclopediapr.org/content/reforma-agraria-de-1941/",
      "description": "EnciclopediaPR · Popular Democratic Party of Puerto Rico PPD — A lottery for land"
    },
    {
      "id": "DIR_109A",
      "title": "Ley 34 de 1969, bono de Navidad de los empleados públicos",
      "publisher": "LexJuris Puerto Rico",
      "kind": "Party history research",
      "url": "https://www.lexjuris.com/LEXLEX/lexotras/lexbononavidad.htm",
      "description": "LexJuris Puerto Rico · New Progressive Party of Puerto Rico PNP — Two Christmas bonus laws"
    },
    {
      "id": "DIR_109B",
      "title": "Ley 148 de 1969, bono de Navidad en la empresa privada",
      "publisher": "Departamento del Trabajo y Recursos Humanos de Puerto Rico",
      "kind": "Party history research",
      "url": "https://www.trabajo.pr.gov/docs/Leyes/Ley_148-1969%2C_Ley_del_Bono_en_la_Empresa_Privada.pdf#page=1",
      "description": "Departamento del Trabajo y Recursos Humanos de Puerto Rico · New Progressive Party of Puerto Rico PNP — Two Christmas bonus laws"
    },
    {
      "id": "DIR_109C",
      "title": "Normas del trabajo, legislación del bono de Navidad",
      "publisher": "Departamento del Trabajo y Recursos Humanos de Puerto Rico",
      "kind": "Party history research",
      "url": "https://trabajo.pr.gov/docs/Afiches/Normas_del_Trabajo.pdf#page=1",
      "description": "Departamento del Trabajo y Recursos Humanos de Puerto Rico · New Progressive Party of Puerto Rico PNP — Two Christmas bonus laws"
    },
    {
      "id": "DIR_110A",
      "title": "Federal Surveillance of the Partido Independentista Puertorriqueño",
      "publisher": "University of Chicago Library",
      "kind": "Party history research",
      "url": "https://www.lib.uchicago.edu/about/news/resource-spotlight-federal-surveillance-of-the-partido-independentista-puertorrique%C3%B1o/",
      "description": "University of Chicago Library · Puerto Rican Independence Party PIP — An electoral surge under surveillance"
    },
    {
      "id": "DIR_110B",
      "title": "PIP va por la inscripción",
      "publisher": "Primera Hora",
      "kind": "Party history research",
      "url": "https://www.primerahora.com/noticias/gobierno-politica/notas/pip-va-por-la-inscripcion/",
      "description": "Primera Hora · Puerto Rican Independence Party PIP — An electoral surge under surveillance"
    },
    {
      "id": "DIR_111A",
      "title": "Puerto Rican Independence Rally at Madison Square Garden",
      "publisher": "Workers Vanguard, November 8, 1974",
      "kind": "Party history research",
      "url": "https://www.marxists.org/history/etol/newspape/workersvanguard/1974/0056_08_11_1974.pdf#page=5",
      "description": "Workers Vanguard, November 8, 1974 · Puerto Rican Socialist Party PSP 1971 organization — Independence at Madison Square Garden"
    },
    {
      "id": "DIR_111B",
      "title": "Puerto Rican Solidarity Day announcement",
      "publisher": "Unity and Struggle, October 1974",
      "kind": "Party history research",
      "url": "https://riseupnewark.com/wp-content/uploads/2017/03/Unity-and-Struggle-October-1974-Second-Edition.pdf#page=1",
      "description": "Unity and Struggle, October 1974 · Puerto Rican Socialist Party PSP 1971 organization — Independence at Madison Square Garden"
    },
    {
      "id": "DIR_111C",
      "title": "Congressional Record, remarks on the October 1974 rally",
      "publisher": "U.S. Congress, June 10, 1975",
      "kind": "Party history research",
      "url": "https://www.govinfo.gov/content/pkg/GPO-CRECB-1975-pt14/pdf/GPO-CRECB-1975-pt14-3-3.pdf#page=28",
      "description": "U.S. Congress, June 10, 1975 · Puerto Rican Socialist Party PSP 1971 organization — Independence at Madison Square Garden"
    },
    {
      "id": "DIR_112A",
      "title": "Ana Irma Rivera Lassén",
      "publisher": "Senado de Puerto Rico",
      "kind": "Party history research",
      "url": "https://senado.pr.gov/biografias/ana-irma-rivera-lassen",
      "description": "Senado de Puerto Rico · Citizens Victory Movement MVC Project Dignity and the politics of alliance — New voices in the Senate and Río Grande"
    },
    {
      "id": "DIR_112B",
      "title": "Rafael Bernabe Riefkohl",
      "publisher": "Senado de Puerto Rico",
      "kind": "Party history research",
      "url": "https://senado.pr.gov/biografias/rafael-bernabe",
      "description": "Senado de Puerto Rico · Citizens Victory Movement MVC Project Dignity and the politics of alliance — New voices in the Senate and Río Grande"
    },
    {
      "id": "DIR_112C",
      "title": "Historia de Proyecto Dignidad",
      "publisher": "Proyecto Dignidad",
      "kind": "Party history research",
      "url": "https://www.proyectodignidad.org/historia",
      "description": "Proyecto Dignidad · Citizens Victory Movement MVC Project Dignity and the politics of alliance — New voices in the Senate and Río Grande"
    },
    {
      "id": "DIR_113A",
      "title": "Democratic Party of Guam",
      "publisher": "Guampedia",
      "kind": "Party history research",
      "url": "https://www.guampedia.com/democratic-party-of-guam/",
      "description": "Guampedia · Guam Commercial and Popular parties to the Democratic Party — A sweep of all 21 seats"
    },
    {
      "id": "DIR_113B",
      "title": "Territorial Party of Guam",
      "publisher": "Guampedia",
      "kind": "Party history research",
      "url": "https://www.guampedia.com/territorial-party-of-guam/",
      "description": "Guampedia · Guam Commercial and Popular parties to the Democratic Party — A sweep of all 21 seats"
    },
    {
      "id": "DIR_114A",
      "title": "Republican Party of Guam",
      "publisher": "Guampedia",
      "kind": "Party history research",
      "url": "https://www.guampedia.com/republican-party-of-guam/",
      "description": "Guampedia · Territorial Party of Guam and Republican Party of Guam — A change of running mate"
    },
    {
      "id": "DIR_114B",
      "title": "Governor Ricardo J. Bordallo",
      "publisher": "Guampedia",
      "kind": "Party history research",
      "url": "https://www.guampedia.com/governor-ricardo-j-bordallo/",
      "description": "Guampedia · Territorial Party of Guam and Republican Party of Guam — A change of running mate"
    },
    {
      "id": "DIR_115A",
      "title": "Governor Cyril Emmanuel King",
      "publisher": "National Governors Association",
      "kind": "Party history research",
      "url": "https://www.nga.org/governor/cyril-emmanuel-king/",
      "description": "National Governors Association · Independent Citizens Movement of the U S Virgin Islands — A runoff puts the movement in office"
    },
    {
      "id": "DIR_115B",
      "title": "United States Virgin Islands, political parties and elections",
      "publisher": "United Nations Special Committee on Decolonization",
      "kind": "Party history research",
      "url": "https://digitallibrary.un.org/record/15188/files/A_34_23_Rev.1%5EVol.III%5E--A_34_23_Rev.1--A_34_23_Rev.1Vol.III-EN.pdf#page=220",
      "description": "United Nations Special Committee on Decolonization · Independent Citizens Movement of the U S Virgin Islands — A runoff puts the movement in office"
    },
    {
      "id": "DIR_116A",
      "title": "2009 general election, certified results",
      "publisher": "Commonwealth Election Commission, Northern Mariana Islands",
      "kind": "Party history research",
      "url": "https://www.votecnmi.gov.mp/archive/97-archive/election-results/121-2009-general-election-results",
      "description": "Commonwealth Election Commission, Northern Mariana Islands · Northern Mariana Islands Covenant Party local parties and national affiliation — A second ballot for governor"
    },
    {
      "id": "DIR_116B",
      "title": "2009 gubernatorial runoff, certified results",
      "publisher": "Commonwealth Election Commission, Northern Mariana Islands",
      "kind": "Party history research",
      "url": "https://www.votecnmi.gov.mp/archive/97-archive/election-results/122-2009-general-election-run-off-results",
      "description": "Commonwealth Election Commission, Northern Mariana Islands · Northern Mariana Islands Covenant Party local parties and national affiliation — A second ballot for governor"
    },
    {
      "id": "DIR_116C",
      "title": "Seventeenth Northern Marianas Commonwealth Legislature, opening program",
      "publisher": "Northern Marianas Commonwealth Legislature",
      "kind": "Party history research",
      "url": "https://cnmileg.net/documents/17thProBookFinal.pdf#page=3",
      "description": "Northern Marianas Commonwealth Legislature · Northern Mariana Islands Covenant Party local parties and national affiliation — A second ballot for governor"
    },
    {
      "id": "DIR_117A",
      "title": "Jason Palmer wins American Samoa Democratic caucus",
      "publisher": "Talanei, South Seas Broadcasting",
      "kind": "Party history research",
      "url": "https://www.talanei.com/2024/03/05/jason-palmer-wins-am-samoa-democratic-caucus/",
      "description": "Talanei, South Seas Broadcasting · American Samoa party organizations within a nonpartisan electoral setting — Ninety-one ballots and six delegates"
    },
    {
      "id": "DIR_117B",
      "title": "Jason Palmer and the American Samoa Democratic caucus results",
      "publisher": "The Guardian",
      "kind": "Party history research",
      "url": "https://www.theguardian.com/us-news/2024/mar/06/american-samoa-democratic-caucus-jason-palmer-beats-joe-biden-results",
      "description": "The Guardian · American Samoa party organizations within a nonpartisan electoral setting — Ninety-one ballots and six delegates"
    }
  ];
  const episodes = {
    "aph-federalist-party": {
      "heading": "A Vermont election from jail",
      "text": "In October 1798 a federal court in Vermont convicted Representative Matthew Lyon, a Jeffersonian Republican, of sedition for publishing criticism of President John Adams. The judge imposed a $1,000 fine and four months in prison. Lyon kept writing from jail, this time attacking the conduct of his trial. Vermont voters reelected him while he was serving his sentence. In February 1799 the House took up a proposal to expel him. It failed, leaving a vocal opponent of the Federalists in Congress.",
      "sourceIds": [
        "DIR_001A",
        "DIR_001B",
        "DIR_001C"
      ]
    },
    "aph-democratic-republican-party-or-jeffersonian-republicans": {
      "heading": "When running mates tied",
      "text": "In 1800 a tie between two Republicans nearly cost Thomas Jefferson the presidency. Each elector cast two votes without specifying an office. Jefferson and his intended vice president, Aaron Burr, received 73 apiece, sending the choice of president to the House. Even Alexander Hamilton urged fellow Federalists to prefer Jefferson to Burr. On February 17, 1801, the House elected Jefferson on its thirty-sixth ballot. By the next presidential election the Twelfth Amendment required separate votes for the two offices.",
      "sourceIds": [
        "DIR_002A",
        "DIR_002B"
      ]
    },
    "aph-national-republican-party": {
      "heading": "The gamble on an early bank vote",
      "text": "The Second Bank of the United States still had four years left on its charter when its supporters asked Congress for renewal in January 1832. Henry Clay saw an opportunity in the timing. A veto could rally the bank’s supporters behind his presidential campaign. Bank president Nicholas Biddle hoped election pressure would persuade Andrew Jackson to sign. Both houses passed the bill, but neither had the votes to override Jackson’s July veto. Voters then returned Jackson to office.",
      "sourceIds": [
        "DIR_003A",
        "DIR_003B"
      ]
    },
    "aph-whig-party": {
      "heading": "Two vetoes and a cabinet revolt",
      "text": "After William Henry Harrison died, Whig legislators sent his successor two versions of a plan for a national bank. John Tyler vetoed the first on August 16, 1841. Congress tried again with a revised bill, which Tyler vetoed on September 9. Two days later every member of his cabinet except Secretary of State Daniel Webster resigned. The Whigs had won the White House only months earlier. Now their legislators faced a president from their own ticket who could block a central part of their program.",
      "sourceIds": [
        "DIR_004A",
        "DIR_004B"
      ]
    },
    "aph-democratic-party-institutional-origins": {
      "heading": "From a rejected nomination to the vice presidency",
      "text": "In January 1832 Vice President John C. Calhoun cast a decisive Senate vote against Martin Van Buren’s appointment as minister to Great Britain. Van Buren had already gone abroad under a temporary appointment. He came home to a remarkable reversal. Democrats put him on Andrew Jackson’s ticket in Calhoun’s place, and he won 189 electoral votes for vice president. In 1833 he took the chair in the very chamber that had cut short his diplomatic career.",
      "sourceIds": [
        "DIR_005A",
        "E1832",
        "DIR_005C"
      ]
    },
    "aph-republican-party-institutional-origins": {
      "heading": "A late start for Lincoln in Philadelphia",
      "text": "At Philadelphia in June 1856, William B. Archer met Illinois delegates at the Girard House to organize support for Abraham Lincoln as John C. Frémont’s running mate. Archer persuaded Pennsylvania’s John Allison to place Lincoln’s name before the convention. Lincoln polled 110 votes in an informal count, second to William L. Dayton, whom delegates then nominated unanimously. In a June 27 letter to John Van Dyke, Lincoln praised Dayton’s qualifications and promised to support the ticket.",
      "sourceIds": [
        "DIR_006A",
        "DIR_006B"
      ]
    },
    "aph-anti-masonic-party": {
      "heading": "Vermont’s legislature chooses a governor",
      "text": "William A. Palmer, a former U.S. senator, led Vermont’s race for governor as an Anti-Mason in 1831. He fell short of a popular majority, so the legislature chose the winner. It picked Palmer that year and twice more over the next three elections. In 1835 he faced Democrat William C. Bradley and Whig Charles Paine. Again no candidate secured a majority. This time the legislators deadlocked, leaving Lieutenant Governor Silas Jenison to take over the governor’s duties.",
      "sourceIds": [
        "DIR_007A",
        "DIR_007B"
      ]
    },
    "aph-nullifier-party-and-south-carolina-nullification-movement": {
      "heading": "A loyalty test in the jury box",
      "text": "South Carolina’s convention carried the tariff fight into the courtroom. Its ordinance of November 24, 1832, required jurors hearing disputes over the ordinance to take an extra oath to uphold it. The delegates also tried to bar appeals to the U.S. Supreme Court in cases involving the disputed duties. A litigant who attempted an appeal risked a contempt charge. When Andrew Jackson wrote to Congress in January, he sent along the state’s legislation implementing the oath.",
      "sourceIds": [
        "DIR_008A",
        "DIR_008B"
      ]
    },
    "aph-liberty-party": {
      "heading": "Abolitionists debate the oath of office",
      "text": "Could an abolitionist take an oath to uphold a constitution that protected slaveholders? The Liberty convention at Buffalo in August 1843 gave its candidates an answer. Delegates argued that no agreement could oblige one person to deprive another of liberty. They instructed supporters to treat the constitutional provision for returning people who escaped slavery as void whenever officials invoked it for that purpose. The same platform called voting a religious duty and urged voters to support candidates committed to immediate emancipation.",
      "sourceIds": [
        "DIR_009A",
        "DIR_009B"
      ]
    },
    "aph-free-soil-party": {
      "heading": "A petition reaches the Senate",
      "text": "In 1851 Massachusetts Free Soilers joined Democrats in the state legislature to send Charles Sumner to the U.S. Senate. The following May he presented a petition from New England Quakers seeking repeal of the Fugitive Slave Act. When he began to praise the petitioners, the presiding officer interrupted and told him to stick to the contents of their request. On August 26 Sumner finally made an extended case for repeal in a speech that circulated in print as Freedom National, Slavery Sectional.",
      "sourceIds": [
        "DIR_010A",
        "DIR_010B"
      ]
    },
    "aph-american-party-or-know-nothings": {
      "heading": "A sweep in Massachusetts",
      "text": "In November 1854 Boston merchant Henry Gardner won the Massachusetts governorship as a Know Nothing. His party swept the state’s congressional delegation and won nearly every seat in the legislature. Gardner’s next two campaigns reveal how quickly the party lines shifted. In 1855 he defeated Republican nominee Julius Rockwell. A year later Republicans endorsed Gardner for a third term. He finally lost the governorship in 1857 to Nathaniel Banks.",
      "sourceIds": [
        "DIR_011A",
        "DIR_011B"
      ]
    },
    "aph-constitutional-union-party": {
      "heading": "Ten places on a New York ticket",
      "text": "In New York, supporters of John Bell shared a slate of presidential electors with the two rival Democratic camps. Of the thirty-five places on the fusion ticket in 1860, ten went to Bell supporters, eighteen to supporters of Stephen Douglas and seven to those of John C. Breckinridge. Abraham Lincoln took all thirty-five electoral votes. The joint ticket makes a count of Bell’s popular support difficult. New Yorkers could vote for the entire slate without indicating which of the three men they preferred.",
      "sourceIds": [
        "DIR_012A",
        "E1860"
      ]
    },
    "aph-workingmen-s-parties-of-the-1820s-and-1830s": {
      "heading": "Should children live at school?",
      "text": "New York’s workingmen agreed in 1829 that children deserved equal schooling. They soon disagreed over how much of a child’s day a public school should occupy. Noah Cook’s supporters wanted common schools where every child learned to read. Robert Dale Owen and his allies proposed boarding schools where children from different economic backgrounds would live, dress and study together. In their view, even a free classroom could do little to equalize opportunity if some children went home each night to poverty.",
      "sourceIds": [
        "DIR_013A",
        "DIR_013B"
      ]
    },
    "aph-equal-rights-party-or-locofocos": {
      "heading": "The price of flour in New York",
      "text": "In February 1837 the Locofocos called a meeting in New York’s City Hall Park to protest the rising cost of food. A barrel of flour could cost twelve dollars. Speakers accused merchants of holding back supplies to drive prices higher. Part of the crowd headed for the warehouse of Eli Hart and Company, where rioters broke in and destroyed or carried away flour and wheat. Police and militia intervened.",
      "sourceIds": [
        "DIR_014A",
        "DIR_014B"
      ]
    },
    "aph-anti-rent-political-movement-and-electoral-organizations": {
      "heading": "A twelve-year limit on farm leases",
      "text": "New York’s 1846 constitution addressed two grievances of tenant farmers in consecutive sections of its first article. Section 14 barred new agricultural leases longer than twelve years if the landlord reserved rent or services. Section 15 prohibited future land grants from imposing fees or similar restrictions when the holder sold the land. For families already working under an older agreement, the crucial word in both sections was “hereafter.” Tenants still had to contend with the terms of existing leases.",
      "sourceIds": [
        "DIR_015A",
        "APH_REG23"
      ]
    },
    "aph-national-union-ticket-and-coalition-of-1864": {
      "heading": "Lincoln’s sealed election pledge",
      "text": "On August 23, 1864, Abraham Lincoln asked his cabinet to sign the outside of a folded paper he had sealed shut. Inside, he predicted that his administration would probably lose the election and pledged to work with the incoming president to save the Union before inauguration day. The Democrats had yet to nominate a challenger. Atlanta fell to Union troops on September 2, and the political outlook brightened. Lincoln finally read the memorandum to his cabinet on November 11, after winning reelection.",
      "sourceIds": [
        "DIR_016A",
        "DIR_016B"
      ]
    },
    "aph-radical-democracy-party-of-1864": {
      "heading": "Frémont explains his withdrawal",
      "text": "John C. Frémont’s September 21, 1864, withdrawal letter distinguished two dangers he saw in the Democratic campaign. He believed the Chicago platform’s call to halt the fighting could lead to permanent separation. He read George McClellan’s own promise to restore the Union as an invitation to bring slavery back with it. Frémont still condemned Lincoln’s management of the war and the country’s finances. He asked his supporters to understand his departure as an effort to prevent a Democratic victory.",
      "sourceIds": [
        "DIR_017A",
        "DIR_017B",
        "DIR_017C"
      ]
    },
    "aph-liberal-republican-party": {
      "heading": "Maryland’s electors choose a substitute",
      "text": "Maryland’s eight electors met on December 4, 1872, five days after their presidential candidate died. They paused to adopt a resolution mourning Horace Greeley. Former governor Augustus Bradford, himself an elector, then nominated Indiana Democrat Thomas A. Hendricks for president. All eight voted for him. Their choice accounted for eight of the forty-two presidential votes Hendricks received nationwide, more than any other opponent of Ulysses S. Grant in the final count.",
      "sourceIds": [
        "DIR_018A",
        "DIR_018B"
      ]
    },
    "aph-greenback-independent-and-greenback-labor-party": {
      "heading": "Maine’s Greenback governor",
      "text": "Harris Plaisted attended the Republican national convention as a delegate in 1868 and later represented Maine in Congress. In 1879 he joined the Greenback Party. A year later Maine Democrats also nominated him for governor, giving the two parties a single candidate against incumbent Republican Daniel Davis. Plaisted won and took office in January 1881. His new allies could get him elected, but Republicans still held a legislative majority and challenged his appointments. He lost his bid for another term.",
      "sourceIds": [
        "DIR_019A",
        "DIR_019B",
        "DIR_019C"
      ]
    },
    "aph-anti-monopoly-party": {
      "heading": "A convention leaves second place open",
      "text": "On May 14, 1884, the Anti-Monopoly convention in Chicago gave Benjamin Butler 122 votes on the first presidential ballot and adjourned without choosing a vice president. Its delegates had specific plans for resolving industrial disputes. State and national bureaus would collect labor statistics, arbitrators would settle disputes between workers and employers, and officials would enforce the federal eight-hour law. Butler answered the convention from Lowell, Massachusetts, on May 21. His acceptance appeared in small-town papers, including the Chatsworth Plaindealer in Illinois.",
      "sourceIds": [
        "DIR_020A",
        "DIR_020B"
      ]
    },
    "aph-peoples-party-or-populist-party": {
      "heading": "A sledgehammer at the Kansas Statehouse",
      "text": "For a month in early 1893, rival Kansas Houses of Representatives held separate sessions in the same room. When Populists locked their rivals out of the chamber in Topeka, Republican speaker George Douglass led a march from the Copeland Hotel on February 15. His party broke through the door with a sledgehammer. Populist governor Lorenzo Lewelling called up the militia, but most units refused his orders. Two days later he and Douglass agreed that Republicans would keep the hall and Populists would meet separately.",
      "sourceIds": [
        "DIR_021A",
        "DIR_021B"
      ]
    },
    "aph-union-labor-party": {
      "heading": "An Arkansas coalition tested at the polls",
      "text": "The Agricultural Wheel helped organize Union Labor in Arkansas, yet its state convention declined to endorse the party’s 1888 nominee for governor, Charles Norwood. Arkansas Republicans did endorse him and fielded no candidate of their own. Democrat James Eagle won the official count by about 15,000 votes. Union Labor and Republican supporters accused Democrats of stealing ballot boxes in their strongholds. In January 1889, Clay County legislator J. W. Dollison presented Norwood’s petition for an investigation to the Arkansas House.",
      "sourceIds": [
        "DIR_022A",
        "DIR_022B"
      ]
    },
    "aph-united-labor-party-and-the-henry-george-coalition": {
      "heading": "A parish rallies behind Henry George’s ally",
      "text": "On October 1, 1886, Father Edward McGlynn defied Archbishop Michael Corrigan and addressed more than 2,000 people at Henry George’s nomination meeting in New York’s Chickering Hall. The dispute followed McGlynn back to St. Stephen’s Church. When a replacement priest arrived in January 1887, the choir refused to sing, the engineer withheld the heat and the collection officers declined to work. McGlynn and George soon founded the Anti-Poverty Society, giving the campaign’s land reform advocates another place to organize.",
      "sourceIds": [
        "DIR_023A",
        "DIR_023B"
      ]
    },
    "aph-equal-rights-and-national-equal-rights-presidential-tickets": {
      "heading": "A newspaper letter becomes a nomination",
      "text": "Belva Lockwood traced her 1884 campaign to an argument among suffragists. Elizabeth Cady Stanton and Susan B. Anthony wanted women to back Republican James G. Blaine. On August 10 Lockwood wrote from Washington to Marietta Stow, editor of San Francisco’s Woman’s Herald of Industry, urging women to adopt their own platform and nominate candidates themselves. Stow printed the letter. California activists took Lockwood at her word and nominated the author for president. The editor who published her argument joined her on the ticket.",
      "sourceIds": [
        "DIR_024A",
        "DIR_024B"
      ]
    },
    "aph-silver-party-and-silver-democrats-of-nevada": {
      "heading": "Two Silver governors from Eureka",
      "text": "John Edward Jones and Reinhold Sadler both worked in mining in Eureka, Nevada, before making their way into state government. Jones left the surveyor general’s office to run for governor on the Silver ticket in 1894. Illness soon forced him to turn his duties over to Sadler, his lieutenant governor. When Jones died in April 1896, Sadler succeeded him and then won a full term in 1898. Under Sadler, Nevada organized its first farmers’ institute and created a state board of assessors.",
      "sourceIds": [
        "DIR_025A",
        "DIR_025B"
      ]
    },
    "aph-national-silver-party": {
      "heading": "Two silver clubs meet Bryan’s train",
      "text": "On September 8, 1896, two bands and a crowd estimated at 5,000 greeted William Jennings Bryan at the Burlington depot in Lincoln, Nebraska. Two silver clubs joined the procession to his home. That evening George A. Groot’s committee formally offered Bryan the National Silver nomination. Bryan accepted on the spot. He told the committee that the party’s monetary demand so closely matched the Democratic silver plank that he could spare his listeners another explanation of bimetallism.",
      "sourceIds": [
        "DIR_026A",
        "DIR_026B"
      ]
    },
    "aph-silver-republican-party-and-movement": {
      "heading": "The brief push for a Teller ticket",
      "text": "When Henry Teller walked out of the Republican convention in St. Louis in June 1896, some allies wanted him to lead a presidential ticket himself. Representatives of the departing silver delegates met with Populists, and an appeal went out from People’s Party headquarters urging members to rally behind the Colorado senator. Teller told reporters he had done nothing to encourage the movement and declined to say whether he would accept. The attempt to build a common silver ticket began weeks before Democrats nominated William Jennings Bryan.",
      "sourceIds": [
        "DIR_027A",
        "DIR_027B"
      ]
    },
    "aph-national-democratic-party-or-gold-democrats": {
      "heading": "A cabinet member declares for Palmer",
      "text": "At Indianapolis only two names went before the delegates for president. John Palmer won on the first ballot, and his rival, General Bragg, moved to make the choice unanimous. The ticket soon drew a public pledge from inside Grover Cleveland’s cabinet. Secretary of War Daniel Lamont declined an invitation to the formal notification ceremony but sent a telegram explaining his vote. He argued that supporting Palmer and Simon Buckner was how he intended to remain a Democrat.",
      "sourceIds": [
        "DIR_028A",
        "DIR_028B",
        "DIR_028C"
      ]
    },
    "aph-prohibition-party": {
      "heading": "One congressman, four nominations",
      "text": "Los Angeles newspaper publisher Charles Randall entered the U.S. House as a Prohibitionist in March 1915. When he sought a second term in 1916, he won four primary nominations. Republicans, Democrats and Progressives all nominated him alongside his own party. The Congressional Directory recorded all four nominations under his chosen affiliation, Prohibitionist. He served three terms, lost his bid for reelection in 1920 and later spent eight years on the Los Angeles City Council.",
      "sourceIds": [
        "DIR_029A",
        "DIR_029B"
      ]
    },
    "aph-independence-party-and-hearsts-independence-league": {
      "heading": "A challenge from the convention floor",
      "text": "At the Independence Party’s first national convention in Chicago in July 1908, a Kansas delegate tried to put Democrat William Jennings Bryan’s name before the gathering. The Morning Astorian reported that angry delegates lunged at the speaker and sergeants at arms hurried him out of the hall. Ohio then offered William Randolph Hearst’s name. Thomas Hisgen secured the presidential nomination on the third ballot. John Temple Graves, who had competed for first place, became his running mate.",
      "sourceIds": [
        "DIR_030A",
        "DIR_030B"
      ]
    },
    "aph-progressive-party-of-1912-or-bull-moose-party": {
      "heading": "Jane Addams speaks for herself",
      "text": "On August 7, 1912, Jane Addams rose to second Theodore Roosevelt’s nomination in Chicago. She reminded delegates that proposals for protecting children and caring for older people had long occupied small conferences of charity workers. Now a national party had put them to a vote. Letters and telegrams soon arrived asking what suffrage organizations should do. Writing in the Woman’s Journal ten days later, Addams urged women to join the Progressives as individuals and to keep their suffrage associations independent of the party.",
      "sourceIds": [
        "DIR_031A",
        "DIR_031B"
      ]
    },
    "aph-progressive-party-and-la-follette-campaign-of-1924": {
      "heading": "Two conventions in Cleveland",
      "text": "On July 4 and 5, 1924, some 800 delegates gathered at Cleveland’s Public Hall for the Conference for Progressive Political Action. They endorsed Robert La Follette, who sent word through his son that he wanted to run as an independent. A new party label might cost him support from congressional allies elected on existing party tickets. On July 6 and 7, Socialist delegates met at the nearby Hotel Winton. They too endorsed La Follette while reaffirming their own commitment to ending class rule.",
      "sourceIds": [
        "DIR_032A",
        "DIR_032B"
      ]
    },
    "aph-national-party-of-1917-1919": {
      "heading": "An eight-state compromise in Chicago",
      "text": "In March 1918 Prohibition delegates in Chicago voted down a national merger with the new party. They nevertheless authorized their committee to coordinate closely with National Party organizers in eight states, from Massachusetts and New Jersey to Oregon and Washington. Both groups would press Congress for wartime prohibition and work to ratify the constitutional amendment prohibiting the manufacture and sale of alcoholic beverages. As the meetings ended, National Party delegates elected David Coates, a former lieutenant governor of Colorado, as their chairman.",
      "sourceIds": [
        "DIR_033A",
        "DIR_033B"
      ]
    },
    "aph-national-woman-s-party": {
      "heading": "The Prison Special takes to the rails",
      "text": "In February 1919, twenty-six suffragists who had served jail sentences boarded a train at Washington’s Union Station. They named it the Democracy Limited and called their three-week tour the Prison Special. At stops from San Antonio to San Francisco, the women wore replicas of their prison uniforms and acted out scenes from confinement. Pauline Adams demonstrated how prisoners had protested at mealtimes. The organizers used these public performances to bring the treatment of the White House pickets before audiences far beyond Washington.",
      "sourceIds": [
        "DIR_034A",
        "DIR_034B"
      ]
    },
    "aph-readjuster-party-of-virginia": {
      "heading": "A college charter for Black Virginians",
      "text": "In November 1881, Dinwiddie County voters sent Alfred W. Harris, a Black attorney, to the House of Delegates by a vote of 855 to 473. Within months he had introduced the bill that created the Virginia Normal and Collegiate Institute. The legislature granted the charter on March 6, 1882. Harris became the first secretary of the board of visitors at the new college, which grew into Virginia State University.",
      "sourceIds": [
        "DIR_035A",
        "DIR_035B"
      ]
    },
    "aph-conservative-party-of-virginia": {
      "heading": "Two separate votes on former Confederates",
      "text": "The Committee of Nine went to Washington to ask that Virginians be allowed to vote separately on two clauses of the proposed constitution. One would have barred many former Confederates from voting. The other imposed a test oath on officeholders. On July 6, 1869, voters rejected both provisions, ratified a constitution guaranteeing Black men the vote and elected Gilbert C. Walker, the Republican whom Conservatives had backed for governor.",
      "sourceIds": [
        "DIR_036A",
        "DIR_036B"
      ]
    },
    "aph-southern-unionists-and-reconstruction-republican-organizations": {
      "heading": "From Natchez to the U.S. Senate",
      "text": "Hiram Rhodes Revels had recruited Black soldiers for the Union and served as an army chaplain before he settled in Natchez, Mississippi. There the African Methodist Episcopal minister won a seat as alderman in 1868. He was one of 35 Black Mississippians elected to the state legislature the following year. In January 1870 that legislature chose the Republican for a U.S. Senate vacancy. Spectators applauded from the galleries when he took the oath on February 25.",
      "sourceIds": [
        "DIR_037A",
        "DIR_037B"
      ]
    },
    "aph-populist-republican-fusion-in-north-carolina": {
      "heading": "A seat in the Second District",
      "text": "George Henry White won North Carolina’s Second District in 1896 after the Fusion legislature changed the state’s election laws. The Black Republican lawyer held the seat in 1898 despite attacks from Josephus Daniels’s Raleigh newspaper, the News and Observer. In Washington, White used the House floor to denounce racial violence. On January 20, 1900, he introduced H.R. 6963, a bill to make lynching a federal crime.",
      "sourceIds": [
        "DIR_038A",
        "DIR_038B",
        "DIR_038C"
      ]
    },
    "aph-minnesota-farmer-labor-party": {
      "heading": "Who could drive a truck in Minneapolis?",
      "text": "In the 1934 Minneapolis truckers’ strike, Governor Floyd Olson had to decide which trucks could move under martial law. His National Guard raided strike headquarters and arrested union leaders. As permits grew easier to obtain, Teamsters Local 574 president Bill Brown accused the labor-friendly governor of breaking the strike. Then Olson changed course. On August 5 he limited permits to firms that signed a proposed settlement. The employers gave way and the strike ended August 22.",
      "sourceIds": [
        "DIR_039A",
        "DIR_039B"
      ]
    },
    "aph-nonpartisan-league-and-north-dakota-democratic-npl": {
      "heading": "Where the public money went",
      "text": "The League’s banking plan reached into every local treasury. The original law required local governments to deposit their funds in the state bank, which opened in 1919 with $2 million raised by selling bonds. A 1921 ballot measure gave local governments a choice while keeping state deposits in the bank. Farmers continued to borrow there. The bank counted 16,482 farm real estate loans totaling nearly $40 million from 1919 through 1932.",
      "sourceIds": [
        "DIR_040A",
        "DIR_040B",
        "DIR_040C"
      ]
    },
    "aph-progressive-party-of-wisconsin": {
      "heading": "La Follette investigates labor spying",
      "text": "In June 1936 the Senate set up a subcommittee to investigate interference with workers’ rights to organize and bargain collectively. Under Wisconsin Progressive Robert M. La Follette Jr., the inquiry reached inside the private companies that sold services to employers facing strikes. Senators examined how firms hired detectives to spy on workers, recruited strikebreakers and stocked private police forces with tear gas, clubs and even machine guns.",
      "sourceIds": [
        "DIR_041A",
        "DIR_041B"
      ]
    },
    "aph-vermont-progressive-party": {
      "heading": "Burlington’s delegation in Montpelier",
      "text": "The party’s own roster traces a decade of legislative organizing before the statewide party formed. Terry Bouricius and Tom Smith began representing Burlington in the Vermont House in 1991. Dean Corren joined them in 1993. David Zuckerman’s first term began in 1997 and Steve Hingtgen’s in 1999. By the 1999–2000 session, the House clerk counted four Progressives in the chamber. All four represented neighborhoods of the same city.",
      "sourceIds": [
        "DIR_042A",
        "DIR_042B"
      ]
    },
    "aph-american-labor-party-of-new-york": {
      "heading": "Two ballot lines in East Harlem",
      "text": "Vito Marcantonio learned East Harlem politics managing Fiorello La Guardia’s 1924 congressional campaign. A decade later he won La Guardia’s old seat as a Republican. Defeated in 1936, he returned to Congress in 1938 with both Republican and American Labor nominations. The papers from his years in office preserve a record of the work behind that alliance, from correspondence with constituents to files on housing, veterans’ affairs and Puerto Rico.",
      "sourceIds": [
        "DIR_043A",
        "DIR_043B"
      ]
    },
    "aph-liberal-party-of-new-york": {
      "heading": "A mayor loses his primary and keeps his office",
      "text": "New York mayor John Lindsay lost the June 1969 Republican primary to state senator John Marchi. The Liberal nomination kept Lindsay in the race alongside a separate Independent line. That November, New Yorkers faced a three-way choice among the incumbent, Marchi and Democrat Mario Procaccino. Lindsay won another term with about 42 percent of the vote. In a single election, the Liberals had gone from potential allies of a Republican nominee to his direct competitors.",
      "sourceIds": [
        "DIR_044A",
        "DIR_044B",
        "DIR_044C"
      ]
    },
    "aph-conservative-party-of-new-york-state": {
      "heading": "Counting James Buckley’s votes",
      "text": "The official returns for New York’s 1970 Senate race give James L. Buckley two entries. He drew 2,179,640 votes as a Conservative and another 108,550 on the Independent Alliance line. His Conservative tally alone edged past Democrat Richard Ottinger’s 2,171,232 votes. Incumbent Charles Goodell, running on both the Republican and Liberal lines, finished third. Buckley’s combined total came to about 39 percent of the vote, enough for a plurality in the divided field.",
      "sourceIds": [
        "DIR_045A",
        "DIR_045B"
      ]
    },
    "aph-independence-party-of-new-york": {
      "heading": "Two ways to vote for Michael Bloomberg",
      "text": "The 2001 New York City mayoral ballot gave Michael Bloomberg two places in the first row. Voters could choose him in column A as a Republican or in column C on the Independence line. Between those choices stood Democrat Mark Green. Election officials recorded each column separately, preserving a count of the Independence vote even as both columns contributed to Bloomberg’s narrow victory over Green.",
      "sourceIds": [
        "DIR_046A",
        "DIR_046B"
      ]
    },
    "aph-independence-reform-independence-alliance-party-of-minnesota": {
      "heading": "A third ticket in a close race",
      "text": "In 2010 the Independence Party paired Tom Horner, an Edina public relations executive, with James Mulder, who had led the Association of Minnesota Counties. Their ticket finished third with 251,487 votes, or 11.94 percent. The difference between the two leading tickets was just 8,770 votes. Democrat Mark Dayton and running mate Yvonne Prettner Solon received 919,232 votes to Republican Tom Emmer and Annette Meeks’s 910,462.",
      "sourceIds": [
        "DIR_047A",
        "DIR_047B"
      ]
    },
    "aph-alaskan-independence-party": {
      "heading": "Who could choose a party nominee?",
      "text": "The Alaskan Independence Party joined the Alaska Libertarian Party in challenging the state’s mandatory primary. Both organizations had written bylaws allowing nominations by convention where the law permitted. They argued that freedom of association gave them the right to decide how to select candidates for the general election. In 2008 the Ninth Circuit upheld the system then in force, under which a registered party member could seek nomination in the state-run primary.",
      "sourceIds": [
        "DIR_048A",
        "DIR_048B"
      ]
    },
    "aph-human-rights-party-of-michigan-especially-ann-arbor": {
      "heading": "Carol Ernst and the second choices",
      "text": "On April 7, 1975, Human Rights Party candidate Carol Ernst, a local transit dispatcher, drew 3,181 first choices in Ann Arbor’s mayoral race. Republican James Stephenson led Democrat Albert Wheeler by more than 2,600 votes. Under the preference system approved the previous November, voters who ranked Ernst first could still influence the outcome. Once officials redistributed ballots for Ernst and write-in candidates, Wheeler came out ahead by 121 votes and became Ann Arbor’s first Black mayor.",
      "sourceIds": [
        "DIR_049A",
        "DIR_049B"
      ]
    },
    "aph-people-s-party-of-utah-territory": {
      "heading": "A landslide and an empty seat",
      "text": "In Utah’s November 1880 election for territorial delegate, George Q. Cannon outpolled Allen G. Campbell by 18,568 votes to 1,357. The governor nevertheless gave Campbell the certificate of election. In Washington the House investigated Cannon’s eligibility, including his practice of plural marriage. In April 1882 the House took up three resolutions together. Members denied Campbell the seat, denied it to Cannon as well and declared Utah’s place in the chamber vacant.",
      "sourceIds": [
        "DIR_050A",
        "DIR_050B"
      ]
    },
    "aph-liberal-party-of-utah-territory": {
      "heading": "The Salt Lake City breakthrough",
      "text": "Salt Lake City voters broke a long succession of Latter-day Saint mayors in February 1890. Liberal George Montgomery Scott defeated Spencer Clawson of the People’s Party by 808 votes. The victory gave the Liberals charge of the territorial capital months before church president Wilford Woodruff issued the Manifesto on plural marriage. The following year the Liberals won a third of the seats in the territorial legislature.",
      "sourceIds": [
        "DIR_051A",
        "DIR_051B",
        "DIR_051C"
      ]
    },
    "aph-socialist-labor-party": {
      "heading": "Two papers called The People",
      "text": "When the party launched The People in New York in 1891, members voted to fold their earlier English newspaper, The Workmen’s Advocate, into the new weekly. The party’s executive committee appealed to readers to help boost circulation. Eight years later, rival factions each claimed the right to print The People. Daniel De Leon’s side used the title The Weekly People to distinguish its edition, then launched a daily in 1900. Readers could follow the split just by looking at the masthead.",
      "sourceIds": [
        "DIR_052A",
        "DIR_052B"
      ]
    },
    "aph-socialist-party-of-america": {
      "heading": "From Milwaukee City Hall to the national ticket",
      "text": "In 1910 Milwaukee voters elected Emil Seidel mayor, and Victor Berger won a seat in Congress that same year. Two years later Seidel joined Eugene Debs on the Socialist presidential ticket. Back in Milwaukee the party built a reputation for practical work on water treatment, parks and libraries, earning local members the nickname “sewer socialists.” Daniel Hoan held the mayor’s office from 1916 to 1940, and a third Socialist, Frank Zeidler, served from 1948 to 1960.",
      "sourceIds": [
        "DIR_053A",
        "DIR_053B"
      ]
    },
    "aph-socialist-party-successors-spusa-sdusa-dsoc-and-dsa": {
      "heading": "A Milwaukee mayor heads the 1976 ticket",
      "text": "The reconstituted Socialist Party USA fielded its first presidential ticket in 1976. Former Milwaukee mayor Frank Zeidler ran with J. Quinn Brisben, a Chicago teacher and civil rights activist. A campaign button preserved in Idaho pairs their names under the appeal “Vote Socialist.” In Minnesota, where both men appeared on the ballot, their ticket received 354 votes. The same ballot offered a separate Socialist Workers ticket of Peter Camejo and Willie Mae Reid, which received 4,149.",
      "sourceIds": [
        "DIR_054A",
        "DIR_054B",
        "DIR_054C"
      ]
    },
    "aph-communist-party-usa": {
      "heading": "The fight to defend the Scottsboro defendants",
      "text": "In March 1931 police in Alabama arrested nine young Black men accused of raping two white women on a freight train. Eight received death sentences after hurried trials. Lawyers from International Labor Defense, the Communist Party’s legal arm, visited the defendants in prison and competed with the NAACP to lead the defense. Organizers took the case far beyond the courtroom. Protests reached Paris and Moscow, and letters and telegrams poured into the Alabama governor’s office.",
      "sourceIds": [
        "DIR_055A",
        "DIR_055B"
      ]
    },
    "aph-socialist-workers-party": {
      "heading": "When a campaign check exposed a supporter",
      "text": "Ohio required campaigns to identify both the people who gave them money and the people they paid. The Socialist Workers Party challenged the rule with evidence of harassment by government officials and private citizens. In December 1982 the Supreme Court held that the risk of reprisals justified protecting both groups. A separate federal case had already won the party a partial reporting exemption in 1979. The Federal Election Commission later renewed that protection through the 2016 election.",
      "sourceIds": [
        "DIR_056A",
        "DIR_056B"
      ]
    },
    "aph-workers-world-party": {
      "heading": "Four socialist tickets in Minnesota",
      "text": "On November 4, 1980, Minnesota voters could choose among four presidential tickets from different branches of the socialist movement. Deirdre Griswold and Larry Holmes received 698 votes on the Workers World line, just thirteen fewer than the Socialist Workers ticket. Gus Hall and Angela Davis ran as Communists, while David McReynolds and Diane Drufenbrock represented the Socialists. The federal ballot survey also listed Griswold in states as far apart as Florida, New Hampshire and Washington.",
      "sourceIds": [
        "DIR_057A",
        "DIR_057B"
      ]
    },
    "aph-party-for-socialism-and-liberation": {
      "heading": "The Georgia ballots that went to press",
      "text": "Claudia De la Cruz sought a place on Georgia’s 2024 ballot as an independent. Her campaign faced a question about whose names belonged on the petitions. Georgia’s Supreme Court concluded that each proposed presidential elector had to file a separate petition in that elector’s own name. By the time the court ruled in September, officials said they could no longer reprint ballots or reprogram voting machines. De la Cruz’s name remained visible to voters, but Georgia would count no votes for her.",
      "sourceIds": [
        "DIR_058A",
        "DIR_058B"
      ]
    },
    "aph-progressive-labor-party": {
      "heading": "The walkout at the Chicago Coliseum",
      "text": "In June 1969 delegates to the Students for a Democratic Society convention in Chicago split over who should lead a revolutionary movement. Progressive Labor supporters emphasized alliances with workers. Their rivals in the Revolutionary Youth Movement gave students a larger role. The immediate dispute concerned support for the Black Panthers and Brown Berets, whose nationalism Progressive Labor opposed. National officers declared the Progressive Labor faction expelled and walked out of the Coliseum, leaving the rival group inside.",
      "sourceIds": [
        "DIR_059A",
        "DIR_059B"
      ]
    },
    "aph-peace-and-freedom-party": {
      "heading": "Two ballots to nominate Roseanne Barr",
      "text": "California’s Peace and Freedom delegates needed two rounds to settle the 2012 presidential nomination. Roseanne Barr led the first vote with 29, followed by Stephen Durham with 18 and Stewart Alexander with 12. Four delegates abstained, leaving Barr short of a majority. On the second ballot she won 37 votes as support for both rivals fell. The state’s certified candidate list paired Barr with Cindy Sheehan for the November 6 general election.",
      "sourceIds": [
        "DIR_060A",
        "DIR_060B"
      ]
    },
    "aph-citizens-party-of-the-commoner-era": {
      "heading": "A campaign slogan takes shape in Cleveland",
      "text": "When Barry Commoner accepted the nomination in Cleveland on April 13, 1980, he challenged business and party leaders to “move over” if they could not solve the country’s energy and employment problems. Delegates picked up the words as a chant. Among those on their feet was Mario Savio, a leader of Berkeley’s Free Speech Movement in the 1960s. That November the Citizens ticket of Commoner and LaDonna Harris received 8,407 votes in Minnesota.",
      "sourceIds": [
        "DIR_061A",
        "DIR_057B"
      ]
    },
    "aph-freedom-now-party": {
      "heading": "Petitions on the road to Lansing",
      "text": "Before the Freedom Now Party could choose a slate, Michigan organizers had to collect 14,892 signatures to get a new party on the ballot. They delivered more than 21,000 to the secretary of state’s office in Lansing. The Militant put the final collection at 21,726 and reported that the state canvassers announced certification on May 28, 1964. That left the summer for organizing before the convention at which Albert Cleage expected members to choose their candidates.",
      "sourceIds": [
        "DIR_062A",
        "DIR_062B"
      ]
    },
    "aph-lowndes-county-freedom-organization": {
      "heading": "Alice Moore makes the case for tax reform",
      "text": "In April 1966 educator Alice Moore volunteered to run for county tax assessor. She asked neighbors to imagine what fairer taxation could mean for deteriorating schools and Black neighborhoods. SNCC organizers drew comic books explaining the powers of the assessor, tax collector and other county officials, using the storytelling style familiar to local residents. Moore received 1,606 votes in November. She continued teaching and later served as principal of the county’s Adult Basic Education School.",
      "sourceIds": [
        "DIR_063A",
        "DIR_063B"
      ]
    },
    "aph-black-panther-party-for-self-defense": {
      "heading": "Breakfast at St. Augustine’s",
      "text": "A photograph of Panther member Charles Bursey serving breakfast captures a daily task behind the party’s community programs. At St. Augustine’s Episcopal Church in Oakland, volunteers cooked for children before school. The April 27, 1969, issue of The Black Panther asked neighbors for food, money and more hands in the kitchen. It invited families back to the church on May 3 to see a film of their children at breakfast and discuss how the community could help run the program.",
      "sourceIds": [
        "DIR_064A",
        "DIR_064B"
      ]
    },
    "aph-raza-unida-party": {
      "heading": "A school walkout in Crystal City",
      "text": "The fight for seats on the Crystal City school board began in part with a dispute over cheerleading. In 1969 the board overturned an agreement to divide six places evenly between Mexican American and white girls. Students and parents brought a wider set of grievances to the board, then organized a December boycott that spread to younger grades. Federal mediators helped secure commitments to bilingual instruction and changes in testing. Raza Unida soon contested the seats of the officials who ran those schools.",
      "sourceIds": [
        "DIR_065A",
        "DIR_065B"
      ]
    },
    "aph-labor-party-of-the-1996-founding-convention": {
      "heading": "When would Labor run candidates?",
      "text": "In November 1998 Labor Party delegates agreed to run candidates where local organizers could support a campaign. Members would nominate candidates by convention, and officeholders who broke with the platform could lose the party’s backing for reelection. A test of the organization came in South Carolina. With support from state AFL-CIO president Donna DeWitt, organizers collected more than 16,000 signatures at union halls, flea markets and other gathering places to secure a ballot line in 2006.",
      "sourceIds": [
        "DIR_066A",
        "DIR_066B"
      ]
    },
    "aph-working-families-party": {
      "heading": "Two seats on Philadelphia’s City Council",
      "text": "Philadelphia elects seven council members citywide, with two seats open to candidates outside the dominant party. In 2019 Kendra Brooks won one of those seats for Working Families. Four years later, Brooks defended her seat while pastor and organizer Nicolas O’Rourke won the other. They finished ahead of Republicans Drew Murray and Jim Hasher. The result put two Working Families members alongside five Democrats in the citywide delegation, with ten more council members elected by district.",
      "sourceIds": [
        "DIR_067A",
        "DIR_067B",
        "DIR_067C"
      ]
    },
    "aph-freedom-socialist-party": {
      "heading": "Ten trainees at Seattle City Light",
      "text": "In 1973 party cofounder Clara Fraser went to work at Seattle City Light, where she pushed the municipal utility to open its electrical trades training program to women. One recruit, Megan Cornish, joined a group of ten women selected from more than 300 applicants. Training began in June 1974. When layoffs threatened their jobs, the women filed discrimination complaints. The city’s Office of Women’s Rights backed them, and in August 1976 Mayor Wes Uhlman ordered their reinstatement.",
      "sourceIds": [
        "DIR_068A",
        "DIR_068B"
      ]
    },
    "aph-socialist-equality-party": {
      "heading": "A petition drive during the pandemic",
      "text": "In 2020 Joseph Kishore and Norissa Santa Cruz needed 12,000 signatures to appear on Michigan’s ballot as independents. Kishore argued that sending petitioners into public places during the COVID-19 pandemic would endanger both volunteers and voters. The campaign asked a federal court to put the ticket on the ballot without signatures. In August the Sixth Circuit upheld the denial of that request, citing the time available before and after Michigan’s stay-at-home restrictions and the campaign’s failure to collect any signatures.",
      "sourceIds": [
        "DIR_069A",
        "DIR_069B"
      ]
    },
    "aph-revolutionary-communist-party-usa": {
      "heading": "A protest during Deng Xiaoping’s visit",
      "text": "On January 29, 1979, as President Jimmy Carter welcomed Chinese vice premier Deng Xiaoping to Washington, Revolutionary Communist Party demonstrators gathered near the White House carrying banners of Mao. They accused China’s new leadership of abandoning the revolution. Clashes with police led to arrests, and prosecutors charged a group that included party chairman Bob Avakian. In November, D.C. Superior Court Judge Carlisle Pratt dismissed an indictment against seventeen defendants, finding that prosecutors had improperly escalated the charges.",
      "sourceIds": [
        "DIR_070A",
        "DIR_070B"
      ]
    },
    "aph-new-alliance-party": {
      "heading": "Who could join the televised debates?",
      "text": "In 1988 Lenora Fulani sought invitations to three televised primary debates sponsored by the League of Women Voters. The League turned her down because she was seeking neither the Democratic nor the Republican nomination. Fulani argued that excluding her amounted to partisan activity that should cost the sponsor its tax exemption. In 1989 a federal appeals court recognized that the loss of television exposure gave her grounds to sue, but upheld the League’s exemption.",
      "sourceIds": [
        "DIR_071A",
        "DIR_071B"
      ]
    },
    "aph-mississippi-freedom-democratic-party-mfdp": {
      "heading": "Five busloads and six hundred depositions",
      "text": "On January 4, 1965, five busloads of Black Mississippians came to Washington for the opening of Congress. They formed two silent lines in the passage between the House office buildings and the Capitol. Lawmakers walked between them on their way to the chamber. The ensuing election challenge gave the Freedom Democrats subpoena power, which they used to question public officials back in Mississippi. On May 17 the party filed more than 600 depositions with the House clerk.",
      "sourceIds": [
        "DIR_072A",
        "DIR_072B"
      ]
    },
    "aph-progressive-democratic-party-of-south-carolina": {
      "heading": "George Elmore asks for a ballot",
      "text": "On August 13, 1946, George Elmore and other qualified Black voters went to the Ward 9 polling place in Richland County and asked for Democratic primary ballots. Officials refused. The court case that followed advanced a central goal of the Progressive Democrats. The appeals judges pointed to the stakes in that year’s governor’s race. More than 290,000 South Carolinians voted in the Democratic primary, compared with just 26,326 in November. In 1947 the court upheld an order barring racial exclusion.",
      "sourceIds": [
        "DIR_073A",
        "DIR_073B"
      ]
    },
    "aph-union-party-of-1936": {
      "heading": "A second chance for farmers in debt",
      "text": "By the time William Lemke ran for president, farmers had already seen one of his remedies come and go. He and Senator Lynn Frazier had sponsored a 1934 law to help families facing foreclosure. After the Supreme Court struck it down, Congress passed a revised version in 1935. A farmer could stay on the land under court supervision and pay rent while seeking relief. In 1937, months after Lemke lost the election, the Court upheld that second law.",
      "sourceIds": [
        "DIR_074A",
        "DIR_074B"
      ]
    },
    "aph-states-rights-democratic-party-the-dixiecrats": {
      "heading": "Who controlled the Democratic line in Alabama?",
      "text": "Months before the 1948 election, Alabama Democratic chairman Gessner McCorvey asked prospective electors to oppose any nominee who embraced the full civil rights program. All eleven electors chosen signed the pledge. Their decision helped keep Harry Truman off Alabama’s ballot and gave the segregationist ticket the benefit of the familiar Democratic label. Across the state line in Georgia, voters could choose Truman as the Democratic nominee. There, Strom Thurmond finished a distant second.",
      "sourceIds": [
        "DIR_075A",
        "DIR_075B"
      ]
    },
    "aph-progressive-party-of-henry-a-wallace": {
      "heading": "A hostile reception in North Carolina",
      "text": "At the Progressives’ 1948 state convention in Durham, Henry Wallace proposed a billion dollars a year in federal loans for Southern farms and industry. Hecklers shouted for Strom Thurmond, his segregationist rival. The next day in Burlington, opponents threw eggs and tomatoes. A surviving press photograph catches Wallace reaching into the crowd. Read beside the account of his Durham speech, the picture helps explain how little of his economic message reached readers following the confrontation.",
      "sourceIds": [
        "DIR_076A",
        "DIR_076B"
      ]
    },
    "aph-american-independent-party-and-the-wallace-campaign": {
      "heading": "Two challengers and one Ohio ballot",
      "text": "Ohio required a new party to gather signatures equal to 15 percent of the vote in the last election for governor. George Wallace’s supporters and the Socialist Labor Party challenged that barrier in 1968. The Supreme Court heard their cases together, but timing gave the two campaigns different outcomes. An earlier court order had secured space for Wallace’s electors. By October the justices concluded that adding the Socialist Labor ticket so late would disrupt the election.",
      "sourceIds": [
        "DIR_077A",
        "DIR_077B"
      ]
    },
    "aph-american-party-after-the-wallace-campaign": {
      "heading": "The absentee ballot dispute in Texas",
      "text": "In Texas, smaller parties could nominate candidates at conventions and demonstrate support with attendance lists and petitions. The American Party joined a challenge to those rules that reached the Supreme Court in 1974. The justices upheld much of the convention system. On a second question, the Socialist Workers Party had shown enough support to get on the general election ballot. The Court found that Texas had failed to justify leaving its candidates off absentee ballots.",
      "sourceIds": [
        "DIR_078A",
        "DIR_078B"
      ]
    },
    "aph-libertarian-party": {
      "heading": "A seat in the Alaska House",
      "text": "Fairbanks insurance agent Dick Randolph won a seat in the Alaska House in 1978 as a Libertarian. He took the tax debate outside the legislature, using an initiative drive to press for repeal of the state’s individual income tax. The legislature repealed the tax in 1980, the same year voters returned Randolph to the House. In 1982 he took that record statewide as the Libertarian candidate for governor and won nearly 15 percent of the vote.",
      "sourceIds": [
        "DIR_079A",
        "DIR_079B"
      ]
    },
    "aph-green-parties-and-the-green-party-of-the-united-states": {
      "heading": "From a convention to a Virginia farmhouse",
      "text": "In August 1996 the Greens nominated Ralph Nader and Winona LaDuke at a convention in Los Angeles. Less than two weeks after the election, 62 organizers from 30 states met at Glen-Ora Farm in Middleburg, Virginia. Some had joined through the campaign. They agreed to form the Association of State Green Parties, giving state organizations a place to coordinate between elections. When Nader visited on the second day, he was still undecided about running again in 2000.",
      "sourceIds": [
        "DIR_080A",
        "DIR_080B",
        "DIR_080C"
      ]
    },
    "aph-reform-party-of-the-united-states": {
      "heading": "A wrestler, a teacher and a campaign toy",
      "text": "Minnesota’s 1998 returns list two names on the winning Reform ticket. Jesse Ventura ran with educator Mae Schunk, and the pair won the governorship with 773,713 votes, or 37 percent. One memorable advertisement turned Ventura into an action figure. After the election a real toy followed. Minnesota’s campaign finance board had to consider who could use ideas, slogans and artwork developed with campaign funds when the governor’s likeness appeared on commercial merchandise.",
      "sourceIds": [
        "DIR_081A",
        "DIR_081B",
        "APH_REG28"
      ]
    },
    "aph-u-s-taxpayers-party-and-constitution-party": {
      "heading": "The 2008 convention roll call",
      "text": "Chuck Baldwin, the Constitution Party’s 2004 vice-presidential nominee, returned in 2008 to seek the top spot. His chief rival, former diplomat Alan Keyes, drew strong support from California and led the delegations of several other states. Baldwin won on the first ballot. The rivalry left a trace in the November returns, too. Kansas election officials recorded 4,148 votes for Baldwin and a separate tally of 31 for Keyes.",
      "sourceIds": [
        "DIR_082A",
        "DIR_082B"
      ]
    },
    "aph-natural-law-party": {
      "heading": "Two claims to the Reform nomination",
      "text": "In 2000 John Hagelin and Nat Goldhaber sought to bring Natural Law supporters together with a faction of the Reform Party. At a convention in Alexandria, Virginia, their organizers announced a joint ticket. On September 15 a California court barred Hagelin’s campaign from presenting the pair as the Reform nominees. The judge concluded that the rival convention votes had violated Reform’s own rules and recognized Pat Buchanan and Ezola Foster as its nominees.",
      "sourceIds": [
        "DIR_083A",
        "APH_MOD46"
      ]
    },
    "aph-john-anderson-s-national-unity-campaign": {
      "heading": "An independent on the debate stage",
      "text": "On September 21, 1980, John Anderson faced Ronald Reagan in Baltimore. The League of Women Voters had invited President Jimmy Carter, who declined to attend. That left the independent congressman and the Republican nominee to question one another’s proposals before a national audience. Five weeks later the lineup changed. In Cleveland on October 28, Carter debated Reagan, and the two major-party nominees had the stage to themselves.",
      "sourceIds": [
        "DIR_084A",
        "DIR_084B"
      ]
    },
    "aph-americans-elect": {
      "heading": "The ten-state test",
      "text": "To reach the online ballot in 2012, an established candidate needed at least 1,000 supporters in each of ten states. That distribution rule gave organizers a way to test whether a campaign could draw support beyond a single region. Buddy Roemer, a former Louisiana governor who had also pursued the Republican nomination, came closest among the declared contenders. He drew fewer than 6,300 supporters nationwide. On May 17, Americans Elect called off the contest.",
      "sourceIds": [
        "DIR_085A",
        "DIR_085B"
      ]
    },
    "aph-american-solidarity-party": {
      "heading": "Where voters could find the ticket",
      "text": "Colorado was the only state to print the American Solidarity presidential ticket on its ballot in 2016. Four years later Brian Carroll appeared on eight state ballots and qualified as a write-in candidate in more than thirty others. In 2024 Colorado’s returns again listed the party, this time beside Peter Sonski and Lauren Onak. In Wisconsin, 561 voters wrote in Sonski’s name.",
      "sourceIds": [
        "DIR_086A",
        "DIR_086B",
        "DIR_086C"
      ]
    },
    "aph-forward-party": {
      "heading": "A ballot line in Utah",
      "text": "In October 2023 organizers stood outside the Utah Capitol in Salt Lake City to announce that they had gathered more than 2,000 signatures. Certification made Forward Utah’s eighth registered political party. The state’s 2024 voter pamphlet gave the organizers room to put their local strategy in writing. Their statement pointed readers toward races for school board, county council and the legislature, offices where the new party hoped to build a base.",
      "sourceIds": [
        "DIR_087A",
        "DIR_087B"
      ]
    },
    "aph-no-labels-and-the-2024-unity-ticket-project": {
      "heading": "Who could run under the name in Arizona?",
      "text": "Five Arizona members filed preliminary paperwork to seek offices further down the ballot in 2024. No Labels wanted to reserve its name for a presidential ticket and asked the secretary of state to disregard those filings. When he refused, the party went to court. A federal district judge sided with No Labels. In July 2025 the Ninth Circuit reversed the decision, giving greater weight to Arizona’s interest in letting eligible party members compete in a primary.",
      "sourceIds": [
        "DIR_088A",
        "DIR_088B"
      ]
    },
    "aph-liberty-union-green-mountain-peace-and-justice-party": {
      "heading": "Two Vermont Senate races",
      "text": "When Senator Winston Prouty died in 1971, Vermont appointed Robert Stafford and scheduled a special election. On January 7, 1972, Liberty Union’s Bernard Sanders received 1,571 votes, or 2.2 percent, as Stafford retained the seat. That November Sanders switched offices to run for governor. He returned to the Senate ballot in 1974, polling 5,901 votes, or 4.1 percent, in the race that sent Democrat Patrick Leahy to Washington over Republican Richard Mallary.",
      "sourceIds": [
        "DIR_089A",
        "DIR_089B",
        "DIR_089C"
      ]
    },
    "aph-independent-party-of-oregon": {
      "heading": "An invitation to unaffiliated voters",
      "text": "In 2016 the Independent Party opened its Oregon primary to voters who had joined no party. A notice from the secretary of state explained how to request the ballot without changing registration. Party representative Sal Peralta later told legislators that more than 50,000 unaffiliated voters requested one and more than 17,000 participated. When the state dropped the mailing in 2018, Peralta pressed officials to restore it. The party still welcomed unaffiliated voters that spring.",
      "sourceIds": [
        "DIR_090A",
        "DIR_090B"
      ]
    },
    "aph-oregon-progressive-party": {
      "heading": "A narrow path to the 2010 ballot",
      "text": "In November 2008 Ralph Nader’s showing in Oregon gave the new Peace Party a chance to plan a second election. On November 9 the party reported that Nader had cleared the one percent mark needed to keep its ballot line through 2010. It immediately asked members which races to target next. The final federal tally put Nader at 18,614 votes, or 1.02 percent. By the next general election the organization was campaigning as the Oregon Progressive Party.",
      "sourceIds": [
        "DIR_091A",
        "DIR_091B"
      ]
    },
    "aph-united-citizens-party-of-south-carolina": {
      "heading": "Two House nominees with two ballot lines",
      "text": "In 2000 a South Carolinian could vote for George Brightharp in the Third Congressional District as either a United Citizens or a Democratic candidate. In the Fourth District, Peter Ashy appeared on both the United Citizens and Reform lines. The party reported that it had itself used the name Patriot Party of South Carolina from 1992 until June 2000. In January 2001 the Federal Election Commission recognized its state committee, citing the campaigns of Brightharp and presidential nominee Ralph Nader.",
      "sourceIds": [
        "DIR_092A",
        "DIR_092B"
      ]
    },
    "aph-south-carolina-workers-party": {
      "heading": "From a disputed convention to three legislative races",
      "text": "Gary Votour had hoped to run for governor on the Labor line in 2022. That August a judge barred the nominations because the disputed party convention had taken place two months after the state deadline. In 2024 Votour returned as a Workers Party candidate for state House District 76. The party also put forward Harold Geddings in House District 93 and Kiral Mace in Senate District 16.",
      "sourceIds": [
        "DIR_093A",
        "DIR_093B"
      ]
    },
    "aph-legal-marijuana-now-party": {
      "heading": "The auditor’s race that changed party status",
      "text": "In November 2018 a contest over who should audit Minnesota’s public finances gave Legal Marijuana Now a place among the state’s major parties. Michael Ford of St. Paul received 133,913 votes for state auditor, or 5.28 percent. Julie Blaha won the office, but Ford cleared the five percent threshold then in force. In a television interview the next day, Ford celebrated the result and called for Minnesotans to decide the legalization question directly.",
      "sourceIds": [
        "DIR_094A",
        "DIR_094B"
      ]
    },
    "aph-minnesota-grassroots-grassroots-legalize-cannabis": {
      "heading": "An endorsement in the middle of the race",
      "text": "In October 2018 Minneapolis attorney Noah Johnson, running for Minnesota attorney general on the Grassroots-Legalize Cannabis line, endorsed his Democratic-Farmer-Labor opponent Keith Ellison. Johnson worried that dividing the vote could help Republican Doug Wardlow. His own name remained on the ballot, and 145,748 voters chose him in November. That gave Johnson 5.71 percent of the vote. Ellison won by 3.88 percentage points in the closest Minnesota attorney general election since 1970.",
      "sourceIds": [
        "DIR_095A",
        "DIR_095B"
      ]
    },
    "aph-united-utah-party": {
      "heading": "Where Jim Bennett found votes",
      "text": "United Utah’s first congressional campaign reached voters in seven counties. In the 2017 special election for Utah’s Third District, Jim Bennett finished third with 13,747 votes, or 9.3 percent. More than half of his votes came from Utah County, where he received 7,553. Salt Lake County contributed another 4,913. Republican John Curtis won the seat, followed by Democrat Kathie Allen. Bennett’s campaign also raised and spent enough money to meet the federal definition of a candidate.",
      "sourceIds": [
        "DIR_096A",
        "DIR_096B"
      ]
    },
    "aph-unity-party-of-america": {
      "heading": "A three-state presidential campaign",
      "text": "In 2020 Bill Hammons appeared on Colorado’s presidential ballot with Eric Bodenstab under the Unity Party of Colorado label. The Federal Election Commission recorded 2,730 votes for Hammons there. Louisiana reported 662 and New Jersey reported 3,255, both under the Unity Party of America label. Those three returns account for the entire 6,647 votes in the federal tally. New Jersey alone contributed nearly half of the ticket’s national total.",
      "sourceIds": [
        "DIR_097A",
        "DIR_097B"
      ]
    },
    "aph-alliance-party": {
      "heading": "The Independence-Alliance ticket in Minnesota",
      "text": "The Alliance Party’s 2020 nominees appeared together in Minnesota under the Independence-Alliance name. Rocky De La Fuente had been on the state’s presidential ballot four years earlier as the American Delta nominee, receiving 1,431 votes. His 2020 running mate, Darcy Richardson, had contested the Florida governor’s race for the Reform Party in 2018. Together they received 5,611 votes in Minnesota, or 0.17 percent of the statewide presidential vote.",
      "sourceIds": [
        "DIR_098A",
        "DIR_098B",
        "DIR_097B"
      ]
    },
    "aph-united-states-pirate-party": {
      "heading": "A Pirate on the Somerville ballot",
      "text": "James O’Keefe, Christine Reynolds and Erik Zoltan organized the Massachusetts Pirate Party in May 2010. The state group began fielding candidates for the legislature in 2014. Two years later Somerville voters in the 27th Middlesex District saw two names for state representative. Democrat Denise Provost received 18,409 votes and Pirate candidate Aaron James received 2,680. The state’s tally breaks the contest down by precinct, offering a rare neighborhood view of the movement’s electoral support.",
      "sourceIds": [
        "DIR_099A",
        "DIR_099B"
      ]
    },
    "aph-u-s-transhumanist-party": {
      "heading": "The Immortality Bus reaches Washington",
      "text": "Zoltan Istvan left San Francisco in September 2015 aboard a campaign bus shaped like a giant coffin. He called it the Immortality Bus and took it across the country to draw attention to research on extending human life. In Washington he tried to tape a one-page Transhumanist Bill of Rights to the Capitol. As Istvan later recalled, the paper kept coming loose. Its proposals included a right to experiment with technology on one’s own body.",
      "sourceIds": [
        "DIR_100A",
        "DIR_100B",
        "DIR_100C"
      ]
    },
    "aph-reform-national-reform-and-national-liberal-parties-in-the-hawaiian-kingdom": {
      "heading": "Who chose the nobles?",
      "text": "The kingdom’s 1887 constitution replaced royal appointment of nobles with an election. To vote for those 24 seats, a man had to meet a property or income test far stricter than the rules for electing representatives. In 1892 this question divided all three parties. James Blount reported that Liberals favored returning the choice to the crown, National Reformers wanted to lower the financial threshold and the Reform Party resisted both changes.",
      "sourceIds": [
        "DIR_101A",
        "DIR_101B"
      ]
    },
    "aph-hawaiian-independent-home-rule-party": {
      "heading": "Home rule for the schoolhouse",
      "text": "Who should hire a teacher or decide how much to spend on a school building? In H.R. 9317, territorial delegate Robert Wilcox proposed moving those decisions from Hawaiʻi’s central education department to locally elected officials. He also wanted voters to choose the territorial superintendent, a post the governor filled by appointment. Honolulu newspapers attacked the proposal, and the school bill never made it out of committee in Washington.",
      "sourceIds": [
        "DIR_102A",
        "DIR_102B",
        "DIR_102C"
      ]
    },
    "aph-puerto-rican-autonomist-party-and-its-divided-successors": {
      "heading": "A shared cabinet, then rival tickets",
      "text": "On February 10, 1898, Puerto Rico’s two autonomist factions joined a provisional cabinet. By the March 27 election they were rivals again, and Luis Muñoz Rivera’s party prevailed. The charter gave voters a direct say in choosing all 32 members of the House of Representatives. In the other chamber, the Council of Administration, voters chose eight members and the Spanish crown appointed the remaining seven.",
      "sourceIds": [
        "DIR_103A",
        "DIR_103B",
        "DIR_103C"
      ]
    },
    "aph-puerto-rican-federal-and-republican-parties": {
      "heading": "Thirty-five seats in one chamber",
      "text": "The Federal Party’s withdrawal from the November 6, 1900 election left Republicans with all 35 seats in the new House of Delegates. Even a unanimous vote there could carry a bill only part of the way. The Foraker Act had made an eleven-member Executive Council the other chamber of Puerto Rico’s legislature. The U.S. president appointed every member of that council, putting those seats beyond either local party’s reach at the polls.",
      "sourceIds": [
        "DIR_104A",
        "DIR_103C"
      ]
    },
    "aph-union-party-of-puerto-rico-alliance-and-liberal-successors": {
      "heading": "Labor candidates on the Union ticket",
      "text": "The Union Party made room on its 1904 and 1906 tickets for candidates tied to the Federación Libre de Trabajadores. Cooperation at election time left plenty to fight over once the House of Delegates convened. In the 1906 session, labor leader Ramón Romero Rosa tried to change the legal limits on the working day. Union spokesman José de Diego opposed the measure so fiercely that Romero Rosa withdrew it.",
      "sourceIds": [
        "DIR_105A",
        "DIR_105B"
      ]
    },
    "aph-puerto-rican-socialist-party-of-1915-and-republican-socialist-coalitions": {
      "heading": "The Senate seat decided by a recount",
      "text": "Santiago Iglesias Pantín’s entry into Puerto Rico’s first directly elected Senate in 1917 depended on a recount. Officials had initially awarded an at-large seat to Santiago Veve Calzada. The revised count gave it to Iglesias, a longtime organizer who had founded the labor newspaper Ensayo Obrero in 1897. He won reelection in 1920, 1924 and 1928 and served as the Socialists’ Senate spokesman until 1932.",
      "sourceIds": [
        "DIR_106A",
        "DIR_106B"
      ]
    },
    "aph-nationalist-party-of-puerto-rico": {
      "heading": "Gunfire in the House gallery",
      "text": "On March 1, 1954, the U.S. House was voting on a program for Mexican farmworkers when four Puerto Rican Nationalists opened fire from the visitors’ gallery and unfurled a Puerto Rican flag. Five representatives were wounded. A photograph taken minutes later shows House pages carrying Michigan’s Alvin Bentley toward an ambulance. One of those pages, Paul Kanjorski, later returned to the chamber as a representative and recorded his recollections for the House oral history program.",
      "sourceIds": [
        "DIR_107A",
        "DIR_107B"
      ]
    },
    "aph-popular-democratic-party-of-puerto-rico-ppd": {
      "heading": "A lottery for land",
      "text": "For rural families living on someone else’s land, a provision in the PPD’s 1941 land reform offered the chance to establish a home on a plot of their own. Under Title V, the Land Authority set the time and place for public drawings to distribute free plots to these families, known as agregados. The program also called for new rural communities where residents could reach public services more easily.",
      "sourceIds": [
        "DIR_108A",
        "DIR_108B"
      ]
    },
    "aph-new-progressive-party-of-puerto-rico-pnp": {
      "heading": "Two Christmas bonus laws",
      "text": "In Luis Ferré’s first year as governor, the PNP administration pressed for a Christmas bonus for workers. Puerto Rico adopted separate laws for public and private employment just eighteen days apart. Law 34 of June 12, 1969, covered public employees, including people working for municipalities. Law 148 of June 30 extended the principle to private enterprise. Where a worker earned a paycheck determined which law governed the December payment.",
      "sourceIds": [
        "DIR_109A",
        "DIR_109B",
        "DIR_109C"
      ]
    },
    "aph-puerto-rican-independence-party-pip": {
      "heading": "An electoral surge under surveillance",
      "text": "Between 1948 and 1952 the PIP nearly doubled its share of the vote, rising from 10.2 percent to about 19 percent. The party finished second in 1952 and elected 15 legislators. Federal agents also took an interest in its organizers. Records described by the University of Chicago Library include intercepted correspondence and surveillance reports from the FBI’s COINTELPRO program, which targeted the PIP and individual party members.",
      "sourceIds": [
        "DIR_110A",
        "DIR_110B"
      ]
    },
    "aph-puerto-rican-socialist-party-psp-1971-organization": {
      "heading": "Independence at Madison Square Garden",
      "text": "On October 27, 1974, the PSP helped bring thousands of people to Madison Square Garden for Puerto Rican Solidarity Day. General secretary Juan Mari Brás shared the program with Angela Davis and Jane Fonda. With the U.S. bicentennial approaching, organizers asked audiences to imagine the anniversary of American independence without colonies. A contemporary account reports that El Comité, a New York Puerto Rican organization, distributed its own exchange of letters with the organizers at the rally.",
      "sourceIds": [
        "DIR_111A",
        "DIR_111B",
        "DIR_111C"
      ]
    },
    "aph-citizens-victory-movement-mvc-project-dignity-and-the-politics-of-alliance": {
      "heading": "New voices in the Senate and Río Grande",
      "text": "When Puerto Rico’s Senate convened in 2021, attorney and feminist activist Ana Irma Rivera Lassén served as the MVC’s floor leader. Historian Rafael Bernabe, elected at large alongside her, became deputy leader. Project Dignity won an at-large Senate seat for Joanne Rodríguez Veve and a House seat for Lisie Burgos Muñiz. The party also gained a foothold in municipal government when voters in Río Grande elected Héctor Andrés Santiago to their local legislature.",
      "sourceIds": [
        "DIR_112A",
        "DIR_112B",
        "DIR_112C"
      ]
    },
    "aph-guam-commercial-and-popular-parties-to-the-democratic-party": {
      "heading": "A sweep of all 21 seats",
      "text": "Eight Popular Party senators broke with their colleagues and joined independents to form the Territorial Party ahead of Guam’s 1956 election. The new contest took place partly at evening rallies. Guampedia reports that Popular meetings sometimes drew nearly 5,000 supporters, far above the crowds the challengers attracted. Popular candidates won all 21 seats in the legislature, a sweep known locally as a “blackjack” after the card game.",
      "sourceIds": [
        "DIR_113A",
        "DIR_113B"
      ]
    },
    "aph-territorial-party-of-guam-and-republican-party-of-guam": {
      "heading": "A change of running mate",
      "text": "For Guam’s first gubernatorial election, Carlos Camacho initially chose former senator G. Ricardo Salas as his running mate to head off a split in the Republican Party. The two fell out, and Camacho turned to Kurt Moylan. Democrats held a three-way primary, and some supporters of the losing teams crossed over in November 1970. Camacho and Moylan defeated Ricardo Bordallo and Richard Taitano with about 56 percent of the vote.",
      "sourceIds": [
        "DIR_114A",
        "DIR_114B"
      ]
    },
    "aph-independent-citizens-movement-of-the-u-s-virgin-islands": {
      "heading": "A runoff puts the movement in office",
      "text": "On November 5, 1974, no ticket won a majority in the Virgin Islands’ second gubernatorial election. Two weeks later the Independent Citizens Movement’s Cyril King and Juan Francisco Luis won the runoff for governor and lieutenant governor. Legislative power followed a different course. The movement won five seats in 1974, against nine for the Democrats. In the November 1976 election its delegation shrank to a single legislator.",
      "sourceIds": [
        "DIR_115A",
        "DIR_115B"
      ]
    },
    "aph-northern-mariana-islands-covenant-party-local-parties-and-national-affiliation": {
      "heading": "A second ballot for governor",
      "text": "Eight votes separated the two leading tickets in the Northern Marianas on November 7, 2009. Republican Heinz Hofschneider and Arnold Palacios led with 4,900 votes to 4,892 for the Covenant Party’s Benigno Fitial and Eloy Inos. Two independent tickets divided another 3,744 votes. With no majority winner, the commonwealth held its first gubernatorial runoff on November 23. Fitial and Inos reversed the order, winning 6,610 to 6,240.",
      "sourceIds": [
        "DIR_116A",
        "DIR_116B",
        "DIR_116C"
      ]
    },
    "aph-american-samoa-party-organizations-within-a-nonpartisan-electoral-setting": {
      "heading": "Ninety-one ballots and six delegates",
      "text": "On March 5, 2024, American Samoa Democrats gave 51 presidential caucus votes to Maryland entrepreneur Jason Palmer and 40 to President Joe Biden. The local party initially announced that Palmer would receive four delegates to Biden’s two. A correction split the six pledged delegates evenly. Palmer had won the most ballots in the territory, yet each campaign came away with three places in the delegation to the Democratic National Convention.",
      "sourceIds": [
        "DIR_117A",
        "DIR_117B"
      ]
    }
  };

  window.ATLAS_DATA.content.sources.push(...sources);
  for (const profile of window.ATLAS_COMPANION.profiles) {
    const episode = episodes[profile.id];
    if (!episode) continue;
    profile.sections.splice(1, 0, {
      id: profile.id + '-episode',
      isEpisode: true,
      heading: episode.heading,
      paragraphs: [episode.text + ' [' + episode.sourceIds.join('; ') + ']']
    });
    profile.sourceIds = [...new Set([...episode.sourceIds, ...profile.sourceIds])];
  }
})();
