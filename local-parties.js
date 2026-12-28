/* Directory supplements. Keep source IDs stable when adding references. */
(() => {
  'use strict';
  const sources = [
    {
      "id": "LOCAL_001",
      "title": "George Troup",
      "publisher": "New Georgia Encyclopedia",
      "kind": "Party history research",
      "url": "https://www.georgiaencyclopedia.org/articles/government-politics/george-troup-1780-1856/",
      "description": "Covers the gubernatorial rivalry, the treaty controversy and Troup’s family connections.",
      "profiles": [
        "Troup and Clark Parties of Georgia"
      ]
    },
    {
      "id": "LOCAL_002",
      "title": "John Clark",
      "publisher": "New Georgia Encyclopedia",
      "kind": "Party history research",
      "url": "https://www.georgiaencyclopedia.org/articles/government-politics/john-clark-1766-1832",
      "description": "Follows Clark’s political base and the close contests in the legislature.",
      "profiles": [
        "Troup and Clark Parties of Georgia"
      ]
    },
    {
      "id": "LOCAL_003",
      "title": "Nineteenth-Century Georgia Newspapers",
      "publisher": "New Georgia Encyclopedia",
      "kind": "Party history research",
      "url": "https://www.georgiaencyclopedia.org/articles/arts-culture/nineteenth-century-georgia-newspapers/",
      "description": "Identifies the partisan press that sustained each camp.",
      "profiles": [
        "Troup and Clark Parties of Georgia"
      ]
    },
    {
      "id": "LOCAL_004",
      "title": "Apprentice Days, T. Butler King of Georgia",
      "publisher": "University of Georgia Press",
      "kind": "Party history research",
      "url": "https://ugapress.manifoldapp.org/read/t-butler-king-of-georgia/section/e7043846-fa3d-4816-8d70-135764910852",
      "description": "A study of King’s early career traces the factions into a new party system.",
      "profiles": [
        "Troup and Clark Parties of Georgia"
      ]
    },
    {
      "id": "LOCAL_005",
      "title": "Troup-Clark Political Feud",
      "publisher": "Georgia Historical Society",
      "kind": "Party history research",
      "url": "https://www.georgiahistory.com/ghmi_marker_updated/troup-clark-political-feud/",
      "description": "The historical marker recalls the change from legislative to popular election.",
      "profiles": [
        "Troup and Clark Parties of Georgia"
      ]
    },
    {
      "id": "LOCAL_006",
      "title": "Introduction to Kentucky Court History, Old Court and New Court",
      "publisher": "Kentucky Department for Libraries and Archives",
      "kind": "Party history research",
      "url": "https://kdla.ky.gov/Library-Support/Library-Staff-Development/Documents/Webinar-Attachments/Introduction%20to%20Kentucky%20Court%20History.pdf#page=30",
      "description": "The judicial history provides a chronology of the competing courts.",
      "profiles": [
        "Relief and Anti-Relief Parties of Kentucky"
      ]
    },
    {
      "id": "LOCAL_007",
      "title": "Old Court–New Court Struggle",
      "publisher": "Kentucky Historical Society via Kentucky General Assembly",
      "kind": "Party history research",
      "url": "https://apps.legislature.ky.gov/LegislativeMoments/moments04RS/11_web_leg_history.html",
      "description": "Pairs the legislative history with the 1825 Judge Breaking cartoon.",
      "profiles": [
        "Relief and Anti-Relief Parties of Kentucky"
      ]
    },
    {
      "id": "LOCAL_008",
      "title": "When Kentucky Had Two Courts of Appeals",
      "publisher": "Filson Club History Quarterly",
      "kind": "Party history research",
      "url": "https://filsonhistorical.org/wp-content/uploads/publicationpdfs/34-3-3_When-Kentucky-Had-Two-Courts-of-Appeals_Hilliard-Edward-H..pdf#page=8",
      "description": "Edward H. Hilliard reconstructs the reorganization and the dispute over court records.",
      "profiles": [
        "Relief and Anti-Relief Parties of Kentucky"
      ]
    },
    {
      "id": "LOCAL_009",
      "title": "The Kentucky Tragedy, Romance or Politics?",
      "publisher": "Filson Club History Quarterly",
      "kind": "Party history research",
      "url": "https://filsonhistorical.org/wp-content/uploads/publicationpdfs/48-1-3_The-Kentucky-Tragedy-Romance-of-Politics_Kimball-William-J..pdf#page=8",
      "description": "William J. Kimball places the court dispute in the political conflicts of the 1820s.",
      "profiles": [
        "Relief and Anti-Relief Parties of Kentucky"
      ]
    },
    {
      "id": "LOCAL_010",
      "title": "Pennsylvania Constitution of 1776",
      "publisher": "National Constitution Center",
      "kind": "Party history research",
      "url": "https://constitutioncenter.org/the-constitution/historic-document-library/detail/pennsylvania-constitution",
      "description": "Sections 1–3 and 19 describe the legislature and the distribution of executive power.",
      "profiles": [
        "Constitutionalists of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_011",
      "title": "Factional Relationships Between the Continental Congress and the State Legislatures",
      "publisher": "Proceedings of the Oklahoma Academy of Science",
      "kind": "Party history research",
      "url": "https://ojs.library.okstate.edu/osu/index.php/OAS/article/download/4534/4206#page=4",
      "description": "The author compares the constituencies of the rival parties with their choices for Congress.",
      "profiles": [
        "Constitutionalists of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_012",
      "title": "Introduction to the Ratification of the Constitution in Pennsylvania",
      "publisher": "Center for the Study of the American Constitution, University of Wisconsin–Madison",
      "kind": "Party history research",
      "url": "https://archive.csac.history.wisc.edu/Pennsylvania.pdf#page=2",
      "description": "The opening pages reconstruct the votes in the Council of Censors and the legislative struggle over the bank.",
      "profiles": [
        "Constitutionalists of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_013",
      "title": "General Assembly and Governor’s Office records",
      "publisher": "Pennsylvania State Archives",
      "kind": "Party history research",
      "url": "https://www.pa.gov/agencies/phmc/pa-state-archives/research-online/research-guides/environmental-resources-record-groups-7-13",
      "description": "The institutional histories explain the changes to both branches under the constitution of 1790.",
      "profiles": [
        "Constitutionalists of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_014",
      "title": "New York and the Politics of Central Banks, 1781 to the Federal Reserve Act",
      "publisher": "Federal Reserve Bank of Atlanta, via FRASER",
      "kind": "Party history research",
      "url": "https://fraser.stlouisfed.org/files/docs/historical/frbatl/wp/frbatl_wp_2003-42.pdf#page=4",
      "description": "The study describes the Pennsylvania bank charter fight and the fourteen-year renewal in 1787.",
      "profiles": [
        "Constitutionalists of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_015",
      "title": "The Revolution of 1817",
      "publisher": "Connecticut History, Connecticut Humanities",
      "kind": "Party history research",
      "url": "https://connecticuthistory.org/the-revolution-of-1817/",
      "description": "Nancy Finlay describes the New Haven convention and reproduces a Toleration ticket naming both candidates.",
      "profiles": [
        "Toleration Party of Connecticut"
      ]
    },
    {
      "id": "LOCAL_016",
      "title": "Connecticut Constitutional History, 1818 Constitution",
      "publisher": "Connecticut State Library",
      "kind": "Party history research",
      "url": "https://libguides.ctstatelibrary.org/law/connecticut-constitutional-history/1818",
      "description": "The library explains the colonial charter and the connection between church taxes and the constitutional convention.",
      "profiles": [
        "Toleration Party of Connecticut"
      ]
    },
    {
      "id": "LOCAL_017",
      "title": "Connecticut State Register and Manual, 2018",
      "publisher": "Connecticut Secretary of the State",
      "kind": "Party history research",
      "url": "https://portal.ct.gov/-/media/sots/register-manual-_-bluebook/rm_archive/ct-state-register-and-manual-2018.pdf#page=6",
      "description": "The bicentennial account identifies the two successful candidates and describes disestablishment.",
      "profiles": [
        "Toleration Party of Connecticut"
      ]
    },
    {
      "id": "LOCAL_018",
      "title": "1818 Constitution of the State of Connecticut",
      "publisher": "Connecticut Secretary of the State",
      "kind": "Party history research",
      "url": "https://portal.ct.gov/sots/register-manual/section-i/1818-constitution-of-the-state-of-connecticut",
      "description": "The official introduction records the referendum tally and proclamation before the text of the declaration of rights.",
      "profiles": [
        "Toleration Party of Connecticut"
      ]
    },
    {
      "id": "LOCAL_019",
      "title": "When Could You Vote in Suffield?",
      "publisher": "Suffield Historical Society",
      "kind": "Party history research",
      "url": "https://www.suffieldhistoricalsociety.org/blog/when-could-you-vote-in-suffield",
      "description": "The local history traces the racial restriction on voting introduced in the 1818 constitution.",
      "profiles": [
        "Toleration Party of Connecticut"
      ]
    },
    {
      "id": "LOCAL_020",
      "title": "The Tide Taken at the Flood",
      "publisher": "Providence College Digital Commons",
      "kind": "Party history research",
      "url": "https://digitalcommons.providence.edu/dorr_scholarship/14/",
      "description": "Caleb Troy Horton reconstructs the role of Providence’s Black community in winning suffrage.",
      "profiles": [
        "Law and Order Party of Rhode Island"
      ]
    },
    {
      "id": "LOCAL_021",
      "title": "Re-enfranchisement of Rhode Island Negroes",
      "publisher": "Rhode Island Historical Society, Rhode Island History, January 1971",
      "kind": "Party history research",
      "url": "https://www.rihs.org/assetts/files/publications/1971_Jan.pdf#page=14",
      "description": "The article follows Black political organizing and the vote on suffrage during the constitutional crisis.",
      "profiles": [
        "Law and Order Party of Rhode Island"
      ]
    },
    {
      "id": "LOCAL_022",
      "title": "Governor James Fenner",
      "publisher": "National Governors Association",
      "kind": "Party history research",
      "url": "https://www.nga.org/governor/james-fenner/",
      "description": "The biography traces Fenner’s changing political alliances and his final two terms.",
      "profiles": [
        "Law and Order Party of Rhode Island"
      ]
    },
    {
      "id": "LOCAL_023",
      "title": "The Disenchantment of Thomas W. Dorr",
      "publisher": "Rhode Island Historical Society, Rhode Island History, October 1958",
      "kind": "Party history research",
      "url": "https://www.rihs.org/assetts/files/publications/1958_Oct.pdf#page=7",
      "description": "The article describes the effect of the 1843 Law and Order victory on Dorr and his followers.",
      "profiles": [
        "Law and Order Party of Rhode Island"
      ]
    },
    {
      "id": "LOCAL_024",
      "title": "Governor Charles Jackson",
      "publisher": "National Governors Association",
      "kind": "Party history research",
      "url": "https://www.nga.org/governor/charles-jackson/",
      "description": "Jackson’s biography identifies the rival gubernatorial tickets and the legislation he signed in 1845.",
      "profiles": [
        "Law and Order Party of Rhode Island"
      ]
    },
    {
      "id": "LOCAL_025",
      "title": "Kansas Territory and the rival governments",
      "publisher": "Kansas Historical Society",
      "kind": "Party history research",
      "url": "https://www.kansashistory.gov/kansapedia/kansas-territory/12075",
      "description": "The account follows the disputed March election through the change of legislative control in 1857.",
      "profiles": [
        "Free-State Party of Kansas Territory"
      ]
    },
    {
      "id": "LOCAL_026",
      "title": "Call for district elections to the Free State Convention",
      "publisher": "Kansas Memory · Kansas Historical Society",
      "kind": "Party history research",
      "url": "https://www.kansasmemory.gov/item/90318",
      "description": "The surviving notice gives the dates and purpose of the elections for convention delegates.",
      "profiles": [
        "Free-State Party of Kansas Territory"
      ]
    },
    {
      "id": "LOCAL_027",
      "title": "Judge Lecompte and the Sack of Lawrence",
      "publisher": "Kansas Historical Quarterly",
      "kind": "Party history research",
      "url": "https://www.kansashistory.gov/p/judge-lecompte-and-the-sack-of-lawrence-1/13099",
      "description": "The article distinguishes the party convention at Big Springs from the statehood meeting at Topeka.",
      "profiles": [
        "Free-State Party of Kansas Territory"
      ]
    },
    {
      "id": "LOCAL_028",
      "title": "The diary of James R. Stewart, 1855",
      "publisher": "Kansas Historical Quarterly",
      "kind": "Party history research",
      "url": "https://www.kansashistory.gov/index.php?url=p%2Fkansas-historical-quarterly-the-diary-of-james-r-stewart-1%2F13090",
      "description": "Stewart recorded his own vote for Reeder, and the editors trace the two congressional elections in notes 38 and 40.",
      "profiles": [
        "Free-State Party of Kansas Territory"
      ]
    },
    {
      "id": "LOCAL_029",
      "title": "State elections before admission to the Union",
      "publisher": "Legislative Reference Bureau of Hawaii",
      "kind": "Party history research",
      "url": "https://lrb.hawaii.gov/wp-content/uploads/1951_StateElectionsPriorToAdmittanceIntoTheUnion.pdf",
      "description": "The Kansas case study recounts the rival delegate claims and the election of a governor under the Topeka constitution.",
      "profiles": [
        "Free-State Party of Kansas Territory"
      ]
    },
    {
      "id": "LOCAL_030",
      "title": "Kansas constitutions and the Topeka movement",
      "publisher": "Kansas Historical Society",
      "kind": "Party history research",
      "url": "https://www.kansashistory.gov/kansapedia/kansas-constitutions/16532",
      "description": "The constitutional history gives the ratification tally, restrictions on suffrage and outcome in Congress.",
      "profiles": [
        "Free-State Party of Kansas Territory"
      ]
    },
    {
      "id": "LOCAL_031",
      "title": "Jon Jeffrey Walker, The Intellectual Grounding of the San Francisco Committee of Vigilance",
      "publisher": "Portland State University",
      "kind": "Party history research",
      "url": "https://pdxscholar.library.pdx.edu/open_access_etds/1277/",
      "description": "Walker compares the two vigilance committees and explains why their different political legacies matter.",
      "profiles": [
        "People’s Party of San Francisco"
      ]
    },
    {
      "id": "LOCAL_032",
      "title": "The 1856 Committee of Vigilance and the People’s Party",
      "publisher": "California Supreme Court Historical Society",
      "kind": "Party history research",
      "url": "https://www.cschs.org/wp-content/uploads/2022/01/Legal-Hist-v.-6-Articles-Anti-Corruption-full-text.pdf#page=16",
      "description": "This legal history identifies the committee members and supporters who formed the municipal party.",
      "profiles": [
        "People’s Party of San Francisco"
      ]
    },
    {
      "id": "LOCAL_033",
      "title": "Lell Hawley Woolley, California, 1849–1913",
      "publisher": "Library of Congress",
      "kind": "Party history research",
      "url": "https://tile.loc.gov/storage-services/service/gdc/calbk/064.pdf#page=19",
      "description": "Woolley recalls the demand for resignations and the municipal election that followed.",
      "profiles": [
        "People’s Party of San Francisco"
      ]
    },
    {
      "id": "LOCAL_034",
      "title": "Charles A. Murdock, A Backward Glance at Eighty",
      "publisher": "Library of Congress",
      "kind": "Party history research",
      "url": "https://tile.loc.gov/storage-services/service/gdc/calbk/137.pdf#page=75",
      "description": "Murdock gives a reporter’s assessment of the supervisors and revisits spending under the consolidated government.",
      "profiles": [
        "People’s Party of San Francisco"
      ]
    },
    {
      "id": "LOCAL_035",
      "title": "Frank McCoppin in Outside Lands, October–December 2016",
      "publisher": "Western Neighborhoods Project",
      "kind": "Party history research",
      "url": "https://outsidelands.org/publications/sfwesthistory12.4.pdf#page=7",
      "description": "The neighborhood history places McCoppin’s election at the end of a string of People’s Party victories.",
      "profiles": [
        "People’s Party of San Francisco"
      ]
    },
    {
      "id": "LOCAL_036",
      "title": "Governor’s Gallery, Newton Booth",
      "publisher": "California State Library",
      "kind": "Party history research",
      "url": "https://governors.library.ca.gov/governor/newton-booth/",
      "description": "The state library explains the calico nickname and the constitutional controversy over Booth’s Senate election.",
      "profiles": [
        "People’s Independent Party of California"
      ]
    },
    {
      "id": "LOCAL_037",
      "title": "The Seeds of Radicalism, in Workers and Dissent in the Redwood Empire",
      "publisher": "Temple University Press",
      "kind": "Party history research",
      "url": "https://temple.manifoldapp.org/read/workers-and-dissent-in-the-redwood-empire/section/e23feb8f-6855-4201-a9de-b80aebb2c869",
      "description": "The chapter distinguishes Booth’s statewide effort from a parallel taxpayers’ ticket in Humboldt County.",
      "profiles": [
        "People’s Independent Party of California"
      ]
    },
    {
      "id": "LOCAL_038",
      "title": "The Life of Daniel Coit Gilman, California politics in 1873",
      "publisher": "University of California, Berkeley",
      "kind": "Party history research",
      "url": "https://digicoll.lib.berkeley.edu/record/81315/files/gilmanlife.pdf#page=16",
      "description": "The account describes the alliance that took the People’s Independent name during the railroad subsidy dispute.",
      "profiles": [
        "People’s Independent Party of California"
      ]
    },
    {
      "id": "LOCAL_039",
      "title": "Governor Newton Booth",
      "publisher": "National Governors Association",
      "kind": "Party history research",
      "url": "https://www.nga.org/governor/newton-booth/",
      "description": "The biography records the dates of Booth’s resignation and transfer to the Senate.",
      "profiles": [
        "People’s Independent Party of California"
      ]
    },
    {
      "id": "LOCAL_040",
      "title": "California senators",
      "publisher": "U.S. Senate",
      "kind": "Party history research",
      "url": "https://www.senate.gov/states/CA/senators.htm?os=app",
      "description": "The Senate roster identifies Booth’s affiliation and the six-year term that began in March 1875.",
      "profiles": [
        "People’s Independent Party of California"
      ]
    },
    {
      "id": "LOCAL_041",
      "title": "Patrick C. Tonner and Los Angeles County politics",
      "publisher": "Workman and Temple Family Homestead Museum",
      "kind": "Party history research",
      "url": "https://homesteadmuseum.blog/2026/04/23/tres-hermanos-hike-postview-some-history-of-tonner-canyon-namesake-patrick-c-tonner-1844-1900-part-one/",
      "description": "The museum reconstructs the convention at which Tonner backed Temple for county treasurer.",
      "profiles": [
        "People’s Independent Party of California"
      ]
    },
    {
      "id": "LOCAL_042",
      "title": "The Citizens’ League Mayor, History of New Orleans, chapter 33",
      "publisher": "John Smith Kendall via University of Chicago",
      "kind": "Party history research",
      "url": "https://penelope.uchicago.edu/Thayer/E/Gazetteer/Places/America/United_States/Louisiana/New_Orleans/_Texts/KENHNO/33%2A.html",
      "description": "Kendall supplies the ward organizing story and the vote totals.",
      "profiles": [
        "Citizens’ League of New Orleans"
      ]
    },
    {
      "id": "LOCAL_043",
      "title": "Paul Capdevielle, Mayor, History of New Orleans, chapter 34",
      "publisher": "John Smith Kendall via University of Chicago",
      "kind": "Party history research",
      "url": "https://penelope.uchicago.edu/Thayer/E/Gazetteer/Places/America/United_States/Louisiana/New_Orleans/_Texts/KENHNO/34%2A.html",
      "description": "Follows the return of the regular Democrats in 1900.",
      "profiles": [
        "Citizens’ League of New Orleans"
      ]
    },
    {
      "id": "LOCAL_044",
      "title": "New Orleans Incorporated",
      "publisher": "New Orleans City Archives and Special Collections",
      "kind": "Party history research",
      "url": "https://nolacityarchives.org/2024/02/28/new-orleans-incorporated/",
      "description": "Compares city charters and the council established in 1896.",
      "profiles": [
        "Citizens’ League of New Orleans"
      ]
    },
    {
      "id": "LOCAL_045",
      "title": "Mayor Walter C. Flower records",
      "publisher": "New Orleans City Archives and Special Collections",
      "kind": "Party history research",
      "url": "https://archivesnolalibrary.as.atlas-sys.com/repositories/2/resources/537",
      "description": "The collection guide describes records of Flower’s administration.",
      "profiles": [
        "Citizens’ League of New Orleans"
      ]
    },
    {
      "id": "LOCAL_046",
      "title": "Progressive Civic Development and Political Conflict in New Orleans, 1896–1912",
      "publisher": "Louisiana State University",
      "kind": "Party history research",
      "url": "https://repository.lsu.edu/gradschool_disstheses/6939/",
      "description": "Robert Louis Dupont examines competition between the regular organization and civic reformers.",
      "profiles": [
        "Citizens’ League of New Orleans"
      ]
    },
    {
      "id": "LOCAL_047",
      "title": "Our History",
      "publisher": "Citizens Union",
      "kind": "Party history research",
      "url": "https://citizensunion.org/history/",
      "description": "The organization dates its two Low campaigns, decision to leave party politics and first voter guide.",
      "profiles": [
        "Citizens Union of New York City"
      ]
    },
    {
      "id": "LOCAL_048",
      "title": "Citizens’ Union names Low for mayor, September 15, 1897",
      "publisher": "University of South Carolina, Historical Newspapers",
      "kind": "Party history research",
      "url": "https://historicnewspapers.sc.edu/lccn/sn84026853/1897-09-15/ed-1/seq-6/ocr/",
      "description": "A contemporary report describes the nomination committee and the Brooklyn request to wait.",
      "profiles": [
        "Citizens Union of New York City"
      ]
    },
    {
      "id": "LOCAL_049",
      "title": "Guide to the records of Mayor Seth Low, 1902–1903",
      "publisher": "New York City Municipal Archives",
      "kind": "Party history research",
      "url": "https://www.nyc.gov/assets/records/pdf/OM-SL_REC0009_Finding%20Aid-MASTER.pdf#page=3",
      "description": "The guide lists the two parties behind Low and the municipal departments represented in his papers.",
      "profiles": [
        "Citizens Union of New York City"
      ]
    },
    {
      "id": "LOCAL_050",
      "title": "Raymond V. Ingersoll Collection",
      "publisher": "Center for Brooklyn History, via NYU",
      "kind": "Party history research",
      "url": "https://findingaids.library.nyu.edu/cbh/bcms_0061/",
      "description": "The biographical note follows a down-ballot candidate from settlement work to his brief judicial career.",
      "profiles": [
        "Citizens Union of New York City"
      ]
    },
    {
      "id": "LOCAL_051",
      "title": "Citizens Union, Republican, and City Club of New York ephemera collection",
      "publisher": "New York Public Library",
      "kind": "Party history research",
      "url": "https://archives.nypl.org/lhg/188388",
      "description": "The finding aid describes campaign material and the joint anti-Tammany ticket of 1901.",
      "profiles": [
        "Citizens Union of New York City"
      ]
    },
    {
      "id": "LOCAL_052",
      "title": "Seventy’s City Party",
      "publisher": "Committee of Seventy",
      "kind": "Party history research",
      "url": "https://seventy.org/about-us/our-history/seventys-city-party/",
      "description": "The sponsoring organization recounts the gas controversy, six election campaigns and the decision to disband.",
      "profiles": [
        "City Party of Philadelphia"
      ]
    },
    {
      "id": "LOCAL_053",
      "title": "Republican Bosses and Machines",
      "publisher": "Committee of Seventy",
      "kind": "Party history research",
      "url": "https://seventy.org/about-us/our-history/republican-bosses-and-machines/",
      "description": "The history details street-cleaning contracts and campaign finance in the Vare organization.",
      "profiles": [
        "City Party of Philadelphia"
      ]
    },
    {
      "id": "LOCAL_054",
      "title": "Philadelphia reform convention, September 21, 1905, page 3",
      "publisher": "Morning Oregonian, University of Oregon Libraries",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1905-09-21/ed-1/seq-3/",
      "description": "A Philadelphia dispatch names the nominees, describes the march and reports the Democratic endorsement.",
      "profiles": [
        "City Party of Philadelphia"
      ]
    },
    {
      "id": "LOCAL_055",
      "title": "Edwin Owen Lewis Papers",
      "publisher": "National Park Service, Independence National Historical Park",
      "kind": "Party history research",
      "url": "https://www.nps.gov/inde/learn/historyculture/archives-findingaids-lewis.htm",
      "description": "The biographical note records Lewis’s change of party, campaign duties and election in the 27th Ward.",
      "profiles": [
        "City Party of Philadelphia"
      ]
    },
    {
      "id": "LOCAL_056",
      "title": "Philadelphia gas lease proposal withdrawn, May 28, 1905",
      "publisher": "Sunday Oregonian, University of Oregon Libraries",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83045782/1905-05-28/ed-1/seq-1/",
      "description": "The front-page report recounts the utility’s withdrawal after public opposition and the mayor’s veto.",
      "profiles": [
        "City Party of Philadelphia"
      ]
    },
    {
      "id": "LOCAL_057",
      "title": "Contractor Bosses, 1880s to 1930s",
      "publisher": "Encyclopedia of Greater Philadelphia, Rutgers University–Camden",
      "kind": "Party history research",
      "url": "https://philadelphiaencyclopedia.org/essays/contractor-bosses-1880s-to-1930s/",
      "description": "A section on the Vare brothers traces the rise of their contracting business in South Philadelphia.",
      "profiles": [
        "City Party of Philadelphia"
      ]
    },
    {
      "id": "LOCAL_058",
      "title": "Seattle waterfront historic context study",
      "publisher": "City of Seattle",
      "kind": "Party history research",
      "url": "https://www.seattle.gov/documents/Departments/Neighborhoods/HistoricPreservation/HistoricResourcesSurvey/context-waterfront.pdf#page=33",
      "description": "The city’s historical survey traces the Municipal Ownership League into the election campaign and the City Party.",
      "profiles": [
        "Municipal Ownership Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_059",
      "title": "Municipal Ownership Movement",
      "publisher": "HistoryLink",
      "kind": "Party history research",
      "url": "https://www.historylink.org/File/1738",
      "description": "The essay explains Seattle’s efforts to bring water, electricity and transit under public control.",
      "profiles": [
        "Municipal Ownership Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_060",
      "title": "The dispute over Seattle’s municipal convention",
      "publisher": "The Socialist, April 7, 1906",
      "kind": "Party history research",
      "url": "https://www.marxists.org/history/usa/pubs/thesocialist-seattle/060407-seattlesocialist-v06n289.pdf#page=2",
      "description": "The party press prints the motion seeking disciplinary action over the pledge to support the municipal ticket.",
      "profiles": [
        "Municipal Ownership Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_061",
      "title": "The Seattle election, March 8, 1906",
      "publisher": "Morning Oregonian, via University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1906-03-08/ed-1/seq-8/",
      "description": "An editorial describes the Democratic withdrawal and the rival positions on municipal ownership.",
      "profiles": [
        "Municipal Ownership Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_062",
      "title": "Election dispatch, March 7, 1906",
      "publisher": "Morning Oregonian, via University of Oregon",
      "kind": "Party history research",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1906-03-07/ed-1/seq-1/",
      "description": "The first report from Seattle prematurely gave the mayoral race to Riplinger.",
      "profiles": [
        "Municipal Ownership Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_063",
      "title": "General and special elections",
      "publisher": "Seattle Municipal Archives",
      "kind": "Party history research",
      "url": "https://seattle.gov/city-archives/seattle-facts/historical-election-results",
      "description": "See the July 1886 and 1887 entries for the two races involving William Shoudy and the March 1906 entry for the Municipal Ownership ticket. The city lists votes by office and candidate.",
      "profiles": [
        "Municipal Ownership Party of Seattle",
        "People’s Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_064",
      "title": "Mayors, 1890–1948",
      "publisher": "Seattle Municipal Archives",
      "kind": "Party history research",
      "url": "https://seattle.gov/city-archives/seattle-facts/city-officials/mayors/mayors-1890-1948",
      "description": "The municipal roster records Moore’s underlying affiliation and the start of his term on March 19.",
      "profiles": [
        "Municipal Ownership Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_065",
      "title": "The Independent Voters Association and the seven referrals",
      "publisher": "North Dakota Studies",
      "kind": "Party history research",
      "url": "https://www.ndstudies.gov/gr8/content/unit-iii-waves-development-1861-1920/lesson-4-alliances-and-conflicts/topic-7-nonpartisan-league-and-iva/section-5-dissension-independent-voters-association",
      "description": "The lesson reproduces campaign literature and explains which laws the association put before voters.",
      "profiles": [
        "Independent Voters Association of North Dakota"
      ]
    },
    {
      "id": "LOCAL_066",
      "title": "The Nonpartisan League faces a statewide challenge",
      "publisher": "North Dakota Studies",
      "kind": "Party history research",
      "url": "https://www.ndstudies.gov/gr8/content/unit-iv-modern-north-dakota-1921-present/lesson-4-alliances-and-conflicts/topic-2-two-party-political-system/section-2-end-npl",
      "description": "The election account distinguishes the vote on officeholders from the vote on the bank.",
      "profiles": [
        "Independent Voters Association of North Dakota"
      ]
    },
    {
      "id": "LOCAL_067",
      "title": "The recall amendment and the 1921 petitions",
      "publisher": "North Dakota Studies",
      "kind": "Party history research",
      "url": "https://www.ndstudies.gov/gr8/content/unit-iii-waves-development-1861-1920/lesson-4-alliances-and-conflicts/topic-6-progressive-movements/section-3-recall",
      "description": "A contemporary newspaper report and the amendment explain how North Dakotans gained the power to recall a governor.",
      "profiles": [
        "Independent Voters Association of North Dakota"
      ]
    },
    {
      "id": "LOCAL_068",
      "title": "Frazier recalled, but program is saved",
      "publisher": "North Dakota State Library · Digital Horizons",
      "kind": "Party history research",
      "url": "https://digitalhorizonsonline.org/digital/collection/ppf/id/26130/",
      "description": "A report from the League’s side describes the close election and its plans for the next campaign.",
      "profiles": [
        "Independent Voters Association of North Dakota"
      ]
    },
    {
      "id": "LOCAL_069",
      "title": "Governor Ragnvald A. Nestos",
      "publisher": "State Historical Society of North Dakota",
      "kind": "Party history research",
      "url": "https://history.nd.gov/exhibits/governors/governors13.html",
      "description": "The official biography records Nestos’s inauguration and his years in office.",
      "profiles": [
        "Independent Voters Association of North Dakota"
      ]
    },
    {
      "id": "LOCAL_070",
      "title": "Governor Arthur G. Sorlie",
      "publisher": "State Historical Society of North Dakota",
      "kind": "Party history research",
      "url": "https://history.nd.gov/exhibits/governors/governors14.html",
      "description": "Sorlie’s biography describes the 1924 contest between the League and the Independent Voters Association.",
      "profiles": [
        "Independent Voters Association of North Dakota"
      ]
    },
    {
      "id": "LOCAL_071",
      "title": "Citizens Charter Association",
      "publisher": "Texas State Historical Association",
      "kind": "Party history research",
      "url": "https://www.tshaonline.org/handbook/entries/citizens-charter-association",
      "description": "Recounts the charter campaign and tracks the slates that controlled the council.",
      "profiles": [
        "Citizens Charter Association of Dallas"
      ]
    },
    {
      "id": "LOCAL_072",
      "title": "Dallas governmental systems",
      "publisher": "City of Dallas",
      "kind": "Party history research",
      "url": "https://dallascityhall.com/government/citysecretary/archives/Pages/Archives_14-1gov.aspx",
      "description": "Dates the changes in city government and representation.",
      "profiles": [
        "Citizens Charter Association of Dallas"
      ]
    },
    {
      "id": "LOCAL_073",
      "title": "Democratic Progressive Voters League",
      "publisher": "Texas State Historical Association",
      "kind": "Party history research",
      "url": "https://www.tshaonline.org/handbook/entries/democratic-progressive-voters-league",
      "description": "Describes Black voter organizing and cooperation with Forward Dallas.",
      "profiles": [
        "Citizens Charter Association of Dallas"
      ]
    },
    {
      "id": "LOCAL_074",
      "title": "A Champion for the Chicano Community, Anita N. Martínez",
      "publisher": "University of North Texas",
      "kind": "Party history research",
      "url": "https://digital.library.unt.edu/ark%3A/67531/metadc84190/m2/1/high_res_d/thesis.pdf#page=99",
      "description": "Katherine Reguero Cloer examines Martínez’s route to office and work on the council.",
      "profiles": [
        "Citizens Charter Association of Dallas"
      ]
    },
    {
      "id": "LOCAL_075",
      "title": "Wise v. Lipscomb, 437 U.S. 535 (1978)",
      "publisher": "U.S. Supreme Court via Cornell Legal Information Institute",
      "kind": "Party history research",
      "url": "https://www.law.cornell.edu/supremecourt/text/437/535",
      "description": "Sets out the litigation over at-large elections and the adoption of the eight-three plan.",
      "profiles": [
        "Citizens Charter Association of Dallas"
      ]
    },
    {
      "id": "LOCAL_076",
      "title": "Re-Assessing San Francisco’s Government Design, Cambridge comparison",
      "publisher": "Rose Institute of State and Local Government, Claremont McKenna College",
      "kind": "Party history research",
      "url": "https://www.cmc.edu/sites/default/files/Together-SF-Report_081723_DIGITAL-1.pdf#page=28",
      "description": "The comparative study dates the association’s competitive council slates from 1945 to 2003.",
      "profiles": [
        "Cambridge Civic Association"
      ]
    },
    {
      "id": "LOCAL_077",
      "title": "Cambridge Municipal Elections",
      "publisher": "City of Cambridge Election Commission",
      "kind": "Party history research",
      "url": "https://www.cambridgema.gov/departments/electioncommission/cambridgemunicipalelections",
      "description": "The city explains the council’s composition, ballot rankings and transfers during the count.",
      "profiles": [
        "Cambridge Civic Association"
      ]
    },
    {
      "id": "LOCAL_078",
      "title": "Seeking #1, Winning Under Proportional Representation",
      "publisher": "The Harvard Crimson, November 4, 1991",
      "kind": "Party history research",
      "url": "https://www.thecrimson.com/article/1991/11/4/seeking-1-winning-under-proportional-representation/",
      "description": "Candidates discuss the value of second choices and the association’s slate strategy.",
      "profiles": [
        "Cambridge Civic Association"
      ]
    },
    {
      "id": "LOCAL_079",
      "title": "Forty Years With America’s Oldest Municipal Party",
      "publisher": "The Harvard Crimson, November 4, 1985",
      "kind": "Party history research",
      "url": "https://www.thecrimson.com/article/1985/11/4/forty-years-with-americas-oldest-municipal/",
      "description": "Members recall the split over urban renewal and the association’s work on housing and highway plans.",
      "profiles": [
        "Cambridge Civic Association"
      ]
    },
    {
      "id": "LOCAL_080",
      "title": "Cambridge Civic Association Flounders in Search of Platform",
      "publisher": "The Harvard Crimson, June 8, 1995",
      "kind": "Party history research",
      "url": "https://www.thecrimson.com/article/1995/6/8/cambridge-civic-association-flounders-in-search/",
      "description": "A contemporary account covers the mayoral vote and the consequences of losing rent control.",
      "profiles": [
        "Cambridge Civic Association"
      ]
    },
    {
      "id": "LOCAL_081",
      "title": "Bumpy road to city’s current form of government",
      "publisher": "San Antonio Express-News via MySA",
      "kind": "Party history research",
      "url": "https://www.mysanantonio.com/opinion/commentary/article/Bumpy-road-to-city-s-current-form-of-government-6223668.php",
      "description": "A retrospective follows the league from its formation through the change to district elections.",
      "profiles": [
        "Good Government League of San Antonio"
      ]
    },
    {
      "id": "LOCAL_082",
      "title": "Lila May Banks Cockrell",
      "publisher": "Texas State Historical Association",
      "kind": "Party history research",
      "url": "https://www.tshaonline.org/handbook/entries/cockrell-lila-may-banks",
      "description": "Traces Cockrell’s council service and mayoral campaigns.",
      "profiles": [
        "Good Government League of San Antonio"
      ]
    },
    {
      "id": "LOCAL_083",
      "title": "Felix Benjamin Treviño",
      "publisher": "Texas State Historical Association",
      "kind": "Party history research",
      "url": "https://www.tshaonline.org/handbook/entries/trevino-felix-benjamin",
      "description": "Examines the councilman’s West Side work and his relationship with the league.",
      "profiles": [
        "Good Government League of San Antonio"
      ]
    },
    {
      "id": "LOCAL_084",
      "title": "Why Lila Cockrell Was One of the Most Important San Antonio Mayors",
      "publisher": "San Antonio Report",
      "kind": "Party history research",
      "url": "https://sanantonioreport.org/why-lila-cockrell-was-one-of-the-most-important-san-antonio-mayors-of-the-20th-century/",
      "description": "Places the 1975 election in the transition to district representation.",
      "profiles": [
        "Good Government League of San Antonio"
      ]
    },
    {
      "id": "LOCAL_085",
      "title": "The City Elections",
      "publisher": "The Texas Observer",
      "kind": "Party history research",
      "url": "https://issues.texasobserver.org/pdf/ustxtxb_obs_1965_04_16_issue.pdf#page=14",
      "description": "Contemporary reporting examines the business groups behind municipal tickets.",
      "profiles": [
        "Good Government League of San Antonio"
      ]
    },
    {
      "id": "LOCAL_086",
      "title": "National Democratic Party of Alabama",
      "publisher": "Encyclopedia of Alabama",
      "kind": "Party history research",
      "url": "https://encyclopediaofalabama.org/article/national-democratic-party-of-alabama-ndpa/",
      "description": "Traces the convention, the eagle emblem and the eventual dissolution of the party.",
      "profiles": [
        "National Democratic Party of Alabama"
      ]
    },
    {
      "id": "LOCAL_087",
      "title": "John L. Cashin Jr.",
      "publisher": "Encyclopedia of Alabama",
      "kind": "Party history research",
      "url": "https://encyclopediaofalabama.org/article/john-l-cashin-jr/",
      "description": "Follows the Huntsville dentist from local organizing into the 1970 race for governor.",
      "profiles": [
        "National Democratic Party of Alabama"
      ]
    },
    {
      "id": "LOCAL_088",
      "title": "Hadnott v. Amos, 394 U.S. 358 (1969)",
      "publisher": "U.S. Supreme Court via GovInfo",
      "kind": "Party history research",
      "url": "https://www.govinfo.gov/content/pkg/USREPORTS-394/pdf/USREPORTS-394-358.pdf#page=4",
      "description": "The opinion explains why Greene County had to hold another election.",
      "profiles": [
        "National Democratic Party of Alabama"
      ]
    },
    {
      "id": "LOCAL_089",
      "title": "Guide to the Hardy Frye Collection",
      "publisher": "Auburn University Libraries",
      "kind": "Party history research",
      "url": "https://www.lib.auburn.edu/archive/find-aid/621.htm",
      "description": "Identifies interviews with Cashin and Branch for further research.",
      "profiles": [
        "National Democratic Party of Alabama"
      ]
    },
    {
      "id": "LOCAL_090",
      "title": "Greene County celebrates its 55th Freedom Day",
      "publisher": "Greene County Democrat",
      "kind": "Party history research",
      "url": "https://greenecodemocrat.com/2024/08/02/greene-county-celebrates-55th-freedom-day-to-commemorate-special-election-of-july-29-1965-when-black-people-took-control-of-the-county-commission-and-school-board/",
      "description": "A local account of the results and the county’s commemoration of the vote.",
      "profiles": [
        "National Democratic Party of Alabama"
      ]
    },
    {
      "id": "LOCAL_091",
      "title": "Guide to the DC Statehood Party Records, 1970–1986",
      "publisher": "DC History Center",
      "kind": "Party history research",
      "url": "https://dchistory.org/assets/uploads/ms0816.pdf#page=5",
      "description": "Describes the party papers and identifies the organizing campaigns documented in the collection.",
      "profiles": [
        "D.C. Statehood Party"
      ]
    },
    {
      "id": "LOCAL_092",
      "title": "The Minister and the Hell-Raiser",
      "publisher": "WETA, Boundary Stones",
      "kind": "Party history research",
      "url": "https://boundarystones.weta.org/2021/04/20/minister-and-hell-raiser-origins-modern-statehood-movement",
      "description": "Reconstructs the contest between Fauntroy and Hobson and explains the proposed federal district.",
      "profiles": [
        "D.C. Statehood Party"
      ]
    },
    {
      "id": "LOCAL_093",
      "title": "Statehood Party Loses Political Clout",
      "publisher": "The Washington Post",
      "kind": "Party history research",
      "url": "https://www.washingtonpost.com/archive/local/1979/03/01/statehood-party-loses-political-clout/1704b606-7cfd-4ad8-bcb7-fef0de9fda35/?isMobile=1",
      "description": "A contemporary assessment of the party’s council position and its organizing difficulties.",
      "profiles": [
        "D.C. Statehood Party"
      ]
    },
    {
      "id": "LOCAL_094",
      "title": "Hilda Mason Special Election Campaign",
      "publisher": "Smithsonian Institution",
      "kind": "Party history research",
      "url": "https://access.si.edu/object/acm_2016.0006.0008",
      "description": "A campaign object from the election to fill Hobson’s seat.",
      "profiles": [
        "D.C. Statehood Party"
      ]
    },
    {
      "id": "LOCAL_095",
      "title": "Ballot status history of the D.C. Statehood Green Party",
      "publisher": "Green Party of the United States",
      "kind": "Party history research",
      "url": "https://gpus.org/ballot-status-history-d-c-statehood-green-party/",
      "description": "The successor organization records the 1999 merger and ballot history.",
      "profiles": [
        "D.C. Statehood Party"
      ]
    },
    {
      "id": "LOCAL_096",
      "title": "DC Statehood Greens remember Hilda Mason",
      "publisher": "D.C. Statehood Green Party",
      "kind": "Party history research",
      "url": "https://www.gp.org/dc_statehood_greens_mourn_hilda_mason",
      "description": "A party tribute recounts Mason’s service and the constitutional convention campaign.",
      "profiles": [
        "D.C. Statehood Party"
      ]
    },
    {
      "id": "LOCAL_097",
      "title": "Ellen McCormack, two-time pro-life candidate for president, dead at 84",
      "publisher": "Catholic News Service, Archdiocese of Baltimore",
      "kind": "Party history research",
      "url": "https://www.archbalt.org/ellen-mccormack-two-time-pro-life-candidate-for-president-dead-at-84/?print=print",
      "description": "The obituary traces the Long Island committee and McCormack’s bid for lieutenant governor in 1978.",
      "profiles": [
        "Right to Life Party of New York"
      ]
    },
    {
      "id": "LOCAL_098",
      "title": "President and Vice President, Ellen McCormack",
      "publisher": "Center for American Women and Politics, Rutgers University",
      "kind": "Party history research",
      "url": "https://cawp.rutgers.edu/federal-executive-president-and-vice-president",
      "description": "The presidential candidate list documents federal campaign funding and McCormack’s 1980 nomination.",
      "profiles": [
        "Right to Life Party of New York"
      ]
    },
    {
      "id": "LOCAL_099",
      "title": "N.Y. Right to Life Party Still Runs Candidates",
      "publisher": "Ballot Access News, June 23, 2008",
      "kind": "Party history research",
      "url": "https://ballot-access.org/2008/06/23/ny-right-to-life-party-still-runs-candidates/",
      "description": "Richard Winger reports the gubernatorial vote and later petition campaigns in the Ninth Judicial District.",
      "profiles": [
        "Right to Life Party of New York"
      ]
    },
    {
      "id": "LOCAL_100",
      "title": "Santa Monica Rent Control Wins!",
      "publisher": "Santa Monicans for Renters’ Rights",
      "kind": "Party history research",
      "url": "https://www.smrr.org/2019/06/santa-monica-rent-control-wins/",
      "description": "An organizer explains why the first initiative failed and how the coalition rewrote it.",
      "profiles": [
        "Santa Monicans for Renters’ Rights"
      ]
    },
    {
      "id": "LOCAL_101",
      "title": "Principles of unity, January 1981",
      "publisher": "Cornell University Library",
      "kind": "Party history research",
      "url": "https://ecommons.cornell.edu/entities/publication/b6bd7203-2351-4243-b983-ecd9ede1a506",
      "description": "This campaign document records the program the member groups agreed to pursue together.",
      "profiles": [
        "Santa Monicans for Renters’ Rights"
      ]
    },
    {
      "id": "LOCAL_102",
      "title": "SMRR’s First Council Majority",
      "publisher": "Santa Monicans for Renters’ Rights",
      "kind": "Party history research",
      "url": "https://www.smrr.org/2011/03/smrrs-1st-council-majority/",
      "description": "The coalition remembers the 1981 count at the union hall and names the four successful candidates.",
      "profiles": [
        "Santa Monicans for Renters’ Rights"
      ]
    },
    {
      "id": "LOCAL_103",
      "title": "Progressive Cities and Neighborhood Planning Collection",
      "publisher": "Cornell University Library",
      "kind": "Party history research",
      "url": "https://rmc.library.cornell.edu/EAD/htmldocs/RMA03414.html",
      "description": "The Santa Monica finding aid describes the first council victories and the campaign records available to researchers.",
      "profiles": [
        "Santa Monicans for Renters’ Rights"
      ]
    },
    {
      "id": "LOCAL_104",
      "title": "Looking Back on the Making of a Revolution",
      "publisher": "Los Angeles Times",
      "kind": "Party history research",
      "url": "https://www.latimes.com/archives/la-xpm-1986-04-13-we-4303-story.html",
      "description": "Participants dispute how a political scientist assessed the coalition’s first years in power.",
      "profiles": [
        "Santa Monicans for Renters’ Rights"
      ]
    },
    {
      "id": "LOCAL_105",
      "title": "Candidates vying for key endorsement",
      "publisher": "Santa Monica Daily Press",
      "kind": "Party history research",
      "url": "https://www.smdp.com/smrr-campaign-candidates-vying-for-key-endorsement/",
      "description": "Local candidates explain their positions ahead of a later SMRR endorsement convention.",
      "profiles": [
        "Santa Monicans for Renters’ Rights"
      ]
    },
    {
      "id": "LOCAL_106",
      "title": "Eugene Sawyer mayoral records",
      "publisher": "Chicago Public Library",
      "kind": "Party history research",
      "url": "https://www.chipublib.org/fa-eugene-sawyer-mayoral-records-2/",
      "description": "The collection guide reconstructs the council vote after Washington’s death and the roles of Sawyer and Evans.",
      "profiles": [
        "Harold Washington Party"
      ]
    },
    {
      "id": "LOCAL_107",
      "title": "Daley wins Chicago’s mayoral race, April 1989",
      "publisher": "Los Angeles Times",
      "kind": "Party history research",
      "url": "https://www.latimes.com/archives/la-xpm-1989-04-05-mn-898-story.html",
      "description": "Election-night reporting documents Evans’s finish and Jesse Jackson’s part in his campaign.",
      "profiles": [
        "Harold Washington Party"
      ]
    },
    {
      "id": "LOCAL_108",
      "title": "Harold Washington Party v. Cook County Democratic Party, 1993",
      "publisher": "U.S. Court of Appeals for the Seventh Circuit · Justia",
      "kind": "Party history research",
      "url": "https://law.justia.com/cases/federal/appellate-courts/F2/984/875/356431/",
      "description": "The court traces the party’s incorporation and identifies the offices its county slate sought.",
      "profiles": [
        "Harold Washington Party"
      ]
    },
    {
      "id": "LOCAL_109",
      "title": "Norman v. Reed, 1992",
      "publisher": "U.S. Supreme Court · Cornell Legal Information Institute",
      "kind": "Party history research",
      "url": "https://www.law.cornell.edu/supremecourt/text/502/279",
      "description": "The opinion distinguishes the city, suburban and countywide signature requirements and addresses use of the party name.",
      "profiles": [
        "Harold Washington Party"
      ]
    },
    {
      "id": "LOCAL_110",
      "title": "The court orders Illinois candidates back on the ballot, October 1990",
      "publisher": "The Washington Post",
      "kind": "Party history research",
      "url": "https://www.washingtonpost.com/archive/politics/1990/10/26/court-orders-candidates-of-harold-washington-party-placed-on-illinois-ballots/688e54a5-54df-4725-9763-123c2d5dd9b2/",
      "description": "The immediate report describes the effect of the order and Pincham’s break with local Democrats.",
      "profiles": [
        "Harold Washington Party"
      ]
    },
    {
      "id": "LOCAL_111",
      "title": "Richard M. Daley’s mayoral elections",
      "publisher": "Chicago Public Library",
      "kind": "Party history research",
      "url": "https://www.chipublib.org/mayor-richard-m-daley-biography/",
      "description": "The election chronology identifies Daley’s Harold Washington Party opponents in 1989, 1991 and 1995.",
      "profiles": [
        "Harold Washington Party"
      ]
    },
    {
      "id": "LOCAL_112",
      "title": "Progressive Dane constitution and bylaws",
      "publisher": "Progressive Dane",
      "kind": "Party history research",
      "url": "https://prodane.org/constitution-and-bylaws",
      "description": "The constitution sets out membership requirements and the voting rules for endorsements.",
      "profiles": [
        "Progressive Dane"
      ]
    },
    {
      "id": "LOCAL_113",
      "title": "A new coalition endorses Madison council candidates, March 1993",
      "publisher": "Wisconsin Light · Wisconsin LGBTQ History Project",
      "kind": "Party history research",
      "url": "https://archive.wislgbthistory.com/media/print/wis-light/issues-v06-10/WisLt-v06-06.pdf#page=12",
      "description": "The contemporary report identifies the eight endorsements and the issues facing voters in District 6.",
      "profiles": [
        "Progressive Dane"
      ]
    },
    {
      "id": "LOCAL_114",
      "title": "Marsha Rummel discusses her District 6 campaign, 2007",
      "publisher": "Isthmus",
      "kind": "Party history research",
      "url": "https://isthmus.com/news/news/madison-common-council-candidate-marsha-rummel-discusses-run-for-district-6/",
      "description": "Rummel describes her neighborhood work and proposals for affordable housing on Madison’s east side.",
      "profiles": [
        "Progressive Dane"
      ]
    },
    {
      "id": "LOCAL_115",
      "title": "Common Council minutes, April 18, 2017",
      "publisher": "City of Madison",
      "kind": "Party history research",
      "url": "https://madison.legistar.com/View.ashx?GUID=21904D52-5392-4D10-B95C-0CEE26EE03DB&ID=521212&M=M#page=3",
      "description": "The minutes record Rummel’s nomination and the unanimous consent motion that made her council president.",
      "profiles": [
        "Progressive Dane"
      ]
    },
    {
      "id": "LOCAL_116",
      "title": "Progressive Dane marks its twenty-fifth anniversary",
      "publisher": "Progressive Dane · WisPolitics",
      "kind": "Party history research",
      "url": "https://www.wispolitics.com/2017/progressive-dane-celebrates-25th-anniversary/",
      "description": "The 2017 announcement includes a school board member’s recollection of campaign support.",
      "profiles": [
        "Progressive Dane"
      ]
    },
    {
      "id": "LOCAL_117",
      "title": "Accountability policy for endorsed officials",
      "publisher": "Progressive Dane",
      "kind": "Party history research",
      "url": "https://prodane.org/endorsed",
      "description": "The policy explains how elected members should handle conflicts between district concerns and the party platform.",
      "profiles": [
        "Progressive Dane"
      ]
    },
    {
      "id": "LOCAL_118",
      "title": "Twin Cities Area New Party v. McKenna, 1996",
      "publisher": "U.S. Court of Appeals for the Eighth Circuit · Justia",
      "kind": "Party history research",
      "url": "https://law.justia.com/cases/federal/appellate-courts/F3/73/196/557269/",
      "description": "The appeals court explains why members wanted Dawkins and why it found the restriction burdensome.",
      "profiles": [
        "Twin Cities Area New Party"
      ]
    },
    {
      "id": "LOCAL_119",
      "title": "The Ramsey County petition dispute, 1994",
      "publisher": "U.S. District Court for Minnesota · Justia",
      "kind": "Party history research",
      "url": "https://law.justia.com/cases/federal/district-courts/FSupp/863/988/1459799/",
      "description": "The factual record describes the nominating meeting and the encounter at the county elections office.",
      "profiles": [
        "Twin Cities Area New Party"
      ]
    },
    {
      "id": "LOCAL_120",
      "title": "Andrew J. Dawkins, Minnesota legislative record",
      "publisher": "Minnesota Legislative Reference Library",
      "kind": "Party history research",
      "url": "https://www.lrl.mn.gov/legdb/fulldetail?ID=10127",
      "description": "The district history confirms Dawkins’s residence, election date and term in the Minnesota House.",
      "profiles": [
        "Twin Cities Area New Party"
      ]
    },
    {
      "id": "LOCAL_121",
      "title": "Timmons v. Twin Cities Area New Party, 1997",
      "publisher": "U.S. Supreme Court · Cornell Legal Information Institute",
      "kind": "Party history research",
      "url": "https://www.law.cornell.edu/supct/html/95-1608.ZO.html",
      "description": "The majority explains the distinction between an endorsement and a second printed nomination.",
      "profiles": [
        "Twin Cities Area New Party"
      ]
    },
    {
      "id": "LOCAL_122",
      "title": "Frank Fasi’s career in Honolulu and statewide politics",
      "publisher": "Honolulu Star-Bulletin",
      "kind": "Party history research",
      "url": "https://archives.starbulletin.com/content/20100205_hizzoner_was_one_of_a_kind",
      "description": "The mayor’s obituary describes his move away from the Republicans when party leaders favored Pat Saiki.",
      "profiles": [
        "Best Party of Hawaiʻi"
      ]
    },
    {
      "id": "LOCAL_123",
      "title": "GOP Has Rare Shot in Hawaii Governor Race",
      "publisher": "The Christian Science Monitor",
      "kind": "Party history research",
      "url": "https://www.csmonitor.com/layout/set/amphtml/1994/0923/23071.html",
      "description": "A contemporary account explains how the new party complicated the race for governor.",
      "profiles": [
        "Best Party of Hawaiʻi"
      ]
    },
    {
      "id": "LOCAL_124",
      "title": "State Data Book 1995, election tables",
      "publisher": "State of Hawaiʻi",
      "kind": "Party history research",
      "url": "https://files.hawaii.gov/dbedt/economic/databook/archive/DB1995/Section08.pdf#page=12",
      "description": "The tables give the special mayoral election figures and the 1994 gubernatorial vote by county.",
      "profiles": [
        "Best Party of Hawaiʻi"
      ]
    },
    {
      "id": "LOCAL_125",
      "title": "Danny Kaleikini’s Little-Known Brush With Politics in Hawaii",
      "publisher": "Honolulu Civil Beat",
      "kind": "Party history research",
      "url": "https://www.civilbeat.org/2023/01/chad-blair-danny-kaleikinis-little-known-brush-with-politics-in-hawaii/",
      "description": "Chad Blair draws on contemporary reporting to reconstruct the entertainer’s campaign for lieutenant governor.",
      "profiles": [
        "Best Party of Hawaiʻi"
      ]
    },
    {
      "id": "LOCAL_126",
      "title": "Frank Fasi’s political career",
      "publisher": "Honolulu Star-Bulletin",
      "kind": "Party history research",
      "url": "https://archives.starbulletin.com/content/20100204_Frank_Fasis_political_career",
      "description": "This chronology compares the mayor’s Best Party campaign with his later attempt to win the Republican nomination.",
      "profiles": [
        "Best Party of Hawaiʻi"
      ]
    },
    {
      "id": "LOCAL_127",
      "title": "State, Division of Elections v. Metcalfe, 2005",
      "publisher": "Alaska Supreme Court, via Justia",
      "kind": "Party history research",
      "url": "https://law.justia.com/cases/alaska/supreme-court/2005/110-p3d-976.html",
      "description": "The opinion recounts the vote thresholds, membership figures and litigation over Metcalfe’s Senate candidacy.",
      "profiles": [
        "Republican Moderate Party of Alaska"
      ]
    },
    {
      "id": "LOCAL_128",
      "title": "Republican Moderate sample primary ballot, August 27, 2002",
      "publisher": "Alaska Division of Elections",
      "kind": "Party history research",
      "url": "https://www.elections.alaska.gov/doc/sb/02PRIM/RMP/H37.pdf#page=1",
      "description": "The ballot shows how the party appeared to primary voters in House District 37.",
      "profiles": [
        "Republican Moderate Party of Alaska"
      ]
    },
    {
      "id": "LOCAL_129",
      "title": "Candidates for elected office, November 2002",
      "publisher": "Alaska Division of Elections",
      "kind": "Party history research",
      "url": "https://www.elections.alaska.gov/doc/oep/2002/2002_oep_reg_3.pdf#page=14",
      "description": "The statewide ticket list pairs the gubernatorial nominees of all six recognized parties.",
      "profiles": [
        "Republican Moderate Party of Alaska"
      ]
    },
    {
      "id": "LOCAL_130",
      "title": "Raymond VinZant Sr., 2002 candidate statement",
      "publisher": "Alaska Division of Elections",
      "kind": "Party history research",
      "url": "https://www.elections.alaska.gov/doc/oep/2002/2002_oep_reg_2.pdf#page=38",
      "description": "VinZant explains his position on the primary system and the threshold for retaining recognition.",
      "profiles": [
        "Republican Moderate Party of Alaska"
      ]
    },
    {
      "id": "LOCAL_131",
      "title": "Dawn Mendias, 2002 candidate statement",
      "publisher": "Alaska Division of Elections",
      "kind": "Party history research",
      "url": "https://www.elections.alaska.gov/doc/oep/2002/2002_oep_reg_1.pdf#page=39",
      "description": "The lieutenant governor nominee explains why the party allowed candidates to disagree.",
      "profiles": [
        "Republican Moderate Party of Alaska"
      ]
    },
    {
      "id": "LOCAL_132",
      "title": "Mountain Party",
      "publisher": "West Virginia Encyclopedia",
      "kind": "Party history research",
      "url": "https://wvencyclopedia.org/entries/1394",
      "description": "Introduces the petition effort and Giardina’s platform.",
      "profiles": [
        "Mountain Party of West Virginia"
      ]
    },
    {
      "id": "LOCAL_133",
      "title": "Election 2000 Across the South",
      "publisher": "Southern Changes via Emory University",
      "kind": "Party history research",
      "url": "https://southernchanges.digitalscholarship.emory.edu/sc22-2_000/sc22-2_012/",
      "description": "Places the new party in the regional politics of the 2000 election.",
      "profiles": [
        "Mountain Party of West Virginia"
      ]
    },
    {
      "id": "LOCAL_134",
      "title": "West Virginia Code §3-1-8",
      "publisher": "West Virginia Legislature",
      "kind": "Party history research",
      "url": "https://code.wvlegislature.gov/3-1-8/",
      "description": "Defines the vote test used to recognize a political party.",
      "profiles": [
        "Mountain Party of West Virginia"
      ]
    },
    {
      "id": "LOCAL_135",
      "title": "Ballot status history of the Mountain Party of West Virginia",
      "publisher": "Green Party of the United States",
      "kind": "Party history research",
      "url": "https://www.gpelections.org/ballot-status-history/west-virginia/",
      "description": "The elections database compiles vote totals and ballot status by year.",
      "profiles": [
        "Mountain Party of West Virginia"
      ]
    },
    {
      "id": "LOCAL_136",
      "title": "Charlotte Pritt, the Mountain Party’s Maverick",
      "publisher": "West Virginia Public Broadcasting",
      "kind": "Party history research",
      "url": "https://wvpublic.org/story/wvpb-news/charlotte-pritt-the-mountain-partys-maverick/",
      "description": "A campaign profile explores the former Democratic nominee’s return to the race.",
      "profiles": [
        "Mountain Party of West Virginia"
      ]
    },
    {
      "id": "LOCAL_137",
      "title": "A Coal Miner’s Daughter Is Fighting King Coal",
      "publisher": "Women’s eNews",
      "kind": "Party history research",
      "url": "https://womensenews.org/2000/10/coal-miners-daughter-fighting-king-coal/",
      "description": "A contemporary account of Giardina’s objections to mountaintop removal.",
      "profiles": [
        "Mountain Party of West Virginia"
      ]
    },
    {
      "id": "LOCAL_138",
      "title": "Butte Socialists Nominate",
      "publisher": "Montana News, March 7, 1907",
      "kind": "Party history research",
      "url": "https://www.marxists.org/history/usa/pubs/montana-news/070307-montananews-v05n17.pdf#page=4",
      "description": "The newspaper prints the local convention’s ticket and its program for municipal government.",
      "profiles": [
        "Socialist Party of Butte"
      ]
    },
    {
      "id": "LOCAL_139",
      "title": "Historic Butte",
      "publisher": "EBSCO Research Starters",
      "kind": "Party history research",
      "url": "https://www.ebsco.com/research-starters/history/historic-butte/",
      "description": "The city history describes public works and health measures under the Socialist administration.",
      "profiles": [
        "Socialist Party of Butte"
      ]
    },
    {
      "id": "LOCAL_140",
      "title": "Socialists Carry Butte Again!",
      "publisher": "Social Democratic Herald, April 19, 1913",
      "kind": "Party history research",
      "url": "https://www.marxists.org/history/usa/pubs/social-democratic-herald-us/130419-socdemherald-v15n51w768.pdf#page=1",
      "description": "A partisan report identifies several winners and describes opposition to Duncan’s reelection.",
      "profiles": [
        "Socialist Party of Butte"
      ]
    },
    {
      "id": "LOCAL_141",
      "title": "Labor situation in Butte",
      "publisher": "The Engineering and Mining Journal, October 17, 1914",
      "kind": "Party history research",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/e9/The_Engineering_and_Mining_Journal_1914-10-17-_Vol_98_Iss_16_%28IA_sim_engineering-and-mining-journal_1914-10-17_98_16%29.pdf#page=37",
      "description": "The industry paper reports the court order removing the mayor and sheriff and records Duncan’s response.",
      "profiles": [
        "Socialist Party of Butte"
      ]
    },
    {
      "id": "LOCAL_142",
      "title": "Socialist Hall, Montana National Register sign texts",
      "publisher": "Montana Historical Society",
      "kind": "Party history research",
      "url": "https://mhs.mt.gov/_docs/All-NR-Sign-Texts-April-2019.pdf#page=529",
      "description": "The historical marker traces the organizations that shared the building and its later transfer to a newspaper publisher.",
      "profiles": [
        "Socialist Party of Butte"
      ]
    },
    {
      "id": "LOCAL_143",
      "title": "Socialist Hall, National Register record 95000661",
      "publisher": "National Park Service",
      "kind": "Party history research",
      "url": "https://npgallery.nps.gov/AssetDetail/NRIS/95000661",
      "description": "The register identifies the building’s location, architect and year of significance.",
      "profiles": [
        "Socialist Party of Butte"
      ]
    },
    {
      "id": "LOCAL_144",
      "title": "Mary Anne Hering explains Michigan’s Working Class Party, 2022",
      "publisher": "Oakland County Times",
      "kind": "Party history research",
      "url": "https://oaklandcounty115.com/2022/10/31/whats-the-wc-on-the-ballot-mary-anne-hering-explains-the-working-class-party/",
      "description": "Hering recalls the early campaigns and the places where volunteers collected signatures.",
      "profiles": [
        "Working Class Party of Michigan"
      ]
    },
    {
      "id": "LOCAL_145",
      "title": "The Working Class Party gains ballot access, August 2016",
      "publisher": "Michigan Public",
      "kind": "Party history research",
      "url": "https://www.michiganpublic.org/politics-government/2016-08-22/michigans-newest-political-party-gets-certified-today",
      "description": "An interview with Hering covers the petition threshold, the Flint water crisis and Detroit schools.",
      "profiles": [
        "Working Class Party of Michigan"
      ]
    },
    {
      "id": "LOCAL_146",
      "title": "Michigan campaign archive and returns, 2018",
      "publisher": "Working Class Party · Working Class Fight",
      "kind": "Party history research",
      "url": "https://www.workingclassfight.com/elections/michigan-2018/",
      "description": "The archive compares the small first ticket with the expanded slate and lists results by office.",
      "profiles": [
        "Working Class Party of Michigan"
      ]
    },
    {
      "id": "LOCAL_147",
      "title": "Eleven Michigan nominees, July 2018",
      "publisher": "Working Class Party · Working Class Fight",
      "kind": "Party history research",
      "url": "https://www.workingclassfight.com/blog/11-working-class-candidates-for-michigan-2018-1/",
      "description": "The convention announcement identifies the candidates and explains who could vote on nominations.",
      "profiles": [
        "Working Class Party of Michigan"
      ]
    },
    {
      "id": "LOCAL_FIRE_ELECTION",
      "title": "Chicago’s November 7, 1871 municipal election",
      "publisher": "Chicago History Museum, The Great Chicago Fire & The Web of Memory",
      "kind": "Historical election chronology",
      "url": "https://greatchicagofire.org/timeline/item/1871-11-07/",
      "description": "The entry identifies the Union Fire Proof ticket and records its victory for mayor and fourteen seats on the Common Council."
    },
    {
      "id": "LOCAL_FIRE_ADDRESS",
      "title": "Mayor Joseph Medill’s inaugural address, 1871",
      "publisher": "Chicago Public Library",
      "kind": "Municipal address",
      "url": "https://www.chipublib.org/mayor-joseph-medill-inaugural-address-1871/",
      "description": "Medill recounts the loss of municipal records and the finance and rebuilding problems his administration inherited."
    },
    {
      "id": "LOCAL_FIRE_LIMITS",
      "title": "Chicago’s 1872 ordinance on fire limits and building materials",
      "publisher": "Chicago Common Council, transcribed by Chicagology",
      "kind": "Municipal ordinance",
      "url": "https://chicagology.com/rebuilding/rebuilding267/",
      "description": "The ordinance sets out the expanded limits and the materials allowed for walls of buildings inside those boundaries."
    },
    {
      "id": "LOCAL_FIRE_PETITION",
      "title": "Petition to modify Chicago’s fire limits to allow increased housing",
      "publisher": "Illinois State Archives",
      "kind": "Municipal petition",
      "url": "https://www.ilsos.gov/departments/archives/teaching-packages/from-the-ashes/doc20.html",
      "description": "The petition and the archival commentary record a later clash between access to housing and citywide fire restrictions."
    },
    {
      "id": "LOCAL_FIRE_POLITICS",
      "title": "Harvey Doolittle Colvin and the People’s Party’s 1873 victory",
      "publisher": "Chicago Public Library",
      "kind": "Municipal biography",
      "url": "https://www.chipublib.org/mayor-harvey-doolittle-colvin-biography/",
      "description": "Identifies Colvin’s People’s Party and records his November 1873 election over Union candidate Lester Legrand Bond."
    },
    {
      "id": "LOCAL_FIRE_COURTHOUSE",
      "title": "C. R. Clark’s photograph of the Chicago courthouse after the fire",
      "publisher": "Newberry Library, via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Chicago_Fire_of_1871,_Court_House_(NBY_1501).jpg",
      "description": "Shows the fire-damaged courthouse and the rubble around it in 1871. Newberry Library image NBY 1501."
    },
    {
      "id": "LOCAL_KS_LO_CALL",
      "title": "The call for the 1855 Law and Order convention at Leavenworth",
      "publisher": "Sara T. L. Robinson, Kansas: Its Interior and Exterior Life, via Wikimedia Commons",
      "kind": "Contemporary account and printed convention call",
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Kansas%3B_its_interior_and_exterior_life_%28IA_kansasitsinterio01robi%29.pdf#page=154",
      "description": "Robinson, a Free-State supporter, reproduces the call for a November 14 convention to support the existing territorial authorities."
    },
    {
      "id": "LOCAL_KS_LO_CONSTITUTIONS",
      "title": "Kansas Historical Society guide to the territorial constitutions",
      "publisher": "Kansas Historical Society",
      "kind": "Territorial history",
      "url": "https://www.kansashistory.gov/kansapedia/kansas-constitutions/16532",
      "description": "Places the proslavery Law and Order organization and the Free-State movement in the sequence of competing constitutional conventions."
    },
    {
      "id": "LOCAL_KS_LECOMPTON_TEXT",
      "title": "Original Lecompton Constitution of Kansas Territory",
      "publisher": "Kansas Historical Society, Kansas Memory",
      "kind": "Territorial constitution",
      "url": "https://www.kansasmemory.gov/item/207409",
      "description": "The manuscript includes Article VII on slavery and the schedule governing submission of the constitution to voters."
    },
    {
      "id": "LOCAL_KS_LECOMPTON_BALLOTS",
      "title": "Kansas Memory on ballots for and against the Lecompton Constitution",
      "publisher": "Kansas Historical Society",
      "kind": "Archival election exhibit",
      "url": "https://new.kansasmemory.gov/voting-ballots/",
      "description": "Distinguishes the two ballot choices in December 1857 from the opportunity to reject the entire constitution in January 1858."
    },
    {
      "id": "LOCAL_KS_LECOMPTON_RETURNS",
      "title": "Territorial legislative report on disputed Lecompton election returns",
      "publisher": "Kansas Historical Society, Kansas Memory",
      "kind": "Contemporary election report",
      "url": "https://www.kansasmemory.gov/item/5434",
      "description": "The report prints returns for December 1857 and January 1858 and records the Free-State territorial legislature’s objections to several December totals."
    },
    {
      "id": "LOCAL_KS_ENGLISH_ACT",
      "title": "Federal act resubmitting the terms of Kansas admission, 11 Stat. 269",
      "publisher": "U.S. Statutes at Large via GovInfo",
      "kind": "Federal statute",
      "url": "https://www.govinfo.gov/content/pkg/STATUTE-11/pdf/STATUTE-11-Pg269.pdf#page=1",
      "description": "The 1858 act, commonly called the English Bill, made admission under the Lecompton Constitution contingent on a territorial vote on revised terms."
    },
    {
      "id": "LOCAL_DE_ADDICKS",
      "title": "The Senate election case of Addicks v. Kenney, 1897",
      "publisher": "U.S. Senate Historical Office",
      "kind": "Congressional election history",
      "url": "https://www.senate.gov/about/origins-foundations/electing-appointing-senators/contested-senate-elections/000Addicks_Kenney.htm",
      "description": "Follows John Edward Addicks’s unsuccessful Senate challenges, the Republican split and the eventual election of Henry A. du Pont."
    },
    {
      "id": "LOCAL_DE_UNION_FACTION",
      "title": "Delaware’s Republican factions in Democracy in Delaware",
      "publisher": "Delaware Public Archives",
      "kind": "State legislative history",
      "url": "https://archivesfiles.delaware.gov/ebooks/Democracy_In_Delaware.pdf#page=148",
      "description": "The legislative history traces the stalemate between the Addicks and Regular Republican forces and the votes in the state legislature."
    },
    {
      "id": "LOCAL_DE_ALLEE_BALL",
      "title": "The Morning Oregonian reports Delaware’s 1903 Senate elections",
      "publisher": "The Morning Oregonian, via Historic Oregon Newspapers",
      "kind": "Contemporary newspaper",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1903-03-03/ed-1/seq-7/ocr/",
      "description": "Reports selection of J. Frank Allee by the Union Republicans and L. Heisler Ball by the Regular Republicans."
    },
    {
      "id": "LOCAL_DE_SENATE_ROSTER",
      "title": "Delaware’s U.S. senators and vacant seats",
      "publisher": "United States Senate",
      "kind": "Official officeholder roster",
      "url": "https://www.senate.gov/states/DE/senators.htm",
      "description": "Gives the vacancy dates and the Senate terms of Allee, Ball and du Pont."
    },
    {
      "id": "LOCAL_DE_ALLEE_PORTRAIT",
      "title": "Senator J. Frank Allee, circa 1905",
      "publisher": "Biographical Directory of the United States Congress, via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:James_Allee.jpg",
      "description": "The congressional directory portrait depicts the Union Republican elected in the 1903 Delaware compromise."
    },
    {
      "id": "LOCAL_PA_LINCOLN_VOTE",
      "title": "Pennsylvania Manual returns for the 1906 and 1910 governor’s elections",
      "publisher": "Commonwealth of Pennsylvania, via the Lincoln Institute of Land Policy",
      "kind": "Official election statistics",
      "url": "https://www.lincolninst.edu/app/uploads/legacy-files/gwipp/upload/sources/Pennsylvania/2007/PAmanual2007.pdf#page=841",
      "description": "The state manual records Lewis Emery Jr.’s votes on the Lincoln line in 1906 and William H. Berry’s votes on the Keystone line in 1910."
    },
    {
      "id": "LOCAL_PA_BERRY",
      "title": "State Treasurer William H. Berry and the Capitol inquiry",
      "publisher": "Pennsylvania Treasury",
      "kind": "State officeholder biography",
      "url": "https://www.patreasury.gov/historical-bios/",
      "description": "The entry for Berry describes his election and his role in bringing the new Capitol’s spending records to public attention."
    },
    {
      "id": "LOCAL_PA_CAPITOL_COST",
      "title": "Pennsylvania State Capitol Complex, historical account of the building expenditures",
      "publisher": "National Park Service",
      "kind": "National Historic Landmark documentation",
      "url": "https://irma.nps.gov/DataStore/FileSource/Get/2308195?filename=Pennsylvania_State_Capitol_Complex_NHL_update_SecFinal_2013-02-27_508.pdf#page=44",
      "description": "Traces public controversy over contracts for furnishings and equipment and distinguishes construction costs from the broader project expenditures."
    },
    {
      "id": "LOCAL_PA_CAPITOL_PHOTO",
      "title": "Theodore Roosevelt at the dedication of Pennsylvania’s Capitol, October 4, 1906",
      "publisher": "Library of Congress, Prints and Photographs Division",
      "kind": "Archival stereograph",
      "url": "https://www.loc.gov/resource/stereo.1s02343/",
      "description": "A stereograph taken during the dedication shows Roosevelt speaking before the crowd. Library of Congress digital ID stereo.1s02343."
    },
    {
      "id": "LOCAL_BAL_REFORM_CONTEXT",
      "title": "Baltimore’s Antebellum Politics and the Reform Election of 1860",
      "publisher": "Maryland State Archives",
      "kind": "Municipal history",
      "url": "https://msa.maryland.gov/megafile/ecp/26/040/html/0300.html",
      "description": "Traces Know-Nothing rule, the formation of the City Reform Association and George William Brown’s victory over Samuel Hindes."
    },
    {
      "id": "LOCAL_BAL_REFORM_HALL",
      "title": "William Carvel Hall and Baltimore’s City Reform Association",
      "publisher": "Herring Run Archaeology Project",
      "kind": "Local historical research",
      "url": "https://herringrunarchaeology.org/william-carvel-hall-1858-1879/",
      "description": "Connects a local organizer to the association’s 1860 slate and describes the coalition’s ties to former Whigs and Democrats."
    },
    {
      "id": "LOCAL_BAL_REFORM_POLICE_ACT",
      "title": "Maryland Session Laws, 1860, Chapter 7",
      "publisher": "Archives of Maryland",
      "kind": "Primary legislation",
      "url": "https://www.msa.maryland.gov/megafile/msa/speccol/sc2900/sc2908/000001/000588/html/am588--7.html",
      "description": "The opening page of the statute amending Baltimore’s local laws on city powers and policing. The archive links to the succeeding pages of the act."
    },
    {
      "id": "LOCAL_BAL_REFORM_VOTING",
      "title": "Baltimore City Voting Records and the 1868 Census",
      "publisher": "Maryland State Archives, Guide to Government Records",
      "kind": "Election records guide",
      "url": "https://guide.msa.maryland.gov/pages/series.aspx?ID=BRG11",
      "description": "Describes the transfer of election administration to the state-controlled police board and its duties at the polls."
    },
    {
      "id": "LOCAL_BAL_REFORM_POLICE_CASE",
      "title": "Baltimore v. State and the New Police Board",
      "publisher": "Maryland State Archives",
      "kind": "Court history and primary legal extracts",
      "url": "https://msa.maryland.gov/megafile/msa/speccol/sc2200/sc2221/000024/000000/html/ctapplay.html",
      "description": "Summarizes the city’s legal challenge and reproduces the lawyers’ arguments about the board’s appointments and the exclusion of Republicans from police employment."
    },
    {
      "id": "LOCAL_BAL_BROWN_PORTRAIT",
      "title": "George William Brown in The Mayors of Baltimore",
      "publisher": "Maryland State Archives, James F. Schneider Collection",
      "kind": "Archival portrait",
      "url": "https://msa.maryland.gov/megafile/msa/speccol/sc3500/sc3520/002800/002830/html/2830images.html",
      "description": "The first image is reproduced from Wilbur F. Coyle’s The Mayors of Baltimore, compiled from the Baltimore Municipal Journal in 1919, page 101."
    },
    {
      "id": "LOCAL_BAL_BROWN_ACCOUNT",
      "title": "Baltimore and the Nineteenth of April, 1861",
      "publisher": "George William Brown, via Project Gutenberg",
      "kind": "Primary retrospective account",
      "url": "https://www.gutenberg.org/cache/epub/39346/pg39346-images.html#page42",
      "description": "Brown’s 1887 account recounts the April riot from the perspective of the mayor who was present."
    },
    {
      "id": "LOCAL_BAL_BROWN_TERM",
      "title": "Baltimore City History of Mayors, George William Brown",
      "publisher": "Maryland State Archives",
      "kind": "Municipal officeholder biography",
      "url": "https://msa.maryland.gov/megafile/msa/speccol/sc3500/sc3520/002800/002830/html/g-brown.html",
      "description": "Records Brown’s term, municipal ordinances, federal detention and replacement by the first branch council president."
    },
    {
      "id": "LOCAL_LA_GGO_RECALL",
      "title": "George Alexander and the 1909 Los Angeles Recall",
      "publisher": "Los Angeles County Board of Supervisors",
      "kind": "County officeholder biography",
      "url": "https://file.lacounty.gov/SDSInter/lac/112666_galexander.pdf#page=1",
      "description": "Dates the recall provision to the 1903 charter and records Alexander’s March and December 1909 elections."
    },
    {
      "id": "LOCAL_LA_GGO_RECALL_NEWS",
      "title": "Socialists Poll Surprising Vote in Los Angeles, March 27, 1909",
      "publisher": "The Morning Oregonian, Historic Oregon Newspapers",
      "kind": "Contemporary newspaper report",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1909-03-27/ed-1/seq-3/",
      "description": "Reports the recall contest the next morning, including Alexander’s victory and the strength of Fred Wheeler’s Socialist campaign."
    },
    {
      "id": "LOCAL_LA_GGO_ALEXANDER_PORTRAIT",
      "title": "George Alexander, Mayor of Los Angeles, in Out West, 1909",
      "publisher": "Out West, via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:George_Alexander%2C_Mayor_of_Los_Angeles%3B_photo_by_Steckel_%28Out_West%2C_1909%29.png",
      "description": "Steckel’s published profile portrait shows Alexander in the year of the Los Angeles recall election."
    },
    {
      "id": "LOCAL_LA_GGO_CAMPAIGN_CARD",
      "title": "A Campaign Card for Mayor George Alexander, 1911",
      "publisher": "Workman and Temple Family Homestead Museum",
      "kind": "Campaign artifact and historical interpretation",
      "url": "https://homesteadmuseum.blog/2020/12/05/the-last-hope-of-socialism-is-gone-a-campaign-card-for-mayor-george-alexander-los-angeles-1911/",
      "description": "Shows a surviving campaign card and describes the Good Government Organization’s attacks on the Socialist ticket."
    },
    {
      "id": "LOCAL_LA_GGO_HARRIMAN",
      "title": "Red Flags Over Los Angeles, Part 2, the Election of 1911",
      "publisher": "PBS SoCal, Lost LA",
      "kind": "Historical analysis",
      "url": "https://www.pbssocal.org/shows/lost-la/red-flags-over-los-angeles-part-2-bombs-betrayal-and-the-election-of-1911",
      "description": "Describes Harriman’s platform, his lead in the primary and the events before the December runoff, including the campaign to register newly enfranchised women."
    },
    {
      "id": "LOCAL_LA_GGO_WOMEN_VOTERS",
      "title": "Women’s Rights in Los Angeles, the 1911 Mayoral Election",
      "publisher": "Los Angeles Department of City Planning, SurveyLA",
      "kind": "Municipal historic context study",
      "url": "https://planning.lacity.gov/odocument/5782cf57-db18-4097-88c8-94571f241051/WomensRightsinLosAngeles_1850-1980.pdf#page=36",
      "description": "Explains California’s suffrage amendment and the first Los Angeles mayoral election in which women voted."
    },
    {
      "id": "LOCAL_LA_GGO_ELECTION_ROSTER",
      "title": "Los Angeles City Officials, December 5, 1911 General Election",
      "publisher": "Los Angeles City Clerk",
      "kind": "Municipal officeholder record",
      "url": "https://cityclerk.lacity.org/chronola/index.cfm?ElectionID=54&OfficeID=1&fuseaction=app.Faculties&organizationid=187",
      "description": "The city clerk’s chronology identifies Alexander as mayor after the December 1911 election and lists the end of his term."
    },
    {
      "id": "LOCAL_PA_KEYSTONE_CONVENTION",
      "title": "Pennsylvania’s Independent Convention, July 28, 1910",
      "publisher": "The Oregon Daily Journal, Historic Oregon Newspapers",
      "kind": "Contemporary newspaper report",
      "url": "https://oregonnews.uoregon.edu/lccn/sn85042444/1910-07-28/ed-1/seq-12/ocr/",
      "description": "The dispatch from the Philadelphia convention describes the independents’ platform and their criticism of the established party organizations."
    },
    {
      "id": "LOCAL_PA_KEYSTONE_TENER",
      "title": "Governor John Kinley Tener and the 1910 Election",
      "publisher": "Pennsylvania Historical and Museum Commission",
      "kind": "State officeholder biography",
      "url": "https://www.phmc.state.pa.us/portal/communities/governors/1876-1951/john-tener.html",
      "description": "Explains the contest among Tener, Berry and Grim and the Republican organization’s response to the state Capitol scandal."
    },
    {
      "id": "LOCAL_PA_KEYSTONE_PHILA_ELECTION",
      "title": "Keystone and Democratic Fusion in Philadelphia, November 8, 1911",
      "publisher": "The Oregon Daily Journal, Historic Oregon Newspapers",
      "kind": "Contemporary newspaper report",
      "url": "https://oregonnews.uoregon.edu/lccn/sn85042444/1911-11-08/ed-1/seq-1/ocr/",
      "description": "An early election dispatch identifies the coalition behind the winning mayoral candidate. Its preliminary margin differs from the final tally tabulated in Disbrow’s study."
    },
    {
      "id": "LOCAL_PA_KEYSTONE_PHILA_REFORM",
      "title": "Reform in Philadelphia Under Mayor Blankenburg, 1912–1916",
      "publisher": "Donald W. Disbrow, Pennsylvania History",
      "kind": "Historical scholarship",
      "url": "https://journals.psu.edu/phj/article/download/22761/22530/22600",
      "description": "Traces the Keystone Party’s formation, the 1911 mayoral returns, open bidding for city contracts and Gibboney’s separate Keystone candidacy in 1913."
    },
    {
      "id": "LOCAL_PA_KEYSTONE_BLANKENBURG_PORTRAIT",
      "title": "Rudolph Blankenburg in The World’s Work, 1914",
      "publisher": "The World’s Work, via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Portrait_of_Rudolph_Blankenburg_(1).jpg",
      "description": "A portrait published while Blankenburg was mayor. The image record links to the digitized volume of the magazine."
    },
    {
      "id": "LOCAL_PA_KEYSTONE_PUBLIC_WORKS",
      "title": "Breaking Ground with Blankenburg",
      "publisher": "Ken Finkel, PhillyHistory, City of Philadelphia",
      "kind": "Municipal history with archival photographs",
      "url": "https://blog.phillyhistory.org/index.php/2025/05/breaking-ground-with-blankenburg/",
      "description": "The city archive’s photographs document Blankenburg’s administration and public works, including the first ceremonial excavation for the Broad Street Subway."
    },
    {
      "id": "LOCAL_OK_FLRL_ORGANIZING",
      "title": "A Farmer-Labor Meeting Planned for Shawnee, September 9, 1921",
      "publisher": "Harlow’s Weekly, The Gateway to Oklahoma History",
      "kind": "Contemporary newspaper report",
      "url": "https://gateway.okhistory.org/ark:/67531/metadc1600339/m1/4/",
      "description": "A report before the Shawnee meeting identifies the Farmers’ Union and labor organizations and discusses their proposed joint program."
    },
    {
      "id": "LOCAL_OK_FLRL_PLATFORM",
      "title": "The Oklahoma Farmer-Labor Convention, April 1922",
      "publisher": "Labor Age, via the Marxists Internet Archive",
      "kind": "Contemporary labor press",
      "url": "https://www.marxists.org/history/usa/pubs/laborage/v11n04-apr-1922-LA.pdf#page=28",
      "description": "A labor magazine reports on participation at Shawnee and summarizes the proposals that became known as the Shawnee platform."
    },
    {
      "id": "LOCAL_OK_FLRL_PRECEDENT",
      "title": "The Nonpartisan League in Oklahoma",
      "publisher": "Gilbert C. Fite, The Chronicles of Oklahoma",
      "kind": "Historical scholarship",
      "url": "https://gateway.okhistory.org/ark:/67531/metadc2192370/",
      "description": "Traces Oklahoma’s earlier branch of the Nonpartisan League and the farm organizing that preceded the Reconstruction League."
    },
    {
      "id": "LOCAL_OK_FLRL_DEMOCRATIC_PLANKS",
      "title": "Democrats Revise the Shawnee Planks, August 17, 1922",
      "publisher": "Pauls Valley Democrat, The Gateway to Oklahoma History",
      "kind": "Contemporary newspaper report",
      "url": "https://gateway.okhistory.org/ark:/67531/metadc118802/m1/1/",
      "description": "Reports which parts of the league’s program survived the Democratic convention and which were changed or dropped."
    },
    {
      "id": "LOCAL_OK_FLRL_PRIMARY",
      "title": "Oklahoma Democratic Primary Returns, August 1, 1922",
      "publisher": "Oklahoma State Election Board",
      "kind": "Official election statistics",
      "url": "https://oklahoma.gov/content/dam/ok/en/elections/election-results/results-prior-to-1980/1922-1926-results.pdf#page=1",
      "description": "The first table gives the vote for Walton, Wilson, Owen and the other candidates for the Democratic gubernatorial nomination."
    },
    {
      "id": "LOCAL_OK_FLRL_GENERAL",
      "title": "Oklahoma General Election Returns, November 7, 1922",
      "publisher": "Oklahoma State Election Board",
      "kind": "Official election statistics",
      "url": "https://oklahoma.gov/content/dam/ok/en/elections/election-results/results-prior-to-1980/1922-1926-results.pdf#page=15",
      "description": "The governor’s table lists Walton as the Democratic nominee and gives the general-election totals."
    },
    {
      "id": "LOCAL_OK_FLRL_WALTON_STUDY",
      "title": "‘Klanspiracy’ or Despotism? The Rise and Fall of Governor Jack Walton",
      "publisher": "The Chronicles of Oklahoma, The Gateway to Oklahoma History",
      "kind": "Historical scholarship",
      "url": "https://gateway.okhistory.org/ark:/67531/metadc2016876/",
      "description": "Follows the league’s candidate through the primary, gubernatorial administration, conflict with the Ku Klux Klan and impeachment."
    },
    {
      "id": "LOCAL_OK_FLRL_WALTON_RECORD",
      "title": "Governor Jack C. Walton, 1923",
      "publisher": "Oklahoma Department of Libraries, Oklahoma Digital Prairie",
      "kind": "State archive officeholder biography",
      "url": "https://digitalprairie.ok.gov/digital/api/collection/governors/id/238/download#page=1",
      "description": "Summarizes legislation from Walton’s term and gives the dates and outcome of his impeachment."
    },
    {
      "id": "LOCAL_OK_FLRL_BARBECUE_HISTORY",
      "title": "‘I Want You All to Come’: John C. Walton and America’s Greatest Barbecue",
      "publisher": "William Warren Rogers, The Chronicles of Oklahoma",
      "kind": "Historical scholarship",
      "url": "https://gateway.okhistory.org/ark:/67531/metadc2031806/",
      "description": "Describes the invitation, organizers and public attendance at Walton’s inaugural celebration."
    },
    {
      "id": "LOCAL_OK_FLRL_BARBECUE_PHOTO",
      "title": "Crowd at Jack Walton’s Inaugural Barbecue, January 1923",
      "publisher": "Oklahoma Historical Society, via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:1923_BBQ_to_celebrate_the_inauguration_of_Oklahoma_Governor_Jack_Walton.jpg",
      "description": "The archived photograph shows a crowd at the barbecue and a stand marked ‘COFFEE.’ The item record credits the original to the state of Oklahoma."
    },
    {
      "id": "LOCAL_CHI_PEOPLES_CHARTER_HISTORY",
      "title": "Chicago’s municipal reorganization in the 1870s",
      "publisher": "Josiah Seymour Currey, digitized by the Internet Archive",
      "kind": "Historical account, published 1912",
      "url": "https://archive.org/details/chicagoitshistor02curr/page/n354/mode/2up",
      "description": "Chapter 36 follows the elections of Colvin, Hoyne and Heath and recounts the dispute over the mayoralty after Chicago changed its charter."
    },
    {
      "id": "LOCAL_CHI_PEOPLES_ADDRESS",
      "title": "Harvey Doolittle Colvin’s inaugural address, 1873",
      "publisher": "Chicago Public Library",
      "kind": "Municipal address",
      "url": "https://www.chipublib.org/mayor-harvey-doolittle-colvin-inaugural-address-1873/",
      "description": "The new mayor describes how the election turned on whether to enforce, repeal or change Sunday prohibitions."
    },
    {
      "id": "LOCAL_CHI_PEOPLES_HESING",
      "title": "‘The People’s Party,’ Political History of Chicago",
      "publisher": "M. L. Ahern, digitized by the Internet Archive",
      "kind": "Near-contemporary political history",
      "url": "https://archive.org/details/politicalhistory00aher/page/n42/mode/2up",
      "description": "The chapter lists the convention’s organizers and describes the platform adopted by the People’s Party in 1873."
    },
    {
      "id": "LOCAL_CHI_PEOPLES_HOYNE",
      "title": "Thomas Hoyne and Chicago’s disputed mayoral election",
      "publisher": "Chicago Public Library",
      "kind": "Municipal biography",
      "url": "https://www.chipublib.org/mayor-elect-thomas-hoyne-biography/",
      "description": "Explains the change to the election calendar and the standoff between the sitting mayor and Hoyne in 1876."
    },
    {
      "id": "LOCAL_CHI_PEOPLES_HEATH",
      "title": "Monroe Heath’s inaugural address, 1876",
      "publisher": "Chicago Public Library",
      "kind": "Municipal address",
      "url": "https://www.chipublib.org/mayor-monroe-heath-inaugural-address-1876/",
      "description": "Heath addresses the council after taking office and describes the recent uncertainty over who could act as mayor."
    },
    {
      "id": "LOCAL_CHI_PEOPLES_COLVIN_PORTRAIT",
      "title": "Portrait of Harvey Doolittle Colvin",
      "publisher": "Wikimedia Commons",
      "kind": "Archival portrait",
      "url": "https://commons.wikimedia.org/wiki/File:HarveyColvin(ChicagoMayor).jpg",
      "description": "The archival reproduction shows the mayor who took office after the People’s Party victory. The catalog does not identify the photographer or date of the original portrait."
    },
    {
      "id": "LOCAL_WI_REFORM_GRANGE",
      "title": "A Gift From the Grange",
      "publisher": "Wisconsin Historical Society",
      "kind": "Museum collection essay",
      "url": "https://wisconsinhistory.org/wishistory-stories-updates/granger-gourd-199353/",
      "description": "Explains the farmers’ movement and Taylor’s Reform candidacy through a presentation gourd made by members of the Kansas Grange."
    },
    {
      "id": "LOCAL_WI_REFORM_TAYLOR",
      "title": "Governor William Robert Taylor",
      "publisher": "National Governors Association",
      "kind": "Officeholder biography",
      "url": "https://www.nga.org/governor/william-r-taylor/",
      "description": "Describes Taylor’s farming and political career, his 1873 Reform-Democratic campaign and the railroad legislation of his administration."
    },
    {
      "id": "LOCAL_WI_REFORM_RETURNS",
      "title": "Wisconsin Blue Book, gubernatorial election returns",
      "publisher": "Wisconsin Legislative Reference Bureau",
      "kind": "Official statistical reference",
      "url": "https://www.wistatedocuments.org/digital/api/collection/p267601coll4/id/26778/download#page=27",
      "description": "The state’s reference table lists the 1873 and 1875 candidates and vote totals, with Taylor recorded as a Democrat."
    },
    {
      "id": "LOCAL_WI_REFORM_COURT",
      "title": "Edward G. Ryan and the Potter Law",
      "publisher": "Wisconsin Court System",
      "kind": "State court history",
      "url": "https://www.wicourts.gov/courts/history/article19.htm",
      "description": "Explains the railroad-rate dispute and the Wisconsin Supreme Court’s reasoning about corporate charters."
    },
    {
      "id": "LOCAL_WI_REFORM_PEIK",
      "title": "Peik v. Chicago & Northwestern Railway Co., 94 U.S. 164",
      "publisher": "United States Reports, U.S. Government Publishing Office",
      "kind": "U.S. Supreme Court opinion",
      "url": "https://www.govinfo.gov/content/pkg/USREPORTS-94/pdf/USREPORTS-94-164.pdf",
      "description": "Prints the statute’s dispute over maximum charges and the U.S. Supreme Court’s decision in one of the Granger Cases."
    },
    {
      "id": "LOCAL_WI_REFORM_COLUMBIA",
      "title": "Wisconsin as a State, in History of Columbia County, Wisconsin",
      "publisher": "Western Historical Company, digitized by the Library of Congress",
      "kind": "Near-contemporary state history, published 1880",
      "url": "https://tile.loc.gov/storage-services/public/gdcmassbookdig/historyofcolumbi00butt/historyofcolumbi00butt.pdf#page=101",
      "description": "The state history describes the 1875 split result and the legislature’s subsequent change to railroad regulation."
    },
    {
      "id": "LOCAL_WI_REFORM_TAYLOR_PORTRAIT",
      "title": "Portrait of Wisconsin governor William Robert Taylor",
      "publisher": "Wisconsin Historical Society, via Wikimedia Commons",
      "kind": "Archival portrait",
      "url": "https://commons.wikimedia.org/wiki/File:William_Robert_Taylor.jpg",
      "description": "The Wisconsin Historical Society’s portrait of Taylor is cataloged as circa 1875."
    },
    {
      "id": "LOCAL_SC_UNION_REFORM_JUNE_NEWS",
      "title": "Charleston Daily News coverage of the Union Reform convention",
      "publisher": "Historical Newspapers of South Carolina, University of South Carolina Libraries",
      "kind": "Contemporary newspaper, June 25, 1870",
      "url": "https://historicnewspapers.sc.edu/lccn/sn84026994/1870-06-25/ed-1/seq-1/",
      "description": "Contemporary reports and partisan reactions to the coalition’s platform and nominees."
    },
    {
      "id": "LOCAL_SC_UNION_REFORM_TICKET",
      "title": "The Union Reform ticket and September canvass",
      "publisher": "Charleston Daily News, Historical Newspapers of South Carolina",
      "kind": "Contemporary newspaper, September 10, 1870",
      "url": "https://historicnewspapers.sc.edu/lccn/sn84026994/1870-09-10/ed-1/seq-2/",
      "description": "Names the candidates for governor and lieutenant governor and lists public meetings they were scheduled to address."
    },
    {
      "id": "LOCAL_SC_UNION_REFORM_WILLIAMS",
      "title": "The Great South Carolina Ku Klux Klan Trials, 1871–1872",
      "publisher": "Lou Falkner Williams, University of Georgia Press, digitized by the University of Florida",
      "kind": "Historical scholarship",
      "url": "https://ufdcimages.uflib.ufl.edu/AA/00/03/79/84/00001/greatsouthcaroli00will.pdf#page=39",
      "description": "Discusses the formation of the coalition, its appeal to Black voters and the limits of its approach to racial equality."
    },
    {
      "id": "LOCAL_SC_UNION_REFORM_APPEAL",
      "title": "An appeal to voters for the Union Reform ticket",
      "publisher": "Daily Phoenix, Historical Newspapers of South Carolina",
      "kind": "Contemporary newspaper, October 11, 1870",
      "url": "https://historicnewspapers.sc.edu/lccn/sn84027008/1870-10-11/ed-1/seq-4/",
      "description": "A partisan appeal in the Columbia newspaper argues for voting for Carpenter and for a coalition across racial lines."
    },
    {
      "id": "LOCAL_SC_UNION_REFORM_RETURNS",
      "title": "South Carolina Senate Journal, 1870 gubernatorial election returns",
      "publisher": "South Carolina Senate, digitized copy at Carolana",
      "kind": "Official election returns printed November 23, 1870",
      "url": "https://www.carolana.com/SC/Legislators/Documents/Journal_of_the_Senate_of_the_State_of_South_Carolina_1870_1871.pdf#page=24",
      "description": "The journal reproduces the secretary of state’s county and statewide returns for Scott and Carpenter and records the result."
    },
    {
      "id": "LOCAL_SC_UNION_REFORM_BUTLER_BIO",
      "title": "Matthew Calbraith Butler in the Congressional Biographical Directory",
      "publisher": "Biographical Directory of the United States Congress, reproduced by Dickinson College",
      "kind": "Officeholder biography",
      "url": "https://hd.housedivided.dickinson.edu/node/23761",
      "description": "Records Butler’s Confederate military service and subsequent terms in the United States Senate."
    },
    {
      "id": "LOCAL_SC_UNION_REFORM_BUTLER_PORTRAIT",
      "title": "Matthew C. Butler in the United States Senate",
      "publisher": "Thomas C. Seidle’s 1894 volume, via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Butler_as_senator.jpg",
      "description": "The picture was reproduced in Thomas C. Seidle’s 1894 collection of photographs of American political figures."
    },
    {
      "id": "LOCAL_LA_CRESCENT_MORRISON",
      "title": "Chep Morrison",
      "publisher": "Glen Jeansonne and David Luhrssen, 64 Parishes",
      "kind": "Historical encyclopedia",
      "url": "https://64parishes.org/entry/chep-morrison",
      "description": "Follows the 1946 campaign, the mayor’s new organization, his administration, and his departure for the Organization of American States."
    },
    {
      "id": "LOCAL_LA_CRESCENT_MORRISON_BIO",
      "title": "DeLesseps Story Morrison in the Dictionary of Louisiana Biography",
      "publisher": "Louisiana Historical Association",
      "kind": "Historical biography",
      "url": "https://www.lahistory.org/resources/dictionary-louisiana-biography/dictionary-of-louisiana-biography-m/",
      "description": "The Morrison entry gives a chronology of his mayoral campaigns, the organization of the Crescent City Democratic Association and his later diplomatic service."
    },
    {
      "id": "LOCAL_LA_CRESCENT_1946_REPORT",
      "title": "Morrison defeats Maestri in New Orleans",
      "publisher": "Medford Mail Tribune, Historic Oregon Newspapers",
      "kind": "Contemporary election report, January 23, 1946",
      "url": "https://oregonnews.uoregon.edu/lccn/sn97071090/1946-01-23/ed-1/seq-2/ocr/",
      "description": "A United Press dispatch reports the result of the Democratic primary and identifies the totals available at the time as unofficial."
    },
    {
      "id": "LOCAL_LA_CRESCENT_PARKER",
      "title": "The Morrison Era: Reform Politics in New Orleans",
      "publisher": "Joseph B. Parker, Pelican Publishing, via Google Books",
      "kind": "Political history and book preview",
      "url": "https://books.google.com/books?id=KrmjEAAAQBAJ&printsec=frontcover",
      "description": "Traces the association’s organization and Morrison’s mayoral tenure within the broader history of reform politics in New Orleans."
    },
    {
      "id": "LOCAL_LA_CRESCENT_LETTERHEAD",
      "title": "Chep Morrison’s 1950 reelection campaign letterhead",
      "publisher": "Chep Morrison reelection campaign, via Wikimedia Commons",
      "kind": "Archival campaign print",
      "url": "https://commons.wikimedia.org/wiki/File:Re-Elect_Chep_Morrison_1950_Letterhead.jpg",
      "description": "The campaign asks voters to support the complete ticket, lists district candidates and illustrates street-paving work."
    },
    {
      "id": "LOCAL_LA_CRESCENT_CHARTER",
      "title": "New Orleans Incorporated, the 1954 Home Rule Charter",
      "publisher": "City Archives & Special Collections, New Orleans Public Library",
      "kind": "Municipal archives exhibit",
      "url": "https://nolacityarchives.org/2024/02/28/new-orleans-incorporated/",
      "description": "The city’s exhibit describes the charter campaign and documents the May 1, 1954, inauguration of the charter and the newly elected City Council."
    },
    {
      "id": "LOCAL_LA_CRESCENT_WHITE_HOUSE",
      "title": "DeLesseps S. Morrison at the White House, June 13, 1961",
      "publisher": "Robert L. Knudsen, John F. Kennedy Presidential Library and Museum, via Wikimedia Commons",
      "kind": "Official White House photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Chep_Morrison_1961.jpg",
      "description": "White House photograph KN-C18060 identifies Morrison as mayor and ambassador-designate to the Organization of American States."
    },
    {
      "id": "LOCAL_AR_UL_PARTY",
      "title": "Union Labor Party in Arkansas",
      "publisher": "Encyclopedia of Arkansas, Central Arkansas Library System",
      "kind": "Historical encyclopedia",
      "url": "https://encyclopediaofarkansas.net/entries/union-labor-party-595/",
      "description": "Describes the state organization of Union Labor, the coalition behind its 1888 and 1890 campaigns and the party’s decline."
    },
    {
      "id": "LOCAL_AR_UL_RETURNS",
      "title": "Arkansas gubernatorial returns for 1888 and 1890",
      "publisher": "Arkansas Secretary of State, 2018 Historical Report",
      "kind": "Official statistical reference",
      "url": "https://www.sos.arkansas.gov/uploads/education/2018_Historical_Report.pdf#page=412",
      "description": "The state’s table gives the published vote totals, including the 1888 Eagle–Norwood contest and the 1890 gubernatorial election."
    },
    {
      "id": "LOCAL_AR_UL_DISPUTE",
      "title": "Election fraud and the contested 1888 Arkansas vote",
      "publisher": "Encyclopedia of Arkansas",
      "kind": "Historical encyclopedia",
      "url": "https://encyclopediaofarkansas.net/entries/Election-Fraud-4477/",
      "description": "Discusses accusations and documented irregularities in the 1888 election and distinguishes them from the question of whether the gubernatorial outcome would have changed."
    },
    {
      "id": "LOCAL_AR_UL_LEGISLATURE",
      "title": "The Agricultural Wheel, the Union Labor Party, and the 1889 Arkansas Legislature",
      "publisher": "Jason McCollom, Arkansas Historical Quarterly",
      "kind": "Historical scholarship, vol. 68, no. 2, pp. 157–175",
      "url": "https://www.academia.edu/10493540/The_Agricultural_Wheel_the_Union_Labor_Party_and_the_1889_Arkansas_Legislature",
      "description": "Examines the alliance as it worked in the legislature and describes how Union Labor members pursued an inquiry into the 1888 elections."
    },
    {
      "id": "LOCAL_AR_UL_DOLLISON",
      "title": "Jasper William Dollison",
      "publisher": "Encyclopedia of Arkansas",
      "kind": "Historical biography",
      "url": "https://encyclopediaofarkansas.net/entries/Jasper-William-Dollison-20506/",
      "description": "The profile follows the Clay County Agricultural Wheel leader into the 1889 legislature and describes his presentation of Norwood’s petition about the election."
    },
    {
      "id": "LOCAL_AR_UL_BALLOT_LAWS",
      "title": "The poll tax and Arkansas voting restrictions",
      "publisher": "Encyclopedia of Arkansas",
      "kind": "Historical encyclopedia",
      "url": "https://encyclopediaofarkansas.net/entries/poll-tax-5045/",
      "description": "Explains the relationship between the insurgent coalitions, the 1891 election law and the adoption of a poll tax requirement in the early 1890s."
    },
    {
      "id": "LOCAL_AR_UL_EAGLE_PORTRAIT",
      "title": "Sepia photograph of James P. Eagle",
      "publisher": "Old State House Museum, via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Photograph,_Sepia_-_James_P._Eagle_(cropped).jpg",
      "description": "The photograph shows the Democratic candidate who defeated Charles M. Norwood in the official count. The catalog gives no date for the photograph."
    },
    {
      "id": "LOCAL_ID_SR_ALIGNMENT",
      "title": "Idaho party alignments and the free-silver split",
      "publisher": "Idaho State Historical Society Reference Series, no. 460",
      "kind": "State historical reference",
      "url": "https://idahodocs.contentdm.oclc.org/digital/api/collection/p16293coll3/id/5765/download#page=3",
      "description": "Follows the Idaho branches of the Republican, Democratic and Populist parties through competing presidential tickets and statewide fusion arrangements."
    },
    {
      "id": "LOCAL_ID_SR_ROLL",
      "title": "Idaho’s United States senators",
      "publisher": "United States Senate Historical Office",
      "kind": "Official congressional chronology",
      "url": "https://www.senate.gov/states/ID/senators.shtml",
      "description": "The Senate’s table records the end of Dubois’s first term and the beginning of Populist Henry Heitfeld’s service in 1897."
    },
    {
      "id": "LOCAL_ID_SR_REES",
      "title": "Idaho Chronology, Nomenclature, Bibliography, the 1898 election",
      "publisher": "John E. Rees, digitized by the Internet Archive",
      "kind": "Historical chronology, published 1918",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/30/Idaho_chronology%2C_nomenclature%2C_bibliography_%28IA_idaho00chronologynreesrich%29.pdf#page=37",
      "description": "Records the 1898 gubernatorial totals and identifies Edgar Wilson as a Silver Republican and Frank Steunenberg as a fusion candidate."
    },
    {
      "id": "LOCAL_ID_SR_WILSON",
      "title": "Edgar Wilson in the Biographical Directory of the United States Congress",
      "publisher": "U.S. House of Representatives, History, Art & Archives",
      "kind": "Officeholder biography",
      "url": "https://history.house.gov/People/Detail/23896",
      "description": "Identifies Wilson’s first election to the House as a Republican and his return as a Silver Republican."
    },
    {
      "id": "LOCAL_ID_SR_DUBOIS",
      "title": "Idaho in the Senate, Fred T. Dubois and the Silver Republican alliance",
      "publisher": "United States Senate Historical Office",
      "kind": "Official congressional chronology",
      "url": "https://www.senate.gov/states/ID/timeline.shtml",
      "description": "Describes Dubois’s leadership of the Idaho Silver Republicans and his change to Democratic affiliation before taking his Senate seat in 1901."
    },
    {
      "id": "LOCAL_ID_SR_MORRISON",
      "title": "John T. Morrison and the Republican reunion",
      "publisher": "Idaho State Historical Society Reference Series, no. 404",
      "kind": "State historical reference",
      "url": "https://history.idaho.gov/wp-content/uploads/2018/08/0404.pdf#page=2",
      "description": "Describes reorganizing efforts among McKinley Republicans in Idaho and names Silver Republican figures who returned to that organization."
    },
    {
      "id": "LOCAL_ID_SR_DUBOIS_PORTRAIT",
      "title": "Fred T. Dubois of Idaho",
      "publisher": "National Photo Company Collection, Library of Congress, via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Sen._Fred_T._Dubois_of_Idaho_LCCN2016821673_(cropped).jpg",
      "description": "The reproduction is a cropped view of the Library of Congress glass negative, cataloged between 1909 and 1920, after Dubois’s Senate service."
    },
    {
      "id": "LOCAL_CA_SF_GGL_GRAFT",
      "title": "Report on the Causes of Municipal Corruption in San Francisco, 1909",
      "publisher": "Committee on Municipal Corruption, Virtual Museum of the City of San Francisco",
      "kind": "Contemporary investigative report",
      "url": "https://sfmuseum.org/hist5/graft1.html",
      "description": "The committee examined conditions behind the graft prosecutions, including relations among organized labor, business interests, and the Ruef–Schmitz administration."
    },
    {
      "id": "LOCAL_CA_SF_GGL_TAYLOR",
      "title": "The appointment and mayoralty of Edward Robeson Taylor",
      "publisher": "San Francisco Chronicle, via SFGATE",
      "kind": "Historical reporting",
      "url": "https://www.sfgate.com/bayarea/article/Exhibition-spotlights-career-of-totally-3237073.php",
      "description": "A retrospective on Taylor’s appointment after the 1907 crisis, his role in reconstituting the Board of Supervisors and his years in City Hall."
    },
    {
      "id": "LOCAL_CA_SF_GGL_FUSION",
      "title": "San Francisco Democrats and the Good Government League agree on a ticket",
      "publisher": "Arizona Republican, via the Library of Congress",
      "kind": "Contemporary newspaper, October 2, 1907",
      "url": "https://www.loc.gov/resource/sn84020558/1907-10-02/ed-1/?st=text",
      "description": "The dispatch reports the Democratic convention’s agreement with the Good Government League and lists candidates on the joint slate."
    },
    {
      "id": "LOCAL_CA_SF_GGL_CAMPAIGN",
      "title": "The Good Government League plans its separate campaign",
      "publisher": "San Francisco Call, via the Library of Congress",
      "kind": "Contemporary newspaper, October 8, 1907",
      "url": "https://tile.loc.gov/storage-services/service/ndnp/curiv/batch_curiv_indio_ver01/data/sn85066387/00175047785/1907100801/0156.pdf#page=1",
      "description": "Describes the league’s plans for public meetings and campaigning for the joint ticket through its own organization."
    },
    {
      "id": "LOCAL_CA_SF_GGL_LISSNER",
      "title": "Letter from Meyer Lissner to Daniel A. Ryan",
      "publisher": "Theodore Roosevelt Center, Dickinson State University",
      "kind": "Archival correspondence, 1907",
      "url": "https://www.theodorerooseveltcenter.org/digital-library/o57220/",
      "description": "Lissner asks Ryan to withdraw and support Taylor, illustrating the effort to unite voters who opposed the Union Labor ticket."
    },
    {
      "id": "LOCAL_CA_SF_GGL_RETURNS",
      "title": "San Francisco election reporting on Taylor and Langdon",
      "publisher": "Morning Oregonian, University of Oregon Libraries",
      "kind": "Contemporary newspaper, November 7, 1907",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1907-11-07/ed-1/seq-1/",
      "description": "Reports the victories of Taylor and Langdon and the success of much of the Good Government slate in 1907."
    },
    {
      "id": "LOCAL_CA_SF_GGL_1909",
      "title": "The City That Knows How: San Francisco, the Great War, and Urban Identity",
      "publisher": "SHAREOK institutional repository",
      "kind": "Historical dissertation",
      "url": "https://shareok.org/items/436f20d1-05b5-4257-9f03-4c31c199e40d/full",
      "description": "A study of San Francisco’s civic identity after the 1906 earthquake includes the 1909 defeats of the reform coalition."
    },
    {
      "id": "LOCAL_CA_SF_GGL_TAYLOR_PORTRAIT",
      "title": "Edward Robeson Taylor as mayor of San Francisco",
      "publisher": "Overland Monthly, via Wikimedia Commons",
      "kind": "Archival magazine portrait",
      "url": "https://commons.wikimedia.org/wiki/File:Hon._Edward_Robeson_Taylor,_Mayor_of_San_Francisco.jpg",
      "description": "The December 1907 issue reproduces Taylor’s portrait and identifies him as mayor following that year’s election."
    },
    {
      "id": "LOCAL_MO_KC_CA_DECLINE",
      "title": "The decline of the Pendergast machine and the 1940 Clean-Sweep campaign",
      "publisher": "Kansas City Public Library, The Pendergast Years",
      "kind": "Historical exhibit essay",
      "url": "https://www.pendergastkc.org/articles/decline-and-fall-pendergast-machine",
      "description": "Describes the earlier reform efforts, the charter vote, the Citizens Association coalition, the 1940 election and the selection of a city manager."
    },
    {
      "id": "LOCAL_MO_KC_CA_WOMEN",
      "title": "Civic Housekeepers: Women’s Organizations, Civic Reform, and the 1940 Elections",
      "publisher": "Kansas City Public Library, The Pendergast Years",
      "kind": "Historical exhibit essay",
      "url": "https://pendergastkc.org/articles/civic-housekeepers-womens-organizations-civic-reform-and-1940-elections",
      "description": "Documents the Women’s Charter Committee, coalition organizing and the practical work of registering voters."
    },
    {
      "id": "LOCAL_MO_KC_CA_ORAL_HISTORY",
      "title": "Kansas City Reform Movement Oral History Collection, K0266",
      "publisher": "State Historical Society of Missouri",
      "kind": "Archive finding aid",
      "url": "https://files.shsmo.org/manuscripts/kansas-city/K0266.pdf#page=1",
      "description": "Describes interviews with participants in reform organizations, the charter campaign and the election that ended the Pendergast coalition’s hold on City Hall."
    },
    {
      "id": "LOCAL_MO_KC_CA_GAGE_PAPERS",
      "title": "John Bailey Gage papers, K0254",
      "publisher": "State Historical Society of Missouri",
      "kind": "Archive finding aid",
      "url": "https://files.shsmo.org/manuscripts/kansas-city/K0254.pdf#page=2",
      "description": "Records Gage’s nonpartisan Citizens Association nomination and his three mayoral terms, with notes on the city’s finances and administration."
    },
    {
      "id": "LOCAL_MO_KC_CA_1942_RADIO",
      "title": "John B. Gage’s Citizens’ Association campaign broadcast, March 27, 1942",
      "publisher": "KMBC, cataloged by WorldCat",
      "kind": "Archival radio catalog record",
      "url": "https://search.worldcat.org/title/752955502",
      "description": "Lists the Citizens’ Association candidate’s broadcast and a separate program in support of the Democratic ticket. The link identifies the recording in the archive catalog."
    },
    {
      "id": "LOCAL_MO_KC_CA_COOKINGHAM",
      "title": "L. P. Cookingham and Kansas City’s first professional city manager",
      "publisher": "Kansas City Public Library, The Pendergast Years",
      "kind": "Historical exhibit essay",
      "url": "https://pendergastkc.org/articles/lp-cookingham",
      "description": "Explains how Cookingham was recruited and describes his changes to employment and budgeting in the early post-Pendergast administration."
    },
    {
      "id": "LOCAL_MO_KC_CA_GAGE_PORTRAIT",
      "title": "John Bailey Gage in the Centennial History of Missouri",
      "publisher": "Centennial History of Missouri, via Wikimedia Commons",
      "kind": "Archival book portrait",
      "url": "https://commons.wikimedia.org/wiki/File:John_Bailey_Gage_(1887%E2%80%931970).png",
      "description": "The 1921 portrait appeared in volume IV, page 695, nineteen years before Gage was elected mayor."
    },
    {
      "id": "LOCAL_OR_1874_TICKET_PRINT",
      "title": "The Independent Ticket in The Democratic Times, April 18, 1874",
      "publisher": "The Democratic Times, digitized by University of Oregon Libraries with the Jacksonville Boosters Foundation",
      "kind": "Contemporary newspaper page",
      "url": "https://oregonnews.uoregon.edu/lccn/sn84022655/1874-04-18/ed-1/seq-2/",
      "description": "The third column near the foot of the page reports the Independent nominations, including Thomas F. Campbell for governor and T. W. Davenport for Congress."
    },
    {
      "id": "LOCAL_OR_1874_CANVASS",
      "title": "Political History of Oregon from 1865 to 1876, part two",
      "publisher": "Oregon Historical Quarterly, via Wikisource",
      "kind": "Historical account, published 1902",
      "url": "https://en.wikisource.org/wiki/Oregon_Historical_Quarterly/Volume_3/Political_History_of_Oregon_from_1865_to_1876_(part_2)",
      "description": "Summarizes the party conventions and transcribes the legislature’s joint canvass for governor in September 1874."
    },
    {
      "id": "LOCAL_OR_1874_DAVENPORT",
      "title": "Timothy Woodbridge Davenport",
      "publisher": "The Oregon Encyclopedia, Oregon Historical Society",
      "kind": "Historical biography",
      "url": "https://www.oregonencyclopedia.org/articles/davenport_timothy_woodbridge_/",
      "description": "Describes Davenport’s Republican legislative background, Grange activity and 1874 Independent congressional candidacy."
    },
    {
      "id": "LOCAL_OR_1874_CAMPBELL",
      "title": "Thomas Franklin Campbell, president of Christian College",
      "publisher": "Western Oregon University Repository",
      "kind": "Institutional biography",
      "url": "https://wou.omeka.net/s/repository/page/Thomas-Franklin-Campbell-1869",
      "description": "Accounts for Campbell’s family and educational background and his leadership of Christian College in Monmouth."
    },
    {
      "id": "LOCAL_OR_1874_CANVASSING",
      "title": "A defense of the Independent nominees, May 21, 1874",
      "publisher": "The Independent, Historic Oregon Newspapers, University of Oregon Libraries",
      "kind": "Contemporary newspaper page",
      "url": "https://oregonnews.uoregon.edu/lccn/sn93051619/1874-05-21/ed-1/seq-2/",
      "description": "The Forest Grove paper discusses the nomination process and the objections raised against the Independent ticket."
    },
    {
      "id": "LOCAL_OR_1874_HOUSE_VOTE",
      "title": "Oregon at-large congressional election, June 1, 1874",
      "publisher": "Elections Archive",
      "kind": "Historical election return transcription",
      "url": "https://electionsarchive.com/us/or/1874-06-general/house-at-large",
      "description": "Lists George A. La Dow, Richard Williams and Timothy W. Davenport in the 1874 race for Oregon’s seat in the U.S. House."
    },
    {
      "id": "LOCAL_OR_1874_LEGISLATURE",
      "title": "Oregon’s Eighth Legislative Assembly, 1874",
      "publisher": "Oregon Legislative Policy and Research Office",
      "kind": "Official legislative roster",
      "url": "https://www.oregonlegislature.gov/citizen_engagement/Reports/Chronological.pdf#page=100",
      "description": "The roster identifies Independent members in both chambers and lists the party totals for the 1874 regular session."
    },
    {
      "id": "LOCAL_AL_JD_KOLB",
      "title": "Reuben F. Kolb",
      "publisher": "Encyclopedia of Alabama",
      "kind": "Historical biography",
      "url": "https://encyclopediaofalabama.org/article/reuben-f-kolb/",
      "description": "Traces Kolb’s work in agricultural organizations and his contested campaigns for governor in 1890, 1892 and 1894."
    },
    {
      "id": "LOCAL_AL_JD_1892",
      "title": "Governor’s Election of 1892",
      "publisher": "Encyclopedia of Alabama",
      "kind": "Historical encyclopedia",
      "url": "https://encyclopediaofalabama.org/article/governors-election-of-1892/",
      "description": "Describes the Jeffersonian Democratic coalition, its appeals to voters and the reported county and statewide results."
    },
    {
      "id": "LOCAL_AL_JD_JONES",
      "title": "Thomas Goode Jones and the Democratic split",
      "publisher": "Encyclopedia of Alabama",
      "kind": "Officeholder biography",
      "url": "https://encyclopediaofalabama.org/article/thomas-goode-jones-1890-94/",
      "description": "Provides the regular Democratic governor’s background and describes the struggle over the party’s 1892 nomination."
    },
    {
      "id": "LOCAL_AL_JD_OATES",
      "title": "William Calvin Oates and the 1894 gubernatorial election",
      "publisher": "Encyclopedia of Alabama",
      "kind": "Officeholder biography",
      "url": "https://encyclopediaofalabama.org/article/william-calvin-oates-1894-96/",
      "description": "Follows the campaign, the official result and the separate oaths taken by Oates and Kolb on December 1, 1894."
    },
    {
      "id": "LOCAL_AL_JD_SAYRE",
      "title": "Alabama’s Shame: The Historical Origins of the 1901 Constitution",
      "publisher": "Wayne Flynt, Alabama Law Review",
      "kind": "Historical scholarship",
      "url": "https://law.ua.edu/wp-content/uploads/archive/law-review-articles/Volume%2053/Issue%201/Flynt.pdf#page=3",
      "description": "Places the 1893 Sayre Election Law and the disputed gubernatorial contests in the longer history of Black disfranchisement and one-party rule."
    },
    {
      "id": "LOCAL_AL_JD_SENATE_INQUIRY",
      "title": "Senate report on a proposed inquiry into Alabama’s 1894 election",
      "publisher": "U.S. Senate Committee on Privileges and Elections, via GovInfo",
      "kind": "Congressional report, 1896",
      "url": "https://www.govinfo.gov/content/pkg/SERIALSET-03363_00_00-173-0447-0000/pdf/SERIALSET-03363_00_00-173-0447-0000.pdf#page=1",
      "description": "The committee printed the opposition’s allegations and recommended a resolution proposing an investigation."
    },
    {
      "id": "LOCAL_AL_JD_KOLB_PORTRAIT",
      "title": "Portrait of Reuben F. Kolb",
      "publisher": "Encyclopedia of Alabama, via Wikimedia Commons",
      "kind": "Archival portrait",
      "url": "https://commons.wikimedia.org/wiki/File:Reuben_F._Kolb.png",
      "description": "An early portrait of Kolb, an agricultural organizer who headed the Jeffersonian coalition’s statewide ticket."
    },
    {
      "id": "LOCAL_NY_CD_ORGANIZATION",
      "title": "The County Democracy in New York City",
      "publisher": "Frederick William Dallinger, Nominations for Elective Office in the United States",
      "kind": "Study of party organization, published 1897",
      "url": "https://upload.wikimedia.org/wikipedia/commons/0/01/Nominations_for_elective_office_in_the_United_States%3B_%28IA_nominationsforel00dallrich%29.pdf#page=127",
      "description": "Describes the coalition of anti-Tammany Democrats, its original plan of organization and the role of election-district associations in nominations."
    },
    {
      "id": "LOCAL_NY_CD_MYERS",
      "title": "The New York County Democracy in The History of Tammany Hall",
      "publisher": "Gustavus Myers, transcribed by Project Gutenberg",
      "kind": "Historical account, second edition, 1917",
      "url": "https://www.gutenberg.org/files/53115/53115-h/53115-h.htm#CHAPTER_XXVII",
      "description": "Follows the formation of County Democracy and the changing alliances among New York Democratic organizations during the 1880s."
    },
    {
      "id": "LOCAL_NY_CD_MARTINE",
      "title": "Randolph B. Martine",
      "publisher": "Historical Society of the New York Courts",
      "kind": "Historical biography",
      "url": "https://history.nycourts.gov/figure/randolph-martine/",
      "description": "Identifies the County Democracy ticket that elected Martine as New York County’s district attorney in 1884."
    },
    {
      "id": "LOCAL_NY_CD_GRANT_1884",
      "title": "Hugh John Grant and the 1884 and 1888 mayoral campaigns",
      "publisher": "National Museum of American History, Smithsonian Institution",
      "kind": "Historical diary annotation",
      "url": "https://americanhistory.si.edu/steinwaydiary/annotations/?id=855",
      "description": "Traces Grant’s first mayoral defeat and his later election with the backing of the Tammany organization."
    },
    {
      "id": "LOCAL_NY_CD_1886_RACE",
      "title": "1886: The Men Who Would Be Mayor",
      "publisher": "City Journal",
      "kind": "Historical essay",
      "url": "https://www.city-journal.org/article/1886-the-men-who-would-be-mayor",
      "description": "Describes the agreement to nominate Hewitt and the three-way campaign with Henry George and Theodore Roosevelt."
    },
    {
      "id": "LOCAL_NY_CD_MAYORAL_CARTOON",
      "title": "The Mayoralty Contest—They Had Their Little Booms",
      "publisher": "Walt McDougall, New York World, October 17, 1886. Reproduced by Albert Shaw, via the Internet Archive",
      "kind": "Archival political cartoon",
      "url": "https://archive.org/details/cartoonhistoryof00shaw/page/n30/mode/1up",
      "description": "The cartoon depicts the campaigns and prospective candidates discussed in October 1886, including a George campaign plant beside a watering can marked Labor Vote."
    },
    {
      "id": "LOCAL_NY_CD_RETURN_1888",
      "title": "New York’s 1888 mayoral result in The Iconography of Manhattan Island",
      "publisher": "I. N. Phelps Stokes, Columbia University Libraries",
      "kind": "Historical chronology and newspaper citations",
      "url": "https://www.columbia.edu/cu/lweb/digital/collections/cul/texts/ldpd_5800727_005/pages/ldpd_5800727_005_00001114.html",
      "description": "The November 6, 1888 entry describes the County Democracy’s renomination of Hewitt and Grant’s victory on the Tammany ticket."
    },
    {
      "id": "LOCAL_NY_CD_HEWITT_PORTRAIT",
      "title": "Abram Stevens Hewitt of New York",
      "publisher": "Brady-Handy Collection, Library of Congress, via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Hewitt,_Hon._Abram_S._of_New_York_Trim.jpg",
      "description": "This portrait from Hewitt’s congressional years predates his New York mayoral campaigns."
    },
    {
      "id": "LOCAL_WI_MKE_FUSION_SEIDEL",
      "title": "Milwaukee Socialism and the Emil Seidel era",
      "publisher": "University of Wisconsin–Milwaukee Libraries",
      "kind": "Archival exhibit",
      "url": "https://uwm.edu/lib-collections/mke-socialism/",
      "description": "Introduces the Socialist administration elected in 1910, its program and the 1912 election."
    },
    {
      "id": "LOCAL_WI_MKE_FUSION_TIMELINE",
      "title": "Milwaukee History Timeline, the Socialist and fusion administrations",
      "publisher": "Milwaukee County Historical Society",
      "kind": "Local historical chronology",
      "url": "https://milwaukeehistory.net/resources/milwaukee-history-timeline/",
      "description": "Chronicles the 1912 alliance, Bading’s rematch with Seidel in 1914 and Hoan’s victory in 1916."
    },
    {
      "id": "LOCAL_WI_MKE_FUSION_RETURNS",
      "title": "Milwaukee’s 1912 election in The Graphic",
      "publisher": "The Graphic, via California Revealed",
      "kind": "Contemporary weekly newspaper, April 6, 1912",
      "url": "https://californiarevealed.org/do/355082/iiif/3c6cd359-891c-4934-8bd3-26bafd860c6e/full/full/0/cl_000607_access.pdf#page=4",
      "description": "The Los Angeles weekly reports Bading’s victory over Seidel and gives the margin as about 12,000 votes."
    },
    {
      "id": "LOCAL_WI_MKE_FUSION_1914_PRIMARY",
      "title": "Milwaukee’s nonpartisan primary explained in the Buffalo Socialist",
      "publisher": "Buffalo Socialist, digitized by Marxists Internet Archive",
      "kind": "Contemporary newspaper, March 21, 1914",
      "url": "https://www.marxists.org/history/usa/pubs/buffalo-socialist/v2n94-mar-21-1914-Buf-Soc.pdf#page=2",
      "description": "The Socialist newspaper explains the two-candidate rule for the general election and reports on the four candidates seeking to advance from the primary."
    },
    {
      "id": "LOCAL_WI_MKE_FUSION_1914_RETURNS",
      "title": "Milwaukee’s mayor and city attorney in the 1914 returns",
      "publisher": "Port Gibson Reveille, via the Library of Congress",
      "kind": "Contemporary newspaper, April 16, 1914",
      "url": "https://tile.loc.gov/storage-services/service/ndnp/msar/batch_msar_jacard_ver01/data/sn86090233/00199917481/1914041601/0516.pdf#page=1",
      "description": "Reports Bading’s reelection over Seidel and Socialist Daniel Hoan’s victory for city attorney."
    },
    {
      "id": "LOCAL_WI_MKE_FUSION_HOAN",
      "title": "Daniel Hoan and the Golden Age of Socialist Government in Milwaukee",
      "publisher": "Todd Fulda, American Journal of Economics and Sociology",
      "kind": "Historical scholarship, published 2016",
      "url": "https://onlinelibrary.wiley.com/doi/10.1111/ajes.12136",
      "description": "Discusses Bading’s joint campaign, changes to city election rules and Hoan’s later citywide support."
    },
    {
      "id": "LOCAL_WI_MKE_FUSION_BADING_PHOTO",
      "title": "Dr. Gerhard A. Bading, March 26, 1912",
      "publisher": "Bain News Service, Library of Congress, via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Dr._Gerhard_A._Bading_LCCN2014686773_Crop.jpg",
      "description": "The glass-negative portrait is dated March 26, 1912, a week before Bading won the mayoral election."
    },
    {
      "id": "LOCAL_WA_FL_PLATFORM_1920",
      "title": "Washington Farmer–Labor platform and candidates in The Labor Journal",
      "publisher": "The Labor Journal (Everett), via Library of Congress",
      "kind": "Party platform and contemporary newspaper",
      "url": "https://chroniclingamerica.loc.gov/lccn/sn88085620/1920-09-17/ed-1/seq-1/",
      "description": "Everett’s labor paper printed the state platform and identified Robert Bridges. The page includes a transcription and an image of the original.",
      "profiles": [
        "Farmer–Labor Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_FL_GRANGE",
      "title": "Washington State Grange",
      "publisher": "HistoryLink",
      "kind": "Party history research",
      "url": "https://www.historylink.org/File/10717",
      "description": "Describes the Yakima meeting, William Bouck’s 1920 congressional candidacy and the split within the Grange the following year.",
      "profiles": [
        "Farmer–Labor Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_FL_ELECT_1920",
      "title": "Washington’s 1920 election for president and governor",
      "publisher": "HistoryLink",
      "kind": "Party history research",
      "url": "https://historylink.org/File/5576",
      "description": "Explains falling farm prices, the gubernatorial race and the dispute over land leased to Japanese tenants.",
      "profiles": [
        "Farmer–Labor Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_FL_UW",
      "title": "Rough Beginnings: The Early History of the Communist Party of Washington State",
      "publisher": "University of Washington Civil Rights and Labor History Consortium",
      "kind": "Party history research",
      "url": "https://depts.washington.edu/labhist/cpproject/ko.shtml",
      "description": "Uses the Mark Litchman papers to trace relations among the state Farmer–Labor Party, the Seattle Labor Party and the Workers Party.",
      "profiles": [
        "Farmer–Labor Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_FL_PORT",
      "title": "The growth of the Port of Seattle",
      "publisher": "University of Washington Waterfront Workers History Project",
      "kind": "Historical monograph",
      "url": "https://depts.washington.edu/dock/images/magden/seattle/Ch4_OCR.pdf#page=7",
      "description": "Ronald Magden describes the early public Port of Seattle commission and Robert Bridges’s relationship with longshore labor.",
      "profiles": [
        "Farmer–Labor Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_FL_CANVASS_1920",
      "title": "Washington legislative journal, official 1920 state election canvass",
      "publisher": "Washington State Legislature",
      "kind": "Official election returns",
      "url": "https://leg.wa.gov/media/2nbljwje/1920-21housejournalexs.pdf#page=64",
      "description": "Printed page 16 records statewide totals by office for the 1920 general election.",
      "profiles": [
        "Farmer–Labor Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_FL_RAIL_MAP_1922",
      "title": "Union Pacific system and connecting railroads, 1922",
      "publisher": "The Portal to Texas History, University of North Texas Libraries",
      "kind": "Archival railroad map",
      "url": "https://texashistory.unt.edu/ark:/67531/metapth192776/",
      "description": "A cartographic record of the railway lines linking Washington cities with the interior and the wider West.",
      "profiles": [
        "Farmer–Labor Party of Washington"
      ]
    },
    {
      "id": "LOCAL_SD_FL_DALY_PHOTO",
      "title": "Miss Alice L. Daly, May 3, 1922",
      "publisher": "Library of Congress Prints and Photographs Division",
      "kind": "Archival photograph",
      "url": "https://www.loc.gov/resource/npcc.22857/",
      "description": "National Photo Company portrait of Alice Lorraine Daly during the year she ran for governor.",
      "profiles": [
        "Farmer–Labor Party of South Dakota"
      ]
    },
    {
      "id": "LOCAL_SD_FL_DALY_BIO",
      "title": "Alice Lorraine Daly",
      "publisher": "History in South Dakota, Liz Almlie",
      "kind": "Party history research",
      "url": "https://historysouthdakota.wordpress.com/womens-suffrage-in-sodak/biographies-of-womens-suffrage/alice-lorraine-daly/",
      "description": "Chronology of Daly’s suffrage work, Nonpartisan League campaigning, political writing and later work on the Dakota Free Press.",
      "profiles": [
        "Farmer–Labor Party of South Dakota"
      ]
    },
    {
      "id": "LOCAL_SD_FL_DALY_PRESS",
      "title": "Dakota Images: Alice Lorraine Daly",
      "publisher": "South Dakota Historical Society Press",
      "kind": "Historical biography",
      "url": "https://www.sdhspress.com/journal/south-dakota-history-51-1/dakota-images-alice-lorraine-daley",
      "description": "A short historical biography gives context for her public speaking, suffrage work and third-party campaigns.",
      "profiles": [
        "Farmer–Labor Party of South Dakota"
      ]
    },
    {
      "id": "LOCAL_SD_FL_GLEND_1922",
      "title": "Glendale Daily Press, June 8, 1922, front page",
      "publisher": "Glendale Daily Press, via Wikimedia Commons",
      "kind": "Contemporary newspaper",
      "url": "https://commons.wikimedia.org/wiki/File:Glendale_Daily_Press_1922-06-08_(IA_cgl_001830).pdf",
      "description": "California coverage of the South Dakota Non-Partisan gubernatorial nomination, with a portrait of Daly.",
      "profiles": [
        "Farmer–Labor Party of South Dakota"
      ]
    },
    {
      "id": "LOCAL_SD_FL_1922_CANVASS",
      "title": "Official 1922 South Dakota vote by county, governor",
      "publisher": "South Dakota Secretary of State",
      "kind": "Official election returns",
      "url": "https://sdsos.gov/elections-voting/assets/historicalelectiondata/1922general0001.pdf#page=2",
      "description": "The contemporary state manual records Daly under the Non-Partisan label and reports the three statewide vote totals.",
      "profiles": [
        "Farmer–Labor Party of South Dakota"
      ]
    },
    {
      "id": "LOCAL_SD_FL_1924_CANVASS",
      "title": "Official South Dakota election statistics, 1924 and 1926",
      "publisher": "South Dakota Secretary of State",
      "kind": "Official election returns",
      "url": "https://sdsos.gov/elections-voting/assets/Archive/Prior%20to%202026/ElectionsReturnsPre1972.pdf#page=11",
      "description": "South Dakota’s legislative manual records the Farmer–Labor ballot label and totals for statewide and congressional candidates.",
      "profiles": [
        "Farmer–Labor Party of South Dakota"
      ]
    },
    {
      "id": "LOCAL_SD_FL_CROWDED",
      "title": "The Crowded Field: Eight Men for the Senate",
      "publisher": "South Dakota State Historical Society",
      "kind": "Party history research",
      "url": "https://www.sdhspress.com/journal/south-dakota-history-9-4/the-crowded-field-eight-men-for-the-senate",
      "description": "Explains the 1924 contest, failed fusion negotiations and the struggle between Tom Ayres and Mark Bates over the Farmer–Labor nomination.",
      "profiles": [
        "Farmer–Labor Party of South Dakota"
      ]
    },
    {
      "id": "LOCAL_SD_FL_PYLE_PAPERS",
      "title": "Mamie Shields Pyle papers",
      "publisher": "Richardson Collection, Digital Library of South Dakota",
      "kind": "Archival correspondence index",
      "url": "https://explore.digitalsd.org/digital/collection/richardson/id/7613",
      "description": "The manuscript collection documents South Dakota suffrage organizing. Almlie identifies a November 9, 1918 letter from Daly to Pyle in the 1918 correspondence.",
      "profiles": [
        "Farmer–Labor Party of South Dakota"
      ]
    },
    {
      "id": "LOCAL_PA_RD_OVERVIEW",
      "title": "The Reading Socialists in Retrospect",
      "publisher": "Berks History Center",
      "kind": "Party history research",
      "url": "https://berkshistory.org/article/the-reading-socialists-in-retrospect/",
      "description": "Chronology of union cooperation, the 1927 and 1929 elections, fusion opposition and the city administrations.",
      "profiles": [
        "Socialist Party of Reading"
      ]
    },
    {
      "id": "LOCAL_PA_RD_EARLY",
      "title": "The Early Years of Reading Socialism",
      "publisher": "Pennsylvania Heritage",
      "kind": "Party history research",
      "url": "https://paheritage.wpengine.com/article/early-years-reading-socialism/",
      "description": "Places the growth of Reading’s Socialist organization in the context of industrial work and labor organizing.",
      "profiles": [
        "Socialist Party of Reading"
      ]
    },
    {
      "id": "LOCAL_PA_RD_STUMP_BIO",
      "title": "J. Henry Stump: Reading’s Most Memorable Mayor",
      "publisher": "Berks History Center",
      "kind": "Historical biography",
      "url": "https://berkshistory.org/article/j-henry-stump-readings-most-memorable-mayor/",
      "description": "A local biography of Stump and his years in Reading politics.",
      "profiles": [
        "Socialist Party of Reading"
      ]
    },
    {
      "id": "LOCAL_PA_RD_PRESS_ARCHIVE",
      "title": "Reading Labor Advocate Records, MG-184",
      "publisher": "Pennsylvania State Archives",
      "kind": "Archival finding aid",
      "url": "https://www.phmc.state.pa.us/bah/DAM/mg/mg184.htm",
      "description": "Inventories minutes, financial records, photographs and correspondence associated with the local labor newspaper.",
      "profiles": [
        "Socialist Party of Reading"
      ]
    },
    {
      "id": "LOCAL_PA_RD_MAURER_PHOTO",
      "title": "J. H. Maurer, Bain News Service glass negative",
      "publisher": "Library of Congress Prints and Photographs Division",
      "kind": "Archival photograph",
      "url": "https://www.loc.gov/pictures/item/2014709441/",
      "description": "Bain News Service portrait of the labor leader who served on Reading’s city council.",
      "profiles": [
        "Socialist Party of Reading"
      ]
    },
    {
      "id": "LOCAL_PA_RD_WIN_1927",
      "title": "The New Leader reports the Reading Socialist victory, November 12, 1927",
      "publisher": "The New Leader, via Marxists Internet Archive",
      "kind": "Contemporary newspaper",
      "url": "https://www.marxists.org/history/usa/pubs/new-leader/1927/v04n21-nov-12-1927-NL.pdf#page=1",
      "description": "The front page reports the municipal election and prints portraits of Stump and Maurer.",
      "profiles": [
        "Socialist Party of Reading"
      ]
    },
    {
      "id": "LOCAL_PA_RD_STUMP_1927",
      "title": "Reading Sets New Standard, Says Stump",
      "publisher": "J. Henry Stump in The New Leader, via Marxists Internet Archive",
      "kind": "First-person election statement",
      "url": "https://www.marxists.org/history/usa/pubs/new-leader/1927/v04n22-nov-19-1927-NL.pdf#page=2",
      "description": "In the right column of page two, the mayor-elect addresses voters after the 1927 election.",
      "profiles": [
        "Socialist Party of Reading"
      ]
    },
    {
      "id": "LOCAL_PA_RD_HOOPES",
      "title": "Darlington Hoopes, member biography",
      "publisher": "Pennsylvania House of Representatives Archives",
      "kind": "Legislative biography",
      "url": "https://archives.house.state.pa.us/people/member-biography?ID=1938",
      "description": "Tracks Hoopes’s service as a Socialist representative from Berks County and links to his papers.",
      "profiles": [
        "Socialist Party of Reading"
      ]
    },
    {
      "id": "LOCAL_PA_RD_WILSON",
      "title": "Lilith M. Wilson, member biography",
      "publisher": "Pennsylvania House of Representatives Archives",
      "kind": "Legislative biography",
      "url": "https://archives.house.state.pa.us/people/member-biography?ID=2406",
      "description": "Documents Wilson’s election and service as a Socialist representative from Berks County.",
      "profiles": [
        "Socialist Party of Reading"
      ]
    },
    {
      "id": "LOCAL_NY_FPE_FINDING_AID",
      "title": "Freedom and Peace Party Presidential Campaign Pamphlet collection",
      "publisher": "Missouri Historical Society",
      "kind": "Archival finding aid",
      "url": "https://mohistory.mobiusconsortium.org/repositories/2/resources/596",
      "description": "Names the New York organization as creator, dates the first convention and distinguishes it from California’s Peace and Freedom Party.",
      "profiles": [
        "Freedom and Peace Party of New York"
      ]
    },
    {
      "id": "LOCAL_NY_FPE_BROCHURE_FRONT",
      "title": "Vote for Real! Gregory–Lane brochure cover, 1968",
      "publisher": "Missouri Historical Society, via Digital Public Library of America",
      "kind": "Campaign literature",
      "url": "https://commons.wikimedia.org/wiki/File:Brochure_for_the_presidential_campaign_of_Dick_Gregory_and_Mark_Lane,_Freedom_and_Peace_Party,_1968_-_DPLA_-_1d29828867fc423edb497525d1ae49a1_(page_1).jpg",
      "description": "The campaign cover features Dick Gregory and identifies his New York ballot column and vice-presidential running mate.",
      "profiles": [
        "Freedom and Peace Party of New York"
      ]
    },
    {
      "id": "LOCAL_NY_FPE_BROCHURE_PLATFORM",
      "title": "Vote for Real! Gregory–Lane brochure platform, 1968",
      "publisher": "Missouri Historical Society, via Digital Public Library of America",
      "kind": "Party platform and campaign literature",
      "url": "https://commons.wikimedia.org/wiki/File:Brochure_for_the_presidential_campaign_of_Dick_Gregory_and_Mark_Lane,_Freedom_and_Peace_Party,_1968_-_DPLA_-_1d29828867fc423edb497525d1ae49a1_(page_2).jpg",
      "description": "The unfolded side lists the party’s demands, Gregory’s campaign biography and a number of campaign sponsors.",
      "profiles": [
        "Freedom and Peace Party of New York"
      ]
    },
    {
      "id": "LOCAL_NY_FPE_OFFICIAL_1968",
      "title": "New York Electoral College proceedings, 1968 presidential vote",
      "publisher": "New York State Library",
      "kind": "Official election returns",
      "url": "https://nysl.ptfs.com/aw-server/rest/product/purl/NYSL/s/949f0caf-d966-495a-9ece-792fc84ed0c1#page=41",
      "description": "The official statewide totals list Freedom and Peace separately, with 24,517 votes for Gregory and Lane.",
      "profiles": [
        "Freedom and Peace Party of New York"
      ]
    },
    {
      "id": "LOCAL_NY_FPE_NMAAHC",
      "title": "Pamphlet for Dick Gregory’s 1968 write-in presidential campaign",
      "publisher": "Smithsonian National Museum of African American History and Culture",
      "kind": "Campaign literature record",
      "url": "https://nmaahc.si.edu/object/nmaahc_2022.63.4",
      "description": "Catalogs the hourglass symbols and the printed instruction to vote in Column H on New York machines.",
      "profiles": [
        "Freedom and Peace Party of New York"
      ]
    },
    {
      "id": "LOCAL_NY_FPE_MILITANT",
      "title": "Contemporary report on the Freedom and Peace nomination",
      "publisher": "The Militant, September 13, 1968",
      "kind": "Contemporary newspaper",
      "url": "https://www.themilitant.com/1968/3237/MIL3237.pdf#page=10",
      "description": "The Socialist Workers Party newspaper documents the September announcement, Mark Lane’s nomination and disagreement over Eldridge Cleaver.",
      "profiles": [
        "Freedom and Peace Party of New York"
      ]
    },
    {
      "id": "LOCAL_NY_FPE_TULANE",
      "title": "Dick Gregory for President rally leaflet",
      "publisher": "Amistad Research Center, via Civil Rights Digital Library",
      "kind": "Archival campaign literature record",
      "url": "https://crdl.usg.edu/record/lru_tulane-p16313coll42_21132",
      "description": "Collection record for campaign literature preserved outside the party’s own archive.",
      "profiles": [
        "Freedom and Peace Party of New York"
      ]
    },
    {
      "id": "LOCAL_IL_FL_BLOOMINGTON",
      "title": "Bloomington Labor Party of 1919 and its Labor’s Choice handbill",
      "publisher": "Bloomington–Normal Trades and Labor Assembly",
      "kind": "Campaign handbill and local history",
      "url": "https://unionhall.aflcio.org/bntlabor/mclean-county-labor-history/mclean-county-labor-national-leaders-emerge-community",
      "description": "The local labor history reproduces the five-candidate handbill from the Illinois State University Archives and traces the Bloomington election and Springfield convention.",
      "profiles": [
        "Farmer–Labor Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_FL_FITZ_PORTRAIT",
      "title": "John Fitzpatrick, President of the Chicago Federation of Labor",
      "publisher": "Library of Congress Prints and Photographs Division",
      "kind": "Archival photograph",
      "url": "https://www.loc.gov/pictures/item/2016843711/",
      "description": "A National Photo Company glass negative, dated about 1929, shows the Chicago labor leader who ran for mayor in 1919.",
      "profiles": [
        "Farmer–Labor Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_FL_WALKER_PORTRAIT",
      "title": "John H. Walker in the Illinois State Council of Defense group photograph",
      "publisher": "National Archives, via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:John_H._Walker_(NARA_-_26432775)_(cropped).jpg",
      "description": "A labeled detail from the International Film Service group photograph in National Archives record 26432775.",
      "profiles": [
        "Farmer–Labor Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_FL_RURAL",
      "title": "Rural Radicals: Illinois and the Farmer-Labor Party",
      "publisher": "Eastern Illinois University, Historia",
      "kind": "Historical research",
      "url": "https://www.eiu.edu/historia/Barford.pdf",
      "description": "Traces the Cook County and statewide organizations and compares the party’s support in Chicago and in downstate mining counties.",
      "profiles": [
        "Farmer–Labor Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_FL_MAJORITY",
      "title": "Chicago Labor Press and The New Majority",
      "publisher": "University of Washington Civil Rights and Labor History Consortium",
      "kind": "Newspaper history",
      "url": "https://depts.washington.edu/labhist/laborpress/Mitchell.htm",
      "description": "Explains how the Chicago Federation of Labor’s newspaper supported independent labor politics and addressed readers outside the unions.",
      "profiles": [
        "Farmer–Labor Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_FL_WALKER_BIO",
      "title": "John H. Walker, Union Hall of Honor",
      "publisher": "Illinois Labor History Society",
      "kind": "Historical biography",
      "url": "https://www.illinoislaborhistory.org/hall-of-honor-articles/2011",
      "description": "Follows Walker’s career in the mines, the United Mine Workers and the Illinois State Federation of Labor.",
      "profiles": [
        "Farmer–Labor Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_FL_GOV_RETURNS",
      "title": "Illinois election for governor, November 2, 1920",
      "publisher": "Elections Archive",
      "kind": "Election returns",
      "url": "https://electionsarchive.com/us/il/1920-11-02-general/governor",
      "description": "The statewide tabulation identifies Walker and the distinct Socialist candidacy of Andrew Lafin.",
      "profiles": [
        "Farmer–Labor Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_FL_FITZ_BIO",
      "title": "John Fitzpatrick, biographical entry",
      "publisher": "Jane Addams Digital Edition, Ramapo College of New Jersey",
      "kind": "Historical biography",
      "url": "https://digital.janeaddams.ramapo.edu/items/show/12461",
      "description": "Identifies Fitzpatrick’s Chicago Federation of Labor leadership and places his electoral campaigns in his organizing career.",
      "profiles": [
        "Farmer–Labor Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_CO_FL_1920_GOV",
      "title": "Colorado general election of 1920, governor",
      "publisher": "Colorado Secretary of State",
      "kind": "Official election returns",
      "url": "https://historicalelectiondata.coloradosos.gov/contest/21678",
      "description": "Combines W. P. Collins’s Farmer–Labor and Socialist affiliation in the display and links to the original statewide abstract.",
      "profiles": [
        "Farmer–Labor Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_CO_FL_1920_COUNTS",
      "title": "Colorado election for governor, November 2, 1920",
      "publisher": "Elections Archive",
      "kind": "Election returns",
      "url": "https://electionsarchive.com/us/co/1920-11-02-general/governor",
      "description": "Shows the statewide vote for W. P. Collins separately from Democratic nominee James M. Collins.",
      "profiles": [
        "Farmer–Labor Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_CO_FL_DENVER_1924",
      "title": "Denver organizing report, The Daily Worker, June 13, 1924",
      "publisher": "The Daily Worker, via Marxists Internet Archive",
      "kind": "Contemporary newspaper",
      "url": "https://www.marxists.org/history/usa/pubs/dailyworker/1924/v02a-n074-jun-13-1924-DW-LOC.pdf#page=5",
      "description": "The Workers Party newspaper reports a meeting of Denver unionists and political groups that set up an Independent Labor Party.",
      "profiles": [
        "Farmer–Labor Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_CO_FL_1924_PRES",
      "title": "Colorado general election of 1924, president",
      "publisher": "Colorado Secretary of State",
      "kind": "Official election returns",
      "url": "https://historicalelectiondata.coloradosos.gov/contest/25263",
      "description": "Identifies Robert M. La Follette as the Farmer–Labor and La Follette presidential candidate in Colorado.",
      "profiles": [
        "Farmer–Labor Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_CO_FL_1924_GOV",
      "title": "Colorado general election of 1924, governor",
      "publisher": "Colorado Secretary of State",
      "kind": "Official election returns",
      "url": "https://historicalelectiondata.coloradosos.gov/contest/21914",
      "description": "Lists J. Frank Coss on the Farmer–Labor and La Follette line and Louis E. Leeder as the Socialist candidate.",
      "profiles": [
        "Farmer–Labor Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_CO_FL_1924_GOV_COUNTS",
      "title": "Colorado election for governor, November 4, 1924",
      "publisher": "Elections Archive",
      "kind": "Election returns",
      "url": "https://electionsarchive.com/us/co/1924-11-04-general/governor",
      "description": "Transcribes the statewide total for Coss and the results of the other candidates.",
      "profiles": [
        "Farmer–Labor Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_CO_FL_1924_SEN_SHORT",
      "title": "Colorado general election of 1924, U.S. Senate short term",
      "publisher": "Colorado Secretary of State",
      "kind": "Official election returns",
      "url": "https://historicalelectiondata.coloradosos.gov/contest/21913",
      "description": "Identifies Charles T. Philp as the Farmer–Labor candidate for the unexpired term.",
      "profiles": [
        "Farmer–Labor Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_CO_FL_1924_SEN_LONG",
      "title": "Colorado election for the full U.S. Senate term, November 4, 1924",
      "publisher": "Elections Archive",
      "kind": "Election returns",
      "url": "https://electionsarchive.com/us/co/1924-11-04-general/senate",
      "description": "Lists Morton Alexander and his votes in the separate contest for the regular term.",
      "profiles": [
        "Farmer–Labor Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_CO_FL_LAFOLLETTE_POSTER",
      "title": "Progressive for President Robert M. La Follette",
      "publisher": "Library of Congress Prints and Photographs Division",
      "kind": "Campaign poster",
      "url": "https://www.loc.gov/item/2011647874/",
      "description": "A 1924 Progressive campaign poster centers an Underwood & Underwood portrait of La Follette between Liberty Bells.",
      "profiles": [
        "Farmer–Labor Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_CO_FL_LAFOLLETTE_RADIO",
      "title": "Robert M. La Follette at his first radio campaign speech",
      "publisher": "Library of Congress Prints and Photographs Division",
      "kind": "Archival photograph",
      "url": "https://www.loc.gov/pictures/item/2016849480/",
      "description": "The National Photo Company record dates the image to September 1, 1924.",
      "profiles": [
        "Farmer–Labor Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_NY_SCH_LUNN_PORTRAIT",
      "title": "George R. Lunn, Bain News Service portrait",
      "publisher": "Library of Congress Prints and Photographs Division",
      "kind": "Archival photograph",
      "url": "https://www.loc.gov/pictures/item/ggb2006006064/",
      "description": "Portrait of the Schenectady mayor, preserved in the George Grantham Bain Collection.",
      "profiles": [
        "Socialist Party of Schenectady"
      ]
    },
    {
      "id": "LOCAL_NY_SCH_STRIKERS_CITY_HALL",
      "title": "Schenectady welcomes Little Falls textile strikers at City Hall",
      "publisher": "International Socialist Review, via Wikimedia Commons",
      "kind": "Contemporary photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Schenectady_Socialists_Welcoming_Little_Falls_Strikers_at_City_Hall.png",
      "description": "A February 1913 Socialist periodical published this photograph of the strikers’ visit to Schenectady.",
      "profiles": [
        "Socialist Party of Schenectady"
      ]
    },
    {
      "id": "LOCAL_NY_SCH_COUNTY_HISTORY",
      "title": "George Lunn and the Socialist victory in Schenectady",
      "publisher": "Schenectady County Historical Society",
      "kind": "Local historical research",
      "url": "https://schenectadyhistorical.org/wp-content/uploads/2020/04/2020-2.pdf#page=4",
      "description": "Reviews the election, city services and George Lunn’s role at Little Falls using the local history by Bill Buell.",
      "profiles": [
        "Socialist Party of Schenectady"
      ]
    },
    {
      "id": "LOCAL_NY_SCH_GE_LABOR",
      "title": "The Old GE, chapter 6, Pragmatists, 1911–1920",
      "publisher": "Schenectady Digital History Archive",
      "kind": "Historical monograph",
      "url": "https://www.schenectadyhistory.org/ge/oldge/06.html",
      "description": "Connects General Electric’s growth in Schenectady with organized labor and the local Socialist Party.",
      "profiles": [
        "Socialist Party of Schenectady"
      ]
    },
    {
      "id": "LOCAL_NY_SCH_ELECTED",
      "title": "Officials of the City of Schenectady",
      "publisher": "Schenectady County Public Library",
      "kind": "Municipal officeholder register",
      "url": "https://www.schenectadyhistory.org/schenectady/officials.html",
      "description": "Lists mayors and other elected officials by term, allowing the two Lunn administrations to be distinguished.",
      "profiles": [
        "Socialist Party of Schenectady"
      ]
    },
    {
      "id": "LOCAL_NY_SCH_LITTLE_FALLS",
      "title": "1912 Little Falls Textile Strike",
      "publisher": "Little Falls Historical Society Museum",
      "kind": "Historical exhibit",
      "url": "https://littlefallshistoricalsociety.org/museum-exhibit/1912-little-falls-textile-strike/",
      "description": "Follows the immigrant mill workers, organizers and the public-speaking case that brought Lunn into the conflict.",
      "profiles": [
        "Socialist Party of Schenectady"
      ]
    },
    {
      "id": "LOCAL_NY_SCH_LUNN_TELEGRAM",
      "title": "Lunn in jail sends protest to the Tribune",
      "publisher": "New-York Tribune, via Library of Congress",
      "kind": "Contemporary newspaper and first-person statement",
      "url": "https://tile.loc.gov/storage-services/service/ndnp/dlc/batch_dlc_naismith_ver01/data/sn83030214/00206531599/1912111601/0343.pdf#page=1",
      "description": "Prints Lunn’s November 1912 telegram about the arrest and the right to speak publicly in Little Falls.",
      "profiles": [
        "Socialist Party of Schenectady"
      ]
    },
    {
      "id": "LOCAL_NY_SCH_LUNN_HOUSE",
      "title": "George Richard Lunn, congressional biography",
      "publisher": "U.S. House of Representatives, History, Art & Archives",
      "kind": "Legislative biography",
      "url": "https://history.house.gov/People/Listing/L/LUNN%2C-George-Richard-%28L000518%29/",
      "description": "Identifies Lunn’s mayoral terms and his later service in Congress as a Democrat.",
      "profiles": [
        "Socialist Party of Schenectady"
      ]
    },
    {
      "id": "LOCAL_OK_SOC_CAMP_1910",
      "title": "Socialist Encampment, September 1910",
      "publisher": "Oklahoma Historical Society, via The Gateway to Oklahoma History",
      "kind": "Archival photograph",
      "url": "https://gateway.okhistory.org/ark:/67531/metadc1618019/",
      "description": "Tom M. Greenwood photographed a group at the September 2–5 gathering. The date is written on the print.",
      "profiles": [
        "Socialist Party of Oklahoma"
      ]
    },
    {
      "id": "LOCAL_OK_SOC_FARM_PAMPHLET",
      "title": "Socialism for the Farmer Who Farms the Farm",
      "publisher": "National Rip-Saw Publishing Co., University of Illinois Library, via Internet Archive",
      "kind": "Contemporary pamphlet",
      "url": "https://archive.org/download/socialismforfarm00amer/socialismforfarm00amer.pdf#page=5",
      "description": "The cover of Oscar Ameringer’s 1912 pamphlet identifies its intended audience and the ten-cent selling price. The digitized copy includes the full pamphlet.",
      "profiles": [
        "Socialist Party of Oklahoma"
      ]
    },
    {
      "id": "LOCAL_OK_SOC_TICKET_1914",
      "title": "Oklahoma State Register lists the 1914 Socialist nominees",
      "publisher": "The Gateway to Oklahoma History",
      "kind": "Contemporary newspaper",
      "url": "https://gateway.okhistory.org/ark:/67531/metadc169449/m1/1/",
      "description": "The front page names gubernatorial nominee Fred W. Holt and the statewide and district nominees.",
      "profiles": [
        "Socialist Party of Oklahoma"
      ]
    },
    {
      "id": "LOCAL_OK_SOC_OVERVIEW",
      "title": "Socialist Party",
      "publisher": "Oklahoma Historical Society, Encyclopedia of Oklahoma History and Culture",
      "kind": "Historical research",
      "url": "https://www.okhistory.org/publications/enc/entry.php?entry=SO001",
      "description": "Follows the territorial locals, regional farm program, election successes and decline during the First World War.",
      "profiles": [
        "Socialist Party of Oklahoma"
      ]
    },
    {
      "id": "LOCAL_OK_SOC_BRA",
      "title": "Winnie Estelle Shirley Branstetter",
      "publisher": "Oklahoma Historical Society, Encyclopedia of Oklahoma History and Culture",
      "kind": "Historical biography",
      "url": "https://www.okhistory.org/publications/enc/entry?entry=BR007",
      "description": "Describes Branstetter’s Socialist Party roles, organizing among women, and work for suffrage.",
      "profiles": [
        "Socialist Party of Oklahoma"
      ]
    },
    {
      "id": "LOCAL_OK_SOC_WOMEN",
      "title": "Capitalizing on the Woman Question",
      "publisher": "Oklahoma Politics, Oklahoma State University Library",
      "kind": "Historical research",
      "url": "https://ojs.library.okstate.edu/osu/index.php/OKPolitics/article/view/471",
      "description": "Studies the work of Branstetter, Kate Richards O’Hare and Caroline Lowe in organizing women into the Oklahoma party.",
      "profiles": [
        "Socialist Party of Oklahoma"
      ]
    },
    {
      "id": "LOCAL_OK_SOC_AMERINGER",
      "title": "Oscar Ameringer",
      "publisher": "Oklahoma Historical Society, Encyclopedia of Oklahoma History and Culture",
      "kind": "Historical biography",
      "url": "https://www.okhistory.org/publications/enc/entry.php?entry=AM014",
      "description": "Connects the Socialist editor and organizer with the Oklahoma Renters’ Union and the campaign for tenant farmers.",
      "profiles": [
        "Socialist Party of Oklahoma"
      ]
    },
    {
      "id": "LOCAL_OK_SOC_CANVASS_1914",
      "title": "Oklahoma general election results, 1914–1916",
      "publisher": "Oklahoma State Election Board",
      "kind": "Official election returns",
      "url": "https://oklahoma.gov/content/dam/ok/en/elections/election-results/results-prior-to-1980/1914-1916-results.pdf#page=19",
      "description": "The 1914 gubernatorial table records Holt’s 52,703 votes and identifies the other statewide candidates.",
      "profiles": [
        "Socialist Party of Oklahoma"
      ]
    },
    {
      "id": "LOCAL_OK_SOC_REBELLION",
      "title": "Green Corn Rebellion",
      "publisher": "Oklahoma Historical Society, Encyclopedia of Oklahoma History and Culture",
      "kind": "Historical research",
      "url": "https://www.okhistory.org/publications/enc/entry?entryname=GREEN+CORN+REBELLION",
      "description": "Identifies the Working Class Union and the 1917 anti-draft rising, providing organizational context for the separate decline of the state Socialist Party.",
      "profiles": [
        "Socialist Party of Oklahoma"
      ]
    },
    {
      "id": "LOCAL_NM_PCP_EL_PASO",
      "title": "Reies López Tijerina and Rodolfo Gonzales at a march in El Paso",
      "publisher": "U.S. Commission on Civil Rights, Civil Rights Digest",
      "kind": "Archival photograph and contemporary report",
      "url": "https://www.usccr.gov/files/historical/1968/68-008.pdf#page=16",
      "description": "The spring 1968 issue reproduces the march photograph on printed page 14 and identifies participants and the conference in the caption on the following page.",
      "profiles": [
        "People’s Constitutional Party of New Mexico"
      ]
    },
    {
      "id": "LOCAL_NM_PCP_POSTER_1968",
      "title": "Elect Tijerina for Governor of New Mexico, 1968",
      "publisher": "Tijerina for Governor Committee, reproduced in A History of Chicanos and Latinos in the United States",
      "kind": "Campaign poster",
      "url": "https://lemoorecollege.edu/oer/documents/a-history-of-chicanos-and-latinos-in-the-united-states-1778082864.pdf#page=112",
      "description": "The reproduction credits the People’s Constitutional Party and identifies the original campaign poster as public domain.",
      "profiles": [
        "People’s Constitutional Party of New Mexico"
      ]
    },
    {
      "id": "LOCAL_NM_PCP_TREATY",
      "title": "Treaty of Guadalupe Hidalgo, 1848",
      "publisher": "National Archives",
      "kind": "Treaty",
      "url": "https://www.archives.gov/milestone-documents/treaty-of-guadalupe-hidalgo",
      "description": "The treaty text supplies the property provisions that later land-grant organizers invoked.",
      "profiles": [
        "People’s Constitutional Party of New Mexico"
      ]
    },
    {
      "id": "LOCAL_NM_PCP_LAND",
      "title": "Treaty of Guadalupe Hidalgo and New Mexico community land-grant claims",
      "publisher": "U.S. Government Accountability Office",
      "kind": "Government research",
      "url": "https://www.gao.gov/assets/a157551.html",
      "description": "Explains the distinction between community land grants and other property claims, and summarizes the subsequent history of federal adjudication.",
      "profiles": [
        "People’s Constitutional Party of New Mexico"
      ]
    },
    {
      "id": "LOCAL_NM_PCP_CONVENTION",
      "title": "La Raza reports the founding of the People’s Constitutional Party",
      "publisher": "La Raza, August 15, 1968, in the Raza Unida Convention newspaper archive",
      "kind": "Contemporary newspaper",
      "url": "https://www.razaunidaconvention.com/uploads/7/3/0/0/73006281/vol_1__no_15___08-15-68.pdf#page=14",
      "description": "Reports the Alianza-backed convention, the gubernatorial nomination and the organizers’ efforts to obtain a place on the ballot.",
      "profiles": [
        "People’s Constitutional Party of New Mexico"
      ]
    },
    {
      "id": "LOCAL_NM_PCP_COURT_1968",
      "title": "State ex rel. Chavez v. Evans, 446 P.2d 445 (1968)",
      "publisher": "New Mexico Supreme Court, via Justia",
      "kind": "Court decision",
      "url": "https://law.justia.com/cases/new-mexico/supreme-court/1968/8746-0.html",
      "description": "Records the eligibility and certification challenges raised by eight nominees and distinguishes the ruling for each candidate.",
      "profiles": [
        "People’s Constitutional Party of New Mexico"
      ]
    },
    {
      "id": "LOCAL_NM_PCP_ABSENTEE",
      "title": "People’s Constitutional Party challenges New Mexico election",
      "publisher": "Gallup Independent, November 1, 1968, via NewspaperArchive",
      "kind": "Contemporary newspaper",
      "url": "https://newspaperarchive.com/new-mexico-gallup-independent-nov-01-1968-p-1/",
      "description": "Reports a later federal complaint alleging that party nominees had been omitted from absentee ballots.",
      "profiles": [
        "People’s Constitutional Party of New Mexico"
      ]
    },
    {
      "id": "LOCAL_NM_PCP_POSTER_RECORD",
      "title": "Elect Tijerina Advertisement",
      "publisher": "University of New Mexico Center for Southwest Research",
      "kind": "Archival catalog record",
      "url": "https://nmdigital.unm.edu/digital/collection/kkpc/id/150/",
      "description": "Catalogs the Tijerina gubernatorial advertisement in the Karl Kernberger Pictorial Collection.",
      "profiles": [
        "People’s Constitutional Party of New Mexico"
      ]
    },
    {
      "id": "LOCAL_WI_SDP_ELECTION",
      "title": "Milwaukee Social Democrats sweep the city election, April 6, 1910, front page (PDF)",
      "publisher": "Morning Oregonian · Historic Oregon Newspapers, University of Oregon",
      "kind": "Contemporary newspaper",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1910-04-06/ed-1/seq-1.pdf",
      "description": "An overnight dispatch reports the mayoral result and the party’s control of the Common Council. Its estimate of the margin was preliminary.",
      "profiles": [
        "Social Democratic Party of Milwaukee"
      ]
    },
    {
      "id": "LOCAL_WI_SDP_FAMILY",
      "title": "Emil Seidel and family, Bain glass negative 12120",
      "publisher": "Library of Congress · George Grantham Bain Collection",
      "kind": "Archival photograph",
      "url": "https://hdl.loc.gov/loc.pnp/ggbain.12120",
      "description": "Bain News Service group portrait. The inscription on the negative identifies the family.",
      "profiles": [
        "Social Democratic Party of Milwaukee"
      ]
    },
    {
      "id": "LOCAL_WI_SDP_CITY",
      "title": "Emil Seidel",
      "publisher": "Bethany Harding · Encyclopedia of Milwaukee, University of Wisconsin–Milwaukee",
      "kind": "Municipal history",
      "url": "https://emke.uwm.edu/entry/emil-seidel/",
      "description": "Seidel’s work with organized labor and the council on wages, housing, public health and city planning.",
      "profiles": [
        "Social Democratic Party of Milwaukee"
      ]
    },
    {
      "id": "LOCAL_WI_SDP_BERGER",
      "title": "Victor L. Berger, Harris & Ewing portrait",
      "publisher": "Library of Congress · Harris & Ewing Collection, via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Victor_L._Berger.jpg",
      "description": "The studio portrait is cataloged as hec.16979. The photographer’s record gives no date.",
      "profiles": [
        "Social Democratic Party of Milwaukee"
      ]
    },
    {
      "id": "LOCAL_WI_SDP_HOUSE",
      "title": "Victor Berger in Chronicling America",
      "publisher": "Library of Congress · Newspaper and Current Periodical Reading Room",
      "kind": "Newspaper research guide",
      "url": "https://guides.loc.gov/chronicling-america-victor-berger",
      "description": "A chronology and selected newspapers trace the Milwaukee editor’s election to Congress and the subsequent challenges to his seat.",
      "profiles": [
        "Social Democratic Party of Milwaukee"
      ]
    },
    {
      "id": "LOCAL_WI_SDP_SERVICES",
      "title": "Milwaukee’s Socialist administrations and public works",
      "publisher": "University of Wisconsin–Milwaukee · UWM Report",
      "kind": "Municipal history",
      "url": "https://uwm.edu/news/as-dnc-2020-nears-a-look-back-at-milwaukees-socialistic-past/",
      "description": "An account of infrastructure spending, the services it provided for residents and employers, and the attacks on Zeidler during the Cold War.",
      "profiles": [
        "Social Democratic Party of Milwaukee"
      ]
    },
    {
      "id": "LOCAL_CT_BPT_BOOKS",
      "title": "Socialist Party minutes and account books, boxes 9–11 (PDF)",
      "publisher": "Bridgeport History Center · Jasper McLevy Collection, BHC-MSS-0002",
      "kind": "Archival finding aid",
      "url": "https://bportlibrary.org/hc/wp-content/uploads/BHC-MSS-0002-JasperMcLevy-Collection-1.pdf#page=7",
      "description": "Series III identifies records of membership meetings and party finances, including minutes from 1900 and 1932.",
      "profiles": [
        "Socialist Party of Bridgeport"
      ]
    },
    {
      "id": "LOCAL_CT_BPT_MEETING",
      "title": "Jasper McLevy at a membership meeting, BGP-000406.005",
      "publisher": "Bridgeport History Center · Bridgeport Public Library",
      "kind": "Archival photograph",
      "url": "https://bportlibrary.org/hc/ve/vex13/9011A108-59FB-4991-8424-863965613225.htm",
      "description": "A photograph in the library’s exhibition on McLevy shows the mayor at a meeting of Bridgeport Socialists.",
      "profiles": [
        "Socialist Party of Bridgeport"
      ]
    },
    {
      "id": "LOCAL_CT_BPT_LIFE",
      "title": "Jasper McLevy Collection, biographical sketch and scope (PDF)",
      "publisher": "Bridgeport History Center · Bridgeport Public Library",
      "kind": "Archival finding aid",
      "url": "https://bportlibrary.org/hc/wp-content/uploads/BHC-MSS-0002-JasperMcLevy-Collection-1.pdf#page=1",
      "description": "The biographical sketch on the first two pages covers union leadership, city finances, public works, housing and the 1957 election.",
      "profiles": [
        "Socialist Party of Bridgeport"
      ]
    },
    {
      "id": "LOCAL_CT_BPT_DRAWING",
      "title": "Yellow Mill Bridge, general plan and elevation, sheet 1, February 1927",
      "publisher": "Historic American Engineering Record · Library of Congress, HAER CT-146-36",
      "kind": "Engineering drawing",
      "url": "https://commons.wikimedia.org/wiki/File:General_Plan_and_Elevation,_Sheet_1_-_Yellow_Mill_Bridge,_Spanning_Yellow_Mill_Channel_at_Stratford_Avenue,_Bridgeport,_Fairfield_County,_CT_HAER_CT-146-36.tif",
      "description": "The City Engineer’s Office preserved the contract drawings for the Stratford Avenue crossing.",
      "profiles": [
        "Socialist Party of Bridgeport"
      ]
    },
    {
      "id": "LOCAL_CT_BPT_KEY",
      "title": "Key to the Yellow Mill Bridge contract plans (PDF)",
      "publisher": "Historic American Engineering Record · Library of Congress",
      "kind": "Archival inventory",
      "url": "https://tile.loc.gov/storage-services/master/pnp/habshaer/ct/ct0500/ct0584/data/ct0584cap.pdf#page=6",
      "description": "Identifies the commission, engineer, sheet number and date of the general plan.",
      "profiles": [
        "Socialist Party of Bridgeport"
      ]
    },
    {
      "id": "LOCAL_CT_BPT_BRIDGE",
      "title": "Two generations of the Yellow Mill Bridge, around 1930",
      "publisher": "Bridgeport Public Library · Historic American Engineering Record, HAER CT-146-35",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Ca._1930_historic_view_facing_northeast,_showing_Yellow_Mill_Bridge_and_inset_showing_former_ca._1901_Yellow_Mill_Bridge._Photo_located_at_the_Bridgeport_Public_Library,_Bridgeport,_CT._HAER_CT-146-35.tif",
      "description": "A view of the completed bridge with the earlier crossing in an inset.",
      "profiles": [
        "Socialist Party of Bridgeport"
      ]
    },
    {
      "id": "LOCAL_CT_BPT_ELECTIONS",
      "title": "Mayoral returns for 1929, 1931 and 1933 and McLevy’s radio address (PDF)",
      "publisher": "Gregory Galer · Historic American Engineering Record, HAER CT-146, p. 18",
      "kind": "Election returns and campaign speech",
      "url": "https://tile.loc.gov/storage-services/master/pnp/habshaer/ct/ct0500/ct0584/data/ct0584data.pdf#page=19",
      "description": "Footnotes 73, 74 and 77 give figures from the city’s Municipal Register. The accompanying text quotes the 1933 broadcast.",
      "profiles": [
        "Socialist Party of Bridgeport"
      ]
    },
    {
      "id": "LOCAL_CT_BPT_BONDS",
      "title": "The Yellow Mill dispute in the 1929 campaign (PDF)",
      "publisher": "Historic American Engineering Record · Library of Congress, HAER CT-146, p. 17",
      "kind": "Municipal history",
      "url": "https://tile.loc.gov/storage-services/master/pnp/habshaer/ct/ct0500/ct0584/data/ct0584data.pdf#page=18",
      "description": "The bridge investigation, McLevy’s proposal to submit additional bonds to voters and the campaign against city debt.",
      "profiles": [
        "Socialist Party of Bridgeport"
      ]
    },
    {
      "id": "LOCAL_CT_BPT_SNOW",
      "title": "Blizzard of 1934, silent home movie and local reporting",
      "publisher": "Bridgeport History Center · Bridgeport Public Library",
      "kind": "Archival film and commentary",
      "url": "https://bportlibrary.org/hc/films/blizzard-of-1934/",
      "description": "The library places this film, probably made in neighboring Fairfield, alongside newspaper accounts of the response in Bridgeport.",
      "profiles": [
        "Socialist Party of Bridgeport"
      ]
    },
    {
      "id": "LOCAL_CT_BPT_SERVICE",
      "title": "Jasper McLevy and the politics of municipal spending",
      "publisher": "Lennie Grimaldi · Bridgeport History Center",
      "kind": "Municipal history",
      "url": "https://bportlibrary.org/hc/heroes-and-villains/jasper-mclevy/",
      "description": "Civil service, maintenance costs, the critics of municipal thrift and Samuel Tedesco’s victory.",
      "profiles": [
        "Socialist Party of Bridgeport"
      ]
    },
    {
      "id": "LOCAL_WA_SP_ORGANIZATION",
      "title": "Squabbling Socialists in Washington State, 1900–1917",
      "publisher": "University of Washington · Labor Press Project",
      "kind": "Party history and primary documents",
      "url": "https://depts.washington.edu/labhist/laborpress/squabbling.htm",
      "description": "Includes the 1901 party pledge and traces disputes over local autonomy, endorsements and statewide votes.",
      "profiles": [
        "Socialist Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_SP_MAPS",
      "title": "Mapping the Socialist Party in Washington State",
      "publisher": "University of Washington · Civil Rights and Labor History Consortium",
      "kind": "Election and membership data",
      "url": "https://depts.washington.edu/labhist/maps-sp.shtml",
      "description": "Local election victories, state membership, county voting patterns and sources for the historical maps.",
      "profiles": [
        "Socialist Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_SP_MALEY",
      "title": "Anna Agnes Maley, editor and candidate, 1872–1918",
      "publisher": "HistoryLink · Washington State History",
      "kind": "Biography and archival photograph",
      "url": "https://www.historylink.org/File/8308",
      "description": "Describes the move to Everett, the editorship, the statewide race and subsequent party divisions. Includes a portrait credited to the Labor Journal.",
      "profiles": [
        "Socialist Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_SP_PRIMARY",
      "title": "Washington’s primary and the Socialist mail vote, September 19, 1912, p. 3 (PDF)",
      "publisher": "Beaver State Herald · Historic Oregon Newspapers, University of Oregon",
      "kind": "Contemporary newspaper",
      "url": "https://oregonnews.uoregon.edu/lccn/sn94052316/1912-09-19/ed-1/seq-3.pdf#page=1",
      "description": "In its account of Washington’s primary, the newspaper distinguished a party mail referendum from the state ballot.",
      "profiles": [
        "Socialist Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_SP_VOTE",
      "title": "Washington’s November 1912 election with women voting statewide",
      "publisher": "HistoryLink · Washington State History",
      "kind": "Election history",
      "url": "https://historylink.org/File/5589",
      "description": "Sets Maley’s tally alongside the other candidates for governor and explains the 1910 suffrage amendment.",
      "profiles": [
        "Socialist Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_SP_WEEKLY",
      "title": "The Commonwealth of Everett, 1911–1914",
      "publisher": "University of Washington · Labor Press Project",
      "kind": "Newspaper history",
      "url": "https://depts.washington.edu/labhist/laborpress/Commonwealth.shtml",
      "description": "A study of the Socialist weekly, including the editors, surviving issues and the final account of its financial troubles.",
      "profiles": [
        "Socialist Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_SP_PRESS",
      "title": "The Washington Socialist, Everett, 1914–1915",
      "publisher": "Library of Congress · Chronicling America, LCCN sn88085769",
      "kind": "Digitized newspaper collection",
      "url": "https://www.loc.gov/item/sn88085769/",
      "description": "The catalog history identifies business manager Katherine Hodgins and explains why a new publication replaced The Commonwealth.",
      "profiles": [
        "Socialist Party of Washington"
      ]
    },
    {
      "id": "LOCAL_SD_IND_LOUCKS",
      "title": "Henry Langford Loucks and the South Dakota Farmers’ Alliance records",
      "publisher": "South Dakota State University · Archives and Special Collections",
      "kind": "Archival collection",
      "url": "https://accessarchives.sdstate.edu/index.php/Loucks%2C-Henry-L-Henry-Langford-1846-1928",
      "description": "The collection links Loucks’s editorials, speeches, letters and convention records to his work with farm cooperatives.",
      "profiles": [
        "Independent Party of South Dakota"
      ]
    },
    {
      "id": "LOCAL_SD_IND_ALLIANCE",
      "title": "Why Populism succeeded in South Dakota, pp. 338–339 (PDF)",
      "publisher": "D. Jerome Tweton · South Dakota History, vol. 22, no. 4",
      "kind": "Historical study",
      "url": "https://www.sdhspress.com/journal/south-dakota-history-22-4/considering-why-populism-succeeded-in-south-dakota-and-failed-in-north-dakota/vol-22-no-4-considering-why-populism-succeeded-in-south-dakota-and-failed-in-north-dakota.pdf#page=9",
      "description": "The 1890 nominations and votes, the election of Kyle and Loucks’s objections to a joint ticket with the Democrats.",
      "profiles": [
        "Independent Party of South Dakota"
      ]
    },
    {
      "id": "LOCAL_SD_IND_GOVERNOR",
      "title": "The three candidates for governor in 1890 (PDF)",
      "publisher": "Doane Robinson, revised by R. F. Kerr · A History of South Dakota, 1907, Library of Congress",
      "kind": "Historical account",
      "url": "https://tile.loc.gov/storage-services/public/gdcmassbookdig/historyofsouthda00robi/historyofsouthda00robi.pdf#page=65",
      "description": "Chapter XXIII records Mellette, Loucks and Taylor and describes the legislative balance that followed the election.",
      "profiles": [
        "Independent Party of South Dakota"
      ]
    },
    {
      "id": "LOCAL_SD_IND_KYLE",
      "title": "Senator James H. Kyle, 1891–1894",
      "publisher": "C. M. Bell · Library of Congress, 2016689493, via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Kyle,_Senator_Crop.jpg",
      "description": "Portrait from the C. M. Bell studio. The catalog dates the sitting to the early years of Kyle’s Senate service.",
      "profiles": [
        "Independent Party of South Dakota"
      ]
    },
    {
      "id": "LOCAL_SD_IND_BALLOT",
      "title": "The fortieth ballot in the South Dakota legislature, p. 16 (PDF)",
      "publisher": "U.S. Congress · Memorial Addresses on the Life and Character of James H. Kyle, 1902",
      "kind": "Congressional proceedings",
      "url": "https://www.govinfo.gov/content/pkg/SERIALSET-04252_00_00-001-0451-0000/pdf/SERIALSET-04252_00_00-001-0451-0000.pdf#page=18",
      "description": "A memorial address gives the votes for Kyle, Sterling, Tripp and Campbell and describes Kyle’s election to the state senate.",
      "profiles": [
        "Independent Party of South Dakota"
      ]
    },
    {
      "id": "LOCAL_SD_IND_PARTY",
      "title": "Senators representing third or minor parties",
      "publisher": "U.S. Senate Historical Office",
      "kind": "Official roster",
      "url": "https://www.senate.gov/senators/SenatorsRepresentingThirdorMinorParties.htm",
      "description": "The Senate groups Kyle with the Populists in its retrospective list of third-party senators.",
      "profiles": [
        "Independent Party of South Dakota"
      ]
    },
    {
      "id": "LOCAL_SD_IND_LEE",
      "title": "The election of Andrew Lee and the work of the 1897 legislature, p. 341 (PDF)",
      "publisher": "D. Jerome Tweton · South Dakota History",
      "kind": "Historical study",
      "url": "https://www.sdhspress.com/journal/south-dakota-history-22-4/considering-why-populism-succeeded-in-south-dakota-and-failed-in-north-dakota/vol-22-no-4-considering-why-populism-succeeded-in-south-dakota-and-failed-in-north-dakota.pdf#page=12",
      "description": "The state election totals and subsequent action on railroad charges and direct legislation.",
      "profiles": [
        "Independent Party of South Dakota"
      ]
    },
    {
      "id": "LOCAL_SD_IND_INITIATIVE",
      "title": "The roots of direct democracy in South Dakota’s 1898 referendum",
      "publisher": "John Dinan and Jac C. Heckelman · State Politics & Policy Quarterly",
      "kind": "Historical election analysis",
      "url": "https://www.cambridge.org/core/journals/state-politics-and-policy-quarterly/article/roots-of-direct-democracy-in-the-united-states-south-dakotas-1898-referendum-creating-the-first-statewide-initiative-process/8EAE30C622FE0D104C9DCF996BBAF335",
      "description": "Explains the alliance of farmers and workers, the change in the party name and the coalition behind the 1898 amendment.",
      "profiles": [
        "Independent Party of South Dakota"
      ]
    },
    {
      "id": "LOCAL_SD_IND_REFERENDUM",
      "title": "Initiatives and Referenda, historical introduction (PDF)",
      "publisher": "South Dakota Legislative Research Council",
      "kind": "Legislative history",
      "url": "https://mylrc.sdlegislature.gov/api/Documents/Issue%20Memo/255034.pdf#page=1",
      "description": "The 1898 amendment totals and the difference between legislation proposed by voters and later authority to initiate constitutional amendments.",
      "profiles": [
        "Independent Party of South Dakota"
      ]
    },
    {
      "id": "LOCAL_MT_SH_PAPER",
      "title": "The Producers News of Plentywood, Montana, 1918–1937",
      "publisher": "Library of Congress · Chronicling America, LCCN sn85053305",
      "kind": "Digitized newspaper collection",
      "url": "https://www.loc.gov/item/sn85053305/",
      "description": "The publication history follows the Nonpartisan League, Charles Taylor’s organizing, local Communist participation and the newspaper’s closing.",
      "profiles": [
        "Farmer–Labor Party of Sheridan County"
      ]
    },
    {
      "id": "LOCAL_MT_SH_CONVENTION",
      "title": "Nominations at the Farmer–Labor Temple, June 30, 1926, p. 5 (PDF)",
      "publisher": "The Daily Worker, New York edition · Marxists Internet Archive",
      "kind": "Contemporary newspaper",
      "url": "https://www.marxists.org/history/usa/pubs/dailyworker/1926/1926-ny/v03-n144-NY-jun-30-1926-DW-LOC.pdf#page=5",
      "description": "A dispatch from Plentywood names the Sheridan County legislative candidates and describes who selected them.",
      "profiles": [
        "Farmer–Labor Party of Sheridan County"
      ]
    },
    {
      "id": "LOCAL_MT_SH_TICKET",
      "title": "Election day account of Farmer–Labor campaigns, November 2, 1926, front page (PDF)",
      "publisher": "The Daily Worker, New York edition · Marxists Internet Archive",
      "kind": "Contemporary newspaper",
      "url": "https://www.marxists.org/history/usa/pubs/dailyworker/1926/1926-ny/v03-n248-NY-nov-02-1926-DW-LOC.pdf#page=1",
      "description": "The paper names candidates for sheriff, county attorney and superintendent of schools and identifies the Workers Party’s support.",
      "profiles": [
        "Farmer–Labor Party of Sheridan County"
      ]
    },
    {
      "id": "LOCAL_MT_SH_REPORT",
      "title": "C. E. Taylor reports on Sheridan and Daniels counties, November 9, 1926, p. 2 (PDF)",
      "publisher": "The Daily Worker, New York edition · Marxists Internet Archive",
      "kind": "Candidate’s election report",
      "url": "https://www.marxists.org/history/usa/pubs/dailyworker/1926/1926-ny/v03-n254-NY-nov-09-1926-DW-LOC.pdf#page=2",
      "description": "Taylor’s signed dispatch reports his own election, the sheriff’s race and the order of finish for Congress within Sheridan County.",
      "profiles": [
        "Farmer–Labor Party of Sheridan County"
      ]
    },
    {
      "id": "LOCAL_MT_SH_HOUSE",
      "title": "November 2, 1926, congressional election statistics, Montana, p. 11 (PDF)",
      "publisher": "Clerk of the U.S. House of Representatives",
      "kind": "Official election returns",
      "url": "https://clerk.house.gov/member_info/electionInfo/1926election.pdf#page=11",
      "description": "The Second District totals list Republican Scott Leavitt, Democrat Harry Mitchell, Farmer–Labor candidate Clair Stoner and Socialist J. M. Kruse.",
      "profiles": [
        "Farmer–Labor Party of Sheridan County"
      ]
    },
    {
      "id": "LOCAL_MT_SH_STUDY",
      "title": "The Red Corner, a history of northeastern Montana",
      "publisher": "Montana Historical Society Press · Verlaine Stoner McDonald",
      "kind": "Historical monograph and research description",
      "url": "https://mhs.mt.gov/pubs/Books/Book-Info-Pages/The-Red-Corner",
      "description": "The publisher describes the book’s use of oral histories, local newspapers and personal papers to trace the county’s Communist movement.",
      "profiles": [
        "Farmer–Labor Party of Sheridan County"
      ]
    },
    {
      "id": "LOCAL_MT_SH_RUN",
      "title": "The Producers News, digitized issues and editorial history",
      "publisher": "Marxists Internet Archive · Early American Marxism",
      "kind": "Newspaper archive",
      "url": "https://www.marxists.org/history/usa/pubs/producers-news/index.htm",
      "description": "An issue index and editorial chronology document the paper’s association with the United Farmers League in the Depression.",
      "profiles": [
        "Farmer–Labor Party of Sheridan County"
      ]
    },
    {
      "id": "LOCAL_KS_POP_MOVEMENT",
      "title": "Populism in Kansas",
      "publisher": "Kansas Historical Society · Kansapedia",
      "kind": "State history",
      "url": "https://www.kansashistory.gov/kansapedia/populism/15160",
      "description": "Explains foreclosure, movement newspapers, the roles of Mary Elizabeth Lease and Annie Diggs and the Republican response.",
      "profiles": [
        "People’s Party of Kansas"
      ]
    },
    {
      "id": "LOCAL_KS_POP_PEFFER",
      "title": "Kansas senators, Class 3",
      "publisher": "United States Senate · States in the Senate",
      "kind": "Official roster",
      "url": "https://www.senate.gov/states/KS/senators.shtml",
      "description": "John J. Ingalls’s term ended on March 3, 1891. William A. Peffer’s began the following day.",
      "profiles": [
        "People’s Party of Kansas"
      ]
    },
    {
      "id": "LOCAL_KS_POP_CARD",
      "title": "William A. Peffer of Kansas, Presidential Possibilities trade card",
      "publisher": "The Metropolitan Museum of Art · Jefferson R. Burdick Collection, 63.350.206.124.23",
      "kind": "Trade card",
      "url": "https://www.metmuseum.org/art/collection/search/702189",
      "description": "The museum identifies the issuer, series, printing process and collection of this commercial portrait of Peffer.",
      "profiles": [
        "People’s Party of Kansas"
      ]
    },
    {
      "id": "LOCAL_KS_POP_TRUCE",
      "title": "Memoranda on the Populist War, February 1893",
      "publisher": "Kansas Historical Society · Kansas Memory, item 210826",
      "kind": "Agreement and correspondence",
      "url": "https://www.kansasmemory.gov/item/210826",
      "description": "The settlement and George Douglass’s accompanying statement distinguish leaving the chamber from settling the legal dispute.",
      "profiles": [
        "People’s Party of Kansas"
      ]
    },
    {
      "id": "LOCAL_KS_POP_GOVERNOR",
      "title": "Lorenzo D. Lewelling and the first Populist administration",
      "publisher": "Kansas Historical Society · Kansapedia",
      "kind": "Gubernatorial biography",
      "url": "https://www.kansashistory.gov/kansapedia/lorenzo-d-lewelling/17109",
      "description": "Discusses Lewelling’s term, secret ballots, mortgage relief and the appointment of Mary Elizabeth Lease.",
      "profiles": [
        "People’s Party of Kansas"
      ]
    },
    {
      "id": "LOCAL_KS_POP_PUCK",
      "title": "Peffer’s populistic boom, Puck, October 10, 1894",
      "publisher": "Frank Marion Hutchins · Library of Congress, Prints and Photographs Division, 2012648663",
      "kind": "Political cartoon",
      "url": "https://www.loc.gov/item/2012648663/",
      "description": "A satirical cover casts the Kansas senator as the passenger in a failing balloon labeled Populism.",
      "profiles": [
        "People’s Party of Kansas"
      ]
    },
    {
      "id": "LOCAL_KS_POP_SIMPSON",
      "title": "Jerry Simpson’s Seventh District return, May 1892 (PDF)",
      "publisher": "Official Congressional Directory · 52nd Congress, GovInfo",
      "kind": "Congressional directory",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1892-05-07/pdf/CDIR-1892-05-07.pdf#page=42",
      "description": "Simpson’s entry names his previous parties, the Democratic endorsement and the vote for the two principal candidates.",
      "profiles": [
        "People’s Party of Kansas"
      ]
    },
    {
      "id": "LOCAL_NE_POP_CONVENTION",
      "title": "The Columbus convention that nominated Omer Kem, July 15, 1890",
      "publisher": "Solomon D. Butcher · Nebraska State Historical Society, RG2608.PH:000000-002184, via Wikimedia Commons",
      "kind": "Convention photograph",
      "url": "https://commons.wikimedia.org/wiki/File%3APopulist_Party_at_Columbus_Nebraska.jpg",
      "description": "The catalog identifies the congressional gathering at Columbus and preserves a variant of the party name.",
      "profiles": [
        "People’s Independent Party of Nebraska"
      ]
    },
    {
      "id": "LOCAL_NE_POP_STATE",
      "title": "The People’s Party and the Lincoln convention of 1890",
      "publisher": "Nebraska State Historical Society",
      "kind": "State history",
      "url": "https://history.nebraska.gov/publications_section/the-peoples-party/",
      "description": "Traces the petition drive, the state nomination, campaign songs and the division of offices at the election.",
      "profiles": [
        "People’s Independent Party of Nebraska"
      ]
    },
    {
      "id": "LOCAL_NE_POP_NOMINATION",
      "title": "The Alliance and the vote for governor at the state convention (PDF)",
      "publisher": "David Stephens Trask · Nebraska History 56, 1975",
      "kind": "Political history",
      "url": "https://history.nebraska.gov/wp-content/uploads/2017/12/doc_publications_NH1975Fusion.pdf#page=7",
      "description": "Describes the People’s Committee and gives the delegate count for John Powers and Charles Van Wyck.",
      "profiles": [
        "People’s Independent Party of Nebraska"
      ]
    },
    {
      "id": "LOCAL_NE_POP_RESULT",
      "title": "Three parties divide the Nebraska election of 1890 (PDF)",
      "publisher": "David Stephens Trask · Nebraska History 56, 1975",
      "kind": "Election history",
      "url": "https://history.nebraska.gov/wp-content/uploads/2017/12/doc_publications_NH1975Fusion.pdf#page=8",
      "description": "Separates the Democratic victory for governor from the Independent legislative majority and Republican victories for the other state offices.",
      "profiles": [
        "People’s Independent Party of Nebraska"
      ]
    },
    {
      "id": "LOCAL_NE_POP_DISTRICTS",
      "title": "Nebraska’s Second and Third Districts, May 1892 (PDF)",
      "publisher": "Official Congressional Directory · 52nd Congress, GovInfo",
      "kind": "Congressional directory",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1892-05-07/pdf/CDIR-1892-05-07.pdf#page=66",
      "description": "McKeighan’s entry names both his nominators and his endorsers. The account of Kem’s Third District begins immediately below.",
      "profiles": [
        "People’s Independent Party of Nebraska"
      ]
    },
    {
      "id": "LOCAL_NE_POP_COUNT",
      "title": "Omer Kem’s Third District returns, continued (PDF)",
      "publisher": "Official Congressional Directory · 52nd Congress, GovInfo",
      "kind": "Congressional election record",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1892-05-07/pdf/CDIR-1892-05-07.pdf#page=67",
      "description": "The top of the page completes Kem’s Nebraska entry with the votes for four candidates and the scattering vote.",
      "profiles": [
        "People’s Independent Party of Nebraska"
      ]
    },
    {
      "id": "LOCAL_NE_POP_KEM",
      "title": "Omer Madison Kem of Broken Bow",
      "publisher": "U.S. House of Representatives · History, Art & Archives, K000083",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/People/Listing/K/KEM%2C-Omer-Madison-%28K000083%29/",
      "description": "Records Kem’s service in three Congresses under the Populist label.",
      "profiles": [
        "People’s Independent Party of Nebraska"
      ]
    },
    {
      "id": "LOCAL_NE_POP_DEAL",
      "title": "The bargain over Holcomb and Bryan in 1894 (PDF)",
      "publisher": "David Stephens Trask · Nebraska History 56, 1975, p. 430",
      "kind": "Political history",
      "url": "https://history.nebraska.gov/wp-content/uploads/2017/12/doc_publications_NH1975Fusion.pdf#page=14",
      "description": "Explains why Democratic support for Holcomb involved a possible second choice in a U.S. Senate election.",
      "profiles": [
        "People’s Independent Party of Nebraska"
      ]
    },
    {
      "id": "LOCAL_NE_POP_GOVERNOR",
      "title": "Silas Alexander Holcomb, Nebraska’s tenth governor",
      "publisher": "National Governors Association",
      "kind": "Gubernatorial biography",
      "url": "https://www.nga.org/governor/silas-alexander-holcomb/",
      "description": "Dates both victories and describes the school land legislation and state treasury issues during Holcomb’s administration.",
      "profiles": [
        "People’s Independent Party of Nebraska"
      ]
    },
    {
      "id": "LOCAL_CO_POP_ORGANIZATION",
      "title": "Davis Hanson Waite and the organization of the Colorado People’s Party",
      "publisher": "Denver Public Library · Special Collections and Archives",
      "kind": "Political biography",
      "url": "https://history.denverlibrary.org/colorado-biographies/davis-hanson-waite-1825-1901",
      "description": "Traces the party’s formation in Denver, support for silver, the 1892 campaign and the suffrage proclamation.",
      "profiles": [
        "People’s Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_CO_POP_GOVERNOR",
      "title": "Governor Davis Hanson Waite, Colorado, 1893–1895",
      "publisher": "National Governors Association",
      "kind": "Gubernatorial biography",
      "url": "https://www.nga.org/governor/davis-hanson-waite/",
      "description": "Describes Waite’s work in Aspen, his election as a Populist and his unsuccessful run for another term.",
      "profiles": [
        "People’s Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_CO_POP_CITY",
      "title": "Davis Waite and the City Hall War",
      "publisher": "Amy Zimmer · Colorado State Library, Colorado Virtual Library",
      "kind": "State history",
      "url": "https://www.coloradovirtuallibrary.org/resource-sharing/state-pubs-blog/time-machine-tuesday-davis-waite-and-the-city-hall-war/",
      "description": "Covers the party’s labor proposals, the dispute over the Denver Fire and Police Board, the court ruling and the 1894 election.",
      "profiles": [
        "People’s Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_CO_POP_SUFFRAGE",
      "title": "Colorado women’s suffrage in historic newspapers",
      "publisher": "Colorado State Library · Colorado Historic Newspapers Collection",
      "kind": "Newspaper guide",
      "url": "https://www.coloradovirtuallibrary.org/digital-colorado/colorado-historic-newspapers-collection/topics-in-history-womens-suffrage/",
      "description": "Places the successful 1893 referendum alongside the earlier campaign and coverage in the Colorado press.",
      "profiles": [
        "People’s Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_CO_POP_START",
      "title": "Work schedules and the notice at the Pharmacist mine, printed p. 75 (PDF)",
      "publisher": "U.S. Bureau of Labor · Senate Document 122, 58th Congress, 1905",
      "kind": "Federal investigation",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f5/A_report_on_labor_disturbances_in_the_state_of_Colorado%2C_from_1880_to_1904%2C_inclusive%2C_with_correspondence_relating_thereto_%28IA_cu31924002400889%29.pdf#page=81",
      "description": "Chapter VI records the different workdays in the district and the January 1894 choice between a longer shift and a pay cut.",
      "profiles": [
        "People’s Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_CO_POP_MEETING",
      "title": "Waite’s meeting with the strikers at Altman, printed p. 79 (PDF)",
      "publisher": "U.S. Bureau of Labor · Senate Document 122, 58th Congress, 1905",
      "kind": "Federal investigation",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f5/A_report_on_labor_disturbances_in_the_state_of_Colorado%2C_from_1880_to_1904%2C_inclusive%2C_with_correspondence_relating_thereto_%28IA_cu31924002400889%29.pdf#page=85",
      "description": "Describes how miners authorized the governor to negotiate and how the June conference in Denver came about.",
      "profiles": [
        "People’s Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_CO_POP_AGREEMENT",
      "title": "Cripple Creek wage agreement, June 4, 1894, printed p. 80 (PDF)",
      "publisher": "Davis H. Waite, J. J. Hagerman and D. H. Moffat · text reproduced by the U.S. Bureau of Labor, 1905",
      "kind": "Labor agreement",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f5/A_report_on_labor_disturbances_in_the_state_of_Colorado%2C_from_1880_to_1904%2C_inclusive%2C_with_correspondence_relating_thereto_%28IA_cu31924002400889%29.pdf#page=86",
      "description": "Sets wages, hours and the lunch interval. The last clause asks other mine owners to adopt the terms.",
      "profiles": [
        "People’s Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_CO_POP_SETTLEMENT",
      "title": "The withdrawal of the deputies, printed p. 84 (PDF)",
      "publisher": "U.S. Bureau of Labor · Senate Document 122, 58th Congress, 1905",
      "kind": "Federal investigation",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f5/A_report_on_labor_disturbances_in_the_state_of_Colorado%2C_from_1880_to_1904%2C_inclusive%2C_with_correspondence_relating_thereto_%28IA_cu31924002400889%29.pdf#page=90",
      "description": "Reprints General Brooks’s account of the standoff and dates the second agreement that allowed operations to resume.",
      "profiles": [
        "People’s Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_CO_POP_MAP",
      "title": "Sanborn fire insurance map of Cripple Creek, sheet 2, December 1894",
      "publisher": "Sanborn Map Company · Library of Congress, Geography and Map Division, sanborn00981_001, via Wikimedia Commons",
      "kind": "Fire insurance map",
      "url": "https://commons.wikimedia.org/wiki/File%3ASanborn_Fire_Insurance_Map_from_Cripple_Creek%2C_Teller_County%2C_Colorado._LOC_sanborn00981_001-2.jpg",
      "description": "Shows the streets, building footprints and uses in part of the town six months after the wage agreement.",
      "profiles": [
        "People’s Party of Colorado"
      ]
    },
    {
      "id": "LOCAL_GA_POP_PARTY",
      "title": "Georgia’s Populist Party and the elections of the 1890s",
      "publisher": "Barton C. Shaw · New Georgia Encyclopedia",
      "kind": "Party history",
      "url": "https://www.georgiaencyclopedia.org/articles/history-archaeology/populist-party/",
      "description": "Explains the Alliance program, state nominations, Black participation, disputed elections and the coalitions of 1896.",
      "profiles": [
        "People’s Party of Georgia"
      ]
    },
    {
      "id": "LOCAL_GA_POP_ENTRY",
      "title": "Georgia’s Tenth District in the 52nd Congress, May 1892 (PDF)",
      "publisher": "Official Congressional Directory · 52nd Congress, GovInfo",
      "kind": "Congressional directory",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1892-05-07/pdf/CDIR-1892-05-07.pdf#page=28",
      "description": "Watson’s entry describes his election in 1890 as a Democrat and records the vote against Republican Anthony Williams.",
      "profiles": [
        "People’s Party of Georgia"
      ]
    },
    {
      "id": "LOCAL_GA_POP_HOUSE",
      "title": "Thomas Edward Watson of Thomson",
      "publisher": "U.S. House of Representatives · History, Art & Archives, W000205",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/People/Listing/W/WATSON%2C-Thomas-Edward-%28W000205%29/",
      "description": "The retrospective House biography gives the Populist label for his term. Compare the contemporary directory and the account of his change of party.",
      "profiles": [
        "People’s Party of Georgia"
      ]
    },
    {
      "id": "LOCAL_GA_POP_PRESS",
      "title": "People’s Party Paper, Atlanta, 1891–1898",
      "publisher": "Library of Congress · Chronicling America, LCCN sn83016235",
      "kind": "Newspaper catalog",
      "url": "https://www.loc.gov/item/sn83016235/",
      "description": "Identifies the Atlanta newspaper associated with the party and Watson.",
      "profiles": [
        "People’s Party of Georgia"
      ]
    },
    {
      "id": "LOCAL_GA_POP_DOYLE",
      "title": "H. Seb Doyle’s arrival in Thomson in 1892 (PDF)",
      "publisher": "Bryant K. Barnes II · University of Georgia, 2017, pp. 1–2",
      "kind": "Historical research",
      "url": "https://openscholar.uga.edu/record/20673/files/barnes_bryant_k_201705_ma.pdf#page=9",
      "description": "Compares Doyle’s testimony, Watson’s account and Democratic press coverage of the reported threat against the preacher.",
      "profiles": [
        "People’s Party of Georgia"
      ]
    },
    {
      "id": "LOCAL_GA_POP_TESTIMONY",
      "title": "Doyle’s accusations and the response in Hancock County (PDF)",
      "publisher": "Bryant K. Barnes II · University of Georgia, 2017, p. 14",
      "kind": "Historical research",
      "url": "https://openscholar.uga.edu/record/20673/files/barnes_bryant_k_201705_ma.pdf#page=22",
      "description": "Analyzes the charges of attempted bribery and coercion and the arguments made by Doyle’s opponents.",
      "profiles": [
        "People’s Party of Georgia"
      ]
    },
    {
      "id": "LOCAL_GA_POP_CASES",
      "title": "Contested elections at the start of the 53rd Congress, 1893 (PDF)",
      "publisher": "Clerk of the U.S. House of Representatives · House Miscellaneous Document 10, GovInfo",
      "kind": "Congressional record",
      "url": "https://www.govinfo.gov/content/pkg/SERIALSET-03151_00_00-010-0010-0000/pdf/SERIALSET-03151_00_00-010-0010-0000.pdf#page=1",
      "description": "The clerk’s list includes the Watson and Black contest from Georgia’s Tenth District after the election of 1892.",
      "profiles": [
        "People’s Party of Georgia"
      ]
    },
    {
      "id": "LOCAL_GA_POP_SPECIAL",
      "title": "Tenth District special election of October 2, 1895 (PDF)",
      "publisher": "Official Congressional Directory · 54th Congress, January 15, 1896, GovInfo",
      "kind": "Congressional directory",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1896-01-15/pdf/CDIR-1896-01-15.pdf#page=33",
      "description": "Black’s entry dates his resignation and the special election and gives the votes recorded for both candidates.",
      "profiles": [
        "People’s Party of Georgia"
      ]
    },
    {
      "id": "LOCAL_GA_POP_CHALLENGE",
      "title": "Watson v. Black reaches the House calendar, 1897, p. 1729 (PDF)",
      "publisher": "Congressional Record · U.S. House of Representatives, GovInfo",
      "kind": "Congressional proceedings",
      "url": "https://www.govinfo.gov/content/pkg/GPO-CRECB-1897-pt2-v29/pdf/GPO-CRECB-1897-pt2-v29-19.pdf#page=13",
      "description": "The House received the unanimous committee report and ordered it printed and referred to the calendar.",
      "profiles": [
        "People’s Party of Georgia"
      ]
    },
    {
      "id": "LOCAL_GA_POP_BLACK",
      "title": "James Conquest Cross Black of Augusta",
      "publisher": "U.S. House of Representatives · History, Art & Archives",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/People/Detail/9425",
      "description": "Lists two periods of service separated by Black’s resignation and election to the resulting vacancy.",
      "profiles": [
        "People’s Party of Georgia"
      ]
    },
    {
      "id": "LOCAL_GA_POP_LATER",
      "title": "Thomas E. Watson and the turn toward disfranchisement",
      "publisher": "New Georgia Encyclopedia",
      "kind": "Political biography",
      "url": "https://www.georgiaencyclopedia.org/articles/history-archaeology/thomas-e-watson-1856-1922/",
      "description": "Follows Watson’s presidential campaigns, his support for Hoke Smith and his attacks on Black political rights.",
      "profiles": [
        "People’s Party of Georgia"
      ]
    },
    {
      "id": "LOCAL_GA_POP_PORTRAIT",
      "title": "Thomas E. Watson of Georgia, October 1904",
      "publisher": "The American Monthly Review of Reviews · via Internet Archive and Wikimedia Commons",
      "kind": "Magazine portrait",
      "url": "https://commons.wikimedia.org/wiki/File:Hon._Thomas_E._Watson_of_Georgia.jpg",
      "description": "A portrait published during Watson’s first campaign for president on the People’s Party ticket.",
      "profiles": [
        "People’s Party of Georgia"
      ]
    },
    {
      "id": "LOCAL_GA_POP_CARTOON",
      "title": "Bill, Tom and Eugene, October 8, 1908",
      "publisher": "Charles Lewis Bartholomew · Minneapolis Journal, Hennepin County Library, via DPLA and Wikimedia Commons",
      "kind": "Political cartoon",
      "url": "https://commons.wikimedia.org/wiki/File:Bill,_Tom_And_Eugene_-_DPLA_-_5e0871f4ac4775153c9c200a652fe4d0.jpg",
      "description": "The artist pairs candidates by first name. The labels distinguish Populist Watson from Thomas Hisgen of the Independence Party.",
      "profiles": [
        "People’s Party of Georgia"
      ]
    },
    {
      "id": "LOCAL_TX_POP_NUGENT",
      "title": "Thomas Lewis Nugent, judge and candidate for governor",
      "publisher": "Worth Robert Miller · Handbook of Texas, Texas State Historical Association",
      "kind": "Political biography",
      "url": "https://www.tshaonline.org/handbook/entries/nugent-thomas-lewis",
      "description": "Reports the votes for Nugent in 1892 and 1894, his previous nomination for a judgeship and the role of religious belief in his politics.",
      "profiles": [
        "People’s Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_POP_PORTRAIT",
      "title": "Portrait and inscription in Life Work of Thomas L. Nugent, 1896 (PDF)",
      "publisher": "Catharine Nugent, editor · Library of Congress copy via Internet Archive and Wikimedia Commons",
      "kind": "Memorial volume",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/b9/Life_work_of_Thomas_L._Nugent_%28IA_lifeworkofthomas00nugen%29.pdf#page=8",
      "description": "The portrait precedes the title page of the volume assembled by Nugent’s widow after his death.",
      "profiles": [
        "People’s Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_POP_RAYNER",
      "title": "John Baptis Rayner, organizer and platform committee member",
      "publisher": "Gregg Cantrell · Handbook of Texas, Texas State Historical Association",
      "kind": "Political biography",
      "url": "https://www.tshaonline.org/handbook/entries/rayner-john-baptis",
      "description": "Follows Rayner from teaching and preaching in Calvert to campaign work and committee positions in the state party.",
      "profiles": [
        "People’s Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_POP_OPENING",
      "title": "Opening address at Grandview, August 24, 1894, printed p. 179 (PDF)",
      "publisher": "Thomas L. Nugent · Life Work of Thomas L. Nugent, 1896",
      "kind": "Campaign speech",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/b9/Life_work_of_Thomas_L._Nugent_%28IA_lifeworkofthomas00nugen%29.pdf#page=187",
      "description": "The opening of the candidate’s speech for governor places a conflict between employers and workers at the center of the campaign.",
      "profiles": [
        "People’s Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_POP_POLICY",
      "title": "Nugent on railroad rates and arbitration, printed p. 204 (PDF)",
      "publisher": "Thomas L. Nugent · Life Work of Thomas L. Nugent, 1896",
      "kind": "Campaign speech",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/b9/Life_work_of_Thomas_L._Nugent_%28IA_lifeworkofthomas00nugen%29.pdf#page=212",
      "description": "Distinguishes public control of communications and currency from labor provisions that the candidate wanted Texas to enact.",
      "profiles": [
        "People’s Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_POP_BANNER",
      "title": "The Texas delegation at the St. Louis convention, July 24, 1896 (PDF)",
      "publisher": "New York Journal · Library of Congress, Chronicling America",
      "kind": "Contemporary newspaper",
      "url": "https://tile.loc.gov/storage-services/service/sgp/sgpbatches/batch_dlc_archibald_ver01/data/sn84024350/print2433/1896072401/0098.pdf#page=1",
      "description": "Reporting from the convention floor describes the banner the Texas delegates brought in to advocate an independent ticket.",
      "profiles": [
        "People’s Party of Texas"
      ]
    },
    {
      "id": "LOCAL_MO_LR_BROWN",
      "title": "Governor Benjamin Gratz Brown, 1871–1873, finding aid 3.20",
      "publisher": "Missouri State Archives · Office of the Governor",
      "kind": "Archival guide",
      "url": "https://www.sos.mo.gov/CMSImages/Archives/rg003-20.pdf#page=3",
      "description": "The biographical sketch on pages 2–3 follows Brown from antislavery politics through the Republican division and describes tax, education and civil service policy.",
      "profiles": [
        "Liberal Republican Party of Missouri"
      ]
    },
    {
      "id": "LOCAL_MO_LR_SITTING",
      "title": "Hon. B. Gratz Brown, Missouri, record 527011",
      "publisher": "Mathew Brady · U.S. National Archives via Wikimedia Commons",
      "kind": "Photographic plate",
      "url": "https://commons.wikimedia.org/wiki/File%3AHon._B._Gratz_Brown%2C_Missouri_-_NARA_-_527011.jpg",
      "description": "Multiple exposures of the future governor on a single plate, dated approximately 1860–65. The catalog gives the National Archives identifier.",
      "profiles": [
        "Liberal Republican Party of Missouri"
      ]
    },
    {
      "id": "LOCAL_MO_LR_OATH",
      "title": "Civil War resources of the Supreme Court of Missouri",
      "publisher": "Missouri State Archives",
      "kind": "Court records guide",
      "url": "https://www.sos.mo.gov/archives/resources/civilwar/10",
      "description": "Describes the loyalty requirement for voters, Frank Blair’s challenge in the courts and the removal of the oath in 1870.",
      "profiles": [
        "Liberal Republican Party of Missouri"
      ]
    },
    {
      "id": "LOCAL_MO_LR_AMENDMENT",
      "title": "Missouri in 1870, ratifying the Fifteenth Amendment",
      "publisher": "Missouri State Archives · Timeline of Historic Missouri",
      "kind": "State chronology",
      "url": "https://www.sos.mo.gov/archives/history/timeline/4",
      "description": "Records the state’s January 10 ratification and explains the amendment’s protection against racial discrimination in voting.",
      "profiles": [
        "Liberal Republican Party of Missouri"
      ]
    },
    {
      "id": "LOCAL_MO_LR_SCHURZ",
      "title": "Senator Carl Schurz, cwpbh.04020",
      "publisher": "Library of Congress · Brady-Handy Photograph Collection via Wikimedia Commons",
      "kind": "Photograph",
      "url": "https://commons.wikimedia.org/wiki/File%3ACarl_Schurz_-_Brady-Handy.jpg",
      "description": "A portrait of the Missouri senator, cataloged between 1870 and 1880. The record supplies the collection and negative numbers.",
      "profiles": [
        "Liberal Republican Party of Missouri"
      ]
    },
    {
      "id": "LOCAL_MO_LR_SPEECH",
      "title": "Carl Schurz on the Missouri split, Senate speech of December 15, 1870",
      "publisher": "Frederic Bancroft, ed. · Speeches, Correspondence and Political Papers of Carl Schurz, vol. II, 1913",
      "kind": "Senate speech",
      "url": "https://upload.wikimedia.org/wikipedia/commons/2/29/Speeches%2C_correspondence_and_political_papers_of_Carl_Schurz_%28IA_speechescorrespo02schu%29.pdf#page=32",
      "description": "Schurz prints the rival resolutions on pages 15–16 and recounts the nomination of Brown on page 32. His account defends his own break with the convention.",
      "profiles": [
        "Liberal Republican Party of Missouri"
      ]
    },
    {
      "id": "LOCAL_MO_LR_COMMITTEE",
      "title": "State Republican Committee address to the people of Missouri, 1870",
      "publisher": "Missouri State Republican Committee · Library of Congress, printed ephemera",
      "kind": "Campaign address",
      "url": "https://tile.loc.gov/storage-services/service/rbc/rbpe/rbpe08/rbpe086/08601500/08601500.pdf#page=4",
      "description": "The committee defends leaving the question of restoring voting rights to each Republican voter and attacks Schurz’s conduct at the convention.",
      "profiles": [
        "Liberal Republican Party of Missouri"
      ]
    },
    {
      "id": "LOCAL_MO_LR_MCCLURG",
      "title": "Governor Joseph McClurg Collection, MS378, p. 3",
      "publisher": "Missouri State Archives · Manuscripts",
      "kind": "Archival guide",
      "url": "https://www.sos.mo.gov/CMSImages/Archives/manuscripts/RG998_MS378.pdf#page=3",
      "description": "The incumbent’s biographical record describes commercial ties to former Confederates and the opposition coalition in the 1870 race.",
      "profiles": [
        "Liberal Republican Party of Missouri"
      ]
    },
    {
      "id": "LOCAL_MO_LR_RETURNS",
      "title": "Missouri returns and the vote of St. Louis, pp. 70–71",
      "publisher": "The World Almanac, 1872 · Library of Congress",
      "kind": "Election tables",
      "url": "https://tile.loc.gov/storage-services/service/gdc/scd0002/0009/00097488897/00097488897.pdf#page=73",
      "description": "The preceding page gives county and state totals. Page 71 prints the rival tickets and places the 1870 gubernatorial vote beside two later city contests.",
      "profiles": [
        "Liberal Republican Party of Missouri"
      ]
    },
    {
      "id": "LOCAL_MO_LR_GOVERNOR",
      "title": "Benjamin Gratz Brown in the Hall of Governors",
      "publisher": "State of Missouri · Office of Administration",
      "kind": "Governor biography",
      "url": "https://oa.mo.gov/hall_of_governors/Brown",
      "description": "Traces the coalition with Democrats, the 1872 presidential nomination contest and Brown’s subsequent support for Greeley.",
      "profiles": [
        "Liberal Republican Party of Missouri"
      ]
    },
    {
      "id": "LOCAL_MO_LR_PRINT",
      "title": "Greeley and Brown campaign lithograph, 1872",
      "publisher": "Henry Brueckner and Svobodin Merinsky · Library of Congress via Wikimedia Commons",
      "kind": "Campaign print",
      "url": "https://commons.wikimedia.org/wiki/File%3AGreeley-Brown-1872.jpg",
      "description": "The print pairs the candidates with George Washington, Abraham Lincoln, state emblems and scenes of industry and war. Library of Congress reproduction cph.3a16347.",
      "profiles": [
        "Liberal Republican Party of Missouri"
      ]
    },
    {
      "id": "LOCAL_NY_MOL_CAMPAIGN",
      "title": "Hearst’s Flamboyant Run for City Hall in 1905",
      "publisher": "David Nasaw · CUNY Matters, Winter 2001",
      "kind": "Historical account",
      "url": "https://www1.cuny.edu/events/cunymatters/2001_winter/cityhall.htm",
      "description": "An adaptation from Nasaw’s biography of Hearst reconstructs his street meetings, utility program, election-day complaints and December certification.",
      "profiles": [
        "Municipal Ownership League of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_MOL_PORTRAIT",
      "title": "William Randolph Hearst, portrait plate facing p. 176",
      "publisher": "Roscoe C. E. Brown · History of the State of New York, Political and Governmental, vol. IV, 1922",
      "kind": "Portrait and biographical note",
      "url": "https://tile.loc.gov/storage-services/public/gdcmassbookdig/historyofstateof05smithr/historyofstateof05smithr.pdf#page=223",
      "description": "The caption identifies the publisher’s congressional service and distinguishes the ballot labels he used in 1905, 1906 and 1909.",
      "profiles": [
        "Municipal Ownership League of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_MOL_OWNERSHIP",
      "title": "The contest over municipal ownership, September 9, 1905",
      "publisher": "Morning Oregonian, p. 3 · Historic Oregon Newspapers",
      "kind": "Political dispatch",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1905-09-09/ed-1/seq-3.pdf",
      "description": "A New York dispatch compares the use of the municipal ownership slogan by different organizations and asks how the city might acquire private utilities.",
      "profiles": [
        "Municipal Ownership League of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_MOL_MAP",
      "title": "Manhattan lines in The New York Subway Souvenir, 1904",
      "publisher": "Burroughs & Co., New York · Wikimedia Commons",
      "kind": "Transit map",
      "url": "https://commons.wikimedia.org/wiki/File%3A1904_IRT_NYC_Subwaymap.jpg",
      "description": "The surviving excerpt shows stations on the Broadway and Lenox Avenue branches, with Central Park between them. It predates the election.",
      "profiles": [
        "Municipal Ownership League of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_MOL_BALLOT",
      "title": "The three-way race and the Assembly results, pp. 118–119",
      "publisher": "Roscoe C. E. Brown · Syracuse Press, 1922, via Library of Congress",
      "kind": "Political history",
      "url": "https://tile.loc.gov/storage-services/public/gdcmassbookdig/historyofstateof05smithr/historyofstateof05smithr.pdf#page=152",
      "description": "Brown describes Hearst’s coalition, the vote for district attorney and the Assembly contests. His account identifies cross-endorsements in individual districts.",
      "profiles": [
        "Municipal Ownership League of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_MOL_LAWSON",
      "title": "The Stockholder, Finance and Railways, November 4, 1905",
      "publisher": "Thomas W. Lawson · Library of Congress, printed ephemera, rbpe.13101800",
      "kind": "Published endorsement",
      "url": "https://tile.loc.gov/storage-services/service/rbc/rbpe/rbpe13/rbpe131/13101800/13101800.pdf",
      "description": "The Library’s transcription preserves Lawson’s appeal to policyholders and depositors. His preferred candidates for mayor and district attorney stood on different tickets.",
      "profiles": [
        "Municipal Ownership League of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_MOL_CARTOON",
      "title": "Charles F. Murphy in prison stripes, November 10, 1905",
      "publisher": "Tad Dorgan · New York Evening Journal via Wikimedia Commons",
      "kind": "Editorial cartoon",
      "url": "https://commons.wikimedia.org/wiki/File%3A1905_cartoon_of_Charlie_Murphy_as_a_prisoner.jpg",
      "description": "A cartoon in Hearst’s newspaper depicts the Tammany leader after the election. The catalog identifies the reprint in Current Literature, October 1906.",
      "profiles": [
        "Municipal Ownership League of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_MOL_TALLY",
      "title": "The League seeks original tally sheets, November 15, 1905",
      "publisher": "Morning Oregonian, p. 3 · Historic Oregon Newspapers",
      "kind": "Court reporting",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1905-11-15/ed-1/seq-3.pdf",
      "description": "The dispatch of November 14 describes the order sought by the League and the county clerk’s obligation to produce records or explain why he could not.",
      "profiles": [
        "Municipal Ownership League of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_MOL_COURT",
      "title": "The recount bill and the challenge to the mayor’s title, p. 139",
      "publisher": "Roscoe C. E. Brown · Syracuse Press, 1922, via Library of Congress",
      "kind": "Political history",
      "url": "https://tile.loc.gov/storage-services/public/gdcmassbookdig/historyofstateof05smithr/historyofstateof05smithr.pdf#page=177",
      "description": "Distinguishes the fate of the state recount legislation from the attorney general’s separate suit over McClellan’s right to hold office.",
      "profiles": [
        "Municipal Ownership League of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_MOL_VERDICT",
      "title": "Hearst Is Defeated, July 9, 1908",
      "publisher": "Washington County News, Forest Grove, p. 3 · University of Oregon Libraries",
      "kind": "Trial report",
      "url": "https://oregonnews.uoregon.edu/lccn/sn96088154/1908-07-09/ed-1/seq-3.pdf",
      "description": "The right-hand column describes Justice Lambert’s instruction to the jury and the outcome of the trial over the 1905 mayoral election.",
      "profiles": [
        "Municipal Ownership League of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_MOL_LEAGUE",
      "title": "The Independence League convention of September 1906, p. 130",
      "publisher": "Roscoe C. E. Brown · Syracuse Press, 1922, via Library of Congress",
      "kind": "Convention history",
      "url": "https://tile.loc.gov/storage-services/public/gdcmassbookdig/historyofstateof05smithr/historyofstateof05smithr.pdf#page=168",
      "description": "Covers the debate at Carnegie Hall over a full state ticket, cooperation with Democrats and public control of utilities.",
      "profiles": [
        "Municipal Ownership League of New York City"
      ]
    },
    {
      "id": "LOCAL_CA_BM_GOVERNOR",
      "title": "Hiram Johnson, governor of California, 1911–1917",
      "publisher": "California State Library · Governor’s Gallery",
      "kind": "Governor biography",
      "url": "https://governors.library.ca.gov/governor/hiram-johnson/",
      "description": "Covers the challenge to Southern Pacific, Johnson’s role in drafting the 1913 land law and his election to the Senate. Includes links to both inaugural addresses.",
      "profiles": [
        "Progressive Party of California"
      ]
    },
    {
      "id": "LOCAL_CA_BM_BLUE",
      "title": "Governor Hiram W. Johnson in the 1911 California Blue Book",
      "publisher": "State of California · Wikimedia Commons",
      "kind": "Official portrait",
      "url": "https://commons.wikimedia.org/wiki/File%3AHiram_W._Johnson%2C_Governor_of_California.jpg",
      "description": "This portrait comes from the state roster for the first year Johnson held the governorship as a Republican.",
      "profiles": [
        "Progressive Party of California"
      ]
    },
    {
      "id": "LOCAL_CA_BM_WOMEN",
      "title": "Governor Hiram W. Johnson and the Progressive Movement in California",
      "publisher": "California State Archives · In Relation to the Rights of Suffrage",
      "kind": "Archival exhibit",
      "url": "https://exhibits.sos.ca.gov/s/In-Relation-to-the-Rights-of-Suffrage/page/governor-hiram-w-johnson",
      "description": "Follows women’s organizing during the 1910 campaign and the path from a platform pledge to Proposition 4 in 1911.",
      "profiles": [
        "Progressive Party of California"
      ]
    },
    {
      "id": "LOCAL_CA_BM_DELEGATION",
      "title": "California for Roosevelt, 1912",
      "publisher": "Moffett Studio · University of California, Berkeley, via Wikimedia Commons",
      "kind": "Convention photograph",
      "url": "https://commons.wikimedia.org/wiki/File%3ACalifornia_for_Roosevelt%2C_1912.jpg",
      "description": "A California delegation poses behind its placards. The catalog identifies Hiram Johnson, George Pardee and Philip Bancroft.",
      "profiles": [
        "Progressive Party of California"
      ]
    },
    {
      "id": "LOCAL_CA_BM_NATIONAL",
      "title": "California Senate timeline, November 5, 1912",
      "publisher": "United States Senate · States in the Senate",
      "kind": "Election chronology",
      "url": "https://www.senate.gov/states/CA/timeline.htm",
      "description": "The 1912 entry identifies California’s sitting governor as Theodore Roosevelt’s vice-presidential candidate.",
      "profiles": [
        "Progressive Party of California"
      ]
    },
    {
      "id": "LOCAL_CA_BM_PRIMARY",
      "title": "California voters choose candidates, August 25, 1914",
      "publisher": "Oregon Daily Journal, p. 8 · Historic Oregon Newspapers",
      "kind": "Primary election report",
      "url": "https://oregonnews.uoregon.edu/lccn/sn85042444/1914-08-25/ed-1/seq-8.pdf",
      "description": "The election-day account describes the unopposed Progressive candidate for governor and the competition for other nominations.",
      "profiles": [
        "Progressive Party of California"
      ]
    },
    {
      "id": "LOCAL_CA_BM_ENROLLMENT",
      "title": "Party enrollment before the 1914 general election, p. 177",
      "publisher": "Arthur N. Holcombe · State Government in the United States, Macmillan, 1916",
      "kind": "Contemporary statistical table",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/be/State_government_in_the_United_States_%28IA_stategovernmenti00holc%29.pdf#page=195",
      "description": "The middle column lists California party registrations. The author distinguishes enrollment from taking an active part in an organization.",
      "profiles": [
        "Progressive Party of California"
      ]
    },
    {
      "id": "LOCAL_CA_BM_VICTORY",
      "title": "Governors elected across the states, November 12, 1914",
      "publisher": "Mt. Scott Herald, p. 2 · Historic Oregon Newspapers",
      "kind": "Election summary",
      "url": "https://oregonnews.uoregon.edu/lccn/sn00063558/1914-11-12/ed-1/seq-2.pdf",
      "description": "The roundup of state contests identifies California as a state that reelected a Progressive governor.",
      "profiles": [
        "Progressive Party of California"
      ]
    },
    {
      "id": "LOCAL_CA_BM_ROSTER",
      "title": "Governors in the history of California constitutional officeholders",
      "publisher": "California Secretary of State · California Roster 2025",
      "kind": "Official roster",
      "url": "https://admin.cdn.sos.ca.gov/ca-roster/2025/history-of-officers.pdf#page=1",
      "description": "The consecutive entries for Johnson identify the party and starting date for each of his two terms as governor.",
      "profiles": [
        "Progressive Party of California"
      ]
    },
    {
      "id": "LOCAL_CA_BM_OATH",
      "title": "Governor Johnson taking the oath, January 5, 1915",
      "publisher": "McCurry · California State Library via Wikimedia Commons",
      "kind": "Inauguration photograph",
      "url": "https://commons.wikimedia.org/wiki/File%3AGovernor_Johnson_taking_oath.jpg",
      "description": "The legislative chamber and the audience frame the oath at the start of the second term. The state library record is linked from the photograph’s catalog page.",
      "profiles": [
        "Progressive Party of California"
      ]
    },
    {
      "id": "LOCAL_CA_BM_BOOTH",
      "title": "Johnson and Booth in the California Senate primary, October 15, 1916",
      "publisher": "Sunday Oregonian, p. 2 · Historic Oregon Newspapers",
      "kind": "Campaign analysis",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83045782/1916-10-15/ed-1/seq-2.pdf",
      "description": "The account distinguishes the votes for Johnson in the Republican primary from the votes he received from Progressives.",
      "profiles": [
        "Progressive Party of California"
      ]
    },
    {
      "id": "LOCAL_CA_BM_QUALIFY",
      "title": "Parties qualified for California primaries, p. 9-3",
      "publisher": "California Secretary of State · June 2016 primary election guide",
      "kind": "Ballot history",
      "url": "https://elections.cdn.sos.ca.gov/statewide-elections/2016-primary/section-9-political-party-information.pdf#page=3",
      "description": "The state lists the Bull Moose organization separately from Progressive and Independent Progressive parties of later decades.",
      "profiles": [
        "Progressive Party of California"
      ]
    },
    {
      "id": "LOCAL_OR_UM_HISTORY",
      "title": "Laura Stockton Starcher",
      "publisher": "Melinda Jette · Oregon Historical Society, Oregon History Project",
      "kind": "Historical essay",
      "url": "https://www.oregonhistoryproject.org/articles/historical-records/laura-stockton-starcher/",
      "description": "Explains Umatilla’s ballot, the two continuing council seats and the public works undertaken over four years. Includes a separate 1917 portrait.",
      "profiles": [
        "Women’s Ticket of Umatilla"
      ]
    },
    {
      "id": "LOCAL_OR_UM_CITY",
      "title": "Umatilla’s account of the women’s administration, p. 20",
      "publisher": "City of Umatilla · 2021–22 budget",
      "kind": "Municipal history",
      "url": "https://www.umatilla.gov/DocumentCenter/View/368/2021-2022-Fiscal-Year-Budget---PDF-PDF#page=20",
      "description": "A historical inset in the city budget describes the 1916 election, its margin and the beginnings of the city library.",
      "profiles": [
        "Women’s Ticket of Umatilla"
      ]
    },
    {
      "id": "LOCAL_OR_UM_RESULT",
      "title": "The seven offices decided in Umatilla, December 6, 1916",
      "publisher": "East Oregonian, p. 1 · Historic Oregon Newspapers",
      "kind": "Election report",
      "url": "https://oregonnews.uoregon.edu/lccn/sn88086023/1916-12-06/ed-1/seq-1.pdf",
      "description": "A dispatch from Umatilla names the mayor and other winners the day after the election. The newspaper often identifies married women by their husbands’ names.",
      "profiles": [
        "Women’s Ticket of Umatilla"
      ]
    },
    {
      "id": "LOCAL_OR_UM_MARGIN",
      "title": "The incumbent mayor describes the surprise, December 7, 1916",
      "publisher": "Morning Oregonian, p. 1 · Historic Oregon Newspapers",
      "kind": "Contemporary interview",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1916-12-07/ed-1/seq-1.pdf",
      "description": "The incumbent describes how late he learned of the opposing campaign. The paper gives the number of ballots cast and reports a margin.",
      "profiles": [
        "Women’s Ticket of Umatilla"
      ]
    },
    {
      "id": "LOCAL_OR_UM_PORTRAITS",
      "title": "Six portraits of Umatilla officials, December 10, 1916",
      "publisher": "Sunday Oregonian, p. 10 · University of Oregon Libraries",
      "kind": "Illustrated newspaper report",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83045782/1916-12-10/ed-1/seq-10.pdf",
      "description": "The portrait arrangement identifies six winners. Alongside it, Starcher explains her approach to the cost of policing and the condition of the streets.",
      "profiles": [
        "Women’s Ticket of Umatilla"
      ]
    },
    {
      "id": "LOCAL_OR_UM_PRESS",
      "title": "Newspaper syndicates seek Umatilla photographs, December 27, 1916",
      "publisher": "East Oregonian, p. 3 · Historic Oregon Newspapers",
      "kind": "Press report",
      "url": "https://oregonnews.uoregon.edu/lccn/sn88086023/1916-12-27/ed-1/seq-3.pdf",
      "description": "The Pendleton newspaper describes requests from picture services and a national weekly for photographs of the mayor and the other women.",
      "profiles": [
        "Women’s Ticket of Umatilla"
      ]
    },
    {
      "id": "LOCAL_OR_UM_OATH",
      "title": "Umatilla officers take their oaths, January 10, 1917",
      "publisher": "Morning Oregonian, p. 1 · Historic Oregon Newspapers",
      "kind": "Inauguration report",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1917-01-10/ed-1/seq-1.pdf",
      "description": "Gives the officers’ own first names and describes the change of administration after the outgoing council finished its business.",
      "profiles": [
        "Women’s Ticket of Umatilla"
      ]
    },
    {
      "id": "LOCAL_OR_UM_MESSAGE",
      "title": "Umatilla Women Now in Complete Control, January 13, 1917",
      "publisher": "The Hermiston Herald, p. 1 · University of Oregon Libraries",
      "kind": "Inaugural message",
      "url": "https://oregonnews.uoregon.edu/lccn/sn97071046/1917-01-13/ed-1/seq-1.pdf",
      "description": "The account of the first meeting identifies the two holdovers, the decision about a marshal and the mayor’s request for street lighting. It reproduces part of her address.",
      "profiles": [
        "Women’s Ticket of Umatilla"
      ]
    },
    {
      "id": "LOCAL_OR_UM_SUCCESSOR",
      "title": "The council chooses a successor to Starcher, September 15, 1917",
      "publisher": "Morning Oregonian, p. 1 · Historic Oregon Newspapers",
      "kind": "Succession report",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1917-09-15/ed-1/seq-1.pdf",
      "description": "A short Pendleton dispatch reports the mayor’s resignation and the council’s appointment of Helen T. Duncan.",
      "profiles": [
        "Women’s Ticket of Umatilla"
      ]
    },
    {
      "id": "LOCAL_WY_JH_RETURNS",
      "title": "Exploring the Myths of ‘Petticoats Rule’ in Jackson Hole, pp. 4–5",
      "publisher": "Jackson Hole Historical Society & Museum · Summer 2015 newsletter",
      "kind": "Local history and election returns",
      "url": "https://jacksonholehistory.org/wp-content/uploads/Newsletter-Summer-2015.pdf#page=4",
      "description": "Reconstructs the platform, gives the vote for each candidate by term length, names the appointees and traces the next election.",
      "profiles": [
        "Women’s Ticket of Jackson"
      ]
    },
    {
      "id": "LOCAL_WY_JH_GROUP",
      "title": "Jackson’s newly elected officials, June 13, 1920",
      "publisher": "Underwood & Underwood · Sunday Oregonian, p. 4 · University of Oregon Libraries",
      "kind": "Press photograph",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83045782/1920-06-13/ed-1/seq-86.pdf",
      "description": "The newspaper’s illustrated news page names the five officials in its center column. Their group photograph appears at right beneath the sailing yacht.",
      "profiles": [
        "Women’s Ticket of Jackson"
      ]
    },
    {
      "id": "LOCAL_WY_JH_TICKETS",
      "title": "Two slates in Jackson, June 27, 1920",
      "publisher": "Sunday Oregonian, magazine section, p. 2 · University of Oregon Libraries",
      "kind": "Contemporary newspaper",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83045782/1920-06-27/ed-1/seq-86.pdf",
      "description": "The lower left columns describe the caucus and list rival candidates for one-year and two-year places. The headline plays up the town’s reputation for outlaws.",
      "profiles": [
        "Women’s Ticket of Jackson"
      ]
    },
    {
      "id": "LOCAL_WY_JH_RACE",
      "title": "Jackson’s mayoral contest, June 27, 1920",
      "publisher": "Morning Register, Eugene, p. 11 · Historic Oregon Newspapers",
      "kind": "Contemporary newspaper",
      "url": "https://oregonnews.uoregon.edu/lccn/sn96088115/1920-06-27/ed-1/seq-11.pdf",
      "description": "The report beginning low in the second column gives Miller’s margin over Lovejoy and recounts how the contest looked to an editor on the losing side.",
      "profiles": [
        "Women’s Ticket of Jackson"
      ]
    },
    {
      "id": "LOCAL_WY_JH_VOTE",
      "title": "Wyoming Ratifies the 19th Amendment",
      "publisher": "Rebecca Hein · WyoHistory.org",
      "kind": "State history",
      "url": "https://wyohistory.org/index.php/encyclopedia/wyoming-ratifies-19th-amendment",
      "description": "Reconstructs the state legislature’s special session in January 1920 and puts the Jackson election in the national ratification campaign.",
      "profiles": [
        "Women’s Ticket of Jackson"
      ]
    },
    {
      "id": "LOCAL_WY_JH_MARSHAL",
      "title": "Founding Females, the account of Pearl Williams Hupp",
      "publisher": "History Jackson Hole",
      "kind": "Biographical collection",
      "url": "https://jacksonholehistory.org/learn/archives-research/founding-females/",
      "description": "The biographical sketch follows Pearl Williams from her job at the drugstore to her appointment as marshal at age 22.",
      "profiles": [
        "Women’s Ticket of Jackson"
      ]
    },
    {
      "id": "LOCAL_WY_JH_CENTENNIAL",
      "title": "Petticoat Rules, the first women leaders of Jackson a century later",
      "publisher": "History Jackson Hole · Buckrail, May 26, 2020",
      "kind": "Museum retrospective",
      "url": "https://buckrail.com/petticoat-rules-the-first-women-leaders-of-jackson-100-years-ago/",
      "description": "Draws on the museum’s photographs and local records to distinguish elected offices from appointments and follow town work in the first six months.",
      "profiles": [
        "Women’s Ticket of Jackson"
      ]
    },
    {
      "id": "LOCAL_WY_JH_MINUTES",
      "title": "Jackson’s all-women town council a century later, June 5, 2020",
      "publisher": "Kamila Kudelska · Wyoming Public Radio",
      "kind": "Radio interview and transcript",
      "url": "https://www.wyomingpublicmedia.org/open-spaces/2020-06-05/petticoat-rulers-1920-all-women-jackson-town-council-inspires-women-today",
      "description": "Museum director Morgan Jaouen describes what the town minutes record about taxes, roads, electricity and litter.",
      "profiles": [
        "Women’s Ticket of Jackson"
      ]
    },
    {
      "id": "LOCAL_WY_JH_SQUARE",
      "title": "Town Square, Jackson, Wyoming, postcard Y-1322",
      "publisher": "Harold Sanborn · Wikimedia Commons",
      "kind": "Historic postcard",
      "url": "https://commons.wikimedia.org/wiki/File%3AHarold_Sanborn_Y-1322_-_Town_Square%2C_Jackson%2C_Wyoming.jpg",
      "description": "The later postcard shows the rail fence, green and surrounding businesses. The catalog dates the view to approximately the 1940s or 1950s.",
      "profiles": [
        "Women’s Ticket of Jackson"
      ]
    },
    {
      "id": "LOCAL_ME_GB_VOTE",
      "title": "Maine State Year-Book, 1885–86, gubernatorial vote, p. 101",
      "publisher": "Maine Legislature · Law and Legislative Reference Library",
      "kind": "Election returns",
      "url": "https://lldc.mainelegislature.org/Open/Rpts/PubDocs/PubDocs1885v1/PD1885v1_01.pdf#page=87",
      "description": "The register traces Solon Chase’s organizing, gives the 1876–79 figures and describes the contested returns and the two Bangor conventions.",
      "profiles": [
        "Greenback Party of Maine"
      ]
    },
    {
      "id": "LOCAL_ME_GB_GOV",
      "title": "Alonzo Garcelon, governor of Maine",
      "publisher": "National Governors Association",
      "kind": "Biographical reference",
      "url": "https://www.nga.org/governor/alonzo-garcelon/",
      "description": "Identifies the legislature’s choice and Garcelon’s inauguration on January 8, 1879. The Maine returns and constitutional records clarify the majority requirement.",
      "profiles": [
        "Greenback Party of Maine"
      ]
    },
    {
      "id": "LOCAL_ME_GB_PORTRAIT",
      "title": "Governor Alonzo Garcelon, about the 1890s",
      "publisher": "Unidentified maker · Wikimedia Commons",
      "kind": "Portrait",
      "url": "https://commons.wikimedia.org/wiki/File%3AAlonzoGarcelon.jpg",
      "description": "A later likeness of the Democrat the legislature chose after the three-way contest in 1878.",
      "profiles": [
        "Greenback Party of Maine"
      ]
    },
    {
      "id": "LOCAL_ME_GB_SEATS",
      "title": "Maine State Year-Book, 1879–80, representatives classified by counties, p. 144",
      "publisher": "Maine Legislature · Law and Legislative Reference Library",
      "kind": "Legislative register",
      "url": "https://lldc.mainelegislature.org/Open/Rpts/PubDocs/PubDocs1879v1/PD1879v1_01.pdf#page=130",
      "description": "The county table separates independents from Greenbacks and gives the party breakdown for both chambers.",
      "profiles": [
        "Greenback Party of Maine"
      ]
    },
    {
      "id": "LOCAL_ME_GB_HOUSE",
      "title": "Official Congressional Directory, 46th Congress, Maine, Fourth and Fifth districts",
      "publisher": "U.S. Congress · GovInfo",
      "kind": "Congressional directory",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1880-01-01/pdf/CDIR-1880-01-01.pdf#page=33",
      "description": "The adjoining entries record the trades, vote totals and different party designations of George Ladd and Thompson Murch.",
      "profiles": [
        "Greenback Party of Maine"
      ]
    },
    {
      "id": "LOCAL_ME_GB_LADD",
      "title": "George Washington Ladd of Maine",
      "publisher": "Office of the Historian · U.S. House of Representatives",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/People/Detail/16590",
      "description": "Follows Ladd’s business career in Bangor and his election to two terms as a Greenback candidate.",
      "profiles": [
        "Greenback Party of Maine"
      ]
    },
    {
      "id": "LOCAL_ME_GB_MURCH",
      "title": "Thompson Henry Murch of Maine",
      "publisher": "Office of the Historian · U.S. House of Representatives",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/People/Detail/18678",
      "description": "Documents Murch’s work as a stonecutter and labor organizer and his two terms in Congress.",
      "profiles": [
        "Greenback Party of Maine"
      ]
    },
    {
      "id": "LOCAL_ME_GB_GUARD",
      "title": "The history of Maine’s Capitol Police",
      "publisher": "Maine Department of Public Safety",
      "kind": "Institutional history",
      "url": "https://www1.maine.gov/dps/capitol-police/about/history",
      "description": "Describes Garcelon’s decision to summon Joshua Chamberlain to Augusta in January 1880.",
      "profiles": [
        "Greenback Party of Maine"
      ]
    },
    {
      "id": "LOCAL_ME_GB_LETTER",
      "title": "Joshua L. Chamberlain to Fanny Chamberlain, January 15, 1880",
      "publisher": "Bowdoin College · Joshua L. Chamberlain Collection, M27",
      "kind": "Private correspondence",
      "url": "https://learn.bowdoin.edu/joshua-lawrence-chamberlain/documents/1880-01-15.html",
      "description": "Chamberlain recounts threats and demands that he call out the militia. The transcript links to images of the manuscript.",
      "profiles": [
        "Greenback Party of Maine"
      ]
    },
    {
      "id": "LOCAL_ME_GB_DOME",
      "title": "State House, Augusta, Maine, about 1869–80",
      "publisher": "Henry Bailey · New York Public Library via Wikimedia Commons",
      "kind": "Albumen stereograph",
      "url": "https://commons.wikimedia.org/wiki/File%3AState_House%2C_Augusta%2C_Maine%2C_by_Henry_Bailey.jpg",
      "description": "A paired photographic view of the building where competing claims to legislative seats came to a head.",
      "profiles": [
        "Greenback Party of Maine"
      ]
    },
    {
      "id": "LOCAL_ME_GB_RULE",
      "title": "Maine Resolves of 1880, chapter 159, pp. 151–152",
      "publisher": "Maine Legislature · Law and Legislative Reference Library",
      "kind": "Constitutional resolution",
      "url": "https://lldc.mainelegislature.org/Open/Laws/1880/1880_RES_c159.pdf#page=3",
      "description": "The proposed change from majority to plurality expressly covered the September 1880 election for the next gubernatorial term.",
      "profiles": [
        "Greenback Party of Maine"
      ]
    },
    {
      "id": "LOCAL_ME_GB_REFERENDUM",
      "title": "Proposed constitutional legislation, 59th Legislature, chapter 159",
      "publisher": "Maine Legislature",
      "kind": "Referendum record",
      "url": "https://legislature.maine.gov/doc/502#page=7",
      "description": "Records the September 13, 1880 vote on the rule for election of the governor.",
      "profiles": [
        "Greenback Party of Maine"
      ]
    },
    {
      "id": "LOCAL_ME_GB_FUSION",
      "title": "Maine State Year-Book, 1885–86, gubernatorial vote, p. 102",
      "publisher": "Maine Legislature · Law and Legislative Reference Library",
      "kind": "Election returns",
      "url": "https://lldc.mainelegislature.org/Open/Rpts/PubDocs/PubDocs1885v1/PD1885v1_01.pdf#page=88",
      "description": "Lists the 1880 and 1882 returns, including a variant name in 1880 and separate Fusion and Greenback entries in 1882.",
      "profiles": [
        "Greenback Party of Maine"
      ]
    },
    {
      "id": "LOCAL_ME_GB_PLAISTED",
      "title": "Gen. H. M. Plaisted, U.S.A., glass negative cwpbh.03246",
      "publisher": "Library of Congress · Civil War Glass Negatives via Wikimedia Commons",
      "kind": "Photographic negative",
      "url": "https://commons.wikimedia.org/wiki/File:Gen._H.M._Plaisted,_U.S.A._LOC_cwpbh.03246.jpg",
      "description": "Wartime likeness of Harris Merrill Plaisted, years before his Greenback candidacy. The catalog dates the plate to 1860–65.",
      "profiles": [
        "Greenback Party of Maine"
      ]
    },
    {
      "id": "LOCAL_IA_GB_STUBBS",
      "title": "History of Iowa, volume III, chapter VI, the 1877 campaign",
      "publisher": "Benjamin F. Gue · Wikisource",
      "kind": "State history",
      "url": "https://en.wikisource.org/wiki/History_of_Iowa_From_the_Earliest_Times_to_the_Beginning_of_the_Twentieth_Century/3/6",
      "description": "Gue recounts the separate state conventions, the nomination of D. P. Stubbs and the parties’ positions on money and prohibition.",
      "profiles": [
        "Greenback Party of Iowa"
      ]
    },
    {
      "id": "LOCAL_IA_GB_PACT",
      "title": "History of Iowa, volume III, the 1878 combination ticket",
      "publisher": "Benjamin F. Gue · Wikisource, scan 128",
      "kind": "Digitized history",
      "url": "https://en.wikisource.org/wiki/Page%3AHistory_of_Iowa_From_the_Earliest_Times_to_the_Beginning_of_the_Twentieth_Century_Volume_3.djvu/128",
      "description": "Names the joint slate from secretary of state through the supreme court and describes the earlier conventions.",
      "profiles": [
        "Greenback Party of Iowa"
      ]
    },
    {
      "id": "LOCAL_IA_GB_RESULT",
      "title": "History of Iowa, volume III, congressional gains and the 1879 resolutions",
      "publisher": "Benjamin F. Gue · Wikisource, scan 129",
      "kind": "Digitized history",
      "url": "https://en.wikisource.org/wiki/Page%3AHistory_of_Iowa_From_the_Earliest_Times_to_the_Beginning_of_the_Twentieth_Century_Volume_3.djvu/129",
      "description": "Follows the state and congressional votes with the text of Greenback proposals on silver, mortgages, taxes and railroad charges.",
      "profiles": [
        "Greenback Party of Iowa"
      ]
    },
    {
      "id": "LOCAL_IA_GB_SEATS",
      "title": "Party affiliations of legislators, 1846–1980, p. 5",
      "publisher": "Iowa Legislature · legislative publications",
      "kind": "Legislative table",
      "url": "https://www.legis.iowa.gov/docs/publications/BB/696310.pdf#page=12",
      "description": "The right-hand column identifies two Greenback state representatives in 1878 and uses the label National for two senators and four representatives in 1880.",
      "profiles": [
        "Greenback Party of Iowa"
      ]
    },
    {
      "id": "LOCAL_IA_GB_HOUSE",
      "title": "Official Congressional Directory, 46th Congress, Iowa, Sixth and Seventh districts",
      "publisher": "U.S. Congress · GovInfo",
      "kind": "Congressional directory",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1880-01-01/pdf/CDIR-1880-01-01.pdf#page=26",
      "description": "The entries for Weaver and Gillette record their vote totals. Gillette’s entry explicitly mentions the Democratic nomination.",
      "profiles": [
        "Greenback Party of Iowa"
      ]
    },
    {
      "id": "LOCAL_IA_GB_GILLETTE",
      "title": "Edward Hooker Gillette of Iowa",
      "publisher": "Office of the Historian · U.S. House of Representatives",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/People/Listing/G/GILLETTE%2C-Edward-Hooker-%28G000203%29/",
      "description": "Records Gillette’s newspaper work, convention service, term in Congress and unsuccessful 1880 reelection bid.",
      "profiles": [
        "Greenback Party of Iowa"
      ]
    },
    {
      "id": "LOCAL_IA_GB_WEAVER",
      "title": "James Baird Weaver of Iowa",
      "publisher": "Office of the Historian · U.S. House of Representatives",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/people/detail/23488",
      "description": "Distinguishes Weaver’s two periods in the House and the parties behind his two presidential nominations.",
      "profiles": [
        "Greenback Party of Iowa"
      ]
    },
    {
      "id": "LOCAL_IA_GB_LIKENESS",
      "title": "General James B. Weaver, History of Iowa, volume II",
      "publisher": "Benjamin F. Gue, author · 1903 edition via Wikimedia Commons",
      "kind": "Book illustration",
      "url": "https://commons.wikimedia.org/wiki/File%3AGeneral_James_B._Weaver_-_History_of_Iowa.jpg",
      "description": "Portrait published in the second volume of Gue’s state history. The date belongs to the book, not the original sitting.",
      "profiles": [
        "Greenback Party of Iowa"
      ]
    },
    {
      "id": "LOCAL_IA_GB_NAST",
      "title": "Whoa!—Greenback the Weaver, April 24, 1880",
      "publisher": "Thomas Nast · Harper’s Weekly via Wikimedia Commons",
      "kind": "Political cartoon",
      "url": "https://commons.wikimedia.org/wiki/File:Greenback_the_Weaver.jpg",
      "description": "Nast caricatures Weaver and ridicules the effect of his financial proposals on the nation’s credit.",
      "profiles": [
        "Greenback Party of Iowa"
      ]
    },
    {
      "id": "LOCAL_IA_GB_RETURN",
      "title": "Official Congressional Directory, 50th Congress, Iowa, Sixth District",
      "publisher": "U.S. Congress · GovInfo",
      "kind": "Congressional directory",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1888-01-01/pdf/CDIR-1888-01-01.pdf#page=39",
      "description": "The entry for J. B. Weaver of Bloomfield describes the two nominations and gives the count against Donnell in 1886.",
      "profiles": [
        "Greenback Party of Iowa"
      ]
    },
    {
      "id": "LOCAL_TX_GB_AUSTIN",
      "title": "Independent Greenback convention, Austin, March 12, 1878, pp. 180–181",
      "publisher": "Ernest William Winkler, ed. · University of Texas Bulletin 53, 1916",
      "kind": "Convention proceedings",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Platforms_of_political_parties_in_Texas_%28IA_platformsofpolit00winkrich%29.pdf#page=186",
      "description": "The Austin report and opening financial planks identify the new state organization and explain what it meant by legal tender.",
      "profiles": [
        "Greenback Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_GB_WACO",
      "title": "Greenback Labor state convention, Waco, August 7–8, 1878, p. 187",
      "publisher": "Ernest William Winkler, ed. · University of Texas Bulletin 53, 1916",
      "kind": "Convention proceedings",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Platforms_of_political_parties_in_Texas_%28IA_platformsofpolit00winkrich%29.pdf#page=193",
      "description": "Includes the party’s own count of clubs, the list of officers and its first state ticket.",
      "profiles": [
        "Greenback Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_GB_LAND",
      "title": "Waco platform, resolutions 2–8, p. 188",
      "publisher": "Ernest William Winkler, ed. · University of Texas Bulletin 53, 1916",
      "kind": "Party platform",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Platforms_of_political_parties_in_Texas_%28IA_platformsofpolit00winkrich%29.pdf#page=194",
      "description": "Resolutions on banking and taxes sit alongside provisions for labor, public lands and the school fund.",
      "profiles": [
        "Greenback Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_GB_HAMMAN",
      "title": "William Harrison Hamman",
      "publisher": "Texas State Historical Association · Handbook of Texas",
      "kind": "Biographical reference",
      "url": "https://www.tshaonline.org/handbook/entries/hamman-william-harrison",
      "description": "Describes the Calvert lawyer’s move from the Democrats into monetary reform and his two gubernatorial campaigns.",
      "profiles": [
        "Greenback Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_GB_EVANS",
      "title": "R. J. Evans of Grimes County",
      "publisher": "Douglas Hales · Handbook of Texas",
      "kind": "Legislative biography",
      "url": "https://www.tshaonline.org/handbook/entries/evans-r-j",
      "description": "Tracks Evans’s elections under two party labels and his advocacy of higher education for Black Texans.",
      "profiles": [
        "Greenback Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_GB_JONES",
      "title": "George Washington Jones of Bastrop",
      "publisher": "Texas State Historical Association · Handbook of Texas",
      "kind": "Biographical reference",
      "url": "https://www.tshaonline.org/handbook/entries/jones-george-washington",
      "description": "Identifies the support behind Jones’s 1878 win, his independent campaigns for governor and Populist support in 1898.",
      "profiles": [
        "Greenback Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_GB_RECORD",
      "title": "George Washington Jones, representative from Texas",
      "publisher": "Office of the Historian · U.S. House of Representatives",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/People/Detail/15975",
      "description": "The House classifies the Texan as Greenback in the 46th and 47th Congresses.",
      "profiles": [
        "Greenback Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_GB_DISTRICT",
      "title": "Official Congressional Directory, 46th Congress, Texas, Fifth District, pp. 69–70",
      "publisher": "U.S. Congress · GovInfo",
      "kind": "Congressional directory",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1880-01-01/pdf/CDIR-1880-01-01.pdf#page=73",
      "description": "Jones’s entry begins at the foot of page 69. The vote and the directory’s designation of both candidates as Democrats follow on page 70.",
      "profiles": [
        "Greenback Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_GB_CHAMBERS",
      "title": "Barzillai J. Chambers of Cleburne",
      "publisher": "Texas State Historical Association · Handbook of Texas",
      "kind": "Biographical reference",
      "url": "https://www.tshaonline.org/handbook/entries/chambers-barzillai-j",
      "description": "Covers Chambers’s newspaper, his race in Johnson County and his role in bringing two Greenback factions together in 1880.",
      "profiles": [
        "Greenback Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_GB_PORTRAIT",
      "title": "B. J. Chambers, A Memorial and Biographical History of Johnson and Hill Counties, Texas",
      "publisher": "Unidentified illustrator · 1892 county history via Wikimedia Commons",
      "kind": "Book portrait",
      "url": "https://commons.wikimedia.org/wiki/File:BJChambers.jpg",
      "description": "The signed likeness appears on a plate between pages 86 and 87 of the county history.",
      "profiles": [
        "Greenback Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_GB_RIBBON",
      "title": "Greenback Labor nominees, Weaver and Chambers, 1880",
      "publisher": "Unidentified maker · Heritage Auctions image via Wikimedia Commons",
      "kind": "Campaign ribbon",
      "url": "https://commons.wikimedia.org/wiki/File:Weaver-Chambers_1880.jpg",
      "description": "A fabric campaign souvenir pairs the Iowa and Texas candidates by name and military rank beneath an eagle.",
      "profiles": [
        "Greenback Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_GB_CORSICANA",
      "title": "Greenback convention, Corsicana, August 31, 1882, pp. 214–215",
      "publisher": "Ernest William Winkler, ed. · University of Texas Bulletin 53, 1916",
      "kind": "Convention resolutions",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Platforms_of_political_parties_in_Texas_%28IA_platformsofpolit00winkrich%29.pdf#page=220",
      "description": "The three resolutions explain how delegates would support independent candidates and organize the campaign by congressional district.",
      "profiles": [
        "Greenback Party of Texas"
      ]
    },
    {
      "id": "LOCAL_WI_MKE_PP_BAY",
      "title": "Bay View tragedy, May 5, 1886",
      "publisher": "Wisconsin Labor History Society",
      "kind": "Labor history",
      "url": "https://www.wisconsinlaborhistory.org/our-events/bayview-tragedy-1886/",
      "description": "Reconstructs the march for an eight-hour day and the state militia’s action at the rolling mills. The page links to contemporary press coverage.",
      "profiles": [
        "People’s Party of Milwaukee"
      ]
    },
    {
      "id": "LOCAL_WI_MKE_PP_PARADE",
      "title": "The Making of Milwaukee, the May 23 march and the People’s Party",
      "publisher": "Milwaukee PBS",
      "kind": "Documentary transcript",
      "url": "https://dc79r36mj3c9w.cloudfront.net/prod/filer_public/test-milwaukeepbs/Making%20of%20Milwaukee/31489f28c5_MoM-transcript.pdf#page=88",
      "description": "The account of the march continues onto the next page with Robert Schilling’s organizing and Henry Smith’s election.",
      "profiles": [
        "People’s Party of Milwaukee"
      ]
    },
    {
      "id": "LOCAL_WI_MKE_PP_MILLS",
      "title": "The rolling mills at Bay View, Milwaukee, 1882",
      "publisher": "Beck & Pauli · Library of Congress via Wikimedia Commons",
      "kind": "Panoramic view",
      "url": "https://commons.wikimedia.org/wiki/File%3AThe_rolling_mills_at_bay_view_milwaukee_1882.jpg",
      "description": "One view from the Milwaukee sheet of 1882, four years before the march. The original sheet is cataloged as g4124m.pm010470.",
      "profiles": [
        "People’s Party of Milwaukee"
      ]
    },
    {
      "id": "LOCAL_WI_MKE_PP_SHEET",
      "title": "Milwaukee, 1882, eleven views on a single sheet",
      "publisher": "Beck & Pauli · Library of Congress, Geography and Map Division via Wikimedia Commons",
      "kind": "Illustrated map sheet",
      "url": "https://commons.wikimedia.org/wiki/File%3AMilwaukee_1882.jpg",
      "description": "Identifies the maker and the original sheet from which the Bay View panorama is taken.",
      "profiles": [
        "People’s Party of Milwaukee"
      ]
    },
    {
      "id": "LOCAL_WI_MKE_PP_MEMOIR",
      "title": "Socialist Reminiscences of Milwaukee, May 18 and 25, 1907",
      "publisher": "H. Bottema · Weekly People, reprinted by Revolution’s Newsstand",
      "kind": "Recollection",
      "url": "https://revolutionsnewsstand.com/2024/04/12/socialist-reminiscences-of-milwaukee-by-h-bottema-from-the-weekly-people-vol-17-nos-8-9-may-18-25-1907/",
      "description": "A Milwaukee socialist remembers the strike, a Union Labor city ticket and local organizing. This is a retrospective partisan account.",
      "profiles": [
        "People’s Party of Milwaukee"
      ]
    },
    {
      "id": "LOCAL_WI_MKE_PP_HOUSE",
      "title": "Official Congressional Directory, 50th Congress, Wisconsin, Fourth District",
      "publisher": "U.S. Congress · GovInfo",
      "kind": "Congressional directory",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1888-01-01/pdf/CDIR-1888-01-01.pdf#page=112",
      "description": "Records Smith’s occupation, municipal service, People’s Party designation and four-candidate result in 1886.",
      "profiles": [
        "People’s Party of Milwaukee"
      ]
    },
    {
      "id": "LOCAL_WI_MKE_PP_BIO",
      "title": "Henry Smith of Wisconsin, 1838–1916",
      "publisher": "Office of the Historian · U.S. House of Representatives",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/People/Detail/21812",
      "description": "The House identifies the same Milwaukee member as Labor, records his term and notes his later return to the city’s board of aldermen.",
      "profiles": [
        "People’s Party of Milwaukee"
      ]
    },
    {
      "id": "LOCAL_WI_MKE_PP_SMITH",
      "title": "Hon. Henry Smith, The Voice of Labor, 1891",
      "publisher": "Graphic Ill. Co., Chicago · via Wikimedia Commons",
      "kind": "Engraved portrait",
      "url": "https://commons.wikimedia.org/wiki/File%3AHon._Henry_Smith_Engraving_1891.jpg",
      "description": "The captioned engraving appears in a labor history published after Smith’s term in Congress.",
      "profiles": [
        "People’s Party of Milwaukee"
      ]
    },
    {
      "id": "LOCAL_WI_MKE_PP_REMATCH",
      "title": "Official Congressional Directory, 51st Congress, Wisconsin, Fourth District",
      "publisher": "U.S. Congress · GovInfo",
      "kind": "Congressional directory",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1890-01-25/pdf/CDIR-1890-01-25.pdf#page=128",
      "description": "The 1888 vote appears in Isaac Van Schaick’s entry. It lists Smith as the Democrat and Labor candidate and gives separate Socialist and Prohibition totals.",
      "profiles": [
        "People’s Party of Milwaukee"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_UL_EXHIBIT",
      "title": "Prepare for the Stormy Times Before Us, Chicago’s Haymarket Affair",
      "publisher": "University of Illinois · Illinois History and Lincoln Collections",
      "kind": "Archival exhibit",
      "url": "https://publish.illinois.edu/ihlc-blog/exhibits/prepare-for-the-stormy-times-before-us-chicagos-haymarket-affair/",
      "description": "Places the May 4 rally in the aftermath of police violence at McCormick and describes the wider struggle over hours and wages.",
      "profiles": [
        "United Labor Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_UL_NOTICE",
      "title": "Attention Workingmen! / Achtung Arbeiter! Haymarket meeting notice",
      "publisher": "Library of Congress · Rare Book and Special Collections Division via Wikimedia Commons",
      "kind": "Bilingual broadside",
      "url": "https://commons.wikimedia.org/wiki/File%3APamphlet_Haymarket_affair_001da_original.jpg",
      "description": "The sheet, digital ID rbpe.33700300, gives the time and location of the protest in English and German.",
      "profiles": [
        "United Labor Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_UL_HAY",
      "title": "Haymarket, May 1886",
      "publisher": "Chicago History Museum",
      "kind": "Museum history",
      "url": "https://www.chicagohistory.org/haymarket/",
      "description": "Follows the strikes, the meeting, the police order to disperse, the explosion and the ensuing gunfire.",
      "profiles": [
        "United Labor Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_UL_PRINT",
      "title": "The Anarchist Riot in Chicago, Harper’s Weekly, May 15, 1886, pp. 312–313",
      "publisher": "Thure de Thulstrup · Harper’s Weekly via Wikimedia Commons",
      "kind": "Wood engraving",
      "url": "https://commons.wikimedia.org/wiki/File%3AHaymarketRiot-Harpers.jpg",
      "description": "The illustrated weekly’s interpretation of the bombing. Its headline and composition reflect the magazine’s framing of events.",
      "profiles": [
        "United Labor Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_UL_NOMINATION",
      "title": "Haymarket Martyrs’ Monument registration form, p. 9",
      "publisher": "National Park Service · National Register of Historic Places",
      "kind": "Historical documentation",
      "url": "https://npgallery.nps.gov/GetAsset/00d4867b-3034-4cf7-b1d4-d4454b5b1c8b#page=9",
      "description": "Discusses the eight-hour movement and identifies labor and political groups that came together in the United Labor Party by the fall.",
      "profiles": [
        "United Labor Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_UL_HILLQUIT",
      "title": "History of Socialism in the United States, pp. 271–272",
      "publisher": "Morris Hillquit · 1903 edition, Cooperative Individualism archive",
      "kind": "Movement history",
      "url": "https://cooperative-individualism.org/hillquit-morris_history-of-socialism-in-the-u-s-1903-part-2-03.pdf#page=60",
      "description": "Describes the separate Chicago, Wisconsin and New York campaigns. Hillquit’s retrospective estimate for the Chicago mayoral vote differs from contemporary reporting.",
      "profiles": [
        "United Labor Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_UL_MORGAN",
      "title": "Thomas J. and Elizabeth C. Morgan Papers, MS 139, volume 8 and related folder",
      "publisher": "University of Illinois · Illinois History and Lincoln Collections",
      "kind": "Archival finding aid",
      "url": "https://www.library.illinois.edu/ihx/inventories/thomasmorgan.pdf#page=63",
      "description": "The inventory on printed page 57 identifies city and county tickets, committee minutes, an 1886 platform and an 1887 Cook County plan. It describes the holdings.",
      "profiles": [
        "United Labor Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_UL_BEFORE",
      "title": "Political and Personal, Griggs Courier supplement, April 1, 1887",
      "publisher": "Griggs Courier · Griggs County Historical Society",
      "kind": "Newspaper item",
      "url": "https://www.griggscountyhistoricalsociety.com/online/newspapers/gc/1887/1887-04-01_pg05.pdf#page=1",
      "description": "A Dakota Territory paper identifies Nelson as United Labor’s mayoral nominee and predicts a benefit to the Republican candidate.",
      "profiles": [
        "United Labor Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_UL_AFTER",
      "title": "Chicago municipal election report, Ingham County Democrat, April 14, 1887, p. 2",
      "publisher": "Ingham County Democrat · Capital Area District Libraries",
      "kind": "Newspaper item",
      "url": "https://archive.cadl.org/ICD1887-04-14.pdf#page=2",
      "description": "This Michigan report gives the winner and calls Nelson’s ticket United Labor. Its treatment of the field differs from the city library record.",
      "profiles": [
        "United Labor Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_UL_RESULT",
      "title": "John A. Roche, election of April 5, 1887",
      "publisher": "Chicago Public Library · Chicago’s Mayors",
      "kind": "Mayoral biography",
      "url": "https://www.chipublib.org/mayor-john-a-roche-biography/",
      "description": "Lists the winner and both challengers, identifying Nelson with Union Labor and Joseph L. Whitlock with Prohibition.",
      "profiles": [
        "United Labor Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_UL_ADDRESS",
      "title": "John A. Roche, inaugural address, April 18, 1887",
      "publisher": "Chicago Public Library · Chicago’s Mayors",
      "kind": "Inaugural address",
      "url": "https://www.chipublib.org/mayor-john-a-roche-inaugural-address-1887/",
      "description": "Roche addressed fair wages, arbitration, strikes and the power of the police in his first address as mayor.",
      "profiles": [
        "United Labor Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_LIB_CONVENTION",
      "title": "The Illinois Liberty and Free Soil parties, Chicago convention, pp. 148–149",
      "publisher": "Norman Dwight Harris · 1906 edition via Wikimedia Commons",
      "kind": "State history",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f4/History_of_negro_slavery_in_Illinois_and_of_the_slavery_agitation_in_that_state_.._%28IA_historyofnegrosl00harr%29.pdf#page=180",
      "description": "Identifies the Chicago delegates, the 1842 platform and the financing of the Western Citizen. The notes point to contemporary press accounts.",
      "profiles": [
        "Liberty Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_LIB_PAPER",
      "title": "Western Citizen, Chicago, 1842–1852, OCLC 08814479",
      "publisher": "University of Illinois · Illinois Newspaper Project",
      "kind": "Newspaper archive guide",
      "url": "https://www.library.illinois.edu/inp/results_full_public_wp.php?oclc=08814479",
      "description": "The directory identifies the paper, lists the surviving issues and links to digitized copies. Holdings have gaps.",
      "profiles": [
        "Liberty Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_LIB_OFFICE",
      "title": "Directory of the City of Chicago for 1843, newspapers, p. 10",
      "publisher": "Robert Fergus · Fergus Historical Series 28, 1896 edition",
      "kind": "City directory",
      "url": "https://www.rfrajola.com/City/Chicago%201843.pdf#page=12",
      "description": "The list of publications gives the day, editors and Lake Street office of the Western Citizen. Fergus compiled this retrospective directory in the nineteenth century.",
      "profiles": [
        "Liberty Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_LIB_EASTMAN",
      "title": "Zebina Eastman, portrait published in 1904",
      "publisher": "Norman Dwight Harris, author · Wikimedia Commons",
      "kind": "Book portrait",
      "url": "https://commons.wikimedia.org/wiki/File%3AZebina_Eastman_%281815%E2%80%931883%29.png",
      "description": "Likeness of the antislavery editor published between pages 124 and 125 of Harris’s Illinois history. The portrait maker is unidentified.",
      "profiles": [
        "Liberty Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_LIB_PLEDGE",
      "title": "Liberty associations and Chicago’s municipal election, pp. 153–154",
      "publisher": "Norman Dwight Harris · 1906 edition via Wikimedia Commons",
      "kind": "Election history",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f4/History_of_negro_slavery_in_Illinois_and_of_the_slavery_agitation_in_that_state_.._%28IA_historyofnegrosl00harr%29.pdf#page=185",
      "description": "Describes the local membership pledge and credits the Liberty ticket with an aldermanic victory. The footnotes cite the Western Citizen.",
      "profiles": [
        "Liberty Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_LIB_GARRETT",
      "title": "Augustus Garrett, mayoral elections of 1843, 1844 and 1845",
      "publisher": "Chicago Public Library · Chicago’s Mayors",
      "kind": "Municipal election record",
      "url": "https://www.chipublib.org/mayor-augustus-garrett-biography/",
      "description": "Names Henry Smith as the Liberty candidate and distinguishes the invalidated March 1844 result from Garrett’s two terms.",
      "profiles": [
        "Liberty Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_LIB_WARD",
      "title": "Directory of the City of Chicago for 1843, Ira Miltimore, p. 77",
      "publisher": "Robert Fergus · Fergus Historical Series 28, 1896 edition",
      "kind": "City directory",
      "url": "https://www.rfrajola.com/City/Chicago%201843.pdf#page=79",
      "description": "Records the spelling of Miltimore’s name, his trade and his ward in the year before the Liberty victory.",
      "profiles": [
        "Liberty Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_LIB_MAP",
      "title": "Map of Chicago and Vicinity, 1849",
      "publisher": "Rees & Rucker and William Clogher · Chicago Historical Society via Wikimedia Commons",
      "kind": "City map",
      "url": "https://commons.wikimedia.org/wiki/File%3A1849_Rees_%26_Rucker_Map_of_Chicago_and_Vicinity.jpg",
      "description": "A view of Chicago’s streets, river branches and lakeshore shortly after the municipal campaigns. It gives geographical context without reporting votes.",
      "profiles": [
        "Liberty Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_LIB_BUST",
      "title": "Philo Carpenter bust, image 0006407",
      "publisher": "University of Illinois Archives · Lorado Taft collection",
      "kind": "Archival catalog",
      "url": "https://archon.library.illinois.edu/archives/index.php?id=7818&p=digitallibrary%2Fdigitalcontent",
      "description": "Identifies Carpenter’s occupation and abolitionism in the record for Lorado Taft’s bust.",
      "profiles": [
        "Liberty Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_LIB_CHAPIN",
      "title": "John Putnam Chapin, Chicago election of March 3, 1846",
      "publisher": "Chicago Public Library · Chicago’s Mayors",
      "kind": "Municipal election record",
      "url": "https://www.chipublib.org/mayor-john-putnam-chapin-biography/",
      "description": "Records the Whig victory over Liberty candidate Philo Carpenter and Democrat Charles Follansbee.",
      "profiles": [
        "Liberty Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_LIB_CURTISS",
      "title": "James Curtiss, Chicago election of March 2, 1847",
      "publisher": "Chicago Public Library · Chicago’s Mayors",
      "kind": "Municipal election record",
      "url": "https://www.chipublib.org/mayor-james-curtiss-biography/",
      "description": "Identifies Carpenter’s second run and the rival Democratic and Whig candidates.",
      "profiles": [
        "Liberty Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_LIB_CARPENTER",
      "title": "Philo Carpenter, portrait from an 1888 memorial sketch",
      "publisher": "H. D. Hull & Sons · Wikimedia Commons",
      "kind": "Engraving",
      "url": "https://commons.wikimedia.org/wiki/File:Philo_Carpenter_p1888.png",
      "description": "Published likeness of the Chicago organizer named in the 1846 and 1847 city election records.",
      "profiles": [
        "Liberty Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_LIB_HALL",
      "title": "The Chicago Liberty Association’s campaign hall, p. 158",
      "publisher": "Norman Dwight Harris · 1906 edition via Wikimedia Commons",
      "kind": "Campaign history",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f4/History_of_negro_slavery_in_Illinois_and_of_the_slavery_agitation_in_that_state_.._%28IA_historyofnegrosl00harr%29.pdf#page=190",
      "description": "Identifies the meeting hall and the musicians and cites spring 1846 issues of the Western Citizen.",
      "profiles": [
        "Liberty Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_IL_CHI_LIB_CHANGE",
      "title": "Illinois Liberty organizers and the 1848 elections, pp. 174–176",
      "publisher": "Norman Dwight Harris · 1906 edition via Wikimedia Commons",
      "kind": "Political history",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f4/History_of_negro_slavery_in_Illinois_and_of_the_slavery_agitation_in_that_state_.._%28IA_historyofnegrosl00harr%29.pdf#page=206",
      "description": "Describes the uneven transfer of organizers and voters into the broader Free Soil movement.",
      "profiles": [
        "Liberty Party of Chicago"
      ]
    },
    {
      "id": "LOCAL_NY_BARN_PARK",
      "title": "The Election of 1848, Free Soil, Free Labor, Free Men",
      "publisher": "Martin Van Buren National Historic Site · National Park Service",
      "kind": "Historical essay",
      "url": "https://www.nps.gov/mava/learn/historyculture/the-election-of-1848-free-soil-free-labor-free-men.htm",
      "description": "Traces the New York dispute over canal spending, the annexation of Texas and slavery in the territories. It also weighs possible reasons for Van Buren’s candidacy.",
      "profiles": [
        "Barnburner Democrats of New York"
      ]
    },
    {
      "id": "LOCAL_NY_BARN_CAM",
      "title": "C. C. Cambreleng, historical marker B-36",
      "publisher": "North Carolina Department of Natural and Cultural Resources",
      "kind": "Biographical study",
      "url": "https://www.dncr.nc.gov/blog/2023/12/05/c-c-cambreleng-b-36",
      "description": "Follows Cambreleng’s role among New York Barnburners and his return to the Democrats in 1852.",
      "profiles": [
        "Barnburner Democrats of New York"
      ]
    },
    {
      "id": "LOCAL_NY_BARN_SMOKE",
      "title": "Smoking Him Out, 1848, cph.3a40411",
      "publisher": "Nathaniel Currier · Library of Congress via Wikimedia Commons",
      "kind": "Political cartoon",
      "url": "https://commons.wikimedia.org/wiki/File:Smoking_him_out.jpg",
      "description": "A burning barn gives visual form to the faction’s nickname. The catalog identifies Martin and John Van Buren in the satire.",
      "profiles": [
        "Barnburner Democrats of New York"
      ]
    },
    {
      "id": "LOCAL_NY_BARN_RIVAL",
      "title": "National Party Platforms, Democratic convention of 1848, pp. 104–105",
      "publisher": "Walter W. Spooner · History of the State of New York, 1922",
      "kind": "Convention history",
      "url": "https://upload.wikimedia.org/wikipedia/commons/7/7a/History_of_the_state_of_New_York%2C_political_and_governmental%3B_%28IA_historyofstateof06smitiala%29.pdf#page=118",
      "description": "Describes the two New York delegations and the proposal to seat them equally. The account continues on printed page 105 after the plates.",
      "profiles": [
        "Barnburner Democrats of New York"
      ]
    },
    {
      "id": "LOCAL_NY_BARN_GILPINS",
      "title": "The Modern Gilpins, 1848, cph.3a19493",
      "publisher": "John L. Magee · Library of Congress via Wikimedia Commons",
      "kind": "Political cartoon",
      "url": "https://commons.wikimedia.org/wiki/File:The_modern_Gilpins.jpg",
      "description": "A print about rival Democrats before the national convention plays on the familiar comic figure of a rider who loses control of his mount.",
      "profiles": [
        "Barnburner Democrats of New York"
      ]
    },
    {
      "id": "LOCAL_NY_BARN_JOHN",
      "title": "John Van Buren",
      "publisher": "Martin Van Buren National Historic Site · National Park Service",
      "kind": "Biographical essay",
      "url": "https://www.nps.gov/mava/learn/historyculture/john-van-buren.htm",
      "description": "Identifies John’s leadership among the Barnburners and his part in persuading his father to run.",
      "profiles": [
        "Barnburner Democrats of New York"
      ]
    },
    {
      "id": "LOCAL_NY_BARN_TICKETS",
      "title": "National Party Platforms, Utica and Buffalo nominations, pp. 113–114",
      "publisher": "Walter W. Spooner · History of the State of New York, 1922",
      "kind": "Convention record",
      "url": "https://upload.wikimedia.org/wikipedia/commons/7/7a/History_of_the_state_of_New_York%2C_political_and_governmental%3B_%28IA_historyofstateof06smitiala%29.pdf#page=129",
      "description": "Gives the two slates in sequence, notes Henry Dodge’s decision and prints the Buffalo platform.",
      "profiles": [
        "Barnburner Democrats of New York"
      ]
    },
    {
      "id": "LOCAL_NY_BARN_BANNER",
      "title": "Grand Democratic Free Soil Banner, 1848, cph.3b50339",
      "publisher": "Nathaniel Currier · Library of Congress via Wikimedia Commons",
      "kind": "Campaign lithograph",
      "url": "https://commons.wikimedia.org/wiki/File%3AFree_Soil_Party.jpg",
      "description": "Pairs Van Buren and Charles Francis Adams under the same heading. The illustration includes the names of both nominees.",
      "profiles": [
        "Barnburner Democrats of New York"
      ]
    },
    {
      "id": "LOCAL_NY_BARN_STATE",
      "title": "A Political History of the State of New York, vol. II, pp. 138–144 and note 103",
      "publisher": "DeAlva Stanwood Alexander · Project Gutenberg",
      "kind": "State election history",
      "url": "https://www.gutenberg.org/files/22591/22591-h/22591-h.htm#vol2Page_ii.139",
      "description": "The account identifies the Dix and Gates ticket, compares presidential returns and cites the state Civil List for the governor’s vote.",
      "profiles": [
        "Barnburner Democrats of New York"
      ]
    },
    {
      "id": "LOCAL_NY_BARN_DIX",
      "title": "John A. Dix in civilian dress, Library of Congress item 2004663928",
      "publisher": "Mathew Brady · Library of Congress via Wikimedia Commons",
      "kind": "Portrait photograph",
      "url": "https://commons.wikimedia.org/wiki/File:John_A._Dix,_half-length_portrait,_three-quarters_to_the_left,_in_civilian_dress,_with_long_hair_Trim.jpg",
      "description": "A portrait of the New Yorker who headed the Free Soil state ticket. The catalog gives a range of 1844–60.",
      "profiles": [
        "Barnburner Democrats of New York"
      ]
    },
    {
      "id": "LOCAL_MA_FS_WORCESTER",
      "title": "Union among Men of All Parties, Worcester, June 28, 1848",
      "publisher": "Charles Sumner · Complete Works, vol. II, Project Gutenberg",
      "kind": "Convention speech",
      "url": "https://www.gutenberg.org/files/45473/45473-h/45473-h.htm#UNION_AMONG_MEN_OF_ALL_PARTIES_AGAINST_THE_SLAVE_POWER_AND_THE",
      "description": "Sumner’s appeal for cooperation across party lines and the accompanying account explain the break with the presidential nominees.",
      "profiles": [
        "Free Soil Party of Massachusetts"
      ]
    },
    {
      "id": "LOCAL_MA_FS_HOAR",
      "title": "Autobiography of Seventy Years, the call to Worcester",
      "publisher": "George F. Hoar · Project Gutenberg",
      "kind": "Political memoir",
      "url": "https://www.gutenberg.org/cache/epub/19548/pg19548.html#id00171",
      "description": "Hoar describes Samuel Hoar’s chairmanship and the choice of delegates to the Buffalo convention.",
      "profiles": [
        "Free Soil Party of Massachusetts"
      ]
    },
    {
      "id": "LOCAL_MA_FS_ADAMS",
      "title": "C. F. Adams, Warren, Library of Congress item 2013651550",
      "publisher": "George Kendall Warren · Library of Congress via Wikimedia Commons",
      "kind": "Portrait photograph",
      "url": "https://commons.wikimedia.org/wiki/File:C._F._Adams_-_Warren._LCCN2013651550_(cropped_closein_3x4).jpg",
      "description": "A later portrait of the Massachusetts politician who chaired the 1848 Buffalo convention and joined the ticket.",
      "profiles": [
        "Free Soil Party of Massachusetts"
      ]
    },
    {
      "id": "LOCAL_MA_FS_ADDRESS",
      "title": "The Free-Soil Party Explained and Vindicated, September 12, 1849",
      "publisher": "Massachusetts Free Soil convention · Charles Sumner, Complete Works, vol. III",
      "kind": "Party address",
      "url": "https://www.gutenberg.org/files/45637/old/45637-h/45637-h.htm#THE_FREE-SOIL_PARTY_EXPLAINED_AND",
      "description": "Records the county committee and the Worcester convention’s adoption of a statement distinguishing its central antislavery demands from other reforms.",
      "profiles": [
        "Free Soil Party of Massachusetts"
      ]
    },
    {
      "id": "LOCAL_MA_FS_HALL",
      "title": "Our Immediate Antislavery Duties, Boston, November 6, 1850",
      "publisher": "Charles Sumner · Complete Works, vol. III, Project Gutenberg",
      "kind": "Campaign speech",
      "url": "https://www.gutenberg.org/files/45637/old/45637-h/45637-h.htm#OUR_IMMEDIATE_ANTISLAVERY_DUTIES",
      "description": "The Faneuil Hall text records demands for repeal of the Fugitive Slave Act and congressional action in the District of Columbia and the territories.",
      "profiles": [
        "Free Soil Party of Massachusetts"
      ]
    },
    {
      "id": "LOCAL_MA_FS_WATER",
      "title": "Faneuil Hall, from the water",
      "publisher": "Boston Public Library · Digital Public Library of America via Wikimedia Commons",
      "kind": "Engraving",
      "url": "https://commons.wikimedia.org/wiki/File%3AFaneuil_Hall%2C_from_the_water_-_DPLA_-_a0cad3000cb974369af4814cd2ced194.jpg",
      "description": "The catalog credits E. Prentis and A. L. Dick and identifies a view after William Henry Bartlett. The harbor view provides setting for the meeting.",
      "profiles": [
        "Free Soil Party of Massachusetts"
      ]
    },
    {
      "id": "LOCAL_MA_FS_MEMOIR",
      "title": "Reminiscences of Sixty Years in Public Affairs, vol. I, the coalition",
      "publisher": "George S. Boutwell · Project Gutenberg",
      "kind": "Participant memoir",
      "url": "https://www.gutenberg.org/cache/epub/19828/pg19828.html#id00327",
      "description": "The Democratic candidate describes the 1849 and 1850 contests and which party chose each official. His recollection distinguishes local election agreements from legislative decisions.",
      "profiles": [
        "Free Soil Party of Massachusetts"
      ]
    },
    {
      "id": "LOCAL_MA_FS_GOV",
      "title": "George Sewall Boutwell, governor of Massachusetts",
      "publisher": "National Governors Association",
      "kind": "Biographical reference",
      "url": "https://www.nga.org/governor/george-sewall-boutwell/",
      "description": "Provides the dates of Boutwell’s two terms and background on his later Republican career. His memoir identifies his affiliation in the coalition.",
      "profiles": [
        "Free Soil Party of Massachusetts"
      ]
    },
    {
      "id": "LOCAL_MA_FS_PLATE",
      "title": "George Sewall Boutwell, about 1851",
      "publisher": "Southworth & Hawes · restored by Beao, Wikimedia Commons",
      "kind": "Restored photograph",
      "url": "https://commons.wikimedia.org/wiki/File:George_Sewall_Boutwell_by_Southworth_&_Hawes,_c1851_restored.png",
      "description": "This version of the portrait credits the original Boston studio and identifies the digital restoration.",
      "profiles": [
        "Free Soil Party of Massachusetts"
      ]
    },
    {
      "id": "LOCAL_MA_FS_BALLOT",
      "title": "Acceptance of the Office of Senator of the United States, May 14, 1851",
      "publisher": "Charles Sumner · Complete Works, vol. III, Project Gutenberg",
      "kind": "Letter and election account",
      "url": "https://www.gutenberg.org/files/45637/old/45637-h/45637-h.htm#ACCEPTANCE_OF_THE_OFFICE_OF_SENATOR_OF_THE_UNITED_STATES",
      "description": "The account preceding Sumner’s letter gives the final ballot and the envelope rule. His letter gives the dates when each chamber elected him.",
      "profiles": [
        "Free Soil Party of Massachusetts"
      ]
    },
    {
      "id": "LOCAL_MA_FS_JULY",
      "title": "Union against the Sectionalism of Slavery, July 6, 1852",
      "publisher": "Charles Sumner · Complete Works, vol. III, Project Gutenberg",
      "kind": "Convention letter",
      "url": "https://www.gutenberg.org/files/45637/old/45637-h/45637-h.htm#UNION_AGAINST_THE_SECTIONALISM_OF_SLAVERY",
      "description": "The editorial introduction lists Stephen C. Phillips as president of the Worcester convention that received Sumner’s letter.",
      "profiles": [
        "Free Soil Party of Massachusetts"
      ]
    },
    {
      "id": "LOCAL_MA_FS_PHOTO",
      "title": "Charles Sumner, glass negative cwpbh.00477",
      "publisher": "Brady-Handy Photograph Collection · Library of Congress via Wikimedia Commons",
      "kind": "Photographic portrait",
      "url": "https://commons.wikimedia.org/wiki/File:Charles_Sumner_Brady-Handy.jpg",
      "description": "A later view of the Massachusetts senator, cataloged between 1860 and 1875.",
      "profiles": [
        "Free Soil Party of Massachusetts"
      ]
    },
    {
      "id": "LOCAL_OH_FS_TRUE",
      "title": "Daily True Democrat, Cleveland",
      "publisher": "Case Western Reserve University · Encyclopedia of Cleveland History",
      "kind": "Newspaper history",
      "url": "https://case.edu/ech/articles/d/daily-true-democrat",
      "description": "Traces the paper from its beginnings among antislavery Whigs to its support for Van Buren and later work as Cleveland’s official paper.",
      "profiles": [
        "Free Soil Party of Ohio"
      ]
    },
    {
      "id": "LOCAL_OH_FS_BOLTON",
      "title": "Thomas Bolton",
      "publisher": "Case Western Reserve University · Encyclopedia of Cleveland History",
      "kind": "Biographical reference",
      "url": "https://case.edu/ech/articles/b/bolton-thomas",
      "description": "Records Bolton’s departure from the Democrats, his Free Soil activity and his later role in Republican organizing.",
      "profiles": [
        "Free Soil Party of Ohio"
      ]
    },
    {
      "id": "LOCAL_OH_FS_CITY",
      "title": "Cleveland, 1853, seen from Ohio City",
      "publisher": "John William Hill · Cleveland Public Library via DPLA and Wikimedia Commons",
      "kind": "City view",
      "url": "https://commons.wikimedia.org/wiki/File%3ACleveland%2C_1853_-_DPLA_-_2b1e8d8d2e48334e8a6e02a36fa36987.jpg",
      "description": "A view across the Cuyahoga toward the commercial center of Cleveland, showing the river and the developing street grid.",
      "profiles": [
        "Free Soil Party of Ohio"
      ]
    },
    {
      "id": "LOCAL_OH_FS_LETTER",
      "title": "Salmon P. Chase to Norton Strange Townshend, January 23, 1849",
      "publisher": "William L. Clements Library · University of Michigan",
      "kind": "Political correspondence",
      "url": "https://clements.umich.edu/exhibit/townshend/salmon-chase/chase-letter-1849-01-23/",
      "description": "Chase discusses the contested Hamilton County seats, the limits of working with Taylor supporters and his own prospects for the Senate.",
      "profiles": [
        "Free Soil Party of Ohio"
      ]
    },
    {
      "id": "LOCAL_OH_FS_TOWN",
      "title": "Norton Strange Townshend of Ohio",
      "publisher": "Office of the Historian · U.S. House of Representatives",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/People/Listing/T/TOWNSHEND%2C-Norton-Strange-%28T000338%29/",
      "description": "Documents Townshend’s medical career, service in the Ohio House in 1848 and 1849 and subsequent election to Congress as a Democrat.",
      "profiles": [
        "Free Soil Party of Ohio"
      ]
    },
    {
      "id": "LOCAL_OH_FS_PORTRAIT",
      "title": "Norton Strange Townshend, portrait",
      "publisher": "William L. Clements Library · University of Michigan via Wikimedia Commons",
      "kind": "Historical portrait",
      "url": "https://commons.wikimedia.org/wiki/File:Norton_Strange_Townshend.jpg",
      "description": "The file traces the likeness to the Clements Library exhibit. The maker and precise date are unknown.",
      "profiles": [
        "Free Soil Party of Ohio"
      ]
    },
    {
      "id": "LOCAL_OH_FS_REPEAL",
      "title": "The Color Line in Ohio, chapter III, pp. 38–40",
      "publisher": "Frank U. Quillin · University of Michigan dissertation, 1913, via Wikimedia Commons",
      "kind": "Legislative history",
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/5c/The_color_line_in_Ohio%3B_a_history_of_race_prejudice_in_a_typical_northern_state_%28IA_colorlineohio00quilrich%29.pdf#page=56",
      "description": "Reconstructs the proposals to Whigs and Democrats and identifies the officials at stake. The historical account uses variant spellings of Townshend’s name.",
      "profiles": [
        "Free Soil Party of Ohio"
      ]
    },
    {
      "id": "LOCAL_OH_FS_LAW",
      "title": "The Color Line in Ohio, chapter III, pp. 36–37",
      "publisher": "Frank U. Quillin · University of Michigan dissertation, 1913, via Wikimedia Commons",
      "kind": "Statutory history",
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/5c/The_color_line_in_Ohio%3B_a_history_of_race_prejudice_in_a_typical_northern_state_%28IA_colorlineohio00quilrich%29.pdf#page=54",
      "description": "Quotes the repeal provisions and identifies the civil rights that the changes still left out of reach.",
      "profiles": [
        "Free Soil Party of Ohio"
      ]
    },
    {
      "id": "LOCAL_OH_FS_BLACK",
      "title": "Black Laws in Ohio and Cleveland",
      "publisher": "Case Western Reserve University · Encyclopedia of Cleveland History",
      "kind": "Legal history",
      "url": "https://case.edu/ech/articles/b/black-laws",
      "description": "Explains the bond and registration rules and the role of local petition campaigns in seeking repeal.",
      "profiles": [
        "Free Soil Party of Ohio"
      ]
    },
    {
      "id": "LOCAL_OH_FS_CHASE",
      "title": "Salmon P. Chase, about 1850–55",
      "publisher": "Jesse Harrison Whitehurst · Chicago History Museum image via Wikimedia Commons",
      "kind": "Portrait photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Salmon_Portland_Chase_circa_1850-1855.jpg",
      "description": "A photographic portrait from the period of Chase’s first term in the Senate.",
      "profiles": [
        "Free Soil Party of Ohio"
      ]
    },
    {
      "id": "LOCAL_OH_FS_WADE",
      "title": "Edward Wade of Cleveland",
      "publisher": "Case Western Reserve University · Encyclopedia of Cleveland History",
      "kind": "Biographical reference",
      "url": "https://case.edu/ech/articles/w/wade-edward",
      "description": "Follows Wade from the county antislavery society and Liberty organizing into the House of Representatives.",
      "profiles": [
        "Free Soil Party of Ohio"
      ]
    },
    {
      "id": "LOCAL_OH_FS_PRINT",
      "title": "Edward Wade, Representative from Ohio, 35th Congress, 1859",
      "publisher": "Julian Vannerson · Library of Congress via Wikimedia Commons",
      "kind": "Salted paper photograph",
      "url": "https://commons.wikimedia.org/wiki/File%3AEdward_Wade%2C_Representative_from_Ohio%2C_Thirty-fifth_Congress%2C_half-length_portrait_LCCN2010649350.jpg",
      "description": "The Library of Congress catalogs this album portrait as item 2010649350. It shows Wade during a later Congress.",
      "profiles": [
        "Free Soil Party of Ohio"
      ]
    },
    {
      "id": "LOCAL_WI_FS_COUNTY",
      "title": "Milwaukee County Free Soil convention, September 23, 1848, p. 152",
      "publisher": "James S. Buck · Milwaukee under the Charter, vol. III, 1884",
      "kind": "Reprinted proceedings",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/32/Pioneer_history_of_Milwaukee_%28IA_cu31924070693951%29.pdf#page=166",
      "description": "The minutes name a chair, a secretary, the delegates and a five-member county committee. They direct delegates to arrange substitutes if necessary.",
      "profiles": [
        "Free Soil Party of Wisconsin"
      ]
    },
    {
      "id": "LOCAL_WI_FS_SLATE",
      "title": "Milwaukee County nominations and November returns, p. 153",
      "publisher": "James S. Buck · Milwaukee under the Charter, vol. III, 1884",
      "kind": "Election record",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/32/Pioneer_history_of_Milwaukee_%28IA_cu31924070693951%29.pdf#page=167",
      "description": "The closing minutes and accompanying lists distinguish the county candidates from the officeholders elected in November.",
      "profiles": [
        "Free Soil Party of Wisconsin"
      ]
    },
    {
      "id": "LOCAL_WI_FS_COUNTYMAP",
      "title": "Map of the County of Milwaukee, Wisconsin, 1858",
      "publisher": "Henry Francis Walling · Library of Congress via Wikimedia Commons",
      "kind": "County map",
      "url": "https://commons.wikimedia.org/wiki/File%3AMap_of_the_county_of_Milwaukee%2C_Wisconsin_LOC_2012593643.jpg",
      "description": "The county and its urban center appear side by side on this later map, Library of Congress item 2012593643.",
      "profiles": [
        "Free Soil Party of Wisconsin"
      ]
    },
    {
      "id": "LOCAL_WI_FS_HOUSE",
      "title": "Charles Durkee of Wisconsin",
      "publisher": "Office of the Historian · U.S. House of Representatives",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/People/Detail/12539",
      "description": "Traces Durkee’s work at Southport, his two Free Soil terms and his subsequent election to the Senate as a Republican.",
      "profiles": [
        "Free Soil Party of Wisconsin"
      ]
    },
    {
      "id": "LOCAL_WI_FS_DISTRICT",
      "title": "Wisconsin Blue Book, 2019–2020, historical lists, p. 510",
      "publisher": "Wisconsin Legislative Reference Bureau · Wisconsin Digital Archives",
      "kind": "Congressional roster",
      "url": "https://www.wistatedocuments.org/digital/api/collection/p267601coll4/id/25123/download#page=36",
      "description": "The entry for Durkee gives his affiliation, district, dates of service and home city.",
      "profiles": [
        "Free Soil Party of Wisconsin"
      ]
    },
    {
      "id": "LOCAL_WI_FS_DURKEE",
      "title": "Charles Durkee, congressional portrait, cwpbh.02096",
      "publisher": "Library of Congress · via Wikimedia Commons",
      "kind": "Portrait photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Charles_Durkee.jpg",
      "description": "The cataloged portrait shows the representative and senator from Wisconsin. The file gives no individual photographer or exact sitting date.",
      "profiles": [
        "Free Soil Party of Wisconsin"
      ]
    },
    {
      "id": "LOCAL_WI_FS_NEWS",
      "title": "Southport Telegraph, October 26, 1849, front page",
      "publisher": "Southport Telegraph · Library of Congress, Chronicling America",
      "kind": "Campaign address",
      "url": "https://tile.loc.gov/storage-services/service/ndnp/whi/batch_whi_dynamite_ver01/data/sn85040303/00514151337/1849102601/0485.pdf#page=1",
      "description": "A communication to Wisconsin voters presents Warren Chase and Edward D. Holton and defends the choices made in the state campaign.",
      "profiles": [
        "Free Soil Party of Wisconsin"
      ]
    },
    {
      "id": "LOCAL_WI_FS_HISTORY",
      "title": "The History of Waukesha County, political conventions of 1849",
      "publisher": "Western Historical Company · transcription hosted by LDS Genealogy",
      "kind": "County history",
      "url": "https://ldsgenealogy.com/WI/books/The-History-of-Waukesha-County-Wisconsin-Containing-an-account-of-its-settlement-growth-development-and-resources-an-extensive-and-minute-sketch-of-its-cities-towns-and-villages-etc-part-94.htm",
      "description": "Recounts contention over nominations and the use of the Free Democratic name as well as Free Soil.",
      "profiles": [
        "Free Soil Party of Wisconsin"
      ]
    },
    {
      "id": "LOCAL_WI_FS_RETURNS",
      "title": "Wisconsin Blue Book, 2019–2020, gubernatorial results, p. 476",
      "publisher": "Wisconsin Legislative Reference Bureau · Wisconsin Digital Archives",
      "kind": "Election returns",
      "url": "https://www.wistatedocuments.org/digital/api/collection/p267601coll4/id/25123/download#page=2",
      "description": "Gives the totals for Nelson Dewey, Alexander Collins and Warren Chase and uses the independent code for Chase.",
      "profiles": [
        "Free Soil Party of Wisconsin"
      ]
    },
    {
      "id": "LOCAL_WI_FS_STATE",
      "title": "A New Map of the State of Wisconsin, 1852",
      "publisher": "Thomas, Cowperthwait & Co. · Library of Congress via Wikimedia Commons",
      "kind": "State map",
      "url": "https://commons.wikimedia.org/wiki/File%3AA_new_map_of_the_state_of_Wisconsin._LOC_2012593317.jpg",
      "description": "The printed map, item 2012593317, shows the southeastern counties and lakeshore communities where Free Soil papers circulated.",
      "profiles": [
        "Free Soil Party of Wisconsin"
      ]
    },
    {
      "id": "LOCAL_WI_FS_EDITORS",
      "title": "The Wisconsin Press and Slavery, pp. 425–426",
      "publisher": "Kate Everest Levi · Wisconsin Magazine of History, July 1926",
      "kind": "Newspaper history",
      "url": "https://upload.wikimedia.org/wikipedia/commons/6/60/The_Wisconsin_Magazine_of_History%2C_Volume_9%2C_Number_4.pdf#page=59",
      "description": "Identifies Sherman Booth’s role at Buffalo and the Wisconsin newspapers that supported the Free Soil platform.",
      "profiles": [
        "Free Soil Party of Wisconsin"
      ]
    },
    {
      "id": "LOCAL_WI_FS_TITLES",
      "title": "Guide to Wisconsin Newspapers, Wisconsin Free Democrat entry",
      "publisher": "Wisconsin Historical Society · newspaper collections",
      "kind": "Newspaper catalog",
      "url": "https://cdn.wisconsinhistory.org/cdm/Guide%20to%20Wisconsin%20Newspapers%20May2025%201.pdf#page=209",
      "description": "Traces the weekly through its American Freeman and Wisconsin Freeman titles, including the changes in 1848.",
      "profiles": [
        "Free Soil Party of Wisconsin"
      ]
    },
    {
      "id": "LOCAL_WI_FS_BOOTH",
      "title": "Sherman Booth, portrait",
      "publisher": "Wisconsin Historical Society · via Wikimedia Commons",
      "kind": "Historical portrait",
      "url": "https://commons.wikimedia.org/wiki/File:Sherman_Booth.png",
      "description": "A likeness of the newspaper editor. The file gives a date before 1904 and identifies no photographer.",
      "profiles": [
        "Free Soil Party of Wisconsin"
      ]
    },
    {
      "id": "LOCAL_WI_FS_GLOVER",
      "title": "Joshua Glover",
      "publisher": "Encyclopedia of Milwaukee · University of Wisconsin–Milwaukee",
      "kind": "Local history",
      "url": "https://emke.uwm.edu/entry/joshua-glover/",
      "description": "Follows Glover from the Racine area to the county jail, the rescue in Milwaukee, his escape to Canada and the case against Booth.",
      "profiles": [
        "Free Soil Party of Wisconsin"
      ]
    },
    {
      "id": "LOCAL_WI_FS_RIPON",
      "title": "The Antislavery Movement in Milwaukee and Vicinity, 1842–1860, pp. 41–42",
      "publisher": "William James Maher · Marquette University, 1954",
      "kind": "Historical study",
      "url": "https://www.marquette.edu/library/theses/already_uploaded_to_IR/maher_w_1954.pdf#page=44",
      "description": "Describes cross-party organizing at Ripon and Milwaukee editors’ opposition to the Kansas–Nebraska bill.",
      "profiles": [
        "Free Soil Party of Wisconsin"
      ]
    },
    {
      "id": "LOCAL_WI_FS_CITY",
      "title": "Milwaukee, Wisconsin, lakeshore panorama, 1854",
      "publisher": "George J. Robertson and David William Moody · Library of Congress via Wikimedia Commons",
      "kind": "Lithograph",
      "url": "https://commons.wikimedia.org/wiki/File%3AMilwaukee_1858.jpg",
      "description": "The catalog dates the print to 1854 despite the later year in the file name. Library of Congress map identifier g4124m.pm010443.",
      "profiles": [
        "Free Soil Party of Wisconsin"
      ]
    },
    {
      "id": "LOCAL_MA_HAV_STRIKE",
      "title": "The People’s City, Haverhill’s Socialist Experiment",
      "publisher": "Eleanor Martinez-Proctor · Historic New England",
      "kind": "Local history",
      "url": "https://www.historicnewengland.org/the-peoples-city-haverhills-socialist-experiment/",
      "description": "Traces the 1895 strike, Carey’s work in the shoe trade and the city’s labor press. Includes a contemporary illustration of the march.",
      "profiles": [
        "Social Democratic Party of Haverhill"
      ]
    },
    {
      "id": "LOCAL_MA_HAV_SHOES",
      "title": "Shoe Factory District, Haverhill, Massachusetts",
      "publisher": "Unidentified postcard maker · Wikimedia Commons",
      "kind": "Postcard",
      "url": "https://commons.wikimedia.org/wiki/File%3AShoe_Factory_District%2C_Haverhill_-_postcard.jpg",
      "description": "A later view of the manufacturing district. The catalog dates the card to about 1915–1930, after Chase’s administration.",
      "profiles": [
        "Social Democratic Party of Haverhill"
      ]
    },
    {
      "id": "LOCAL_MA_HAV_SPLIT",
      "title": "The Socialist Movement in Haverhill, pp. 36–38",
      "publisher": "Henry F. Bedford · Essex Institute Historical Collections 99, January 1963",
      "kind": "Historical study",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/bb/Essex_Institute_historical_collections_%28IA_essexinstitutehi99esse%29.pdf#page=48",
      "description": "Follows the 1897 council election, the dispute with the Socialist Labor Party and the local shift to political action with Debs.",
      "profiles": [
        "Social Democratic Party of Haverhill"
      ]
    },
    {
      "id": "LOCAL_MA_HAV_LETTER",
      "title": "To Members of the Social Democracy of America, June 16, 1898",
      "publisher": "Social Democratic Party of America · Marxists Internet Archive",
      "kind": "Party circular",
      "url": "https://www.marxists.org/archive/debs/works/1898/X-980616-sdpa-tomembersofthesda.pdf",
      "description": "The breakaway group explains why it favored political action over establishing a cooperative colony. Read as one side of the dispute.",
      "profiles": [
        "Social Democratic Party of Haverhill"
      ]
    },
    {
      "id": "LOCAL_MA_HAV_COUNCIL",
      "title": "The Socialist Movement in Haverhill, pp. 39–44",
      "publisher": "Henry F. Bedford · Essex Institute Historical Collections 99, January 1963",
      "kind": "Historical study",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/bb/Essex_Institute_historical_collections_%28IA_essexinstitutehi99esse%29.pdf#page=51",
      "description": "Compares the platforms, the street railway dispute, the two elections and the limits on the mayor’s powers. Page 44 distinguishes measures adopted from proposals blocked.",
      "profiles": [
        "Social Democratic Party of Haverhill"
      ]
    },
    {
      "id": "LOCAL_MA_HAV_WIN",
      "title": "The Social Democrats report the Haverhill victory, December 10, 1898",
      "publisher": "Social Democratic Herald · Marxists Internet Archive",
      "kind": "Party newspaper",
      "url": "https://www.marxists.org/history/usa/pubs/social-democratic-herald-us/981210-socdemherald-v01n23.pdf#page=1",
      "description": "The party presented its city and state victories to delegates of the American Federation of Labor. Compare the claim of control with the actual seats won.",
      "profiles": [
        "Social Democratic Party of Haverhill"
      ]
    },
    {
      "id": "LOCAL_MA_HAV_PORTRAIT",
      "title": "John C. Chase, January 1903",
      "publisher": "The Comrade · scan by Tim Davenport",
      "kind": "Magazine portrait",
      "url": "https://en.wikipedia.org/wiki/File:Chase-john-c-1903.jpg",
      "description": "A portrait published in New York after Chase’s two mayoral terms. The record identifies the publication and digitizer.",
      "profiles": [
        "Social Democratic Party of Haverhill"
      ]
    },
    {
      "id": "LOCAL_MA_HAV_SPEECH",
      "title": "John C. Chase inaugurated at Haverhill, January 6, 1899, p. 2",
      "publisher": "Dayton Herald · University of Oregon Libraries",
      "kind": "Newspaper report",
      "url": "https://oregonnews.uoregon.edu/lccn/2024240272/1899-01-06/ed-1/seq-2.pdf#page=1",
      "description": "An Oregon paper reprinted passages from the new mayor’s address, including his view of how a city could apply socialist principles.",
      "profiles": [
        "Social Democratic Party of Haverhill"
      ]
    },
    {
      "id": "LOCAL_MA_HAV_RETURN",
      "title": "Haverhill reelects Chase, December 9, 1899",
      "publisher": "Social Democratic Herald · Marxists Internet Archive",
      "kind": "Party newspaper",
      "url": "https://www.marxists.org/history/usa/pubs/social-democratic-herald-us/991209-socdemherald-v02n25w075.pdf#page=1",
      "description": "The front page announces a second term and describes the balance of power on a joint vote.",
      "profiles": [
        "Social Democratic Party of Haverhill"
      ]
    },
    {
      "id": "LOCAL_MA_HAV_HALL",
      "title": "City Hall, Haverhill, Massachusetts, about 1910",
      "publisher": "Unidentified postcard maker · Wikimedia Commons",
      "kind": "Postcard",
      "url": "https://commons.wikimedia.org/wiki/File%3ACity_hall_Haverhill_Massachusetts_postcard.jpg",
      "description": "An exterior view of the city government’s meeting place from the decade after the Social Democratic victories.",
      "profiles": [
        "Social Democratic Party of Haverhill"
      ]
    },
    {
      "id": "LOCAL_MA_HAV_LOSS",
      "title": "The Massachusetts Elections, December 15, 1900, p. 2",
      "publisher": "Social Democratic Herald · Marxists Internet Archive",
      "kind": "Party newspaper",
      "url": "https://www.marxists.org/history/usa/pubs/social-democratic-herald-us/001215-socdemherald-v03n26w128.pdf#page=2",
      "description": "The editorial compares the 1899 and 1900 returns and counts the two remaining councilmen. Its authors were participants in a party dispute.",
      "profiles": [
        "Social Democratic Party of Haverhill"
      ]
    },
    {
      "id": "LOCAL_MA_HAV_AFTER",
      "title": "The Socialist Movement in Haverhill, pp. 46–47",
      "publisher": "Henry F. Bedford · Essex Institute Historical Collections 99, January 1963",
      "kind": "Historical study",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/bb/Essex_Institute_historical_collections_%28IA_essexinstitutehi99esse%29.pdf#page=58",
      "description": "Identifies Isaac Poor, the withdrawal of the Democratic candidate and the different fortunes of Chase and Debs in Haverhill.",
      "profiles": [
        "Social Democratic Party of Haverhill"
      ]
    },
    {
      "id": "LOCAL_MA_HAV_AD",
      "title": "John C. Chase’s newsstand advertisement, May 11, 1901, p. 4",
      "publisher": "Haverhill Social Democrat · digital copy by Tim Davenport",
      "kind": "Newspaper advertisement",
      "url": "https://en.wikipedia.org/wiki/File:Chase-ad-010511.jpg",
      "description": "A notice for papers and magazines at 38 Locust Street places the former mayor in the local trade in print.",
      "profiles": [
        "Social Democratic Party of Haverhill"
      ]
    },
    {
      "id": "LOCAL_MN_MPLS_ORGANIZE",
      "title": "Minneapolis and the Pragmatic Socialism of Thomas Van Lear, pp. 4–5",
      "publisher": "David Paul Nord · Minnesota History 45, Minnesota Historical Society",
      "kind": "Historical study",
      "url": "https://storage.googleapis.com/mnhs-org-support/mn_history_articles/45/v45i01p002-010.pdf#page=4",
      "description": "Names the first Socialist aldermen and explains how the nonpartisan primary and petition campaigns affected local party competition.",
      "profiles": [
        "Socialist Party of Minneapolis"
      ]
    },
    {
      "id": "LOCAL_MN_MPLS_PRESS",
      "title": "The New Times, a Frustrated Voice of Socialism, 1910–1919",
      "publisher": "John E. Haynes · Minnesota History 52, Minnesota Historical Society",
      "kind": "Press history",
      "url": "https://storage.googleapis.com/mnhs-org-support/mn_history_articles/52/v52i05p183-194.pdf",
      "description": "Identifies the Georgian editors and distinguishes their local allies from competing groups in the state party. See especially pp. 183–186.",
      "profiles": [
        "Socialist Party of Minneapolis"
      ]
    },
    {
      "id": "LOCAL_MN_MPLS_PORTRAIT",
      "title": "Thomas Van Lear in 1917",
      "publisher": "Bain · Library of Congress via Wikimedia Commons",
      "kind": "Photograph",
      "url": "https://commons.wikimedia.org/wiki/File%3AThomas_Van_Lear_in_1917.jpg",
      "description": "A portrait dated to Van Lear’s first year as mayor. The file record credits Bain and identifies the Library of Congress as the source.",
      "profiles": [
        "Socialist Party of Minneapolis"
      ]
    },
    {
      "id": "LOCAL_MN_MPLS_PROFILE",
      "title": "Van Lear, Thomas, 1869–1931",
      "publisher": "Christian Bjornson · MNopedia, Minnesota Historical Society",
      "kind": "Biography",
      "url": "https://www.mnhs.org/mnopedia/search/index/person/van-lear-thomas-1869-1931",
      "description": "Places the machinist’s campaigns, appointments and disputes with the council in sequence. Includes pointers to manuscripts and labor newspapers.",
      "profiles": [
        "Socialist Party of Minneapolis"
      ]
    },
    {
      "id": "LOCAL_MN_MPLS_VALUATION",
      "title": "Minneapolis and the Pragmatic Socialism of Thomas Van Lear, p. 8",
      "publisher": "David Paul Nord · Minnesota History 45, Minnesota Historical Society",
      "kind": "Historical study",
      "url": "https://storage.googleapis.com/mnhs-org-support/mn_history_articles/45/v45i01p002-010.pdf#page=8",
      "description": "Explains why the railway sought an extension before 1923 and describes the conflict over the appraisal.",
      "profiles": [
        "Socialist Party of Minneapolis"
      ]
    },
    {
      "id": "LOCAL_MN_MPLS_MAYOR",
      "title": "Thomas Van Lear, City Hall’s Working-Class Champion, pp. 225–227",
      "publisher": "Iric Nathanson · Minnesota History 64, Summer 2015",
      "kind": "Historical study",
      "url": "https://storage.googleapis.com/mnhs-org-support/mn_history_articles/64/v64i06p224-233.pdf#page=2",
      "description": "Follows the machinists’ strike, the vote against Langum, the balance in the council and the mayor’s account of the franchise.",
      "profiles": [
        "Socialist Party of Minneapolis"
      ]
    },
    {
      "id": "LOCAL_MN_MPLS_DOUBLE",
      "title": "Two Smashing Victories!, November 18, 1916, front page",
      "publisher": "The American Socialist, Chicago · Marxists Internet Archive",
      "kind": "Party newspaper",
      "url": "https://www.marxists.org/history/usa/pubs/american-socialist/v3n19-nov-18-1916-TAS.pdf#page=1",
      "description": "Paired portraits of Meyer London and Thomas Van Lear show how the national weekly presented two different offices as part of one election story.",
      "profiles": [
        "Socialist Party of Minneapolis"
      ]
    },
    {
      "id": "LOCAL_MN_MPLS_HALL",
      "title": "Minneapolis City Hall and Hennepin County Courthouse, about 1900",
      "publisher": "Sweet Photos, Minneapolis · Historic American Buildings Survey via Wikimedia Commons",
      "kind": "Photograph",
      "url": "https://commons.wikimedia.org/wiki/File%3AMinneapolis_City_Hall_circa_1900.jpg",
      "description": "An early exterior view of the shared building where Van Lear took the oath in 1917.",
      "profiles": [
        "Socialist Party of Minneapolis"
      ]
    },
    {
      "id": "LOCAL_MN_MPLS_STRIKE",
      "title": "Twin Cities Streetcar Strike, 1917",
      "publisher": "Linda A. Cameron · MNopedia, Minnesota Historical Society",
      "kind": "Labor history",
      "url": "https://www.mnhs.org/mnopedia/search/index/event/twin-cities-streetcar-strike-1917",
      "description": "Reconstructs the dismissals, walkout, dispute over union buttons and state intervention, with a chronology and contemporary pictures.",
      "profiles": [
        "Socialist Party of Minneapolis"
      ]
    },
    {
      "id": "LOCAL_MN_MPLS_STREET",
      "title": "Street Railway Company strike, 1917",
      "publisher": "Minnesota Historical Society · Wikimedia Commons",
      "kind": "Photograph",
      "url": "https://commons.wikimedia.org/wiki/File%3A1917_Street_Railway_Company_strike.jpg",
      "description": "The archive identifies the strike but leaves open whether the pedestrians are workers walking off the job.",
      "profiles": [
        "Socialist Party of Minneapolis"
      ]
    },
    {
      "id": "LOCAL_MN_MPLS_SPEECH",
      "title": "Socialists Cheer Van Lear, July 21, 1917",
      "publisher": "The Labor World, Duluth · Marxists Internet Archive",
      "kind": "Convention coverage",
      "url": "https://www.marxists.org/history/usa/parties/spusa/1917/0718-laborworld-redsboltmnconv.pdf#page=3",
      "description": "The newspaper’s report of the state labor convention records Van Lear’s July 17 remarks on civil government in wartime.",
      "profiles": [
        "Socialist Party of Minneapolis"
      ]
    },
    {
      "id": "LOCAL_MN_MPLS_VETO",
      "title": "Thomas Van Lear, City Hall’s Working-Class Champion, pp. 230–232",
      "publisher": "Iric Nathanson · Minnesota History 64, Summer 2015",
      "kind": "Historical study",
      "url": "https://storage.googleapis.com/mnhs-org-support/mn_history_articles/64/v64i06p224-233.pdf#page=7",
      "description": "Documents the veto, the override, the loyalty issue and the close election against Meyers.",
      "profiles": [
        "Socialist Party of Minneapolis"
      ]
    },
    {
      "id": "LOCAL_MN_MPLS_ALLIANCE",
      "title": "Mayor Van Lear Joins American Labor Alliance, July 6, 1918",
      "publisher": "The Labor World, Duluth · Marxists Internet Archive",
      "kind": "Newspaper report",
      "url": "https://www.marxists.org/history/usa/parties/spusa/1918/0704-laborworld-vanlearjoinsala.pdf",
      "description": "An alliance official describes Van Lear’s appearance with Samuel Gompers. The account reflects the organization’s recruitment campaign.",
      "profiles": [
        "Socialist Party of Minneapolis"
      ]
    },
    {
      "id": "LOCAL_MN_MPLS_WARD",
      "title": "Minnesota Socialists Expel Van Lear for War Stand, July 9, 1919, p. 6",
      "publisher": "New York Call · transcription edited by Tim Davenport, Marxists Internet Archive",
      "kind": "Party newspaper",
      "url": "https://www.marxists.org/history/usa/parties/spusa/1919/0708-nycall-vanlearexpelled.pdf",
      "description": "Reports the statewide referendum, its approximate vote and the dispute over which party body could hear charges.",
      "profiles": [
        "Socialist Party of Minneapolis"
      ]
    },
    {
      "id": "LOCAL_CA_LA_SP_ROOTS",
      "title": "Red Flags Over Los Angeles, Part I, Socialism and the Election of 1911",
      "publisher": "D. J. Waldie · PBS SoCal, Lost LA",
      "kind": "Local history",
      "url": "https://www.pbssocal.org/shows/lost-la/red-flags-over-los-angeles-part-i-socialism-and-the-election-of-1911",
      "description": "Traces the 1902 ticket, disputes over cooperation with organized labor and the arrests of street speakers in 1908.",
      "profiles": [
        "Socialist Party of Los Angeles"
      ]
    },
    {
      "id": "LOCAL_CA_LA_SP_TICKET",
      "title": "Eugene V. Debs and Job Harriman, 1900 ticket",
      "publisher": "San Francisco Call · Wikimedia Commons",
      "kind": "Campaign illustration",
      "url": "https://commons.wikimedia.org/wiki/File:Debs%E2%80%93Harriman_1900_ticket.jpeg",
      "description": "Paired portraits from the presidential campaign identify Harriman before his Los Angeles mayoral bids.",
      "profiles": [
        "Socialist Party of Los Angeles"
      ]
    },
    {
      "id": "LOCAL_CA_LA_SP_MAY",
      "title": "Los Angeles Socialists nominate a city ticket, May 22, 1911, p. 1",
      "publisher": "Chicago Daily Socialist · Marxists Internet Archive",
      "kind": "Party newspaper",
      "url": "https://www.marxists.org/history/usa/pubs/chicago-daily-socialist/1911/110522-chicagodailysocialist-v05n177.pdf#page=1",
      "description": "Reports the Socialists’ choice of Harriman and identifies his role in the McNamara case months before the primary.",
      "profiles": [
        "Socialist Party of Los Angeles"
      ]
    },
    {
      "id": "LOCAL_CA_LA_SP_SLATE",
      "title": "The Socialist Municipal Campaign in Los Angeles, 1911, pp. 31–32",
      "publisher": "Daniel J. Johnson · Labor History 41, 2000, via Friedrich Ebert Foundation",
      "kind": "Historical study",
      "url": "https://library.fes.de/libalt/journals/swetsfulltext/7242322.pdf#page=7",
      "description": "Names the nine council candidates, identifies their occupations and affiliations, and examines the aqueduct controversy.",
      "profiles": [
        "Socialist Party of Los Angeles"
      ]
    },
    {
      "id": "LOCAL_CA_LA_SP_PAPER",
      "title": "Read All About It in The Coming Victory, 1911",
      "publisher": "Paul R. Spitzzeri · Homestead Museum",
      "kind": "Campaign newspaper collection",
      "url": "https://homesteadmuseum.blog/2016/08/12/read-all-about-it-in-the-coming-victory-1911/",
      "description": "Reproduces parts of the November 25 campaign issue, including cartoons about water and the harbor.",
      "profiles": [
        "Socialist Party of Los Angeles"
      ]
    },
    {
      "id": "LOCAL_CA_LA_SP_FACE",
      "title": "Job Harriman, glass negative",
      "publisher": "Bain News Service · Library of Congress, item 2014686407",
      "kind": "Press photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Job_Harriman_LCCN2014686407.jpg",
      "description": "A studio view preserved in the Bain collection. The reproduction includes the edges of the negative.",
      "profiles": [
        "Socialist Party of Los Angeles"
      ]
    },
    {
      "id": "LOCAL_CA_LA_SP_PRIMARY",
      "title": "The Socialist Municipal Campaign in Los Angeles, 1911, pp. 36–37",
      "publisher": "Daniel J. Johnson · Labor History 41, 2000, via Friedrich Ebert Foundation",
      "kind": "Election study",
      "url": "https://library.fes.de/libalt/journals/swetsfulltext/7242322.pdf#page=12",
      "description": "Describes the hall rentals and speeches and gives later primary totals. Table 1 uses a sample of 42 precincts.",
      "profiles": [
        "Socialist Party of Los Angeles"
      ]
    },
    {
      "id": "LOCAL_CA_LA_SP_EARLY",
      "title": "Socialist leads in Los Angeles, November 1, 1911, p. 1",
      "publisher": "Daily Capital Journal, Salem · University of Oregon Libraries",
      "kind": "Newspaper report",
      "url": "https://oregonnews.uoregon.edu/lccn/sn99063957/1911-11-01/ed-1/seq-1.pdf#page=1",
      "description": "The morning count printed here was still preliminary. The headline asks readers to consider the influence of newly enfranchised women.",
      "profiles": [
        "Socialist Party of Los Angeles"
      ]
    },
    {
      "id": "LOCAL_CA_LA_SP_NOVEMBER",
      "title": "Los Angeles women and the mayoral campaign, November 4, 1911, p. 2",
      "publisher": "New York Call · Marxists Internet Archive",
      "kind": "Party newspaper",
      "url": "https://www.marxists.org/history/usa/pubs/the-new-york-call/1911/111104-newyorkcall-v04n308.pdf#page=2",
      "description": "Reports interest among suffrage organizers and the real estate and banking interests working for Alexander.",
      "profiles": [
        "Socialist Party of Los Angeles"
      ]
    },
    {
      "id": "LOCAL_CA_LA_SP_BOMB",
      "title": "Los Angeles Times building after the bombing, October 1910",
      "publisher": "Unidentified photographer · postcard via Wikimedia Commons",
      "kind": "Photographic postcard",
      "url": "https://commons.wikimedia.org/wiki/File%3APhoto-los-angeles-times-building-post-bombing.jpg",
      "description": "A street view of the damage at the newspaper offices. The bombing occurred more than a year before the runoff.",
      "profiles": [
        "Socialist Party of Los Angeles"
      ]
    },
    {
      "id": "LOCAL_CA_LA_SP_VOTE",
      "title": "The Socialist Municipal Campaign in Los Angeles, 1911, pp. 40–43",
      "publisher": "Daniel J. Johnson · Labor History 41, 2000, via Friedrich Ebert Foundation",
      "kind": "Election study",
      "url": "https://library.fes.de/libalt/journals/swetsfulltext/7242322.pdf#page=16",
      "description": "Documents registration drives, final vote totals on p. 42 and the limits of using precinct returns to explain the result.",
      "profiles": [
        "Socialist Party of Los Angeles"
      ]
    },
    {
      "id": "LOCAL_CA_LA_SP_RESULT",
      "title": "Socialism Beaten in Los Angeles, December 6, 1911, p. 1",
      "publisher": "Morning Oregonian · University of Oregon Libraries",
      "kind": "Newspaper report",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1911-12-06/ed-1/seq-1.pdf#page=1",
      "description": "The morning after the election, this paper attributed the result in part to the McNamara case. Read alongside later precinct research.",
      "profiles": [
        "Socialist Party of Los Angeles"
      ]
    },
    {
      "id": "LOCAL_CA_LA_SP_LLANO",
      "title": "Llano del Rio, From Utopia to Ghost Town",
      "publisher": "Paul Greenstein · PBS SoCal, Lost LA",
      "kind": "Community history",
      "url": "https://www.pbssocal.org/shows/lost-la/llano-del-rio-from-utopia-to-ghost-town",
      "description": "Follows Harriman from electoral politics to the Antelope Valley settlement and describes the first arrivals in May 1914.",
      "profiles": [
        "Socialist Party of Los Angeles"
      ]
    },
    {
      "id": "LOCAL_CA_LA_SP_NOTICE",
      "title": "Colonists Wanted, July 1914, p. 31",
      "publisher": "Mescal Water and Land Company · The Western Comrade",
      "kind": "Advertisement",
      "url": "https://commons.wikimedia.org/wiki/File%3AHarriman-ad-1914.jpg",
      "description": "The full-page notice identifies Harriman as company president and invites prospective shareholders to write to his Los Angeles office.",
      "profiles": [
        "Socialist Party of Los Angeles"
      ]
    },
    {
      "id": "LOCAL_NY_NYC_SP_HOUSE",
      "title": "Meyer London, New York representative",
      "publisher": "Office of the Historian · U.S. House of Representatives",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/People/Detail/17099",
      "description": "Records London’s work in the garment strike of 1910 and distinguishes his two consecutive terms from his return in 1921.",
      "profiles": [
        "Socialist Party of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_NYC_SP_BOUDIN",
      "title": "Socialist Congressional Responsibility, January 15, 1916",
      "publisher": "Louis B. Boudin · The New Review via Marxists Internet Archive",
      "kind": "Political commentary",
      "url": "https://www.marxists.org/archive/boudin/1916/01/15.html",
      "description": "A Socialist critic asks how far the party should be able to direct London’s votes. His examples include the war tax and a peace resolution.",
      "profiles": [
        "Socialist Party of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_NYC_SP_THREE",
      "title": "James Maurer, Morris Hillquit and Meyer London, January 1916",
      "publisher": "New York Call · scan by Tim Davenport via Wikimedia Commons",
      "kind": "Press photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Maurer-hillquit-london-1916.jpg",
      "description": "The file identifies the three men and the month of publication. It gives no photographer’s name.",
      "profiles": [
        "Socialist Party of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_NYC_SP_CALL",
      "title": "Hillquit opens the campaign at Madison Square Garden, September 24, 1917",
      "publisher": "New York Call · Marxists Internet Archive",
      "kind": "Campaign speech",
      "url": "https://www.marxists.org/history/usa/parties/spusa/1917/0923-nycall-hillquitatmsg.pdf",
      "description": "The party paper’s account of the September 23 meeting includes Hillquit’s proposals for schools, apartments and municipal food purchasing. See especially PDF page 5.",
      "profiles": [
        "Socialist Party of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_NYC_SP_PORTRAIT",
      "title": "Morris Hillquit, about 1910–1920",
      "publisher": "Underwood & Underwood · Library of Congress, cph.3c32339",
      "kind": "Photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Morris_Hillquit_NYWTS.jpg",
      "description": "A studio portrait cataloged within a decade. The record does not identify a specific campaign occasion.",
      "profiles": [
        "Socialist Party of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_NYC_SP_TRIBUNE",
      "title": "14,000 Cheer Hillquit and Early Peace, November 1, 1917, p. 16",
      "publisher": "New York Tribune · Marxists Internet Archive",
      "kind": "Newspaper report",
      "url": "https://www.marxists.org/history/usa/parties/spusa/1917/1031-nytribune-hillquitatmsg.pdf",
      "description": "Describes the October 31 rally, including federal observers and a call for woman suffrage. This was a different meeting from the September campaign opening.",
      "profiles": [
        "Socialist Party of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_NYC_SP_CARTOON",
      "title": "A wartime election cartoon, November 4, 1917",
      "publisher": "Marcus · The New York Times via Wikimedia Commons",
      "kind": "Political cartoon",
      "url": "https://commons.wikimedia.org/wiki/File:New_York_Times_cartoon_4_Nov_1917_-_Crown_Prince_-_Any_more_victories,_Papa_-_Kaiser_-_I_can't_tell_until_Tuesday.png",
      "description": "The cartoon links an imagined exchange between the German emperor and his son to the mayoral vote two days later. It records an accusation made during the campaign.",
      "profiles": [
        "Socialist Party of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_NYC_SP_COUNT",
      "title": "Outcomes of New York Mayor’s Race, 1897–1937, table C1, p. 45",
      "publisher": "Paul W. Rhode and Koleman S. Strumpf · NBER conference paper, February 2006",
      "kind": "Election table",
      "url": "https://conference.nber.org/confer/2006/daes06/rhode.pdf#page=46",
      "description": "The historical appendix to a study of political betting lists Hylan, Mitchel, Hillquit and Bennett separately in the 1917 row.",
      "profiles": [
        "Socialist Party of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_NYC_SP_HERALD",
      "title": "Credit for Women’s Victory Claimed by Morris Hillquit, November 26, 1917, p. 11",
      "publisher": "New York Herald · Library of Congress",
      "kind": "Newspaper report",
      "url": "https://tile.loc.gov/storage-services/service/sgp/sgpbatches/batch_dlc_1genovia_ver01/data/2004540423/print00192512451/1917112501/0038.pdf",
      "description": "A hostile account of the postelection meeting at Madison Square Garden describes the Socialist aldermen and municipal judge among the winners.",
      "profiles": [
        "Socialist Party of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_NYC_SP_FILES",
      "title": "Socialist Aldermen Papers, TAM.056.007",
      "publisher": "Tamiment Library and Robert F. Wagner Labor Archives · New York University",
      "kind": "Archival finding aid",
      "url": "https://findingaids.library.nyu.edu/tamwag/tam_056_007/",
      "description": "Names the seven aldermen and the researchers who worked with them. The collection includes subject files and correspondence.",
      "profiles": [
        "Socialist Party of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_NYC_SP_REEL",
      "title": "Socialist Collections in the Tamiment Library, Collection VII, reel 11",
      "publisher": "Microfilm guide · ProQuest",
      "kind": "Archival inventory",
      "url": "https://pq-static-content.proquest.com/collateral/media2/documents/tamiment.pdf#page=45",
      "description": "File 13 lists the delegation’s minutes. Files 5, 17 and 18 identify material on coal, school lunches and public ownership of the subways.",
      "profiles": [
        "Socialist Party of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_NYC_SP_PAMPHLET",
      "title": "The Socialists in the New York Board of Aldermen, 1918",
      "publisher": "Evans Clark and Charles Solomon · Rand School of Social Science, cataloged by Revolution’s Newsstand",
      "kind": "Pamphlet description",
      "url": "https://revolutionsnewsstand.com/2023/06/07/the-socialists-in-the-new-york-board-of-aldermen-a-record-of-six-months-activity-by-evans-clark-and-charles-solomon-published-by-the-rand-school-of-social-science-new-york-1918/",
      "description": "The contents of the delegation’s first six-month account identify issues ranging from the price of ice to rents and day nurseries.",
      "profiles": [
        "Socialist Party of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_NYC_SP_FIRST",
      "title": "The five Socialists and the New York State Assembly, January 1920",
      "publisher": "Henry M. Greenberg · Historical Society of the New York Courts",
      "kind": "Legislative history",
      "url": "https://history.nycourts.gov/about_period/20-stories-assemblymen/",
      "description": "An excerpt reconstructs the opening-day exchange with Speaker Thaddeus Sweet and the 140–6 vote to suspend the members.",
      "profiles": [
        "Socialist Party of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_NYC_SP_DAILY",
      "title": "Five suspended Socialist assemblymen, January 21, 1920",
      "publisher": "Daily News, New York · Wikimedia Commons",
      "kind": "Newspaper photograph",
      "url": "https://commons.wikimedia.org/wiki/File%3A5_Socialist_assemblymen_1920%2C_cropped_Daily_News_Wed_Jan_21_1920.jpg",
      "description": "A newspaper photograph published after the January suspension and before the April expulsions. The file record supplies the order of the men.",
      "profiles": [
        "Socialist Party of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_NYC_SP_RULING",
      "title": "New York’s Assembly Indicts a Political Party, p. 34",
      "publisher": "Henry M. Greenberg · Judicial Notice 8, Historical Society of the New York Courts",
      "kind": "Legislative history",
      "url": "https://history.nycourts.gov/wp-content/uploads/2019/01/Judicial-Notice-08.pdf#page=35",
      "description": "Describes Charles Evans Hughes’s intervention, the April expulsions, the special election and two different September votes in the Assembly.",
      "profiles": [
        "Socialist Party of New York City"
      ]
    },
    {
      "id": "LOCAL_NY_NYC_SP_DISTRICTS",
      "title": "Socialists Face Ouster, September 18, 1920, p. 2",
      "publisher": "Morning Oregonian · University of Oregon Libraries",
      "kind": "Election coverage",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1920-09-18/ed-1/seq-2.pdf",
      "description": "Lists the returning legislators and their districts in Manhattan, Brooklyn and the Bronx. The report preceded the Assembly’s next decision.",
      "profiles": [
        "Socialist Party of New York City"
      ]
    },
    {
      "id": "LOCAL_TX_SPT_PARTY",
      "title": "Socialist Party in Texas",
      "publisher": "Alwyn Barr · Handbook of Texas, Texas State Historical Association",
      "kind": "State history",
      "url": "https://www.tshaonline.org/handbook/entries/socialist-party",
      "description": "Distinguishes the Socialist Party of Texas from Socialist Labor and Socialist Workers candidates. For precise election totals use the Texas Almanac returns.",
      "profiles": [
        "Socialist Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_SPT_EDITOR",
      "title": "Thomas Aloysius Hickey",
      "publisher": "William R. Hunt · Handbook of Texas, Texas State Historical Association",
      "kind": "Biography",
      "url": "https://www.tshaonline.org/handbook/entries/hickey-thomas-aloysius",
      "description": "Traces Hickey’s organizing, his 1912 run for lieutenant governor, his appeal to tenant farmers and the loss of mailing privileges in 1917.",
      "profiles": [
        "Socialist Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_SPT_REBEL",
      "title": "The Rebel, Hallettsville",
      "publisher": "Jeff Carroll · Handbook of Texas, Texas State Historical Association",
      "kind": "Press history",
      "url": "https://www.tshaonline.org/handbook/entries/rebel",
      "description": "Identifies the Socialist Printing Company, the concurrent New Era and estimated circulation of the weekly.",
      "profiles": [
        "Socialist Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_SPT_SHELF",
      "title": "Hallettsville Rebel newspaper collection",
      "publisher": "Portal to Texas History · University of North Texas Libraries",
      "kind": "Newspaper archive",
      "url": "https://texashistory.unt.edu/explore/collections/HALLE/",
      "description": "Provides access to digitized issues from the University of Texas at San Antonio Libraries collection. Select a year to follow the campaign across successive issues.",
      "profiles": [
        "Socialist Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_SPT_FRONT",
      "title": "The Rebel, February 15, 1913, p. 1",
      "publisher": "T. A. Hickey · University of Texas at San Antonio Libraries via DPLA",
      "kind": "Newspaper front page",
      "url": "https://commons.wikimedia.org/wiki/File%3AThe_Rebel_%28Hallettsville%2C_Tex.%29%2C_Vol._%282%29%2C_No._84%2C_Ed._1_Saturday%2C_February_15%2C_1913_-_DPLA_-_e7ccd566ac3e63bb57ab3b5e60353a1c_%28page_1%29.jpg",
      "description": "The front page sets an attack on a land deal beside an argument about prohibition. The masthead identifies the editor and subscription terms.",
      "profiles": [
        "Socialist Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_SPT_TILL",
      "title": "A renters’ union proposed in Texas, August 21, 1911, p. 5",
      "publisher": "New York Call · Marxists Internet Archive",
      "kind": "Newspaper dispatch",
      "url": "https://www.marxists.org/history/usa/pubs/the-new-york-call/1911/110821-newyorkcall-v04n233.pdf#page=5",
      "description": "A dispatch from Hallettsville describes Hickey’s proposal for an organization of tenant farmers before the Waco convention.",
      "profiles": [
        "Socialist Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_SPT_HINE",
      "title": "Renters, a farm family in Texas, 1913",
      "publisher": "Lewis Wickes Hine · National Child Labor Committee Collection, Library of Congress",
      "kind": "Documentary photograph",
      "url": "https://commons.wikimedia.org/wiki/File%3A%27Renters.%27_Itinerant_Texas_farmers_who_rent_a_farm_for_a_year_or_so_and_then_move_on%2C_giving_them_nomadic_habits_and_everything_is_temporary._House_unpainted_and_ill-cared_for._The_children_from_LOC_cph.3a29822.jpg",
      "description": "Hine’s notes describe the family’s rented acreage and children’s work. The photograph documents conditions and gives no information about party membership.",
      "profiles": [
        "Socialist Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_SPT_RENT",
      "title": "The Land Renters’ Union in Texas, pp. 242–243",
      "publisher": "T. A. Hickey · International Socialist Review, September 1912",
      "kind": "Participant account",
      "url": "https://www.marxists.org/history/usa/pubs/isr/v13n03-sep-1912-ISR-gog-ocr.pdf#page=53",
      "description": "Explains customary crop shares and added cash charges, then describes the convention in Waco. Hickey attended and helped draft the rules.",
      "profiles": [
        "Socialist Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_SPT_DUE",
      "title": "The Land Renters’ Union in Texas, p. 244",
      "publisher": "T. A. Hickey · International Socialist Review, September 1912",
      "kind": "Illustrated article",
      "url": "https://www.marxists.org/history/usa/pubs/isr/v13n03-sep-1912-ISR-gog-ocr.pdf#page=55",
      "description": "Lists dues, officers and the limits sought on rent. A field photograph runs across the foot of the page. Hickey gives his view of the union’s value to Socialists.",
      "profiles": [
        "Socialist Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_SPT_TYLER",
      "title": "Socialists of Smith County, 1900–1917",
      "publisher": "Vicki Betts · University of Texas at Tyler",
      "kind": "Local history",
      "url": "https://scholarworks.uttyler.edu/pres_pubs/52/",
      "description": "Locates a reading room in Tyler and describes three encampments and differences in support between town and rural precincts.",
      "profiles": [
        "Socialist Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_SPT_ANDREWS",
      "title": "Reddin Andrews Jr.",
      "publisher": "Keith L. King · Handbook of Texas, Texas State Historical Association",
      "kind": "Biography",
      "url": "https://www.tshaonline.org/handbook/entries/andrews-reddin-jr",
      "description": "Connects the Baptist minister and former Baylor president to the Tyler press and the Socialist gubernatorial campaigns of 1910 and 1912.",
      "profiles": [
        "Socialist Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_SPT_COLUMN",
      "title": "Note and Comment, November 2, 1912, p. 4",
      "publisher": "Reddin Andrews · The Rebel, University of Texas at San Antonio Libraries via DPLA",
      "kind": "Candidate’s column",
      "url": "https://commons.wikimedia.org/wiki/File%3AThe_Rebel_%28Hallettsville%2C_Tex.%29%2C_Vol._%282%29%2C_No._70%2C_Ed._1_Saturday%2C_November_2%2C_1912_-_DPLA_-_c0d9e9c2ddbf90284d303caef80a65a4_%28page_4%29.jpg",
      "description": "The gubernatorial candidate sets out his position on woman suffrage and voting qualifications. A correspondence school advertises below.",
      "profiles": [
        "Socialist Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_SPT_RETURNS",
      "title": "Election of Texas Governors, 1900–1948",
      "publisher": "Texas Almanac · Texas State Historical Association",
      "kind": "Election returns",
      "url": "https://www.texasalmanac.com/articles/election-of-texas-governors-1900-1948",
      "description": "The general election tables for 1912, 1914 and 1916 give separate totals and percentages by candidate. Primary results appear above each general election.",
      "profiles": [
        "Socialist Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_SPT_RULES",
      "title": "Instructions for precinct and county conventions, May 16, 1914, p. 2",
      "publisher": "The Rebel · University of North Texas, Portal to Texas History",
      "kind": "Organizing instructions",
      "url": "https://texashistory.unt.edu/ark:/67531/metapth394722/m1/2/",
      "description": "Explains the meeting dates, selection of precinct chairs, notices for the local press and poll-tax requirement or exemption.",
      "profiles": [
        "Socialist Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_SPT_ISSUE",
      "title": "The Rebel election edition, October 31, 1914, p. 1",
      "publisher": "T. A. Hickey, editor · Marxists Internet Archive",
      "kind": "Campaign newspaper",
      "url": "https://www.marxists.org/history/usa/pubs/rebel/1914/oct-31-1914-rebel.pdf#page=1",
      "description": "Pairs Eugene V. Debs’s appeal with a petition signed by E. O. Meitzen. The lower right column identifies E. R. Meitzen as the Socialist nominee and a printer.",
      "profiles": [
        "Socialist Party of Texas"
      ]
    },
    {
      "id": "LOCAL_TX_SPT_TABLE",
      "title": "Texas gubernatorial elections, 1912 and 1914, PDF p. 5",
      "publisher": "Texas Almanac · Texas State Historical Association",
      "kind": "Historical election tables",
      "url": "https://www.texasalmanac.com/drupal-backup/images/uploads/gov1845-2010table.pdf#page=5",
      "description": "The printed table lists the two Socialist tickets separately and gives each election’s total vote. Page 6 continues with the 1916 result.",
      "profiles": [
        "Socialist Party of Texas"
      ]
    },
    {
      "id": "LOCAL_WA_POP_SEATS",
      "title": "The changing meaning of the People’s Party label in Washington, p. 103 (PDF)",
      "publisher": "Carroll H. Wooddy · Washington Historical Quarterly, University of Washington",
      "kind": "Legislative history",
      "url": "https://journals.lib.washington.edu/index.php/WHQ/article/download/7742/6778#page=1",
      "description": "Opening page of Populism in Washington. Compares the early legislators with the fusion tickets of 1896 and 1898.",
      "profiles": [
        "People’s Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_POP_SCHOOL",
      "title": "The Barefoot Schoolboy Act and the school census",
      "publisher": "Washington State Legislature · Oral History Program",
      "kind": "Legislative exhibit",
      "url": "https://app.leg.wa.gov/oralhistory/timeline_event.aspx?e=10",
      "description": "Explains why school funding varied between counties, what the state counted and how the six-dollar figure changed.",
      "profiles": [
        "People’s Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_POP_ACT",
      "title": "Session Laws of Washington, 1895, chapter 68, pp. 122–123 (PDF)",
      "publisher": "Washington State Legislature",
      "kind": "Session law",
      "url": "https://apps.leg.wa.gov/oralhistory/pdf/OH64.pdf#page=1",
      "description": "House Bill 67. The chapter begins in the middle of page 122. The next page sets the six-dollar target and the tax ceiling.",
      "profiles": [
        "People’s Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_POP_CITIES",
      "title": "John Rankin Rogers and the cities’ school taxes, p. 85 (PDF)",
      "publisher": "Edmond S. Meany · Governors of Washington, Washington State Library",
      "kind": "Early state history",
      "url": "https://www.sos.wa.gov/sites/default/files/2025-05/SL_meanygovernors.pdf#page=88",
      "description": "Meany’s 1915 account describes objections in three cities and connects the school campaign with Rogers’s nomination.",
      "profiles": [
        "People’s Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_POP_ELLENSBURG",
      "title": "Three conventions in Ellensburg, p. 51 (PDF)",
      "publisher": "Don Brazier · History of the Washington Legislature, Washington State Senate",
      "kind": "Legislative history",
      "url": "https://www.sos.wa.gov/sites/default/files/2025-05/SL_brazierhistory.pdf#page=60",
      "description": "Explains the debate within the Populist movement over running alone and the arrangements for separate conventions.",
      "profiles": [
        "People’s Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_POP_AGREEMENT",
      "title": "Fusion Agreed Upon, August 20, 1896, front page (PDF)",
      "publisher": "Moro Observer · Historic Oregon Newspapers, University of Oregon",
      "kind": "Newspaper dispatch",
      "url": "https://oregonnews.uoregon.edu/lccn/sn96088414/1896-08-20/ed-1/seq-1.pdf",
      "description": "A report dated August 17 in Ellensburg describes the negotiations over a House nomination and the choice of party name.",
      "profiles": [
        "People’s Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_POP_PLATFORM",
      "title": "The Populist program at Ellensburg, p. 106 (PDF)",
      "publisher": "Carroll H. Wooddy · Washington Historical Quarterly",
      "kind": "Platform history",
      "url": "https://journals.lib.washington.edu/index.php/WHQ/article/download/7742/6778#page=4",
      "description": "Lists specific promises on freight charges, schoolbooks, suffrage, taxation and debt. Distinguishes the three conventions’ platforms.",
      "profiles": [
        "People’s Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_POP_FUSION",
      "title": "Fusionists win Washington’s statewide elections, November 3, 1896",
      "publisher": "David Wilma · HistoryLink, essay 5564",
      "kind": "Election history",
      "url": "https://historylink.org/File/5564",
      "description": "Identifies the candidates for governor and Congress, the legislature’s Senate choice and the Republican return in 1898.",
      "profiles": [
        "People’s Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_POP_ROGERS",
      "title": "Portrait of John Rankin Rogers published in 1902",
      "publisher": "Washington State Archives · Wikimedia Commons",
      "kind": "Printed portrait",
      "url": "https://commons.wikimedia.org/wiki/File%3AJohn_Rankin_Rogers.jpg",
      "description": "Traces the image to the American Monthly Review of Reviews, volume 25, and the state collection of governors’ portraits.",
      "profiles": [
        "People’s Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_POP_FREIGHT",
      "title": "The school bill and the divided vote on freight rates, p. 113 (PDF)",
      "publisher": "Carroll H. Wooddy · Washington Historical Quarterly",
      "kind": "Legislative history",
      "url": "https://journals.lib.washington.edu/index.php/WHQ/article/download/7742/6778#page=11",
      "description": "Follows the failure of the Stafford proposal and the division in the Senate that helped defeat it.",
      "profiles": [
        "People’s Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_POP_RATES",
      "title": "The substitute freight ceiling, p. 114 (PDF)",
      "publisher": "Carroll H. Wooddy · Washington Historical Quarterly",
      "kind": "Legislative history",
      "url": "https://journals.lib.washington.edu/index.php/WHQ/article/download/7742/6778#page=12",
      "description": "Completes the account of the substitute bill on the previous page and explains what became of passenger fare proposals.",
      "profiles": [
        "People’s Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_POP_REVERSE",
      "title": "The 1898 election and proposed amendments, p. 118 (PDF)",
      "publisher": "Carroll H. Wooddy · Washington Historical Quarterly",
      "kind": "Election history",
      "url": "https://journals.lib.washington.edu/index.php/WHQ/article/download/7742/6778#page=16",
      "description": "Records the outcome of the suffrage and taxation proposals. Wooddy also offers his own interpretation of why support fell.",
      "profiles": [
        "People’s Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_POP_RETURN",
      "title": "Rogers and the 1900 state ticket, p. 86 (PDF)",
      "publisher": "Edmond S. Meany · Washington State Library",
      "kind": "Early state history",
      "url": "https://www.sos.wa.gov/sites/default/files/2025-05/SL_meanygovernors.pdf#page=89",
      "description": "Compares the governor’s second victory with Republican wins in the other statewide races.",
      "profiles": [
        "People’s Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_POP_OBIT",
      "title": "Gov. Rogers Is Dead, December 27, 1901, front page (PDF)",
      "publisher": "Morning Oregonian · Historic Oregon Newspapers, University of Oregon",
      "kind": "Illustrated obituary",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1901-12-27/ed-1/seq-1.pdf",
      "description": "The Portland newspaper recounts two campaigns, calls Rogers a Democrat at his death and reports the succession of Henry McBride.",
      "profiles": [
        "People’s Party of Washington"
      ]
    },
    {
      "id": "LOCAL_WA_POP_DESKS",
      "title": "Where senators sat on December 13, 1897, pp. 182–183 (PDF)",
      "publisher": "L. A. Coolidge, compiler · Official Congressional Directory, U.S. Senate",
      "kind": "Chamber plan and roster",
      "url": "https://www.senate.gov/art-artifacts/decorative-art/furniture/senate-chamber-desks/maps/SC55_2_December131897_1sted.pdf#page=2",
      "description": "The numbered plan and its printed key connect desks 70 and 71 with Washington’s George Turner and Idaho’s Henry Heitfeld. Compare the Senate’s retrospective party list.",
      "profiles": [
        "People’s Party of Washington"
      ]
    },
    {
      "id": "LOCAL_OR_POP_HISTORY",
      "title": "Oregon’s Political Landscape",
      "publisher": "William G. Robbins · Oregon History Project, Oregon Historical Society",
      "kind": "State history",
      "url": "https://www.oregonhistoryproject.org/narratives/this-land-oregon/political-and-economic-culture-1870-1920/oregons-political-landscape/",
      "description": "Connects the Union Party, the Farmers’ Alliance and the Knights of Labor with the emergence of the People’s Party in 1892.",
      "profiles": [
        "People’s Party of Oregon"
      ]
    },
    {
      "id": "LOCAL_OR_POP_PENNOYER",
      "title": "Sylvester Pennoyer, governor of Oregon from 1887 to 1895",
      "publisher": "Hannon Library, Southern Oregon University · Wikimedia Commons",
      "kind": "Portrait",
      "url": "https://commons.wikimedia.org/wiki/File%3ASylvester_Pennoyer%2C_Governor_of_Oregon_1887-95%2C_portrait.png",
      "description": "A portrait made before 1903. The catalog does not identify the photographer.",
      "profiles": [
        "People’s Party of Oregon"
      ]
    },
    {
      "id": "LOCAL_OR_POP_ROLL",
      "title": "Oregon governors and election years, p. 3 (PDF)",
      "publisher": "Oregon Secretary of State · Oregon Blue Book",
      "kind": "Office register",
      "url": "https://sos.oregon.gov/blue-book/government/Documents/history-officials.pdf#page=3",
      "description": "Lists Pennoyer’s terms and the election years of William Paine Lord and T. T. Geer. The register records officeholders rather than every candidate.",
      "profiles": [
        "People’s Party of Oregon"
      ]
    },
    {
      "id": "LOCAL_OR_POP_TICKET",
      "title": "The People’s Party ticket in Medford, September 30, 1892, p. 2 (PDF)",
      "publisher": "Southern Oregon Mail · Historic Oregon Newspapers, University of Oregon",
      "kind": "Campaign newspaper",
      "url": "https://oregonnews.uoregon.edu/lccn/sn97071086/1892-09-30/ed-1/seq-2.pdf",
      "description": "The first column names the presidential and vice-presidential candidates, lists four Oregon electors and prints two portraits.",
      "profiles": [
        "People’s Party of Oregon"
      ]
    },
    {
      "id": "LOCAL_OR_POP_COUNTY",
      "title": "Lane County Populist convention, March 17, 1894, p. 5 (PDF)",
      "publisher": "Eugene City Guard · Historic Oregon Newspapers, University of Oregon",
      "kind": "Convention report",
      "url": "https://oregonnews.uoregon.edu/lccn/sn84022653/1894-03-17/ed-1/seq-5.pdf",
      "description": "The county platform demands direct election of public officials and calls for the initiative and an obligatory referendum.",
      "profiles": [
        "People’s Party of Oregon"
      ]
    },
    {
      "id": "LOCAL_OR_POP_BALLOT",
      "title": "Oregon City precinct 1, facsimile ballot for June 4, 1894 (PDF)",
      "publisher": "Oregon City Enterprise, June 1, p. 8 · University of Oregon Libraries",
      "kind": "Sample ballot",
      "url": "https://oregonnews.uoregon.edu/lccn/sn00063700/1894-06-01/ed-1/seq-8.pdf",
      "description": "A two-column sample with instructions to cancel names. Look for Nathan Pierce under governor and R. P. Boise under supreme judge.",
      "profiles": [
        "People’s Party of Oregon"
      ]
    },
    {
      "id": "LOCAL_OR_POP_MILWAUKIE",
      "title": "Oregon House roster, Clackamas County, printed p. 160 (PDF)",
      "publisher": "Oregon Legislative Assembly · Chronological List of Oregon’s Legislatures",
      "kind": "Legislative roster",
      "url": "https://www.oregonlegislature.gov/lpro/Publications/Chronological.pdf#page=164",
      "description": "Lists W. S. U’Ren of Milwaukie under Clackamas County and identifies his district as number four.",
      "profiles": [
        "People’s Party of Oregon"
      ]
    },
    {
      "id": "LOCAL_OR_POP_BASEMENT",
      "title": "A People’s Party conference at the statehouse, January 9, 1897 (PDF)",
      "publisher": "Daily Capital Journal, Salem · Historic Oregon Newspapers, University of Oregon",
      "kind": "Newspaper account",
      "url": "https://oregonnews.uoregon.edu/lccn/sn99063955/1897-01-09/ed-1/seq-1.pdf",
      "description": "The front page places U’Ren and fellow party members in a basement room as legislators negotiated over organization of the House.",
      "profiles": [
        "People’s Party of Oregon"
      ]
    },
    {
      "id": "LOCAL_OR_POP_HOUSE",
      "title": "Oregon’s 1897 regular session, printed p. 158 (PDF)",
      "publisher": "Oregon Legislative Assembly · Chronological List of Oregon’s Legislatures",
      "kind": "Session register",
      "url": "https://www.oregonlegislature.gov/lpro/Publications/Chronological.pdf#page=162",
      "description": "The state record gives the dates of the 19th Assembly and flags the failure of the House to organize.",
      "profiles": [
        "People’s Party of Oregon"
      ]
    },
    {
      "id": "LOCAL_OR_POP_UREN",
      "title": "William S. U’Ren and the politics of the Oregon System",
      "publisher": "Oregon History Project · Oregon Historical Society",
      "kind": "Biography",
      "url": "https://www.oregonhistoryproject.org/articles/historical-records/william-s-u39ren-1859-1949/",
      "description": "Traces U’Ren’s work with the Farmers’ Alliance, his position in the legislative impasse and his work on the rules for making laws.",
      "profiles": [
        "People’s Party of Oregon"
      ]
    },
    {
      "id": "LOCAL_OR_POP_KING",
      "title": "The Union convention and Will R. King, March 26, 1898, front page (PDF)",
      "publisher": "Daily Eugene Guard · Historic Oregon Newspapers, University of Oregon",
      "kind": "Convention dispatch",
      "url": "https://oregonnews.uoregon.edu/lccn/sn96088106/1898-03-26/ed-1/seq-1.pdf",
      "description": "The Portland report describes how the partners proposed to divide nominations and gives the name selected for governor.",
      "profiles": [
        "People’s Party of Oregon"
      ]
    },
    {
      "id": "LOCAL_OR_POP_ARGUMENT",
      "title": "A defense of the Union ticket, April 28, 1898, p. 2 (PDF)",
      "publisher": "The People’s Republic · Historic Oregon Newspapers, University of Oregon",
      "kind": "Partisan editorial",
      "url": "https://oregonnews.uoregon.edu/lccn/sn96088420/1898-04-28/ed-1/seq-2.pdf",
      "description": "The paper lists the ticket and challenges an opponent’s use of John C. Luce’s objections to the alliance.",
      "profiles": [
        "People’s Party of Oregon"
      ]
    },
    {
      "id": "LOCAL_OR_POP_PROCESS",
      "title": "Initiative, referendum and recall in Oregon",
      "publisher": "Oregon Secretary of State · Oregon Blue Book",
      "kind": "Institutional history",
      "url": "https://sos.oregon.gov/blue-book/government/pages/history-introduction.aspx",
      "description": "Distinguishes measures proposed by voters, laws challenged by petition and questions referred by the legislature. Dates the Direct Legislation League to 1898.",
      "profiles": [
        "People’s Party of Oregon"
      ]
    },
    {
      "id": "LOCAL_OR_POP_VOTE",
      "title": "June 2, 1902, measure 1 and the 1904 primary vote, p. 2 (PDF)",
      "publisher": "Oregon Secretary of State · Oregon Blue Book",
      "kind": "Ballot measure returns",
      "url": "https://sos.oregon.gov/blue-book/government/Documents/initiative.pdf#page=2",
      "description": "The first line gives the official yes and no totals for the amendment. The rows below show the first uses of the new procedure.",
      "profiles": [
        "People’s Party of Oregon"
      ]
    },
    {
      "id": "LOCAL_OR_POP_PRINT",
      "title": "William Simon U’Ren in The Centennial History of Oregon",
      "publisher": "Joseph Gaston · S. J. Clarke Publishing Company · Wikimedia Commons",
      "kind": "Printed portrait",
      "url": "https://commons.wikimedia.org/wiki/File:William_Simon_U'Ren_002.jpg",
      "description": "Published in 1912 in the history of Oregon covering the century from 1811. The catalog does not identify the photographer.",
      "profiles": [
        "People’s Party of Oregon"
      ]
    },
    {
      "id": "LOCAL_ID_POP_COUNTIES",
      "title": "Idaho presidential vote by county in 1892 and 1896 (PDF)",
      "publisher": "Idaho State Historical Society · Reference Series 457",
      "kind": "Election returns",
      "url": "https://history.idaho.gov/wp-content/uploads/0457_Idaho-Presidential-Vote_1892_1896.pdf",
      "description": "The table prints only major party columns. Its 1892 totals distinguish the Republican and Populist votes. The table leaves some county entries blank.",
      "profiles": [
        "People’s Party of Idaho"
      ]
    },
    {
      "id": "LOCAL_ID_POP_BUTTON",
      "title": "People’s Party rising-sun campaign button, 1892",
      "publisher": "People’s Party · Wikimedia Commons",
      "kind": "Campaign object",
      "url": "https://commons.wikimedia.org/wiki/File%3APeople%27s_Party_button.png",
      "description": "The catalog associates the button with Weaver’s presidential campaign. Its place of manufacture and its original wearer are unknown.",
      "profiles": [
        "People’s Party of Idaho"
      ]
    },
    {
      "id": "LOCAL_ID_POP_EDITOR",
      "title": "James Gunn of Idaho",
      "publisher": "Office of the Historian · U.S. House of Representatives",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/People/Detail/14223?current_search_qs=%3FCommand%2525%3D%26Command%3D499%26CurrentPage%3D497%26PreviousSearch%3DSearch%252cLastName%252c%252c%252c%252c%252cFalse%252cFalse%252cFalse%252c%252cCongress%26ResultType%3DList%26SortOrder%3DCongress",
      "description": "Follows Gunn from the Wood River Valley to his Boise newspaper, his state Senate service and four consecutive bids for Congress.",
      "profiles": [
        "People’s Party of Idaho"
      ]
    },
    {
      "id": "LOCAL_ID_POP_FUSION",
      "title": "The Idaho silver negotiations, September 11, 1896, front page (PDF)",
      "publisher": "Medford Mail · Historic Oregon Newspapers, University of Oregon",
      "kind": "Newspaper dispatch",
      "url": "https://oregonnews.uoregon.edu/lccn/2010260127/1896-09-11/ed-1/seq-1.pdf",
      "description": "A contemporary report on attempts to bring Fred Dubois and his supporters into the Democratic and Populist combination.",
      "profiles": [
        "People’s Party of Idaho"
      ]
    },
    {
      "id": "LOCAL_ID_POP_RESULT",
      "title": "Idaho’s congressional election of 1896 by county (PDF)",
      "publisher": "Idaho State Historical Society · Reference Series 429",
      "kind": "Election returns",
      "url": "https://history.idaho.gov/wp-content/uploads/0429_Idahos-Congressional-Election_1896.pdf",
      "description": "Transcribes the state abstract for the three House candidates and notes Gunn’s appearance on the Democratic ticket. Read the Ada, Latah and Nez Perce rows separately.",
      "profiles": [
        "People’s Party of Idaho"
      ]
    },
    {
      "id": "LOCAL_ID_POP_DIRECTORY",
      "title": "Idaho’s delegation in the Fifty-fifth Congress, printed p. 32 (PDF)",
      "publisher": "Official Congressional Directory · December 13, 1897, U.S. Government Publishing Office",
      "kind": "Contemporary register",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1897-12-13/pdf/CDIR-1897-12-13.pdf#page=36",
      "description": "The entries for Heitfeld and Gunn explain their routes to Congress. Gunn’s entry gives totals for all three candidates.",
      "profiles": [
        "People’s Party of Idaho"
      ]
    },
    {
      "id": "LOCAL_ID_POP_GUNN",
      "title": "James Gunn in an 1899 album of the Fifty-fifth Congress",
      "publisher": "The Neale Company · Wikimedia Commons",
      "kind": "Printed portrait",
      "url": "https://commons.wikimedia.org/wiki/File:James_Gunn_(Idaho_Congressman).jpg",
      "description": "The second volume of Autobiographies and Portraits places the Idaho representative between Galusha Grow and A. L. Hager.",
      "profiles": [
        "People’s Party of Idaho"
      ]
    },
    {
      "id": "LOCAL_ID_POP_CAUCUS",
      "title": "A Boise dispatch on the Idaho Senate contest, February 4, 1897 (PDF)",
      "publisher": "Moro Observer · Historic Oregon Newspapers, University of Oregon",
      "kind": "Legislative reporting",
      "url": "https://oregonnews.uoregon.edu/lccn/sn96088414/1897-02-04/ed-1/seq-1.pdf",
      "description": "The front page reports divisions over W. H. Clagett and support from members of other parties for Heitfeld. The official directory supplies the date of election.",
      "profiles": [
        "People’s Party of Idaho"
      ]
    },
    {
      "id": "LOCAL_ID_POP_BIO",
      "title": "Henry Heitfeld of Lewiston, pp. 6–7 (PDF)",
      "publisher": "Idaho State Historical Society · United States Senators from Idaho, Reference Series 17",
      "kind": "Biographical register",
      "url": "https://history.idaho.gov/wp-content/uploads/2018/08/0017.pdf#page=6",
      "description": "The account continues on page seven with the state Senate, the January 1897 election, the 1904 governor’s race and service as mayor.",
      "profiles": [
        "People’s Party of Idaho"
      ]
    },
    {
      "id": "LOCAL_ID_POP_HEITFELD",
      "title": "Senator Henry Heitfeld in the C. M. Bell collection",
      "publisher": "C. M. Bell studio · Library of Congress, 2016696221 · Wikimedia Commons",
      "kind": "Studio photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Heitfeld,_Sen._Henry_Crop.jpg",
      "description": "A cropped view from the Bell studio negative. The catalog dates the sitting to the period from 1894 to 1901.",
      "profiles": [
        "People’s Party of Idaho"
      ]
    },
    {
      "id": "LOCAL_ID_POP_COMMITTEE",
      "title": "House Committee on Mines and Mining, printed p. 163 (PDF)",
      "publisher": "Official Congressional Directory · December 13, 1897",
      "kind": "Committee roster",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1897-12-13/pdf/CDIR-1897-12-13.pdf#page=167",
      "description": "Lists James Gunn of Idaho alongside members including Charles Hartman of Montana.",
      "profiles": [
        "People’s Party of Idaho"
      ]
    },
    {
      "id": "LOCAL_ID_POP_MEMORIAL",
      "title": "A request for a secretary of mines and mining, January 18, 1898, p. 744 (PDF)",
      "publisher": "Congressional Record · U.S. House of Representatives",
      "kind": "Congressional proceedings",
      "url": "https://www.govinfo.gov/content/pkg/GPO-CRECB-1898-pt1-v31/pdf/GPO-CRECB-1898-pt1-v31-23-2.pdf#page=22",
      "description": "The entry under Gunn’s name records the Idaho legislature’s memorial and its referral to committee. It documents a request, with no enactment recorded here.",
      "profiles": [
        "People’s Party of Idaho"
      ]
    },
    {
      "id": "LOCAL_ID_POP_DEAL",
      "title": "Fusion Work in Idaho, September 15, 1900, p. 4 (PDF)",
      "publisher": "Morning Oregonian · Historic Oregon Newspapers, University of Oregon",
      "kind": "Newspaper dispatch",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1900-09-15/ed-1/seq-4.pdf",
      "description": "A report from Boise lists the nominations allotted to Populists and explains how the state committee would handle candidates unwilling to withdraw.",
      "profiles": [
        "People’s Party of Idaho"
      ]
    },
    {
      "id": "LOCAL_ID_POP_GLENN",
      "title": "Thomas Louis Glenn of Montpelier",
      "publisher": "Office of the Historian · U.S. House of Representatives",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/People/Listing/G/GLENN%2C-Thomas-Louis-%28G000239%29/",
      "description": "Identifies Glenn as a Populist in the Fifty-seventh Congress and records his decision to forgo renomination in 1902.",
      "profiles": [
        "People’s Party of Idaho"
      ]
    },
    {
      "id": "LOCAL_ID_POP_TOTAL",
      "title": "Idaho’s fusion victory in the 1900 House race, printed p. 18 (PDF)",
      "publisher": "Official Congressional Directory · November 26, 1902",
      "kind": "Contemporary register",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1902-11-26/pdf/CDIR-1902-11-26.pdf#page=32",
      "description": "Glenn’s entry lists his party, calls his candidacy a fusion ticket and records the totals for Glenn and Morrison.",
      "profiles": [
        "People’s Party of Idaho"
      ]
    },
    {
      "id": "LOCAL_ID_POP_DESKS",
      "title": "The Senate seating plan for December 5, 1901, pp. 164–165 (PDF)",
      "publisher": "A. J. Halford, compiler · Official Congressional Directory, U.S. Senate",
      "kind": "Chamber plan and roster",
      "url": "https://www.senate.gov/art-artifacts/decorative-art/furniture/senate-chamber-desks/maps/SC57_1_December51901_1sted.pdf#page=2",
      "description": "The first row includes desk 10, assigned to Heitfeld. The legend distinguishes the type used for Democrats from that used for Populists and Fusionists.",
      "profiles": [
        "People’s Party of Idaho"
      ]
    },
    {
      "id": "LOCAL_MT_POP_COPPER",
      "title": "Politics and the Copper Kings, p. 197 (PDF)",
      "publisher": "Montana Historical Society · Montana, Stories of the Land",
      "kind": "State history",
      "url": "https://mhs.mt.gov/education/Textbook/Chapter10/chapter10.pdf#page=10",
      "description": "Places the Populist demands for safer mines, votes for women and direct election of senators in the setting of corporate rivalry and miners’ unions.",
      "profiles": [
        "People’s Party of Montana"
      ]
    },
    {
      "id": "LOCAL_MT_POP_LAW",
      "title": "Ella Knowles, Portia of the People",
      "publisher": "Montana Historical Society · Montana Women’s History",
      "kind": "Biography",
      "url": "https://montanawomenshistory.mt.gov/News/news-articles/Ella-Knowles-Portia-of-the-People",
      "description": "Describes the legal barriers to admission to the bar, travel during the campaign and work in the attorney general’s office. For the election margin see the vote studies.",
      "profiles": [
        "People’s Party of Montana"
      ]
    },
    {
      "id": "LOCAL_MT_POP_PORTRAIT",
      "title": "Ella L. Knowles in A Woman of the Century, 1893",
      "publisher": "Charles Wells Moulton, publisher · Internet Archive, via Wikimedia Commons",
      "kind": "Printed portrait",
      "url": "https://commons.wikimedia.org/wiki/File:ELLA_L._KNOWLES_A_woman_of_the_century_(page_450_crop).jpg",
      "description": "A detail from the collection edited by Frances E. Willard and Mary A. Livermore, published the year after the state election.",
      "profiles": [
        "People’s Party of Montana"
      ]
    },
    {
      "id": "LOCAL_MT_POP_GUARD",
      "title": "Montana election report in the Daily Eugene Guard, November 23, 1892 (PDF)",
      "publisher": "Daily Eugene Guard · University of Oregon Libraries, Historic Oregon Newspapers",
      "kind": "Newspaper dispatch",
      "url": "https://oregonnews.uoregon.edu/lccn/sn96088106/1892-11-23/ed-1/seq-1.pdf",
      "description": "The Helena item on the front page claims Knowles had beaten both opponents. That report was wrong. Compare Ward’s figures and the Montana Historical Society biography.",
      "profiles": [
        "People’s Party of Montana"
      ]
    },
    {
      "id": "LOCAL_MT_POP_INTELLIGENCER",
      "title": "A Woman for Attorney General, November 23, 1892, p. 2 (PDF)",
      "publisher": "Anderson Intelligencer · University of South Carolina Libraries",
      "kind": "Newspaper account",
      "url": "https://historicnewspapers.sc.edu/lccn/sn84026965/1892-11-23/ed-1/seq-2.pdf",
      "description": "A story datelined Helena, November 12, incorrectly describes Knowles as the winner. Its reported lead differs from the Oregon newspaper’s account.",
      "profiles": [
        "People’s Party of Montana"
      ]
    },
    {
      "id": "LOCAL_MT_POP_TALLY",
      "title": "The Winning of Woman Suffrage in Montana, 1892 vote comparison (PDF)",
      "publisher": "Doris Buck Ward · Montana State University, 1974",
      "kind": "Historical scholarship",
      "url": "https://scholarworks.montana.edu/server/api/core/bitstreams/b087bf2b-8f68-48c3-ac61-57c692222a47/content#page=46",
      "description": "Read PDF pages 46–47 together. Ward compares conflicting reports with the results in Ellis Waldron’s study and gives the order of finish and votes for all three candidates.",
      "profiles": [
        "People’s Party of Montana"
      ]
    },
    {
      "id": "LOCAL_MT_POP_BATES",
      "title": "Meet Ella Knowles, Class of 1884",
      "publisher": "Jay Burns · Bates College",
      "kind": "Biographical research",
      "url": "https://www.bates.edu/news/2018/03/21/meet-ella-knowles-bates-most-dangerous-alumna/",
      "description": "The college compares her vote with that of the candidate for governor. Its count for Knowles exceeds Ward’s by one vote. Both place her third.",
      "profiles": [
        "People’s Party of Montana"
      ]
    },
    {
      "id": "LOCAL_MT_POP_DELEGATE",
      "title": "Ella Knowles Haskell and the St. Louis convention (PDF)",
      "publisher": "Montana Historical Society",
      "kind": "Biographical sketch",
      "url": "https://mths.mt.gov/education/Montanans/Haskell.pdf",
      "description": "A short account of her legal work, her role in the attorney general’s office and her selection as a national convention delegate.",
      "profiles": [
        "People’s Party of Montana"
      ]
    },
    {
      "id": "LOCAL_MT_POP_HOUSE",
      "title": "The at-large House race in Montana in 1894 (PDF)",
      "publisher": "Official Congressional Directory · January 15, 1896",
      "kind": "Congressional election record",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1896-01-15/pdf/CDIR-1896-01-15.pdf#page=82",
      "description": "Charles Hartman’s Montana entry gives the count for Smith and the other challengers. The state’s register of governors supplies Smith’s full name.",
      "profiles": [
        "People’s Party of Montana"
      ]
    },
    {
      "id": "LOCAL_MT_POP_SMITH",
      "title": "Robert B. Smith, governor from 1897 to 1901",
      "publisher": "Montana Historical Society · Former Montana Governors",
      "kind": "Executive register",
      "url": "https://mhs.mt.gov/education/capitol/governors",
      "description": "The entry distinguishes Smith’s 1894 run for Congress from his Democratic nomination and Populist backing for governor.",
      "profiles": [
        "People’s Party of Montana"
      ]
    },
    {
      "id": "LOCAL_MT_POP_PICTURE",
      "title": "Robert Burns Smith in the Montana Horticultural Society proceedings",
      "publisher": "Rocky Mountain Husbandman, Great Falls · Wikimedia Commons",
      "kind": "Printed portrait",
      "url": "https://commons.wikimedia.org/wiki/File:Robert_Burns_Smith_(Montana_Governor).jpg",
      "description": "A portrait printed after page eight of the 1907 proceedings. The catalog identifies the publisher but leaves the photographer unnamed.",
      "profiles": [
        "People’s Party of Montana"
      ]
    },
    {
      "id": "LOCAL_MT_POP_SEATS",
      "title": "Montana House and Senate party numbers since 1889",
      "publisher": "Montana Legislature",
      "kind": "Legislative statistics",
      "url": "https://www.legmt.gov/statistics/party/",
      "description": "Compare 1893, 1895 and 1897. The legislature’s table uses both Populist and People’s for the members of the party.",
      "profiles": [
        "People’s Party of Montana"
      ]
    },
    {
      "id": "LOCAL_MT_POP_GUIDE",
      "title": "Montana legislative timeline, 1893–1899, p. 27 (PDF)",
      "publisher": "Montana Legislature · 2019 Guide to the Montana Legislature",
      "kind": "Legislative history",
      "url": "https://archive.legmt.gov/content/about-the-legislature/2019guide-montana-legislature.pdf#page=27",
      "description": "The timeline combines both houses for the 1897 session, counting 50 Democrats, 20 Republicans and 21 Populists.",
      "profiles": [
        "People’s Party of Montana"
      ]
    },
    {
      "id": "LOCAL_MT_POP_MINES",
      "title": "Populists and mine safety in Montana, printed p. 84 (PDF)",
      "publisher": "Tammie Adams, editor · Bureau of Land Management, The Road to Garnet’s Gold",
      "kind": "Regional history",
      "url": "https://www.govinfo.gov/content/pkg/GOVPUB-I53-PURL-gpo159395/pdf/GOVPUB-I53-PURL-gpo159395.pdf#page=92",
      "description": "Describes the alliance’s policy interests and introduces an 1898 letter from the Garnet Mining News.",
      "profiles": [
        "People’s Party of Montana"
      ]
    },
    {
      "id": "LOCAL_MT_POP_LETTER",
      "title": "A Garnet reader sizes up the political parties, printed p. 85 (PDF)",
      "publisher": "Garnet Mining News · reprinted by the Bureau of Land Management",
      "kind": "Newspaper letter",
      "url": "https://www.govinfo.gov/content/pkg/GOVPUB-I53-PURL-gpo159395/pdf/GOVPUB-I53-PURL-gpo159395.pdf#page=93",
      "description": "An unidentified correspondent lampoons the Populists, Silver Republicans and other parties. It is a partisan impression of the campaigns.",
      "profiles": [
        "People’s Party of Montana"
      ]
    },
    {
      "id": "LOCAL_MT_POP_RALLY",
      "title": "Governor Smith at the miners’ union hall, printed p. 86 (PDF)",
      "publisher": "Tammie Adams, editor · Bureau of Land Management, The Road to Garnet’s Gold",
      "kind": "Local history",
      "url": "https://www.govinfo.gov/content/pkg/GOVPUB-I53-PURL-gpo159395/pdf/GOVPUB-I53-PURL-gpo159395.pdf#page=94",
      "description": "Recounts a visit to Garnet in 1898, the size of the precinct and the decision of mine operators to let employees attend.",
      "profiles": [
        "People’s Party of Montana"
      ]
    },
    {
      "id": "LOCAL_WA_SEA_PP_LEGATION",
      "title": "Cheng Tsao Ju to Thomas F. Bayard, October 17, 1885",
      "publisher": "Chinese Legation · U.S. Department of State, Office of the Historian",
      "kind": "Diplomatic correspondence",
      "url": "https://history.state.gov/historicaldocuments/frus1885/d137",
      "description": "Foreign Relations, 1885, document 137. The Chinese minister relays merchants’ warnings about a public deadline for leaving Washington Territory.",
      "profiles": [
        "People’s Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_WA_SEA_PP_PLEA",
      "title": "Owyang Ming’s telegram of November 6, 1885",
      "publisher": "Chinese consulate in San Francisco · U.S. Department of State",
      "kind": "Diplomatic correspondence",
      "url": "https://history.state.gov/historicaldocuments/frus1885/d144",
      "description": "Enclosed in document 144 the following day. The consul reports demands that people leave Seattle and appeals for protection.",
      "profiles": [
        "People’s Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_WA_SEA_PP_PAPER",
      "title": "The Seattle Daily Post-Intelligencer reports on the roundup, February 9, 1886 (PDF)",
      "publisher": "Seattle Daily Post-Intelligencer · HistoryLink waterfront curriculum",
      "kind": "Newspaper account",
      "url": "https://www.historylink.org/Content/education/downloads/WaterfrontCurriculum.pdf#page=44",
      "description": "Text set 2, document C. A newspaper account of the wagons, the steamer and the officers at the dock. The headline reflects the newspaper’s interpretation.",
      "profiles": [
        "People’s Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_WA_SEA_PP_DOCK",
      "title": "On the Wharf, March 1886",
      "publisher": "The West Shore · Wikimedia Commons",
      "kind": "Period illustration",
      "url": "https://commons.wikimedia.org/wiki/File%3AAnti_Chinese_riot_-_Seattle%2C_On_the_Wharf.jpg",
      "description": "One panel of a sequence published the following month. The scene shows people and bundles beside a vessel at Seattle’s waterfront.",
      "profiles": [
        "People’s Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_WA_SEA_PP_SQUIRE",
      "title": "Ida Remington Squire’s account, February 7–14, 1886 (PDF)",
      "publisher": "Ida Remington Squire · HistoryLink and University of Washington Libraries",
      "kind": "Eyewitness account",
      "url": "https://www.historylink.org/Content/education/downloads/WaterfrontCurriculum.pdf#page=45",
      "description": "Text set 2, document D. The territorial governor’s wife describes the crowd and what she could see from the Occidental Hotel.",
      "profiles": [
        "People’s Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_WA_SEA_PP_STREET",
      "title": "The anti-Chinese riot at Seattle, Washington Territory",
      "publisher": "Harper’s Weekly · Museum of History & Industry, 7160 · Wikimedia Commons",
      "kind": "Period illustration",
      "url": "https://commons.wikimedia.org/wiki/File%3AAnti-Chinese_riots_in_Seattle%2C_1886_%28MOHAI_7160%29.jpg",
      "description": "Three scenes published March 6, 1886. The museum reproduction omits the printed artist line, preserved on the full page.",
      "profiles": [
        "People’s Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_WA_SEA_PP_BYLINE",
      "title": "Harper’s Weekly, page 157 with the original artist credit (PDF)",
      "publisher": "City of Seattle · Chinese American Legacy Art Project",
      "kind": "Illustrated newspaper page",
      "url": "https://www.seattle.gov/Documents/Departments/Neighborhoods/HistoricPreservation/HistoricDistricts/PioneerSquare/MeetingDocuments/Chinese_America_Legacy_Art_Project.pdf#page=3",
      "description": "The caption names W. P. Snyder and credits the Seattle sketches to J. F. Whiting. It identifies the ship and courthouse scenes.",
      "profiles": [
        "People’s Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_WA_SEA_PP_ORDER",
      "title": "Proclamation 275, Washington Territory, February 9, 1886",
      "publisher": "Grover Cleveland · American Presidency Project, UC Santa Barbara",
      "kind": "Presidential proclamation",
      "url": "https://www.presidency.ucsb.edu/documents/proclamation-275-intent-use-force-against-unlawful-assemblages-the-territory-washington",
      "description": "The president directs unlawful assemblies to disperse by the evening of February 10.",
      "profiles": [
        "People’s Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_WA_SEA_PP_EVENTS",
      "title": "Anti-Chinese Activism in Seattle",
      "publisher": "Walt Crowley · HistoryLink, essay 1057",
      "kind": "Local history",
      "url": "https://www.historylink.org/File/1057",
      "description": "Traces Seattle’s Chinese community, the drive to expel its residents and the violence when guards escorted people back from the dock.",
      "profiles": [
        "People’s Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_WA_SEA_PP_CHIN",
      "title": "Chin Gee Hee and the protection of Seattle’s Chinese community",
      "publisher": "Lina Chen · HistoryLink, essay 23547",
      "kind": "Biography",
      "url": "https://historylink.org/File/23547",
      "description": "Reconstructs the merchant’s efforts to feed refugees, document losses and seek protection through Chinese diplomatic channels.",
      "profiles": [
        "People’s Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_WA_SEA_PP_OFFICE",
      "title": "Chin Gee Hee at the Quong Tuck Company, about 1904",
      "publisher": "Asahel Curtis · University of Washington Libraries, Special Collections · Wikimedia Commons",
      "kind": "Photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Chin_Gee_Hee_(CURTIS_1435).jpeg",
      "description": "Curtis collection, 1435. A later view of the Seattle merchant who helped residents make claims after the expulsion.",
      "profiles": [
        "People’s Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_WA_SEA_PP_RACE",
      "title": "William H. Shoudy defeats Arthur A. Denny, July 12, 1886",
      "publisher": "Cassandra Tate · HistoryLink, essay 2786",
      "kind": "Election history",
      "url": "https://www.historylink.org/File/2786",
      "description": "Identifies the two organizations, their positions on expulsion and the council contest. Its reported margin differs from the city’s tabulation.",
      "profiles": [
        "People’s Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_WA_SEA_PP_SHOUDY",
      "title": "William H. Shoudy, Seattle mayor",
      "publisher": "Seattle Municipal Archives · portrait reproduced via Wikimedia Commons",
      "kind": "Portrait",
      "url": "https://commons.wikimedia.org/wiki/File:William_H_Shoudy.jpg",
      "description": "Seattle Municipal Archives 12265, also reproduced in Cassandra Tate’s account. The Commons record supplies the license for this copy.",
      "profiles": [
        "People’s Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_WA_SEA_PP_DENNY",
      "title": "Arthur A. Denny, engraved portrait published in 1903",
      "publisher": "Henry Taylor, Jr. · Lewis Publishing Company · Wikimedia Commons",
      "kind": "Engraving",
      "url": "https://commons.wikimedia.org/wiki/File%3AArthur_Denny_01.jpg",
      "description": "From a volume of memoirs and biographies of Seattle and King County residents. The source names the engraver and leaves the photographer unidentified.",
      "profiles": [
        "People’s Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_WA_SEA_PP_TERMS",
      "title": "Seattle mayors from 1869 to 1890",
      "publisher": "Seattle Municipal Archives",
      "kind": "City register",
      "url": "https://www.seattle.gov/city-archives/seattle-facts/city-officials/mayors/mayors-1869-1890",
      "description": "Lists party affiliations and dates when terms began, including the transition from Shoudy to Thomas Minor.",
      "profiles": [
        "People’s Party of Seattle"
      ]
    },
    {
      "id": "LOCAL_KS_OSK_RETURNS",
      "title": "A First, Women Govern Oskaloosa, Kansas, 1888–89",
      "publisher": "Jane Hoskinson · Jefferson County Jayhawkers and Forgotten Freestaters",
      "kind": "Local history and newspaper transcriptions",
      "url": "https://jeffersonjayhawkers.com/2020/12/29/a-first-women-govern-oskaloosa-kansas-1888-89/",
      "description": "Includes the April 7, 1888 returns in note 2, the local debate over reelection, portraits from the Chicago Tribune and a retrospective by Ailee Decker Henry.",
      "profiles": [
        "Women’s Ticket of Oskaloosa"
      ]
    },
    {
      "id": "LOCAL_KS_OSK_LOCAL",
      "title": "Kansas and the 19th Amendment",
      "publisher": "National Park Service",
      "kind": "Public history",
      "url": "https://www.nps.gov/articles/kansas-and-the-19th-amendment.htm",
      "description": "Distinguishes municipal suffrage in 1887 from the broader state vote Kansas women won in 1912.",
      "profiles": [
        "Women’s Ticket of Oskaloosa"
      ]
    },
    {
      "id": "LOCAL_KS_OSK_ARGONIA",
      "title": "Susanna Salter House",
      "publisher": "National Park Service",
      "kind": "Historic site history",
      "url": "https://www.nps.gov/places/susanna-salter-house.htm",
      "description": "Locates the previous year’s mayoral election in Argonia and explains when Salter learned of her candidacy.",
      "profiles": [
        "Women’s Ticket of Oskaloosa"
      ]
    },
    {
      "id": "LOCAL_KS_OSK_PRESS",
      "title": "Susanna Madora Salter, First Woman Mayor",
      "publisher": "Monroe Billington · Kansas Historical Quarterly, Autumn 1954",
      "kind": "Historical scholarship",
      "url": "https://www.kansashistory.gov/p/kansas-historical-quarterly-susanna-madora-salter/13106",
      "description": "Compares contemporary reactions to women governing Argonia, Syracuse and Oskaloosa, including criticism in the national press.",
      "profiles": [
        "Women’s Ticket of Oskaloosa"
      ]
    },
    {
      "id": "LOCAL_KS_OSK_SLATE",
      "title": "Women Officeholders in Kansas, 1872–1912, p. 52 (PDF)",
      "publisher": "Lorraine A. Gehring · Kansas History, Summer 1986",
      "kind": "Historical scholarship",
      "url": "https://www.kansashistory.gov/publicat/history/1986summer_gehring.pdf#page=5",
      "description": "Discusses the coalition behind the ticket, the candidates’ affiliations and the return of a second council.",
      "profiles": [
        "Women’s Ticket of Oskaloosa"
      ]
    },
    {
      "id": "LOCAL_KS_OSK_LEAGUE",
      "title": "Oskaloosa City Council, p. 143 (PDF)",
      "publisher": "League of Kansas Municipalities · Kansas Government Journal, May 2012",
      "kind": "Municipal history",
      "url": "https://cdn.ymaws.com/www.lkm.org/resource/resmgr/Files/Kansas_Government_Journal/2012/2012-05.pdf#page=7",
      "description": "Identifies the women in an 1888 group portrait and explains who stayed on the second ticket.",
      "profiles": [
        "Women’s Ticket of Oskaloosa"
      ]
    },
    {
      "id": "LOCAL_KS_OSK_PRINT",
      "title": "The Latest Kansas Innovation, April 21, 1888",
      "publisher": "Frank Leslie’s Illustrated Newspaper · Ann Lewis Women’s Suffrage Collection",
      "kind": "Newspaper clipping",
      "url": "https://lewissuffragecollection.omeka.net/items/show/930",
      "description": "Catalog record ALMS.1888.02 describes the contemporary report, the six officeholders and the dispute over public improvements.",
      "profiles": [
        "Women’s Ticket of Oskaloosa"
      ]
    },
    {
      "id": "LOCAL_KS_OSK_VIEW",
      "title": "Oskaloosa mayor, council and view of the town",
      "publisher": "Frank Leslie’s Illustrated Newspaper · via Wikimedia Commons",
      "kind": "Newspaper engraving",
      "url": "https://commons.wikimedia.org/wiki/File%3AOskaloosa_Kansas_mayor_and_council_1888.jpg",
      "description": "The April 21 illustration sets two rows of portraits around a view of Oskaloosa. The clipping catalog and local returns establish Lowman’s surname.",
      "profiles": [
        "Women’s Ticket of Oskaloosa"
      ]
    },
    {
      "id": "LOCAL_KS_OSK_LIFE",
      "title": "Mary D. Lowman in A Woman of the Century",
      "publisher": "Frances E. Willard and Mary A. Livermore, editors · 1893, via Wikisource",
      "kind": "Contemporary biography",
      "url": "https://en.wikisource.org/wiki/Woman_of_the_Century/Mary_D._Lowman",
      "description": "Describes Lowman’s work before the election and the state of municipal finances at the beginning and end of the first year.",
      "profiles": [
        "Women’s Ticket of Oskaloosa"
      ]
    },
    {
      "id": "LOCAL_KS_OSK_PORTRAIT",
      "title": "Mary D. Lowman, A Woman of the Century, p. 476",
      "publisher": "Charles Wells Moulton · 1893, via Wikimedia Commons",
      "kind": "Biographical portrait",
      "url": "https://commons.wikimedia.org/wiki/File:Mary_D._Loman_ca_1893.jpg",
      "description": "Portrait published alongside the sketch of Lowman after her two terms in office.",
      "profiles": [
        "Women’s Ticket of Oskaloosa"
      ]
    },
    {
      "id": "LOCAL_UT_KAN_ELECTION",
      "title": "How Kanab’s 1911 all-women town council went from “disgusted” to making history",
      "publisher": "Payton Davis and Lauren Fields · Deseret News",
      "kind": "Historical reporting",
      "url": "https://www.deseret.com/2018/3/23/20642137/how-kanab-s-1911-all-women-town-council-went-from-disgusted-to-making-history/",
      "description": "Reproduces Chamberlain’s accounts of how men at the polls made up the ticket and how the women decided to serve.",
      "profiles": [
        "Women’s Ticket of Kanab"
      ]
    },
    {
      "id": "LOCAL_UT_KAN_VOTE",
      "title": "Women’s Suffrage in Utah",
      "publisher": "Jean Bickmore White · Utah History Encyclopedia, History to Go",
      "kind": "State history",
      "url": "https://historytogo.utah.gov/post/womens-suffrage-utah/",
      "description": "Traces the territorial franchise, its repeal by Congress and the state constitutional guarantee of voting and officeholding.",
      "profiles": [
        "Women’s Ticket of Kanab"
      ]
    },
    {
      "id": "LOCAL_UT_KAN_DEBATE",
      "title": "Women’s Suffrage Primary Source Set",
      "publisher": "Utah Division of Archives and Records Service",
      "kind": "Archival documents",
      "url": "https://archives.utah.gov/get-involved/educator-resources/primary-suffrage/",
      "description": "Includes petitions and opposing arguments over suffrage at the 1895 constitutional convention.",
      "profiles": [
        "Women’s Ticket of Kanab"
      ]
    },
    {
      "id": "LOCAL_UT_KAN_CHAIR",
      "title": "An Example of Women in Politics, p. 865 (PDF)",
      "publisher": "Mary W. Howard · Improvement Era, July 1914, via Internet Archive",
      "kind": "Published letter",
      "url": "https://archive.org/download/improvementera1709unse/improvementera1709unse.pdf#page=63",
      "description": "Opening of the October 19, 1913 letter to Susa Young Gates. The chair recalls the bonds, resistance at home and the board’s first action.",
      "profiles": [
        "Women’s Ticket of Kanab"
      ]
    },
    {
      "id": "LOCAL_UT_KAN_NAMES",
      "title": "Kanab Residents Chose Women to Run Their Town in 1912",
      "publisher": "W. Paul Reeve · History Blazer, Utah History to Go",
      "kind": "State history",
      "url": "https://historytogo.utah.gov/post/kanab-residents-chose-women/",
      "description": "Explains the chair’s two names, identifies the January 1912 administration and describes the change in membership.",
      "profiles": [
        "Women’s Ticket of Kanab"
      ]
    },
    {
      "id": "LOCAL_UT_KAN_GROUP",
      "title": "Mary Chamberlain and the Kanab town council, about 1912",
      "publisher": "Church History Library · via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Mary_Chamberlain_council.png",
      "description": "Identifies the five women from left to right. A print of the group appears on page 866 of the July 1914 Improvement Era.",
      "profiles": [
        "Women’s Ticket of Kanab"
      ]
    },
    {
      "id": "LOCAL_UT_KAN_CIVIC",
      "title": "Civic Minded Women of Kanab Make History",
      "publisher": "Megan van Frank · Utah Humanities, Beehive Archive",
      "kind": "Public history",
      "url": "https://stories.utahhumanities.org/item/1277",
      "description": "Discusses regulation of merchants, animals and games and documents the town’s return to an all-male board.",
      "profiles": [
        "Women’s Ticket of Kanab"
      ]
    },
    {
      "id": "LOCAL_UT_KAN_WORK",
      "title": "An Example of Women in Politics, p. 866 (PDF)",
      "publisher": "Mary W. Howard · Improvement Era, July 1914, via Internet Archive",
      "kind": "Photograph and published letter",
      "url": "https://archive.org/download/improvementera1709unse/improvementera1709unse.pdf#page=64",
      "description": "Items six through ten list cemetery deeds, bridges, the dike, forced relocation and prizes for street cleaning.",
      "profiles": [
        "Women’s Ticket of Kanab"
      ]
    },
    {
      "id": "LOCAL_UT_KAN_MAIL",
      "title": "An Example of Women in Politics, p. 867 (PDF)",
      "publisher": "Mary W. Howard · Improvement Era, July 1914, via Internet Archive",
      "kind": "Published letter",
      "url": "https://archive.org/download/improvementera1709unse/improvementera1709unse.pdf#page=65",
      "description": "Details the liquor cases, the appeal to federal postal authorities and the September 1913 fruit festival.",
      "profiles": [
        "Women’s Ticket of Kanab"
      ]
    },
    {
      "id": "LOCAL_UT_KAN_FAMILY",
      "title": "An Example of Women in Politics, p. 868 (PDF)",
      "publisher": "Mary W. Howard · Improvement Era, July 1914, via Internet Archive",
      "kind": "Photograph and published letter",
      "url": "https://archive.org/download/improvementera1709unse/improvementera1709unse.pdf#page=66",
      "description": "The chair closes her letter with a description of paid and domestic work and explains the age of the family portrait.",
      "profiles": [
        "Women’s Ticket of Kanab"
      ]
    },
    {
      "id": "LOCAL_UT_KAN_ROADS",
      "title": "Historic and Architectural Resources of Kanab, Utah, section E (PDF)",
      "publisher": "Korral Broschinsky · Kanab Heritage Council, National Park Service",
      "kind": "National Register documentation",
      "url": "https://npgallery.nps.gov/GetAsset/e46aa8ce-d470-4e83-bf99-1450c0167f03#page=4",
      "description": "Places the council in a period of growing motor tourism, new services and road construction.",
      "profiles": [
        "Women’s Ticket of Kanab"
      ]
    },
    {
      "id": "LOCAL_OR_YON_PORCH",
      "title": "Election Plan Kept Secret by Women, November 10, 1920, p. 4 (PDF)",
      "publisher": "Morning Oregonian · University of Oregon Libraries",
      "kind": "Newspaper interview and photograph",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1920-11-10/ed-1/seq-4.pdf",
      "description": "The report at upper left quotes Burt and Lasswell. Peret’s group portrait in the adjoining columns identifies the women in seating order.",
      "profiles": [
        "Women’s Ticket of Yoncalla"
      ]
    },
    {
      "id": "LOCAL_OR_YON_EXHIBIT",
      "title": "Yoncalla City Council, Oregon Women Vote!",
      "publisher": "University of Oregon Libraries · Douglas County Museum",
      "kind": "Archival exhibition",
      "url": "https://expo.uoregon.edu/spotlight/100th-anniversary-of-suffrage/feature/yoncalla-city-council",
      "description": "Includes another pose from the group sitting and summarizes the council’s work on sidewalks, lighting and temperance.",
      "profiles": [
        "Women’s Ticket of Yoncalla"
      ]
    },
    {
      "id": "LOCAL_OR_YON_SURVEY",
      "title": "Oregon Women’s Labor History, p. 28 (PDF)",
      "publisher": "Northwest Vernacular and SJM Cultural Resources · Oregon State Historic Preservation Office",
      "kind": "Historical survey",
      "url": "https://www.oregon.gov/oprd/OH/Documents/OR_WomensLaborHistory.pdf#page=32",
      "description": "Reproduces the photograph and newspaper caption with the issue date and page number.",
      "profiles": [
        "Women’s Ticket of Yoncalla"
      ]
    },
    {
      "id": "LOCAL_OR_YON_VOTE",
      "title": "The 1912 Election",
      "publisher": "Oregon Secretary of State · Oregon State Archives",
      "kind": "Election returns",
      "url": "https://sos.oregon.gov/archives/exhibits/pages/1912-election.aspx",
      "description": "The statewide measure table lists the votes for and against equal suffrage in November 1912.",
      "profiles": [
        "Women’s Ticket of Yoncalla"
      ]
    },
    {
      "id": "LOCAL_OR_YON_TIME",
      "title": "Significant Events in the History of Oregon Women and Citizenship",
      "publisher": "Kimberly Jensen · Century of Action, Oregon Women Vote",
      "kind": "Historical chronology",
      "url": "https://centuryofaction.org/timeline/",
      "description": "Places Oregon’s ratification of the Nineteenth Amendment and the Yoncalla election in the same year.",
      "profiles": [
        "Women’s Ticket of Yoncalla"
      ]
    },
    {
      "id": "LOCAL_OR_YON_FRONT",
      "title": "Women of Yoncalla Capture All Offices, November 6, 1920, p. 1 (PDF)",
      "publisher": "Morning Oregonian · University of Oregon Libraries",
      "kind": "Contemporary newspaper",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1920-11-06/ed-1/seq-1.pdf",
      "description": "The Yoncalla dispatch lists the candidates and the grievances raised in women’s meetings before election day.",
      "profiles": [
        "Women’s Ticket of Yoncalla"
      ]
    },
    {
      "id": "LOCAL_OR_YON_SALEM",
      "title": "Feminism Captures City of Yoncalla, November 6, 1920, p. 1 (PDF)",
      "publisher": "Oregon Statesman · University of Oregon Libraries",
      "kind": "Contemporary newspaper",
      "url": "https://oregonnews.uoregon.edu/lccn/sn85042470/1920-11-06/ed-1/seq-1.pdf",
      "description": "The Salem paper printed a similar account of the campaign, its complaints and the victorious ticket.",
      "profiles": [
        "Women’s Ticket of Yoncalla"
      ]
    },
    {
      "id": "LOCAL_OR_YON_HANDOVER",
      "title": "Women Take Over Government Reins When Men Resign, December 8, 1920, p. 2 (PDF)",
      "publisher": "Oregon Daily Journal · University of Oregon Libraries",
      "kind": "Contemporary newspaper",
      "url": "https://oregonnews.uoregon.edu/lccn/sn85042444/1920-12-08/ed-1/seq-2.pdf",
      "description": "Reports the early transfer of power, the departing officials’ offer of support and a different account of the contest.",
      "profiles": [
        "Women’s Ticket of Yoncalla"
      ]
    },
    {
      "id": "LOCAL_OR_YON_RECORDS",
      "title": "We Can’t Do Much Worse Than the Men, October 9, 2016",
      "publisher": "Kate Torgovnick May · The Atlantic, republished by Yahoo News",
      "kind": "Historical reporting and interviews",
      "url": "https://www.yahoo.com/news/t-much-worse-men-110000419.html",
      "description": "Compares newspapers with local records, Yoncalla Historical Society recollections and interviews with Doris Means and Shannon Applegate.",
      "profiles": [
        "Women’s Ticket of Yoncalla"
      ]
    },
    {
      "id": "LOCAL_OR_YON_LIST",
      "title": "Oregon Women’s Labor History, chronology for 1920 (PDF)",
      "publisher": "Northwest Vernacular and SJM Cultural Resources · Oregon State Historic Preservation Office",
      "kind": "Historical chronology",
      "url": "https://www.oregon.gov/oprd/OH/Documents/OR_WomensLaborHistory.pdf#page=156",
      "description": "Lists the four council members and mayor, with the alternative spelling Hanan for one surname.",
      "profiles": [
        "Women’s Ticket of Yoncalla"
      ]
    },
    {
      "id": "LOCAL_IL_BM_SPLIT",
      "title": "Roosevelt Returns",
      "publisher": "Jacob K. Friefeld · Abraham Lincoln Presidential Library and Museum",
      "kind": "Historical essay",
      "url": "https://presidentlincoln.illinois.gov/Blog/Posts/26/Illinois-History/2020/8/Roosevelt-Returns/blog-post/",
      "description": "Explains the Republican split and the Progressive presidential convention in Chicago in August 1912.",
      "profiles": [
        "Progressive Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_BM_FUNK",
      "title": "Frank Hamilton Funk of Illinois",
      "publisher": "Office of the Historian · U.S. House of Representatives",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/People/Detail/13513?current_search_qs=%3FCommand%3DState%26CurrentPage%3D162%26PreviousSearch%3DSearch%252cLastName%252c%252c%252c%252c%252cFalse%252cFalse%252cFalse%252c%252cState%26ResultType%3DList%26SortOrder%3DState",
      "description": "Records Funk’s campaign for governor, chairmanship of the 1912 and 1916 delegations and later election as a Republican.",
      "profiles": [
        "Progressive Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_BM_TRADE",
      "title": "Frank H. Funk, August 15, 1912, p. 66",
      "publisher": "American Elevator and Grain Trade · via Wikimedia Commons",
      "kind": "Trade journal portrait",
      "url": "https://commons.wikimedia.org/wiki/File:American_Elevator_and_Grain_Trade,_August_15,_1912_p._66.jpg",
      "description": "The center column features Funk just after the Chicago convention, with a portrait beneath his name.",
      "profiles": [
        "Progressive Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_BM_DUNNE",
      "title": "Dunne Wins in Illinois, November 6, 1912, p. 4 (PDF)",
      "publisher": "Morning Oregonian · University of Oregon Libraries",
      "kind": "Election reporting",
      "url": "https://oregonnews.uoregon.edu/lccn/sn83025138/1912-11-06/ed-1/seq-4.pdf",
      "description": "Reports the Democratic victory for governor in Illinois alongside results from other states.",
      "profiles": [
        "Progressive Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_BM_WEEK",
      "title": "Margaret Dreier Robins to Jane Addams, October 17, 1912",
      "publisher": "Jane Addams Digital Edition · Ramapo College of New Jersey",
      "kind": "Campaign correspondence",
      "url": "https://digital.janeaddams.ramapo.edu/items/show/5473",
      "description": "Lists speakers, wards, shop meetings and the appearance of Gifford Pinchot in Evanston.",
      "profiles": [
        "Progressive Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_BM_ROUTE",
      "title": "Margaret Dreier Robins to Jane Addams, October 31, 1912",
      "publisher": "Jane Addams Digital Edition · Ramapo College of New Jersey",
      "kind": "Campaign correspondence",
      "url": "https://digital.janeaddams.ramapo.edu/items/show/6827",
      "description": "The itinerary for October 24–31 follows speakers between Chicago neighborhoods and towns elsewhere in Illinois.",
      "profiles": [
        "Progressive Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_BM_SKETCH",
      "title": "Margaret Dreier Robins, May 19, 1910",
      "publisher": "Marguerite Martyn · St. Louis Post-Dispatch, via Wikimedia Commons",
      "kind": "Newspaper illustration",
      "url": "https://commons.wikimedia.org/wiki/File:Sketch_by_Marguerite_Martyn_of_labor_leader_Margaret_Dreier_Robins,_1910.jpg",
      "description": "Martyn’s signed sketch depicts the labor organizer two years before her letters from Progressive headquarters.",
      "profiles": [
        "Progressive Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_BM_REPORT",
      "title": "Margaret Dreier Robins to Jane Addams, November 5, 1912",
      "publisher": "Jane Addams Digital Edition · Ramapo College of New Jersey",
      "kind": "Committee report",
      "url": "https://digital.janeaddams.ramapo.edu/items/show/6921",
      "description": "The election-day summary lists towns, speakers, staff, languages of campaign literature, fundraising methods and performances by a chorus.",
      "profiles": [
        "Progressive Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_BM_NEXT",
      "title": "Margaret Dreier Robins and Ellida P. Bentley to Jane Addams, November 26, 1912",
      "publisher": "Jane Addams Digital Edition · Ramapo College of New Jersey",
      "kind": "Organizing circular",
      "url": "https://digital.janeaddams.ramapo.edu/items/show/6131",
      "description": "Invites women to plan a state bureau of education and a legislative program in the Red Room of the Hotel La Salle.",
      "profiles": [
        "Progressive Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_BM_ADDAMS",
      "title": "Jane Addams, Bain News Service portrait",
      "publisher": "George Grantham Bain Collection · Library of Congress, via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Jane_Addams_-_Bain_News_Service.jpg",
      "description": "The image record identifies Addams and discusses the uncertain year on the negative, cataloged as ggbain.39054.",
      "profiles": [
        "Progressive Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_BM_CITY",
      "title": "Congressional Directory, December 1913, Illinois Tenth District (PDF)",
      "publisher": "U.S. Congress · Government Publishing Office",
      "kind": "Congressional directory",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1913-12-01/pdf/CDIR-1913-12-01.pdf#page=48",
      "description": "Charles M. Thomson’s entry traces his Chicago council campaigns and gives the three leading vote totals for Congress.",
      "profiles": [
        "Progressive Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_BM_COUNTY",
      "title": "Congressional Directory, December 1913, Illinois Twelfth District (PDF)",
      "publisher": "U.S. Congress · Government Publishing Office",
      "kind": "Congressional directory",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1913-12-01/pdf/CDIR-1913-12-01.pdf#page=49",
      "description": "Lists six counties, Hinebaugh’s break with his former party and the vote for each of the three leading candidates.",
      "profiles": [
        "Progressive Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_BM_THOMSON",
      "title": "Charles Marsh Thomson of Illinois",
      "publisher": "Office of the Historian · U.S. House of Representatives",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/People/Detail/22910",
      "description": "Documents Thomson’s service on the Chicago council, his Progressive term in Congress and his 1914 defeat.",
      "profiles": [
        "Progressive Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_BM_HINE",
      "title": "William Henry Hinebaugh of Illinois",
      "publisher": "Office of the Historian · U.S. House of Representatives",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/People/Detail/15067?current_search_qs=%3FCommand%3DLast%2BName%26CurrentPage%3D412%26PreviousSearch%3DSearch%252cLastName%252c%252c%252c%252c%252cFalse%252cFalse%252cFalse%252c%252cLastName%26ResultType%3DGrid%26SearchIn%3DLastName%26ShowN%3D%26SortOrder%3DLastName%26Term%3DSearch",
      "description": "Documents the county judge’s resignation from the Republican committee and his congressional service.",
      "profiles": [
        "Progressive Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_BM_JUDGE",
      "title": "William H. Hinebaugh, studio portrait",
      "publisher": "Harris & Ewing · Library of Congress, via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:WilliamHHinebaugh.jpg",
      "description": "The photograph identifies the former LaSalle County judge who represented the Twelfth District.",
      "profiles": [
        "Progressive Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_BM_LAW",
      "title": "Illinois Suffrage Act, June 26, 1913",
      "publisher": "Illinois State Archives · Illinois Secretary of State",
      "kind": "Enrolled law and historical note",
      "url": "https://www.ilsos.gov/departments/archives/online-exhibits/100-documents/1913-il-suffarge-act.html",
      "description": "Explains which offices women could vote for and why state and federal legislative races remained beyond the act.",
      "profiles": [
        "Progressive Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_IL_BM_SENATE",
      "title": "Official Vote of Illinois, November 3, 1914, summary of general vote (PDF)",
      "publisher": "Lewis G. Stevenson · Illinois Secretary of State, Illinois State Board of Elections",
      "kind": "Official returns",
      "url": "https://www.elections.il.gov/DocDisplay.aspx?doc=Downloads/ElectionOperations/VoteTotals/Archived/1914/GE%201914.pdf#page=4",
      "description": "The Senate table separates Cook County and downstate votes, lists the counties carried and records the plurality.",
      "profiles": [
        "Progressive Party of Illinois"
      ]
    },
    {
      "id": "LOCAL_PA_WASH_NAME",
      "title": "Adventure in Reform, Pennsylvania ballot names, p. 19 (PDF)",
      "publisher": "John Allen Gable · Grey Towers Lecture Series, 1986, Forest History Society",
      "kind": "Historical scholarship",
      "url": "https://foresthistory.org/wp-content/uploads/2020/02/Pinchot_Gifford_3.pdf#page=86",
      "description": "Explains why organizers adopted Washington and distinguishes that organization from related ballot names.",
      "profiles": [
        "Washington Party of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_PA_WASH_PAIR",
      "title": "Theodore Roosevelt with Gifford Pinchot, 1907",
      "publisher": "National Archives and Library of Congress · via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Pinchot_Roosevelt.jpg",
      "description": "The photograph pairs Roosevelt and his Forest Service chief before their later Progressive campaigns.",
      "profiles": [
        "Washington Party of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_PA_WASH_SEVEN",
      "title": "Congressional Directory, December 1913, Pennsylvania Seventh District, p. 98 (PDF)",
      "publisher": "U.S. Congress · Government Publishing Office",
      "kind": "Congressional directory",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1913-12-01/pdf/CDIR-1913-12-01.pdf#page=122",
      "description": "Thomas S. Butler’s entry assigns his votes to three different lines and names Frederick A. Howard as the Washington candidate.",
      "profiles": [
        "Washington Party of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_PA_WASH_ANSWER",
      "title": "Butler’s answer to the Seventh District objection, February 15, 1913, p. 3217 (PDF)",
      "publisher": "Congressional Record · U.S. House of Representatives",
      "kind": "Contested election papers",
      "url": "https://www.govinfo.gov/content/pkg/GPO-CRECB-1913-pt4-v49/pdf/GPO-CRECB-1913-pt4-v49-3.pdf#page=13",
      "description": "Prints Butler’s denial that ballot names were secured on his behalf to mislead Roosevelt voters.",
      "profiles": [
        "Washington Party of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_PA_WASH_OBJECTION",
      "title": "Objection to seating Thomas S. Butler, February 15, 1913, p. 3216 (PDF)",
      "publisher": "Congressional Record · U.S. House of Representatives",
      "kind": "Contested election papers",
      "url": "https://www.govinfo.gov/content/pkg/GPO-CRECB-1913-pt4-v49/pdf/GPO-CRECB-1913-pt4-v49-3.pdf#page=12",
      "description": "Identifies Eugene C. Bonniwell’s challenge and distinguishes an objection to seating Butler from a claim to the seat.",
      "profiles": [
        "Washington Party of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_PA_WASH_OIL",
      "title": "Congressional Directory, December 1913, Pennsylvania Twenty-eighth District, p. 103 (PDF)",
      "publisher": "U.S. Congress · Government Publishing Office",
      "kind": "Congressional directory",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1913-12-01/pdf/CDIR-1913-12-01.pdf#page=127",
      "description": "Names the five counties and lists the Washington Party affiliation and vote of Willis J. Hulings.",
      "profiles": [
        "Washington Party of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_PA_WASH_HULINGS",
      "title": "Willis James Hulings of Pennsylvania",
      "publisher": "Office of the Historian · U.S. House of Representatives",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/People/Listing/H/HULINGS%2C-Willis-James-%28H000939%29/",
      "description": "Records Hulings’s Progressive term, unsuccessful 1914 campaign and later return as a Republican.",
      "profiles": [
        "Washington Party of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_PA_WASH_GENERAL",
      "title": "Willis J. Hulings, Harris & Ewing glass negative",
      "publisher": "Harris & Ewing Collection · Library of Congress, via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:HULLINGS,_WILLIS_J._LCCN2016858467_(2)_(cropped).jpg",
      "description": "Portrait from negative hec.17403, cataloged under the spelling Hullings. The House biography supplies the spelling Hulings.",
      "profiles": [
        "Washington Party of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_PA_WASH_WEST",
      "title": "Congressional Directory, December 1913, Pennsylvania Twenty-fourth District, p. 102 (PDF)",
      "publisher": "U.S. Congress · Government Publishing Office",
      "kind": "Congressional directory",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1913-12-01/pdf/CDIR-1913-12-01.pdf#page=126",
      "description": "Records Temple’s college career and the size of his lead over his Republican and Democratic opponents.",
      "profiles": [
        "Washington Party of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_PA_WASH_TEMPLE",
      "title": "Henry Wilson Temple of Pennsylvania",
      "publisher": "Office of the Historian · U.S. House of Representatives",
      "kind": "Congressional biography",
      "url": "https://history.house.gov/People/Detail/22779?current_search_qs=%3FTerm%3DSearch%26SearchIn%3DLastName%26ShowNon%26PreviousSearch%3DSearch%252cLastName%252c%252c%252c%252c%252cFalse%252cFalse%252cFalse%252c%252cLastName%26CurrentPage%3D863%26SortOrder%3DLastName%26ResultType%3DGrid%26Command%3DGrid",
      "description": "Traces Temple’s return in a 1915 special election and his later chairmanship of the Foreign Affairs Committee.",
      "profiles": [
        "Washington Party of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_PA_WASH_PROF",
      "title": "Henry W. Temple, Harris & Ewing glass negative",
      "publisher": "Harris & Ewing Collection · Library of Congress, via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:TEMPLE,_HENRY_W._HONORABLE_LCCN2016858483_(2)_(3x4a).jpg",
      "description": "Studio portrait from negative hec.17419, held in the Prints and Photographs Division.",
      "profiles": [
        "Washington Party of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_PA_WASH_PACT",
      "title": "Adventure in Reform, Pennsylvania nominations and fusion, p. 34 (PDF)",
      "publisher": "John Allen Gable · Grey Towers Lecture Series, 1986, Forest History Society",
      "kind": "Historical scholarship",
      "url": "https://foresthistory.org/wp-content/uploads/2020/02/Pinchot_Gifford_3.pdf#page=94",
      "description": "Reconstructs the three primaries, William Draper Lewis’s withdrawal and the different choices of the two Democratic nominees.",
      "profiles": [
        "Washington Party of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_PA_WASH_RACE",
      "title": "Adventure in Reform, election of 1914, p. 25 (PDF)",
      "publisher": "John Allen Gable · Grey Towers Lecture Series, 1986, Forest History Society",
      "kind": "Historical scholarship",
      "url": "https://foresthistory.org/wp-content/uploads/2020/02/Pinchot_Gifford_3.pdf#page=89",
      "description": "Discusses Pinchot’s campaign against Penrose and gives vote figures for the three leading Senate candidates in note 24.",
      "profiles": [
        "Washington Party of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_PA_WASH_GIFFORD",
      "title": "Gifford Pinchot, 1909",
      "publisher": "Pirie MacDonald · Library of Congress, via Wikimedia Commons",
      "kind": "Archival photograph",
      "url": "https://commons.wikimedia.org/wiki/File:Gifford_Pinchot_3c03915u.jpg",
      "description": "Portrait of Pinchot during his Forest Service years, Library of Congress reproduction 3c03915.",
      "profiles": [
        "Washington Party of Pennsylvania"
      ]
    },
    {
      "id": "LOCAL_PA_WASH_CITY",
      "title": "Congressional Directory, January 1917, Pennsylvania delegation, p. 95 (PDF)",
      "publisher": "U.S. Congress · Government Publishing Office",
      "kind": "Congressional directory",
      "url": "https://www.govinfo.gov/content/pkg/CDIR-1917-01-01/pdf/CDIR-1917-01-01.pdf#page=115",
      "description": "The entries for George Scott Graham and George Washington Edmonds identify shared nominations in Philadelphia in 1912, 1914 and 1916.",
      "profiles": [
        "Washington Party of Pennsylvania"
      ]
    }
  ];
  const additions = [
    {
      "id": "aph-troup-and-clark-parties-of-georgia",
      "title": "Troup and Clark Parties of Georgia",
      "aliases": [
        "Troup Party",
        "Clark Party",
        "John Clark",
        "George Troup",
        "Indian Springs"
      ],
      "sectionId": "aph-section-the-early-parties-and-the-civil-war",
      "dateLabel": "1819–1830s",
      "scopeLabel": "Georgia state factions",
      "summary": "Two contests for governor helped divide Georgia’s Jeffersonian Republicans into rival state parties. Long after John Clark and George Troup stopped running against each other, readers could tell where a newspaper stood by which man’s followers it supported.",
      "sections": [
        {
          "id": "aph-troup-and-clark-parties-of-georgia-1",
          "heading": "A change in who voted",
          "paragraphs": [
            "Georgia legislators chose Clark over Troup in 1819 and again in 1821, the second time by just two votes. Troup won in 1823. When Georgia held its first popular election for governor in 1825, Troup beat Clark by 683 votes out of more than 40,000 cast. [LOCAL_001; LOCAL_002; LOCAL_005]"
          ]
        },
        {
          "id": "aph-troup-and-clark-parties-of-georgia-2",
          "heading": "Land and removal",
          "paragraphs": [
            "Troup drew strength from the coastal plantation districts. Clark appealed to many smaller farmers. Both camps favored removing the Muscogee (Creek) people from Georgia. Troup pressed to enforce the disputed 1825 Treaty of Indian Springs, which his relative William McIntosh had signed over opposition within the Creek Nation. [LOCAL_001; LOCAL_002]"
          ]
        },
        {
          "id": "aph-troup-and-clark-parties-of-georgia-3",
          "heading": "Reading the party press",
          "paragraphs": [
            "Editors carried the rivalry into the next generation of political contests. In the 1830s many Troup men moved toward the Whigs, while Clark’s followers generally joined the Democrats. The old names help explain local alliances that predated those national labels. [LOCAL_003; LOCAL_004]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_001",
        "LOCAL_002",
        "LOCAL_003",
        "LOCAL_004",
        "LOCAL_005"
      ],
      "relatedIds": [
        "aph-democratic-republican-party-or-jeffersonian-republicans",
        "aph-whig-party",
        "aph-democratic-party-institutional-origins"
      ],
      "timelineYear": 1825,
      "indexedPeriod": {
        "from": 1819,
        "to": 1839
      },
      "coverage": {
        "stateCodes": [
          "GA"
        ]
      }
    },
    {
      "id": "aph-relief-and-anti-relief-parties-of-kentucky",
      "title": "Relief and Anti-Relief Parties of Kentucky",
      "aliases": [
        "Old Court Party",
        "New Court Party",
        "Judge Breaking",
        "Francis P. Blair"
      ],
      "sectionId": "aph-section-the-early-parties-and-the-civil-war",
      "dateLabel": "1819–1826",
      "scopeLabel": "Kentucky state parties",
      "summary": "For nearly two years Kentucky had two sets of judges claiming to be its highest court. Voters knew the rival camps as the New Court and Old Court parties. The dispute began with a question about how much time borrowers should have to pay their debts.",
      "sections": [
        {
          "id": "aph-relief-and-anti-relief-parties-of-kentucky-1",
          "heading": "After the Panic of 1819",
          "paragraphs": [
            "As credit dried up, Relief legislators gave debtors more time before creditors could collect. Kentucky’s Court of Appeals struck down relief legislation. Supporters of the laws lacked the votes to remove the judges, so they tried abolishing the court itself. [LOCAL_006; LOCAL_008]"
          ]
        },
        {
          "id": "aph-relief-and-anti-relief-parties-of-kentucky-2",
          "heading": "A fight over the files",
          "paragraphs": [
            "On December 24, 1824, legislators reorganized the court. Four new judges took office while the three incumbents refused to leave. In February 1825 Francis P. Blair, clerk of the New Court, climbed through a window to get at the Old Court’s records. Both benches heard cases. [LOCAL_006; LOCAL_008; LOCAL_009]"
          ]
        },
        {
          "id": "aph-relief-and-anti-relief-parties-of-kentucky-3",
          "heading": "An election decides the issue",
          "paragraphs": [
            "Opponents of relief campaigned to restore the Old Court, portraying the reorganization as an attack on judicial independence. An 1825 cartoon captured the charge of “judge breaking.” By 1826 Old Court election victories gave legislators the votes to restore the original bench. [LOCAL_006; LOCAL_007; LOCAL_008]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_006",
        "LOCAL_007",
        "LOCAL_008",
        "LOCAL_009"
      ],
      "relatedIds": [
        "aph-democratic-republican-party-or-jeffersonian-republicans",
        "aph-national-republican-party",
        "aph-democratic-party-institutional-origins"
      ],
      "timelineYear": 1825,
      "indexedPeriod": {
        "from": 1819,
        "to": 1826
      },
      "coverage": {
        "stateCodes": [
          "KY"
        ]
      }
    },
    {
      "id": "aph-constitutionalists-of-pennsylvania",
      "title": "Constitutionalists of Pennsylvania",
      "aliases": [
        "Pennsylvania Constitutionalists",
        "Constitutionalist Party of Pennsylvania"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1776–1790, the first state constitution",
      "scopeLabel": "State politics in revolutionary Pennsylvania",
      "summary": "Pennsylvania’s Constitutionalists defended the single legislative chamber created in 1776. Their rivalry with a state party called the Republicans divided the Assembly years before the national debate over ratification.",
      "sections": [
        {
          "id": "aph-constitutionalists-of-pennsylvania-1",
          "heading": "One chamber and twelve councillors",
          "paragraphs": [
            "Pennsylvania put its lawmaking power in one elected house and entrusted executive business to a president and a council of twelve. Defending that arrangement brought Philadelphia artisans and mechanics into political company with supporters from the interior. George Bryan, a leading Constitutionalist, served as vice president of the Supreme Executive Council. Among the opposition Republicans were merchants who wanted stronger institutions for managing public credit. [LOCAL_010; LOCAL_011; LOCAL_012]"
          ]
        },
        {
          "id": "aph-constitutionalists-of-pennsylvania-2",
          "heading": "A majority that fell short",
          "paragraphs": [
            "The constitution provided for an elected Council of Censors to review the government’s conduct. In October 1783 Republicans won a majority of its seats. They needed two thirds to summon a convention to revise the constitution. By the time the council reconvened in June 1784, Constitutionalists held a majority among the twenty-four members present. After months of debate the council declined to call a convention. [LOCAL_012]"
          ]
        },
        {
          "id": "aph-constitutionalists-of-pennsylvania-3",
          "heading": "A bank loses its charter",
          "paragraphs": [
            "In October 1784 the Constitutionalists won control of the Assembly. They arranged to pay interest on public debts partly with paper money, then revoked the state charter of the Bank of North America in September 1785. Their opponents regained the Assembly in 1786 and restored the charter for fourteen years in 1787. The constitution of 1790 finally gave Pennsylvania two legislative chambers and a governor elected by the people. [LOCAL_012; LOCAL_013; LOCAL_014]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_010",
        "LOCAL_011",
        "LOCAL_012",
        "LOCAL_013",
        "LOCAL_014"
      ],
      "relatedIds": [
        "aph-anti-federalists-and-the-ratification-debates",
        "aph-federalist-party",
        "aph-democratic-republican-party-or-jeffersonian-republicans"
      ],
      "timelineYear": 1785,
      "indexedPeriod": {
        "from": 1776,
        "to": 1790
      },
      "coverage": {
        "stateCodes": [
          "PA"
        ]
      }
    },
    {
      "id": "aph-toleration-party-of-connecticut",
      "title": "Toleration Party of Connecticut",
      "aliases": [
        "Tolerationists",
        "Toleration ticket",
        "Connecticut Toleration Party"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1816–1818, formation through constitutional reform",
      "scopeLabel": "State electoral coalition in Connecticut",
      "summary": "Connecticut Republicans persuaded former Federalists to join a ticket for religious equality. Its victory in 1817 gave opponents of the established Congregational order the chance to rewrite the rules of state government.",
      "sections": [
        {
          "id": "aph-toleration-party-of-connecticut-1",
          "heading": "The cost of an established church",
          "paragraphs": [
            "Connecticut continued to govern itself under a royal charter granted in 1662. Independence left the Congregational establishment intact, and people who worshipped elsewhere could still face taxes to support it. Federalists counted on the loyalty of the established church. Even as Congregationalists became a minority of Connecticut residents, the Federalists kept winning elections with a small turnout. [LOCAL_015; LOCAL_016]"
          ]
        },
        {
          "id": "aph-toleration-party-of-connecticut-2",
          "heading": "A ticket that crossed church lines",
          "paragraphs": [
            "At a New Haven convention in 1816, Republicans joined with Episcopalians who had previously supported the Federalists. Their candidate for governor, Oliver Wolcott Jr., was himself a Congregationalist and a former Federalist. They paired him with Jonathan Ingersoll, an Episcopalian Republican. In April 1817 the partners defeated Governor John Cotton Smith and his allies and won control of the General Assembly. [LOCAL_015; LOCAL_017]"
          ]
        },
        {
          "id": "aph-toleration-party-of-connecticut-3",
          "heading": "The limits of toleration",
          "paragraphs": [
            "The new majority called a constitutional convention. Its work won approval by 13,918 votes to 12,364, and Wolcott proclaimed the constitution in force on October 12, 1818. The declaration of rights protected freedom of worship and the established church lost its privileged position. The rules for admitting new voters still drew a racial boundary, expressly reserving eligibility for white men. [LOCAL_016; LOCAL_017; LOCAL_018; LOCAL_019]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_015",
        "LOCAL_016",
        "LOCAL_017",
        "LOCAL_018",
        "LOCAL_019"
      ],
      "relatedIds": [
        "aph-federalist-party",
        "aph-democratic-republican-party-or-jeffersonian-republicans"
      ],
      "timelineYear": 1817,
      "indexedPeriod": {
        "from": 1816,
        "to": 1818
      },
      "coverage": {
        "stateCodes": [
          "CT"
        ]
      }
    },
    {
      "id": "aph-law-and-order-party-of-rhode-island",
      "title": "Law and Order Party of Rhode Island",
      "aliases": [
        "Rhode Island Law and Order Party",
        "Law & Order Party",
        "Law and Order coalition"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1842–1845, referendum and gubernatorial contests",
      "scopeLabel": "State constitutional and electoral coalition in Rhode Island",
      "summary": "Opponents of Thomas Dorr’s rival government carried their own constitution in 1842 and elected James Fenner governor the following spring. Their coalition came apart over what to do with Dorr himself.",
      "sections": [
        {
          "id": "aph-law-and-order-party-of-rhode-island-1",
          "heading": "A referendum with one side absent",
          "paragraphs": [
            "In November 1842 supporters of Thomas Dorr boycotted the vote on Rhode Island’s Law and Order constitution. Dorr was in exile in New Hampshire. The proposal passed by 7,024 votes to 51. Each town would have a vote in the state Senate regardless of population, preserving the influence of small rural communities even as industrial towns gained seats in the lower house. [REF_359]"
          ]
        },
        {
          "id": "aph-law-and-order-party-of-rhode-island-2",
          "heading": "Who could vote under the new rules?",
          "paragraphs": [
            "Black Rhode Islanders had organized for suffrage and helped defend the existing government during the rebellion. Their campaign secured a separate vote on enfranchisement, and Black men regained voting rights under the new constitution. Some native-born men without real estate could qualify through taxes or militia service, with restrictions on the questions they could decide. Naturalized citizens still faced a real estate requirement. [REF_359; LOCAL_020; LOCAL_021]"
          ]
        },
        {
          "id": "aph-law-and-order-party-of-rhode-island-3",
          "heading": "The governor and the prisoner",
          "paragraphs": [
            "Fenner had previously won an election as a Jacksonian Democrat. He returned to the governorship in 1843 with Whig support and won again the following year. Dorr surrendered in October 1843. By 1845 his imprisonment had divided Fenner’s supporters. Charles Jackson defeated Fenner on a Whig Liberation ticket and signed legislation freeing prisoners convicted of treason against Rhode Island. [LOCAL_022; LOCAL_023; LOCAL_024]"
          ]
        }
      ],
      "sourceIds": [
        "REF_359",
        "LOCAL_020",
        "LOCAL_021",
        "LOCAL_022",
        "LOCAL_023",
        "LOCAL_024"
      ],
      "relatedIds": [
        "aph-whig-party",
        "aph-democratic-party-institutional-origins",
        "aph-rhode-island-peoples-party-and-the-dorr-movement"
      ],
      "timelineYear": 1843,
      "indexedPeriod": {
        "from": 1842,
        "to": 1845
      },
      "referenceNotes": [
        {
          "id": "REF_359",
          "note": "The commentary explains the referendum boycott, qualifications for voting and apportionment among towns."
        }
      ],
      "coverage": {
        "stateCodes": [
          "RI"
        ]
      }
    },
    {
      "id": "aph-free-state-party-of-kansas-territory",
      "title": "Free-State Party of Kansas Territory",
      "aliases": [
        "Kansas Free-State Party",
        "Kansas Free State Party"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1855–1857 territorial elections",
      "scopeLabel": "Kansas Territory · Big Springs and Topeka",
      "summary": "Free-State organizers held their own elections after Missourians crossed the border to vote in Kansas. For two years, rival governments claimed to speak for the territory.",
      "sections": [
        {
          "id": "aph-free-state-party-of-kansas-territory-1",
          "heading": "A convention at Big Springs",
          "paragraphs": [
            "The territorial election of March 1855 gave supporters of slavery control of the legislature. Opponents who saw Missourians voting in Kansas challenged its legitimacy. A printed call asked districts to choose delegates on August 25. At Big Springs on September 5, delegates formed a party around one point of agreement. Kansas should enter the Union as a free state. [LOCAL_025; LOCAL_026; LOCAL_027]"
          ]
        },
        {
          "id": "aph-free-state-party-of-kansas-territory-2",
          "heading": "Two elections for the same seat",
          "paragraphs": [
            "The territorial legislature scheduled an October 1 election for delegate to Congress. Free-State supporters sat it out. Eight days later they held their own vote for former governor Andrew Reeder. James Stewart slipped an account of voting for Reeder into his diary between chopping wood for sick neighbors and getting butter. Reeder claimed the seat with 2,849 votes. His rival, John Whitfield, held the territorial governor’s certificate. [LOCAL_028; LOCAL_029]"
          ]
        },
        {
          "id": "aph-free-state-party-of-kansas-territory-3",
          "heading": "The limits of a free state",
          "paragraphs": [
            "The movement’s proposed Topeka constitution prohibited slavery but denied Black men the vote. With proslavery voters absent, it passed by 1,731 votes to 46. Supporters elected Charles Robinson governor under that constitution in 1856. Congress rejected the statehood bid. In October 1857 Free-State candidates finally won control of the legislature that the federal government recognized. [LOCAL_025; LOCAL_029; LOCAL_030]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_025",
        "LOCAL_026",
        "LOCAL_027",
        "LOCAL_028",
        "LOCAL_029",
        "LOCAL_030"
      ],
      "relatedIds": [
        "aph-free-soil-party",
        "aph-anti-nebraska-coalitions-of-1854",
        "aph-republican-party-institutional-origins"
      ],
      "timelineYear": 1855,
      "indexedPeriod": {
        "from": 1855,
        "to": 1857
      },
      "coverage": {
        "stateCodes": [
          "KS"
        ]
      }
    },
    {
      "id": "aph-peoples-party-of-san-francisco",
      "title": "People’s Party of San Francisco",
      "aliases": [
        "San Francisco People’s Party",
        "People’s Party of 1856",
        "San Francisco Vigilance Committee ticket"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1856–1867 · Municipal victories",
      "scopeLabel": "Municipal party in San Francisco, California",
      "summary": "In 1856 the men who had taken the law into their own hands in San Francisco turned to the ballot. For a decade, their People’s Party helped decide who would govern the city.",
      "sections": [
        {
          "id": "aph-peoples-party-of-san-francisco-1",
          "heading": "From the committee to the polls",
          "paragraphs": [
            "San Francisco had seen a Committee of Vigilance in 1851. Five years later a second committee hanged four men outside the courts. This time, after the committee disbanded, its officers, members and supporters organized an election ticket. Lell Hawley Woolley recalled that the vigilantes had demanded the resignations of city officials. On November 4, voters replaced them with candidates chosen by the new party. [LOCAL_031; LOCAL_032; LOCAL_033]"
          ]
        },
        {
          "id": "aph-peoples-party-of-san-francisco-2",
          "heading": "A smaller government",
          "paragraphs": [
            "The victors took office as San Francisco consolidated city and county government and lost the southern part of the peninsula to San Mateo County. One board of supervisors replaced three bodies. Charles Murdock, a printer who later covered the supervisors for the San Francisco Call, credited the new board under E. W. Burr with cutting expenditures. He also thought the city’s leaders showed little foresight. [LOCAL_034]"
          ]
        },
        {
          "id": "aph-peoples-party-of-san-francisco-3",
          "heading": "The supervisor who broke the streak",
          "paragraphs": [
            "Murdock singled out one supervisor for initiative, Frank McCoppin. In 1867 McCoppin won the mayoralty as a Democrat, ending a run of victories by candidates the People’s Party endorsed. The city organization had grown out of the violence of 1856, decades before the agrarian Populists adopted the same party name nationally. [LOCAL_034; LOCAL_035]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_031",
        "LOCAL_032",
        "LOCAL_033",
        "LOCAL_034",
        "LOCAL_035"
      ],
      "relatedIds": [
        "aph-workingmens-party-of-california",
        "aph-union-labor-party-of-san-francisco",
        "aph-peoples-party-or-populist-party"
      ],
      "timelineYear": 1856,
      "indexedPeriod": {
        "from": 1856,
        "to": 1867
      },
      "coverage": {
        "stateCodes": [
          "CA"
        ]
      }
    },
    {
      "id": "aph-peoples-independent-party-of-california",
      "title": "People’s Independent Party of California",
      "aliases": [
        "Dolly Vardens",
        "Dolly Varden Party of California",
        "California People’s Independent Party"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1873–1875 · Legislative and state campaigns",
      "scopeLabel": "California state party and county conventions",
      "summary": "California’s fight over public subsidies for railroads split the governing Republicans. The coalition that emerged earned a nickname borrowed from a particularly colorful pattern of cloth.",
      "sections": [
        {
          "id": "aph-peoples-independent-party-of-california-1",
          "heading": "The governor breaks ranks",
          "paragraphs": [
            "Newton Booth had gone from the wholesale grocery business to the California Senate and then the governor’s office. He won the governorship as a Republican in 1871 after campaigning against subsidies to railroads. In 1873 he helped organize an independent party. Its mixture of political backgrounds reminded contemporaries of the varied colors and designs of Dolly Varden calico. [LOCAL_036; LOCAL_037; LOCAL_038]"
          ]
        },
        {
          "id": "aph-peoples-independent-party-of-california-2",
          "heading": "A Senate seat from Sacramento",
          "paragraphs": [
            "Legislative elections carried an extra prize in an era when state lawmakers still elected U.S. senators. With support from the Dolly Vardens, Booth won a seat in Washington. He continued to govern California while waiting for his Senate term to begin, provoking a dispute over whether the state constitution should permit such an arrangement. He resigned on February 27, 1875, and began his Senate term on March 4. [LOCAL_036; LOCAL_039; LOCAL_040]"
          ]
        },
        {
          "id": "aph-peoples-independent-party-of-california-3",
          "heading": "A county treasurer by acclamation",
          "paragraphs": [
            "The Independent label also appeared in local contests. At the 1875 Los Angeles County convention, Thomas Garey nominated F. P. F. Temple for treasurer. Patrick Tonner moved to nominate him by acclamation. Temple went on to win, the only candidate outside the Democratic Party to secure a local office there that year. [LOCAL_041]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_036",
        "LOCAL_037",
        "LOCAL_038",
        "LOCAL_039",
        "LOCAL_040",
        "LOCAL_041"
      ],
      "relatedIds": [
        "aph-greenback-independent-and-greenback-labor-party",
        "aph-anti-monopoly-party",
        "aph-workingmens-party-of-california"
      ],
      "timelineYear": 1873,
      "indexedPeriod": {
        "from": 1873,
        "to": 1875
      },
      "coverage": {
        "stateCodes": [
          "CA"
        ]
      }
    },
    {
      "id": "aph-citizens-league-of-new-orleans",
      "title": "Citizens’ League of New Orleans",
      "aliases": [
        "Citizens League",
        "Walter C. Flower",
        "Charles F. Buck",
        "Paul Capdevielle"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1896–1900",
      "scopeLabel": "New Orleans, Louisiana · local reform ticket",
      "summary": "In 1896 a network of ward clubs swept the regular Democratic organization out of New Orleans City Hall. The Citizens’ League held power for one mayoral term. Its victory gave reformers a chance to rewrite the rules for running the city.",
      "sections": [
        {
          "id": "aph-citizens-league-of-new-orleans-1",
          "heading": "From one ward to a ticket",
          "paragraphs": [
            "In January organizers began building clubs in the Eleventh Ward and across the city. The Citizens Party, which drew support from workingmen, joined the effort. The league chose Walter C. Flower, a former Cotton Exchange president, to face Congressman Charles F. Buck for mayor. [LOCAL_042; LOCAL_046]"
          ]
        },
        {
          "id": "aph-citizens-league-of-new-orleans-2",
          "heading": "A smaller council",
          "paragraphs": [
            "Flower won 28,345 votes to Buck’s 17,295. The rest of the league ticket won as well. A new city charter cut the council from thirty members to seventeen. Reformers also sought to put municipal hiring under civil service rules, threatening the use of city jobs to reward political loyalty. [LOCAL_042; LOCAL_044; LOCAL_045]"
          ]
        },
        {
          "id": "aph-citizens-league-of-new-orleans-3",
          "heading": "The regulars return",
          "paragraphs": [
            "Four years later the regular Democrats returned to office under Paul Capdevielle. The charter and Flower’s mayoral papers give readers two ways to follow the changes, from the powers granted on paper to the business that reached the mayor’s desk. [LOCAL_043; LOCAL_044; LOCAL_045; LOCAL_046]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_042",
        "LOCAL_043",
        "LOCAL_044",
        "LOCAL_045",
        "LOCAL_046"
      ],
      "relatedIds": [
        "aph-charter-committee-of-cincinnati",
        "aph-city-fusion-party-of-new-york",
        "aph-citizens-charter-association-of-dallas"
      ],
      "timelineYear": 1896,
      "indexedPeriod": {
        "from": 1896,
        "to": 1900
      },
      "coverage": {
        "stateCodes": [
          "LA"
        ]
      }
    },
    {
      "id": "aph-citizens-union-of-new-york-city",
      "title": "Citizens Union of New York City",
      "aliases": [
        "Citizens’ Union",
        "Seth Low fusion ticket",
        "Citizens Union"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1897–1908 as a municipal party",
      "scopeLabel": "Municipal reform party in New York City, New York",
      "summary": "Citizens Union entered the first mayoral election for Greater New York with a candidate who had already been mayor of Brooklyn. It took two campaigns and a deal with the Republicans to put Seth Low in City Hall.",
      "sections": [
        {
          "id": "aph-citizens-union-of-new-york-city-1",
          "heading": "Four boroughs nominate a Brooklyn mayor",
          "paragraphs": [
            "In 1897 Low was president of Columbia University. A Citizens Union committee representing Manhattan, the Bronx, Queens and Richmond nominated him for mayor of the consolidated city. The separate committee backing Low in Brooklyn had asked for a delay and took no part in the nomination. Low lost the election, and Tammany Hall’s Robert Van Wyck took office. [LOCAL_047; LOCAL_048; LOCAL_049]"
          ]
        },
        {
          "id": "aph-citizens-union-of-new-york-city-2",
          "heading": "A fusion ticket reaches the courts",
          "paragraphs": [
            "In 1901 Republicans and Citizens Union backed Low together. Among the other candidates who won on his ticket was Raymond Ingersoll, a young lawyer who had worked with boys’ clubs in a Lower East Side settlement house. Brooklyn elected him magistrate at large. Six months later a state court ruled the office unconstitutional, ending his term almost as soon as it began. [LOCAL_049; LOCAL_050; LOCAL_051]"
          ]
        },
        {
          "id": "aph-citizens-union-of-new-york-city-3",
          "heading": "From nominations to a voters directory",
          "paragraphs": [
            "Low’s administration pursued civil service reforms and challenged graft in the police department. He lost his reelection bid in 1903. Helping to elect a mayor exposed Citizens Union to requests for public jobs, a practice the reformers themselves wanted to end. In 1908 the group abandoned party organization to avoid patronage. Two years later it published its first directory assessing candidates for voters. [LOCAL_047; LOCAL_049]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_047",
        "LOCAL_048",
        "LOCAL_049",
        "LOCAL_050",
        "LOCAL_051"
      ],
      "relatedIds": [
        "aph-united-labor-party-and-the-henry-george-coalition",
        "aph-independence-party-and-hearsts-independence-league",
        "aph-city-fusion-party-of-new-york"
      ],
      "timelineYear": 1901,
      "indexedPeriod": {
        "from": 1897,
        "to": 1908
      },
      "coverage": {
        "stateCodes": [
          "NY"
        ]
      }
    },
    {
      "id": "aph-city-party-of-philadelphia",
      "title": "City Party of Philadelphia",
      "aliases": [
        "Philadelphia City Party",
        "Committee of Seventy’s City Party"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1905–1907 election campaigns",
      "scopeLabel": "Municipal and county ticket in Philadelphia, Pennsylvania",
      "summary": "A Philadelphia watchdog group financed its own political party during a fight over the city gas works. In six elections the Committee of Seventy tested how far it could go in selecting and backing candidates.",
      "sections": [
        {
          "id": "aph-city-party-of-philadelphia-1",
          "heading": "A public utility becomes a campaign issue",
          "paragraphs": [
            "Philadelphia’s Republican organization drew strength from municipal business. The Vare brothers, for instance, built a street-cleaning business on public contracts and used their wealth to organize campaigns. In May 1905, public opposition and Mayor John Weaver’s veto helped force the withdrawal of a plan to extend United Gas Improvement’s lease of the city gas works. The Committee of Seventy gave opponents of the Republican organization a place on the ballot by organizing the City Party. [LOCAL_052; LOCAL_053; LOCAL_056; LOCAL_057]"
          ]
        },
        {
          "id": "aph-city-party-of-philadelphia-2",
          "heading": "An unusual march to City Hall",
          "paragraphs": [
            "On September 20, 1905, City Party delegates selected candidates for sheriff, coroner, city commissioner and two judgeships. They kept two sitting judges who already had Republican nominations. The Democratic county convention endorsed the City Party ticket that evening. After the nominations, delegates and alternates marched to City Hall, where supporters lifted Mayor John Weaver onto a table to address them. [LOCAL_054]"
          ]
        },
        {
          "id": "aph-city-party-of-philadelphia-3",
          "heading": "The price of taking sides",
          "paragraphs": [
            "Edwin Owen Lewis left the Democratic Party to manage the City Party campaign. In 1907 he won a council seat for Philadelphia’s 27th Ward and served two years. By then the Committee of Seventy had begun to question whether it could claim independence while running campaigns. It dissolved the party after 1907 and continued to press state legislators for changes in election law and the civil service. [LOCAL_052; LOCAL_055]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_052",
        "LOCAL_053",
        "LOCAL_054",
        "LOCAL_055",
        "LOCAL_056",
        "LOCAL_057"
      ],
      "relatedIds": [
        "aph-democratic-party-institutional-origins",
        "aph-republican-party-institutional-origins",
        "aph-charter-committee-of-cincinnati",
        "aph-city-fusion-party-of-new-york"
      ],
      "timelineYear": 1905,
      "indexedPeriod": {
        "from": 1905,
        "to": 1907
      },
      "coverage": {
        "stateCodes": [
          "PA"
        ]
      }
    },
    {
      "id": "aph-municipal-ownership-party-of-seattle",
      "title": "Municipal Ownership Party of Seattle",
      "aliases": [
        "Seattle Municipal Ownership ticket",
        "Municipal Ownership League of Seattle",
        "Seattle City Party"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1906–1907 · Mayoral ticket and reorganization",
      "scopeLabel": "Municipal ticket in Seattle, Washington",
      "summary": "The question of who should run Seattle’s utilities brought reformers and Democrats together in 1906. Their candidate for mayor won by fifteen votes.",
      "sections": [
        {
          "id": "aph-municipal-ownership-party-of-seattle-1",
          "heading": "A convention over public utilities",
          "paragraphs": [
            "After the great fire of 1889, Seattle took an increasing interest in owning its water and power systems. Engineer George Cotterill led a Municipal Ownership League that also supported labor reforms and women’s suffrage. In January 1906 a mass convention took up the election of a city ticket. The league gave the new party both its name and its central campaign issue. [LOCAL_058; LOCAL_059; LOCAL_060]"
          ]
        },
        {
          "id": "aph-municipal-ownership-party-of-seattle-2",
          "heading": "A pledge with consequences",
          "paragraphs": [
            "Democrats stepped aside for the ticket headed by Judge William Hickman Moore. The decision caused trouble among local Socialists. Three members who attended the convention pledged to support the ticket even though their party was a competitor. A Socialist state committeewoman in North Yakima moved to revoke the Seattle organization’s charter for failing to discipline the three. [LOCAL_060; LOCAL_061]"
          ]
        },
        {
          "id": "aph-municipal-ownership-party-of-seattle-3",
          "heading": "A premature victory report",
          "paragraphs": [
            "On March 7 the Morning Oregonian reported that Moore’s Republican opponent, Riplinger, had won. The next day its editorial page was explaining why Moore had prevailed. Seattle’s election records give Moore 8,490 votes to Riplinger’s 8,475. The municipal archives list Moore as a Democrat, preserving a second affiliation alongside the ticket he headed. In 1907 the organizers adopted the City Party name. [LOCAL_058; LOCAL_061; LOCAL_062; LOCAL_063; LOCAL_064]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_058",
        "LOCAL_059",
        "LOCAL_060",
        "LOCAL_061",
        "LOCAL_062",
        "LOCAL_063",
        "LOCAL_064"
      ],
      "relatedIds": [
        "aph-washington-commonwealth-federation",
        "aph-charter-committee-of-cincinnati",
        "aph-socialist-party-of-america"
      ],
      "timelineYear": 1906,
      "indexedPeriod": {
        "from": 1906,
        "to": 1907
      },
      "coverage": {
        "stateCodes": [
          "WA"
        ]
      }
    },
    {
      "id": "aph-independent-voters-association-of-north-dakota",
      "title": "Independent Voters Association of North Dakota",
      "aliases": [
        "North Dakota Independent Voters Association",
        "Independent Voters’ Association",
        "North Dakota IVA"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1918–1924 organizing and recall campaigns",
      "scopeLabel": "North Dakota · Statewide electoral coalition",
      "summary": "Opponents of the Nonpartisan League organized across Republican and Democratic lines. Their campaign unseated a governor and two fellow officeholders while voters protected the state bank.",
      "sections": [
        {
          "id": "aph-independent-voters-association-of-north-dakota-1",
          "heading": "The newspaper in Fargo",
          "paragraphs": [
            "In December 1918 opponents of the Nonpartisan League formed the Independent Voters Association. Its Fargo newspaper, The Independent, gave readers the news of a split in the governing movement. Attorney General William Langer and two other elected officials had turned against League leader Arthur Townley. The association also gathered enough signatures to force a public vote on seven League laws. [LOCAL_065]"
          ]
        },
        {
          "id": "aph-independent-voters-association-of-north-dakota-2",
          "heading": "Seven laws survive the vote",
          "paragraphs": [
            "Voters upheld all seven laws. The measure establishing the Bank of North Dakota fared best, winning by 13,256 votes. The association then campaigned against League candidates through both major parties in 1920. Governor Lynn Frazier still won a third term. That spring, however, North Dakotans had approved a constitutional amendment that gave his opponents another route to the governor’s office. [LOCAL_065; LOCAL_066; LOCAL_067]"
          ]
        },
        {
          "id": "aph-independent-voters-association-of-north-dakota-3",
          "heading": "A recall with a divided result",
          "paragraphs": [
            "By September 1921 organizers had delivered petitions bearing 73,000 signatures. On October 28 voters replaced Frazier with Ragnvald Nestos and removed Attorney General William Lemke and agriculture commissioner John Hagan. On the same ballot they rejected six initiatives aimed at the state bank and its oversight. Nestos took office in November. The League regained the governorship when Arthur Sorlie defeated him in 1924. [LOCAL_066; LOCAL_067; LOCAL_068; LOCAL_069; LOCAL_070]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_065",
        "LOCAL_066",
        "LOCAL_067",
        "LOCAL_068",
        "LOCAL_069",
        "LOCAL_070"
      ],
      "relatedIds": [
        "aph-nonpartisan-league-and-north-dakota-democratic-npl",
        "aph-union-party-of-1936",
        "aph-republican-party-institutional-origins"
      ],
      "timelineYear": 1921,
      "indexedPeriod": {
        "from": 1918,
        "to": 1924
      },
      "coverage": {
        "stateCodes": [
          "ND"
        ]
      }
    },
    {
      "id": "aph-citizens-charter-association-of-dallas",
      "title": "Citizens Charter Association of Dallas",
      "aliases": [
        "CCA",
        "Citizens Charter Association",
        "Anita Martínez",
        "Forward Dallas"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1930–1977",
      "scopeLabel": "Dallas, Texas · local nonpartisan slate",
      "summary": "For much of the twentieth century, Dallas held nonpartisan municipal elections in which one organization usually chose the winning team. The Citizens Charter Association grew out of a fight over how the city should hire its chief administrator.",
      "sections": [
        {
          "id": "aph-citizens-charter-association-of-dallas-1",
          "heading": "Thirty-nine amendments",
          "paragraphs": [
            "Mayor J. Waddy Tate twice vetoed proposals to put a council-manager plan before voters. Charter advocates finally secured a vote on 39 amendments on October 10, 1930. In 1931 the association’s candidates won all nine seats on the new council. [LOCAL_071; LOCAL_072]"
          ]
        },
        {
          "id": "aph-citizens-charter-association-of-dallas-2",
          "heading": "Who chose the council?",
          "paragraphs": [
            "Under citywide voting, a slate with broad support among white voters could carry every seat. Black organizers in the Progressive Voters League helped the rival Forward Dallas ticket break the association’s control in the mid-1930s. By 1969 the association itself backed George Allen and Anita Martínez, the first Hispanic member of the council. [LOCAL_071; LOCAL_073; LOCAL_074]"
          ]
        },
        {
          "id": "aph-citizens-charter-association-of-dallas-3",
          "heading": "District elections change the contest",
          "paragraphs": [
            "A federal district court found that the citywide system diluted minority voting strength. Dallas used eight district seats and three at-large seats in 1975. The association lost its majority and dissolved in 1977. The Supreme Court later reviewed the legal standing of the replacement plan. [LOCAL_071; LOCAL_072; LOCAL_075]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_071",
        "LOCAL_072",
        "LOCAL_073",
        "LOCAL_074",
        "LOCAL_075"
      ],
      "relatedIds": [
        "aph-charter-committee-of-cincinnati",
        "aph-city-fusion-party-of-new-york",
        "aph-good-government-league-of-san-antonio",
        "aph-citizens-league-of-new-orleans"
      ],
      "timelineYear": 1931,
      "indexedPeriod": {
        "from": 1930,
        "to": 1977
      },
      "coverage": {
        "stateCodes": [
          "TX"
        ]
      }
    },
    {
      "id": "aph-cambridge-civic-association",
      "title": "Cambridge Civic Association",
      "aliases": [
        "CCA",
        "Cambridge Civic Association slate"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1945–2003, council slates",
      "scopeLabel": "Local electoral association in Cambridge, Massachusetts",
      "summary": "Cambridge voters ranked individual candidates for City Council and School Committee. The Cambridge Civic Association helped voters choose among them by endorsing groups of candidates who agreed on how the city should be governed.",
      "sections": [
        {
          "id": "aph-cambridge-civic-association-1",
          "heading": "An election with nine winners",
          "paragraphs": [
            "Beginning in 1945, the association put together council slates to fight patronage and improve municipal administration. In Cambridge candidates for all nine council seats compete citywide. Voters number their choices, and ballots can transfer from a candidate who has more votes than needed or one who drops out of the count. Candidates therefore asked supporters of fellow slate members to consider ranking them second or third. [LOCAL_076; LOCAL_077; LOCAL_078]"
          ]
        },
        {
          "id": "aph-cambridge-civic-association-2",
          "heading": "Housing divides the reformers",
          "paragraphs": [
            "A proposal to clear housing in East Cambridge in the 1960s forced the association to confront a question about urban renewal. Where would displaced residents live? The group pressed for improvements to existing homes and helped defeat the proposal. Some more conservative supporters left. The association also fought plans for the Inner Belt highway through residential neighborhoods and became a leading supporter of rent control. [LOCAL_079]"
          ]
        },
        {
          "id": "aph-cambridge-civic-association-3",
          "heading": "Winning a seat and choosing a mayor",
          "paragraphs": [
            "The council chooses a mayor from its membership. After the 1993 election, association candidate Kenneth Reeves won a second consecutive term as mayor with help from councillors outside the slate. The next year Massachusetts voters chose to abolish rent control, depriving the association of a central issue. It continued organizing competitive council slates through 2003. [LOCAL_076; LOCAL_077; LOCAL_080]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_076",
        "LOCAL_077",
        "LOCAL_078",
        "LOCAL_079",
        "LOCAL_080"
      ],
      "relatedIds": [
        "aph-charter-committee-of-cincinnati",
        "aph-city-fusion-party-of-new-york"
      ],
      "timelineYear": 1993,
      "indexedPeriod": {
        "from": 1945,
        "to": 2003
      },
      "coverage": {
        "stateCodes": [
          "MA"
        ]
      }
    },
    {
      "id": "aph-good-government-league-of-san-antonio",
      "title": "Good Government League of San Antonio",
      "aliases": [
        "GGL",
        "Lila Cockrell",
        "Félix Treviño",
        "Tom Powell"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1955–1976",
      "scopeLabel": "San Antonio, Texas · local nonpartisan slate",
      "summary": "A San Antonio voter in the 1960s could cast a ballot for a full slate of council candidates endorsed by the Good Government League. Business leaders used that power to defend a system in which a professional manager ran city departments.",
      "sections": [
        {
          "id": "aph-good-government-league-of-san-antonio-1",
          "heading": "The first slate",
          "paragraphs": [
            "In 1955 chamber of commerce president Tom Powell and allies of businessman Walter McAllister helped organize the league. Its candidates won control of the council in citywide elections. The league expected council members to leave hiring decisions to the city manager. [LOCAL_081; LOCAL_085]"
          ]
        },
        {
          "id": "aph-good-government-league-of-san-antonio-2",
          "heading": "The West Side and City Hall",
          "paragraphs": [
            "A place on the slate gave candidates an advantage across the city. It also raised questions about whose interests they represented. Félix Treviño faced criticism for accepting league support while working to secure improvements for West Side residents. In 1963 Lila Cockrell became the first woman on the league’s council ticket. [LOCAL_082; LOCAL_083]"
          ]
        },
        {
          "id": "aph-good-government-league-of-san-antonio-3",
          "heading": "The end of citywide slates",
          "paragraphs": [
            "Cockrell won the April 1975 mayoral runoff as the league lost its council majority. The organization disbanded the next year. In 1977 voters approved ten single-member council districts, leaving the mayor as the one official elected by the whole city to sit on the council. [LOCAL_081; LOCAL_082; LOCAL_084]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_081",
        "LOCAL_082",
        "LOCAL_083",
        "LOCAL_084",
        "LOCAL_085"
      ],
      "relatedIds": [
        "aph-charter-committee-of-cincinnati",
        "aph-city-fusion-party-of-new-york",
        "aph-citizens-charter-association-of-dallas"
      ],
      "timelineYear": 1975,
      "indexedPeriod": {
        "from": 1955,
        "to": 1976
      },
      "coverage": {
        "stateCodes": [
          "TX"
        ]
      }
    },
    {
      "id": "aph-national-democratic-party-of-alabama",
      "title": "National Democratic Party of Alabama",
      "aliases": [
        "NDPA",
        "John L. Cashin Jr.",
        "Greene County",
        "Hadnott v. Amos"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1968–1976",
      "scopeLabel": "Alabama state party",
      "summary": "In Alabama in 1968, a voter could support the national Democratic ticket and still have few opportunities to elect Black candidates at home. Huntsville dentist John Cashin helped organize a separate state party to contest those local offices.",
      "sections": [
        {
          "id": "aph-national-democratic-party-of-alabama-1",
          "heading": "The eagle on the ballot",
          "paragraphs": [
            "Delegates met on July 20, 1968. The regular Democrats already had the donkey, so the new party adopted an eagle. Its distinctive emblem helped voters find its candidates in a crowded field of local and statewide races. [LOCAL_086; LOCAL_087]"
          ]
        },
        {
          "id": "aph-national-democratic-party-of-alabama-2",
          "heading": "An election held twice",
          "paragraphs": [
            "The Greene County probate judge left the party’s candidates off the November ballot. In Hadnott v. Amos, the U.S. Supreme Court ordered another election. On July 29, 1969, Black candidates won majorities on the county commission and school board. Residents still mark the anniversary as Freedom Day. [LOCAL_088; LOCAL_090]"
          ]
        },
        {
          "id": "aph-national-democratic-party-of-alabama-3",
          "heading": "Looking beyond the governor’s race",
          "paragraphs": [
            "Cashin challenged George Wallace for governor in 1970 and took about 15 percent of the vote. The organization dissolved in 1976. Interviews with Cashin and Greene County’s William McKinley Branch preserve a local perspective on the campaigns that changed who governed the county. [LOCAL_086; LOCAL_087; LOCAL_089]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_086",
        "LOCAL_087",
        "LOCAL_088",
        "LOCAL_089",
        "LOCAL_090"
      ],
      "relatedIds": [
        "aph-democratic-party-institutional-origins",
        "aph-lowndes-county-freedom-organization",
        "aph-mississippi-freedom-democratic-party-mfdp",
        "aph-progressive-democratic-party-of-south-carolina"
      ],
      "timelineYear": 1969,
      "indexedPeriod": {
        "from": 1968,
        "to": 1976
      },
      "coverage": {
        "stateCodes": [
          "AL"
        ]
      }
    },
    {
      "id": "aph-d-c-statehood-party",
      "title": "D.C. Statehood Party",
      "aliases": [
        "DC Statehood Party",
        "Julius Hobson",
        "Josephine Butler",
        "Hilda Mason",
        "Washington DC"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1970–1999",
      "scopeLabel": "District of Columbia · local party",
      "summary": "The D.C. Statehood Party asked how Washington residents could gain voting representation in Congress. Its organizers proposed keeping a small federal district around the seat of government and admitting the rest of the city as a state.",
      "sections": [
        {
          "id": "aph-d-c-statehood-party-1",
          "heading": "The delegate campaign",
          "paragraphs": [
            "Julius Hobson made that proposal central to his 1971 campaign against Walter Fauntroy for the District’s nonvoting seat in the House. Fauntroy won. Hobson and fellow organizers, including Josephine Butler and Hilda and Charles Mason, helped build a party that outlasted the contest. [LOCAL_091; LOCAL_092]"
          ]
        },
        {
          "id": "aph-d-c-statehood-party-2",
          "heading": "A place on the council",
          "paragraphs": [
            "The party supported the limited home rule Congress approved in 1973. Hobson won an at-large seat on the new council in 1974. After his death, Hilda Mason won the special election on July 19, 1977. A surviving campaign button records that appeal to voters. [LOCAL_093; LOCAL_094; LOCAL_096]"
          ]
        },
        {
          "id": "aph-d-c-statehood-party-3",
          "heading": "From initiative to merger",
          "paragraphs": [
            "Statehood advocates won a citywide vote in 1980 to call a constitutional convention. Mason continued to serve through 1998. In 1999 the party joined with local Greens to form the D.C. Statehood Green Party. [LOCAL_095; LOCAL_096]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_091",
        "LOCAL_092",
        "LOCAL_093",
        "LOCAL_094",
        "LOCAL_095",
        "LOCAL_096"
      ],
      "relatedIds": [
        "aph-green-parties-and-the-green-party-of-the-united-states",
        "aph-peoples-party-of-the-1970s"
      ],
      "timelineYear": 1977,
      "indexedPeriod": {
        "from": 1970,
        "to": 1999
      },
      "coverage": {
        "stateCodes": [
          "DC"
        ]
      }
    },
    {
      "id": "aph-right-to-life-party-of-new-york",
      "title": "Right to Life Party of New York",
      "aliases": [
        "New York State Right to Life Party",
        "New York Right to Life Party",
        "RTL",
        "NYRTLP"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1978–2002 on the state ballot, petition campaigns through at least 2007",
      "scopeLabel": "New York statewide party and local petition tickets",
      "summary": "New York’s Right to Life Party used a separate ballot line to support candidates opposed to abortion. The line depended on one statewide result every four years, even when the party’s main interest lay farther down the ballot.",
      "sections": [
        {
          "id": "aph-right-to-life-party-of-new-york-1",
          "heading": "A national campaign and a state ticket",
          "paragraphs": [
            "After New York liberalized its abortion law in 1970, Ellen McCormack and other women on Long Island organized the Pro-Life Action Committee. McCormack sought the Democratic presidential nomination in 1976 and became the first woman to qualify for federal presidential matching funds. Two years later she ran for lieutenant governor on New York’s Right to Life ticket. In 1980 the party nominated her for president. [LOCAL_097; LOCAL_098]"
          ]
        },
        {
          "id": "aph-right-to-life-party-of-new-york-2",
          "heading": "The importance of 50,000 votes",
          "paragraphs": [
            "The party sometimes endorsed a Democrat or Republican who supported restrictions on abortion. More often it nominated a candidate running only on its line. Under New York’s rules at the time, 50,000 votes for governor qualified a party for automatic ballot access. In 1998 the Reynolds and Prior ticket cleared that mark by 6,683 votes, securing a place for the next four years. [APH_REG23; REF_135]"
          ]
        },
        {
          "id": "aph-right-to-life-party-of-new-york-3",
          "heading": "Petitions in Westchester",
          "paragraphs": [
            "Gerard Cronin and Stasia T. Vogel headed the ticket in 2002. Their 44,195 votes cost the party automatic access. Local organizers could still gather signatures for particular contests. In the Ninth Judicial District, which includes Westchester County, Right to Life candidates appeared in elections for the state Supreme Court in 2004, 2005 and 2007. The strongest of the party’s candidates in 2005 took just over four percent. [REF_137; LOCAL_099]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_097",
        "LOCAL_098",
        "APH_REG23",
        "REF_135",
        "REF_137",
        "LOCAL_099"
      ],
      "relatedIds": [
        "aph-liberal-party-of-new-york",
        "aph-conservative-party-of-new-york-state",
        "aph-independence-party-of-new-york",
        "aph-working-families-party"
      ],
      "timelineYear": 1998,
      "indexedPeriod": {
        "from": 1978,
        "to": 2007
      },
      "referenceNotes": [
        {
          "id": "APH_REG23",
          "note": "The chapter on political parties compares endorsement practices and the former gubernatorial vote threshold.",
          "url": "https://rockinst.org/wp-content/uploads/2017/10/New-York-State-Government-Second-Edition.pdf#page=586"
        },
        {
          "id": "REF_135",
          "note": "The certification reports 56,683 votes for Reynolds and Prior and identifies the qualifying parties.",
          "url": "https://elections.ny.gov/system/files/documents/2023/10/12-16-98-1998-election-results-certified-by-state-board-of-canvassers.pdf#page=2"
        },
        {
          "id": "REF_137",
          "note": "The state lists Cronin and Vogel on the Right to Life line and provides downloadable returns."
        }
      ],
      "coverage": {
        "stateCodes": [
          "NY"
        ]
      }
    },
    {
      "id": "aph-santa-monicans-for-renters-rights",
      "title": "Santa Monicans for Renters’ Rights",
      "aliases": [
        "SMRR",
        "Santa Monicans for Renters Rights"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1978–1984 · First council campaigns",
      "scopeLabel": "Municipal electoral coalition in Santa Monica, California",
      "summary": "Santa Monicans for Renters’ Rights combined a campaign for a rent control charter amendment with a slate of candidates for City Council. Its organizing continued through membership meetings and candidate endorsements.",
      "sections": [
        {
          "id": "aph-santa-monicans-for-renters-rights-1",
          "heading": "Rewriting a defeated proposal",
          "paragraphs": [
            "Senior tenants helped put rent control before Santa Monica voters in June 1978. The proposal lost. Organizers went back to attorney Robert Myers and changed the language to exempt owner-occupied buildings with up to three units. The coalition drew together tenant activists, the Santa Monica Democratic Club and a local chapter of the Campaign for Economic Democracy. [LOCAL_100; LOCAL_101]"
          ]
        },
        {
          "id": "aph-santa-monicans-for-renters-rights-2",
          "heading": "Two elections at the union hall",
          "paragraphs": [
            "On April 10, 1979, supporters gathered at the Retail Clerks union hall to celebrate the passage of Proposition A. Two council candidates backed by the coalition also won. On April 14, 1981, volunteers heard even better news at the hall. All four candidates on their council slate had won, giving the organization its first majority. Ruth Yannatta Goldway became mayor. [LOCAL_100; LOCAL_102; LOCAL_103]"
          ]
        },
        {
          "id": "aph-santa-monicans-for-renters-rights-3",
          "heading": "What to do with a majority",
          "paragraphs": [
            "The council’s new majority imposed a moratorium on commercial development and set up task forces for residents to help shape policy. In 1984 the coalition lost its council majority and reorganized as a membership group. Its endorsements remained valuable enough that local candidates competed for the backing of delegates at annual conventions decades later. [LOCAL_100; LOCAL_102; LOCAL_104; LOCAL_105]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_100",
        "LOCAL_101",
        "LOCAL_102",
        "LOCAL_103",
        "LOCAL_104",
        "LOCAL_105"
      ],
      "relatedIds": [
        "aph-charter-committee-of-cincinnati",
        "aph-human-rights-party-of-michigan-especially-ann-arbor",
        "aph-vermont-progressive-party"
      ],
      "timelineYear": 1981,
      "indexedPeriod": {
        "from": 1978,
        "to": 1984
      },
      "coverage": {
        "stateCodes": [
          "CA"
        ]
      }
    },
    {
      "id": "aph-harold-washington-party",
      "title": "Harold Washington Party",
      "aliases": [
        "Harold Washington Party of Chicago",
        "Harold Washington Party of Cook County"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1989–1995 city and county campaigns",
      "scopeLabel": "Illinois · Chicago and Cook County",
      "summary": "A party named for Chicago’s first Black mayor contested three mayoral races. Its attempt to carry that name into the suburbs led to a Supreme Court decision about who could appear on a county ballot.",
      "sections": [
        {
          "id": "aph-harold-washington-party-1",
          "heading": "A divided City Council",
          "paragraphs": [
            "When Harold Washington died in November 1987, two of his allies competed to succeed him. Chicago’s City Council debated for nineteen hours before choosing Eugene Sawyer over Fourth Ward alderman Timothy Evans as acting mayor. Evans returned to the contest in April 1989 on the Harold Washington Party ticket. With Jesse Jackson campaigning for him, he took about two votes in five and finished second to Democrat Richard M. Daley. [LOCAL_106; LOCAL_107]"
          ]
        },
        {
          "id": "aph-harold-washington-party-2",
          "heading": "A new party across the city line",
          "paragraphs": [
            "The party had established itself in Chicago. To run for Cook County offices in 1990, it had to qualify again. Its slate included candidates for sheriff, assessor and county board president. Organizers gathered 44,000 signatures for their city district petition but just 7,800 for the suburban district, well below the 25,000 required there. Opponents argued that the shortfall should disqualify the entire ticket. [LOCAL_108; LOCAL_109]"
          ]
        },
        {
          "id": "aph-harold-washington-party-3",
          "heading": "Which candidates could stay?",
          "paragraphs": [
            "In October 1990 the U.S. Supreme Court intervened to put candidates back on the ballot. Its 1992 opinion allowed Illinois to enforce the suburban requirement while protecting candidates who had qualified elsewhere in the county. Back in Chicago, former appellate judge R. Eugene Pincham ran for mayor under the party name in 1991 and Lawrence Redmond followed in 1995. [LOCAL_109; LOCAL_110; LOCAL_111]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_106",
        "LOCAL_107",
        "LOCAL_108",
        "LOCAL_109",
        "LOCAL_110",
        "LOCAL_111"
      ],
      "relatedIds": [
        "aph-democratic-party-institutional-origins",
        "aph-freedom-now-party",
        "aph-city-fusion-party-of-new-york"
      ],
      "timelineYear": 1989,
      "indexedPeriod": {
        "from": 1989,
        "to": 1995
      },
      "coverage": {
        "stateCodes": [
          "IL"
        ]
      }
    },
    {
      "id": "aph-progressive-dane",
      "title": "Progressive Dane",
      "aliases": [
        "ProDane",
        "Progressive Dane County"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1992–2017 first twenty-five years",
      "scopeLabel": "Wisconsin · Madison and Dane County",
      "summary": "Progressive Dane built an independent local party around endorsements for city, school and county offices. Its members expected elected officials to keep meeting with one another after the campaign.",
      "sections": [
        {
          "id": "aph-progressive-dane-1",
          "heading": "Eight candidates for the council",
          "paragraphs": [
            "Progressive Dane began organizing in 1992. By the spring of 1993 it had endorsed eight candidates for Madison’s Common Council. One was Bert Zipperer of District 6, an advocate for extending city benefits to same-sex partners. During the campaign, a local organization scheduled a debate between Zipperer and challenger Becky Steinhoff devoted to gay and lesbian civil rights. [LOCAL_112; LOCAL_113]"
          ]
        },
        {
          "id": "aph-progressive-dane-2",
          "heading": "From a neighborhood board to the council chair",
          "paragraphs": [
            "When founding member Marsha Rummel ran in District 6 in 2007, she brought experience as president of the Marquette Neighborhood Association and manager of a cooperative bookstore. In a campaign interview she discussed the difficulty of adding affordable homes as construction slowed. Ten years later, on April 18, 2017, her fellow council members elected her president by unanimous consent. [LOCAL_114; LOCAL_115]"
          ]
        },
        {
          "id": "aph-progressive-dane-3",
          "heading": "After the endorsement",
          "paragraphs": [
            "Madison school board member Anna Mueller Moffit credited party volunteers with teaching her how to run a campaign and helping organize the daily work. After election, the party’s written rules call for members to meet in caucuses. An officeholder who anticipates voting against the platform because of a district concern is expected to alert fellow caucus members and the steering committee in advance. [LOCAL_116; LOCAL_117]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_112",
        "LOCAL_113",
        "LOCAL_114",
        "LOCAL_115",
        "LOCAL_116",
        "LOCAL_117"
      ],
      "relatedIds": [
        "aph-progressive-party-of-wisconsin",
        "aph-human-rights-party-of-michigan-especially-ann-arbor",
        "aph-charter-committee-of-cincinnati"
      ],
      "timelineYear": 1993,
      "indexedPeriod": {
        "from": 1992,
        "to": 2017
      },
      "coverage": {
        "stateCodes": [
          "WI"
        ]
      }
    },
    {
      "id": "aph-twin-cities-area-new-party",
      "title": "Twin Cities Area New Party",
      "aliases": [
        "Twin Cities New Party",
        "Minnesota Twin Cities Area New Party"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1994–1997 legislative campaign and ballot case",
      "scopeLabel": "Minnesota · Saint Paul, House District 65A",
      "summary": "A local chapter of the national New Party wanted voters to be able to support an incumbent Democrat under a second label. Its nomination of Andy Dawkins set off a three-year fight over fusion voting.",
      "sections": [
        {
          "id": "aph-twin-cities-area-new-party-1",
          "heading": "One candidate, two nominations",
          "paragraphs": [
            "In April 1994 members chose Saint Paul representative Andy Dawkins for another term in the Minnesota House. They believed he could carry out their platform. Dawkins already had a clear path to the Democratic-Farmer-Labor nomination in District 65A, where he faced no primary opponent. He signed a second declaration of candidacy, and the DFL raised no objection to the arrangement. [LOCAL_118; LOCAL_119]"
          ]
        },
        {
          "id": "aph-twin-cities-area-new-party-2",
          "heading": "Six hundred signatures in Ramsey County",
          "paragraphs": [
            "The New Party nominated by petition. On July 18 its representatives took roughly 600 signatures to the county elections office. Supervisor Joan Pelzer refused to accept the petition because Dawkins had already filed as a DFL candidate. A federal judge upheld Minnesota’s rule that September. Dawkins won reelection on November 8, leaving his supporters to pursue the case after the campaign ended. [LOCAL_119; LOCAL_120]"
          ]
        },
        {
          "id": "aph-twin-cities-area-new-party-3",
          "heading": "What a party label could say",
          "paragraphs": [
            "In January 1996 the Eighth Circuit sided with the New Party. The judges found that making members choose another candidate placed a severe burden on their freedom to organize. The Supreme Court reversed in April 1997. Minnesota could limit each candidate to one ballot line to protect ballot integrity and political stability. The chapter remained free to endorse Dawkins publicly. [LOCAL_118; LOCAL_121; APH_SYS09]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_118",
        "LOCAL_119",
        "LOCAL_120",
        "LOCAL_121",
        "APH_SYS09"
      ],
      "relatedIds": [
        "aph-minnesota-farmer-labor-party",
        "aph-american-labor-party-of-new-york",
        "aph-working-families-party"
      ],
      "timelineYear": 1994,
      "indexedPeriod": {
        "from": 1994,
        "to": 1997
      },
      "referenceNotes": [
        {
          "id": "APH_SYS09",
          "note": "David Schultz traces the successive court rulings and explains the interests Minnesota asserted."
        }
      ],
      "coverage": {
        "stateCodes": [
          "MN"
        ]
      }
    },
    {
      "id": "aph-best-party-of-hawaii",
      "title": "Best Party of Hawaiʻi",
      "aliases": [
        "Best Party of Hawaii",
        "Frank Fasi’s Best Party",
        "Hawaii Best Party"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1994 election",
      "scopeLabel": "Hawaiʻi state party and gubernatorial ticket",
      "summary": "Honolulu mayor Frank Fasi and entertainer Danny Kaleikini took a new party to second place in the 1994 race for governor and lieutenant governor. The margin over the Republicans came from outside Honolulu.",
      "sections": [
        {
          "id": "aph-best-party-of-hawaii-1",
          "heading": "A vacancy at Honolulu Hale",
          "paragraphs": [
            "Frank Fasi spent a total of 22 years as Honolulu’s mayor, first as a Democrat and later as a Republican. In 1994 Republican leaders favored former U.S. representative Pat Saiki for governor. Fasi resigned as mayor to run under his own Best Party label. His departure set off a special election in which fourteen candidates competed to finish his term. Jeremy Harris won. [LOCAL_122; LOCAL_123; LOCAL_124]"
          ]
        },
        {
          "id": "aph-best-party-of-hawaii-2",
          "heading": "A running mate from the stage",
          "paragraphs": [
            "Fasi recruited Danny Kaleikini, a singer and businessman widely known as Hawaiʻi’s Ambassador of Aloha. Kaleikini had helped Democratic campaigns before running himself. On the trail he urged politicians to take Native Hawaiian sovereignty seriously while explaining that he wanted to retain his American citizenship. The ticket also promised to cut income taxes. [LOCAL_125]"
          ]
        },
        {
          "id": "aph-best-party-of-hawaii-3",
          "heading": "The county returns",
          "paragraphs": [
            "On November 8, Democrats Ben Cayetano and Mazie Hirono won with 134,978 votes. Fasi and Kaleikini received 113,158, ahead of Saiki and Fred Hemmings at 107,908. The Republicans edged the Best ticket by 354 votes in Honolulu, but the Best ticket led them in Hawaiʻi, Maui and Kauaʻi counties. Fasi returned to the Republican primary in 1998 and lost to Linda Lingle. [LOCAL_124; LOCAL_125; LOCAL_126]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_122",
        "LOCAL_123",
        "LOCAL_124",
        "LOCAL_125",
        "LOCAL_126"
      ],
      "relatedIds": [
        "aph-aloha-aina-party-of-hawaii",
        "aph-hawaiian-independent-home-rule-party",
        "aph-alaskan-independence-party"
      ],
      "timelineYear": 1994,
      "indexedPeriod": {
        "from": 1994,
        "to": 1994
      },
      "coverage": {
        "stateCodes": [
          "HI"
        ]
      }
    },
    {
      "id": "aph-republican-moderate-party-of-alaska",
      "title": "Republican Moderate Party of Alaska",
      "aliases": [
        "Alaska Republican Moderate Party",
        "Republican Moderates of Alaska",
        "RMP"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1998–2005 · Ballot qualification and litigation",
      "scopeLabel": "Alaska state party",
      "summary": "Alaska offered separate Republican and Republican Moderate primary ballots in 2002. Founder Ray Metcalfe’s earlier showing for governor had earned the smaller organization the right to nominate its own candidates.",
      "sections": [
        {
          "id": "aph-republican-moderate-party-of-alaska-1",
          "heading": "A petition puts the party on the ballot",
          "paragraphs": [
            "In 1998 Ray Metcalfe collected signatures to run for governor. At that point the petition qualified him alone. When he won more than six percent of the vote, the Republican Moderates gained recognition as a party. By August 2002 an unaffiliated voter could select their ballot from six party choices at the primary. [LOCAL_127; DIR_048B; LOCAL_128]"
          ]
        },
        {
          "id": "aph-republican-moderate-party-of-alaska-2",
          "heading": "Two candidates explain moderation",
          "paragraphs": [
            "The 2002 general election paired Raymond VinZant Sr. for governor with retired teacher Dawn Mendias for lieutenant governor. Their statements in Alaska’s election pamphlet offered different definitions of the party. VinZant emphasized fiscal restraint and social tolerance. Mendias considered the absence of a binding platform a virtue that let candidates respond to their constituents. VinZant also explained why he wanted at least three percent of the vote. [LOCAL_129; LOCAL_130; LOCAL_131]"
          ]
        },
        {
          "id": "aph-republican-moderate-party-of-alaska-3",
          "heading": "When recognition expired",
          "paragraphs": [
            "The ticket polled just 0.65 percent. Its 3,151 registered voters also fell short of the 6,945 required under the alternative membership test. The state withdrew recognition in February 2003. Metcalfe challenged the rules while seeking a U.S. Senate place on the 2004 ballot. The Alaska Supreme Court reversed a preliminary order that would have put him on it. [LOCAL_127]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_127",
        "DIR_048B",
        "LOCAL_128",
        "LOCAL_129",
        "LOCAL_130",
        "LOCAL_131"
      ],
      "relatedIds": [
        "aph-alaskan-independence-party",
        "aph-independence-reform-independence-alliance-party-of-minnesota",
        "aph-independence-party-of-new-york"
      ],
      "timelineYear": 2002,
      "indexedPeriod": {
        "from": 1998,
        "to": 2005
      },
      "referenceNotes": [
        {
          "id": "DIR_048B",
          "note": "The state explains who could choose among six party ballots in 2002."
        }
      ],
      "coverage": {
        "stateCodes": [
          "AK"
        ]
      }
    },
    {
      "id": "aph-mountain-party-of-west-virginia",
      "title": "Mountain Party of West Virginia",
      "aliases": [
        "Denise Giardina",
        "Charlotte Pritt",
        "Chase Linko-Looper",
        "Mountain Party"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "2000–2024 elections",
      "scopeLabel": "West Virginia state party",
      "summary": "In West Virginia, a vote for a minor party’s candidate for governor could decide whether that party would appear on the next ballot. The Mountain Party first met that test in 2000 with a campaign against mountaintop removal mining.",
      "sections": [
        {
          "id": "aph-mountain-party-of-west-virginia-1",
          "heading": "A novelist runs for governor",
          "paragraphs": [
            "Organizers gathered about 13,000 petition signatures to put novelist Denise Giardina on the ballot. She drew attention to the damage blasting did to mountain communities. She also defended small schools and wanted land owned by large corporations assessed more fairly for tax purposes. [LOCAL_132; LOCAL_133; LOCAL_137]"
          ]
        },
        {
          "id": "aph-mountain-party-of-west-virginia-2",
          "heading": "What one percent meant",
          "paragraphs": [
            "State law tied party recognition to a share of the vote for governor. Giardina received 10,416 votes, about 1.6 percent. That result cleared the one percent threshold and gave organizers a way to field candidates again without repeating the original petition drive. [LOCAL_132; LOCAL_134; LOCAL_135]"
          ]
        },
        {
          "id": "aph-mountain-party-of-west-virginia-3",
          "heading": "Two later tests",
          "paragraphs": [
            "Charlotte Pritt had carried the Democratic nomination for governor in 1996. Twenty years later she ran under the Mountain Party label and earned 42,068 votes, close to six percent. In 2024 Chase Linko-Looper’s 9,596 votes again cleared the threshold. [LOCAL_135; LOCAL_136]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_132",
        "LOCAL_133",
        "LOCAL_134",
        "LOCAL_135",
        "LOCAL_136",
        "LOCAL_137"
      ],
      "relatedIds": [
        "aph-green-parties-and-the-green-party-of-the-united-states",
        "aph-independent-party-of-oregon"
      ],
      "timelineYear": 2016,
      "indexedPeriod": {
        "from": 2000,
        "to": 2024
      },
      "coverage": {
        "stateCodes": [
          "WV"
        ]
      }
    },
    {
      "id": "aph-socialist-party-of-butte",
      "title": "Socialist Party of Butte",
      "aliases": [
        "Butte Socialist local",
        "Butte Local of the Socialist Party of Montana",
        "Butte municipal Socialists"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "1907–1920 · City campaigns and Socialist Hall",
      "scopeLabel": "Local Socialist Party organization in Butte, Montana",
      "summary": "In a copper town where the Anaconda company dominated the economy, the Butte Socialists put forward candidates for city jobs ranging from mayor to police magistrate. Their organization also ran a meeting place for the wider Montana movement.",
      "sections": [
        {
          "id": "aph-socialist-party-of-butte-1",
          "heading": "A slate down to the wards",
          "paragraphs": [
            "On March 5, 1907, the city convention assembled at Engineers’ Hall and promptly moved to Judge Donald’s courtroom. Delegates endorsed the Socialist Party’s state and national programs and asked the city to provide work for unemployed residents. They chose candidates for mayor, treasurer and police magistrate and nominated aldermen in six wards. Two more wards would choose their candidates in caucuses. [LOCAL_138]"
          ]
        },
        {
          "id": "aph-socialist-party-of-butte-2",
          "heading": "A minister in the mayor’s office",
          "paragraphs": [
            "In 1911 voters elected Lewis Duncan, a Unitarian minister, as mayor. His administration paved streets, built sidewalks in working-class neighborhoods and applied health codes to local businesses. In 1913 the Social Democratic Herald reported that Duncan had won another term despite a joint effort by Democrats and Republicans to defeat him. Seven Socialist aldermen won alongside him. [LOCAL_139; LOCAL_140]"
          ]
        },
        {
          "id": "aph-socialist-party-of-butte-3",
          "heading": "The meeting hall on Harrison Avenue",
          "paragraphs": [
            "A judge removed Duncan from office amid the labor conflict of 1914. Two years later party members built Socialist Hall at 1957 Harrison Avenue. The Butte local shared space with the state party and its publishing company. In 1920 the party transferred the building to the publishers of the Butte Bulletin, whose editor supported the Nonpartisan League. [LOCAL_141; LOCAL_142; LOCAL_143]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_138",
        "LOCAL_139",
        "LOCAL_140",
        "LOCAL_141",
        "LOCAL_142",
        "LOCAL_143"
      ],
      "relatedIds": [
        "aph-socialist-party-of-america",
        "aph-nonpartisan-league-and-north-dakota-democratic-npl",
        "aph-union-labor-party-of-san-francisco"
      ],
      "timelineYear": 1911,
      "indexedPeriod": {
        "from": 1907,
        "to": 1920
      },
      "coverage": {
        "stateCodes": [
          "MT"
        ]
      }
    },
    {
      "id": "aph-working-class-party-of-michigan",
      "title": "Working Class Party of Michigan",
      "aliases": [
        "Michigan Working Class Party",
        "Working Class Party in Michigan"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "2014–2022 organizing and early campaigns",
      "scopeLabel": "Michigan · Statewide and congressional campaigns",
      "summary": "Organizers who first worked together on Michigan races in 2014 won a place on the state ballot in 2016. They used elections for the State Board of Education to reach voters far beyond their congressional districts.",
      "sections": [
        {
          "id": "aph-working-class-party-of-michigan-1",
          "heading": "Petitioning at the grocery store",
          "paragraphs": [
            "Mary Anne Hering traced the party’s beginnings to a group that worked on congressional and Dearborn school board campaigns in 2014. In January 2016 volunteers began collecting signatures at farmers markets, supermarkets and secretary of state offices. Hering recalled that the effort grew to about seventy volunteers. They collected more than 50,000 signatures against a state requirement of 31,566. [LOCAL_144; LOCAL_145]"
          ]
        },
        {
          "id": "aph-working-class-party-of-michigan-2",
          "heading": "Three names in the first election",
          "paragraphs": [
            "Hering ran for the State Board of Education. Interviewed on Michigan public radio, she pointed to unsafe water in Flint and conditions in Detroit schools as reasons to organize independently of both major parties. The ticket also included two congressional candidates. Gary Walkowicz received 9,183 votes in the contest won by incumbent Democrat Debbie Dingell, finishing ahead of Libertarian Tom Bagwell. [LOCAL_144; LOCAL_145; REF_427; LOCAL_146]"
          ]
        },
        {
          "id": "aph-working-class-party-of-michigan-3",
          "heading": "Who could choose the next slate?",
          "paragraphs": [
            "At the July 2018 convention, the party reserved the nomination vote for people who had helped qualify it for the ballot or worked on its first campaign. Delegates chose five congressional candidates, four state Senate candidates and two for the education board. The last pair, Hering and Logan Smith, brought a teacher and a recent Detroit public school graduate together on the statewide ticket. [LOCAL_146; LOCAL_147]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_144",
        "LOCAL_145",
        "REF_427",
        "LOCAL_146",
        "LOCAL_147"
      ],
      "relatedIds": [
        "aph-labor-party-of-the-1996-founding-convention",
        "aph-working-families-party",
        "aph-human-rights-party-of-michigan-especially-ann-arbor"
      ],
      "timelineYear": 2016,
      "indexedPeriod": {
        "from": 2014,
        "to": 2022
      },
      "referenceNotes": [
        {
          "id": "REF_427",
          "note": "The Michigan tables give the votes for Walkowicz and the other congressional candidates.",
          "url": "https://www.fec.gov/resources/cms-content/documents/federalelections2016.pdf#page=136"
        }
      ],
      "coverage": {
        "stateCodes": [
          "MI"
        ]
      }
    },
    {
      "id": "aph-fireproof-party-of-chicago",
      "title": "Fireproof Party of Chicago",
      "aliases": [
        "Union Fire Proof ticket",
        "Fireproof Reform Party",
        "Chicago Fire-Proof ticket"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1871 election and reconstruction through 1873",
      "scopeLabel": "Illinois · Chicago municipal elections",
      "summary": "Weeks after the Great Chicago Fire, a municipal reform ticket elected newspaper editor Joseph Medill mayor. Its success turned the questions of where and how to rebuild into tests of city government.",
      "sections": [
        {
          "id": "aph-fireproof-party-of-chicago-after-the-fire",
          "heading": "An election weeks after the fire",
          "paragraphs": [
            "On November 7, 1871, Chicago voters elected Joseph Medill over Charles C. P. Holden. Medill was a Republican newspaper editor running on a local coalition known as the Union Fire Proof ticket. Other candidates on that ticket won fourteen Common Council seats. The election came only weeks after the October fire had destroyed much of the business district and housing on the North Side. [LOCAL_FIRE_ELECTION; LOCAL_FIRE_COURTHOUSE]"
          ],
          "image": {
            "src": "/assets/party-history/chicago-fire-1871.jpg",
            "width": 960,
            "height": 858,
            "sourceId": "LOCAL_FIRE_COURTHOUSE",
            "alt": "People and a wagon stand among rubble in front of the fire-damaged Chicago courthouse.",
            "caption": "Chicago’s courthouse after the October 1871 fire, photographed by C. R. Clark.",
            "credit": "C. R. Clark, Newberry Library",
            "rights": "Public domain."
          }
        },
        {
          "id": "aph-fireproof-party-of-chicago-where-wood-was-allowed",
          "heading": "Where wood could still be used",
          "paragraphs": [
            "In his inaugural address Medill described city offices that had lost tax rolls and other documents. The city had to restore its records and rebuild while collecting revenue from a damaged economy. In 1872 Chicago enlarged the area where the outer walls of new buildings had to be made of brick or stone. The fire limits were intended to slow the spread of fires and required costlier materials inside the boundary. [LOCAL_FIRE_ADDRESS; LOCAL_FIRE_LIMITS; LOCAL_FIRE_PETITION]",
            "The question remained contentious after Medill’s term. Once Chicago extended the limits to the entire city in 1874, petitioners later argued that the rule restricted construction of affordable housing. Fire insurers opposed relaxing it. The reform ticket had made material standards an election issue, and the 1881 petition shows who continued to bear their cost. [LOCAL_FIRE_LIMITS; LOCAL_FIRE_PETITION]"
          ]
        },
        {
          "id": "aph-fireproof-party-of-chicago-a-new-city-coalition",
          "heading": "A rival coalition takes City Hall",
          "paragraphs": [
            "Medill left office before the end of his term. Acting mayor Lester Legrand Bond ran in November 1873 on the Union ticket. Voters chose Harvey Doolittle Colvin of the People’s Party instead. The coalition elected during the rebuilding emergency had held the mayoralty for one election cycle. [LOCAL_FIRE_ELECTION; LOCAL_FIRE_POLITICS]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_FIRE_ELECTION",
        "LOCAL_FIRE_ADDRESS",
        "LOCAL_FIRE_LIMITS",
        "LOCAL_FIRE_PETITION",
        "LOCAL_FIRE_POLITICS",
        "LOCAL_FIRE_COURTHOUSE"
      ],
      "relatedIds": [
        "aph-union-labor-party-of-san-francisco",
        "aph-city-party-of-philadelphia"
      ],
      "timelineYear": 1871,
      "indexedPeriod": {
        "from": 1871,
        "to": 1873
      },
      "coverage": {
        "stateCodes": ["IL"]
      }
    },
    {
      "id": "aph-law-and-order-party-of-kansas-territory",
      "title": "Law and Order Party of Kansas Territory",
      "aliases": [
        "Kansas Law and Order Party",
        "Leavenworth Law and Order convention",
        "Kansas proslavery party"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1855 organization and the Lecompton campaign through 1858",
      "scopeLabel": "Kansas Territory · Territorial government and statehood campaign",
      "summary": "The territorial Law and Order Party backed a legislature that protected slavery and organized against the Free-State movement. The proslavery statehood campaign later produced the Lecompton Constitution and three votes with different rules.",
      "sections": [
        {
          "id": "aph-law-and-order-party-of-kansas-territory-the-leavenworth-convention",
          "heading": "Defending territorial authority",
          "paragraphs": [
            "In November 1855 supporters of the existing territorial government called a convention at Leavenworth. They asked delegates to defend the territorial legislature and its laws. The call answered Free-State organizers who had already drafted a rival constitution at Topeka. Sara Robinson, a Free-State writer, reproduced the Leavenworth call in her contemporary account. The name Law and Order expressed the Kansas organizers’ claim to lawful authority while they defended a legislature that protected slavery. [LOCAL_KS_LO_CALL; LOCAL_KS_LO_CONSTITUTIONS]"
          ]
        },
        {
          "id": "aph-law-and-order-party-of-kansas-territory-two-versions-of-one-constitution",
          "heading": "Two versions of one constitution",
          "paragraphs": [
            "Proslavery organizers drafted a constitution at Lecompton in 1857. In December, voters were offered a constitution with slavery and a constitution without slavery. Both choices would have put the document into effect. The second would still have protected the ownership claims of people already holding enslaved people in the territory. Free-State supporters largely boycotted that vote. The territorial legislature later challenged totals from some of the precincts that had reported the largest proslavery votes. [LOCAL_KS_LECOMPTON_TEXT; LOCAL_KS_LECOMPTON_BALLOTS; LOCAL_KS_LECOMPTON_RETURNS]"
          ]
        },
        {
          "id": "aph-law-and-order-party-of-kansas-territory-a-vote-on-admission",
          "heading": "A vote on admission",
          "paragraphs": [
            "In January 1858 a separate referendum let voters reject the whole constitution, and they did. Congress then passed the English Bill, offering admission under Lecompton on revised federal land-grant terms if territorial voters approved the offer. They rejected it in August. Kansas later entered the Union as a free state under the Wyandotte Constitution. The December choice about the slavery clause and the later votes on the whole proposal answered different questions. [LOCAL_KS_LECOMPTON_BALLOTS; LOCAL_KS_ENGLISH_ACT; LOCAL_KS_LO_CONSTITUTIONS]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_KS_LO_CALL",
        "LOCAL_KS_LO_CONSTITUTIONS",
        "LOCAL_KS_LECOMPTON_TEXT",
        "LOCAL_KS_LECOMPTON_BALLOTS",
        "LOCAL_KS_LECOMPTON_RETURNS",
        "LOCAL_KS_ENGLISH_ACT"
      ],
      "relatedIds": [
        "aph-free-state-party-of-kansas-territory",
        "aph-republican-party-institutional-origins"
      ],
      "timelineYear": 1858,
      "indexedPeriod": {
        "from": 1855,
        "to": 1858
      },
      "coverage": {
        "stateCodes": ["KS"]
      }
    },
    {
      "id": "aph-union-republican-party-of-delaware",
      "title": "Union Republican Party of Delaware",
      "aliases": [
        "Delaware Union Republicans",
        "Addicks Republicans",
        "Addicks faction"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "Mid-1890s split through the 1906 reunion",
      "scopeLabel": "Delaware · State legislative elections and U.S. Senate selection",
      "summary": "Supporters of gas entrepreneur John Edward Addicks organized as Union Republicans in a split over who would represent Delaware in the U.S. Senate. The two Republican factions eventually elected one senator apiece, while Addicks himself never won a seat.",
      "sections": [
        {
          "id": "aph-union-republican-party-of-delaware-senators-chosen-by-legislators",
          "heading": "A race decided inside the legislature",
          "paragraphs": [
            "Delaware voters chose their legislators, and the state legislature then chose U.S. senators. Addicks sought a Senate seat by building support among legislative candidates and Republican organizers. By the mid-1890s his followers were known as Union Republicans, and rival Republicans were known as Regulars. In 1897 Addicks contested Democrat Richard R. Kenney’s Senate seat. The U.S. Senate left Kenney seated. [LOCAL_DE_ADDICKS; LOCAL_DE_UNION_FACTION]"
          ]
        },
        {
          "id": "aph-union-republican-party-of-delaware-two-vacancies",
          "heading": "Two empty seats",
          "paragraphs": [
            "The legislature failed to elect a successor to George Gray in 1899. Kenney’s term ended in 1901 without a successor either. Delaware then had no senator until the factions reached an agreement in March 1903. The deadlock mattered outside the Republican party because the state had no one to take either of its two places in the Senate. [LOCAL_DE_SENATE_ROSTER; LOCAL_DE_UNION_FACTION]"
          ]
        },
        {
          "id": "aph-union-republican-party-of-delaware-one-senator-from-each-faction",
          "heading": "One senator from each faction",
          "paragraphs": [
            "On March 2, 1903, the factions agreed to elect J. Frank Allee, a Union Republican, to the term ending in 1907. L. Heisler Ball, a Regular, took the term ending in 1905. Addicks continued to seek a seat until 1906, when the Republican groups reunited to send Henry A. du Pont to Washington. The portrait shows Allee, the Union Republican who actually served. [LOCAL_DE_ALLEE_BALL; LOCAL_DE_SENATE_ROSTER; LOCAL_DE_ADDICKS; LOCAL_DE_ALLEE_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/j-frank-allee.jpg",
            "width": 164,
            "height": 225,
            "sourceId": "LOCAL_DE_ALLEE_PORTRAIT",
            "alt": "A portrait of J. Frank Allee in a dark suit and white collar, with a broad mustache.",
            "caption": "Senator J. Frank Allee, circa 1905. Delaware’s Union Republicans gained a Senate seat through his election in 1903.",
            "credit": "Biographical Directory of the United States Congress",
            "rights": "Public domain."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_DE_ADDICKS",
        "LOCAL_DE_UNION_FACTION",
        "LOCAL_DE_ALLEE_BALL",
        "LOCAL_DE_SENATE_ROSTER",
        "LOCAL_DE_ALLEE_PORTRAIT"
      ],
      "relatedIds": [
        "aph-republican-party-institutional-origins",
        "aph-lincoln-party-of-pennsylvania"
      ],
      "timelineYear": 1903,
      "indexedPeriod": {
        "from": 1895,
        "to": 1906
      },
      "coverage": {
        "stateCodes": ["DE"]
      }
    },
    {
      "id": "aph-lincoln-party-of-pennsylvania",
      "title": "Lincoln Party of Pennsylvania",
      "aliases": [
        "Pennsylvania Lincoln Party",
        "Lincoln Republicans of Pennsylvania"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1905–1906 statewide reform campaigns",
      "scopeLabel": "Pennsylvania · State treasury and governor elections",
      "summary": "Insurgent Republicans used the Lincoln Party line to back reform candidates statewide. Their alliance sent William H. Berry to the treasury, where he challenged the cost of furnishing the new Pennsylvania Capitol.",
      "sections": [
        {
          "id": "aph-lincoln-party-of-pennsylvania-a-statewide-ticket",
          "heading": "A statewide ticket for reform Republicans",
          "paragraphs": [
            "Philadelphia reformers organized the City Party around county offices in 1905. In the same election, Republicans opposed to the state organization formed the Lincoln Party and endorsed Democrat William H. Berry for state treasurer. He won 546,892 votes statewide, with 127,512 cast on the Lincoln line. The separate line let Republicans back Berry while keeping their own state organization visible on the ballot. [HIST_PHILA_REFORM_ELECTION; LOCAL_PA_BERRY]"
          ]
        },
        {
          "id": "aph-lincoln-party-of-pennsylvania-checking-the-capitol-bills",
          "heading": "Checking the Capitol bills",
          "paragraphs": [
            "As treasurer in 1906, Berry challenged spending on furnishings for Pennsylvania’s new Capitol. Money for construction had been accounted for separately from equipment and interior appointments. Berry drew attention to the latter bills, which pushed total spending well above the main construction appropriation. The new building was dedicated on October 4, with President Theodore Roosevelt speaking at the ceremony. The stereograph records the public dedication during the controversy over the bills. [LOCAL_PA_BERRY; LOCAL_PA_CAPITOL_COST; LOCAL_PA_CAPITOL_PHOTO]"
          ],
          "image": {
            "src": "/assets/party-history/pennsylvania-capitol-dedication.jpg",
            "width": 640,
            "height": 327,
            "sourceId": "LOCAL_PA_CAPITOL_PHOTO",
            "alt": "Two views of a dense crowd gathered in front of a flag-draped platform at the Pennsylvania Capitol.",
            "caption": "A stereograph of President Theodore Roosevelt at the dedication of Pennsylvania’s new Capitol, October 4, 1906.",
            "credit": "Berry, Kelley & Chadwick, Library of Congress",
            "rights": "Public domain."
          }
        },
        {
          "id": "aph-lincoln-party-of-pennsylvania-the-next-statewide-test",
          "heading": "The next statewide test",
          "paragraphs": [
            "In 1906 the Lincoln Party and Democrats backed Lewis Emery Jr. for governor. Emery drew 145,657 votes on the Lincoln line out of 458,054 across all his lines. Edwin S. Stuart won with 506,418 votes. The separate totals allow readers to see how much each ballot line contributed to the statewide coalition. The reformers won the state treasury in 1905 and fell short of the governorship the following year. [LOCAL_PA_LINCOLN_VOTE; HIST_PHILA_REFORM_ELECTION]"
          ]
        }
      ],
      "sourceIds": [
        "HIST_PHILA_REFORM_ELECTION",
        "LOCAL_PA_LINCOLN_VOTE",
        "LOCAL_PA_BERRY",
        "LOCAL_PA_CAPITOL_COST",
        "LOCAL_PA_CAPITOL_PHOTO"
      ],
      "relatedIds": [
        "aph-city-party-of-philadelphia",
        "aph-union-republican-party-of-delaware"
      ],
      "timelineYear": 1906,
      "indexedPeriod": {
        "from": 1905,
        "to": 1906
      },
      "coverage": {
        "stateCodes": ["PA"]
      }
    },
    {
      "id": "aph-city-reform-association-of-baltimore",
      "title": "City Reform Association of Baltimore",
      "aliases": [
        "Baltimore Reform ticket",
        "Baltimore City Reform Association",
        "George William Brown’s Reform ticket"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1859 organizing, 1860 municipal victory and the Civil War crisis",
      "scopeLabel": "Maryland · Baltimore municipal ticket",
      "summary": "Baltimore’s City Reform Association brought former Whigs and Democrats together against the Know-Nothing organization. After Maryland changed who supervised city elections, the reformers won City Hall in 1860.",
      "sections": [
        {
          "id": "aph-city-reform-association-of-baltimore-why-the-polls-became-the-issue",
          "heading": "Why the polls became the issue",
          "paragraphs": [
            "Baltimore’s American Party, also known as the Know-Nothings, held the mayor’s office in the late 1850s. Intimidation and violence at polling places helped turn merchants, lawyers and other civic leaders against the administration. By 1859 they had organized through the City Reform Association. Voters had reason to question whether they could cast a ballot safely when the mayor appointed both the police and the election judges. [LOCAL_BAL_REFORM_CONTEXT; LOCAL_BAL_REFORM_HALL; LOCAL_BAL_REFORM_VOTING]"
          ]
        },
        {
          "id": "aph-city-reform-association-of-baltimore-a-new-board-and-a-reform-slate",
          "heading": "A new board and a reform slate",
          "paragraphs": [
            "In 1860 Maryland moved control of the city police and elections to a state-controlled board. The board could divide wards into precincts and appoint their election judges. The act also excluded people it called ‘Black Republicans’ from offices under the board, a partisan restriction in the legislation presented as election reform. Baltimore challenged the transfer of police authority in court. [LOCAL_BAL_REFORM_POLICE_ACT; LOCAL_BAL_REFORM_POLICE_CASE; LOCAL_BAL_REFORM_VOTING]",
            "The association ran candidates for City Council and backed lawyer George William Brown for mayor. In October, Brown defeated Samuel Hindes of the Know-Nothing organization by a wide margin. Reformers also won control of the council. Brown took office in November. [LOCAL_BAL_REFORM_CONTEXT; LOCAL_BAL_REFORM_HALL; LOCAL_BAL_BROWN_TERM; LOCAL_BAL_BROWN_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/george-william-brown-baltimore.jpg",
            "width": 159,
            "height": 229,
            "sourceId": "LOCAL_BAL_BROWN_PORTRAIT",
            "alt": "George William Brown in a three-piece suit, with a mustache and a white collar.",
            "caption": "Reform mayor George William Brown in a portrait reproduced in The Mayors of Baltimore in 1919.",
            "credit": "Maryland State Archives, James F. Schneider Collection",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-city-reform-association-of-baltimore-an-election-cut-short-by-war",
          "heading": "A mayoralty cut short by war",
          "paragraphs": [
            "On April 19, 1861, a fight broke out in Pratt Street as Massachusetts soldiers passed through Baltimore on their way to Washington. Brown went to the scene and later wrote his own account of the clash. Federal authorities detained him that September, and the president of the council’s First Branch took over as acting mayor. The reform ticket had changed who ran the city, but its mayor lost the chance to serve out his elected term. [LOCAL_BAL_BROWN_ACCOUNT; LOCAL_BAL_BROWN_TERM]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_BAL_REFORM_CONTEXT",
        "LOCAL_BAL_REFORM_HALL",
        "LOCAL_BAL_REFORM_POLICE_ACT",
        "LOCAL_BAL_REFORM_VOTING",
        "LOCAL_BAL_REFORM_POLICE_CASE",
        "LOCAL_BAL_BROWN_PORTRAIT",
        "LOCAL_BAL_BROWN_ACCOUNT",
        "LOCAL_BAL_BROWN_TERM"
      ],
      "relatedIds": [
        "aph-american-party-or-know-nothings",
        "aph-fireproof-party-of-chicago"
      ],
      "timelineYear": 1860,
      "indexedPeriod": {
        "from": 1859,
        "to": 1861
      },
      "coverage": {
        "stateCodes": ["MD"]
      }
    },
    {
      "id": "aph-good-government-organization-of-los-angeles",
      "title": "Good Government Organization of Los Angeles",
      "aliases": [
        "Los Angeles Good Government League",
        "Los Angeles Good Government ticket",
        "George Alexander’s Good Government ticket"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1909 recall and municipal campaigns through 1911",
      "scopeLabel": "California · Los Angeles mayoral coalition",
      "summary": "Reformers helped George Alexander win Los Angeles’s 1909 recall election. By 1911 the Good Government Organization backed him against a strong Socialist campaign in the first city mayoral election in which women voted.",
      "sections": [
        {
          "id": "aph-good-government-organization-of-los-angeles-a-recall-puts-alexander-in-office",
          "heading": "A recall puts Alexander in office",
          "paragraphs": [
            "Los Angeles added the recall to its city charter in 1903, giving voters a way to force an election before an official’s term ended. Reformers used it against Mayor Arthur Harper in 1909. Harper resigned before the March 26 vote. Former county supervisor George Alexander won the election over Socialist Fred C. Wheeler and won again at the regular election that December. Wheeler’s close showing gave an early indication of the Socialists’ municipal strength. [LOCAL_LA_GGO_RECALL; LOCAL_LA_GGO_RECALL_NEWS; LOCAL_LA_GGO_ALEXANDER_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/george-alexander-los-angeles.png",
            "width": 291,
            "height": 442,
            "sourceId": "LOCAL_LA_GGO_ALEXANDER_PORTRAIT",
            "alt": "George Alexander in profile, with a white chin beard, dark bow tie and lapel pin.",
            "caption": "Steckel’s portrait of George Alexander, published in Out West in 1909 after Alexander became mayor.",
            "credit": "Steckel, Out West, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-good-government-organization-of-los-angeles-a-challenge-from-the-socialists",
          "heading": "A challenge from the Socialists",
          "paragraphs": [
            "In 1911 oilman Samuel C. Graham led the Good Government Organization in backing Alexander’s reelection. Socialist candidate Job Harriman proposed putting private utilities under public ownership and reserving Owens Valley water for city customers. He placed first in the October primary, short of an outright majority. The Good Government campaign linked Harriman to the defense of the McNamara brothers in the Los Angeles Times bombing case. The brothers pleaded guilty between the primary and runoff, changing the final days of the contest. [LOCAL_LA_GGO_CAMPAIGN_CARD; LOCAL_LA_GGO_HARRIMAN]"
          ]
        },
        {
          "id": "aph-good-government-organization-of-los-angeles-the-first-mayoral-vote-for-women",
          "heading": "The first mayoral vote for women",
          "paragraphs": [
            "California adopted woman suffrage in October 1911. Alexander’s backers and the Socialists both worked to register newly eligible women before the December 5 runoff. Alexander won and remained mayor until July 1913. The election paired a contest over who should run the city’s utilities with an immediate change in who could vote on the city’s leadership. [LOCAL_LA_GGO_WOMEN_VOTERS; LOCAL_LA_GGO_HARRIMAN; LOCAL_LA_GGO_ELECTION_ROSTER]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_LA_GGO_RECALL",
        "LOCAL_LA_GGO_RECALL_NEWS",
        "LOCAL_LA_GGO_ALEXANDER_PORTRAIT",
        "LOCAL_LA_GGO_CAMPAIGN_CARD",
        "LOCAL_LA_GGO_HARRIMAN",
        "LOCAL_LA_GGO_WOMEN_VOTERS",
        "LOCAL_LA_GGO_ELECTION_ROSTER"
      ],
      "relatedIds": [
        "aph-good-government-league-of-san-antonio",
        "aph-socialist-party-of-america",
        "aph-municipal-ownership-party-of-seattle"
      ],
      "timelineYear": 1911,
      "indexedPeriod": {
        "from": 1909,
        "to": 1911
      },
      "coverage": {
        "stateCodes": ["CA"]
      }
    },
    {
      "id": "aph-keystone-party-of-pennsylvania",
      "title": "Keystone Party of Pennsylvania",
      "aliases": [
        "Pennsylvania Keystone Party of 1910",
        "Keystone ticket of 1910",
        "Philadelphia Keystone-Democratic fusion ticket"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1910 statewide ticket and Philadelphia campaigns through 1913",
      "scopeLabel": "Pennsylvania · State and municipal reform tickets",
      "summary": "The Keystone Party brought insurgent Republicans and Democrats together in 1910. It placed second in the governor’s race and helped elect Philadelphia’s mayor the next year.",
      "sections": [
        {
          "id": "aph-keystone-party-of-pennsylvania-nominating-a-state-ticket",
          "heading": "An independent ticket for governor",
          "paragraphs": [
            "Delegates meeting in Philadelphia in July 1910 adopted the Keystone name and nominated William H. Berry for governor. Berry had won the state treasury five years earlier with Democratic and Lincoln Party support. As treasurer he had exposed spending on furnishings for the new state Capitol. This time Democrats nominated state senator Webster Grim, and Berry carried the new party’s own ticket. [LOCAL_PA_KEYSTONE_CONVENTION; LOCAL_PA_BERRY; LOCAL_PA_KEYSTONE_PHILA_REFORM]",
            "Republican John K. Tener won with 415,614 votes. Berry received 382,127 on the Keystone line, while Grim drew 129,395 on the Democratic line. Those returns put a new party ahead of one of the two established parties and just 33,487 votes short of the winner. [LOCAL_PA_LINCOLN_VOTE; LOCAL_PA_KEYSTONE_TENER]"
          ]
        },
        {
          "id": "aph-keystone-party-of-pennsylvania-the-fusion-that-won-philadelphia",
          "heading": "The fusion that won Philadelphia",
          "paragraphs": [
            "Keystone organizers nominated Rudolph Blankenburg for mayor in 1911. Democrats supported him too. That arrangement, called fusion, meant that voters from separate parties could support the same candidate. Blankenburg defeated Republican George H. Earle Jr. by 4,495 votes. His public works director, Morris L. Cooke, used standard specifications and open bidding for city contracts. Later in the term, Blankenburg presided over the 1915 groundbreaking for the Broad Street Subway. [LOCAL_PA_KEYSTONE_PHILA_ELECTION; LOCAL_PA_KEYSTONE_PHILA_REFORM; LOCAL_PA_KEYSTONE_PUBLIC_WORKS; LOCAL_PA_KEYSTONE_BLANKENBURG_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/rudolph-blankenburg-philadelphia.jpg",
            "width": 960,
            "height": 1280,
            "sourceId": "LOCAL_PA_KEYSTONE_BLANKENBURG_PORTRAIT",
            "alt": "Rudolph Blankenburg wearing a white bow tie, with a full white beard and swept-back hair.",
            "caption": "Philadelphia mayor Rudolph Blankenburg in The World’s Work, 1914.",
            "credit": "The World’s Work, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-keystone-party-of-pennsylvania-a-separate-ticket-in-1913",
          "heading": "A separate ticket in 1913",
          "paragraphs": [
            "The reform alliance split in the next city election. In 1913 the Keystone Party ran D. Clarence Gibboney for Philadelphia district attorney. The Washington Party carried the main fusion candidate, George W. Carr. Both lost to Republican incumbent Samuel T. Rotan. [LOCAL_PA_KEYSTONE_PHILA_REFORM]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_PA_KEYSTONE_CONVENTION",
        "LOCAL_PA_BERRY",
        "LOCAL_PA_LINCOLN_VOTE",
        "LOCAL_PA_KEYSTONE_TENER",
        "LOCAL_PA_KEYSTONE_PHILA_ELECTION",
        "LOCAL_PA_KEYSTONE_PHILA_REFORM",
        "LOCAL_PA_KEYSTONE_BLANKENBURG_PORTRAIT",
        "LOCAL_PA_KEYSTONE_PUBLIC_WORKS"
      ],
      "relatedIds": [
        "aph-lincoln-party-of-pennsylvania",
        "aph-city-party-of-philadelphia",
        "aph-progressive-party-of-1912-or-bull-moose-party"
      ],
      "timelineYear": 1910,
      "indexedPeriod": {
        "from": 1910,
        "to": 1913
      },
      "coverage": {
        "stateCodes": ["PA"]
      }
    },
    {
      "id": "aph-farmer-labor-reconstruction-league-of-oklahoma",
      "title": "Farmer-Labor Reconstruction League of Oklahoma",
      "aliases": [
        "Oklahoma Farmer-Labor Reconstruction League",
        "Shawnee platform coalition",
        "Oklahoma Reconstruction League"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1921 organizing, the 1922 election and the Walton administration",
      "scopeLabel": "Oklahoma · Statewide coalition active in Democratic primaries",
      "summary": "Oklahoma farm and labor organizations wrote a common platform and backed Jack Walton through the Democratic primary. They won the governor’s office in 1922 and lost their strongest foothold when Walton was removed the next year.",
      "sections": [
        {
          "id": "aph-farmer-labor-reconstruction-league-of-oklahoma-a-common-program-at-shawnee",
          "heading": "A common program at Shawnee",
          "paragraphs": [
            "In 1921 Oklahoma Farmers’ Union leaders and organized labor met at Shawnee. The alliance included people who had worked in the state’s Nonpartisan League and Socialist movement. The platform developed at Shawnee called for measures such as cooperative marketing, cheaper farm credit and stronger protections for workers. Public grain facilities would give producers another place to store and market crops. The league brought farmers and wage workers into the same statewide campaign. [LOCAL_OK_FLRL_ORGANIZING; LOCAL_OK_FLRL_PLATFORM; LOCAL_OK_FLRL_PRECEDENT; LOCAL_OK_FLRL_WALTON_STUDY]"
          ]
        },
        {
          "id": "aph-farmer-labor-reconstruction-league-of-oklahoma-winning-the-democratic-primary",
          "heading": "Winning the Democratic primary",
          "paragraphs": [
            "The league endorsed Oklahoma City mayor John C. ‘Jack’ Walton in the 1922 Democratic primary for governor. On August 1 he took 119,248 votes, ahead of Robert H. Wilson and Thomas H. Owen. After the primary, Democratic convention delegates rewrote or removed parts of the Shawnee program before adopting their own platform. The election returns list Walton as a Democrat. He won the general election with 280,206 votes to Republican John Fields’s 230,469. [LOCAL_OK_FLRL_PRIMARY; LOCAL_OK_FLRL_DEMOCRATIC_PLANKS; LOCAL_OK_FLRL_GENERAL; LOCAL_OK_FLRL_WALTON_STUDY]"
          ]
        },
        {
          "id": "aph-farmer-labor-reconstruction-league-of-oklahoma-a-public-inauguration",
          "heading": "A public inauguration",
          "paragraphs": [
            "Walton invited the public to a barbecue at the Oklahoma City fairgrounds during his January 1923 inaugural celebrations. The invitation took his campaign’s appeal to farmers and workers into a statewide celebration. The photograph shows people filling the grounds around the food and drink stands. [LOCAL_OK_FLRL_BARBECUE_HISTORY; LOCAL_OK_FLRL_BARBECUE_PHOTO]"
          ],
          "image": {
            "src": "/assets/party-history/jack-walton-inaugural-barbecue.jpg",
            "width": 509,
            "height": 253,
            "sourceId": "LOCAL_OK_FLRL_BARBECUE_PHOTO",
            "alt": "A crowd fills the fairgrounds around a stand marked ‘COFFEE.’ Tents and buildings are visible behind it.",
            "caption": "Crowds at Jack Walton’s inaugural barbecue in Oklahoma City, January 1923.",
            "credit": "Oklahoma Historical Society, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-farmer-labor-reconstruction-league-of-oklahoma-the-coalition-loses-its-governor",
          "heading": "The coalition loses its governor",
          "paragraphs": [
            "Walton fell out with league supporters over appointments. He used martial law during a confrontation with the Ku Klux Klan, and legislators challenged his use of executive power. The House brought articles of impeachment and the Senate removed him from office in November 1923. Lieutenant Governor Martin E. Trapp succeeded him. The campaign had shown that the league could help nominate and elect a governor, and its influence weakened once that alliance in office broke apart. [LOCAL_OK_FLRL_WALTON_STUDY; LOCAL_OK_FLRL_WALTON_RECORD]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_OK_FLRL_ORGANIZING",
        "LOCAL_OK_FLRL_PLATFORM",
        "LOCAL_OK_FLRL_PRECEDENT",
        "LOCAL_OK_FLRL_DEMOCRATIC_PLANKS",
        "LOCAL_OK_FLRL_PRIMARY",
        "LOCAL_OK_FLRL_GENERAL",
        "LOCAL_OK_FLRL_WALTON_STUDY",
        "LOCAL_OK_FLRL_WALTON_RECORD",
        "LOCAL_OK_FLRL_BARBECUE_HISTORY",
        "LOCAL_OK_FLRL_BARBECUE_PHOTO"
      ],
      "relatedIds": [
        "aph-nonpartisan-league-and-north-dakota-democratic-npl",
        "aph-minnesota-farmer-labor-party",
        "aph-socialist-party-of-america"
      ],
      "timelineYear": 1922,
      "indexedPeriod": {
        "from": 1921,
        "to": 1923
      },
      "coverage": {
        "stateCodes": ["OK"]
      }
    },
    {
      "id": "aph-peoples-party-of-chicago",
      "title": "People’s Party of Chicago",
      "aliases": [
        "Chicago People’s Party",
        "Colvin’s People’s Party"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1873 election and the Colvin administration, 1873–1876",
      "scopeLabel": "Illinois · Chicago municipal ticket",
      "summary": "Chicago’s People’s Party won the mayoralty in 1873 on a promise to change Sunday-closing rules. A dispute over the city’s new charter later left two men claiming the mayor’s office.",
      "sections": [
        {
          "id": "aph-peoples-party-of-chicago-sunday-closing-and-the-1873-election",
          "heading": "Sunday closing and the 1873 election",
          "paragraphs": [
            "A dispute over opening saloons on Sundays split Chicago’s post-fire electorate. The Common Council’s prohibitions had often gone unenforced. The People’s ticket backed Harvey Doolittle Colvin, who called for repeal or modification of the rules. Anton C. Hesing helped organize the convention that put the ticket in the field. On November 4, 1873, Colvin defeated acting mayor Lester Legrand Bond, the candidate of the Union ticket. [LOCAL_FIRE_POLITICS; LOCAL_CHI_PEOPLES_ADDRESS; LOCAL_CHI_PEOPLES_HESING]"
          ],
          "image": {
            "src": "/assets/party-history/harvey-colvin.jpg",
            "width": 175,
            "height": 215,
            "sourceId": "LOCAL_CHI_PEOPLES_COLVIN_PORTRAIT",
            "alt": "Harvey Doolittle Colvin, with a full white beard and flowers in his coat lapel.",
            "caption": "Harvey Doolittle Colvin, elected mayor of Chicago on the People’s Party ticket in 1873.",
            "credit": "Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-chicago-the-case-for-changing-the-rules",
          "heading": "The case for changing the rules",
          "paragraphs": [
            "In his inaugural address Colvin told the council that enforcement had become unpopular and read his election as a mandate to change the ordinances. He argued that the city could protect worship from disturbance while relaxing the prohibitions. The address is the winning candidate’s account of the result, and it shows how an argument about city licensing could organize an election. The surviving portrait is reproduced without a date for the original. [LOCAL_CHI_PEOPLES_ADDRESS; LOCAL_CHI_PEOPLES_COLVIN_PORTRAIT]"
          ]
        },
        {
          "id": "aph-peoples-party-of-chicago-a-disputed-mayoralty",
          "heading": "A disputed mayoralty",
          "paragraphs": [
            "In 1875 Chicago adopted the Illinois Cities and Villages Act. Its new election calendar extended Colvin’s term into 1876. Thomas Hoyne won a mayoral vote that spring, with support from the council, but Colvin disputed its validity and stayed in office. A new election brought Monroe Heath to City Hall that summer. Heath’s inaugural address and the city’s mayoral records preserve accounts of the uncertainty over who could act as mayor. [LOCAL_CHI_PEOPLES_CHARTER_HISTORY; LOCAL_CHI_PEOPLES_HOYNE; LOCAL_CHI_PEOPLES_HEATH]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_FIRE_POLITICS",
        "LOCAL_CHI_PEOPLES_ADDRESS",
        "LOCAL_CHI_PEOPLES_HESING",
        "LOCAL_CHI_PEOPLES_COLVIN_PORTRAIT",
        "LOCAL_CHI_PEOPLES_CHARTER_HISTORY",
        "LOCAL_CHI_PEOPLES_HOYNE",
        "LOCAL_CHI_PEOPLES_HEATH"
      ],
      "relatedIds": [
        "aph-fireproof-party-of-chicago",
        "aph-peoples-party-of-san-francisco",
        "aph-city-reform-association-of-baltimore"
      ],
      "timelineYear": 1873,
      "indexedPeriod": {
        "from": 1873,
        "to": 1876
      },
      "coverage": {
        "stateCodes": [
          "IL"
        ]
      }
    },
    {
      "id": "aph-reform-party-of-wisconsin",
      "title": "Reform Party of Wisconsin",
      "aliases": [
        "Wisconsin Reform Party of 1873",
        "Wisconsin Reform-Democratic ticket",
        "Democratic-Liberal-Reform ticket"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1873 and 1875 elections, with the 1874 railroad law",
      "scopeLabel": "Wisconsin · Statewide fusion ticket",
      "summary": "A Reform coalition headed by Democrat William Robert Taylor won the Wisconsin governorship in 1873. Farmers’ demands for cheaper and fairer shipping helped make railroad regulation the defining issue of its time in office.",
      "sections": [
        {
          "id": "aph-reform-party-of-wisconsin-a-coalition-around-william-robert-taylor",
          "heading": "A coalition around William Robert Taylor",
          "paragraphs": [
            "Democrats, Liberal Republicans and allies in the farmers’ Grange movement supported Taylor, a Dane County farmer and former state legislator. He took 81,599 votes to Republican governor Cadwallader C. Washburn’s 66,224 in 1873. Wisconsin’s later Blue Book files Taylor under the Democratic label. Descriptions of the campaign use the Reform name to identify the wider coalition behind that candidacy. [LOCAL_WI_REFORM_GRANGE; LOCAL_WI_REFORM_TAYLOR; LOCAL_WI_REFORM_RETURNS; LOCAL_WI_REFORM_TAYLOR_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/william-robert-taylor.jpg",
            "width": 373,
            "height": 417,
            "sourceId": "LOCAL_WI_REFORM_TAYLOR_PORTRAIT",
            "alt": "William Robert Taylor in a dark coat and bow tie, with a white chin beard.",
            "caption": "William Robert Taylor, the Reform coalition’s candidate for governor, in a portrait dated circa 1875.",
            "credit": "Wisconsin Historical Society, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-reform-party-of-wisconsin-railroad-rates-and-the-potter-law",
          "heading": "Railroad rates and the Potter Law",
          "paragraphs": [
            "The legislature enacted the Potter Law in 1874, setting maximum freight and passenger charges. Railroad companies contested the restrictions, arguing that their charters protected their power to set rates. Wisconsin’s Supreme Court relied on the state constitution’s reservation of power to change corporate charters. In Peik, the United States Supreme Court also upheld Wisconsin’s authority to set maximum rates under the circumstances of those cases. [LOCAL_WI_REFORM_COURT; LOCAL_WI_REFORM_PEIK]"
          ]
        },
        {
          "id": "aph-reform-party-of-wisconsin-the-1875-election-and-the-rates",
          "heading": "The 1875 election and the rates",
          "paragraphs": [
            "In 1875 Republican Harrison Ludington defeated Taylor by 841 votes, even as most of the other statewide Reform candidates won. The next legislature rolled back the 1874 rate controls. The two elections show how the Reform coalition could win several offices in the same year that it lost the governorship, leaving the future of railroad regulation to a changed balance of power. [LOCAL_WI_REFORM_RETURNS; LOCAL_WI_REFORM_COLUMBIA; LOCAL_WI_REFORM_COURT]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_WI_REFORM_GRANGE",
        "LOCAL_WI_REFORM_TAYLOR",
        "LOCAL_WI_REFORM_RETURNS",
        "LOCAL_WI_REFORM_TAYLOR_PORTRAIT",
        "LOCAL_WI_REFORM_COURT",
        "LOCAL_WI_REFORM_PEIK",
        "LOCAL_WI_REFORM_COLUMBIA"
      ],
      "relatedIds": [
        "aph-anti-monopoly-party",
        "aph-greenback-independent-and-greenback-labor-party",
        "aph-progressive-party-of-wisconsin"
      ],
      "timelineYear": 1873,
      "indexedPeriod": {
        "from": 1873,
        "to": 1876
      },
      "coverage": {
        "stateCodes": [
          "WI"
        ]
      }
    },
    {
      "id": "aph-union-reform-party-of-south-carolina",
      "title": "Union Reform Party of South Carolina",
      "aliases": [
        "South Carolina Union Reform Party",
        "Carpenter and Butler ticket"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1870 Reconstruction election",
      "scopeLabel": "South Carolina · Statewide Reconstruction coalition",
      "summary": "South Carolina’s Union Reform Party brought Democratic conservatives and dissenting Republicans together in 1870. Its ticket challenged Republican governor Robert Kingston Scott and tried to win some of the Black voters who had helped build the Republican majority.",
      "sections": [
        {
          "id": "aph-union-reform-party-of-south-carolina-a-coalition-in-reconstruction",
          "heading": "A coalition in Reconstruction",
          "paragraphs": [
            "At its June 1870 convention in Columbia, the coalition accepted the legal framework of Reconstruction and presented itself as a reform alternative to the state’s Republican administration. It nominated Republican circuit judge Richard B. Carpenter for governor and former Confederate officer Matthew Calbraith Butler for lieutenant governor. Its September canvass advertised joint appearances in places including Florence and Marion. [LOCAL_SC_UNION_REFORM_JUNE_NEWS; LOCAL_SC_UNION_REFORM_TICKET; LOCAL_SC_UNION_REFORM_WILLIAMS; LOCAL_SC_UNION_REFORM_BUTLER_BIO]"
          ]
        },
        {
          "id": "aph-union-reform-party-of-south-carolina-the-appeal-to-black-voters",
          "heading": "The appeal to Black voters",
          "paragraphs": [
            "Reform speakers attacked alleged corruption and high taxes and sought support from Black voters. A partisan appeal in Columbia’s Daily Phoenix argued that Black and white voters had shared interests and urged them to back Carpenter. Historian Lou Falkner Williams describes the coalition’s campaign as an effort to break Republican loyalty that still accommodated white conservative resistance to racial equality. [LOCAL_SC_UNION_REFORM_APPEAL; LOCAL_SC_UNION_REFORM_WILLIAMS]"
          ]
        },
        {
          "id": "aph-union-reform-party-of-south-carolina-the-returns-and-butler-s-later-career",
          "heading": "The returns and Butler’s later career",
          "paragraphs": [
            "The official returns printed by the state Senate gave Scott 85,071 votes and Carpenter 51,537. The coalition failed to unseat the Republican administration. Butler later represented South Carolina in the United States Senate from 1877 to 1895. The portrait is from the later Senate years, when he was a Democrat in Congress. [LOCAL_SC_UNION_REFORM_RETURNS; LOCAL_SC_UNION_REFORM_BUTLER_BIO; LOCAL_SC_UNION_REFORM_BUTLER_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/matthew-calbraith-butler.jpg",
            "width": 918,
            "height": 1222,
            "sourceId": "LOCAL_SC_UNION_REFORM_BUTLER_PORTRAIT",
            "alt": "Matthew Calbraith Butler in a dark coat and tie, with a white mustache.",
            "caption": "Matthew Calbraith Butler, the 1870 Union Reform candidate for lieutenant governor, in a portrait published in 1894 during his U.S. Senate service.",
            "credit": "Thomas C. Seidle’s collection, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_SC_UNION_REFORM_JUNE_NEWS",
        "LOCAL_SC_UNION_REFORM_TICKET",
        "LOCAL_SC_UNION_REFORM_WILLIAMS",
        "LOCAL_SC_UNION_REFORM_BUTLER_BIO",
        "LOCAL_SC_UNION_REFORM_APPEAL",
        "LOCAL_SC_UNION_REFORM_RETURNS",
        "LOCAL_SC_UNION_REFORM_BUTLER_PORTRAIT"
      ],
      "relatedIds": [
        "aph-southern-unionists-and-reconstruction-republican-organizations",
        "aph-conservative-party-of-virginia"
      ],
      "timelineYear": 1870,
      "indexedPeriod": {
        "from": 1870,
        "to": 1870
      },
      "coverage": {
        "stateCodes": [
          "SC"
        ]
      }
    },
    {
      "id": "aph-crescent-city-democratic-association-of-new-orleans",
      "title": "Crescent City Democratic Association of New Orleans",
      "aliases": [
        "Crescent City Democratic Association",
        "CCDA",
        "Chep Morrison’s organization"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "Founded in 1946 during the Morrison mayoral era, 1946–1961",
      "scopeLabel": "Louisiana · New Orleans organization active in Democratic primaries",
      "summary": "After winning the 1946 New Orleans mayoral primary, Chep Morrison built the Crescent City Democratic Association. It recruited slates for city elections and used appointments to keep supporters organized.",
      "sections": [
        {
          "id": "aph-crescent-city-democratic-association-of-new-orleans-from-reform-campaign-to-city-organization",
          "heading": "From reform campaign to city organization",
          "paragraphs": [
            "DeLesseps Story ‘Chep’ Morrison defeated Mayor Robert S. Maestri in the January 1946 Democratic primary with backing from groups including veterans, women, Black voters and business leaders. Women marched with brooms on Canal Street to dramatize his promise to clean up City Hall. Once in office he formed the Crescent City Democratic Association, which coordinated candidates and distributed patronage during his mayoralty. [LOCAL_LA_CRESCENT_1946_REPORT; LOCAL_LA_CRESCENT_MORRISON; LOCAL_LA_CRESCENT_MORRISON_BIO; LOCAL_LA_CRESCENT_PARKER]"
          ]
        },
        {
          "id": "aph-crescent-city-democratic-association-of-new-orleans-the-entire-ticket-on-one-letterhead",
          "heading": "The entire ticket on one letterhead",
          "paragraphs": [
            "The 1950 reelection letterhead asked voters to support Morrison and his entire slate. It paired pictures of street-paving crews with names for the Commission Council and assessor. The first district list shows T. S. Fitzpatrick and Charles P. Collins, and the second shows Victor H. Schiro and Henry Grelle. The print shows how Morrison’s campaign tied public improvements to races farther down the ticket. [LOCAL_LA_CRESCENT_LETTERHEAD; LOCAL_LA_CRESCENT_PARKER]"
          ],
          "image": {
            "src": "/assets/party-history/chep-morrison-1950-letterhead.jpg",
            "width": 1280,
            "height": 415,
            "sourceId": "LOCAL_LA_CRESCENT_LETTERHEAD",
            "alt": "Illustrated 1950 letterhead asks voters to reelect Mayor Chep Morrison and vote the entire ticket. A list of district candidates appears next to drawings of street-paving work.",
            "caption": "Morrison’s 1950 reelection letterhead urged a vote for the entire ticket. The illustration presents street paving alongside the slate of district candidates.",
            "credit": "Chep Morrison reelection campaign, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-crescent-city-democratic-association-of-new-orleans-a-new-charter-and-the-end-of-morrison-s-mayoralty",
          "heading": "A new charter and the end of Morrison’s mayoralty",
          "paragraphs": [
            "New Orleans inaugurated a new home rule charter and City Council on May 1, 1954. The charter shifted municipal government from a commission arrangement to a mayor–council system. Morrison cultivated Black civic leaders and expanded some city hiring, while drawing criticism for his response to school desegregation. The local organization remained centered on city politics even as he ran unsuccessfully for governor. [LOCAL_LA_CRESCENT_CHARTER; LOCAL_LA_CRESCENT_MORRISON; LOCAL_LA_CRESCENT_MORRISON_BIO]",
            "Morrison left the mayoralty in 1961 when President John F. Kennedy appointed him ambassador to the Organization of American States. The White House photograph shows him in June as ambassador-designate. Schiro, who appears on the 1950 letterhead, succeeded him as mayor. [LOCAL_LA_CRESCENT_MORRISON_BIO; LOCAL_LA_CRESCENT_WHITE_HOUSE; LOCAL_LA_CRESCENT_LETTERHEAD]"
          ],
          "image": {
            "src": "/assets/party-history/chep-morrison-1961.jpg",
            "width": 411,
            "height": 418,
            "sourceId": "LOCAL_LA_CRESCENT_WHITE_HOUSE",
            "alt": "Chep Morrison in a blue suit and red tie, seated beside a green telephone in the Oval Office.",
            "caption": "Chep Morrison at the White House on June 13, 1961, as ambassador-designate to the Organization of American States.",
            "credit": "Robert L. Knudsen, John F. Kennedy Presidential Library and Museum, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_LA_CRESCENT_1946_REPORT",
        "LOCAL_LA_CRESCENT_MORRISON",
        "LOCAL_LA_CRESCENT_MORRISON_BIO",
        "LOCAL_LA_CRESCENT_PARKER",
        "LOCAL_LA_CRESCENT_LETTERHEAD",
        "LOCAL_LA_CRESCENT_CHARTER",
        "LOCAL_LA_CRESCENT_WHITE_HOUSE"
      ],
      "relatedIds": [
        "aph-citizens-league-of-new-orleans",
        "aph-citizens-charter-association-of-dallas"
      ],
      "timelineYear": 1946,
      "indexedPeriod": {
        "from": 1946,
        "to": 1961
      },
      "coverage": {
        "stateCodes": [
          "LA"
        ]
      }
    },
    {
      "id": "aph-union-labor-party-of-arkansas",
      "title": "Union Labor Party of Arkansas",
      "aliases": [
        "Arkansas Union Labor Party",
        "Arkansas Union Labor ticket",
        "Norwood’s Union Labor ticket"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "State campaigns of 1888 and 1890",
      "scopeLabel": "Arkansas · Statewide farmer–labor party and fusion ticket",
      "summary": "Arkansas farmers and workers built a Union Labor ticket that drew Black and white voters into a statewide challenge to Democratic rule. Its strongest race, the 1888 governor’s election, put both the coalition and the way votes were counted to the test.",
      "sections": [
        {
          "id": "aph-union-labor-party-of-arkansas-a-farmer-labor-ticket",
          "heading": "A farmer–labor ticket",
          "paragraphs": [
            "The Arkansas Union Labor Party held its first state convention in Little Rock on April 30, 1888. Delegates came from the Agricultural Wheel, the Knights of Labor and the Farmers’ Alliance. The new party nominated physician and farmer Charles M. Norwood for governor. The Wheel’s state convention withheld a formal endorsement, even as many Wheel members supported the coalition. The Republican Party endorsed Norwood, giving voters from several organizations a common statewide candidate. [LOCAL_AR_UL_PARTY; DIR_022A; DIR_022B]"
          ]
        },
        {
          "id": "aph-union-labor-party-of-arkansas-the-disputed-1888-returns",
          "heading": "The disputed 1888 returns",
          "paragraphs": [
            "The secretary of state’s historical table records 99,229 votes for Democrat James P. Eagle and roughly 84,000 for Norwood. Union Labor supporters challenged the count. Pulaski County election returns disappeared before they could be included. The irregularities are documented, while the surviving evidence leaves the effect on the statewide outcome uncertain. Eagle took office in 1889. [LOCAL_AR_UL_RETURNS; LOCAL_AR_UL_DISPUTE; LOCAL_AR_UL_EAGLE_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/james-p-eagle.jpg",
            "width": 395,
            "height": 467,
            "sourceId": "LOCAL_AR_UL_EAGLE_PORTRAIT",
            "alt": "Sepia portrait of James P. Eagle in a dark coat, with a long beard and a button on his lapel.",
            "caption": "James P. Eagle, the Democratic candidate declared the winner of the 1888 Arkansas governor’s election.",
            "credit": "Old State House Museum, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-union-labor-party-of-arkansas-the-fight-over-election-law",
          "heading": "The fight over election law",
          "paragraphs": [
            "In the 1889 legislature, Jasper William Dollison of Clay County presented Norwood’s appeal for an inquiry. The contest also brought calls for changes in how elections were administered. Union Labor competed again in 1890, and many of its organizers moved into the People’s Party in the early 1890s. Arkansas passed a new election law in 1891, and voters approved a poll-tax requirement in 1892. These measures made voting harder for many Black and poor white Arkansans whose participation had helped sustain the coalition. [LOCAL_AR_UL_DOLLISON; LOCAL_AR_UL_LEGISLATURE; LOCAL_AR_UL_PARTY; LOCAL_AR_UL_BALLOT_LAWS]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_AR_UL_PARTY",
        "DIR_022A",
        "DIR_022B",
        "LOCAL_AR_UL_RETURNS",
        "LOCAL_AR_UL_DISPUTE",
        "LOCAL_AR_UL_EAGLE_PORTRAIT",
        "LOCAL_AR_UL_DOLLISON",
        "LOCAL_AR_UL_LEGISLATURE",
        "LOCAL_AR_UL_BALLOT_LAWS"
      ],
      "relatedIds": [
        "aph-union-labor-party",
        "aph-peoples-party-or-populist-party",
        "aph-greenback-independent-and-greenback-labor-party"
      ],
      "timelineYear": 1888,
      "indexedPeriod": {
        "from": 1888,
        "to": 1890
      },
      "coverage": {
        "stateCodes": [
          "AR"
        ]
      }
    },
    {
      "id": "aph-silver-republican-party-of-idaho",
      "title": "Silver Republican Party of Idaho",
      "aliases": [
        "Idaho Silver Republicans",
        "Idaho Silver Republican Party",
        "Idaho Silver Republican fusion ticket"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "The 1896 split and the fusion elections through 1900",
      "scopeLabel": "Idaho · Statewide free-silver party and electoral coalition",
      "summary": "Idaho Silver Republicans broke with their national party over the gold standard. They backed William Jennings Bryan and formed statewide alliances that helped elect candidates from several parties.",
      "sections": [
        {
          "id": "aph-silver-republican-party-of-idaho-the-silver-split-in-idaho",
          "heading": "The silver split in Idaho",
          "paragraphs": [
            "In 1896 the national Republican Party backed the gold standard. Idaho Republicans who favored expanding the money supply by coining silver rallied behind William Jennings Bryan. U.S. senator Fred T. Dubois was a leader of the Silver Republicans. They sought alliances with Idaho Democrats and Populists, while disagreements over other offices complicated their shared campaign. In 1897 the Idaho legislature sent Populist Henry Heitfeld to the Senate as Dubois’s first term ended. [LOCAL_ID_SR_ALIGNMENT; LOCAL_ID_SR_ROLL; LOCAL_ID_SR_DUBOIS; LOCAL_ID_SR_DUBOIS_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/fred-dubois-idaho.jpg",
            "width": 960,
            "height": 1279,
            "sourceId": "LOCAL_ID_SR_DUBOIS_PORTRAIT",
            "alt": "Fred T. Dubois with a dark mustache and a high white collar, looking to one side.",
            "caption": "Fred T. Dubois, a leader of Idaho’s Silver Republicans. The Library of Congress dates this negative to between 1909 and 1920.",
            "credit": "National Photo Company Collection, Library of Congress, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-silver-republican-party-of-idaho-the-fusion-ticket-of-1898",
          "heading": "The fusion ticket of 1898",
          "paragraphs": [
            "The arrangement surfaced on the ballot in different ways. In 1898 Frank Steunenberg won reelection as governor on a fusion ticket with 19,407 votes to the Republican candidate’s 13,794. In the same election, Edgar Wilson won Idaho’s seat in the U.S. House as a Silver Republican. Wilson had served an earlier term as a Republican. Those results show how one broader coalition could put candidates from distinct parties into office. [LOCAL_ID_SR_ALIGNMENT; LOCAL_ID_SR_REES; LOCAL_ID_SR_WILSON]"
          ]
        },
        {
          "id": "aph-silver-republican-party-of-idaho-dubois-returns-to-the-senate",
          "heading": "Dubois returns to the Senate",
          "paragraphs": [
            "Some prominent Idaho Silver Republicans, including William Borah, returned to the McKinley Republican organization. Others worked more closely with Democrats. The Senate Historical Office records Dubois winning election to return to the Senate as a Silver Republican and changing his affiliation to Democratic before taking his seat in 1901. The differing paths of Borah and Dubois show how the alliance divided over time. [LOCAL_ID_SR_ALIGNMENT; LOCAL_ID_SR_MORRISON; LOCAL_ID_SR_DUBOIS]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_ID_SR_ALIGNMENT",
        "LOCAL_ID_SR_ROLL",
        "LOCAL_ID_SR_DUBOIS",
        "LOCAL_ID_SR_DUBOIS_PORTRAIT",
        "LOCAL_ID_SR_REES",
        "LOCAL_ID_SR_WILSON",
        "LOCAL_ID_SR_MORRISON"
      ],
      "relatedIds": [
        "aph-silver-republican-party-and-movement",
        "aph-silver-party-and-silver-democrats-of-nevada",
        "aph-peoples-party-or-populist-party"
      ],
      "timelineYear": 1896,
      "indexedPeriod": {
        "from": 1896,
        "to": 1901
      },
      "coverage": {
        "stateCodes": [
          "ID"
        ]
      }
    },
    {
      "id": "aph-good-government-league-of-san-francisco",
      "title": "Good Government League of San Francisco",
      "aliases": [
        "San Francisco Good Government League",
        "San Francisco Good Government ticket",
        "Taylor–Langdon ticket"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "The 1907 and 1909 municipal elections",
      "scopeLabel": "California · San Francisco reform slate and Democratic fusion",
      "summary": "San Francisco’s Good Government League helped turn the graft prosecutions into an electoral campaign. It backed Edward Robeson Taylor for mayor and William H. Langdon for district attorney in the 1907 election.",
      "sections": [
        {
          "id": "aph-good-government-league-of-san-francisco-city-hall-after-the-graft-crisis",
          "heading": "City Hall after the graft crisis",
          "paragraphs": [
            "San Francisco was still rebuilding after the 1906 earthquake and fire when graft investigations upended City Hall. The supervisors chose physician and lawyer Edward Robeson Taylor as mayor in July 1907. The temporary appointment set up a city election in which voters could decide whether to keep Taylor and the officials associated with the prosecutions. [LOCAL_CA_SF_GGL_GRAFT; LOCAL_CA_SF_GGL_TAYLOR; LOCAL_CA_SF_GGL_TAYLOR_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/edward-robeson-taylor-1907.jpg",
            "width": 960,
            "height": 1540,
            "sourceId": "LOCAL_CA_SF_GGL_TAYLOR_PORTRAIT",
            "alt": "Edward Robeson Taylor rests his cheek on his hand in a magazine portrait identifying him as mayor of San Francisco.",
            "caption": "Edward Robeson Taylor as pictured in the December 1907 issue of Overland Monthly, the month after he won election as mayor.",
            "credit": "Overland Monthly, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-good-government-league-of-san-francisco-one-ticket-with-separate-campaigns",
          "heading": "One ticket with separate campaigns",
          "paragraphs": [
            "The Good Government League and the local Democratic convention backed Taylor and incumbent district attorney William H. Langdon on a joint ticket. The league organized its own meetings and district appearances for Taylor. A letter from Los Angeles reformer Meyer Lissner urged Republican nominee Daniel A. Ryan to withdraw and back Taylor, an example of the pressure on rival reform candidates to unite. Taylor and Langdon won that November, along with much of the joint slate. [LOCAL_CA_SF_GGL_FUSION; LOCAL_CA_SF_GGL_CAMPAIGN; LOCAL_CA_SF_GGL_LISSNER; LOCAL_CA_SF_GGL_RETURNS]"
          ]
        },
        {
          "id": "aph-good-government-league-of-san-francisco-the-reversal-in-1909",
          "heading": "The reversal in 1909",
          "paragraphs": [
            "The reform coalition faced a changed race two years later. Union Labor candidate Patrick H. McCarthy, a leader of the Building Trades Council, won the mayoralty. Charles Fickert defeated graft prosecutor Francis J. Heney for district attorney. The change in both offices showed that the alliances that had elected Taylor and Langdon in 1907 were difficult to carry forward. [LOCAL_CA_SF_GGL_1909]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_CA_SF_GGL_GRAFT",
        "LOCAL_CA_SF_GGL_TAYLOR",
        "LOCAL_CA_SF_GGL_TAYLOR_PORTRAIT",
        "LOCAL_CA_SF_GGL_FUSION",
        "LOCAL_CA_SF_GGL_CAMPAIGN",
        "LOCAL_CA_SF_GGL_LISSNER",
        "LOCAL_CA_SF_GGL_RETURNS",
        "LOCAL_CA_SF_GGL_1909"
      ],
      "relatedIds": [
        "aph-union-labor-party-of-san-francisco",
        "aph-good-government-organization-of-los-angeles",
        "aph-city-party-of-philadelphia"
      ],
      "timelineYear": 1907,
      "indexedPeriod": {
        "from": 1907,
        "to": 1909
      },
      "coverage": {
        "stateCodes": [
          "CA"
        ]
      }
    },
    {
      "id": "aph-citizens-association-of-kansas-city",
      "title": "Citizens Association of Kansas City",
      "aliases": [
        "Kansas City Citizens Association",
        "Kansas City Citizens’ Association",
        "Citizens’ Association ticket",
        "Kansas City Clean-Sweep ticket"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1940 Clean-Sweep campaign and the Gage mayoralty through 1946",
      "scopeLabel": "Missouri · Kansas City nonpartisan reform slate",
      "summary": "Kansas City’s Citizens Association brought reformers, Republicans and dissident Democrats onto one municipal ticket. Its 1940 victory put John B. Gage in the mayor’s office and gave the incoming council a chance to change how City Hall operated.",
      "sections": [
        {
          "id": "aph-citizens-association-of-kansas-city-a-charter-vote-sets-up-early-elections",
          "heading": "A charter vote sets up early elections",
          "paragraphs": [
            "After Tom Pendergast’s 1939 conviction for income tax evasion, Kansas City reformers still faced a mayor and council elected under his organization. They won a charter change that shortened terms and brought the next city election forward to 1940. Women’s organizations helped canvass, locate voters whose names were missing from the rolls and arrange registration. The Citizens Association’s Clean-Sweep slate brought several strands of the city’s reform campaign into the same municipal contest. [LOCAL_MO_KC_CA_DECLINE; LOCAL_MO_KC_CA_WOMEN; LOCAL_MO_KC_CA_ORAL_HISTORY]"
          ]
        },
        {
          "id": "aph-citizens-association-of-kansas-city-the-clean-sweep-slate-at-city-hall",
          "heading": "The Clean-Sweep slate at City Hall",
          "paragraphs": [
            "Attorney John Bailey Gage headed the Citizens Association ticket in 1940. He won the mayoralty, and seven other candidates on the slate won council seats. The new council hired L. P. Cookingham as city manager. Cookingham reduced patronage hiring and reviewed the city’s accounts. Gage’s papers document how the association’s electoral victory opened a period of changes in city administration. [LOCAL_MO_KC_CA_GAGE_PAPERS; LOCAL_MO_KC_CA_DECLINE; LOCAL_MO_KC_CA_COOKINGHAM; LOCAL_MO_KC_CA_GAGE_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/john-bailey-gage.png",
            "width": 493,
            "height": 703,
            "sourceId": "LOCAL_MO_KC_CA_GAGE_PORTRAIT",
            "alt": "Black-and-white portrait of John Bailey Gage in round glasses, a suit and tie.",
            "caption": "John Bailey Gage in the Centennial History of Missouri, published in 1921, nineteen years before his election as mayor.",
            "credit": "Centennial History of Missouri, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-citizens-association-of-kansas-city-the-citizens-ticket-after-1940",
          "heading": "The Citizens ticket after 1940",
          "paragraphs": [
            "A catalog record for a 1942 radio broadcast identifies Gage as the Citizens’ Association candidate again and lists a separate program for the Democratic ticket. Gage stayed in office for three terms through 1946. The later campaign record shows that the association remained an electoral organization beyond the first contest that brought it into City Hall. [LOCAL_MO_KC_CA_1942_RADIO; LOCAL_MO_KC_CA_GAGE_PAPERS]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_MO_KC_CA_DECLINE",
        "LOCAL_MO_KC_CA_WOMEN",
        "LOCAL_MO_KC_CA_ORAL_HISTORY",
        "LOCAL_MO_KC_CA_GAGE_PAPERS",
        "LOCAL_MO_KC_CA_COOKINGHAM",
        "LOCAL_MO_KC_CA_GAGE_PORTRAIT",
        "LOCAL_MO_KC_CA_1942_RADIO"
      ],
      "relatedIds": [
        "aph-citizens-charter-association-of-dallas",
        "aph-charter-committee-of-cincinnati",
        "aph-crescent-city-democratic-association-of-new-orleans"
      ],
      "timelineYear": 1940,
      "indexedPeriod": {
        "from": 1940,
        "to": 1946
      },
      "coverage": {
        "stateCodes": [
          "MO"
        ]
      }
    },
    {
      "id": "aph-oregon-independent-ticket-of-1874",
      "title": "Oregon Independent Ticket of 1874",
      "aliases": [
        "1874 Oregon Independent Party",
        "Oregon Independent state ticket of 1874",
        "Campbell and Davenport ticket"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "The 1874 state and congressional campaigns",
      "scopeLabel": "Oregon · Statewide Independent ticket",
      "summary": "Oregon’s 1874 Independents put a college president and a Grange organizer on a statewide ticket. They took more than a quarter of the vote for governor and won seats in the legislature.",
      "sections": [
        {
          "id": "aph-oregon-independent-ticket-of-1874-a-statewide-ticket-takes-shape",
          "heading": "A statewide ticket takes shape",
          "paragraphs": [
            "Delegates from thirteen counties met in Salem on April 15, 1874, to nominate a statewide Independent ticket. They named Thomas Franklin Campbell of Polk County for governor and Timothy Woodbridge Davenport of Marion County for Congress. Campbell was president of Christian College in Monmouth. Davenport, a former Republican state legislator, managed the Grange store in Silverton. The Democratic Times printed the Independent nominees on the same page as its own party’s slate. [LOCAL_OR_1874_CANVASS; LOCAL_OR_1874_TICKET_PRINT; LOCAL_OR_1874_CANVASSING; LOCAL_OR_1874_CAMPBELL; LOCAL_OR_1874_DAVENPORT]"
          ],
          "image": {
            "src": "/assets/party-history/oregon-independent-ticket-1874.jpg",
            "width": 1000,
            "height": 1429,
            "sourceId": "LOCAL_OR_1874_TICKET_PRINT",
            "alt": "Page of the April 18, 1874 Democratic Times. Below the third column, an item titled The Independent Ticket lists Thomas F. Campbell and Timothy W. Davenport.",
            "caption": "The Democratic Times of Jacksonville, Oregon, reports the Independent slate in the third column on April 18, 1874. The Democratic slate appears beneath the masthead.",
            "credit": "University of Oregon Libraries and Jacksonville Boosters Foundation",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-oregon-independent-ticket-of-1874-the-june-canvass",
          "heading": "The June vote and September canvass",
          "paragraphs": [
            "At the June 1 election, Democrat La Fayette Grover won another term as governor. The legislature’s September canvass recorded 9,713 votes for Grover, 9,163 for Republican James C. Tolman and 6,532 for Campbell. Davenport came in third in the separate race for Oregon’s at-large U.S. House seat, which Democrat George A. La Dow won. [LOCAL_OR_1874_CANVASS; LOCAL_OR_1874_HOUSE_VOTE; LOCAL_OR_1874_DAVENPORT]"
          ]
        },
        {
          "id": "aph-oregon-independent-ticket-of-1874-independents-in-the-legislature",
          "heading": "Independents in the legislature",
          "paragraphs": [
            "The state roster lists six Independent senators alongside thirteen Democrats and eleven Republicans in the 30-seat chamber, where a majority required sixteen. The roster also records Independent representatives in the House, including James Bruce of Benton County. Those seats gave the Independents a foothold in state government after the losses for governor and Congress. [LOCAL_OR_1874_LEGISLATURE]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_OR_1874_CANVASS",
        "LOCAL_OR_1874_TICKET_PRINT",
        "LOCAL_OR_1874_CANVASSING",
        "LOCAL_OR_1874_CAMPBELL",
        "LOCAL_OR_1874_DAVENPORT",
        "LOCAL_OR_1874_HOUSE_VOTE",
        "LOCAL_OR_1874_LEGISLATURE"
      ],
      "relatedIds": [
        "aph-independent-party-of-oregon",
        "aph-anti-monopoly-party",
        "aph-reform-party-of-wisconsin"
      ],
      "timelineYear": 1874,
      "indexedPeriod": {
        "from": 1874,
        "to": 1874
      },
      "coverage": {
        "stateCodes": [
          "OR"
        ]
      }
    },
    {
      "id": "aph-jeffersonian-democrats-of-alabama",
      "title": "Jeffersonian Democrats of Alabama",
      "aliases": [
        "Alabama Jeffersonian Democrats",
        "Jeffersonian Democratic Party of Alabama",
        "Kolb Democrats",
        "Kolb ticket"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "The disputed gubernatorial elections of 1892 and 1894",
      "scopeLabel": "Alabama · Statewide agrarian breakaway and fusion ticket",
      "summary": "Agricultural organizer Reuben F. Kolb broke with Alabama’s Democratic leadership and became the Jeffersonian Democrats’ candidate for governor. His campaigns joined a wider opposition coalition and disputed how Alabama counted votes.",
      "sections": [
        {
          "id": "aph-jeffersonian-democrats-of-alabama-a-split-in-the-democratic-party",
          "heading": "A split in the Democratic Party",
          "paragraphs": [
            "Reuben F. Kolb, a former state commissioner of agriculture active in the Farmers’ Alliance, sought the Democratic nomination for governor. In 1892 a fight over convention delegates split the party. Supporters of incumbent Thomas Goode Jones stayed with the regular organization, and Kolb’s supporters ran him as a Jeffersonian Democrat. Populists and some Republicans joined the opposition, and Kolb’s campaign sought votes from Black farmers as well as white farmers. [LOCAL_AL_JD_KOLB; LOCAL_AL_JD_JONES; LOCAL_AL_JD_1892; LOCAL_AL_JD_KOLB_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/reuben-f-kolb.png",
            "width": 320,
            "height": 475,
            "sourceId": "LOCAL_AL_JD_KOLB_PORTRAIT",
            "alt": "Sepia portrait of Reuben F. Kolb with a white mustache and bow tie, wearing a dark suit.",
            "caption": "Reuben F. Kolb, the Jeffersonian Democratic candidate for Alabama governor in 1892 and 1894.",
            "credit": "Encyclopedia of Alabama, via Wikimedia Commons",
            "rights": "Public domain dedication (CC0)."
          }
        },
        {
          "id": "aph-jeffersonian-democrats-of-alabama-the-1892-count-and-the-sayre-law",
          "heading": "The 1892 count and the Sayre law",
          "paragraphs": [
            "The reported count gave Jones 126,959 votes to Kolb’s 115,524. Historians have documented fraud and coercion, especially in areas of the Black Belt where official totals gave the regular Democrats a decisive margin. The legislature passed the Sayre Election Law in 1893, adding voter registration requirements and expanding officials’ control over how voting was administered. That law shaped the next contest. [LOCAL_AL_JD_1892; LOCAL_AL_JD_SAYRE]"
          ]
        },
        {
          "id": "aph-jeffersonian-democrats-of-alabama-two-oaths-in-1894",
          "heading": "Two oaths in 1894",
          "paragraphs": [
            "In 1894 Kolb headed another fusion campaign, this time against Democrat William Calvin Oates. After the official result went to Oates, Kolb claimed victory and took a separate oath of office before a justice of the peace on December 1. Oates took the official oath and governed. In 1896 a U.S. Senate committee published the opposition’s allegations and recommended an inquiry into the earlier election. [LOCAL_AL_JD_KOLB; LOCAL_AL_JD_OATES; LOCAL_AL_JD_SENATE_INQUIRY]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_AL_JD_KOLB",
        "LOCAL_AL_JD_JONES",
        "LOCAL_AL_JD_1892",
        "LOCAL_AL_JD_KOLB_PORTRAIT",
        "LOCAL_AL_JD_SAYRE",
        "LOCAL_AL_JD_OATES",
        "LOCAL_AL_JD_SENATE_INQUIRY"
      ],
      "relatedIds": [
        "aph-peoples-party-or-populist-party",
        "aph-union-labor-party-of-arkansas",
        "aph-populist-republican-fusion-in-north-carolina"
      ],
      "timelineYear": 1892,
      "indexedPeriod": {
        "from": 1892,
        "to": 1894
      },
      "coverage": {
        "stateCodes": [
          "AL"
        ]
      }
    },
    {
      "id": "aph-new-york-county-democracy",
      "title": "New York County Democracy",
      "aliases": [
        "County Democracy of New York City",
        "New York City County Democracy",
        "County Democracy ticket"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "Organized in 1880–1881, with mayoral campaigns through 1888",
      "scopeLabel": "New York · New York City Democratic organization",
      "summary": "New York’s County Democracy organized Democrats who opposed Tammany Hall. Its candidates won county offices, and its mayoral campaigns show how rivals in the same party could share one ticket and divide again in the next election.",
      "sections": [
        {
          "id": "aph-new-york-county-democracy-an-anti-tammany-democratic-organization",
          "heading": "An anti-Tammany Democratic organization",
          "paragraphs": [
            "The County Democracy grew out of a coalition of New York Democrats dissatisfied with the city’s party organizations as the 1880s opened. Its plan used election-district associations to organize Democratic voters and choose delegates. The organization gained offices of its own. In 1884, for example, voters elected Randolph B. Martine as New York County district attorney on the County Democracy ticket. That year William Russell Grace also won the mayoralty over Hugh J. Grant. [LOCAL_NY_CD_ORGANIZATION; LOCAL_NY_CD_MYERS; LOCAL_NY_CD_MARTINE; LOCAL_NY_CD_GRANT_1884]"
          ]
        },
        {
          "id": "aph-new-york-county-democracy-one-democratic-ticket-in-1886",
          "heading": "One Democratic ticket in 1886",
          "paragraphs": [
            "In 1886 the labor campaign of Henry George changed the contest for mayor. Tammany and the County Democracy united behind Congressman Abram Stevens Hewitt. Hewitt won, George ran second on the United Labor ticket, and Republican Theodore Roosevelt finished third. Walt McDougall’s campaign cartoon shows the wider field of names and political backers being discussed that October. It pictures balloons for Grace and Roosevelt and a plant for George beside a watering can marked ‘Labor Vote.’ [LOCAL_NY_CD_MYERS; LOCAL_NY_CD_1886_RACE; LOCAL_NY_CD_MAYORAL_CARTOON]"
          ],
          "image": {
            "src": "/assets/party-history/new-york-mayoral-booms-1886.jpg",
            "width": 1020,
            "height": 1514,
            "sourceId": "LOCAL_NY_CD_MAYORAL_CARTOON",
            "alt": "Cartoon showing several New York mayoral campaign booms as balloons and signs. A plant stands for Henry George’s campaign beside a watering can marked Labor Vote.",
            "caption": "Walt McDougall pictured New York’s mayoral hopefuls in the New York World on October 17, 1886. This page reproduces the cartoon in Albert Shaw’s 1910 book A Cartoon History of Roosevelt’s Career.",
            "credit": "New York World and Albert Shaw, via the Internet Archive",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-new-york-county-democracy-two-democratic-tickets-in-1888",
          "heading": "Two Democratic tickets in 1888",
          "paragraphs": [
            "In 1888 the County Democracy renominated Hewitt, Tammany chose Hugh J. Grant, and Republicans nominated Joel B. Erhardt. Grant won the mayoralty. The 1888 result put Tammany’s own candidate into City Hall after the organization had shared a candidate with the County Democracy in 1886. [LOCAL_NY_CD_RETURN_1888; LOCAL_NY_CD_GRANT_1884; LOCAL_NY_CD_HEWITT_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/abram-stevens-hewitt.jpg",
            "width": 960,
            "height": 1286,
            "sourceId": "LOCAL_NY_CD_HEWITT_PORTRAIT",
            "alt": "Black-and-white portrait of Abram Stevens Hewitt seated in a three-piece suit, with a full beard and bow tie.",
            "caption": "Abram Stevens Hewitt, in a portrait from his congressional years before the mayoral campaigns of 1886 and 1888.",
            "credit": "Brady-Handy Collection, Library of Congress, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_NY_CD_ORGANIZATION",
        "LOCAL_NY_CD_MYERS",
        "LOCAL_NY_CD_MARTINE",
        "LOCAL_NY_CD_GRANT_1884",
        "LOCAL_NY_CD_1886_RACE",
        "LOCAL_NY_CD_MAYORAL_CARTOON",
        "LOCAL_NY_CD_RETURN_1888",
        "LOCAL_NY_CD_HEWITT_PORTRAIT"
      ],
      "relatedIds": [
        "aph-united-labor-party-and-the-henry-george-coalition",
        "aph-citizens-union-of-new-york-city",
        "aph-city-fusion-party-of-new-york"
      ],
      "timelineYear": 1886,
      "indexedPeriod": {
        "from": 1880,
        "to": 1888
      },
      "coverage": {
        "stateCodes": [
          "NY"
        ]
      }
    },
    {
      "id": "aph-milwaukee-fusion-ticket",
      "title": "Milwaukee Fusion Ticket",
      "aliases": [
        "Milwaukee Republican–Democratic fusion ticket",
        "Bading fusion ticket",
        "Milwaukee anti-Socialist fusion ticket"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "The 1912 fusion campaign and the elections of 1914 and 1916",
      "scopeLabel": "Wisconsin · Milwaukee municipal electoral coalition",
      "summary": "Milwaukee Republicans and Democrats joined behind Gerhard Bading in 1912 to defeat Socialist mayor Emil Seidel. Later nonpartisan ballots changed the terms of the contest, and Socialist Daniel Hoan won the mayoralty in 1916.",
      "sections": [
        {
          "id": "aph-milwaukee-fusion-ticket-why-the-parties-fused",
          "heading": "Why the parties fused",
          "paragraphs": [
            "Milwaukee elected Socialist mayor Emil Seidel and a Socialist council majority in 1910. His administration promoted measures such as an eight-hour day and higher minimum pay for city employees. For the 1912 city election, Democratic and Republican organizations joined behind Dr. Gerhard Bading, a former health commissioner. The joint municipal campaign gave opponents of Seidel one mayoral candidate. [LOCAL_WI_MKE_FUSION_SEIDEL; LOCAL_WI_MKE_FUSION_TIMELINE; LOCAL_WI_MKE_FUSION_HOAN]"
          ]
        },
        {
          "id": "aph-milwaukee-fusion-ticket-bading-wins-city-hall",
          "heading": "Bading wins City Hall",
          "paragraphs": [
            "Bading defeated Seidel on April 2, 1912. The Graphic’s April 6 report put his margin at about 12,000 votes. The Bain News Service portrait of Bading is dated March 26, one week before the vote. [LOCAL_WI_MKE_FUSION_RETURNS; LOCAL_WI_MKE_FUSION_TIMELINE; LOCAL_WI_MKE_FUSION_BADING_PHOTO]"
          ],
          "image": {
            "src": "/assets/party-history/gerhard-bading-march-1912.jpg",
            "width": 960,
            "height": 1280,
            "sourceId": "LOCAL_WI_MKE_FUSION_BADING_PHOTO",
            "alt": "Black-and-white portrait of Dr. Gerhard A. Bading, in a dark suit with a high white collar and tie.",
            "caption": "Gerhard A. Bading in a Bain News Service portrait dated March 26, 1912, a week before Milwaukee elected him mayor.",
            "credit": "Bain News Service, Library of Congress, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-milwaukee-fusion-ticket-from-fusion-to-nonpartisan-ballots",
          "heading": "From fusion to nonpartisan ballots",
          "paragraphs": [
            "In 1914 a nonpartisan primary narrowed each city contest to two candidates for the regular election. Bading beat Seidel again, taking 37,761 votes to Seidel’s 29,147 in one published report of complete returns. Socialist Daniel Hoan won the city attorney’s race on the same ballot. Two years later Hoan defeated Bading for mayor, beginning a long period of Socialist leadership in Milwaukee. [LOCAL_WI_MKE_FUSION_1914_PRIMARY; LOCAL_WI_MKE_FUSION_1914_RETURNS; LOCAL_WI_MKE_FUSION_TIMELINE; LOCAL_WI_MKE_FUSION_HOAN]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_WI_MKE_FUSION_SEIDEL",
        "LOCAL_WI_MKE_FUSION_TIMELINE",
        "LOCAL_WI_MKE_FUSION_HOAN",
        "LOCAL_WI_MKE_FUSION_RETURNS",
        "LOCAL_WI_MKE_FUSION_BADING_PHOTO",
        "LOCAL_WI_MKE_FUSION_1914_PRIMARY",
        "LOCAL_WI_MKE_FUSION_1914_RETURNS"
      ],
      "relatedIds": [
        "aph-socialist-party-of-america",
        "aph-socialist-party-of-butte",
        "aph-progressive-party-of-wisconsin"
      ],
      "timelineYear": 1912,
      "indexedPeriod": {
        "from": 1912,
        "to": 1916
      },
      "coverage": {
        "stateCodes": [
          "WI"
        ]
      }
    },
    {
      "id": "aph-farmer-labor-party-of-washington",
      "title": "Farmer–Labor Party of Washington",
      "aliases": [
        "Washington Farmer-Labor Party",
        "Washington State Farmer-Labor Party",
        "Washington Farm-Labor Party",
        "Robert Bridges Farmer-Labor ticket",
        "Washington Triple Alliance 1920"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "1920 organizing convention and the 1922 Senate campaign",
      "scopeLabel": "Washington · state and congressional elections",
      "summary": "Washington farmers, unionists and reformers organized an independent ticket in 1920. It outpolled the Democrats for governor and most statewide offices, then struggled to hold its coalition together into the 1922 elections.",
      "sections": [
        {
          "id": "aph-farmer-labor-party-of-washington-from-granges-and-unions-to-a-ticket",
          "heading": "From granges and unions to a ticket",
          "paragraphs": [
            "In July 1920, a progressive and radical coalition gathered at Yakima and formed the Farmer–Labor Party of Washington. Supporters included organized labor and Grange activists such as William Bouck. Lower farm prices after the First World War added urgency to the farmers’ organizing. Bouck ran for Congress and lost despite drawing about two-fifths of the vote. [LOCAL_WA_FL_GRANGE; LOCAL_WA_FL_ELECT_1920; LOCAL_WA_FL_UW]",
            "The Everett Labor Journal published the party’s program during the fall campaign. It called for repeal of Washington’s criminal syndicalism law and restoration of civil liberties, including free speech and peaceful assembly. Printing the platform in a union newspaper put the issues directly before organized workers. [LOCAL_WA_FL_PLATFORM_1920]"
          ]
        },
        {
          "id": "aph-farmer-labor-party-of-washington-the-trade-routes-behind-the-coalition",
          "heading": "The trade routes behind the coalition",
          "paragraphs": [
            "Robert Bridges brought experience from the Port of Seattle commission, where he had backed publicly owned port facilities and dealt directly with longshore workers. The railroad map shows the routes joining Puget Sound ports to inland Washington and the rest of the West. It provides geographic context for the interests of farmers, railroad workers and people working on the docks. [LOCAL_WA_FL_PORT; LOCAL_WA_FL_RAIL_MAP_1922]"
          ],
          "image": {
            "src": "/assets/party-history/washington-union-pacific-railroad-map-1922.jpg",
            "width": 1500,
            "height": 1223,
            "sourceId": "LOCAL_WA_FL_RAIL_MAP_1922",
            "alt": "Union Pacific map with railway routes running from Seattle and Tacoma through inland Washington to the western United States.",
            "caption": "This 1922 railroad map shows links between Puget Sound, eastern Washington and markets beyond the state. It depicts rail lines and their connections.",
            "credit": "Rand McNally and Company, University of Texas at Arlington Library, via The Portal to Texas History",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-farmer-labor-party-of-washington-what-the-1920-canvass-shows",
          "heading": "What the 1920 canvass shows",
          "paragraphs": [
            "The legislative canvass counted 210,662 votes for Republican Louis F. Hart, 121,371 for Bridges and 66,079 for Democrat W. W. Black. Socialist Labor candidate David Burgess received 1,296. Farmer–Labor also outpolled the Democratic nominees for lieutenant governor, secretary of state and several other offices. [LOCAL_WA_FL_CANVASS_1920]",
            "In a campaign marked by hostility toward Japanese immigrants and farmers, opponents publicized that Bridges had rented land to two Japanese tenants. He stood by his party’s equality plank. The controversy shows how the campaign for farm and labor reform intersected with a fight over who could work and rent farmland. [LOCAL_WA_FL_ELECT_1920; LOCAL_WA_FL_PLATFORM_1920]"
          ],
          "image": {
            "src": "/assets/party-history/washington-farmer-labor-1920-official-canvass.jpg",
            "width": 977,
            "height": 1520,
            "sourceId": "LOCAL_WA_FL_CANVASS_1920",
            "alt": "Page 16 of the Washington House journal, where Robert Bridges’s 121,371 votes appear in the governor’s contest.",
            "caption": "The joint legislative canvass places Bridges second for governor and records Farmer–Labor candidates across the statewide ticket.",
            "credit": "Washington State Legislature, Journal of the House",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-farmer-labor-party-of-washington-fault-lines-in-1922",
          "heading": "Fault lines in 1922",
          "paragraphs": [
            "The coalition’s internal disputes outlasted the 1920 campaign. Grange activists split in 1921, and the Workers Party broke with Farmer–Labor shortly before the 1922 elections. The University of Washington’s account reports 35,352 votes for Farmer–Labor U.S. Senate nominee James Duncan and 489 for Workers Party nominee Franz Bostrom. The result illustrates how difficult it was to keep separate labor and political organizations working through one ticket. [LOCAL_WA_FL_GRANGE; LOCAL_WA_FL_UW]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_WA_FL_PLATFORM_1920",
        "LOCAL_WA_FL_GRANGE",
        "LOCAL_WA_FL_ELECT_1920",
        "LOCAL_WA_FL_UW",
        "LOCAL_WA_FL_PORT",
        "LOCAL_WA_FL_CANVASS_1920",
        "LOCAL_WA_FL_RAIL_MAP_1922"
      ],
      "relatedIds": [
        "aph-farmer-labor-party-of-the-united-states-1920",
        "aph-washington-commonwealth-federation",
        "aph-nonpartisan-league-and-north-dakota-democratic-npl",
        "aph-farmer-labor-party-of-south-dakota"
      ],
      "timelineYear": 1920,
      "indexedPeriod": {
        "from": 1920,
        "to": 1922
      },
      "coverage": {
        "stateCodes": [
          "WA"
        ]
      }
    },
    {
      "id": "aph-farmer-labor-party-of-south-dakota",
      "title": "Farmer–Labor Party of South Dakota",
      "aliases": [
        "South Dakota Farmer-Labor Party",
        "South Dakota Farmer Labor Party",
        "Tom Ayres Farmer-Labor",
        "South Dakota Non-Partisan ticket 1922"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "The 1922 Non-Partisan ticket and the mid-1920s Farmer–Labor campaigns",
      "scopeLabel": "South Dakota · governor, Congress and U.S. Senate",
      "summary": "South Dakota’s farm insurgency fielded Alice Lorraine Daly on the Non-Partisan ticket in 1922 and Tom Ayres under the Farmer–Labor label in 1924. The candidates built on overlapping networks of farmers, labor advocates and reformers.",
      "sections": [
        {
          "id": "aph-farmer-labor-party-of-south-dakota-from-suffrage-to-farm-politics",
          "heading": "From suffrage to farm politics",
          "paragraphs": [
            "Daly taught public speaking at the state normal school in Madison and organized with the South Dakota Universal Franchise League. South Dakota voters approved equal suffrage in 1918. In a letter to Mamie Pyle shortly after the vote, Daly described the outcome from the perspective of an organizer. Two years later the Nonpartisan League backed Daly for superintendent of public instruction. The National Photo Company photographed her in the spring of her 1922 run for governor. [LOCAL_SD_FL_DALY_BIO; LOCAL_SD_FL_DALY_PRESS; LOCAL_SD_FL_PYLE_PAPERS; LOCAL_SD_FL_DALY_PHOTO]"
          ],
          "image": {
            "src": "/assets/party-history/alice-lorraine-daly-may-1922.jpg",
            "width": 738,
            "height": 1024,
            "sourceId": "LOCAL_SD_FL_DALY_PHOTO",
            "alt": "Alice Lorraine Daly sits with her hands folded, wearing a dark dress and a patterned brimmed hat.",
            "caption": "The National Photo Company photographed Daly in May 1922, the year of her campaign for governor.",
            "credit": "National Photo Company, Library of Congress",
            "rights": "No known restrictions on publication."
          }
        },
        {
          "id": "aph-farmer-labor-party-of-south-dakota-how-the-press-covered-daly",
          "heading": "How the press covered Daly",
          "paragraphs": [
            "By June 1922, newspapers outside South Dakota were covering Daly’s nomination. The Glendale Daily Press led with her possible place in history as a woman governor. In South Dakota, Daly used the campaign to take up labor disputes, including conditions during a strike at the state coal mine at Haynes. These accounts document different aspects of the same candidacy. [LOCAL_SD_FL_GLEND_1922; LOCAL_SD_FL_DALY_BIO]"
          ],
          "image": {
            "src": "/assets/party-history/glendale-daily-press-alice-daly-june-1922.jpg",
            "width": 1294,
            "height": 1650,
            "sourceId": "LOCAL_SD_FL_GLEND_1922",
            "alt": "Glendale Daily Press front page with a large Alice Daly portrait beneath a headline about a possible first woman governor.",
            "caption": "The June 8 Glendale Daily Press identified Daly as the nominee of the Nonpartisan League.",
            "credit": "Glendale Daily Press (individual photographer uncredited), via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-farmer-labor-party-of-south-dakota-reading-the-ballot-labels",
          "heading": "Reading the ballot labels",
          "paragraphs": [
            "The 1922 state manual lists Daly as Non-Partisan. She received 46,033 votes, behind Democrat Louis N. Crill’s 50,409 and Republican William H. McMaster’s 78,984. The later manual explicitly marks the 1924 Farmer–Labor nominees with the initials FL. Keeping the two labels visible helps trace the movement as its electoral organization changed. [LOCAL_SD_FL_1922_CANVASS; LOCAL_SD_FL_1924_CANVASS]"
          ],
          "image": {
            "src": "/assets/party-history/south-dakota-1922-official-governor-canvass.jpg",
            "width": 923,
            "height": 1520,
            "sourceId": "LOCAL_SD_FL_1922_CANVASS",
            "alt": "County-by-county official 1922 table with the governor candidates McMaster, Lorraine Daly and Crill named above their columns.",
            "caption": "The 1922 official return records 46,033 votes for Daly in the column labeled Non-Partisan.",
            "credit": "South Dakota Manual, State of South Dakota, digitized by the Secretary of State",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-farmer-labor-party-of-south-dakota-ayres-and-a-crowded-senate-race",
          "heading": "Ayres and a crowded Senate race",
          "paragraphs": [
            "In 1924, Farmer–Labor state chairman Tom Ayres resisted an arrangement to fuse with the Democrats. Mark P. Bates challenged his nomination and remained on the general-election ballot as an independent. Ayres finished third with 20,952 votes, behind McMaster and Democrat U. S. G. Cherry. The Farmer–Labor ticket also fielded congressional candidates and A. L. Putnam for governor. [LOCAL_SD_FL_CROWDED; LOCAL_SD_FL_1924_CANVASS]",
            "The label remained in use in 1926. Farmer–Labor U.S. Senate nominee Howard Platt received 12,797 votes. Separate campaigns for governor, Congress and Senate let the coalition contest several offices, even when its candidates faced major-party opponents and other insurgents in the same election. [LOCAL_SD_FL_1924_CANVASS; LOCAL_SD_FL_CROWDED]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_SD_FL_DALY_PHOTO",
        "LOCAL_SD_FL_DALY_BIO",
        "LOCAL_SD_FL_DALY_PRESS",
        "LOCAL_SD_FL_GLEND_1922",
        "LOCAL_SD_FL_1922_CANVASS",
        "LOCAL_SD_FL_1924_CANVASS",
        "LOCAL_SD_FL_CROWDED",
        "LOCAL_SD_FL_PYLE_PAPERS"
      ],
      "relatedIds": [
        "aph-nonpartisan-league-and-north-dakota-democratic-npl",
        "aph-minnesota-farmer-labor-party",
        "aph-farmer-labor-party-of-the-united-states-1920",
        "aph-farmer-labor-party-of-washington"
      ],
      "timelineYear": 1924,
      "indexedPeriod": {
        "from": 1924,
        "to": 1926
      },
      "coverage": {
        "stateCodes": [
          "SD"
        ]
      }
    },
    {
      "id": "aph-socialist-party-of-reading",
      "title": "Socialist Party of Reading",
      "aliases": [
        "Reading Socialists",
        "Reading Socialist Party",
        "Socialist Party of Berks County",
        "Berks County Socialist Party",
        "J. Henry Stump Reading Socialists"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "Organized in 1901 · Municipal victories from 1927 through the mid-20th century",
      "scopeLabel": "Pennsylvania · Reading and Berks County",
      "summary": "Reading Socialists built a municipal organization around trade unions and a local labor newspaper. They elected a mayor, won control of city council and sent two Socialists to the Pennsylvania House.",
      "sections": [
        {
          "id": "aph-socialist-party-of-reading-unions-a-newspaper-and-a-local-party",
          "heading": "Unions, a newspaper and a local party",
          "paragraphs": [
            "Reading Socialists formed a local party in 1901 and received their national charter in 1902. Trade-union relationships gave campaigns an audience and a way to organize. The Reading Labor Advocate became a forum for candidates and labor leaders, including editor J. Henry Stump and James H. Maurer, who led the Pennsylvania State Federation of Labor for sixteen years. [LOCAL_PA_RD_EARLY; LOCAL_PA_RD_OVERVIEW; LOCAL_PA_RD_PRESS_ARCHIVE; LOCAL_PA_RD_MAURER_PHOTO]"
          ],
          "image": {
            "src": "/assets/party-history/james-h-maurer-bain-news-service.jpg",
            "width": 742,
            "height": 1024,
            "sourceId": "LOCAL_PA_RD_MAURER_PHOTO",
            "alt": "Glass-negative portrait of James H. Maurer in a dark suit and tie, with his name written along the top.",
            "caption": "James H. Maurer, a Pennsylvania labor leader and later a Socialist member of Reading’s city council.",
            "credit": "Bain News Service, George Grantham Bain Collection, Library of Congress",
            "rights": "No known restrictions on publication."
          }
        },
        {
          "id": "aph-socialist-party-of-reading-stump-and-the-1927-ticket",
          "heading": "Stump and the 1927 ticket",
          "paragraphs": [
            "Property assessments became an issue that voters could see in their tax bills. Socialists made those assessments part of their 1927 campaign. With support from organized labor, they won the mayorship, two council seats, two school-board seats and the controller’s office. The New Leader celebrated the result in its first post-election issue. [LOCAL_PA_RD_OVERVIEW; LOCAL_PA_RD_STUMP_BIO; LOCAL_PA_RD_WIN_1927]"
          ],
          "image": {
            "src": "/assets/party-history/reading-socialists-new-leader-november-12-1927.jpg",
            "width": 1158,
            "height": 1560,
            "sourceId": "LOCAL_PA_RD_WIN_1927",
            "alt": "New Leader front page reporting Socialist wins in Reading and Buffalo, with portraits of Stump and Maurer beside the Reading article.",
            "caption": "The Socialist newspaper gave the Reading election front-page space, naming Stump as mayor-elect and Maurer as an incoming council member.",
            "credit": "The New Leader (individual portrait photographers uncredited), digitized by Marxists Internet Archive",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-reading-from-the-campaign-to-city-hall",
          "heading": "From the campaign to City Hall",
          "paragraphs": [
            "In his own post-election statement, Stump promised attentive city administration and emphasized public trust. The Socialists won the remaining council seats in 1929. They also pursued practical municipal projects during their later administration, including low-cost housing and airport improvements, with federal funds supporting major work. [LOCAL_PA_RD_STUMP_1927; LOCAL_PA_RD_OVERVIEW]"
          ],
          "image": {
            "src": "/assets/party-history/henry-stump-new-leader-november-19-1927.jpg",
            "width": 1163,
            "height": 1560,
            "sourceId": "LOCAL_PA_RD_STUMP_1927",
            "alt": "New Leader page with Stump’s signed post-election statement in the far-right column beside an article on workers and the Reading vote.",
            "caption": "Reading’s mayor-elect addressed supporters in his own words in the far-right column.",
            "credit": "J. Henry Stump, writing in The New Leader, digitized by Marxists Internet Archive",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-reading-fusion-opposition-and-state-office",
          "heading": "Fusion opposition and state office",
          "paragraphs": [
            "Republicans and Democrats backed fusion tickets that defeated Socialist candidates in the 1931 and 1933 city campaigns. When the two parties ran separately again in 1935, Socialists regained ground. Meanwhile Lilith M. Wilson and Darlington Hoopes had won election to the Pennsylvania House in 1930. Both returned after the 1932 and 1934 elections. The city organization thus had a voice in Harrisburg even while it faced coordinated opposition at home. [LOCAL_PA_RD_OVERVIEW; LOCAL_PA_RD_WILSON; LOCAL_PA_RD_HOOPES]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_PA_RD_OVERVIEW",
        "LOCAL_PA_RD_EARLY",
        "LOCAL_PA_RD_STUMP_BIO",
        "LOCAL_PA_RD_PRESS_ARCHIVE",
        "LOCAL_PA_RD_MAURER_PHOTO",
        "LOCAL_PA_RD_WIN_1927",
        "LOCAL_PA_RD_STUMP_1927",
        "LOCAL_PA_RD_HOOPES",
        "LOCAL_PA_RD_WILSON"
      ],
      "relatedIds": [
        "aph-socialist-party-of-america",
        "aph-socialist-party-of-butte",
        "aph-milwaukee-fusion-ticket"
      ],
      "timelineYear": 1927,
      "indexedPeriod": {
        "from": 1927,
        "to": 1959
      },
      "coverage": {
        "stateCodes": [
          "PA"
        ]
      }
    },
    {
      "id": "aph-freedom-and-peace-party-of-new-york",
      "title": "Freedom and Peace Party of New York",
      "aliases": [
        "Freedom & Peace Party of New York State",
        "New York Freedom and Peace Party",
        "Dick Gregory Mark Lane 1968",
        "Gregory–Lane Column H"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "1968 organizing convention and election campaign",
      "scopeLabel": "New York · state ballot organization",
      "summary": "New York antiwar, student and Black liberation organizers formed the Freedom and Peace Party in 1968. Their presidential candidates, Dick Gregory and Mark Lane, appeared on the New York ballot in Column H.",
      "sections": [
        {
          "id": "aph-freedom-and-peace-party-of-new-york-organizing-in-new-york",
          "heading": "Organizing in New York",
          "paragraphs": [
            "Peace groups, students and Black liberation organizers held the party’s first convention at the Diplomat Hotel in New York City on June 2, 1968. The New York organization chose the comedian and civil rights activist Dick Gregory for president and former New York assemblyman Mark Lane for vice president. California’s similarly named Peace and Freedom Party operated independently. Its national convention nominated Eldridge Cleaver for president. [LOCAL_NY_FPE_FINDING_AID; LOCAL_NY_FPE_MILITANT; LOCAL_NY_FPE_BROCHURE_FRONT]"
          ],
          "image": {
            "src": "/assets/party-history/gregory-lane-freedom-and-peace-1968-cover.jpg",
            "width": 887,
            "height": 2000,
            "sourceId": "LOCAL_NY_FPE_BROCHURE_FRONT",
            "alt": "Campaign cover with Dick Gregory speaking into microphones, Mark Lane’s name, two hourglasses and an instruction to vote in Column H.",
            "caption": "The Gregory–Lane campaign told New Yorkers to vote in the final column on the voting machine. The cover features Gregory’s portrait and the party’s hourglass symbol.",
            "credit": "Freedom and Peace Party of New York State (individual designer and photographer uncredited), Missouri Historical Society, via DPLA",
            "rights": "No Known Copyright, as recorded by the Missouri Historical Society."
          }
        },
        {
          "id": "aph-freedom-and-peace-party-of-new-york-what-the-brochure-promised",
          "heading": "What the brochure promised",
          "paragraphs": [
            "The party called for withdrawing U.S. troops from Vietnam, abolishing the draft and granting amnesty to draft resisters. It also called for Black community control of schools, policing and health services, enforcement of civil rights, free health care, repeal of anti-labor laws and independence for Puerto Rico. The brochure lists supporters including Ossie Davis, Pete Seeger, Benjamin Spock and several civil rights and peace organizers. These were campaign promises, preserved in the organization’s own words. [LOCAL_NY_FPE_BROCHURE_PLATFORM; LOCAL_NY_FPE_FINDING_AID]"
          ],
          "image": {
            "src": "/assets/party-history/gregory-lane-freedom-and-peace-1968-platform.jpg",
            "width": 2000,
            "height": 1563,
            "sourceId": "LOCAL_NY_FPE_BROCHURE_PLATFORM",
            "alt": "Unfolded black-and-white campaign leaflet with Gregory’s portrait at left, his campaign biography in the center and the party platform at right.",
            "caption": "The interior puts the party’s Vietnam demands alongside proposals on civil rights, community control, health care, labor and Puerto Rican independence.",
            "credit": "Freedom and Peace Party of New York State, Missouri Historical Society, via DPLA",
            "rights": "No Known Copyright, as recorded by the Missouri Historical Society."
          }
        },
        {
          "id": "aph-freedom-and-peace-party-of-new-york-what-new-york-counted",
          "heading": "What New York counted",
          "paragraphs": [
            "The New York Electoral College proceedings recorded 24,517 votes on the Freedom and Peace line, separate from the votes on the Liberal, Socialist Labor and Socialist Worker lines. The brochure’s instructions concerned New York’s voting machines. Gregory also ran write-in campaigns elsewhere, so the New York statewide total covers only one part of the wider Gregory campaign. [LOCAL_NY_FPE_OFFICIAL_1968; LOCAL_NY_FPE_NMAAHC; LOCAL_NY_FPE_FINDING_AID; LOCAL_NY_FPE_TULANE]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_NY_FPE_FINDING_AID",
        "LOCAL_NY_FPE_BROCHURE_FRONT",
        "LOCAL_NY_FPE_BROCHURE_PLATFORM",
        "LOCAL_NY_FPE_OFFICIAL_1968",
        "LOCAL_NY_FPE_NMAAHC",
        "LOCAL_NY_FPE_MILITANT",
        "LOCAL_NY_FPE_TULANE"
      ],
      "relatedIds": [
        "aph-peace-and-freedom-party",
        "aph-mississippi-freedom-democratic-party-mfdp",
        "aph-puerto-rican-socialist-party-psp-1971-organization"
      ],
      "timelineYear": 1968,
      "indexedPeriod": {
        "from": 1968,
        "to": 1968
      },
      "coverage": {
        "stateCodes": [
          "NY"
        ]
      }
    },
    {
      "id": "aph-farmer-labor-party-of-illinois",
      "title": "Farmer–Labor Party of Illinois",
      "aliases": [
        "Illinois Farmer Labor Party",
        "Labor Party of Illinois",
        "Illinois State Labor Party",
        "John H. Walker for governor"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "1918 organizing · 1919 municipal campaigns · 1920 statewide ticket",
      "scopeLabel": "Illinois · state and municipal campaigns",
      "summary": "Chicago unionists, Bloomington labor activists and downstate miners tried independent tickets after World War I. The Illinois Labor Party broadened into Farmer–Labor and nominated John H. Walker for governor in 1920.",
      "sections": [
        {
          "id": "aph-farmer-labor-party-of-illinois-chicago-unions-enter-city-politics",
          "heading": "Chicago unions enter city politics",
          "paragraphs": [
            "Chicago Federation of Labor leaders backed independent political action in late 1918. In the 1919 mayoral race, the Cook County Labor Party nominated federation president John Fitzpatrick. The platform called for collective bargaining, an eight-hour day, equal treatment for women and men in industry, and public ownership of utilities. Fitzpatrick received about eight percent of the vote. The federation’s newspaper, The New Majority, introduced labor’s proposals to readers beyond the unions. [LOCAL_IL_FL_RURAL; LOCAL_IL_FL_MAJORITY; LOCAL_IL_FL_FITZ_BIO; LOCAL_IL_FL_FITZ_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/john-fitzpatrick-national-photo-company.jpg",
            "width": 835,
            "height": 1024,
            "sourceId": "LOCAL_IL_FL_FITZ_PORTRAIT",
            "alt": "John Fitzpatrick stands in a doorway in a dark three-piece suit and bow tie.",
            "caption": "A later portrait of John Fitzpatrick, the Chicago Federation of Labor leader who ran for mayor on the 1919 labor ticket.",
            "credit": "National Photo Company, Library of Congress",
            "rights": "No known restrictions on publication."
          }
        },
        {
          "id": "aph-farmer-labor-party-of-illinois-bloomington-tests-a-local-ticket",
          "heading": "Bloomington tests a local ticket",
          "paragraphs": [
            "On April 1, 1919, Bloomington’s Labor Party ran tailor-union leader John B. Lennon for mayor and four union members for city commissioner. Their campaign asked for municipal ownership of utilities, better sanitation and free school textbooks. The slate lost. In Springfield on April 10, delegates formed the Labor Party of Illinois and elected Bloomington candidate Louis Salch to its executive board. The two April events show how a local slate fed into a statewide organization. [LOCAL_IL_FL_BLOOMINGTON; LOCAL_IL_FL_RURAL]"
          ],
          "image": {
            "src": "/assets/party-history/bloomington-labors-choice-1919.webp",
            "width": 400,
            "height": 231,
            "sourceId": "LOCAL_IL_FL_BLOOMINGTON",
            "alt": "The Labor’s Choice handbill places John B. Lennon’s portrait between four candidates for Bloomington city commissioner.",
            "caption": "The Bloomington labor slate nominated John B. Lennon for mayor and James Nevin, Louis Salch, Frank Morgan and George Meyers for commissioner.",
            "credit": "Bloomington Labor Party (designer and photographers uncredited), Illinois State University Archives, via Bloomington–Normal Trades and Labor Assembly",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-farmer-labor-party-of-illinois-building-a-statewide-farmer-labor-ticket",
          "heading": "Building a statewide Farmer–Labor ticket",
          "paragraphs": [
            "The state movement sought farm support as it took the Farmer–Labor name. In 1920, the ticket ran John H. Walker for governor, Lennon for state treasurer and Fitzpatrick for the U.S. Senate. Walker had organized coal miners and led the state labor federation. A published statewide tabulation gives him 56,480 votes, about 2.7 percent. The Socialist Party fielded Andrew Lafin on a separate line. [LOCAL_IL_FL_WALKER_BIO; LOCAL_IL_FL_GOV_RETURNS; LOCAL_IL_FL_BLOOMINGTON; LOCAL_IL_FL_RURAL; LOCAL_IL_FL_WALKER_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/john-h-walker-illinois-council-defense.jpg",
            "width": 406,
            "height": 590,
            "sourceId": "LOCAL_IL_FL_WALKER_PORTRAIT",
            "alt": "A cropped photograph shows John H. Walker in a dark coat and tie in front of a stone wall.",
            "caption": "This detail from the wartime Illinois State Council of Defense photograph shows Walker before his 1920 campaign for governor.",
            "credit": "International Film Service, National Archives, cropped from the group photograph via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-farmer-labor-party-of-illinois-where-the-ticket-drew-support",
          "heading": "Where the ticket drew support",
          "paragraphs": [
            "Returns from mining counties gave the statewide slate a different base from its Chicago origins. Historian Mary Barford’s county comparisons show appreciable support in Macoupin, Williamson and Saline counties, where labor organizing among coal miners gave the ticket a foothold. The city newspaper, the Bloomington handbill and those county results document three different ways labor organizers tried to reach voters. [LOCAL_IL_FL_RURAL; LOCAL_IL_FL_MAJORITY; LOCAL_IL_FL_BLOOMINGTON]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_IL_FL_BLOOMINGTON",
        "LOCAL_IL_FL_FITZ_PORTRAIT",
        "LOCAL_IL_FL_WALKER_PORTRAIT",
        "LOCAL_IL_FL_RURAL",
        "LOCAL_IL_FL_MAJORITY",
        "LOCAL_IL_FL_WALKER_BIO",
        "LOCAL_IL_FL_GOV_RETURNS",
        "LOCAL_IL_FL_FITZ_BIO"
      ],
      "relatedIds": [
        "aph-farmer-labor-party-of-the-united-states-1920",
        "aph-farmer-labor-party-of-colorado",
        "aph-farmer-labor-party-of-washington"
      ],
      "timelineYear": 1920,
      "indexedPeriod": {
        "from": 1918,
        "to": 1920
      },
      "coverage": {
        "stateCodes": [
          "IL"
        ]
      }
    },
    {
      "id": "aph-farmer-labor-party-of-colorado",
      "title": "Farmer–Labor Party of Colorado",
      "aliases": [
        "Colorado Farmer Labor Party",
        "Colorado Farmer-Labor and La Follette",
        "W. P. Collins Farmer-Labor Socialist",
        "J. Frank Coss Colorado",
        "Colorado La Follette ticket 1924"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "State tickets in 1920 and 1924",
      "scopeLabel": "Colorado · statewide coalition campaigns",
      "summary": "Colorado returns record a Farmer–Labor and Socialist candidacy in 1920 and a Farmer–Labor and La Follette line in 1924. Separate Senate races show how the coalition used different ballot names in the same election.",
      "sections": [
        {
          "id": "aph-farmer-labor-party-of-colorado-two-candidates-named-collins",
          "heading": "Two candidates named Collins in 1920",
          "paragraphs": [
            "Colorado’s 1920 governor returns list W. P. Collins under Farmer–Labor and Socialist affiliations. A published tabulation counts 9,802 votes for him. James M. Collins was the Democratic nominee, and Republican incumbent Oliver H. Shoup won the election. Reading the candidate names with their party labels prevents a short reference to “Collins” from combining the two campaigns. [LOCAL_CO_FL_1920_GOV; LOCAL_CO_FL_1920_COUNTS]"
          ]
        },
        {
          "id": "aph-farmer-labor-party-of-colorado-the-1924-coalition-ballot",
          "heading": "The 1924 coalition ballot",
          "paragraphs": [
            "A June 1924 report in The Daily Worker described Denver unionists, Socialists and Workers Party organizers meeting to launch an Independent Labor Party. By November, the state returns show a Farmer–Labor and La Follette line for both Robert M. La Follette for president and J. Frank Coss for governor. Coss received 10,843 votes, about 3.2 percent statewide. The state recorded Louis E. Leeder’s Socialist candidacy separately. [LOCAL_CO_FL_DENVER_1924; LOCAL_CO_FL_1924_PRES; LOCAL_CO_FL_1924_GOV; LOCAL_CO_FL_1924_GOV_COUNTS; LOCAL_CO_FL_LAFOLLETTE_POSTER]"
          ],
          "image": {
            "src": "/assets/party-history/lafollette-progressive-campaign-poster-1924.jpg",
            "width": 772,
            "height": 1024,
            "sourceId": "LOCAL_CO_FL_LAFOLLETTE_POSTER",
            "alt": "A sepia campaign poster shows Robert M. La Follette surrounded by Liberty Bells and calls him the Progressive candidate for president.",
            "caption": "The national campaign used the Progressive name on this poster. Colorado’s official totals list La Follette under Farmer–Labor and La Follette.",
            "credit": "Underwood & Underwood (portrait), Library of Congress",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-farmer-labor-party-of-colorado-two-senate-contests",
          "heading": "Two Senate contests in one election",
          "paragraphs": [
            "Colorado voted separately for a full U.S. Senate term and for a short term in 1924. Morton Alexander was the Farmer–Labor nominee for the full term and drew 16,039 votes. Charles T. Philp was the party’s nominee for the short term. The two contests give separate measures of the state coalition’s support and explain why the returns record two Farmer–Labor candidates for the Senate. [LOCAL_CO_FL_1924_SEN_LONG; LOCAL_CO_FL_1924_SEN_SHORT]"
          ]
        },
        {
          "id": "aph-farmer-labor-party-of-colorado-state-and-national-campaigns",
          "heading": "State and national campaigns",
          "paragraphs": [
            "The national Progressive campaign gave the Colorado ticket a familiar presidential name. The state’s governor and Senate choices still appeared in separate contests with their own party labels. Comparing the poster, the photograph of La Follette at the microphone and the state returns shows how a national campaign and a state ballot could present the same coalition differently. [LOCAL_CO_FL_LAFOLLETTE_RADIO; LOCAL_CO_FL_LAFOLLETTE_POSTER; LOCAL_CO_FL_1924_PRES; LOCAL_CO_FL_1924_SEN_SHORT]"
          ],
          "image": {
            "src": "/assets/party-history/lafollette-first-radio-campaign-speech-1924.jpg",
            "width": 746,
            "height": 1024,
            "sourceId": "LOCAL_CO_FL_LAFOLLETTE_RADIO",
            "alt": "Robert M. La Follette gestures with both hands beside a round radio microphone.",
            "caption": "The Library of Congress identifies this photograph as La Follette’s first radio campaign speech in September 1924.",
            "credit": "National Photo Company, Library of Congress",
            "rights": "No known restrictions on publication."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_CO_FL_1920_GOV",
        "LOCAL_CO_FL_1920_COUNTS",
        "LOCAL_CO_FL_DENVER_1924",
        "LOCAL_CO_FL_1924_PRES",
        "LOCAL_CO_FL_1924_GOV",
        "LOCAL_CO_FL_1924_GOV_COUNTS",
        "LOCAL_CO_FL_1924_SEN_SHORT",
        "LOCAL_CO_FL_1924_SEN_LONG",
        "LOCAL_CO_FL_LAFOLLETTE_POSTER",
        "LOCAL_CO_FL_LAFOLLETTE_RADIO"
      ],
      "relatedIds": [
        "aph-farmer-labor-party-of-the-united-states-1920",
        "aph-progressive-party-and-la-follette-campaign-of-1924",
        "aph-farmer-labor-party-of-illinois",
        "aph-farmer-labor-party-of-washington"
      ],
      "timelineYear": 1924,
      "indexedPeriod": {
        "from": 1920,
        "to": 1924
      },
      "coverage": {
        "stateCodes": [
          "CO"
        ]
      }
    },
    {
      "id": "aph-socialist-party-of-schenectady",
      "title": "Socialist Party of Schenectady",
      "aliases": [
        "Schenectady Socialists",
        "Schenectady Socialist Party",
        "George R. Lunn Socialist mayor",
        "Socialist Party of America in Schenectady",
        "Electric City Socialists"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "Municipal campaigns of 1911–1915 and the 1912 textile strike",
      "scopeLabel": "New York · Schenectady municipal politics",
      "summary": "Schenectady Socialists elected minister George R. Lunn mayor in 1911 and won city council seats. City services and the Little Falls textile strike tested what a local Socialist administration could do.",
      "sections": [
        {
          "id": "aph-socialist-party-of-schenectady-an-industrial-city-elects-a-socialist",
          "heading": "An industrial city elects a Socialist",
          "paragraphs": [
            "General Electric dominated the industrial landscape of Schenectady. Local Socialists organized through some of the city’s unions and drew in Protestant minister George R. Lunn, who had founded the United People’s Church. In 1911 the party won the mayoralty and several council seats. The victory gave local organizers control of municipal offices even as General Electric remained the city’s largest industrial employer. [LOCAL_NY_SCH_GE_LABOR; LOCAL_NY_SCH_COUNTY_HISTORY; LOCAL_NY_SCH_LUNN_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/george-lunn-bain-news-service.jpg",
            "width": 416,
            "height": 550,
            "sourceId": "LOCAL_NY_SCH_LUNN_PORTRAIT",
            "alt": "George R. Lunn faces the camera in a dark jacket and stiff white collar.",
            "caption": "George R. Lunn led Schenectady’s Socialist ticket to victory in 1911 and returned to the mayoralty after the 1915 election.",
            "credit": "Bain News Service, George Grantham Bain Collection, Library of Congress",
            "rights": "No known restrictions on publication."
          }
        },
        {
          "id": "aph-socialist-party-of-schenectady-city-services-as-political-work",
          "heading": "City services as political work",
          "paragraphs": [
            "The administration raised the minimum daily pay for municipal employees working an eight-hour day. It also pursued free garbage collection, a disposal plant, new school buildings, parks and a city planning commission. The program made city employees’ wages and the delivery of everyday services part of the same political experiment. [LOCAL_NY_SCH_COUNTY_HISTORY; LOCAL_NY_SCH_ELECTED]"
          ]
        },
        {
          "id": "aph-socialist-party-of-schenectady-the-little-falls-textile-strike",
          "heading": "The Little Falls textile strike",
          "paragraphs": [
            "In 1912, textile workers in nearby Little Falls struck over pay. The Industrial Workers of the World helped organize a workforce that included many immigrant women. Lunn spoke in support of the workers and was jailed after his refusal to pay a fine for violating a local ordinance. His published telegram defended the right to speak in the streets. In Schenectady, the party welcomed a delegation of strikers at City Hall. [LOCAL_NY_SCH_LITTLE_FALLS; LOCAL_NY_SCH_LUNN_TELEGRAM; LOCAL_NY_SCH_STRIKERS_CITY_HALL]"
          ],
          "image": {
            "src": "/assets/party-history/schenectady-city-hall-welcomes-little-falls-strikers.png",
            "width": 1016,
            "height": 839,
            "sourceId": "LOCAL_NY_SCH_STRIKERS_CITY_HALL",
            "alt": "Strikers and supporters gather on City Hall steps in Schenectady, some holding signs and wearing sashes.",
            "caption": "International Socialist Review published this photograph of Schenectady Socialists welcoming Little Falls textile strikers.",
            "credit": "International Socialist Review (photographer uncredited), via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-schenectady-a-second-term-and-a-party-change",
          "heading": "A second term and a party change",
          "paragraphs": [
            "The municipal register records Lunn’s first term in 1912–1913 and his return after the 1915 election. He later ran for Congress as a Democrat and entered the U.S. House in 1917. The local ticket, his city administrations and his later congressional affiliation each belong to a specific election and office. [LOCAL_NY_SCH_ELECTED; LOCAL_NY_SCH_LUNN_HOUSE; LOCAL_NY_SCH_COUNTY_HISTORY]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_NY_SCH_LUNN_PORTRAIT",
        "LOCAL_NY_SCH_STRIKERS_CITY_HALL",
        "LOCAL_NY_SCH_COUNTY_HISTORY",
        "LOCAL_NY_SCH_GE_LABOR",
        "LOCAL_NY_SCH_ELECTED",
        "LOCAL_NY_SCH_LITTLE_FALLS",
        "LOCAL_NY_SCH_LUNN_TELEGRAM",
        "LOCAL_NY_SCH_LUNN_HOUSE"
      ],
      "relatedIds": [
        "aph-socialist-party-of-america",
        "aph-socialist-party-of-reading",
        "aph-milwaukee-fusion-ticket"
      ],
      "timelineYear": 1911,
      "indexedPeriod": {
        "from": 1911,
        "to": 1916
      },
      "coverage": {
        "stateCodes": [
          "NY"
        ]
      }
    },
    {
      "id": "aph-socialist-party-of-oklahoma",
      "title": "Socialist Party of Oklahoma",
      "aliases": [
        "Oklahoma Socialists",
        "Oklahoma Socialist Party",
        "Socialist Party of America in Oklahoma",
        "Fred W. Holt Socialist ticket",
        "Oklahoma territorial Socialists"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "Territorial organizing through the 1910s",
      "scopeLabel": "Oklahoma · rural locals, county offices and statewide campaigns",
      "summary": "Oklahoma Socialists organized among tenants and small farmers before statehood and developed a strong rural following. Fred W. Holt won about one vote in five for governor in 1914.",
      "sections": [
        {
          "id": "aph-socialist-party-of-oklahoma-socialist-organizing-before-statehood",
          "heading": "Socialist organizing before statehood",
          "paragraphs": [
            "Organizing began in the territorial period, with early branches in Grant and Kay counties near Kansas. By statehood in 1907 the party had established bases in southern and western Oklahoma. Rural encampments brought supporters and families together for speeches, discussion and social events. Organizers used the language of farm independence, cooperation and Christian moral obligation to explain their program. [LOCAL_OK_SOC_OVERVIEW; LOCAL_OK_SOC_CAMP_1910]"
          ]
        },
        {
          "id": "aph-socialist-party-of-oklahoma-tenancy-wages-and-suffrage",
          "heading": "Tenancy, wages and suffrage",
          "paragraphs": [
            "The Oklahoma party argued that people who farmed the land for a living had a place in a working-class party. Its organizers attacked high rents, interest and the crop-lien system that let creditors claim the next harvest. Oscar Ameringer helped found the Oklahoma Renters’ Union in 1909 and addressed working farmers directly in a 1912 pamphlet. Winnie Branstetter, a party officer, recruited women and advocated for suffrage so they could participate directly in elections. [LOCAL_OK_SOC_OVERVIEW; LOCAL_OK_SOC_AMERINGER; LOCAL_OK_SOC_FARM_PAMPHLET; LOCAL_OK_SOC_BRA; LOCAL_OK_SOC_WOMEN]"
          ],
          "image": {
            "src": "/assets/party-history/oscar-ameringer-socialism-for-the-farmer-1912.jpg",
            "width": 621,
            "height": 1120,
            "sourceId": "LOCAL_OK_SOC_FARM_PAMPHLET",
            "alt": "The cover of Oscar Ameringer’s 1912 pamphlet reads “Socialism for the Farmer Who Farms the Farm” and lists a price of ten cents.",
            "caption": "Oscar Ameringer’s ten-cent pamphlet of 1912 took the Socialist case directly to working farmers.",
            "credit": "Oscar Ameringer, National Rip-Saw Publishing Co., University of Illinois Library, via Internet Archive",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-oklahoma-a-statewide-ticket-in-1914",
          "heading": "A statewide ticket in 1914",
          "paragraphs": [
            "The Socialist slate covered state and district offices in 1914. The Oklahoma State Register named Fred W. Holt of McAlester for governor and George G. Hamilton for lieutenant governor. The official statewide returns counted 52,703 votes for Holt, about one in five gubernatorial votes. Socialists also won numerous county and local offices, making the success broader than the statewide vote for governor. [LOCAL_OK_SOC_TICKET_1914; LOCAL_OK_SOC_CANVASS_1914; LOCAL_OK_SOC_OVERVIEW]"
          ],
          "image": {
            "src": "/assets/party-history/oklahoma-state-register-socialist-slate-1914.jpg",
            "width": 1500,
            "height": 1861,
            "sourceId": "LOCAL_OK_SOC_TICKET_1914",
            "alt": "The far-right column of this Oklahoma State Register front page lists the 1914 Socialist nominees, including Fred W. Holt.",
            "caption": "The Socialist ticket appears in the far-right column alongside reports on the major-party nominations.",
            "credit": "Oklahoma State Register, via The Gateway to Oklahoma History",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-oklahoma-war-and-the-decline-of-the-party",
          "heading": "War and the decline of the party",
          "paragraphs": [
            "The First World War and the repression of antiwar activism weakened the party. The Working Class Union organized the 1917 Green Corn Rebellion, a separate episode from the Socialists’ statewide campaigns. Later farm and labor organizers worked through other organizations, including the Farmer–Labor Reconstruction League. These records describe different ways rural Oklahomans tried to gain political power. [LOCAL_OK_SOC_OVERVIEW; LOCAL_OK_SOC_REBELLION]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_OK_SOC_CAMP_1910",
        "LOCAL_OK_SOC_FARM_PAMPHLET",
        "LOCAL_OK_SOC_TICKET_1914",
        "LOCAL_OK_SOC_OVERVIEW",
        "LOCAL_OK_SOC_BRA",
        "LOCAL_OK_SOC_WOMEN",
        "LOCAL_OK_SOC_AMERINGER",
        "LOCAL_OK_SOC_CANVASS_1914",
        "LOCAL_OK_SOC_REBELLION"
      ],
      "relatedIds": [
        "aph-socialist-party-of-america",
        "aph-farmer-labor-reconstruction-league-of-oklahoma",
        "aph-socialist-party-of-butte",
        "aph-socialist-party-of-reading"
      ],
      "timelineYear": 1914,
      "indexedPeriod": {
        "from": 1902,
        "to": 1917
      },
      "coverage": {
        "stateCodes": [
          "OK"
        ]
      }
    },
    {
      "id": "aph-peoples-constitutional-party-of-new-mexico",
      "title": "People’s Constitutional Party of New Mexico",
      "aliases": [
        "People’s Constitutional Party",
        "People’s Constitutional Party 1968",
        "New Mexico People’s Constitutional Party",
        "Reies López Tijerina for governor",
        "Alianza electoral campaign"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "1968 organizing convention and election challenges",
      "scopeLabel": "New Mexico · state and district ballot organization",
      "summary": "The land-grant movement around Reies López Tijerina organized a statewide slate in 1968. A New Mexico Supreme Court ruling kept its gubernatorial ticket off the ballot while requiring certification of five other nominees.",
      "sections": [
        {
          "id": "aph-peoples-constitutional-party-of-new-mexico-land-grants-and-the-alianza",
          "heading": "Land grants and the Alianza",
          "paragraphs": [
            "In northern New Mexico, descendants of communities established under Spanish and Mexican rule pressed claims to land once held or used in common. The Alianza Federal de Mercedes, led by Reies López Tijerina, invoked the property protections of the 1848 Treaty of Guadalupe Hidalgo. A federal review traces how later surveys and adjudication shaped those disputes. The Alianza’s organizing brought land-grant issues into a wider movement for Mexican American civil rights. [LOCAL_NM_PCP_TREATY; LOCAL_NM_PCP_LAND; LOCAL_NM_PCP_EL_PASO]"
          ],
          "image": {
            "src": "/assets/party-history/tijerina-and-gonzales-el-paso-civil-rights-digest.jpg",
            "width": 1071,
            "height": 949,
            "sourceId": "LOCAL_NM_PCP_EL_PASO",
            "alt": "Marchers in El Paso walk beneath a sign reading Justice, Not War. The federal publication identifies Reies López Tijerina and Rodolfo Gonzales in the group.",
            "caption": "The Civil Rights Digest identified Tijerina and Rodolfo “Corky” Gonzales in a march to a La Raza Unida conference in El Paso.",
            "credit": "U.S. Commission on Civil Rights, Civil Rights Digest (photographer uncredited)",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-constitutional-party-of-new-mexico-the-1968-convention-and-campaign",
          "heading": "The 1968 convention and campaign",
          "paragraphs": [
            "In August 1968, La Raza reported that the Alianza had formed a political arm, the People’s Constitutional Party, and nominated Tijerina for governor. The account described more than a hundred convention participants from five counties. The campaign poster appealed to poor voters, invoked the state constitution and advertised the November 5 election. The print gives a firsthand view of what the campaign hoped to put before voters. [LOCAL_NM_PCP_CONVENTION; LOCAL_NM_PCP_POSTER_1968; LOCAL_NM_PCP_POSTER_RECORD]"
          ],
          "image": {
            "src": "/assets/party-history/reies-tijerina-for-governor-poster-1968.jpg",
            "width": 830,
            "height": 1309,
            "sourceId": "LOCAL_NM_PCP_POSTER_1968",
            "alt": "Reies López Tijerina’s portrait fills a campaign poster asking New Mexicans to elect him governor on the People’s Constitutional Party line.",
            "caption": "The campaign asked voters to elect Tijerina on November 5, 1968. His nomination was later denied certification.",
            "credit": "Tijerina for Governor Committee, People’s Constitutional Party (designer and photographer uncredited)",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-constitutional-party-of-new-mexico-what-the-court-certified",
          "heading": "What the court certified",
          "paragraphs": [
            "In State ex rel. Chavez v. Evans, eight nominees asked the New Mexico Supreme Court to order certification. The court held that the federal felony conviction on appeal made Tijerina ineligible under the state rules then in force. The joint ballot for governor and lieutenant governor also kept his running mate José Alfredo Maestas off the ticket. The court ordered certification of five of the other nominees and declined to order certification of Preston Monongye. [LOCAL_NM_PCP_COURT_1968]",
            "Near election day the Gallup Independent reported a separate federal complaint alleging that some party candidates were left off absentee ballots. The court opinion and the November report document different stages of certification and ballot access. [LOCAL_NM_PCP_COURT_1968; LOCAL_NM_PCP_ABSENTEE]"
          ]
        },
        {
          "id": "aph-peoples-constitutional-party-of-new-mexico-links-beyond-new-mexico",
          "heading": "Links beyond New Mexico",
          "paragraphs": [
            "The land-grant campaign had allies beyond the state. New York’s Freedom and Peace Party listed Tijerina among Dick Gregory’s sponsors in its presidential brochure and identified him by his New Mexico gubernatorial candidacy. The two organizations used separate ballots. The brochure preserves a connection between them during the 1968 election. [LOCAL_NY_FPE_BROCHURE_PLATFORM; LOCAL_NM_PCP_CONVENTION]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_NM_PCP_EL_PASO",
        "LOCAL_NM_PCP_POSTER_1968",
        "LOCAL_NM_PCP_TREATY",
        "LOCAL_NM_PCP_LAND",
        "LOCAL_NM_PCP_CONVENTION",
        "LOCAL_NM_PCP_COURT_1968",
        "LOCAL_NM_PCP_ABSENTEE",
        "LOCAL_NM_PCP_POSTER_RECORD",
        "LOCAL_NY_FPE_BROCHURE_PLATFORM"
      ],
      "relatedIds": [
        "aph-raza-unida-party",
        "aph-freedom-and-peace-party-of-new-york",
        "aph-freedom-now-party"
      ],
      "timelineYear": 1968,
      "indexedPeriod": {
        "from": 1968,
        "to": 1968
      },
      "coverage": {
        "stateCodes": [
          "NM"
        ]
      }
    },
    {
      "id": "aph-social-democratic-party-of-milwaukee",
      "title": "Social Democratic Party of Milwaukee",
      "aliases": [
        "Milwaukee Socialists",
        "Social Democratic Party of Wisconsin in Milwaukee",
        "Milwaukee Socialist Party",
        "Sewer socialism",
        "Emil Seidel",
        "Victor Berger",
        "Daniel Hoan",
        "Frank Zeidler"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "Three Socialist mayors between 1910 and 1960",
      "scopeLabel": "Wisconsin · Milwaukee city government and congressional elections",
      "summary": "In 1910 Milwaukee’s Social Democrats won the mayor’s office and a majority on the Common Council. A coalition soon drove them out of City Hall, but two more Socialist mayors would govern the city for a combined 36 years.",
      "sections": [
        {
          "id": "aph-social-democratic-party-of-milwaukee-a-majority-at-city-hall",
          "heading": "A majority at City Hall",
          "paragraphs": [
            "On April 5, 1910, Milwaukee voters elected Emil Seidel, a former patternmaker and alderman, as mayor. The morning papers reported a second victory that gave the result much of its force. The Social Democrats had won all six council seats elected citywide and enough ward seats to control the Common Council. Seidel would have allies when it came time to vote on city spending. [LOCAL_WI_SDP_ELECTION; LOCAL_WI_SDP_CITY]",
            "A studio photograph from the Bain News Service places Seidel with his family. The photographer labeled the negative with the family name. [LOCAL_WI_SDP_FAMILY]"
          ],
          "image": {
            "src": "/assets/party-history/milwaukee-social-democrats-election-1910.jpg",
            "width": 1450,
            "height": 1707,
            "sourceId": "LOCAL_WI_SDP_ELECTION",
            "alt": "Front page of the Morning Oregonian with a Milwaukee dispatch reporting Socialist victories for mayor and council.",
            "caption": "On April 6 the Oregonian reported the result from Milwaukee. The first dispatch estimated the margin and identified the new council majority.",
            "credit": "Morning Oregonian · Historic Oregon Newspapers, University of Oregon",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-social-democratic-party-of-milwaukee-a-city-as-an-employer",
          "heading": "A city as an employer",
          "paragraphs": [
            "One way to change working conditions was to start with the city’s own payroll. Seidel and organized labor pressed for an eight-hour day and higher minimum pay for municipal workers. The council also took up housing, public health and the use of the harbor. The nickname “sewer socialism” caught the emphasis on services people used every day, from water treatment to neighborhood parks. [LOCAL_WI_SDP_CITY; LOCAL_WI_SDP_FAMILY; LOCAL_WI_MKE_FUSION_SEIDEL; LOCAL_WI_MKE_FUSION_HOAN; LOCAL_WI_SDP_SERVICES]"
          ],
          "image": {
            "src": "/assets/party-history/emil-seidel-family-bain.jpg",
            "width": 743,
            "height": 1024,
            "sourceId": "LOCAL_WI_SDP_FAMILY",
            "alt": "Emil Seidel stands between a girl in a light dress and a seated woman in a studio portrait labeled Seidel and family.",
            "caption": "The Bain News Service labeled this group portrait with the family name. Its approximate date spans both of Seidel’s years in office.",
            "credit": "Bain News Service · George Grantham Bain Collection, Library of Congress, ggbain.12120",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-social-democratic-party-of-milwaukee-the-milwaukee-vote-reaches-congress",
          "heading": "The Milwaukee vote reaches Congress",
          "paragraphs": [
            "That November, Milwaukee voters sent Victor Berger to the U.S. House. He became the first Socialist elected to Congress. Seidel appeared on the national ballot two years later as the running mate of Socialist presidential candidate Eugene V. Debs. By then he had already lost the mayor’s office. [LOCAL_WI_SDP_HOUSE; LOCAL_WI_SDP_BERGER; LOCAL_WI_MKE_FUSION_SEIDEL; LOCAL_WI_MKE_FUSION_RETURNS]"
          ],
          "image": {
            "src": "/assets/party-history/victor-berger-harris-ewing.jpg",
            "width": 1442,
            "height": 1868,
            "sourceId": "LOCAL_WI_SDP_BERGER",
            "alt": "Victor Berger wears rimless glasses and a dark jacket in a head-and-shoulders studio portrait.",
            "caption": "Berger’s election in 1910 gave Milwaukee Socialists a voice in the House as well as a majority on the city council.",
            "credit": "Harris & Ewing · Library of Congress, hec.16979",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-social-democratic-party-of-milwaukee-how-the-socialists-returned",
          "heading": "How the Socialists returned",
          "paragraphs": [
            "Republicans and Democrats backed Gerhard Bading against Seidel in 1912. Two years later Milwaukee used a nonpartisan primary. Bading again defeated Seidel, but voters retained Socialist Daniel Hoan as city attorney. In 1916 Hoan beat Bading for mayor. He served until 1940. [LOCAL_WI_MKE_FUSION_RETURNS; LOCAL_WI_MKE_FUSION_1914_PRIMARY; LOCAL_WI_MKE_FUSION_1914_RETURNS; LOCAL_WI_MKE_FUSION_TIMELINE; LOCAL_WI_SDP_SERVICES]",
            "Frank Zeidler won in 1948 and served three terms. During the Cold War opponents accused him of sympathizing with communism. When he chose to leave office in 1960, half a century had passed since Seidel’s first victory. Three Socialists had occupied the mayor’s office for 38 of those 50 years. [LOCAL_WI_MKE_FUSION_SEIDEL; LOCAL_WI_SDP_SERVICES]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_WI_SDP_ELECTION",
        "LOCAL_WI_SDP_CITY",
        "LOCAL_WI_SDP_FAMILY",
        "LOCAL_WI_MKE_FUSION_SEIDEL",
        "LOCAL_WI_MKE_FUSION_HOAN",
        "LOCAL_WI_SDP_SERVICES",
        "LOCAL_WI_SDP_HOUSE",
        "LOCAL_WI_SDP_BERGER",
        "LOCAL_WI_MKE_FUSION_RETURNS",
        "LOCAL_WI_MKE_FUSION_1914_PRIMARY",
        "LOCAL_WI_MKE_FUSION_1914_RETURNS",
        "LOCAL_WI_MKE_FUSION_TIMELINE"
      ],
      "relatedIds": [
        "aph-milwaukee-fusion-ticket",
        "aph-socialist-party-of-america",
        "aph-socialist-party-of-reading"
      ],
      "timelineYear": 1910,
      "indexedPeriod": {
        "from": 1910,
        "to": 1960
      },
      "coverage": {
        "stateCodes": [
          "WI"
        ]
      }
    },
    {
      "id": "aph-socialist-party-of-bridgeport",
      "title": "Socialist Party of Bridgeport",
      "aliases": [
        "Bridgeport Socialists",
        "Bridgeport Socialist Party",
        "Jasper McLevy",
        "Yellow Mill Bridge",
        "Jasper McLevy administration"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "Party records from 1900 and the McLevy administration, 1933–1957",
      "scopeLabel": "Connecticut · Bridgeport municipal elections",
      "summary": "A roofer and union organizer turned a long campaign against city patronage into 24 years as mayor of Bridgeport. The Socialist Party’s ledgers and a disputed bridge project help explain how Jasper McLevy won.",
      "sections": [
        {
          "id": "aph-socialist-party-of-bridgeport-the-books-behind-the-campaign",
          "heading": "The books behind the campaign",
          "paragraphs": [
            "The local party kept minutes as early as 1900. In boxes 9 and 10 of the Jasper McLevy Collection, a reader can follow the work of the financial secretary, consult account books from the years before the Depression and find minutes from 1932. A photograph in the same library places McLevy among the members at a general meeting. [LOCAL_CT_BPT_BOOKS; LOCAL_CT_BPT_MEETING]",
            "McLevy worked as a roofer and organized for the Central Labor Union. In 1903 he helped secure free textbooks for elementary school pupils. By the time he won City Hall, he had spent three decades working on what the city bought and who paid for it. [LOCAL_CT_BPT_LIFE; LOCAL_CT_BPT_SERVICE]"
          ]
        },
        {
          "id": "aph-socialist-party-of-bridgeport-who-could-authorize-another-bond-issue",
          "heading": "Who could authorize another bond issue?",
          "paragraphs": [
            "When the cost of replacing the Yellow Mill Bridge ran over budget, McLevy pointed to a decision voters had never been asked to make. The original bonds were limited to $800,000. He argued that a public vote on additional borrowing would have forced the commission to explain the overruns before it could raise more money. [LOCAL_CT_BPT_DRAWING; LOCAL_CT_BPT_KEY; LOCAL_CT_BPT_BONDS]"
          ],
          "image": {
            "src": "/assets/party-history/yellow-mill-bridge-contract-plan-1927.jpg",
            "width": 1024,
            "height": 836,
            "sourceId": "LOCAL_CT_BPT_DRAWING",
            "alt": "Engineering sheet with a plan of the roadway above a side elevation of the bridge and its piers.",
            "caption": "Sheet 1 of the contract drawings shows the Stratford Avenue crossing that became an issue in two mayoral campaigns.",
            "credit": "Yellow Mill Bridge Commission and Edwin J. Beugler · plan photographed by Robert Brewster, HAER CT-146-36, Library of Congress",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-bridgeport-from-third-place-to-the-mayors-office",
          "heading": "From third place to the mayor’s office",
          "paragraphs": [
            "In 1929, when McLevy emphasized the city’s debt, he received just 1,968 votes. Edward Buckingham won that election after campaigning on the bridge scandal. In 1931 McLevy came within 2,805 votes of beating him. [LOCAL_CT_BPT_BONDS; LOCAL_CT_BPT_ELECTIONS]",
            "In 1933 McLevy used radio to explain how party leaders rewarded supporters with contracts and city jobs. He promised to make spending visible to any resident. He defeated acting mayor James Dunn by 22,445 votes to 16,375, with Republican John Schwarz Jr. taking 7,321. The bridge was a vivid example of his argument, one of several controversies voters took to the polls. [LOCAL_CT_BPT_BRIDGE; LOCAL_CT_BPT_ELECTIONS; LOCAL_CT_BPT_SERVICE]"
          ],
          "image": {
            "src": "/assets/party-history/bridgeport-yellow-mill-bridge-circa-1930.jpg",
            "width": 1024,
            "height": 818,
            "sourceId": "LOCAL_CT_BPT_BRIDGE",
            "alt": "The new bridge runs across the channel toward the far shore. An inset shows its much smaller predecessor.",
            "caption": "The Bridgeport Public Library preserved this comparison of the new bridge with the crossing it replaced.",
            "credit": "Photographer unidentified · Bridgeport Public Library, HAER CT-146-35, Library of Congress",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-bridgeport-what-thrift-meant-in-office",
          "heading": "What thrift meant in office",
          "paragraphs": [
            "Civil service rules made it harder to distribute jobs as party favors. The city also expanded waterfront walks and redirected sewage to treatment plants. During the blizzard of February 1934, McLevy asked residents to clear their own steps so city crews could concentrate on streets and public property. [LOCAL_CT_BPT_LIFE; LOCAL_CT_BPT_SNOW; LOCAL_CT_BPT_SERVICE]",
            "The same caution about spending eventually cost McLevy support. He resisted some urban renewal grants because Bridgeport would have to pay for maintenance after the grants ran out. Democrat Samuel Tedesco defeated him in 1957. [LOCAL_CT_BPT_SERVICE; LOCAL_CT_BPT_LIFE]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_CT_BPT_BOOKS",
        "LOCAL_CT_BPT_MEETING",
        "LOCAL_CT_BPT_LIFE",
        "LOCAL_CT_BPT_SERVICE",
        "LOCAL_CT_BPT_DRAWING",
        "LOCAL_CT_BPT_KEY",
        "LOCAL_CT_BPT_BONDS",
        "LOCAL_CT_BPT_ELECTIONS",
        "LOCAL_CT_BPT_BRIDGE",
        "LOCAL_CT_BPT_SNOW"
      ],
      "relatedIds": [
        "aph-socialist-party-of-america",
        "aph-socialist-party-of-reading",
        "aph-socialist-party-of-schenectady",
        "aph-social-democratic-party-of-milwaukee"
      ],
      "timelineYear": 1933,
      "indexedPeriod": {
        "from": 1900,
        "to": 1957
      },
      "coverage": {
        "stateCodes": [
          "CT"
        ]
      }
    },
    {
      "id": "aph-socialist-party-of-washington",
      "title": "Socialist Party of Washington",
      "aliases": [
        "Washington State Socialist Party",
        "Socialists of Washington State",
        "Anna Agnes Maley",
        "Everett Socialists",
        "The Commonwealth of Everett",
        "Allen Yost",
        "Washington Socialist newspaper"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "State organization in 1901 through the Everett newspapers of 1915",
      "scopeLabel": "Washington · Everett, Edmonds, Seattle and the statewide ticket",
      "summary": "Washington Socialists won a mayor’s office in Edmonds, divided over cooperation with other parties and nominated newspaper editor Anna Maley for governor by mail. She drew more than 37,000 votes in 1912.",
      "sections": [
        {
          "id": "aph-socialist-party-of-washington-who-could-share-a-ticket",
          "heading": "Who could share a ticket?",
          "paragraphs": [
            "In 1901 the Social Democratic Party of Washington took the name Socialist Party of Washington. The party’s proposed constitution asked members to commit themselves to independent political action. What should a local do when a candidate could win with help from people outside the party? [LOCAL_WA_SP_ORGANIZATION]",
            "The issue divided Socialists in Spokane. When their local refused to expel Judge Richardson over the circumstances of his election, a statewide party vote expelled the local itself. Its members joined other branches in Spokane. Meanwhile in Edmonds, a town of about 1,500, voters chose Socialist Allen Yost for mayor in 1903. [LOCAL_WA_SP_ORGANIZATION; LOCAL_WA_SP_MAPS]"
          ]
        },
        {
          "id": "aph-socialist-party-of-washington-an-editor-runs-for-governor",
          "heading": "An editor runs for governor",
          "paragraphs": [
            "In September 1911 Anna Maley came to Everett to edit The Commonwealth. The paper allowed her to address readers well beyond the meeting hall. In the spring of 1912 she left the editor’s desk to become the first woman to run for governor of Washington. That year the state party counted 6,326 members, the fourth largest total in the country. [LOCAL_WA_SP_MALEY; LOCAL_WA_SP_WEEKLY; LOCAL_WA_SP_MAPS]"
          ],
          "image": {
            "src": "/assets/party-history/anna-maley-editor-everett.jpg",
            "width": 260,
            "height": 341,
            "sourceId": "LOCAL_WA_SP_MALEY",
            "alt": "An oval portrait with a printed line identifying Anna Maley as the editor of The Commonwealth.",
            "caption": "Maley edited the Socialist weekly in Everett before running for governor in 1912.",
            "credit": "Labor Journal, photographer unidentified · reproduced by HistoryLink",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-washington-two-votes-for-the-same-nomination",
          "heading": "Two votes for the same nomination",
          "paragraphs": [
            "Party members chose their statewide ticket in a referendum by mail. When the state held its primary, those choices had to appear on the official ballot too. A newspaper covering the primary found only one Socialist candidate for each office. Readers looking at that ballot alone would miss the earlier vote among the members. [LOCAL_WA_SP_PRIMARY]",
            "Washington voters had approved equal suffrage in 1910. In the first statewide general election that followed, Maley received 37,155 votes, about 12 percent of the vote for governor. Her support at the polls was several times the size of the party’s membership. [LOCAL_WA_SP_VOTE; LOCAL_WA_SP_MALEY; LOCAL_WA_SP_MAPS]"
          ],
          "image": {
            "src": "/assets/party-history/washington-socialist-mail-vote-beaver-state-herald-1912.jpg",
            "width": 1413,
            "height": 2010,
            "sourceId": "LOCAL_WA_SP_PRIMARY",
            "alt": "Newspaper page with a Washington primary report describing the earlier Socialist mail referendum.",
            "caption": "The primary report explains how Maley had already secured her party’s endorsement before the official vote.",
            "credit": "Beaver State Herald · Historic Oregon Newspapers, University of Oregon",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-washington-when-the-weekly-lost-its-equipment",
          "heading": "When the weekly lost its equipment",
          "paragraphs": [
            "Publishing required cash as well as contributors. Early in 1914 business manager Katherine Hodgins brought The Commonwealth to the point where it could meet current bills and pay down some debt. Creditors nevertheless seized its property in March. The editors described missing an issue. Snohomish County Socialists answered by starting The Washington Socialist, which ran into 1915. [LOCAL_WA_SP_WEEKLY; LOCAL_WA_SP_PRESS]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_WA_SP_ORGANIZATION",
        "LOCAL_WA_SP_MAPS",
        "LOCAL_WA_SP_MALEY",
        "LOCAL_WA_SP_WEEKLY",
        "LOCAL_WA_SP_PRIMARY",
        "LOCAL_WA_SP_VOTE",
        "LOCAL_WA_SP_PRESS"
      ],
      "relatedIds": [
        "aph-socialist-party-of-america",
        "aph-farmer-labor-party-of-washington",
        "aph-socialist-party-of-butte"
      ],
      "timelineYear": 1912,
      "indexedPeriod": {
        "from": 1901,
        "to": 1915
      },
      "coverage": {
        "stateCodes": [
          "WA"
        ]
      }
    },
    {
      "id": "aph-independent-party-of-south-dakota",
      "title": "Independent Party of South Dakota",
      "aliases": [
        "South Dakota Independent Party",
        "South Dakota Independents of 1890",
        "South Dakota People’s Party",
        "South Dakota Populists",
        "Henry L. Loucks",
        "James H. Kyle",
        "Dakota Ruralist"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "The Independent ticket of 1890 and the Populist campaigns through 1898",
      "scopeLabel": "South Dakota · Farmers’ Alliance, elections and direct legislation",
      "summary": "South Dakota Independents lost the race for governor in 1890 but helped elect a United States senator within months. As Populists they later helped give voters the power to propose laws and challenge acts of the legislature.",
      "sections": [
        {
          "id": "aph-independent-party-of-south-dakota-a-ticket-of-their-own",
          "heading": "A ticket of their own",
          "paragraphs": [
            "Farmers had already organized to buy supplies together and insure one another against loss. In 1890 members of the Farmers’ Alliance and Knights of Labor took another step. They formed an Independent Party and nominated alliance president Henry L. Loucks for governor. He used the Dakota Ruralist to argue that farmers needed to study how government made economic rules. [LOCAL_SD_IND_LOUCKS; LOCAL_SD_IND_ALLIANCE; LOCAL_SD_IND_INITIATIVE]",
            "Republican governor Arthur Mellette won reelection. Loucks nevertheless finished ahead of Democrat Maris Taylor with 24,591 votes. The distribution of seats in the legislature gave the two opposition parties a chance to decide a different contest. [LOCAL_SD_IND_GOVERNOR; LOCAL_SD_IND_ALLIANCE]"
          ],
          "image": {
            "src": "/assets/party-history/south-dakota-independent-ticket-1890-robinson.jpg",
            "width": 1294,
            "height": 2010,
            "sourceId": "LOCAL_SD_IND_GOVERNOR",
            "alt": "Opening page of chapter XXIII lists the three candidates for governor and describes the divided legislature.",
            "caption": "Robinson’s history pairs the Republican victory for governor with the much closer struggle for control of the legislature.",
            "credit": "Doane Robinson, revised by R. F. Kerr · Educator School Supply Co., Library of Congress",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-independent-party-of-south-dakota-forty-ballots-for-a-senator",
          "heading": "Forty ballots for a senator",
          "paragraphs": [
            "State legislators still elected U.S. senators. As the contest dragged on in 1891, Democrats and Independents agreed on James H. Kyle, an Aberdeen Congregational minister who had just won a state senate seat. On the fortieth ballot he received 75 votes. Republican Thomas Sterling had 55, Democrat Bartlett Tripp eight and Hugh Campbell one. [LOCAL_SD_IND_BALLOT; LOCAL_SD_IND_GOVERNOR; LOCAL_SD_IND_KYLE]",
            "A reader following Kyle across the records will find two labels. The congressional memorial calls him an Independent at his election. The Senate’s historical list groups him with the Populists, the name commonly used for the People’s Party that South Dakota Independents joined. [LOCAL_SD_IND_BALLOT; LOCAL_SD_IND_PARTY; LOCAL_SD_IND_INITIATIVE]"
          ],
          "image": {
            "src": "/assets/party-history/senator-james-h-kyle-bell.jpg",
            "width": 960,
            "height": 1280,
            "sourceId": "LOCAL_SD_IND_KYLE",
            "alt": "James Kyle in a dark suit with a high collar and bow tie, photographed in the early 1890s.",
            "caption": "Kyle entered the U.S. Senate in 1891 after an agreement between South Dakota’s Independent and Democratic legislators.",
            "credit": "C. M. Bell · Library of Congress, 2016689493, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-independent-party-of-south-dakota-when-cooperation-became-a-liability",
          "heading": "When cooperation became a liability",
          "paragraphs": [
            "Loucks feared a shared ticket would convince disaffected Republicans that a vote for reform amounted to a vote for the Democrats. The Populists ran separately in 1892 and 1894. In 1896 their bargaining position changed. Silver Republicans joined them, and the Democrats endorsed a slate the Populists had already chosen. Andrew Lee won the governorship by 319 votes. [LOCAL_SD_IND_ALLIANCE; LOCAL_SD_IND_LEE]"
          ]
        },
        {
          "id": "aph-independent-party-of-south-dakota-a-vote-on-how-to-make-laws",
          "heading": "A vote on how to make laws",
          "paragraphs": [
            "The new legislature empowered railroad commissioners to set maximum rates. It also put a change in the rules of lawmaking before the electorate. In 1898 voters approved it by 23,816 to 16,483. South Dakotans could now propose legislation by petition and call for a vote on laws passed by their representatives. The power to initiate a change to the state constitution came much later, in 1972. [LOCAL_SD_IND_LEE; LOCAL_SD_IND_INITIATIVE; LOCAL_SD_IND_REFERENDUM]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_SD_IND_LOUCKS",
        "LOCAL_SD_IND_ALLIANCE",
        "LOCAL_SD_IND_INITIATIVE",
        "LOCAL_SD_IND_GOVERNOR",
        "LOCAL_SD_IND_BALLOT",
        "LOCAL_SD_IND_KYLE",
        "LOCAL_SD_IND_PARTY",
        "LOCAL_SD_IND_LEE",
        "LOCAL_SD_IND_REFERENDUM"
      ],
      "relatedIds": [
        "aph-peoples-party-or-populist-party",
        "aph-farmer-labor-party-of-south-dakota",
        "aph-nonpartisan-league-and-north-dakota-democratic-npl"
      ],
      "timelineYear": 1890,
      "indexedPeriod": {
        "from": 1890,
        "to": 1898
      },
      "coverage": {
        "stateCodes": [
          "SD"
        ]
      }
    },
    {
      "id": "aph-farmer-labor-party-of-sheridan-county",
      "title": "Farmer–Labor Party of Sheridan County",
      "aliases": [
        "Sheridan County Farmer-Labor Party",
        "Montana Farmer-Labor Party in Sheridan County",
        "Farmer Labor Party of Montana",
        "Plentywood Farmer Labor",
        "Charles E. Taylor",
        "Clair Stoner",
        "Rodney Salisbury",
        "Producers News"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "The 1926 ticket and the Plentywood press, 1918–1937",
      "scopeLabel": "Montana · Sheridan County and the Second Congressional District",
      "summary": "A Farmer–Labor ticket in northeastern Montana put a newspaper editor, a sheriff and a candidate for Congress before the same voters in 1926. The local returns and district totals tell very different stories about the reach of their coalition.",
      "sections": [
        {
          "id": "aph-farmer-labor-party-of-sheridan-county-a-press-in-plentywood",
          "heading": "A press in Plentywood",
          "paragraphs": [
            "The Nonpartisan League sent Charles E. Taylor to Plentywood to start a newspaper. The first Producers News appeared on April 19, 1918. Its readers encountered an argument about the cost of getting grain to market. The League wanted regulated freight rates, state banks and publicly owned grain elevators. Within two years the newspaper reported a circulation of 2,500. [LOCAL_MT_SH_PAPER; LOCAL_MT_SH_RUN]"
          ]
        },
        {
          "id": "aph-farmer-labor-party-of-sheridan-county-nominations-at-the-farmer-labor-temple",
          "heading": "Nominations at the Farmer–Labor Temple",
          "paragraphs": [
            "In June 1926 a gathering of farmers and workers in Plentywood chose Taylor for the state senate and Robert Larson and P. J. Wallace for the state house. The ticket reached into the daily business of the county. Candidates included Rodney Salisbury for sheriff, Arthur Erickson for county attorney and Emma Crone for superintendent of schools. [LOCAL_MT_SH_CONVENTION; LOCAL_MT_SH_TICKET]",
            "The Daily Worker, a Communist newspaper, urged support for Farmer–Labor candidates. Historians describe Communist organizers holding public office in Sheridan County. To see how a voter encountered these candidates, it helps to distinguish an activist’s political affiliations from the party name printed in the returns. [LOCAL_MT_SH_TICKET; LOCAL_MT_SH_STUDY; LOCAL_MT_SH_HOUSE]"
          ],
          "image": {
            "src": "/assets/party-history/sheridan-county-farmer-labor-ticket-november-1926.jpg",
            "width": 1450,
            "height": 1864,
            "sourceId": "LOCAL_MT_SH_TICKET",
            "alt": "Election day front page of The Daily Worker with a Montana report listing candidates for state and county office.",
            "caption": "The paper urged support for Farmer–Labor candidates in several states. Its Montana account names the Sheridan County ticket.",
            "credit": "The Daily Worker, New York edition · Marxists Internet Archive",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-farmer-labor-party-of-sheridan-county-what-a-candidate-reported",
          "heading": "What a candidate reported",
          "paragraphs": [
            "Taylor himself supplied the newspaper’s account of the result. In a dispatch dated November 7, he reported his reelection to the state senate, Larson’s return to the house and another term for Salisbury as sheriff. Taylor also reported that Farmer–Labor congressional candidate Clair Stoner had carried Sheridan County. His account gives a participant’s view of the local vote. [LOCAL_MT_SH_REPORT]"
          ],
          "image": {
            "src": "/assets/party-history/charles-taylor-reports-sheridan-county-1926.jpg",
            "width": 1450,
            "height": 1844,
            "sourceId": "LOCAL_MT_SH_REPORT",
            "alt": "Page two carries Taylor’s dispatch on Farmer–Labor victories in two Montana counties.",
            "caption": "Taylor reported on an election in which he was also a candidate. His account of Stoner’s lead concerned Sheridan County.",
            "credit": "C. E. Taylor, correspondent · The Daily Worker, New York edition, via Marxists Internet Archive",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-farmer-labor-party-of-sheridan-county-the-view-across-the-district",
          "heading": "The view across the district",
          "paragraphs": [
            "Sheridan County was only one part of Montana’s Second District. In the House clerk’s tally, Republican Scott Leavitt won with 48,617 votes. Democrat Harry B. Mitchell received 37,306, Stoner 2,382 and Socialist J. M. Kruse 270. The same ticket that could put its supporters in charge of county offices finished third for Congress. [LOCAL_MT_SH_HOUSE; LOCAL_MT_SH_REPORT]",
            "During the Depression the Producers News became a voice for the United Farmers League and covered fights over farm foreclosures. Its circulation declined amid political disputes and changes in federal farm relief. The paper closed in 1937. [LOCAL_MT_SH_PAPER; LOCAL_MT_SH_RUN; LOCAL_MT_SH_STUDY]"
          ],
          "image": {
            "src": "/assets/party-history/montana-second-district-house-returns-1926.jpg",
            "width": 1450,
            "height": 1876,
            "sourceId": "LOCAL_MT_SH_HOUSE",
            "alt": "Under Montana, the Second District table lists four candidates and the vote total for each.",
            "caption": "The official district totals put Stoner third and list Farmer–Labor and Socialist as separate ballot labels.",
            "credit": "Clerk of the U.S. House of Representatives · Election Statistics, p. 11",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_MT_SH_PAPER",
        "LOCAL_MT_SH_RUN",
        "LOCAL_MT_SH_CONVENTION",
        "LOCAL_MT_SH_TICKET",
        "LOCAL_MT_SH_STUDY",
        "LOCAL_MT_SH_HOUSE",
        "LOCAL_MT_SH_REPORT"
      ],
      "relatedIds": [
        "aph-nonpartisan-league-and-north-dakota-democratic-npl",
        "aph-communist-party-usa",
        "aph-socialist-party-of-butte",
        "aph-farmer-labor-party-of-colorado"
      ],
      "timelineYear": 1926,
      "indexedPeriod": {
        "from": 1918,
        "to": 1937
      },
      "coverage": {
        "stateCodes": [
          "MT"
        ]
      }
    },
    {
      "id": "aph-peoples-party-of-kansas",
      "title": "People’s Party of Kansas",
      "aliases": [
        "Kansas Populists",
        "Kansas People’s Party",
        "Populist Party of Kansas",
        "Kansas Farmers’ Alliance",
        "Jeremiah Simpson",
        "Sockless Jerry",
        "William Alfred Peffer",
        "Lorenzo D. Lewelling",
        "Annie Diggs",
        "Mary Elizabeth Lease",
        "Kansas Legislative War"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "From the Topeka convention of 1890 to the Republican recovery of the late 1890s",
      "scopeLabel": "Kansas · Topeka and the state legislature",
      "summary": "In January 1893 two sets of lawmakers met in the same room in Topeka. Each claimed to be the Kansas House of Representatives. A party organized barely three years earlier had won the governorship and put Republican control of the House in doubt.",
      "sections": [
        {
          "id": "aph-peoples-party-of-kansas-a-separate-ticket-for-alliance-voters",
          "heading": "A separate ticket for Alliance voters",
          "paragraphs": [
            "A farmer facing foreclosure could join the Farmers’ Alliance without giving up a party allegiance. That left a practical problem for members who wanted to elect their own lawmakers. In June 1890 delegates in Topeka created a separate People’s Party to nominate candidates. The gathering included 41 Alliance men and 28 Knights of Labor. The new party could put a name on the ballot while the Alliance continued to organize farmers. [APH_AGR08; LOCAL_KS_POP_MOVEMENT]",
            "Mary Elizabeth Lease spoke at the August nominating convention. Annie Diggs wrote for the Populist press. At meetings, people could take home pamphlets on currency reform and songs to sing at the next rally. For farmers paying to ship a harvest, the platform’s call for public control of the railroads touched a bill they knew well. [APH_AGR08; LOCAL_KS_POP_MOVEMENT]",
            "Consider the ballot in the Seventh Congressional District. Jeremiah “Jerry” Simpson had voted with the Greenback and Union Labor parties. The People’s Party nominated him and Democrats endorsed him. The congressional directory lists 32,003 votes for Simpson and 25,181 for Republican James R. Hallowell. [LOCAL_KS_POP_SIMPSON; APH_AGR08]"
          ],
          "image": {
            "src": "/assets/party-history/jerry-simpson-kansas-return-1892.jpg",
            "width": 1279,
            "height": 2010,
            "sourceId": "LOCAL_KS_POP_SIMPSON",
            "alt": "The Kansas Seventh District entry describes Jerry Simpson’s earlier party affiliations and gives the vote totals.",
            "caption": "The directory records both the party that nominated Simpson and the Democrats who supported him in 1890.",
            "credit": "Official Congressional Directory, 52nd Congress · U.S. Government Publishing Office, GovInfo",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-kansas-how-a-state-election-changed-the-senate",
          "heading": "How a state election changed the Senate",
          "paragraphs": [
            "Voters also changed the U.S. Senate when they chose state lawmakers in 1890. The legislature still elected senators. With the Populists in control of the Kansas House, Republican John J. Ingalls lost his seat. William A. Peffer began a six-year term on March 4, 1891. His long beard made him instantly recognizable to commercial artists and cartoonists. [APH_AGR08; LOCAL_KS_POP_MOVEMENT; LOCAL_KS_POP_PEFFER; LOCAL_KS_POP_CARD; LOCAL_KS_POP_PUCK]"
          ],
          "image": {
            "src": "/assets/party-history/william-peffer-kansas-trade-card.jpg",
            "width": 500,
            "height": 797,
            "sourceId": "LOCAL_KS_POP_CARD",
            "alt": "Color lithograph of a bearded William A. Peffer above the printed words Presidential Possibilities and his name and state.",
            "caption": "A tobacco company put Peffer in its Presidential Possibilities series. The card was an advertisement and made no claim that a party had nominated him.",
            "credit": "The Giles Company for W. Duke, Sons & Co. · The Metropolitan Museum of Art, Jefferson R. Burdick Collection, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-kansas-two-speakers-in-one-chamber",
          "heading": "Two speakers in one chamber",
          "paragraphs": [
            "In 1892 Lorenzo D. Lewelling won the governorship and the Populists won the state Senate. Contested House seats left the majority in dispute. On January 10 Republicans and Populists each chose officers. For a month the two Houses conducted business in the same hall. When Populists locked the doors, Republican speaker George Douglass led a group that broke in with a sledgehammer on February 15. The historical society preserves the hammer. [DIR_021B; DIR_021A]",
            "Lewelling and Douglass reached an agreement on February 17. The Republicans kept the hall, the Populists moved to another room and the proceedings against the Populist clerk were dropped. Douglass put a crucial reservation in writing. The bargain left the question of which House was lawful for a court to decide. [LOCAL_KS_POP_TRUCE; DIR_021A]"
          ]
        },
        {
          "id": "aph-peoples-party-of-kansas-what-survived-the-defeat",
          "heading": "What survived the defeat",
          "paragraphs": [
            "On February 25 the Kansas Supreme Court sided with the Republicans by two votes to one. Populist representatives returned as the minority. They still secured a secret ballot and changes to mortgage law. Their proposals for railroad regulation failed. By the end of the decade Republicans had recovered control of the legislature and state offices. [DIR_021A; LOCAL_KS_POP_GOVERNOR; LOCAL_KS_POP_MOVEMENT]"
          ],
          "image": {
            "src": "/assets/party-history/peffer-populistic-boom-puck-1894.jpg",
            "width": 721,
            "height": 1024,
            "sourceId": "LOCAL_KS_POP_PUCK",
            "alt": "Peffer reaches for loose ropes as a balloon marked Populism bursts above Washington, with the Capitol in the distance.",
            "caption": "Hutchins drew the senator clinging to a collapsing balloon in 1894. Peffer still had more than two years left in his Senate term.",
            "credit": "Frank Marion Hutchins · Puck, Library of Congress, Prints and Photographs Division, 2012648663",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "APH_AGR08",
        "LOCAL_KS_POP_MOVEMENT",
        "LOCAL_KS_POP_SIMPSON",
        "LOCAL_KS_POP_PEFFER",
        "LOCAL_KS_POP_CARD",
        "LOCAL_KS_POP_PUCK",
        "DIR_021B",
        "DIR_021A",
        "LOCAL_KS_POP_TRUCE",
        "LOCAL_KS_POP_GOVERNOR"
      ],
      "relatedIds": [
        "aph-peoples-party-or-populist-party",
        "aph-union-labor-party",
        "aph-independent-party-of-south-dakota"
      ],
      "timelineYear": 1892,
      "indexedPeriod": {
        "from": 1890,
        "to": 1898
      },
      "coverage": {
        "stateCodes": [
          "KS"
        ]
      }
    },
    {
      "id": "aph-peoples-independent-party-of-nebraska",
      "title": "People’s Independent Party of Nebraska",
      "aliases": [
        "Nebraska Populists",
        "Populist Party of Nebraska",
        "Independent People’s Party of Nebraska",
        "Nebraska Independents",
        "People’s Party of Nebraska",
        "Omer Madison Kem",
        "William Arthur McKeighan",
        "John H. Powers",
        "Silas A. Holcomb",
        "Nebraska Farmers’ Alliance"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "The Independent ticket of 1890 and fusion campaigns of 1894 and 1896",
      "scopeLabel": "Nebraska · Columbus, Lincoln and the congressional districts",
      "summary": "Two Nebraska farmers reached Congress in 1890 under the Independent label. One won with Democratic support. The other beat a Democrat as well as a Republican. Their races show how much a party label can leave out.",
      "sections": [
        {
          "id": "aph-peoples-independent-party-of-nebraska-a-photograph-from-columbus",
          "heading": "A photograph from Columbus",
          "paragraphs": [
            "Solomon Butcher photographed a crowd in the doorway and along the front of a building in Columbus on July 15, 1890. The gathering had nominated Omer Kem for the U.S. House. Delegates in this congressional district had chosen a candidate two weeks before the statewide convention met in Lincoln. [LOCAL_NE_POP_CONVENTION; LOCAL_NE_POP_STATE]"
          ],
          "image": {
            "src": "/assets/party-history/butcher-columbus-nebraska-convention-1890.jpg",
            "width": 1280,
            "height": 849,
            "sourceId": "LOCAL_NE_POP_CONVENTION",
            "alt": "Rows of men stand across a storefront and fill the doorway behind a plank walk. The photograph is faded on the left.",
            "caption": "The Columbus meeting chose a congressional candidate. The separate state convention chose a ticket for Nebraska offices on July 29.",
            "credit": "Solomon D. Butcher · Nebraska State Historical Society, Butcher Collection, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-independent-party-of-nebraska-a-petition-becomes-a-party",
          "heading": "A petition becomes a party",
          "paragraphs": [
            "The Farmers’ Alliance had a rule against partisan politics. Organizers working through a People’s Committee gathered some 15,000 signatures for a declaration that called for public ownership of railroads and telegraph lines, free coinage of silver and taxes on wealth. The response gave them a way to measure support for an independent ticket. [LOCAL_NE_POP_STATE; LOCAL_NE_POP_NOMINATION]",
            "At Lincoln the delegates faced a choice between an experienced antimonopoly politician and an organizer from their own ranks. Alliance president John H. Powers defeated former U.S. senator Charles Van Wyck by 474 votes to 390 for the nomination. Democrat James Boyd won the governorship in November. The Independents won control of both houses of the legislature. [LOCAL_NE_POP_STATE; LOCAL_NE_POP_NOMINATION; LOCAL_NE_POP_RESULT]"
          ]
        },
        {
          "id": "aph-peoples-independent-party-of-nebraska-two-routes-to-the-house",
          "heading": "Two routes to the House",
          "paragraphs": [
            "In the Second District, William McKeighan had previously run for Congress as a Democrat. In 1890 the Independents nominated him and Democrats endorsed him. The congressional directory gives him 36,104 votes against 21,776 for Republican N. V. Harlan. [LOCAL_NE_POP_DISTRICTS]",
            "In the Third District the Democrats fielded W. H. Thompson, who drew 22,353 votes. Kem won with 31,831 to Republican George Dorsey’s 25,440. The directory calls Kem an Independent. The House’s later biography classifies all three of his terms as Populist. Both descriptions lead to the same officeholder. [LOCAL_NE_POP_DISTRICTS; LOCAL_NE_POP_COUNT; LOCAL_NE_POP_KEM]"
          ],
          "image": {
            "src": "/assets/party-history/nebraska-independent-congressional-districts-1892.jpg",
            "width": 1294,
            "height": 2010,
            "sourceId": "LOCAL_NE_POP_DISTRICTS",
            "alt": "The Second District entry for McKeighan appears above the Third District county list and the opening lines of Kem’s biography.",
            "caption": "The 1892 directory records the Democratic endorsement of McKeighan. Kem’s totals continue at the top of the next page.",
            "credit": "Official Congressional Directory, 52nd Congress · U.S. Government Publishing Office, GovInfo",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-independent-party-of-nebraska-the-price-of-a-joint-ticket",
          "heading": "The price of a joint ticket",
          "paragraphs": [
            "In 1894 supporters of Democrat William Jennings Bryan backed Populist Silas Holcomb for governor. In return, Populist legislators were to support Bryan for the U.S. Senate if their own first choice failed. Republicans won enough legislative seats to keep that promise from ever being tested. [LOCAL_NE_POP_DEAL; LOCAL_NE_POP_GOVERNOR]",
            "Holcomb won the governorship and a second term in 1896. His administration dealt with the use of state school lands and corruption in the state treasurer’s office. The two elections gave the Populists four years in the governor’s office. [LOCAL_NE_POP_DEAL; LOCAL_NE_POP_GOVERNOR]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_NE_POP_CONVENTION",
        "LOCAL_NE_POP_STATE",
        "LOCAL_NE_POP_NOMINATION",
        "LOCAL_NE_POP_RESULT",
        "LOCAL_NE_POP_DISTRICTS",
        "LOCAL_NE_POP_COUNT",
        "LOCAL_NE_POP_KEM",
        "LOCAL_NE_POP_DEAL",
        "LOCAL_NE_POP_GOVERNOR"
      ],
      "relatedIds": [
        "aph-peoples-party-or-populist-party",
        "aph-independent-party-of-south-dakota",
        "aph-peoples-party-of-kansas"
      ],
      "timelineYear": 1892,
      "indexedPeriod": {
        "from": 1890,
        "to": 1898
      },
      "coverage": {
        "stateCodes": [
          "NE"
        ]
      }
    },
    {
      "id": "aph-peoples-party-of-colorado",
      "title": "People’s Party of Colorado",
      "aliases": [
        "Colorado Populists",
        "Colorado People’s Party",
        "Populist Party of Colorado",
        "Davis Hanson Waite",
        "Davis H. Waite",
        "Bloody Bridles Waite",
        "Cripple Creek miners",
        "Free Coinage Miners’ Union",
        "Denver City Hall War"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "The Denver organization of 1891 and the Waite administration, 1893–1895",
      "scopeLabel": "Colorado · Denver, Aspen and the Cripple Creek mining district",
      "summary": "In 1894 Colorado’s Populist governor signed a wage agreement on behalf of striking miners. The same spring he had sent the militia to Denver City Hall to remove two officials. Each dispute tested how far a governor could go to settle a local conflict.",
      "sections": [
        {
          "id": "aph-peoples-party-of-colorado-silver-and-an-eight-hour-day",
          "heading": "Silver and an eight-hour day",
          "paragraphs": [
            "By September 1891 Colorado organizers had formed a branch of the People’s Party in Denver. Keeping a market for silver mattered to mining communities, but a mine owner and a miner could agree about silver and disagree about the length of a shift. Colorado Populists also called for an eight-hour day, limits on child labor and legislation holding employers responsible for workplace injuries. [LOCAL_CO_POP_ORGANIZATION; LOCAL_CO_POP_CITY]",
            "Aspen editor Davis Hanson Waite won the governorship in November 1892. Voters also sent 39 Populists to the legislature. The following year, Colorado voters approved equal suffrage. Waite proclaimed the result in December, giving women a vote in the statewide election in which he would seek another term. [LOCAL_CO_POP_GOVERNOR; LOCAL_CO_POP_CITY; LOCAL_CO_POP_ORGANIZATION; LOCAL_CO_POP_SUFFRAGE]"
          ]
        },
        {
          "id": "aph-peoples-party-of-colorado-the-price-of-two-hours",
          "heading": "The price of two hours",
          "paragraphs": [
            "On January 17, 1894, miners at the Pharmacist mine faced a choice. They could work ten hours and take lunch on their own time, or work eight hours for $2.50. The union rate had been $3 for eight hours. Similar notices appeared at other large mines, drawing much of the district into the dispute. [LOCAL_CO_POP_START]"
          ],
          "image": {
            "src": "/assets/party-history/cripple-creek-pharmacist-mine-notice-1894.jpg",
            "width": 1197,
            "height": 2010,
            "sourceId": "LOCAL_CO_POP_START",
            "alt": "Opening page of the Cripple Creek strike chapter compares mine schedules and describes the January notice at the Pharmacist mine.",
            "caption": "The federal investigators counted 40 mines and prospects on eight-hour schedules and nine on nine-hour schedules when the dispute began.",
            "credit": "U.S. Bureau of Labor · Government Printing Office, Cornell University copy via Internet Archive and Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-colorado-a-standoff-in-denver",
          "heading": "A standoff in Denver",
          "paragraphs": [
            "That spring Waite tried to dismiss two members of Denver’s Fire and Police Board. They refused to leave City Hall, where armed supporters defended them. Waite called out the militia. A court drew a line between his power to remove the officials and his attempt to use troops to carry out the order. He had the first power. He lacked the second. [LOCAL_CO_POP_CITY; LOCAL_CO_POP_ORGANIZATION]"
          ]
        },
        {
          "id": "aph-peoples-party-of-colorado-who-signed-for-the-miners",
          "heading": "Who signed for the miners?",
          "paragraphs": [
            "On May 28 the strikers at Altman authorized Waite to negotiate for them. On June 4 he signed an agreement in Denver with mine owners J. J. Hagerman and David H. Moffat. Four hours of work, twenty minutes for lunch and four more hours of work earned $3. Hiring was to be open to union and nonunion miners alike. [LOCAL_CO_POP_MEETING; LOCAL_CO_POP_AGREEMENT]",
            "The signatures alone could not end the strike. The two owners asked others to accept the terms, and a force of deputies was still moving toward the miners. Waite ordered the National Guard to the district. A second agreement on June 10 provided for the deputies to leave. The mines resumed work at the negotiated hours and pay. [LOCAL_CO_POP_AGREEMENT; LOCAL_CO_POP_SETTLEMENT]"
          ],
          "image": {
            "src": "/assets/party-history/waite-cripple-creek-agreement-june-1894.jpg",
            "width": 1197,
            "height": 2010,
            "sourceId": "LOCAL_CO_POP_AGREEMENT",
            "alt": "Printed agreement in three numbered clauses followed by the names of Waite, Hagerman and Moffat and the date June 4, 1894.",
            "caption": "The document identifies the governor as the representative of the Free Coinage Miners’ Union and other miners in the district.",
            "credit": "U.S. Bureau of Labor · Government Printing Office, Cornell University copy via Internet Archive and Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-colorado-the-november-verdict",
          "heading": "The November verdict",
          "paragraphs": [
            "In November Republican Albert McIntire defeated Waite. Waite left office in January 1895. A decade later federal investigators reported that miners in the district still worked the eight-hour day at the agreed rate. [LOCAL_CO_POP_CITY; LOCAL_CO_POP_GOVERNOR; LOCAL_CO_POP_SETTLEMENT; LOCAL_CO_POP_MAP]"
          ],
          "image": {
            "src": "/assets/party-history/cripple-creek-sanborn-december-1894-sheet-two.jpg",
            "width": 960,
            "height": 1139,
            "sourceId": "LOCAL_CO_POP_MAP",
            "alt": "Street plan of Cripple Creek with yellow building footprints, two liveries and a church near First Street and Carr Avenue.",
            "caption": "A December fire insurance survey records part of Cripple Creek six months after the agreement. The blocks around Bennett Avenue include a church and livery buildings.",
            "credit": "Sanborn Map Company · Library of Congress, Geography and Map Division, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_CO_POP_ORGANIZATION",
        "LOCAL_CO_POP_CITY",
        "LOCAL_CO_POP_GOVERNOR",
        "LOCAL_CO_POP_SUFFRAGE",
        "LOCAL_CO_POP_START",
        "LOCAL_CO_POP_MEETING",
        "LOCAL_CO_POP_AGREEMENT",
        "LOCAL_CO_POP_SETTLEMENT",
        "LOCAL_CO_POP_MAP"
      ],
      "relatedIds": [
        "aph-peoples-party-or-populist-party",
        "aph-silver-republican-party-of-idaho",
        "aph-farmer-labor-party-of-colorado"
      ],
      "timelineYear": 1892,
      "indexedPeriod": {
        "from": 1891,
        "to": 1895
      },
      "coverage": {
        "stateCodes": [
          "CO"
        ]
      }
    },
    {
      "id": "aph-peoples-party-of-georgia",
      "title": "People’s Party of Georgia",
      "aliases": [
        "Georgia Populists",
        "Populist Party of Georgia",
        "Georgia People’s Party",
        "Tom Watson",
        "Thomas E. Watson",
        "H. Seb Doyle",
        "James C. C. Black",
        "William L. Peek",
        "James K. Hines",
        "Seaborn Wright",
        "People’s Party Paper"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "State campaigns of 1892–1896 and Tom Watson’s return in 1904 and 1908",
      "scopeLabel": "Georgia · The Tenth District and statewide tickets",
      "summary": "Georgia Populists challenged Democratic control of cotton country. Black speakers helped campaign for Tom Watson in the 1890s. A decade later he helped a Democratic governor win office on a promise to strip Black Georgians of the vote.",
      "sections": [
        {
          "id": "aph-peoples-party-of-georgia-why-the-records-give-watson-two-parties",
          "heading": "Why the records give Watson two parties",
          "paragraphs": [
            "Georgia cotton growers wanted a way to borrow against stored crops so they could choose when to sell. Supporters of the Farmers’ Alliance initially pursued that goal through the Democratic Party. In 1890 voters in the Tenth District sent one of those Democrats, Thomas E. Watson of Thomson, to Congress. [LOCAL_GA_POP_PARTY; LOCAL_GA_POP_ENTRY]",
            "During his term Watson broke with the Democrats, joined the Populists and started the People’s Party Paper. That change explains an apparent contradiction. The 1892 congressional directory records the party that elected him. The House’s later biography calls him a Populist. There was only one term in the House. [LOCAL_GA_POP_HOUSE; LOCAL_GA_POP_PRESS; LOCAL_GA_POP_ENTRY; LOCAL_GA_POP_PARTY]"
          ],
          "image": {
            "src": "/assets/party-history/georgia-watson-congressional-directory-1892.jpg",
            "width": 1299,
            "height": 2010,
            "sourceId": "LOCAL_GA_POP_ENTRY",
            "alt": "Georgia’s Tenth District entry describes Watson’s work as a lawyer and farmer and his election as a Democrat.",
            "caption": "The directory preserves Watson’s earlier Democratic affiliation even as he campaigned for reelection as a Populist.",
            "credit": "Official Congressional Directory, 52nd Congress · U.S. Government Publishing Office, GovInfo",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-georgia-a-preacher-campaigns-in-thomson",
          "heading": "A preacher campaigns in Thomson",
          "paragraphs": [
            "With William L. Peek running for governor in 1892, the party invited two Black delegates to its state convention. It opposed convict leasing, which put prisoners, most of them Black, to work for private companies. White Populist leaders sought Black votes while stopping short of endorsing social equality. [LOCAL_GA_POP_PARTY]",
            "H. Seb Doyle, a Black preacher campaigning for Watson, publicly accused Democratic officials of intimidation. He testified that he received a warning about a threat to his life when he got off the train at Thomson. Armed supporters gathered at Watson’s home. Local Democrats disputed the account. Historian Bryant Barnes compares their version with Doyle’s own testimony about political coercion. [LOCAL_GA_POP_DOYLE; LOCAL_GA_POP_TESTIMONY]"
          ]
        },
        {
          "id": "aph-peoples-party-of-georgia-a-resignation-and-a-second-vote",
          "heading": "A resignation and a second vote",
          "paragraphs": [
            "Democrat James C. C. Black defeated Watson in 1892. The House clerk listed Watson’s challenge among the contested elections. When Black won again in 1894, reports of more votes than voters in some counties prompted another dispute. Black resigned on March 4, 1895, opening the seat to a special election. [LOCAL_GA_POP_CASES; LOCAL_GA_POP_PARTY; LOCAL_GA_POP_SPECIAL; LOCAL_GA_POP_BLACK]",
            "The congressional directory gives the October 2 result as 10,193 votes for Black and 8,637 for Watson. Watson challenged the election again, and in 1897 the House received a committee report on the case. Black served through the end of the term. [LOCAL_GA_POP_SPECIAL; LOCAL_GA_POP_CHALLENGE; LOCAL_GA_POP_BLACK]"
          ],
          "image": {
            "src": "/assets/party-history/georgia-tenth-district-special-election-1895.jpg",
            "width": 1275,
            "height": 2010,
            "sourceId": "LOCAL_GA_POP_SPECIAL",
            "alt": "The Tenth District entry lists Black’s resignation and the votes for Black and Watson in the 1895 special election.",
            "caption": "This was a separate election to fill the vacancy Black created by resigning. It was the third contest between the two candidates since 1892.",
            "credit": "Official Congressional Directory, 54th Congress · U.S. Government Publishing Office, GovInfo",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-georgia-two-alliances-in-a-single-year",
          "heading": "Two alliances in a single year",
          "paragraphs": [
            "In 1896 national Populists shared a presidential nominee with the Democrats, William Jennings Bryan, and picked Watson for vice president. At home, Georgia Populists turned to Prohibitionist Seaborn Wright to challenge Democratic governor William Atkinson. Both campaigns lost. Watson later headed the national People’s Party ticket in 1904 and 1908. [LOCAL_GA_POP_PARTY; LOCAL_GA_POP_LATER; LOCAL_GA_POP_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/tom-watson-georgia-review-1904.jpg",
            "width": 500,
            "height": 648,
            "sourceId": "LOCAL_GA_POP_PORTRAIT",
            "alt": "An oval portrait shows Thomas Watson in a dark suit and high white collar facing the camera.",
            "caption": "The magazine published Watson’s portrait during his 1904 presidential campaign, eight years after his nomination for vice president.",
            "credit": "Photographer unidentified · The American Monthly Review of Reviews, via Internet Archive and Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-georgia-an-attack-on-former-allies",
          "heading": "An attack on former allies",
          "paragraphs": [
            "Watson used his influence with former Populist voters to support Democrat Hoke Smith for governor in 1906. Smith pushed through a constitutional amendment that effectively disenfranchised Black voters. By his 1908 presidential campaign Watson openly advocated white supremacy. The people he sought to exclude included the very electorate his party had courted in the Tenth District. [LOCAL_GA_POP_LATER; LOCAL_GA_POP_PARTY; LOCAL_GA_POP_CARTOON]"
          ],
          "image": {
            "src": "/assets/party-history/bill-tom-and-eugene-bartholomew-1908.jpg",
            "width": 960,
            "height": 1130,
            "sourceId": "LOCAL_GA_POP_CARTOON",
            "alt": "Three cartoon handshakes pair Taft with Bryan, Hisgen with Watson and Chafin with Debs by their shared first names.",
            "caption": "Bartholomew paired the two Toms by first name. Hisgen was running for the Independence Party and Watson for the People’s Party.",
            "credit": "Charles Lewis Bartholomew · Minneapolis Journal, Hennepin County Library, via DPLA and Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_GA_POP_PARTY",
        "LOCAL_GA_POP_ENTRY",
        "LOCAL_GA_POP_HOUSE",
        "LOCAL_GA_POP_PRESS",
        "LOCAL_GA_POP_DOYLE",
        "LOCAL_GA_POP_TESTIMONY",
        "LOCAL_GA_POP_CASES",
        "LOCAL_GA_POP_SPECIAL",
        "LOCAL_GA_POP_BLACK",
        "LOCAL_GA_POP_CHALLENGE",
        "LOCAL_GA_POP_LATER",
        "LOCAL_GA_POP_PORTRAIT",
        "LOCAL_GA_POP_CARTOON"
      ],
      "relatedIds": [
        "aph-peoples-party-or-populist-party",
        "aph-peoples-party-of-texas",
        "aph-populist-republican-fusion-in-north-carolina"
      ],
      "timelineYear": 1896,
      "indexedPeriod": {
        "from": 1892,
        "to": 1908
      },
      "coverage": {
        "stateCodes": [
          "GA"
        ]
      }
    },
    {
      "id": "aph-peoples-party-of-texas",
      "title": "People’s Party of Texas",
      "aliases": [
        "Texas Populists",
        "Texas People’s Party",
        "Populist Party of Texas",
        "Thomas Lewis Nugent",
        "Thomas Nugent",
        "John Baptis Rayner",
        "J. B. Rayner",
        "Stump Ashby",
        "Southern Farmers’ Alliance",
        "Texas middle-of-the-road Populists"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "From the party’s formation in 1892 through the campaigns of the late 1890s",
      "scopeLabel": "Texas · Fort Worth, Calvert and statewide campaigns",
      "summary": "In two elections Thomas Nugent went from about a quarter of the Texas vote for governor to more than a third. The party that nominated him also gave Black organizer John Rayner a seat on the committee that wrote its platform.",
      "sections": [
        {
          "id": "aph-peoples-party-of-texas-who-would-lend-at-harvest",
          "heading": "Who would lend at harvest?",
          "paragraphs": [
            "Charles Macune of the Farmers’ Alliance proposed that growers borrow directly from the federal government against land or crops. With a loan against stored cotton, a farmer could wait for a better price instead of selling as soon as the harvest came in. Alliance members disagreed about how to win that change. Some wanted to press the Democrats. Others wanted their own candidates. [APH_AGR13; LOCAL_GA_POP_PARTY]",
            "In April 1892 dissident Texas Democrats joined the Populists. The new party nominated former judge Thomas Nugent for governor. Democrats split between incumbent James Hogg and challenger George Clark. Nugent finished third with 108,483 votes, about a quarter of the total. [APH_AGR13; LOCAL_TX_POP_NUGENT; LOCAL_TX_POP_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/thomas-nugent-texas-memorial-portrait.jpg",
            "width": 1194,
            "height": 1945,
            "sourceId": "LOCAL_TX_POP_PORTRAIT",
            "alt": "Portrait of Thomas Nugent in a dark coat with a white beard, followed by a handwritten inscription.",
            "caption": "Catharine Nugent placed this portrait before the title page of the collection of her husband’s speeches and letters.",
            "credit": "Portrait maker unidentified · Catharine Nugent, editor, Library of Congress copy via Internet Archive and Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-texas-who-wrote-the-platform",
          "heading": "Who wrote the platform?",
          "paragraphs": [
            "John Baptis Rayner, a teacher and preacher in Calvert, joined the party in 1892. Two years later delegates elected him to the state executive committee and the platform committee. He used the latter position to press the party to take stronger stands for Black Texans’ rights. He spent the next four years traveling the state to organize voters. [LOCAL_TX_POP_RAYNER]",
            "Committee seats offered influence inside the party. Voting still carried risks. Historian Donna Barnes describes intimidation of Black voters and reports that employees of the state penitentiary at Huntsville lost their jobs after refusing to pledge support for the Democrats. [APH_AGR13; LOCAL_TX_POP_RAYNER]"
          ]
        },
        {
          "id": "aph-peoples-party-of-texas-what-nugent-proposed-at-grandview",
          "heading": "What Nugent proposed at Grandview",
          "paragraphs": [
            "Nugent opened his second campaign for governor on August 24, 1894, by describing the conflict between organized capital and working people. He wanted government ownership of enough railroad lines to control rates. For labor disputes in Texas he proposed arbitration that a court could enforce, even if that required changing the state constitution. [LOCAL_TX_POP_OPENING; LOCAL_TX_POP_POLICY]",
            "That November Nugent drew 152,731 votes, about 36 percent. Democrat Charles Culberson won the governorship. The Populists won 22 seats in the Texas House and two in the state Senate. [LOCAL_TX_POP_NUGENT; APH_AGR13]"
          ],
          "image": {
            "src": "/assets/party-history/nugent-grandview-texas-campaign-speech-1894.jpg",
            "width": 1194,
            "height": 1945,
            "sourceId": "LOCAL_TX_POP_OPENING",
            "alt": "The opening page of the Grandview campaign speech gives its date and begins with a discussion of capital and labor.",
            "caption": "The published speech gives readers a chance to compare Nugent’s opening argument with the practical proposals on page 204.",
            "credit": "Thomas L. Nugent · edited by Catharine Nugent, Library of Congress copy via Internet Archive and Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-texas-a-banner-at-the-national-convention",
          "heading": "A banner at the national convention",
          "paragraphs": [
            "Nugent died in December 1895. The next summer Texas delegates carried a banner into the national convention at St. Louis urging a straight Populist ticket. The delegates who called themselves middle-of-the-roaders wanted to preserve their ability to run candidates independent of the Democrats. [LOCAL_TX_POP_NUGENT; LOCAL_TX_POP_BANNER; APH_AGR13]",
            "The convention chose Democrat William Jennings Bryan for president and Georgia Populist Tom Watson for vice president. Texas organizer Stump Ashby had helped fight for a separate vice-presidential nominee. That left supporters of Bryan facing a second choice between Watson and the Democratic nominee, Arthur Sewall. [APH_AGR13; LOCAL_GA_POP_PARTY]"
          ],
          "image": {
            "src": "/assets/party-history/texas-delegation-st-louis-journal-july-1896.jpg",
            "width": 1450,
            "height": 1852,
            "sourceId": "LOCAL_TX_POP_BANNER",
            "alt": "Newspaper coverage of the Populist convention in St. Louis includes a report on the Texas delegation’s banner.",
            "caption": "The reporter describes the Texans bringing their banner onto the convention floor during the struggle over the ticket.",
            "credit": "New York Journal · Library of Congress, Chronicling America",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "APH_AGR13",
        "LOCAL_GA_POP_PARTY",
        "LOCAL_TX_POP_NUGENT",
        "LOCAL_TX_POP_PORTRAIT",
        "LOCAL_TX_POP_RAYNER",
        "LOCAL_TX_POP_OPENING",
        "LOCAL_TX_POP_POLICY",
        "LOCAL_TX_POP_BANNER"
      ],
      "relatedIds": [
        "aph-peoples-party-or-populist-party",
        "aph-greenback-independent-and-greenback-labor-party",
        "aph-peoples-party-of-georgia"
      ],
      "timelineYear": 1896,
      "indexedPeriod": {
        "from": 1892,
        "to": 1898
      },
      "coverage": {
        "stateCodes": [
          "TX"
        ]
      }
    },
    {
      "id": "aph-liberal-republican-party-of-missouri",
      "title": "Liberal Republican Party of Missouri",
      "aliases": [
        "Missouri Liberal Republicans",
        "B. Gratz Brown",
        "Benjamin Gratz Brown",
        "Carl Schurz",
        "William Grosvenor",
        "Missouri governor election of 1870"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "The state split in 1870 and Brown’s administration, 1871–1873",
      "scopeLabel": "Missouri · State convention, St. Louis and the governorship",
      "summary": "Missouri Republicans split over voting rights after the Civil War. With Democratic support, the dissidents elected a governor two years before they challenged President Grant.",
      "sections": [
        {
          "id": "aph-liberal-republican-party-of-missouri-a-former-radical-changes-course",
          "heading": "A former Radical changes course",
          "paragraphs": [
            "In 1864 Missouri senator B. Gratz Brown had signed the call for a Radical Republican convention. By 1870 the former senator was running for governor against the state’s Radical Republican incumbent, Joseph Washington McClurg. The divide opened over how long the victors in the Civil War should keep former Confederates away from the polls. [LOCAL_MO_LR_BROWN; LOCAL_MO_LR_SITTING; LOCAL_MO_LR_MCCLURG]",
            "Missouri’s 1865 constitution required voters to swear to their wartime loyalty. In January 1870 the state ratified the Fifteenth Amendment, which barred governments from denying citizens the vote on grounds of race, color or previous servitude. Missouri voters still had a different question to settle under their own constitution. Should the wartime loyalty test survive? [LOCAL_MO_LR_OATH; LOCAL_MO_LR_AMENDMENT; LOCAL_MO_LR_COMMITTEE]"
          ],
          "image": {
            "src": "/assets/party-history/missouri-b-gratz-brown-brady-plate.jpg",
            "width": 2006,
            "height": 3000,
            "sourceId": "LOCAL_MO_LR_SITTING",
            "alt": "Four side views of a seated, bearded Brown facing right appear on a single photographic plate.",
            "caption": "Brown in the Civil War era, before his break with the Missouri Radicals. The surviving plate preserves four exposures from the sitting.",
            "credit": "Mathew Brady · U.S. National Archives, 527011 · Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-liberal-republican-party-of-missouri-what-a-convention-could-promise",
          "heading": "What a convention could promise",
          "paragraphs": [
            "Senator Carl Schurz wanted the Republican convention to recommend a yes vote on the amendments removing political disabilities. His opponents would endorse putting the question to the voters but leave each Republican free to choose. The difference was whether the party itself would tell voters that the time had come to restore those rights. [LOCAL_MO_LR_SPEECH; LOCAL_MO_LR_COMMITTEE; LOCAL_MO_LR_SCHURZ]",
            "Schurz and his allies left the convention and nominated Brown. In a Senate speech that December, Schurz argued that they had kept faith with Republican principles. The state committee’s campaign address accused him of trying to destroy the party. The two sides described the same choice to their readers in strikingly different terms. [LOCAL_MO_LR_SPEECH; LOCAL_MO_LR_COMMITTEE]"
          ],
          "image": {
            "src": "/assets/party-history/missouri-carl-schurz-brady-handy.jpg",
            "width": 960,
            "height": 1211,
            "sourceId": "LOCAL_MO_LR_SCHURZ",
            "alt": "Carl Schurz sits in a dark coat with a bow tie, a full beard and round spectacles.",
            "caption": "Schurz defended the walkout in the U.S. Senate. His published speech preserves the wording of the competing resolutions.",
            "credit": "Mathew Brady and Levin C. Handy, Brady-Handy Collection · Library of Congress, cwpbh.04020 · Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-liberal-republican-party-of-missouri-a-coalition-on-the-ballot",
          "heading": "A coalition on the ballot",
          "paragraphs": [
            "Brown, Schurz and William Grosvenor also called for lower tariffs and changes in how government jobs were filled. The Missouri State Archives points to an economic reason some Republicans wanted reconciliation. Rebuilding their businesses meant dealing with former Confederates. Democrats helped the Liberals defeat McClurg in November 1870. Voters also removed the oath. [LOCAL_MO_LR_BROWN; LOCAL_MO_LR_MCCLURG; LOCAL_MO_LR_OATH]",
            "The World Almanac counted 104,374 votes for Brown statewide. In the city of St. Louis its ward table gives him 13,885 votes to McClurg’s 3,978. To find the governor’s race, read the last pair of columns. The center columns also list a Brown, this time in the April 1871 mayoral contest. [LOCAL_MO_LR_RETURNS]"
          ],
          "image": {
            "src": "/assets/party-history/st-louis-governor-ward-returns-1870.jpg",
            "width": 1070,
            "height": 1430,
            "sourceId": "LOCAL_MO_LR_RETURNS",
            "alt": "The two rightmost columns list Brown as Liberal and McClurg as Radical in the November 1870 governor’s race by ward.",
            "caption": "The almanac printed three elections side by side. Only the last two columns concern the contest for governor.",
            "credit": "The World Almanac, p. 71, St. Louis table detail · Library of Congress",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-liberal-republican-party-of-missouri-from-jefferson-city-to-a-national-ticket",
          "heading": "From Jefferson City to a national ticket",
          "paragraphs": [
            "Brown took office in 1871. During his two-year term Missouri repealed its income and poll taxes and made railroad taxation uniform. Brown backed education for Black students and the admission of women to the University of Missouri. He also pressed for a civil service that could outlast changes of party. [LOCAL_MO_LR_BROWN; LOCAL_MO_LR_GOVERNOR]",
            "While still governor, Brown sought the Liberal Republican presidential nomination. In 1872 he ended up running for vice president alongside New York editor Horace Greeley. The Missouri alliance had unseated an incumbent governor. The national alliance failed to unseat Ulysses S. Grant. [LOCAL_MO_LR_GOVERNOR; LOCAL_MO_LR_PRINT; APH_AGR01; APH_AGR03]"
          ],
          "image": {
            "src": "/assets/party-history/greeley-brown-merinsky-lithograph-1872.jpg",
            "width": 640,
            "height": 485,
            "sourceId": "LOCAL_MO_LR_PRINT",
            "alt": "George Washington crowns the print. Abraham Lincoln appears between Greeley and Brown below scenes of factories and battle.",
            "caption": "In the national campaign print, the Missouri governor appears at lower right, across from his running mate Horace Greeley.",
            "credit": "Henry Brueckner, artist, and Svobodin Merinsky, lithographer · Library of Congress, cph.3a16347 · Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_MO_LR_BROWN",
        "LOCAL_MO_LR_SITTING",
        "LOCAL_MO_LR_MCCLURG",
        "LOCAL_MO_LR_OATH",
        "LOCAL_MO_LR_AMENDMENT",
        "LOCAL_MO_LR_COMMITTEE",
        "LOCAL_MO_LR_SPEECH",
        "LOCAL_MO_LR_SCHURZ",
        "LOCAL_MO_LR_RETURNS",
        "LOCAL_MO_LR_GOVERNOR",
        "LOCAL_MO_LR_PRINT",
        "APH_AGR01",
        "APH_AGR03"
      ],
      "relatedIds": [
        "aph-liberal-republican-party"
      ],
      "timelineYear": 1870,
      "indexedPeriod": {
        "from": 1870,
        "to": 1873
      },
      "coverage": {
        "stateCodes": [
          "MO"
        ]
      }
    },
    {
      "id": "aph-municipal-ownership-league-of-new-york-city",
      "title": "Municipal Ownership League of New York City",
      "aliases": [
        "New York Municipal Ownership League",
        "Municipal Ownership Party of New York",
        "William Randolph Hearst",
        "William R. Hearst",
        "New York mayoral election of 1905",
        "Clarence Shearn"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "The 1905 city campaign and the election dispute through 1908",
      "scopeLabel": "New York City · Mayor, local offices and the state Assembly",
      "summary": "Who should supply a household’s gas, ice and water? William Randolph Hearst took that question into a three-way race for mayor that led to years of litigation.",
      "sections": [
        {
          "id": "aph-municipal-ownership-league-of-new-york-city-off-course-in-williamsburg",
          "heading": "Off course in Williamsburg",
          "paragraphs": [
            "On October 13, 1905, William Randolph Hearst’s campaign team got lost in Williamsburg. The people trying to take charge of New York City had to ask a police officer for directions. Once the meetings began, the newspaper publisher and sitting congressman found a rhythm. He put questions to the crowd and let people call the answers back. [LOCAL_NY_MOL_CAMPAIGN; LOCAL_NY_MOL_PORTRAIT]",
            "Hearst had sought the Democratic presidential nomination the year before. In the city contest he built a separate organization around public ownership, drawing in labor leaders and reformers. His Municipal Ownership League faced Mayor George B. McClellan Jr., the Democrat backed by Tammany Hall, and Republican William M. Ivins. [LOCAL_NY_MOL_BALLOT; LOCAL_NY_MOL_CAMPAIGN]"
          ],
          "image": {
            "src": "/assets/party-history/william-randolph-hearst-new-york-plate-1922.jpg",
            "width": 1279,
            "height": 2010,
            "sourceId": "LOCAL_NY_MOL_PORTRAIT",
            "alt": "A formal portrait shows Hearst in a dark suit above a short biography listing his newspapers and electoral tickets.",
            "caption": "The biographical note under the portrait lists Hearst’s runs for mayor in 1905 and 1909 under different names on the ballot.",
            "credit": "Portrait maker unidentified · Roscoe C. E. Brown, Syracuse Press, vol. IV, plate facing p. 176 · Library of Congress",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-municipal-ownership-league-of-new-york-city-gas-ice-and-a-ride-to-work",
          "heading": "Gas, ice and a ride to work",
          "paragraphs": [
            "Several organizations spoke favorably of municipal ownership. A reporter covering the race in September pressed the practical question of how the city would acquire the existing gas and streetcar companies. Hearst argued that putting transportation, water, gas, electricity and even ice in public hands would deprive private suppliers of the means to buy political favors. [LOCAL_NY_MOL_OWNERSHIP; LOCAL_NY_MOL_CAMPAIGN; LOCAL_NY_MOL_MAP]"
          ],
          "image": {
            "src": "/assets/party-history/new-york-subway-souvenir-uptown-1904.jpg",
            "width": 960,
            "height": 519,
            "sourceId": "LOCAL_NY_MOL_MAP",
            "alt": "The subway route divides near 96th Street. One line continues along Broadway and another turns toward Lenox Avenue and Harlem.",
            "caption": "An uptown section of a subway souvenir map published a year before the election. Transportation was one of the services at the center of the ownership debate.",
            "credit": "Burroughs & Co., The New York Subway Souvenir · Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-municipal-ownership-league-of-new-york-city-one-endorsement-split-two-ways",
          "heading": "One endorsement split two ways",
          "paragraphs": [
            "The League had candidates beyond City Hall. It ran Clarence J. Shearn for New York County district attorney. Yet in a November 4 appeal to insurance policyholders and savings bank depositors, Thomas W. Lawson urged support for Hearst for mayor and for Shearn’s opponent, William Travers Jerome, for district attorney. A Hearst endorsement could leave the rest of the ticket behind. [LOCAL_NY_MOL_LAWSON; LOCAL_NY_MOL_BALLOT]",
            "Jerome won on his own ticket. In the state Assembly contests, Roscoe Brown’s history credits the League with four seats and records that Hearst also endorsed Republicans in some districts. Those contests gave the organization a legislative presence even as the mayoral count came under challenge. [LOCAL_NY_MOL_BALLOT]"
          ]
        },
        {
          "id": "aph-municipal-ownership-league-of-new-york-city-a-cartoon-and-a-tally-sheet",
          "heading": "A cartoon and a tally sheet",
          "paragraphs": [
            "After the November 7 vote, Hearst’s supporters reported intimidation at the polls and irregularities in the count. Tad Dorgan drew Tammany leader Charles F. Murphy in prison stripes for Hearst’s Evening Journal. The cartoon shows the accusation the paper wanted readers to remember. The League’s lawyers, meanwhile, asked for the original tally sheets so the canvassers could check the returns. [LOCAL_NY_MOL_CAMPAIGN; LOCAL_NY_MOL_CARTOON; LOCAL_NY_MOL_TALLY]"
          ],
          "image": {
            "src": "/assets/party-history/tad-dorgan-murphy-election-cartoon-1905.jpg",
            "width": 500,
            "height": 790,
            "sourceId": "LOCAL_NY_MOL_CARTOON",
            "alt": "A caricature of Tammany leader Charles Murphy shows him stooped forward in a striped prison suit.",
            "caption": "Dorgan’s drawing appeared three days after the vote. The prison uniform expressed the publisher’s charge against Murphy. It depicted no court judgment.",
            "credit": "Thomas Aloysius “Tad” Dorgan, New York Evening Journal · Reprinted in Current Literature, 1906 · Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-municipal-ownership-league-of-new-york-city-a-decision-three-years-later",
          "heading": "A decision three years later",
          "paragraphs": [
            "McClellan secured certification in December 1905. The state legislature subsequently passed a recount bill, which the Court of Appeals struck down. The attorney general brought a separate action asking by what right McClellan held office. In 1908 Justice Lambert directed the jury to find that McClellan had been lawfully elected. [LOCAL_NY_MOL_CAMPAIGN; LOCAL_NY_MOL_COURT; LOCAL_NY_MOL_VERDICT]",
            "While the contest was still being fought, Hearst had already taken the ownership issue into state politics. In 1906 the Independence League debated cooperation with Democrats at Carnegie Hall. That year both organizations nominated Hearst for governor. The same publisher who had fought Tammany for City Hall now ran with Democratic backing for a different office. [LOCAL_NY_MOL_LEAGUE; LOCAL_NY_MOL_PORTRAIT; APH_AGR26]"
          ],
          "image": {
            "src": "/assets/party-history/hearst-election-verdict-forest-grove-1908.jpg",
            "width": 605,
            "height": 523,
            "sourceId": "LOCAL_NY_MOL_VERDICT",
            "alt": "The headline “Hearst Is Defeated” reports that McClellan kept his majority after the count was challenged.",
            "caption": "The date matters. This Oregon headline reported the outcome of litigation over the 1905 vote, almost three years after election day.",
            "credit": "Washington County News, p. 3, headline detail · University of Oregon Libraries",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_NY_MOL_CAMPAIGN",
        "LOCAL_NY_MOL_PORTRAIT",
        "LOCAL_NY_MOL_BALLOT",
        "LOCAL_NY_MOL_OWNERSHIP",
        "LOCAL_NY_MOL_MAP",
        "LOCAL_NY_MOL_LAWSON",
        "LOCAL_NY_MOL_CARTOON",
        "LOCAL_NY_MOL_TALLY",
        "LOCAL_NY_MOL_COURT",
        "LOCAL_NY_MOL_VERDICT",
        "LOCAL_NY_MOL_LEAGUE",
        "APH_AGR26"
      ],
      "relatedIds": [
        "aph-independence-party-and-hearsts-independence-league",
        "aph-municipal-ownership-party-of-seattle"
      ],
      "timelineYear": 1905,
      "indexedPeriod": {
        "from": 1905,
        "to": 1908
      },
      "coverage": {
        "stateCodes": [
          "NY"
        ]
      }
    },
    {
      "id": "aph-progressive-party-of-california",
      "title": "Progressive Party of California",
      "aliases": [
        "California Progressive Party of 1912",
        "California Bull Moose Party",
        "Hiram Johnson",
        "Hiram W. Johnson",
        "California Progressives",
        "Lincoln-Roosevelt League"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "The Bull Moose organization of the 1910s, with a look back to the 1910 election",
      "scopeLabel": "California · Governor, party registration and U.S. Senate",
      "summary": "California elected Hiram Johnson governor twice under different party names. In 1914 he won even though the Progressives ranked third in voter registration.",
      "sections": [
        {
          "id": "aph-progressive-party-of-california-before-there-was-a-separate-ticket",
          "heading": "Before there was a separate ticket",
          "paragraphs": [
            "California’s official roster gives Hiram Johnson two consecutive entries as governor. The first, dated January 3, 1911, carries an R. The second, dated January 5, 1915, carries the abbreviation Prog. What changed between those two inaugurations? [LOCAL_CA_BM_ROSTER; LOCAL_CA_BM_BLUE]",
            "The Lincoln-Roosevelt League recruited Johnson in 1910 to challenge the Southern Pacific Railroad’s influence inside the Republican Party. Women who wanted the vote organized for him in several counties. The Republican platform promised action on suffrage, and in 1911 the legislature sent the question to the men then eligible to vote. They approved Proposition 4. Women could vote in Johnson’s next race for governor. [LOCAL_CA_BM_GOVERNOR; LOCAL_CA_BM_WOMEN]"
          ],
          "image": {
            "src": "/assets/party-history/hiram-johnson-california-blue-book-1911.jpg",
            "width": 836,
            "height": 1017,
            "sourceId": "LOCAL_CA_BM_BLUE",
            "alt": "An oval portrait of Hiram Johnson with his name printed beneath the frame in the 1911 state roster.",
            "caption": "The state published this portrait during Johnson’s first year in office, before he ran on a Progressive national ticket.",
            "credit": "State of California, California Blue Book or State Roster · Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-progressive-party-of-california-a-delegation-leaves-a-clue",
          "heading": "A delegation leaves a clue",
          "paragraphs": [
            "In a 1912 group photograph, California supporters of Theodore Roosevelt gathered around banners protesting the outcome of a fight inside the Republican Party. Johnson sits in front. By November the two men were running together for president and vice president on a separate Progressive ticket. They lost to Woodrow Wilson and Thomas Marshall. Johnson still had a state government to run. [LOCAL_CA_BM_DELEGATION; LOCAL_CA_BM_NATIONAL; APH_AGR30]",
            "The governor who had campaigned against railroad influence also helped write California’s 1913 Alien Land Law. Its restrictions on land purchases and long leases used eligibility for citizenship as a test. The law targeted Japanese immigrants. Johnson declined to veto it despite objections from the Wilson administration. [LOCAL_CA_BM_GOVERNOR]"
          ],
          "image": {
            "src": "/assets/party-history/california-for-roosevelt-moffett-1912.jpg",
            "width": 960,
            "height": 737,
            "sourceId": "LOCAL_CA_BM_DELEGATION",
            "alt": "California’s delegation stands and sits beneath three banners. One backs Roosevelt and another disputes who can fairly judge a claim to property.",
            "caption": "The center placard likens the dispute over delegates to asking a thief to decide who owns stolen property. The catalog places Johnson in the front row.",
            "credit": "Moffett Studio · University of California, Berkeley, record 41613 · Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-progressive-party-of-california-fewer-than-one-voter-in-five",
          "heading": "Fewer than one voter in five",
          "paragraphs": [
            "Johnson had no opponent for the Progressive nomination for governor in the August 1914 primary. In the registration table published by political scientist Arthur Holcombe, 184,675 of California’s 930,886 registered voters were Progressives. Republicans numbered 388,985 and Democrats 206,146. By enrollment the governor’s party stood third. [LOCAL_CA_BM_PRIMARY; LOCAL_CA_BM_ENROLLMENT]",
            "In November Johnson won another term. The registration figures tell us how many people had declared a party preference. A voter could still choose someone else’s candidate in the general election. The rolls alone cannot tell us which voters crossed party lines for Johnson. [LOCAL_CA_BM_ENROLLMENT; LOCAL_CA_BM_VICTORY; LOCAL_CA_BM_ROSTER]"
          ],
          "image": {
            "src": "/assets/party-history/california-party-enrollment-holcombe-1914.jpg",
            "width": 1080,
            "height": 542,
            "sourceId": "LOCAL_CA_BM_ENROLLMENT",
            "alt": "California’s middle column lists 184,675 Progressive registrants, behind both Republicans and Democrats, out of 930,886 total.",
            "caption": "Read down the middle column for California. Holcombe compared two states in 1914 with Oregon in 1912, so the columns cover different election calendars.",
            "credit": "Arthur N. Holcombe, State Government in the United States, p. 177, table detail · Macmillan",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-progressive-party-of-california-a-republican-primary-for-a-progressive-governor",
          "heading": "A Republican primary for a Progressive governor",
          "paragraphs": [
            "Johnson took his second oath as a Progressive in January 1915. The following year, seeking a seat in the U.S. Senate, he competed directly with Willis R. Booth for the Republican nomination. The Sunday Oregonian reported 161,403 Republican primary votes for Johnson and 146,339 for Booth. It counted Johnson’s Progressive votes separately. [LOCAL_CA_BM_OATH; LOCAL_CA_BM_ROSTER; LOCAL_CA_BM_BOOTH]",
            "Johnson entered the Senate as a Republican in March 1917. California’s primary guide lists the Bull Moose party through 1918. It gives separate entries to a Progressive party in the 1930s and the Independent Progressive party of the postwar years. The repeated name can make three different organizations look like one. [LOCAL_040; LOCAL_CA_BM_QUALIFY]"
          ],
          "image": {
            "src": "/assets/party-history/johnson-california-oath-mccurry-1915.jpg",
            "width": 960,
            "height": 1201,
            "sourceId": "LOCAL_CA_BM_OATH",
            "alt": "Johnson raises his hand at the desk in the legislative chamber beneath a framed portrait between the national and California flags.",
            "caption": "The inauguration for Johnson’s second term. The California roster records him as a Progressive on this date.",
            "credit": "McCurry · California State Library, 990013872940205115 · Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_CA_BM_ROSTER",
        "LOCAL_CA_BM_BLUE",
        "LOCAL_CA_BM_GOVERNOR",
        "LOCAL_CA_BM_WOMEN",
        "LOCAL_CA_BM_DELEGATION",
        "LOCAL_CA_BM_NATIONAL",
        "APH_AGR30",
        "LOCAL_CA_BM_PRIMARY",
        "LOCAL_CA_BM_ENROLLMENT",
        "LOCAL_CA_BM_VICTORY",
        "LOCAL_CA_BM_OATH",
        "LOCAL_CA_BM_BOOTH",
        "LOCAL_040",
        "LOCAL_CA_BM_QUALIFY"
      ],
      "relatedIds": [
        "aph-progressive-party-of-1912-or-bull-moose-party"
      ],
      "timelineYear": 1914,
      "indexedPeriod": {
        "from": 1910,
        "to": 1918
      },
      "coverage": {
        "stateCodes": [
          "CA"
        ]
      }
    },
    {
      "id": "aph-womens-ticket-of-umatilla",
      "title": "Women’s Ticket of Umatilla",
      "aliases": [
        "Umatilla women’s ticket",
        "Umatilla petticoat revolution",
        "Laura Starcher",
        "Laura Stockton Starcher",
        "Stella Paulu",
        "Umatilla municipal election of 1916"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "The December 1916 election and the councils that followed through 1920",
      "scopeLabel": "Umatilla, Oregon · City offices",
      "summary": "Umatilla voters could write a name beside each office. In 1916 seven women used that opening to win every seat up for election, including the mayor’s chair.",
      "sections": [
        {
          "id": "aph-womens-ticket-of-umatilla-seven-names-to-write-in",
          "heading": "Seven names to write in",
          "paragraphs": [
            "Mayor E. E. Starcher learned very late that he had an opponent for reelection. She was his wife, Laura Starcher. In Umatilla, candidates could stand without filing a public declaration. Voters wrote their choices on a secret ballot. Neighbors dissatisfied with cuts in city services could agree on a whole slate before the incumbent heard about the campaign. [LOCAL_OR_UM_HISTORY; LOCAL_OR_UM_MARGIN]",
            "On December 5, 1916, the women won every office at stake. Gladys Spinning, Anna Means, Florence Brownell and Stella Paulu gave the new mayor a majority on the six-member council. Bertha Cherry won the recorder’s office and Lola Merrick the treasury. Two men still had time left on their council terms. The women’s ticket was a local arrangement for this election. [LOCAL_OR_UM_RESULT; LOCAL_OR_UM_OATH; LOCAL_OR_UM_MESSAGE; LOCAL_OR_UM_HISTORY]"
          ],
          "image": {
            "src": "/assets/party-history/umatilla-six-officials-december-1916.jpg",
            "width": 1210,
            "height": 1192,
            "sourceId": "LOCAL_OR_UM_PORTRAITS",
            "alt": "Laura Starcher in a wide-brimmed hat surrounded by portraits of Paulu, Means, Merrick, Spinning and Cherry.",
            "caption": "The Sunday Oregonian pictured six of the seven winners. Florence Brownell, the fourth woman elected to the council, is missing from this arrangement.",
            "credit": "Photographers unidentified · Sunday Oregonian, p. 10, detail · University of Oregon Libraries",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-womens-ticket-of-umatilla-how-the-story-traveled",
          "heading": "How the story traveled",
          "paragraphs": [
            "After interviewing Montana’s newly elected congresswoman, Jeannette Rankin, a representative of a picture service came to Umatilla. Leslie’s Weekly wanted pictures of the other winners too. Readers of the Sunday Oregonian had already seen one version of the story in pictures, with the mayor at the center and five colleagues around her. [LOCAL_OR_UM_PORTRAITS; LOCAL_OR_UM_PRESS]",
            "Accounts agree on the winner but give different figures. The Morning Oregonian reported a margin of 28 votes with 174 ballots cast, figures the city repeats. The Oregon Historical Society gives the mayoral vote as 26 to 8. Those margins cannot both be right. The total number of ballots alone cannot tell us how many people marked the mayor’s race. [LOCAL_OR_UM_MARGIN; LOCAL_OR_UM_CITY; LOCAL_OR_UM_HISTORY]"
          ]
        },
        {
          "id": "aph-womens-ticket-of-umatilla-the-cost-of-a-town-marshal",
          "heading": "The cost of a town marshal",
          "paragraphs": [
            "In January 1917 a crowd filled city hall for the transfer of power. The mayor had considered whether a woman could serve as marshal. Once in office she declined to hire anyone for the job. A deputy sheriff was already on the streets, she reasoned, and the town could save the salary. She asked the council to take up street lighting. [LOCAL_OR_UM_PORTRAITS; LOCAL_OR_UM_OATH; LOCAL_OR_UM_MESSAGE]"
          ],
          "image": {
            "src": "/assets/party-history/umatilla-bertha-cherry-starcher-message-1917.jpg",
            "width": 860,
            "height": 891,
            "sourceId": "LOCAL_OR_UM_MESSAGE",
            "alt": "Two columns headed “Umatilla Women Now in Complete Control” report the first meeting and quote Starcher defending her council’s competence.",
            "caption": "The report puts a limit on its own headline. Two male councilors remained in office alongside the four newly elected women.",
            "credit": "The Hermiston Herald, p. 1, article detail · University of Oregon Libraries",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-womens-ticket-of-umatilla-the-work-outlasted-the-mayor",
          "heading": "The work outlasted the mayor",
          "paragraphs": [
            "Starcher resigned after eight months for health reasons. The council appointed Helen T. Duncan, and in 1918 voters elected Stella Paulu mayor. Across these administrations Umatilla gained a library and monthly garbage collection. During the 1918 smallpox outbreak the council appointed a health officer. [LOCAL_OR_UM_SUCCESSOR; LOCAL_OR_UM_CITY; LOCAL_OR_UM_HISTORY]",
            "When the remaining members of the original group stood down, no new slate of women came forward. The 1920 election returned an all-male government. The library the women helped establish gave residents a lasting reminder of what a single write-in campaign had set in motion. [LOCAL_OR_UM_HISTORY; LOCAL_OR_UM_CITY]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_OR_UM_HISTORY",
        "LOCAL_OR_UM_MARGIN",
        "LOCAL_OR_UM_RESULT",
        "LOCAL_OR_UM_OATH",
        "LOCAL_OR_UM_MESSAGE",
        "LOCAL_OR_UM_PORTRAITS",
        "LOCAL_OR_UM_PRESS",
        "LOCAL_OR_UM_CITY",
        "LOCAL_OR_UM_SUCCESSOR"
      ],
      "relatedIds": [
        "aph-national-woman-s-party",
        "aph-womens-ticket-of-jackson"
      ],
      "timelineYear": 1916,
      "indexedPeriod": {
        "from": 1916,
        "to": 1920
      },
      "coverage": {
        "stateCodes": [
          "OR"
        ]
      }
    },
    {
      "id": "aph-womens-ticket-of-jackson",
      "title": "Women’s Ticket of Jackson",
      "aliases": [
        "Jackson women’s ticket",
        "Jackson petticoat rulers",
        "Jackson Hole municipal election",
        "Grace Miller",
        "Rose Crabtree",
        "Pearl Williams",
        "Mae Deloney",
        "Genevieve Van Vleck",
        "Faustina Haight"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "From the May 1920 election through the change of mayors in 1922",
      "scopeLabel": "Jackson, Wyoming · Mayor and town council",
      "summary": "A slate of five women won the mayor’s office and every council seat in Jackson. Collecting back taxes gave them money to drain the streets and light the square.",
      "sections": [
        {
          "id": "aph-womens-ticket-of-jackson-the-price-of-a-passable-street",
          "heading": "The price of a passable street",
          "paragraphs": [
            "In Jackson, a wagon had to negotiate loose stones and ruts full of water. Cattle wandered into the town square. The women who agreed to run together in 1920 wanted ditches along the roads, a way to keep animals out of the square and a better road to the cemetery. For money to do the work they looked first to residents who owed the town back taxes. [LOCAL_WY_JH_RETURNS; LOCAL_WY_JH_MINUTES]",
            "Wyoming’s legislature had voted in January to ratify the federal suffrage amendment. National ratification was still pending when Jackson went to the polls on May 11. Local women were already able to run as a ticket for mayor and all four places on the council. [LOCAL_WY_JH_VOTE; LOCAL_WY_JH_GROUP; LOCAL_WY_JH_CENTENNIAL]"
          ],
          "image": {
            "src": "/assets/party-history/jackson-wyoming-officers-underwood-1920.jpg",
            "width": 1130,
            "height": 736,
            "sourceId": "LOCAL_WY_JH_GROUP",
            "alt": "Five women wearing brimmed hats and coats stand shoulder to shoulder in the newspaper portrait of Jackson’s mayor and council.",
            "caption": "Mayor Grace Miller and council members Mae Deloney, Rose Crabtree, Faustina Haight and Genevieve Van Vleck appeared together in the Sunday Oregonian a month after the vote.",
            "credit": "Underwood & Underwood · Sunday Oregonian, p. 4, photograph detail · University of Oregon Libraries",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-womens-ticket-of-jackson-two-contests-for-four-seats",
          "heading": "Two contests for four seats",
          "paragraphs": [
            "The mayoral tally was 56 for Grace Miller and 28 for Fred Lovejoy. The council results tell a more complicated story. For two-year terms, Rose Crabtree polled 50 and Mae Deloney 49. William Mercill received 34 and Henry Crabtree, Rose’s husband, 31. Rose and Henry competed in a field of four for two seats. [LOCAL_WY_JH_RETURNS; LOCAL_WY_JH_RACE; LOCAL_WY_JH_TICKETS; LOCAL_WY_JH_CENTENNIAL]",
            "In the separate contest for one-year terms, Genevieve Van Vleck received 53 votes and Faustina Haight 51. Their opponents received 31 and 28. Dividing the council into terms meant that two of the winners would soon have to face the voters again. The museum records that both won reelection, as did Miller. [LOCAL_WY_JH_RETURNS; LOCAL_WY_JH_TICKETS]"
          ],
          "image": {
            "src": "/assets/party-history/jackson-wyoming-caucus-columns-1920.jpg",
            "width": 1190,
            "height": 1036,
            "sourceId": "LOCAL_WY_JH_TICKETS",
            "alt": "Three newspaper columns contrast Jackson’s reputation as an outlaw town with its election and list candidates by length of term.",
            "caption": "The reporter described a women’s slate and a men’s slate chosen for one municipal election. The museum’s returns give the votes office by office.",
            "credit": "Sunday Oregonian, magazine section, p. 2, article detail · University of Oregon Libraries",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-womens-ticket-of-jackson-a-marshal-with-her-own-horse",
          "heading": "A marshal with her own horse",
          "paragraphs": [
            "Election day settled five jobs. The new administration filled four more by appointment. Marta Winger became clerk, Viola Lunbeck treasurer and Edna Huff health officer. Pearl Williams, a 22-year-old drugstore clerk who had a horse of her own, became marshal. [LOCAL_WY_JH_MARSHAL; LOCAL_WY_JH_RETURNS; LOCAL_WY_JH_CENTENNIAL]",
            "Newspapers reached for stories about bandits. Williams had a different sort of job. Getting livestock out of the town center and dealing with manure and refuse in the streets gave the marshal a direct part in carrying out the ticket’s campaign promises. [LOCAL_WY_JH_TICKETS; LOCAL_WY_JH_MARSHAL; LOCAL_WY_JH_CENTENNIAL]"
          ]
        },
        {
          "id": "aph-womens-ticket-of-jackson-what-the-tax-money-bought",
          "heading": "What the tax money bought",
          "paragraphs": [
            "The museum’s centennial account reports that collections raised the balance in the town treasury from $200 to $2,000. Within six months the town acquired land for Aspen Hill Cemetery, began grading streets and contracted for lighting. Dropping litter in town became a misdemeanor. [LOCAL_WY_JH_CENTENNIAL; LOCAL_WY_JH_MINUTES; LOCAL_WY_JH_SQUARE]",
            "The five women did not leave public life together. When Charles Huff succeeded Miller as mayor, Van Vleck and Haight continued on the council and Miller took over the treasury. The slate had given Jackson a group of experienced officeholders who could serve under the next mayor. [LOCAL_WY_JH_CENTENNIAL; LOCAL_WY_JH_RETURNS]"
          ],
          "image": {
            "src": "/assets/party-history/jackson-town-square-sanborn-y1322.jpg",
            "width": 960,
            "height": 631,
            "sourceId": "LOCAL_WY_JH_SQUARE",
            "alt": "A rail fence borders a grassy town square with young trees, storefronts across the street and hills behind them.",
            "caption": "Jackson’s square decades after the campaign. The postcard locates the public green where the candidates had promised to control wandering livestock.",
            "credit": "Harold Sanborn, postcard Y-1322 · Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_WY_JH_RETURNS",
        "LOCAL_WY_JH_MINUTES",
        "LOCAL_WY_JH_VOTE",
        "LOCAL_WY_JH_GROUP",
        "LOCAL_WY_JH_CENTENNIAL",
        "LOCAL_WY_JH_RACE",
        "LOCAL_WY_JH_TICKETS",
        "LOCAL_WY_JH_MARSHAL",
        "LOCAL_WY_JH_SQUARE"
      ],
      "relatedIds": [
        "aph-equal-rights-and-national-equal-rights-presidential-tickets",
        "aph-womens-ticket-of-umatilla"
      ],
      "timelineYear": 1920,
      "indexedPeriod": {
        "from": 1920,
        "to": 1922
      },
      "coverage": {
        "stateCodes": [
          "WY"
        ]
      }
    },
    {
      "id": "aph-greenback-party-of-maine",
      "title": "Greenback Party of Maine",
      "aliases": [
        "Maine Greenbackers",
        "Maine National Greenback Party",
        "Greenback Labor Reformer",
        "Solon Chase",
        "Almon Gage",
        "Joseph L. Smith",
        "George W. Ladd",
        "Thompson H. Murch",
        "Harris M. Plaisted",
        "Maine Fusionists"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "1875–1882 · currency campaigns and fusion",
      "scopeLabel": "Maine · Turner, Bangor, Rockland and Augusta",
      "summary": "Maine Greenbackers overtook the Democrats in the 1878 race for governor. Two years later the parties chose one candidate, and Maine voters changed the rule for winning the office.",
      "sections": [
        {
          "id": "aph-greenback-party-of-maine-how-third-place-won-the-governorship",
          "heading": "How third place won the governorship",
          "paragraphs": [
            "In 1878 Joseph L. Smith, Maine’s Greenback candidate for governor, drew 41,371 votes. Republican Selden Connor led with 56,554. Democrat Alonzo Garcelon trailed both with 28,208, yet it was Garcelon who took the oath in January. Maine required a majority. With no candidate above half, the legislature got to choose. [LOCAL_ME_GB_VOTE; LOCAL_ME_GB_GOV; LOCAL_ME_GB_RULE; LOCAL_ME_GB_PORTRAIT]",
            "Three years earlier, Solon Chase of Turner had asked Maine Democrats to back a policy of keeping paper money in circulation. When the convention refused, Chase started a newspaper. In 1876 the new party’s Almon Gage polled just 520 votes for governor. By the time Garcelon took office the state register counted 57 Greenbacks among 151 representatives and ten among 31 senators. Fourteen of the House members came from Penobscot County alone. [LOCAL_ME_GB_VOTE; APH_AGR04; LOCAL_ME_GB_SEATS]"
          ],
          "image": {
            "src": "/assets/party-history/maine-greenback-garcelon.jpg",
            "width": 970,
            "height": 1478,
            "sourceId": "LOCAL_ME_GB_PORTRAIT",
            "alt": "Sepia portrait of Alonzo Garcelon in a high white collar and dark bow tie.",
            "caption": "Alonzo Garcelon, pictured later in life. The legislature selected him after he finished third in the 1878 popular vote.",
            "credit": "Maker unidentified · Wikimedia Commons, AlonzoGarcelon.jpg",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-greenback-party-of-maine-a-grocer-and-a-stonecutter-in-congress",
          "heading": "A grocer and a stonecutter in Congress",
          "paragraphs": [
            "Look at the two Maine districts next to each other in the congressional directory. George W. Ladd of Bangor dealt in lumber and wholesale groceries. Thompson H. Murch of Rockland had spent eighteen years cutting stone and had taken up editing the Granite Cutters’ International Journal. Both entered the U.S. House in 1879 and served two terms. [LOCAL_ME_GB_HOUSE; LOCAL_ME_GB_LADD; LOCAL_ME_GB_MURCH]",
            "The directory calls Ladd a “Greenback Democrat” and lists a single Republican opponent. It calls Murch a “Greenback Labor Reformer” and lists both a Republican and a Democrat against him. The same movement could share a candidate with Democrats in one district and face them at the polls in the next. [LOCAL_ME_GB_HOUSE]"
          ],
          "image": {
            "src": "/assets/party-history/maine-greenback-ladd-murch-directory.jpg",
            "width": 1319,
            "height": 2010,
            "sourceId": "LOCAL_ME_GB_HOUSE",
            "alt": "Printed directory page with George Ladd’s Fourth District entry directly above Thompson Murch’s Fifth District entry.",
            "caption": "The Maine list ends with two Greenback victories. Ladd received 12,921 votes in the Fourth District and Murch 11,353 in the Fifth.",
            "credit": "U.S. Congress · Official Congressional Directory, 46th Congress, GovInfo",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-greenback-party-of-maine-who-would-sit-in-augusta",
          "heading": "Who would sit in Augusta?",
          "paragraphs": [
            "In 1879 Smith and Garcelon again ran separately for governor. For many other offices their parties agreed on a single nominee, a practice called fusion. Once again no one won a majority for governor. A dispute over which legislators had been elected now threatened to decide who would choose the governor. [LOCAL_ME_GB_VOTE]",
            "Garcelon called former governor Joshua Chamberlain to the State House. Writing to his wife Fanny on January 15, Chamberlain described people threatening to throw him out a window while others begged him to summon the militia. The legislature ultimately chose Republican Daniel F. Davis. [LOCAL_ME_GB_GUARD; LOCAL_ME_GB_LETTER; LOCAL_ME_GB_VOTE; LOCAL_ME_GB_DOME]"
          ],
          "image": {
            "src": "/assets/party-history/maine-greenback-bailey-state-house.jpg",
            "width": 960,
            "height": 492,
            "sourceId": "LOCAL_ME_GB_DOME",
            "alt": "Two side-by-side views of Maine’s columned State House in Augusta behind bare trees.",
            "caption": "Henry Bailey’s stereograph shows the State House where Chamberlain kept watch. The photograph does not record the confrontation.",
            "credit": "Henry Bailey · New York Public Library, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-greenback-party-of-maine-two-conventions-and-a-new-way-to-win",
          "heading": "Two conventions and a new way to win",
          "paragraphs": [
            "On June 1, 1880, Democrats and Greenbackers held separate conventions in Bangor. Both chose Harris M. Plaisted. On September 13 voters also approved a constitutional change by 57,015 to 35,402. It took effect for that very election. A candidate could now win with a plurality, meaning more votes than any rival. [LOCAL_ME_GB_VOTE; LOCAL_ME_GB_RULE; LOCAL_ME_GB_REFERENDUM; LOCAL_ME_GB_PLAISTED]",
            "The register prints 73,713 votes for Harris M. Plaisted and 73,544 for Davis, with 57 more on a separate line under “Harrison M. Plaisted.” Plaisted took office in January 1881. In 1882 the page tells a different story. Plaisted ran on the Fusion line, Chase drew 1,324 votes as a Greenback and Republican Frederick Robie beat both. [LOCAL_ME_GB_FUSION; DIR_019A]"
          ],
          "image": {
            "src": "/assets/party-history/maine-greenback-plaisted-glass-plate.jpg",
            "width": 960,
            "height": 1194,
            "sourceId": "LOCAL_ME_GB_PLAISTED",
            "alt": "Bearded Harris Plaisted seated in a double-breasted military uniform, with the edges of the glass plate visible.",
            "caption": "Harris Plaisted during the Civil War. In 1880 two separate party conventions nominated him for the same office.",
            "credit": "Photographer unidentified · Library of Congress, Civil War Glass Negatives, cwpbh.03246, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_ME_GB_VOTE",
        "LOCAL_ME_GB_GOV",
        "LOCAL_ME_GB_RULE",
        "LOCAL_ME_GB_PORTRAIT",
        "APH_AGR04",
        "LOCAL_ME_GB_SEATS",
        "LOCAL_ME_GB_HOUSE",
        "LOCAL_ME_GB_LADD",
        "LOCAL_ME_GB_MURCH",
        "LOCAL_ME_GB_GUARD",
        "LOCAL_ME_GB_LETTER",
        "LOCAL_ME_GB_DOME",
        "LOCAL_ME_GB_REFERENDUM",
        "LOCAL_ME_GB_PLAISTED",
        "LOCAL_ME_GB_FUSION",
        "DIR_019A"
      ],
      "relatedIds": [
        "aph-greenback-independent-and-greenback-labor-party",
        "aph-greenback-party-of-iowa"
      ],
      "timelineYear": 1878,
      "indexedPeriod": {
        "from": 1875,
        "to": 1882
      },
      "coverage": {
        "stateCodes": [
          "ME"
        ]
      }
    },
    {
      "id": "aph-greenback-party-of-iowa",
      "title": "Greenback Party of Iowa",
      "aliases": [
        "Iowa Greenbackers",
        "National Greenback Party of Iowa",
        "Iowa Greenback Labor Party",
        "James B. Weaver",
        "Edward Hooker Gillette",
        "D. P. Stubbs"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "1876–1887 · organizing and joint nominations",
      "scopeLabel": "Iowa · Des Moines, Bloomfield and the Sixth and Seventh districts",
      "summary": "Iowa Greenbackers and Democrats lost every statewide race in 1878 but sent an editor and a Civil War veteran to Congress. Iowa’s farm and labor organizers kept trying different ways to put candidates on the same ticket.",
      "sections": [
        {
          "id": "aph-greenback-party-of-iowa-a-bargain-made-after-the-conventions",
          "heading": "A bargain made after the conventions",
          "paragraphs": [
            "Iowa had a Greenback organization by 1876. The following summer its delegates met in Des Moines and put D. P. Stubbs up for governor. Democrats chose their own candidate, even though they too wanted federal paper money in place of notes issued by national banks. The two parties had room to bargain. [APH_AGR07; LOCAL_IA_GB_STUBBS; APH_AGR04]",
            "In 1878 the bargaining came after both parties had chosen candidates. Greenbackers met on April 10 in Des Moines and Democrats on June 7 in Cedar Rapids. Their leaders then worked out a single slate, including E. M. Farnsworth for secretary of state and Joseph Eiboeck for auditor. Republicans won every state office on the ticket. Two Greenback members in the state House that year give a sense of how small the party was at the capitol. [LOCAL_IA_GB_PACT; LOCAL_IA_GB_RESULT; LOCAL_IA_GB_SEATS]"
          ],
          "image": {
            "src": "/assets/party-history/iowa-greenback-general-assembly.jpg",
            "width": 1450,
            "height": 1875,
            "sourceId": "LOCAL_IA_GB_SEATS",
            "alt": "Legislative table with two Greenback representatives under 1878 and two National senators and four National representatives under 1880.",
            "caption": "The Iowa table changes the label from Greenback to National. The figures here count state legislators, a separate election from the contest for Congress.",
            "credit": "Iowa Legislature · Party affiliations of legislators, p. 5",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-greenback-party-of-iowa-the-two-districts-that-broke-ranks",
          "heading": "The two districts that broke ranks",
          "paragraphs": [
            "Voters gave Republicans seven of Iowa’s nine U.S. House seats. In the Sixth District, James B. Weaver of Bloomfield, a lawyer and Union veteran, defeated E. S. Sampson by 16,366 votes to 14,308. The congressional directory calls Weaver a National Greenback. Iowa historian Benjamin Gue also records the Democratic backing that helped elect him. [LOCAL_IA_GB_RESULT; LOCAL_IA_GB_HOUSE; LOCAL_IA_GB_WEAVER; LOCAL_IA_GB_LIKENESS]",
            "In the Seventh, Edward Hooker Gillette beat H. J. B. Cummings by 921 votes. Gillette had farmed, worked in manufacturing and edited the Iowa Tribune. In 1876 he had gone to Indianapolis to help nominate Peter Cooper for president. Two years later he could claim the nominations of two parties in his own district. [LOCAL_IA_GB_HOUSE; LOCAL_IA_GB_GILLETTE]"
          ],
          "image": {
            "src": "/assets/party-history/iowa-greenback-gue-weaver.jpg",
            "width": 519,
            "height": 647,
            "sourceId": "LOCAL_IA_GB_LIKENESS",
            "alt": "Portrait of James B. Weaver with a long mustache and bow tie, looking toward the left.",
            "caption": "Gue included this portrait of Weaver in his state history. In volume III he identified both of Iowa’s 1878 congressional victories as fusion campaigns.",
            "credit": "Artist unidentified · Benjamin F. Gue, History of Iowa, vol. II, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-greenback-party-of-iowa-who-paid-the-freight",
          "heading": "Who paid the freight?",
          "paragraphs": [
            "The May 1879 Greenback convention offers a farmer’s view of the currency question. Delegates wanted unlimited silver coinage. They also wanted mortgage holders to share the land tax, smaller penalties for overdue taxes and lower, more uniform freight charges. Each proposal touched a different bill a farm household might have to pay. [LOCAL_IA_GB_RESULT]",
            "To see how an opponent drew the issue, look at Thomas Nast’s cartoon in Harper’s Weekly. In April 1880 he turned Weaver into a long-eared acrobat tangled in a resolution that, in Nast’s telling, would ruin American credit. That summer the national Greenback convention in Chicago chose Weaver for president. He lost, and Gillette lost his own bid to stay in Congress. [LOCAL_IA_GB_NAST; LOCAL_IA_GB_WEAVER; LOCAL_IA_GB_GILLETTE]"
          ],
          "image": {
            "src": "/assets/party-history/iowa-greenback-nast-weaver.jpg",
            "width": 500,
            "height": 517,
            "sourceId": "LOCAL_IA_GB_NAST",
            "alt": "A donkey-headed figure kicks up one leg in a chamber, a long resolution about ruining the nation’s credit looped around its neck.",
            "caption": "Thomas Nast mocks Weaver’s financial politics in Harper’s Weekly. The charge about national credit is the cartoonist’s judgment.",
            "credit": "Thomas Nast · Harper’s Weekly, April 24, 1880, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-greenback-party-of-iowa-two-nominations-for-one-seat",
          "heading": "Two nominations for one seat",
          "paragraphs": [
            "Weaver lost a House race in 1882, won in 1884 and held the seat in 1886. That last contest was close. The congressional directory lists 16,593 votes for Weaver and 16,027 for Republican Donnell. It credits both the Democratic and Greenback Labor parties with nominating Weaver. [LOCAL_IA_GB_WEAVER; LOCAL_IA_GB_RETURN]",
            "Other Greenbackers took leadership roles in the Knights of Labor. In 1887 members of both groups rallied to Iowa’s new Union Labor party. Weaver eventually campaigned for president again, this time as the 1892 Populist nominee. Those paths help explain why an organizer can disappear from a Greenback list and turn up at the next election under another name. [APH_AGR07; LOCAL_IA_GB_WEAVER]"
          ],
          "image": {
            "src": "/assets/party-history/iowa-greenback-weaver-double-nomination.jpg",
            "width": 1275,
            "height": 2010,
            "sourceId": "LOCAL_IA_GB_RETURN",
            "alt": "Iowa directory page with J. B. Weaver’s Sixth District biography between the Fifth and Seventh district entries.",
            "caption": "The closing lines of Weaver’s entry credit two parties for his narrow 1886 victory.",
            "credit": "U.S. Congress · Official Congressional Directory, 50th Congress, GovInfo",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "APH_AGR07",
        "LOCAL_IA_GB_STUBBS",
        "APH_AGR04",
        "LOCAL_IA_GB_PACT",
        "LOCAL_IA_GB_RESULT",
        "LOCAL_IA_GB_SEATS",
        "LOCAL_IA_GB_HOUSE",
        "LOCAL_IA_GB_WEAVER",
        "LOCAL_IA_GB_LIKENESS",
        "LOCAL_IA_GB_GILLETTE",
        "LOCAL_IA_GB_NAST",
        "LOCAL_IA_GB_RETURN"
      ],
      "relatedIds": [
        "aph-peoples-party-or-populist-party",
        "aph-greenback-independent-and-greenback-labor-party",
        "aph-greenback-party-of-maine",
        "aph-greenback-party-of-texas",
        "aph-union-labor-party"
      ],
      "timelineYear": 1878,
      "indexedPeriod": {
        "from": 1876,
        "to": 1887
      },
      "coverage": {
        "stateCodes": [
          "IA"
        ]
      }
    },
    {
      "id": "aph-greenback-party-of-texas",
      "title": "Greenback Party of Texas",
      "aliases": [
        "Independent Greenback Party of Texas",
        "Texas Greenback Labor Party",
        "Texas Greenbackers",
        "William Harrison Hamman",
        "Barzillai J. Chambers",
        "George Washington Jones",
        "R. J. Evans"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "1876–1884 · clubs and state conventions",
      "scopeLabel": "Texas · Austin, Waco, Cleburne and Corsicana",
      "summary": "Texas Greenback clubs wanted Washington to issue the nation’s money and Texas to save public land for settlers and schools. They elected legislators, put a Cleburne organizer on a presidential ticket and eventually backed independents.",
      "sections": [
        {
          "id": "aph-greenback-party-of-texas-what-a-dollar-should-buy",
          "heading": "What a dollar should buy",
          "paragraphs": [
            "At Austin on March 12, 1878, delegates from Texas Greenback clubs declared their independence from the established parties. They wanted the federal government to issue money directly and every creditor to accept a paper dollar at the same value as a gold dollar. For a borrower that would make the same money usable for any debt. [LOCAL_TX_GB_AUSTIN; APH_AGR05]",
            "At Waco that August the party claimed 482 clubs across Texas, including 70 organized for Black voters. Its platform asked who should get the state’s remaining public land. Instead of granting more to railroads and other corporations, delegates wanted to reserve it for settlers and to build up the public school fund. [LOCAL_TX_GB_WACO; LOCAL_TX_GB_LAND]"
          ],
          "image": {
            "src": "/assets/party-history/texas-greenback-waco-convention.jpg",
            "width": 1207,
            "height": 2010,
            "sourceId": "LOCAL_TX_GB_WACO",
            "alt": "Printed Waco convention report with the number of clubs above lists of officers and nominees.",
            "caption": "The Waco report records a claim of 482 clubs. That figure counts organizations, not delegates in attendance.",
            "credit": "Ernest William Winkler, editor · University of Texas Bulletin 53, p. 187, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-greenback-party-of-texas-a-governors-race-and-a-grimes-county-seat",
          "heading": "A governor’s race and a Grimes County seat",
          "paragraphs": [
            "William Harrison Hamman, a Calvert lawyer who had been a Democrat, led the ticket. He finished second to Oran Roberts with about 58,000 votes in 1878. The Greenbackers won twelve legislative seats. Two years later Hamman placed third and the party returned only four representatives. [LOCAL_TX_GB_WACO; LOCAL_TX_GB_HAMMAN; APH_AGR05]",
            "R. J. Evans of Grimes County was one of those four. Elected as a Republican in 1878, he won again as a Greenbacker in 1880. In 1882 he returned to the Republican ticket and lost. At that year’s Republican state convention he pressed the state to establish a university for Black Texans. [LOCAL_TX_GB_EVANS; APH_AGR05]"
          ]
        },
        {
          "id": "aph-greenback-party-of-texas-three-accounts-of-george-jones",
          "heading": "Three accounts of George Jones",
          "paragraphs": [
            "A reader looking for Greenback victories in the congressional directory could easily miss the Fifth District. George Washington Jones of Bastrop beat John Hancock by 21,101 votes to 19,621 in 1878. The directory calls both men Democrats. [LOCAL_TX_GB_DISTRICT]",
            "The House historian files Jones under Greenback for his two terms. The Handbook of Texas adds a third piece of evidence. Both Greenbackers and Republicans supported him in 1878. Those accounts answer different questions about the same man, his place in Congress and the voters who helped send him there. [LOCAL_TX_GB_RECORD; LOCAL_TX_GB_JONES; LOCAL_TX_GB_DISTRICT]"
          ],
          "image": {
            "src": "/assets/party-history/texas-greenback-jones-vote.jpg",
            "width": 1315,
            "height": 2010,
            "sourceId": "LOCAL_TX_GB_DISTRICT",
            "alt": "Top of page 70 concludes George Jones’s entry and gives the vote against John Hancock above the Sixth District heading.",
            "caption": "Read from the foot of the preceding page to identify Jones. The vote line on this page assigns the same party label to both candidates.",
            "credit": "U.S. Congress · Official Congressional Directory, 46th Congress, p. 70, GovInfo",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-greenback-party-of-texas-a-cleburne-editor-on-the-national-ticket",
          "heading": "A Cleburne editor on the national ticket",
          "paragraphs": [
            "Barzillai J. Chambers had left the Democrats dissatisfied with their position on paper money. He published a Greenback paper in Cleburne, lost a race for the legislature in Johnson County in 1878 and joined the national executive committee the next year. [LOCAL_TX_GB_CHAMBERS; LOCAL_TX_GB_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/texas-greenback-chambers-county-history.jpg",
            "width": 250,
            "height": 383,
            "sourceId": "LOCAL_TX_GB_PORTRAIT",
            "alt": "Printed bust of Barzillai J. Chambers with a pointed beard and his signature below.",
            "caption": "A Johnson and Hill counties history preserved this likeness of Chambers twelve years after his national campaign.",
            "credit": "Artist unidentified · A Memorial and Biographical History of Johnson and Hill Counties, Texas, plate after p. 86, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-greenback-party-of-texas-from-a-shared-ribbon-to-independent-candidates",
          "heading": "From a shared ribbon to independent candidates",
          "paragraphs": [
            "In 1880 two Greenback factions settled on Chambers for vice president. A campaign ribbon put him opposite Iowa’s James B. Weaver. Their military titles, general and colonel, flank a striped shield. The two names on this small piece of fabric brought an Iowa congressman and a Texas newspaper organizer before the same voters. [LOCAL_TX_GB_CHAMBERS; LOCAL_TX_GB_RIBBON; LOCAL_IA_GB_WEAVER]",
            "By August 1882 the state convention in Corsicana had a different job. Delegates voted to support independent candidates who agreed with the platform and to name a campaign committee with one member from each congressional district. Jones ran for governor as an independent in 1882 and 1884, losing both times. Only twenty delegates came to Waco in 1884. They made no nominations. [LOCAL_TX_GB_CORSICANA; LOCAL_TX_GB_JONES; APH_AGR05]"
          ],
          "image": {
            "src": "/assets/party-history/texas-greenback-weaver-chambers-ribbon.jpg",
            "width": 450,
            "height": 1103,
            "sourceId": "LOCAL_TX_GB_RIBBON",
            "alt": "Pointed fabric ribbon labeled Greenback Labor Nominees, with portraits of General J. B. Weaver and Colonel B. J. Chambers above the year 1880.",
            "caption": "The 1880 ribbon puts Weaver on the left and Chambers on the right. Below the portraits it identifies the offices of president and vice president.",
            "credit": "Maker unidentified · Heritage Auctions image, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_TX_GB_AUSTIN",
        "APH_AGR05",
        "LOCAL_TX_GB_WACO",
        "LOCAL_TX_GB_LAND",
        "LOCAL_TX_GB_HAMMAN",
        "LOCAL_TX_GB_EVANS",
        "LOCAL_TX_GB_DISTRICT",
        "LOCAL_TX_GB_RECORD",
        "LOCAL_TX_GB_JONES",
        "LOCAL_TX_GB_CHAMBERS",
        "LOCAL_TX_GB_PORTRAIT",
        "LOCAL_TX_GB_RIBBON",
        "LOCAL_IA_GB_WEAVER",
        "LOCAL_TX_GB_CORSICANA"
      ],
      "relatedIds": [
        "aph-peoples-party-of-texas",
        "aph-greenback-independent-and-greenback-labor-party",
        "aph-greenback-party-of-iowa"
      ],
      "timelineYear": 1878,
      "indexedPeriod": {
        "from": 1876,
        "to": 1884
      },
      "coverage": {
        "stateCodes": [
          "TX"
        ]
      }
    },
    {
      "id": "aph-peoples-party-of-milwaukee",
      "title": "People’s Party of Milwaukee",
      "aliases": [
        "People’s Party of Wisconsin",
        "Milwaukee Labor Party",
        "Milwaukee People’s Party",
        "Wisconsin Union Labor movement",
        "Henry Smith",
        "Robert Schilling",
        "Bay View"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "1886–1888 · the Milwaukee labor vote",
      "scopeLabel": "Wisconsin · Milwaukee County and the Fourth District",
      "summary": "After the Bay View shootings, Milwaukee workers organized a party that carried county offices and sent millwright Henry Smith to Congress. Two elections show how quickly the alliances behind his vote shifted.",
      "sections": [
        {
          "id": "aph-peoples-party-of-milwaukee-from-the-rolling-mills-to-a-milwaukee-march",
          "heading": "From the rolling mills to a Milwaukee march",
          "paragraphs": [
            "On May 5, 1886, people marching for an eight-hour day approached the Bay View rolling mills. They wanted the mill workers to join them. Wisconsin militia troops fired into the crowd, killing marchers and bystanders. The Wisconsin Labor History Society counts seven deaths. The Milwaukee PBS history gives a minimum of five confirmed dead, including a schoolboy and a retired worker. [LOCAL_WI_MKE_PP_BAY; LOCAL_WI_MKE_PP_PARADE; LOCAL_WI_MKE_PP_MILLS; LOCAL_WI_MKE_PP_SHEET]",
            "On May 23 nearly 5,000 people marched through Milwaukee. Robert Schilling, a leader in the Knights of Labor, urged the crowd to take the fight to the polls. He organized the People’s Party of Wisconsin. Milwaukee County gave the new party a chance to contest offices all the way from the courthouse to Congress. [LOCAL_WI_MKE_PP_PARADE]"
          ],
          "image": {
            "src": "/assets/party-history/milwaukee-peoples-rolling-mills.jpg",
            "width": 960,
            "height": 287,
            "sourceId": "LOCAL_WI_MKE_PP_MILLS",
            "alt": "Panoramic drawing of the Bay View mill buildings and smoking stacks beyond a stretch of open ground.",
            "caption": "The Bay View rolling mills four years before the march. Beck & Pauli included this panorama on a sheet of eleven Milwaukee views.",
            "credit": "Beck & Pauli · Library of Congress, Geography and Map Division, g4124m.pm010470, detail via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-milwaukee-a-millwright-with-city-hall-experience",
          "heading": "A millwright with city hall experience",
          "paragraphs": [
            "Milwaukee’s congressional candidate already knew his way around a city budget. Henry Smith worked as a millwright and had sat on the Common Council in the 1860s, 1870s and 1880s. Between council terms he served as city comptroller from 1882 to 1884. [LOCAL_WI_MKE_PP_HOUSE; LOCAL_WI_MKE_PP_BIO; LOCAL_WI_MKE_PP_SMITH]",
            "In the fall of 1886 the party carried most Milwaukee County offices and half the city’s state Assembly seats. Smith won the Fourth Congressional District, which covered Milwaukee County. His 13,355 votes beat Republican Thomas H. Brown’s 9,645 and Democrat John Black’s 8,233. Prohibition candidate L. C. Trask drew 187. [LOCAL_WI_MKE_PP_PARADE; LOCAL_WI_MKE_PP_HOUSE]"
          ],
          "image": {
            "src": "/assets/party-history/milwaukee-peoples-smith-engraving.jpg",
            "width": 960,
            "height": 1414,
            "sourceId": "LOCAL_WI_MKE_PP_SMITH",
            "alt": "Engraving of Henry Smith in profile with a long beard, printed above his name.",
            "caption": "The Voice of Labor pictured Smith in 1891, two years after he left Congress.",
            "credit": "Graphic Ill. Co., Chicago · The Voice of Labor, 1891, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-milwaukee-three-names-in-the-record",
          "heading": "Three names in the record",
          "paragraphs": [
            "The congressional directory prints “People’s Party” beside Smith’s 1886 victory. The House biography calls him a Labor Party candidate. Match the district, dates and years as comptroller and the two entries lead to the same Milwaukee millwright. The national People’s Party that nominated James Weaver in 1892 came later. [LOCAL_WI_MKE_PP_HOUSE; LOCAL_WI_MKE_PP_BIO; APH_AGR13]",
            "A third name turns up in H. Bottema’s recollections. Writing in 1907, Bottema remembered socialists putting up a Union Labor city ticket and losing. Municipal and congressional candidates could meet different fates. Calling every Milwaukee race by the same name would hide which office was at stake. [LOCAL_WI_MKE_PP_MEMOIR; LOCAL_WI_MKE_PP_HOUSE]"
          ],
          "image": {
            "src": "/assets/party-history/milwaukee-peoples-smith-election.jpg",
            "width": 1293,
            "height": 2010,
            "sourceId": "LOCAL_WI_MKE_PP_HOUSE",
            "alt": "Wisconsin directory page headed Fourth District, Milwaukee County, with Henry Smith’s biography and the four vote totals.",
            "caption": "The Fourth District entry calls Smith the People’s Party candidate. His congressional term ran from March 1887 to March 1889.",
            "credit": "U.S. Congress · Official Congressional Directory, 50th Congress, GovInfo",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-milwaukee-more-votes-a-lost-seat",
          "heading": "More votes, a lost seat",
          "paragraphs": [
            "In 1888 Smith gained 7,330 votes over his first total and still lost. This time the directory lists him as the Democratic and Labor candidate. His 20,685 votes fell short of Republican Isaac W. Van Schaick’s 22,112. Socialist John Schuler polled 527 and Prohibitionist George M. Heckendorn 302. [LOCAL_WI_MKE_PP_HOUSE; LOCAL_WI_MKE_PP_REMATCH]",
            "Smith’s congressional career ended after one term. He returned to local office on Milwaukee’s board of aldermen in 1898. To find the result that sent him home from Washington, look under the winner’s name in the next congressional directory. [LOCAL_WI_MKE_PP_BIO; LOCAL_WI_MKE_PP_REMATCH]"
          ],
          "image": {
            "src": "/assets/party-history/milwaukee-peoples-van-schaick-result.jpg",
            "width": 1273,
            "height": 2010,
            "sourceId": "LOCAL_WI_MKE_PP_REMATCH",
            "alt": "Wisconsin district list with Isaac W. Van Schaick’s entry recording Henry Smith’s defeat in Milwaukee County.",
            "caption": "The next directory gives Smith two affiliations in a single line. His larger vote in 1888 won him second place.",
            "credit": "U.S. Congress · Official Congressional Directory, 51st Congress, GovInfo",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_WI_MKE_PP_BAY",
        "LOCAL_WI_MKE_PP_PARADE",
        "LOCAL_WI_MKE_PP_MILLS",
        "LOCAL_WI_MKE_PP_SHEET",
        "LOCAL_WI_MKE_PP_HOUSE",
        "LOCAL_WI_MKE_PP_BIO",
        "LOCAL_WI_MKE_PP_SMITH",
        "APH_AGR13",
        "LOCAL_WI_MKE_PP_MEMOIR",
        "LOCAL_WI_MKE_PP_REMATCH"
      ],
      "relatedIds": [
        "aph-social-democratic-party-of-milwaukee",
        "aph-united-labor-party-of-chicago",
        "aph-peoples-party-or-populist-party"
      ],
      "timelineYear": 1886,
      "indexedPeriod": {
        "from": 1886,
        "to": 1888
      },
      "coverage": {
        "stateCodes": [
          "WI"
        ]
      }
    },
    {
      "id": "aph-united-labor-party-of-chicago",
      "title": "United Labor Party of Chicago",
      "aliases": [
        "Cook County United Labor Party",
        "Chicago United Labor Party",
        "Chicago Union Labor ticket",
        "Robert Nelson",
        "Robert S. Nelson",
        "Central Labor Union of Chicago"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "1886–1887 · county and city campaigns",
      "scopeLabel": "Illinois · Chicago and Cook County",
      "summary": "Chicago labor organizers took the eight-hour campaign into Cook County elections in 1886. The next spring Robert Nelson ran for mayor. A bilingual handbill, two newspaper accounts and the party’s surviving papers help separate those events.",
      "sections": [
        {
          "id": "aph-united-labor-party-of-chicago-two-languages-on-one-handbill",
          "heading": "Two languages on one handbill",
          "paragraphs": [
            "The top half of a Chicago handbill invites workingmen to a 7:30 meeting on Randolph Street between Desplaines and Halsted. The lower half repeats the call in German. The meeting was at Haymarket on May 4, 1886. Police had fired on workers near the McCormick works the day before, during the struggle for an eight-hour day. [LOCAL_IL_CHI_UL_NOTICE; LOCAL_IL_CHI_UL_EXHIBIT; LOCAL_IL_CHI_UL_HAY]",
            "The handbill asks people to protest the shooting. It names no candidates. The labor ticket came later, and its organizers had to persuade people with different views about elections to work together. [LOCAL_IL_CHI_UL_NOTICE; LOCAL_IL_CHI_UL_NOMINATION; LOCAL_IL_CHI_UL_HILLQUIT]"
          ],
          "image": {
            "src": "/assets/party-history/chicago-united-labor-haymarket-notice.jpg",
            "width": 960,
            "height": 1381,
            "sourceId": "LOCAL_IL_CHI_UL_NOTICE",
            "alt": "Handbill announcing a 7:30 Haymarket meeting, with English type above a German version headed Achtung Arbeiter.",
            "caption": "A call to a protest meeting in two languages. The surviving sheet gives the location on Randolph Street and the reason for gathering.",
            "credit": "Printer unidentified · Library of Congress, Rare Book and Special Collections Division, rbpe.33700300, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-united-labor-party-of-chicago-from-a-street-meeting-to-a-county-ticket",
          "heading": "From a street meeting to a county ticket",
          "paragraphs": [
            "Chicago mayor Carter Harrison attended the peaceful part of the meeting. Later, as the crowd thinned, police ordered those remaining to disperse. Someone threw a bomb among the officers. Police opened fire. The illustration Harper’s Weekly published eleven days later puts the explosion at the center of the scene. It cannot establish who threw the bomb. [LOCAL_IL_CHI_UL_HAY; LOCAL_IL_CHI_UL_EXHIBIT; LOCAL_IL_CHI_UL_PRINT]",
            "By autumn the Central Labor Union, members of the Knights of Labor, socialists and anarchists had helped build the United Labor Party around the eight-hour demand. Historian and socialist Morris Hillquit credited the Chicago county ticket with more than 20,000 votes. This first test at the polls was in Cook County. The city’s race for mayor came the following spring. [LOCAL_IL_CHI_UL_NOMINATION; LOCAL_IL_CHI_UL_HILLQUIT; LOCAL_IL_CHI_UL_MORGAN]"
          ],
          "image": {
            "src": "/assets/party-history/chicago-united-labor-thulstrup-haymarket.jpg",
            "width": 960,
            "height": 666,
            "sourceId": "LOCAL_IL_CHI_UL_PRINT",
            "alt": "Engraving of men on a wagon at left and police and civilians recoiling from a blast at right on a Chicago street.",
            "caption": "Thure de Thulstrup’s illustration for Harper’s Weekly gives the magazine’s view of the explosion at Haymarket.",
            "credit": "Thure de Thulstrup · Harper’s Weekly, May 15, 1886, pp. 312–313, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-united-labor-party-of-chicago-a-forecast-from-dakota-territory",
          "heading": "A forecast from Dakota Territory",
          "paragraphs": [
            "On April 1, 1887, the Griggs Courier told readers in Dakota Territory that Robert Nelson was running for mayor of Chicago on the United Labor ticket. Its writer thought Nelson’s candidacy would help elect Republican John A. Roche. The prediction traveled hundreds of miles before Chicagoans had even cast their ballots. [LOCAL_IL_CHI_UL_BEFORE; LOCAL_IL_CHI_UL_RESULT]",
            "The Morgan Papers at the University of Illinois offer a closer look at how the campaign worked. Volume 8 includes sample city and county tickets, candidate lists and minutes that sometimes give a delegate’s labor affiliation. The accompanying folder lists an 1886 declaration of principles and a printed 1887 plan for organizing Cook County. [LOCAL_IL_CHI_UL_MORGAN]"
          ],
          "image": {
            "src": "/assets/party-history/chicago-united-labor-griggs-forecast.jpg",
            "width": 619,
            "height": 415,
            "sourceId": "LOCAL_IL_CHI_UL_BEFORE",
            "alt": "Political and Personal column identifying Nelson as the United Labor candidate and predicting an advantage for Roche.",
            "caption": "Four days before the election, a short item at the foot of this excerpt predicted that Nelson’s candidacy would help Roche.",
            "credit": "Griggs Courier, supplement · Griggs County Historical Society, column excerpt",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-united-labor-party-of-chicago-how-many-tickets-were-in-the-field",
          "heading": "How many tickets were in the field?",
          "paragraphs": [
            "Roche won on April 5. A Michigan newspaper described a two-ticket race between Republicans and United Labor. Chicago Public Library’s mayoral record calls Nelson’s party Union Labor and includes a third candidate, Prohibitionist Joseph L. Whitlock. Hillquit’s later estimate of Nelson’s vote also exceeds the newspaper tally. The sources agree on the winner while giving different accounts of the field. [LOCAL_IL_CHI_UL_RESULT; LOCAL_IL_CHI_UL_AFTER; LOCAL_IL_CHI_UL_HILLQUIT]",
            "Roche spoke directly to the wage question at his April 18 inauguration. He endorsed fair pay and urged workers and employers to use arbitration in place of strikes and boycotts. United Labor’s records extend beyond the election. The Illinois inventory lists minutes from November 18, more than seven months after Nelson’s defeat. [LOCAL_IL_CHI_UL_ADDRESS; LOCAL_IL_CHI_UL_MORGAN]"
          ],
          "image": {
            "src": "/assets/party-history/chicago-united-labor-ingham-results.jpg",
            "width": 506,
            "height": 308,
            "sourceId": "LOCAL_IL_CHI_UL_AFTER",
            "alt": "Newspaper paragraph reporting Roche’s victory over Nelson and treating Republicans and United Labor as the two tickets.",
            "caption": "The Michigan paper describes only two tickets. The Chicago Public Library also lists a Prohibition candidate.",
            "credit": "Ingham County Democrat · Capital Area District Libraries, p. 2, column excerpt",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_IL_CHI_UL_NOTICE",
        "LOCAL_IL_CHI_UL_EXHIBIT",
        "LOCAL_IL_CHI_UL_HAY",
        "LOCAL_IL_CHI_UL_NOMINATION",
        "LOCAL_IL_CHI_UL_HILLQUIT",
        "LOCAL_IL_CHI_UL_PRINT",
        "LOCAL_IL_CHI_UL_MORGAN",
        "LOCAL_IL_CHI_UL_BEFORE",
        "LOCAL_IL_CHI_UL_RESULT",
        "LOCAL_IL_CHI_UL_AFTER",
        "LOCAL_IL_CHI_UL_ADDRESS"
      ],
      "relatedIds": [
        "aph-united-labor-party-and-the-henry-george-coalition",
        "aph-peoples-party-of-milwaukee"
      ],
      "timelineYear": 1887,
      "indexedPeriod": {
        "from": 1886,
        "to": 1887
      },
      "coverage": {
        "stateCodes": [
          "IL"
        ]
      }
    },
    {
      "id": "aph-liberty-party-of-chicago",
      "title": "Liberty Party of Chicago",
      "aliases": [
        "Chicago Liberty Association",
        "Chicago Liberty ticket",
        "Chicago abolitionists",
        "Zebina Eastman",
        "Ira Miltimore",
        "Ira Miltmore",
        "Philo Carpenter",
        "Western Citizen"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1842–1848 · organizing and city tickets",
      "scopeLabel": "Illinois · Chicago and Cook County",
      "summary": "Chicago abolitionists sold five-dollar shares to start a newspaper, won a Third Ward council seat and ran a pharmacist for mayor. Their meetings filled a rented hall with speakers, a choir and a brass band.",
      "sections": [
        {
          "id": "aph-liberty-party-of-chicago-five-dollars-a-share",
          "heading": "Five dollars a share",
          "paragraphs": [
            "In May 1842 106 delegates met in Chicago to organize the Liberty campaign in Illinois. They adopted the national party’s stand against slavery and added a state demand to repeal the Black Laws, restrictions that Illinois imposed on free Black residents. Chicago’s delegation included two future mayoral candidates, Henry Smith and Philo Carpenter. [LOCAL_IL_CHI_LIB_CONVENTION; LOCAL_IL_CHI_LIB_GARRETT; LOCAL_IL_CHI_LIB_CHAPIN]",
            "The convention wanted a Chicago newspaper and set out to sell $1,000 in shares at $5 each. Subscribers pledged $800. Only $500 came in. Editor Zebina Eastman started the Western Citizen with a list of 400 subscribers inherited from an earlier abolitionist paper. By the end of the first year the circulation had reached a thousand. [LOCAL_IL_CHI_LIB_CONVENTION; LOCAL_IL_CHI_LIB_PAPER; LOCAL_IL_CHI_LIB_EASTMAN]"
          ],
          "image": {
            "src": "/assets/party-history/chicago-liberty-eastman.jpg",
            "width": 654,
            "height": 820,
            "sourceId": "LOCAL_IL_CHI_LIB_EASTMAN",
            "alt": "Portrait of Western Citizen editor Zebina Eastman with a full dark beard and a bow tie.",
            "caption": "Zebina Eastman edited the Chicago paper that carried Liberty notices and reported the results of local campaigns.",
            "credit": "Portrait maker unidentified · Norman Dwight Harris, Illinois history, plate after p. 124, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-liberty-party-of-chicago-a-thursday-paper-and-a-promise",
          "heading": "A Thursday paper and a promise",
          "paragraphs": [
            "Robert Fergus’s directory for 1843 puts the Western Citizen at 124 Lake Street and lists Eastman and Asa B. Brown as editors. Readers could expect it on Thursdays. An aspiring political party now had a regular way to reach people between elections. [LOCAL_IL_CHI_LIB_OFFICE; LOCAL_IL_CHI_LIB_PAPER]",
            "In October a Chicago association tried to turn that readership into a dependable vote. Members pledged to withhold support from slaveholders and defenders of slavery and to urge their neighbors to do the same. The plan called for quarterly meetings and money for the state campaign. [LOCAL_IL_CHI_LIB_PLEDGE]"
          ],
          "image": {
            "src": "/assets/party-history/chicago-liberty-newspaper-directory.jpg",
            "width": 1420,
            "height": 2010,
            "sourceId": "LOCAL_IL_CHI_LIB_OFFICE",
            "alt": "Chicago directory page listing newspapers, including the Western Citizen on Thursdays at 124 Lake Street.",
            "caption": "Look for the Western Citizen among the city’s newspapers. Robert Fergus reconstructed the 1843 directory decades later.",
            "credit": "Robert Fergus, compiler · Fergus Printing Company, Chicago, p. 10, scan hosted by Richard Frajola",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-liberty-party-of-chicago-a-victory-in-the-third-ward",
          "heading": "A victory in the Third Ward",
          "paragraphs": [
            "Henry Smith ran for mayor in 1843, 1844 and 1845. The Chicago Public Library flags the March 1844 mayoral election as invalidated. The result that mattered most to the Liberty organizers that spring came further down the ticket. [LOCAL_IL_CHI_LIB_GARRETT; LOCAL_IL_CHI_LIB_PLEDGE]",
            "Historian Norman Dwight Harris credits the party with electing Ira Miltimore alderman in the Third Ward. Harris spells the surname Miltmore. The city directory lists Miltimore as a millwright and machinist in that ward. A neighborhood victory put an abolitionist on the council even while the mayor’s office remained out of reach. [LOCAL_IL_CHI_LIB_PLEDGE; LOCAL_IL_CHI_LIB_WARD; LOCAL_IL_CHI_LIB_MAP]"
          ],
          "image": {
            "src": "/assets/party-history/chicago-liberty-rees-rucker-1849.jpg",
            "width": 960,
            "height": 1274,
            "sourceId": "LOCAL_IL_CHI_LIB_MAP",
            "alt": "Street grid of Chicago beside Lake Michigan, crossed by the branching Chicago River, with outlying land divided into larger plots.",
            "caption": "Rees & Rucker mapped Chicago in 1849. The map shows the city just after the Liberty campaigns and contains no election returns.",
            "credit": "Rees & Rucker, compilers · William Clogher, artist · Chicago Historical Society via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-liberty-party-of-chicago-the-pharmacist-and-the-brass-band",
          "heading": "The pharmacist and the brass band",
          "paragraphs": [
            "Philo Carpenter, a pharmacist and abolitionist, took the Liberty nomination in 1846. Whig John Putnam Chapin won that March. During the wider campaign that year, the Chicago Liberty Association rented the City Saloon at Lake and Clark for six months. Speakers shared the hall with the Liberty Choir and the Chicago Brass Band. [LOCAL_IL_CHI_LIB_BUST; LOCAL_IL_CHI_LIB_CHAPIN; LOCAL_IL_CHI_LIB_HALL; LOCAL_IL_CHI_LIB_CARPENTER]",
            "Carpenter tried again in March 1847. This time a Democrat, James Curtiss, won. The following year many Illinois Liberty activists joined the wider Free Soil campaign against slavery’s expansion. Harris records how slowly a new organization took shape once voters returned to familiar party loyalties in state races. [LOCAL_IL_CHI_LIB_CURTISS; LOCAL_IL_CHI_LIB_CHANGE; APH_EAR18]"
          ],
          "image": {
            "src": "/assets/party-history/chicago-liberty-carpenter-engraving.jpg",
            "width": 1434,
            "height": 1744,
            "sourceId": "LOCAL_IL_CHI_LIB_CARPENTER",
            "alt": "Engraved bust of Philo Carpenter with white hair, dark coat and bow tie against fine horizontal shading.",
            "caption": "Philo Carpenter took part in the Chicago convention, then ran twice for mayor on the Liberty ticket.",
            "credit": "H. D. Hull & Sons, engravers · 1888 memorial sketch of Philo Carpenter, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_IL_CHI_LIB_CONVENTION",
        "LOCAL_IL_CHI_LIB_GARRETT",
        "LOCAL_IL_CHI_LIB_CHAPIN",
        "LOCAL_IL_CHI_LIB_PAPER",
        "LOCAL_IL_CHI_LIB_EASTMAN",
        "LOCAL_IL_CHI_LIB_OFFICE",
        "LOCAL_IL_CHI_LIB_PLEDGE",
        "LOCAL_IL_CHI_LIB_WARD",
        "LOCAL_IL_CHI_LIB_MAP",
        "LOCAL_IL_CHI_LIB_BUST",
        "LOCAL_IL_CHI_LIB_HALL",
        "LOCAL_IL_CHI_LIB_CARPENTER",
        "LOCAL_IL_CHI_LIB_CURTISS",
        "LOCAL_IL_CHI_LIB_CHANGE",
        "APH_EAR18"
      ],
      "relatedIds": [
        "aph-liberty-party",
        "aph-free-soil-party",
        "aph-free-soil-party-of-ohio"
      ],
      "timelineYear": 1844,
      "indexedPeriod": {
        "from": 1842,
        "to": 1848
      },
      "coverage": {
        "stateCodes": [
          "IL"
        ]
      }
    },
    {
      "id": "aph-barnburner-democrats-of-new-york",
      "title": "Barnburner Democrats of New York",
      "aliases": [
        "New York Barnburners",
        "Barn Burners",
        "Barnburner faction",
        "New York Free Democrats",
        "John Van Buren",
        "Churchill C. Cambreleng",
        "John A. Dix",
        "Utica convention"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1840s–1852 · Democratic split and reunion",
      "scopeLabel": "New York · Utica, Buffalo and the statewide ticket",
      "summary": "New York Democrats split over canals, party nominations and the expansion of slavery. In 1848 the Barnburners took a former president out of the party he had helped build and put him on a rival ticket.",
      "sections": [
        {
          "id": "aph-barnburner-democrats-of-new-york-why-set-fire-to-a-barn",
          "heading": "Why set fire to a barn?",
          "paragraphs": [
            "The nickname came from a joke about a farmer so determined to get rid of rats that he burned down his barn. In a cartoon published in 1848, Martin Van Buren and his son John feed the flames. Their critics saw men willing to wreck the Democratic Party to defeat its presidential nominee, Lewis Cass. [LOCAL_NY_BARN_SMOKE; LOCAL_NY_BARN_PARK]",
            "The Barnburners began as a faction of New York Democrats. Canal spending and the public debt had divided them from their rivals, the Hunkers. Disagreement over the annexation of Texas and the future of slavery in western territories gave the New York quarrel national consequences. [LOCAL_NY_BARN_PARK; LOCAL_NY_BARN_CAM]"
          ],
          "image": {
            "src": "/assets/party-history/new-york-barnburners-smoking-him-out.jpg",
            "width": 960,
            "height": 674,
            "sourceId": "LOCAL_NY_BARN_SMOKE",
            "alt": "Two men feed a fire at the barn wall while rats flee and a man climbs through the smoking roof.",
            "caption": "Smoking Him Out turns a political nickname into a scene of destruction. The catalog identifies the men feeding the fire as the Van Burens.",
            "credit": "Nathaniel Currier · Library of Congress, American Cartoon Prints, cph.3a40411, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-barnburner-democrats-of-new-york-two-delegations-from-one-state",
          "heading": "Two delegations from one state",
          "paragraphs": [
            "The Wilmot Proviso would have barred slavery in land acquired from Mexico. Barnburners backed it. They wanted to stop slavery’s expansion, a position that left room for people who opposed abolition in states where slavery already existed. [LOCAL_NY_BARN_PARK; APH_EAR38]",
            "In 1848 both New York factions sent delegations to the Democratic national convention in Baltimore. The Hunkers were prepared to support the nominee. The Barnburners reserved the right to decide afterward. A proposal to seat both delegations on equal terms satisfied neither side. Cass emerged as the national candidate. [LOCAL_NY_BARN_RIVAL; LOCAL_NY_BARN_PARK; LOCAL_NY_BARN_GILPINS]"
          ],
          "image": {
            "src": "/assets/party-history/new-york-barnburners-modern-gilpins.jpg",
            "width": 960,
            "height": 766,
            "sourceId": "LOCAL_NY_BARN_GILPINS",
            "alt": "Three men ride a hog down Salt River Lane. Another pulls its tail under a banner for the Northern Democracy.",
            "caption": "John L. Magee pictured the struggle before the Democratic convention. The riders include Lewis Cass, Thomas Hart Benton and Levi Woodbury.",
            "credit": "John L. Magee · Library of Congress, American Cartoon Prints, cph.3a19493, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-barnburner-democrats-of-new-york-two-running-mates-in-seven-weeks",
          "heading": "Two running mates in seven weeks",
          "paragraphs": [
            "John Van Buren helped persuade his father to run. At Utica on June 22 the Barnburners nominated the former president alongside Henry Dodge of Wisconsin. Dodge declined. A reader looking only at the June proceedings might wonder why his name disappears from the campaign prints. [LOCAL_NY_BARN_JOHN; LOCAL_NY_BARN_TICKETS; LOCAL_NY_BARN_CAM]",
            "The answer came at Buffalo on August 9 and 10. The larger gathering brought in former Liberty Party supporters and antislavery Whigs. Charles Francis Adams of Massachusetts presided, then joined Van Buren as the vice presidential nominee. At the foot of the print a farmer guides a plow. The word “Democratic” still appears on Currier’s Free Soil banner. [LOCAL_NY_BARN_TICKETS; LOCAL_NY_BARN_BANNER; APH_EAR18]"
          ],
          "image": {
            "src": "/assets/party-history/new-york-barnburners-currier-free-soil.jpg",
            "width": 500,
            "height": 716,
            "sourceId": "LOCAL_NY_BARN_BANNER",
            "alt": "An eagle and flags frame Van Buren and Adams. Below, a farmer plows a field above the words Grand Democratic Free Soil Banner.",
            "caption": "This campaign banner carries the Buffalo ticket. The New York convention at Utica had first proposed Henry Dodge for the second spot.",
            "credit": "Nathaniel Currier · Library of Congress, cph.3b50339, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-barnburner-democrats-of-new-york-the-race-beneath-the-presidential-ticket",
          "heading": "The race beneath the presidential ticket",
          "paragraphs": [
            "New York Free Soilers also ran John A. Dix for governor with Seth M. Gates for lieutenant governor. Historian DeAlva Alexander reports 122,811 votes for Dix, ahead of Democrat Reuben Walworth’s 116,811. Whig Hamilton Fish won with 218,776. The order was the same in the presidential race in New York. Taylor led, Van Buren came second and Cass finished third. [LOCAL_NY_BARN_STATE; LOCAL_NY_BARN_DIX]",
            "Van Buren carried no state. His allies then had to decide where to go next. The Free Soil Party ran another presidential ticket in 1852, but New York organizer Churchill Cambreleng backed Democrat Franklin Pierce. Van Buren himself resumed endorsing Democratic candidates. [LOCAL_NY_BARN_JOHN; LOCAL_NY_BARN_CAM; LOCAL_NY_BARN_PARK]"
          ],
          "image": {
            "src": "/assets/party-history/new-york-barnburners-brady-dix.jpg",
            "width": 960,
            "height": 1251,
            "sourceId": "LOCAL_NY_BARN_DIX",
            "alt": "John A. Dix seated in a dark coat and white shirt, his hair parted in the middle and his face turned slightly left.",
            "caption": "John A. Dix led the Free Soil campaign for governor while the Van Buren–Adams ticket contested the presidency.",
            "credit": "Mathew Brady · Library of Congress, item 2004663928, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_NY_BARN_SMOKE",
        "LOCAL_NY_BARN_PARK",
        "LOCAL_NY_BARN_CAM",
        "APH_EAR38",
        "LOCAL_NY_BARN_RIVAL",
        "LOCAL_NY_BARN_GILPINS",
        "LOCAL_NY_BARN_JOHN",
        "LOCAL_NY_BARN_TICKETS",
        "LOCAL_NY_BARN_BANNER",
        "APH_EAR18",
        "LOCAL_NY_BARN_STATE",
        "LOCAL_NY_BARN_DIX"
      ],
      "relatedIds": [
        "aph-democratic-party-institutional-origins",
        "aph-free-soil-party",
        "aph-free-soil-party-of-massachusetts"
      ],
      "timelineYear": 1848,
      "indexedPeriod": {
        "from": 1840,
        "to": 1852
      },
      "coverage": {
        "stateCodes": [
          "NY"
        ]
      }
    },
    {
      "id": "aph-free-soil-party-of-massachusetts",
      "title": "Free Soil Party of Massachusetts",
      "aliases": [
        "Massachusetts Free Soilers",
        "Massachusetts Free Democrats",
        "Charles Sumner",
        "Stephen C. Phillips",
        "George S. Boutwell",
        "Free Soil and Democratic coalition",
        "Worcester convention"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1848–1852 · conventions and legislative coalition",
      "scopeLabel": "Massachusetts · Worcester, Boston and the General Court",
      "summary": "Massachusetts Free Soilers ran against Democrats for governor while cooperating with them in races for the legislature. The coalition sent Charles Sumner to Washington after twenty-six ballots in the state House.",
      "sections": [
        {
          "id": "aph-free-soil-party-of-massachusetts-a-meeting-for-voters-without-a-nominee",
          "heading": "A meeting for voters without a nominee",
          "paragraphs": [
            "At Worcester on June 28, 1848, Samuel Hoar presided over a meeting open to people who could support neither Democrat Lewis Cass nor Whig Zachary Taylor. Charles Sumner urged them to act together against the spread of slavery. The meeting chose delegates to a national gathering in Buffalo. [LOCAL_MA_FS_WORCESTER; LOCAL_MA_FS_HOAR]",
            "At Buffalo in August, Massachusetts supplied both the presiding officer and the vice presidential candidate. They were the same man, Charles Francis Adams. He joined former Democratic president Martin Van Buren, whose first nomination that year had come from New York’s Barnburners. [LOCAL_NY_BARN_TICKETS; LOCAL_MA_FS_ADAMS]"
          ],
          "image": {
            "src": "/assets/party-history/massachusetts-free-soil-adams-warren.jpg",
            "width": 500,
            "height": 666,
            "sourceId": "LOCAL_MA_FS_ADAMS",
            "alt": "Charles Francis Adams with white hair and side whiskers, wearing a dark jacket and bow tie.",
            "caption": "Warren photographed Adams in 1861. Thirteen years earlier Adams had presided at Buffalo and taken second place on the Free Soil ticket.",
            "credit": "George Kendall Warren · Library of Congress, item 2013651550, cropped portrait via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-free-soil-party-of-massachusetts-from-the-convention-floor-to-faneuil-hall",
          "heading": "From the convention floor to Faneuil Hall",
          "paragraphs": [
            "In September 1849 the state convention at Worcester appointed one member from each county to draft an address. Charles Sumner and the poet John Greenleaf Whittier served together. The delegates wanted Congress to bar slavery in the territories. They also found room for cheaper postage, better rivers and harbors, and grants of land to settlers. [LOCAL_MA_FS_ADDRESS]",
            "The following autumn brought an immediate question for Massachusetts voters. A new federal law authorized the return of people who had escaped slavery. At a Free Soil meeting in Boston’s Faneuil Hall on November 6, 1850, Sumner called for its repeal and for Congress to end slavery in the District of Columbia. [LOCAL_MA_FS_HALL; LOCAL_MA_FS_WATER]"
          ],
          "image": {
            "src": "/assets/party-history/massachusetts-free-soil-faneuil-water.jpg",
            "width": 960,
            "height": 694,
            "sourceId": "LOCAL_MA_FS_WATER",
            "alt": "Engraved view across the water toward Faneuil Hall and the market, with sailing vessels beside the wharves.",
            "caption": "Faneuil Hall and the market seen from the waterfront. Sumner spoke inside the hall a few days before the 1850 state election.",
            "credit": "Painted by E. Prentis after William Henry Bartlett, engraved by A. L. Dick · Boston Public Library via DPLA and Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-free-soil-party-of-massachusetts-rivals-for-governor-partners-in-town-elections",
          "heading": "Rivals for governor, partners in town elections",
          "paragraphs": [
            "In 1849 Free Soiler Stephen C. Phillips and Democrat George S. Boutwell together drew more than half the vote for governor. Neither could win alone. The legislature chose Whig George Briggs. The next year the parties nominated the same candidates for governor and put more effort into electing allies to the legislature. [LOCAL_MA_FS_MEMOIR]",
            "When the General Court assembled, Free Soiler Henry Wilson became president of the state Senate and Democrat Nathaniel Banks became House speaker. Boutwell took office as governor in January 1851. By his own account, legislators left the choice of a candidate for the U.S. Senate to the Free Soilers. Some Democrats balked when they chose Sumner. [LOCAL_MA_FS_MEMOIR; LOCAL_MA_FS_GOV; LOCAL_MA_FS_PLATE]"
          ],
          "image": {
            "src": "/assets/party-history/massachusetts-free-soil-boutwell-studio.jpg",
            "width": 500,
            "height": 753,
            "sourceId": "LOCAL_MA_FS_PLATE",
            "alt": "George Boutwell seated with one arm resting on the chair, wearing a dark three-piece suit.",
            "caption": "George Boutwell became governor as a Democrat in the coalition. He later helped organize the Massachusetts Republican Party.",
            "credit": "Southworth & Hawes · digital restoration by Beao, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-free-soil-party-of-massachusetts-the-envelope-rule-on-the-final-ballot",
          "heading": "The envelope rule on the final ballot",
          "paragraphs": [
            "The state Senate chose Sumner on January 22, 1851. The House took until April 24. On the decisive ballot members used uniform envelopes. Two slips naming the same person counted as one vote. Two different names in an envelope canceled each other. [LOCAL_MA_FS_BALLOT]",
            "The House counted 384 votes. Sumner needed 193 and got exactly 193 on the twenty-sixth ballot. Robert Winthrop received 166, with the rest divided among other men. Sumner wrote to the legislature accepting the seat on May 14. Phillips, the earlier candidate for governor, presided over the state Free Soil convention at Worcester in July 1852. [LOCAL_MA_FS_BALLOT; LOCAL_MA_FS_JULY; LOCAL_MA_FS_PHOTO; APH_SYS03]"
          ],
          "image": {
            "src": "/assets/party-history/massachusetts-free-soil-sumner-portrait.jpg",
            "width": 500,
            "height": 688,
            "sourceId": "LOCAL_MA_FS_PHOTO",
            "alt": "Seated portrait of Charles Sumner in a dark coat over a light waistcoat, facing slightly left.",
            "caption": "Charles Sumner in a later portrait. His acceptance letter records separate votes by the two chambers of the Massachusetts legislature.",
            "credit": "Brady-Handy Photograph Collection · Library of Congress, cwpbh.00477, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_MA_FS_WORCESTER",
        "LOCAL_MA_FS_HOAR",
        "LOCAL_NY_BARN_TICKETS",
        "LOCAL_MA_FS_ADAMS",
        "LOCAL_MA_FS_ADDRESS",
        "LOCAL_MA_FS_HALL",
        "LOCAL_MA_FS_WATER",
        "LOCAL_MA_FS_MEMOIR",
        "LOCAL_MA_FS_GOV",
        "LOCAL_MA_FS_PLATE",
        "LOCAL_MA_FS_BALLOT",
        "LOCAL_MA_FS_JULY",
        "LOCAL_MA_FS_PHOTO",
        "APH_SYS03"
      ],
      "relatedIds": [
        "aph-free-soil-party",
        "aph-barnburner-democrats-of-new-york",
        "aph-free-soil-party-of-ohio"
      ],
      "timelineYear": 1851,
      "indexedPeriod": {
        "from": 1848,
        "to": 1852
      },
      "coverage": {
        "stateCodes": [
          "MA"
        ]
      }
    },
    {
      "id": "aph-free-soil-party-of-ohio",
      "title": "Free Soil Party of Ohio",
      "aliases": [
        "Ohio Free Soilers",
        "Cuyahoga County Free Soil Party",
        "Ohio Free Territory Convention",
        "Norton Strange Townshend",
        "John F. Morse",
        "Edward Wade",
        "Salmon P. Chase",
        "Daily True Democrat"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1848–1854 · Free Soil and the Ohio legislature",
      "scopeLabel": "Ohio · Cleveland, the Western Reserve and Columbus",
      "summary": "A disputed election in Hamilton County gave Ohio antislavery legislators a chance to bargain. The outcome put Salmon P. Chase in the U.S. Senate and removed some of the legal barriers facing free Black Ohioans.",
      "sections": [
        {
          "id": "aph-free-soil-party-of-ohio-a-whig-newspaper-backs-a-democrat",
          "heading": "A Whig newspaper backs a Democrat",
          "paragraphs": [
            "Edward Stowe Hamlin started the Daily True Democrat as a voice for antislavery Whigs. At the Ohio Free Territory Convention in Columbus on June 21, 1848, he helped secure a resolution opposing slavery’s spread. That year his paper backed Martin Van Buren, a former Democratic president, for the Free Soil ticket. [LOCAL_OH_FS_TRUE; REF_029]",
            "In Cleveland, former Democrat Thomas Bolton and Huron Beebe organized the county party. They went to Buffalo with abolitionist lawyer Edward Wade. Two days after the national convention ended, Clevelanders met on Public Square to endorse Van Buren. He narrowly carried Cuyahoga County that fall. [LOCAL_OH_FS_BOLTON; REF_029; LOCAL_OH_FS_WADE; LOCAL_OH_FS_CITY]"
          ],
          "image": {
            "src": "/assets/party-history/ohio-free-soil-cleveland-hill.jpg",
            "width": 960,
            "height": 683,
            "sourceId": "LOCAL_OH_FS_CITY",
            "alt": "View over the Cuyahoga River from Ohio City, with bridges, vessels along the banks and Cleveland rising beyond.",
            "caption": "Hill looked across the river toward Cleveland five years after the Free Soil meeting on Public Square.",
            "credit": "John William Hill · Cleveland Public Library via the Digital Public Library of America and Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-free-soil-party-of-ohio-two-delegations-arrive-for-the-same-seats",
          "heading": "Two delegations arrive for the same seats",
          "paragraphs": [
            "On December 4, 1848, both Whigs and Democrats from Hamilton County arrived in Columbus claiming seats in the Ohio House. Each side swore in its own men. With control in doubt, a small bloc of Free Soilers suddenly had influence over which side could organize the chamber. [REF_030]",
            "Physician Norton Strange Townshend chaired the committee that had to report on the competing claims. His correspondence shows what else was on the table. On January 23, 1849, Salmon P. Chase wrote to him about the disputed election and argued that sending Chase to the U.S. Senate would strengthen the Free Soil cause. [REF_030; LOCAL_OH_FS_LETTER; LOCAL_OH_FS_TOWN; LOCAL_OH_FS_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/ohio-free-soil-townshend.jpg",
            "width": 330,
            "height": 612,
            "sourceId": "LOCAL_OH_FS_PORTRAIT",
            "alt": "Portrait of Norton Strange Townshend with dark swept-back hair, a bow tie and a patterned waistcoat.",
            "caption": "Townshend heard the rival claims from Hamilton County. Chase’s January letter lets readers see the pressure on a legislator with a deciding vote.",
            "credit": "Maker unidentified · William L. Clements Library, University of Michigan, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-free-soil-party-of-ohio-what-changed-for-black-ohioans",
          "heading": "What changed for Black Ohioans",
          "paragraphs": [
            "John F. Morse of Lake County preferred Joshua Giddings for the Senate. Townshend of Lorain County preferred Chase. The two men, who kept some independence from the Free Soil caucus, wanted support for repealing Ohio’s Black Laws. After the Whigs turned down a proposal involving Giddings, Townshend found Democratic support for a bargain involving Chase and a state Supreme Court seat. [LOCAL_OH_FS_REPEAL; LOCAL_OH_FS_LETTER; REF_030; LOCAL_OH_FS_CHASE]",
            "Chase went to the Senate. In February 1849 Ohio dropped restrictions that had required Black newcomers to post a $500 bond and had barred Black witnesses from testifying against white people. Black Ohioans still could not serve on juries or vote. Schooling remained segregated. Black residents and their allies had pressed for repeal years before that winter’s bargaining. [LOCAL_OH_FS_LAW; LOCAL_OH_FS_REPEAL; LOCAL_OH_FS_BLACK; REF_030; APH_SYS03]"
          ],
          "image": {
            "src": "/assets/party-history/ohio-free-soil-chase-whitehurst.jpg",
            "width": 500,
            "height": 651,
            "sourceId": "LOCAL_OH_FS_CHASE",
            "alt": "Salmon P. Chase wearing spectacles and a dark bow tie, framed by the rounded edges of a photographic plate.",
            "caption": "Chase argued for his own candidacy in a private letter. The Ohio legislature elected him to the Senate in 1849.",
            "credit": "Jesse Harrison Whitehurst · Chicago History Museum image via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-free-soil-party-of-ohio-a-county-win-did-not-guarantee-a-state-victory",
          "heading": "A county win did not guarantee a state victory",
          "paragraphs": [
            "At their Cleveland convention on August 22, 1850, Ohio Free Soilers chose the Reverend Edward Smith for governor. He failed to secure a majority even in Cuyahoga County. Local strength still mattered in a congressional district. Wade, who had helped organize the Liberty Party, entered the U.S. House as a Free Soiler in 1853. [REF_029; LOCAL_OH_FS_WADE; LOCAL_OH_FS_PRINT]",
            "The Kansas–Nebraska Act gave opponents of slavery’s expansion another cause around which to organize in 1854. Cleveland Free Soilers joined that movement. Wade stayed in Congress through 1861, while Bolton attended the Pittsburgh meeting to organize the Republican Party in 1856. [REF_029; LOCAL_OH_FS_WADE; LOCAL_OH_FS_BOLTON; APH_EAR10]"
          ],
          "image": {
            "src": "/assets/party-history/ohio-free-soil-wade-vannerson.jpg",
            "width": 960,
            "height": 1246,
            "sourceId": "LOCAL_OH_FS_PRINT",
            "alt": "Oval portrait of bearded Edward Wade mounted on an album page with his name written below.",
            "caption": "Vannerson photographed Wade during the 35th Congress, six years after the Cleveland lawyer first took his seat as a Free Soiler.",
            "credit": "Julian Vannerson · Library of Congress, item 2010649350, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_OH_FS_TRUE",
        "REF_029",
        "LOCAL_OH_FS_BOLTON",
        "LOCAL_OH_FS_WADE",
        "LOCAL_OH_FS_CITY",
        "REF_030",
        "LOCAL_OH_FS_LETTER",
        "LOCAL_OH_FS_TOWN",
        "LOCAL_OH_FS_PORTRAIT",
        "LOCAL_OH_FS_REPEAL",
        "LOCAL_OH_FS_CHASE",
        "LOCAL_OH_FS_LAW",
        "LOCAL_OH_FS_BLACK",
        "APH_SYS03",
        "LOCAL_OH_FS_PRINT",
        "APH_EAR10"
      ],
      "relatedIds": [
        "aph-anti-nebraska-coalitions-of-1854",
        "aph-free-soil-party",
        "aph-liberty-party-of-chicago",
        "aph-free-soil-party-of-massachusetts"
      ],
      "timelineYear": 1849,
      "indexedPeriod": {
        "from": 1848,
        "to": 1854
      },
      "coverage": {
        "stateCodes": [
          "OH"
        ]
      }
    },
    {
      "id": "aph-free-soil-party-of-wisconsin",
      "title": "Free Soil Party of Wisconsin",
      "aliases": [
        "Wisconsin Free Soilers",
        "Wisconsin Free Democrats",
        "Milwaukee County Free Soil Party",
        "Charles Durkee",
        "Sherman Booth",
        "Warren Chase",
        "Wisconsin Free Democrat"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1848–1854 · county conventions and state campaigns",
      "scopeLabel": "Wisconsin · Milwaukee County, Southport, Madison and Ripon",
      "summary": "Wisconsin Free Soilers chose delegates by ward and township, ran a full Milwaukee County ticket and sent Charles Durkee to Congress twice. The county minutes show how organizers kept a new party running even when a delegate could not travel.",
      "sections": [
        {
          "id": "aph-free-soil-party-of-wisconsin-send-a-delegate-and-find-a-substitute",
          "heading": "Send a delegate and find a substitute",
          "paragraphs": [
            "On September 23, 1848, Milwaukee County Free Soilers met at the courthouse. Their congressional convention in Mukwonago was two days away. The state convention in Madison would follow two days after that. The county had to send two sets of delegates and gave the delegates a practical instruction. Anyone unable to go had to find an alternate. [LOCAL_WI_FS_COUNTY]",
            "City wards and outlying towns took part. Lake and Greenfield shared representation, as did Oak Creek and Franklin. The delegates chose a county committee and the party fielded candidates for offices from sheriff to surveyor. Its nominee for sheriff, Dr. E. B. Wolcott, lost to Egbert Moseley. [LOCAL_WI_FS_COUNTY; LOCAL_WI_FS_SLATE; LOCAL_WI_FS_COUNTYMAP]"
          ],
          "image": {
            "src": "/assets/party-history/wisconsin-free-soil-walling-county.jpg",
            "width": 960,
            "height": 772,
            "sourceId": "LOCAL_WI_FS_COUNTYMAP",
            "alt": "Two panels show the large blocks of land in Milwaukee County and the much finer street grid of the city beside Lake Michigan.",
            "caption": "Walling’s map appeared ten years after the convention. Its two scales help explain why both city wards and rural communities appear in the minutes.",
            "credit": "Henry Francis Walling · Library of Congress, item 2012593643, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-free-soil-party-of-wisconsin-a-lakeshore-district-sends-durkee-to-congress",
          "heading": "A lakeshore district sends Durkee to Congress",
          "paragraphs": [
            "Charles Durkee had helped found Southport, the community now called Kenosha. He worked in farming and lumbering and served in the territorial legislature. In 1848, the year Wisconsin became a state, he campaigned for a seat in the U.S. House. [LOCAL_WI_FS_HOUSE; LOCAL_WI_FS_DURKEE]",
            "Durkee won the First District in 1848 and again in 1850. The Wisconsin Blue Book lists him as a Free Soiler for the entire stretch from 1849 through 1853. Readers searching the old newspapers will find the name Southport where the modern roster gives Kenosha. [LOCAL_WI_FS_DISTRICT; LOCAL_WI_FS_HOUSE; LOCAL_WI_FS_NEWS]"
          ],
          "image": {
            "src": "/assets/party-history/wisconsin-free-soil-durkee.jpg",
            "width": 960,
            "height": 1569,
            "sourceId": "LOCAL_WI_FS_DURKEE",
            "alt": "Full-length portrait of Charles Durkee in a long coat with one hand resting on a small table.",
            "caption": "Durkee served two terms as a Free Soil representative. He later returned to Washington as a Republican senator.",
            "credit": "Photographer unidentified · Library of Congress, cwpbh.02096, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-free-soil-party-of-wisconsin-one-nomination-several-labels",
          "heading": "One nomination, several labels",
          "paragraphs": [
            "A state campaign could be harder to follow. In 1849 Wisconsin organizers debated whether to share candidates with the Democrats. An address printed in the Southport Telegraph on October 26 defended Warren Chase of Fond du Lac for governor and Milwaukee’s Edward D. Holton for secretary of state. Holton had been a delegate to the state convention the previous year. [LOCAL_WI_FS_NEWS; LOCAL_WI_FS_HISTORY; LOCAL_WI_FS_COUNTY]",
            "The history of Waukesha County uses both Free Soil and Free Democratic. The Wisconsin Blue Book lists Chase as an independent. It credits him with 3,761 votes against 11,317 for Whig Alexander Collins and 16,649 for the winning Democrat, Nelson Dewey. Looking up the candidate’s name as well as the party brings the two records together. [LOCAL_WI_FS_HISTORY; LOCAL_WI_FS_RETURNS; LOCAL_WI_FS_STATE]"
          ],
          "image": {
            "src": "/assets/party-history/wisconsin-free-soil-state-map.jpg",
            "width": 960,
            "height": 1386,
            "sourceId": "LOCAL_WI_FS_STATE",
            "alt": "Map of Wisconsin with counties shaded in different colors and Lake Michigan along the eastern edge.",
            "caption": "The campaign linked inland communities such as Fond du Lac with the Lake Michigan ports. The map colors mark counties.",
            "credit": "Thomas, Cowperthwait & Co. · Library of Congress, item 2012593317, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-free-soil-party-of-wisconsin-three-titles-for-one-weekly-paper",
          "heading": "Three titles for one weekly paper",
          "paragraphs": [
            "Sherman Booth helped prepare the Free Soil platform at Buffalo in 1848. Back in Wisconsin, papers supporting the new movement included the Racine Advocate and Nordlyset, a Norwegian-language paper. Newspapers gave the party a way to argue its case among voters who had previously read different party papers in different languages. [LOCAL_WI_FS_EDITORS; LOCAL_WI_FS_BOOTH]",
            "The Wisconsin Historical Society’s guide gives a useful clue for following Booth’s weekly through the campaign. Look for the American Freeman until August 1848, the Wisconsin Freeman from August into November, then the Wisconsin Free Democrat. A search under just the last title can miss the debates before election day. [LOCAL_WI_FS_TITLES; LOCAL_WI_FS_EDITORS]"
          ],
          "image": {
            "src": "/assets/party-history/wisconsin-free-soil-booth.jpg",
            "width": 250,
            "height": 347,
            "sourceId": "LOCAL_WI_FS_BOOTH",
            "alt": "Oval portrait of Sherman Booth with a long dark beard and a dark coat.",
            "caption": "Booth worked on the national platform and brought the argument over slavery back to Wisconsin’s newspaper readers.",
            "credit": "Photographer unidentified · Wisconsin Historical Society, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-free-soil-party-of-wisconsin-two-responses-to-slavery-in-1854",
          "heading": "Two responses to slavery in 1854",
          "paragraphs": [
            "In March 1854 federal officers and their companions seized Joshua Glover, a man who had escaped slavery in Missouri and settled in Racine. They took him to Milwaukee. Booth helped rally opposition. On March 11 a crowd broke into the jail and freed Glover, who eventually reached Canada. [LOCAL_WI_FS_GLOVER; LOCAL_WI_FS_CITY]",
            "That spring opponents of slavery’s expansion also met at Ripon. A committee of three Whigs, one Democrat and one Free Soiler set to work organizing a new party. The Kansas–Nebraska controversy brought similar groups together elsewhere. Durkee entered the U.S. Senate as a Republican in 1855. [LOCAL_WI_FS_RIPON; APH_EAR10; LOCAL_WI_FS_HOUSE]"
          ],
          "image": {
            "src": "/assets/party-history/wisconsin-free-soil-milwaukee-robertson.jpg",
            "width": 960,
            "height": 648,
            "sourceId": "LOCAL_WI_FS_CITY",
            "alt": "Panoramic lithograph of Milwaukee with buildings stretching toward Lake Michigan and ships offshore.",
            "caption": "Milwaukee in the year of Glover’s rescue. The panorama shows the setting, without depicting the events at the jail.",
            "credit": "David William Moody after George J. Robertson · Smith Brothers & Co., printed by Endicott & Co. · Library of Congress via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_WI_FS_COUNTY",
        "LOCAL_WI_FS_SLATE",
        "LOCAL_WI_FS_COUNTYMAP",
        "LOCAL_WI_FS_HOUSE",
        "LOCAL_WI_FS_DURKEE",
        "LOCAL_WI_FS_DISTRICT",
        "LOCAL_WI_FS_NEWS",
        "LOCAL_WI_FS_HISTORY",
        "LOCAL_WI_FS_RETURNS",
        "LOCAL_WI_FS_STATE",
        "LOCAL_WI_FS_EDITORS",
        "LOCAL_WI_FS_BOOTH",
        "LOCAL_WI_FS_TITLES",
        "LOCAL_WI_FS_GLOVER",
        "LOCAL_WI_FS_CITY",
        "LOCAL_WI_FS_RIPON",
        "APH_EAR10"
      ],
      "relatedIds": [
        "aph-republican-party-institutional-origins",
        "aph-free-soil-party"
      ],
      "timelineYear": 1848,
      "indexedPeriod": {
        "from": 1848,
        "to": 1854
      },
      "coverage": {
        "stateCodes": [
          "WI"
        ]
      }
    },
    {
      "id": "aph-social-democratic-party-of-haverhill",
      "title": "Social Democratic Party of Haverhill",
      "aliases": [
        "Haverhill Social Democrats",
        "Haverhill Social Democrat",
        "Haverhill socialists",
        "John C. Chase",
        "James F. Carey",
        "Louis M. Scates",
        "Isaac Poor",
        "Haverhill shoe strike"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "1895–1901 · from the shoe strike to two terms in City Hall",
      "scopeLabel": "Massachusetts · Haverhill",
      "summary": "A year after losing a race for mayor, John C. Chase won it. He and his neighbors put gas bills, railroad crossings and a day’s pay for city workers at the center of a national debate over socialism.",
      "sections": [
        {
          "id": "aph-social-democratic-party-of-haverhill-a-strike-in-the-shoe-district",
          "heading": "A strike in the shoe district",
          "paragraphs": [
            "On New Year’s Day in 1895, shoe workers marched past the factories on River Street. More than 3,000 workers took part in the Haverhill strike. Workers protested lockouts and what they called ironclad contracts. James F. Carey, a shoe worker and local politician, urged women in the trade to join the protest. [LOCAL_MA_HAV_STRIKE; LOCAL_MA_HAV_SHOES]",
            "Carey won a seat on the Common Council in 1897. John C. Chase, who worked at a cooperative grocery, lost his bid for mayor. When the major parties deadlocked, councilors chose Carey to preside. His own Socialist Labor Party had told him to turn down the job. The quarrel over who could decide what a Haverhill socialist should do in office helped push the local group out of the party. [LOCAL_MA_HAV_SPLIT; APH_LFT01]"
          ],
          "image": {
            "src": "/assets/party-history/haverhill-shoe-factory-district.jpg",
            "width": 960,
            "height": 607,
            "sourceId": "LOCAL_MA_HAV_SHOES",
            "alt": "Color postcard of long brick factory buildings behind a water tower, with a curved street in the foreground.",
            "caption": "This later postcard shows the concentration of factories in the district where so many Haverhill families earned their living.",
            "credit": "Maker unidentified · Haverhill postcard via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-social-democratic-party-of-haverhill-from-a-streetcar-dispute-to-city-hall",
          "heading": "From a streetcar dispute to City Hall",
          "paragraphs": [
            "Chase organized locally for the Social Democracy of America. When that organization split in 1898 over whether to build a cooperative colony or concentrate on elections, he and Carey joined the new Social Democratic Party. Its Haverhill program called for city ownership of utilities and more ways for voters to put questions directly on the ballot. [LOCAL_MA_HAV_SPLIT; LOCAL_MA_HAV_LETTER; LOCAL_MA_HAV_COUNCIL]",
            "A dispute over working conditions on the street railway gave voters an immediate reason to listen. Carey and former conductor Louis M. Scates won seats in the Massachusetts legislature. In December, with his opponents divided, Chase won the mayoralty by a plurality. The party also won three places on the Common Council and three of the seven seats on the Board of Aldermen. [LOCAL_MA_HAV_COUNCIL; LOCAL_MA_HAV_WIN; LOCAL_MA_HAV_PORTRAIT]"
          ],
          "image": {
            "src": "/assets/party-history/haverhill-chase-comrade.jpg",
            "width": 482,
            "height": 672,
            "sourceId": "LOCAL_MA_HAV_PORTRAIT",
            "alt": "John C. Chase with a mustache, bow tie and round lapel pin, turned slightly to his right.",
            "caption": "The Comrade published this portrait of Chase four years after he took office in Haverhill.",
            "credit": "Photographer unidentified · The Comrade, New York, digitized by Tim Davenport",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-social-democratic-party-of-haverhill-what-a-mayor-could-change",
          "heading": "What a mayor could change",
          "paragraphs": [
            "In his inaugural address Chase promised to use the powers available to a mayor. Those powers soon proved narrow. His allies helped bring down gas rates, but opponents blocked their plan to pay city laborers two dollars for an eight-hour day. The unguarded railroad crossings that the party wanted removed stayed in place. [LOCAL_MA_HAV_SPEECH; LOCAL_MA_HAV_COUNCIL; LOCAL_MA_HAV_HALL]",
            "In 1899 opponents joined forces on a Citizens’ ticket. Its members agreed on defeating Chase but had trouble taking a common position on two questions that went before voters, the eight-hour day and the crossings. Chase backed both reforms. This time he won an outright majority. [LOCAL_MA_HAV_RETURN; LOCAL_MA_HAV_COUNCIL]"
          ],
          "image": {
            "src": "/assets/party-history/haverhill-city-hall-postcard.jpg",
            "width": 672,
            "height": 424,
            "sourceId": "LOCAL_MA_HAV_HALL",
            "alt": "Red brick City Hall with arched windows and a tall central tower beside a tree-lined street.",
            "caption": "Haverhill City Hall about a decade later. The mayor shared authority with two elected branches of the city council.",
            "credit": "Maker unidentified · Haverhill City Hall postcard via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-social-democratic-party-of-haverhill-a-shoe-worker-defeats-a-shoe-worker",
          "heading": "A shoe worker defeats a shoe worker",
          "paragraphs": [
            "Republicans nominated shoe worker Isaac Poor in 1900. The Democratic candidate withdrew, leaving opponents free to unite again. Chase lost his bid for a third term and only two Social Democrats held on to Common Council seats. The party newspaper put the mayor’s margin of defeat at 1,077 votes. [LOCAL_MA_HAV_LOSS; LOCAL_MA_HAV_AFTER]",
            "Even in defeat, Chase drew about twice as many votes in Haverhill as Eugene V. Debs drew for president that year. A reader of the local party paper could still find Chase the following spring, this time advertising his newsstand on Locust Street. [LOCAL_MA_HAV_AFTER; LOCAL_MA_HAV_AD]"
          ],
          "image": {
            "src": "/assets/party-history/haverhill-chase-newsstand.jpg",
            "width": 753,
            "height": 990,
            "sourceId": "LOCAL_MA_HAV_AD",
            "alt": "Bordered ad for John C. Chase at 38 Locust Street offering cigars, tobacco, daily and Sunday papers, periodicals and magazines.",
            "caption": "Chase’s advertisement appeared on page four of the Haverhill Social Democrat after he left City Hall.",
            "credit": "Designer unidentified · Haverhill Social Democrat, p. 4, digital copy by Tim Davenport",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_MA_HAV_STRIKE",
        "LOCAL_MA_HAV_SHOES",
        "LOCAL_MA_HAV_SPLIT",
        "APH_LFT01",
        "LOCAL_MA_HAV_LETTER",
        "LOCAL_MA_HAV_COUNCIL",
        "LOCAL_MA_HAV_WIN",
        "LOCAL_MA_HAV_PORTRAIT",
        "LOCAL_MA_HAV_SPEECH",
        "LOCAL_MA_HAV_HALL",
        "LOCAL_MA_HAV_RETURN",
        "LOCAL_MA_HAV_LOSS",
        "LOCAL_MA_HAV_AFTER",
        "LOCAL_MA_HAV_AD"
      ],
      "relatedIds": [
        "aph-socialist-labor-party",
        "aph-socialist-party-of-america",
        "aph-social-democratic-party-of-milwaukee"
      ],
      "timelineYear": 1898,
      "indexedPeriod": {
        "from": 1895,
        "to": 1901
      },
      "coverage": {
        "stateCodes": [
          "MA"
        ]
      }
    },
    {
      "id": "aph-socialist-party-of-minneapolis",
      "title": "Socialist Party of Minneapolis",
      "aliases": [
        "Minneapolis Socialists",
        "Thomas Van Lear",
        "Thomas H. Van Lear",
        "Stella Campbell Georgian",
        "Alexis Georgian",
        "New Times",
        "Alfred Voelker",
        "Charles Johnson",
        "Minneapolis Thirteenth Ward"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "1910–1919 · the Van Lear campaigns",
      "scopeLabel": "Minnesota · Minneapolis",
      "summary": "What should a streetcar ride cost? In Minneapolis the answer depended partly on what the railway was worth. A machinist and his fellow Socialists turned that argument over the company’s books into a winning campaign for mayor.",
      "sections": [
        {
          "id": "aph-socialist-party-of-minneapolis-two-machinists-on-the-council",
          "heading": "Two machinists on the council",
          "paragraphs": [
            "In 1910 all thirteen Socialist candidates for alderman in Minneapolis finished third. Two years later Alfred Voelker and Charles Johnson became the city’s first Socialist aldermen. Both men were machinists running for office for the first time. Their better-known fellow machinist Thomas Van Lear lost the mayoral race both years. [LOCAL_MN_MPLS_ORGANIZE; LOCAL_MN_MPLS_PROFILE; LOCAL_MN_MPLS_PORTRAIT]",
            "The party’s supporters could follow municipal business in the New Times. Alexis Georgian edited the weekly and Stella Campbell Georgian moved from literary editor to assistant editor. Their paper backed Van Lear and often criticized Minnesota’s Socialist leadership. A reader of this local paper heard one side of an argument within the party. [LOCAL_MN_MPLS_PRESS]"
          ],
          "image": {
            "src": "/assets/party-history/minneapolis-van-lear-bain.jpg",
            "width": 500,
            "height": 688,
            "sourceId": "LOCAL_MN_MPLS_PORTRAIT",
            "alt": "Thomas Van Lear in a dark jacket, white shirt and patterned bow tie, facing the camera.",
            "caption": "A machinist and union negotiator, Thomas Van Lear took office in January 1917 after two earlier campaigns for mayor.",
            "credit": "Bain · Library of Congress via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-minneapolis-putting-a-price-on-a-streetcar-ride",
          "heading": "Putting a price on a streetcar ride",
          "paragraphs": [
            "The company’s right to operate the street railway ran until 1923. It wanted an early extension to help it borrow for improvements. The value assigned to its property would help determine the return it could earn and the fares passengers would pay. Van Lear charged that the company had inflated its valuation by more than $20 million. [LOCAL_MN_MPLS_VALUATION; LOCAL_MN_MPLS_MAYOR]",
            "During a bitter machinists’ strike he promised to keep the police out of strikebreaking. In the nonpartisan election on November 7, 1916, Van Lear won about 54 percent against Sheriff Otto Langum. The national party press gave his victory equal billing with a New York congressional race. [LOCAL_MN_MPLS_MAYOR; LOCAL_MN_MPLS_PROFILE; LOCAL_MN_MPLS_DOUBLE]"
          ],
          "image": {
            "src": "/assets/party-history/minneapolis-london-van-lear-1916.jpg",
            "width": 1450,
            "height": 1877,
            "sourceId": "LOCAL_MN_MPLS_DOUBLE",
            "alt": "Two Smashing Victories! heads a page with Meyer London, reelected to Congress, at left and Thomas Van Lear, elected mayor, at right.",
            "caption": "The American Socialist paired a returning congressman with a new mayor. Minneapolis voters had elected Van Lear on a ballot without party labels.",
            "credit": "Portrait makers unidentified · The American Socialist, Chicago, p. 1, via Marxists Internet Archive",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-minneapolis-an-impasse-at-city-hall",
          "heading": "An impasse at City Hall",
          "paragraphs": [
            "Van Lear took the oath in the City Hall rotunda on January 2, 1917. Eight of the twenty-six council members were Socialists. He could appoint a new police chief, Lewis Harthill, but could not persuade the council to accept his plans for a municipal food market or a new streetcar agreement. [LOCAL_MN_MPLS_MAYOR; LOCAL_MN_MPLS_PROFILE; LOCAL_MN_MPLS_HALL]",
            "That fall the street railway became the scene of a separate fight. Drivers wanted better conditions and another three cents an hour. The company granted the raise and dismissed fifty-seven men it identified as union organizers. The walkout that followed spread across Minneapolis and St. Paul. [LOCAL_MN_MPLS_STRIKE; LOCAL_MN_MPLS_STREET]"
          ],
          "image": {
            "src": "/assets/party-history/minneapolis-city-hall-sweet.jpg",
            "width": 960,
            "height": 737,
            "sourceId": "LOCAL_MN_MPLS_HALL",
            "alt": "View from above street level of the stone city and county building, with pitched roofs and a tall clock tower.",
            "caption": "Minneapolis City Hall and the county courthouse shared this building. Van Lear’s 1917 inaugural address devoted much of its attention to the street railway.",
            "credit": "Sweet Photos, Minneapolis · Historic American Buildings Survey via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-minneapolis-who-could-speak-for-labor-in-wartime",
          "heading": "Who could speak for labor in wartime?",
          "paragraphs": [
            "At a union convention in July 1917, Van Lear warned that fighting abroad could cost Americans liberties at home. In December he vetoed a measure that would have made certain antiwar statements punishable as vagrancy. The council overrode him. By the summer of 1918 he had also appeared with labor leader Samuel Gompers in support of the war effort. [LOCAL_MN_MPLS_SPEECH; LOCAL_MN_MPLS_VETO; LOCAL_MN_MPLS_ALLIANCE]",
            "His position cost him support in both directions. J. E. Meyers campaigned as the loyalist candidate and beat him by about 1,200 votes in 1918. In July 1919 the New York Call reported that Minnesota Socialists had voted to expel Van Lear for backing the war. The decision also removed the members of his Thirteenth Ward local, which had declined to try him. [LOCAL_MN_MPLS_VETO; LOCAL_MN_MPLS_WARD]"
          ],
          "image": {
            "src": "/assets/party-history/minneapolis-street-railway-strike.jpg",
            "width": 500,
            "height": 400,
            "sourceId": "LOCAL_MN_MPLS_STREET",
            "alt": "Pedestrians in coats and hats walk beside streetcars on tracks bordered by tall buildings.",
            "caption": "The streetcar dispute unfolded during the same months as the debate over wartime speech. The photograph does not establish which people in the street were on strike.",
            "credit": "Photographer unidentified · Minnesota Historical Society via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_MN_MPLS_ORGANIZE",
        "LOCAL_MN_MPLS_PROFILE",
        "LOCAL_MN_MPLS_PORTRAIT",
        "LOCAL_MN_MPLS_PRESS",
        "LOCAL_MN_MPLS_VALUATION",
        "LOCAL_MN_MPLS_MAYOR",
        "LOCAL_MN_MPLS_DOUBLE",
        "LOCAL_MN_MPLS_HALL",
        "LOCAL_MN_MPLS_STRIKE",
        "LOCAL_MN_MPLS_STREET",
        "LOCAL_MN_MPLS_SPEECH",
        "LOCAL_MN_MPLS_VETO",
        "LOCAL_MN_MPLS_ALLIANCE",
        "LOCAL_MN_MPLS_WARD"
      ],
      "relatedIds": [
        "aph-socialist-party-of-america",
        "aph-socialist-party-of-new-york-city",
        "aph-social-democratic-party-of-milwaukee",
        "aph-minnesota-farmer-labor-party"
      ],
      "timelineYear": 1916,
      "indexedPeriod": {
        "from": 1910,
        "to": 1919
      },
      "coverage": {
        "stateCodes": [
          "MN"
        ]
      }
    },
    {
      "id": "aph-socialist-party-of-los-angeles",
      "title": "Socialist Party of Los Angeles",
      "aliases": [
        "Los Angeles Socialists",
        "Job Harriman",
        "Fred C. Wheeler",
        "Fred Knerr",
        "G. W. Whitley",
        "The Coming Victory",
        "Socialist Women’s Union",
        "Llano del Rio"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "1902–1914 · organizing for city elections",
      "scopeLabel": "California · Los Angeles",
      "summary": "Los Angeles Socialists rented as many as forty meeting halls a week in 1911. They gave a waiter, a mill worker and a former labor council president places on their ticket. Their candidate for mayor, Job Harriman, led the primary. Then the electorate changed.",
      "sections": [
        {
          "id": "aph-socialist-party-of-los-angeles-a-party-looks-for-allies",
          "heading": "A party looks for allies",
          "paragraphs": [
            "Job Harriman’s face had appeared beside Eugene V. Debs’s on a national ticket in 1900. Building an alliance in Los Angeles took longer. A Union Labor slate with many Socialist candidates fared poorly in 1902. By 1905 local Socialist leaders had pulled back from cooperation with the unions. [LOCAL_CA_LA_SP_TICKET; LOCAL_CA_LA_SP_ROOTS]",
            "Restrictions on street meetings gave the two groups a common cause. Police arrested Socialist speaker Jack Wood at Seventh and Grand on July 1, 1908. Later that month union members joined Socialists and Democrats on a march to City Hall. Harriman, a lawyer who represented arrested speakers, addressed the crowd. The next March, Socialist Fred C. Wheeler challenged George Alexander in a recall election. Alexander won. [LOCAL_CA_LA_SP_ROOTS; LOCAL_LA_GGO_RECALL_NEWS; LOCAL_LA_GGO_RECALL]"
          ],
          "image": {
            "src": "/assets/party-history/los-angeles-debs-harriman-ticket.jpg",
            "width": 330,
            "height": 261,
            "sourceId": "LOCAL_CA_LA_SP_TICKET",
            "alt": "Oval portraits labeled Eugene V. Debs and Job Harriman sit side by side inside a patterned border.",
            "caption": "Harriman, at right, ran for vice president with Debs in 1900. Eleven years later he led a city ticket in Los Angeles.",
            "credit": "Illustrator unidentified · San Francisco Call via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-los-angeles-who-would-get-the-water",
          "heading": "Who would get the water?",
          "paragraphs": [
            "In May 1911 the Chicago Daily Socialist announced Harriman’s nomination for mayor. The slate that emerged with labor support included Wheeler, a carpenter, and Alexander Kane, a mill worker in San Pedro. The German-language branch selected waiter Fred Knerr. G. W. Whitley, a Black dealer in scrap goods, was another of the nine council candidates. [LOCAL_CA_LA_SP_MAY; LOCAL_CA_LA_SP_SLATE; LOCAL_CA_LA_SP_FACE]",
            "The campaign rented 35 to 40 halls a week. Harriman sometimes spoke at four in one evening. One subject was the unfinished aqueduct from the Owens Valley. Socialists wanted city customers to benefit from the water and accused land speculators of standing to gain at public expense. Their campaign paper, The Coming Victory, illustrated the charge in cartoons. [LOCAL_CA_LA_SP_PRIMARY; LOCAL_CA_LA_SP_PAPER; LOCAL_CA_LA_SP_SLATE; LOCAL_LA_GGO_HARRIMAN]"
          ],
          "image": {
            "src": "/assets/party-history/los-angeles-harriman-bain.jpg",
            "width": 960,
            "height": 1330,
            "sourceId": "LOCAL_CA_LA_SP_FACE",
            "alt": "Job Harriman in a dark suit with a high white collar, shown in three-quarter profile in a glass negative.",
            "caption": "Harriman’s campaign brought the fight over union organizing into a debate over who would benefit from public construction.",
            "credit": "Bain News Service · Library of Congress, item 2014686407, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-los-angeles-a-different-electorate-in-december",
          "heading": "A different electorate in December",
          "paragraphs": [
            "An Oregon newspaper reported 19,833 votes for Harriman at ten on the morning after the October 31 primary. Historian Daniel Johnson gives the later count as 20,183 for Harriman and 16,790 for Alexander. Harriman led but fell short of a majority. The two men would face each other again in five weeks. [LOCAL_CA_LA_SP_EARLY; LOCAL_CA_LA_SP_PRIMARY]",
            "California voters had approved woman suffrage in October. The Socialist Women’s Union helped women register for the December election. On the other side, the Women’s Progressive League sent organizers door to door, especially in the western precincts where Alexander was strong. Both campaigns knew that thousands of people who had missed the primary could now vote. [LOCAL_CA_LA_SP_NOVEMBER; LOCAL_CA_LA_SP_VOTE; LOCAL_LA_GGO_WOMEN_VOTERS]"
          ],
          "image": {
            "src": "/assets/party-history/los-angeles-harriman-primary-1911.jpg",
            "width": 1433,
            "height": 2010,
            "sourceId": "LOCAL_CA_LA_SP_EARLY",
            "alt": "The upper right headline reports the Socialist lead in Los Angeles and suggests that women may elect him in December.",
            "caption": "The Daily Capital Journal printed an early count alongside its speculation about women voters. The two candidates still had a registration campaign to run.",
            "credit": "Daily Capital Journal, Salem, Oregon, p. 1 · University of Oregon Libraries",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-los-angeles-four-days-before-the-runoff",
          "heading": "Four days before the runoff",
          "paragraphs": [
            "Harriman was one of the lawyers for the McNamara brothers. On December 1, James admitted setting the bomb that destroyed the Los Angeles Times building in 1910. John admitted bombing the Llewellyn Iron Works. The pleas stunned union supporters who had raised money for the defense. [LOCAL_CA_LA_SP_BOMB; LOCAL_CA_LA_SP_MAY; LOCAL_LA_GGO_HARRIMAN]",
            "On December 5 Alexander won. Johnson counts 85,739 votes for the incumbent and 51,796 for Harriman. Reporters pointed to the guilty pleas. Johnson also found differences in registration between neighborhoods as well as differences in turnout. Precinct totals alone cannot tell us how individual women voted or who changed a vote in the last four days. [LOCAL_CA_LA_SP_RESULT; LOCAL_CA_LA_SP_VOTE; LOCAL_LA_GGO_ELECTION_ROSTER]"
          ],
          "image": {
            "src": "/assets/party-history/los-angeles-times-rubble-1910.jpg",
            "width": 500,
            "height": 285,
            "sourceId": "LOCAL_CA_LA_SP_BOMB",
            "alt": "Rubble fills part of the street beside the damaged Times building. A ladder leans against the surviving corner.",
            "caption": "This postcard shows the site of the October 1910 bombing. The guilty pleas came fourteen months later, in the final week of the 1911 election.",
            "credit": "Photographer unidentified · contemporary postcard via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-los-angeles-a-second-campaign-and-a-cooperative",
          "heading": "A second campaign and a cooperative",
          "paragraphs": [
            "Harriman tried for mayor once more in 1913. This time he finished third in the primary. He then helped launch a cooperative community at Llano del Rio in the Antelope Valley. The first settlers arrived in May 1914 and lived in tents. [LOCAL_LA_GGO_CAMPAIGN_CARD; LOCAL_CA_LA_SP_LLANO]",
            "A July advertisement sought 900 recruits. The Mescal Water and Land Company promised a share in the enterprise to every member and invited replies to its president, Job Harriman. Its address was still in downtown Los Angeles. [LOCAL_CA_LA_SP_NOTICE; LOCAL_CA_LA_SP_LLANO]"
          ],
          "image": {
            "src": "/assets/party-history/los-angeles-llano-colonists-wanted.jpg",
            "width": 960,
            "height": 1241,
            "sourceId": "LOCAL_CA_LA_SP_NOTICE",
            "alt": "Colonists Wanted ad for Llano del Rio seeks 900 recruits, offers shares to members and names Job Harriman as president of the company.",
            "caption": "The appeal for settlers appeared in The Western Comrade. Llano del Rio was a separate cooperative venture that drew on Harriman’s political contacts.",
            "credit": "Mescal Water and Land Company · The Western Comrade, p. 31, digital preparation by Tim Davenport via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_CA_LA_SP_TICKET",
        "LOCAL_CA_LA_SP_ROOTS",
        "LOCAL_LA_GGO_RECALL_NEWS",
        "LOCAL_LA_GGO_RECALL",
        "LOCAL_CA_LA_SP_MAY",
        "LOCAL_CA_LA_SP_SLATE",
        "LOCAL_CA_LA_SP_FACE",
        "LOCAL_CA_LA_SP_PRIMARY",
        "LOCAL_CA_LA_SP_PAPER",
        "LOCAL_LA_GGO_HARRIMAN",
        "LOCAL_CA_LA_SP_EARLY",
        "LOCAL_CA_LA_SP_NOVEMBER",
        "LOCAL_CA_LA_SP_VOTE",
        "LOCAL_LA_GGO_WOMEN_VOTERS",
        "LOCAL_CA_LA_SP_BOMB",
        "LOCAL_CA_LA_SP_RESULT",
        "LOCAL_LA_GGO_ELECTION_ROSTER",
        "LOCAL_LA_GGO_CAMPAIGN_CARD",
        "LOCAL_CA_LA_SP_LLANO",
        "LOCAL_CA_LA_SP_NOTICE"
      ],
      "relatedIds": [
        "aph-good-government-organization-of-los-angeles",
        "aph-socialist-party-of-america",
        "aph-social-democratic-party-of-haverhill"
      ],
      "timelineYear": 1911,
      "indexedPeriod": {
        "from": 1902,
        "to": 1914
      },
      "coverage": {
        "stateCodes": [
          "CA"
        ]
      }
    },
    {
      "id": "aph-socialist-party-of-new-york-city",
      "title": "Socialist Party of New York City",
      "aliases": [
        "New York City Socialists",
        "Local New York",
        "Meyer London",
        "Morris Hillquit",
        "Algernon Lee",
        "B. Charney Vladeck",
        "Charles Solomon",
        "August Claessens",
        "Samuel Orr",
        "Louis Waldman",
        "Samuel DeWitt",
        "Socialist aldermen"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "1914–1920 · Congress, City Hall and the Assembly",
      "scopeLabel": "New York · New York City",
      "summary": "Morris Hillquit lost the 1917 race for mayor, but seven Socialists won places on the Board of Aldermen. Their files tell a story of school lunches, housing and coal deliveries. In Albany, five other New York City Socialists had to fight for the right to take their seats.",
      "sections": [
        {
          "id": "aph-socialist-party-of-new-york-city-whose-vote-was-it-in-congress",
          "heading": "Whose vote was it in Congress?",
          "paragraphs": [
            "Meyer London had helped lead New York’s garment workers in their 1910 strike. Elected to Congress in 1914, the lawyer faced a question his supporters could not settle at the ballot box. When a bill came up in Washington, how closely did a Socialist representative have to follow the party’s instructions? [LOCAL_NY_NYC_SP_HOUSE; LOCAL_NY_NYC_SP_BOUDIN]",
            "Writing in January 1916, Louis B. Boudin criticized London’s independence over a war tax and a peace resolution. Party newspapers could celebrate the same man at election time. That November The American Socialist shared its front page between London’s reelection and the election of a machinist as mayor of Minneapolis. [LOCAL_NY_NYC_SP_BOUDIN; LOCAL_NY_NYC_SP_THREE; LOCAL_MN_MPLS_DOUBLE]"
          ],
          "image": {
            "src": "/assets/party-history/new-york-socialists-maurer-hillquit-london.jpg",
            "width": 330,
            "height": 290,
            "sourceId": "LOCAL_NY_NYC_SP_THREE",
            "alt": "James Maurer, Morris Hillquit and Meyer London stand outdoors in long dark coats, with a low hedge behind them.",
            "caption": "James Maurer, Morris Hillquit and Meyer London, from left, in a photograph published by the New York Call in January 1916.",
            "credit": "Photographer unidentified · New York Call, scanned by Tim Davenport via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-new-york-city-two-nights-at-madison-square-garden",
          "heading": "Two nights at Madison Square Garden",
          "paragraphs": [
            "At his September 23, 1917 campaign opening, Socialist mayoral nominee Morris Hillquit called for peace in Europe. His speech also offered an answer to rising food prices in New York. He wanted the city to buy directly from producers. He proposed building apartments at affordable rents and hiring enough teachers to give children individual attention. [LOCAL_NY_NYC_SP_CALL; LOCAL_NY_NYC_SP_PORTRAIT]",
            "Hillquit returned to the Garden on October 31. The New York Tribune reported that federal agents and stenographers attended. The crowd applauded calls for peace and for woman suffrage. As the election approached, an opponent could turn even the question of when peace would come into an attack on a candidate’s loyalty. [LOCAL_NY_NYC_SP_TRIBUNE; LOCAL_NY_NYC_SP_CARTOON]"
          ],
          "image": {
            "src": "/assets/party-history/new-york-hillquit-underwood.jpg",
            "width": 960,
            "height": 1554,
            "sourceId": "LOCAL_NY_NYC_SP_PORTRAIT",
            "alt": "Studio portrait of Morris Hillquit with short dark hair and a mustache, in a dark suit and tie.",
            "caption": "The Library of Congress dates this portrait to the decade in which Hillquit campaigned for mayor.",
            "credit": "Underwood & Underwood · Library of Congress, cph.3c32339, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-new-york-city-a-third-place-finish-and-seven-other-victories",
          "heading": "A third-place finish and seven other victories",
          "paragraphs": [
            "Two days before the election, a New York Times cartoon imagined the German emperor waiting for the result. The drawing implied that a defeat for incumbent John Purroy Mitchel would please Germany. It targeted both Hillquit and his Democratic rival, John Hylan. [LOCAL_NY_NYC_SP_CARTOON; LOCAL_NY_NYC_SP_COUNT]",
            "Hylan won on November 6. In a historical table compiled by Paul Rhode and Koleman Strumpf, Mitchel took second place with 155,497 votes and Hillquit third with 145,332. The party still had an election night to celebrate. It won seven seats on the Board of Aldermen, and Jacob Panken won a municipal judgeship. [LOCAL_NY_NYC_SP_COUNT; LOCAL_NY_NYC_SP_HERALD; LOCAL_NY_NYC_SP_FILES; LOCAL_NY_NYC_SP_PAMPHLET]"
          ],
          "image": {
            "src": "/assets/party-history/new-york-marcus-election-cartoon.png",
            "width": 960,
            "height": 734,
            "sourceId": "LOCAL_NY_NYC_SP_CARTOON",
            "alt": "The Kaiser lifts a calendar page to New York’s November 6 election. A poster behind him favors Hillquit or Hylan. Papers on his desk announce victories in Italy.",
            "caption": "In the original caption, the crown prince asks about more victories. His father says he will have to wait until Tuesday. Marcus drew the cartoon for the Sunday New York Times.",
            "credit": "Marcus · The New York Times via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-new-york-city-what-the-aldermen-did-with-seven-seats",
          "heading": "What the aldermen did with seven seats",
          "paragraphs": [
            "The Socialist delegation included Algernon Lee and B. Charney Vladeck. It employed Charles Solomon as executive secretary and Evans Clark as director. Clark and Solomon published a report on the first six months, covering the ice trade, rents, community gardens and day nurseries. [LOCAL_NY_NYC_SP_FILES; LOCAL_NY_NYC_SP_PAMPHLET]",
            "The delegation’s surviving papers let readers follow the work behind those headings. On reel 11 of the Tamiment collection, file 5 covers coal distribution in the winter and spring of 1918. File 13 holds meeting minutes, file 17 covers school lunches and file 18 takes up the question of who should own the subways. [LOCAL_NY_NYC_SP_REEL; LOCAL_NY_NYC_SP_FILES]"
          ]
        },
        {
          "id": "aph-socialist-party-of-new-york-city-five-districts-vote-twice",
          "heading": "Five districts vote twice",
          "paragraphs": [
            "The struggle in the state Assembly involved a different set of seats. On January 7, 1920, the Assembly voted 140 to 6 to suspend five Socialists elected by city districts. Former governor Charles Evans Hughes challenged the decision. After hearings, the Assembly expelled all five on April 1. [LOCAL_NY_NYC_SP_FIRST; LOCAL_NY_NYC_SP_RULING; LOCAL_NY_NYC_SP_DAILY]",
            "On September 16, voters in Manhattan, Brooklyn and the Bronx returned all five in a special election. The Assembly refused to seat Louis Waldman, August Claessens and Charles Solomon. It admitted Samuel Orr and Samuel DeWitt, who resigned in solidarity with the other three. [LOCAL_NY_NYC_SP_DISTRICTS; LOCAL_NY_NYC_SP_RULING]"
          ],
          "image": {
            "src": "/assets/party-history/new-york-five-suspended-assemblymen.jpg",
            "width": 960,
            "height": 348,
            "sourceId": "LOCAL_NY_NYC_SP_DAILY",
            "alt": "From left, Samuel Orr, August Claessens, Samuel DeWitt, Charles Solomon and Louis Waldman stand in overcoats. Four wear hats.",
            "caption": "The Daily News published this photograph during the hearings. The five had been suspended in January. The Assembly voted to expel them in April.",
            "credit": "Photographer unidentified · Daily News, New York, cropped newspaper image via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_NY_NYC_SP_HOUSE",
        "LOCAL_NY_NYC_SP_BOUDIN",
        "LOCAL_NY_NYC_SP_THREE",
        "LOCAL_MN_MPLS_DOUBLE",
        "LOCAL_NY_NYC_SP_CALL",
        "LOCAL_NY_NYC_SP_PORTRAIT",
        "LOCAL_NY_NYC_SP_TRIBUNE",
        "LOCAL_NY_NYC_SP_CARTOON",
        "LOCAL_NY_NYC_SP_COUNT",
        "LOCAL_NY_NYC_SP_HERALD",
        "LOCAL_NY_NYC_SP_FILES",
        "LOCAL_NY_NYC_SP_PAMPHLET",
        "LOCAL_NY_NYC_SP_REEL",
        "LOCAL_NY_NYC_SP_FIRST",
        "LOCAL_NY_NYC_SP_RULING",
        "LOCAL_NY_NYC_SP_DAILY",
        "LOCAL_NY_NYC_SP_DISTRICTS"
      ],
      "relatedIds": [
        "aph-socialist-party-of-america",
        "aph-socialist-party-of-minneapolis",
        "aph-socialist-party-of-schenectady",
        "aph-socialist-party-of-reading"
      ],
      "timelineYear": 1917,
      "indexedPeriod": {
        "from": 1914,
        "to": 1920
      },
      "coverage": {
        "stateCodes": [
          "NY"
        ]
      }
    },
    {
      "id": "aph-socialist-party-of-texas",
      "title": "Socialist Party of Texas",
      "aliases": [
        "Texas Socialists",
        "Reddin Andrews",
        "E. R. Meitzen",
        "E. O. Meitzen",
        "Thomas A. Hickey",
        "Red Tom Hickey",
        "The Rebel",
        "Hallettsville Socialists",
        "Smith County Socialists"
      ],
      "sectionId": "aph-section-socialist-labor-and-liberation-parties",
      "dateLabel": "1904–1917 · farm organizing and the vote for governor",
      "scopeLabel": "Texas · Hallettsville, Waco, Tyler and the statewide ticket",
      "summary": "A Baptist preacher and a printer each finished second for governor of Texas on the Socialist ticket. Readers of a fifty-cent weekly in Hallettsville could follow the campaigns and learn what to do when a landlord wanted another share of their cotton.",
      "sections": [
        {
          "id": "aph-socialist-party-of-texas-a-weekly-for-a-scattered-party",
          "heading": "A weekly for a scattered party",
          "paragraphs": [
            "Former Populists helped organize a Social Democratic convention in Texas in 1904. By 1906 the group used the name Socialist Party of Texas. A separate Socialist Labor Party also ran for governor. The two labels would appear side by side in the returns. [LOCAL_TX_SPT_PARTY; LOCAL_TX_SPT_TABLE]",
            "Thomas A. Hickey and E. O. Meitzen put out The Rebel in Hallettsville beginning in 1911. The paper offered a year’s subscription for fifty cents. Land disputes shared space with arguments over prohibition, election instructions and reports from distant locals. The Handbook of Texas puts circulation at 17,000 in 1912. [LOCAL_TX_SPT_REBEL; LOCAL_TX_SPT_EDITOR; LOCAL_TX_SPT_SHELF; LOCAL_TX_SPT_FRONT; LOCAL_TX_SPT_ISSUE]"
          ],
          "image": {
            "src": "/assets/party-history/texas-rebel-land-front.jpg",
            "width": 960,
            "height": 1514,
            "sourceId": "LOCAL_TX_SPT_FRONT",
            "alt": "On the front page of The Rebel, the headline Gigantic Land Graft runs beside a column about prohibition.",
            "caption": "This February 1913 issue gave the largest headline to an accusation of land fraud. Hickey listed single and club subscription prices in the masthead.",
            "credit": "T. A. Hickey, editor · The Rebel, p. 1, University of Texas at San Antonio Libraries via DPLA and Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-texas-one-bale-in-four-or-one-in-three",
          "heading": "One bale in four or one in three",
          "paragraphs": [
            "On a farm where rent came out of the harvest, the difference between a quarter and a third mattered. Hickey described a customary arrangement in which tenants gave up a third of their grain and a quarter of their cotton. Some owners now wanted a third of the cotton too, or extra cash for each acre. [LOCAL_TX_SPT_RENT; LOCAL_TX_SPT_HINE]",
            "Hickey used his newspaper to call for a renters’ organization. On November 4, 1911, he joined delegates from twenty-four counties at a labor hall in Waco. In his account, some delegates paid a dollar for a hotel room and others slept in wagon yards. He helped draft the rules. [LOCAL_TX_SPT_TILL; LOCAL_TX_SPT_RENT]"
          ],
          "image": {
            "src": "/assets/party-history/texas-tenant-family-hine.jpg",
            "width": 960,
            "height": 657,
            "sourceId": "LOCAL_TX_SPT_HINE",
            "alt": "Adults and children stand beside a wooden farmhouse. A rider on a horse is at left and a second horse is at right.",
            "caption": "Hine documented a family working a rented Texas farm in 1913. Their voting preferences are unknown.",
            "credit": "Lewis Wickes Hine · National Child Labor Committee Collection, Library of Congress, cph.3a29822, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-texas-fifteen-cents-a-quarter",
          "heading": "Fifteen cents a quarter",
          "paragraphs": [
            "The Renters’ Union of North America charged fifty cents to join and fifteen cents a quarter. It wanted to cap rent at the older crop shares and end extra charges. The union and the Socialist Party were separate organizations. Hickey thought that helping Democratic tenants organize made them more willing to listen to a Socialist. [LOCAL_TX_SPT_DUE; LOCAL_TX_SPT_RENT]",
            "In Tyler, the party sponsored a reading room on the south side of the square. The town hosted three Socialist encampments. Historian Vicki Betts found some of the strongest support elsewhere in Smith County, in rural precincts where the Socialist vote sometimes reached half the total. [LOCAL_TX_SPT_TYLER; LOCAL_TX_SPT_DUE]"
          ],
          "image": {
            "src": "/assets/party-history/texas-renters-dues-cotton.jpg",
            "width": 1386,
            "height": 2010,
            "sourceId": "LOCAL_TX_SPT_DUE",
            "alt": "A photograph of workers bending over rows of cotton sits below two columns describing the union’s rent demands and dues.",
            "caption": "The journal printed the union’s terms above a photograph of the harvest. Hickey identified E. O. Meitzen as secretary-treasurer in Hallettsville.",
            "credit": "Text by T. A. Hickey, photographer unidentified · International Socialist Review, p. 244, Google scan via Marxists Internet Archive",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-texas-a-minister-runs-for-governor",
          "heading": "A minister runs for governor",
          "paragraphs": [
            "Reddin Andrews had been a Baptist minister and president of Baylor University. He saw a common ethic in Christianity and socialism. On the eve of the 1912 election, he used his column in The Rebel to defend votes for women and oppose poll taxes. Hickey ran for lieutenant governor. [LOCAL_TX_SPT_ANDREWS; LOCAL_TX_SPT_COLUMN; LOCAL_TX_SPT_EDITOR]",
            "Democrat O. B. Colquitt won the governor’s race. Andrews took second with 25,258 votes, ahead of Republican C. W. Johnson’s 23,089. Another 308 votes went to K. E. Choate, the Socialist Labor candidate. The Almanac lists the two tickets on separate lines. [LOCAL_TX_SPT_TABLE; LOCAL_TX_SPT_RETURNS; LOCAL_TX_SPT_PARTY]"
          ],
          "image": {
            "src": "/assets/party-history/texas-andrews-note-comment.jpg",
            "width": 960,
            "height": 1499,
            "sourceId": "LOCAL_TX_SPT_COLUMN",
            "alt": "Reddin Andrews’s Note and Comment column wraps around an advertisement headed Socialists! offering law study at home.",
            "caption": "Andrews’s comments on suffrage share the page with an offer of correspondence courses directed at Socialist readers.",
            "credit": "Column by Reddin Andrews · The Rebel, p. 4, University of Texas at San Antonio Libraries via DPLA and Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-socialist-party-of-texas-two-meitzens-on-the-same-page",
          "heading": "Two Meitzens on the same page",
          "paragraphs": [
            "In May 1914 The Rebel instructed organizers to publish their precinct chairmen’s names. Precinct meetings would take place on July 25 and county conventions on August 1. Participants had to have paid the poll tax or qualify for an exemption. In October, E. O. Meitzen signed a renters’ petition for relief from debt. The same page named printer E. R. Meitzen as the candidate for governor. [LOCAL_TX_SPT_RULES; LOCAL_TX_SPT_ISSUE]",
            "Democrat James Ferguson won. E. R. Meitzen finished second with 24,977 votes. Although that was 281 fewer than Andrews had received, the Socialist share rose from 8.39 to 11.59 percent as the total vote fell from 301,157 to 215,490. Meitzen drew 14,580 votes in 1916. The next year the federal government denied The Rebel access to the mail, ending the weekly’s run. [LOCAL_TX_SPT_TABLE; LOCAL_TX_SPT_RETURNS; LOCAL_TX_SPT_EDITOR; LOCAL_TX_SPT_REBEL]"
          ],
          "image": {
            "src": "/assets/party-history/texas-rebel-election-edition.jpg",
            "width": 1224,
            "height": 1961,
            "sourceId": "LOCAL_TX_SPT_ISSUE",
            "alt": "The Rebel prints Eugene V. Debs’s campaign appeal beside a Renters’ Union petition asking Governor Colquitt for a six-month stay on debt collection.",
            "caption": "Debs made the case for voting Socialist. In the adjoining column E. O. Meitzen asked the governor to call legislators together for immediate relief.",
            "credit": "Eugene V. Debs and E. O. Meitzen · The Rebel, election edition, p. 1, edited by T. A. Hickey, via Marxists Internet Archive",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_TX_SPT_PARTY",
        "LOCAL_TX_SPT_TABLE",
        "LOCAL_TX_SPT_REBEL",
        "LOCAL_TX_SPT_EDITOR",
        "LOCAL_TX_SPT_SHELF",
        "LOCAL_TX_SPT_FRONT",
        "LOCAL_TX_SPT_ISSUE",
        "LOCAL_TX_SPT_RENT",
        "LOCAL_TX_SPT_HINE",
        "LOCAL_TX_SPT_TILL",
        "LOCAL_TX_SPT_DUE",
        "LOCAL_TX_SPT_TYLER",
        "LOCAL_TX_SPT_ANDREWS",
        "LOCAL_TX_SPT_COLUMN",
        "LOCAL_TX_SPT_RETURNS",
        "LOCAL_TX_SPT_RULES"
      ],
      "relatedIds": [
        "aph-peoples-party-of-texas",
        "aph-socialist-party-of-oklahoma",
        "aph-socialist-party-of-america",
        "aph-socialist-labor-party"
      ],
      "timelineYear": 1914,
      "indexedPeriod": {
        "from": 1904,
        "to": 1917
      },
      "coverage": {
        "stateCodes": [
          "TX"
        ]
      }
    },
    {
      "id": "aph-peoples-party-of-washington",
      "title": "People’s Party of Washington",
      "aliases": [
        "Washington State Populists",
        "Washington Populist Party",
        "People’s Party of Washington State",
        "John Rankin Rogers",
        "John R. Rogers",
        "Barefoot Schoolboy Act",
        "Ellensburg fusion conventions",
        "Washington fusion ticket of 1896"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "1893–1901 · school finance, fusion and the election of John Rogers",
      "scopeLabel": "Washington · Puyallup, Ellensburg and Olympia",
      "summary": "How much should a child’s schooling depend on the wealth of the county? A Puyallup legislator won a statewide school tax, then headed a ticket that brought three parties to power in Olympia.",
      "sections": [
        {
          "id": "aph-peoples-party-of-washington-six-dollars-for-each-child",
          "heading": "Six dollars for each child",
          "paragraphs": [
            "In the 1890s two counties could tax themselves to support schools and come up with very different amounts per child. John R. Rogers of Puyallup was one of a growing group of Populists in the legislature. He wanted the state to put some of its taxing power behind children in districts with little taxable property. [LOCAL_WA_POP_SEATS; LOCAL_WA_POP_SCHOOL]",
            "Rogers sponsored House Bill 67 in 1895. The state would add a property levy to interest from its school fund with a target of six dollars for each child of school age. The law capped the levy at four mills, or four dollars per thousand dollars of assessed value. County officials counted children of school age, including those who did not attend. [LOCAL_WA_POP_ACT; LOCAL_WA_POP_SCHOOL]",
            "Seattle, Tacoma and Spokane resisted paying more toward schools outside the cities, according to historian Edmond Meany. By the time Rogers ran for governor, the Barefoot Schoolboy Act gave him a concrete example of what the state could do for rural districts. [LOCAL_WA_POP_CITIES; LOCAL_WA_POP_SCHOOL]"
          ],
          "image": {
            "src": "/assets/party-history/washington-school-fund-chapter-68.jpg",
            "width": 1450,
            "height": 1121,
            "sourceId": "LOCAL_WA_POP_ACT",
            "alt": "Two pages of session laws. Chapter 68 begins on the left and the six-dollar figure appears at the top of the right page.",
            "caption": "The amount applied to the statewide calculation. The same law limited how much the state could levy to reach it.",
            "credit": "Washington State Legislature · Session Laws of 1895, chapter 68",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-washington-a-nomination-to-bargain-with",
          "heading": "A nomination to bargain with",
          "paragraphs": [
            "As the 1896 election approached, some Populists wanted their own ticket. Others saw a chance to defeat the Republicans by working with Democrats and with Republicans who had broken away over the coinage of silver. All three groups held conventions in Ellensburg. Each still had its own delegates and its own platform. [LOCAL_WA_POP_ELLENSBURG; LOCAL_WA_POP_PLATFORM]",
            "An August dispatch from Ellensburg describes the bargain in terms of one seat. Populists agreed that the Democrats could nominate a candidate for Congress. The allies put their shared slate on the ballot as the People’s Party. A count of offices won under that heading would include allies who had never joined the Populist organization. [LOCAL_WA_POP_AGREEMENT; LOCAL_WA_POP_SEATS]"
          ],
          "image": {
            "src": "/assets/party-history/moro-observer-ellensburg-fusion.jpg",
            "width": 1450,
            "height": 1947,
            "sourceId": "LOCAL_WA_POP_AGREEMENT",
            "alt": "The Moro Observer front page, with a short Ellensburg dispatch set among columns of regional news.",
            "caption": "Readers across the Columbia River learned how a congressional nomination helped settle the dispute over the Washington ticket.",
            "credit": "Moro Observer · University of Oregon Libraries, Historic Oregon Newspapers",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-washington-where-the-coalition-split-on-freight-rates",
          "heading": "Where the coalition split on freight rates",
          "paragraphs": [
            "On November 3 the alliance elected John Rankin Rogers governor, sent James Hamilton Lewis and William Carey Jones to the U.S. House and took the state legislature. At the time legislators chose U.S. senators. They selected George Turner, a Silver Republican from Spokane. [LOCAL_WA_POP_FUSION; LOCAL_WA_POP_ROGERS]",
            "The Populists had promised cheaper shipping, free textbooks and a vote on women’s suffrage. The school bill passed without the promised books. In the state Senate ten members of the coalition joined Republicans to defeat a proposal for a railroad commission and a maximum freight rate of $3.75 a ton. The substitute allowed $4.25 and left out the commission. [LOCAL_WA_POP_PLATFORM; LOCAL_WA_POP_FREIGHT; LOCAL_WA_POP_RATES]"
          ],
          "image": {
            "src": "/assets/party-history/washington-john-rankin-rogers-1902.jpg",
            "width": 960,
            "height": 1180,
            "sourceId": "LOCAL_WA_POP_ROGERS",
            "alt": "Printed portrait of John Rankin Rogers in a dark coat, with a high collar, gray hair and a short beard.",
            "caption": "Rogers could count on his allies for the election. Their votes on a freight bill were a different matter.",
            "credit": "American Monthly Review of Reviews · Washington State Archives, via Wikimedia Commons · photographer unidentified",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-washington-two-neighboring-desks-in-washington-d-c",
          "heading": "Two neighboring desks in Washington, D.C.",
          "paragraphs": [
            "Look at the right edge of the Senate plan for December 1897. The third curved row of desks ends with numbers 70 and 71. The alphabetical key puts George Turner of Washington at 70 and Henry Heitfeld of Idaho at 71. Two state legislatures had sent men from different political backgrounds to sit side by side. [LOCAL_WA_POP_DESKS; LOCAL_WA_POP_FUSION; LOCAL_ID_SR_ROLL]",
            "The printer used small capitals for both men, the style the key assigns to Populists. The Senate’s later list of minor parties distinguishes Turner as a Silver Republican and Heitfeld as a Populist. The seating plan tells us how Congress grouped them that winter. The separate labels help explain who sent them there. [LOCAL_WA_POP_DESKS; APH_SYS03; LOCAL_WA_POP_FUSION]"
          ],
          "image": {
            "src": "/assets/party-history/senate-1897-turner-heitfeld.jpg",
            "width": 1450,
            "height": 1875,
            "sourceId": "LOCAL_WA_POP_DESKS",
            "alt": "Numbered semicircles of Senate desks above a roster. George Turner at 70 and Henry Heitfeld at 71 sit together on the right.",
            "caption": "Find Turner in the right column and Heitfeld in the middle. Their desk numbers meet at the end of the same row.",
            "credit": "Official Congressional Directory, compiled by L. A. Coolidge · U.S. Government Printing Office, via the U.S. Senate",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-washington-rogers-wins-again-as-his-allies-lose-ground",
          "heading": "Rogers wins again as his allies lose ground",
          "paragraphs": [
            "In 1898 the allies ran under the Democratic name. Republicans regained the state House, and voters rejected both the suffrage amendment and the proposed change in taxation. Looking for the words People’s Party on the ballot that year would miss the continuing cooperation between the three groups. [LOCAL_WA_POP_SEATS; LOCAL_WA_POP_REVERSE; LOCAL_WA_POP_FUSION]",
            "Rogers won a second term in 1900 while Republicans won the other state offices. When he died in December 1901, the Morning Oregonian identified him as a Democrat and described his renomination by the fusion convention. His career lasted longer than the coalition’s control of Olympia. [LOCAL_WA_POP_RETURN; LOCAL_WA_POP_OBIT]"
          ],
          "image": {
            "src": "/assets/party-history/oregonian-rogers-obituary-1901.jpg",
            "width": 1450,
            "height": 1942,
            "sourceId": "LOCAL_WA_POP_OBIT",
            "alt": "The headline Gov. Rogers Is Dead appears near the top left of the news columns, with a large portrait to the right.",
            "caption": "The newspaper looked back at the elections of 1896 and 1900 as it reported the governor’s death.",
            "credit": "Morning Oregonian · University of Oregon Libraries, Historic Oregon Newspapers · portrait maker unidentified",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_WA_POP_SEATS",
        "LOCAL_WA_POP_SCHOOL",
        "LOCAL_WA_POP_ACT",
        "LOCAL_WA_POP_CITIES",
        "LOCAL_WA_POP_ELLENSBURG",
        "LOCAL_WA_POP_PLATFORM",
        "LOCAL_WA_POP_AGREEMENT",
        "LOCAL_WA_POP_FUSION",
        "LOCAL_WA_POP_ROGERS",
        "LOCAL_WA_POP_FREIGHT",
        "LOCAL_WA_POP_RATES",
        "LOCAL_WA_POP_DESKS",
        "LOCAL_ID_SR_ROLL",
        "APH_SYS03",
        "LOCAL_WA_POP_REVERSE",
        "LOCAL_WA_POP_RETURN",
        "LOCAL_WA_POP_OBIT"
      ],
      "relatedIds": [
        "aph-peoples-party-or-populist-party",
        "aph-peoples-party-of-seattle",
        "aph-peoples-party-of-idaho",
        "aph-peoples-party-of-oregon"
      ],
      "timelineYear": 1896,
      "indexedPeriod": {
        "from": 1893,
        "to": 1901
      },
      "coverage": {
        "stateCodes": [
          "WA"
        ]
      }
    },
    {
      "id": "aph-peoples-party-of-oregon",
      "title": "People’s Party of Oregon",
      "aliases": [
        "Oregon Populists",
        "Oregon Populist Party",
        "Oregon People’s Party",
        "Nathan Pierce",
        "William S. U’Ren",
        "William Simon U'Ren",
        "W. S. U'Ren",
        "Lane County Populists",
        "Will R. King",
        "Oregon hold-up legislature"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "1892–1902 · from the county platform to the initiative and referendum",
      "scopeLabel": "Oregon · Medford, Eugene, Oregon City and Salem",
      "summary": "A Medford newspaper printed Nathan Pierce’s name among four candidates for presidential elector. Two years later he was running for governor. Another demand on the Populist ticket outlasted both campaigns and changed how Oregonians make laws.",
      "sections": [
        {
          "id": "aph-peoples-party-of-oregon-the-governor-and-the-farm-alliance",
          "heading": "The governor and the farm alliance",
          "paragraphs": [
            "Oregon’s Populists could claim a sitting governor as a supporter before they ever ran a candidate of their own for that office. Sylvester Pennoyer had won reelection as a Democrat in 1890 with the backing of the Union Party. He supported a secret ballot and an investigation of the way the state handled its land. [LOCAL_OR_POP_HISTORY; LOCAL_OR_POP_ROLL; LOCAL_OR_POP_PENNOYER]",
            "By 1892 Pennoyer had moved toward the Populists. Farmers’ Alliance members and the Knights of Labor helped form the Oregon People’s Party. Its organizers could draw on farm and labor meetings where members already knew how to adopt a platform, choose delegates and carry an argument into print. [LOCAL_OR_POP_HISTORY; LOCAL_OR_POP_COUNTY; LOCAL_OR_POP_TICKET]"
          ],
          "image": {
            "src": "/assets/party-history/oregon-sylvester-pennoyer-hannon.png",
            "width": 317,
            "height": 423,
            "sourceId": "LOCAL_OR_POP_PENNOYER",
            "alt": "Sylvester Pennoyer sits in a dark suit and bow tie, his face turned slightly to the left.",
            "caption": "Pennoyer won his two terms as a Democrat. His later support for Populism helps explain why party labels alone can miss a change of allegiance.",
            "credit": "Photographer unidentified · Hannon Library, Southern Oregon University, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-oregon-four-electors-and-two-portraits",
          "heading": "Four electors and two portraits",
          "paragraphs": [
            "In September 1892 the Southern Oregon Mail gave James B. Weaver of Iowa and James G. Field of Virginia the top of its first editorial column. Beneath the candidates for president and vice president, the paper listed the four men seeking to represent Oregon in the Electoral College. The first was Nathan Pierce of Umatilla County. [LOCAL_OR_POP_TICKET]",
            "Oregon split its four electoral votes. Three went to Republican Benjamin Harrison and one to Weaver. Across the state line, Weaver carried all three of Idaho’s votes. A national ticket could produce very different outcomes in neighboring states. [APH_AGR49]"
          ],
          "image": {
            "src": "/assets/party-history/medford-mail-weaver-field-1892.jpg",
            "width": 1450,
            "height": 1892,
            "sourceId": "LOCAL_OR_POP_TICKET",
            "alt": "Two printed portraits of Weaver and Field appear one above the other below the first column’s list of Oregon electors.",
            "caption": "The portraits made the national candidates recognizable. The list above them told Medford readers who would represent the ticket in Oregon.",
            "credit": "Southern Oregon Mail · University of Oregon Libraries, Historic Oregon Newspapers · portrait artists unidentified",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-oregon-how-to-vote-for-nathan-pierce",
          "heading": "How to vote for Nathan Pierce",
          "paragraphs": [
            "Two years later Pierce appeared on a different line. A sample ballot printed in Oregon City gave voters four names for governor and told them to cancel three. A voter backing Pierce would strike out William Galloway, James Kennedy and William P. Lord. Lord, the Republican, won statewide. [LOCAL_OR_POP_BALLOT; LOCAL_OR_POP_ROLL]",
            "Farther south, delegates meeting at the courthouse in Eugene put a different question to their neighbors. Why should electing an official exhaust a citizen’s say in public affairs? The Lane County platform called for direct election of officials and for voters to be able to propose and decide measures themselves. [LOCAL_OR_POP_COUNTY]"
          ],
          "image": {
            "src": "/assets/party-history/oregon-city-precinct-ballot-1894.jpg",
            "width": 1281,
            "height": 2010,
            "sourceId": "LOCAL_OR_POP_BALLOT",
            "alt": "Facsimile headed Official Ballot for Oregon City Precinct No. 1, with offices in two columns and four names under governor.",
            "caption": "This newspaper sample appeared three days before the election. It tells voters how many names to cross out in each contest.",
            "credit": "Oregon City Enterprise · University of Oregon Libraries, Historic Oregon Newspapers",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-oregon-a-meeting-in-the-statehouse-basement",
          "heading": "A meeting in the statehouse basement",
          "paragraphs": [
            "In January 1897 the Daily Capital Journal reported that William S. U’Ren had called the People’s Party members into a basement room at the statehouse. A Milwaukie lawyer with ties to the Farmers’ Alliance, U’Ren represented Clackamas County. The two major parties were divided, and the Populists had votes that could decide who organized the House. [LOCAL_OR_POP_BASEMENT; LOCAL_OR_POP_MILWAUKIE; LOCAL_OR_POP_UREN]",
            "U’Ren withheld his group’s support. The official record of the regular session carries an extraordinary heading announcing that the House failed to organize. The impasse made it easy to explain why someone might want a way to put a proposal before voters without first winning a majority in Salem. [LOCAL_OR_POP_HOUSE; LOCAL_OR_POP_UREN]"
          ],
          "image": {
            "src": "/assets/party-history/salem-journal-populist-conference.jpg",
            "width": 1450,
            "height": 1816,
            "sourceId": "LOCAL_OR_POP_BASEMENT",
            "alt": "The Salem newspaper’s front page has a large masthead above narrow columns of legislative news and advertising.",
            "caption": "The Journal reported the hour and location of the Populist conference before the regular session formally began.",
            "credit": "Daily Capital Journal · University of Oregon Libraries, Historic Oregon Newspapers",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-oregon-the-ticket-lost-and-the-amendment-passed",
          "heading": "The ticket lost and the amendment passed",
          "paragraphs": [
            "In 1898 Populists negotiated over nominations with Democrats and silver supporters. Will R. King of Baker headed the Union ticket for governor. Even a paper supporting the ticket had to answer the argument of Populists who wanted to run independently. Republican T. T. Geer won. [LOCAL_OR_POP_KING; LOCAL_OR_POP_ARGUMENT; LOCAL_OR_POP_ROLL]",
            "That year U’Ren founded the Direct Legislation League. In 1902 the legislature referred a constitutional amendment to voters, who approved it by 62,024 to 5,668. An initiative lets voters put their own proposal on the ballot by petition. A referendum petition lets them challenge a law the legislature has passed. In 1904 Oregonians used the initiative to adopt a direct primary. [LOCAL_OR_POP_PROCESS; LOCAL_OR_POP_VOTE; LOCAL_OR_POP_UREN; LOCAL_OR_POP_PRINT]"
          ],
          "image": {
            "src": "/assets/party-history/oregon-uren-centennial.jpg",
            "width": 1017,
            "height": 1475,
            "sourceId": "LOCAL_OR_POP_PRINT",
            "alt": "William S. U’Ren faces the camera in a dark three-piece suit and a bow tie.",
            "caption": "The portrait appeared a decade after voters approved the procedures that U’Ren had worked to put in their hands.",
            "credit": "Photographer unidentified · Joseph Gaston, The Centennial History of Oregon, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_OR_POP_HISTORY",
        "LOCAL_OR_POP_ROLL",
        "LOCAL_OR_POP_PENNOYER",
        "LOCAL_OR_POP_COUNTY",
        "LOCAL_OR_POP_TICKET",
        "APH_AGR49",
        "LOCAL_OR_POP_BALLOT",
        "LOCAL_OR_POP_BASEMENT",
        "LOCAL_OR_POP_MILWAUKIE",
        "LOCAL_OR_POP_UREN",
        "LOCAL_OR_POP_HOUSE",
        "LOCAL_OR_POP_KING",
        "LOCAL_OR_POP_ARGUMENT",
        "LOCAL_OR_POP_PROCESS",
        "LOCAL_OR_POP_VOTE",
        "LOCAL_OR_POP_PRINT"
      ],
      "relatedIds": [
        "aph-peoples-party-or-populist-party",
        "aph-peoples-party-of-washington",
        "aph-peoples-party-of-idaho"
      ],
      "timelineYear": 1894,
      "indexedPeriod": {
        "from": 1892,
        "to": 1902
      },
      "coverage": {
        "stateCodes": [
          "OR"
        ]
      }
    },
    {
      "id": "aph-peoples-party-of-idaho",
      "title": "People’s Party of Idaho",
      "aliases": [
        "Idaho People’s Party",
        "Populist Party of Idaho",
        "Idaho Populists",
        "James Gunn",
        "Henry Heitfeld",
        "Thomas Louis Glenn",
        "Idaho fusion ticket",
        "Boise Sentinel"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "1892–1903 · fusion campaigns for Idaho’s House and Senate seats",
      "scopeLabel": "Idaho · Boise, Lewiston and Montpelier",
      "summary": "James Gunn twice lost Idaho’s only U.S. House seat before winning with Democratic support. County returns show why a shared interest in silver did not put everyone on the same ticket.",
      "sections": [
        {
          "id": "aph-peoples-party-of-idaho-a-state-for-weaver-but-no-seat-for-gunn",
          "heading": "A state for Weaver but no seat for Gunn",
          "paragraphs": [
            "In 1892 Idaho gave all three of its electoral votes to James B. Weaver. The Idaho State Historical Society’s county table gives the Populist presidential column 9,196 votes and the Republican column 8,350. In Ada County alone the Populists led by 403. The button shown here carried the party’s name and a rising sun, an emblem voters could recognize across state lines. [APH_AGR49; LOCAL_ID_POP_COUNTIES; LOCAL_ID_POP_BUTTON]",
            "Success at the top of the ticket did not carry through to Idaho’s one seat in the U.S. House. James Gunn, who had served in the first state Senate and edited the Boise Sentinel, lost as a Populist in 1892 and again in 1894. For his third try he had another party campaigning for him. [LOCAL_ID_POP_EDITOR; LOCAL_ID_POP_DIRECTORY]"
          ],
          "image": {
            "src": "/assets/party-history/weaver-peoples-party-sun-button.png",
            "width": 436,
            "height": 377,
            "sourceId": "LOCAL_ID_POP_BUTTON",
            "alt": "A black sun rises over the words People’s Party on a small round cream-colored campaign button.",
            "caption": "This is a national Weaver campaign object. The catalog gives no evidence that this particular button circulated in Idaho.",
            "credit": "People’s Party · maker unidentified · via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-idaho-three-candidates-for-one-seat",
          "heading": "Three candidates for one seat",
          "paragraphs": [
            "In 1896 Democrats and Populists agreed on Gunn. A September report described efforts to bring Senator Fred Dubois and his Silver Republican allies into the arrangement. The returns show the limits of that effort. Silver Republican William E. Borah stayed in the House race, alongside Gunn and Republican John T. Morrison. [LOCAL_ID_POP_FUSION; LOCAL_ID_POP_RESULT; LOCAL_ID_POP_GUNN]",
            "Borah led Gunn by 72 votes in Ada County. In Latah County, Gunn drew 1,440 to Borah’s 389. The gap was wider still in proportional terms in Nez Perce County, where Gunn drew 918 and Borah 122. Statewide Gunn won 13,487 votes, Borah 8,984 and Morrison 6,054. The state table gives Gunn a single column and notes the Democratic endorsement beside his name. [LOCAL_ID_POP_RESULT; LOCAL_ID_POP_DIRECTORY]"
          ],
          "image": {
            "src": "/assets/party-history/idaho-james-gunn-neale.jpg",
            "width": 1097,
            "height": 1243,
            "sourceId": "LOCAL_ID_POP_GUNN",
            "alt": "James Gunn wears a mustache and a dark three-piece suit in a printed portrait from the congressional album.",
            "caption": "The album places Gunn among the representatives elected in 1896. He took his seat in March 1897.",
            "credit": "The Neale Company, Washington, D.C. · photographer unidentified · via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-idaho-getting-a-senator-through-the-legislature",
          "heading": "Getting a senator through the legislature",
          "paragraphs": [
            "Idaho voters chose the House member directly. State legislators decided who would succeed Dubois in the Senate. The Moro Observer reported that William Clagett, the choice of the Populist caucus, could not get enough Democratic votes. Fourteen Democrats and the legislature’s lone Republican joined Populists in voting for Henry Heitfeld instead. [LOCAL_ID_POP_CAUCUS; LOCAL_ID_SR_ROLL]",
            "Heitfeld farmed and raised livestock near Lewiston and had won election to the state Senate twice. The congressional directory dates his election to the U.S. Senate to January 28, 1897. He began his term on March 4, the day Gunn entered the House. [LOCAL_ID_POP_BIO; LOCAL_ID_POP_DIRECTORY; LOCAL_ID_POP_HEITFELD]"
          ],
          "image": {
            "src": "/assets/party-history/idaho-henry-heitfeld-bell.jpg",
            "width": 960,
            "height": 1281,
            "sourceId": "LOCAL_ID_POP_HEITFELD",
            "alt": "Henry Heitfeld sits in a dark suit with a patterned tie, turned slightly toward the camera.",
            "caption": "Heitfeld served one Senate term and later returned to local politics as mayor of Lewiston.",
            "credit": "C. M. Bell studio · Library of Congress, 2016696221 · cropped copy via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-idaho-a-place-for-mining-in-the-cabinet",
          "heading": "A place for mining in the Cabinet",
          "paragraphs": [
            "Gunn sat on the House Committee on Mines and Mining. On January 18, 1898, he presented a memorial, a formal request from the Idaho legislature, asking Congress to create a Cabinet post for a secretary of mines and mining. The clerk recorded the request and sent it to the very committee on which Gunn served. [LOCAL_ID_POP_COMMITTEE; LOCAL_ID_POP_MEMORIAL]",
            "Gunn lost his bid for reelection that fall. In 1900 another bargain reserved the House nomination for a Populist. A Boise correspondent reported that the party would withdraw most of its other nominees, while keeping a place for a mining inspector and one presidential elector. [LOCAL_ID_POP_EDITOR; LOCAL_ID_POP_DEAL]",
            "Thomas Louis Glenn, a Montpelier lawyer, won the House seat by 28,087 to 26,860 over Morrison. Glenn’s congressional entry calls the ticket fusion and identifies him as a Populist. He declined to run again in 1902. His term and Heitfeld’s ended together in March 1903. [LOCAL_ID_POP_TOTAL; LOCAL_ID_POP_GLENN; LOCAL_ID_POP_BIO]"
          ],
          "image": {
            "src": "/assets/party-history/idaho-gunn-mining-memorial.jpg",
            "width": 1450,
            "height": 1906,
            "sourceId": "LOCAL_ID_POP_MEMORIAL",
            "alt": "Page 744 of the House proceedings lists Gunn’s request for a secretary of mines and mining among petitions and memorials.",
            "caption": "The short entry under Gunn’s name tells us what Idaho legislators asked for and where the request went next.",
            "credit": "Congressional Record · U.S. Government Publishing Office, p. 744",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-idaho-a-change-in-the-senate-directory",
          "heading": "A change in the Senate directory",
          "paragraphs": [
            "In December 1897 Henry Heitfeld occupied desk 71, beside George Turner of Washington. The directory put Heitfeld’s name in small capitals for a Populist. Four years later, find him at desk 10, beside the center aisle in the front row. His name now appears in the ordinary upright type the directory used for Democrats. [LOCAL_WA_POP_DESKS; LOCAL_ID_POP_DESKS]",
            "Heitfeld had changed parties in the course of one Senate term. The Senate’s list of minor-party members ends his Populist service in 1901. The Idaho roster gives both affiliations and shows him serving until 1903. The party label changed two years before the seat changed hands. [APH_SYS03; LOCAL_ID_SR_ROLL; LOCAL_ID_POP_BIO]"
          ],
          "image": {
            "src": "/assets/party-history/senate-1901-heitfeld-idaho.jpg",
            "width": 1450,
            "height": 1875,
            "sourceId": "LOCAL_ID_POP_DESKS",
            "alt": "The directory lists Heitfeld of Idaho at desk 10 in the innermost arc, on the right side of the central aisle.",
            "caption": "The middle column lists Henry Heitfeld. The type used for his name and the key just above it identify him as a Democrat by December 1901.",
            "credit": "Official Congressional Directory, compiled by A. J. Halford · U.S. Government Printing Office, via the U.S. Senate",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "APH_AGR49",
        "LOCAL_ID_POP_COUNTIES",
        "LOCAL_ID_POP_BUTTON",
        "LOCAL_ID_POP_EDITOR",
        "LOCAL_ID_POP_DIRECTORY",
        "LOCAL_ID_POP_FUSION",
        "LOCAL_ID_POP_RESULT",
        "LOCAL_ID_POP_GUNN",
        "LOCAL_ID_POP_CAUCUS",
        "LOCAL_ID_SR_ROLL",
        "LOCAL_ID_POP_BIO",
        "LOCAL_ID_POP_HEITFELD",
        "LOCAL_ID_POP_COMMITTEE",
        "LOCAL_ID_POP_MEMORIAL",
        "LOCAL_ID_POP_DEAL",
        "LOCAL_ID_POP_TOTAL",
        "LOCAL_ID_POP_GLENN",
        "LOCAL_WA_POP_DESKS",
        "LOCAL_ID_POP_DESKS",
        "APH_SYS03"
      ],
      "relatedIds": [
        "aph-peoples-party-or-populist-party",
        "aph-silver-republican-party-of-idaho",
        "aph-peoples-party-of-washington",
        "aph-peoples-party-of-oregon",
        "aph-peoples-party-of-montana"
      ],
      "timelineYear": 1896,
      "indexedPeriod": {
        "from": 1892,
        "to": 1903
      },
      "coverage": {
        "stateCodes": [
          "ID"
        ]
      }
    },
    {
      "id": "aph-peoples-party-of-montana",
      "title": "People’s Party of Montana",
      "aliases": [
        "Montana Populist Party",
        "Montana People’s Party",
        "Montana Populists",
        "Ella Knowles",
        "Ella Knowles Haskell",
        "Robert Burns Smith",
        "Robert B. Smith",
        "Montana fusion ticket of 1896"
      ],
      "sectionId": "aph-section-farm-labor-and-reform-parties",
      "dateLabel": "1892–1901 · a statewide race for a woman lawyer and a coalition governor",
      "scopeLabel": "Montana · Helena, Butte and the mining town of Garnet",
      "summary": "Two newspapers announced that Ella Knowles had won office. She finished third, yet drew thousands more votes than the Populist running for governor. Four years later her party helped elect a governor in alliance with the Democrats.",
      "sections": [
        {
          "id": "aph-peoples-party-of-montana-a-candidate-who-could-not-vote-for-herself",
          "heading": "A candidate who could not vote for herself",
          "paragraphs": [
            "Butte miners knew that the men who controlled the copper mines also had the money to influence legislators. Montana Populists wanted laws to make mines safer and to let voters choose U.S. senators directly. They also wanted to change who could vote. In 1892 they put a woman on the statewide ticket for attorney general. [LOCAL_MT_POP_COPPER; LOCAL_MT_POP_MINES; LOCAL_MT_POP_LAW]",
            "Ella Knowles had already helped change who could practice law in Montana. Once legislators removed the restriction on women, she passed the bar examination in 1889. Three years later she traveled some 3,000 miles campaigning for an office that she could legally hold even though she could not cast a ballot for it. [LOCAL_MT_POP_LAW; LOCAL_MT_POP_PORTRAIT; LOCAL_MT_POP_DELEGATE]"
          ],
          "image": {
            "src": "/assets/party-history/montana-ella-knowles-1893.jpg",
            "width": 749,
            "height": 1045,
            "sourceId": "LOCAL_MT_POP_PORTRAIT",
            "alt": "Ella Knowles wears a high collar and flowers at the front of her dress in a printed portrait.",
            "caption": "This portrait appeared the year after Knowles campaigned across Montana as the Populist candidate for attorney general.",
            "credit": "A Woman of the Century · Charles Wells Moulton, publisher · portrait maker unidentified · via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-montana-the-wrong-winner-in-two-newspapers",
          "heading": "The wrong winner in two newspapers",
          "paragraphs": [
            "On November 23, 1892, a reader in Eugene, Oregon, could open the Daily Eugene Guard and read that the official count had given Knowles a victory. On the same date the Anderson Intelligencer in South Carolina ran an earlier dispatch calling her attorney general-elect. Both reports got the winner wrong. [LOCAL_MT_POP_GUARD; LOCAL_MT_POP_INTELLIGENCER]",
            "Historian Doris Buck Ward puts Republican Henri Haskell first with 16,606 votes, Democrat Edward Day second with 15,377 and Knowles third with 11,464. A Bates College account gives Knowles one more vote. Both accounts put her more than 3,600 votes ahead of her own party’s candidate for governor. Even in defeat, Knowles attracted support well beyond the vote for the head of the ticket. [LOCAL_MT_POP_TALLY; LOCAL_MT_POP_BATES]"
          ],
          "image": {
            "src": "/assets/party-history/eugene-guard-knowles-returns-1892.jpg",
            "width": 1342,
            "height": 2010,
            "sourceId": "LOCAL_MT_POP_GUARD",
            "alt": "Front page of the Daily Eugene Guard with narrow columns of dispatches, including an erroneous report of victory for Knowles.",
            "caption": "The Oregon report claimed an official count. Its confident wording helps explain why the actual returns matter.",
            "credit": "Daily Eugene Guard · University of Oregon Libraries, Historic Oregon Newspapers",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-montana-the-winner-hired-his-opponent",
          "heading": "The winner hired his opponent",
          "paragraphs": [
            "Haskell invited Knowles to work as assistant attorney general. The two married in 1895. The next year Montana Populists chose her as a delegate to their national convention in St. Louis. Four years after voters turned her down, she had a voice in choosing her party’s presidential candidate. [LOCAL_MT_POP_LAW; LOCAL_MT_POP_DELEGATE; LOCAL_MT_POP_TALLY]",
            "Another statewide candidate drew more votes than his Democratic rival. In the 1894 contest for Montana’s single U.S. House seat, Robert Burns Smith received 15,240 votes as a Populist. Democrat Hal Corbett received 10,369. Republican Charles Hartman beat both with 23,140. [LOCAL_MT_POP_HOUSE; LOCAL_MT_POP_SMITH]"
          ],
          "image": {
            "src": "/assets/party-history/anderson-knowles-dispatch-1892.jpg",
            "width": 1450,
            "height": 1928,
            "sourceId": "LOCAL_MT_POP_INTELLIGENCER",
            "alt": "A column of the Anderson newspaper carries a story headed A Woman for Attorney General among short articles and advertisements.",
            "caption": "The South Carolina paper printed a report datelined November 12. Knowles entered the office as Haskell’s assistant.",
            "credit": "Anderson Intelligencer · University of South Carolina Libraries, Historical Newspapers of South Carolina",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-montana-a-different-ticket-for-governor",
          "heading": "A different ticket for governor",
          "paragraphs": [
            "In 1896 Smith ran for governor on the Democratic ticket with Populist support and won. Montana’s register gives his administration the joint label Democrat-Populist and describes how the two organizations backed one candidate. [LOCAL_MT_POP_SMITH; LOCAL_MT_POP_PICTURE]",
            "The Populists also had legislators of their own. They went from three representatives in the 1893 session to fourteen in 1895. In 1897 the legislature recorded eighteen People’s Party members in the House and three in the Senate. Democrats held 42 of the 68 House seats, enough for a majority even without their allies. [LOCAL_MT_POP_SEATS; LOCAL_MT_POP_GUIDE]"
          ],
          "image": {
            "src": "/assets/party-history/montana-robert-burns-smith-1907.jpg",
            "width": 267,
            "height": 422,
            "sourceId": "LOCAL_MT_POP_PICTURE",
            "alt": "Robert Burns Smith in a dark jacket and bow tie, his face turned toward the viewer in a printed portrait.",
            "caption": "Smith led a coalition government from 1897 to 1901 after campaigning for Congress under the Populist label.",
            "credit": "Rocky Mountain Husbandman, publisher · Montana Horticultural Society proceedings, via Wikimedia Commons · photographer unidentified",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-montana-a-governor-at-the-miners-union-hall",
          "heading": "A governor at the miners’ union hall",
          "paragraphs": [
            "Garnet’s 252 registered voters made it the second-largest precinct in its county in 1898. Smith traveled from Bearmouth for a Democratic rally in the miners’ union hall. Several operators closed their mines so workers could attend. A local driver named Eddie Lannon brought Smith up to town and took him back down after the meeting. [LOCAL_MT_POP_RALLY]",
            "A letter printed in the Garnet Mining News that October gives another view of the alliance. Its unnamed writer poked fun at the Populists for quarreling with one another and unnerving Democrats. A governor could have the support of both parties while local readers still took pleasure in telling them apart. [LOCAL_MT_POP_MINES; LOCAL_MT_POP_LETTER]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_MT_POP_COPPER",
        "LOCAL_MT_POP_MINES",
        "LOCAL_MT_POP_LAW",
        "LOCAL_MT_POP_PORTRAIT",
        "LOCAL_MT_POP_DELEGATE",
        "LOCAL_MT_POP_GUARD",
        "LOCAL_MT_POP_INTELLIGENCER",
        "LOCAL_MT_POP_TALLY",
        "LOCAL_MT_POP_BATES",
        "LOCAL_MT_POP_HOUSE",
        "LOCAL_MT_POP_SMITH",
        "LOCAL_MT_POP_PICTURE",
        "LOCAL_MT_POP_SEATS",
        "LOCAL_MT_POP_GUIDE",
        "LOCAL_MT_POP_RALLY",
        "LOCAL_MT_POP_LETTER"
      ],
      "relatedIds": [
        "aph-peoples-party-or-populist-party",
        "aph-peoples-party-of-colorado",
        "aph-peoples-party-of-idaho"
      ],
      "timelineYear": 1892,
      "indexedPeriod": {
        "from": 1892,
        "to": 1901
      },
      "coverage": {
        "stateCodes": [
          "MT"
        ]
      }
    },
    {
      "id": "aph-peoples-party-of-seattle",
      "title": "People’s Party of Seattle",
      "aliases": [
        "Seattle People’s Party of 1886",
        "Seattle anti-Chinese ticket",
        "William H. Shoudy",
        "William Shoudy",
        "Loyal League of Seattle",
        "Arthur A. Denny",
        "Chin Gee Hee",
        "Seattle municipal election of 1886"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1885–1887 · the expulsion campaign and the contest for mayor",
      "scopeLabel": "Washington Territory · Seattle and King County",
      "summary": "In July 1886, Seattle elected a mayor on a ticket that backed the expulsion of Chinese residents. The city returns put just 43 votes between William H. Shoudy and his opponent, Arthur A. Denny.",
      "sections": [
        {
          "id": "aph-peoples-party-of-seattle-a-deadline-to-leave-seattle",
          "heading": "A deadline to leave Seattle",
          "paragraphs": [
            "Months before anyone voted for mayor, Chinese merchants were trying to get word to Washington, D.C. In October 1885 the Chinese minister forwarded their warning to Secretary of State Thomas F. Bayard. Notices in Seattle papers demanded that Chinese residents leave the territory by November 1. On November 6 the consul in San Francisco telegraphed that new orders to leave Seattle had gone out and people were appealing for protection. [LOCAL_WA_SEA_PP_LEGATION; LOCAL_WA_SEA_PP_PLEA]",
            "On Sunday, February 7, 1886, groups went door to door and told Chinese residents to pack for the steamer Queen of the Pacific. Wagons took their belongings to Ocean Dock. The Seattle Daily Post-Intelligencer reported that guards kept people there and prevented them from going home. [LOCAL_WA_SEA_PP_PAPER; LOCAL_WA_SEA_PP_DOCK]"
          ],
          "image": {
            "src": "/assets/party-history/seattle-west-shore-wharf-1886.jpg",
            "width": 766,
            "height": 400,
            "sourceId": "LOCAL_WA_SEA_PP_DOCK",
            "alt": "People carrying bundles gather beside a ship while others look down from the deck in a brown-toned illustration.",
            "caption": "The West Shore called this scene On the Wharf. The people at the dock had been driven there from their homes.",
            "credit": "The West Shore · artist unidentified · via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-seattle-what-happened-beyond-the-dock",
          "heading": "What happened beyond the dock",
          "paragraphs": [
            "From the Occidental Hotel, Ida Squire watched a group march to court. She recorded that most said they wished to go. That observation needs to be read alongside the newspaper’s account of guards and forced removal. People were being asked about leaving after a mob had already taken them to the waterfront. [LOCAL_WA_SEA_PP_SQUIRE; LOCAL_WA_SEA_PP_PAPER]",
            "When guards tried to escort the people who had remained ashore back to their homes, a crowd attacked. Deputies fired, fatally wounding one of the attackers. On February 9 President Grover Cleveland ordered the unlawful assemblies in Washington Territory to disperse by six the following evening. [LOCAL_WA_SEA_PP_EVENTS; LOCAL_WA_SEA_PP_ORDER; LOCAL_WA_SEA_PP_STREET; LOCAL_WA_SEA_PP_BYLINE]"
          ],
          "image": {
            "src": "/assets/party-history/seattle-snyder-whiting-1886.jpg",
            "width": 489,
            "height": 700,
            "sourceId": "LOCAL_WA_SEA_PP_STREET",
            "alt": "Two small scenes show the march under guard and the dock. Below, armed men face a crowd and people lie in the street.",
            "caption": "Snyder combined several moments in one drawing. The full magazine page credits Whiting, who made sketches in Seattle.",
            "credit": "W. P. Snyder after sketches by J. F. Whiting · Harper’s Weekly · Museum of History & Industry, 7160, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-seattle-a-merchant-puts-losses-on-the-record",
          "heading": "A merchant puts losses on the record",
          "paragraphs": [
            "Chin Gee Hee saw the business he worked in, Wa Chong Company, lose tenants, customers and contracts. He provided free meals for displaced people. In April he helped merchants and laborers prepare claims so that losses could be presented to officials. [LOCAL_WA_SEA_PP_CHIN; LOCAL_WA_SEA_PP_OFFICE]",
            "In May the Chinese minister forwarded Bayard a warning from Chin Gee Hee that removing federal troops could expose the remaining residents to another expulsion. That was the question of public safety facing the city as its July election approached. [LOCAL_WA_SEA_PP_CHIN; LOCAL_WA_SEA_PP_RACE]"
          ],
          "image": {
            "src": "/assets/party-history/seattle-chin-gee-hee-curtis.jpg",
            "width": 768,
            "height": 606,
            "sourceId": "LOCAL_WA_SEA_PP_OFFICE",
            "alt": "Chin Gee Hee sits at a desk by a safe and shelves of papers in the Quong Tuck Company office.",
            "caption": "Curtis photographed Chin Gee Hee years after he helped Seattle residents document their losses in 1886.",
            "credit": "Asahel Curtis · University of Washington Libraries, Special Collections, CURTIS 1435 · via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-peoples-party-of-seattle-two-tickets-in-july",
          "heading": "Two tickets in July",
          "paragraphs": [
            "The People’s Party supported driving Chinese residents out of the city. It nominated William H. Shoudy, a longtime Seattle merchant. Supporters of the sheriff organized the Loyal League, opposed expulsion and put forward Arthur A. Denny, one of the city’s founders. [LOCAL_WA_SEA_PP_RACE; LOCAL_WA_SEA_PP_SHOUDY; LOCAL_WA_SEA_PP_DENNY]",
            "On July 12 the city counted 1,221 votes for Shoudy and 1,178 for Denny, a margin of 43. Cassandra Tate’s later history reports a margin of 41. The figures here follow the city archives, while Tate’s account supplies the party labels and describes an even division of council seats. [LOCAL_063; LOCAL_WA_SEA_PP_RACE]"
          ],
          "image": {
            "src": "/assets/party-history/seattle-william-shoudy.jpg",
            "width": 260,
            "height": 329,
            "sourceId": "LOCAL_WA_SEA_PP_SHOUDY",
            "alt": "William H. Shoudy, wearing a jacket and a long full beard, looks to one side in a head-and-shoulders portrait.",
            "caption": "Shoudy won the July election and began his term on August 2. The city lists him under the People’s Party.",
            "credit": "Seattle Municipal Archives, 12265 · photographer unidentified · Commons credits Cassandra Tate for this copy",
            "rights": "CC BY-SA 4.0. Unchanged copy. License and attribution at the image source."
          }
        },
        {
          "id": "aph-peoples-party-of-seattle-a-year-in-office",
          "heading": "A year in office",
          "paragraphs": [
            "Shoudy faced a different opponent the next July. Thomas T. Minor defeated him by 705 votes to 623. Seattle’s roster records Minor taking office on August 1, 1887, as a Republican. The returns record votes for individuals, so the smaller totals alone cannot tell us how many voters switched sides. [LOCAL_WA_SEA_PP_TERMS; LOCAL_063]",
            "The expulsion campaign explains what the party name meant to Seattle voters in 1886. A decade later, the same words on a statewide ballot identified an alliance of Populists, Democrats and Silver Republicans. Its candidate for governor had built his reputation on school finance. [LOCAL_WA_SEA_PP_RACE; LOCAL_WA_POP_FUSION; LOCAL_WA_POP_SCHOOL]"
          ],
          "image": {
            "src": "/assets/party-history/seattle-arthur-denny-taylor.jpg",
            "width": 960,
            "height": 1280,
            "sourceId": "LOCAL_WA_SEA_PP_DENNY",
            "alt": "Engraved profile of Arthur A. Denny in a dark jacket, with white hair and a long white beard.",
            "caption": "The Loyal League chose Denny to face Shoudy. This engraving appeared in a volume of Seattle and King County biographies.",
            "credit": "Henry Taylor, Jr., engraver · Lewis Publishing Company · via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_WA_SEA_PP_LEGATION",
        "LOCAL_WA_SEA_PP_PLEA",
        "LOCAL_WA_SEA_PP_PAPER",
        "LOCAL_WA_SEA_PP_DOCK",
        "LOCAL_WA_SEA_PP_SQUIRE",
        "LOCAL_WA_SEA_PP_EVENTS",
        "LOCAL_WA_SEA_PP_ORDER",
        "LOCAL_WA_SEA_PP_STREET",
        "LOCAL_WA_SEA_PP_BYLINE",
        "LOCAL_WA_SEA_PP_CHIN",
        "LOCAL_WA_SEA_PP_OFFICE",
        "LOCAL_WA_SEA_PP_RACE",
        "LOCAL_WA_SEA_PP_SHOUDY",
        "LOCAL_WA_SEA_PP_DENNY",
        "LOCAL_063",
        "LOCAL_WA_SEA_PP_TERMS",
        "LOCAL_WA_POP_FUSION",
        "LOCAL_WA_POP_SCHOOL"
      ],
      "relatedIds": [
        "aph-workingmens-party-of-california",
        "aph-peoples-party-of-washington"
      ],
      "timelineYear": 1886,
      "indexedPeriod": {
        "from": 1885,
        "to": 1887
      },
      "coverage": {
        "stateCodes": [
          "WA"
        ]
      }
    },
    {
      "id": "aph-womens-ticket-of-oskaloosa",
      "title": "Women’s Ticket of Oskaloosa",
      "aliases": [
        "Oskaloosa Petticoat Council",
        "Mary D. Lowman",
        "Hanna Morse",
        "Hannah Morse",
        "Sadie Balsley",
        "Emma Hamilton",
        "Carrie Johnson",
        "Mittie Golden",
        "Irena Kline",
        "Maria Huddleston"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1888–1890 · Two annual elections",
      "scopeLabel": "Kansas · Oskaloosa",
      "summary": "Broken sidewalks helped a ticket of six women win the mayor’s office and the entire council in Oskaloosa, Kansas. A year later voters had a chance to judge the repairs and the way the council had paid for them.",
      "sections": [
        {
          "id": "aph-womens-ticket-of-oskaloosa-six-names-for-a-street-repair-campaign",
          "heading": "Six names for a street repair campaign",
          "paragraphs": [
            "On April 2, 1888, Oskaloosa voters gave Mary D. Lowman 110 votes for mayor to J. M. Dick’s 44. The five council seats went to Hanna Morse, Emma Hamilton, Carrie Johnson, Sadie Balsley and Mittie Golden. The result had limits. The same returns show W. A. Hamilton winning the separate election for police judge. [LOCAL_KS_OSK_RETURNS; LOCAL_KS_OSK_PRINT]",
            "In the days before the election the Oskaloosa Independent pointed to the condition of the walks. Poor walks were a daily problem in a county seat that depended on visitors coming into town to do business. The paper thought a change at city hall might finally get the work done. [LOCAL_KS_OSK_RETURNS; LOCAL_KS_OSK_SLATE]"
          ],
          "image": {
            "src": "/assets/party-history/oskaloosa-council-town-1888.jpg",
            "width": 1001,
            "height": 993,
            "sourceId": "LOCAL_KS_OSK_VIEW",
            "alt": "Six engraved portraits frame a view of Oskaloosa with tree-lined streets, low buildings and horse-drawn vehicles.",
            "caption": "Lowman, Johnson and Balsley appear above the street scene. Morse, Hamilton and Golden are below. The weekly carried news of their victory to a national audience.",
            "credit": "Engraver unidentified, after photographs credited to C. G. Krune · Frank Leslie’s Illustrated Newspaper, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-womens-ticket-of-oskaloosa-a-coalition-across-party-lines",
          "heading": "A coalition across party lines",
          "paragraphs": [
            "Kansas opened municipal voting to women in 1887. That April, Susanna Salter had learned on election morning that her name was on the ballot in Argonia. She won the mayoralty. In Oskaloosa a year later, supporters wanted to elect a whole governing body together. [LOCAL_KS_OSK_LOCAL; LOCAL_KS_OSK_ARGONIA; LOCAL_KS_OSK_LEAGUE]",
            "Dr. John Balsley helped assemble the slate. His wife Sadie, a Democrat, ran alongside Lowman, a Republican. A later biographical sketch emphasized the women’s own initiative. The two accounts give different people credit for organizing the campaign. [LOCAL_KS_OSK_SLATE; LOCAL_KS_OSK_RETURNS; LOCAL_KS_OSK_LIFE]",
            "Sadie Balsley drew 114 votes, the most of any council candidate in the Independent’s tally. The newspaper returns give a better sense of the ticket’s strength than the cartoons and jokes that followed the election. [LOCAL_KS_OSK_RETURNS; LOCAL_KS_OSK_PRESS; LOCAL_KS_OSK_VIEW]"
          ],
          "image": {
            "src": "/assets/party-history/oskaloosa-sadie-balsley-1889.jpg",
            "width": 640,
            "height": 984,
            "sourceId": "LOCAL_KS_OSK_RETURNS",
            "alt": "Newspaper drawing of Sadie Balsley with short wavy hair, a high collar and her name printed beneath.",
            "caption": "The Chicago Tribune pictured Balsley as the second election approached. She would be one of three council members who stood again.",
            "credit": "Artist unidentified · Chicago Tribune, reproduced by Jane Hoskinson from Newspapers.com",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-womens-ticket-of-oskaloosa-who-paid-for-the-walk-to-school",
          "heading": "Who paid for the walk to school",
          "paragraphs": [
            "Ailee Decker Henry’s account describes a property owner who refused to put a sidewalk along his block. The council warned that the city could build it and charge him. A stretch along a widow’s property on the way to school presented the same need and a different problem. [LOCAL_KS_OSK_RETURNS]",
            "The women collected private donations for that section so the cost would stay off the widow’s tax bill. In January 1889 the Independent printed her thanks. The clipping preserves the reaction of someone who used the improvements and would otherwise have had to pay for them. [LOCAL_KS_OSK_RETURNS]"
          ],
          "image": {
            "src": "/assets/party-history/oskaloosa-sidewalk-letter-1889.jpg",
            "width": 900,
            "height": 1352,
            "sourceId": "LOCAL_KS_OSK_RETURNS",
            "alt": "Narrow newspaper clipping headed God Bless The Women, followed by a note of thanks and a list of the mayor and council.",
            "caption": "A widow’s message of thanks explains how a private subscription paid for the sidewalk in front of her property.",
            "credit": "Oskaloosa Independent, p. 3 · reproduced by Jane Hoskinson from Newspapers.com",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-womens-ticket-of-oskaloosa-a-second-chance-at-the-polls",
          "heading": "A second chance at the polls",
          "paragraphs": [
            "In 1889 Lowman won by a reported 68 votes. Morse, Balsley and Golden returned with her. Maria Huddleston and Irena Kline took the places of Hamilton and Johnson. The new members shared work on claims, streets and ordinances. [LOCAL_KS_OSK_RETURNS; LOCAL_KS_OSK_LEAGUE; LOCAL_KS_OSK_SLATE]",
            "When township officials declined to share a road grader, the city bought its own and put up a shed to protect it. Henry also recalled an experiment that failed. Gasoline street lamps went back after a trial. [LOCAL_KS_OSK_RETURNS]",
            "Lowman had served as deputy register of deeds before becoming mayor. An 1893 profile praised the administration for making improvements and still ending its first year with money in the treasury. After two terms the women chose to stand down. [LOCAL_KS_OSK_LIFE; LOCAL_KS_OSK_PORTRAIT; LOCAL_KS_OSK_RETURNS]"
          ],
          "image": {
            "src": "/assets/party-history/oskaloosa-lowman-1893.jpg",
            "width": 249,
            "height": 348,
            "sourceId": "LOCAL_KS_OSK_PORTRAIT",
            "alt": "Portrait of Mary Lowman in a dark dress with a small pin at her throat and her hair swept back.",
            "caption": "Lowman’s portrait accompanied a biographical sketch that emphasized her experience keeping public records and managing the city’s finances.",
            "credit": "Portrait maker unidentified · A Woman of the Century, Charles Wells Moulton, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_KS_OSK_RETURNS",
        "LOCAL_KS_OSK_PRINT",
        "LOCAL_KS_OSK_SLATE",
        "LOCAL_KS_OSK_LOCAL",
        "LOCAL_KS_OSK_ARGONIA",
        "LOCAL_KS_OSK_LEAGUE",
        "LOCAL_KS_OSK_LIFE",
        "LOCAL_KS_OSK_PRESS",
        "LOCAL_KS_OSK_VIEW",
        "LOCAL_KS_OSK_PORTRAIT"
      ],
      "relatedIds": [
        "aph-womens-ticket-of-kanab",
        "aph-womens-ticket-of-yoncalla",
        "aph-womens-ticket-of-umatilla",
        "aph-womens-ticket-of-jackson"
      ],
      "timelineYear": 1888,
      "indexedPeriod": {
        "from": 1888,
        "to": 1890
      },
      "coverage": {
        "stateCodes": [
          "KS"
        ]
      }
    },
    {
      "id": "aph-womens-ticket-of-kanab",
      "title": "Women’s Ticket of Kanab",
      "aliases": [
        "Kanab Ladies’ Town Board",
        "Kanab women’s town council",
        "Mary Elizabeth Woolley Chamberlain",
        "Mary W. Howard",
        "Ada Seegmiller",
        "Luella McAllister",
        "Tamar Hamblin",
        "Blanche Hamblin",
        "Vinnie Jepson"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1911–1913 · Election and town board",
      "scopeLabel": "Utah · Kanab",
      "summary": "An election-day ticket put five women in charge of Kanab. Their chair left a detailed account of what it cost to protect the town from floods, how the board tried to stop liquor shipments and whom the board forced outside the town limits.",
      "sections": [
        {
          "id": "aph-womens-ticket-of-kanab-an-empty-field-on-election-morning",
          "heading": "An empty field on election morning",
          "paragraphs": [
            "Mary Elizabeth Woolley Chamberlain learned that she had won office before she agreed to serve. In a letter to Utah legislator Anna King, she said that three men at the polls had put together a ticket of women on election morning in 1911. The winners then had to decide whether to take office. Supporters offered to secure the bonds they needed to serve. [LOCAL_UT_KAN_ELECTION; LOCAL_UT_KAN_CHAIR]",
            "Utah women had gained a territorial vote in 1870 and lost it by act of Congress in 1887. Delegates debated their political rights again in 1895. The state constitution protected both voting and eligibility for office when Utah entered the Union in 1896. [LOCAL_UT_KAN_VOTE; LOCAL_UT_KAN_DEBATE]"
          ],
          "image": {
            "src": "/assets/party-history/kanab-town-board-chamberlain.png",
            "width": 870,
            "height": 462,
            "sourceId": "LOCAL_UT_KAN_GROUP",
            "alt": "Five women stand close together outside a building, with Mary Chamberlain in the center and two women slightly behind the others.",
            "caption": "From left, Luella McAllister, Blanche Hamblin, Mary Chamberlain, Tamar Hamblin and Ada Seegmiller. This photograph shows the board after a change in membership.",
            "credit": "Photographer unidentified · Church History Library, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-womens-ticket-of-kanab-two-names-for-the-same-chair",
          "heading": "Two names for the same chair",
          "paragraphs": [
            "The board took office in January 1912. Vinnie Jepson initially served alongside Chamberlain, Blanche Hamblin, Tamar Hamblin and Luella McAllister. Ada Seegmiller replaced Jepson. The clerk was Tamar Hamblin and the treasurer was McAllister. [LOCAL_UT_KAN_NAMES; LOCAL_UT_KAN_GROUP; LOCAL_UT_KAN_ELECTION]",
            "A reader looking for the chair’s own account needs a second name. Chamberlain signed her letter to Susa Young Gates as Mary W. Howard. She described herself as chairman of the town board, the office often called mayor in later histories. [LOCAL_UT_KAN_CHAIR; LOCAL_UT_KAN_NAMES]"
          ],
          "image": {
            "src": "/assets/party-history/kanab-howard-letter-1913.jpg",
            "width": 1221,
            "height": 2010,
            "sourceId": "LOCAL_UT_KAN_CHAIR",
            "alt": "Opening page of Mary W. Howard’s account, with an editorial note above the text of her letter.",
            "caption": "The introductory note gives the date and recipient of the letter. The chair recalls opposition to the women serving, sometimes inside their own homes.",
            "credit": "Mary W. Howard · Improvement Era, p. 865, via Internet Archive",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-womens-ticket-of-kanab-who-benefited-from-town-improvements",
          "heading": "Who benefited from town improvements",
          "paragraphs": [
            "The board raised the license charge on traveling sellers to protect local merchants. It bought lumber for bridges across irrigation ditches and shared the expense of a dike with the irrigation company. Chamberlain put the price at $1,000 and the town’s share at half. [LOCAL_UT_KAN_CHAIR; LOCAL_UT_KAN_CIVIC; LOCAL_UT_KAN_WORK]",
            "Between the dike and the prizes for clean sidewalks, Chamberlain recorded that the board had Indigenous people moved outside the town limits. She invoked sanitation to justify the removal. Her letter gives neither the names of the people displaced nor their account of what happened. [LOCAL_UT_KAN_WORK]"
          ]
        },
        {
          "id": "aph-womens-ticket-of-kanab-liquor-on-the-mail-route",
          "heading": "Liquor on the mail route",
          "paragraphs": [
            "The council tried to stop liquor from reaching Kanab on vehicles that carried both mail and express parcels. Chamberlain said the board wrote to the postmaster general, and the contractors received orders to stop carrying liquor. Freight shipments continued. [LOCAL_UT_KAN_MAIL; LOCAL_UT_KAN_CIVIC]",
            "Local officials also disagreed about enforcement. When the marshal seized twelve gallons, a justice of the peace accepted some recipients’ claims of medicinal use. Chamberlain doubted those claims. About six gallons went onto the ground in front of the courthouse. [LOCAL_UT_KAN_MAIL]"
          ],
          "image": {
            "src": "/assets/party-history/kanab-mail-contractors-1914.jpg",
            "width": 1221,
            "height": 2010,
            "sourceId": "LOCAL_UT_KAN_MAIL",
            "alt": "Printed page headed Women in Politics with the account of the liquor ordinance in the middle of a numbered list.",
            "caption": "Item thirteen describes how a town ordinance brought the board into contact with federal mail contractors and a local justice of the peace.",
            "credit": "Mary W. Howard · Improvement Era, p. 867, via Internet Archive",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-womens-ticket-of-kanab-a-festival-for-better-roads",
          "heading": "A festival for better roads",
          "paragraphs": [
            "The board wanted more road traffic of a different kind. When the Utah Automobile Club came through on September 10, 1913, the council served grapes, peaches and local melons to the whole town. Chamberlain welcomed the motorists’ advocacy for better roads as Kanab’s tourist trade grew. [LOCAL_UT_KAN_MAIL; LOCAL_UT_KAN_ROADS]",
            "Chamberlain also worked in a store, put up fruit and taught Sunday school. She reported that three board members had babies during their term. The women declined to stand again together, and by 1914 men again held all the seats. [LOCAL_UT_KAN_FAMILY; LOCAL_UT_KAN_CHAIR; LOCAL_UT_KAN_NAMES; LOCAL_UT_KAN_CIVIC]"
          ],
          "image": {
            "src": "/assets/party-history/kanab-howard-family-portrait.jpg",
            "width": 1221,
            "height": 2010,
            "sourceId": "LOCAL_UT_KAN_FAMILY",
            "alt": "An oval portrait of Chamberlain with her two children beside her letter, above a separate photograph of a group in Vernal.",
            "caption": "Chamberlain told Gates that the family photograph was already six years old when she sent it in 1913. The lower photograph illustrates a separate event.",
            "credit": "Photographer unidentified · Mary W. Howard, Improvement Era, p. 868, via Internet Archive",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_UT_KAN_ELECTION",
        "LOCAL_UT_KAN_CHAIR",
        "LOCAL_UT_KAN_VOTE",
        "LOCAL_UT_KAN_DEBATE",
        "LOCAL_UT_KAN_NAMES",
        "LOCAL_UT_KAN_GROUP",
        "LOCAL_UT_KAN_CIVIC",
        "LOCAL_UT_KAN_WORK",
        "LOCAL_UT_KAN_MAIL",
        "LOCAL_UT_KAN_ROADS",
        "LOCAL_UT_KAN_FAMILY"
      ],
      "relatedIds": [
        "aph-womens-ticket-of-oskaloosa",
        "aph-womens-ticket-of-umatilla",
        "aph-womens-ticket-of-jackson"
      ],
      "timelineYear": 1911,
      "indexedPeriod": {
        "from": 1911,
        "to": 1913
      },
      "coverage": {
        "stateCodes": [
          "UT"
        ]
      }
    },
    {
      "id": "aph-womens-ticket-of-yoncalla",
      "title": "Women’s Ticket of Yoncalla",
      "aliases": [
        "Yoncalla Petticoat Council",
        "Mary Goodell Burt",
        "Bernice Wilson",
        "Jennie Lasswell",
        "Nettie Hannan",
        "Nettie Hanan",
        "Edith Thompson"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1920–1922 · Women’s council majority",
      "scopeLabel": "Oregon · Yoncalla",
      "summary": "Mary Burt and four council candidates won in Yoncalla over complaints about broken walks, speeding cars and dark streets. The women took office early. The newspapers could barely agree on how they had won.",
      "sections": [
        {
          "id": "aph-womens-ticket-of-yoncalla-five-women-on-the-city-hall-porch",
          "heading": "Five women on the city hall porch",
          "paragraphs": [
            "The women who won Yoncalla’s November 2, 1920 election sat for two memorable pictures. In the photograph printed in Portland they face the camera. In the Douglas County Museum’s version they lean toward a paper in the lap of the new mayor, Mary Goodell Burt. [LOCAL_OR_YON_PORCH; LOCAL_OR_YON_EXHIBIT; LOCAL_OR_YON_RECORDS]",
            "The newspaper caption names the four council members around Burt. It also helps track a variation in the records. The caption spells Nettie’s surname Hannan, while a state historical chronology lists her as Hanan. [LOCAL_OR_YON_PORCH; LOCAL_OR_YON_SURVEY; LOCAL_OR_YON_LIST]"
          ],
          "image": {
            "src": "/assets/party-history/yoncalla-peret-porch-1920.jpg",
            "width": 1300,
            "height": 794,
            "sourceId": "LOCAL_OR_YON_PORCH",
            "alt": "Five women seated in a row on a porch, hands in their laps, looking directly at the camera.",
            "caption": "From left, Bernice Wilson, Jennie Lasswell, Mayor Mary Burt, Nettie Hannan and Edith Thompson. The photographer’s credit appears under the right edge of the picture.",
            "credit": "Photograph by Peret · Morning Oregonian, p. 4, University of Oregon Libraries, detail",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-womens-ticket-of-yoncalla-the-issues-on-the-walk-home",
          "heading": "The issues on the walk home",
          "paragraphs": [
            "Oregon’s voters had approved equal suffrage in 1912 by 61,265 votes to 57,104. The state legislature ratified the Nineteenth Amendment in January 1920. By the time of the November election, women in Yoncalla had years of experience as eligible voters. [LOCAL_OR_YON_VOTE; LOCAL_OR_YON_TIME]",
            "Women met to discuss breaks in the sidewalks, scant street lighting and motorists who drove too fast. They agreed to put up candidates for mayor and all four council seats. Both Portland and Salem papers described a campaign conducted quietly enough to surprise the men in town. [LOCAL_OR_YON_FRONT; LOCAL_OR_YON_SALEM]"
          ],
          "image": {
            "src": "/assets/party-history/yoncalla-office-ticket-1920.jpg",
            "width": 855,
            "height": 1927,
            "sourceId": "LOCAL_OR_YON_FRONT",
            "alt": "Newspaper column headed Women of Yoncalla Capture All Offices, with a list of the winners and the complaints raised at meetings.",
            "caption": "The dispatch opens with the result. Its last paragraphs explain the connection between a ticket of women and the condition of the town’s streets.",
            "credit": "Morning Oregonian, p. 1 · University of Oregon Libraries, Yoncalla dispatch",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-womens-ticket-of-yoncalla-did-the-incumbents-contest-the-election",
          "heading": "Did the incumbents contest the election?",
          "paragraphs": [
            "The Morning Oregonian first reported that male opponents had lost every race. Four days later it described Jennie Lasswell’s husband as the defeated mayor and attributed the outcome to men staying home. The Oregon Daily Journal subsequently said the men declined to run once the women put up a ticket. [LOCAL_OR_YON_FRONT; LOCAL_OR_YON_PORCH; LOCAL_OR_YON_HANDOVER]",
            "Journalist Kate Torgovnick May found a further complication. Local records named C. H. Burkholder as outgoing mayor and put Jess Lasswell in the treasurer’s office during the women’s administration. A recollection collected by the historical society described resignations. The winners’ names are much better established than the identity of their opposition. [LOCAL_OR_YON_RECORDS; LOCAL_OR_YON_EXHIBIT; LOCAL_OR_YON_LIST]"
          ]
        },
        {
          "id": "aph-womens-ticket-of-yoncalla-the-council-started-in-december",
          "heading": "The council started in December",
          "paragraphs": [
            "The outgoing officers stepped aside before January 1. On December 8 the Journal reported that Burt and the council had already taken office on Monday evening. The outgoing men promised support and the incoming officials announced a cleanup. [LOCAL_OR_YON_HANDOVER]",
            "A 1921 follow-up described new walks replacing the broken ones. Temperance also mattered to the council. May found reports of a moonshining arrest in January 1922 and a $50 fine for public drunkenness the next month. [LOCAL_OR_YON_RECORDS; LOCAL_OR_YON_EXHIBIT]"
          ],
          "image": {
            "src": "/assets/party-history/yoncalla-early-transfer-1920.jpg",
            "width": 908,
            "height": 1209,
            "sourceId": "LOCAL_OR_YON_HANDOVER",
            "alt": "Short news item headed Women Take Over Government Reins When Men Resign, listing the new officers and their first plans.",
            "caption": "The Journal reported that the new council started several weeks early. Its closing sentence contradicts the first reports of a contested election.",
            "credit": "Oregon Daily Journal, p. 2 · University of Oregon Libraries, detail",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-womens-ticket-of-yoncalla-what-changed-in-1922",
          "heading": "What changed in 1922",
          "paragraphs": [
            "Burt, Lasswell and Wilson finished two-year terms in 1922. R. F. McKaig succeeded Burt and two men won council seats. The change prompted a fresh round of stories about men winning in Yoncalla. [LOCAL_OR_YON_RECORDS; LOCAL_OR_YON_EXHIBIT]",
            "Two members of the original ticket still had work to do. Hannan and Thompson had won four-year terms. When they took their places beside the new councilmen, half the council still came from the women’s ticket of 1920. [LOCAL_OR_YON_RECORDS; LOCAL_OR_YON_PORCH]"
          ]
        }
      ],
      "sourceIds": [
        "LOCAL_OR_YON_PORCH",
        "LOCAL_OR_YON_EXHIBIT",
        "LOCAL_OR_YON_RECORDS",
        "LOCAL_OR_YON_SURVEY",
        "LOCAL_OR_YON_LIST",
        "LOCAL_OR_YON_VOTE",
        "LOCAL_OR_YON_TIME",
        "LOCAL_OR_YON_FRONT",
        "LOCAL_OR_YON_SALEM",
        "LOCAL_OR_YON_HANDOVER"
      ],
      "relatedIds": [
        "aph-womens-ticket-of-umatilla",
        "aph-womens-ticket-of-jackson",
        "aph-womens-ticket-of-oskaloosa"
      ],
      "timelineYear": 1920,
      "indexedPeriod": {
        "from": 1920,
        "to": 1922
      },
      "coverage": {
        "stateCodes": [
          "OR"
        ]
      }
    },
    {
      "id": "aph-progressive-party-of-illinois",
      "title": "Progressive Party of Illinois",
      "aliases": [
        "Illinois Bull Moose Party",
        "Illinois Progressive Committee",
        "Illinois Progressives of 1912",
        "Frank H. Funk",
        "Frank Hamilton Funk",
        "Margaret Dreier Robins",
        "Jane Addams",
        "William Henry Hinebaugh",
        "Charles Marsh Thomson",
        "Raymond Robins"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1912–1916 · Bull Moose campaigns",
      "scopeLabel": "Illinois · Chicago and downstate districts",
      "summary": "Illinois Progressives sent a Chicago alderman and a county judge to Congress. Letters to Jane Addams show how women kept the campaign running, from organizing ward meetings to selling hats, while state law still barred them from voting in those congressional races.",
      "sections": [
        {
          "id": "aph-progressive-party-of-illinois-a-state-ticket-takes-shape-in-chicago",
          "heading": "A state ticket takes shape in Chicago",
          "paragraphs": [
            "Theodore Roosevelt accepted the new Progressive Party’s presidential nomination in Chicago in August 1912. Jane Addams seconded his nomination. The Illinois delegation was chaired by Frank Hamilton Funk, a former Republican state senator who became the new party’s candidate for governor. [LOCAL_IL_BM_SPLIT; DIR_031A; LOCAL_IL_BM_FUNK; LOCAL_IL_BM_TRADE]",
            "Democrat Edward Dunne won the governorship and Woodrow Wilson took all 29 Illinois electoral votes. Two Illinois races farther down the ballot sent Progressives to Washington. Their winners came from very different kinds of local government. [LOCAL_IL_BM_DUNNE; APH_AGR31; LOCAL_IL_BM_CITY; LOCAL_IL_BM_COUNTY]"
          ],
          "image": {
            "src": "/assets/party-history/illinois-frank-funk-trade-1912.jpg",
            "width": 1700,
            "height": 2364,
            "sourceId": "LOCAL_IL_BM_TRADE",
            "alt": "A portrait of Frank H. Funk in a light suit fills the center of a three-column trade journal page.",
            "caption": "Funk appeared in a grain industry journal in the month of his campaign’s launch. The article and photograph occupy the center column.",
            "credit": "Photographer unidentified · American Elevator and Grain Trade, p. 66, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-progressive-party-of-illinois-the-route-from-a-shop-to-a-ward-meeting",
          "heading": "The route from a shop to a ward meeting",
          "paragraphs": [
            "Margaret Dreier Robins sent Jane Addams weekly accounts from the Illinois Progressive Committee at Chicago’s Hotel La Salle. On October 10 she listed herself, under the name Mrs. Raymond Robins, alongside Pennsylvania reformer Gifford Pinchot in Evanston. The next day’s schedule included a noon meeting at a Madison Street shop. [LOCAL_IL_BM_WEEK; LOCAL_IL_BM_SKETCH]",
            "By late October the reports were tracking appearances at a Chicago theater, a ward meeting, a club and halls in other cities. The election-day report counted 49 places where women had spoken. A separate list counted 37 places where appeals had led to organizing work. The categories overlapped. [LOCAL_IL_BM_ROUTE; LOCAL_IL_BM_REPORT]"
          ],
          "image": {
            "src": "/assets/party-history/illinois-martyn-margaret-robins-1910.jpg",
            "width": 2400,
            "height": 3427,
            "sourceId": "LOCAL_IL_BM_SKETCH",
            "alt": "Margaret Dreier Robins sits in an armchair with hands folded, framed by Marguerite Martyn’s handwritten observations.",
            "caption": "Artist and reporter Marguerite Martyn drew Robins in 1910. In her later campaign reports Robins sometimes appears under her husband’s name.",
            "credit": "Marguerite Martyn · St. Louis Post-Dispatch, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-progressive-party-of-illinois-what-the-committee-sold-and-printed",
          "heading": "What the committee sold and printed",
          "paragraphs": [
            "The committee could put the whole ticket before readers every time it wrote a letter. The fourth page of Robins’s report carries Roosevelt and Hiram Johnson across the top, the state candidates down the left and a column of presidential electors on the right. [LOCAL_IL_BM_REPORT]",
            "The women’s branch sent posters to labor and suffrage organizations. Robins reported distributing 5,000 pamphlets in Italian, 4,000 in Polish and 2,000 in Swedish in Chicago alone. Volunteers raised money by selling badges, songbooks, bandanas and Bull Moose hats. A chorus named for Addams sang at campaign meetings. [LOCAL_IL_BM_REPORT; LOCAL_IL_BM_ADDAMS]"
          ],
          "image": {
            "src": "/assets/party-history/illinois-robins-election-day-report-1912.jpg",
            "width": 3216,
            "height": 4112,
            "sourceId": "LOCAL_IL_BM_REPORT",
            "alt": "Illinois Progressive Committee letterhead above a typed list of pamphlets, sources of money and venues for the Jane Addams Chorus.",
            "caption": "Page four of the election-day report records how organizers paid for the work. Below the list of souvenirs are venues where the Jane Addams Chorus performed.",
            "credit": "Margaret Dreier Robins · Jane Addams Papers, JAPM-07-0374, p. 4, Jane Addams Digital Edition, Ramapo College of New Jersey",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-progressive-party-of-illinois-what-came-after-election-day",
          "heading": "What came after election day",
          "paragraphs": [
            "Addams had spoken for Roosevelt at the national convention. She also appeared on the state committee’s list of speakers. Its reports went to her at Hull House, where she could follow the work in places as far apart as East St. Louis and Rockford. [LOCAL_IL_BM_REPORT; LOCAL_IL_BM_WEEK; DIR_031A; LOCAL_IL_BM_ADDAMS]",
            "Three weeks after the election, Robins and Ellida Bentley invited women to the hotel’s Red Room on December 12. They proposed a state bureau to explain the platform, help prepare legislation and organize public support for bills. Their invitation gives a glimpse of the work they expected to continue between elections. [LOCAL_IL_BM_NEXT; LOCAL_IL_BM_REPORT]"
          ],
          "image": {
            "src": "/assets/party-history/illinois-addams-bain-coat.jpg",
            "width": 960,
            "height": 1409,
            "sourceId": "LOCAL_IL_BM_ADDAMS",
            "alt": "Jane Addams wears a dark coat and hat and rests one hand on a railing in this later photograph.",
            "caption": "Addams received the committee’s weekly schedules and election-day report. This portrait was taken more than a decade after the campaign.",
            "credit": "Bain News Service · Library of Congress, ggbain.39054, restored by Adam Cuerden, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-progressive-party-of-illinois-two-roads-to-the-house",
          "heading": "Two roads to the House",
          "paragraphs": [
            "Chicago alderman Charles Marsh Thomson had won another term in the city’s Twenty-fifth Ward that April. In November he led the Tenth Congressional District with 21,028 votes. Republican George Foss had 17,325 and Democrat Frank Fowler 15,515. [LOCAL_IL_BM_CITY; LOCAL_IL_BM_THOMSON]",
            "In the six-county Twelfth District, Judge William Henry Hinebaugh resigned as Republican county chairman in July to join the Progressives. He beat Republican Charles Fuller by 18,312 votes to 16,788. Democrat Jacob Rauch received 12,615. Both Illinois Progressives lost their seats in 1914. [LOCAL_IL_BM_COUNTY; LOCAL_IL_BM_HINE; LOCAL_IL_BM_JUDGE; LOCAL_IL_BM_THOMSON]"
          ],
          "image": {
            "src": "/assets/party-history/illinois-hinebaugh-harris-ewing.jpg",
            "width": 1646,
            "height": 2020,
            "sourceId": "LOCAL_IL_BM_JUDGE",
            "alt": "William Henry Hinebaugh seated in a wooden armchair, wearing a dark suit and tie.",
            "caption": "Hinebaugh had chaired the county Republican committee. In 1912 his former party supplied his closest opponent.",
            "credit": "Harris & Ewing · Library of Congress, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-progressive-party-of-illinois-who-could-vote-for-senator",
          "heading": "Who could vote for senator?",
          "paragraphs": [
            "Dunne signed the Illinois suffrage law in June 1913. It opened presidential voting to women but excluded elections for state and federal legislators. A woman who had organized a Progressive meeting could still have no vote in the 1914 U.S. Senate contest. [LOCAL_IL_BM_LAW; LOCAL_IL_BM_REPORT]",
            "Progressive Raymond Robins carried three counties and received 203,027 votes. Of those, 88,487 came from Cook County and 114,540 from the rest of Illinois. Republican Lawrence Sherman won with 390,661 votes to Democrat Roger Sullivan’s 373,403. [LOCAL_IL_BM_SENATE]",
            "Funk still chaired the Illinois delegation to the Progressive convention in 1916. By 1920 he was a delegate to the Republican convention and won a House seat as a Republican that year. [LOCAL_IL_BM_FUNK]"
          ],
          "image": {
            "src": "/assets/party-history/illinois-senate-summary-1914.jpg",
            "width": 1300,
            "height": 556,
            "sourceId": "LOCAL_IL_BM_SENATE",
            "alt": "Official table of six Senate candidates with statewide totals, downstate and Cook County votes and counties carried.",
            "caption": "Sherman’s 17,258-vote plurality appears beside his name. The Progressive row shows that most of Robins’s support came from outside Cook County.",
            "credit": "Lewis G. Stevenson, Illinois Secretary of State · Illinois State Board of Elections, Senate table detail",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_IL_BM_SPLIT",
        "DIR_031A",
        "LOCAL_IL_BM_FUNK",
        "LOCAL_IL_BM_TRADE",
        "LOCAL_IL_BM_DUNNE",
        "APH_AGR31",
        "LOCAL_IL_BM_CITY",
        "LOCAL_IL_BM_COUNTY",
        "LOCAL_IL_BM_WEEK",
        "LOCAL_IL_BM_SKETCH",
        "LOCAL_IL_BM_ROUTE",
        "LOCAL_IL_BM_REPORT",
        "LOCAL_IL_BM_ADDAMS",
        "LOCAL_IL_BM_NEXT",
        "LOCAL_IL_BM_THOMSON",
        "LOCAL_IL_BM_HINE",
        "LOCAL_IL_BM_JUDGE",
        "LOCAL_IL_BM_LAW",
        "LOCAL_IL_BM_SENATE"
      ],
      "relatedIds": [
        "aph-progressive-party-of-1912-or-bull-moose-party",
        "aph-washington-party-of-pennsylvania",
        "aph-progressive-party-of-california"
      ],
      "timelineYear": 1912,
      "indexedPeriod": {
        "from": 1912,
        "to": 1916
      },
      "coverage": {
        "stateCodes": [
          "IL"
        ]
      }
    },
    {
      "id": "aph-washington-party-of-pennsylvania",
      "title": "Washington Party of Pennsylvania",
      "aliases": [
        "Pennsylvania Washington Party",
        "Pennsylvania Progressives of 1912",
        "Progressive Party of Pennsylvania (1912)",
        "Pennsylvania Bull Moose campaign",
        "Willis J. Hulings",
        "Henry Wilson Temple",
        "Gifford Pinchot",
        "Frederick A. Howard",
        "William Draper Lewis"
      ],
      "sectionId": "aph-section-state-and-regional-parties",
      "dateLabel": "1912–1916 · Roosevelt and Pinchot campaigns",
      "scopeLabel": "Pennsylvania · State and congressional tickets",
      "summary": "Pennsylvania supporters of Theodore Roosevelt organized as the Washington Party in 1912. A voter looking for their congressional candidate could encounter two other Roosevelt labels on the ballot, both backing a rival.",
      "sections": [
        {
          "id": "aph-washington-party-of-pennsylvania-why-pennsylvania-used-washington",
          "heading": "Why Pennsylvania used Washington",
          "paragraphs": [
            "By the time Theodore Roosevelt’s supporters organized a new party in 1912, their opponents had already claimed several promising names. Historian John Allen Gable traces the maneuver to allies of Pennsylvania’s Republican senator Boies Penrose. The new organization settled on Washington. [LOCAL_PA_WASH_NAME]",
            "Roosevelt and his running mate Hiram Johnson won all 38 Pennsylvania electoral votes. Gifford Pinchot, who had headed the Forest Service under Roosevelt, became a leader of the state organization. His influence also reached Illinois, where an October schedule put him on the program with Margaret Dreier Robins in Evanston. [APH_AGR31; LOCAL_PA_WASH_NAME; LOCAL_PA_WASH_PAIR; LOCAL_IL_BM_WEEK]"
          ],
          "image": {
            "src": "/assets/party-history/pennsylvania-roosevelt-pinchot-1907.jpg",
            "width": 267,
            "height": 338,
            "sourceId": "LOCAL_PA_WASH_PAIR",
            "alt": "Theodore Roosevelt and Gifford Pinchot stand together outdoors, one in a top hat and the other facing away from the camera.",
            "caption": "Roosevelt and Pinchot in 1907, five years before they campaigned together in the new party.",
            "credit": "Photographer unidentified · National Archives and Library of Congress, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-washington-party-of-pennsylvania-three-labels-and-two-candidates",
          "heading": "Three labels and two candidates",
          "paragraphs": [
            "In Chester and Delaware counties, Frederick A. Howard received 7,648 votes as the Washington Party candidate for Congress. Thomas S. Butler, the Republican incumbent, also appeared on the Bull Moose and Roosevelt Progressive lines. Voters marking either of those two lines helped Butler against Howard. [LOCAL_PA_WASH_SEVEN; LOCAL_PA_WASH_NAME]",
            "Eugene Bonniwell, who ran with Democratic and Keystone support, objected to seating Butler. He alleged that the names could mislead Roosevelt voters. Butler denied engineering the nominations or misleading voters. The Congressional Record prints the opposing arguments, and the directory records Butler in the seat. [LOCAL_PA_WASH_OBJECTION; LOCAL_PA_WASH_ANSWER; LOCAL_PA_WASH_SEVEN]"
          ],
          "image": {
            "src": "/assets/party-history/pennsylvania-seventh-district-lines-1912.jpg",
            "width": 1300,
            "height": 415,
            "sourceId": "LOCAL_PA_WASH_SEVEN",
            "alt": "Printed entry for Chester and Delaware counties listing Butler’s votes by ticket and Howard separately on the Washington line.",
            "caption": "In the final lines of Butler’s entry, Bull Moose and Roosevelt Progressive votes appear beside his Republican vote. Howard appears at the end of the list.",
            "credit": "U.S. Congress · Congressional Directory, p. 98, Government Publishing Office, Seventh District entry",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-washington-party-of-pennsylvania-a-victory-in-the-oil-region",
          "heading": "A victory in the oil region",
          "paragraphs": [
            "The entry for Willis J. Hulings of Oil City gives his affiliation as Washington Party with Progressive in parentheses. His district included Elk, Forest, Mercer, Venango and Warren counties. Hulings brought experience in both houses of the state legislature to the contest. [LOCAL_PA_WASH_OIL; LOCAL_PA_WASH_HULINGS; LOCAL_PA_WASH_GENERAL]",
            "Hulings polled 10,363 votes to Democrat John Hines’s 9,741. The Republican candidate, P. M. Speer, ran third with 7,136. In a field that also included Socialist and Prohibition candidates, a lead of 622 votes put Hulings in the House. [LOCAL_PA_WASH_OIL]"
          ],
          "image": {
            "src": "/assets/party-history/pennsylvania-willis-hulings-portrait.jpg",
            "width": 960,
            "height": 1189,
            "sourceId": "LOCAL_PA_WASH_GENERAL",
            "alt": "Studio portrait of Willis Hulings with a curled mustache, wearing a three-piece suit against a dark background.",
            "caption": "The congressional directory gives both party names for Hulings. The House historian lists the same term under Progressive.",
            "credit": "Harris & Ewing · Library of Congress, hec.17403, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-washington-party-of-pennsylvania-a-bargain-that-stopped-halfway",
          "heading": "A bargain that stopped halfway",
          "paragraphs": [
            "In 1914 the Washington Party backed Pinchot for the U.S. Senate and William Draper Lewis for governor. The three Progressive lines agreed on Pinchot. For governor, Judge Charles Brumm beat Lewis in the Bull Moose primary while Lewis took the other two nominations. [LOCAL_PA_WASH_PACT; LOCAL_PA_WASH_GIFFORD]",
            "Lewis withdrew in favor of Democrat Vance McCormick. The hope was that Democrat A. Mitchell Palmer would clear the way for Pinchot in the Senate race. Palmer stayed in, McCormick declined to endorse Pinchot and Brumm kept running for governor. [LOCAL_PA_WASH_PACT]",
            "Penrose secured another Senate term. Pinchot finished fewer than 3,000 votes ahead of Palmer for second place. The failed bargain left voters with a different set of choices for each statewide office. [LOCAL_PA_WASH_RACE; LOCAL_PA_WASH_PACT]"
          ],
          "image": {
            "src": "/assets/party-history/pennsylvania-pirie-macdonald-pinchot-1909.jpg",
            "width": 2189,
            "height": 2860,
            "sourceId": "LOCAL_PA_WASH_GIFFORD",
            "alt": "Portrait by Pirie MacDonald of Gifford Pinchot with a thick mustache, dark jacket and high white collar.",
            "caption": "MacDonald photographed Pinchot in 1909. Five years later he was the Senate candidate acceptable to all three Pennsylvania Progressive lines.",
            "credit": "Pirie MacDonald · Library of Congress, 3c03915, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        },
        {
          "id": "aph-washington-party-of-pennsylvania-the-label-outlasted-some-loyalties",
          "heading": "The label outlasted some loyalties",
          "paragraphs": [
            "In Philadelphia, George Washington Edmonds had won in 1912 with Republican, Keystone, Lincoln and Washington endorsements. The next election gave him 22,165 Republican votes and another 5,965 Washington votes. In 1916 George Scott Graham also won on the Republican and Washington tickets. [LOCAL_PA_WASH_CITY]",
            "In western Pennsylvania, professor Henry W. Temple had won as a Progressive in 1912 by 698 votes over his Republican opponent. He and Hulings both lost in 1914. Temple returned as a Republican at a special election in 1915 and eventually chaired the House Foreign Affairs Committee. Hulings returned as a Republican in 1919. [LOCAL_PA_WASH_WEST; LOCAL_PA_WASH_PROF; LOCAL_PA_WASH_TEMPLE; LOCAL_PA_WASH_HULINGS]"
          ],
          "image": {
            "src": "/assets/party-history/pennsylvania-temple-harris-ewing.jpg",
            "width": 2904,
            "height": 3871,
            "sourceId": "LOCAL_PA_WASH_PROF",
            "alt": "Close portrait of Henry Temple wearing pince-nez glasses and a dark suit, his face turned slightly to one side.",
            "caption": "Temple taught at Washington and Jefferson College before representing Beaver, Lawrence and Washington counties in Congress.",
            "credit": "Harris & Ewing · Library of Congress, hec.17419, via Wikimedia Commons",
            "rights": "Public domain in the United States."
          }
        }
      ],
      "sourceIds": [
        "LOCAL_PA_WASH_NAME",
        "APH_AGR31",
        "LOCAL_PA_WASH_PAIR",
        "LOCAL_IL_BM_WEEK",
        "LOCAL_PA_WASH_SEVEN",
        "LOCAL_PA_WASH_OBJECTION",
        "LOCAL_PA_WASH_ANSWER",
        "LOCAL_PA_WASH_OIL",
        "LOCAL_PA_WASH_HULINGS",
        "LOCAL_PA_WASH_GENERAL",
        "LOCAL_PA_WASH_PACT",
        "LOCAL_PA_WASH_GIFFORD",
        "LOCAL_PA_WASH_RACE",
        "LOCAL_PA_WASH_CITY",
        "LOCAL_PA_WASH_WEST",
        "LOCAL_PA_WASH_PROF",
        "LOCAL_PA_WASH_TEMPLE"
      ],
      "relatedIds": [
        "aph-progressive-party-of-1912-or-bull-moose-party",
        "aph-progressive-party-of-illinois",
        "aph-progressive-party-of-california",
        "aph-keystone-party-of-pennsylvania"
      ],
      "timelineYear": 1912,
      "indexedPeriod": {
        "from": 1912,
        "to": 1916
      },
      "coverage": {
        "stateCodes": [
          "PA"
        ]
      }
    }
  ];

  const directory = window.ATLAS_COMPANION;
  const profiles = new Map(directory.profiles.map(p => [p.id, p]));
  const themes = new Map(directory.sections.map(s => [s.id, s]));
  window.ATLAS_DATA.content.sources.push(...sources);
  for (const profile of additions) {
    profile.isLocalAddition = true;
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
