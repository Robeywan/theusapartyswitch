// Public evidence for the presidential map and House cycles. Election years are cycle labels.
(() => {
  'use strict';
  const focus = {
    "1789": "Ten states supplied the 69 electors who voted. Virginia, Massachusetts and Pennsylvania each contributed ten votes for Washington. New York appointed no electors in time, and North Carolina and Rhode Island had yet to ratify the Constitution. The blanks have different histories.",
    "1792": "New York and North Carolina each added twelve votes for Washington. Kentucky, Rhode Island and Vermont also appear for the first time. Washington again received a vote from every participating elector. On the same ballots the electors divided sharply between John Adams and George Clinton.",
    "1796": "South Carolina’s eight electors each backed Thomas Jefferson and Thomas Pinckney. The state therefore shows a tie across affiliations. Compare Pennsylvania, where Jefferson received fourteen of fifteen possible votes and Aaron Burr thirteen. Under the original system, John Adams won the presidency and his rival Jefferson became vice president.",
    "1800": "All twelve New York electors backed Jefferson and Burr. Four years earlier the state’s twelve had backed Adams and Thomas Pinckney. Maryland split evenly down the middle. Each of the four principal candidates received five votes there. The national tie between Jefferson and Burr went to the House.",
    "1804": "Start with Ohio. Its first three electoral votes went to Jefferson. He also took all nineteen votes in Massachusetts, where Adams had received sixteen in 1800. In Maryland the presidential count now reads nine for Jefferson and two for Charles C. Pinckney. The separate vice-presidential ballot explains why the numbers look smaller.",
    "1808": "Massachusetts, New Hampshire and Rhode Island moved together to Charles C. Pinckney. New York tells another story. Thirteen electors voted for James Madison and six for George Clinton. A single party color conceals a division over who should succeed Jefferson.",
    "1812": "New York’s 29 votes and New Jersey’s eight went to De Witt Clinton. In Maryland, Madison held on by six votes to five. Clinton drew support across party lines, including Federalists. The Federalist color marks that electoral alliance even though Clinton came out of Jeffersonian politics.",
    "1816": "New York’s 29 electoral votes went to James Monroe after backing De Witt Clinton. New Jersey, New Hampshire and Rhode Island also returned to the Jeffersonian column. Indiana appeared with three votes for Monroe, while Rufus King’s support narrowed to Connecticut, Delaware and Massachusetts.",
    "1820": "The map can look unanimous. In New Hampshire one elector chose John Quincy Adams and seven chose Monroe. Missouri’s three votes appear conditionally in the count while its admission was unsettled. The result for president stood either way.",
    "1824": "Four candidates shared New York’s 36 votes. Adams took 26, Crawford five, Clay four and Jackson one. Jackson held all 28 in Pennsylvania. A national lead of 99 to 84 over Adams fell short of a majority. Voting by state delegation, the House chose Adams in February 1825.",
    "1828": "The four faction colors of 1824 give way to two competing tickets. Jackson gained ground even in states that stayed with Adams. He took one of Maine’s nine votes and five of Maryland’s eleven. In New York the balance tipped to Jackson, twenty votes to sixteen.",
    "1832": "Follow the two states outside the Jackson and Clay columns. Vermont gave William Wirt seven votes on the Anti-Masonic ticket. South Carolina gave John Floyd eleven. Maryland had ten electors but only eight votes recorded for president, five for Clay and three for Jackson.",
    "1836": "The Whig color covers several tickets. Massachusetts gave Daniel Webster fourteen votes. Tennessee and Georgia together gave Hugh White 26. South Carolina gave Willie Mangum eleven. Martin Van Buren secured the presidential majority, but the Senate had to elect the vice president.",
    "1840": "Harrison’s Whigs won all 42 votes in New York and all thirty in Pennsylvania. Both had gone to Van Buren four years before. South Carolina moved in the opposite direction, from Willie Mangum to Van Buren. A change in national winner could include local reversals both ways.",
    "1844": "New York and Pennsylvania swung back to the Democrats. Their combined weight had fallen from 72 votes to 62. James K. Polk also took Georgia and Indiana, while Henry Clay held Ohio. Comparing vote counts alongside the colors shows how the electoral balance moved.",
    "1848": "New York’s 36 votes and Pennsylvania’s 26 went to Zachary Taylor. Michigan stayed Democratic and Ohio moved to Lewis Cass. Martin Van Buren’s Free Soil ticket appears in the campaign print even though it received no electoral votes. A map of electors alone cannot show every party on the ballot.",
    "1852": "California’s first four votes went to Franklin Pierce. The Democrats also recovered New York, Pennsylvania and much of the Atlantic coast. Winfield Scott kept just Kentucky, Massachusetts, Tennessee and Vermont for the Whigs. Look at those four states again in 1856.",
    "1856": "The four Whig states of 1852 split in two directions. Massachusetts and Vermont backed Republican John C. Frémont, while Kentucky and Tennessee went to Democrat James Buchanan. Maryland supplied all eight of Millard Fillmore’s votes on the American ticket.",
    "1860": "New Jersey split four votes for Lincoln and three for Douglas. Missouri supplied the other nine for Douglas. In Kentucky, Tennessee and Virginia, John Bell collected all 39 Constitutional Union votes. A map treating everyone outside Lincoln’s column as a single opposition would hide all three rival tickets.",
    "1864": "West Virginia entered with five votes for Lincoln. Nevada recorded two. Compare the blank in Virginia with the three Democratic votes in Delaware. The former marks the absence of a counted return during the Civil War. The latter records a choice for George McClellan on a map dominated by Lincoln’s wartime coalition.",
    "1868": "Eight states without a counted allocation in 1864 returned to the map. Alabama’s eight votes went to Grant, while Louisiana’s seven went to Seymour. Mississippi, Texas and Virginia still had no accepted returns. Georgia’s nine contested votes could not reverse Grant’s victory.",
    "1872": "Greeley died before the electors met. In Missouri the recorded alternatives were eight for Brown, six for Hendricks and one for Davis. Georgia had eleven electors, but Congress rejected three votes for Greeley. Arkansas and Louisiana disappear from the counted returns altogether.",
    "1876": "Florida, Louisiana, Oregon and South Carolina accounted for twenty contested votes. The final count awarded them to Hayes. The resulting 185 to 184 division makes the difference between an election-night claim and the count accepted by Congress especially important.",
    "1880": "The presidency stayed Republican while the map shifted underneath it. New York’s 35 votes and Indiana’s fifteen went to James Garfield. Florida, Louisiana and South Carolina all moved into the Democratic column. California divided five votes for Hancock and one for Garfield.",
    "1884": "New York’s 36 votes and Indiana’s fifteen swung back to the Democrats. Grover Cleveland also took Connecticut. California gave all eight votes to James Blaine, reversing its divided result of 1880. The Democratic ticket paired a New Yorker with Indiana’s Thomas Hendricks.",
    "1888": "Only two states changed the leading party. Indiana and New York together moved 51 electoral votes from the Democratic to the Republican column. Benjamin Harrison won the electoral count even as Grover Cleveland led the national popular vote.",
    "1892": "North Dakota divided its first three votes equally among Cleveland, Harrison and James Weaver. Weaver swept Colorado, Idaho, Kansas and Nevada and picked up a vote in Oregon. Michigan split nine for Harrison and five for Cleveland. Those small divisions disappear on a winner-only map.",
    "1896": "The states Weaver had swept in 1892 backed William Jennings Bryan. McKinley won the largest share in both Kentucky and California, but each sent one vote to Bryan. The party colors show the candidates’ electoral alignments and cannot separate the several parties supporting Bryan.",
    "1900": "The rematch shifted Kansas, Nebraska, South Dakota, Utah, Washington and Wyoming to McKinley. Kentucky went the other way and gave Bryan all thirteen votes after giving him just one in 1896. Look at the enlarged Republican column alongside the economic claims in the campaign poster.",
    "1904": "Theodore Roosevelt added Colorado, Idaho, Missouri, Montana and Nevada to the Republican column. Maryland crossed the other way. Its eight votes, all Republican in 1900, divided seven for Alton Parker and one for Roosevelt.",
    "1908": "Oklahoma’s first seven votes went to Bryan. Colorado, Nebraska and Nevada joined his column. Maryland still favored the Democrats, but its division changed from seven to one in 1904 to six to two. The state is a good place to look for movement beneath an unchanged lead.",
    "1912": "Theodore Roosevelt’s Progressives took Pennsylvania’s 38 votes, while Wilson swept New York’s 45. California divided eleven for Roosevelt and two for Wilson. Arizona and New Mexico entered presidential voting with three votes each for Wilson. Taft carried just Utah and Vermont.",
    "1916": "Wilson lost New York’s 45 votes to Charles Evans Hughes but took all thirteen in California. In 1912 only two of California’s thirteen electors had backed Wilson. The change at the Pacific edge mattered in an election decided by 277 votes to 254.",
    "1920": "Harding carried a chain of states that had backed Wilson, from Washington and California through the Mountain West. Tennessee supplied twelve more votes for the Republican ticket. The suffrage banner marks an important change in who could vote. The electoral count cannot tell us how newly eligible women voted.",
    "1924": "Wisconsin broke from the Republican column and gave all thirteen votes to its own senator, Robert La Follette. Oklahoma and Tennessee went from Harding to Democrat John Davis. Kentucky moved the other way. Those four changes left Coolidge with most of the territory Harding had carried.",
    "1928": "Al Smith brought Massachusetts and Rhode Island into the Democratic column. Hoover made larger gains to the south, including Florida, North Carolina, Tennessee, Texas and Virginia. Wisconsin’s thirteen votes returned to the Republicans after La Follette’s run.",
    "1932": "Thirty-four states changed their leading party. The scale is easier to see by finding the six that stayed with Hoover. Connecticut, Delaware, Maine, New Hampshire, Pennsylvania and Vermont supplied all 59 Republican votes. Roosevelt’s coalition reached from the Pacific coast through the industrial Midwest to New York.",
    "1936": "Roosevelt added Connecticut, Delaware, New Hampshire and Pennsylvania. Their 51 electoral votes account for the entire increase from his first victory. Maine’s five and Vermont’s three were all that remained for Alf Landon. The campaign handbill and the photograph of a migrant family tell very different stories about economic recovery.",
    "1940": "Maine and Vermont stayed Republican, joined by eight states that had backed Roosevelt in 1936. From the Dakotas south through Nebraska and Kansas the change forms a continuous band. Roosevelt kept the entire Pacific coast and won a third term.",
    "1944": "Michigan returned to Roosevelt with nineteen votes. Ohio, Wisconsin and Wyoming went to Thomas Dewey with forty between them. A closer look at the House and the presidential map shows two different measures of party strength in this wartime election.",
    "1948": "Strom Thurmond carried Alabama, Louisiana, Mississippi and South Carolina and received a further vote in Tennessee. Truman took Ohio and Wisconsin back from the Republicans while losing New York and Pennsylvania to Dewey. A Democratic victory nationwide included substantial losses in two different regions.",
    "1952": "Follow the four states Thurmond carried in 1948. All four returned to the Democratic presidential column for Adlai Stevenson. Eisenhower meanwhile carried Florida, Tennessee, Texas and Virginia along with most of the West and much of the industrial North.",
    "1956": "In the rematch Eisenhower gained Kentucky, Louisiana and West Virginia while Missouri went to Stevenson. Alabama remained Democratic on the map, yet one elector voted for Walter B. Jones. A different division of votes can matter even where the leading party stays the same.",
    "1960": "Alaska and Hawaii each cast three votes in their first presidential election. Alaska backed Nixon and Hawaii backed Kennedy. Harry Byrd’s fifteen votes came from three places. Mississippi supplied eight, Alabama six and Oklahoma one. Oklahoma still gave Nixon the other seven.",
    "1964": "The District of Columbia cast its first three presidential votes for Johnson. Goldwater won his home state of Arizona and five Southern states. Georgia moved directly from Kennedy to Goldwater. In Alabama and Mississippi the 1960 comparison starts with electors who backed Harry Byrd.",
    "1968": "George Wallace won Alabama, Arkansas, Georgia, Louisiana and Mississippi. Those states accounted for 45 of his 46 votes. The last came from North Carolina, where twelve electors voted for Nixon. Hubert Humphrey held New York, Pennsylvania and Michigan despite a large movement toward Nixon elsewhere.",
    "1972": "Nixon took all five states that had backed Wallace, together with large Democratic states including New York and Pennsylvania. Massachusetts and the District of Columbia supplied McGovern’s seventeen votes. In Virginia eleven electors backed Nixon and one chose Libertarian John Hospers.",
    "1976": "Carter carried every former Confederate state except Virginia. He also won New York, Pennsylvania, Ohio and Wisconsin. Washington stayed Republican but divided its nine votes between Gerald Ford and Ronald Reagan, eight to one. A split can occur within a party.",
    "1980": "Reagan won California, which had already backed Ford, and added Texas, New York, Pennsylvania and Ohio. Carter kept Georgia, Hawaii, Maryland, Minnesota, Rhode Island, West Virginia and the District of Columbia. Those seven jurisdictions account for all 49 of his electoral votes.",
    "1984": "Minnesota gave its ten votes to Walter Mondale. The District of Columbia gave him three. Reagan added the other five states Carter had carried. Compare the elector counts as well as the colors. California, already Republican in 1980, grew from 45 votes to 47.",
    "1988": "Iowa, Oregon, Washington and Wisconsin joined the Democratic column along with five other states. In West Virginia five electors backed Michael Dukakis and one chose his running mate, Lloyd Bentsen, for president. Both choices appear under the same party color.",
    "1992": "California’s 54 votes went Democratic after backing the Republican ticket in each of the previous six elections. Clinton also took Ohio, Georgia, Montana and Vermont. Ross Perot drew millions of popular votes without a single electoral vote, so his support leaves no color on this map.",
    "1996": "Clinton gained Florida’s 25 votes and Arizona’s eight while losing Colorado, Georgia and Montana to Bob Dole. Those three states carried 24 votes altogether. The exchange explains the rise from 370 to 379 electoral votes despite a decline in the number of states Clinton won.",
    "2000": "Florida’s 25 votes moved from Clinton to George W. Bush, as did Tennessee’s eleven and West Virginia’s five. In the District of Columbia two votes went to Al Gore and one elector abstained. That is why the recorded presidential vote sums to 537 out of 538.",
    "2004": "Bush gained Iowa and New Mexico while John Kerry took New Hampshire. Minnesota’s Democratic color conceals a different detail. Nine electors voted for Kerry and one for his running mate, John Edwards, for president. The recorded allocation preserves that choice.",
    "2008": "Indiana, North Carolina and Virginia joined six other states in moving from Bush to Obama. Nebraska kept a Republican lead but divided four votes for John McCain and one for Obama. That fifth vote came from the Second Congressional District.",
    "2012": "Indiana and North Carolina went back to the Republicans. Nebraska’s five votes all went to Mitt Romney, ending the split visible in 2008. Even where the winner stayed the same, the weight of states changed. Texas rose from 34 electoral votes to 38.",
    "2016": "Michigan, Pennsylvania and Wisconsin moved from Obama to Trump alongside Florida, Iowa and Ohio. Maine kept a Democratic lead, with its Second District supplying one vote for Trump. Seven presidential votes went to other candidates across Hawaii, Texas and Washington. The certificates record the individual choices.",
    "2020": "Arizona, Georgia, Michigan, Pennsylvania and Wisconsin moved to Biden. Maine again divided three Democratic votes to one Republican vote. Nebraska split for the first time since 2008, giving Biden one and Trump four. The state certificates distinguish those divisions from individual defections in 2016.",
    "2024": "Trump regained Arizona, Georgia, Michigan, Pennsylvania and Wisconsin and added Nevada. Those six states supplied 77 electoral votes at their new weights. Maine and Nebraska kept the same party divisions as in 2020. Pennsylvania fell from twenty electors to nineteen, while Michigan fell from sixteen to fifteen."
  };
  const pictures = {
    "1789": [
      {
        "src": "/assets/office-evidence/john-adams-vice-president-1789-evidence-2.jpg",
        "width": 960,
        "height": 450,
        "caption": "Cox pictured Adams at Washington’s inauguration on April 30, 1789, nine days after the vice president first took the Senate chair.",
        "alt": "A mural shows Washington raising his hand to take the oath at Federal Hall with John Adams standing beside him.",
        "credit": "Mural by Allyn Cox, 1973–1974 · photograph by Architect of the Capitol",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Flickr_-_USCapitol_-_Washington%27s_Inauguration,_1789.jpg",
        "sourceId": "MAP_ART_1789_1"
      },
      {
        "src": "/assets/elections/1789-electoral-count.jpg",
        "width": 1277,
        "height": 2010,
        "caption": "The first count in the Senate · 1789",
        "alt": "Printed page 4 of the 1876 compilation. The Senate count records 69 votes for George Washington and 34 for John Adams. The next lines describe sending messengers to both men.",
        "credit": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office · 1876",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=4",
        "sourceId": "MAP_ART_1789_2"
      }
    ],
    "1792": [
      {
        "src": "/assets/party-evolution/washington.jpg",
        "width": 960,
        "height": 1542,
        "caption": "George Washington’s Lansdowne Portrait",
        "alt": "Gilbert Stuart painted Washington in 1796, near the end of the first presidency.",
        "credit": "Gilbert Stuart, Smithsonian National Portrait Gallery · 1796",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gilbert_Stuart%2C_George_Washington_(Lansdowne_portrait%2C_1796).jpg",
        "sourceId": "EVOLUTION_WASHINGTON"
      },
      {
        "src": "/assets/officeholders/john-adams-vice-president-1789.jpg",
        "width": 250,
        "height": 313,
        "caption": "Portrait of John Adams",
        "alt": "Portrait of John Adams",
        "credit": "John Trumbull",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Official_Presidential_portrait_of_John_Adams_(by_John_Trumbull,_circa_1792)_(cropped).jpg",
        "sourceId": "MAP_ART_1792_2"
      }
    ],
    "1796": [
      {
        "src": "/assets/officeholders/john-adams-president-1797.jpg",
        "width": 250,
        "height": 329,
        "caption": "Portrait of John Adams",
        "alt": "Portrait of John Adams",
        "credit": "Gilbert Stuart",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:John_Adams_A18236_(cropped).jpg",
        "sourceId": "MAP_ART_1796_1"
      },
      {
        "src": "/assets/elections/1796-electoral-count.jpg",
        "width": 1277,
        "height": 2010,
        "caption": "The count for Adams and Jefferson · 1796",
        "alt": "Printed page 5 of the 1876 compilation. The printed account follows the opening of Tennessee’s packet through the announcement of 71 votes for John Adams and 68 for Thomas Jefferson.",
        "credit": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office · 1876",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=5",
        "sourceId": "MAP_ART_1796_2"
      }
    ],
    "1800": [
      {
        "src": "/assets/officeholders/aaron-burr-vice-president-1801.jpg",
        "width": 250,
        "height": 323,
        "caption": "Portrait of Aaron Burr",
        "alt": "Portrait of Aaron Burr",
        "credit": "John Vanderlyn",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Aaron_Burr_portrait_(3x4_close_cropped).jpg",
        "sourceId": "MAP_ART_1800_1"
      },
      {
        "src": "/assets/party-history/archive-jefferson-profile.jpg",
        "width": 875,
        "height": 1024,
        "caption": "[Thomas Jefferson, head-and-shoulders portrait, right profile]",
        "alt": "Thomas Jefferson faces right in an oval profile portrait with his name printed beneath.",
        "credit": "Charles Balthazar Julien Févret de Saint-Mémin · 1804",
        "rights": "No known restrictions on publication.",
        "sourceUrl": "https://www.loc.gov/item/2007675300/",
        "sourceId": "ARCH_JEFFERSON_SAINT_MEMIN"
      }
    ],
    "1804": [
      {
        "src": "/assets/officeholders/thomas-jefferson-president-1801.jpg",
        "width": 250,
        "height": 333,
        "caption": "Portrait of Thomas Jefferson",
        "alt": "Portrait of Thomas Jefferson",
        "credit": "Rembrandt Peale",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Official_Presidential_portrait_of_Thomas_Jefferson_(by_Rembrandt_Peale,_1800)_(3x4_cropped).jpg",
        "sourceId": "MAP_ART_1804_1"
      },
      {
        "src": "/assets/elections/1804-electoral-count.jpg",
        "width": 1277,
        "height": 2010,
        "caption": "Separate ballots for president and vice president · 1804",
        "alt": "Printed page 6 of the 1876 compilation. Beneath the heading for the fifth election, separate lines give Jefferson 162 votes for president and George Clinton 162 for vice president.",
        "credit": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office · 1876",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=6",
        "sourceId": "MAP_ART_1804_2"
      }
    ],
    "1808": [
      {
        "src": "/assets/officeholders/george-clinton-vice-president-1805.jpg",
        "width": 250,
        "height": 334,
        "caption": "Portrait of George Clinton",
        "alt": "Portrait of George Clinton",
        "credit": "Ezra Ames",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:George_Clinton_by_Ezra_Ames_(3x4_cropped).jpg",
        "sourceId": "MAP_ART_1808_1"
      },
      {
        "src": "/assets/officeholders/james-madison-president-1809.jpg",
        "width": 250,
        "height": 335,
        "caption": "Portrait of James Madison",
        "alt": "Portrait of James Madison",
        "credit": "John Vanderlyn",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:James_Madison_Portrait_1816_(3x4_cropped).jpg",
        "sourceId": "MAP_ART_1808_2"
      }
    ],
    "1812": [
      {
        "src": "/assets/office-evidence/william-eustis-war-1809-document-1.jpg",
        "width": 947,
        "height": 1430,
        "caption": "Congress’s June 18, 1812, declaration set the Army’s campaign in motion.",
        "alt": "The act declares war against Britain and authorizes use of American land and naval forces.",
        "credit": "U.S. Congress · Statutes at Large, Government Publishing Office",
        "rights": "Public domain",
        "sourceUrl": "https://www.govinfo.gov/content/pkg/STATUTE-2/pdf/STATUTE-2-Pg755.pdf#page=1",
        "sourceId": "MAP_ART_1812_1"
      },
      {
        "src": "/assets/elections/1812-electoral-count.jpg",
        "width": 1277,
        "height": 2010,
        "caption": "The count during the War of 1812 · 1812",
        "alt": "Printed page 7 of the 1876 compilation. The account gives James Madison 128 votes and De Witt Clinton 89. The next section turns to the election of 1816.",
        "credit": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office · 1876",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=7",
        "sourceId": "MAP_ART_1812_2"
      }
    ],
    "1816": [
      {
        "src": "/assets/officeholders/james-monroe-president-1817.jpg",
        "width": 250,
        "height": 333,
        "caption": "Portrait of James Monroe",
        "alt": "Portrait of James Monroe",
        "credit": "Samuel Finley Breese Morse",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:James_Monroe_White_House_portrait_1819_(cropped_3x4_close).jpg",
        "sourceId": "MAP_ART_1816_1"
      },
      {
        "src": "/assets/officeholders/daniel-d-tompkins-vice-president-1817.jpg",
        "width": 250,
        "height": 333,
        "caption": "Portrait of Daniel D. Tompkins",
        "alt": "Portrait of Daniel D. Tompkins",
        "credit": "Attributed to John Wesley Jarvis (1780–1840)",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Daniel_D_Tompkins_by_John_Wesley_Jarvis_(3x4_cropped).jpg",
        "sourceId": "MAP_ART_1816_2"
      }
    ],
    "1820": [
      {
        "src": "/assets/officeholders/john-quincy-adams-president-1825.jpg",
        "width": 250,
        "height": 334,
        "caption": "Portrait of John Quincy Adams",
        "alt": "Portrait of John Quincy Adams",
        "credit": "George Peter Alexander Healy",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:John_Quincy_Adams_1858_(3x4_cropped).jpg",
        "sourceId": "MAP_ART_1820_1"
      },
      {
        "src": "/assets/elections/1820-electoral-count.jpg",
        "width": 1277,
        "height": 2010,
        "caption": "A conditional count for Missouri · 1820",
        "alt": "Printed page 8 of the 1876 compilation. The account lays out two ways of handling Missouri’s votes. Monroe wins under either count.",
        "credit": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office · 1876",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=8",
        "sourceId": "MAP_ART_1820_2"
      }
    ],
    "1824": [
      {
        "src": "/assets/party-history/archive-clay.jpg",
        "width": 821,
        "height": 1024,
        "caption": "[Henry Clay, head-and-shoulders portrait, facing front]",
        "alt": "Henry Clay faces the camera in a dark coat in a daguerreotype with a worn image surface.",
        "credit": "Mathew B. Brady · 1850",
        "rights": "No known restrictions on publication.",
        "sourceUrl": "https://www.loc.gov/item/2004663904/",
        "sourceId": "ARCH_CLAY_DAGUERREOTYPE"
      },
      {
        "src": "/assets/elections/1824-electoral-count.jpg",
        "width": 1277,
        "height": 2010,
        "caption": "The House chooses John Quincy Adams · 1824",
        "alt": "Printed page 9 of the 1876 compilation. The upper count gives Jackson 99 and Adams 84. In the House vote below it, Adams leads with 13 state delegations to Jackson’s seven and Crawford’s four.",
        "credit": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office · 1876",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=9",
        "sourceId": "MAP_ART_1824_2"
      }
    ],
    "1828": [
      {
        "src": "/assets/party-evolution/jackson.jpg",
        "width": 700,
        "height": 843,
        "caption": "Andrew Jackson in Military Dress",
        "alt": "Ralph E. W. Earl’s portrait of Andrew Jackson, 1837. Jackson won the presidency in 1828.",
        "credit": "Ralph E. W. Earl, via Wikimedia Commons · 1837",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Andrew_Jackson_by_Ralph_E._W._Earl_1837.jpg",
        "sourceId": "EVOLUTION_JACKSON"
      },
      {
        "src": "/assets/officeholders/john-quincy-adams-president-1825.jpg",
        "width": 250,
        "height": 334,
        "caption": "Portrait of John Quincy Adams",
        "alt": "Portrait of John Quincy Adams",
        "credit": "George Peter Alexander Healy",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:John_Quincy_Adams_1858_(3x4_cropped).jpg",
        "sourceId": "MAP_ART_1820_1"
      }
    ],
    "1832": [
      {
        "src": "/assets/party-history/archive-anti-masonic-convention.jpg",
        "width": 466,
        "height": 640,
        "caption": "AntiMasonic Convention in Valdimor [on the] corner-stone march",
        "alt": "A satirical illustration on a title page shows animal-headed delegates gathered around a long table at the Anti-Masonic convention.",
        "credit": "David Claypoole Johnston, artist, Charles Bradlee, publisher · 1832",
        "rights": "No known restrictions on publication.",
        "sourceUrl": "https://www.loc.gov/item/2008661749/",
        "sourceId": "ARCH_ANTIMASONIC_CONVENTION_SATIRE"
      },
      {
        "src": "/assets/elections/1832-electoral-count.jpg",
        "width": 1277,
        "height": 2010,
        "caption": "The count of Jackson’s reelection · 1832",
        "alt": "Printed page 10 of the 1876 compilation. The twelfth election entry reports Jackson’s 219 votes alongside those for Clay, Floyd and Wirt.",
        "credit": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office · 1876",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=10",
        "sourceId": "MAP_ART_1832_2"
      }
    ],
    "1836": [
      {
        "src": "/assets/office-evidence/richard-m-johnson-vice-president-1837-evidence-1.jpg",
        "width": 640,
        "height": 485,
        "caption": "Harrison and Van Buren in an 1836 campaign print. Van Buren won the presidency, but the Senate had to decide the vice presidency.",
        "alt": "A crowd watches two presidential contenders square off as boxers in a campaign cartoon.",
        "credit": "Edward Williams Clay and Henry R. Robinson · Library of Congress",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Set-to_between_the_champion_old_tip_%26_the_swell_Dutcheman_of_Kinderhook_-_1836_LCCN2008661284.jpg",
        "sourceId": "MAP_ART_1836_1"
      },
      {
        "src": "/assets/elections/1836-electoral-count.jpg",
        "width": 1277,
        "height": 2010,
        "caption": "Presidential votes and the Senate’s choice of vice president · 1836",
        "alt": "Printed page 11 of the 1876 compilation. Two lines give Van Buren 170 with Michigan or 167 without it. Below them the Senate elects Richard M. Johnson vice president, 33 to 16.",
        "credit": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office · 1876",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=11",
        "sourceId": "MAP_ART_1836_2"
      }
    ],
    "1840": [
      {
        "src": "/assets/party-history/archive-whigharrison1840.jpg",
        "width": 1024,
        "height": 482,
        "caption": "[\"Harrison & Tyler\" campaign emblem]",
        "alt": "A black-and-white emblem shows men beside a log cabin, a barrel marked Hard Cider and a flag for Harrison and Tyler.",
        "credit": "Creator uncredited · 1840",
        "rights": "No known restrictions on publication.",
        "sourceUrl": "https://www.loc.gov/item/2008661359/",
        "sourceId": "ARCH_HARRISON_TYLER_EMBLEM"
      },
      {
        "src": "/assets/party-evolution/harrison.jpg",
        "width": 898,
        "height": 1134,
        "caption": "William Henry Harrison Campaign Banner",
        "alt": "Campaign lithograph for Whig candidate William Henry Harrison, circa 1840.",
        "credit": "George Endicott, Library of Congress · Circa 1840",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:WmHHarrison-poster.jpg",
        "sourceId": "EVOLUTION_HARRISON"
      }
    ],
    "1844": [
      {
        "src": "/assets/elections/1844-polk-dallas.jpg",
        "width": 960,
        "height": 1312,
        "caption": "Polk and Dallas, Democratic campaign banner",
        "alt": "An eagle spreads its wings above wreathed portraits of Polk and Dallas between draped curtains.",
        "credit": "Nathaniel Currier · Library of Congress, 2003674555 · Wikimedia Commons · 1844",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AGrand_National_Democratic_banner._Press_onward_LCCN2003674555.jpg",
        "sourceId": "MAP_ART_1844_1"
      },
      {
        "src": "/assets/elections/1844-electoral-count.jpg",
        "width": 1277,
        "height": 2010,
        "caption": "The electoral count after the Polk campaign · 1844",
        "alt": "Printed page 12 of the 1876 compilation. The middle of the page lists Polk’s 170 votes and Clay’s 105, followed by the separate count for vice president.",
        "credit": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office · 1876",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=12",
        "sourceId": "MAP_ART_1844_2"
      }
    ],
    "1848": [
      {
        "src": "/assets/party-history/free-soil-banner.jpg",
        "width": 472,
        "height": 640,
        "caption": "Grand democratic free soil banner",
        "alt": "Campaign lithograph for Martin Van Buren and Charles Francis Adams. Library of Congress reproduction LC-DIG-pga-08990. 472×640 archival JPEG.",
        "credit": "N. Currier, Library of Congress Prints and Photographs Division · 1848",
        "rights": "No known restrictions on publication",
        "sourceUrl": "https://www.loc.gov/item/2001700249/",
        "sourceId": "HIST_FREE_SOIL_PRINT"
      },
      {
        "src": "/assets/officeholders/zachary-taylor-president-1849.jpg",
        "width": 250,
        "height": 335,
        "caption": "Portrait of Zachary Taylor",
        "alt": "Portrait of Zachary Taylor",
        "credit": "Photographer unidentified, possibly Maguire of New Orleans. Adaptation by Bea o",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zachary_Taylor_restored_(3x4_cropped).jpg",
        "sourceId": "MAP_ART_1848_2"
      }
    ],
    "1852": [
      {
        "src": "/assets/elections/1852-pierce-king.png",
        "width": 960,
        "height": 1365,
        "caption": "Pierce and King, Democratic campaign poster",
        "alt": "An eagle and a ring of stars crown portraits of Franklin Pierce and William King on a striped banner.",
        "credit": "Artist unidentified · Library of Congress, cph.3b50361 · Wikimedia Commons · 1852",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3A1852DemocraticPoster.png",
        "sourceId": "MAP_ART_1852_1"
      },
      {
        "src": "/assets/elections/1852-electoral-count.jpg",
        "width": 1277,
        "height": 2010,
        "caption": "The count for Pierce and Scott · 1852",
        "alt": "Printed page 13 of the 1876 compilation. The printed presidential tally gives Franklin Pierce 254 votes and Winfield Scott 42.",
        "credit": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office · 1876",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=13",
        "sourceId": "MAP_ART_1852_2"
      }
    ],
    "1856": [
      {
        "src": "/assets/party-history/archive-fremont1856.jpg",
        "width": 1024,
        "height": 737,
        "caption": "Col. John C. Fremont, Republican candidate for the President of the United States",
        "alt": "A print shows Republican candidate John C. Frémont on a rearing horse in a rocky landscape.",
        "credit": "Baker & Godwin, publisher · 1856",
        "rights": "No known restrictions on publication.",
        "sourceUrl": "https://www.loc.gov/item/2003689275/",
        "sourceId": "ARCH_FREMONT_REPUBLICAN_PRINT"
      },
      {
        "src": "/assets/party-history/archive-citizen-know-nothing.jpg",
        "width": 796,
        "height": 1024,
        "caption": "Uncle Sam's youngest son, Citizen Know Nothing / Sarony & Co., lith., 117 Fulton St., N.Y.",
        "alt": "A man in a broad hat appears within an ornamental frame with American symbols and the words Citizen Know Nothing.",
        "credit": "Sarony & Co., lithographers, Williams, Stevens, Williams & Co., publisher · 1854",
        "rights": "No known restrictions on publication.",
        "sourceUrl": "https://www.loc.gov/item/2003689281/",
        "sourceId": "ARCH_CITIZEN_KNOW_NOTHING"
      }
    ],
    "1860": [
      {
        "src": "/assets/party-history/archive-bell-everett.jpg",
        "width": 1072,
        "height": 1912,
        "caption": "Union electoral ticket. For President, John Bell, of Tennessee. For Vice-President, Edward Everett, of Massachusetts. [Ohio campaign ticket]",
        "alt": "An Ohio Union electoral ticket names John Bell for president, Edward Everett for vice president and a slate of electors.",
        "credit": "Creator uncredited · 1860",
        "rights": "No known restrictions on use or reproduction.",
        "sourceUrl": "https://www.loc.gov/item/scsm000841/",
        "sourceId": "ARCH_BELL_EVERETT_OHIO_TICKET"
      },
      {
        "src": "/assets/office-evidence/john-c-breckinridge-vice-president-1857-record-3.jpg",
        "width": 941,
        "height": 1480,
        "caption": "The tellers reported 180 electoral votes for Lincoln and 72 for the vice president presiding over the count.",
        "alt": "The heading for February 13, 1861, introduces the tellers and a list of four presidential vote totals.",
        "credit": "U.S. Congress · Counting the electoral votes, 1876 compilation, U.S. Government Publishing Office",
        "rights": "Public domain",
        "sourceUrl": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=14",
        "sourceId": "MAP_ART_1860_2"
      }
    ],
    "1864": [
      {
        "src": "/assets/party-history/archive-lincoln-johnson.jpg",
        "width": 1647,
        "height": 3668,
        "caption": "Lincoln and Johnson Union Ticket. One flag, one country, one government. [Massachusetts campaign ticket]",
        "alt": "A Massachusetts ticket names Lincoln and Johnson above a United States flag and lists the slate of electors.",
        "credit": "Creator uncredited · 1864",
        "rights": "No known restrictions on use or reproduction.",
        "sourceUrl": "https://www.loc.gov/item/scsm000292/",
        "sourceId": "ARCH_LINCOLN_JOHNSON_TICKET"
      },
      {
        "src": "/assets/party-history/archive-radical-democracy-banner.jpg",
        "width": 774,
        "height": 1024,
        "caption": "Grand banner of the radical democracy, for 1864",
        "alt": "A color campaign banner frames John C. Frémont and John Cochrane beneath an eagle and between United States flags.",
        "credit": "Currier & Ives · 1864",
        "rights": "No known restrictions on publication.",
        "sourceUrl": "https://www.loc.gov/item/2003656576/",
        "sourceId": "ARCH_RADICAL_DEMOCRACY_LOC_BANNER"
      }
    ],
    "1868": [
      {
        "src": "/assets/elections/1868-grant-colfax.jpg",
        "width": 960,
        "height": 714,
        "caption": "Grant and Colfax campaign flag",
        "alt": "The two nominees appear together in the blue field of a striped flag, with Grant and Colfax printed beneath.",
        "credit": "Maker unidentified · Heritage Auctions · Wikimedia Commons · 1868",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AGrant_and_Colfax_jugate_flag_banner.jpg",
        "sourceId": "MAP_ART_1868_1"
      },
      {
        "src": "/assets/officeholders/ulysses-s-grant-president-1869.jpg",
        "width": 250,
        "height": 333,
        "caption": "Portrait of Ulysses S. Grant",
        "alt": "Portrait of Ulysses S. Grant",
        "credit": "Mathew Benjamin Brady",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ulysses_S_Grant_by_Brady_c1870-restored_(3x4_cropped).jpg",
        "sourceId": "MAP_ART_1868_2"
      }
    ],
    "1872": [
      {
        "src": "/assets/party-history/archive-liberal-republican-banner.jpg",
        "width": 800,
        "height": 1024,
        "caption": "Grand National Liberal Republican banner for 1872",
        "alt": "An ornamental banner holds portraits of Horace Greeley and B. Gratz Brown beneath flags, shields and a Liberty figure.",
        "credit": "Currier & Ives · 1872",
        "rights": "No known restrictions on publication.",
        "sourceUrl": "https://www.loc.gov/item/2003656592/",
        "sourceId": "ARCH_GREELEY_BROWN_BANNER"
      },
      {
        "src": "/assets/officeholders/ulysses-s-grant-president-1869.jpg",
        "width": 250,
        "height": 333,
        "caption": "Portrait of Ulysses S. Grant",
        "alt": "Portrait of Ulysses S. Grant",
        "credit": "Mathew Benjamin Brady",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ulysses_S_Grant_by_Brady_c1870-restored_(3x4_cropped).jpg",
        "sourceId": "MAP_ART_1868_2"
      }
    ],
    "1876": [
      {
        "src": "/assets/party-evolution/commission.jpg",
        "width": 800,
        "height": 588,
        "caption": "The Electoral Commission Hears the Florida Case",
        "alt": "A period engraving depicts the commission hearing objections to Florida’s electoral votes in February 1877.",
        "credit": "Frank Leslie’s Illustrated Newspaper, via Wikimedia Commons · February 1877",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Electoral_Commission_%22Florida_Case%22_is_seen_in_the_Supreme_Court_Chambers_with_Hon._Davis_Dudley_Field_opening_on_behalf_of_the_Tilden_objectors%2C_1877.jpg",
        "sourceId": "EVOLUTION_COMMISSION"
      },
      {
        "src": "/assets/office-evidence/alphonso-taft-justice-1876-evidence-2.jpg",
        "width": 960,
        "height": 673,
        "caption": "Frost’s partisan cartoon accused Democrats of forcing a Black man to vote their ticket. It appeared weeks before the election for which Taft issued instructions on intimidation.",
        "alt": "Two armed white men hold pistols to a Black voter in a political cartoon about coercion at the polls.",
        "credit": "A. B. Frost · Harper’s Weekly, October 21, 1876, p. 848",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:%27Of_Course_He_Wants_To_Vote_The_Democratic_Ticket%27_(October_1876),_Harper%27s_Weekly.jpg",
        "sourceId": "MAP_ART_1876_2"
      }
    ],
    "1880": [
      {
        "src": "/assets/elections/1880-garfield-arthur.jpg",
        "width": 960,
        "height": 746,
        "caption": "Garfield and Arthur, Republican presidential ticket",
        "alt": "Paired busts of James Garfield and Chester Arthur with their names and the offices each sought.",
        "credit": "Vic Arnold · A. S. Seer’s Printing Establishment · Library of Congress, 2006678622 · Wikimedia Commons · 1880",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AJames_A._Garfield_Republican_candidate_for_president_-_Chester_A._Arthur_Republican_candidate_for_vice_president_-_Vic_Arnold._LCCN2006678622.jpg",
        "sourceId": "MAP_ART_1880_1"
      },
      {
        "src": "/assets/officeholders/james-a-garfield-president-1881.jpg",
        "width": 250,
        "height": 333,
        "caption": "Portrait of James A. Garfield",
        "alt": "Portrait of James A. Garfield",
        "credit": "Brady-Handy Photograph Collection, Library of Congress",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:James_Abram_Garfield,_photo_portrait_seated_(3x4_cropped_b).jpg",
        "sourceId": "MAP_ART_1880_2"
      }
    ],
    "1884": [
      {
        "src": "/assets/elections/1884-cleveland-hendricks.png",
        "width": 960,
        "height": 642,
        "caption": "Cleveland and Hendricks campaign poster",
        "alt": "Flags frame Grover Cleveland and Thomas Hendricks beneath a hovering eagle.",
        "credit": "J. H. Bufford’s Sons, Boston · Library of Congress · Wikimedia Commons · 1884",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3A1884DemocraticPoster.png",
        "sourceId": "MAP_ART_1884_1"
      },
      {
        "src": "/assets/officeholders/grover-cleveland-president-1885.jpg",
        "width": 250,
        "height": 333,
        "caption": "Portrait of Grover Cleveland",
        "alt": "Portrait of Grover Cleveland",
        "credit": "Charles Milton Bell",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Grover_Cleveland_by_Charles_Milton_Bell_color_change_(3x4_cropped_b).jpg",
        "sourceId": "MAP_ART_1884_2"
      }
    ],
    "1888": [
      {
        "src": "/assets/elections/1888-harrison-morton.jpg",
        "width": 960,
        "height": 1785,
        "caption": "Harrison and Morton campaign ribbon",
        "alt": "A silk ribbon places portraits above the names Harrison and Morton, with the word Protection at the top.",
        "credit": "Maker unidentified · Cooper Hewitt, Smithsonian Design Museum · Wikimedia Commons · 1888",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ACampaign_Ribbon_%28USA%29%2C_1888_%28CH_18800035%29.jpg",
        "sourceId": "MAP_ART_1888_1"
      },
      {
        "src": "/assets/office-evidence/charles-s-fairchild-treasury-1887-evidence-2.png",
        "width": 740,
        "height": 986,
        "caption": "Democrats put the question of what to do about the surplus at the top of this 1888 campaign poster.",
        "alt": "An eagle spreads its wings above portraits of Cleveland and Thurman under the words “Tariff Reform.”",
        "credit": "Artist unidentified · Library of Congress, Prints and Photographs Division",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:1888TariffReform.png",
        "sourceId": "MAP_ART_1888_2"
      }
    ],
    "1892": [
      {
        "src": "/assets/party-history/weaver-peoples-party-sun-button.png",
        "width": 436,
        "height": 377,
        "caption": "People’s Party rising-sun campaign button, 1892",
        "alt": "A black sun rises over the words People’s Party on a small round cream-colored campaign button.",
        "credit": "People’s Party · maker unidentified · via Wikimedia Commons · 1892",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3APeople%27s_Party_button.png",
        "sourceId": "LOCAL_ID_POP_BUTTON"
      },
      {
        "src": "/assets/party-history/james-b-weaver.jpg",
        "width": 418,
        "height": 640,
        "caption": "James B. Weaver, Brady-Handy portrait",
        "alt": "Seated portrait of the 1880 Greenback-Labor nominee. Library of Congress reproduction LC-DIG-cwpbh-03668. 418×640 archival JPEG.",
        "credit": "Brady-Handy Photograph Collection, Library of Congress Prints and Photographs Division · Between 1870 and 1880",
        "rights": "Public domain",
        "sourceUrl": "https://www.loc.gov/item/2017893439/",
        "sourceId": "HIST_GREENBACK_WEAVER"
      }
    ],
    "1896": [
      {
        "src": "/assets/party-evolution/mckinley.jpg",
        "width": 442,
        "height": 575,
        "caption": "William McKinley, Circa 1896",
        "alt": "Frederick Gutekunst’s portrait of Republican candidate William McKinley, circa 1896.",
        "credit": "Frederick Gutekunst, Library of Congress · Circa 1896",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:WmMcKinley.jpg",
        "sourceId": "EVOLUTION_MCKINLEY"
      },
      {
        "src": "/assets/officeholders/william-jennings-bryan-state-1913.jpg",
        "width": 250,
        "height": 316,
        "caption": "Portrait of William Jennings Bryan",
        "alt": "Portrait of William Jennings Bryan",
        "credit": "Harris & Ewing",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Portrait_of_Secretary_William_Jennings_Bryan_of_Nebraska,_1913.jpeg",
        "sourceId": "MAP_ART_1896_2"
      }
    ],
    "1900": [
      {
        "src": "/assets/elections/1900-mckinley-roosevelt.jpg",
        "width": 960,
        "height": 807,
        "caption": "The Administration’s Promises Have Been Kept, detail",
        "alt": "William McKinley and Theodore Roosevelt beneath draped flags in a detail of a Republican poster.",
        "credit": "Artist unidentified · Republican campaign poster · Wikimedia Commons · 1900",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AThe_Administration%27s_Promises_Have_Been_Kept_%28cropped%29.jpg",
        "sourceId": "MAP_ART_1900_1"
      },
      {
        "src": "/assets/office-evidence/theodore-roosevelt-vice-president-1901-evidence-2.jpg",
        "width": 960,
        "height": 1339,
        "caption": "A souvenir of the March 4 inauguration pairs the president with the new presiding officer of the Senate.",
        "alt": "Portraits of William McKinley and Theodore Roosevelt flank an eagle and shield in an engraved frame.",
        "credit": "Engraver unidentified · Inaugural Souvenir, 1901, via Internet Archive",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:President_William_McKinley_and_Vice_President_Theodore_Roosevelt,_Inaugural_Souvenir.jpg",
        "sourceId": "MAP_ART_1900_2"
      }
    ],
    "1904": [
      {
        "src": "/assets/officeholders/theodore-roosevelt-president-1901.jpg",
        "width": 250,
        "height": 313,
        "caption": "Portrait of Theodore Roosevelt",
        "alt": "Portrait of Theodore Roosevelt",
        "credit": "Library of Congress, restored by Adam Cuerden",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Theodore_Roosevelt_by_the_Pach_Bros_(4x5_cropped).jpg",
        "sourceId": "MAP_ART_1904_1"
      },
      {
        "src": "/assets/officeholders/charles-w-fairbanks-vice-president-1905.jpg",
        "width": 250,
        "height": 332,
        "caption": "Portrait of Charles W. Fairbanks",
        "alt": "Portrait of Charles W. Fairbanks",
        "credit": "E. Chickering and Co. of Boston",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Charles_W._Fairbanks_(3x4_cropped).jpg",
        "sourceId": "MAP_ART_1904_2"
      }
    ],
    "1908": [
      {
        "src": "/assets/elections/1908-taft-sherman.jpg",
        "width": 960,
        "height": 607,
        "caption": "The Nation’s Choice, Taft and Sherman postcard",
        "alt": "William Taft and James Sherman flank an eagle and crossed flags on a gold-bordered postcard.",
        "credit": "Possibly Hyman · campaign postcard · Wikimedia Commons · 1908",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AThe_Nations_Choice_Taft_Sherman_1908_Hyman.jpg",
        "sourceId": "MAP_ART_1908_1"
      },
      {
        "src": "/assets/officeholders/william-howard-taft-president-1909.jpg",
        "width": 250,
        "height": 334,
        "caption": "Portrait of William Howard Taft",
        "alt": "Portrait of William Howard Taft",
        "credit": "Pach Brothers, restored by Adam Cuerden",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:William_Howard_Taft_by_Pach_Brothers_(3x4_ropped).jpg",
        "sourceId": "MAP_ART_1908_2"
      }
    ],
    "1912": [
      {
        "src": "/assets/party-history/archive-roosevelt-chicago.jpg",
        "width": 1024,
        "height": 747,
        "caption": "Crowd listening to T.R. [Theodore Roosevelt] speak, Chicago",
        "alt": "An elevated view shows a dense crowd of people gathered in a Chicago street to hear Theodore Roosevelt.",
        "credit": "Bain News Service · 1912",
        "rights": "No known restrictions on publication.",
        "sourceUrl": "https://www.loc.gov/item/2014690550/",
        "sourceId": "ARCH_ROOSEVELT_CHICAGO_CROWD"
      },
      {
        "src": "/assets/officeholders/woodrow-wilson-president-1913.jpg",
        "width": 250,
        "height": 333,
        "caption": "Portrait of Woodrow Wilson",
        "alt": "Portrait of Woodrow Wilson",
        "credit": "Harris & Ewing",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:President_Woodrow_Wilson_Harris_%26_Ewing_(3x4_cropped_c).jpg",
        "sourceId": "MAP_ART_1912_2"
      }
    ],
    "1916": [
      {
        "src": "/assets/elections/1916-suffrage-parade.png",
        "width": 960,
        "height": 767,
        "caption": "Suffrage marchers in New York City",
        "alt": "Women in a parade carry a banner saying President Wilson favors votes for women.",
        "credit": "George Grantham Bain · Library of Congress · Wikimedia Commons · Circa 1916",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ASuffragettes_parading_with_banner.png",
        "sourceId": "MAP_ART_1916_1"
      },
      {
        "src": "/assets/officeholders/thomas-r-marshall-vice-president-1913.jpg",
        "width": 250,
        "height": 333,
        "caption": "Portrait of Thomas R. Marshall",
        "alt": "Portrait of Thomas R. Marshall",
        "credit": "Harris & Ewing",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Thomas_Riley_Marshall_headshot_(3x4).jpg",
        "sourceId": "MAP_ART_1916_2"
      }
    ],
    "1920": [
      {
        "src": "/assets/party-history/suffrage-ratification-banner.jpg",
        "width": 640,
        "height": 462,
        "caption": "Alice Paul unfurls the ratification banner",
        "alt": "The completed banner at National Woman’s Party headquarters in Washington, D.C. Library of Congress digital ID hec.30267. 640×462 archival JPEG.",
        "credit": "Harris & Ewing, Library of Congress Prints and Photographs Division · 1920",
        "rights": "Public domain",
        "sourceUrl": "https://www.loc.gov/resource/hec.30267/",
        "sourceId": "HIST_NWP_BANNER"
      },
      {
        "src": "/assets/officeholders/warren-g-harding-president-1921.jpg",
        "width": 250,
        "height": 333,
        "caption": "Portrait of Warren G. Harding",
        "alt": "Portrait of Warren G. Harding",
        "credit": "Harris & Ewing",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Warren_G_Harding-Harris_%26_Ewing_(3x4_cropped).jpg",
        "sourceId": "MAP_ART_1920_2"
      }
    ],
    "1924": [
      {
        "src": "/assets/party-history/lafollette-first-radio-campaign-speech-1924.jpg",
        "width": 746,
        "height": 1024,
        "caption": "Robert M. La Follette at his first radio campaign speech",
        "alt": "Robert M. La Follette gestures with both hands beside a round radio microphone.",
        "credit": "National Photo Company · September 1, 1924",
        "rights": "No known restrictions on publication.",
        "sourceUrl": "https://www.loc.gov/pictures/item/2016849480/",
        "sourceId": "LOCAL_CO_FL_LAFOLLETTE_RADIO"
      },
      {
        "src": "/assets/office-evidence/charles-g-dawes-vice-president-1925-archive-1.jpg",
        "width": 391,
        "height": 808,
        "caption": "Calvin Coolidge and Charles Dawes in 1924, the year they won the election together.",
        "alt": "Coolidge and Dawes stand beside each other in dark suits outdoors.",
        "credit": "National Photo Company · Library of Congress",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Coolidge-Dawes.jpg",
        "sourceId": "MAP_ART_1924_2"
      }
    ],
    "1928": [
      {
        "src": "/assets/party-evolution/smith.jpg",
        "width": 1280,
        "height": 1569,
        "caption": "Al Smith, Governor of New York",
        "alt": "Al Smith, the Democratic nominee for president in 1928, in a Harris & Ewing portrait.",
        "credit": "Harris & Ewing, Library of Congress · Circa 1920s–1930s",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:AlfredSmith.jpg",
        "sourceId": "EVOLUTION_SMITH"
      },
      {
        "src": "/assets/officeholders/herbert-hoover-president-1929.jpg",
        "width": 250,
        "height": 333,
        "caption": "Portrait of Herbert Hoover",
        "alt": "Portrait of Herbert Hoover",
        "credit": "Library of Congress",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Unsuccessful_1932.jpg",
        "sourceId": "MAP_ART_1928_2"
      }
    ],
    "1932": [
      {
        "src": "/assets/party-evolution/roosevelt.jpg",
        "width": 1280,
        "height": 1003,
        "caption": "Franklin D. Roosevelt’s First Inaugural Address",
        "alt": "Franklin D. Roosevelt delivers his first inaugural address on March 4, 1933.",
        "credit": "FDR Presidential Library & Museum · March 4, 1933",
        "rights": "Creative Commons Attribution 2.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:FDR-First-Inaugural-1933.jpg",
        "sourceId": "EVOLUTION_ROOSEVELT"
      },
      {
        "src": "/assets/officeholders/john-nance-garner-vice-president-1933.jpg",
        "width": 250,
        "height": 333,
        "caption": "Portrait of John Nance Garner",
        "alt": "Portrait of John Nance Garner",
        "credit": "Harris & Ewing Collection",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:John_Nance_Garner_(3x4_cropped).jpg",
        "sourceId": "MAP_ART_1932_2"
      }
    ],
    "1936": [
      {
        "src": "/assets/elections/1936-roosevelt-leaflet.jpg",
        "width": 960,
        "height": 1515,
        "caption": "Don’t Be Fooled by Figures, Roosevelt reelection handbill",
        "alt": "A printed Democratic handbill urges voters to judge economic claims against their own experience.",
        "credit": "Democratic National Campaign Committee · Digital image by Centpacrr · Wikimedia Commons · 1936",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3A1936_FDR_%22Don%27t_Be_Fooled_by_Figures%22_Re-election_handbill.jpg",
        "sourceId": "MAP_ART_1936_1"
      },
      {
        "src": "/assets/party-evolution/lange.jpg",
        "width": 960,
        "height": 1248,
        "caption": "Migrant Mother, Nipomo, California",
        "alt": "Dorothea Lange photographed Florence Owens Thompson and her children in Nipomo, California, in 1936.",
        "credit": "Dorothea Lange, Farm Security Administration collection, Library of Congress · March 1936",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lange-MigrantMother02.jpg",
        "sourceId": "EVOLUTION_LANGE"
      }
    ],
    "1940": [
      {
        "src": "/assets/officeholders/henry-a-wallace-vice-president-1941.jpg",
        "width": 250,
        "height": 332,
        "caption": "Portrait of Henry A. Wallace",
        "alt": "Portrait of Henry A. Wallace",
        "credit": "D. N. Townsend",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Henry-A.-Wallace-Townsend_(3x4_cropped).jpeg",
        "sourceId": "MAP_ART_1940_1"
      },
      {
        "src": "/assets/officeholders/franklin-d-roosevelt-president-1933.jpg",
        "width": 250,
        "height": 333,
        "caption": "Portrait of Franklin D. Roosevelt",
        "alt": "Portrait of Franklin D. Roosevelt",
        "credit": "Leon Perskie",
        "rights": "CC BY 2.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:FDR-1944-Campaign-Portrait_(cropped).jpg",
        "sourceId": "MAP_ART_1940_2"
      }
    ],
    "1944": [
      {
        "src": "/assets/party-evolution/war.jpg",
        "width": 960,
        "height": 1242,
        "caption": "‘We Can Do It!’ Wartime Production Poster",
        "alt": "J. Howard Miller designed this wartime production poster for Westinghouse in 1942.",
        "credit": "J. Howard Miller, Westinghouse. National Museum of American History · 1942",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:We_Can_Do_It!.jpg",
        "sourceId": "EVOLUTION_WAR"
      },
      {
        "src": "/assets/officeholders/harry-s-truman-vice-president-1945.jpg",
        "width": 250,
        "height": 334,
        "caption": "Portrait of Harry S. Truman",
        "alt": "Portrait of Harry S. Truman",
        "credit": "Edmonston Studio",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Harry_S_Truman,_bw_half-length_photo_portrait,_facing_front,_1945_(3x4_tilted_cropped).jpg",
        "sourceId": "MAP_ART_1944_2"
      }
    ],
    "1948": [
      {
        "src": "/assets/party-evolution/truman.jpg",
        "width": 800,
        "height": 674,
        "caption": "Harry Truman on a Whistle-Stop Campaign Tour",
        "alt": "Harry Truman speaks from a train during the 1948 presidential campaign.",
        "credit": "Harry S. Truman Presidential Library & Museum · 1948",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://www.trumanlibrary.gov/photograph-records/2012-384",
        "sourceId": "EVOLUTION_TRUMAN"
      },
      {
        "src": "/assets/party-history/archive-wallace-soil.jpg",
        "width": 1024,
        "height": 818,
        "caption": "Henry A. Wallace and the southwestern Dust Bowl program, 1937",
        "alt": "Henry A. Wallace stands at left beside Roy I. Kimmel and M. L. Wilson at the announcement of a federal soil program.",
        "credit": "Harris & Ewing · June 2, 1937",
        "rights": "No known restrictions on publication.",
        "sourceUrl": "https://www.loc.gov/item/2016871774/",
        "sourceId": "ARCH_HENRY_WALLACE_DUST_BOWL"
      }
    ],
    "1952": [
      {
        "src": "/assets/officeholders/dwight-d-eisenhower-president-1953.jpg",
        "width": 250,
        "height": 327,
        "caption": "Portrait of Dwight D. Eisenhower",
        "alt": "Portrait of Dwight D. Eisenhower",
        "credit": "White House",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dwight_D._Eisenhower,_official_photo_portrait,_May_29,_1959_(cropped)(3).jpg",
        "sourceId": "MAP_ART_1952_1"
      },
      {
        "src": "/assets/officeholders/richard-nixon-vice-president-1953.jpg",
        "width": 250,
        "height": 329,
        "caption": "Portrait of Richard Nixon",
        "alt": "Portrait of Richard Nixon",
        "credit": "Louis Fabian Bachrach, Jr",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Richard_Nixon_In_1960_(3x4_cropped)_(cropped).jpg",
        "sourceId": "MAP_ART_1952_2"
      }
    ],
    "1956": [
      {
        "src": "/assets/party-evolution/eisenhower.jpg",
        "width": 1280,
        "height": 1598,
        "caption": "Dwight D. Eisenhower’s Official Portrait",
        "alt": "Dwight D. Eisenhower’s 1959 White House portrait, during his second term.",
        "credit": "The White House, Eisenhower Presidential Library · May 29, 1959",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dwight_D._Eisenhower%2C_official_photo_portrait%2C_May_29%2C_1959.jpg",
        "sourceId": "EVOLUTION_EISENHOWER"
      },
      {
        "src": "/assets/officeholders/richard-nixon-vice-president-1953.jpg",
        "width": 250,
        "height": 329,
        "caption": "Portrait of Richard Nixon",
        "alt": "Portrait of Richard Nixon",
        "credit": "Louis Fabian Bachrach, Jr",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Richard_Nixon_In_1960_(3x4_cropped)_(cropped).jpg",
        "sourceId": "MAP_ART_1952_2"
      }
    ],
    "1960": [
      {
        "src": "/assets/officeholders/john-f-kennedy-president-1961.jpg",
        "width": 250,
        "height": 324,
        "caption": "Portrait of John F. Kennedy",
        "alt": "Portrait of John F. Kennedy",
        "credit": "Cecil W. Stoughton",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:John_F._Kennedy,_White_House_color_photo_portrait.jpg",
        "sourceId": "MAP_ART_1960_1"
      },
      {
        "src": "/assets/party-evolution/nixon.jpg",
        "width": 960,
        "height": 1280,
        "caption": "Richard Nixon’s Presidential Portrait",
        "alt": "Richard Nixon’s presidential portrait from 1972. He first won the White House in 1968.",
        "credit": "U.S. Army Audiovisual Center, National Archives · June 1, 1972",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Richard_Nixon_presidential_portrait_(1).jpg",
        "sourceId": "EVOLUTION_NIXON"
      }
    ],
    "1964": [
      {
        "src": "/assets/party-evolution/goldwater.png",
        "width": 924,
        "height": 278,
        "caption": "Goldwater–Miller Campaign Sticker",
        "alt": "Barry Goldwater and William Miller’s 1964 Republican campaign used this bumper sticker.",
        "credit": "Goldwater–Miller campaign, via Wikimedia Commons · 1964",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Barry_Goldwater_presidential_campaign%2C_1964.png",
        "sourceId": "EVOLUTION_GOLDWATER"
      },
      {
        "src": "/assets/officeholders/lyndon-b-johnson-president-1963.jpg",
        "width": 250,
        "height": 332,
        "caption": "Portrait of Lyndon B. Johnson",
        "alt": "Portrait of Lyndon B. Johnson",
        "credit": "Arnold Newman",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:37_Lyndon_Johnson_3x4.jpg",
        "sourceId": "MAP_ART_1964_2"
      }
    ],
    "1968": [
      {
        "src": "/assets/party-evolution/wallace.jpg",
        "width": 1280,
        "height": 917,
        "caption": "George Wallace at the University of Alabama",
        "alt": "George Wallace attempts to block university integration in 1963. He later ran for president in 1968.",
        "credit": "Warren K. Leffler, U.S. News & World Report collection, Library of Congress · June 11, 1963",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Wallace_at_University_of_Alabama_edit2.jpg",
        "sourceId": "EVOLUTION_WALLACE"
      },
      {
        "src": "/assets/officeholders/hubert-h-humphrey-vice-president-1965.jpg",
        "width": 250,
        "height": 339,
        "caption": "Portrait of Hubert H. Humphrey",
        "alt": "Portrait of Hubert H. Humphrey",
        "credit": "United States Secret Service",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hubert_Humphrey_vice_presidential_portrait_color02_(Cropped).jpg",
        "sourceId": "MAP_ART_1968_2"
      }
    ],
    "1972": [
      {
        "src": "/assets/party-evolution/nixon.jpg",
        "width": 960,
        "height": 1280,
        "caption": "Richard Nixon’s Presidential Portrait",
        "alt": "Richard Nixon’s presidential portrait from 1972. He first won the White House in 1968.",
        "credit": "U.S. Army Audiovisual Center, National Archives · June 1, 1972",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Richard_Nixon_presidential_portrait_(1).jpg",
        "sourceId": "EVOLUTION_NIXON"
      },
      {
        "src": "/assets/officeholders/spiro-t-agnew-vice-president-1969.jpg",
        "width": 250,
        "height": 321,
        "caption": "Portrait of Spiro T. Agnew",
        "alt": "Portrait of Spiro T. Agnew",
        "credit": "Creator unidentified",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Spiro_Agnew.jpg",
        "sourceId": "MAP_ART_1972_2"
      }
    ],
    "1976": [
      {
        "src": "/assets/party-evolution/carter.jpg",
        "width": 960,
        "height": 1336,
        "caption": "Jimmy Carter’s Official Portrait",
        "alt": "Jimmy Carter in his January 1977 official portrait, following the 1976 election.",
        "credit": "The White House, Library of Congress · January 31, 1977",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Official_Portrait_of_Jimmy_Carter_(1977).jpg",
        "sourceId": "EVOLUTION_CARTER"
      },
      {
        "src": "/assets/office-evidence/walter-f-mondale-vice-president-1977-archive-1.jpg",
        "width": 960,
        "height": 764,
        "caption": "Walter Mondale with Jimmy Carter near the presidential helicopter, January 4, 1979.",
        "alt": "Mondale and Carter face one another in conversation outdoors.",
        "credit": "White House Staff Photographers · Jimmy Carter Presidential Library",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:1979-01-04MondaleCarter.jpg",
        "sourceId": "MAP_ART_1976_2"
      }
    ],
    "1980": [
      {
        "src": "/assets/party-evolution/reagan.jpg",
        "width": 1280,
        "height": 1498,
        "caption": "Ronald Reagan’s Official Portrait",
        "alt": "Ronald Reagan’s first official portrait after winning the 1980 election.",
        "credit": "Michael Evans, The White House · February 7, 1981",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Official_Portrait_of_President_Ronald_Reagan%2C_1981.jpg",
        "sourceId": "EVOLUTION_REAGAN"
      },
      {
        "src": "/assets/officeholders/walter-f-mondale-vice-president-1977.jpg",
        "width": 250,
        "height": 319,
        "caption": "Portrait of Walter F. Mondale",
        "alt": "Portrait of Walter F. Mondale",
        "credit": "U.S. Senate Historical Office",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Walter_Mondale_1977_vice_presidential_portrait_(cropped3).jpg",
        "sourceId": "MAP_ART_1980_2"
      }
    ],
    "1984": [
      {
        "src": "/assets/party-evolution/ferraro.jpg",
        "width": 1280,
        "height": 1424,
        "caption": "Geraldine Ferraro on the House Floor",
        "alt": "Geraldine Ferraro on the House floor in 1984, the year she became the Democratic vice-presidential nominee.",
        "credit": "U.S. House of Representatives floor coverage, via C-SPAN · August 9, 1984",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Geraldine_Ferraro_on_the_House_Floor_1984.jpg",
        "sourceId": "EVOLUTION_FERRARO"
      },
      {
        "src": "/assets/officeholders/ronald-reagan-president-1981.jpg",
        "width": 250,
        "height": 328,
        "caption": "Portrait of Ronald Reagan",
        "alt": "Portrait of Ronald Reagan",
        "credit": "Michael Evans",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Official_Portrait_of_President_Reagan_1981-cropped.jpg",
        "sourceId": "MAP_ART_1984_2"
      }
    ],
    "1988": [
      {
        "src": "/assets/officeholders/george-h-w-bush-president-1989.jpg",
        "width": 250,
        "height": 326,
        "caption": "Portrait of George H. W. Bush",
        "alt": "Portrait of George H. W. Bush",
        "credit": "David Valdez",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:George_H._W._Bush_presidential_portrait_(cropped_2).jpg",
        "sourceId": "MAP_ART_1988_1"
      },
      {
        "src": "/assets/officeholders/dan-quayle-vice-president-1989.jpg",
        "width": 250,
        "height": 332,
        "caption": "Portrait of Dan Quayle",
        "alt": "Portrait of Dan Quayle",
        "credit": "Creator unidentified",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dan_Quayle_(cropped).jpg",
        "sourceId": "MAP_ART_1988_2"
      }
    ],
    "1992": [
      {
        "src": "/assets/party-evolution/clinton.jpg",
        "width": 1280,
        "height": 867,
        "caption": "Bill Clinton Takes the Presidential Oath",
        "alt": "Bill Clinton takes the presidential oath on January 20, 1993, before the congressional shift of 1994.",
        "credit": "Official White House photograph, Library of Congress · January 20, 1993",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bill_Clinton_taking_the_oath_of_office%2C_1993.jpg",
        "sourceId": "EVOLUTION_CLINTON"
      },
      {
        "src": "/assets/officeholders/al-gore-vice-president-1993.jpg",
        "width": 250,
        "height": 312,
        "caption": "Portrait of Al Gore",
        "alt": "Portrait of Al Gore",
        "credit": "Creator unidentified",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Al_Gore,_Vice_President_of_the_United_States,_official_portrait_1994.jpg",
        "sourceId": "MAP_ART_1992_2"
      }
    ],
    "1996": [
      {
        "src": "/assets/officeholders/bill-clinton-president-1993.jpg",
        "width": 250,
        "height": 326,
        "caption": "Portrait of Bill Clinton",
        "alt": "Portrait of Bill Clinton",
        "credit": "Bob McNeely, White House",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bill_Clinton.jpg",
        "sourceId": "MAP_ART_1996_1"
      },
      {
        "src": "/assets/officeholders/al-gore-vice-president-1993.jpg",
        "width": 250,
        "height": 312,
        "caption": "Portrait of Al Gore",
        "alt": "Portrait of Al Gore",
        "credit": "Creator unidentified",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Al_Gore,_Vice_President_of_the_United_States,_official_portrait_1994.jpg",
        "sourceId": "MAP_ART_1992_2"
      }
    ],
    "2000": [
      {
        "src": "/assets/party-evolution/bush.jpg",
        "width": 960,
        "height": 1270,
        "caption": "George W. Bush’s Official Portrait",
        "alt": "George W. Bush during his first term, between the presidential elections of 2000 and 2004.",
        "credit": "Eric Draper, The White House · January 14, 2003",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:George-W-Bush.jpeg",
        "sourceId": "EVOLUTION_BUSH"
      },
      {
        "src": "/assets/officeholders/al-gore-vice-president-1993.jpg",
        "width": 250,
        "height": 312,
        "caption": "Portrait of Al Gore",
        "alt": "Portrait of Al Gore",
        "credit": "Creator unidentified",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Al_Gore,_Vice_President_of_the_United_States,_official_portrait_1994.jpg",
        "sourceId": "MAP_ART_1992_2"
      }
    ],
    "2004": [
      {
        "src": "/assets/officeholders/john-kerry-state-2013.jpg",
        "width": 250,
        "height": 348,
        "caption": "Portrait of John Kerry",
        "alt": "Portrait of John Kerry",
        "credit": "United States Department of State",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:John_Kerry_official_Secretary_of_State_portrait_(cropped).jpg",
        "sourceId": "MAP_ART_2004_1"
      },
      {
        "src": "/assets/officeholders/george-w-bush-president-2001.jpg",
        "width": 250,
        "height": 331,
        "caption": "Portrait of George W. Bush",
        "alt": "Portrait of George W. Bush",
        "credit": "Eric Draper",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:George-W-Bush.jpeg",
        "sourceId": "EVOLUTION_BUSH"
      }
    ],
    "2008": [
      {
        "src": "/assets/party-evolution/obama.jpg",
        "width": 1280,
        "height": 853,
        "caption": "Crowd at Barack Obama’s First Inauguration",
        "alt": "People fill the National Mall when Barack Obama takes office in January 2009 after his 2008 victory.",
        "credit": "Senior Master Sgt. Thomas Meneguin, U.S. Air Force · January 20, 2009",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Crowd_at_National_Mall_for_Obama_inauguration_1-20-09_hires_090120-F-6184M-007a.jpg",
        "sourceId": "EVOLUTION_OBAMA"
      },
      {
        "src": "/assets/officeholders/barack-obama-president-2009.jpg",
        "width": 250,
        "height": 325,
        "caption": "Portrait of Barack Obama",
        "alt": "Portrait of Barack Obama",
        "credit": "Pete Souza, White House",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:President_Barack_Obama,_2012_portrait_crop.jpg",
        "sourceId": "MAP_ART_2008_2"
      }
    ],
    "2012": [
      {
        "src": "/assets/officeholders/barack-obama-president-2009.jpg",
        "width": 250,
        "height": 325,
        "caption": "Portrait of Barack Obama",
        "alt": "Portrait of Barack Obama",
        "credit": "Pete Souza, White House",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:President_Barack_Obama,_2012_portrait_crop.jpg",
        "sourceId": "MAP_ART_2008_2"
      },
      {
        "src": "/assets/officeholders/joe-biden-vice-president-2009.jpg",
        "width": 250,
        "height": 341,
        "caption": "Portrait of Joe Biden",
        "alt": "Portrait of Joe Biden",
        "credit": "The White House",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Joe_Biden_official_portrait_2013_(cropped)_3.jpg",
        "sourceId": "MAP_ART_2012_2"
      }
    ],
    "2016": [
      {
        "src": "/assets/party-evolution/hillary.jpg",
        "width": 960,
        "height": 1200,
        "caption": "Hillary Clinton’s State Department Portrait",
        "alt": "Hillary Clinton, the 2016 Democratic nominee, in her 2009 portrait as secretary of state.",
        "credit": "U.S. Department of State · January 27, 2009",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hillary_Clinton_official_Secretary_of_State_portrait_crop.jpg",
        "sourceId": "EVOLUTION_HILLARY"
      },
      {
        "src": "/assets/party-evolution/trump.jpg",
        "width": 960,
        "height": 1216,
        "caption": "Donald Trump’s First-Term Official Portrait",
        "alt": "Donald Trump’s first-term portrait, made the year after the 2016 election.",
        "credit": "Shealah Craighead, The White House, Library of Congress · October 6, 2017",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Official_portrait_of_President_Donald_J._Trump_(Library_of_Congress).jpg",
        "sourceId": "EVOLUTION_TRUMP"
      }
    ],
    "2020": [
      {
        "src": "/assets/party-evolution/biden.jpg",
        "width": 1280,
        "height": 853,
        "caption": "Joe Biden Takes the Presidential Oath",
        "alt": "Chief Justice John Roberts administers the presidential oath to Joe Biden on January 20, 2021.",
        "credit": "Office of the Chairman of the Joint Chiefs of Staff · January 20, 2021",
        "rights": "Creative Commons Attribution 2.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:210120-D-WD757-2048_(50861227481).jpg",
        "sourceId": "EVOLUTION_BIDEN"
      },
      {
        "src": "/assets/officeholders/donald-j-trump-president-2017.jpg",
        "width": 250,
        "height": 333,
        "caption": "Portrait of Donald J. Trump",
        "alt": "Portrait of Donald J. Trump",
        "credit": "Shealeah Craighead",
        "rights": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Donald_Trump_official_portrait_(3x4a).jpg",
        "sourceId": "MAP_ART_2020_2"
      }
    ],
    "2024": [
      {
        "src": "/assets/party-evolution/january-2025.jpg",
        "width": 1080,
        "height": 719,
        "caption": "Donald Trump Takes the Presidential Oath in 2025",
        "alt": "Donald Trump takes the presidential oath in the Capitol Rotunda after the 2024 election.",
        "credit": "U.S. House Creative Services · January 20, 2025",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Donald_Trump_2nd_Inauguration.jpg",
        "sourceId": "EVOLUTION_JANUARY_2025"
      },
      {
        "src": "/assets/party-evolution/harris.jpg",
        "width": 960,
        "height": 1200,
        "caption": "Kamala Harris’s Official Vice-Presidential Portrait",
        "alt": "Kamala Harris, the Democratic presidential nominee in 2024, in her 2021 official vice-presidential portrait.",
        "credit": "Lawrence Jackson, The White House · March 5, 2021",
        "rights": "Public domain in the United States.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kamala_Harris_Vice_Presidential_Portrait.jpg",
        "sourceId": "EVOLUTION_HARRIS"
      }
    ]
  };
  const midterms = [
    {
      "year": 1790,
      "title": "The first midterm and the Treasury",
      "summary": "Voters returned a House divided 39 to 30 between supporters and critics of Washington’s administration. New federal powers were already at issue. Treasury Secretary Alexander Hamilton’s banking program prompted opponents to seek a congressional inquiry into how the department worked.",
      "body": [
        "Voters returned a House divided 39 to 30 between supporters and critics of Washington’s administration. New federal powers were already at issue. Treasury Secretary Alexander Hamilton’s banking program prompted opponents to seek a congressional inquiry into how the department worked. [H15; MAP_HOUSE_2]"
      ],
      "sourceIds": [
        "H15",
        "MAP_HOUSE_2"
      ]
    },
    {
      "year": 1794,
      "title": "A House majority challenges the Jay Treaty",
      "summary": "The House historian counts 59 Democratic Republicans and 47 Federalists in the incoming chamber. The Senate had approved the treaty with Britain, but the House held the purse strings. Opponents tried to frustrate the agreement before the House voted to fund it.",
      "body": [
        "The House historian counts 59 Democratic Republicans and 47 Federalists in the incoming chamber. The Senate had approved the treaty with Britain, but the House held the purse strings. Opponents tried to frustrate the agreement before the House voted to fund it. [H15; MAP_HOUSE_4]"
      ],
      "sourceIds": [
        "H15",
        "MAP_HOUSE_4"
      ]
    },
    {
      "year": 1798,
      "title": "The House that would choose Jefferson",
      "summary": "Federalists gained three seats compared with the preceding House. The incoming Sixth Congress moved from Philadelphia to Washington in 1800. Its members were still serving when the electoral tie between Jefferson and Burr sent the choice for president to the House, where each state delegation had one vote.",
      "body": [
        "Federalists gained three seats compared with the preceding House. The incoming Sixth Congress moved from Philadelphia to Washington in 1800. Its members were still serving when the electoral tie between Jefferson and Burr sent the choice for president to the House, where each state delegation had one vote. [H15; MAP_HOUSE_6]"
      ],
      "sourceIds": [
        "H15",
        "MAP_HOUSE_6"
      ]
    },
    {
      "year": 1802,
      "title": "A larger House confronts the Louisiana Purchase",
      "summary": "The incoming House expanded from 106 seats to 142. Democratic Republicans held 103 of them. When Jefferson’s negotiators secured the Louisiana Purchase, Congress had to provide the money. It approved $15 million for the acquisition.",
      "body": [
        "The incoming House expanded from 106 seats to 142. Democratic Republicans held 103 of them. When Jefferson’s negotiators secured the Louisiana Purchase, Congress had to provide the money. It approved $15 million for the acquisition. [H15; MAP_HOUSE_8]"
      ],
      "sourceIds": [
        "H15",
        "MAP_HOUSE_8"
      ]
    },
    {
      "year": 1806,
      "title": "A strong Jeffersonian majority and the embargo",
      "summary": "Democratic Republicans held 116 of the 142 seats. Jefferson used that support to seek an embargo as Britain and France interfered with neutral trade. Smuggling soon forced Congress to confront how far it was willing to go to enforce the restrictions.",
      "body": [
        "Democratic Republicans held 116 of the 142 seats. Jefferson used that support to seek an embargo as Britain and France interfered with neutral trade. Smuggling soon forced Congress to confront how far it was willing to go to enforce the restrictions. [H15; MAP_HOUSE_10]"
      ],
      "sourceIds": [
        "H15",
        "MAP_HOUSE_10"
      ]
    },
    {
      "year": 1810,
      "title": "A new Speaker and the road to war",
      "summary": "The new House had 107 Democratic Republicans and 36 Federalists. On his first day as a representative, Kentucky’s Henry Clay became Speaker. Clay and John C. Calhoun pressed for stronger action as restrictions on trade and conflict along the frontier confronted the Twelfth Congress.",
      "body": [
        "The new House had 107 Democratic Republicans and 36 Federalists. On his first day as a representative, Kentucky’s Henry Clay became Speaker. Clay and John C. Calhoun pressed for stronger action as restrictions on trade and conflict along the frontier confronted the Twelfth Congress. [H15; MAP_HOUSE_12]"
      ],
      "sourceIds": [
        "H15",
        "MAP_HOUSE_12"
      ]
    },
    {
      "year": 1814,
      "title": "Rebuilding after war",
      "summary": "Federalists held 64 seats in the incoming House, down from 68. The Fourteenth Congress met near the burned Capitol while free and enslaved workers rebuilt it. Members authorized the Second Bank of the United States and enacted a tariff that offered protection to domestic producers.",
      "body": [
        "Federalists held 64 seats in the incoming House, down from 68. The Fourteenth Congress met near the burned Capitol while free and enslaved workers rebuilt it. Members authorized the Second Bank of the United States and enacted a tariff that offered protection to domestic producers. [H15; MAP_HOUSE_14]"
      ],
      "sourceIds": [
        "H15",
        "MAP_HOUSE_14"
      ]
    },
    {
      "year": 1818,
      "title": "Missouri divides a lopsided House",
      "summary": "With 160 of 186 seats, Democratic Republicans faced little opposition as a party. The question of extending slavery into Missouri cut across that majority. Congress tied the admission debates over Maine and Missouri to the future of slavery in the Louisiana Purchase.",
      "body": [
        "With 160 of 186 seats, Democratic Republicans faced little opposition as a party. The question of extending slavery into Missouri cut across that majority. Congress tied the admission debates over Maine and Missouri to the future of slavery in the Louisiana Purchase. [H15; MAP_HOUSE_16]"
      ],
      "sourceIds": [
        "H15",
        "MAP_HOUSE_16"
      ]
    },
    {
      "year": 1822,
      "title": "Several coalitions compete inside one party",
      "summary": "The House historian divides the incoming membership among backers of Adams and Clay, Jackson, and Crawford. An old party label alone no longer predicts the presidential alignment. This was the House that would settle the election of 1824 when no one won an electoral majority.",
      "body": [
        "The House historian divides the incoming membership among backers of Adams and Clay, Jackson, and Crawford. An old party label alone no longer predicts the presidential alignment. This was the House that would settle the election of 1824 when no one won an electoral majority. [H15; MAP_HOUSE_18]"
      ],
      "sourceIds": [
        "H15",
        "MAP_HOUSE_18"
      ]
    }
  ];
  const sources = [
    {
      "id": "MAP_HOUSE_2",
      "title": "Congressional Profile · 2nd Congress",
      "url": "https://history.house.gov/Congressional-Overview/Profiles/2nd/",
      "kind": "Institutional history",
      "description": "Office of the Historian, U.S. House of Representatives. The Congress elected in the 1790 cycle, its leadership, legislation and major debates.",
      "citation": "Office of the Historian, U.S. House of Representatives. The Congress elected in the 1790 cycle, its leadership, legislation and major debates.",
      "date": null
    },
    {
      "id": "MAP_HOUSE_4",
      "title": "Congressional Profile · 4th Congress",
      "url": "https://history.house.gov/Congressional-Overview/Profiles/4th/",
      "kind": "Institutional history",
      "description": "Office of the Historian, U.S. House of Representatives. The Congress elected in the 1794 cycle, its leadership, legislation and major debates.",
      "citation": "Office of the Historian, U.S. House of Representatives. The Congress elected in the 1794 cycle, its leadership, legislation and major debates.",
      "date": null
    },
    {
      "id": "MAP_HOUSE_6",
      "title": "Congressional Profile · 6th Congress",
      "url": "https://history.house.gov/Congressional-Overview/Profiles/6th/",
      "kind": "Institutional history",
      "description": "Office of the Historian, U.S. House of Representatives. The Congress elected in the 1798 cycle, its leadership, legislation and major debates.",
      "citation": "Office of the Historian, U.S. House of Representatives. The Congress elected in the 1798 cycle, its leadership, legislation and major debates.",
      "date": null
    },
    {
      "id": "MAP_HOUSE_8",
      "title": "Congressional Profile · 8th Congress",
      "url": "https://history.house.gov/Congressional-Overview/Profiles/8th/",
      "kind": "Institutional history",
      "description": "Office of the Historian, U.S. House of Representatives. The Congress elected in the 1802 cycle, its leadership, legislation and major debates.",
      "citation": "Office of the Historian, U.S. House of Representatives. The Congress elected in the 1802 cycle, its leadership, legislation and major debates.",
      "date": null
    },
    {
      "id": "MAP_HOUSE_10",
      "title": "Congressional Profile · 10th Congress",
      "url": "https://history.house.gov/Congressional-Overview/Profiles/10th/",
      "kind": "Institutional history",
      "description": "Office of the Historian, U.S. House of Representatives. The Congress elected in the 1806 cycle, its leadership, legislation and major debates.",
      "citation": "Office of the Historian, U.S. House of Representatives. The Congress elected in the 1806 cycle, its leadership, legislation and major debates.",
      "date": null
    },
    {
      "id": "MAP_HOUSE_12",
      "title": "Congressional Profile · 12th Congress",
      "url": "https://history.house.gov/Congressional-Overview/Profiles/12th/",
      "kind": "Institutional history",
      "description": "Office of the Historian, U.S. House of Representatives. The Congress elected in the 1810 cycle, its leadership, legislation and major debates.",
      "citation": "Office of the Historian, U.S. House of Representatives. The Congress elected in the 1810 cycle, its leadership, legislation and major debates.",
      "date": null
    },
    {
      "id": "MAP_HOUSE_14",
      "title": "Congressional Profile · 14th Congress",
      "url": "https://history.house.gov/Congressional-Overview/Profiles/14th/",
      "kind": "Institutional history",
      "description": "Office of the Historian, U.S. House of Representatives. The Congress elected in the 1814 cycle, its leadership, legislation and major debates.",
      "citation": "Office of the Historian, U.S. House of Representatives. The Congress elected in the 1814 cycle, its leadership, legislation and major debates.",
      "date": null
    },
    {
      "id": "MAP_HOUSE_16",
      "title": "Congressional Profile · 16th Congress",
      "url": "https://history.house.gov/Congressional-Overview/Profiles/16th/",
      "kind": "Institutional history",
      "description": "Office of the Historian, U.S. House of Representatives. The Congress elected in the 1818 cycle, its leadership, legislation and major debates.",
      "citation": "Office of the Historian, U.S. House of Representatives. The Congress elected in the 1818 cycle, its leadership, legislation and major debates.",
      "date": null
    },
    {
      "id": "MAP_HOUSE_18",
      "title": "Congressional Profile · 18th Congress",
      "url": "https://history.house.gov/Congressional-Overview/Profiles/18th/",
      "kind": "Institutional history",
      "description": "Office of the Historian, U.S. House of Representatives. The Congress elected in the 1822 cycle, its leadership, legislation and major debates.",
      "citation": "Office of the Historian, U.S. House of Representatives. The Congress elected in the 1822 cycle, its leadership, legislation and major debates.",
      "date": null
    },
    {
      "id": "MAP_ART_1789_1",
      "title": "Cox pictured Adams at Washington’s inauguration on April 30, 1789, nine days after the vice president first took the Senate chair.",
      "url": "https://commons.wikimedia.org/wiki/File:Flickr_-_USCapitol_-_Washington%27s_Inauguration,_1789.jpg",
      "kind": "Archival illustration",
      "description": "Mural by Allyn Cox, 1973–1974 · photograph by Architect of the Capitol. Cox pictured Adams at Washington’s inauguration on April 30, 1789, nine days after the vice president first took the Senate chair.. A mural shows Washington raising his hand to take the oath at Federal Hall with John Adams standing beside him. Public domain",
      "citation": "Mural by Allyn Cox, 1973–1974 · photograph by Architect of the Capitol. Cox pictured Adams at Washington’s inauguration on April 30, 1789, nine days after the vice president first took the Senate chair.. A mural shows Washington raising his hand to take the oath at Federal Hall with John Adams standing beside him. Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1789_2",
      "title": "The first count in the Senate · 1789",
      "url": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=4",
      "kind": "Archival illustration",
      "description": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. The first count in the Senate · 1789. Printed page 4 of the 1876 compilation. The Senate count records 69 votes for George Washington and 34 for John Adams. The next lines describe sending messengers to both men. Public domain in the United States.",
      "citation": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. The first count in the Senate · 1789. Printed page 4 of the 1876 compilation. The Senate count records 69 votes for George Washington and 34 for John Adams. The next lines describe sending messengers to both men. Public domain in the United States.",
      "date": "1876"
    },
    {
      "id": "MAP_ART_1792_2",
      "title": "Portrait of John Adams",
      "url": "https://commons.wikimedia.org/wiki/File:Official_Presidential_portrait_of_John_Adams_(by_John_Trumbull,_circa_1792)_(cropped).jpg",
      "kind": "Archival illustration",
      "description": "John Trumbull. Portrait of John Adams. Portrait of John Adams Public domain",
      "citation": "John Trumbull. Portrait of John Adams. Portrait of John Adams Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1796_1",
      "title": "Portrait of John Adams",
      "url": "https://commons.wikimedia.org/wiki/File:John_Adams_A18236_(cropped).jpg",
      "kind": "Archival illustration",
      "description": "Gilbert Stuart. Portrait of John Adams. Portrait of John Adams Public domain",
      "citation": "Gilbert Stuart. Portrait of John Adams. Portrait of John Adams Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1796_2",
      "title": "The count for Adams and Jefferson · 1796",
      "url": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=5",
      "kind": "Archival illustration",
      "description": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. The count for Adams and Jefferson · 1796. Printed page 5 of the 1876 compilation. The printed account follows the opening of Tennessee’s packet through the announcement of 71 votes for John Adams and 68 for Thomas Jefferson. Public domain in the United States.",
      "citation": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. The count for Adams and Jefferson · 1796. Printed page 5 of the 1876 compilation. The printed account follows the opening of Tennessee’s packet through the announcement of 71 votes for John Adams and 68 for Thomas Jefferson. Public domain in the United States.",
      "date": "1876"
    },
    {
      "id": "MAP_ART_1800_1",
      "title": "Portrait of Aaron Burr",
      "url": "https://commons.wikimedia.org/wiki/File:Aaron_Burr_portrait_(3x4_close_cropped).jpg",
      "kind": "Archival illustration",
      "description": "John Vanderlyn. Portrait of Aaron Burr. Portrait of Aaron Burr Public domain",
      "citation": "John Vanderlyn. Portrait of Aaron Burr. Portrait of Aaron Burr Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1804_1",
      "title": "Portrait of Thomas Jefferson",
      "url": "https://commons.wikimedia.org/wiki/File:Official_Presidential_portrait_of_Thomas_Jefferson_(by_Rembrandt_Peale,_1800)_(3x4_cropped).jpg",
      "kind": "Archival illustration",
      "description": "Rembrandt Peale. Portrait of Thomas Jefferson. Portrait of Thomas Jefferson Public domain",
      "citation": "Rembrandt Peale. Portrait of Thomas Jefferson. Portrait of Thomas Jefferson Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1804_2",
      "title": "Separate ballots for president and vice president · 1804",
      "url": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=6",
      "kind": "Archival illustration",
      "description": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. Separate ballots for president and vice president · 1804. Printed page 6 of the 1876 compilation. Beneath the heading for the fifth election, separate lines give Jefferson 162 votes for president and George Clinton 162 for vice president. Public domain in the United States.",
      "citation": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. Separate ballots for president and vice president · 1804. Printed page 6 of the 1876 compilation. Beneath the heading for the fifth election, separate lines give Jefferson 162 votes for president and George Clinton 162 for vice president. Public domain in the United States.",
      "date": "1876"
    },
    {
      "id": "MAP_ART_1808_1",
      "title": "Portrait of George Clinton",
      "url": "https://commons.wikimedia.org/wiki/File:George_Clinton_by_Ezra_Ames_(3x4_cropped).jpg",
      "kind": "Archival illustration",
      "description": "Ezra Ames. Portrait of George Clinton. Portrait of George Clinton Public domain",
      "citation": "Ezra Ames. Portrait of George Clinton. Portrait of George Clinton Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1808_2",
      "title": "Portrait of James Madison",
      "url": "https://commons.wikimedia.org/wiki/File:James_Madison_Portrait_1816_(3x4_cropped).jpg",
      "kind": "Archival illustration",
      "description": "John Vanderlyn. Portrait of James Madison. Portrait of James Madison Public domain",
      "citation": "John Vanderlyn. Portrait of James Madison. Portrait of James Madison Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1812_1",
      "title": "Congress’s June 18, 1812, declaration set the Army’s campaign in motion.",
      "url": "https://www.govinfo.gov/content/pkg/STATUTE-2/pdf/STATUTE-2-Pg755.pdf#page=1",
      "kind": "Archival illustration",
      "description": "U.S. Congress · Statutes at Large, Government Publishing Office. Congress’s June 18, 1812, declaration set the Army’s campaign in motion.. The act declares war against Britain and authorizes use of American land and naval forces. Public domain",
      "citation": "U.S. Congress · Statutes at Large, Government Publishing Office. Congress’s June 18, 1812, declaration set the Army’s campaign in motion.. The act declares war against Britain and authorizes use of American land and naval forces. Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1812_2",
      "title": "The count during the War of 1812 · 1812",
      "url": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=7",
      "kind": "Archival illustration",
      "description": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. The count during the War of 1812 · 1812. Printed page 7 of the 1876 compilation. The account gives James Madison 128 votes and De Witt Clinton 89. The next section turns to the election of 1816. Public domain in the United States.",
      "citation": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. The count during the War of 1812 · 1812. Printed page 7 of the 1876 compilation. The account gives James Madison 128 votes and De Witt Clinton 89. The next section turns to the election of 1816. Public domain in the United States.",
      "date": "1876"
    },
    {
      "id": "MAP_ART_1816_1",
      "title": "Portrait of James Monroe",
      "url": "https://commons.wikimedia.org/wiki/File:James_Monroe_White_House_portrait_1819_(cropped_3x4_close).jpg",
      "kind": "Archival illustration",
      "description": "Samuel Finley Breese Morse. Portrait of James Monroe. Portrait of James Monroe Public domain",
      "citation": "Samuel Finley Breese Morse. Portrait of James Monroe. Portrait of James Monroe Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1816_2",
      "title": "Portrait of Daniel D. Tompkins",
      "url": "https://commons.wikimedia.org/wiki/File:Daniel_D_Tompkins_by_John_Wesley_Jarvis_(3x4_cropped).jpg",
      "kind": "Archival illustration",
      "description": "Attributed to John Wesley Jarvis (1780–1840). Portrait of Daniel D. Tompkins. Portrait of Daniel D. Tompkins Public domain",
      "citation": "Attributed to John Wesley Jarvis (1780–1840). Portrait of Daniel D. Tompkins. Portrait of Daniel D. Tompkins Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1820_1",
      "title": "Portrait of John Quincy Adams",
      "url": "https://commons.wikimedia.org/wiki/File:John_Quincy_Adams_1858_(3x4_cropped).jpg",
      "kind": "Archival illustration",
      "description": "George Peter Alexander Healy. Portrait of John Quincy Adams. Portrait of John Quincy Adams Public domain",
      "citation": "George Peter Alexander Healy. Portrait of John Quincy Adams. Portrait of John Quincy Adams Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1820_2",
      "title": "A conditional count for Missouri · 1820",
      "url": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=8",
      "kind": "Archival illustration",
      "description": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. A conditional count for Missouri · 1820. Printed page 8 of the 1876 compilation. The account lays out two ways of handling Missouri’s votes. Monroe wins under either count. Public domain in the United States.",
      "citation": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. A conditional count for Missouri · 1820. Printed page 8 of the 1876 compilation. The account lays out two ways of handling Missouri’s votes. Monroe wins under either count. Public domain in the United States.",
      "date": "1876"
    },
    {
      "id": "MAP_ART_1824_2",
      "title": "The House chooses John Quincy Adams · 1824",
      "url": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=9",
      "kind": "Archival illustration",
      "description": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. The House chooses John Quincy Adams · 1824. Printed page 9 of the 1876 compilation. The upper count gives Jackson 99 and Adams 84. In the House vote below it, Adams leads with 13 state delegations to Jackson’s seven and Crawford’s four. Public domain in the United States.",
      "citation": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. The House chooses John Quincy Adams · 1824. Printed page 9 of the 1876 compilation. The upper count gives Jackson 99 and Adams 84. In the House vote below it, Adams leads with 13 state delegations to Jackson’s seven and Crawford’s four. Public domain in the United States.",
      "date": "1876"
    },
    {
      "id": "MAP_ART_1832_2",
      "title": "The count of Jackson’s reelection · 1832",
      "url": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=10",
      "kind": "Archival illustration",
      "description": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. The count of Jackson’s reelection · 1832. Printed page 10 of the 1876 compilation. The twelfth election entry reports Jackson’s 219 votes alongside those for Clay, Floyd and Wirt. Public domain in the United States.",
      "citation": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. The count of Jackson’s reelection · 1832. Printed page 10 of the 1876 compilation. The twelfth election entry reports Jackson’s 219 votes alongside those for Clay, Floyd and Wirt. Public domain in the United States.",
      "date": "1876"
    },
    {
      "id": "MAP_ART_1836_1",
      "title": "Harrison and Van Buren in an 1836 campaign print. Van Buren won the presidency, but the Senate had to decide the vice presidency.",
      "url": "https://commons.wikimedia.org/wiki/File:Set-to_between_the_champion_old_tip_%26_the_swell_Dutcheman_of_Kinderhook_-_1836_LCCN2008661284.jpg",
      "kind": "Archival illustration",
      "description": "Edward Williams Clay and Henry R. Robinson · Library of Congress. Harrison and Van Buren in an 1836 campaign print. Van Buren won the presidency, but the Senate had to decide the vice presidency.. A crowd watches two presidential contenders square off as boxers in a campaign cartoon. Public domain",
      "citation": "Edward Williams Clay and Henry R. Robinson · Library of Congress. Harrison and Van Buren in an 1836 campaign print. Van Buren won the presidency, but the Senate had to decide the vice presidency.. A crowd watches two presidential contenders square off as boxers in a campaign cartoon. Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1836_2",
      "title": "Presidential votes and the Senate’s choice of vice president · 1836",
      "url": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=11",
      "kind": "Archival illustration",
      "description": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. Presidential votes and the Senate’s choice of vice president · 1836. Printed page 11 of the 1876 compilation. Two lines give Van Buren 170 with Michigan or 167 without it. Below them the Senate elects Richard M. Johnson vice president, 33 to 16. Public domain in the United States.",
      "citation": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. Presidential votes and the Senate’s choice of vice president · 1836. Printed page 11 of the 1876 compilation. Two lines give Van Buren 170 with Michigan or 167 without it. Below them the Senate elects Richard M. Johnson vice president, 33 to 16. Public domain in the United States.",
      "date": "1876"
    },
    {
      "id": "MAP_ART_1844_1",
      "title": "Polk and Dallas, Democratic campaign banner",
      "url": "https://commons.wikimedia.org/wiki/File%3AGrand_National_Democratic_banner._Press_onward_LCCN2003674555.jpg",
      "kind": "Archival illustration",
      "description": "Nathaniel Currier · Library of Congress, 2003674555 · Wikimedia Commons. Polk and Dallas, Democratic campaign banner. An eagle spreads its wings above wreathed portraits of Polk and Dallas between draped curtains. Public domain in the United States.",
      "citation": "Nathaniel Currier · Library of Congress, 2003674555 · Wikimedia Commons. Polk and Dallas, Democratic campaign banner. An eagle spreads its wings above wreathed portraits of Polk and Dallas between draped curtains. Public domain in the United States.",
      "date": "1844"
    },
    {
      "id": "MAP_ART_1844_2",
      "title": "The electoral count after the Polk campaign · 1844",
      "url": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=12",
      "kind": "Archival illustration",
      "description": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. The electoral count after the Polk campaign · 1844. Printed page 12 of the 1876 compilation. The middle of the page lists Polk’s 170 votes and Clay’s 105, followed by the separate count for vice president. Public domain in the United States.",
      "citation": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. The electoral count after the Polk campaign · 1844. Printed page 12 of the 1876 compilation. The middle of the page lists Polk’s 170 votes and Clay’s 105, followed by the separate count for vice president. Public domain in the United States.",
      "date": "1876"
    },
    {
      "id": "MAP_ART_1848_2",
      "title": "Portrait of Zachary Taylor",
      "url": "https://commons.wikimedia.org/wiki/File:Zachary_Taylor_restored_(3x4_cropped).jpg",
      "kind": "Archival illustration",
      "description": "Photographer unidentified, possibly Maguire of New Orleans. Adaptation by Bea o. Portrait of Zachary Taylor. Portrait of Zachary Taylor Public domain",
      "citation": "Photographer unidentified, possibly Maguire of New Orleans. Adaptation by Bea o. Portrait of Zachary Taylor. Portrait of Zachary Taylor Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1852_1",
      "title": "Pierce and King, Democratic campaign poster",
      "url": "https://commons.wikimedia.org/wiki/File%3A1852DemocraticPoster.png",
      "kind": "Archival illustration",
      "description": "Artist unidentified · Library of Congress, cph.3b50361 · Wikimedia Commons. Pierce and King, Democratic campaign poster. An eagle and a ring of stars crown portraits of Franklin Pierce and William King on a striped banner. Public domain in the United States.",
      "citation": "Artist unidentified · Library of Congress, cph.3b50361 · Wikimedia Commons. Pierce and King, Democratic campaign poster. An eagle and a ring of stars crown portraits of Franklin Pierce and William King on a striped banner. Public domain in the United States.",
      "date": "1852"
    },
    {
      "id": "MAP_ART_1852_2",
      "title": "The count for Pierce and Scott · 1852",
      "url": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=13",
      "kind": "Archival illustration",
      "description": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. The count for Pierce and Scott · 1852. Printed page 13 of the 1876 compilation. The printed presidential tally gives Franklin Pierce 254 votes and Winfield Scott 42. Public domain in the United States.",
      "citation": "John H. Wheeler, compiler · U.S. Senate, 44th Congress, Miscellaneous Document 16 · Government Printing Office. The count for Pierce and Scott · 1852. Printed page 13 of the 1876 compilation. The printed presidential tally gives Franklin Pierce 254 votes and Winfield Scott 42. Public domain in the United States.",
      "date": "1876"
    },
    {
      "id": "MAP_ART_1860_2",
      "title": "The tellers reported 180 electoral votes for Lincoln and 72 for the vice president presiding over the count.",
      "url": "https://www.govinfo.gov/content/pkg/SERIALSET-01722_00_00-016-0016-0000/pdf/SERIALSET-01722_00_00-016-0016-0000.pdf#page=14",
      "kind": "Archival illustration",
      "description": "U.S. Congress · Counting the electoral votes, 1876 compilation, U.S. Government Publishing Office. The tellers reported 180 electoral votes for Lincoln and 72 for the vice president presiding over the count.. The heading for February 13, 1861, introduces the tellers and a list of four presidential vote totals. Public domain",
      "citation": "U.S. Congress · Counting the electoral votes, 1876 compilation, U.S. Government Publishing Office. The tellers reported 180 electoral votes for Lincoln and 72 for the vice president presiding over the count.. The heading for February 13, 1861, introduces the tellers and a list of four presidential vote totals. Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1868_1",
      "title": "Grant and Colfax campaign flag",
      "url": "https://commons.wikimedia.org/wiki/File%3AGrant_and_Colfax_jugate_flag_banner.jpg",
      "kind": "Archival illustration",
      "description": "Maker unidentified · Heritage Auctions · Wikimedia Commons. Grant and Colfax campaign flag. The two nominees appear together in the blue field of a striped flag, with Grant and Colfax printed beneath. Public domain in the United States.",
      "citation": "Maker unidentified · Heritage Auctions · Wikimedia Commons. Grant and Colfax campaign flag. The two nominees appear together in the blue field of a striped flag, with Grant and Colfax printed beneath. Public domain in the United States.",
      "date": "1868"
    },
    {
      "id": "MAP_ART_1868_2",
      "title": "Portrait of Ulysses S. Grant",
      "url": "https://commons.wikimedia.org/wiki/File:Ulysses_S_Grant_by_Brady_c1870-restored_(3x4_cropped).jpg",
      "kind": "Archival illustration",
      "description": "Mathew Benjamin Brady. Portrait of Ulysses S. Grant. Portrait of Ulysses S. Grant Public domain",
      "citation": "Mathew Benjamin Brady. Portrait of Ulysses S. Grant. Portrait of Ulysses S. Grant Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1876_2",
      "title": "Frost’s partisan cartoon accused Democrats of forcing a Black man to vote their ticket. It appeared weeks before the election for which Taft issued instructions on intimidation.",
      "url": "https://commons.wikimedia.org/wiki/File:%27Of_Course_He_Wants_To_Vote_The_Democratic_Ticket%27_(October_1876),_Harper%27s_Weekly.jpg",
      "kind": "Archival illustration",
      "description": "A. B. Frost · Harper’s Weekly, October 21, 1876, p. 848. Frost’s partisan cartoon accused Democrats of forcing a Black man to vote their ticket. It appeared weeks before the election for which Taft issued instructions on intimidation.. Two armed white men hold pistols to a Black voter in a political cartoon about coercion at the polls. Public domain",
      "citation": "A. B. Frost · Harper’s Weekly, October 21, 1876, p. 848. Frost’s partisan cartoon accused Democrats of forcing a Black man to vote their ticket. It appeared weeks before the election for which Taft issued instructions on intimidation.. Two armed white men hold pistols to a Black voter in a political cartoon about coercion at the polls. Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1880_1",
      "title": "Garfield and Arthur, Republican presidential ticket",
      "url": "https://commons.wikimedia.org/wiki/File%3AJames_A._Garfield_Republican_candidate_for_president_-_Chester_A._Arthur_Republican_candidate_for_vice_president_-_Vic_Arnold._LCCN2006678622.jpg",
      "kind": "Archival illustration",
      "description": "Vic Arnold · A. S. Seer’s Printing Establishment · Library of Congress, 2006678622 · Wikimedia Commons. Garfield and Arthur, Republican presidential ticket. Paired busts of James Garfield and Chester Arthur with their names and the offices each sought. Public domain in the United States.",
      "citation": "Vic Arnold · A. S. Seer’s Printing Establishment · Library of Congress, 2006678622 · Wikimedia Commons. Garfield and Arthur, Republican presidential ticket. Paired busts of James Garfield and Chester Arthur with their names and the offices each sought. Public domain in the United States.",
      "date": "1880"
    },
    {
      "id": "MAP_ART_1880_2",
      "title": "Portrait of James A. Garfield",
      "url": "https://commons.wikimedia.org/wiki/File:James_Abram_Garfield,_photo_portrait_seated_(3x4_cropped_b).jpg",
      "kind": "Archival illustration",
      "description": "Brady-Handy Photograph Collection, Library of Congress. Portrait of James A. Garfield. Portrait of James A. Garfield Public domain",
      "citation": "Brady-Handy Photograph Collection, Library of Congress. Portrait of James A. Garfield. Portrait of James A. Garfield Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1884_1",
      "title": "Cleveland and Hendricks campaign poster",
      "url": "https://commons.wikimedia.org/wiki/File%3A1884DemocraticPoster.png",
      "kind": "Archival illustration",
      "description": "J. H. Bufford’s Sons, Boston · Library of Congress · Wikimedia Commons. Cleveland and Hendricks campaign poster. Flags frame Grover Cleveland and Thomas Hendricks beneath a hovering eagle. Public domain in the United States.",
      "citation": "J. H. Bufford’s Sons, Boston · Library of Congress · Wikimedia Commons. Cleveland and Hendricks campaign poster. Flags frame Grover Cleveland and Thomas Hendricks beneath a hovering eagle. Public domain in the United States.",
      "date": "1884"
    },
    {
      "id": "MAP_ART_1884_2",
      "title": "Portrait of Grover Cleveland",
      "url": "https://commons.wikimedia.org/wiki/File:Grover_Cleveland_by_Charles_Milton_Bell_color_change_(3x4_cropped_b).jpg",
      "kind": "Archival illustration",
      "description": "Charles Milton Bell. Portrait of Grover Cleveland. Portrait of Grover Cleveland Public domain",
      "citation": "Charles Milton Bell. Portrait of Grover Cleveland. Portrait of Grover Cleveland Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1888_1",
      "title": "Harrison and Morton campaign ribbon",
      "url": "https://commons.wikimedia.org/wiki/File%3ACampaign_Ribbon_%28USA%29%2C_1888_%28CH_18800035%29.jpg",
      "kind": "Archival illustration",
      "description": "Maker unidentified · Cooper Hewitt, Smithsonian Design Museum · Wikimedia Commons. Harrison and Morton campaign ribbon. A silk ribbon places portraits above the names Harrison and Morton, with the word Protection at the top. Public domain in the United States.",
      "citation": "Maker unidentified · Cooper Hewitt, Smithsonian Design Museum · Wikimedia Commons. Harrison and Morton campaign ribbon. A silk ribbon places portraits above the names Harrison and Morton, with the word Protection at the top. Public domain in the United States.",
      "date": "1888"
    },
    {
      "id": "MAP_ART_1888_2",
      "title": "Democrats put the question of what to do about the surplus at the top of this 1888 campaign poster.",
      "url": "https://commons.wikimedia.org/wiki/File:1888TariffReform.png",
      "kind": "Archival illustration",
      "description": "Artist unidentified · Library of Congress, Prints and Photographs Division. Democrats put the question of what to do about the surplus at the top of this 1888 campaign poster.. An eagle spreads its wings above portraits of Cleveland and Thurman under the words “Tariff Reform.” Public domain",
      "citation": "Artist unidentified · Library of Congress, Prints and Photographs Division. Democrats put the question of what to do about the surplus at the top of this 1888 campaign poster.. An eagle spreads its wings above portraits of Cleveland and Thurman under the words “Tariff Reform.” Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1896_2",
      "title": "Portrait of William Jennings Bryan",
      "url": "https://commons.wikimedia.org/wiki/File:Portrait_of_Secretary_William_Jennings_Bryan_of_Nebraska,_1913.jpeg",
      "kind": "Archival illustration",
      "description": "Harris & Ewing. Portrait of William Jennings Bryan. Portrait of William Jennings Bryan Public domain",
      "citation": "Harris & Ewing. Portrait of William Jennings Bryan. Portrait of William Jennings Bryan Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1900_1",
      "title": "The Administration’s Promises Have Been Kept, detail",
      "url": "https://commons.wikimedia.org/wiki/File%3AThe_Administration%27s_Promises_Have_Been_Kept_%28cropped%29.jpg",
      "kind": "Archival illustration",
      "description": "Artist unidentified · Republican campaign poster · Wikimedia Commons. The Administration’s Promises Have Been Kept, detail. William McKinley and Theodore Roosevelt beneath draped flags in a detail of a Republican poster. Public domain in the United States.",
      "citation": "Artist unidentified · Republican campaign poster · Wikimedia Commons. The Administration’s Promises Have Been Kept, detail. William McKinley and Theodore Roosevelt beneath draped flags in a detail of a Republican poster. Public domain in the United States.",
      "date": "1900"
    },
    {
      "id": "MAP_ART_1900_2",
      "title": "A souvenir of the March 4 inauguration pairs the president with the new presiding officer of the Senate.",
      "url": "https://commons.wikimedia.org/wiki/File:President_William_McKinley_and_Vice_President_Theodore_Roosevelt,_Inaugural_Souvenir.jpg",
      "kind": "Archival illustration",
      "description": "Engraver unidentified · Inaugural Souvenir, 1901, via Internet Archive. A souvenir of the March 4 inauguration pairs the president with the new presiding officer of the Senate.. Portraits of William McKinley and Theodore Roosevelt flank an eagle and shield in an engraved frame. Public domain",
      "citation": "Engraver unidentified · Inaugural Souvenir, 1901, via Internet Archive. A souvenir of the March 4 inauguration pairs the president with the new presiding officer of the Senate.. Portraits of William McKinley and Theodore Roosevelt flank an eagle and shield in an engraved frame. Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1904_1",
      "title": "Portrait of Theodore Roosevelt",
      "url": "https://commons.wikimedia.org/wiki/File:Theodore_Roosevelt_by_the_Pach_Bros_(4x5_cropped).jpg",
      "kind": "Archival illustration",
      "description": "Library of Congress, restored by Adam Cuerden. Portrait of Theodore Roosevelt. Portrait of Theodore Roosevelt Public domain",
      "citation": "Library of Congress, restored by Adam Cuerden. Portrait of Theodore Roosevelt. Portrait of Theodore Roosevelt Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1904_2",
      "title": "Portrait of Charles W. Fairbanks",
      "url": "https://commons.wikimedia.org/wiki/File:Charles_W._Fairbanks_(3x4_cropped).jpg",
      "kind": "Archival illustration",
      "description": "E. Chickering and Co. of Boston. Portrait of Charles W. Fairbanks. Portrait of Charles W. Fairbanks Public domain",
      "citation": "E. Chickering and Co. of Boston. Portrait of Charles W. Fairbanks. Portrait of Charles W. Fairbanks Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1908_1",
      "title": "The Nation’s Choice, Taft and Sherman postcard",
      "url": "https://commons.wikimedia.org/wiki/File%3AThe_Nations_Choice_Taft_Sherman_1908_Hyman.jpg",
      "kind": "Archival illustration",
      "description": "Possibly Hyman · campaign postcard · Wikimedia Commons. The Nation’s Choice, Taft and Sherman postcard. William Taft and James Sherman flank an eagle and crossed flags on a gold-bordered postcard. Public domain in the United States.",
      "citation": "Possibly Hyman · campaign postcard · Wikimedia Commons. The Nation’s Choice, Taft and Sherman postcard. William Taft and James Sherman flank an eagle and crossed flags on a gold-bordered postcard. Public domain in the United States.",
      "date": "1908"
    },
    {
      "id": "MAP_ART_1908_2",
      "title": "Portrait of William Howard Taft",
      "url": "https://commons.wikimedia.org/wiki/File:William_Howard_Taft_by_Pach_Brothers_(3x4_ropped).jpg",
      "kind": "Archival illustration",
      "description": "Pach Brothers, restored by Adam Cuerden. Portrait of William Howard Taft. Portrait of William Howard Taft Public domain",
      "citation": "Pach Brothers, restored by Adam Cuerden. Portrait of William Howard Taft. Portrait of William Howard Taft Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1912_2",
      "title": "Portrait of Woodrow Wilson",
      "url": "https://commons.wikimedia.org/wiki/File:President_Woodrow_Wilson_Harris_%26_Ewing_(3x4_cropped_c).jpg",
      "kind": "Archival illustration",
      "description": "Harris & Ewing. Portrait of Woodrow Wilson. Portrait of Woodrow Wilson Public domain",
      "citation": "Harris & Ewing. Portrait of Woodrow Wilson. Portrait of Woodrow Wilson Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1916_1",
      "title": "Suffrage marchers in New York City",
      "url": "https://commons.wikimedia.org/wiki/File%3ASuffragettes_parading_with_banner.png",
      "kind": "Archival illustration",
      "description": "George Grantham Bain · Library of Congress · Wikimedia Commons. Suffrage marchers in New York City. Women in a parade carry a banner saying President Wilson favors votes for women. Public domain in the United States.",
      "citation": "George Grantham Bain · Library of Congress · Wikimedia Commons. Suffrage marchers in New York City. Women in a parade carry a banner saying President Wilson favors votes for women. Public domain in the United States.",
      "date": "Circa 1916"
    },
    {
      "id": "MAP_ART_1916_2",
      "title": "Portrait of Thomas R. Marshall",
      "url": "https://commons.wikimedia.org/wiki/File:Thomas_Riley_Marshall_headshot_(3x4).jpg",
      "kind": "Archival illustration",
      "description": "Harris & Ewing. Portrait of Thomas R. Marshall. Portrait of Thomas R. Marshall Public domain",
      "citation": "Harris & Ewing. Portrait of Thomas R. Marshall. Portrait of Thomas R. Marshall Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1920_2",
      "title": "Portrait of Warren G. Harding",
      "url": "https://commons.wikimedia.org/wiki/File:Warren_G_Harding-Harris_%26_Ewing_(3x4_cropped).jpg",
      "kind": "Archival illustration",
      "description": "Harris & Ewing. Portrait of Warren G. Harding. Portrait of Warren G. Harding Public domain",
      "citation": "Harris & Ewing. Portrait of Warren G. Harding. Portrait of Warren G. Harding Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1924_2",
      "title": "Calvin Coolidge and Charles Dawes in 1924, the year they won the election together.",
      "url": "https://commons.wikimedia.org/wiki/File:Coolidge-Dawes.jpg",
      "kind": "Archival illustration",
      "description": "National Photo Company · Library of Congress. Calvin Coolidge and Charles Dawes in 1924, the year they won the election together.. Coolidge and Dawes stand beside each other in dark suits outdoors. Public domain",
      "citation": "National Photo Company · Library of Congress. Calvin Coolidge and Charles Dawes in 1924, the year they won the election together.. Coolidge and Dawes stand beside each other in dark suits outdoors. Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1928_2",
      "title": "Portrait of Herbert Hoover",
      "url": "https://commons.wikimedia.org/wiki/File:Unsuccessful_1932.jpg",
      "kind": "Archival illustration",
      "description": "Library of Congress. Portrait of Herbert Hoover. Portrait of Herbert Hoover Public domain",
      "citation": "Library of Congress. Portrait of Herbert Hoover. Portrait of Herbert Hoover Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1932_2",
      "title": "Portrait of John Nance Garner",
      "url": "https://commons.wikimedia.org/wiki/File:John_Nance_Garner_(3x4_cropped).jpg",
      "kind": "Archival illustration",
      "description": "Harris & Ewing Collection. Portrait of John Nance Garner. Portrait of John Nance Garner Public domain",
      "citation": "Harris & Ewing Collection. Portrait of John Nance Garner. Portrait of John Nance Garner Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1936_1",
      "title": "Don’t Be Fooled by Figures, Roosevelt reelection handbill",
      "url": "https://commons.wikimedia.org/wiki/File%3A1936_FDR_%22Don%27t_Be_Fooled_by_Figures%22_Re-election_handbill.jpg",
      "kind": "Archival illustration",
      "description": "Democratic National Campaign Committee · Digital image by Centpacrr · Wikimedia Commons. Don’t Be Fooled by Figures, Roosevelt reelection handbill. A printed Democratic handbill urges voters to judge economic claims against their own experience. Public domain in the United States.",
      "citation": "Democratic National Campaign Committee · Digital image by Centpacrr · Wikimedia Commons. Don’t Be Fooled by Figures, Roosevelt reelection handbill. A printed Democratic handbill urges voters to judge economic claims against their own experience. Public domain in the United States.",
      "date": "1936"
    },
    {
      "id": "MAP_ART_1940_1",
      "title": "Portrait of Henry A. Wallace",
      "url": "https://commons.wikimedia.org/wiki/File:Henry-A.-Wallace-Townsend_(3x4_cropped).jpeg",
      "kind": "Archival illustration",
      "description": "D. N. Townsend. Portrait of Henry A. Wallace. Portrait of Henry A. Wallace Public domain",
      "citation": "D. N. Townsend. Portrait of Henry A. Wallace. Portrait of Henry A. Wallace Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1940_2",
      "title": "Portrait of Franklin D. Roosevelt",
      "url": "https://commons.wikimedia.org/wiki/File:FDR-1944-Campaign-Portrait_(cropped).jpg",
      "kind": "Archival illustration",
      "description": "Leon Perskie. Portrait of Franklin D. Roosevelt. Portrait of Franklin D. Roosevelt CC BY 2.0",
      "citation": "Leon Perskie. Portrait of Franklin D. Roosevelt. Portrait of Franklin D. Roosevelt CC BY 2.0",
      "date": null
    },
    {
      "id": "MAP_ART_1944_2",
      "title": "Portrait of Harry S. Truman",
      "url": "https://commons.wikimedia.org/wiki/File:Harry_S_Truman,_bw_half-length_photo_portrait,_facing_front,_1945_(3x4_tilted_cropped).jpg",
      "kind": "Archival illustration",
      "description": "Edmonston Studio. Portrait of Harry S. Truman. Portrait of Harry S. Truman Public domain",
      "citation": "Edmonston Studio. Portrait of Harry S. Truman. Portrait of Harry S. Truman Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1952_1",
      "title": "Portrait of Dwight D. Eisenhower",
      "url": "https://commons.wikimedia.org/wiki/File:Dwight_D._Eisenhower,_official_photo_portrait,_May_29,_1959_(cropped)(3).jpg",
      "kind": "Archival illustration",
      "description": "White House. Portrait of Dwight D. Eisenhower. Portrait of Dwight D. Eisenhower Public domain",
      "citation": "White House. Portrait of Dwight D. Eisenhower. Portrait of Dwight D. Eisenhower Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1952_2",
      "title": "Portrait of Richard Nixon",
      "url": "https://commons.wikimedia.org/wiki/File:Richard_Nixon_In_1960_(3x4_cropped)_(cropped).jpg",
      "kind": "Archival illustration",
      "description": "Louis Fabian Bachrach, Jr. Portrait of Richard Nixon. Portrait of Richard Nixon Public domain",
      "citation": "Louis Fabian Bachrach, Jr. Portrait of Richard Nixon. Portrait of Richard Nixon Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1960_1",
      "title": "Portrait of John F. Kennedy",
      "url": "https://commons.wikimedia.org/wiki/File:John_F._Kennedy,_White_House_color_photo_portrait.jpg",
      "kind": "Archival illustration",
      "description": "Cecil W. Stoughton. Portrait of John F. Kennedy. Portrait of John F. Kennedy Public domain",
      "citation": "Cecil W. Stoughton. Portrait of John F. Kennedy. Portrait of John F. Kennedy Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1964_2",
      "title": "Portrait of Lyndon B. Johnson",
      "url": "https://commons.wikimedia.org/wiki/File:37_Lyndon_Johnson_3x4.jpg",
      "kind": "Archival illustration",
      "description": "Arnold Newman. Portrait of Lyndon B. Johnson. Portrait of Lyndon B. Johnson Public domain",
      "citation": "Arnold Newman. Portrait of Lyndon B. Johnson. Portrait of Lyndon B. Johnson Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1968_2",
      "title": "Portrait of Hubert H. Humphrey",
      "url": "https://commons.wikimedia.org/wiki/File:Hubert_Humphrey_vice_presidential_portrait_color02_(Cropped).jpg",
      "kind": "Archival illustration",
      "description": "United States Secret Service. Portrait of Hubert H. Humphrey. Portrait of Hubert H. Humphrey Public domain",
      "citation": "United States Secret Service. Portrait of Hubert H. Humphrey. Portrait of Hubert H. Humphrey Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1972_2",
      "title": "Portrait of Spiro T. Agnew",
      "url": "https://commons.wikimedia.org/wiki/File:Spiro_Agnew.jpg",
      "kind": "Archival illustration",
      "description": "Creator unidentified. Portrait of Spiro T. Agnew. Portrait of Spiro T. Agnew Public domain",
      "citation": "Creator unidentified. Portrait of Spiro T. Agnew. Portrait of Spiro T. Agnew Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1976_2",
      "title": "Walter Mondale with Jimmy Carter near the presidential helicopter, January 4, 1979.",
      "url": "https://commons.wikimedia.org/wiki/File:1979-01-04MondaleCarter.jpg",
      "kind": "Archival illustration",
      "description": "White House Staff Photographers · Jimmy Carter Presidential Library. Walter Mondale with Jimmy Carter near the presidential helicopter, January 4, 1979.. Mondale and Carter face one another in conversation outdoors. Public domain",
      "citation": "White House Staff Photographers · Jimmy Carter Presidential Library. Walter Mondale with Jimmy Carter near the presidential helicopter, January 4, 1979.. Mondale and Carter face one another in conversation outdoors. Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1980_2",
      "title": "Portrait of Walter F. Mondale",
      "url": "https://commons.wikimedia.org/wiki/File:Walter_Mondale_1977_vice_presidential_portrait_(cropped3).jpg",
      "kind": "Archival illustration",
      "description": "U.S. Senate Historical Office. Portrait of Walter F. Mondale. Portrait of Walter F. Mondale Public domain",
      "citation": "U.S. Senate Historical Office. Portrait of Walter F. Mondale. Portrait of Walter F. Mondale Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1984_2",
      "title": "Portrait of Ronald Reagan",
      "url": "https://commons.wikimedia.org/wiki/File:Official_Portrait_of_President_Reagan_1981-cropped.jpg",
      "kind": "Archival illustration",
      "description": "Michael Evans. Portrait of Ronald Reagan. Portrait of Ronald Reagan Public domain",
      "citation": "Michael Evans. Portrait of Ronald Reagan. Portrait of Ronald Reagan Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1988_1",
      "title": "Portrait of George H. W. Bush",
      "url": "https://commons.wikimedia.org/wiki/File:George_H._W._Bush_presidential_portrait_(cropped_2).jpg",
      "kind": "Archival illustration",
      "description": "David Valdez. Portrait of George H. W. Bush. Portrait of George H. W. Bush Public domain",
      "citation": "David Valdez. Portrait of George H. W. Bush. Portrait of George H. W. Bush Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1988_2",
      "title": "Portrait of Dan Quayle",
      "url": "https://commons.wikimedia.org/wiki/File:Dan_Quayle_(cropped).jpg",
      "kind": "Archival illustration",
      "description": "Creator unidentified. Portrait of Dan Quayle. Portrait of Dan Quayle Public domain",
      "citation": "Creator unidentified. Portrait of Dan Quayle. Portrait of Dan Quayle Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1992_2",
      "title": "Portrait of Al Gore",
      "url": "https://commons.wikimedia.org/wiki/File:Al_Gore,_Vice_President_of_the_United_States,_official_portrait_1994.jpg",
      "kind": "Archival illustration",
      "description": "Creator unidentified. Portrait of Al Gore. Portrait of Al Gore Public domain",
      "citation": "Creator unidentified. Portrait of Al Gore. Portrait of Al Gore Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_1996_1",
      "title": "Portrait of Bill Clinton",
      "url": "https://commons.wikimedia.org/wiki/File:Bill_Clinton.jpg",
      "kind": "Archival illustration",
      "description": "Bob McNeely, White House. Portrait of Bill Clinton. Portrait of Bill Clinton Public domain",
      "citation": "Bob McNeely, White House. Portrait of Bill Clinton. Portrait of Bill Clinton Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_2004_1",
      "title": "Portrait of John Kerry",
      "url": "https://commons.wikimedia.org/wiki/File:John_Kerry_official_Secretary_of_State_portrait_(cropped).jpg",
      "kind": "Archival illustration",
      "description": "United States Department of State. Portrait of John Kerry. Portrait of John Kerry Public domain",
      "citation": "United States Department of State. Portrait of John Kerry. Portrait of John Kerry Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_2008_2",
      "title": "Portrait of Barack Obama",
      "url": "https://commons.wikimedia.org/wiki/File:President_Barack_Obama,_2012_portrait_crop.jpg",
      "kind": "Archival illustration",
      "description": "Pete Souza, White House. Portrait of Barack Obama. Portrait of Barack Obama Public domain",
      "citation": "Pete Souza, White House. Portrait of Barack Obama. Portrait of Barack Obama Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_2012_2",
      "title": "Portrait of Joe Biden",
      "url": "https://commons.wikimedia.org/wiki/File:Joe_Biden_official_portrait_2013_(cropped)_3.jpg",
      "kind": "Archival illustration",
      "description": "The White House. Portrait of Joe Biden. Portrait of Joe Biden Public domain",
      "citation": "The White House. Portrait of Joe Biden. Portrait of Joe Biden Public domain",
      "date": null
    },
    {
      "id": "MAP_ART_2020_2",
      "title": "Portrait of Donald J. Trump",
      "url": "https://commons.wikimedia.org/wiki/File:Donald_Trump_official_portrait_(3x4a).jpg",
      "kind": "Archival illustration",
      "description": "Shealeah Craighead. Portrait of Donald J. Trump. Portrait of Donald J. Trump Public domain",
      "citation": "Shealeah Craighead. Portrait of Donald J. Trump. Portrait of Donald J. Trump Public domain",
      "date": null
    }
  ];
  const house = {
    "1789": {
      "congress": 1,
      "seats": 65,
      "groups": [
        [
          "Pro-Administration",
          37
        ],
        [
          "Anti-Administration",
          28
        ]
      ]
    },
    "1790": {
      "congress": 2,
      "seats": 69,
      "groups": [
        [
          "Pro-Administration",
          39
        ],
        [
          "Anti-Administration",
          30
        ]
      ]
    },
    "1792": {
      "congress": 3,
      "seats": 105,
      "groups": [
        [
          "Pro-Administration",
          51
        ],
        [
          "Anti-Administration",
          54
        ]
      ]
    },
    "1794": {
      "congress": 4,
      "seats": 106,
      "groups": [
        [
          "Federalists",
          47
        ],
        [
          "Democratic Republicans",
          59
        ]
      ]
    },
    "1796": {
      "congress": 5,
      "seats": 106,
      "groups": [
        [
          "Federalists",
          57
        ],
        [
          "Democratic Republicans",
          49
        ]
      ]
    },
    "1798": {
      "congress": 6,
      "seats": 106,
      "groups": [
        [
          "Federalists",
          60
        ],
        [
          "Democratic Republicans",
          46
        ]
      ]
    },
    "1800": {
      "congress": 7,
      "seats": 106,
      "groups": [
        [
          "Federalists",
          38
        ],
        [
          "Democratic Republicans",
          68
        ]
      ]
    },
    "1802": {
      "congress": 8,
      "seats": 142,
      "groups": [
        [
          "Federalists",
          39
        ],
        [
          "Democratic Republicans",
          103
        ]
      ]
    },
    "1804": {
      "congress": 9,
      "seats": 142,
      "groups": [
        [
          "Federalists",
          28
        ],
        [
          "Democratic Republicans",
          114
        ]
      ]
    },
    "1806": {
      "congress": 10,
      "seats": 142,
      "groups": [
        [
          "Federalists",
          26
        ],
        [
          "Democratic Republicans",
          116
        ]
      ]
    },
    "1808": {
      "congress": 11,
      "seats": 142,
      "groups": [
        [
          "Federalists",
          50
        ],
        [
          "Democratic Republicans",
          92
        ]
      ]
    },
    "1810": {
      "congress": 12,
      "seats": 143,
      "groups": [
        [
          "Federalists",
          36
        ],
        [
          "Democratic Republicans",
          107
        ]
      ]
    },
    "1812": {
      "congress": 13,
      "seats": 182,
      "groups": [
        [
          "Federalists",
          68
        ],
        [
          "Democratic Republicans",
          114
        ]
      ]
    },
    "1814": {
      "congress": 14,
      "seats": 183,
      "groups": [
        [
          "Federalists",
          64
        ],
        [
          "Democratic Republicans",
          119
        ]
      ]
    },
    "1816": {
      "congress": 15,
      "seats": 185,
      "groups": [
        [
          "Federalists",
          39
        ],
        [
          "Democratic Republicans",
          146
        ]
      ]
    },
    "1818": {
      "congress": 16,
      "seats": 186,
      "groups": [
        [
          "Federalists",
          26
        ],
        [
          "Democratic Republicans",
          160
        ]
      ]
    },
    "1820": {
      "congress": 17,
      "seats": 187,
      "groups": [
        [
          "Federalists",
          32
        ],
        [
          "Democratic Republicans",
          155
        ]
      ]
    },
    "1822": {
      "congress": 18,
      "seats": 213,
      "groups": [
        [
          "Adams-Clay Republicans",
          72
        ],
        [
          "Jackson Republicans",
          64
        ],
        [
          "Crawford Republicans",
          53
        ],
        [
          "Adams-Clay Federalists",
          15
        ],
        [
          "Jackson Federalists",
          7
        ],
        [
          "Crawford Federalists",
          2
        ]
      ]
    },
    "1824": {
      "congress": 19,
      "seats": 213,
      "groups": [
        [
          "Adams",
          109
        ],
        [
          "Jacksonians",
          104
        ]
      ]
    },
    "1826": {
      "congress": 20,
      "seats": 213,
      "groups": [
        [
          "Adams",
          100
        ],
        [
          "Jacksonians",
          113
        ]
      ]
    },
    "1828": {
      "congress": 21,
      "seats": 213,
      "groups": [
        [
          "Anti-Jacksonians",
          72
        ],
        [
          "Jacksonians",
          136
        ],
        [
          "Anti-Masonics",
          5
        ]
      ]
    },
    "1830": {
      "congress": 22,
      "seats": 213,
      "groups": [
        [
          "Anti-Jacksonians",
          66
        ],
        [
          "Jacksonians",
          126
        ],
        [
          "Anti-Masonics",
          17
        ],
        [
          "Nullifiers",
          4
        ]
      ]
    },
    "1832": {
      "congress": 23,
      "seats": 240,
      "groups": [
        [
          "Anti-Jacksonians",
          63
        ],
        [
          "Jacksonians",
          143
        ],
        [
          "Anti-Masonics",
          25
        ],
        [
          "Nullifiers",
          9
        ]
      ]
    },
    "1834": {
      "congress": 24,
      "seats": 242,
      "groups": [
        [
          "Anti-Jacksonians",
          75
        ],
        [
          "Jacksonians",
          143
        ],
        [
          "Anti-Masonics",
          16
        ],
        [
          "Nullifiers",
          8
        ]
      ]
    },
    "1836": {
      "congress": 25,
      "seats": 242,
      "groups": [
        [
          "Democrats",
          128
        ],
        [
          "Whigs",
          100
        ],
        [
          "Anti-Masonics",
          7
        ],
        [
          "Nullifiers",
          6
        ],
        [
          "Independent",
          1
        ]
      ]
    },
    "1838": {
      "congress": 26,
      "seats": 242,
      "groups": [
        [
          "Democrats",
          125
        ],
        [
          "Whigs",
          109
        ],
        [
          "Anti-Masonics",
          6
        ],
        [
          "Conservatives",
          2
        ]
      ]
    },
    "1840": {
      "congress": 27,
      "seats": 242,
      "groups": [
        [
          "Democrats",
          98
        ],
        [
          "Whigs",
          142
        ],
        [
          "Independent",
          1
        ],
        [
          "Independent Democrat",
          1
        ]
      ]
    },
    "1842": {
      "congress": 28,
      "seats": 223,
      "groups": [
        [
          "Democrats",
          147
        ],
        [
          "Whigs",
          72
        ],
        [
          "Law and Order",
          2
        ],
        [
          "Independent Democrat",
          1
        ],
        [
          "Independent Whig",
          1
        ]
      ]
    },
    "1844": {
      "congress": 29,
      "seats": 228,
      "groups": [
        [
          "Democrats",
          142
        ],
        [
          "Whigs",
          79
        ],
        [
          "American",
          6
        ]
      ]
    },
    "1846": {
      "congress": 30,
      "seats": 230,
      "groups": [
        [
          "Democrats",
          110
        ],
        [
          "Whigs",
          116
        ],
        [
          "Independent Democrats",
          2
        ],
        [
          "American",
          1
        ],
        [
          "Independent",
          1
        ]
      ]
    },
    "1848": {
      "congress": 31,
      "seats": 233,
      "groups": [
        [
          "Democrats",
          113
        ],
        [
          "Whigs",
          108
        ],
        [
          "Free Soilers",
          9
        ],
        [
          "American",
          1
        ],
        [
          "Independent",
          1
        ]
      ]
    },
    "1850": {
      "congress": 32,
      "seats": 233,
      "groups": [
        [
          "Democrats",
          127
        ],
        [
          "Whigs",
          85
        ],
        [
          "Unionists",
          10
        ],
        [
          "Free Soilers",
          4
        ],
        [
          "Independent Democrats",
          3
        ],
        [
          "States Rights",
          3
        ],
        [
          "Independent Whig",
          1
        ]
      ]
    },
    "1852": {
      "congress": 33,
      "seats": 234,
      "groups": [
        [
          "Democrats",
          157
        ],
        [
          "Whigs",
          71
        ],
        [
          "Free Soilers",
          4
        ],
        [
          "Independent",
          1
        ],
        [
          "Independent Democrat",
          1
        ]
      ]
    },
    "1854": {
      "congress": 34,
      "seats": 234,
      "groups": [
        [
          "Democrats",
          83
        ],
        [
          "Oppositions",
          100
        ],
        [
          "Americans",
          51
        ]
      ]
    },
    "1856": {
      "congress": 35,
      "seats": 237,
      "groups": [
        [
          "Democrats",
          132
        ],
        [
          "Republicans",
          90
        ],
        [
          "Americans",
          14
        ],
        [
          "Independent Democrat",
          1
        ]
      ]
    },
    "1858": {
      "congress": 36,
      "seats": 238,
      "groups": [
        [
          "Democrats",
          83
        ],
        [
          "Republicans",
          116
        ],
        [
          "Opposition",
          19
        ],
        [
          "Anti-Lecompton Democrats",
          8
        ],
        [
          "Independent Democrats",
          7
        ],
        [
          "Americans",
          5
        ]
      ]
    },
    "1860": {
      "congress": 37,
      "seats": 183,
      "groups": [
        [
          "Democrats",
          44
        ],
        [
          "Republicans",
          108
        ],
        [
          "Unionists",
          26
        ],
        [
          "Constitutional Unionists",
          2
        ],
        [
          "Unions",
          2
        ],
        [
          "Independent Democrat",
          1
        ]
      ]
    },
    "1862": {
      "congress": 38,
      "seats": 184,
      "groups": [
        [
          "Democrats",
          72
        ],
        [
          "Republicans",
          85
        ],
        [
          "Unconditional Unionists",
          16
        ],
        [
          "Unionists",
          9
        ],
        [
          "Independent Republicans",
          2
        ]
      ]
    },
    "1864": {
      "congress": 39,
      "seats": 193,
      "groups": [
        [
          "Democrats",
          38
        ],
        [
          "Republicans",
          136
        ],
        [
          "Unconditional Unionists",
          13
        ],
        [
          "Unionists",
          5
        ],
        [
          "Independent Republican",
          1
        ]
      ]
    },
    "1866": {
      "congress": 40,
      "seats": 226,
      "groups": [
        [
          "Democrats",
          47
        ],
        [
          "Republicans",
          173
        ],
        [
          "Conservatives",
          2
        ],
        [
          "Conservative Republican",
          1
        ],
        [
          "Independent Republican",
          1
        ]
      ]
    },
    "1868": {
      "congress": 41,
      "seats": 243,
      "groups": [
        [
          "Democrats",
          67
        ],
        [
          "Republicans",
          171
        ],
        [
          "Conservatives",
          5
        ]
      ]
    },
    "1870": {
      "congress": 42,
      "seats": 243,
      "groups": [
        [
          "Democrats",
          104
        ],
        [
          "Republicans",
          136
        ],
        [
          "Liberal Republicans",
          2
        ],
        [
          "Independent Republican",
          1
        ]
      ]
    },
    "1872": {
      "congress": 43,
      "seats": 292,
      "groups": [
        [
          "Democrats",
          88
        ],
        [
          "Republicans",
          199
        ],
        [
          "Liberal Republicans",
          4
        ],
        [
          "Independent Democrat",
          1
        ]
      ]
    },
    "1874": {
      "congress": 44,
      "seats": 293,
      "groups": [
        [
          "Democrats",
          182
        ],
        [
          "Republicans",
          103
        ],
        [
          "Independents",
          4
        ],
        [
          "Independent Republicans",
          3
        ],
        [
          "Independent Democrat",
          1
        ]
      ]
    },
    "1876": {
      "congress": 45,
      "seats": 293,
      "groups": [
        [
          "Democrats",
          155
        ],
        [
          "Republicans",
          136
        ],
        [
          "Independent Democrats",
          2
        ]
      ]
    },
    "1878": {
      "congress": 46,
      "seats": 293,
      "groups": [
        [
          "Democrats",
          141
        ],
        [
          "Republicans",
          132
        ],
        [
          "Nationals",
          13
        ],
        [
          "Independent Democrats",
          7
        ]
      ]
    },
    "1880": {
      "congress": 47,
      "seats": 293,
      "groups": [
        [
          "Democrats",
          128
        ],
        [
          "Republicans",
          151
        ],
        [
          "Nationals",
          10
        ],
        [
          "Readjuster Democrats",
          2
        ],
        [
          "Independent",
          1
        ],
        [
          "Independent Democrat",
          1
        ]
      ]
    },
    "1882": {
      "congress": 48,
      "seats": 325,
      "groups": [
        [
          "Democrats",
          196
        ],
        [
          "Republicans",
          117
        ],
        [
          "Readjusters",
          4
        ],
        [
          "Independent Democrats",
          3
        ],
        [
          "Independents",
          2
        ],
        [
          "Nationals",
          2
        ],
        [
          "Independent Republican",
          1
        ]
      ]
    },
    "1884": {
      "congress": 49,
      "seats": 325,
      "groups": [
        [
          "Democrats",
          182
        ],
        [
          "Republicans",
          141
        ],
        [
          "Independent Democrat",
          1
        ],
        [
          "National",
          1
        ]
      ]
    },
    "1886": {
      "congress": 50,
      "seats": 325,
      "groups": [
        [
          "Democrats",
          167
        ],
        [
          "Republicans",
          152
        ],
        [
          "Independent Republicans",
          2
        ],
        [
          "Labors",
          2
        ],
        [
          "Independent",
          1
        ],
        [
          "National",
          1
        ]
      ]
    },
    "1888": {
      "congress": 51,
      "seats": 332,
      "groups": [
        [
          "Democrats",
          152
        ],
        [
          "Republicans",
          179
        ],
        [
          "Labor",
          1
        ]
      ]
    },
    "1890": {
      "congress": 52,
      "seats": 332,
      "groups": [
        [
          "Democrats",
          238
        ],
        [
          "Republicans",
          86
        ],
        [
          "Populists",
          8
        ]
      ]
    },
    "1892": {
      "congress": 53,
      "seats": 356,
      "groups": [
        [
          "Democrats",
          218
        ],
        [
          "Republicans",
          124
        ],
        [
          "Populists",
          11
        ],
        [
          "Independent Democrats",
          2
        ],
        [
          "Silver",
          1
        ]
      ]
    },
    "1894": {
      "congress": 54,
      "seats": 357,
      "groups": [
        [
          "Democrats",
          93
        ],
        [
          "Republicans",
          254
        ],
        [
          "Populists",
          9
        ],
        [
          "Silver",
          1
        ]
      ]
    },
    "1896": {
      "congress": 55,
      "seats": 357,
      "groups": [
        [
          "Democrats",
          124
        ],
        [
          "Republicans",
          206
        ],
        [
          "Populists",
          22
        ],
        [
          "Silver Republicans",
          3
        ],
        [
          "Independent Republican",
          1
        ],
        [
          "Silver",
          1
        ]
      ]
    },
    "1898": {
      "congress": 56,
      "seats": 357,
      "groups": [
        [
          "Democrats",
          161
        ],
        [
          "Republicans",
          187
        ],
        [
          "Populists",
          5
        ],
        [
          "Silver Republicans",
          2
        ],
        [
          "Independent Populist",
          1
        ],
        [
          "Silver",
          1
        ]
      ]
    },
    "1900": {
      "congress": 57,
      "seats": 357,
      "groups": [
        [
          "Democrats",
          151
        ],
        [
          "Republicans",
          200
        ],
        [
          "Populists",
          5
        ],
        [
          "Silver Republican",
          1
        ]
      ]
    },
    "1902": {
      "congress": 58,
      "seats": 386,
      "groups": [
        [
          "Democrats",
          176
        ],
        [
          "Republicans",
          207
        ],
        [
          "Independent Republicans",
          3
        ]
      ]
    },
    "1904": {
      "congress": 59,
      "seats": 386,
      "groups": [
        [
          "Democrats",
          135
        ],
        [
          "Republicans",
          251
        ]
      ]
    },
    "1906": {
      "congress": 60,
      "seats": 391,
      "groups": [
        [
          "Democrats",
          167
        ],
        [
          "Republicans",
          223
        ],
        [
          "Independent Republican",
          1
        ]
      ]
    },
    "1908": {
      "congress": 61,
      "seats": 391,
      "groups": [
        [
          "Democrats",
          172
        ],
        [
          "Republicans",
          219
        ]
      ]
    },
    "1910": {
      "congress": 62,
      "seats": 394,
      "groups": [
        [
          "Democrats",
          230
        ],
        [
          "Republicans",
          162
        ],
        [
          "Progressive Republican",
          1
        ],
        [
          "Socialist",
          1
        ]
      ]
    },
    "1912": {
      "congress": 63,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          291
        ],
        [
          "Republicans",
          134
        ],
        [
          "Progressives",
          9
        ],
        [
          "Independent",
          1
        ]
      ]
    },
    "1914": {
      "congress": 64,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          230
        ],
        [
          "Republicans",
          196
        ],
        [
          "Progressive",
          6
        ],
        [
          "Independent",
          1
        ],
        [
          "Prohibitionist",
          1
        ],
        [
          "Socialist",
          1
        ]
      ]
    },
    "1916": {
      "congress": 65,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          214
        ],
        [
          "Republicans",
          215
        ],
        [
          "Progressives",
          3
        ],
        [
          "Independent Republican",
          1
        ],
        [
          "Prohibitionist",
          1
        ],
        [
          "Socialist",
          1
        ]
      ]
    },
    "1918": {
      "congress": 66,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          192
        ],
        [
          "Republicans",
          240
        ],
        [
          "Prohibitionist",
          1
        ],
        [
          "Union-Labor",
          1
        ]
      ]
    },
    "1920": {
      "congress": 67,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          132
        ],
        [
          "Republicans",
          302
        ],
        [
          "Socialist",
          1
        ]
      ]
    },
    "1922": {
      "congress": 68,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          207
        ],
        [
          "Republicans",
          225
        ],
        [
          "Farmer-Labor",
          2
        ],
        [
          "Socialist",
          1
        ]
      ]
    },
    "1924": {
      "congress": 69,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          183
        ],
        [
          "Republicans",
          247
        ],
        [
          "Farmer-Labor",
          3
        ],
        [
          "American-Labor",
          1
        ],
        [
          "Socialist",
          1
        ]
      ]
    },
    "1926": {
      "congress": 70,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          194
        ],
        [
          "Republicans",
          238
        ],
        [
          "Farmer-Labor",
          2
        ],
        [
          "Socialist",
          1
        ]
      ]
    },
    "1928": {
      "congress": 71,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          164
        ],
        [
          "Republicans",
          270
        ],
        [
          "Farmer-Labor",
          1
        ]
      ]
    },
    "1930": {
      "congress": 72,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          216
        ],
        [
          "Republicans",
          218
        ],
        [
          "Farmer-Labor",
          1
        ]
      ]
    },
    "1932": {
      "congress": 73,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          313
        ],
        [
          "Republicans",
          117
        ],
        [
          "Farmer-Labor",
          5
        ]
      ]
    },
    "1934": {
      "congress": 74,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          322
        ],
        [
          "Republicans",
          103
        ],
        [
          "Progressives",
          7
        ],
        [
          "Farmer-Labor",
          3
        ]
      ]
    },
    "1936": {
      "congress": 75,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          334
        ],
        [
          "Republicans",
          88
        ],
        [
          "Progressives",
          8
        ],
        [
          "Farmer-Labor",
          5
        ]
      ]
    },
    "1938": {
      "congress": 76,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          262
        ],
        [
          "Republicans",
          169
        ],
        [
          "Progressives",
          2
        ],
        [
          "Farmer-Labor",
          1
        ],
        [
          "American Labor",
          1
        ]
      ]
    },
    "1940": {
      "congress": 77,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          267
        ],
        [
          "Republicans",
          162
        ],
        [
          "Progressives",
          3
        ],
        [
          "Farmer-Labor",
          1
        ],
        [
          "American Labor",
          1
        ],
        [
          "Independent Democrat",
          1
        ]
      ]
    },
    "1942": {
      "congress": 78,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          222
        ],
        [
          "Republicans",
          209
        ],
        [
          "Progressives",
          2
        ],
        [
          "Farmer-Labor",
          1
        ],
        [
          "American Labor",
          1
        ]
      ]
    },
    "1944": {
      "congress": 79,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          244
        ],
        [
          "Republicans",
          189
        ],
        [
          "Progressives",
          1
        ],
        [
          "American Labor",
          1
        ]
      ]
    },
    "1946": {
      "congress": 80,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          188
        ],
        [
          "Republicans",
          246
        ],
        [
          "American Labor",
          1
        ]
      ]
    },
    "1948": {
      "congress": 81,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          263
        ],
        [
          "Republicans",
          171
        ],
        [
          "American Labor",
          1
        ]
      ]
    },
    "1950": {
      "congress": 82,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          235
        ],
        [
          "Republicans",
          199
        ],
        [
          "Independent",
          1
        ]
      ]
    },
    "1952": {
      "congress": 83,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          213
        ],
        [
          "Republicans",
          221
        ],
        [
          "Independent",
          1
        ]
      ]
    },
    "1954": {
      "congress": 84,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          232
        ],
        [
          "Republicans",
          203
        ]
      ]
    },
    "1956": {
      "congress": 85,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          232
        ],
        [
          "Republicans",
          203
        ]
      ]
    },
    "1958": {
      "congress": 86,
      "seats": 436,
      "groups": [
        [
          "Democrats",
          282
        ],
        [
          "Republicans",
          153
        ],
        [
          "Independent Democrat",
          1
        ]
      ]
    },
    "1960": {
      "congress": 87,
      "seats": 437,
      "groups": [
        [
          "Democrats",
          264
        ],
        [
          "Republicans",
          173
        ]
      ]
    },
    "1962": {
      "congress": 88,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          258
        ],
        [
          "Republicans",
          176
        ],
        [
          "Independent Democrat",
          1
        ]
      ]
    },
    "1964": {
      "congress": 89,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          295
        ],
        [
          "Republicans",
          140
        ]
      ]
    },
    "1966": {
      "congress": 90,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          248
        ],
        [
          "Republicans",
          187
        ]
      ]
    },
    "1968": {
      "congress": 91,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          243
        ],
        [
          "Republicans",
          192
        ]
      ]
    },
    "1970": {
      "congress": 92,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          255
        ],
        [
          "Republicans",
          180
        ]
      ]
    },
    "1972": {
      "congress": 93,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          243
        ],
        [
          "Republicans",
          192
        ]
      ]
    },
    "1974": {
      "congress": 94,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          291
        ],
        [
          "Republicans",
          144
        ]
      ]
    },
    "1976": {
      "congress": 95,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          292
        ],
        [
          "Republicans",
          143
        ]
      ]
    },
    "1978": {
      "congress": 96,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          278
        ],
        [
          "Republicans",
          157
        ]
      ]
    },
    "1980": {
      "congress": 97,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          243
        ],
        [
          "Republicans",
          192
        ]
      ]
    },
    "1982": {
      "congress": 98,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          269
        ],
        [
          "Republicans",
          166
        ]
      ]
    },
    "1984": {
      "congress": 99,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          253
        ],
        [
          "Republicans",
          181
        ]
      ]
    },
    "1986": {
      "congress": 100,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          258
        ],
        [
          "Republicans",
          177
        ]
      ]
    },
    "1988": {
      "congress": 101,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          260
        ],
        [
          "Republicans",
          175
        ]
      ]
    },
    "1990": {
      "congress": 102,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          267
        ],
        [
          "Republicans",
          167
        ],
        [
          "Independent",
          1
        ]
      ]
    },
    "1992": {
      "congress": 103,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          258
        ],
        [
          "Republicans",
          176
        ],
        [
          "Independent",
          1
        ]
      ]
    },
    "1994": {
      "congress": 104,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          204
        ],
        [
          "Republicans",
          230
        ],
        [
          "Independent",
          1
        ]
      ]
    },
    "1996": {
      "congress": 105,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          207
        ],
        [
          "Republicans",
          226
        ],
        [
          "Independent",
          2
        ]
      ]
    },
    "1998": {
      "congress": 106,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          211
        ],
        [
          "Republicans",
          223
        ],
        [
          "Independent",
          1
        ]
      ]
    },
    "2000": {
      "congress": 107,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          212
        ],
        [
          "Republicans",
          221
        ],
        [
          "Independent",
          2
        ]
      ]
    },
    "2002": {
      "congress": 108,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          205
        ],
        [
          "Republicans",
          229
        ],
        [
          "Independent",
          1
        ]
      ]
    },
    "2004": {
      "congress": 109,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          202
        ],
        [
          "Republicans",
          232
        ],
        [
          "Independent",
          1
        ]
      ]
    },
    "2006": {
      "congress": 110,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          233
        ],
        [
          "Republicans",
          202
        ]
      ]
    },
    "2008": {
      "congress": 111,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          257
        ],
        [
          "Republicans",
          178
        ]
      ]
    },
    "2010": {
      "congress": 112,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          193
        ],
        [
          "Republicans",
          242
        ]
      ]
    },
    "2012": {
      "congress": 113,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          201
        ],
        [
          "Republicans",
          234
        ]
      ]
    },
    "2014": {
      "congress": 114,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          188
        ],
        [
          "Republicans",
          247
        ]
      ]
    },
    "2016": {
      "congress": 115,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          194
        ],
        [
          "Republicans",
          241
        ]
      ]
    },
    "2018": {
      "congress": 116,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          235
        ],
        [
          "Republicans",
          199
        ]
      ]
    },
    "2020": {
      "congress": 117,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          222
        ],
        [
          "Republicans",
          212
        ]
      ]
    },
    "2022": {
      "congress": 118,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          213
        ],
        [
          "Republicans",
          222
        ]
      ]
    },
    "2024": {
      "congress": 119,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          215
        ],
        [
          "Republicans",
          220
        ]
      ]
    },
    "2026": {
      "congress": 120,
      "seats": 435,
      "groups": [
        [
          "Democrats",
          260
        ],
        [
          "Republicans",
          175
        ]
      ]
    }
  };
  const certificates = {
    "2012": {
      "AL": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-alabama.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-alabama.pdf"
      ],
      "AK": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-alaska.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-alaska.pdf"
      ],
      "AZ": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-arizona.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-arizona.pdf"
      ],
      "AR": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-arkansas.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-arkansas.pdf"
      ],
      "CA": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-california.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-california.pdf"
      ],
      "CO": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-colorado.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-colorado.pdf"
      ],
      "CT": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-connecticut.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-connecticut.pdf"
      ],
      "DE": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-delaware.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-delaware.pdf"
      ],
      "DC": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-district-of-columbia.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-district-of-columbia.pdf"
      ],
      "FL": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-florida.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-florida.pdf"
      ],
      "GA": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-georgia.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-georgia.pdf"
      ],
      "HI": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-hawaii.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-hawaii.pdf"
      ],
      "ID": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-idaho.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-idaho.pdf"
      ],
      "IL": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-illinois.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-illinois.pdf"
      ],
      "IN": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-indiana.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-indiana.pdf"
      ],
      "IA": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-iowa.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-iowa.pdf"
      ],
      "KS": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-kansas.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-kansas.pdf"
      ],
      "KY": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-kentucky.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-kentucky.pdf"
      ],
      "LA": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-louisiana.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-louisiana.pdf"
      ],
      "ME": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-maine.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-maine.pdf"
      ],
      "MD": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-maryland.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-maryland.pdf"
      ],
      "MA": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-massachusetts.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-massachusetts.pdf"
      ],
      "MI": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-michigan.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-michigan.pdf"
      ],
      "MN": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-minnesota.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-minnesota.pdf"
      ],
      "MS": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-mississippi.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-mississippi.pdf"
      ],
      "MO": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-missouri.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-missouri.pdf"
      ],
      "MT": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-montana.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-montana.pdf"
      ],
      "NE": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-nebraska.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-nebraska.pdf"
      ],
      "NV": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-nevada.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-nevada.pdf"
      ],
      "NH": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-new-hampshire.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-new-hampshire.pdf"
      ],
      "NJ": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-new-jersey.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-new-jersey.pdf"
      ],
      "NM": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-new-mexico.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-new-mexico.pdf"
      ],
      "NY": [
        "https://www.archives.gov/files/electoral-college/2012/ascertainment-new-york.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-new-york.pdf"
      ],
      "NC": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-north-carolina.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-north-carolina.pdf"
      ],
      "ND": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-north-dakota.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-north-dakota.pdf"
      ],
      "OH": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-ohio.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-ohio.pdf"
      ],
      "OK": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-oklahoma.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-oklahoma.pdf"
      ],
      "OR": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-oregon.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-oregon.pdf"
      ],
      "PA": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-pennsylvania.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-pennsylvania.pdf"
      ],
      "RI": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-rhode-island.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-rhode-island.pdf"
      ],
      "SC": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-south-carolina.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-south-carolina.pdf"
      ],
      "SD": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-south-dakota.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-south-dakota.pdf"
      ],
      "TN": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-tennessee.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-tennessee.pdf"
      ],
      "TX": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-texas.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-texas.pdf"
      ],
      "UT": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-utah.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-utah.pdf"
      ],
      "VT": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-vermont.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-vermont.pdf"
      ],
      "VA": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-virginia.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-virginia.pdf"
      ],
      "WA": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-washington.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-washington.pdf"
      ],
      "WV": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-west-virginia.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-west-virginia.pdf"
      ],
      "WI": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-wisconsin.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-wisconsin.pdf"
      ],
      "WY": [
        "https://www.archives.gov/files/electoral-college/2012/2012-ascertainment-wyoming.pdf",
        "https://www.archives.gov/files/electoral-college/2012/vote-wyoming.pdf"
      ]
    },
    "2016": {
      "AL": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-alabama.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-alabama.pdf"
      ],
      "AK": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-alaska.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-alaska.pdf"
      ],
      "AZ": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-arizona.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-arizona.pdf"
      ],
      "AR": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-arkansas.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-arkansas.pdf"
      ],
      "CA": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-california.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-california.pdf"
      ],
      "CO": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-colorado.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-colorado.pdf"
      ],
      "CT": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-connecticut.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-connecticut.pdf"
      ],
      "DE": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-delaware.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-delaware.pdf"
      ],
      "DC": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-washington-dc.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-washington-dc.pdf"
      ],
      "FL": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-florida.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-florida.pdf"
      ],
      "GA": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-georgia.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-georgia.pdf"
      ],
      "HI": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-hawaii.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-hawaii.pdf"
      ],
      "ID": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-idaho.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-idaho.pdf"
      ],
      "IL": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-illinois.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-illinois.pdf"
      ],
      "IN": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-indiana.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-indiana.pdf"
      ],
      "IA": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-iowa.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-iowa.pdf"
      ],
      "KS": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-kansas.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-kansas.pdf"
      ],
      "KY": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-kentucky.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-kentucky.pdf"
      ],
      "LA": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-louisiana.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-louisiana.pdf"
      ],
      "ME": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-maine.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-maine.pdf"
      ],
      "MD": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-maryland.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-maryland.pdf"
      ],
      "MA": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-massachusetts.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-massachusetts.pdf"
      ],
      "MI": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-michigan.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-michigan.pdf"
      ],
      "MN": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-minnesota.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-minnesota.pdf"
      ],
      "MS": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-mississippi.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-mississippi.pdf"
      ],
      "MO": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-missouri.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-missouri.pdf"
      ],
      "MT": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-montana.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-montana.pdf"
      ],
      "NE": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-nebraska.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-nebraska.pdf"
      ],
      "NV": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-nevada.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-nevada.pdf"
      ],
      "NH": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-new-hampshire.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-new-hampshire.pdf"
      ],
      "NJ": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-new-jersey.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-new-jersey.pdf"
      ],
      "NM": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-new-mexico.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-new-mexico.pdf"
      ],
      "NY": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-new-york.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-new-york.pdf"
      ],
      "NC": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-north-carolina.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-north-carolina.pdf"
      ],
      "ND": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-north-dakota.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-north-dakota.pdf"
      ],
      "OH": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-ohio.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-ohio.pdf"
      ],
      "OK": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-oklahoma.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-oklahoma.pdf"
      ],
      "OR": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-oregon.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-oregon.pdf"
      ],
      "PA": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-pennsylvania.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-pennsylvania.pdf"
      ],
      "RI": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-rhode-island.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-rhode-island.pdf"
      ],
      "SC": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-south-carolina.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-south-carolina.pdf"
      ],
      "SD": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-south-dakota.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-south-dakota.pdf"
      ],
      "TN": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-tennessee.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-tennessee.pdf"
      ],
      "TX": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-texas.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-texas.pdf"
      ],
      "UT": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-utah.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-utah.pdf"
      ],
      "VT": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-vermont.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-vermont.pdf"
      ],
      "VA": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-virginia.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-virginia.pdf"
      ],
      "WA": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-washington.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-washington.pdf"
      ],
      "WV": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-west-virginia.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-west-virginia.pdf"
      ],
      "WI": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-wisconsin.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-wisconsin.pdf"
      ],
      "WY": [
        "https://www.archives.gov/files/electoral-college/2016/ascertainment-wyoming.pdf",
        "https://www.archives.gov/files/electoral-college/2016/vote-wyoming.pdf"
      ]
    },
    "2020": {
      "AL": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-alabama.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-alabama.pdf"
      ],
      "AK": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-alaska.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-alaska.pdf"
      ],
      "AZ": [
        "https://www.archives.gov/files/ascertainment-arizona.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-arizona.pdf"
      ],
      "AR": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-arkansas.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-arkansas.pdf"
      ],
      "CA": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-california.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-california.pdf"
      ],
      "CO": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-colorado.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-colorado.pdf"
      ],
      "CT": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-connecticut.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-connecticut.pdf"
      ],
      "DE": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-delaware.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-delaware.pdf"
      ],
      "DC": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-washington-dc.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-washington-dc.pdf"
      ],
      "FL": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-florida.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-florida.pdf"
      ],
      "GA": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-georgia.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-georgia.pdf"
      ],
      "HI": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-hawaii.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-hawaii.pdf"
      ],
      "ID": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-idaho.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-idaho.pdf"
      ],
      "IL": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-illinois.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-illinois.pdf"
      ],
      "IN": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-indiana.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-indiana.pdf"
      ],
      "IA": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-iowa.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-iowa.pdf"
      ],
      "KS": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-kansas.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-kansas.pdf"
      ],
      "KY": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-kentucky.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-kentucky.pdf"
      ],
      "LA": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-louisiana.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-louisiana.pdf"
      ],
      "ME": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-maine.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-maine.pdf"
      ],
      "MD": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-maryland.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-maryland.pdf"
      ],
      "MA": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-massachusetts.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-massachusetts.pdf"
      ],
      "MI": [
        "https://www.archives.gov/files/ascertainment-michigan.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-michigan.pdf"
      ],
      "MN": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-minnesota.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-minnesota.pdf"
      ],
      "MS": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-mississippi.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-mississippi.pdf"
      ],
      "MO": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-missouri.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-missouri.pdf"
      ],
      "MT": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-montana.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-montana.pdf"
      ],
      "NE": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-nebraska.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-nebraska.pdf"
      ],
      "NV": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-nevada.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-nevada.pdf"
      ],
      "NH": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-new-hampshire.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-new-hampshire.pdf"
      ],
      "NJ": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-new-jersey.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-new-jersey.pdf"
      ],
      "NM": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-new-mexico.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-new-mexico.pdf"
      ],
      "NY": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-new-york.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-new-york.pdf"
      ],
      "NC": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-north-carolina.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-north-carolina.pdf"
      ],
      "ND": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-north-dakota.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-north-dakota.pdf"
      ],
      "OH": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-ohio.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-ohio.pdf"
      ],
      "OK": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-oklahoma.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-oklahoma.pdf"
      ],
      "OR": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-oregon.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-oregon.pdf"
      ],
      "PA": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-pennsylvania.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-pennsylvania.pdf"
      ],
      "RI": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-rhode-island.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-rhode-island.pdf"
      ],
      "SC": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-south-carolina.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-south-carolina.pdf"
      ],
      "SD": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-south-dakota.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-south-dakota.pdf"
      ],
      "TN": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-tennessee.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-tennessee.pdf"
      ],
      "TX": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-texas.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-texas.pdf"
      ],
      "UT": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-utah.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-utah.pdf"
      ],
      "VT": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-vermont.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-vermont.pdf"
      ],
      "VA": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-virginia.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-virginia.pdf"
      ],
      "WA": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-washington.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-washington.pdf"
      ],
      "WV": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-west-virginia.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-west-virginia.pdf"
      ],
      "WI": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-wisconsin.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-wisconsin.pdf"
      ],
      "WY": [
        "https://www.archives.gov/files/electoral-college/2020/ascertainment-wyoming.pdf",
        "https://www.archives.gov/files/electoral-college/2020/vote-wyoming.pdf"
      ]
    },
    "2024": {
      "AL": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-alabama.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-alabama.pdf"
      ],
      "AK": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-alaska.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-alaska.pdf"
      ],
      "AZ": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-arizona.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-arizona.pdf"
      ],
      "AR": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-arkansas.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-arkansas.pdf"
      ],
      "CA": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-california.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-california.pdf"
      ],
      "CO": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-colorado.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-colorado.pdf"
      ],
      "CT": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-connecticut.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-connecticut.pdf"
      ],
      "DE": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-delaware.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-delaware.pdf"
      ],
      "DC": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-washington-dc.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-washington-dc.pdf"
      ],
      "FL": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-florida.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-florida.pdf"
      ],
      "GA": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-georgia.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-georgia.pdf"
      ],
      "HI": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-hawaii.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-hawaii.pdf"
      ],
      "ID": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-idaho.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-idaho.pdf"
      ],
      "IL": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-illinois.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-illinois.pdf"
      ],
      "IN": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-indiana.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-indiana.pdf"
      ],
      "IA": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-iowa.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-iowa.pdf"
      ],
      "KS": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-kansas.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-kansas.pdf"
      ],
      "KY": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-kentucky.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-kentucky.pdf"
      ],
      "LA": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-louisiana.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-louisiana.pdf"
      ],
      "ME": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-maine.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-maine.pdf"
      ],
      "MD": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-maryland.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-maryland.pdf"
      ],
      "MA": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-massachusetts.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-massachusetts.pdf"
      ],
      "MI": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-michigan.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-michigan.pdf"
      ],
      "MN": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-minnesota.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-minnesota.pdf"
      ],
      "MS": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-mississippi.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-mississippi.pdf"
      ],
      "MO": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-missouri.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-missouri.pdf"
      ],
      "MT": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-montana.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-montana.pdf"
      ],
      "NE": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-nebraska.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-nebraska.pdf"
      ],
      "NV": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-nevada.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-nevada.pdf"
      ],
      "NH": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-new-hampshire.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-new-hampshire.pdf"
      ],
      "NJ": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-new-jersey.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-new-jersey.pdf"
      ],
      "NM": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-new-mexico.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-new-mexico.pdf"
      ],
      "NY": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-new-york.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-new-york.pdf"
      ],
      "NC": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-north-carolina.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-north-carolina.pdf"
      ],
      "ND": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-north-dakota.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-north-dakota.pdf"
      ],
      "OH": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-ohio.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-ohio.pdf"
      ],
      "OK": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-oklahoma.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-oklahoma.pdf"
      ],
      "OR": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-oregon.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-oregon.pdf"
      ],
      "PA": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-pennsylvania.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-pennsylvania.pdf"
      ],
      "RI": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-rhode-island.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-rhode-island.pdf"
      ],
      "SC": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-south-carolina.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-south-carolina.pdf"
      ],
      "SD": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-south-dakota.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-south-dakota.pdf"
      ],
      "TN": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-tennessee.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-tennessee.pdf"
      ],
      "TX": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-texas.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-texas.pdf"
      ],
      "UT": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-utah.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-utah.pdf"
      ],
      "VT": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-vermont.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-vermont.pdf"
      ],
      "VA": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-virginia.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-virginia.pdf"
      ],
      "WA": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-washington.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-washington.pdf"
      ],
      "WV": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-west-virginia.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-west-virginia.pdf"
      ],
      "WI": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-wisconsin.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-wisconsin.pdf"
      ],
      "WY": [
        "https://www.archives.gov/files/electoral-college/2024/ascertainment-wyoming.pdf",
        "https://www.archives.gov/files/electoral-college/2024/vote-wyoming.pdf"
      ]
    }
  };
  const {content,elections:{elections}} = window.ATLAS_DATA;
  content.sources.push(...sources);
  content.midterms.push(...midterms);
  content.midterms.sort((a,b) => a.year-b.year);
  content.house = house;
  const cycles = Object.keys(house).map(Number);
  for (const [i,year] of cycles.entries()) {
    const entry = house[year];
    const prior = house[cycles[i-1]];
    const old = new Map(prior?.groups);
    const counted = entry.groups.reduce((sum,[,n]) => sum+n,0);
    entry.year = year;
    entry.previous = prior?.year ?? null;
    entry.sourceIds = ['H15'];
    entry.notes = [];
    if (entry.seats !== counted)
      entry.notes.push('The House lists ' + entry.seats + ' seats and reports ' + counted + ' by affiliation. No party has been assigned here to the difference.');
    if (year === 1930)
      entry.notes.push('Special elections after the deaths of representatives-elect gave Democrats the majority before the House organized.');
    if (year === 2018 || year === 2020)
      entry.notes.push('The House had no election certificate at opening for ' + (year === 2018 ? 'North Carolina’s Ninth District.' : 'New York’s Twenty-second District.'));
    entry.changes = entry.groups.map(([label,n]) => old.has(label) ? n-old.get(label) : null);
  }
  const excluded = note => ({party:null,candidate:null,allocations:[],electoralVotes:0,note});
  Object.assign(elections[0].excludedStates, {
    NY: excluded('New York failed to appoint electors in time for this election.'),
    NC: excluded('North Carolina had yet to ratify the Constitution.'),
    RI: excluded('Rhode Island had yet to ratify the Constitution.')
  });
  for (const [year,code,note] of [
    [1796,'SC','South Carolina gave eight votes each to Jefferson and Thomas Pinckney, who represented different political groups.'],
    [1800,'MD','Maryland divided its ten electors evenly between two tickets. Four candidates each received five votes.'],
    [1892,'ND','North Dakota gave one vote each to Cleveland, Harrison and Weaver.']
  ]) {
    const e = elections.find(x => x.year === year);
    Object.assign(e.states[code], {party:'TIE',candidate:'Tied leaders',split:true,note});
    e.notes.push(note);
  }
  for (const [i,e] of elections.entries()) {
    const year = e.year, prior = elections[i-1];
    const article = content.elections.find(x => x.year === year);
    const references = ['E'+year];
    if (prior) references.push('E'+prior.year);
    if (year === 2024) article.body[1] = article.body[1].replace('The map is an existing CC0','The linked supplementary map is a CC0');
    article.body.push(focus[year] + ' [' + references.join('; ') + ']');
    article.images = pictures[year];
    article.sourceIds = [...new Set([...article.sourceIds,...references,'H15',...pictures[year].map(p=>p.sourceId)])];
    for (const [code,[ascertainment,vote]] of Object.entries(certificates[year] || {}))
      e.states[code].certificates = {ascertainment,vote};
  }
})();
