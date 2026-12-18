/* Directory supplements. Keep source IDs stable when adding references. */
(() => {
  'use strict';
  const sources = [
    {
      "id": "REF_001",
      "title": "Federalists Oppose Madison’s War",
      "publisher": "National Park Service",
      "kind": "Party history research",
      "url": "https://www.nps.gov/articles/federalist-opposition-to-the-war.htm",
      "description": "Follow New England resistance to the War of 1812 and its political costs.",
      "profiles": [
        "Federalist Party"
      ]
    },
    {
      "id": "REF_002",
      "title": "Proceedings of the Hartford Convention",
      "publisher": "U.S. Capitol Visitor Center",
      "kind": "Party history research",
      "url": "https://www.visitthecapitol.gov/artifact/proceedings-convention-delegates-hartford-state-connecticut-december-15-1814-hartford",
      "description": "Examine the printed proceedings of Federalist delegates who challenged wartime policy.",
      "profiles": [
        "Federalist Party"
      ]
    },
    {
      "id": "REF_003",
      "title": "Hartford Convention",
      "publisher": "Center for the Study of Federalism",
      "kind": "Party history research",
      "url": "https://federalism.org/encyclopedia/no-topic/hartford-convention/",
      "description": "The entry explains the delegates’ proposed constitutional changes and why their timing mattered.",
      "profiles": [
        "Federalist Party"
      ]
    },
    {
      "id": "REF_004",
      "title": "The Rise of Political Parties, 1788–1800",
      "publisher": "Ronald Reagan Presidential Library",
      "kind": "Party history research",
      "url": "https://www.reaganlibrary.gov/american-elections-and-campaigns-1788-1800-rise-political-factions-early-republic",
      "description": "Compare the Philadelphia newspapers that championed opposing views of Washington’s administration.",
      "profiles": [
        "Democratic Republican Party or Jeffersonian Republicans"
      ]
    },
    {
      "id": "REF_005",
      "title": "The Origin of Parties",
      "publisher": "EDSITEment, National Endowment for the Humanities",
      "kind": "Party history research",
      "url": "https://edsitement.neh.gov/sites/default/files/2018-08/Origin_of_Parties.pdf#page=8",
      "description": "The teaching packet follows James Madison’s effort to mobilize opposition to Hamilton’s financial program.",
      "profiles": [
        "Democratic Republican Party or Jeffersonian Republicans"
      ]
    },
    {
      "id": "REF_006",
      "title": "First Inauguration",
      "publisher": "Thomas Jefferson Foundation, Monticello",
      "kind": "Party history research",
      "url": "https://www.monticello.org/encyclopedia/first-inauguration",
      "description": "Read how Jefferson prepared to assume office after the bitter election of 1800.",
      "profiles": [
        "Democratic Republican Party or Jeffersonian Republicans"
      ]
    },
    {
      "id": "REF_007",
      "title": "Henry Clay defends the American System",
      "publisher": "U.S. Senate",
      "kind": "Party history research",
      "url": "https://www.senate.gov/artandhistory/history/common/generic/Speeches_ClayAmericanSystem.htm",
      "description": "Explore Clay’s argument for combining tariffs, a national bank and federally supported transportation projects.",
      "profiles": [
        "National Republican Party"
      ]
    },
    {
      "id": "REF_008",
      "title": "Kentucky in the Senate, 1831–1832",
      "publisher": "U.S. Senate",
      "kind": "Party history research",
      "url": "https://www.senate.gov/states/KY/timeline.shtml",
      "description": "The timeline places Clay’s presidential nomination in the context of his return to the Senate.",
      "profiles": [
        "National Republican Party"
      ]
    },
    {
      "id": "REF_009",
      "title": "Senate Censures President",
      "publisher": "U.S. Senate",
      "kind": "Party history research",
      "url": "https://www.senate.gov/about/parties-leadership/censure-president-jackson.htm",
      "description": "Follow the bank controversy from Jackson’s veto to the Senate’s confrontation with the president.",
      "profiles": [
        "National Republican Party"
      ]
    },
    {
      "id": "REF_010",
      "title": "Hard Cider and Log Cabins, 1840",
      "publisher": "Cornell University Library",
      "kind": "Party history research",
      "url": "https://exhibits.library.cornell.edu/vote/feature/1840-hard-cider-and-log-cabins",
      "description": "Campaign objects illustrate how Whigs presented William Henry Harrison to voters.",
      "profiles": [
        "Whig Party"
      ]
    },
    {
      "id": "REF_011",
      "title": "The Campaign of 1840",
      "publisher": "Martin Van Buren National Historic Site, National Park Service",
      "kind": "Party history research",
      "url": "https://www.nps.gov/mava/learn/kidsyouth/the-campaign.htm",
      "description": "A close look at a Whig campaign token shows how its imagery conveyed a political message.",
      "profiles": [
        "Whig Party"
      ]
    },
    {
      "id": "REF_012",
      "title": "Presidential campaign cartoons of 1840",
      "publisher": "Indiana University Libraries",
      "kind": "Party history research",
      "url": "https://collections.libraries.indiana.edu/presidentialcartoons/exhibits/show/elections-by-year/1840",
      "description": "The collection illustrates how cartoonists portrayed Harrison and Van Buren during the economic downturn.",
      "profiles": [
        "Whig Party"
      ]
    },
    {
      "id": "REF_013",
      "title": "Martin Van Buren, Judicial Notice",
      "publisher": "Historical Society of the New York Courts",
      "kind": "Party history research",
      "url": "https://history.nycourts.gov/wp-content/uploads/2019/02/Judicial-Notice-12-compressed.pdf#page=32",
      "description": "The biographical essay explains how New York’s Albany Regency rallied behind Andrew Jackson.",
      "profiles": [
        "Democratic Party Institutional Origins"
      ]
    },
    {
      "id": "REF_014",
      "title": "Andrew Jackson and the 1828 presidential election in newspapers",
      "publisher": "Library of Congress",
      "kind": "Party history research",
      "url": "https://guides.loc.gov/chronicling-america-1828-presidential-election",
      "description": "The newspaper guide traces the rematch between Jackson and John Quincy Adams.",
      "profiles": [
        "Democratic Party Institutional Origins"
      ]
    },
    {
      "id": "REF_015",
      "title": "Martin Van Buren’s Return to the Soil",
      "publisher": "National Park Service",
      "kind": "Party history research",
      "url": "https://www.nps.gov/teachers/classrooms/39vanburen.htm",
      "description": "The account explains why Van Buren wanted to restore two-party competition after the election of 1824.",
      "profiles": [
        "Democratic Party Institutional Origins"
      ]
    },
    {
      "id": "REF_016",
      "title": "Republican National Convention of 1856",
      "publisher": "Papers of Abraham Lincoln",
      "kind": "Party history research",
      "url": "https://papersofabrahamlincoln.org/events/E4015686",
      "description": "The convention record identifies the Philadelphia meeting and the first Republican presidential ticket.",
      "profiles": [
        "Republican Party Institutional Origins"
      ]
    },
    {
      "id": "REF_017",
      "title": "The Origins of the Republican Party",
      "publisher": "Independence Hall Association",
      "kind": "Party history research",
      "url": "https://ushistory.org/philadelphia-pillar/gop/origins",
      "description": "Follow the organizing in Michigan and other states that preceded the national convention.",
      "profiles": [
        "Republican Party Institutional Origins"
      ]
    },
    {
      "id": "REF_018",
      "title": "The 1856 presidential election in newspapers",
      "publisher": "Library of Congress",
      "kind": "Party history research",
      "url": "https://guides.loc.gov/chronicling-america-1856-presidential-election",
      "description": "Contemporary coverage places the first Republican presidential campaign alongside its Democratic and American rivals.",
      "profiles": [
        "Republican Party Institutional Origins"
      ]
    },
    {
      "id": "REF_019",
      "title": "Anti-Masonic Almanacs",
      "publisher": "Scottish Rite Masonic Museum & Library",
      "kind": "Party history research",
      "url": "https://www.srmml.org/anti-masonic-almanacs/",
      "description": "The museum examines printed almanacs that spread opposition to Freemasonry.",
      "profiles": [
        "Anti Masonic Party"
      ]
    },
    {
      "id": "REF_020",
      "title": "Masonic political resistance in Vermont",
      "publisher": "Scottish Rite Masonic Museum & Library",
      "kind": "Party history research",
      "url": "https://www.srmml.org/new-acquisition-highlights-masonic-political-resistance-to-the-anti-masonic-period-in-vermont/",
      "description": "An 1830 letter documents how Vermont Freemasons reacted to the campaign against their lodges.",
      "profiles": [
        "Anti Masonic Party"
      ]
    },
    {
      "id": "REF_021",
      "title": "Contested political conventions",
      "publisher": "Origins, Ohio State University",
      "kind": "Party history research",
      "url": "https://origins.osu.edu/connecting-history/top-ten-contested-political-conventions",
      "description": "The account pairs William Wirt’s candidacy with a map of the 1832 results.",
      "profiles": [
        "Anti Masonic Party"
      ]
    },
    {
      "id": "REF_022",
      "title": "Andrew Jackson’s proclamation on nullification, December 10, 1832",
      "publisher": "Avalon Project, Yale Law School",
      "kind": "Party history research",
      "url": "https://avalon.law.yale.edu/19th_century/jack01.asp",
      "description": "Read Jackson’s constitutional argument against a state’s power to set aside federal law.",
      "profiles": [
        "Nullifier Party and South Carolina Nullification Movement"
      ]
    },
    {
      "id": "REF_023",
      "title": "The Nullification Convention Meets in Columbia",
      "publisher": "South Carolina Historical Society",
      "kind": "Party history research",
      "url": "https://schistory.org/nov-1832-the-nullification-convention-meets-in-columbia/",
      "description": "A political button and an account of the convention connect tariff resistance to the Force Bill.",
      "profiles": [
        "Nullifier Party and South Carolina Nullification Movement"
      ]
    },
    {
      "id": "REF_024",
      "title": "John C. Calhoun",
      "publisher": "National Park Service",
      "kind": "Party history research",
      "url": "https://www.nps.gov/people/john-c-calhoun.htm",
      "description": "The biography sets Calhoun’s defense of nullification alongside his political break with Jackson.",
      "profiles": [
        "Nullifier Party and South Carolina Nullification Movement"
      ]
    },
    {
      "id": "REF_025",
      "title": "Liberty Party",
      "publisher": "Tulane University",
      "kind": "Party history research",
      "url": "https://www2.tulane.edu/~sumter/LibertyParty.html",
      "description": "This account traces the Albany convention and the party’s effort to make abolition an electoral issue.",
      "profiles": [
        "Liberty Party"
      ]
    },
    {
      "id": "REF_026",
      "title": "Political Abolitionism",
      "publisher": "Indiana Historical Bureau",
      "kind": "Party history research",
      "url": "https://www.in.gov/history/for-educators/all-resources-for-educators/resources/underground-railroad/bury-me-in-a-free-land-the-abolitionist-movement-in-indiana-by-gwen-crenshaw/political-abolitionism/",
      "description": "Follow abolitionists’ efforts to persuade northern voters that slavery threatened their interests.",
      "profiles": [
        "Liberty Party"
      ]
    },
    {
      "id": "REF_027",
      "title": "Liberty Party organization record",
      "publisher": "Papers of Abraham Lincoln",
      "kind": "Party history research",
      "url": "https://papersofabrahamlincoln.org/organizations/LI37991",
      "description": "The entry explains the strategic disagreement between electoral abolitionists and William Lloyd Garrison.",
      "profiles": [
        "Liberty Party"
      ]
    },
    {
      "id": "REF_028",
      "title": "Free Soil Banner, Indianapolis, 1848–1854",
      "publisher": "Indianapolis Public Library",
      "kind": "Party history research",
      "url": "https://www.digitalindy.org/digital/collection/fsb",
      "description": "Browse issues of the Indiana paper created to promote Free Soil candidates.",
      "profiles": [
        "Free Soil Party"
      ]
    },
    {
      "id": "REF_029",
      "title": "Free Soil Party in Ohio",
      "publisher": "Encyclopedia of Cleveland History, Case Western Reserve University",
      "kind": "Party history research",
      "url": "https://case.edu/ech/articles/f/free-soil-party",
      "description": "The entry identifies the Western Reserve communities where Free Soil supporters concentrated.",
      "profiles": [
        "Free Soil Party"
      ]
    },
    {
      "id": "REF_030",
      "title": "Abolition and Politics",
      "publisher": "William L. Clements Library, University of Michigan",
      "kind": "Party history research",
      "url": "https://clements.umich.edu/exhibit/townshend/abolition-politics/",
      "description": "Norton Townshend’s political career and an 1848 advertisement illustrate the move from abolitionism to Free Soil.",
      "profiles": [
        "Free Soil Party"
      ]
    },
    {
      "id": "REF_031",
      "title": "Bloody Monday and the American Party",
      "publisher": "Kentucky Historical Society",
      "kind": "Party history research",
      "url": "https://history.ky.gov/markers/bloody-monday-and-american-know-nothing-party",
      "description": "The historical marker describes attacks on immigrant communities during Louisville’s August 1855 election.",
      "profiles": [
        "American Party or Know Nothings"
      ]
    },
    {
      "id": "REF_032",
      "title": "Germans in Kentucky",
      "publisher": "Kentucky Historical Society",
      "kind": "Party history research",
      "url": "https://history.ky.gov/stories-and-blogs/germans-in-kentucky-settlers-revolutionaries-and-neighbors",
      "description": "The account places Know Nothing hostility in the longer history of German settlement in Kentucky.",
      "profiles": [
        "American Party or Know Nothings"
      ]
    },
    {
      "id": "REF_033",
      "title": "History of the 32nd Indiana Infantry Monument",
      "publisher": "National Cemetery Administration, U.S. Department of Veterans Affairs",
      "kind": "Party history research",
      "url": "https://www.cem.va.gov/history/Bloedner-Monument.asp",
      "description": "The monument history documents immigration to Louisville and the nativist backlash that preceded the Civil War.",
      "profiles": [
        "American Party or Know Nothings"
      ]
    },
    {
      "id": "REF_034",
      "title": "Constitutional Union Party in Texas",
      "publisher": "Texas State Historical Association",
      "kind": "Party history research",
      "url": "https://www.tshaonline.org/handbook/entries/constitutional-union-party",
      "description": "This account identifies Texas newspapers and organizers that supported Bell and Everett.",
      "profiles": [
        "Constitutional Union Party"
      ]
    },
    {
      "id": "REF_035",
      "title": "The Constitutional Union convention opens",
      "publisher": "House Divided, Dickinson College",
      "kind": "Party history research",
      "url": "https://hd.housedivided.dickinson.edu/node/31413",
      "description": "The event record traces the Baltimore gathering that nominated John Bell.",
      "profiles": [
        "Constitutional Union Party"
      ]
    },
    {
      "id": "REF_036",
      "title": "Constitutional Union Ticket",
      "publisher": "Tennessee State Library and Archives",
      "kind": "Party history research",
      "url": "https://teva.contentdm.oclc.org/digital/collection/broadsides/id/0/",
      "description": "Examine a campaign broadside promoting Tennessean John Bell for president.",
      "profiles": [
        "Constitutional Union Party"
      ]
    },
    {
      "id": "REF_037",
      "title": "Trade Unions in the 1820s and 1830s",
      "publisher": "Encyclopedia of Greater Philadelphia",
      "kind": "Party history research",
      "url": "https://philadelphiaencyclopedia.org/essays/trade-unions-1820s-30s/",
      "description": "Trace the trade associations that gave Philadelphia workers a base for electoral action.",
      "profiles": [
        "Workingmen s Parties of the 1820s and 1830s"
      ]
    },
    {
      "id": "REF_038",
      "title": "Questions for legislative candidates, 1829",
      "publisher": "Samuel Gompers Papers, University of Maryland",
      "kind": "Party history research",
      "url": "https://www.gompers.umd.edu/Workies%201829%20questions%20for%20candidates.htm",
      "description": "Read what Philadelphia workingmen asked prospective nominees about education and other reforms.",
      "profiles": [
        "Workingmen s Parties of the 1820s and 1830s"
      ]
    },
    {
      "id": "REF_039",
      "title": "The Labor and Radical Press",
      "publisher": "University of Washington",
      "kind": "Party history research",
      "url": "https://depts.washington.edu/labhist/laborpress/Kelling.htm",
      "description": "The press history compares Philadelphia’s Mechanics Free Press with New York’s Working Man’s Advocate.",
      "profiles": [
        "Workingmen s Parties of the 1820s and 1830s"
      ]
    },
    {
      "id": "REF_040",
      "title": "Locofoco platform of 1836",
      "publisher": "Wikisource, Conspectus of the History of Political Parties",
      "kind": "Party history research",
      "url": "https://en.wikisource.org/wiki/Conspectus_of_the_History_of_Political_Parties_and_the_Federal_Government/1836_Locofoco_Platform",
      "description": "Read the New York declaration against bank notes and monopoly privileges.",
      "profiles": [
        "Equal Rights Party or Locofocos"
      ]
    },
    {
      "id": "REF_041",
      "title": "Lawrence H. White on William Leggett",
      "publisher": "Library of Economics and Liberty",
      "kind": "Party history research",
      "url": "https://www.econlib.org/book-chapters/chapter-foreword-by-lawrence-h-white/",
      "description": "The foreword explains how Leggett’s economic writing related to the radical Democrats of 1835.",
      "profiles": [
        "Equal Rights Party or Locofocos"
      ]
    },
    {
      "id": "REF_042",
      "title": "Jonathan Huberman, Virtue and Improvement",
      "publisher": "Columbia University",
      "kind": "Party history research",
      "url": "https://econ.columbia.edu/wp-content/uploads/sites/29/2017/07/Jonathan-Huberman.pdf#page=7",
      "description": "A study of Manhattan Whigs places the Democratic split in the context of the Panic of 1837.",
      "profiles": [
        "Equal Rights Party or Locofocos"
      ]
    },
    {
      "id": "REF_043",
      "title": "New York State Courthouse Postcards, Delaware County",
      "publisher": "Historical Society of the New York Courts",
      "kind": "Party history research",
      "url": "https://history.nycourts.gov/product/2005-calendar/",
      "description": "The courthouse history identifies the site of the Delaware County Anti-Rent trials of the 1840s.",
      "profiles": [
        "Anti Rent Political Movement and Electoral Organizations"
      ]
    },
    {
      "id": "REF_044",
      "title": "The Anti-Rent War in the Helderbergs",
      "publisher": "Berne Historical Project",
      "kind": "Party history research",
      "url": "https://www.bernehistory.org/Local.aspx?ContentID=1c722f16-0c32-441b-a135-8b7fb6a534fa",
      "description": "A local account follows tenant resistance in the hills west of Albany.",
      "profiles": [
        "Anti Rent Political Movement and Electoral Organizations"
      ]
    },
    {
      "id": "REF_045",
      "title": "St. Paul’s Evangelical Lutheran Church, Berne",
      "publisher": "National Register of Historic Places, National Park Service",
      "kind": "Party history research",
      "url": "https://npgallery.nps.gov/GetAsset/2a7290cb-d038-4e5d-8e62-faa4681e4c7f#page=13",
      "description": "The historic property record describes the January 1845 meeting of delegates from eleven counties.",
      "profiles": [
        "Anti Rent Political Movement and Electoral Organizations"
      ]
    },
    {
      "id": "REF_046",
      "title": "Power Struggle Over a New America",
      "publisher": "U.S. House of Representatives",
      "kind": "Party history research",
      "url": "https://history.house.gov/Exhibitions-and-Publications/Johnson-Impeachment/Power-Struggle-Over-a-New-America/",
      "description": "The account follows Andrew Johnson from Tennessee Unionism to the vice presidency and the Reconstruction struggle.",
      "profiles": [
        "National Union Ticket and Coalition of 1864"
      ]
    },
    {
      "id": "REF_047",
      "title": "National Election Ticket, California, 1864",
      "publisher": "Oregon Historical Society",
      "kind": "Party history research",
      "url": "https://www.oregonhistoryproject.org/articles/1864-national-election-ticket-california/",
      "description": "See how a California election ticket presented the wartime presidential contest to voters.",
      "profiles": [
        "National Union Ticket and Coalition of 1864"
      ]
    },
    {
      "id": "REF_048",
      "title": "Primary Source Guide to the Election of 1864",
      "publisher": "Friends of the Lincoln Collection",
      "kind": "Party history research",
      "url": "https://www.friendsofthelincolncollection.org/primary-source-guide-the-election-1864/",
      "description": "The guide brings together election materials illustrating the appeal to War Democrats.",
      "profiles": [
        "National Union Ticket and Coalition of 1864"
      ]
    },
    {
      "id": "REF_049",
      "title": "John C. Frémont, 1813–1890",
      "publisher": "Mr. Lincoln’s White House",
      "kind": "Party history research",
      "url": "https://www.mrlincolnswhitehouse.org/residents-visitors/the-generals-and-admirals/generals-admirals-john-c-fremont-1813-1890/index.html",
      "description": "The biography follows the general’s troubled relationship with Lincoln through the Cleveland nomination.",
      "profiles": [
        "Radical Democracy Party of 1864"
      ]
    },
    {
      "id": "REF_050",
      "title": "Frémont’s acceptance summarized in the Easton Gazette",
      "publisher": "Maryland State Archives",
      "kind": "Party history research",
      "url": "https://msa.maryland.gov/megafile/msa/speccolm/sc2900/sc2940/m11034/pdf/m11034-0499.pdf#page=1",
      "description": "A contemporary newspaper summarizes Frémont’s June 4 letter accepting the nomination.",
      "profiles": [
        "Radical Democracy Party of 1864"
      ]
    },
    {
      "id": "REF_051",
      "title": "Abraham Lincoln and the Radicals",
      "publisher": "Abraham Lincoln’s Classroom",
      "kind": "Party history research",
      "url": "https://www.abrahamlincolnsclassroom.org/abraham-lincolns-contemporaries/abraham-lincoln-and-the-radicals/index.html",
      "description": "The essay places the Cleveland dissidents alongside other Republican critics of Lincoln’s wartime leadership.",
      "profiles": [
        "Radical Democracy Party of 1864"
      ]
    },
    {
      "id": "REF_052",
      "title": "Presidential campaign cartoons of 1872",
      "publisher": "Indiana University Libraries",
      "kind": "Party history research",
      "url": "https://collections.libraries.indiana.edu/presidentialcartoons/exhibits/show/elections-by-year/1872",
      "description": "Compare the images that cartoonists drew of Greeley and Grant during the campaign.",
      "profiles": [
        "Liberal Republican Party"
      ]
    },
    {
      "id": "REF_053",
      "title": "Who Are the Haters?",
      "publisher": "History Teaching Institute, Ohio State University",
      "kind": "Party history research",
      "url": "https://hti.osu.edu/opper/lesson-plans/reconstruction/who-are-the-haters",
      "description": "The cartoon analysis asks how the rival tickets proposed to handle Reconstruction.",
      "profiles": [
        "Liberal Republican Party"
      ]
    },
    {
      "id": "REF_054",
      "title": "Election of 1872",
      "publisher": "Ulysses S. Grant National Historic Site, National Park Service",
      "kind": "Party history research",
      "url": "https://www.nps.gov/ulsg/planyourvisit/election-of-1872.htm",
      "description": "An election exercise introduces the Republican split through the choices facing voters.",
      "profiles": [
        "Liberal Republican Party"
      ]
    },
    {
      "id": "REF_055",
      "title": "James B. Weaver",
      "publisher": "Biographical Dictionary of Iowa, University of Iowa",
      "kind": "Party history research",
      "url": "https://uipress.lib.uiowa.edu/bdi/DetailsPage.aspx?id=399",
      "description": "Follow Weaver’s move from Greenback politics to leadership in the Populist movement.",
      "profiles": [
        "Greenback Independent and Greenback Labor Party"
      ]
    },
    {
      "id": "REF_056",
      "title": "James Weaver’s Minnesota returns",
      "publisher": "Minnesota Historical Election Archive, University of Minnesota",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/candidate/james-weaver/",
      "description": "The state returns record 3,267 votes for the Greenback-Labor presidential ticket in 1880.",
      "profiles": [
        "Greenback Independent and Greenback Labor Party"
      ]
    },
    {
      "id": "REF_057",
      "title": "James B. Weaver’s letter in the Texas Capital, September 26, 1880",
      "publisher": "Portal to Texas History, University of North Texas",
      "kind": "Party history research",
      "url": "https://texashistory.unt.edu/ark%3A/67531/metapth1850048/m1/3/",
      "description": "Read the Iowa candidate’s account of his nomination as it reached Texas voters.",
      "profiles": [
        "Greenback Independent and Greenback Labor Party"
      ]
    },
    {
      "id": "REF_058",
      "title": "The Soft Winter Wheat Boom, part three",
      "publisher": "Kansas Historical Society",
      "kind": "Party history research",
      "url": "https://www.kansashistory.gov/p/kansas-historical-quarterly-the-soft-winter-wheat-boom-3/12939",
      "description": "The study traces the Farmers’ Alliance decision to send delegates to Chicago in 1883.",
      "profiles": [
        "Anti Monopoly Party"
      ]
    },
    {
      "id": "REF_059",
      "title": "Recent History of the United States, 1865–1927",
      "publisher": "ERIC, Institute of Education Sciences",
      "kind": "Party history research",
      "url": "https://files.eric.ed.gov/fulltext/ED623390.pdf#page=150",
      "description": "Compare the May 1884 Anti-Monopoly convention with the Greenback gathering that followed.",
      "profiles": [
        "Anti Monopoly Party"
      ]
    },
    {
      "id": "REF_060",
      "title": "Now Let the Show Go On!",
      "publisher": "Theodore Roosevelt Center, Dickinson State University",
      "kind": "Party history research",
      "url": "https://www.theodorerooseveltcenter.org/digital-library/o287613/",
      "description": "An 1884 cartoon satirizes the candidacies of Benjamin Butler and Belva Lockwood on the same stage.",
      "profiles": [
        "Anti Monopoly Party"
      ]
    },
    {
      "id": "REF_061",
      "title": "Mary Elizabeth Lease in Nebraska",
      "publisher": "Nebraska State Historical Society",
      "kind": "Party history research",
      "url": "https://history.nebraska.gov/publications_section/lease-mary-elizabeth-in-nebraska/",
      "description": "Follow the Kansas orator’s work with the Farmers’ Alliance across state lines.",
      "profiles": [
        "Peoples Party or Populist Party"
      ]
    },
    {
      "id": "REF_062",
      "title": "Populist Convention Reunion",
      "publisher": "Nebraska State Historical Society",
      "kind": "Party history research",
      "url": "https://history.nebraska.gov/publications_section/populist-convention-reunion/",
      "description": "The account revisits the Omaha platform and the nomination of James Weaver.",
      "profiles": [
        "Peoples Party or Populist Party"
      ]
    },
    {
      "id": "REF_063",
      "title": "Farmers, the Populist Party, and Mississippi",
      "publisher": "Mississippi Department of Archives and History",
      "kind": "Party history research",
      "url": "https://mshistory.mdah.ms.gov/issue/farmers-the-populist-party-and-mississippi-1870-1900",
      "description": "A state study tracks the rise of farm protest and the difficulties Populists faced in Mississippi.",
      "profiles": [
        "Peoples Party or Populist Party"
      ]
    },
    {
      "id": "REF_064",
      "title": "The 19th Century Labor Movement That Brought Black and White Arkansans Together",
      "publisher": "What It Means to Be American",
      "kind": "Party history research",
      "url": "https://whatitmeanstobeamerican.org/encounters/the-19th-century-labor-movement-that-brought-black-and-white-arkansans-together/",
      "description": "An Arkansas case study explores how farmers’ and workers’ organizations crossed racial lines in 1888.",
      "profiles": [
        "Union Labor Party"
      ]
    },
    {
      "id": "REF_065",
      "title": "Mary Elizabeth Lease, Orator",
      "publisher": "Kansas Historical Society",
      "kind": "Party history research",
      "url": "https://www.kansashistory.gov/publicat/history/1978spring_blumberg.pdf#page=3",
      "description": "The account identifies former Union Labor supporters among the organizers of a Cowley County convention in 1889.",
      "profiles": [
        "Union Labor Party"
      ]
    },
    {
      "id": "REF_066",
      "title": "Labette County political history, 1901",
      "publisher": "Kansas GenWeb",
      "kind": "Party history research",
      "url": "https://www.ksgenweb.org/archives/labette/1901/212-221.html",
      "description": "A county history follows a Kansas delegate from the founding convention in Cincinnati to the chairmanship of the state committee.",
      "profiles": [
        "Union Labor Party"
      ]
    },
    {
      "id": "REF_067",
      "title": "Henry George on accepting a labor nomination, August 26, 1886",
      "publisher": "Cooperative Individualism",
      "kind": "Party history research",
      "url": "https://www.cooperative-individualism.org/george-henry_a-reply-to-the-question-of-accepting-a-labor-nomination-for-the-mayoralty-of-new-york-city-1886.htm",
      "description": "Read George’s reply when asked whether he would run for mayor of New York City.",
      "profiles": [
        "United Labor Party and the Henry George coalition"
      ]
    },
    {
      "id": "REF_068",
      "title": "Community and Conflict, 1877–1893",
      "publisher": "Who Built America?, American Social History Project",
      "kind": "Party history research",
      "url": "https://www.whobuiltamerica.org/book/wba/part-i-monopoly-and-upheaval-1877-1914/community-and-conflict-working-people-respond-to-industrial-capitalism-1877-1893",
      "description": "The chapter links George’s campaign to the labor boycotts of 1886.",
      "profiles": [
        "United Labor Party and the Henry George coalition"
      ]
    },
    {
      "id": "REF_069",
      "title": "True Mission, Socialists and the Labor Party Question in the U.S.",
      "publisher": "JSTOR",
      "kind": "Party history research",
      "url": "https://www.jstor.org/stable/j.ctt18fs5zw",
      "description": "The chapter on Friedrich Engels and Henry George examines how socialists judged the labor coalition.",
      "profiles": [
        "United Labor Party and the Henry George coalition"
      ]
    },
    {
      "id": "REF_070",
      "title": "Victoria Woodhull in Chronicling America",
      "publisher": "Library of Congress",
      "kind": "Party history research",
      "url": "https://guides.loc.gov/chronicling-america-victoria-woodhull",
      "description": "The guide points to contemporary newspaper accounts of Woodhull’s speeches and presidential bid.",
      "profiles": [
        "Equal Rights and National Equal Rights presidential tickets"
      ]
    },
    {
      "id": "REF_071",
      "title": "Women, the White House and Presidential Campaigns",
      "publisher": "National Constitution Center",
      "kind": "Party history research",
      "url": "https://constitutioncenter.org/blog/women-the-white-house-and-presidential-campaigns",
      "description": "A chronology situates Woodhull’s candidacy among women’s efforts to reach national office.",
      "profiles": [
        "Equal Rights and National Equal Rights presidential tickets"
      ]
    },
    {
      "id": "REF_072",
      "title": "Running for Office",
      "publisher": "New York Heritage",
      "kind": "Party history research",
      "url": "https://nyheritage.org/exhibits/recognizing-womens-right-vote-new-york-state/running-office",
      "description": "The exhibit puts the campaigns of Woodhull and Lockwood alongside earlier bids for elected office.",
      "profiles": [
        "Equal Rights and National Equal Rights presidential tickets"
      ]
    },
    {
      "id": "REF_073",
      "title": "To Washington, The System of the River",
      "publisher": "Stanford University",
      "kind": "Party history research",
      "url": "https://newlands.stanford.edu/9-to-washington",
      "description": "Follow Francis Newlands’s route into the House through the Silver Party and his family’s mining wealth.",
      "profiles": [
        "Silver Party and Silver Democrats of Nevada"
      ]
    },
    {
      "id": "REF_074",
      "title": "Mint to Museum",
      "publisher": "Nevada State Museum, Carson City",
      "kind": "Party history research",
      "url": "https://www.carsonnvmuseum.org/mint-to-museum-en/",
      "description": "A history of the Carson City Mint connects Nevada’s silver economy with the party’s emergence in 1892.",
      "profiles": [
        "Silver Party and Silver Democrats of Nevada"
      ]
    },
    {
      "id": "REF_075",
      "title": "William Morris Stewart",
      "publisher": "U.S. Senate",
      "kind": "Party history research",
      "url": "https://www.senate.gov/senators/FeaturedBios/Featured_Bio_Stewart.htm",
      "description": "The biography traces the long Senate career of Nevada’s leading advocate for silver.",
      "profiles": [
        "Silver Party and Silver Democrats of Nevada"
      ]
    },
    {
      "id": "REF_076",
      "title": "The silver organizers arrive in St. Louis, July 23, 1896",
      "publisher": "Buchanan District Library, Berrien County Record",
      "kind": "Party history research",
      "url": "https://www.buchananlibrary.org/files/f29943f4e/1896-07-23_BR.pdf#page=4",
      "description": "A member of the National Silver executive committee explains why delegates sought a joint ticket.",
      "profiles": [
        "National Silver Party"
      ]
    },
    {
      "id": "REF_077",
      "title": "Silver convention dispatches, Arapahoe Bee, July 31, 1896",
      "publisher": "Oklahoma Historical Society",
      "kind": "Party history research",
      "url": "https://gateway.okhistory.org/ark%3A/67531/metadc2664775/m1/2/",
      "description": "The report follows the reading of the platform and plans to notify the nominees.",
      "profiles": [
        "National Silver Party"
      ]
    },
    {
      "id": "REF_078",
      "title": "The Silver Convention, Corvallis Gazette, July 30, 1896",
      "publisher": "Historic Oregon Newspapers, University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn84022650/1896-07-30/ed-1/seq-1/ocr/",
      "description": "Compare the Silver convention’s nominations with the decisions of Populist delegates in the same city.",
      "profiles": [
        "National Silver Party"
      ]
    },
    {
      "id": "REF_079",
      "title": "Henry M. Teller",
      "publisher": "U.S. Senate",
      "kind": "Party history research",
      "url": "https://www.senate.gov/senators/FeaturedBios/Featured_Bio_Teller.htm",
      "description": "Follow the Colorado senator’s career from his state’s admission to the national silver controversy.",
      "profiles": [
        "Silver Republican Party and movement"
      ]
    },
    {
      "id": "REF_080",
      "title": "Silver Republicans",
      "publisher": "Encyclopedia of the Great Plains, University of Nebraska–Lincoln",
      "kind": "Party history research",
      "url": "https://plainshumanities.unl.edu/encyclopedia/doc/egp.pg.075.html",
      "description": "The regional account traces western dissent from the Republican platform of 1896.",
      "profiles": [
        "Silver Republican Party and movement"
      ]
    },
    {
      "id": "REF_081",
      "title": "Congressional Directory, January 1900, Colorado delegation",
      "publisher": "U.S. Government Publishing Office",
      "kind": "Party history research",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1900-01-10/pdf/CDIR-1900-01-10.pdf#page=39",
      "description": "Teller’s official congressional entry lists him as a Silver Republican.",
      "profiles": [
        "Silver Republican Party and movement"
      ]
    },
    {
      "id": "REF_082",
      "title": "Palmer and Buckner campaign pin",
      "publisher": "Kentucky Library Research Collections, Western Kentucky University",
      "kind": "Party history research",
      "url": "https://digitalcommons.wku.edu/pol_camp_ky/40/",
      "description": "Inspect the National Democratic Party’s own campaign insignia.",
      "profiles": [
        "National Democratic Party or Gold Democrats"
      ]
    },
    {
      "id": "REF_083",
      "title": "The Battling Standards, 1896",
      "publisher": "Cornell University Library",
      "kind": "Party history research",
      "url": "https://exhibits.library.cornell.edu/vote/feature/1896-the-battling-standards",
      "description": "Campaign buttons show how McKinley’s supporters appealed directly to conservative Democrats.",
      "profiles": [
        "National Democratic Party or Gold Democrats"
      ]
    },
    {
      "id": "REF_084",
      "title": "Gold Standard Democrats Organize, August 15, 1896",
      "publisher": "Barrington Area Library",
      "kind": "Party history research",
      "url": "https://balibrary.org/files/PublicCourier/18960815.pdf#page=6",
      "description": "The contemporary report reproduces the call for a separate Democratic convention.",
      "profiles": [
        "National Democratic Party or Gold Democrats"
      ]
    },
    {
      "id": "REF_085",
      "title": "Minnesota Prohibition platform of 1896",
      "publisher": "Minnesota Legislative Reference Library",
      "kind": "Party history research",
      "url": "https://www.lrl.mn.gov/archive/sessions/electionresults/1896-11-03-g-man.pdf#page=3",
      "description": "The state platform pledges support to Joshua Levering and Hale Johnson on the national ticket.",
      "profiles": [
        "Prohibition Party"
      ]
    },
    {
      "id": "REF_086",
      "title": "Prohibition convention dispatch, Daily Capital Journal, May 27, 1896",
      "publisher": "Historic Oregon Newspapers, University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn99063955/1896-05-27/ed-1/seq-1/",
      "description": "A report from the convention describes divisions among the delegates as the meeting opened.",
      "profiles": [
        "Prohibition Party"
      ]
    },
    {
      "id": "REF_087",
      "title": "Presidential election of 1896, county returns",
      "publisher": "Atlas of the Historical Geography of the United States, University of Richmond",
      "kind": "Party history research",
      "url": "https://dsl.richmond.edu/historicalatlas/119/b",
      "description": "The map commentary compares the Levering vote with the support for other minor tickets.",
      "profiles": [
        "Prohibition Party"
      ]
    },
    {
      "id": "REF_088",
      "title": "Independence League convention plans, September 11, 1906",
      "publisher": "Historic Oregon Newspapers, University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/2006260039/1906-09-11/ed-1/seq-5.pdf#page=1",
      "description": "An account of convention timing explains why Hearst wanted to act before New York Democrats met.",
      "profiles": [
        "Independence Party and Hearsts Independence League"
      ]
    },
    {
      "id": "REF_089",
      "title": "Dissent in the Independence League, Morning Oregonian, October 12, 1906",
      "publisher": "Historic Oregon Newspapers, University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1906-10-12/ed-1/seq-1.pdf#page=1",
      "description": "A New York dispatch reports a challenge to Hearst from inside the League.",
      "profiles": [
        "Independence Party and Hearsts Independence League"
      ]
    },
    {
      "id": "REF_090",
      "title": "Thomas Hisgen on the campaign trail, Morning Oregonian, October 13, 1908",
      "publisher": "Historic Oregon Newspapers, University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1908-10-13/ed-1/seq-1/",
      "description": "The report describes how Hisgen framed the election around the power of trusts.",
      "profiles": [
        "Independence Party and Hearsts Independence League"
      ]
    },
    {
      "id": "REF_091",
      "title": "Theodore Roosevelt addresses the Progressive convention, August 1912",
      "publisher": "Wikisource",
      "kind": "Party history research",
      "url": "https://en.wikisource.org/wiki/Address_by_Theodore_Roosevelt_before_the_convention_of_the_National_Progressive_Party_in_Chicago",
      "description": "Read Roosevelt’s criticism of the established parties and his case for a new organization.",
      "profiles": [
        "Progressive Party of 1912 or Bull Moose Party"
      ]
    },
    {
      "id": "REF_092",
      "title": "Progressive Party documents, 1912",
      "publisher": "Theodore Roosevelt Center, Dickinson State University",
      "kind": "Party history research",
      "url": "https://www.theodorerooseveltcenter.org/creator/progressive-party-1912/",
      "description": "Browse convention proceedings and a song sheet used by Progressive campaigners.",
      "profiles": [
        "Progressive Party of 1912 or Bull Moose Party"
      ]
    },
    {
      "id": "REF_093",
      "title": "The Progressive Cause Is Greater Than Any Individual",
      "publisher": "American Presidency Project, UC Santa Barbara",
      "kind": "Party history research",
      "url": "https://www.presidency.ucsb.edu/documents/the-progressive-cause-greater-than-any-individual-remarks-milwaukee-wi",
      "description": "Read the speech Roosevelt delivered in Milwaukee after an attempt on his life.",
      "profiles": [
        "Progressive Party of 1912 or Bull Moose Party"
      ]
    },
    {
      "id": "REF_094",
      "title": "Robert La Follette delivers a Labor Day radio address",
      "publisher": "Wisconsin Historical Society",
      "kind": "Party history research",
      "url": "https://www.wisconsinhistory.org/record/image/W0143F9",
      "description": "A campaign photograph shows the Wisconsin senator speaking into a radio microphone in 1924.",
      "profiles": [
        "Progressive Party and La Follette campaign of 1924"
      ]
    },
    {
      "id": "REF_095",
      "title": "La Follette presidential campaign correspondence, 1924–1925",
      "publisher": "American Jewish Archives",
      "kind": "Party history research",
      "url": "https://collections.americanjewisharchives.org/ms/ms4787/ms4787.046.016.1100.pdf#page=4",
      "description": "An August 1924 letter from campaign headquarters invites the recipient to speak for the ticket.",
      "profiles": [
        "Progressive Party and La Follette campaign of 1924"
      ]
    },
    {
      "id": "REF_096",
      "title": "Wheeler accepts the vice-presidential nomination, Eugene Guard, July 19, 1924",
      "publisher": "Historic Oregon Newspapers, University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn96088108/1924-07-19/ed-1/seq-1.pdf#page=1",
      "description": "The dispatch describes La Follette’s personal appeal to the Montana senator to join the campaign.",
      "profiles": [
        "Progressive Party and La Follette campaign of 1924"
      ]
    },
    {
      "id": "REF_097",
      "title": "National Party documents, 1917–1919",
      "publisher": "Early American Marxism, Marxists Internet Archive",
      "kind": "Party history research",
      "url": "https://www.marxists.org/history/usa/eam/other/np/natpartydownloads.html",
      "description": "The document index traces early meetings and the break over American participation in World War I.",
      "profiles": [
        "National Party of 1917 1919"
      ]
    },
    {
      "id": "REF_098",
      "title": "National Party officials, 1917–1919",
      "publisher": "Early American Marxism, Marxists Internet Archive",
      "kind": "Party history research",
      "url": "https://www.marxists.org/history/usa/eam/other/np/natpartyofficials.html",
      "description": "Biographical entries identify party officers and their earlier political affiliations.",
      "profiles": [
        "National Party of 1917 1919"
      ]
    },
    {
      "id": "REF_099",
      "title": "The National Party, Oregon Daily Journal, March 5, 1918",
      "publisher": "Historic Oregon Newspapers, University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn85042444/1918-03-05/ed-1/seq-8/ocr/",
      "description": "An editorial previews the Chicago convention and weighs the role of Prohibition organizers.",
      "profiles": [
        "National Party of 1917 1919"
      ]
    },
    {
      "id": "REF_100",
      "title": "Suffrage Prisoners Banner",
      "publisher": "National Park Service",
      "kind": "Party history research",
      "url": "https://www.nps.gov/articles/000/teaching-suffrage-prisoners-banner.htm",
      "description": "A 1917 photograph shows Mary Winsor displaying a banner about imprisoned suffragists.",
      "profiles": [
        "National Woman s Party"
      ]
    },
    {
      "id": "REF_101",
      "title": "Lafayette Park and First Amendment rights",
      "publisher": "National Park Service",
      "kind": "Party history research",
      "url": "https://www.nps.gov/articles/lafayette-park-first-amendment-rights-on-the-president-s-doorstep-teaching-with-historic-places.htm",
      "description": "The park history places the White House pickets in a long tradition of demonstrations at the president’s doorstep.",
      "profiles": [
        "National Woman s Party"
      ]
    },
    {
      "id": "REF_102",
      "title": "Woman Suffrage and the 19th Amendment",
      "publisher": "National Archives",
      "kind": "Party history research",
      "url": "https://www.archives.gov/education/lessons/woman-suffrage?template=print",
      "description": "Documents from the campaign help readers compare Alice Paul’s tactics with other suffrage strategies.",
      "profiles": [
        "National Woman s Party"
      ]
    },
    {
      "id": "REF_103",
      "title": "William Mahone writes about election fraud, 1885",
      "publisher": "Library of Virginia",
      "kind": "Party history research",
      "url": "https://www.lva.virginia.gov/collections/educator-resources/dbva/items/show/312",
      "description": "Mahone’s own letter shows how a Readjuster leader described threats to the integrity of Virginia elections.",
      "profiles": [
        "Readjuster Party of Virginia"
      ]
    },
    {
      "id": "REF_104",
      "title": "Harrison Holt Riddleberger",
      "publisher": "Library of Virginia",
      "kind": "Party history research",
      "url": "https://www.lva.virginia.gov/collections/dvb/bio/riddleberger-harrison-holt",
      "description": "This biography follows the debt reformer from the Conservative state committee into the Readjuster coalition.",
      "profiles": [
        "Readjuster Party of Virginia"
      ]
    },
    {
      "id": "REF_105",
      "title": "The Virginia Debt Controversy",
      "publisher": "Encyclopedia Virginia",
      "kind": "Party history research",
      "url": "https://encyclopediavirginia.org/entries/debt-controversy-the-virginia/",
      "description": "The account explains why payments on antebellum bonds put the new system of public schools at risk.",
      "profiles": [
        "Readjuster Party of Virginia"
      ]
    },
    {
      "id": "REF_106",
      "title": "James Lawson Kemper",
      "publisher": "Encyclopedia Virginia",
      "kind": "Party history research",
      "url": "https://encyclopediavirginia.org/entries/kemper-james-lawson-1823-1895/",
      "description": "Kemper helped organize the Conservatives and carried their ticket to victory in the 1873 race for governor.",
      "profiles": [
        "Conservative Party of Virginia"
      ]
    },
    {
      "id": "REF_107",
      "title": "William Mahone",
      "publisher": "Encyclopedia Virginia",
      "kind": "Party history research",
      "url": "https://encyclopediavirginia.org/entries/mahone-william-1826-1895/",
      "description": "The biography traces the faction Mahone assembled while seeking the Conservative nomination for governor.",
      "profiles": [
        "Conservative Party of Virginia"
      ]
    },
    {
      "id": "REF_108",
      "title": "Funders",
      "publisher": "Encyclopedia Virginia",
      "kind": "Party history research",
      "url": "https://encyclopediavirginia.org/entries/funders/",
      "description": "This account explains why support for full debt payments put Conservatives on the defensive over school funding in 1879.",
      "profiles": [
        "Conservative Party of Virginia"
      ]
    },
    {
      "id": "REF_109",
      "title": "Reconstruction in Tennessee",
      "publisher": "Tennessee Encyclopedia",
      "kind": "Party history research",
      "url": "https://tennesseeencyclopedia.net/entries/reconstruction/",
      "description": "Tennessee’s early readmission to the Union gave local Republicans a different political timetable from their Southern neighbors.",
      "profiles": [
        "Southern Unionists and Reconstruction Republican Organizations"
      ]
    },
    {
      "id": "REF_110",
      "title": "Unionism in Alabama",
      "publisher": "Encyclopedia of Alabama",
      "kind": "Party history research",
      "url": "https://encyclopediaofalabama.org/article/unionism/",
      "description": "The essay follows white wartime Unionists into Republican politics and describes the intimidation some faced from the Ku Klux Klan.",
      "profiles": [
        "Southern Unionists and Reconstruction Republican Organizations"
      ]
    },
    {
      "id": "REF_111",
      "title": "Representative Robert Smalls of South Carolina",
      "publisher": "U.S. House of Representatives",
      "kind": "Party history research",
      "url": "https://history.house.gov/HistoricalHighlight/Detail/36004?current_search_qs=%3Fsubject%3DReconstruction%26PreviousSearch%3DReconstruction%252cSubject%252cFalse%252cFalse%252cFalse%252cFalse%252cFalse%252c%252cmm%252fdd%252fyyyy%252cmm%252fdd%252fyyyy%252cDate%26CurrentPage%3D2%26SortOrder%3DDate%26Command%3DNext",
      "description": "The House traces Smalls’s path from Union service to elected office in coastal South Carolina.",
      "profiles": [
        "Southern Unionists and Reconstruction Republican Organizations"
      ]
    },
    {
      "id": "REF_112",
      "title": "Fusion of Republicans and Populists",
      "publisher": "NCpedia",
      "kind": "Party history research",
      "url": "https://www.ncpedia.org/fusion-republicans-and-populists",
      "description": "The entry identifies changes to voting, county government, schools and interest rates enacted by the new majority in 1895.",
      "profiles": [
        "Populist Republican Fusion in North Carolina"
      ]
    },
    {
      "id": "REF_113",
      "title": "James H. Young, African American leader in the 1890s",
      "publisher": "North Carolina Department of Natural and Cultural Resources",
      "kind": "Party history research",
      "url": "https://www.dncr.nc.gov/blog/2016/10/26/james-h-young-african-american-leader-1890s",
      "description": "Young edited the Raleigh Gazette and twice won a Wake County legislative seat as a leading Black advocate for Fusion.",
      "profiles": [
        "Populist Republican Fusion in North Carolina"
      ]
    },
    {
      "id": "REF_114",
      "title": "North Carolina senators",
      "publisher": "U.S. Senate",
      "kind": "Party history research",
      "url": "https://www.senate.gov/states/NC/senators.htm",
      "description": "The Senate roster places Populist Marion Butler alongside Republican Jeter Pritchard in the congressional delegation.",
      "profiles": [
        "Populist Republican Fusion in North Carolina"
      ]
    },
    {
      "id": "REF_115",
      "title": "Farmer-Labor Movement newspapers",
      "publisher": "Minnesota Historical Society",
      "kind": "Party history research",
      "url": "https://libguides.mnhs.org/dfl/newspapers",
      "description": "The guide identifies newspapers and surviving issues for readers tracing how the movement spoke to voters.",
      "profiles": [
        "Minnesota Farmer Labor Party"
      ]
    },
    {
      "id": "REF_116",
      "title": "Farmer-Labor Movement primary sources",
      "publisher": "Minnesota Historical Society",
      "kind": "Party history research",
      "url": "https://libguides.mnhs.org/dfl/primary",
      "description": "The archive guide points to organizers’ papers and correspondence from Governor Olson’s office on strikes and farm distress.",
      "profiles": [
        "Minnesota Farmer Labor Party"
      ]
    },
    {
      "id": "REF_117",
      "title": "Magnus Johnson",
      "publisher": "Minnesota Historical Election Archive, University of Minnesota",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/candidate/magnus-johnson/",
      "description": "The archive lists the contests in which a Swedish-born organizer carried the Farmer-Labor label.",
      "profiles": [
        "Minnesota Farmer Labor Party"
      ]
    },
    {
      "id": "REF_118",
      "title": "Mill and Elevator Association records",
      "publisher": "State Historical Society of North Dakota",
      "kind": "Party history research",
      "url": "https://history.nd.gov/archives/stateagencies/millandelevator.html",
      "description": "The agency history explains how farmers’ objections to grain marketing practices helped build support for a state mill.",
      "profiles": [
        "Nonpartisan League and North Dakota Democratic NPL"
      ]
    },
    {
      "id": "REF_119",
      "title": "The Nonpartisan League in Control",
      "publisher": "North Dakota Studies",
      "kind": "Party history research",
      "url": "https://www.ndstudies.gov/gr8/content/unit-iii-waves-development-1861-1920/lesson-4-alliances-and-conflicts/topic-7-nonpartisan-league-and-iva/section-3-nonpartisan-league-control-state-government-1917",
      "description": "The lesson follows League-backed legislators from their control of the House in 1917 through the fight over state enterprises.",
      "profiles": [
        "Nonpartisan League and North Dakota Democratic NPL"
      ]
    },
    {
      "id": "REF_120",
      "title": "Governor Lynn J. Frazier",
      "publisher": "State Historical Society of North Dakota",
      "kind": "Party history research",
      "url": "https://history.nd.gov/exhibits/governors/governors12.html",
      "description": "This account places the 1921 recall in the career of North Dakota’s first League governor.",
      "profiles": [
        "Nonpartisan League and North Dakota Democratic NPL"
      ]
    },
    {
      "id": "REF_121",
      "title": "Governor Philip F. La Follette",
      "publisher": "National Governors Association",
      "kind": "Party history research",
      "url": "https://www.nga.org/governor/phillip-f-la-follette/",
      "description": "The governor’s biography distinguishes the terms he won as a Republican and as a Progressive.",
      "profiles": [
        "Progressive Party of Wisconsin"
      ]
    },
    {
      "id": "REF_122",
      "title": "Wisconsin in the Senate",
      "publisher": "U.S. Senate",
      "kind": "Party history research",
      "url": "https://www.senate.gov/states/WI/timeline.htm",
      "description": "A chronology explains why Robert La Follette Jr. kept his committee assignments after leaving the Republicans in 1934.",
      "profiles": [
        "Progressive Party of Wisconsin"
      ]
    },
    {
      "id": "REF_123",
      "title": "Wisconsin Progressive Party",
      "publisher": "Encyclopedia of the Great Depression",
      "kind": "Party history research",
      "url": "https://www.encyclopedia.com/economics/encyclopedias-almanacs-transcripts-and-maps/wisconsin-progressive-party",
      "description": "The entry follows the separate party formed by the La Follettes and their allies from 1934 to 1946.",
      "profiles": [
        "Progressive Party of Wisconsin"
      ]
    },
    {
      "id": "REF_124",
      "title": "Vermont’s elected Progressives endorse Sanders",
      "publisher": "VTDigger",
      "kind": "Party history research",
      "url": "https://vtdigger.org/2015/06/12/vermonts-elected-progressives-endorse-sanders-for-president/",
      "description": "The report documents how Progressive officeholders responded to Bernie Sanders’s first presidential campaign.",
      "profiles": [
        "Vermont Progressive Party"
      ]
    },
    {
      "id": "REF_125",
      "title": "The Progressive decision on Christine Hallquist",
      "publisher": "VTDigger",
      "kind": "Party history research",
      "url": "https://vtdigger.org/2018/08/21/progressives-dont-endorse-hallquist-wont-rule/",
      "description": "Party leaders explain their reservations about endorsing the Democratic nominee for governor, including questions about health policy.",
      "profiles": [
        "Vermont Progressive Party"
      ]
    },
    {
      "id": "REF_126",
      "title": "Zuckerman takes lieutenant governor post",
      "publisher": "VTDigger",
      "kind": "Party history research",
      "url": "https://vtdigger.org/2016/11/09/zuckerman-takes-lieutenant-governor-post/",
      "description": "Election-night reporting covers David Zuckerman’s victory over Randy Brock and its significance for the party.",
      "profiles": [
        "Vermont Progressive Party"
      ]
    },
    {
      "id": "REF_127",
      "title": "Campaign Expenditures, 1936",
      "publisher": "U.S. Senate",
      "kind": "Party history research",
      "url": "https://www.govinfo.gov/content/pkg/SERIALSET-10079_00_00-063-0151-0000/pdf/SERIALSET-10079_00_00-063-0151-0000.pdf#page=138",
      "description": "The contribution tables identify garment unions that supplied funds to the new American Labor Party.",
      "profiles": [
        "American Labor Party of New York"
      ]
    },
    {
      "id": "REF_128",
      "title": "Presidential and congressional election statistics, 1944",
      "publisher": "Clerk of the U.S. House of Representatives",
      "kind": "Party history research",
      "url": "https://clerk.house.gov/member_info/electionInfo/1944election.pdf#page=31",
      "description": "The New York tables distinguish American Labor votes for shared candidates from votes on other party lines.",
      "profiles": [
        "American Labor Party of New York",
        "Texas Regulars"
      ]
    },
    {
      "id": "REF_129",
      "title": "Transport Workers Union records",
      "publisher": "Tamiment Library and Robert F. Wagner Labor Archives, New York University",
      "kind": "Party history research",
      "url": "https://findingaids.library.nyu.edu/tamwag/wag_235/all/",
      "description": "The City Council files cover Mike Quill’s 1937 campaign on the American Labor ticket and his work in municipal office.",
      "profiles": [
        "American Labor Party of New York"
      ]
    },
    {
      "id": "REF_130",
      "title": "Left in the Center, by Daniel Soyer",
      "publisher": "Cornell University Press",
      "kind": "Party history research",
      "url": "https://cornellpress.cornell.edu/book/9781501759871/left-in-the-center/",
      "description": "Soyer examines how a party with democratic socialist roots came to wield influence in mainstream New York elections.",
      "profiles": [
        "Liberal Party of New York"
      ]
    },
    {
      "id": "REF_131",
      "title": "Daniel Soyer on New York’s Liberal Party",
      "publisher": "Cornell University Press",
      "kind": "Party history research",
      "url": "https://cornellpress.cornell.edu/not-liberal-not-a-party-the-liberal-party-of-new-york/",
      "description": "The author explains why some Republican candidates sought Liberal support in citywide races.",
      "profiles": [
        "Liberal Party of New York"
      ]
    },
    {
      "id": "REF_132",
      "title": "Where the term “limousine liberal” came from",
      "publisher": "Time",
      "kind": "Party history research",
      "url": "https://time.com/4322883/limousine-liberal-history-excerpt/",
      "description": "This history of a campaign insult revisits Mario Procaccino’s 1969 race against Liberal nominee John Lindsay.",
      "profiles": [
        "Liberal Party of New York"
      ]
    },
    {
      "id": "REF_133",
      "title": "Crime in the Streets and City Elections",
      "publisher": "The Harvard Crimson",
      "kind": "Party history research",
      "url": "https://www.thecrimson.com/article/1965/10/28/crime-in-the-streets-and-city-elections/",
      "description": "A 1965 column examines the attention William F. Buckley Jr. won by putting crime at the center of the mayoral campaign.",
      "profiles": [
        "Conservative Party of New York State"
      ]
    },
    {
      "id": "REF_134",
      "title": "New York on the eve of the 1965 mayoral election",
      "publisher": "The Harvard Crimson",
      "kind": "Party history research",
      "url": "https://www.thecrimson.com/article/1965/11/2/polls-open-pr-faces-crucial-vote/",
      "description": "This contemporary report describes the uncertainty about how Buckley would affect John Lindsay’s chances.",
      "profiles": [
        "Conservative Party of New York State"
      ]
    },
    {
      "id": "REF_135",
      "title": "Certified election results, 1998",
      "publisher": "New York State Board of Elections",
      "kind": "Party history research",
      "url": "https://elections.ny.gov/system/files/documents/2023/10/12-16-98-1998-election-results-certified-by-state-board-of-canvassers.pdf#page=1",
      "description": "The board reports 364,056 Independence votes for the Golisano–Oliver ticket.",
      "profiles": [
        "Independence Party of New York"
      ]
    },
    {
      "id": "REF_136",
      "title": "New York’s smaller political parties and the new ballot thresholds",
      "publisher": "Gotham Gazette",
      "kind": "Party history research",
      "url": "https://www.gothamgazette.com/state/9301-new-york-smaller-minor-political-third-parties-new-ballot-thresholds/",
      "description": "The report explains the change in state election law that put the Independence Party’s automatic ballot line at risk.",
      "profiles": [
        "Independence Party of New York"
      ]
    },
    {
      "id": "REF_137",
      "title": "General election for governor, November 2002",
      "publisher": "New York State Board of Elections",
      "kind": "Party history research",
      "url": "https://results.elections.ny.gov/contest/4082",
      "description": "The county returns show where Golisano drew support against incumbent George Pataki.",
      "profiles": [
        "Independence Party of New York"
      ]
    },
    {
      "id": "REF_138",
      "title": "Governor, 2002",
      "publisher": "Minnesota Historical Election Archive, University of Minnesota",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/election/2320021099920600/",
      "description": "The archive reports the Independence ticket’s share when former congressman Tim Penny ran with Martha Robertson.",
      "profiles": [
        "Independence Reform Independence Alliance Party of Minnesota"
      ]
    },
    {
      "id": "REF_139",
      "title": "The Ventura Legacy",
      "publisher": "University of Minnesota",
      "kind": "Party history research",
      "url": "https://conservancy.umn.edu/server/api/core/bitstreams/3db5b30a-33c1-4269-9134-7a7e68ad0d35/content#page=5",
      "description": "This study examines the Independence Party’s electoral position after Ventura’s term as governor.",
      "profiles": [
        "Independence Reform Independence Alliance Party of Minnesota"
      ]
    },
    {
      "id": "REF_140",
      "title": "Alaska elects independent governor",
      "publisher": "United Press International",
      "kind": "Party history research",
      "url": "https://www.upi.com/amp/Archives/1990/11/07/Alaska-elects-independent-governor/7172657954000/",
      "description": "A dispatch from Anchorage records the reaction to Hickel’s upset in November 1990.",
      "profiles": [
        "Alaskan Independence Party"
      ]
    },
    {
      "id": "REF_141",
      "title": "Independent sworn in as Alaska governor",
      "publisher": "United Press International",
      "kind": "Party history research",
      "url": "https://www.upi.com/amp/Archives/1990/12/03/Independent-sworn-in-as-Alaska-governor/2543660200400/",
      "description": "The inauguration report describes Hickel’s warning about federal intervention in Alaska.",
      "profiles": [
        "Alaskan Independence Party"
      ]
    },
    {
      "id": "REF_142",
      "title": "Governor Walter J. Hickel",
      "publisher": "National Governors Association",
      "kind": "Party history research",
      "url": "https://www.nga.org/governor/walter-j-hickel/",
      "description": "The biography connects Hickel’s earlier Republican career and federal cabinet service to his 1990 return as governor.",
      "profiles": [
        "Alaskan Independence Party"
      ]
    },
    {
      "id": "REF_143",
      "title": "Ann Arbor politics, 1976–2016",
      "publisher": "Ann Arbor Observer",
      "kind": "Party history research",
      "url": "https://annarborobserver.com/1976-2016/",
      "description": "A retrospective recalls the Socialist Human Rights Party’s place in local politics as the newspaper began publishing.",
      "profiles": [
        "Human Rights Party of Michigan especially Ann Arbor"
      ]
    },
    {
      "id": "REF_144",
      "title": "Kathy Kozachenko memorial project",
      "publisher": "Ann Arbor Art Center",
      "kind": "Party history research",
      "url": "https://www.annarborartcenter.org/wp-content/uploads/2026/02/Kathy-Kozachenko-Bronze-Figure_Site-and-Project-Information-Packet.pdf#page=2",
      "description": "The project brief identifies the ward Kozachenko represented and the circumstances of her 1974 election.",
      "profiles": [
        "Human Rights Party of Michigan especially Ann Arbor"
      ]
    },
    {
      "id": "REF_145",
      "title": "When Pride Prevailed",
      "publisher": "Alumni Association of the University of Michigan",
      "kind": "Party history research",
      "url": "https://alumni.umich.edu/michigan-alum/when-pride-prevailed/",
      "description": "The account recalls the incident at an Ann Arbor bar that preceded the public statements by Nancy Wechsler and Jerry DeGrieck.",
      "profiles": [
        "Human Rights Party of Michigan especially Ann Arbor"
      ]
    },
    {
      "id": "REF_146",
      "title": "Struggle for Statehood chronology",
      "publisher": "Utah History to Go",
      "kind": "Party history research",
      "url": "https://historytogo.utah.gov/post/struggle-statehood-chronology/",
      "description": "The chronology places the dissolution of the People’s Party among the steps toward statehood.",
      "profiles": [
        "People s Party of Utah Territory"
      ]
    },
    {
      "id": "REF_147",
      "title": "Church, politics and the campaign for Utah statehood",
      "publisher": "Utah Department of Cultural and Community Engagement",
      "kind": "Party history research",
      "url": "https://thrive125.utah.gov/wp-content/uploads/2020/12/Thrive125_GuideforEducators.pdf#page=8",
      "description": "This account explains congressional objections to church influence and the federal measures aimed at changing territorial politics.",
      "profiles": [
        "People s Party of Utah Territory"
      ]
    },
    {
      "id": "REF_148",
      "title": "Struggle for Statehood",
      "publisher": "Utah History to Go",
      "kind": "Party history research",
      "url": "https://historytogo.utah.gov/post/struggle-statehood/",
      "description": "The essay traces why the relationship between religious authority and political organization became a central question for statehood.",
      "profiles": [
        "People s Party of Utah Territory"
      ]
    },
    {
      "id": "REF_149",
      "title": "History of Ogden",
      "publisher": "Utah History to Go",
      "kind": "Party history research",
      "url": "https://historytogo.utah.gov/post/ogden-ice-sheet/",
      "description": "The city’s history identifies the political significance of Fred Kiesel’s 1889 victory in Ogden.",
      "profiles": [
        "Liberal Party of Utah Territory"
      ]
    },
    {
      "id": "REF_150",
      "title": "Clarence E. Allen was Utah’s first congressman",
      "publisher": "Utah History to Go",
      "kind": "Party history research",
      "url": "https://historytogo.utah.gov/post/clarence-allen/",
      "description": "The biography follows the 1892 Liberal nominee for territorial delegate into the Republican Party and the U.S. House.",
      "profiles": [
        "Liberal Party of Utah Territory"
      ]
    },
    {
      "id": "REF_151",
      "title": "Utah Statehood",
      "publisher": "Utah Division of State History",
      "kind": "Party history research",
      "url": "https://ilovehistory.utah.gov/post/utah-statehood/",
      "description": "The timeline explains the rival territorial party system and the shift toward national party labels before the state convention.",
      "profiles": [
        "Liberal Party of Utah Territory"
      ]
    },
    {
      "id": "REF_152",
      "title": "Lincoln Socialist-Labor, June 27, 1896",
      "publisher": "Marxists Internet Archive",
      "kind": "Party history research",
      "url": "https://www.marxists.org/history/usa/pubs/lincoln-socialist-labor/960627-lincolnsocialistlabor-w62.pdf#page=2",
      "description": "Reports from Pennsylvania and Illinois show state conventions preparing for the national presidential campaign.",
      "profiles": [
        "Socialist Labor Party"
      ]
    },
    {
      "id": "REF_153",
      "title": "Socialist Labor convention proceedings, 1896",
      "publisher": "Marxists Internet Archive",
      "kind": "Party history research",
      "url": "https://www.marxists.org/history/usa/parties/slp/1896/nc_1896.pdf#page=66",
      "description": "The platform committee’s report reveals how delegates framed economic inequality and wage labor.",
      "profiles": [
        "Socialist Labor Party"
      ]
    },
    {
      "id": "REF_154",
      "title": "The Jewish Unions in America",
      "publisher": "Library of Congress",
      "kind": "Party history research",
      "url": "https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/19/45/26/15/2019452615/2019452615.pdf#page=106",
      "description": "Bernard Weinstein recounts the organizing ambitions of the Socialist Trade and Labor Alliance.",
      "profiles": [
        "Socialist Labor Party"
      ]
    },
    {
      "id": "REF_155",
      "title": "Socialists elected to office, 1901–1960",
      "publisher": "University of Washington",
      "kind": "Party history research",
      "url": "https://depts.washington.edu/moves/SP_map-elected.shtml",
      "description": "The map identifies towns and cities where Socialists won public office across six decades.",
      "profiles": [
        "Socialist Party of America"
      ]
    },
    {
      "id": "REF_156",
      "title": "Socialist Party membership by state, 1904–1940",
      "publisher": "University of Washington",
      "kind": "Party history research",
      "url": "https://depts.washington.edu/moves/SP_map-members.shtml",
      "description": "State counts track the rise in membership before 1912 and the losses after the wartime split.",
      "profiles": [
        "Socialist Party of America"
      ]
    },
    {
      "id": "REF_157",
      "title": "The geography of the Socialist press",
      "publisher": "University of Washington",
      "kind": "Party history research",
      "url": "https://depts.washington.edu/moves/SP_map-newspapers.shtml",
      "description": "The newspaper map locates the publications that carried party arguments beyond the national campaign.",
      "profiles": [
        "Socialist Party of America"
      ]
    },
    {
      "id": "REF_158",
      "title": "Michael Harrington and the formation of DSOC",
      "publisher": "Tamiment Library · New York University",
      "kind": "Party history research",
      "url": "https://findingaids.library.nyu.edu/tamwag/tam_105/contents/aspace_0ea2a1d9e387edfdc783cc6dc225b36d/",
      "description": "The first series of organizational records traces Harrington’s resignation and the organizing committee he helped form in 1973.",
      "profiles": [
        "Socialist Party successors SPUSA SDUSA DSOC and DSA"
      ]
    },
    {
      "id": "REF_159",
      "title": "A Century of Struggle",
      "publisher": "Socialist Party USA",
      "kind": "Party history research",
      "url": "https://www.socialistparty-usa.org/literature/spusa-history.pdf#page=1",
      "description": "The party’s own history explains why the Debs Caucus favored continued independent political action.",
      "profiles": [
        "Socialist Party successors SPUSA SDUSA DSOC and DSA"
      ]
    },
    {
      "id": "REF_160",
      "title": "Back to the beginning at DSA’s fortieth anniversary",
      "publisher": "Democratic Left",
      "kind": "Party history research",
      "url": "https://www.dsausa.org/blog/back-to-beginning/",
      "description": "Two participants recall the negotiations that brought the New American Movement and DSOC together in Detroit.",
      "profiles": [
        "Socialist Party successors SPUSA SDUSA DSOC and DSA"
      ]
    },
    {
      "id": "REF_161",
      "title": "Communist voting by county and state, 1922–1948",
      "publisher": "University of Washington",
      "kind": "Party history research",
      "url": "https://depts.washington.edu/moves/CP_map-votes.shtml",
      "description": "Election maps locate pockets of Communist support across successive presidential campaigns.",
      "profiles": [
        "Communist Party USA"
      ]
    },
    {
      "id": "REF_162",
      "title": "Communist membership by district, 1922–1950",
      "publisher": "University of Washington",
      "kind": "Party history research",
      "url": "https://depts.washington.edu/moves/CP_map-members.shtml",
      "description": "District records show where party membership expanded and contracted during the Depression and World War II.",
      "profiles": [
        "Communist Party USA"
      ]
    },
    {
      "id": "REF_163",
      "title": "Communist membership in the Pacific Northwest",
      "publisher": "University of Washington",
      "kind": "Party history research",
      "url": "https://depts.washington.edu/labhist/cpproject/maps.shtml",
      "description": "The regional project follows local organizing in Washington, Oregon and Idaho.",
      "profiles": [
        "Communist Party USA"
      ]
    },
    {
      "id": "REF_164",
      "title": "The Smith Act and the Minneapolis prosecutions",
      "publisher": "First Amendment Encyclopedia · Middle Tennessee State University",
      "kind": "Party history research",
      "url": "https://firstamendment.mtsu.edu/article/smith-act-of-1940/",
      "description": "The account explains why Socialist Workers leaders became the first defendants prosecuted under the Smith Act.",
      "profiles": [
        "Socialist Workers Party"
      ]
    },
    {
      "id": "REF_165",
      "title": "People behind the Minneapolis Teamsters strikes",
      "publisher": "University of Minnesota",
      "kind": "Party history research",
      "url": "https://minneapolis1934.umn.edu/teacher-resources/history-day/key-individuals",
      "description": "Biographical sketches connect strike organizers, including Harry DeBoer, to the later federal prosecutions.",
      "profiles": [
        "Socialist Workers Party"
      ]
    },
    {
      "id": "REF_166",
      "title": "Socialist Workers disclosure request, April 2017",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/updates/advisory-opinion-request-2016-23-socialist-workers-party/",
      "description": "The commission reports how it handled the party’s request to extend its reporting exemption.",
      "profiles": [
        "Socialist Workers Party"
      ]
    },
    {
      "id": "REF_167",
      "title": "Workers World Party web archive",
      "publisher": "Tamiment Library · New York University",
      "kind": "Party history research",
      "url": "https://findingaids.library.nyu.edu/tamwag/web_arc_003/contents/aspace_ref2128/",
      "description": "The archive identifies the party’s origins and describes the political material preserved from its website.",
      "profiles": [
        "Workers World Party"
      ]
    },
    {
      "id": "REF_168",
      "title": "Parker and Gutierrez on the campaign trail, July 2004",
      "publisher": "Workers World",
      "kind": "Party history research",
      "url": "https://www.workers.org/pdf/ww070804.pdf#page=7",
      "description": "The party newspaper places its presidential ticket alongside a member running for Congress on California’s Peace and Freedom line.",
      "profiles": [
        "Workers World Party"
      ]
    },
    {
      "id": "REF_169",
      "title": "New Jersey presidential candidates, November 2016",
      "publisher": "New Jersey Division of Elections · American Presidency Project",
      "kind": "Party history research",
      "url": "https://www.presidency.ucsb.edu/sites/default/files/election-maps/2016/nj.pdf#page=8",
      "description": "The state report lists Monica Moorehead and Lamont Lilly together under Workers World.",
      "profiles": [
        "Workers World Party"
      ]
    },
    {
      "id": "REF_170",
      "title": "The De la Cruz and Garcia campaign announcement",
      "publisher": "Liberation News",
      "kind": "Party history research",
      "url": "https://liberationnews.org/end-capitalism-before-it-ends-us-claudia-de-la-cruz-karina-garcia-for-president-vp/",
      "description": "The candidates describe the economic and political changes they wanted their 2024 campaign to promote.",
      "profiles": [
        "Party for Socialism and Liberation"
      ]
    },
    {
      "id": "REF_171",
      "title": "A campaign kickoff in Newark",
      "publisher": "Liberation News",
      "kind": "Party history research",
      "url": "https://liberationnews.org/claudia-karina-campaign-kick-off/",
      "description": "The party’s report describes the January gathering that launched in-person organizing for the ticket.",
      "profiles": [
        "Party for Socialism and Liberation"
      ]
    },
    {
      "id": "REF_172",
      "title": "Claudia De la Cruz, presidential candidate record",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/data/candidate/P40015406/",
      "description": "Federal disclosures identify the campaign committee and show where reported contributions originated.",
      "profiles": [
        "Party for Socialism and Liberation"
      ]
    },
    {
      "id": "REF_173",
      "title": "Documents on SDS and the split",
      "publisher": "University of California, Berkeley",
      "kind": "Party history research",
      "url": "https://digicoll.lib.berkeley.edu/nanna/record/321104/files/kt7v19n9b9.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0#page=1",
      "description": "Reprinted material from New Left Notes records the charges made against Progressive Labor at the 1969 convention.",
      "profiles": [
        "Progressive Labor Party"
      ]
    },
    {
      "id": "REF_174",
      "title": "Progressive Labor’s account of its work in SDS",
      "publisher": "Progressive Labor Party",
      "kind": "Party history research",
      "url": "https://plp.org/magazines/magazine/62-pl-magazines/12713-a-short-history-of-progressive-labor-party-plp-and-its-activities-in-students-for-a-democratic-society-sds",
      "description": "The party looks back at the Worker-Student Alliance and its organizing during the Harvard strike.",
      "profiles": [
        "Progressive Labor Party"
      ]
    },
    {
      "id": "REF_175",
      "title": "Testimony on the Worker-Student Alliance",
      "publisher": "The Berkeley Revolution · University of California, Berkeley",
      "kind": "Party history research",
      "url": "https://revolution.berkeley.edu/assets/EllingwoodTestimony.pdf#page=43",
      "description": "Congressional testimony offers an outside account of the alliance and the disputes it caused in SDS.",
      "profiles": [
        "Progressive Labor Party"
      ]
    },
    {
      "id": "REF_176",
      "title": "Peace and Freedom Party collection, 1933–1980",
      "publisher": "Online Archive of California",
      "kind": "Party history research",
      "url": "https://oac.cdlib.org/findaid/ark%3A%2F13030%2Fc84f1v4r",
      "description": "The archival guide locates records of the party’s founding and its activity during the antiwar movement.",
      "profiles": [
        "Peace and Freedom Party"
      ]
    },
    {
      "id": "REF_177",
      "title": "Peace and Freedom Party v. Jordan, 1967–1968",
      "publisher": "Online Archive of California",
      "kind": "Party history research",
      "url": "https://oac.cdlib.org/findaid/ark%3A/13030/kt6199s3dp_c02-1-2-7-2-228",
      "description": "The case file lists briefs, pretrial motions and clippings from an early legal dispute.",
      "profiles": [
        "Peace and Freedom Party"
      ]
    },
    {
      "id": "REF_178",
      "title": "California Peace and Freedom platform",
      "publisher": "Peace and Freedom Party",
      "kind": "Party history research",
      "url": "https://www.peaceandfreedom.org/home/downloads/platform_full_2013-11-10.pdf#page=1",
      "description": "The party sets out its positions on socialism and public policy in its own words.",
      "profiles": [
        "Peace and Freedom Party"
      ]
    },
    {
      "id": "REF_179",
      "title": "The Commoner and Harris campaign’s election complaint",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/files/legal/murs/1287.pdf#page=169",
      "description": "The case file preserves correspondence from the lawyer representing both Citizens Party nominees.",
      "profiles": [
        "Citizens Party of the Commoner era"
      ]
    },
    {
      "id": "REF_180",
      "title": "Remembering Barry Commoner",
      "publisher": "Washington University in St. Louis",
      "kind": "Party history research",
      "url": "https://becker.wustl.edu/static-files/arb/035-RG031-S25-ss01-WUmagazine/RG031-S25-V83-N01-February-2013.pdf#page=52",
      "description": "A university retrospective links Commoner’s environmental research with his Citizens Party presidential run.",
      "profiles": [
        "Citizens Party of the Commoner era"
      ]
    },
    {
      "id": "REF_181",
      "title": "A Citizens Party advertisement on CBS radio",
      "publisher": "Broadcasting · World Radio History",
      "kind": "Party history research",
      "url": "https://www.worldradiohistory.com/Archive-All-BC/Broadcasting-Magazine/BC-1980/BC%201980%2010%2020.pdf#page=36",
      "description": "The October 20, 1980, issue examines the dispute from the perspective of radio broadcasters.",
      "profiles": [
        "Citizens Party of the Commoner era"
      ]
    },
    {
      "id": "REF_182",
      "title": "Ernest C. Smith campaign ephemera",
      "publisher": "Walter P. Reuther Library · Wayne State University",
      "kind": "Party history research",
      "url": "https://archives.wayne.edu/repositories/2/resources/3284",
      "description": "The collection documents Smith’s work as a Senate candidate and chair of the Wayne County organization.",
      "profiles": [
        "Freedom Now Party"
      ]
    },
    {
      "id": "REF_183",
      "title": "Albert Cleage and Detroit’s underground press",
      "publisher": "University of Michigan",
      "kind": "Party history research",
      "url": "https://deepblue.lib.umich.edu/bitstream/handle/2027.42/117703/Edsall.pdf?isAllowed=y&sequence=1#page=64",
      "description": "This study places Cleage’s 1964 platform in the political setting of Detroit’s independent media.",
      "profiles": [
        "Freedom Now Party"
      ]
    },
    {
      "id": "REF_184",
      "title": "The Ernest Smith papers",
      "publisher": "Walter P. Reuther Library · Wayne State University",
      "kind": "Party history research",
      "url": "https://archives.wayne.edu/repositories/2/resources/1313",
      "description": "The inventory points to campaign photographs, buttons, posters and bumper stickers associated with the party.",
      "profiles": [
        "Freedom Now Party"
      ]
    },
    {
      "id": "REF_185",
      "title": "From an organization to a county party",
      "publisher": "SNCC Digital Gateway",
      "kind": "Party history research",
      "url": "https://snccdigital.org/events/lcfo-becomes-lcfp/",
      "description": "The account follows John Hulett’s efforts to secure a place for the county’s nominating meeting.",
      "profiles": [
        "Lowndes County Freedom Organization"
      ]
    },
    {
      "id": "REF_186",
      "title": "Going into Lowndes County",
      "publisher": "SNCC Digital Gateway",
      "kind": "Party history research",
      "url": "https://snccdigital.org/our-voices/black-panther/part-2/",
      "description": "Organizers recount the conditions they encountered as they began working with local residents.",
      "profiles": [
        "Lowndes County Freedom Organization"
      ]
    },
    {
      "id": "REF_187",
      "title": "John Hulett’s political career",
      "publisher": "SNCC Digital Gateway",
      "kind": "Party history research",
      "url": "https://snccdigital.org/people/john-hulett/",
      "description": "A biographical account follows Hulett from the county voting struggle to local office.",
      "profiles": [
        "Lowndes County Freedom Organization"
      ]
    },
    {
      "id": "REF_188",
      "title": "Black Panther actions, 1967–1979",
      "publisher": "University of Washington",
      "kind": "Party history research",
      "url": "https://depts.washington.edu/moves/BPP_map-events.shtml",
      "description": "Newspaper reports allow readers to trace party activity by place and year.",
      "profiles": [
        "Black Panther Party for Self Defense"
      ]
    },
    {
      "id": "REF_189",
      "title": "The Panthers in six metropolitan areas",
      "publisher": "University of Washington",
      "kind": "Party history research",
      "url": "https://depts.washington.edu/moves/BPP_map-cities.shtml",
      "description": "City maps compare the location of Panther organizations in the Bay Area, Chicago, Seattle and three other regions.",
      "profiles": [
        "Black Panther Party for Self Defense"
      ]
    },
    {
      "id": "REF_190",
      "title": "Black Panther Party in manuscript and oral history collections",
      "publisher": "Library of Congress",
      "kind": "Party history research",
      "url": "https://findingaids.loc.gov/agents/corporate_entities/825",
      "description": "The catalog links the party to related holdings in the Civil Rights History Project.",
      "profiles": [
        "Black Panther Party for Self Defense"
      ]
    },
    {
      "id": "REF_191",
      "title": "Remembering the 1972 national convention",
      "publisher": "University of Texas at El Paso",
      "kind": "Party history research",
      "url": "https://scholarworks.utep.edu/hist_papers/37/",
      "description": "An anniversary booklet revisits the El Paso convention forty years after delegates met there.",
      "profiles": [
        "Raza Unida Party"
      ]
    },
    {
      "id": "REF_192",
      "title": "La Verdad, volume 1, number 13",
      "publisher": "University of Texas at San Antonio",
      "kind": "Party history research",
      "url": "https://digital.utsa.edu/digital/collection/p15125coll9/id/50987/",
      "description": "A Crystal City newspaper combines party reporting and editorials with advertisements for Chicano businesses.",
      "profiles": [
        "Raza Unida Party"
      ]
    },
    {
      "id": "REF_193",
      "title": "Raza Unida Party documents, 1972–1974",
      "publisher": "University of Houston",
      "kind": "Party history research",
      "url": "https://findingaids.lib.uh.edu/repositories/2/archival_objects/41856",
      "description": "The inventory identifies records from the Texas party’s period of statewide organizing.",
      "profiles": [
        "Raza Unida Party"
      ]
    },
    {
      "id": "REF_194",
      "title": "The case for tuition-free public higher education",
      "publisher": "Labor Party",
      "kind": "Party history research",
      "url": "https://thelaborparty.org/h_paper.pdf#page=3",
      "description": "The paper explains who would qualify for the party’s proposed public college program and how it justified the expense.",
      "profiles": [
        "Labor Party of the 1996 founding convention"
      ]
    },
    {
      "id": "REF_195",
      "title": "Organizing the higher education campaign",
      "publisher": "Labor Party",
      "kind": "Party history research",
      "url": "https://thelaborparty.org/a_fhe.html",
      "description": "Campaign organizers describe presenting the proposal to academic and labor audiences.",
      "profiles": [
        "Labor Party of the 1996 founding convention"
      ]
    },
    {
      "id": "REF_196",
      "title": "Report on the Labor Party’s future electoral strategy",
      "publisher": "Marxists Internet Archive",
      "kind": "Party history research",
      "url": "https://www.marxists.org/history/etol/newspape/bidom/n141-mar-apr-1998-bom.pdf#page=41",
      "description": "The debate over running candidates appears in an organizing report circulated before the 1998 convention.",
      "profiles": [
        "Labor Party of the 1996 founding convention"
      ]
    },
    {
      "id": "REF_197",
      "title": "New York general election review, 2023",
      "publisher": "Working Families Party",
      "kind": "Party history research",
      "url": "https://workingfamilies.org/2023/11/2023-new-york-general-election-recap/",
      "description": "Party organizers assess the use of the Working Families ballot line in New York’s local elections.",
      "profiles": [
        "Working Families Party"
      ]
    },
    {
      "id": "REF_198",
      "title": "Endorsing Jumaane Williams for governor",
      "publisher": "Working Families Party",
      "kind": "Party history research",
      "url": "https://workingfamilies.org/2022/02/were-endorsing-jumaane-williams-for-ny-governor/",
      "description": "The 2022 endorsement explains why party leaders backed New York City’s public advocate.",
      "profiles": [
        "Working Families Party"
      ]
    },
    {
      "id": "REF_199",
      "title": "Working Families in New York",
      "publisher": "Working Families Party",
      "kind": "Party history research",
      "url": "https://workingfamilies.org/state/new-york/",
      "description": "The state organization explains its priorities and how candidates can seek its endorsement.",
      "profiles": [
        "Working Families Party"
      ]
    },
    {
      "id": "REF_200",
      "title": "Announcing a new party in Seattle",
      "publisher": "Freedom Socialist Party",
      "kind": "Party history research",
      "url": "https://socialism.com/fs-article/announcing-a-new-party-what-is-the-freedom-socialist-party-fsp/",
      "description": "The founders explain their departure from the Socialist Workers Party and their new political program.",
      "profiles": [
        "Freedom Socialist Party"
      ]
    },
    {
      "id": "REF_201",
      "title": "The first Freedom Socialist press conference",
      "publisher": "Freedom Socialist Party",
      "kind": "Party history research",
      "url": "https://socialism.com/fs-article/fsp-announces-reconstitution-at-press-conference/",
      "description": "A 1966 report describes the organization’s public debut at Seattle’s Olympic Hotel.",
      "profiles": [
        "Freedom Socialist Party"
      ]
    },
    {
      "id": "REF_202",
      "title": "Clara Fraser and socialist feminism",
      "publisher": "Freedom Socialist Party",
      "kind": "Party history research",
      "url": "https://socialism.com/fs-article/clara-fraser-synthesizer-of-marxism-and-feminism/",
      "description": "A party retrospective recounts Fraser’s role in the Seattle branch’s break with national leadership.",
      "profiles": [
        "Freedom Socialist Party"
      ]
    },
    {
      "id": "REF_203",
      "title": "Statement of principles adopted in August 2008",
      "publisher": "Socialist Equality Party",
      "kind": "Party history research",
      "url": "https://www.wsws.org/en/special/pages/sep/us/principles.html",
      "description": "The founding congress outlines its international affiliations and its view of independent working-class politics.",
      "profiles": [
        "Socialist Equality Party"
      ]
    },
    {
      "id": "REF_204",
      "title": "Historical and International Foundations of the Socialist Equality Party",
      "publisher": "Socialist Equality Party",
      "kind": "Party history research",
      "url": "https://www.wsws.org/en/special/library/foundations-us/00.html",
      "description": "The longer founding document describes the historical disputes behind the party’s political outlook.",
      "profiles": [
        "Socialist Equality Party"
      ]
    },
    {
      "id": "REF_205",
      "title": "Kishore v. Whitmer case file",
      "publisher": "Civil Rights Litigation Clearinghouse · University of Michigan",
      "kind": "Party history research",
      "url": "https://clearinghouse.net/case/17928/",
      "description": "The litigation timeline follows the presidential candidates’ challenge to Michigan’s petition rules during the pandemic.",
      "profiles": [
        "Socialist Equality Party"
      ]
    },
    {
      "id": "REF_206",
      "title": "Revolutionary Communist Party USA in the Hall-Hoag Collection",
      "publisher": "Brown University Library",
      "kind": "Party history research",
      "url": "https://sites.brown.edu/thehallhoagcollection/2013/08/01/revolutionary-communist-party-usa/",
      "description": "The collection places the party’s publications in the context of American Maoism.",
      "profiles": [
        "Revolutionary Communist Party USA"
      ]
    },
    {
      "id": "REF_207",
      "title": "Revolutionary Communist Party USA web archive",
      "publisher": "Tamiment Library · New York University",
      "kind": "Party history research",
      "url": "https://findingaids.library.nyu.edu/tamwag/web_arc_003/contents/aspace_ref1627/",
      "description": "The catalog describes preserved online material and the organization behind it.",
      "profiles": [
        "Revolutionary Communist Party USA"
      ]
    },
    {
      "id": "REF_208",
      "title": "Bob Avakian’s political timeline",
      "publisher": "Revolutionary Communist Party USA",
      "kind": "Party history research",
      "url": "https://library.revcom.us/avakian/ba-timeline.html",
      "description": "The party’s chronology records its chairman’s visits to China and his account of the revolutionary movement.",
      "profiles": [
        "Revolutionary Communist Party USA"
      ]
    },
    {
      "id": "REF_209",
      "title": "Fulani’s Committee for Fair Elections, matter 2601",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/files/legal/murs/2601.pdf#page=43",
      "description": "The case record documents the January 1988 decision on Fulani’s eligibility for presidential matching funds.",
      "profiles": [
        "New Alliance Party"
      ]
    },
    {
      "id": "REF_210",
      "title": "Lenora Fulani visits Houston, March 1988",
      "publisher": "Montrose Voice · University of Houston",
      "kind": "Party history research",
      "url": "https://digitalcollections.lib.uh.edu/downloads/6q182m989?locale=en#page=12",
      "description": "The local newspaper follows Fulani’s efforts to gain attention in Houston’s media.",
      "profiles": [
        "New Alliance Party"
      ]
    },
    {
      "id": "REF_211",
      "title": "Presidential matching funds for 1992",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/resources/record/1992/january1992.pdf#page=19",
      "description": "The January issue identifies Fulani as the first contender to qualify for matching funds in the new campaign cycle.",
      "profiles": [
        "New Alliance Party"
      ]
    },
    {
      "id": "REF_212",
      "title": "Atlantic City and its aftermath",
      "publisher": "SNCC Digital Gateway",
      "kind": "Party history research",
      "url": "https://snccdigital.org/our-voices/dealing-with-power/part-4/",
      "description": "Participants reflect on the convention challenge and the disagreements that followed the proposed compromise.",
      "profiles": [
        "Mississippi Freedom Democratic Party MFDP"
      ]
    },
    {
      "id": "REF_213",
      "title": "The Mississippi delegation’s brief to the credentials committee",
      "publisher": "Mississippi Freedom Democratic Party · SNCC Digital Gateway",
      "kind": "Party history research",
      "url": "https://snccdigital.org/wp-content/uploads/digitalcollections/6408_mfdp_brief.pdf#page=73",
      "description": "The brief and supporting correspondence document the delegation’s claim to represent Mississippi Democrats.",
      "profiles": [
        "Mississippi Freedom Democratic Party MFDP"
      ]
    },
    {
      "id": "REF_214",
      "title": "The MFDP Freedom Vote",
      "publisher": "SNCC Digital Gateway",
      "kind": "Party history research",
      "url": "https://snccdigital.org/events/mfdp-freedom-vote/",
      "description": "A meeting in Holmes County set the stage for another round of organizing after Atlantic City.",
      "profiles": [
        "Mississippi Freedom Democratic Party MFDP"
      ]
    },
    {
      "id": "REF_215",
      "title": "Interview with John Henry McCray",
      "publisher": "Winthrop University",
      "kind": "Party history research",
      "url": "https://digitalcommons.winthrop.edu/oralhistoryprogram/156/",
      "description": "An oral history places McCray’s newspaper career alongside his work in the Progressive Democratic Party.",
      "profiles": [
        "Progressive Democratic Party of South Carolina"
      ]
    },
    {
      "id": "REF_216",
      "title": "Matthew Perry on Black participation in South Carolina primaries",
      "publisher": "University of South Carolina",
      "kind": "Party history research",
      "url": "https://digital.tcl.sc.edu/digital/api/collection/scpcot/id/35/download#page=117",
      "description": "Perry discusses how the Progressive Democrats supported national candidates while challenging exclusion at home.",
      "profiles": [
        "Progressive Democratic Party of South Carolina",
        "United Citizens Party of South Carolina"
      ]
    },
    {
      "id": "REF_217",
      "title": "John McCray remembers the Conway election of 1944",
      "publisher": "University of South Carolina",
      "kind": "Party history research",
      "url": "https://digital.tcl.sc.edu/digital/api/collection/mccrayjh/id/15844%20/page/0/inline/mccrayjh_15844_0#page=3",
      "description": "McCray recalls the demands for neighborhood services that came up in the party’s first municipal campaign.",
      "profiles": [
        "Progressive Democratic Party of South Carolina"
      ]
    },
    {
      "id": "REF_218",
      "title": "Demagogues and the election of 1936",
      "publisher": "Franklin Delano Roosevelt Foundation",
      "kind": "Party history research",
      "url": "https://fdrfoundation.org/publications/demagogues/",
      "description": "A historical essay traces the uneasy alliance among Lemke and Roosevelt’s critics.",
      "profiles": [
        "Union Party of 1936"
      ]
    },
    {
      "id": "REF_219",
      "title": "Presidential electors by county, 1936",
      "publisher": "Minnesota Legislative Reference Library",
      "kind": "Party history research",
      "url": "https://www.lrl.mn.gov/archive/sessions/electionresults/1938-11-08-g-man.pdf#page=174",
      "description": "Compare the Lemke and O’Brien vote across Minnesota counties.",
      "profiles": [
        "Union Party of 1936"
      ]
    },
    {
      "id": "REF_220",
      "title": "Union Party after the 1936 election",
      "publisher": "University of North Dakota",
      "kind": "Party history research",
      "url": "https://commons.und.edu/nd-politics-photos/144/",
      "description": "This December 1936 item records the aftermath of Lemke’s campaign in his home state.",
      "profiles": [
        "Union Party of 1936"
      ]
    },
    {
      "id": "REF_221",
      "title": "Dixiecrats, States’ Rights Democrats",
      "publisher": "Mississippi Encyclopedia",
      "kind": "Party history research",
      "url": "https://mississippiencyclopedia.org/entries/dixiecrats/",
      "description": "Follow the Mississippi delegation out of the Democratic convention and into Fielding Wright’s vice presidential campaign.",
      "profiles": [
        "States Rights Democratic Party the Dixiecrats"
      ]
    },
    {
      "id": "REF_222",
      "title": "Dixiecrats in North Carolina",
      "publisher": "NCpedia",
      "kind": "Party history research",
      "url": "https://www.ncpedia.org/dixiecrats",
      "description": "A North Carolina perspective on the segregationist breakaway includes a Thurmond and Wright campaign button.",
      "profiles": [
        "States Rights Democratic Party the Dixiecrats"
      ]
    },
    {
      "id": "REF_223",
      "title": "The 1948 walkout and the States’ Rights platform",
      "publisher": "Teaching American History",
      "kind": "Party history research",
      "url": "https://teachingamericanhistory.org/document/platform-of-the-states-rights-democratic-party/",
      "description": "An introductory essay places the party’s demands in the debate over Truman’s civil rights program.",
      "profiles": [
        "States Rights Democratic Party the Dixiecrats"
      ]
    },
    {
      "id": "REF_224",
      "title": "Records of the Progressive Party",
      "publisher": "University of Iowa Libraries",
      "kind": "Party history research",
      "url": "https://www.lib.uiowa.edu/scua/msc/tomsc200/msc160/msc160_progressiveparty.html",
      "description": "The inventory locates correspondence and organizational files for the national party.",
      "profiles": [
        "Progressive Party of Henry A Wallace"
      ]
    },
    {
      "id": "REF_225",
      "title": "Henry Wallace’s letter and the North Carolina executive committee, 1948",
      "publisher": "Digital Library of Georgia",
      "kind": "Party history research",
      "url": "https://dlg.usg.edu/record/gsu_mhross_99543",
      "description": "A letter and committee list show the national campaign at work in North Carolina.",
      "profiles": [
        "Progressive Party of Henry A Wallace"
      ]
    },
    {
      "id": "REF_226",
      "title": "Hugh C. MacDougall collection of Progressive Party papers",
      "publisher": "University of Iowa Libraries",
      "kind": "Party history research",
      "url": "https://www.lib.uiowa.edu/scua/msc/tomsc500/msc482/msc482_macdougall.html",
      "description": "This separate collection documents party activity beyond Wallace’s presidential bid.",
      "profiles": [
        "Progressive Party of Henry A Wallace"
      ]
    },
    {
      "id": "REF_227",
      "title": "George Wallace campaign button, 1968",
      "publisher": "Smithsonian Institution",
      "kind": "Party history research",
      "url": "https://www.si.edu/object/button-george-wallace-1968%3Anmah_1052010",
      "description": "The curator places a campaign artifact in the story of Wallace’s decision to run independently.",
      "profiles": [
        "American Independent Party and the Wallace campaign"
      ]
    },
    {
      "id": "REF_228",
      "title": "Busing and law and order, 1968",
      "publisher": "Museum of the Moving Image",
      "kind": "Party history research",
      "url": "https://www.livingroomcandidate.org/commercials/1968/businglaw-and-order",
      "description": "Watch how the Wallace campaign presented school policy and policing in a television spot.",
      "profiles": [
        "American Independent Party and the Wallace campaign"
      ]
    },
    {
      "id": "REF_229",
      "title": "Statement on the disruption of George Wallace’s Minneapolis speech",
      "publisher": "American Presidency Project",
      "kind": "Party history research",
      "url": "https://www.presidency.ucsb.edu/documents/statement-the-president-the-disruption-hecklers-speech-george-wallace-minneapolis",
      "description": "Lyndon Johnson responded to hecklers at a Wallace campaign appearance in July 1968.",
      "profiles": [
        "American Independent Party and the Wallace campaign"
      ]
    },
    {
      "id": "REF_230",
      "title": "John G. Schmitz campaign materials, 1968–1976",
      "publisher": "Online Archive of California",
      "kind": "Party history research",
      "url": "https://oac.cdlib.org/findaid/ark%3A%2F13030%2Ftf829008n9",
      "description": "A guide to the records of the 1972 presidential nominee, including materials from his congressional career.",
      "profiles": [
        "American Party after the Wallace campaign"
      ]
    },
    {
      "id": "REF_231",
      "title": "Presidential campaign filings before nomination, 1976",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/resources/cms-content/documents/1976_Presidential_Pre-Nomination_Receipts_and_Expenditures.pdf#page=15",
      "description": "Tom Anderson’s filings list committees associated with the 1976 campaign.",
      "profiles": [
        "American Party after the Wallace campaign"
      ]
    },
    {
      "id": "REF_232",
      "title": "Minnesota general election, November 1976",
      "publisher": "Minnesota Legislative Reference Library",
      "kind": "Party history research",
      "url": "https://www.lrl.mn.gov/archive/sessions/electionresults/1976-11-02-g-sec.pdf#page=2",
      "description": "The returns list Anderson and Shackleford on the American Party line.",
      "profiles": [
        "American Party after the Wallace campaign"
      ]
    },
    {
      "id": "REF_233",
      "title": "Libertarian Party platform of 1972",
      "publisher": "American Presidency Project",
      "kind": "Party history research",
      "url": "https://www.presidency.ucsb.edu/documents/libertarian-party-platform-1972",
      "description": "Read the founding generation’s arguments about individual rights and the powers of government.",
      "profiles": [
        "Libertarian Party"
      ]
    },
    {
      "id": "REF_234",
      "title": "Libertarian Party web archive",
      "publisher": "Library of Congress",
      "kind": "Party history research",
      "url": "https://www.loc.gov/item/lcwaN0001654/",
      "description": "Archived versions of the national website preserve the party’s evolving public message.",
      "profiles": [
        "Libertarian Party"
      ]
    },
    {
      "id": "REF_235",
      "title": "Papers of John Hospers, 1971–1974",
      "publisher": "University of Virginia Library via ARVAS",
      "kind": "Party history research",
      "url": "https://arvasarchive.org/catalog/viu_viu01781",
      "description": "The collection guide describes correspondence and campaign materials from the party’s first presidential nominee.",
      "profiles": [
        "Libertarian Party"
      ]
    },
    {
      "id": "REF_236",
      "title": "National nominating convention of 2000",
      "publisher": "Green Party of the United States",
      "kind": "Party history research",
      "url": "https://www.gp.org/2000_asgp",
      "description": "The party’s archive collects announcements and accounts of the Denver convention.",
      "profiles": [
        "Green parties and the Green Party of the United States"
      ]
    },
    {
      "id": "REF_237",
      "title": "Green Party of New York State complaint, 2002",
      "publisher": "Brennan Center for Justice",
      "kind": "Party history research",
      "url": "https://www.brennancenter.org/sites/default/files/legacy/d/GreenPartyComplaint_12_10_02.pdf#page=11",
      "description": "The plaintiffs explain how presidential campaigns and New York’s enrollment rules affected party organizing.",
      "profiles": [
        "Green parties and the Green Party of the United States"
      ]
    },
    {
      "id": "REF_238",
      "title": "Third-party candidates on Iowa’s 1996 ballot",
      "publisher": "The Daily Iowan, University of Iowa",
      "kind": "Party history research",
      "url": "https://dailyiowan.lib.uiowa.edu/DI/1996/di1996-10-08.pdf#page=6",
      "description": "Student reporting places the Green ticket alongside its smaller-party competitors in Iowa.",
      "profiles": [
        "Green parties and the Green Party of the United States"
      ]
    },
    {
      "id": "REF_239",
      "title": "Audit of the 1996 Perot presidential campaign",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/resources/legal-resources/enforcement/audits/1996/Title_26/RossPerotPres1996.pdf#page=50",
      "description": "The audit traces public funding and spending by Perot’s principal campaign committee.",
      "profiles": [
        "Reform Party of the United States"
      ]
    },
    {
      "id": "REF_240",
      "title": "Ross Perot, 1996 presidential candidate",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/data/candidate/P20001558/?cycle=1996&election_full=true",
      "description": "The candidate record connects the Reform Party nomination to committee disclosures.",
      "profiles": [
        "Reform Party of the United States"
      ]
    },
    {
      "id": "REF_241",
      "title": "Perot wins Reform Party nomination",
      "publisher": "Los Angeles Times",
      "kind": "Party history research",
      "url": "https://www.latimes.com/archives/la-xpm-1996-08-18-mn-35422-story.html",
      "description": "Reporting from Valley Forge describes the party’s first presidential nomination.",
      "profiles": [
        "Reform Party of the United States"
      ]
    },
    {
      "id": "REF_242",
      "title": "Advisory opinion 1995-16 on national committee status",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/files/legal/aos/1995-16/1995-16.pdf#page=1",
      "description": "The commission reviews the U.S. Taxpayers Party’s efforts to establish a national organization.",
      "profiles": [
        "U S Taxpayers Party and Constitution Party"
      ]
    },
    {
      "id": "REF_243",
      "title": "History of the Constitution Party",
      "publisher": "Constitution Party, Eastern Region",
      "kind": "Party history research",
      "url": "https://easternregion.constitutionparty.com/about-us/history/",
      "description": "The party’s regional organization recounts conventions and presidential nominations under both names.",
      "profiles": [
        "U S Taxpayers Party and Constitution Party"
      ]
    },
    {
      "id": "REF_244",
      "title": "Ballot Access News, October 1999",
      "publisher": "Ballot Access News",
      "kind": "Party history research",
      "url": "https://www.ballot-access.org/1999/1001.html",
      "description": "Contemporary reporting tracks attention to the party around the time it changed names.",
      "profiles": [
        "U S Taxpayers Party and Constitution Party"
      ]
    },
    {
      "id": "REF_245",
      "title": "John Hagelin’s candidate statement, 1996",
      "publisher": "Washington Secretary of State",
      "kind": "Party history research",
      "url": "https://www.sos.wa.gov/sites/default/files/2022-05/Voters%27%2520Pamphlet%25201996.pdf#page=53",
      "description": "In the voters’ pamphlet the candidate sets out his case for applying scientific research to public policy.",
      "profiles": [
        "Natural Law Party"
      ]
    },
    {
      "id": "REF_246",
      "title": "Less stress, more access",
      "publisher": "The Washington Post",
      "kind": "Party history research",
      "url": "https://www.washingtonpost.com/archive/politics/1996/01/30/less-stress-more-access-natural-law-partys-50-state-focus/c5081967-f8a1-49e6-bc84-6492902ac9bd/",
      "description": "The article follows Hagelin’s effort to get the party onto ballots across the country.",
      "profiles": [
        "Natural Law Party"
      ]
    },
    {
      "id": "REF_247",
      "title": "A mantra of the people",
      "publisher": "Los Angeles Times",
      "kind": "Party history research",
      "url": "https://www.latimes.com/archives/la-xpm-1992-07-18-me-3671-story.html",
      "description": "A campaign profile examines the role of Transcendental Meditation in Hagelin’s proposals.",
      "profiles": [
        "Natural Law Party"
      ]
    },
    {
      "id": "REF_248",
      "title": "Advisory opinion 1980-96",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/data/legal/advisory-opinions/1980-96/",
      "description": "The campaign asked how a new presidential ticket could qualify for public money after Election Day.",
      "profiles": [
        "John Anderson s National Unity campaign"
      ]
    },
    {
      "id": "REF_249",
      "title": "Post-election funding for Anderson and Lucey",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/resources/record/1981/February1981.pdf#page=2",
      "description": "The February 1981 Record reports the payments the commission authorized.",
      "profiles": [
        "John Anderson s National Unity campaign"
      ]
    },
    {
      "id": "REF_250",
      "title": "John B. Anderson’s Minnesota results",
      "publisher": "Minnesota Historical Election Archive",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/candidate/john-b-anderson/",
      "description": "The database records the Anderson Coalition label and the ticket’s Minnesota vote share.",
      "profiles": [
        "John Anderson s National Unity campaign"
      ]
    },
    {
      "id": "REF_251",
      "title": "America Votes, John Anderson in 1980",
      "publisher": "Duke University Libraries",
      "kind": "Party history research",
      "url": "https://library.duke.edu/rubenstein/scriptorium/americavotes/anderson.html",
      "description": "A surviving piece of campaign memorabilia illustrates Anderson’s appeal to voters.",
      "profiles": [
        "John Anderson s National Unity campaign"
      ]
    },
    {
      "id": "REF_252",
      "title": "Americans Elect Party qualifies for California ballot",
      "publisher": "California Secretary of State",
      "kind": "Party history research",
      "url": "https://www.sos.ca.gov/administration/news-releases-and-advisories/2011-news-releases-and-advisories/db11-064",
      "description": "The election office explains what the group had to do to secure a place on the ballot.",
      "profiles": [
        "Americans Elect"
      ]
    },
    {
      "id": "REF_253",
      "title": "Americans Elect visits Flagler College",
      "publisher": "The Gargoyle, Flagler College",
      "kind": "Party history research",
      "url": "https://gargoyle.flagler.edu/american-elects-visit-may-show-future-involvement-from-young-people-in-politics/",
      "description": "A campus report follows volunteers recruiting students for the proposed online nomination.",
      "profiles": [
        "Americans Elect"
      ]
    },
    {
      "id": "REF_254",
      "title": "Americans Elect and the Maine Senate race, case file 6660",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/files/legal/murs/6660/14044363486.pdf#page=12",
      "description": "Exhibits in the case file document attention to the group’s advertising after its presidential effort ended.",
      "profiles": [
        "Americans Elect"
      ]
    },
    {
      "id": "REF_255",
      "title": "An interview with Peter Sonski",
      "publisher": "Catholic News Agency via Catholic World Report",
      "kind": "Party history research",
      "url": "https://www.catholicworldreport.com/2024/01/09/meet-peter-sonski-the-catholic-youve-never-heard-of-whos-running-for-president/",
      "description": "Sonski discusses why he stood for president on the American Solidarity ticket.",
      "profiles": [
        "American Solidarity Party"
      ]
    },
    {
      "id": "REF_256",
      "title": "New Jersey petition challenge to Peter Sonski, 2024",
      "publisher": "New Jersey Globe",
      "kind": "Party history research",
      "url": "https://newjerseyglobe.com/presidential-election/judge-removes-sonski/",
      "description": "Court reporting explains the dispute over the signatures needed for ballot access.",
      "profiles": [
        "American Solidarity Party"
      ]
    },
    {
      "id": "REF_257",
      "title": "Candidates and elected officials",
      "publisher": "American Solidarity Party",
      "kind": "Party history research",
      "url": "https://www.solidarity-party.org/candidates",
      "description": "The party’s own directory identifies past nominees and the offices they sought.",
      "profiles": [
        "American Solidarity Party"
      ]
    },
    {
      "id": "REF_258",
      "title": "A Democratic state senator affiliates with Forward",
      "publisher": "WDIY, Lehigh Valley Public Radio",
      "kind": "Party history research",
      "url": "https://www.wdiy.org/wdiy-headlines/2023-06-24/democratic-state-sen-boscola-now-affiliates-with-forward-party-wdiy-local-news",
      "description": "Lisa Boscola explains her decision to associate with Forward while remaining a Democrat.",
      "profiles": [
        "Forward Party"
      ]
    },
    {
      "id": "REF_259",
      "title": "Gettysburg announcement",
      "publisher": "Forward Party",
      "kind": "Party history research",
      "url": "https://home.forwardparty.com/press_release_gettysburg",
      "description": "A Pennsylvania announcement describes the relationship between state organizers and the national party.",
      "profiles": [
        "Forward Party"
      ]
    },
    {
      "id": "REF_260",
      "title": "Running for office with the Forward Party",
      "publisher": "Forward Party",
      "kind": "Party history research",
      "url": "https://www.forwardparty.com/runforoffice/",
      "description": "The party explains how it recruits candidates and sitting officials.",
      "profiles": [
        "Forward Party"
      ]
    },
    {
      "id": "REF_261",
      "title": "Pennsylvania attorney general and treasurer candidates",
      "publisher": "City & State Pennsylvania",
      "kind": "Party history research",
      "url": "https://www.cityandstatepa.com/politics/2024/03/forward-party-announces-candidates-state-attorney-general-treasurer-2024/395262/?oref=cspa-homepage-noscript-river",
      "description": "The report distinguishes the party’s own statewide ticket from its earlier endorsements.",
      "profiles": [
        "Forward Party"
      ]
    },
    {
      "id": "REF_262",
      "title": "Maine confirms No Labels as a qualified party",
      "publisher": "Maine Secretary of State",
      "kind": "Party history research",
      "url": "https://www.maine.gov/sos/news/bellows-confirms-no-labels-party-newly-qualified-party-maine-0",
      "description": "The notice explains what recognition meant for prospective candidates and presidential ballot access.",
      "profiles": [
        "No Labels and the 2024 Unity ticket project"
      ]
    },
    {
      "id": "REF_263",
      "title": "No Labels withdraws as a political party in Maine",
      "publisher": "Maine Secretary of State",
      "kind": "Party history research",
      "url": "https://mobile.maine.gov/sos/news/no-labels-party-has-officially-withdrawn-political-party-maine",
      "description": "The later notice explains how the withdrawal affected voters who had enrolled.",
      "profiles": [
        "No Labels and the 2024 Unity ticket project"
      ]
    },
    {
      "id": "REF_264",
      "title": "Political parties gain ballot access but present no candidates",
      "publisher": "North Dakota Secretary of State",
      "kind": "Party history research",
      "url": "https://www.sos.nd.gov/news/political-parties-gained-ballot-access-present-no-candidates",
      "description": "North Dakota’s election office distinguishes party qualification from filing a ticket.",
      "profiles": [
        "No Labels and the 2024 Unity ticket project"
      ]
    },
    {
      "id": "REF_265",
      "title": "Vermont governor’s race, 1976",
      "publisher": "Vermont Secretary of State",
      "kind": "Party history research",
      "url": "https://electionarchive.vermont.gov/contest/75962",
      "description": "The state lists Bernard Sanders on the Liberty Union line for governor.",
      "profiles": [
        "Liberty Union Green Mountain Peace and Justice Party"
      ]
    },
    {
      "id": "REF_266",
      "title": "Vermont lieutenant governor’s race, 1976",
      "publisher": "Vermont Secretary of State",
      "kind": "Party history research",
      "url": "https://electionarchive.vermont.gov/contest/75963",
      "description": "The return identifies John Franco Jr. as the party’s candidate for lieutenant governor that same year.",
      "profiles": [
        "Liberty Union Green Mountain Peace and Justice Party"
      ]
    },
    {
      "id": "REF_267",
      "title": "Vermont governor’s race, 1986",
      "publisher": "Vermont Secretary of State",
      "kind": "Party history research",
      "url": "https://electionarchive.vermont.gov/contest/76001",
      "description": "Richard Gottlieb appears for Liberty Union on a ballot that lists Sanders separately as an independent.",
      "profiles": [
        "Liberty Union Green Mountain Peace and Justice Party"
      ]
    },
    {
      "id": "REF_268",
      "title": "Supplement to Oregon’s state committee application",
      "publisher": "Independent Party of Oregon · Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/files/legal/aos/2008-12/1000193.pdf#page=1",
      "description": "The party submitted evidence from Oregon’s voters’ pamphlet to support its federal application.",
      "profiles": [
        "Independent Party of Oregon"
      ]
    },
    {
      "id": "REF_269",
      "title": "Oregon’s Independent Party gains major status",
      "publisher": "Oregon Public Broadcasting",
      "kind": "Party history research",
      "url": "https://www.opb.org/news/article/oregons-independent-party-receives-major-party-status/",
      "description": "A report on registration explains how the party qualified for the state’s 2016 primary.",
      "profiles": [
        "Independent Party of Oregon"
      ]
    },
    {
      "id": "REF_270",
      "title": "Brown and Buehler seek the Independent nomination",
      "publisher": "Oregon Public Broadcasting",
      "kind": "Party history research",
      "url": "https://www.opb.org/news/article/brown-buehler-oregon-independent-party-nomination/",
      "description": "The 2018 governor’s race illustrates why candidates from both major parties pursued this additional nomination.",
      "profiles": [
        "Independent Party of Oregon"
      ]
    },
    {
      "id": "REF_271",
      "title": "How to seek a Progressive nomination",
      "publisher": "Oregon Progressive Party",
      "kind": "Party history research",
      "url": "https://old.progparty.org/candidates",
      "description": "The instructions describe the steps a prospective candidate took to seek a place on the party’s ballot line.",
      "profiles": [
        "Oregon Progressive Party"
      ]
    },
    {
      "id": "REF_272",
      "title": "Campaign reports from the 2010 election",
      "publisher": "Oregon Progressive Party",
      "kind": "Party history research",
      "url": "https://old.progparty.org/category/tags/2010-election",
      "description": "Party organizers explain how Walt Brown’s race for state treasurer affected their ability to nominate candidates in 2012.",
      "profiles": [
        "Oregon Progressive Party"
      ]
    },
    {
      "id": "REF_273",
      "title": "The 2012 Progressive slate",
      "publisher": "Oregon Progressive Party",
      "kind": "Party history research",
      "url": "https://old.progparty.org/2012noms",
      "description": "The announcement lists seven nominees and the statement prepared for the November election.",
      "profiles": [
        "Oregon Progressive Party"
      ]
    },
    {
      "id": "REF_274",
      "title": "John Roy Harper announces the United Citizens Party",
      "publisher": "Civil Rights Digital Library",
      "kind": "Party history research",
      "url": "https://crdl.usg.edu/record/src_p16817coll21_5813",
      "description": "A February 1970 photograph shows Harper addressing reporters about the new organization.",
      "profiles": [
        "United Citizens Party of South Carolina"
      ]
    },
    {
      "id": "REF_275",
      "title": "United Citizens announces its 1972 candidates",
      "publisher": "Civil Rights Digital Library",
      "kind": "Party history research",
      "url": "https://crdl.usg.edu/record/src_p16817coll21_6478",
      "description": "The September 30 press conference documents another round of nominations two years after the launch.",
      "profiles": [
        "United Citizens Party of South Carolina"
      ]
    },
    {
      "id": "REF_276",
      "title": "Decisions after the June 2024 primaries",
      "publisher": "South Carolina Workers Party",
      "kind": "Party history research",
      "url": "https://scworkers.org/2024/06/21/post-primary-election-decisions/",
      "description": "The party describes how the results of South Carolina’s primaries affected its plans for legislative races.",
      "profiles": [
        "South Carolina Workers Party"
      ]
    },
    {
      "id": "REF_277",
      "title": "South Carolina House District 76, 2024",
      "publisher": "South Carolina State Election Commission",
      "kind": "Party history research",
      "url": "https://electionhistory.scvotes.gov/contest/7253",
      "description": "The official contest record lists Gary Votour as the Workers candidate.",
      "profiles": [
        "South Carolina Workers Party"
      ]
    },
    {
      "id": "REF_278",
      "title": "South Carolina House District 93, 2024",
      "publisher": "South Carolina State Election Commission",
      "kind": "Party history research",
      "url": "https://electionhistory.scvotes.gov/contest/7270",
      "description": "The district record identifies Harold Geddings and the party label he used in November.",
      "profiles": [
        "South Carolina Workers Party"
      ]
    },
    {
      "id": "REF_279",
      "title": "Kevin O’Connor’s campaigns",
      "publisher": "Minnesota Historical Election Archive · University of Minnesota",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/candidate/kevin-oconnor/",
      "description": "The candidate’s record distinguishes his party primary from the Senate general election.",
      "profiles": [
        "Legal Marijuana Now Party"
      ]
    },
    {
      "id": "REF_280",
      "title": "Minnesota’s 2020 U.S. Senate election",
      "publisher": "Minnesota Historical Election Archive · University of Minnesota",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/election/2320201099911600/",
      "description": "The returns put O’Connor’s 190,141 votes alongside the totals of the other Senate candidates.",
      "profiles": [
        "Legal Marijuana Now Party"
      ]
    },
    {
      "id": "REF_281",
      "title": "Legal Marijuana Now presidential primary, 2024",
      "publisher": "Minnesota Historical Election Archive · University of Minnesota",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/election/2320244034610600/",
      "description": "The presidential primary record breaks down the vote among the party’s contenders.",
      "profiles": [
        "Legal Marijuana Now Party"
      ]
    },
    {
      "id": "REF_282",
      "title": "Minnesota governor’s race, 2018",
      "publisher": "Minnesota Historical Election Archive · University of Minnesota",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/election/2320181099920600/",
      "description": "The returns identify Chris Wright’s running mate and trace the ticket’s earlier campaigns.",
      "profiles": [
        "Minnesota Grassroots Grassroots Legalize Cannabis"
      ]
    },
    {
      "id": "REF_283",
      "title": "Minnesota Senate District 63, 2020",
      "publisher": "Minnesota Historical Election Archive · University of Minnesota",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/election/232020109997063/",
      "description": "The archive records 3,460 votes for Chris Wright in this legislative contest.",
      "profiles": [
        "Minnesota Grassroots Grassroots Legalize Cannabis"
      ]
    },
    {
      "id": "REF_284",
      "title": "Noah Johnson’s election record",
      "publisher": "Minnesota Historical Election Archive · University of Minnesota",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/candidate/noah-johnson/",
      "description": "The candidate profile connects the Minneapolis lawyer to the Grassroots-Legalize Cannabis ticket for attorney general.",
      "profiles": [
        "Minnesota Grassroots Grassroots Legalize Cannabis"
      ]
    },
    {
      "id": "REF_285",
      "title": "United Utah’s request for federal recognition",
      "publisher": "United Utah Party · Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/legal/search/documents/?filename=201810R_1#page=1",
      "description": "The application describes how United Utah qualified for its first congressional election.",
      "profiles": [
        "United Utah Party"
      ]
    },
    {
      "id": "REF_286",
      "title": "Utah’s 2018 voter information pamphlet",
      "publisher": "Utah Lieutenant Governor’s Office",
      "kind": "Party history research",
      "url": "https://vote.utah.gov/wp-content/uploads/2023/09/2018-VIP.pdf#page=9",
      "description": "The Third District candidate statements show how United Utah presented its case to voters a year after the special election.",
      "profiles": [
        "United Utah Party"
      ]
    },
    {
      "id": "REF_287",
      "title": "Utah’s 2022 voter information pamphlet",
      "publisher": "Utah Lieutenant Governor’s Office",
      "kind": "Party history research",
      "url": "https://vote.utah.gov/wp-content/uploads/2022/10/2022-VIP.pdf#page=12",
      "description": "The congressional candidate statements set out the priorities United Utah nominees took into the 2022 election.",
      "profiles": [
        "United Utah Party"
      ]
    },
    {
      "id": "REF_288",
      "title": "Colorado governor’s race, 2018",
      "publisher": "Colorado Secretary of State",
      "kind": "Party history research",
      "url": "https://historicalelectiondata.coloradosos.gov/contest/3949",
      "description": "Bill Hammons and Eric Bodenstab appear together two years before their presidential campaign.",
      "profiles": [
        "Unity Party of America"
      ]
    },
    {
      "id": "REF_289",
      "title": "Colorado’s U.S. Senate election, 2020",
      "publisher": "Colorado Secretary of State",
      "kind": "Party history research",
      "url": "https://historicalelectiondata.coloradosos.gov/contest/3602",
      "description": "The statewide field includes Stephan Evans on the Unity Party of Colorado line.",
      "profiles": [
        "Unity Party of America"
      ]
    },
    {
      "id": "REF_290",
      "title": "Colorado governor’s race, 2022",
      "publisher": "Colorado Secretary of State",
      "kind": "Party history research",
      "url": "https://historicalelectiondata.coloradosos.gov/contest/25580",
      "description": "The party returned with a ticket headed by Paul Noël Fiorino.",
      "profiles": [
        "Unity Party of America"
      ]
    },
    {
      "id": "REF_291",
      "title": "Darcy Richardson discusses the Alliance Party",
      "publisher": "Independent Political Report",
      "kind": "Party history research",
      "url": "https://independentpoliticalreport.com/2020/04/darcy-richardson-discusses-the-alliance-party/",
      "description": "Richardson discusses the new coalition shortly before its 2020 presidential nomination.",
      "profiles": [
        "Alliance Party"
      ]
    },
    {
      "id": "REF_292",
      "title": "Alliance nominates a national ticket",
      "publisher": "Ballot Access News",
      "kind": "Party history research",
      "url": "https://ballot-access.org/2020/04/25/alliance-party-nominates-national-ticket/",
      "description": "A report dated April 25, 2020, identifies the party’s choices for president and vice president.",
      "profiles": [
        "Alliance Party"
      ]
    },
    {
      "id": "REF_293",
      "title": "South Carolina presidential election, 2020",
      "publisher": "South Carolina State Election Commission",
      "kind": "Party history research",
      "url": "https://electionhistory.scvotes.gov/contest/1974",
      "description": "The official state contest lists Rocky De La Fuente and Darcy Richardson on the Alliance line.",
      "profiles": [
        "Alliance Party"
      ]
    },
    {
      "id": "REF_294",
      "title": "Pirate National Conference, 2023",
      "publisher": "United States Pirate Party",
      "kind": "Party history research",
      "url": "https://uspirates.org/pirate-national-conference-announcement/",
      "description": "The announcement explains how organizers planned to run a week of online conference sessions.",
      "profiles": [
        "United States Pirate Party"
      ]
    },
    {
      "id": "REF_295",
      "title": "Pirate National Committee meeting report",
      "publisher": "United States Pirate Party",
      "kind": "Party history research",
      "url": "https://uspirates.org/icymi-updates-from-the-7-12-meeting/",
      "description": "The committee describes a change in its election rules and reports on outreach by state groups.",
      "profiles": [
        "United States Pirate Party"
      ]
    },
    {
      "id": "REF_296",
      "title": "PirateCon 2016",
      "publisher": "Massachusetts Pirate Party",
      "kind": "Party history research",
      "url": "https://masspirates.org/blog/conference/2016-conference/",
      "description": "Conference recordings and speaker biographies place legislative candidate Aaron James among the participants.",
      "profiles": [
        "United States Pirate Party"
      ]
    },
    {
      "id": "REF_297",
      "title": "Preparing for the 2019 electronic primary",
      "publisher": "U.S. Transhumanist Party",
      "kind": "Party history research",
      "url": "https://transhumanist-party.org/2019/06/10/update-regarding-candidates/",
      "description": "Organizers describe plans for candidate debates and online voting.",
      "profiles": [
        "U S Transhumanist Party"
      ]
    },
    {
      "id": "REF_298",
      "title": "The 2019 primary announcement at RAADfest",
      "publisher": "U.S. Transhumanist Party",
      "kind": "Party history research",
      "url": "https://transhumanist-party.org/2019/10/13/raad-fest-ben-zion-announcement/",
      "description": "The party’s announcement includes Johannon Ben Zion’s acceptance speech.",
      "profiles": [
        "U S Transhumanist Party"
      ]
    },
    {
      "id": "REF_299",
      "title": "Electronic presidential primary results, 2023",
      "publisher": "U.S. Transhumanist Party",
      "kind": "Party history research",
      "url": "https://transhumanist-party.org/wp-content/uploads/2023/05/USTP_2023_Presidential_Primary_Vote_Results.pdf#page=1",
      "description": "The report shows how Tom Ross secured a majority in the first round of the internal vote.",
      "profiles": [
        "U S Transhumanist Party"
      ]
    },
    {
      "id": "REF_300",
      "title": "Party affiliations in the 1892 legislature",
      "publisher": "Office of the Historian, U.S. Department of State",
      "kind": "Party history research",
      "url": "https://history.state.gov/historicaldocuments/frus1894app2/d382",
      "description": "E. C. Macfarlane lists legislators by party and gives the vote on both ballots for secretary of the House.",
      "profiles": [
        "Reform National Reform and National Liberal parties in the Hawaiian Kingdom"
      ]
    },
    {
      "id": "REF_301",
      "title": "Robert Wilcox and the Liberals on Oʻahu",
      "publisher": "Office of the Historian, U.S. Department of State",
      "kind": "Party history research",
      "url": "https://history.state.gov/historicaldocuments/frus1894app2/d311",
      "description": "This account describes Liberal strength among the representatives elected on Oʻahu in 1892.",
      "profiles": [
        "Reform National Reform and National Liberal parties in the Hawaiian Kingdom"
      ]
    },
    {
      "id": "REF_302",
      "title": "Coalitions in the 1892 legislative session",
      "publisher": "Office of the Historian, U.S. Department of State",
      "kind": "Party history research",
      "url": "https://history.state.gov/historicaldocuments/frus1894app2/d344",
      "description": "An account sent to investigators describes how National Reform and Liberal members combined their votes in a divided chamber.",
      "profiles": [
        "Reform National Reform and National Liberal parties in the Hawaiian Kingdom"
      ]
    },
    {
      "id": "REF_303",
      "title": "David Kalauokalani, part 1",
      "publisher": "University of Hawaiʻi at Mānoa",
      "kind": "Party history research",
      "url": "https://manoa.hawaii.edu/punawaiola/2018/09/24/kepakemapa-24-d-kalauokalani-mahele-1/",
      "description": "The account links opposition to annexation with the 1900 organization of an independent Hawaiian party.",
      "profiles": [
        "Hawaiian Independent Home Rule Party"
      ]
    },
    {
      "id": "REF_304",
      "title": "Ka Make ʻAna o R.W. Wilikoki",
      "publisher": "University of Hawaiʻi at Mānoa",
      "kind": "Party history research",
      "url": "https://manoa.hawaii.edu/punawaiola/2018/10/23/%CA%BBokatoba-23-ka-make-%CA%BBana-o-r-w-wilikoki/",
      "description": "An account of Wilcox’s death looks back on his career in the kingdom and as a territorial delegate.",
      "profiles": [
        "Hawaiian Independent Home Rule Party"
      ]
    },
    {
      "id": "REF_305",
      "title": "The Hawaiian Star, October 24, 1903",
      "publisher": "Library of Congress",
      "kind": "Party history research",
      "url": "https://www.loc.gov/resource/sn82015415/1903-10-24/ed-1/?sp=1&st=text",
      "description": "The Honolulu newspaper reports the search for a replacement for Wilcox in the race for sheriff of Oʻahu.",
      "profiles": [
        "Hawaiian Independent Home Rule Party"
      ]
    },
    {
      "id": "REF_306",
      "title": "Román Baldorioty de Castro",
      "publisher": "Library of Congress",
      "kind": "Party history research",
      "url": "https://guides.loc.gov/world-of-1898/roman-baldorioty-castro",
      "description": "The research guide describes how a weekly newspaper in Ponce helped circulate Baldorioty’s proposals for autonomy.",
      "profiles": [
        "Puerto Rican Autonomist Party and its divided successors"
      ]
    },
    {
      "id": "REF_307",
      "title": "Román Baldorioty de Castro and the Plan de Ponce",
      "publisher": "EnciclopediaPR",
      "kind": "Party history research",
      "url": "https://enciclopediapr.org/content/roman-baldorioty-de-castro/",
      "description": "The biography explains the Canadian precedent behind the autonomy plan he drafted in 1886.",
      "profiles": [
        "Puerto Rican Autonomist Party and its divided successors"
      ]
    },
    {
      "id": "REF_308",
      "title": "La Guerra Hispanoamericana en Puerto Rico y sus antecedentes",
      "publisher": "Rutgers Puerto Rico Archival Collaboration",
      "kind": "Party history research",
      "url": "https://prac.rutgers.edu/la-guerra-hispanoameriana-en-puerto-rico-y-sus-antecedentes/",
      "description": "The essay examines disagreements among reformers at the Ponce assembly that gave rise to the autonomist movement.",
      "profiles": [
        "Puerto Rican Autonomist Party and its divided successors"
      ]
    },
    {
      "id": "REF_309",
      "title": "Fundamentos y dinámicas del desarrollo constitucional de Puerto Rico",
      "publisher": "Pontificia Universidad Católica de Puerto Rico",
      "kind": "Party history research",
      "url": "https://publicaciones.pucpr.edu/version_digital/la_convocatoria_deunasemilla/files/assets/common/downloads/files/La%20convocatoria%20de%20una%20semilla.pdf#page=71",
      "description": "The constitutional history follows José Celso Barbosa’s changing political alliances across the transfer of sovereignty.",
      "profiles": [
        "Puerto Rican Federal and Republican parties"
      ]
    },
    {
      "id": "REF_310",
      "title": "Boletín de la Academia Puertorriqueña de la Historia, 1983",
      "publisher": "Academia Puertorriqueña de la Historia",
      "kind": "Party history research",
      "url": "https://academiaprhistoria.org/wp-content/uploads/2019/11/1983-07-01.pdf#page=131",
      "description": "The account traces the Spanish-era split that put later Federal and Republican leaders in opposing camps.",
      "profiles": [
        "Puerto Rican Federal and Republican parties"
      ]
    },
    {
      "id": "REF_311",
      "title": "Antonio R. Barceló Martínez",
      "publisher": "Senado de Puerto Rico",
      "kind": "Party history research",
      "url": "https://senado.pr.gov/biografias/antonio-r-barcelo-martinez-s",
      "description": "The Senate traces Barceló’s leadership of the Union Party and the electoral agreement he negotiated in 1924.",
      "profiles": [
        "Union Party of Puerto Rico Alliance and Liberal successors"
      ]
    },
    {
      "id": "REF_312",
      "title": "Senado de Puerto Rico, ensayos de historia institucional",
      "publisher": "Rutgers University",
      "kind": "Party history research",
      "url": "https://clas.rutgers.edu/files/180/Digitized-Books-and-Publications/767/Senado-de-Puerto-Rico-Ensayos-de-Historia-Institucional-1992.pdf?preview=1#page=183",
      "description": "These essays place the Liberal Party’s founding assembly in the aftermath of the Alliance’s collapse.",
      "profiles": [
        "Union Party of Puerto Rico Alliance and Liberal successors"
      ]
    },
    {
      "id": "REF_313",
      "title": "José de Diego Martínez",
      "publisher": "EnciclopediaPR",
      "kind": "Party history research",
      "url": "https://enciclopediapr.org/content/jose-de-diego-martinez/",
      "description": "The biography follows the Union cofounder from his early autonomist organizing in Arecibo to legislative leadership.",
      "profiles": [
        "Union Party of Puerto Rico Alliance and Liberal successors"
      ]
    },
    {
      "id": "REF_314",
      "title": "Apuntes para la historia del movimiento sindical de Puerto Rico",
      "publisher": "Universidad de Puerto Rico",
      "kind": "Party history research",
      "url": "https://revistas.upr.edu/index.php/rcs/article/download/10078/8412#page=17",
      "description": "This labor history examines the 1915 convention at which the Federación Libre took up party organization.",
      "profiles": [
        "Puerto Rican Socialist Party of 1915 and Republican Socialist coalitions"
      ]
    },
    {
      "id": "REF_315",
      "title": "Luchas obreras y sindicalización en Puerto Rico",
      "publisher": "EnciclopediaPR",
      "kind": "Party history research",
      "url": "https://enciclopediapr.org/content/luchas-obreras-y-sindicalizacion-en-puerto-rico/",
      "description": "The essay links the founding of the Socialists to organizing among sugar, tobacco and dock workers.",
      "profiles": [
        "Puerto Rican Socialist Party of 1915 and Republican Socialist coalitions"
      ]
    },
    {
      "id": "REF_316",
      "title": "Santiago Iglesias in Hispanic Americans in Congress",
      "publisher": "U.S. House of Representatives",
      "kind": "Party history research",
      "url": "https://www.govinfo.gov/content/pkg/GPO-CDOC-108hdoc225/pdf/GPO-CDOC-108hdoc225.pdf#page=311",
      "description": "The congressional biography details Iglesias’s work with Samuel Gompers to organize Puerto Rican workers.",
      "profiles": [
        "Puerto Rican Socialist Party of 1915 and Republican Socialist coalitions"
      ]
    },
    {
      "id": "REF_317",
      "title": "Casa de la Masacre de Ponce",
      "publisher": "EnciclopediaPR",
      "kind": "Party history research",
      "url": "https://enciclopediapr.org/content/ponce-casa-de-la-masacre-de-ponce/",
      "description": "The history of the building places the events of Palm Sunday 1937 on the streets of Ponce.",
      "profiles": [
        "Nationalist Party of Puerto Rico"
      ]
    },
    {
      "id": "REF_318",
      "title": "La Masacre de Ponce",
      "publisher": "EnciclopediaPR",
      "kind": "Party history research",
      "url": "https://enciclopediapr.org/content/la-masacre-de-ponce/",
      "description": "This chronology follows the Nationalists’ preparations for the march and the police action on March 21, 1937.",
      "profiles": [
        "Nationalist Party of Puerto Rico"
      ]
    },
    {
      "id": "REF_319",
      "title": "Insurrección Nacionalista de 1950",
      "publisher": "EnciclopediaPR",
      "kind": "Party history research",
      "url": "https://enciclopediapr.org/content/insurreccion-nacionalista-1950/",
      "description": "The account describes Albizu Campos’s return from exile and the circumstances of the October uprising.",
      "profiles": [
        "Nationalist Party of Puerto Rico"
      ]
    },
    {
      "id": "REF_320",
      "title": "Overview of the relationship between the United States and Puerto Rico",
      "publisher": "President’s Task Force on Puerto Rico’s Status",
      "kind": "Party history research",
      "url": "https://obamawhitehouse.archives.gov/sites/default/files/uploads/Puerto_Rico_Task_Force_Report.pdf#page=25",
      "description": "The task force places the first popular election of a governor alongside congressional action on Puerto Rico’s constitution.",
      "profiles": [
        "Popular Democratic Party of Puerto Rico PPD"
      ]
    },
    {
      "id": "REF_321",
      "title": "The establishment of the Commonwealth of Puerto Rico",
      "publisher": "Office of the Historian, U.S. Department of State",
      "kind": "Party history research",
      "url": "https://history.state.gov/historicaldocuments/frus1952-54v03/d902",
      "description": "The diplomatic record describes final ratification and the governor’s proclamation of July 25, 1952.",
      "profiles": [
        "Popular Democratic Party of Puerto Rico PPD"
      ]
    },
    {
      "id": "REF_322",
      "title": "The Commonwealth of Puerto Rico and its government",
      "publisher": "Library of Congress",
      "kind": "Party history research",
      "url": "https://blogs.loc.gov/law/2022/11/the-commonwealth-of-puerto-rico-and-its-government-structure/?loclr=bloglaw",
      "description": "The Law Library explains how the constitutional convention’s work reached Congress and what changes Congress required.",
      "profiles": [
        "Popular Democratic Party of Puerto Rico PPD"
      ]
    },
    {
      "id": "REF_323",
      "title": "Governor Luis A. Ferré",
      "publisher": "National Governors Association",
      "kind": "Party history research",
      "url": "https://www.nga.org/governor/luis-a-ferre/",
      "description": "The account follows Ferré’s decision to campaign for statehood in the 1967 plebiscite.",
      "profiles": [
        "New Progressive Party of Puerto Rico PNP"
      ]
    },
    {
      "id": "REF_324",
      "title": "Luis A. Ferré Aguayo",
      "publisher": "Senado de Puerto Rico",
      "kind": "Party history research",
      "url": "https://www.senado.pr.gov/biografias/luis-a-ferre-aguayo",
      "description": "The Senate places Ferré’s governorship in a much longer career that included an unsuccessful 1948 bid for resident commissioner.",
      "profiles": [
        "New Progressive Party of Puerto Rico PNP"
      ]
    },
    {
      "id": "REF_325",
      "title": "Carlos A. Romero Barceló",
      "publisher": "Senado de Puerto Rico",
      "kind": "Party history research",
      "url": "https://senado.pr.gov/biografias/carlos-romero",
      "description": "The biography describes Romero Barceló’s decision to join Ferré when the established statehood party boycotted the plebiscite.",
      "profiles": [
        "New Progressive Party of Puerto Rico PNP"
      ]
    },
    {
      "id": "REF_326",
      "title": "María de Lourdes Santiago Negrón",
      "publisher": "Senado de Puerto Rico",
      "kind": "Party history research",
      "url": "https://senado.pr.gov/biografias/maria-de-lourdes-santiago-negron",
      "description": "This biographical record traces the PIP senator’s legal training and career in the legislature.",
      "profiles": [
        "Puerto Rican Independence Party PIP"
      ]
    },
    {
      "id": "REF_327",
      "title": "Rubén Berríos Martínez",
      "publisher": "Senado de Puerto Rico",
      "kind": "Party history research",
      "url": "https://senado.pr.gov/biografias/ruben-berrios-martinez",
      "description": "The Senate records Berríos’s first election in 1972 and his role as the party’s floor leader.",
      "profiles": [
        "Puerto Rican Independence Party PIP"
      ]
    },
    {
      "id": "REF_328",
      "title": "Juan M. Dalmau Ramírez",
      "publisher": "Senado de Puerto Rico",
      "kind": "Party history research",
      "url": "https://senado.pr.gov/biografias/juan-m-dalmau-ramirez",
      "description": "The biography describes Dalmau’s work in the party organization before his 2024 gubernatorial campaign.",
      "profiles": [
        "Puerto Rican Independence Party PIP"
      ]
    },
    {
      "id": "REF_329",
      "title": "La conciencia de archivo de Juan Mari Brás",
      "publisher": "Rutgers Puerto Rico Archival Collaboration",
      "kind": "Party history research",
      "url": "https://prac.rutgers.edu/la-conciencia-de-archivo-de-juan-mari-bras/",
      "description": "An archival essay explores how Mari Brás documented the independence movement and its turn toward the PSP.",
      "profiles": [
        "Puerto Rican Socialist Party PSP 1971 organization"
      ]
    },
    {
      "id": "REF_330",
      "title": "Revolution Around the Corner",
      "publisher": "Temple University Press",
      "kind": "Party history research",
      "url": "https://tupress.temple.edu/books/revolution-around-the-corner",
      "description": "This oral history brings together firsthand accounts of organizing in Puerto Rican communities on the U.S. mainland.",
      "profiles": [
        "Puerto Rican Socialist Party PSP 1971 organization"
      ]
    },
    {
      "id": "REF_331",
      "title": "FBI reports on Juan Mari Brás, 1973",
      "publisher": "Juan Mari Brás archive",
      "kind": "Party history research",
      "url": "https://juanmaribras.org/images/carpetas/jmb67-71/1_l_73_-_12_l_73.pdf#page=17",
      "description": "These files reveal what federal agents recorded about Mari Brás and distinguish their surveillance reports from the movement’s own accounts.",
      "profiles": [
        "Puerto Rican Socialist Party PSP 1971 organization"
      ]
    },
    {
      "id": "REF_332",
      "title": "Joanne M. Rodríguez Veve",
      "publisher": "Senado de Puerto Rico",
      "kind": "Party history research",
      "url": "https://senado.pr.gov/biografias/joanne-rodriguez-veve",
      "description": "Project Dignity’s Senate spokesperson outlines the legal training and social views she brought to the chamber.",
      "profiles": [
        "Citizens Victory Movement MVC Project Dignity and the politics of alliance"
      ]
    },
    {
      "id": "REF_333",
      "title": "Informe estadístico de las elecciones generales de 2020",
      "publisher": "Comisión Estatal de Elecciones de Puerto Rico",
      "kind": "Party history research",
      "url": "https://ww2.ceepur.org/sites/ComisionEE/es-pr/Documents/Informe-estadistico-EG2020.pdf#page=295",
      "description": "The governor tables allow a direct comparison of MVC and Project Dignity in their first general election.",
      "profiles": [
        "Citizens Victory Movement MVC Project Dignity and the politics of alliance"
      ]
    },
    {
      "id": "REF_334",
      "title": "¿Cómo llegaron a existir cinco partidos?",
      "publisher": "Microjuris Puerto Rico",
      "kind": "Party history research",
      "url": "https://aldia.microjuris.com/2020/10/28/como-llegaron-a-existir-cinco-partidos/",
      "description": "The article compares the new organizations on the 2020 ballot with the choices Puerto Rican voters had in 2016.",
      "profiles": [
        "Citizens Victory Movement MVC Project Dignity and the politics of alliance"
      ]
    },
    {
      "id": "REF_335",
      "title": "Guam Legislature",
      "publisher": "Guampedia",
      "kind": "Party history research",
      "url": "https://www.guampedia.com/guam-legislature/",
      "description": "This history identifies the Popular senators’ break over the choice of speaker that helped produce a second party.",
      "profiles": [
        "Guam Commercial and Popular parties to the Democratic Party"
      ]
    },
    {
      "id": "REF_336",
      "title": "Carlos Pangelinan Taitano",
      "publisher": "Guampedia",
      "kind": "Party history research",
      "url": "https://www.guampedia.com/carlos-pangelinan-taitano/",
      "description": "The biography follows Taitano’s work for the Organic Act and his role in local party competition.",
      "profiles": [
        "Guam Commercial and Popular parties to the Democratic Party"
      ]
    },
    {
      "id": "REF_337",
      "title": "Guam Congressional Representation Act of 1972",
      "publisher": "Guampedia",
      "kind": "Party history research",
      "url": "https://www.guampedia.com/guam-congressional-representation/",
      "description": "The account traces the campaign for representation that brought Antonio Won Pat into the U.S. House.",
      "profiles": [
        "Guam Commercial and Popular parties to the Democratic Party"
      ]
    },
    {
      "id": "REF_338",
      "title": "Governor Paul M. Calvo",
      "publisher": "Guampedia",
      "kind": "Party history research",
      "url": "https://www.guampedia.com/governor-paul-calvo/",
      "description": "The biography follows a Territorial politician from the legislature to the Republican governorship.",
      "profiles": [
        "Territorial Party of Guam and Republican Party of Guam"
      ]
    },
    {
      "id": "REF_339",
      "title": "Governor Carlos Camacho",
      "publisher": "Guampedia",
      "kind": "Party history research",
      "url": "https://www.guampedia.com/governor-carlos-camacho/",
      "description": "This account identifies Camacho’s fellow Territorial organizers and the roles they played in forming the Republican Party.",
      "profiles": [
        "Territorial Party of Guam and Republican Party of Guam"
      ]
    },
    {
      "id": "REF_340",
      "title": "U.S. Virgin Islands, constitutional and political developments",
      "publisher": "United Nations Special Committee on Decolonization",
      "kind": "Party history research",
      "url": "https://digitallibrary.un.org/record/704813/files/A_31_23_Rev-1%5EVol-IV%5E-EN.pdf#page=218",
      "description": "The report records the three parties contesting the 1974 race and the King–Luis victory in the November runoff.",
      "profiles": [
        "Independent Citizens Movement of the U S Virgin Islands"
      ]
    },
    {
      "id": "REF_341",
      "title": "Governor Juan Francisco Luis",
      "publisher": "National Governors Association",
      "kind": "Party history research",
      "url": "https://www.nga.org/governor/juan-francisco-luis/",
      "description": "The biography follows King’s running mate from the territorial Senate to the lieutenant governorship and succession to the governorship.",
      "profiles": [
        "Independent Citizens Movement of the U S Virgin Islands"
      ]
    },
    {
      "id": "REF_342",
      "title": "St. Croix voter participation by party, 2024",
      "publisher": "Election System of the Virgin Islands",
      "kind": "Party history research",
      "url": "https://vivote.gov/wp-content/uploads/2026/03/STX-2024-General-Election-Percentage-Voted-Statistics.pdf#page=4",
      "description": "The tables separate registered ICM voters from other party affiliates in the St. Croix district.",
      "profiles": [
        "Independent Citizens Movement of the U S Virgin Islands"
      ]
    },
    {
      "id": "REF_343",
      "title": "2005 election results",
      "publisher": "Commonwealth Election Commission, Northern Mariana Islands",
      "kind": "Party history research",
      "url": "https://www.votecnmi.gov.mp/downloads/2005eresults.pdf#page=1",
      "description": "The figures show how the Covenant ticket of Benigno Fitial and Timothy Villagomez performed across election districts.",
      "profiles": [
        "Northern Mariana Islands Covenant Party local parties and national affiliation"
      ]
    },
    {
      "id": "REF_344",
      "title": "2007 election results",
      "publisher": "Commonwealth Election Commission, Northern Mariana Islands",
      "kind": "Party history research",
      "url": "https://www.votecnmi.gov.mp/election-results/2007-election-results.php",
      "description": "The legislative returns identify Covenant candidates outside the governor’s race.",
      "profiles": [
        "Northern Mariana Islands Covenant Party local parties and national affiliation"
      ]
    },
    {
      "id": "REF_345",
      "title": "Gubernatorial runoff procedures, 2009",
      "publisher": "Northern Marianas Commonwealth Legislature",
      "kind": "Party history research",
      "url": "https://cnmileg.net/documents/laws/public/16/PL16-43.pdf#page=1",
      "description": "The bill and executive correspondence document the rules adopted ahead of the commonwealth’s first gubernatorial runoff.",
      "profiles": [
        "Northern Mariana Islands Covenant Party local parties and national affiliation"
      ]
    },
    {
      "id": "REF_346",
      "title": "2024 delegate selection plan",
      "publisher": "Democratic Party of American Samoa",
      "kind": "Party history research",
      "url": "https://asdems.com/wp-content/uploads/2023/04/DRAFT-American-Samoa-2024-Delegate-Selection-Plan.pdf#page=12",
      "description": "The plan explains how the territorial party selected convention delegates and apportioned places in its delegation.",
      "profiles": [
        "American Samoa party organizations within a nonpartisan electoral setting"
      ]
    },
    {
      "id": "REF_347",
      "title": "American Samoa Republican caucus results, 2024",
      "publisher": "ABC News",
      "kind": "Party history research",
      "url": "https://abcnews.com/Politics/american-samoa-2024-republican-caucus-results/story?id=107936620",
      "description": "The report gives the outcome of the Republican presidential nominating contest in the territory.",
      "profiles": [
        "American Samoa party organizations within a nonpartisan electoral setting"
      ]
    },
    {
      "id": "REF_348",
      "title": "Local Republicans cast all nine votes for Trump",
      "publisher": "Talanei",
      "kind": "Party history research",
      "url": "https://www.talanei.com/2024/07/15/local-republicans-cast-all-9-votes-for-trump-at-rnc/",
      "description": "The July dispatch follows the territorial delegation to the Republican National Convention in Milwaukee.",
      "profiles": [
        "American Samoa party organizations within a nonpartisan electoral setting"
      ]
    },
    {
      "id": "REF_349",
      "title": "Anti-Federalists",
      "publisher": "First Amendment Encyclopedia, Middle Tennessee State University",
      "kind": "Party history research",
      "url": "https://firstamendment.mtsu.edu/article/anti-federalists/",
      "description": "The entry names dissenting delegates and describes their objections to federal power.",
      "profiles": [
        "Anti-Federalists and the ratification debates"
      ]
    },
    {
      "id": "REF_350",
      "title": "Brutus, Essay No. 1, 1787",
      "publisher": "National Constitution Center",
      "kind": "Party history research",
      "url": "https://constitutioncenter.org/the-constitution/historic-document-library/detail/brutus-essay-no-1",
      "description": "Read the argument that distance between voters and representatives could undermine a republic.",
      "profiles": [
        "Anti-Federalists and the ratification debates"
      ]
    },
    {
      "id": "REF_351",
      "title": "Ratification of the Constitution",
      "publisher": "National Constitution Center",
      "kind": "Party history research",
      "url": "https://constitutioncenter.org/education/classroom-resource-library/classroom/4.5-info-brief-ratification-timeline",
      "description": "Follow the negotiations with Samuel Adams and John Hancock in Massachusetts.",
      "profiles": [
        "Anti-Federalists and the ratification debates"
      ]
    },
    {
      "id": "REF_352",
      "title": "Constitution of the United States, a history",
      "publisher": "National Archives",
      "kind": "Party history research",
      "url": "https://www.archives.gov/founding-docs/more-perfect-union",
      "description": "The ratification narrative records the narrow Massachusetts vote.",
      "profiles": [
        "Anti-Federalists and the ratification debates"
      ]
    },
    {
      "id": "REF_353",
      "title": "Rhode Island in the Senate",
      "publisher": "U.S. Senate",
      "kind": "Party history research",
      "url": "https://www.senate.gov/states/RI/timeline.htm",
      "description": "The timeline records the final state convention’s two-vote margin.",
      "profiles": [
        "Anti-Federalists and the ratification debates"
      ]
    },
    {
      "id": "REF_354",
      "title": "How the Bill of Rights came about",
      "publisher": "National Archives",
      "kind": "Party history research",
      "url": "https://www.archives.gov/founding-docs/bill-of-rights/how-did-it-happen",
      "description": "Trace the twelve amendments that Congress proposed and the ten the states ratified in 1791.",
      "profiles": [
        "Anti-Federalists and the ratification debates"
      ]
    },
    {
      "id": "REF_355",
      "title": "The People’s Constitution",
      "publisher": "Providence College, Dorr Rebellion Project",
      "kind": "Party history research",
      "url": "https://library.providence.edu/dorr/constitutions/the-peoples-constitution/",
      "description": "The account identifies the contested racial clause and the terms of the reformers’ referendum.",
      "profiles": [
        "Rhode Island People’s Party and the Dorr movement"
      ]
    },
    {
      "id": "REF_356",
      "title": "Thomas Wilson Dorr papers",
      "publisher": "Brown University Library",
      "kind": "Party history research",
      "url": "https://www.riamco.org/render?eadid=US-RPB-msdorr&view=all",
      "description": "This finding aid describes letters and drafts documenting the rival governments and the suffrage campaign.",
      "profiles": [
        "Rhode Island People’s Party and the Dorr movement"
      ]
    },
    {
      "id": "REF_357",
      "title": "Dorr Rebellion Room",
      "publisher": "Pettingill-Mason House, Chepachet",
      "kind": "Party history research",
      "url": "https://dorrrebellion.org/",
      "description": "The local exhibit identifies the People’s Party and the retreat at Chepachet.",
      "profiles": [
        "Rhode Island People’s Party and the Dorr movement"
      ]
    },
    {
      "id": "REF_358",
      "title": "Abolition and Anti-Abolition in Newport, 1835–1866",
      "publisher": "Newport Historical Society",
      "kind": "Party history research",
      "url": "https://newporthistory.org/abolition-and-anti-abolition-in-newport-1835-1866/",
      "description": "The account traces Black political organizing during the suffrage crisis and Dorr’s inauguration.",
      "profiles": [
        "Rhode Island People’s Party and the Dorr movement"
      ]
    },
    {
      "id": "REF_359",
      "title": "The Law and Order Constitution",
      "publisher": "Providence College, Dorr Rebellion Project",
      "kind": "Party history research",
      "url": "https://library.providence.edu/dorr/constitutions/the-law-order-constitution/",
      "description": "Compare the voting rights of landowners, registered voters and naturalized citizens.",
      "profiles": [
        "Rhode Island People’s Party and the Dorr movement"
      ]
    },
    {
      "id": "REF_360",
      "title": "Corey M. Brooks, Liberty Power",
      "publisher": "University of Chicago Press, BiblioVault",
      "kind": "Party history research",
      "url": "https://www.bibliovault.org/BV.landing.epl?ISBN=9780226307312",
      "description": "Chapter summaries follow the antislavery appeal of 1854 and the struggle to assemble a House majority.",
      "profiles": [
        "Anti-Nebraska coalitions of 1854"
      ]
    },
    {
      "id": "REF_361",
      "title": "Notice that Abraham Lincoln declines to serve in the General Assembly",
      "publisher": "Illinois State Archives",
      "kind": "Party history research",
      "url": "https://www.ilsos.gov/departments/archives/online-exhibits/100-documents/1854-lincoln-declines-ga.html",
      "description": "This 1854 notice and its accompanying history explain Lincoln’s bid for a Senate seat.",
      "profiles": [
        "Anti-Nebraska coalitions of 1854"
      ]
    },
    {
      "id": "REF_362",
      "title": "Illinois Supreme Court history, Lyman Trumbull",
      "publisher": "Illinois Courts",
      "kind": "Party history research",
      "url": "https://www.illinoiscourts.gov/News/1564/Illinois-Supreme-Court-history-Lyman-Trumbull/news-detail/",
      "description": "Trumbull’s biography records his Anti-Nebraska election to the House and his unexpected move to the Senate.",
      "profiles": [
        "Anti-Nebraska coalitions of 1854"
      ]
    },
    {
      "id": "REF_363",
      "title": "The Speaker Inquisition of 1856",
      "publisher": "U.S. House of Representatives",
      "kind": "Party history research",
      "url": "https://history.house.gov/Blog/2015/October/10-23-Inquisition/",
      "description": "Follow the questions put to the candidates for Speaker and the final change in voting rules.",
      "profiles": [
        "Anti-Nebraska coalitions of 1854"
      ]
    },
    {
      "id": "REF_364",
      "title": "National Labor Reform Party",
      "publisher": "SAGE Encyclopedia of U.S. Campaigns, Elections, and Electoral Behavior",
      "kind": "Party history research",
      "url": "https://sk.sagepub.com/ency/edvol/embed/campaigns/chpt/national-labor-reform-party",
      "description": "The entry traces the debate inside the National Labor Union and the demands adopted at Columbus.",
      "profiles": [
        "National Labor Reform Party"
      ]
    },
    {
      "id": "REF_365",
      "title": "News from the Labor Reform convention, March 7, 1872",
      "publisher": "Beaufort Republican via University of South Carolina Libraries",
      "kind": "Party history research",
      "url": "https://historicnewspapers.sc.edu/lccn/sn84026857/1872-03-07/ed-1/seq-2/",
      "description": "A South Carolina paper prints the news of the nomination and Davis’s reply.",
      "profiles": [
        "National Labor Reform Party"
      ]
    },
    {
      "id": "REF_366",
      "title": "Our Presidents and How We Make Them",
      "publisher": "Alexander K. McClure via RedLectern",
      "kind": "Party history research",
      "url": "https://redlectern.com/read/our-presidents-and-how-we-make-them",
      "description": "The chapter on 1872 recounts the withdrawals and the delegates’ later efforts to find a candidate.",
      "profiles": [
        "National Labor Reform Party"
      ]
    },
    {
      "id": "REF_367",
      "title": "Labor Reform, July 6, 1872",
      "publisher": "Oregon Republican via University of Oregon Libraries",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn93051636/1872-07-06/ed-1/seq-2/",
      "description": "An Oregon newspaper lists the nominees chosen in Ohio.",
      "profiles": [
        "National Labor Reform Party"
      ]
    },
    {
      "id": "REF_368",
      "title": "Delaware Straight-Out Truth Teller, Wilmington, 1872",
      "publisher": "Library of Congress",
      "kind": "Party history research",
      "url": "https://www.loc.gov/item/sn88053093/",
      "description": "The catalog history explains why a Wilmington paper appeared to challenge the Baltimore endorsement.",
      "profiles": [
        "Straight-Out Democrats of 1872"
      ]
    },
    {
      "id": "REF_369",
      "title": "The Louisville Convention, Anderson Intelligencer, September 19, 1872",
      "publisher": "University of South Carolina Libraries",
      "kind": "Party history research",
      "url": "https://historicnewspapers.sc.edu/lccn/sn84026965/1872-09-19/ed-1/seq-2/",
      "description": "A hostile contemporary editorial recounts the exchange between O’Conor and the nominating committee.",
      "profiles": [
        "Straight-Out Democrats of 1872"
      ]
    },
    {
      "id": "REF_370",
      "title": "Straight-Out Democratic platform of 1872",
      "publisher": "Wikisource, Conspectus of the History of Political Parties",
      "kind": "Party history research",
      "url": "https://en.wikisource.org/wiki/Conspectus_of_the_History_of_Political_Parties_and_the_Federal_Government/1872_Democratic_Party_%28Straight-Out%29_Platform",
      "description": "Read the Louisville resolutions on constitutional limits and the relative claims of labor and capital.",
      "profiles": [
        "Straight-Out Democrats of 1872"
      ]
    },
    {
      "id": "REF_371",
      "title": "American Politics, Non-Partisan, from the Beginning to Date",
      "publisher": "Project Gutenberg",
      "kind": "Party history research",
      "url": "https://www.gutenberg.org/cache/epub/71502/pg71502-images.html",
      "description": "The election account identifies the nominees and describes the votes they received despite the dispute.",
      "profiles": [
        "Straight-Out Democrats of 1872"
      ]
    },
    {
      "id": "REF_372",
      "title": "Farmer-Labor Party of 1920",
      "publisher": "Dictionary of American History via Encyclopedia.com",
      "kind": "Party history research",
      "url": "https://www.encyclopedia.com/history/dictionaries-thesauruses-pictures-and-press-releases/farmer-labor-party-1920",
      "description": "The account identifies the organizations, delegates and disagreements behind the national ticket.",
      "profiles": [
        "Farmer-Labor Party of the United States (1920)"
      ]
    },
    {
      "id": "REF_373",
      "title": "Report from the Chicago convention, July 15, 1920",
      "publisher": "Medford Mail Tribune via University of Oregon Libraries",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn97071090/1920-07-15/ed-1/seq-1/",
      "description": "The front page reports Christensen’s selection and summarizes the platform.",
      "profiles": [
        "Farmer-Labor Party of the United States (1920)"
      ]
    },
    {
      "id": "REF_374",
      "title": "Presidential election of 1920",
      "publisher": "Atlas of the Historical Geography of the United States, University of Richmond",
      "kind": "Party history research",
      "url": "https://dsl.richmond.edu/historicalatlas/112/b/",
      "description": "The map and accompanying notes place Christensen in the national field.",
      "profiles": [
        "Farmer-Labor Party of the United States (1920)"
      ]
    },
    {
      "id": "REF_375",
      "title": "Farmer-Labor Party platform, September 17, 1920",
      "publisher": "The Labor Journal via Library of Congress",
      "kind": "Party history research",
      "url": "https://tile.loc.gov/storage-services/service/ndnp/wa/batch_wa_american_ver02/data/sn88085620/00211107625/1920091701/0500.pdf#page=1",
      "description": "An Everett labor newspaper prints the state platform adopted at Yakima.",
      "profiles": [
        "Farmer-Labor Party of the United States (1920)"
      ]
    },
    {
      "id": "REF_376",
      "title": "Washington State historic votes by county",
      "publisher": "University of Washington",
      "kind": "Party history research",
      "url": "https://depts.washington.edu/labhist/maps-votes.shtml",
      "description": "The election project compares Farmer-Labor returns with other independent movements.",
      "profiles": [
        "Farmer-Labor Party of the United States (1920)"
      ]
    },
    {
      "id": "REF_377",
      "title": "Jaybird-Woodpecker War",
      "publisher": "Texas State Historical Association",
      "kind": "Party history research",
      "url": "https://www.tshaonline.org/handbook/entries/jaybird-woodpecker-war",
      "description": "Pauline Yelderman traces the violent struggle that preceded the association’s formation.",
      "profiles": [
        "Jaybird Democratic Association"
      ]
    },
    {
      "id": "REF_378",
      "title": "Terry v. Adams, 345 U.S. 461 (1953)",
      "publisher": "U.S. Supreme Court via Cornell Legal Information Institute",
      "kind": "Party history research",
      "url": "https://www.law.cornell.edu/supremecourt/text/345/461",
      "description": "The opinions describe the county’s three successive elections and the constitutional challenge to racial exclusion.",
      "profiles": [
        "Jaybird Democratic Association"
      ]
    },
    {
      "id": "REF_379",
      "title": "Fort Bend County history and Terry v. Adams",
      "publisher": "Fort Bend County, Precinct 2",
      "kind": "Party history research",
      "url": "https://www.fortbendcountytx.gov/sites/default/files/document-central/document-central/comm-pct-2-documents/precinct-newsletter/2015/February2015.pdf#page=3",
      "description": "The February 2015 newsletter recounts the lawsuit and the association’s later inactivity.",
      "profiles": [
        "Jaybird Democratic Association"
      ]
    },
    {
      "id": "REF_380",
      "title": "Thomas Kearns",
      "publisher": "Utah History Encyclopedia",
      "kind": "Party history research",
      "url": "https://historytogo.utah.gov/post/thomas-kearns-2/",
      "description": "The senator’s biography connects ownership of the Salt Lake Tribune to American Party victories in three city elections.",
      "profiles": [
        "American Party of Utah"
      ]
    },
    {
      "id": "REF_381",
      "title": "Cooperation, Conflict, and Compromise in Salt Lake City, 1890–1930",
      "publisher": "BYU Studies",
      "kind": "Party history research",
      "url": "https://byustudies.byu.edu/article/cooperation-conflict-and-compromise-women-men-and-the-environment-in-salt-lake-city-18901930",
      "description": "Thomas Alexander’s history follows municipal improvements and the civic coalition that supported commission government.",
      "profiles": [
        "American Party of Utah"
      ]
    },
    {
      "id": "REF_382",
      "title": "The Charter Committee at 100",
      "publisher": "WVXU, Cincinnati Public Radio",
      "kind": "Party history research",
      "url": "https://www.wvxu.org/politics/2024-06-27/100th-birthday-charter-committee-whats-next",
      "description": "A local retrospective follows the coalition from its founding through the fight over proportional representation.",
      "profiles": [
        "Charter Committee of Cincinnati"
      ]
    },
    {
      "id": "REF_383",
      "title": "The Cincinnati Post and municipal reform",
      "publisher": "Ohio History Journal",
      "kind": "Party history research",
      "url": "https://resources.ohiohistory.org/ohj/browse/displaypages.php?display%5B%5D=0079&display%5B%5D=231&display%5B%5D=242",
      "description": "A study of local press coverage documents the charter vote and the first council election.",
      "profiles": [
        "Charter Committee of Cincinnati"
      ]
    },
    {
      "id": "REF_384",
      "title": "The city of Cincinnati, 1925–1926",
      "publisher": "Cincinnati and Hamilton County Public Library",
      "kind": "Party history research",
      "url": "https://apps.cincinnatilibrary.org/citydirectory/WilliamsCincinnatiDirectory_1926-27_Pt01.pdf#page=11",
      "description": "The city directory explains the duties of the manager under the new charter.",
      "profiles": [
        "Charter Committee of Cincinnati"
      ]
    },
    {
      "id": "REF_385",
      "title": "Fiorello H. La Guardia mayoral records",
      "publisher": "New York City Municipal Archives",
      "kind": "Party history research",
      "url": "https://www.nyc.gov/assets/records/pdf/OM-FHL_REC0028_Finding%20Aid-MASTER.pdf",
      "description": "The biographical guide traces the mayoral elections and the reforms of the 1936 city charter.",
      "profiles": [
        "City Fusion Party of New York"
      ]
    },
    {
      "id": "REF_386",
      "title": "Albert S. Bard papers, Series V · City Fusion Party",
      "publisher": "New York Public Library",
      "kind": "Party history research",
      "url": "https://nyplorg-data-archives.s3.amazonaws.com/uploads/collection/pdf_finding_aid/bard.pdf#page=21",
      "description": "The inventory identifies party incorporation papers, campaign correspondence and the registration of the bell emblem.",
      "profiles": [
        "City Fusion Party of New York"
      ]
    },
    {
      "id": "REF_387",
      "title": "Judge Goldstein for mayor in 1945",
      "publisher": "American Jewish Historical Society",
      "kind": "Party history research",
      "url": "https://ajhs.org/judge-goldstein-for-mayor-the-new-york-city-election-of-1945/",
      "description": "Campaign materials show the people and organizations behind the Fusion slate in 1945.",
      "profiles": [
        "City Fusion Party of New York"
      ]
    },
    {
      "id": "REF_388",
      "title": "Democrats return to power in New York City, November 7, 1945",
      "publisher": "Medford Mail Tribune · University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn97071090/1945-11-07/ed-1/seq-1.pdf#page=1",
      "description": "The morning-after account reports the order of finish and the party alliances behind the candidates.",
      "profiles": [
        "City Fusion Party of New York"
      ]
    },
    {
      "id": "REF_389",
      "title": "The federation disbands, March 18, 1945",
      "publisher": "HistoryLink",
      "kind": "Party history research",
      "url": "https://historylink.org/File/2721",
      "description": "The account identifies the founding groups and the delegates who voted to dissolve the coalition.",
      "profiles": [
        "Washington Commonwealth Federation"
      ]
    },
    {
      "id": "REF_390",
      "title": "The Washington Commonwealth Federation’s 1936 electoral campaign",
      "publisher": "University of Washington",
      "kind": "Party history research",
      "url": "https://depts.washington.edu/depress/1936_campaign.shtml",
      "description": "Drew May reconstructs the slate and its policy proposals from contemporary party newspapers.",
      "profiles": [
        "Washington Commonwealth Federation"
      ]
    },
    {
      "id": "REF_391",
      "title": "Arguments on Initiative 119, 1936 voters’ pamphlet",
      "publisher": "Washington Secretary of State",
      "kind": "Party history research",
      "url": "https://www.sos.wa.gov/sites/default/files/2025-05/SL_voterspamphlet_1936.pdf#page=69",
      "description": "The proponents outline how four production districts would employ workers.",
      "profiles": [
        "Washington Commonwealth Federation"
      ]
    },
    {
      "id": "REF_392",
      "title": "The Japanese goods boycott, 1937–1938",
      "publisher": "University of Washington",
      "kind": "Party history research",
      "url": "https://depts.washington.edu/depress/washington_commonwealth_federation_japanese_boycott.shtml",
      "description": "Chris Kwon compares federation accounts with reporting in the Japanese-American Courier.",
      "profiles": [
        "Washington Commonwealth Federation"
      ]
    },
    {
      "id": "REF_393",
      "title": "Texas Regulars",
      "publisher": "Texas State Historical Association",
      "kind": "Party history research",
      "url": "https://www.tshaonline.org/handbook/entries/texas-regulars",
      "description": "The Handbook of Texas traces the convention fight, the campaign and its ties to the Dixiecrats.",
      "profiles": [
        "Texas Regulars"
      ]
    },
    {
      "id": "REF_394",
      "title": "A new political party born at Austin, October 9, 1944",
      "publisher": "The State Observer via the Portal to Texas History",
      "kind": "Party history research",
      "url": "https://texashistory.unt.edu/ark%3A/67531/metapth1503260/m1/2/",
      "description": "A hostile contemporary account casts the formation of the Regulars as a birth announcement.",
      "profiles": [
        "Texas Regulars"
      ]
    },
    {
      "id": "REF_395",
      "title": "History of the Aloha ʻĀina organizing effort",
      "publisher": "Kanaka Party of Hawaiʻi",
      "kind": "Party history research",
      "url": "https://www.kanakamovement.com/history",
      "description": "Former participants describe two unsuccessful petition drives and the eventual qualification of Aloha ʻĀina.",
      "profiles": [
        "Aloha ʻĀina Party of Hawaiʻi"
      ]
    },
    {
      "id": "REF_396",
      "title": "Native Hawaiian Activists Turn Into Candidates for the 2020 Elections",
      "publisher": "Honolulu Civil Beat",
      "kind": "Party history research",
      "url": "https://www.civilbeat.org/2020/06/native-hawaiian-activists-turn-into-candidates-for-the-2020-elections/",
      "description": "Interviews connect the Mauna Kea demonstrations to first-time legislative campaigns.",
      "profiles": [
        "Aloha ʻĀina Party of Hawaiʻi"
      ]
    },
    {
      "id": "REF_397",
      "title": "Aloha Aina Party Hopes to Gain Ground With Nontraditional Voters",
      "publisher": "Honolulu Civil Beat",
      "kind": "Party history research",
      "url": "https://www.civilbeat.org/2020/09/aloha-aina-party-hopes-to-gain-ground-with-nontraditional-voters/",
      "description": "Candidates describe how they reached voters during the pandemic.",
      "profiles": [
        "Aloha ʻĀina Party of Hawaiʻi"
      ]
    },
    {
      "id": "REF_398",
      "title": "2022 general election, Hawaiʻi County summary",
      "publisher": "Hawaiʻi Office of Elections",
      "kind": "Party history research",
      "url": "https://files.hawaii.gov/elections/files/results/2022/general/coh.pdf#page=1",
      "description": "The county tally lists Dan Decker on the Aloha Aina line in the U.S. Senate contest.",
      "profiles": [
        "Aloha ʻĀina Party of Hawaiʻi"
      ]
    },
    {
      "id": "REF_399",
      "title": "Political party status following the 2022 elections",
      "publisher": "Hawaiʻi Office of Elections",
      "kind": "Party history research",
      "url": "https://elections.hawaii.gov/wp-content/uploads/OE-23-103-Final.pdf#page=16",
      "description": "The state report identifies the parties that lost qualification and explains how to petition for ballot access.",
      "profiles": [
        "Aloha ʻĀina Party of Hawaiʻi"
      ]
    },
    {
      "id": "REF_400",
      "title": "Denis Kearney organizes the Workingmen’s Party, 1877",
      "publisher": "West Valley College",
      "kind": "Party history research",
      "url": "https://instruct.westvalley.edu/kelly/History20_on_campus/Online_Readings/Cross_Kearney.htm",
      "description": "The founding account reproduces the party’s demands on land, taxation, poverty and Chinese labor.",
      "profiles": [
        "Workingmen’s Party of California"
      ]
    },
    {
      "id": "REF_401",
      "title": "The Workingmen’s Party of California and South of Market",
      "publisher": "Sonoma State University",
      "kind": "Party history research",
      "url": "https://asc.sonoma.edu/sites/asc/files/west_approach_interpretive_vol_2_2009.pdf#page=100",
      "description": "Chapter nine examines how political historians used voter registers to reconstruct the party’s local following.",
      "profiles": [
        "Workingmen’s Party of California"
      ]
    },
    {
      "id": "REF_402",
      "title": "The Supreme Court of California and the convention of 1878",
      "publisher": "Supreme Court of California",
      "kind": "Party history research",
      "url": "https://supreme.courts.ca.gov/sites/default/files/supremecourt/default/2022-10/The_Supreme_Court_of_California_Booklet.pdf#page=20",
      "description": "The constitutional history traces the call for a convention and the changes voters approved in 1879.",
      "profiles": [
        "Workingmen’s Party of California"
      ]
    },
    {
      "id": "REF_403",
      "title": "The 1901 waterfront strike and the birth of Union Labor",
      "publisher": "University of California, Berkeley",
      "kind": "Party history research",
      "url": "https://digicoll.lib.berkeley.edu/record/71457/files/lb000217.pdf#page=10",
      "description": "A labor history recounts the lockout, strikebreaking and the turn toward city elections.",
      "profiles": [
        "Union Labor Party of San Francisco"
      ]
    },
    {
      "id": "REF_404",
      "title": "Eugene Schmitz chosen mayor of San Francisco, November 15, 1901",
      "publisher": "Pacific Commercial Advertiser · Library of Congress",
      "kind": "Party history research",
      "url": "https://tile.loc.gov/storage-services/service/ndnp/hihouml/batch_hihouml_edmund_ver02/data/sn85047084/00296024715/1901111501/0174.pdf#page=1",
      "description": "Contemporary returns identify the party of each new supervisor and the citywide winners.",
      "profiles": [
        "Union Labor Party of San Francisco"
      ]
    },
    {
      "id": "REF_405",
      "title": "Working People of California",
      "publisher": "University of California Press",
      "kind": "Party history research",
      "url": "https://publishing.cdlib.org/ucpressebooks/public/book/working-people-of-california.html",
      "description": "The study on pages 311–312 traces Union Labor’s victories in mayoral and supervisory elections.",
      "profiles": [
        "Union Labor Party of San Francisco"
      ]
    },
    {
      "id": "REF_406",
      "title": "Sheriff Tom Finn and San Francisco’s political machine",
      "publisher": "History of the San Francisco Sheriff’s Department",
      "kind": "Party history research",
      "url": "https://sfsohistory.com/eras/sheriff-tom-finn-the-citys-1-political-boss",
      "description": "The account follows Finn through Union Labor’s 1909 recovery and its defeat two years later.",
      "profiles": [
        "Union Labor Party of San Francisco"
      ]
    },
    {
      "id": "REF_407",
      "title": "People’s Party national convention records, 1972 and 1975",
      "publisher": "State Historical Society of Missouri",
      "kind": "Party history research",
      "url": "https://files.shsmo.org/manuscripts/saint-louis/S0063.pdf#page=3",
      "description": "The collection includes oral histories, convention literature and an account of both presidential campaigns.",
      "profiles": [
        "People’s Party of the 1970s"
      ]
    },
    {
      "id": "REF_408",
      "title": "People’s Party Spock button",
      "publisher": "University of Idaho Library",
      "kind": "Party history research",
      "url": "https://www.lib.uidaho.edu/digital/buttons/items/mg660_box2_4_0618.html",
      "description": "A campaign button shows how organizers paired Spock’s name with the party label.",
      "profiles": [
        "People’s Party of the 1970s"
      ]
    },
    {
      "id": "REF_409",
      "title": "Spock campaigns for the Wright ticket, October 11, 1976",
      "publisher": "The State News via Michigan State University",
      "kind": "Party history research",
      "url": "https://archive.lib.msu.edu/DMC/state_news/1976/state_news_19761011.pdf#page=9",
      "description": "A campus report records Spock’s explanation of the ticket’s economic proposals.",
      "profiles": [
        "People’s Party of the 1970s"
      ]
    },
    {
      "id": "REF_410",
      "title": "National States Rights Party",
      "publisher": "Encyclopedia of Arkansas",
      "kind": "Party history research",
      "url": "https://encyclopediaofarkansas.net/entries/national-states-rights-party-14311/",
      "description": "The entry compares conflicting accounts of the founding and documents the 1960 and 1964 Arkansas results.",
      "profiles": [
        "National States’ Rights Party"
      ]
    },
    {
      "id": "REF_411",
      "title": "National States Rights Party records",
      "publisher": "National Library of New Zealand",
      "kind": "Party history research",
      "url": "https://natlib.govt.nz/records/22554928",
      "description": "The catalog identifies the chairman and newspaper editor and describes the party’s opposition to civil rights.",
      "profiles": [
        "National States’ Rights Party"
      ]
    },
    {
      "id": "REF_412",
      "title": "Personal Newsletter, February 1964, page 2",
      "publisher": "Columbia University Libraries",
      "kind": "Party history research",
      "url": "https://exhibitions.library.columbia.edu/exhibits/show/group_research/item/2804",
      "description": "This digitized page preserves an example of the organization’s communications during the 1964 campaign year.",
      "profiles": [
        "National States’ Rights Party"
      ]
    },
    {
      "id": "REF_413",
      "title": "Faubus for President, 1960",
      "publisher": "University of Idaho Library, Political Buttons Collection",
      "kind": "Party history research",
      "url": "https://www.lib.uidaho.edu/digital/buttons/items/mg660_box1_7-0385.html",
      "description": "A surviving campaign button illustrates the party’s promotion of the Arkansas governor.",
      "profiles": [
        "National States’ Rights Party"
      ]
    },
    {
      "id": "REF_414",
      "title": "Arkansas governor rebukes publication over the Eichmann trial",
      "publisher": "Jewish Telegraphic Agency",
      "kind": "Party history research",
      "url": "https://www.jta.org/archive/arkansas-governor-rebukes-publication-for-terming-eichmann-trial-hoax",
      "description": "A contemporary report records Faubus’s public dispute with the party that had nominated him.",
      "profiles": [
        "National States’ Rights Party"
      ]
    },
    {
      "id": "REF_415",
      "title": "Terra Steinkuehler, The American Freedom Party",
      "publisher": "Center for Right-Wing Studies, University of California, Berkeley",
      "kind": "Party history research",
      "url": "https://escholarship.org/uc/item/7rp2p8dj.pdf#page=18",
      "description": "The historical background examines the National States’ Rights Party’s campaigns and its support for Wallace in 1968.",
      "profiles": [
        "National States’ Rights Party"
      ]
    },
    {
      "id": "REF_416",
      "title": "National Caucus of Labor Committees printed ephemera collection",
      "publisher": "Tamiment Library, New York University",
      "kind": "Party history research",
      "url": "https://findingaids.library.nyu.edu/tamwag/pe_038/all/",
      "description": "The archival guide explains how the caucus grew out of student politics and formed the U.S. Labor Party.",
      "profiles": [
        "U.S. Labor Party and the LaRouche campaign"
      ]
    },
    {
      "id": "REF_417",
      "title": "Washington voters’ pamphlet, November 5, 1974",
      "publisher": "Washington Secretary of State",
      "kind": "Party history research",
      "url": "https://www.sos.wa.gov/sites/default/files/2025-05/SL_voterspamphlet_1974_NW.pdf#page=19",
      "description": "The Senate candidate statements include Pat Ruckert’s account of the U.S. Labor program.",
      "profiles": [
        "U.S. Labor Party and the LaRouche campaign"
      ]
    },
    {
      "id": "REF_418",
      "title": "Presidential ballot access report, October 25, 1976",
      "publisher": "Gerald R. Ford Presidential Library",
      "kind": "Party history research",
      "url": "https://www.fordlibrarymuseum.gov/sites/default/files/pdf_documents/library/document/0205/167811603.pdf#page=6",
      "description": "A United Press International dispatch summarizes federal figures on minor candidates’ ballot access.",
      "profiles": [
        "U.S. Labor Party and the LaRouche campaign"
      ]
    },
    {
      "id": "REF_419",
      "title": "Connecticut Statement of Vote, November 2, 1976",
      "publisher": "Connecticut Secretary of the State",
      "kind": "Party history research",
      "url": "https://portal.ct.gov/-/media/sots/electionservices/statementofvote_pdfs/1976sovpdf.pdf?la=en#page=12",
      "description": "The official returns list LaRouche and Evans by name and break their vote down by congressional district.",
      "profiles": [
        "U.S. Labor Party and the LaRouche campaign"
      ]
    },
    {
      "id": "REF_420",
      "title": "Lyndon LaRouche’s Minnesota returns",
      "publisher": "Minnesota Historical Election Archive, University of Minnesota",
      "kind": "Party history research",
      "url": "https://mn.electionarchives.lib.umn.edu/candidate/lyndon-larouche/",
      "description": "The archive records the different labels under which LaRouche appeared on Minnesota ballots.",
      "profiles": [
        "U.S. Labor Party and the LaRouche campaign"
      ]
    },
    {
      "id": "REF_421",
      "title": "White House news summary, November 2, 1976",
      "publisher": "Gerald R. Ford Presidential Library",
      "kind": "Party history research",
      "url": "https://www.fordlibrarymuseum.gov/sites/default/files/pdf_documents/library/document/0205/167812780.pdf#page=8",
      "description": "The press summary preserves a report on LaRouche’s televised attack on Jimmy Carter.",
      "profiles": [
        "U.S. Labor Party and the LaRouche campaign"
      ]
    },
    {
      "id": "REF_422",
      "title": "Gelman v. Federal Election Commission, 1980",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/legal-resources/court-cases/gelman-v-fec-80-1646/",
      "description": "The case summary explains how Michigan’s Democratic primary returns affected LaRouche’s matching funds.",
      "profiles": [
        "U.S. Labor Party and the LaRouche campaign"
      ]
    },
    {
      "id": "REF_423",
      "title": "Better for America ends its ballot access petitioning",
      "publisher": "Ballot Access News",
      "kind": "Party history research",
      "url": "https://ballot-access.org/2016/08/22/better-for-america-ends-its-ballot-access-petitioning/",
      "description": "The August 22 report distinguishes the organization’s petitions from McMullin’s campaign.",
      "profiles": [
        "Better for America"
      ]
    },
    {
      "id": "REF_424",
      "title": "Better for America formally nominates Evan McMullin",
      "publisher": "Ballot Access News",
      "kind": "Party history research",
      "url": "https://ballot-access.org/2016/08/24/better-for-america-formally-nominates-evan-mcmullin-for-president/",
      "description": "The August 24 report identifies the ticket certified to Arkansas election officials.",
      "profiles": [
        "Better for America"
      ]
    },
    {
      "id": "REF_425",
      "title": "Better for America qualifies for party status in New Mexico",
      "publisher": "Ballot Access News",
      "kind": "Party history research",
      "url": "https://ballot-access.org/2016/09/08/better-for-america-qualifies-for-party-status-in-new-mexico/",
      "description": "The report gives the court docket and explains how the petition dispute ended.",
      "profiles": [
        "Better for America"
      ]
    },
    {
      "id": "REF_426",
      "title": "Arkansas certificate of ascertainment, 2016",
      "publisher": "National Archives",
      "kind": "Party history research",
      "url": "https://www.archives.gov/files/electoral-college/2016/ascertainment-arkansas.pdf#page=2",
      "description": "Arkansas lists its presidential tickets, their electors and their vote totals.",
      "profiles": [
        "Better for America"
      ]
    },
    {
      "id": "REF_427",
      "title": "Federal elections 2016, Utah results",
      "publisher": "Federal Election Commission",
      "kind": "Party history research",
      "url": "https://www.fec.gov/resources/cms-content/documents/federalelections2016.pdf#page=47",
      "description": "The state returns show McMullin’s vote total and the designation used in Utah.",
      "profiles": [
        "Better for America"
      ]
    },
    {
      "id": "REF_428",
      "title": "Lowell Palmer Weicker Jr., governor of Connecticut",
      "publisher": "Museum of Connecticut History",
      "kind": "Party history research",
      "url": "https://portal.ct.gov/museumofcthistory/knowledge-base/articles/resources/governor-biographies/lowell-weicker-jr",
      "description": "The state biography reconstructs the election and the negotiations behind the 1991 budget.",
      "profiles": [
        "A Connecticut Party"
      ]
    },
    {
      "id": "REF_429",
      "title": "General election for lieutenant governor, 1990",
      "publisher": "Connecticut Secretary of the State",
      "kind": "Party history research",
      "url": "https://electionhistory.ct.gov/contest/10649",
      "description": "The election database records Groark’s party designation and the opposing tickets.",
      "profiles": [
        "A Connecticut Party"
      ]
    },
    {
      "id": "REF_430",
      "title": "Past performance of minor and petitioning party candidates in Connecticut",
      "publisher": "Connecticut Office of Legislative Research",
      "kind": "Party history research",
      "url": "https://www.cga.ct.gov/2006/rpt/2006-R-0163.htm",
      "description": "Table 3 reports totals for Groark and Rowe in the 1994 race.",
      "profiles": [
        "A Connecticut Party"
      ]
    },
    {
      "id": "REF_431",
      "title": "Recognition of We the People, July 16, 2024",
      "publisher": "North Carolina State Board of Elections",
      "kind": "Party history research",
      "url": "https://www.ncsbe.gov/news/press-releases/2024/07/16/state-board-recognizes-we-people-official-nc-political-party",
      "description": "The board lists petition totals and the entire slate submitted by the party.",
      "profiles": [
        "We the People Party of North Carolina"
      ]
    },
    {
      "id": "REF_432",
      "title": "Kennedy asks a judge to halt the ballot process",
      "publisher": "WUNC",
      "kind": "Party history research",
      "url": "https://www.wunc.org/politics/2024-09-04/judge-north-carolina-ballot-rfk-jr",
      "description": "Reporting follows the dispute over the candidate’s attempt to withdraw.",
      "profiles": [
        "We the People Party of North Carolina"
      ]
    },
    {
      "id": "REF_433",
      "title": "New ballots and a delay in absentee voting, September 2024",
      "publisher": "North Carolina State Board of Elections",
      "kind": "Party history research",
      "url": "https://www.ncsbe.gov/news/press-releases/2024/09/10/new-ballots-are-printed-absentee-voting-hold-north-carolina",
      "description": "The board explains what the court ruling required counties to reprint.",
      "profiles": [
        "We the People Party of North Carolina"
      ]
    },
    {
      "id": "REF_434",
      "title": "Changes to party affiliations, June 2025",
      "publisher": "North Carolina State Board of Elections",
      "kind": "Party history research",
      "url": "https://www.ncsbe.gov/news/press-releases/2025/06/19/voters-once-affiliated-certain-nc-political-parties-be-moved-unaffiliated-status",
      "description": "The state names the parties that lost recognition and explains how voters’ registrations would change.",
      "profiles": [
        "We the People Party of North Carolina",
        "Justice for All Party of North Carolina"
      ]
    },
    {
      "id": "REF_435",
      "title": "Ortiz II v. North Carolina State Board of Elections",
      "publisher": "U.S. District Court for the Eastern District of North Carolina via Justia",
      "kind": "Party history research",
      "url": "https://law.justia.com/cases/federal/district-courts/north-carolina/ncedce/5%3A2024cv00420/211736/55/",
      "description": "The order sets out the signers’ claims and the board’s objections to the petitions.",
      "profiles": [
        "Justice for All Party of North Carolina"
      ]
    },
    {
      "id": "REF_436",
      "title": "A federal judge’s order puts Cornel West on North Carolina’s fall ballot",
      "publisher": "NC Newsline",
      "kind": "Party history research",
      "url": "https://ncnewsline.com/2024/08/13/a-federal-judges-order-puts-cornel-west-on-north-carolinas-fall-ballot/",
      "description": "Lynn Bonner reports the earlier divided vote and the legal challenge.",
      "profiles": [
        "Justice for All Party of North Carolina"
      ]
    },
    {
      "id": "REF_437",
      "title": "North Carolina elections board allows Cornel West on the ballot",
      "publisher": "WUNC",
      "kind": "Party history research",
      "url": "https://www.wunc.org/2024-08-20/after-court-ruling-nc-elections-board-allows-presidential-candidate-cornel-west-on-the-ballot",
      "description": "The report describes the unanimous vote following the ruling.",
      "profiles": [
        "Justice for All Party of North Carolina"
      ]
    },
    {
      "id": "REF_438",
      "title": "Recognition of Justice for All, August 20, 2024",
      "publisher": "North Carolina State Board of Elections",
      "kind": "Party history research",
      "url": "https://www.ncsbe.gov/news/press-releases/2024/08/20/state-board-recognizes-justice-all-official-political-party-nc",
      "description": "The notice identifies the nominees and explains how voters could register.",
      "profiles": [
        "Justice for All Party of North Carolina"
      ]
    },
    {
      "id": "REF_439",
      "title": "El sueño de Rogelio",
      "publisher": "Primera Hora",
      "kind": "Party history research",
      "url": "https://www.primerahora.com/noticias/gobierno-politica/notas/el-sueno-de-rogelio/",
      "description": "Figueroa discusses his upbringing in Ceiba, environmental priorities and appeal to unaffiliated voters.",
      "profiles": [
        "Puerto Ricans for Puerto Rico"
      ]
    },
    {
      "id": "REF_440",
      "title": "New political party takes root in Puerto Rico",
      "publisher": "Reuters, via Oneindia",
      "kind": "Party history research",
      "url": "https://www.oneindia.com/2007/05/23/new-political-party-takes-root-in-puerto-rico-1179909792.html",
      "description": "The 2007 report explains the new party’s approach to urban growth and the status debate.",
      "profiles": [
        "Puerto Ricans for Puerto Rico"
      ]
    },
    {
      "id": "REF_441",
      "title": "PPR con 56 candidatos",
      "publisher": "Primera Hora",
      "kind": "Party history research",
      "url": "https://www.primerahora.com/noticias/gobierno-politica/notas/ppr-con-56-candidatos/",
      "description": "The newspaper counts legislative candidates and examines the costs of skipping municipal races.",
      "profiles": [
        "Puerto Ricans for Puerto Rico"
      ]
    },
    {
      "id": "REF_442",
      "title": "Gubernatorial vote, minor party totals for 2008 and 2012",
      "publisher": "Comisión Estatal de Elecciones de Puerto Rico",
      "kind": "Party history research",
      "url": "https://ww2.ceepur.org/sites/ComisionEE/es-pr/Documents/Informe%20Estadistico%20EG2016%20-%20Parte2.pdf#page=100",
      "description": "The commission lists the PPR vote in both gubernatorial elections in its historical notes.",
      "profiles": [
        "Puerto Ricans for Puerto Rico",
        "Working People’s Party of Puerto Rico"
      ]
    },
    {
      "id": "REF_443",
      "title": "Plan de gobierno 2012",
      "publisher": "Puertorriqueños por Puerto Rico, via Microjuris",
      "kind": "Party history research",
      "url": "https://aldia.microjuris.com/wp-content/uploads/2012/09/ppr-programa-gobierno-2012.pdf#page=3",
      "description": "The platform details proposals for transportation, energy use and urban forestry.",
      "profiles": [
        "Puerto Ricans for Puerto Rico"
      ]
    },
    {
      "id": "REF_444",
      "title": "Programa de gobierno de 2012",
      "publisher": "Partido del Pueblo Trabajador, via Microjuris",
      "kind": "Party history research",
      "url": "https://aldia.microjuris.com/wp-content/uploads/2012/09/ppt-programa-gobierno-2012.pdf#page=1",
      "description": "The labor section proposes a 35-hour week and a way for employees to take over a closing business.",
      "profiles": [
        "Working People’s Party of Puerto Rico"
      ]
    },
    {
      "id": "REF_445",
      "title": "Programa del Partido del Pueblo Trabajador, 2016",
      "publisher": "Partido del Pueblo Trabajador, via Microjuris",
      "kind": "Party history research",
      "url": "https://aldia.microjuris.com/wp-content/uploads/2016/11/pppt.pdf#page=62",
      "description": "The party describes cooperative finance and ways for small agricultural producers to share purchasing costs.",
      "profiles": [
        "Working People’s Party of Puerto Rico"
      ]
    },
    {
      "id": "REF_446",
      "title": "Rafael Bernabe buscará una silla en el Senado bajo Victoria Ciudadana",
      "publisher": "El Nuevo Día",
      "kind": "Party history research",
      "url": "https://www.elnuevodia.com/noticias/politica/notas/rafael-bernabe-buscara-una-silla-en-el-senado-por-acumulacion-bajo-victoria-ciudadana/",
      "description": "Bernabe announced his Senate candidacy after two runs for governor.",
      "profiles": [
        "Working People’s Party of Puerto Rico"
      ]
    }
  ];
  const reading = {
    "aph-federalist-party": [
      {
        "id": "REF_001"
      },
      {
        "id": "REF_002"
      },
      {
        "id": "REF_003"
      }
    ],
    "aph-democratic-republican-party-or-jeffersonian-republicans": [
      {
        "id": "REF_004"
      },
      {
        "id": "REF_005"
      },
      {
        "id": "REF_006"
      }
    ],
    "aph-national-republican-party": [
      {
        "id": "REF_007"
      },
      {
        "id": "REF_008"
      },
      {
        "id": "REF_009"
      }
    ],
    "aph-whig-party": [
      {
        "id": "REF_010"
      },
      {
        "id": "REF_011"
      },
      {
        "id": "REF_012"
      }
    ],
    "aph-democratic-party-institutional-origins": [
      {
        "id": "REF_013"
      },
      {
        "id": "REF_014"
      },
      {
        "id": "REF_015"
      }
    ],
    "aph-republican-party-institutional-origins": [
      {
        "id": "REF_016"
      },
      {
        "id": "REF_017"
      },
      {
        "id": "REF_018"
      }
    ],
    "aph-anti-masonic-party": [
      {
        "id": "REF_019"
      },
      {
        "id": "REF_020"
      },
      {
        "id": "REF_021"
      }
    ],
    "aph-nullifier-party-and-south-carolina-nullification-movement": [
      {
        "id": "REF_022"
      },
      {
        "id": "REF_023"
      },
      {
        "id": "REF_024"
      }
    ],
    "aph-liberty-party": [
      {
        "id": "REF_025"
      },
      {
        "id": "REF_026"
      },
      {
        "id": "REF_027"
      }
    ],
    "aph-free-soil-party": [
      {
        "id": "REF_028"
      },
      {
        "id": "REF_029"
      },
      {
        "id": "REF_030"
      }
    ],
    "aph-american-party-or-know-nothings": [
      {
        "id": "REF_031"
      },
      {
        "id": "REF_032"
      },
      {
        "id": "REF_033"
      }
    ],
    "aph-constitutional-union-party": [
      {
        "id": "REF_034"
      },
      {
        "id": "REF_035"
      },
      {
        "id": "REF_036"
      }
    ],
    "aph-workingmen-s-parties-of-the-1820s-and-1830s": [
      {
        "id": "REF_037"
      },
      {
        "id": "REF_038"
      },
      {
        "id": "REF_039"
      }
    ],
    "aph-equal-rights-party-or-locofocos": [
      {
        "id": "REF_040"
      },
      {
        "id": "REF_041"
      },
      {
        "id": "REF_042"
      }
    ],
    "aph-anti-rent-political-movement-and-electoral-organizations": [
      {
        "id": "REF_043"
      },
      {
        "id": "REF_044"
      },
      {
        "id": "REF_045"
      }
    ],
    "aph-national-union-ticket-and-coalition-of-1864": [
      {
        "id": "REF_046"
      },
      {
        "id": "REF_047"
      },
      {
        "id": "REF_048"
      }
    ],
    "aph-radical-democracy-party-of-1864": [
      {
        "id": "REF_049"
      },
      {
        "id": "REF_050"
      },
      {
        "id": "REF_051"
      }
    ],
    "aph-liberal-republican-party": [
      {
        "id": "REF_052"
      },
      {
        "id": "REF_053"
      },
      {
        "id": "REF_054"
      }
    ],
    "aph-greenback-independent-and-greenback-labor-party": [
      {
        "id": "REF_055"
      },
      {
        "id": "REF_056"
      },
      {
        "id": "REF_057"
      }
    ],
    "aph-anti-monopoly-party": [
      {
        "id": "REF_058"
      },
      {
        "id": "REF_059"
      },
      {
        "id": "REF_060"
      }
    ],
    "aph-peoples-party-or-populist-party": [
      {
        "id": "REF_061"
      },
      {
        "id": "REF_062"
      },
      {
        "id": "REF_063"
      }
    ],
    "aph-union-labor-party": [
      {
        "id": "REF_064"
      },
      {
        "id": "REF_065"
      },
      {
        "id": "REF_066"
      }
    ],
    "aph-united-labor-party-and-the-henry-george-coalition": [
      {
        "id": "REF_067"
      },
      {
        "id": "REF_068"
      },
      {
        "id": "REF_069"
      }
    ],
    "aph-equal-rights-and-national-equal-rights-presidential-tickets": [
      {
        "id": "REF_070"
      },
      {
        "id": "REF_071"
      },
      {
        "id": "REF_072"
      }
    ],
    "aph-silver-party-and-silver-democrats-of-nevada": [
      {
        "id": "REF_073"
      },
      {
        "id": "REF_074"
      },
      {
        "id": "REF_075"
      }
    ],
    "aph-national-silver-party": [
      {
        "id": "REF_076"
      },
      {
        "id": "REF_077"
      },
      {
        "id": "REF_078"
      }
    ],
    "aph-silver-republican-party-and-movement": [
      {
        "id": "REF_079"
      },
      {
        "id": "REF_080"
      },
      {
        "id": "REF_081"
      }
    ],
    "aph-national-democratic-party-or-gold-democrats": [
      {
        "id": "REF_082"
      },
      {
        "id": "REF_083"
      },
      {
        "id": "REF_084"
      }
    ],
    "aph-prohibition-party": [
      {
        "id": "REF_085"
      },
      {
        "id": "REF_086"
      },
      {
        "id": "REF_087"
      }
    ],
    "aph-independence-party-and-hearsts-independence-league": [
      {
        "id": "REF_088"
      },
      {
        "id": "REF_089"
      },
      {
        "id": "REF_090"
      }
    ],
    "aph-progressive-party-of-1912-or-bull-moose-party": [
      {
        "id": "REF_091"
      },
      {
        "id": "REF_092"
      },
      {
        "id": "REF_093"
      }
    ],
    "aph-progressive-party-and-la-follette-campaign-of-1924": [
      {
        "id": "REF_094"
      },
      {
        "id": "REF_095"
      },
      {
        "id": "REF_096"
      }
    ],
    "aph-national-party-of-1917-1919": [
      {
        "id": "REF_097"
      },
      {
        "id": "REF_098"
      },
      {
        "id": "REF_099"
      }
    ],
    "aph-national-woman-s-party": [
      {
        "id": "REF_100"
      },
      {
        "id": "REF_101"
      },
      {
        "id": "REF_102"
      }
    ],
    "aph-readjuster-party-of-virginia": [
      {
        "id": "REF_103"
      },
      {
        "id": "REF_104"
      },
      {
        "id": "REF_105"
      }
    ],
    "aph-conservative-party-of-virginia": [
      {
        "id": "REF_106"
      },
      {
        "id": "REF_107"
      },
      {
        "id": "REF_108"
      }
    ],
    "aph-southern-unionists-and-reconstruction-republican-organizations": [
      {
        "id": "REF_109"
      },
      {
        "id": "REF_110"
      },
      {
        "id": "REF_111"
      }
    ],
    "aph-populist-republican-fusion-in-north-carolina": [
      {
        "id": "REF_112"
      },
      {
        "id": "REF_113"
      },
      {
        "id": "REF_114"
      }
    ],
    "aph-minnesota-farmer-labor-party": [
      {
        "id": "REF_115"
      },
      {
        "id": "REF_116"
      },
      {
        "id": "REF_117"
      }
    ],
    "aph-nonpartisan-league-and-north-dakota-democratic-npl": [
      {
        "id": "REF_118"
      },
      {
        "id": "REF_119"
      },
      {
        "id": "REF_120"
      }
    ],
    "aph-progressive-party-of-wisconsin": [
      {
        "id": "REF_121"
      },
      {
        "id": "REF_122"
      },
      {
        "id": "REF_123"
      }
    ],
    "aph-vermont-progressive-party": [
      {
        "id": "REF_124"
      },
      {
        "id": "REF_125"
      },
      {
        "id": "REF_126"
      }
    ],
    "aph-american-labor-party-of-new-york": [
      {
        "id": "REF_127"
      },
      {
        "id": "REF_128"
      },
      {
        "id": "REF_129"
      }
    ],
    "aph-liberal-party-of-new-york": [
      {
        "id": "REF_130"
      },
      {
        "id": "REF_131"
      },
      {
        "id": "REF_132"
      }
    ],
    "aph-conservative-party-of-new-york-state": [
      {
        "id": "APH_SYS03",
        "note": "The Senate lists James Buckley’s 1971–1977 Conservative term alongside other departures from the two major parties."
      },
      {
        "id": "REF_133"
      },
      {
        "id": "REF_134"
      }
    ],
    "aph-independence-party-of-new-york": [
      {
        "id": "REF_135"
      },
      {
        "id": "REF_136"
      },
      {
        "id": "REF_137"
      }
    ],
    "aph-independence-reform-independence-alliance-party-of-minnesota": [
      {
        "id": "DIR_081A",
        "note": "The returns show how Jesse Ventura and Mae Schunk won with 36.99 percent in a divided field."
      },
      {
        "id": "REF_138"
      },
      {
        "id": "REF_139"
      }
    ],
    "aph-alaskan-independence-party": [
      {
        "id": "REF_140"
      },
      {
        "id": "REF_141"
      },
      {
        "id": "REF_142"
      }
    ],
    "aph-human-rights-party-of-michigan-especially-ann-arbor": [
      {
        "id": "REF_143"
      },
      {
        "id": "REF_144"
      },
      {
        "id": "REF_145"
      }
    ],
    "aph-people-s-party-of-utah-territory": [
      {
        "id": "REF_146"
      },
      {
        "id": "REF_147"
      },
      {
        "id": "REF_148"
      }
    ],
    "aph-liberal-party-of-utah-territory": [
      {
        "id": "REF_149"
      },
      {
        "id": "REF_150"
      },
      {
        "id": "REF_151"
      }
    ],
    "aph-socialist-labor-party": [
      {
        "id": "REF_152"
      },
      {
        "id": "REF_153"
      },
      {
        "id": "REF_154"
      }
    ],
    "aph-socialist-party-of-america": [
      {
        "id": "REF_155"
      },
      {
        "id": "REF_156"
      },
      {
        "id": "REF_157"
      }
    ],
    "aph-socialist-party-successors-spusa-sdusa-dsoc-and-dsa": [
      {
        "id": "REF_158"
      },
      {
        "id": "REF_159"
      },
      {
        "id": "REF_160"
      }
    ],
    "aph-communist-party-usa": [
      {
        "id": "REF_161"
      },
      {
        "id": "REF_162"
      },
      {
        "id": "REF_163"
      }
    ],
    "aph-socialist-workers-party": [
      {
        "id": "REF_164"
      },
      {
        "id": "REF_165"
      },
      {
        "id": "REF_166"
      }
    ],
    "aph-workers-world-party": [
      {
        "id": "REF_167"
      },
      {
        "id": "REF_168"
      },
      {
        "id": "REF_169"
      }
    ],
    "aph-party-for-socialism-and-liberation": [
      {
        "id": "REF_170"
      },
      {
        "id": "REF_171"
      },
      {
        "id": "REF_172"
      }
    ],
    "aph-progressive-labor-party": [
      {
        "id": "REF_173"
      },
      {
        "id": "REF_174"
      },
      {
        "id": "REF_175"
      }
    ],
    "aph-peace-and-freedom-party": [
      {
        "id": "REF_176"
      },
      {
        "id": "REF_177"
      },
      {
        "id": "REF_178"
      }
    ],
    "aph-citizens-party-of-the-commoner-era": [
      {
        "id": "REF_179"
      },
      {
        "id": "REF_180"
      },
      {
        "id": "REF_181"
      }
    ],
    "aph-freedom-now-party": [
      {
        "id": "REF_182"
      },
      {
        "id": "REF_183"
      },
      {
        "id": "REF_184"
      }
    ],
    "aph-lowndes-county-freedom-organization": [
      {
        "id": "REF_185"
      },
      {
        "id": "REF_186"
      },
      {
        "id": "REF_187"
      }
    ],
    "aph-black-panther-party-for-self-defense": [
      {
        "id": "REF_188"
      },
      {
        "id": "REF_189"
      },
      {
        "id": "REF_190"
      }
    ],
    "aph-raza-unida-party": [
      {
        "id": "REF_191"
      },
      {
        "id": "REF_192"
      },
      {
        "id": "REF_193"
      }
    ],
    "aph-labor-party-of-the-1996-founding-convention": [
      {
        "id": "REF_194"
      },
      {
        "id": "REF_195"
      },
      {
        "id": "REF_196"
      }
    ],
    "aph-working-families-party": [
      {
        "id": "REF_197"
      },
      {
        "id": "REF_198"
      },
      {
        "id": "REF_199"
      }
    ],
    "aph-freedom-socialist-party": [
      {
        "id": "REF_200"
      },
      {
        "id": "REF_201"
      },
      {
        "id": "REF_202"
      }
    ],
    "aph-socialist-equality-party": [
      {
        "id": "REF_203"
      },
      {
        "id": "REF_204"
      },
      {
        "id": "REF_205"
      }
    ],
    "aph-revolutionary-communist-party-usa": [
      {
        "id": "REF_206"
      },
      {
        "id": "REF_207"
      },
      {
        "id": "REF_208"
      }
    ],
    "aph-new-alliance-party": [
      {
        "id": "REF_209"
      },
      {
        "id": "REF_210"
      },
      {
        "id": "REF_211"
      }
    ],
    "aph-mississippi-freedom-democratic-party-mfdp": [
      {
        "id": "REF_212"
      },
      {
        "id": "REF_213"
      },
      {
        "id": "REF_214"
      }
    ],
    "aph-progressive-democratic-party-of-south-carolina": [
      {
        "id": "REF_215"
      },
      {
        "id": "REF_216"
      },
      {
        "id": "REF_217"
      }
    ],
    "aph-union-party-of-1936": [
      {
        "id": "REF_218"
      },
      {
        "id": "REF_219"
      },
      {
        "id": "REF_220"
      }
    ],
    "aph-states-rights-democratic-party-the-dixiecrats": [
      {
        "id": "REF_221"
      },
      {
        "id": "REF_222"
      },
      {
        "id": "REF_223"
      }
    ],
    "aph-progressive-party-of-henry-a-wallace": [
      {
        "id": "REF_224"
      },
      {
        "id": "REF_225"
      },
      {
        "id": "REF_226"
      }
    ],
    "aph-american-independent-party-and-the-wallace-campaign": [
      {
        "id": "REF_227"
      },
      {
        "id": "REF_228"
      },
      {
        "id": "REF_229"
      }
    ],
    "aph-american-party-after-the-wallace-campaign": [
      {
        "id": "REF_230"
      },
      {
        "id": "REF_231"
      },
      {
        "id": "REF_232"
      }
    ],
    "aph-libertarian-party": [
      {
        "id": "REF_233"
      },
      {
        "id": "REF_234"
      },
      {
        "id": "REF_235"
      }
    ],
    "aph-green-parties-and-the-green-party-of-the-united-states": [
      {
        "id": "REF_236"
      },
      {
        "id": "REF_237"
      },
      {
        "id": "REF_238"
      }
    ],
    "aph-reform-party-of-the-united-states": [
      {
        "id": "REF_239"
      },
      {
        "id": "REF_240"
      },
      {
        "id": "REF_241"
      }
    ],
    "aph-u-s-taxpayers-party-and-constitution-party": [
      {
        "id": "REF_242"
      },
      {
        "id": "REF_243"
      },
      {
        "id": "REF_244"
      }
    ],
    "aph-natural-law-party": [
      {
        "id": "REF_245"
      },
      {
        "id": "REF_246"
      },
      {
        "id": "REF_247"
      }
    ],
    "aph-john-anderson-s-national-unity-campaign": [
      {
        "id": "REF_248"
      },
      {
        "id": "REF_249"
      },
      {
        "id": "REF_250"
      },
      {
        "id": "REF_251"
      }
    ],
    "aph-americans-elect": [
      {
        "id": "REF_252"
      },
      {
        "id": "REF_253"
      },
      {
        "id": "REF_254"
      }
    ],
    "aph-american-solidarity-party": [
      {
        "id": "REF_255"
      },
      {
        "id": "REF_256"
      },
      {
        "id": "REF_257"
      }
    ],
    "aph-forward-party": [
      {
        "id": "REF_258"
      },
      {
        "id": "REF_259"
      },
      {
        "id": "REF_260"
      },
      {
        "id": "REF_261"
      }
    ],
    "aph-no-labels-and-the-2024-unity-ticket-project": [
      {
        "id": "REF_262"
      },
      {
        "id": "REF_263"
      },
      {
        "id": "REF_264"
      }
    ],
    "aph-liberty-union-green-mountain-peace-and-justice-party": [
      {
        "id": "REF_265"
      },
      {
        "id": "REF_266"
      },
      {
        "id": "REF_267"
      }
    ],
    "aph-independent-party-of-oregon": [
      {
        "id": "REF_268"
      },
      {
        "id": "REF_269"
      },
      {
        "id": "REF_270"
      }
    ],
    "aph-oregon-progressive-party": [
      {
        "id": "REF_271"
      },
      {
        "id": "REF_272"
      },
      {
        "id": "REF_273"
      }
    ],
    "aph-united-citizens-party-of-south-carolina": [
      {
        "id": "REF_274"
      },
      {
        "id": "REF_275"
      },
      {
        "id": "REF_216",
        "note": "Perry recalls the fight for ballot access and a campaign rally featuring a United Citizens candidate.",
        "url": "https://digital.tcl.sc.edu/digital/api/collection/scpcot/id/35/download#page=118"
      }
    ],
    "aph-south-carolina-workers-party": [
      {
        "id": "REF_276"
      },
      {
        "id": "REF_277"
      },
      {
        "id": "REF_278"
      }
    ],
    "aph-legal-marijuana-now-party": [
      {
        "id": "REF_279"
      },
      {
        "id": "REF_280"
      },
      {
        "id": "REF_281"
      }
    ],
    "aph-minnesota-grassroots-grassroots-legalize-cannabis": [
      {
        "id": "REF_282"
      },
      {
        "id": "REF_283"
      },
      {
        "id": "REF_284"
      }
    ],
    "aph-united-utah-party": [
      {
        "id": "REF_285"
      },
      {
        "id": "REF_286"
      },
      {
        "id": "REF_287"
      }
    ],
    "aph-unity-party-of-america": [
      {
        "id": "REF_288"
      },
      {
        "id": "REF_289"
      },
      {
        "id": "REF_290"
      }
    ],
    "aph-alliance-party": [
      {
        "id": "REF_291"
      },
      {
        "id": "REF_292"
      },
      {
        "id": "REF_293"
      }
    ],
    "aph-united-states-pirate-party": [
      {
        "id": "REF_294"
      },
      {
        "id": "REF_295"
      },
      {
        "id": "REF_296"
      }
    ],
    "aph-u-s-transhumanist-party": [
      {
        "id": "REF_297"
      },
      {
        "id": "REF_298"
      },
      {
        "id": "REF_299"
      }
    ],
    "aph-reform-national-reform-and-national-liberal-parties-in-the-hawaiian-kingdom": [
      {
        "id": "REF_300"
      },
      {
        "id": "REF_301"
      },
      {
        "id": "REF_302"
      }
    ],
    "aph-hawaiian-independent-home-rule-party": [
      {
        "id": "REF_303"
      },
      {
        "id": "REF_304"
      },
      {
        "id": "REF_305"
      }
    ],
    "aph-puerto-rican-autonomist-party-and-its-divided-successors": [
      {
        "id": "REF_306"
      },
      {
        "id": "REF_307"
      },
      {
        "id": "REF_308"
      }
    ],
    "aph-puerto-rican-federal-and-republican-parties": [
      {
        "id": "REF_309"
      },
      {
        "id": "REF_310"
      },
      {
        "id": "DIR_105A",
        "note": "The introduction recounts Luis Muñoz Rivera’s exile, his criticism of the Foraker Act and the dissolution of the Federal Party."
      }
    ],
    "aph-union-party-of-puerto-rico-alliance-and-liberal-successors": [
      {
        "id": "REF_311"
      },
      {
        "id": "REF_312"
      },
      {
        "id": "REF_313"
      }
    ],
    "aph-puerto-rican-socialist-party-of-1915-and-republican-socialist-coalitions": [
      {
        "id": "REF_314"
      },
      {
        "id": "REF_315"
      },
      {
        "id": "REF_316"
      }
    ],
    "aph-nationalist-party-of-puerto-rico": [
      {
        "id": "REF_317"
      },
      {
        "id": "REF_318"
      },
      {
        "id": "REF_319"
      }
    ],
    "aph-popular-democratic-party-of-puerto-rico-ppd": [
      {
        "id": "REF_320"
      },
      {
        "id": "REF_321"
      },
      {
        "id": "REF_322"
      }
    ],
    "aph-new-progressive-party-of-puerto-rico-pnp": [
      {
        "id": "REF_323"
      },
      {
        "id": "REF_324"
      },
      {
        "id": "REF_325"
      }
    ],
    "aph-puerto-rican-independence-party-pip": [
      {
        "id": "REF_326"
      },
      {
        "id": "REF_327"
      },
      {
        "id": "REF_328"
      }
    ],
    "aph-puerto-rican-socialist-party-psp-1971-organization": [
      {
        "id": "REF_329"
      },
      {
        "id": "REF_330"
      },
      {
        "id": "REF_331"
      }
    ],
    "aph-citizens-victory-movement-mvc-project-dignity-and-the-politics-of-alliance": [
      {
        "id": "REF_332"
      },
      {
        "id": "REF_333"
      },
      {
        "id": "REF_334"
      }
    ],
    "aph-guam-commercial-and-popular-parties-to-the-democratic-party": [
      {
        "id": "REF_335"
      },
      {
        "id": "REF_336"
      },
      {
        "id": "REF_337"
      }
    ],
    "aph-territorial-party-of-guam-and-republican-party-of-guam": [
      {
        "id": "REF_338"
      },
      {
        "id": "DIR_113B",
        "note": "The history describes how a dispute among Popular senators created a challenger to the dominant party."
      },
      {
        "id": "REF_339"
      }
    ],
    "aph-independent-citizens-movement-of-the-u-s-virgin-islands": [
      {
        "id": "REF_340"
      },
      {
        "id": "REF_341"
      },
      {
        "id": "REF_342"
      }
    ],
    "aph-northern-mariana-islands-covenant-party-local-parties-and-national-affiliation": [
      {
        "id": "REF_343"
      },
      {
        "id": "REF_344"
      },
      {
        "id": "REF_345"
      }
    ],
    "aph-american-samoa-party-organizations-within-a-nonpartisan-electoral-setting": [
      {
        "id": "REF_346"
      },
      {
        "id": "REF_347"
      },
      {
        "id": "REF_348"
      }
    ]
  };
  const additions = [
    {
      "id": "aph-anti-federalists-and-the-ratification-debates",
      "title": "Anti-Federalists and the ratification debates",
      "aliases": [
        "Antifederalists",
        "Anti-Federalists",
        "Opponents of ratification"
      ],
      "sectionId": "aph-section-the-early-parties-and-the-civil-war",
      "dateLabel": "1787–1790, with the Bill of Rights ratified in 1791",
      "scopeLabel": "Interstate movement in state ratifying conventions",
      "summary": "Opponents of the proposed U.S. Constitution fought state by state over the terms of union. Their strongest bargaining tool was the possibility that a closely divided convention might vote no.",
      "sections": [
        {
          "id": "aph-anti-federalists-and-the-ratification-debates-1",
          "heading": "Three delegates withhold their signatures",
          "paragraphs": [
            "In Philadelphia in September 1787, George Mason and Edmund Randolph of Virginia and Elbridge Gerry of Massachusetts declined to sign the new Constitution. Mason had proposed adding a declaration of rights. Every state delegation voting on his motion rejected it. Once the text went to the states, critics could raise the issue again in speeches, newspapers and the elections for convention delegates. [REF_349]"
          ]
        },
        {
          "id": "aph-anti-federalists-and-the-ratification-debates-2",
          "heading": "How large could a republic grow?",
          "paragraphs": [
            "Writing to New Yorkers under the name Brutus, one critic asked whether representatives in a single legislature could understand the interests of people spread across thirteen states. For Brutus, a small republic gave citizens a better chance of knowing and judging their representatives. Other critics focused on presidential power or the reach of federal courts. Opposition to ratification gave them a common name. The label describes a position in those debates and cannot reliably predict later party membership. [REF_349; REF_350]"
          ]
        },
        {
          "id": "aph-anti-federalists-and-the-ratification-debates-3",
          "heading": "A bargain in Massachusetts",
          "paragraphs": [
            "Samuel Adams and John Hancock helped broker an agreement to ratify first and recommend amendments to Congress. Massachusetts approved the Constitution by 187 votes to 168 on February 6, 1788. Rhode Island, the last state to ratify, voted 34 to 32 in 1790. Ten of the twelve amendments that Congress had sent to the states took effect in December 1791. [REF_351; REF_352; REF_353; REF_354]"
          ]
        }
      ],
      "sourceIds": [
        "REF_349",
        "REF_350",
        "REF_351",
        "REF_352",
        "REF_353",
        "REF_354"
      ],
      "relatedIds": [
        "aph-federalist-party",
        "aph-democratic-republican-party-or-jeffersonian-republicans"
      ],
      "timelineYear": 1788,
      "indexedPeriod": {
        "from": 1787,
        "to": 1790
      }
    },
    {
      "id": "aph-rhode-island-peoples-party-and-the-dorr-movement",
      "title": "Rhode Island People’s Party and the Dorr movement",
      "aliases": [
        "Dorrites",
        "Dorr Rebellion",
        "Rhode Island Suffrage Party",
        "Rhode Island Suffrage Association"
      ],
      "sectionId": "aph-section-the-early-parties-and-the-civil-war",
      "dateLabel": "1841–1843, from the suffrage conventions to a new constitution",
      "scopeLabel": "State suffrage movement and rival electoral government",
      "summary": "In 1842 Rhode Islanders elected two governors under competing rules. Thomas Wilson Dorr’s supporters claimed the people could write a constitution and hold elections without first winning permission from the existing legislature.",
      "sections": [
        {
          "id": "aph-rhode-island-peoples-party-and-the-dorr-movement-1",
          "heading": "A constitution outside the legislature",
          "paragraphs": [
            "A real estate qualification worth $134 kept many Rhode Island men from voting. Suffrage reformers convened their own convention in 1841. Their proposed People’s Constitution declared that citizens could replace a government on their own authority. It would give the vote to adult white male citizens after a year’s residence. Dorr and Benjamin Arnold Jr. argued unsuccessfully against the racial restriction. [REF_355; REF_356]"
          ]
        },
        {
          "id": "aph-rhode-island-peoples-party-and-the-dorr-movement-2",
          "heading": "Two governors in Providence",
          "paragraphs": [
            "Supporters of the charter government largely boycotted the reformers’ referendum. The convention counted 13,944 votes for the new constitution and just 52 against. In April 1842 the People’s Party elected Dorr governor, while the charter government held its own election. Governor King refused to surrender office. On May 3, Dorr took the oath anyway. [REF_355; REF_356; REF_357; REF_358]"
          ]
        },
        {
          "id": "aph-rhode-island-peoples-party-and-the-dorr-movement-3",
          "heading": "Who won the vote?",
          "paragraphs": [
            "Black residents of Providence organized to defend the charter government against Dorr’s forces. The armed challenge collapsed, and Black Rhode Islanders secured a vote on their own enfranchisement. The constitution that took effect in 1843 opened voting to Black men while retaining a real estate test for naturalized citizens. Some native-born men could vote in state contests yet still had no say on municipal spending. [REF_357; REF_358; REF_359]"
          ]
        }
      ],
      "sourceIds": [
        "REF_355",
        "REF_356",
        "REF_357",
        "REF_358",
        "REF_359"
      ],
      "relatedIds": [
        "aph-workingmen-s-parties-of-the-1820s-and-1830s",
        "aph-equal-rights-party-or-locofocos",
        "aph-anti-rent-political-movement-and-electoral-organizations"
      ],
      "timelineYear": 1842,
      "indexedPeriod": {
        "from": 1841,
        "to": 1843
      }
    },
    {
      "id": "aph-anti-nebraska-coalitions-of-1854",
      "title": "Anti-Nebraska coalitions of 1854",
      "aliases": [
        "Anti-Nebraska Party",
        "Anti-Nebraska Democrats",
        "Anti-Nebraska movement"
      ],
      "sectionId": "aph-section-the-early-parties-and-the-civil-war",
      "dateLabel": "1854–1856, from congressional elections to the contest for Speaker",
      "scopeLabel": "Congressional and state electoral coalitions",
      "summary": "The Anti-Nebraska label helped former rivals oppose the Kansas-Nebraska Act on the same ballot. Their victories forced them to decide which allies they trusted to hold office.",
      "sections": [
        {
          "id": "aph-anti-nebraska-coalitions-of-1854-1",
          "heading": "A label that crossed party lines",
          "paragraphs": [
            "In 1854 Congress opened territories previously covered by the Missouri Compromise restriction to a local choice over slavery. Free Soil senators Salmon Chase and Charles Sumner helped organize an appeal against the measure. As the debate moved into election campaigns, voters could find both Whigs and dissident Democrats opposing the act. The Anti-Nebraska label described the issue on which they agreed while local party loyalties remained strong. [REF_360; REF_361]"
          ]
        },
        {
          "id": "aph-anti-nebraska-coalitions-of-1854-2",
          "heading": "A Senate seat changes hands",
          "paragraphs": [
            "In Illinois, Lyman Trumbull won a seat in the U.S. House as an Anti-Nebraska candidate. Before he could take it, legislators met in February 1855 to choose a U.S. senator. Whig Abraham Lincoln led at first, but enough Anti-Nebraska Democrats resisted him to prevent a majority. Lincoln persuaded his supporters to back Trumbull, a Democrat. The man elected to the House went to the Senate instead. [REF_361; REF_362]"
          ]
        },
        {
          "id": "aph-anti-nebraska-coalitions-of-1854-3",
          "heading": "The House takes 133 ballots",
          "paragraphs": [
            "When the new House met in December 1855, opponents of slavery’s expansion competed with nativists for the allegiance of northern members. Almost two months passed before the House allowed a plurality to choose a Speaker. Massachusetts representative Nathaniel Banks won on February 2, 1856. The prolonged contest helped draw Anti-Nebraska members together behind the emerging Republican organization. [REF_360; REF_363]"
          ]
        }
      ],
      "sourceIds": [
        "REF_360",
        "REF_361",
        "REF_362",
        "REF_363"
      ],
      "relatedIds": [
        "aph-whig-party",
        "aph-democratic-party-institutional-origins",
        "aph-republican-party-institutional-origins",
        "aph-free-soil-party",
        "aph-american-party-or-know-nothings"
      ],
      "timelineYear": 1854,
      "indexedPeriod": {
        "from": 1854,
        "to": 1856
      }
    },
    {
      "id": "aph-national-labor-reform-party",
      "title": "National Labor Reform Party",
      "aliases": [
        "Labor Reform Party",
        "Labor Reformers",
        "National Labor Union",
        "David Davis and Joel Parker"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "1871–1873",
      "scopeLabel": "National labor party",
      "summary": "When the National Labor Union turned to electoral politics, its delegates put a sitting Supreme Court justice and a governor on their ticket. Neither stayed in the race until November.",
      "sections": [
        {
          "id": "aph-national-labor-reform-party-1",
          "heading": "Should a union become a party?",
          "paragraphs": [
            "After labor leader William Sylvis died in 1869, members disagreed over how to secure shorter hours and better working conditions. Some wanted the federation to concentrate on organizing workers. In 1871 supporters of independent political action persuaded it to organize a national party. [REF_364]"
          ]
        },
        {
          "id": "aph-national-labor-reform-party-2",
          "heading": "The Columbus platform",
          "paragraphs": [
            "In February 1872 delegates in Columbus, Ohio, called for an eight-hour day for workers employed by federal contractors. They also wanted the national government to issue currency and distribute public land to settlers without land of their own. For president they chose Justice David Davis of Illinois. New Jersey governor Joel Parker was their choice for vice president. [REF_364; REF_365]"
          ]
        },
        {
          "id": "aph-national-labor-reform-party-3",
          "heading": "A nomination without a campaign",
          "paragraphs": [
            "Davis acknowledged the nomination by telegram without making a firm commitment. When the Liberal Republicans passed him over, the possibility of a joint ticket receded. By June both men had withdrawn. News of the nominations traveled as far as Oregon, but the original ticket never reached Election Day. [REF_366; REF_367]"
          ]
        }
      ],
      "sourceIds": [
        "REF_364",
        "REF_365",
        "REF_366",
        "REF_367"
      ],
      "relatedIds": [
        "aph-workingmen-s-parties-of-the-1820s-and-1830s",
        "aph-liberal-republican-party",
        "aph-greenback-independent-and-greenback-labor-party",
        "aph-union-labor-party",
        "aph-farmer-labor-party-of-the-united-states-1920",
        "aph-straight-out-democrats-of-1872"
      ],
      "timelineYear": 1872,
      "indexedPeriod": {
        "from": 1871,
        "to": 1873
      }
    },
    {
      "id": "aph-straight-out-democrats-of-1872",
      "title": "Straight-Out Democrats of 1872",
      "aliases": [
        "Straight-Out Democratic Party",
        "Louisville Democrats",
        "O’Conor and Adams ticket"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "1872 presidential campaign",
      "scopeLabel": "National dissenting Democratic ticket",
      "summary": "When the Democratic convention backed Liberal Republican Horace Greeley, dissenters called their own convention in Louisville. Their campaign survived even the refusal of their chosen presidential candidate to run.",
      "sections": [
        {
          "id": "aph-straight-out-democrats-of-1872-1",
          "heading": "After the Baltimore convention",
          "paragraphs": [
            "In 1872 Democrats hoping to defeat President Ulysses S. Grant faced a difficult choice. Backing the Liberal Republican challenge meant asking their voters to support Horace Greeley and to accept a platform drafted outside the Democratic Party. The Baltimore convention agreed to both. Opponents of that bargain gathered in Louisville, Kentucky, on September 3 to put a separate ticket in the field. [REF_368; REF_369]"
          ]
        },
        {
          "id": "aph-straight-out-democrats-of-1872-2",
          "heading": "What the dissenters defended",
          "paragraphs": [
            "The Louisville platform began with the states. In the delegates’ account, people formed states by consent and the states in turn formed a union to conduct foreign affairs and relations among themselves. The delegates wanted public officials bound closely to the written limits of their authority. They also addressed economic conflict, urging lawmakers to reconcile labor and capital and to give workers priority while their interests clashed. [REF_370]"
          ]
        },
        {
          "id": "aph-straight-out-democrats-of-1872-3",
          "heading": "A nomination without consent",
          "paragraphs": [
            "Delegates nominated New Yorker Charles O’Conor for president and John Quincy Adams of Massachusetts for vice president. O’Conor declined, and Adams initially made his own participation conditional on O’Conor’s agreement. The committee persisted. Its members told O’Conor they would vote for him anyway. Newspapers such as Wilmington’s Delaware Straight-Out Truth Teller carried the cause into October, and voters cast ballots for the ticket in November. [REF_368; REF_369; REF_371]"
          ]
        }
      ],
      "sourceIds": [
        "REF_368",
        "REF_369",
        "REF_370",
        "REF_371"
      ],
      "relatedIds": [
        "aph-democratic-party-institutional-origins",
        "aph-liberal-republican-party",
        "aph-national-democratic-party-or-gold-democrats",
        "aph-national-labor-reform-party"
      ],
      "timelineYear": 1872,
      "indexedPeriod": {
        "from": 1872,
        "to": 1872
      }
    },
    {
      "id": "aph-farmer-labor-party-of-the-united-states-1920",
      "title": "Farmer-Labor Party of the United States (1920)",
      "aliases": [
        "Farmer Labor Party of 1920",
        "Parley P. Christensen",
        "Max S. Hayes",
        "Committee of Forty-Eight"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "1919 organizing through the mid-1920s",
      "scopeLabel": "National electoral coalition",
      "summary": "A national Farmer-Labor convention in Chicago sent a Utah lawyer and an Ohio labor editor into the 1920 presidential race. The organization had a shorter life than the Minnesota party that shared its name.",
      "sections": [
        {
          "id": "aph-farmer-labor-party-of-the-united-states-1920-1",
          "heading": "A difficult merger",
          "paragraphs": [
            "Chicago union leaders helped organize a national Labor Party in 1919. The next summer, members of the progressive Committee of Forty-Eight met nearby to debate joining them. Some balked at how many industries the labor delegates wanted the public to own. Others left their own proceedings and joined the labor convention. [REF_372]"
          ]
        },
        {
          "id": "aph-farmer-labor-party-of-the-united-states-1920-2",
          "heading": "A change at the top",
          "paragraphs": [
            "Wisconsin senator Robert La Follette declined the nomination. Delegates then chose Parley P. Christensen, who had chaired the Forty-Eighters’ convention, and Cleveland labor organizer Max Hayes. The platform called for free speech and amnesty for political prisoners. The ticket drew more than a quarter million votes. [REF_372; REF_373; REF_374]"
          ]
        },
        {
          "id": "aph-farmer-labor-party-of-the-united-states-1920-3",
          "heading": "A stronger showing farther down the ballot",
          "paragraphs": [
            "In Washington, local organizers adopted a state platform in Yakima. Their candidate for governor, Seattle labor leader James Duncan, drew more than 120,000 votes and finished ahead of the Democrat. By 1924 the national organization had swung behind La Follette’s Progressive campaign. [REF_375; REF_376; REF_372]"
          ]
        }
      ],
      "sourceIds": [
        "REF_372",
        "REF_373",
        "REF_374",
        "REF_375",
        "REF_376"
      ],
      "relatedIds": [
        "aph-progressive-party-of-1912-or-bull-moose-party",
        "aph-progressive-party-and-la-follette-campaign-of-1924",
        "aph-minnesota-farmer-labor-party",
        "aph-nonpartisan-league-and-north-dakota-democratic-npl",
        "aph-national-labor-reform-party"
      ],
      "timelineYear": 1920,
      "indexedPeriod": {
        "from": 1919,
        "to": 1925
      }
    },
    {
      "id": "aph-jaybird-democratic-association",
      "title": "Jaybird Democratic Association",
      "aliases": [
        "Jaybird Party",
        "Jaybirds",
        "Jay Bird Democratic Association",
        "Fort Bend County Jaybirds"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1889–1950s",
      "scopeLabel": "Fort Bend County, Texas · local political organization",
      "summary": "For decades, a whites-only association effectively chose who would govern Fort Bend County, Texas. Its elections took place before the official Democratic primary, keeping Black voters out of the contest that mattered most.",
      "sections": [
        {
          "id": "aph-jaybird-democratic-association-1",
          "heading": "Control of the county",
          "paragraphs": [
            "The Jaybirds emerged from a violent struggle with a rival faction known as the Woodpeckers. After the fighting in 1889, white residents met in Richmond to secure political control. The Jaybird organization developed precinct leadership, collected fees from candidates and ran its own elections. [REF_377; REF_378]"
          ]
        },
        {
          "id": "aph-jaybird-democratic-association-2",
          "heading": "A vote before the primary",
          "paragraphs": [
            "A victory in the Jaybird contest all but assured success in the Democratic primary and the general election. The association claimed the freedom of a private club. Black residents could cast ballots in the official elections, but by then the decisive choice had already been made. [REF_378]"
          ]
        },
        {
          "id": "aph-jaybird-democratic-association-3",
          "heading": "Terry v. Adams",
          "paragraphs": [
            "Black voters filed suit in 1950. In 1953 the U.S. Supreme Court ruled against the Jaybirds. The justices who agreed on the result offered different reasons for treating the exclusion as a constitutional violation. A later county account reports that the association had suspended its activities by 1959. [REF_378; REF_379]"
          ]
        }
      ],
      "sourceIds": [
        "REF_377",
        "REF_378",
        "REF_379"
      ],
      "relatedIds": [
        "aph-democratic-party-institutional-origins",
        "aph-mississippi-freedom-democratic-party-mfdp",
        "aph-progressive-democratic-party-of-south-carolina",
        "aph-texas-regulars"
      ],
      "timelineYear": 1953,
      "indexedPeriod": {
        "from": 1889,
        "to": 1959
      }
    },
    {
      "id": "aph-american-party-of-utah",
      "title": "American Party of Utah",
      "aliases": [
        "Utah American Party",
        "American Party of Salt Lake City"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1904–1911",
      "scopeLabel": "Utah state and municipal party",
      "summary": "A decade after Utah’s territorial parties gave way to national ones, opponents of Latter-day Saint church influence organized again. Their American Party governed Salt Lake City under two mayors.",
      "sections": [
        {
          "id": "aph-american-party-of-utah-1",
          "heading": "An alliance at the Alta Club",
          "paragraphs": [
            "In 1904 U.S. senator Thomas Kearns joined former senator Frank Cannon in a challenge to the political influence of church leaders. Kearns and his business partner David Keith owned the Salt Lake Tribune. With Cannon as editor, the paper gave the new party a powerful voice. Kearns backed the Republican ticket nationally that year and the Americans in Utah. [REF_380; DIR_051A]"
          ]
        },
        {
          "id": "aph-american-party-of-utah-2",
          "heading": "What the party did at City Hall",
          "paragraphs": [
            "American candidates won the 1905 municipal election and the two that followed. Mayors Ezra Thompson and John Bransford presided over a growing city. In April 1906 Thompson joined the new Civic Improvement League in proposing broad, landscaped streets with hard paving and planted medians. The league brought together political opponents, including Latter-day Saint women’s leader Susa Young Gates and American Party supporter W. Mont Ferry. [REF_380; REF_381]"
          ]
        },
        {
          "id": "aph-american-party-of-utah-3",
          "heading": "The commission election",
          "paragraphs": [
            "The same movement for civic improvement eventually helped dislodge the Americans. Reformers persuaded the state legislature to authorize a different form of municipal government. In 1911 voters elected a nonpartisan commission dominated by local businessmen. The American Party lost City Hall, closing a six-year experiment in organizing municipal politics around opposition to church authority. [DIR_051A; REF_381]"
          ]
        }
      ],
      "sourceIds": [
        "REF_380",
        "DIR_051A",
        "REF_381"
      ],
      "relatedIds": [
        "aph-liberal-party-of-utah-territory",
        "aph-people-s-party-of-utah-territory"
      ],
      "timelineYear": 1905,
      "indexedPeriod": {
        "from": 1904,
        "to": 1911
      },
      "referenceNotes": [
        {
          "id": "DIR_051A",
          "note": "The local history places the alliance between Kearns and Cannon in the setting of the Alta Club."
        }
      ]
    },
    {
      "id": "aph-charter-committee-of-cincinnati",
      "title": "Charter Committee of Cincinnati",
      "aliases": [
        "Charter Party",
        "Charterites",
        "Cincinnati Charter Committee",
        "Murray Seasongood"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1924–2024 centennial",
      "scopeLabel": "Cincinnati, Ohio · local political organization",
      "summary": "Cincinnati’s Charter Committee first campaigned to change the way the city elected its council. A year later its own candidates won six of the nine seats under the new rules.",
      "sections": [
        {
          "id": "aph-charter-committee-of-cincinnati-1",
          "heading": "Reformers take aim at city hall",
          "paragraphs": [
            "By the early 1920s the Republican organization headed by Rudolph Hynicka had alienated reformers within its own ranks. Lawyer Murray Seasongood helped lead the opposition. In June 1924 several groups, including the Birdless Ballot League, joined forces as the Charter Committee. [REF_382; REF_383]"
          ]
        },
        {
          "id": "aph-charter-committee-of-cincinnati-2",
          "heading": "From a charter to a slate",
          "paragraphs": [
            "Cincinnati voters approved charter reform in November 1924. The new system combined a professional city manager with a small council elected by proportional representation. In November 1925 six Charterites won seats. The council chose Seasongood as mayor. A contemporary city directory explained to residents how the manager would handle municipal business. [REF_383; REF_384]"
          ]
        },
        {
          "id": "aph-charter-committee-of-cincinnati-3",
          "heading": "Who could win a seat?",
          "paragraphs": [
            "Proportional voting gave Black candidates a better chance to win representation. In 1957 opponents pushed through its repeal as Vice Mayor Ted Berry stood within reach of the mayoralty. The voting system disappeared, but the organization continued to endorse candidates and marked its centennial in 2024. [REF_382]"
          ]
        }
      ],
      "sourceIds": [
        "REF_382",
        "REF_383",
        "REF_384"
      ],
      "relatedIds": [
        "aph-liberal-party-of-new-york",
        "aph-human-rights-party-of-michigan-especially-ann-arbor"
      ],
      "timelineYear": 1925,
      "indexedPeriod": {
        "from": 1924,
        "to": 2024
      }
    },
    {
      "id": "aph-city-fusion-party-of-new-york",
      "title": "City Fusion Party of New York",
      "aliases": [
        "New York City Fusion Party",
        "City Fusion Party"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1933–1945 mayoral campaigns",
      "scopeLabel": "New York City local electoral coalition",
      "summary": "Republicans and Democrats opposed to Tammany Hall joined forces behind Fiorello La Guardia. Their municipal coalition kept a separate campaign organization and a distinctive black bell emblem.",
      "sections": [
        {
          "id": "aph-city-fusion-party-of-new-york-1",
          "heading": "A bell on the ballot",
          "paragraphs": [
            "La Guardia lost the 1929 mayoral race to James Walker by nearly half a million votes. Investigations led by Judge Samuel Seabury helped force Walker’s resignation. In 1933 Seabury helped assemble an opposition ticket with La Guardia at its head. Albert Bard, the party’s lawyer, kept the paperwork for registering its emblem, a black bell modeled on the Liberty Bell. [REF_385; REF_386]"
          ]
        },
        {
          "id": "aph-city-fusion-party-of-new-york-2",
          "heading": "Reorganizing City Hall",
          "paragraphs": [
            "After winning in 1933, La Guardia moved to combine five borough park departments into a single city agency. In 1936 he campaigned successfully for a new charter. The charter replaced the Board of Aldermen with a smaller City Council and established a planning commission and the office of deputy mayor. Voters returned La Guardia to office in 1937 and again in 1941. [REF_385]"
          ]
        },
        {
          "id": "aph-city-fusion-party-of-new-york-3",
          "heading": "The coalition after La Guardia",
          "paragraphs": [
            "In 1945 City Fusion backed Judge Jonah Goldstein, a Democrat running with Republican and Liberal support. His ticket included Republican comptroller Joseph McGoldrick and Nicholas Pette for City Council president. Another reform candidate, Council President Newbold Morris, ran separately. William O’Dwyer won the mayoralty with Democratic and American Labor support. Goldstein finished second, leaving the city’s reform factions to reckon with a divided vote. [REF_387; REF_388]"
          ]
        }
      ],
      "sourceIds": [
        "REF_385",
        "REF_386",
        "REF_387",
        "REF_388"
      ],
      "relatedIds": [
        "aph-american-labor-party-of-new-york",
        "aph-liberal-party-of-new-york",
        "aph-democratic-party-institutional-origins",
        "aph-republican-party-institutional-origins"
      ],
      "timelineYear": 1933,
      "indexedPeriod": {
        "from": 1933,
        "to": 1945
      }
    },
    {
      "id": "aph-washington-commonwealth-federation",
      "title": "Washington Commonwealth Federation",
      "aliases": [
        "WCF"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1935–1945",
      "scopeLabel": "Washington State · Democratic caucus",
      "summary": "A Depression-era coalition organized its own conventions and promoted candidates in Democratic primaries. In 1936 it asked Washington voters to put unused factories and farms back to work as cooperatives.",
      "sections": [
        {
          "id": "aph-washington-commonwealth-federation-1",
          "heading": "A ticket inside a party",
          "paragraphs": [
            "In 1935 Seattle groups representing unemployed workers joined trade unionists and Democratic reformers to form the federation. Its newspaper gave readers a guide to the 1936 primary. The front page on August 1 pictured John Stevenson, the federation’s choice for governor, at the center of its slate. The candidates sought Democratic nominations under a program of public employment, social insurance and higher taxes on wealth. [REF_389; REF_390]"
          ]
        },
        {
          "id": "aph-washington-commonwealth-federation-2",
          "heading": "Four districts for a new economy",
          "paragraphs": [
            "Initiative 119 offered a specific response to unemployment. Washington would have four production districts where workers could operate idle factories and farms as cooperatives, receiving wages or goods in return. Advocates argued that jobs for the unemployed would also protect wages in private industry. Many federation-backed Democrats won office that fall, but voters decisively rejected the initiative. [REF_389; REF_390; REF_391]"
          ]
        },
        {
          "id": "aph-washington-commonwealth-federation-3",
          "heading": "A boycott reaches Seattle shopkeepers",
          "paragraphs": [
            "A campaign against Japanese imports in 1937 and 1938 brought the war in China into Seattle shops. Federation leader Hugh DeLacy urged residents to distinguish imported goods from businesses owned by Japanese Americans, whose livelihoods suffered from the boycott. DeLacy won a congressional seat as a Democrat in 1944. The following March, delegates from 66 organizations met in Seattle and voted to dissolve the federation. [REF_389; REF_392]"
          ]
        }
      ],
      "sourceIds": [
        "REF_389",
        "REF_390",
        "REF_391",
        "REF_392"
      ],
      "relatedIds": [
        "aph-democratic-party-institutional-origins",
        "aph-nonpartisan-league-and-north-dakota-democratic-npl",
        "aph-communist-party-usa"
      ],
      "timelineYear": 1936,
      "indexedPeriod": {
        "from": 1935,
        "to": 1945
      }
    },
    {
      "id": "aph-texas-regulars",
      "title": "Texas Regulars",
      "aliases": [
        "Texas Regulars Party",
        "Texas Regular Democrats"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1944–1945",
      "scopeLabel": "Texas state electoral organization",
      "summary": "In 1944 Texans could vote for a slate of presidential electors with no named presidential candidate. The Texas Regulars used that ballot line to try to deny Franklin Roosevelt a fourth term.",
      "sections": [
        {
          "id": "aph-texas-regulars-1",
          "heading": "Who would the electors support?",
          "paragraphs": [
            "Conservative Texas Democrats first sought control of the electors listed on the Democratic ticket. They hoped to deprive Roosevelt of an Electoral College majority and send the choice to the House of Representatives. When the September state convention replaced those electors with Roosevelt supporters, the dissidents organized a separate ticket. [REF_393]"
          ]
        },
        {
          "id": "aph-texas-regulars-2",
          "heading": "A fight inside the Democratic electorate",
          "paragraphs": [
            "Senator W. Lee O’Daniel and Representative Martin Dies backed the effort. Opposition to organized labor and the New Deal went hand in hand with a defense of white supremacy. An Austin newspaper mocked the new party in a satirical birth announcement, a sign of how sharply the break divided Texas Democrats. [REF_393; REF_394]"
          ]
        },
        {
          "id": "aph-texas-regulars-3",
          "heading": "The count in November",
          "paragraphs": [
            "The House clerk recorded 135,439 votes for the Regulars, compared with 821,605 for the Democratic slate and 191,425 for the Republicans. The organization disbanded in spring 1945. Several of its leaders returned to third-party politics in 1948 as organizers of the Texas Dixiecrat campaign. [REF_128; REF_393]"
          ]
        }
      ],
      "sourceIds": [
        "REF_393",
        "REF_394",
        "REF_128"
      ],
      "relatedIds": [
        "aph-democratic-party-institutional-origins",
        "aph-states-rights-democratic-party-the-dixiecrats",
        "aph-jaybird-democratic-association"
      ],
      "timelineYear": 1944,
      "indexedPeriod": {
        "from": 1944,
        "to": 1945
      },
      "referenceNotes": [
        {
          "id": "REF_128",
          "note": "The Texas table counts the Regulars separately from both major parties.",
          "url": "https://clerk.house.gov/member_info/electionInfo/1944election.pdf#page=43"
        }
      ]
    },
    {
      "id": "aph-aloha-aina-party-of-hawaii",
      "title": "Aloha ʻĀina Party of Hawaiʻi",
      "aliases": [
        "Aloha Aina Party",
        "Aloha ʻĀina Party"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "2015–2023 · Organizing and ballot access",
      "scopeLabel": "Hawaiʻi state party",
      "summary": "Native Hawaiian organizers built a new ballot line around land stewardship, public accountability and the legacy of the overthrow of the Hawaiian Kingdom. Candidates stood for state and federal offices in 2020 and 2022.",
      "sections": [
        {
          "id": "aph-aloha-aina-party-of-hawaii-1",
          "heading": "From petition drives to Mauna Kea",
          "paragraphs": [
            "Donald Kaulia, Pua Ishibashi and Desmon Haumea began organizing in 2015. They fell short of the signatures needed in 2016 and 2018. Protests against the Thirty Meter Telescope on Mauna Kea gave the next drive fresh urgency. Haumea, a teacher arrested during the 2019 demonstrations, went on to seek a state House seat representing Puna. [REF_395; REF_396]"
          ]
        },
        {
          "id": "aph-aloha-aina-party-of-hawaii-2",
          "heading": "A first campaign in a pandemic",
          "paragraphs": [
            "In 2020 the party fielded twelve candidates for the state House, two for the state Senate and Jonathan Hoomanawanui for Congress. The slate included saxophonist Andy Sexton, who had spent years playing at other people’s political fundraisers. He challenged House majority leader Della Au Belatti in District 24. With Oʻahu under lockdown, Sexton turned to phone calls and help from friends and relatives. [REF_396; REF_397]"
          ]
        },
        {
          "id": "aph-aloha-aina-party-of-hawaii-3",
          "heading": "The next ballot",
          "paragraphs": [
            "In November 2022 the party ran Dan Decker for the U.S. Senate. He received 392 votes in Hawaiʻi County alone. After the election the state reviewed party vote totals and found that Aloha ʻĀina had fallen short of the threshold to keep its ballot qualification. Organizers seeking a place in the next election would have to gather signatures again. [REF_398; REF_399]"
          ]
        }
      ],
      "sourceIds": [
        "REF_395",
        "REF_396",
        "REF_397",
        "REF_398",
        "REF_399"
      ],
      "relatedIds": [
        "aph-hawaiian-independent-home-rule-party",
        "aph-reform-national-reform-and-national-liberal-parties-in-the-hawaiian-kingdom"
      ],
      "timelineYear": 2020,
      "indexedPeriod": {
        "from": 2015,
        "to": 2023
      }
    },
    {
      "id": "aph-workingmens-party-of-california",
      "title": "Workingmen’s Party of California",
      "aliases": [
        "Workingmen’s Party of California",
        "WPC",
        "California Workingmen’s Party"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "1877–1881",
      "scopeLabel": "California state party centered in San Francisco",
      "summary": "Denis Kearney’s party attacked concentrated wealth and campaigned to drive Chinese workers out of California. Its organizers helped shape a state constitutional convention and won municipal office in San Francisco.",
      "sections": [
        {
          "id": "aph-workingmens-party-of-california-1",
          "heading": "A platform for whom?",
          "paragraphs": [
            "About 150 people gathered on October 5, 1877, to organize a party in the wake of San Francisco’s anti-Chinese riots that summer. They made Kearney president. The platform called for breaking up large landholdings, taxing great fortunes and providing for poor families. It also singled out Chinese workers for removal, blaming them for the low wages that employers paid. [REF_400; REF_401]"
          ]
        },
        {
          "id": "aph-workingmens-party-of-california-2",
          "heading": "Who voted in the South of Market district?",
          "paragraphs": [
            "Party leader Frank Roney described supporters as small property owners. Hostile newspapers portrayed them as a disorderly crowd of unemployed men. Historian Neil Shumsky compared voter registers with directories and census records. He found strong support among recent European immigrants, especially the Irish. The records were hardest to match for workers who rented rooms and moved frequently. [REF_401]"
          ]
        },
        {
          "id": "aph-workingmens-party-of-california-3",
          "heading": "A convention and a city election",
          "paragraphs": [
            "Kearney and Roney had split into rival camps by the time delegates met in Sacramento in September 1878. The party nevertheless had a strong voice in the convention. Voters adopted a new constitution in May 1879, and that year the Workingmen elected a mayor in San Francisco. Disputes over alliances with Democrats and Greenbackers further divided the organization. By 1881 it had lost its electoral strength. [REF_401; REF_402]"
          ]
        }
      ],
      "sourceIds": [
        "REF_400",
        "REF_401",
        "REF_402"
      ],
      "relatedIds": [
        "aph-workingmen-s-parties-of-the-1820s-and-1830s",
        "aph-greenback-independent-and-greenback-labor-party",
        "aph-union-labor-party"
      ],
      "timelineYear": 1879,
      "indexedPeriod": {
        "from": 1877,
        "to": 1881
      }
    },
    {
      "id": "aph-union-labor-party-of-san-francisco",
      "title": "Union Labor Party of San Francisco",
      "aliases": [
        "San Francisco Union Labor Party",
        "ULP of San Francisco"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "1901–1911 mayoral campaigns",
      "scopeLabel": "Local party in San Francisco, California",
      "summary": "A waterfront strike helped put a union musician in the mayor’s office. Within four years the party had won every seat on the San Francisco Board of Supervisors.",
      "sections": [
        {
          "id": "aph-union-labor-party-of-san-francisco-1",
          "heading": "From the docks to the polls",
          "paragraphs": [
            "In 1901 San Francisco teamsters refused to haul baggage handled by strikebreakers. Their employers locked them out, and waterfront unions joined the fight. The stoppage reached across the bay to Oakland. The city sent police into the conflict, and the unions ran out of money after two months. Labor organizers carried the dispute into city politics by forming the Union Labor Party. [REF_403]"
          ]
        },
        {
          "id": "aph-union-labor-party-of-san-francisco-2",
          "heading": "A musician wins a three-way contest",
          "paragraphs": [
            "The party chose Eugene Schmitz, a union musician, to run for mayor against two established parties. A newspaper report in November 1901 credited him with a lead of more than 4,000 votes. The same returns show the limits of that first victory. Just three of the eighteen supervisors elected alongside Schmitz carried the Union Labor label, and Republicans took the offices of sheriff and treasurer. [REF_403; REF_404]"
          ]
        },
        {
          "id": "aph-union-labor-party-of-san-francisco-3",
          "heading": "A sweep and a comeback",
          "paragraphs": [
            "Union Labor won the mayoralty again in 1903 and in 1905, when its nominees swept all eighteen supervisory seats. A graft scandal damaged the party in 1907. Two years later building trades leader P. H. McCarthy won the mayoralty and the party regained a majority on the board. The reversal swept Sheriff Tom Finn into office. The party’s defeat in 1911 swept him out again. [REF_405; REF_406]"
          ]
        }
      ],
      "sourceIds": [
        "REF_403",
        "REF_404",
        "REF_405",
        "REF_406"
      ],
      "relatedIds": [
        "aph-union-labor-party",
        "aph-united-labor-party-and-the-henry-george-coalition",
        "aph-socialist-party-of-america"
      ],
      "timelineYear": 1905,
      "indexedPeriod": {
        "from": 1901,
        "to": 1911
      }
    },
    {
      "id": "aph-peoples-party-of-the-1970s",
      "title": "People’s Party of the 1970s",
      "aliases": [
        "People’s Party (1971)",
        "Peoples Party of 1972",
        "Benjamin Spock",
        "Margaret Wright",
        "Julius Hobson"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "1971–1977 national conventions and campaigns",
      "scopeLabel": "National coalition of left-wing parties",
      "summary": "The People’s Party that nominated pediatrician Benjamin Spock in 1972 grew out of opposition to the Vietnam War and organizing for equal rights. Its roots lay in the movements of the 1960s, several generations after the agrarian Populists.",
      "sections": [
        {
          "id": "aph-peoples-party-of-the-1970s-1",
          "heading": "A convention in St. Louis",
          "paragraphs": [
            "The party formed in 1971. The local Peace and Freedom organization helped bring about 200 delegates to St. Louis the following year. They debated a program that combined an end to the Vietnam War with universal health care and equal rights. The convention records preserve the committee work behind the nominations. [REF_407]"
          ]
        },
        {
          "id": "aph-peoples-party-of-the-1970s-2",
          "heading": "The pediatrician on the ballot",
          "paragraphs": [
            "Spock was already a household name for his advice to parents. By the time delegates formally nominated him, he had begun campaigning at his own expense. Activist Julius Hobson joined the ticket for vice president. In many states the campaign depended on voters writing in Spock’s name. [REF_407; REF_408]"
          ]
        },
        {
          "id": "aph-peoples-party-of-the-1970s-3",
          "heading": "Wright takes the lead",
          "paragraphs": [
            "At its 1975 convention, the party chose activist Margaret Wright to head the 1976 ticket. Spock became her running mate and used campaign appearances to explain the party’s health and tax proposals. In 1977 delegates met in New York to consider dissolving the national coalition. [REF_407; REF_409]"
          ]
        }
      ],
      "sourceIds": [
        "REF_407",
        "REF_408",
        "REF_409"
      ],
      "relatedIds": [
        "aph-peoples-party-or-populist-party",
        "aph-peace-and-freedom-party",
        "aph-citizens-party-of-the-commoner-era"
      ],
      "timelineYear": 1972,
      "indexedPeriod": {
        "from": 1971,
        "to": 1977
      }
    },
    {
      "id": "aph-national-states-rights-party",
      "title": "National States’ Rights Party",
      "aliases": [
        "National States Rights Party",
        "NSRP",
        "Faubus–Crommelin ticket",
        "Kasper–Stoner ticket"
      ],
      "sectionId": "aph-section-modern-national-parties-and-electoral-projects",
      "dateLabel": "Late 1950s to the mid-1980s",
      "scopeLabel": "National white supremacist party with state chapters",
      "summary": "The National States’ Rights Party combined opposition to racial integration with antisemitic organizing. It ran presidential tickets in 1960 and 1964 and reached a wider audience through its newspaper, The Thunderbolt.",
      "sections": [
        {
          "id": "aph-national-states-rights-party-1",
          "heading": "An organization of the late 1950s",
          "paragraphs": [
            "Historians and archival catalogs differ on where and when the party began. The Encyclopedia of Arkansas identifies competing accounts from Indiana, Tennessee and Kentucky in 1957 and 1958. Jesse B. Stoner served as national chairman, and Edward Fields directed the organization and edited The Thunderbolt. An FBI report summarized in the Arkansas account described both anti-Black racism and hostility to Jewish Americans as central to the party’s organizing. [REF_410; REF_411]"
          ]
        },
        {
          "id": "aph-national-states-rights-party-2",
          "heading": "A nomination without a campaign",
          "paragraphs": [
            "In March 1960 delegates meeting near Miamisburg, Ohio, nominated Arkansas governor Orval Faubus and retired admiral John Crommelin. Accounts differ over whether Faubus consented. He did no presidential campaigning, withdrew his name in Florida and endorsed Democrat John Kennedy. Yet supporters kept him on the Arkansas ballot, where he received 28,952 votes. Later Faubus publicly criticized the party’s defense of Adolf Eichmann. [REF_410; REF_413; REF_414]"
          ]
        },
        {
          "id": "aph-national-states-rights-party-3",
          "heading": "A shrinking electoral presence",
          "paragraphs": [
            "The 1964 ticket of John Kasper and Stoner received 2,965 votes in Arkansas. In 1968 party members supported George Wallace’s American Independent campaign. The organization continued publishing and maintaining chapters. The Encyclopedia of Arkansas puts active membership around 150 in 1970, compared with some 2,500 subscribers to The Thunderbolt. Internal divisions weakened the party, which dissolved in the 1980s. [REF_410; REF_411; REF_412; REF_415]"
          ]
        }
      ],
      "sourceIds": [
        "REF_410",
        "REF_411",
        "REF_412",
        "REF_413",
        "REF_414",
        "REF_415"
      ],
      "relatedIds": [
        "aph-states-rights-democratic-party-the-dixiecrats",
        "aph-american-independent-party-and-the-wallace-campaign",
        "aph-american-party-after-the-wallace-campaign"
      ],
      "timelineYear": 1960,
      "indexedPeriod": {
        "from": 1958,
        "to": 1985
      }
    },
    {
      "id": "aph-u-s-labor-party-and-the-larouche-campaign",
      "title": "U.S. Labor Party and the LaRouche campaign",
      "aliases": [
        "United States Labor Party",
        "US Labor Party",
        "USLP",
        "Lyndon LaRouche",
        "LaRouche–Evans ticket"
      ],
      "sectionId": "aph-section-modern-national-parties-and-electoral-projects",
      "dateLabel": "1974–1980, from state campaigns to the turn toward Democratic primaries",
      "scopeLabel": "National electoral organization of the LaRouche movement",
      "summary": "Lyndon LaRouche’s National Caucus of Labor Committees created the U.S. Labor Party. Its 1976 presidential campaign appeared under different names from state to state, complicating efforts to follow the ticket across the country.",
      "sections": [
        {
          "id": "aph-u-s-labor-party-and-the-larouche-campaign-1",
          "heading": "From a student caucus to a Senate race",
          "paragraphs": [
            "LaRouche’s followers had organized a labor committee inside Students for a Democratic Society. A dispute over the 1968 New York teachers’ strike helped drive them out. By 1974 Pat Ruckert was running for the U.S. Senate in Washington under the U.S. Labor label. His statement in the state voters’ pamphlet advocated expanding industrial production through nuclear fusion and promoted a conspiracy theory about the CIA’s role in economic policy. [REF_416; REF_417]"
          ]
        },
        {
          "id": "aph-u-s-labor-party-and-the-larouche-campaign-2",
          "heading": "One ticket, different ballot labels",
          "paragraphs": [
            "On October 25, 1976, United Press International reported that LaRouche had qualified for presidential ballots in 24 jurisdictions. Connecticut listed LaRouche and running mate Ronald Wayne Evans under U.S. Labor and recorded 1,789 votes for them. Minnesota recorded 543 votes for LaRouche under the label International Development Bank. A researcher searching state returns for the party name alone would miss those Minnesota votes. [REF_418; REF_419; REF_420]"
          ]
        },
        {
          "id": "aph-u-s-labor-party-and-the-larouche-campaign-3",
          "heading": "The campaign changes course",
          "paragraphs": [
            "A November 1976 press report preserved in Gerald Ford’s presidential papers describes a LaRouche television appearance attacking Jimmy Carter in hopes of helping Ford. Four years later LaRouche sought the Democratic nomination himself. His showing in Michigan’s May 1980 Democratic primary led to a dispute over his eligibility for federal matching funds. The appeals court upheld the Federal Election Commission’s decision that he had fallen short of the required vote share. [REF_421; REF_422]"
          ]
        }
      ],
      "sourceIds": [
        "REF_416",
        "REF_417",
        "REF_418",
        "REF_419",
        "REF_420",
        "REF_421",
        "REF_422"
      ],
      "relatedIds": [
        "aph-labor-party-of-the-1996-founding-convention",
        "aph-socialist-labor-party",
        "aph-communist-party-usa"
      ],
      "timelineYear": 1976,
      "indexedPeriod": {
        "from": 1974,
        "to": 1980
      }
    },
    {
      "id": "aph-better-for-america",
      "title": "Better for America",
      "aliases": [
        "Better for America Party",
        "Evan McMullin",
        "Nathan Johnson",
        "BFA"
      ],
      "sectionId": "aph-section-modern-national-parties-and-electoral-projects",
      "dateLabel": "2016 presidential election",
      "scopeLabel": "National presidential ballot project",
      "summary": "In Arkansas, voters could choose Evan McMullin on the Better for America line. In Utah, where he won more than a fifth of the vote, the election tables give him a different designation. The distinction matters when adding up party support.",
      "sections": [
        {
          "id": "aph-better-for-america-1",
          "heading": "Petitions before a ticket",
          "paragraphs": [
            "In 2016 Better for America circulated petitions to qualify as a party in Arkansas and New Mexico. On August 22 it announced that it would end further petitioning. Two days later it named McMullin and Nathan Johnson as its presidential and vice presidential nominees in Arkansas, where its ballot access covered the presidential race. [REF_423; REF_424]"
          ]
        },
        {
          "id": "aph-better-for-america-2",
          "heading": "A disputed signature count",
          "paragraphs": [
            "New Mexico initially rejected the party’s petition because officials found too few valid signatures. Better for America sued in state court in Santa Fe. In September the secretary of state agreed to recognize the party before the scheduled hearing. [REF_425]"
          ]
        },
        {
          "id": "aph-better-for-america-3",
          "heading": "Counting voters across state lines",
          "paragraphs": [
            "Arkansas certified 13,255 votes for McMullin and Johnson under Better for America. The Federal Election Commission’s Utah table records 243,690 votes for McMullin, or 21.54 percent, under the code UN. Counting all of his votes as Better for America votes would erase that difference between the two ballots. [REF_426; REF_427]"
          ]
        }
      ],
      "sourceIds": [
        "REF_423",
        "REF_424",
        "REF_425",
        "REF_426",
        "REF_427"
      ],
      "relatedIds": [
        "aph-john-anderson-s-national-unity-campaign",
        "aph-americans-elect",
        "aph-no-labels-and-the-2024-unity-ticket-project"
      ],
      "timelineYear": 2016,
      "indexedPeriod": {
        "from": 2016,
        "to": 2016
      }
    },
    {
      "id": "aph-a-connecticut-party",
      "title": "A Connecticut Party",
      "aliases": [
        "ACP",
        "Lowell Weicker",
        "Eunice Groark"
      ],
      "sectionId": "aph-section-additional-state-and-national-parties",
      "dateLabel": "1990 and 1994 campaigns, governorship through 1995",
      "scopeLabel": "Connecticut state party",
      "summary": "Lowell Weicker founded A Connecticut Party to run for governor in 1990. The former Republican senator beat both major-party nominees, then had to persuade a legislature divided over taxes to pass his budget.",
      "sections": [
        {
          "id": "aph-a-connecticut-party-1",
          "heading": "An independent with a party line",
          "paragraphs": [
            "Weicker’s congressional career had carried him from the House to three terms in the Senate as a Republican. His return to statewide office took a different route. He faced Republican John Rowland and Democrat Bruce Morrison. Connecticut’s election records list his running mate, Eunice Strong Groark, under the new party’s name. [REF_428; REF_429]"
          ]
        },
        {
          "id": "aph-a-connecticut-party-2",
          "heading": "A budget stalemate",
          "paragraphs": [
            "Weicker inherited a deficit of nearly a billion dollars. His budget director, William Cibes, had lost the Democratic primary after advocating a state income tax. Now he persuaded Weicker to propose one. The governor vetoed three budgets that omitted it. In August 1991 legislators approved a 4.5 percent income tax and cut the sales tax from 8 to 6 percent. [REF_428]"
          ]
        },
        {
          "id": "aph-a-connecticut-party-3",
          "heading": "Groark heads the ticket",
          "paragraphs": [
            "In 1994 the lieutenant governor moved to the top of the ticket with Audrey Rowe as her running mate. They drew 216,585 votes, or 18.88 percent. That second campaign gives a measure of the party’s support without its founder on the ballot. [REF_430]"
          ]
        }
      ],
      "sourceIds": [
        "REF_428",
        "REF_429",
        "REF_430"
      ],
      "relatedIds": [
        "aph-vermont-progressive-party",
        "aph-independence-reform-independence-alliance-party-of-minnesota",
        "aph-reform-party-of-the-united-states"
      ],
      "timelineYear": 1990,
      "indexedPeriod": {
        "from": 1990,
        "to": 1995
      }
    },
    {
      "id": "aph-we-the-people-party-of-north-carolina",
      "title": "We the People Party of North Carolina",
      "aliases": [
        "We The People NC",
        "WTP",
        "Kennedy and Shanahan",
        "Robert F. Kennedy Jr."
      ],
      "sectionId": "aph-section-additional-state-and-national-parties",
      "dateLabel": "2024 election and 2025 registration changes",
      "scopeLabel": "North Carolina state party",
      "summary": "We the People won a place on North Carolina’s ballot for Robert F. Kennedy Jr. in 2024. Weeks later his campaign fought to get his name taken off it. The party also nominated candidates for state and county offices.",
      "sections": [
        {
          "id": "aph-we-the-people-party-of-north-carolina-1",
          "heading": "Petitions and a convention",
          "paragraphs": [
            "County officials verified 18,309 signatures, exceeding the 13,865 required. When the state board recognized the party on July 16, it reported the choices made at a June convention. Kennedy and Nicole Shanahan headed the ticket. Jeff Scott sought a state Senate seat and Mark Ortiz ran for Rowan County commissioner. [REF_431]"
          ]
        },
        {
          "id": "aph-we-the-people-party-of-north-carolina-2",
          "heading": "Printing the ballots twice",
          "paragraphs": [
            "After suspending his presidential campaign, Kennedy asked to withdraw. The state board initially refused. County offices had prepared absentee ballots when the state Supreme Court ordered election officials to remove the presidential ticket. Counties had to arrange new print runs, delaying the first mailings. [REF_432; REF_433]"
          ]
        },
        {
          "id": "aph-we-the-people-party-of-north-carolina-3",
          "heading": "What happened to registered voters?",
          "paragraphs": [
            "When North Carolina certified the general election, We the People lost recognition under the state’s retention rules. In June 2025 the board announced that remaining registrants would move to unaffiliated status. The change applied to the North Carolina registration rolls. [REF_434]"
          ]
        }
      ],
      "sourceIds": [
        "REF_431",
        "REF_432",
        "REF_433",
        "REF_434"
      ],
      "relatedIds": [
        "aph-americans-elect",
        "aph-no-labels-and-the-2024-unity-ticket-project",
        "aph-natural-law-party",
        "aph-justice-for-all-party-of-north-carolina"
      ],
      "timelineYear": 2024,
      "indexedPeriod": {
        "from": 2024,
        "to": 2025
      }
    },
    {
      "id": "aph-justice-for-all-party-of-north-carolina",
      "title": "Justice for All Party of North Carolina",
      "aliases": [
        "Justice For All NC",
        "JFA",
        "Cornel West",
        "Melina Abdullah"
      ],
      "sectionId": "aph-section-additional-state-and-national-parties",
      "dateLabel": "2024 election and 2025 registration changes",
      "scopeLabel": "North Carolina state party",
      "summary": "North Carolina voters who signed a petition for a new party went to federal court in 2024. Their case put Cornel West and Melina Abdullah on the presidential ballot under the Justice for All name.",
      "sections": [
        {
          "id": "aph-justice-for-all-party-of-north-carolina-1",
          "heading": "Whose signatures counted?",
          "paragraphs": [
            "The state elections board questioned how outside groups had collected signatures and whether signers understood what the petition would accomplish. In July the board voted 3–2 against recognition. Three signers, Johnny Thomas Ortiz II, Jimmie Gregory Rogers Jr. and Weldon Murphy, challenged the decision. [REF_435; REF_436]"
          ]
        },
        {
          "id": "aph-justice-for-all-party-of-north-carolina-2",
          "heading": "A new choice on the form",
          "paragraphs": [
            "A federal judge granted part of the voters’ request for a preliminary injunction. On August 20 the board voted unanimously to recognize the party. The decision affected more than the presidential ballot. People with older registration forms could check the box marked “Other” and write in the party’s name. [REF_435; REF_437; REF_438]"
          ]
        },
        {
          "id": "aph-justice-for-all-party-of-north-carolina-3",
          "heading": "After certification",
          "paragraphs": [
            "The party fell short of North Carolina’s requirements for retaining recognition after the election. In June 2025 the board announced that voters still registered with Justice for All would become unaffiliated. Its notice left open the possibility of a new petition drive. [REF_434]"
          ]
        }
      ],
      "sourceIds": [
        "REF_435",
        "REF_436",
        "REF_437",
        "REF_438",
        "REF_434"
      ],
      "relatedIds": [
        "aph-peace-and-freedom-party",
        "aph-green-parties-and-the-green-party-of-the-united-states",
        "aph-no-labels-and-the-2024-unity-ticket-project",
        "aph-we-the-people-party-of-north-carolina"
      ],
      "timelineYear": 2024,
      "indexedPeriod": {
        "from": 2024,
        "to": 2025
      },
      "referenceNotes": [
        {
          "id": "REF_434",
          "note": "The state describes the loss of recognition and its consequences for registered voters."
        }
      ]
    },
    {
      "id": "aph-puerto-ricans-for-puerto-rico",
      "title": "Puerto Ricans for Puerto Rico",
      "aliases": [
        "Puertorriqueños por Puerto Rico",
        "Partido Puertorriqueños por Puerto Rico",
        "PPR"
      ],
      "sectionId": "aph-section-hawaiian-and-territorial-party-systems",
      "dateLabel": "2007–2012 · Islandwide campaigns",
      "scopeLabel": "Puerto Rico environmental party",
      "summary": "A coquí frog marked the ballot line of Puertorriqueños por Puerto Rico. Engineer Rogelio Figueroa used two campaigns for governor to argue that voters with different views of Puerto Rico’s political status could agree on how to manage land and energy.",
      "sections": [
        {
          "id": "aph-puerto-ricans-for-puerto-rico-1",
          "heading": "An engineer from Ceiba",
          "paragraphs": [
            "Figueroa grew up watching aircraft at the Roosevelt Roads naval base. He became an engineer and entrepreneur and took up environmental causes. When the election commission certified his party in May 2007, he proposed directing construction back into existing cities, protecting open land and making neighborhoods easier to navigate on foot. The party left the choice of a permanent constitutional status open. [REF_439; REF_440]"
          ]
        },
        {
          "id": "aph-puerto-ricans-for-puerto-rico-2",
          "heading": "Fifty-six candidates and no mayors",
          "paragraphs": [
            "Figueroa and resident commissioner nominee Carlos Velázquez headed a slate with 54 legislative candidates in November 2008. The party ran nobody for mayor in any of the 78 municipalities. That decision had consequences even inside polling places. Local election specialists told Primera Hora that mayoral campaigns usually supplied many of the volunteers who helped administer the vote. [REF_441]"
          ]
        },
        {
          "id": "aph-puerto-ricans-for-puerto-rico-3",
          "heading": "The second campaign",
          "paragraphs": [
            "Figueroa drew 53,693 votes for governor in 2008. Four years later the party’s platform proposed solar water heating, reforestation in cities and rural areas, and greater reliance on public transportation. The environmental program survived a second campaign, but much of the party’s electoral support disappeared. Its 2012 nominee received 6,668 votes. [REF_442; REF_443]"
          ]
        }
      ],
      "sourceIds": [
        "REF_439",
        "REF_440",
        "REF_441",
        "REF_442",
        "REF_443"
      ],
      "relatedIds": [
        "aph-popular-democratic-party-of-puerto-rico-ppd",
        "aph-new-progressive-party-of-puerto-rico-pnp",
        "aph-puerto-rican-independence-party-pip"
      ],
      "timelineYear": 2008,
      "indexedPeriod": {
        "from": 2007,
        "to": 2012
      }
    },
    {
      "id": "aph-working-peoples-party-of-puerto-rico",
      "title": "Working People’s Party of Puerto Rico",
      "aliases": [
        "Partido del Pueblo Trabajador",
        "PPT",
        "Puerto Rico Working People’s Party"
      ],
      "sectionId": "aph-section-hawaiian-and-territorial-party-systems",
      "dateLabel": "2012 and 2016 elections",
      "scopeLabel": "Puerto Rico labor and social reform party",
      "summary": "The Partido del Pueblo Trabajador ran historian Rafael Bernabe for governor twice. Its programs offered workers a say in what happened to a factory after its owners shut the doors.",
      "sections": [
        {
          "id": "aph-working-peoples-party-of-puerto-rico-1",
          "heading": "What to do with a closed factory",
          "paragraphs": [
            "In 2012 the PPT proposed letting workers at a closing business request the machinery and facilities to keep production going as a cooperative. A government office would assess the plan with them and recommend assistance. For people still on the job, the party proposed cutting the workweek to 35 hours with no loss of pay. [REF_444]"
          ]
        },
        {
          "id": "aph-working-peoples-party-of-puerto-rico-2",
          "heading": "Finding the capital",
          "paragraphs": [
            "The party returned to the problem of financing worker ownership in its 2016 program. It looked to savings and credit cooperatives for capital to start housing, farming and manufacturing ventures. In agriculture it proposed giving small growers the purchasing power of a larger enterprise by pooling orders for seed, fertilizer and equipment. The University of Puerto Rico’s cooperative studies institute also had a place in the plan. [REF_445]"
          ]
        },
        {
          "id": "aph-working-peoples-party-of-puerto-rico-3",
          "heading": "A different route to the Senate",
          "paragraphs": [
            "Bernabe received 18,312 votes for governor in 2012 and 5,430 in 2016. He later helped found the Citizens Victory Movement and ran for an at-large Senate seat under its banner in 2020. He won that race and became the delegation’s deputy floor leader, bringing a former minor-party gubernatorial candidate into the legislature through a broader organization. [REF_442; REF_446; DIR_112B]"
          ]
        }
      ],
      "sourceIds": [
        "REF_444",
        "REF_445",
        "REF_442",
        "REF_446",
        "DIR_112B"
      ],
      "relatedIds": [
        "aph-citizens-victory-movement-mvc-project-dignity-and-the-politics-of-alliance",
        "aph-puerto-rican-socialist-party-of-1915-and-republican-socialist-coalitions",
        "aph-puerto-rican-socialist-party-psp-1971-organization"
      ],
      "timelineYear": 2012,
      "indexedPeriod": {
        "from": 2012,
        "to": 2016
      },
      "referenceNotes": [
        {
          "id": "REF_442",
          "note": "The commission compares the number and percentage of PPT votes in 2012 and 2016.",
          "url": "https://ww2.ceepur.org/sites/ComisionEE/es-pr/Documents/Informe%20Estadistico%20EG2016%20-%20Parte2.pdf#page=92"
        },
        {
          "id": "DIR_112B",
          "note": "The Senate records Bernabe’s election at large and his selection as deputy leader of the MVC delegation."
        }
      ]
    }
  ];

  const directory = window.ATLAS_COMPANION;
  const profiles = new Map(directory.profiles.map(p => [p.id, p]));
  const themes = new Map(directory.sections.map(s => [s.id, s]));
  window.ATLAS_DATA.content.sources.push(...sources);
  for (const [id, references] of Object.entries(reading)) {
    const profile = profiles.get(id);
    profile.furtherReading = references.map(r => r.id);
    profile.referenceNotes = references.filter(r => r.note);
    profile.sourceIds.push(...profile.furtherReading);
  }
  for (const profile of additions) {
    profile.isAddition = true;
    profile.order = directory.profiles.length + 1;
    directory.profiles.push(profile);
    profiles.set(profile.id, profile);
    themes.get(profile.sectionId).profileIds.push(profile.id);
    for (const label of new Set([profile.title, ...profile.aliases])) {
      const normalized = label.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g, '');
      directory.aliasIndex.push({label, normalized, targetType: 'profile', targetId: profile.id});
    }
  }
  for (const profile of additions) {
    for (const id of profile.relatedIds) {
      const other = profiles.get(id);
      if (!other.relatedIds.includes(profile.id)) other.relatedIds.push(profile.id);
    }
  }
})();
