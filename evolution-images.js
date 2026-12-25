/* Archival images selected for the Atlas party-evolution chapters. */
(() => {
  'use strict';
  const artwork = [
    {
      "sourceId": "EVOLUTION_WASHINGTON",
      "title": "George Washington’s Lansdowne Portrait",
      "kind": "Archival painting",
      "date": "1796",
      "url": "https://commons.wikimedia.org/wiki/File:Gilbert_Stuart%2C_George_Washington_(Lansdowne_portrait%2C_1796).jpg",
      "src": "/assets/party-evolution/washington.jpg",
      "width": 960,
      "height": 1542,
      "alt": "A full-length portrait of Washington in black, extending one hand beside a table draped in red.",
      "caption": "Gilbert Stuart painted Washington in 1796, near the end of the first presidency.",
      "credit": "Gilbert Stuart, Smithsonian National Portrait Gallery",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_JACKSON",
      "title": "Andrew Jackson in Military Dress",
      "kind": "Archival painting",
      "date": "1837",
      "url": "https://commons.wikimedia.org/wiki/File:Andrew_Jackson_by_Ralph_E._W._Earl_1837.jpg",
      "src": "/assets/party-evolution/jackson.jpg",
      "width": 700,
      "height": 843,
      "alt": "Jackson wears a dark military coat with gold epaulettes and a red sash.",
      "caption": "Ralph E. W. Earl’s portrait of Andrew Jackson, 1837. Jackson won the presidency in 1828.",
      "credit": "Ralph E. W. Earl, via Wikimedia Commons",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_HARRISON",
      "title": "William Henry Harrison Campaign Banner",
      "kind": "Archival campaign print",
      "date": "Circa 1840",
      "url": "https://commons.wikimedia.org/wiki/File:WmHHarrison-poster.jpg",
      "src": "/assets/party-evolution/harrison.jpg",
      "width": 898,
      "height": 1134,
      "alt": "Harrison on horseback, surrounded by small scenes from his life and military career.",
      "caption": "Campaign lithograph for Whig candidate William Henry Harrison, circa 1840.",
      "credit": "George Endicott, Library of Congress",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_LINCOLN",
      "title": "Abraham Lincoln at the Time of the Cooper Union Address",
      "kind": "Archival photograph",
      "date": "February 27, 1860",
      "url": "https://commons.wikimedia.org/wiki/File:Abraham_Lincoln_by_Brady.jpg",
      "src": "/assets/party-evolution/lincoln.jpg",
      "width": 960,
      "height": 1494,
      "alt": "A beardless Lincoln stands beside a column with his hand on a book.",
      "caption": "Mathew Brady photographed Abraham Lincoln on the day of his Cooper Union address in 1860.",
      "credit": "Mathew Brady, via Wikimedia Commons",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_EMANCIPATION",
      "title": "First Reading of the Emancipation Proclamation",
      "kind": "Archival painting",
      "date": "1864",
      "url": "https://commons.wikimedia.org/wiki/File:Emancipation_proclamation.jpg",
      "src": "/assets/party-evolution/emancipation.jpg",
      "width": 1280,
      "height": 781,
      "alt": "Lincoln sits with papers at a table as members of his Cabinet gather around him.",
      "caption": "Francis Bicknell Carpenter’s 1864 painting depicts Lincoln discussing emancipation with his Cabinet in 1862.",
      "credit": "Francis Bicknell Carpenter, U.S. Senate Collection",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_RECONSTRUCTION",
      "title": "Black Members of Congress During Reconstruction",
      "kind": "Archival lithograph",
      "date": "1872",
      "url": "https://commons.wikimedia.org/wiki/File:First_Colored_Senator_and_Representatives.jpg",
      "src": "/assets/party-evolution/reconstruction.jpg",
      "width": 1280,
      "height": 966,
      "alt": "A lithograph depicts Senator Hiram Revels and six Black representatives in two rows.",
      "caption": "This 1872 print depicts Hiram Revels and six Black members of the U.S. House during Reconstruction.",
      "credit": "Currier & Ives, Library of Congress. Digital restoration by Adam Cuerden",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_COMMISSION",
      "title": "The Electoral Commission Hears the Florida Case",
      "kind": "Archival engraving",
      "date": "February 1877",
      "url": "https://commons.wikimedia.org/wiki/File:Electoral_Commission_%22Florida_Case%22_is_seen_in_the_Supreme_Court_Chambers_with_Hon._Davis_Dudley_Field_opening_on_behalf_of_the_Tilden_objectors%2C_1877.jpg",
      "src": "/assets/party-evolution/commission.jpg",
      "width": 800,
      "height": 588,
      "alt": "Rows of people sit in a crowded courtroom while the Electoral Commission hears the Florida case.",
      "caption": "A period engraving depicts the commission hearing objections to Florida’s electoral votes in February 1877.",
      "credit": "Frank Leslie’s Illustrated Newspaper, via Wikimedia Commons",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_MCKINLEY",
      "title": "William McKinley, Circa 1896",
      "kind": "Archival photograph",
      "date": "Circa 1896",
      "url": "https://commons.wikimedia.org/wiki/File:WmMcKinley.jpg",
      "src": "/assets/party-evolution/mckinley.jpg",
      "width": 442,
      "height": 575,
      "alt": "William McKinley stands in profile in a dark coat with one hand near his waistcoat.",
      "caption": "Frederick Gutekunst’s portrait of Republican candidate William McKinley, circa 1896.",
      "credit": "Frederick Gutekunst, Library of Congress",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_COOLIDGE",
      "title": "Calvin Coolidge as Governor of Massachusetts",
      "kind": "Archival photograph",
      "date": "1919",
      "url": "https://commons.wikimedia.org/wiki/File:Calvin_Coolidge_cph.3g10777_(cropped).jpg",
      "src": "/assets/party-evolution/coolidge.jpg",
      "width": 960,
      "height": 1280,
      "alt": "Coolidge faces slightly right in a dark jacket and vest in this sepia portrait.",
      "caption": "Calvin Coolidge as Massachusetts governor in 1919, before his 1924 presidential campaign.",
      "credit": "Notman Studio, Library of Congress. Digital restoration by Adam Cuerden",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_SMITH",
      "title": "Al Smith, Governor of New York",
      "kind": "Archival photograph",
      "date": "Circa 1920s–1930s",
      "url": "https://commons.wikimedia.org/wiki/File:AlfredSmith.jpg",
      "src": "/assets/party-evolution/smith.jpg",
      "width": 1280,
      "height": 1569,
      "alt": "Al Smith wears a pinstriped suit with a pocket handkerchief.",
      "caption": "Al Smith, the Democratic nominee for president in 1928, in a Harris & Ewing portrait.",
      "credit": "Harris & Ewing, Library of Congress",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_ROOSEVELT",
      "title": "Franklin D. Roosevelt’s First Inaugural Address",
      "kind": "Archival photograph",
      "date": "March 4, 1933",
      "url": "https://commons.wikimedia.org/wiki/File:FDR-First-Inaugural-1933.jpg",
      "src": "/assets/party-evolution/roosevelt.jpg",
      "width": 1280,
      "height": 1003,
      "alt": "Roosevelt speaks from a crowded platform beneath draped flags and a large seal.",
      "caption": "Franklin D. Roosevelt delivers his first inaugural address on March 4, 1933.",
      "credit": "FDR Presidential Library & Museum",
      "rights": "Creative Commons Attribution 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
    },
    {
      "sourceId": "EVOLUTION_LANGE",
      "title": "Migrant Mother, Nipomo, California",
      "kind": "Archival photograph",
      "date": "March 1936",
      "url": "https://commons.wikimedia.org/wiki/File:Lange-MigrantMother02.jpg",
      "src": "/assets/party-evolution/lange.jpg",
      "width": 960,
      "height": 1248,
      "alt": "Florence Owens Thompson holds one hand to her face while two children turn toward her shoulders.",
      "caption": "Dorothea Lange photographed Florence Owens Thompson and her children in Nipomo, California, in 1936.",
      "credit": "Dorothea Lange, Farm Security Administration collection, Library of Congress",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_BETHUNE",
      "title": "Mary McLeod Bethune, April 1949",
      "kind": "Archival photograph",
      "date": "April 6, 1949",
      "url": "https://commons.wikimedia.org/wiki/File:Mary_McLeod_Bethune_by_Carl_Van_Vechten.jpg",
      "src": "/assets/party-evolution/bethune.jpg",
      "width": 960,
      "height": 1350,
      "alt": "Mary McLeod Bethune sits in a dark jacket with a light scarf at the collar.",
      "caption": "Mary McLeod Bethune, who advised the Roosevelt administration, in Carl Van Vechten’s 1949 portrait.",
      "credit": "Carl Van Vechten, Library of Congress. Digital restoration by Adam Cuerden",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_TRUMAN",
      "title": "Harry Truman on a Whistle-Stop Campaign Tour",
      "kind": "Archival photograph",
      "date": "1948",
      "url": "https://www.trumanlibrary.gov/photograph-records/2012-384",
      "src": "/assets/party-evolution/truman.jpg",
      "width": 800,
      "height": 674,
      "alt": "Truman holds up a sheet of paper from a railway platform beside a bank of microphones.",
      "caption": "Harry Truman speaks from a train during the 1948 presidential campaign.",
      "credit": "Harry S. Truman Presidential Library & Museum",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_EISENHOWER",
      "title": "Dwight D. Eisenhower’s Official Portrait",
      "kind": "Archival photograph",
      "date": "May 29, 1959",
      "url": "https://commons.wikimedia.org/wiki/File:Dwight_D._Eisenhower%2C_official_photo_portrait%2C_May_29%2C_1959.jpg",
      "src": "/assets/party-evolution/eisenhower.jpg",
      "width": 1280,
      "height": 1598,
      "alt": "Eisenhower faces the camera in a gray suit and blue tie against a dark blue background.",
      "caption": "Dwight D. Eisenhower’s 1959 White House portrait, during his second term.",
      "credit": "The White House, Eisenhower Presidential Library",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_ALASKA",
      "title": "Eisenhower Signs Alaska’s Statehood Proclamation",
      "kind": "Archival photograph",
      "date": "January 3, 1959",
      "url": "https://www.eisenhowerlibrary.gov/media/2956",
      "src": "/assets/party-evolution/alaska.jpg",
      "width": 432,
      "height": 346,
      "alt": "Eisenhower signs a document at a table while several people stand behind him.",
      "caption": "Eisenhower signs the proclamation admitting Alaska as the 49th state, January 3, 1959.",
      "credit": "White House photograph collection, Eisenhower Presidential Library",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_HAWAII",
      "title": "Eisenhower Signs the Hawaii Statehood Bill",
      "kind": "Archival photograph",
      "date": "March 18, 1959",
      "url": "https://www.eisenhowerlibrary.gov/media/3097",
      "src": "/assets/party-evolution/hawaii.jpg",
      "width": 340,
      "height": 432,
      "alt": "Eisenhower leans over the bill at a desk while Vice President Nixon stands beside him.",
      "caption": "Eisenhower signs the statehood bill on March 18, 1959. Hawaiʻi entered the Union that August.",
      "credit": "White House photograph collection, Eisenhower Presidential Library",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_MARCH",
      "title": "The March on Washington for Jobs and Freedom",
      "kind": "Archival photograph",
      "date": "August 28, 1963",
      "url": "https://commons.wikimedia.org/wiki/File:View_of_Crowd_at_1963_March_on_Washington.jpg",
      "src": "/assets/party-evolution/march.jpg",
      "width": 588,
      "height": 458,
      "alt": "Marchers fill the grounds around the Reflecting Pool, with the Washington Monument in the distance.",
      "caption": "Crowds gather on the National Mall for the March on Washington for Jobs and Freedom, August 1963.",
      "credit": "U.S. Information Agency, National Archives",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_GOLDWATER",
      "title": "Goldwater–Miller Campaign Sticker",
      "kind": "Archival campaign artifact",
      "date": "1964",
      "url": "https://commons.wikimedia.org/wiki/File:Barry_Goldwater_presidential_campaign%2C_1964.png",
      "src": "/assets/party-evolution/goldwater.png",
      "width": 924,
      "height": 278,
      "alt": "A red, white and blue sticker reads ‘A Choice Not an Echo,’ ‘Goldwater–Miller’ and ‘1964.’",
      "caption": "Barry Goldwater and William Miller’s 1964 Republican campaign used this bumper sticker.",
      "credit": "Goldwater–Miller campaign, via Wikimedia Commons",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_VOTING_RIGHTS",
      "title": "Johnson Signs the Voting Rights Act",
      "kind": "Archival photograph",
      "date": "August 6, 1965",
      "url": "https://commons.wikimedia.org/wiki/File:LyndonJohnson_signs_Voting_Rights_Act_of_1965.jpg",
      "src": "/assets/party-evolution/voting-rights.jpg",
      "width": 1280,
      "height": 859,
      "alt": "Johnson signs the act at a desk while Martin Luther King Jr. and other civil rights leaders look on.",
      "caption": "Lyndon B. Johnson signs the Voting Rights Act of 1965 in the U.S. Capitol.",
      "credit": "Yoichi Okamoto, Lyndon B. Johnson Presidential Library",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_WALLACE",
      "title": "George Wallace at the University of Alabama",
      "kind": "Archival photograph",
      "date": "June 11, 1963",
      "url": "https://commons.wikimedia.org/wiki/File:Wallace_at_University_of_Alabama_edit2.jpg",
      "src": "/assets/party-evolution/wallace.jpg",
      "width": 1280,
      "height": 917,
      "alt": "Governor George Wallace stands at a doorway facing officials, including Deputy U.S. Attorney General Nicholas Katzenbach.",
      "caption": "George Wallace attempts to block university integration in 1963. He later ran for president in 1968.",
      "credit": "Warren K. Leffler, U.S. News & World Report collection, Library of Congress",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_NIXON",
      "title": "Richard Nixon’s Presidential Portrait",
      "kind": "Archival photograph",
      "date": "June 1, 1972",
      "url": "https://commons.wikimedia.org/wiki/File:Richard_Nixon_presidential_portrait_(1).jpg",
      "src": "/assets/party-evolution/nixon.jpg",
      "width": 960,
      "height": 1280,
      "alt": "Richard Nixon faces the camera wearing a dark blue suit and an American flag lapel pin.",
      "caption": "Richard Nixon’s presidential portrait from 1972. He first won the White House in 1968.",
      "credit": "U.S. Army Audiovisual Center, National Archives",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_CARTER",
      "title": "Jimmy Carter’s Official Portrait",
      "kind": "Archival photograph",
      "date": "January 31, 1977",
      "url": "https://commons.wikimedia.org/wiki/File:Official_Portrait_of_Jimmy_Carter_(1977).jpg",
      "src": "/assets/party-evolution/carter.jpg",
      "width": 960,
      "height": 1336,
      "alt": "Carter smiles in a blue suit beside an American flag and a bookcase.",
      "caption": "Jimmy Carter in his January 1977 official portrait, following the 1976 election.",
      "credit": "The White House, Library of Congress",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_REAGAN",
      "title": "Ronald Reagan’s Official Portrait",
      "kind": "Archival photograph",
      "date": "February 7, 1981",
      "url": "https://commons.wikimedia.org/wiki/File:Official_Portrait_of_President_Ronald_Reagan%2C_1981.jpg",
      "src": "/assets/party-evolution/reagan.jpg",
      "width": 1280,
      "height": 1498,
      "alt": "Reagan stands beside American and presidential flags in a dark suit and red tie.",
      "caption": "Ronald Reagan’s first official portrait after winning the 1980 election.",
      "credit": "Michael Evans, The White House",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_FERRARO",
      "title": "Geraldine Ferraro on the House Floor",
      "kind": "Archival video still",
      "date": "August 9, 1984",
      "url": "https://commons.wikimedia.org/wiki/File:Geraldine_Ferraro_on_the_House_Floor_1984.jpg",
      "src": "/assets/party-evolution/ferraro.jpg",
      "width": 1280,
      "height": 1424,
      "alt": "Ferraro speaks into a microphone in a blue jacket and glasses.",
      "caption": "Geraldine Ferraro on the House floor in 1984, the year she became the Democratic vice-presidential nominee.",
      "credit": "U.S. House of Representatives floor coverage, via C-SPAN",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_CLINTON",
      "title": "Bill Clinton Takes the Presidential Oath",
      "kind": "Archival photograph",
      "date": "January 20, 1993",
      "url": "https://commons.wikimedia.org/wiki/File:Bill_Clinton_taking_the_oath_of_office%2C_1993.jpg",
      "src": "/assets/party-evolution/clinton.jpg",
      "width": 1280,
      "height": 867,
      "alt": "Bill Clinton raises his right hand beside Hillary Rodham Clinton as Chief Justice William Rehnquist administers the oath.",
      "caption": "Bill Clinton takes the presidential oath on January 20, 1993, before the congressional shift of 1994.",
      "credit": "Official White House photograph, Library of Congress",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_GINGRICH",
      "title": "Newt Gingrich’s Portrait as Speaker",
      "kind": "Archival photograph",
      "date": "Circa 1995–1999",
      "url": "https://commons.wikimedia.org/wiki/File:Newt_Gingrich_official_portrait.jpg",
      "src": "/assets/party-evolution/gingrich.jpg",
      "width": 1104,
      "height": 1193,
      "alt": "Newt Gingrich sits beside an American flag in a dark jacket and patterned tie.",
      "caption": "Newt Gingrich became Speaker in 1995 after Republicans won the House in the 1994 midterms.",
      "credit": "United States Congress, via Wikimedia Commons",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_BUSH",
      "title": "George W. Bush’s Official Portrait",
      "kind": "Archival photograph",
      "date": "January 14, 2003",
      "url": "https://commons.wikimedia.org/wiki/File:George-W-Bush.jpeg",
      "src": "/assets/party-evolution/bush.jpg",
      "width": 960,
      "height": 1270,
      "alt": "George W. Bush smiles beside an American flag, wearing a dark suit and blue tie.",
      "caption": "George W. Bush during his first term, between the presidential elections of 2000 and 2004.",
      "credit": "Eric Draper, The White House",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_OBAMA",
      "title": "Crowd at Barack Obama’s First Inauguration",
      "kind": "Archival photograph",
      "date": "January 20, 2009",
      "url": "https://commons.wikimedia.org/wiki/File:Crowd_at_National_Mall_for_Obama_inauguration_1-20-09_hires_090120-F-6184M-007a.jpg",
      "src": "/assets/party-evolution/obama.jpg",
      "width": 1280,
      "height": 853,
      "alt": "The National Mall is filled with people, with the Washington Monument rising beyond them.",
      "caption": "People fill the National Mall when Barack Obama takes office in January 2009 after his 2008 victory.",
      "credit": "Senior Master Sgt. Thomas Meneguin, U.S. Air Force",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_TRUMP",
      "title": "Donald Trump’s First-Term Official Portrait",
      "kind": "Archival photograph",
      "date": "October 6, 2017",
      "url": "https://commons.wikimedia.org/wiki/File:Official_portrait_of_President_Donald_J._Trump_(Library_of_Congress).jpg",
      "src": "/assets/party-evolution/trump.jpg",
      "width": 960,
      "height": 1216,
      "alt": "Donald Trump stands beside an American flag in a dark suit and blue tie.",
      "caption": "Donald Trump’s first-term portrait, made the year after the 2016 election.",
      "credit": "Shealah Craighead, The White House, Library of Congress",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_HILLARY",
      "title": "Hillary Clinton’s State Department Portrait",
      "kind": "Archival photograph",
      "date": "January 27, 2009",
      "url": "https://commons.wikimedia.org/wiki/File:Hillary_Clinton_official_Secretary_of_State_portrait_crop.jpg",
      "src": "/assets/party-evolution/hillary.jpg",
      "width": 960,
      "height": 1200,
      "alt": "Hillary Clinton wears a dark jacket and red blouse beside a U.S. flag.",
      "caption": "Hillary Clinton, the 2016 Democratic nominee, in her 2009 portrait as secretary of state.",
      "credit": "U.S. Department of State",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_BIDEN",
      "title": "Joe Biden Takes the Presidential Oath",
      "kind": "Archival photograph",
      "date": "January 20, 2021",
      "url": "https://commons.wikimedia.org/wiki/File:210120-D-WD757-2048_(50861227481).jpg",
      "src": "/assets/party-evolution/biden.jpg",
      "width": 1280,
      "height": 853,
      "alt": "Chief Justice John Roberts faces Joe Biden, whose back is toward the camera, at the 2021 inauguration.",
      "caption": "Chief Justice John Roberts administers the presidential oath to Joe Biden on January 20, 2021.",
      "credit": "Office of the Chairman of the Joint Chiefs of Staff",
      "rights": "Creative Commons Attribution 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
    },
    {
      "sourceId": "EVOLUTION_HARRIS",
      "title": "Kamala Harris’s Official Vice-Presidential Portrait",
      "kind": "Archival photograph",
      "date": "March 5, 2021",
      "url": "https://commons.wikimedia.org/wiki/File:Kamala_Harris_Vice_Presidential_Portrait.jpg",
      "src": "/assets/party-evolution/harris.jpg",
      "width": 960,
      "height": 1200,
      "alt": "Kamala Harris smiles in a blue jacket and pearl necklace beside an American flag.",
      "caption": "Kamala Harris, the Democratic presidential nominee in 2024, in her 2021 official vice-presidential portrait.",
      "credit": "Lawrence Jackson, The White House",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_JANUARY_2025",
      "title": "Donald Trump Takes the Presidential Oath in 2025",
      "kind": "Archival photograph",
      "date": "January 20, 2025",
      "url": "https://commons.wikimedia.org/wiki/File:Donald_Trump_2nd_Inauguration.jpg",
      "src": "/assets/party-evolution/january-2025.jpg",
      "width": 1080,
      "height": 719,
      "alt": "Trump raises his right hand while taking the oath in the Capitol Rotunda, surrounded by guests.",
      "caption": "Donald Trump takes the presidential oath in the Capitol Rotunda after the 2024 election.",
      "credit": "U.S. House Creative Services",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_CAPITOL",
      "title": "West Front of the United States Capitol",
      "kind": "Institutional photograph",
      "date": "1997",
      "url": "https://commons.wikimedia.org/wiki/File:United_States_Capitol_-_west_front.jpg",
      "src": "/assets/party-evolution/capitol.jpg",
      "width": 1280,
      "height": 664,
      "alt": "The white Capitol dome and west front of the building are seen across lawns under a blue sky.",
      "caption": "The Capitol’s west front in 1997. Congress holds its legislative sessions in the building.",
      "credit": "Architect of the Capitol",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_HOUSE",
      "title": "U.S. House Chamber",
      "kind": "Institutional photograph",
      "date": "February 27, 2017",
      "url": "https://commons.wikimedia.org/wiki/File:United_States_House_of_Representatives_chamber.jpg",
      "src": "/assets/party-evolution/house.jpg",
      "width": 1080,
      "height": 566,
      "alt": "Curved rows of seats face the rostrum in the U.S. House chamber.",
      "caption": "The House chamber at the Capitol, photographed in 2017.",
      "credit": "Office of the Speaker of the United States House",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_SENATE",
      "title": "U.S. Senate Chamber Group Photograph",
      "kind": "Institutional photograph",
      "url": "https://commons.wikimedia.org/wiki/File:US_Senate_Session_Chamber.jpg",
      "src": "/assets/party-evolution/senate.jpg",
      "width": 610,
      "height": 481,
      "alt": "A large group sits and stands in the Senate chamber beneath a gallery filled with observers.",
      "caption": "An archival group portrait in the U.S. Senate chamber, the setting for the Senate’s legislative work.",
      "credit": "U.S. Senate Photo Studio",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_WAR",
      "title": "‘We Can Do It!’ Wartime Production Poster",
      "kind": "Archival poster",
      "date": "1942",
      "url": "https://commons.wikimedia.org/wiki/File:We_Can_Do_It!.jpg",
      "src": "/assets/party-evolution/war.jpg",
      "width": 960,
      "height": 1242,
      "alt": "A woman in a blue work shirt and polka-dot headscarf raises a flexed arm under the words ‘We Can Do It!’",
      "caption": "J. Howard Miller designed this wartime production poster for Westinghouse in 1942.",
      "credit": "J. Howard Miller, Westinghouse. National Museum of American History",
      "rights": "Public domain in the United States."
    },
    {
      "sourceId": "EVOLUTION_TRUMBULL",
      "title": "Declaration of Independence, John Trumbull",
      "kind": "Archival painting",
      "date": "1817–1818",
      "url": "https://commons.wikimedia.org/wiki/File:Declaration_of_Independence_(1819),_by_John_Trumbull.jpg",
      "src": "/assets/trumbull-declaration.jpg",
      "width": 1800,
      "height": 1182,
      "alt": "The drafting committee presents a document to a seated presiding officer in a crowded hall.",
      "caption": "John Trumbull’s retrospective painting depicts the drafting committee presenting the Declaration in 1776.",
      "credit": "John Trumbull, Architect of the Capitol",
      "rights": "Public domain in the United States."
    }
  ];

  const periodSources = {
    1789: ["EVOLUTION_WASHINGTON", "EVOLUTION_TRUMBULL", "HIST_CT_WOLCOTT"],
    1828: ["EVOLUTION_JACKSON", "HIST_CT_WOLCOTT", "EVOLUTION_HARRISON"],
    1840: ["EVOLUTION_HARRISON", "EVOLUTION_JACKSON", "HIST_FREE_SOIL_PRINT"],
    1854: ["HIST_FREE_SOIL_PRINT", "EVOLUTION_LINCOLN", "LOCAL_BAL_BROWN_PORTRAIT"],
    1860: ["EVOLUTION_LINCOLN", "LOCAL_BAL_BROWN_PORTRAIT", "EVOLUTION_EMANCIPATION"],
    1863: ["EVOLUTION_EMANCIPATION", "EVOLUTION_LINCOLN", "EVOLUTION_RECONSTRUCTION"],
    1868: ["EVOLUTION_RECONSTRUCTION", "HIST_UT_FIRST_BALLOTS", "EVOLUTION_EMANCIPATION"],
    1877: ["EVOLUTION_COMMISSION", "EVOLUTION_RECONSTRUCTION", "HIST_READJUSTER_MAHONE"],
    1896: ["EVOLUTION_MCKINLEY", "HIST_GREENBACK_WEAVER", "HIST_LOCKWOOD_PORTRAIT"],
    1912: ["LOCAL_LA_GGO_ALEXANDER_PORTRAIT", "LOCAL_PA_CAPITOL_PHOTO", "HIST_SEATTLE_CEDAR_PHOTO"],
    1924: ["LOCAL_OK_FLRL_BARBECUE_PHOTO", "HIST_NWP_BANNER", "EVOLUTION_COOLIDGE"],
    1928: ["EVOLUTION_SMITH", "EVOLUTION_COOLIDGE", "HIST_BERGER_GROUP"],
    1932: ["EVOLUTION_ROOSEVELT", "EVOLUTION_LANGE", "EVOLUTION_SMITH"],
    1936: ["EVOLUTION_LANGE", "EVOLUTION_BETHUNE", "EVOLUTION_ROOSEVELT"],
    1940: ["EVOLUTION_WAR", "EVOLUTION_ROOSEVELT", "EVOLUTION_BETHUNE"],
    1948: ["EVOLUTION_TRUMAN", "EVOLUTION_BETHUNE", "HIST_PR_SIGNING"],
    1956: ["EVOLUTION_EISENHOWER", "EVOLUTION_TRUMAN", "EVOLUTION_ALASKA"],
    1959: ["EVOLUTION_ALASKA", "EVOLUTION_HAWAII", "EVOLUTION_EISENHOWER"],
    1964: ["EVOLUTION_MARCH", "HIST_MFDP_PHOTO", "EVOLUTION_GOLDWATER"],
    1965: ["EVOLUTION_VOTING_RIGHTS", "EVOLUTION_MARCH", "HIST_MFDP_PHOTO"],
    1968: ["EVOLUTION_NIXON", "EVOLUTION_WALLACE", "EVOLUTION_VOTING_RIGHTS"],
    1976: ["EVOLUTION_CARTER", "EVOLUTION_NIXON", "EVOLUTION_FERRARO"],
    1980: ["EVOLUTION_REAGAN", "EVOLUTION_CARTER", "HIST_CHI_WASHINGTON_PHOTO"],
    1984: ["EVOLUTION_FERRARO", "EVOLUTION_REAGAN", "HIST_CHI_WASHINGTON_PHOTO"],
    1994: ["EVOLUTION_GINGRICH", "EVOLUTION_CLINTON", "EVOLUTION_HOUSE"],
    2000: ["EVOLUTION_BUSH", "EVOLUTION_CLINTON", "EVOLUTION_SENATE"],
    2004: ["EVOLUTION_BUSH", "EVOLUTION_HOUSE", "EVOLUTION_CAPITOL"],
    2008: ["EVOLUTION_OBAMA", "EVOLUTION_BUSH", "EVOLUTION_HOUSE"],
    2016: ["EVOLUTION_TRUMP", "EVOLUTION_HILLARY", "EVOLUTION_OBAMA"],
    2024: ["EVOLUTION_HARRIS", "EVOLUTION_JANUARY_2025", "EVOLUTION_BIDEN"],
    2025: ["EVOLUTION_JANUARY_2025", "EVOLUTION_CAPITOL", "EVOLUTION_HOUSE"],
    2026: ["EVOLUTION_SENATE", "EVOLUTION_HOUSE", "EVOLUTION_CAPITOL"]
  };

  const library = new Map(window.ATLAS_DATA.content.sources.map(source => [source.id, source]));
  const images = new Map();
  for (const profile of window.ATLAS_COMPANION.profiles) {
    for (const {image} of profile.sections) {
      if (image) images.set(image.sourceId, {...image, title:library.get(image.sourceId).title});
    }
  }
  for (const {url, kind, date, ...image} of artwork) {
    window.ATLAS_DATA.content.sources.push({
      id:image.sourceId, title:image.title, publisher:image.credit, url, kind, date,
      description:image.caption + ' ' + image.rights
    });
    images.set(image.sourceId,image);
  }
  const byYear = Object.fromEntries(Object.entries(periodSources).map(([year, ids]) => [
    year, ids.map(id => {
      const image = images.get(id);
      if (!image) throw new Error('Unknown image record for ' + year + ': ' + id);
      return image;
    })
  ]));

  function render(year, escape, loading = 'lazy') {
    const gallery = 'evolution-images-' + year;
    const heading = gallery + '-title';
    const figures = byYear[year].map(image => {
      const sourcePath = '/atlas/sources/' + encodeURIComponent(image.sourceId) + '.html';
      const license = image.licenseUrl
        ? `<a href="${escape(image.licenseUrl)}" aria-label="${escape(image.rights)} for ${escape(image.title)}">${escape(image.rights)}</a>`
        : '';
      return `<figure class="evolution-archive">
        <div class="evolution-archive-media"><img src="${escape(image.src)}" width="${image.width}" height="${image.height}"
          loading="${loading}" decoding="async" alt="${escape(image.alt)}"></div>
        <figcaption><span>${escape(image.caption)}</span><span>${escape(image.credit)}</span>${license}
          <a href="${sourcePath}" aria-label="Image record for ${escape(image.title)}">Image record</a>
        </figcaption>
      </figure>`;
    });
    return `<section class="evolution-archives" id="${gallery}" aria-labelledby="${heading}">
      <h3 id="${heading}">Archival images</h3><div class="evolution-archive-grid">${figures.join('')}</div>
    </section>`;
  }

  window.ATLAS_EVOLUTION = {byYear,render};
})();
