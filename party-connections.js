/* Cited connections between public party histories. */
(() => {
  'use strict';

  const connections = [
    {
      profiles: ["aph-federalist-party","aph-democratic-republican-party-or-jeffersonian-republicans"],
      kind: "Rival parties",
      heading: "The first transfer of presidential power",
      text: "The Federalists and Jeffersonian Republicans organized in opposition to each other during Washington’s presidency. Their rivalry produced an unusual administration in 1797, when the original electoral rules made the defeated Jefferson vice president under Adams. In 1800, a tie between Republicans Jefferson and Aaron Burr then sent the choice of president to the House.",
      sourceIds: ["APH_EAR02","DIR_002A","DIR_002B"]
    },
    {
      profiles: ["aph-federalist-party","aph-anti-federalists-and-the-ratification-debates"],
      kind: "Historical comparison",
      heading: "From ratification to governing",
      text: "The Anti-Federalist essays belong to the fight over ratifying the Constitution in 1787 and 1788. The Federalist Party took shape during the government’s first years, when Hamilton’s financial program and American neutrality in European wars divided former ratification allies. The same label can therefore refer to a constitutional position in one decade and a governing coalition in the next.",
      sourceIds: ["REF_350","REF_351","APH_SYS01","APH_EAR02"]
    },
    {
      profiles: ["aph-anti-federalists-and-the-ratification-debates","aph-constitutionalists-of-pennsylvania"],
      kind: "Historical comparison",
      heading: "Debating power in two constitutions",
      text: "Pennsylvania’s Constitutionalists defended the state constitution of 1776 and its single legislative chamber. Anti-Federalists scrutinized how the proposed federal Constitution would distribute authority among the states, Congress and federal courts. The Pennsylvania ratification records show how the struggle over a new national government intersected with an older state rivalry.",
      sourceIds: ["LOCAL_010","LOCAL_012","REF_350"]
    },
    {
      profiles: ["aph-national-republican-party","aph-whig-party"],
      kind: "Party formation",
      heading: "Clay’s program in a broader coalition",
      text: "Henry Clay promoted a protective tariff, a national bank and internal improvements as the American System. National Republicans carried that program into the contest with Jackson. The Whigs brought together a broader opposition in the 1830s, with room for politicians united chiefly by objections to Jackson’s use of presidential power.",
      sourceIds: ["REF_007","DIR_003A","APH_EAR05"]
    },
    {
      profiles: ["aph-democratic-party-institutional-origins","aph-nullifier-party-and-south-carolina-nullification-movement"],
      kind: "Rival parties",
      heading: "Nullification divided Jackson’s coalition",
      text: "South Carolina’s convention claimed the authority to nullify federal tariffs in November 1832. Jackson’s proclamation rejected that claim, placing him in open conflict with South Carolina’s nullifiers. Martin Van Buren’s election to the vice presidency for Jackson’s second term helped consolidate the political coalition that became the Democratic Party.",
      sourceIds: ["DIR_008A","REF_022","DIR_005C"]
    },
    {
      profiles: ["aph-democratic-party-institutional-origins","aph-troup-and-clark-parties-of-georgia"],
      kind: "Historical comparison",
      heading: "State and national party loyalties",
      text: "In Georgia, voters and newspapers organized around George Troup and John Clark after their contests for governor. At the national level, Jackson and Van Buren built a coalition across multiple states through conventions and coordinated campaigns. Comparing the two shows how the same electorate could identify with a state faction and participate in a newer national party system.",
      sourceIds: ["LOCAL_003","LOCAL_005","APH_EAR08","APH_EAR05"]
    },
    {
      profiles: ["aph-troup-and-clark-parties-of-georgia","aph-relief-and-anti-relief-parties-of-kentucky"],
      kind: "Historical comparison",
      heading: "What held an early state party together",
      text: "In Georgia, rival political networks took the names of George Troup and John Clark. In Kentucky, the opposing labels Relief and Anti-Relief came from a fight over debts and the courts. Both rivalries outlasted individual elections, with newspapers sustaining the Georgia factions and competing judicial claims giving the Kentucky dispute its institutional form.",
      sourceIds: ["LOCAL_003","LOCAL_005","LOCAL_006","LOCAL_008"]
    },
    {
      profiles: ["aph-republican-party-institutional-origins","aph-anti-nebraska-coalitions-of-1854"],
      kind: "Party formation",
      heading: "Anti-Nebraska candidates and Republican organization",
      text: "In 1854, opponents of the Kansas-Nebraska Act could campaign as Anti-Nebraska candidates while keeping older political ties. The emerging Republican Party gave this opposition a durable national organization. Its 1856 platform made resistance to the extension of slavery into federal territories an explicit national commitment.",
      sourceIds: ["REF_360","REF_362","APH_EAR10","APH_EAR11"]
    },
    {
      profiles: ["aph-whig-party","aph-anti-masonic-party"],
      kind: "Party formation",
      heading: "Anti-Masonic organizing and the Whig opposition",
      text: "The Anti-Masonic convention of 1831 made it possible to nominate a presidential ticket through delegates gathered from several states. As the Whigs assembled their opposition to Jackson, politicians with Anti-Masonic ties helped broaden the coalition. Some state organizations retained the older label longer than others, as Vermont’s 1835 gubernatorial contest illustrates. The Whig platform of 1852 shows the convention system later carrying debates over the legislative compromise on slavery.",
      sourceIds: ["APH_EAR13","DIR_007B","APH_EAR05","APH_EAR06"]
    },
    {
      profiles: ["aph-liberty-party","aph-free-soil-party"],
      kind: "Party formation",
      heading: "From Liberty to a larger antislavery ticket",
      text: "Liberty Party organizers established an independent electoral campaign against slavery in the 1840s. In 1848, Free Soil united some of those activists with dissident Democrats and Whigs around opposition to slavery’s expansion. The two platforms show how a broader coalition focused its national appeal on the federal territories.",
      sourceIds: ["DIR_009A","APH_EAR41","APH_EAR18","APH_EAR38"]
    },
    {
      profiles: ["aph-american-party-or-know-nothings","aph-constitutional-union-party"],
      kind: "Party formation",
      heading: "Former Know Nothings in the Union ticket",
      text: "The American Party drew voters from the collapsing Whigs and nominated Millard Fillmore in 1856. Some former American Party supporters later helped assemble the Constitutional Union ticket. Its 1860 platform stressed the Constitution, the Union and enforcement of law at a time when the country’s presidential choices were dividing along sectional lines.",
      sourceIds: ["APH_EAR22","APH_EAR23","APH_EAR24","APH_EAR25"]
    },
    {
      profiles: ["aph-workingmen-s-parties-of-the-1820s-and-1830s","aph-equal-rights-party-or-locofocos"],
      kind: "Historical comparison",
      heading: "Education and economic privilege in early New York",
      text: "The Workingmen’s campaigns put public education and the prospects of wage earners before voters. The Locofocos attacked special privileges conferred by charters and monopolies from within the Democratic political world. The two records preserve distinct ways that early labor and equal-rights advocates challenged economic privilege.",
      sourceIds: ["DIR_013A","APH_EAR27","REF_040","APH_EAR40"]
    },
    {
      profiles: ["aph-workingmen-s-parties-of-the-1820s-and-1830s","aph-anti-rent-political-movement-and-electoral-organizations"],
      kind: "Historical comparison",
      heading: "Urban wages and rural land tenure",
      text: "Workingmen’s tickets drew attention to schooling and the insecurity of wage labor in growing cities. New York’s Anti-Renters organized around leases and the powers retained by large landowners. Both movements used electoral pressure, taking different grievances into contests over the laws that shaped economic independence.",
      sourceIds: ["APH_EAR27","APH_EAR28","APH_EAR31","DIR_015A"]
    },
    {
      profiles: ["aph-national-union-ticket-and-coalition-of-1864","aph-radical-democracy-party-of-1864"],
      kind: "Rival parties",
      heading: "Two Unionist tickets in 1864",
      text: "Lincoln’s National Union ticket included War Democrat Andrew Johnson and sought support across old party lines. Radical Democracy nominated John C. Frémont as a challenger from within the antislavery and Union camp. Frémont withdrew in September, leaving the disagreement visible in his convention record and withdrawal letter.",
      sourceIds: ["APH_EAR32","APH_EAR33","APH_EAR47","DIR_017A"]
    },
    {
      profiles: ["aph-liberal-republican-party","aph-straight-out-democrats-of-1872"],
      kind: "Rival parties",
      heading: "Democrats divided over Horace Greeley",
      text: "The Liberal Republicans nominated Horace Greeley to challenge Grant in 1872. Most Democratic delegates accepted Greeley, while Straight-Out Democrats protested the endorsement and convened at Louisville. Their chosen presidential candidate, Charles O’Conor, declined the nomination, giving the dissenting ticket a different course from the larger coalition.",
      sourceIds: ["APH_AGR01","APH_AGR02","REF_369","REF_371"]
    },
    {
      profiles: ["aph-greenback-independent-and-greenback-labor-party","aph-anti-monopoly-party"],
      kind: "Shared ticket",
      heading: "Benjamin Butler’s two nominations",
      text: "Anti-Monopolists and Greenbackers nominated Benjamin Butler in 1884. The same candidate gave opponents of corporate privilege and advocates of currency reform a joint presidential campaign. Butler’s acceptance letter and the campaign study help trace how organizations with different priorities agreed on a ticket.",
      sourceIds: ["DIR_020B","APH_AGR11","HIST_GREENBACK_PLATFORM"]
    },
    {
      profiles: ["aph-peoples-party-or-populist-party","aph-populist-republican-fusion-in-north-carolina"],
      kind: "Electoral coalition",
      heading: "Fusion carried different choices on different ballots",
      text: "North Carolina Populists and Republicans worked together in state elections to challenge Democratic control under rules that allowed them to back different candidates nationally. The arrangement gave a national movement a state-level partner without requiring agreement on the Populists’ full platform. The North Carolina records also trace the coalition through the white-supremacist campaign of 1898.",
      sourceIds: ["APH_AGR12","APH_REG06","APH_REG07"]
    },
    {
      profiles: ["aph-union-labor-party","aph-union-labor-party-of-arkansas"],
      kind: "State and national organizing",
      heading: "Union Labor on the 1888 ballots",
      text: "The national Union Labor Party offered a presidential ticket in 1888. In Arkansas, the state campaign concentrated on Charles M. Norwood’s race for governor, drawing on the Agricultural Wheel and Republican support. The returns let readers separate the Arkansas coalition’s performance from the fortunes of the national ticket.",
      sourceIds: ["APH_AGR40","DIR_022B","LOCAL_AR_UL_PARTY","LOCAL_AR_UL_RETURNS"]
    },
    {
      profiles: ["aph-workingmen-s-parties-of-the-1820s-and-1830s","aph-united-labor-party-and-the-henry-george-coalition"],
      kind: "Historical comparison",
      heading: "Two New York labor campaigns",
      text: "Workingmen’s organizing in the 1820s gave New York wage earners an electoral vehicle for demands such as public education. In 1886 unions and reformers backed Henry George for mayor around a different program centered on the taxation of land values. Reading both campaigns shows how changes in urban work and land use shaped labor tickets at different moments.",
      sourceIds: ["APH_EAR27","DIR_013A","APH_AGR09","REF_067"]
    },
    {
      profiles: ["aph-equal-rights-and-national-equal-rights-presidential-tickets","aph-national-woman-s-party"],
      kind: "Historical comparison",
      heading: "Runs for office and a campaign for the vote",
      text: "The presidential campaigns of Victoria Woodhull and Belva Lockwood made women’s exclusion from national politics visible through independent nominations. Decades later, the National Woman’s Party used lobbying, protest and the leverage of women who already voted in some states to secure a federal suffrage amendment. The methods differed because the organizations had different routes to influence.",
      sourceIds: ["APH_AGR20","DIR_024A","DIR_034B","APH_NWP03"]
    },
    {
      profiles: ["aph-silver-party-and-silver-democrats-of-nevada","aph-national-silver-party"],
      kind: "Shared campaign",
      heading: "A state silver movement and Bryan’s national ticket",
      text: "Nevada silver organizers created a state party around the mining economy and a national monetary issue. In 1896 the separate National Silver convention backed William Jennings Bryan for president. Bryan’s reply to its notification committee records how the national campaign brought together allies whose state organizations retained their own names.",
      sourceIds: ["APH_AGR15","APH_AGR16","DIR_026A","APH_AGR44"]
    },
    {
      profiles: ["aph-silver-republican-party-and-movement","aph-silver-republican-party-of-idaho"],
      kind: "State and national organizing",
      heading: "The Republican silver split in Idaho",
      text: "Silver Republicans walked out of the 1896 Republican national convention after the party took a stand for the gold standard. Idaho’s Fred T. Dubois became a leading figure in the state branch. The Idaho election accounts follow the resulting fusion agreements beyond the presidential campaign and into state and congressional races.",
      sourceIds: ["DIR_027A","APH_AGR43","LOCAL_ID_SR_DUBOIS","LOCAL_ID_SR_REES"]
    },
    {
      profiles: ["aph-national-silver-party","aph-national-democratic-party-or-gold-democrats"],
      kind: "Rival parties",
      heading: "The currency split of 1896",
      text: "The National Silver Party endorsed Bryan and made free silver the center of its presidential campaign. Gold Democrats met at Indianapolis and nominated John M. Palmer and Simon Bolivar Buckner in support of the gold standard. The two conventions show how disagreement over money produced separate organizations on opposite sides of the same election.",
      sourceIds: ["APH_AGR44","DIR_026A","DIR_028A","APH_AGR17"]
    },
    {
      profiles: ["aph-prohibition-party","aph-right-to-life-party-of-new-york"],
      kind: "Historical comparison",
      heading: "Ballot lines organized around one issue",
      text: "Prohibitionists maintained a national party centered on restricting the liquor trade. New York’s Right to Life Party organized a state ballot line around opposition to abortion and could support candidates who also ran on other lines. Their records illustrate two ways to turn a policy campaign into a recurring place on the ballot.",
      sourceIds: ["APH_AGR24","REF_085","LOCAL_097","REF_135"]
    },
    {
      profiles: ["aph-independence-party-and-hearsts-independence-league","aph-city-fusion-party-of-new-york"],
      kind: "Historical comparison",
      heading: "Independent coalitions in New York mayoral politics",
      text: "Hearst’s Independence League extended his local reform campaigns into a wider electoral organization. City Fusion in 1933 brought reformers behind Fiorello La Guardia for mayor. The cases show how candidates could build a separate municipal line, even as their coalitions differed in national ambition and in the alliances needed to govern the city.",
      sourceIds: ["REF_088","APH_AGR26","REF_385","REF_386"]
    },
    {
      profiles: ["aph-progressive-party-of-1912-or-bull-moose-party","aph-progressive-party-and-la-follette-campaign-of-1924"],
      kind: "Historical comparison",
      heading: "Two national campaigns called Progressive",
      text: "The 1912 Progressives grew out of Theodore Roosevelt’s break with the Republican leadership. Robert La Follette’s 1924 candidacy rested on a coalition assembled through the Conference for Progressive Political Action, with support from the Socialist Party. Jane Addams participated in both campaigns, providing a personal connection between separately organized tickets.",
      sourceIds: ["DIR_031A","APH_AGR29","DIR_032A","DIR_032B","APH_AGR33"]
    },
    {
      profiles: ["aph-prohibition-party","aph-national-party-of-1917-1919"],
      kind: "Organizing alliance",
      heading: "Prohibitionists in a wider wartime coalition",
      text: "Some Prohibitionists supported a merger with the new National Party in 1918. The National Party’s program brought prohibition into a coalition with other wartime reform causes. Contemporary convention reports record the merger vote, while the continuing Prohibition Party kept its own organization.",
      sourceIds: ["DIR_033A","APH_AGR36","APH_AGR39","APH_AGR24"]
    },
    {
      profiles: ["aph-readjuster-party-of-virginia","aph-conservative-party-of-virginia"],
      kind: "Rival parties",
      heading: "The fight over Virginia’s debt coalition",
      text: "Virginia’s Conservative Party helped restore white conservative control after military Reconstruction. Debt repayment later split its supporters between Funders and Readjusters. The Readjusters built a biracial coalition that redirected money toward public education, while the Funders defended paying the existing obligations. The competing programs placed the allocation of state revenue at the center of party competition.",
      sourceIds: ["APH_REG03","REF_108","APH_REG01","DIR_035B"]
    },
    {
      profiles: ["aph-southern-unionists-and-reconstruction-republican-organizations","aph-union-reform-party-of-south-carolina"],
      kind: "Rival parties",
      heading: "Competing for Reconstruction voters in South Carolina",
      text: "Southern Unionists and Republicans used Reconstruction elections to take office and extend civil and political participation. South Carolina’s Union Reform campaign challenged the Republican administration in 1870 with a ticket that included former Union and Confederate figures. Its printed appeal and the official gubernatorial returns show what that electoral coalition put before voters.",
      sourceIds: ["APH_REG04","APH_REG05","LOCAL_SC_UNION_REFORM_BUTLER_BIO","LOCAL_SC_UNION_REFORM_APPEAL","LOCAL_SC_UNION_REFORM_RETURNS"]
    },
    {
      profiles: ["aph-minnesota-farmer-labor-party","aph-farmer-labor-reconstruction-league-of-oklahoma"],
      kind: "Historical comparison",
      heading: "Different routes from organizing to the governor’s office",
      text: "Minnesota’s Farmer–Labor movement consolidated an independent state party and won the governorship on its own line. Oklahoma’s Farmer–Labor Reconstruction League put its program before voters through Jack Walton’s Democratic primary campaign in 1922. The Minnesota and Oklahoma records capture two different ways a labor and farm coalition could contest statewide office.",
      sourceIds: ["APH_REG09","APH_REG10","LOCAL_OK_FLRL_PRIMARY","LOCAL_OK_FLRL_DEMOCRATIC_PLANKS"]
    },
    {
      profiles: ["aph-nonpartisan-league-and-north-dakota-democratic-npl","aph-independent-voters-association-of-north-dakota"],
      kind: "Rival parties",
      heading: "North Dakota’s recall test",
      text: "The Nonpartisan League won office through Republican primaries and created state-owned economic institutions. Its opponents in the Independent Voters Association gathered petitions for a recall in 1921. They removed Governor Lynn Frazier, while the state-owned bank and mill survived the contest.",
      sourceIds: ["DIR_040A","REF_118","LOCAL_067","LOCAL_068"]
    },
    {
      profiles: ["aph-progressive-party-and-la-follette-campaign-of-1924","aph-progressive-party-of-wisconsin"],
      kind: "Party formation",
      heading: "The La Follette name in national and state campaigns",
      text: "Robert La Follette’s 1924 campaign brought several national reform groups behind a single presidential ticket. A decade later, his sons helped organize a separate Wisconsin Progressive Party that could nominate candidates across the state. The family and reform traditions connect the two campaigns across a change in scale and organization.",
      sourceIds: ["DIR_032A","REF_095","APH_REG13","REF_121"]
    },
    {
      profiles: ["aph-vermont-progressive-party","aph-liberty-union-green-mountain-peace-and-justice-party"],
      kind: "Historical comparison",
      heading: "Two routes for Vermont’s independent left",
      text: "Vermont’s Liberty Union ran statewide candidates in the 1970s and later adopted the Green Mountain Peace and Justice name. The Vermont Progressive Party came out of Burlington organizing and built a sustained presence in the legislature. The election returns and party histories show how the two groups pursued distinct routes to office in the same state.",
      sourceIds: ["DIR_089A","DIR_089B","APH_SUP02","APH_REG16","DIR_042A"]
    },
    {
      profiles: ["aph-american-labor-party-of-new-york","aph-liberal-party-of-new-york"],
      kind: "Party split",
      heading: "New York labor politics split in 1944",
      text: "The American Labor Party gave union members a separate line on which to support Roosevelt and other cross-endorsed candidates. Internal conflict in the labor coalition led to the formation of the Liberal Party in 1944. The minutes, archives and scholarship show how New York’s ballot rules allowed both organizations to continue endorsing candidates after the split.",
      sourceIds: ["APH_REG18","APH_REG21","APH_REG17","APH_REG19"]
    },
    {
      profiles: ["aph-conservative-party-of-new-york-state","aph-independence-party-of-new-york"],
      kind: "Historical comparison",
      heading: "Cross-endorsement and independent victories in New York",
      text: "The Conservative Party used its own ballot line to build leverage and won a U.S. Senate race with James Buckley in 1970. The Independence Party, organized in a later era, backed Michael Bloomberg in the 2001 mayoral election. The official returns show what each line contributed to the result of a different kind of contest.",
      sourceIds: ["DIR_045A","DIR_045B","DIR_046A","APH_REG23"]
    },
    {
      profiles: ["aph-independence-reform-independence-alliance-party-of-minnesota","aph-reform-party-of-the-united-states"],
      kind: "Party affiliation",
      heading: "Minnesota’s Reform victory and the national party",
      text: "Minnesota’s organization competed as the Reform Party during Jesse Ventura’s 1998 run. His victory gave the national Reform movement a governor. The federal filing and Minnesota returns establish the affiliation and election result, while the account of Ventura’s departure follows the later break with the national organization.",
      sourceIds: ["APH_REG24","DIR_081A","APH_REG28","APH_MOD49"]
    },
    {
      profiles: ["aph-alaskan-independence-party","aph-republican-moderate-party-of-alaska"],
      kind: "Historical comparison",
      heading: "Two routes to a place on the Alaska ballot",
      text: "The Alaskan Independence Party won the governorship with Walter Hickel in 1990. A later party, Republican Moderate, contested how Alaska judged minor-party qualification and access to the primary. The returns for Hickel and the later litigation give different views of why legal status mattered to parties outside Alaska’s major organizations.",
      sourceIds: ["APH_REG30","DIR_048A","LOCAL_127","LOCAL_128"]
    },
    {
      profiles: ["aph-human-rights-party-of-michigan-especially-ann-arbor","aph-santa-monicans-for-renters-rights"],
      kind: "Historical comparison",
      heading: "City councils and locally organized issues",
      text: "Ann Arbor’s Human Rights Party got candidates onto the council and helped bring ranked-choice voting into the 1975 mayoral contest. Santa Monicans for Renters’ Rights instead used tenant organizing and a rent-control campaign to build a city council majority. Both cases show what a local coalition could accomplish through city elections.",
      sourceIds: ["DIR_049A","DIR_049B","APH_REG33","LOCAL_100","LOCAL_102"]
    },
    {
      profiles: ["aph-people-s-party-of-utah-territory","aph-liberal-party-of-utah-territory"],
      kind: "Rival parties",
      heading: "Territorial rivals in Utah",
      text: "For two decades, the People’s and Liberal parties provided rival electoral organizations in Utah Territory. People’s Party candidates drew much of their strength from Latter-day Saint voters, while Liberals drew on opponents of church influence in government. The territorial election challenges and statehood history document how that contest eventually gave way to national party alignments.",
      sourceIds: ["APH_REG35","APH_REG38","APH_REG39","DIR_051A"]
    },
    {
      profiles: ["aph-socialist-labor-party","aph-socialist-party-of-america"],
      kind: "Party formation",
      heading: "Socialist parties and the unity convention",
      text: "The Socialist Labor Party had organized a national newspaper and convention system before the Socialist Party of America formed in 1901. A dissident wing of the Socialist Labor Party took part in the unity effort that helped form the newer party. Both organizations continued separately, leaving different electoral and organizational records.",
      sourceIds: ["APH_LFT01","APH_LFT03","APH_LFT04","APH_LFT54"]
    },
    {
      profiles: ["aph-socialist-party-of-america","aph-socialist-party-successors-spusa-sdusa-dsoc-and-dsa"],
      kind: "Organizational successors",
      heading: "How the historic Socialist Party divided",
      text: "The Socialist Party of America’s divisions in the early 1970s produced several organizational paths. Social Democrats, USA, carried on under a new name. The Socialist Party USA restored a separate electoral organization, while Michael Harrington’s Democratic Socialist Organizing Committee later helped form Democratic Socialists of America.",
      sourceIds: ["APH_LFT04","DIR_054A","REF_158","APH_LFT06"]
    },
    {
      profiles: ["aph-communist-party-usa","aph-progressive-labor-party"],
      kind: "Party split",
      heading: "From the Communist Party to Progressive Labor",
      text: "The Progressive Labor Movement began in 1962 after its organizers broke with the Communist Party USA. It became a party in 1965 and pursued a distinct organizing strategy shaped by disputes over the Soviet Union and China. Its role in the 1969 Students for a Democratic Society convention shows one place where the newer organization made its position visible.",
      sourceIds: ["APH_LFT10","APH_LFT19","APH_LFT20","DIR_059A"]
    },
    {
      profiles: ["aph-socialist-workers-party","aph-workers-world-party"],
      kind: "Party split",
      heading: "The split behind two Socialist tickets",
      text: "Sam Marcy and his supporters left the Socialist Workers Party and founded Workers World in 1959. Minnesota’s 1980 presidential returns make the separation concrete. The ballot listed Deirdre Griswold on the Workers World line alongside a distinct Socialist Workers ticket.",
      sourceIds: ["APH_LFT12","APH_LFT13","DIR_057A","DIR_057B"]
    },
    {
      profiles: ["aph-workers-world-party","aph-party-for-socialism-and-liberation"],
      kind: "Party split",
      heading: "Workers World and the 2004 founding",
      text: "Former Workers World organizers helped establish the Party for Socialism and Liberation at a convention in June 2004. The new organization issued its own statements on the Iraq War and developed separate electoral campaigns. Its 2024 presidential ticket is one example of how the split produced a distinct public record.",
      sourceIds: ["APH_LFT13","APH_LFT16","REF_170","APH_LFT17"]
    },
    {
      profiles: ["aph-peace-and-freedom-party","aph-freedom-and-peace-party-of-new-york"],
      kind: "Historical comparison",
      heading: "Two antiwar tickets in 1968",
      text: "California’s Peace and Freedom organization became a lasting ballot party after the 1968 campaign. New York’s Freedom and Peace Party put Dick Gregory and Mark Lane before voters that year. The party collections and New York electoral record identify distinct tickets connected by their opposition to the Vietnam War.",
      sourceIds: ["APH_LFT21","APH_LFT22","LOCAL_NY_FPE_BROCHURE_PLATFORM","LOCAL_NY_FPE_OFFICIAL_1968"]
    },
    {
      profiles: ["aph-citizens-party-of-the-commoner-era","aph-peoples-party-of-the-1970s"],
      kind: "Historical comparison",
      heading: "Independent presidential organizing after Vietnam",
      text: "The People’s Party chose Benjamin Spock and Julius Hobson in 1972 and relied on write-ins in many places. Eight years later the Citizens Party ran environmentalist Barry Commoner with Indigenous rights advocate LaDonna Harris. Their convention records and campaign materials show successive efforts to combine social reform issues in an independent national ticket.",
      sourceIds: ["REF_407","REF_408","DIR_061A","APH_LFT24"]
    },
    {
      profiles: ["aph-freedom-now-party","aph-mississippi-freedom-democratic-party-mfdp"],
      kind: "Historical comparison",
      heading: "Two routes to Black political representation in 1964",
      text: "The Freedom Now Party organized an independent slate in Michigan. In Mississippi, the Freedom Democratic Party organized its own delegates and challenged the state’s regular delegation at the Democratic National Convention. A general-election ballot and a convention credentials challenge gave organizers different ways to contest exclusion.",
      sourceIds: ["DIR_062A","DIR_062B","APH_EXT03","REF_213"]
    },
    {
      profiles: ["aph-lowndes-county-freedom-organization","aph-black-panther-party-for-self-defense"],
      kind: "Movement influence",
      heading: "The black panther as a ballot symbol",
      text: "In Lowndes County, Alabama, an independent Black-led county party used a black panther as an electoral symbol. The founders of the Black Panther Party in Oakland later drew on that image. The county campaign and the Oakland organization had distinct structures and work, including voter education in Lowndes and community programs in Oakland.",
      sourceIds: ["APH_LFT28","APH_LFT29","APH_LFT30","DIR_064A"]
    },
    {
      profiles: ["aph-raza-unida-party","aph-peoples-constitutional-party-of-new-mexico"],
      kind: "Historical comparison",
      heading: "Chicano organizing took different electoral forms",
      text: "New Mexico’s People’s Constitutional Party grew out of the land-grant organizing led by Reies López Tijerina and nominated a statewide ticket in 1968. Raza Unida grew from organizing around schools and representation in South Texas and began winning local positions. A New Mexico court record and the Texas party archive show the distinct electoral opportunities each group faced.",
      sourceIds: ["LOCAL_NM_PCP_CONVENTION","LOCAL_NM_PCP_COURT_1968","APH_LFT32","APH_LFT33"]
    },
    {
      profiles: ["aph-labor-party-of-the-1996-founding-convention","aph-working-class-party-of-michigan"],
      kind: "Historical comparison",
      heading: "Labor organizing and independent candidacies",
      text: "The Labor Party’s 1998 strategy set conditions for entering elections while the organization built support for its program. Michigan’s Working Class Party pursued ballot qualification and fielded state and congressional candidates in 2016. The records show how two labor-oriented groups moved from workplace and community organizing into electoral politics on different timetables.",
      sourceIds: ["DIR_066A","REF_196","LOCAL_144","LOCAL_145"]
    },
    {
      profiles: ["aph-working-families-party","aph-twin-cities-area-new-party"],
      kind: "Historical comparison",
      heading: "What fusion rules allowed labor coalitions to do",
      text: "The Working Families Party built a New York ballot line that could nominate candidates also running under another party’s name. Minnesota’s Twin Cities Area New Party sought the same form of cross-nomination for Andy Dawkins. The Supreme Court’s 1997 decision upholding Minnesota’s prohibition shows how state rules shaped the choices available to labor-oriented coalitions.",
      sourceIds: ["APH_LFT36","REF_199","LOCAL_120","LOCAL_121"]
    },
    {
      profiles: ["aph-socialist-workers-party","aph-freedom-socialist-party"],
      kind: "Party split",
      heading: "Socialist feminism after the Seattle split",
      text: "The Freedom Socialist Party formed in Seattle after a split with the Socialist Workers Party in 1966. Clara Fraser and other organizers later helped form Radical Women. The party’s records and the history of Seattle City Light trace how that branch of socialist organizing connected its politics to women’s access to skilled trades.",
      sourceIds: ["APH_LFT12","REF_200","APH_LFT41","DIR_068A"]
    },
    {
      profiles: ["aph-socialist-workers-party","aph-socialist-equality-party"],
      kind: "Historical comparison",
      heading: "Two Trotskyist traditions on recent ballots",
      text: "The Socialist Workers Party formed in 1938 and built a long history of presidential campaigns. The Socialist Equality Party grew out of the Workers League and held its founding congress in 2008. The current ballot records and the Michigan ballot-access decision help distinguish candidates and records that might otherwise be grouped under a broad socialist label.",
      sourceIds: ["APH_LFT12","APH_LFT43","DIR_069A","APH_LFT17"]
    },
    {
      profiles: ["aph-progressive-labor-party","aph-revolutionary-communist-party-usa"],
      kind: "Historical comparison",
      heading: "Two organizations in the New Communist Movement",
      text: "Progressive Labor organizers became influential in a faction of Students for a Democratic Society in the 1960s. The Revolutionary Communist Party emerged in 1975 from the Bay Area Revolutionary Union. Their separate archival collections show how organizers with overlapping interest in Marxism and Maoism built different institutions.",
      sourceIds: ["DIR_059A","APH_LFT19","APH_LFT44","APH_LFT45"]
    },
    {
      profiles: ["aph-new-alliance-party","aph-peoples-party-of-the-1970s"],
      kind: "Historical comparison",
      heading: "Ballot access in independent presidential campaigns",
      text: "The People’s Party depended on write-in votes in many states during Benjamin Spock’s 1972 campaign. Lenora Fulani’s 1988 New Alliance campaign organized for a nationwide place on state ballots and challenged her exclusion from a presidential debate. The convention records and court case document different barriers to reaching a national electorate.",
      sourceIds: ["REF_407","REF_408","APH_LFT51","DIR_071A"]
    },
    {
      profiles: ["aph-mississippi-freedom-democratic-party-mfdp","aph-progressive-democratic-party-of-south-carolina"],
      kind: "Historical comparison",
      heading: "Convention challenges in South Carolina and Mississippi",
      text: "The Progressive Democratic Party challenged Black exclusion from South Carolina’s Democratic organization in the 1940s. Twenty years later, the Mississippi Freedom Democratic Party used an alternative delegation to challenge the credentials of Mississippi’s regular Democrats. The South Carolina papers and Mississippi credentials brief connect local voting rights work to national party rules.",
      sourceIds: ["APH_EXT06","APH_EXT09","APH_EXT03","REF_213"]
    },
    {
      profiles: ["aph-minnesota-farmer-labor-party","aph-union-party-of-1936"],
      kind: "Historical comparison",
      heading: "Farm debt in a state program and a national campaign",
      text: "Minnesota Farmer–Labor officials put mortgage relief into state law during the Depression. William Lemke’s Union Party campaign in 1936 brought farm debt and other economic grievances to a national presidential contest. A Minnesota mortgage statute and Lemke’s papers show how farm relief could move through elected government or a campaign outside the major parties.",
      sourceIds: ["HIST_MN_MORTGAGE_ACT","APH_REG09","DIR_074A","APH_MOD01"]
    },
    {
      profiles: ["aph-states-rights-democratic-party-the-dixiecrats","aph-texas-regulars"],
      kind: "Historical comparison",
      heading: "Southern Democratic elector revolts in 1944 and 1948",
      text: "The Texas Regulars sought to withhold Texas electors from Franklin Roosevelt in 1944 and organized their own ticket after losing control of the regular slate. Four years later the Dixiecrats backed Strom Thurmond against Truman’s civil-rights program. The records trace how Southern conservatives used presidential electors to challenge Democrats from within their regional strongholds.",
      sourceIds: ["REF_393","REF_128","APH_MOD04","APH_MOD65"]
    },
    {
      profiles: ["aph-states-rights-democratic-party-the-dixiecrats","aph-progressive-party-of-henry-a-wallace"],
      kind: "Rival parties",
      heading: "Two third-party alternatives in 1948",
      text: "Henry A. Wallace’s Progressives called for federal civil-rights protections and a different relationship with the Soviet Union. Strom Thurmond’s Dixiecrats opposed federal action against segregation. The platforms and the Electoral College record show what each ticket offered voters and where the States’ Rights ticket won electoral votes.",
      sourceIds: ["APH_MOD06","APH_MOD04","APH_MOD65"]
    },
    {
      profiles: ["aph-american-independent-party-and-the-wallace-campaign","aph-american-party-after-the-wallace-campaign"],
      kind: "Organizational successors",
      heading: "The party branches after George Wallace’s campaign",
      text: "The American Independent campaign gave George Wallace a presidential organization in 1968. Later national activists and state affiliates used variations of the American Party and American Independent names. Campaign records from John Schmitz’s 1972 ticket and the American Party’s Texas ballot case help date the later organizations independently of Wallace’s original campaign.",
      sourceIds: ["DIR_077B","APH_MOD62","APH_MOD63","DIR_078A"]
    },
    {
      profiles: ["aph-states-rights-democratic-party-the-dixiecrats","aph-national-states-rights-party"],
      kind: "Historical comparison",
      heading: "Segregationist party labels in two eras",
      text: "The Dixiecrats mobilized a presidential walkout in 1948 to defend segregation. The later National States’ Rights Party built a separate organization around white supremacy and sought presidential candidates in the 1960s. Comparing the conventions, candidate materials and surviving party archives keeps two organizations with similar names historically distinct.",
      sourceIds: ["APH_MOD04","REF_223","REF_410","REF_411","REF_413"]
    },
    {
      profiles: ["aph-libertarian-party","aph-u-s-taxpayers-party-and-constitution-party"],
      kind: "Historical comparison",
      heading: "Two parties focused on the powers of government",
      text: "Libertarians organized a presidential party around individual liberty and a narrow role for the state. The U.S. Taxpayers Party, later called the Constitution Party, also argued for limits on federal power, grounding its platform in a different interpretation of the Constitution and of moral questions. The documented platforms and presidential records show how these overlapping themes reached voters through separate tickets.",
      sourceIds: ["APH_MOD50","REF_233","APH_MOD21","APH_MOD18"]
    },
    {
      profiles: ["aph-green-parties-and-the-green-party-of-the-united-states","aph-mountain-party-of-west-virginia"],
      kind: "National affiliation",
      heading: "How a West Virginia ballot line joined a national network",
      text: "West Virginia’s Mountain Party first organized for state elections and later affiliated with the Green Party. That link gave Greens an established West Virginia organization with local candidates and issues. State ballot-status records and the national Green history illustrate how affiliation could connect a national federation to a differently named state party.",
      sourceIds: ["APH_MOD15","LOCAL_132","LOCAL_135","LOCAL_136"]
    },
    {
      profiles: ["aph-reform-party-of-the-united-states","aph-natural-law-party"],
      kind: "Rival parties",
      heading: "A contested nomination in 2000",
      text: "Natural Law nominee John Hagelin sought a coalition nomination that would include the Reform Party. Rival Reform conventions claimed the same presidential nomination, and federal regulators certified funds for the Buchanan ticket. The advisory and legal records make it possible to distinguish a claimed coalition from the nomination recognized for public funding.",
      sourceIds: ["DIR_083A","APH_MOD45","APH_MOD46"]
    },
    {
      profiles: ["aph-john-anderson-s-national-unity-campaign","aph-no-labels-and-the-2024-unity-ticket-project"],
      kind: "Historical comparison",
      heading: "Two national unity projects",
      text: "John Anderson left the Republican primary race and ran an independent general-election campaign in 1980. No Labels obtained party recognition in several states while seeking a unity ticket for 2024. It ended the presidential project without nominating a candidate. The two experiences show why ballot preparation and a completed national candidacy are distinct stages.",
      sourceIds: ["DIR_084A","APH_MOD57","REF_250","APH_MOD34","REF_262"]
    },
    {
      profiles: ["aph-americans-elect","aph-better-for-america"],
      kind: "Historical comparison",
      heading: "Securing ballot access before choosing a candidate",
      text: "Americans Elect sought state ballot lines and designed an online nomination process for 2012, but did not produce a nominee. Better for America obtained access in some states in 2016 and eventually nominated Evan McMullin. The party notices and official election documents preserve the different outcomes of similar early ballot strategies.",
      sourceIds: ["DIR_085A","REF_252","REF_424","REF_425","REF_426"]
    },
    {
      profiles: ["aph-u-s-taxpayers-party-and-constitution-party","aph-american-solidarity-party"],
      kind: "Historical comparison",
      heading: "Different platforms for faith-informed politics",
      text: "The Constitution Party grew from Howard Phillips’s U.S. Taxpayers Party and emphasizes a restrictive reading of federal authority. The American Solidarity Party describes its program through Christian democratic principles, including human dignity, solidarity and subsidiarity. Their organizing records and presidential results provide separate routes into the history of faith-informed minor parties.",
      sourceIds: ["APH_MOD20","APH_MOD21","APH_MOD25","DIR_086B","DIR_086C"]
    },
    {
      profiles: ["aph-forward-party","aph-no-labels-and-the-2024-unity-ticket-project"],
      kind: "Historical comparison",
      heading: "Two approaches to a cross-party electorate",
      text: "Forward organized state affiliates and sought candidates for offices below the presidency, including in Utah. No Labels pursued a bipartisan presidential ticket as its main 2024 ballot project and ended that effort in April. State paperwork and the public announcements help distinguish a party-building effort from a particular presidential initiative.",
      sourceIds: ["DIR_087A","DIR_087B","REF_260","APH_MOD34","APH_MOD35"]
    },
    {
      profiles: ["aph-independent-party-of-oregon","aph-oregon-progressive-party"],
      kind: "Historical comparison",
      heading: "Two Oregon minor-party organizations",
      text: "Oregon’s Independent Party began in 2007 and was recognized as a state party committee by the Federal Election Commission. The Oregon Progressive Party came from the Peace Party’s work to qualify for the ballot. Their statements in Oregon’s voter pamphlets let voters compare separate parties operating under the same election rules.",
      sourceIds: ["APH_SUP05","DIR_091A","APH_SUP04","APH_SUP06"]
    },
    {
      profiles: ["aph-united-citizens-party-of-south-carolina","aph-south-carolina-workers-party"],
      kind: "Historical comparison",
      heading: "Independent state ballot lines in South Carolina",
      text: "The United Citizens Party traces its organization to the civil-rights era and was later recognized as a state committee by the Federal Election Commission. The South Carolina Workers Party grew from a labor-party organization and adopted its current name in 2023. South Carolina’s official party list and presidential returns document each organization’s separate line.",
      sourceIds: ["APH_SUP09","DIR_092B","APH_SUP11","APH_SUP08","APH_SUP10"]
    },
    {
      profiles: ["aph-legal-marijuana-now-party","aph-minnesota-grassroots-grassroots-legalize-cannabis"],
      kind: "Historical comparison",
      heading: "Minnesota’s two cannabis parties",
      text: "Minnesota’s Grassroots organizers used several versions of their party name over time. Legal Marijuana Now developed a separate ticket, and both parties used statewide races to qualify for major-party standing. Returns by office and the later court decision on Legal Marijuana Now make it possible to follow each organization’s status separately.",
      sourceIds: ["APH_SUP13","DIR_094B","DIR_095B","APH_SUP15"]
    },
    {
      profiles: ["aph-forward-party","aph-united-utah-party"],
      kind: "Merger",
      heading: "United Utah and Forward joined their state organizations",
      text: "United Utah reached the ballot before Forward acquired Utah recognition. In 2025 the two state organizations approved a merger. The federal recognition record and the parties’ merger announcements document the organizations’ earlier independence and identify the point at which they agreed to combine.",
      sourceIds: ["DIR_096B","DIR_087A","APH_SUP21","APH_SUP23"]
    },
    {
      profiles: ["aph-unity-party-of-america","aph-alliance-party"],
      kind: "Historical comparison",
      heading: "Two smaller presidential tickets in 2020",
      text: "Colorado’s Unity Party petitioned and nominated under its own state line. The Alliance Party, formed through a separate merger, fielded a national ticket led by Rocky De La Fuente. The federal state-by-state returns show where each ticket appeared, while the Federal Election Commission record explains why a national committee claim is a separate question from ballot access.",
      sourceIds: ["DIR_097A","DIR_097B","APH_SUP24","APH_SUP28","REF_293"]
    },
    {
      profiles: ["aph-united-states-pirate-party","aph-u-s-transhumanist-party"],
      kind: "Historical comparison",
      heading: "Technology issues in two party programs",
      text: "The Pirate Party organizes around issues such as digital privacy and the public’s ability to share information. The Transhumanist Party sets out proposals about how technology should change health, rights and human capabilities. Their platforms and organizational records turn a shared interest in technology into two different political programs.",
      sourceIds: ["APH_SUP29","APH_SUP30","DIR_100C","APH_SUP32"]
    },
    {
      profiles: ["aph-reform-national-reform-and-national-liberal-parties-in-the-hawaiian-kingdom","aph-aloha-aina-party-of-hawaii"],
      kind: "Historical comparison",
      heading: "Hawaiian political organizing across two constitutional systems",
      text: "Reform and Liberal factions competed for influence in the Hawaiian Kingdom’s legislature before the overthrow. Aloha ʻĀina organizers sought a party line in the State of Hawaiʻi more than a century later. Reading the kingdom-era election documents alongside the modern ballot records keeps the two systems of government and the organizations that contested them distinct.",
      sourceIds: ["DIR_101A","DIR_101B","REF_395","REF_399"]
    },
    {
      profiles: ["aph-hawaiian-independent-home-rule-party","aph-aloha-aina-party-of-hawaii"],
      kind: "Historical comparison",
      heading: "Hawaiian-focused tickets in the territory and the state",
      text: "Home Rule won a territorial congressional delegate election in 1900 and sent Robert W. Wilcox to Washington. In the state era, the Aloha ʻĀina Party organized for a modern ballot line and fielded Hawaiʻi candidates. The election certificate and state records give two points of comparison under very different rules for representation.",
      sourceIds: ["DIR_102C","HIST_WILCOX_ACT","REF_396","REF_398"]
    },
    {
      profiles: ["aph-hawaiian-independent-home-rule-party","aph-best-party-of-hawaii"],
      kind: "Historical comparison",
      heading: "Independent Hawaiʻi tickets in 1900 and 1994",
      text: "Home Rule organized soon after Congress set up the territorial government and won the first delegate election. Decades after statehood, Honolulu mayor Frank Fasi ran for governor on the Best Party ticket. The two returns show independent organizations pursuing different offices under the territorial and state election systems.",
      sourceIds: ["DIR_102C","HIST_WILCOX_ACT","LOCAL_122","LOCAL_124"]
    },
    {
      profiles: ["aph-puerto-rican-autonomist-party-and-its-divided-successors","aph-puerto-rican-federal-and-republican-parties"],
      kind: "Party formation",
      heading: "From Spanish autonomy to elections under U.S. rule",
      text: "Puerto Rico’s autonomists divided over tactics while seeking self-government under Spain. After the transfer to U.S. rule, leaders and supporters reorganized into Federal and Republican parties and began competing under new territorial election laws. The autonomy charter and early election returns make the change in legal setting visible.",
      sourceIds: ["DIR_103A","DIR_103B","DIR_104A","REF_309"]
    },
    {
      profiles: ["aph-union-party-of-puerto-rico-alliance-and-liberal-successors","aph-puerto-rican-socialist-party-of-1915-and-republican-socialist-coalitions"],
      kind: "Rival parties",
      heading: "Labor and coalition politics in Puerto Rico",
      text: "The Union Party had assembled a broad coalition during the early territorial period. Santiago Iglesias Pantín and the Socialist Party organized through the labor movement and later joined Republicans in electoral coalitions. Legislative records and Iglesias’s career show why overlapping alliances should be followed election by election.",
      sourceIds: ["DIR_105A","DIR_105B","DIR_106A","APH_TER20"]
    },
    {
      profiles: ["aph-nationalist-party-of-puerto-rico","aph-puerto-rican-socialist-party-psp-1971-organization"],
      kind: "Historical comparison",
      heading: "Independence organizing in different generations",
      text: "The Nationalist Party made independence central to its program during the 1930s. The later Puerto Rican Socialist Party developed from the Movimiento Pro Independencia and organized around independence, socialism and solidarity with Puerto Rican communities on the mainland. The records of the 1974 rally show one way that the newer organization took its campaign to a different audience.",
      sourceIds: ["APH_TER07","REF_317","APH_TER17","DIR_111A","DIR_111C"]
    },
    {
      profiles: ["aph-popular-democratic-party-of-puerto-rico-ppd","aph-new-progressive-party-of-puerto-rico-pnp"],
      kind: "Rival parties",
      heading: "Commonwealth and statehood on the ballot",
      text: "The Popular Democratic Party led the establishment of the Commonwealth under Luis Muñoz Marín. The New Progressive Party organized in 1967 around statehood and won the governorship with Luis A. Ferré in 1968. Their separate records continue into the 2024 returns, where both still compete for government while offering different answers to the status question.",
      sourceIds: ["APH_TER14","REF_321","APH_TER15","APH_TER21","APH_TER91"]
    },
    {
      profiles: ["aph-puerto-rican-independence-party-pip","aph-citizens-victory-movement-mvc-project-dignity-and-the-politics-of-alliance"],
      kind: "Electoral alliance",
      heading: "The 2024 Independence and Citizens Victory alliance",
      text: "In 2024 the Puerto Rican Independence Party and Citizens Victory Movement coordinated support for candidates including Juan Dalmau for governor. Puerto Rico’s election rules and the certified results record the candidates and their filed party affiliations. Project Dignity competed through its own organization and ticket during the same election.",
      sourceIds: ["REF_328","APH_TER37","APH_TER91","DIR_112C"]
    },
    {
      profiles: ["aph-puerto-ricans-for-puerto-rico","aph-working-peoples-party-of-puerto-rico"],
      kind: "Historical comparison",
      heading: "Two new Puerto Rican parties in the 2012 returns",
      text: "Puerto Ricans for Puerto Rico promoted urban planning and environmental reform while leaving the permanent status question open. The Working People’s Party put shorter working hours and worker cooperatives in its program. The 2012 results record separate tickets, giving readers a way to connect their platforms to the same election.",
      sourceIds: ["REF_439","REF_443","REF_444","REF_442"]
    },
    {
      profiles: ["aph-guam-commercial-and-popular-parties-to-the-democratic-party","aph-territorial-party-of-guam-and-republican-party-of-guam"],
      kind: "Rival parties",
      heading: "Guam’s local parties took national names",
      text: "Guam’s Commercial Party developed into the Popular Party and later took the Democratic name. The Territorial Party emerged separately and was already winning legislative seats before the Republican Party of Guam was founded in 1966. Legislative records help trace how the island’s earlier competition carried into the two national affiliations.",
      sourceIds: ["DIR_113A","DIR_113B","APH_TER23","DIR_114A","APH_TER24"]
    },
    {
      profiles: ["aph-independent-citizens-movement-of-the-u-s-virgin-islands","aph-northern-mariana-islands-covenant-party-local-parties-and-national-affiliation"],
      kind: "Historical comparison",
      heading: "Territory-based parties won executive office",
      text: "The Independent Citizens Movement won executive office in the U.S. Virgin Islands with Cyril King. In the Northern Mariana Islands, the Covenant ticket of Benigno Fitial and Eloy Inos won the 2009 gubernatorial runoff. These records document two distinct organizations that could mobilize voters around local concerns beyond the familiar national party labels.",
      sourceIds: ["DIR_115A","APH_TER26","DIR_116A","DIR_116B"]
    },
    {
      profiles: ["aph-northern-mariana-islands-covenant-party-local-parties-and-national-affiliation","aph-american-samoa-party-organizations-within-a-nonpartisan-electoral-setting"],
      kind: "Historical comparison",
      heading: "Party labels work differently in Pacific elections",
      text: "The Northern Mariana Islands reported Covenant, Democratic and Republican labels on its 2009 ballots. American Samoa holds nonpartisan general elections while maintaining party organizations that can endorse candidates and take part in presidential nomination caucuses. The election archive and federal advisory opinion identify which activities belong to which system.",
      sourceIds: ["DIR_116A","DIR_116B","APH_TER33","APH_TER90","REF_346"]
    },
    {
      profiles: ["aph-rhode-island-peoples-party-and-the-dorr-movement","aph-law-and-order-party-of-rhode-island"],
      kind: "Rival parties",
      heading: "Two rival constitutions for Rhode Island",
      text: "Dorr’s supporters adopted a People’s Constitution and elected officers under it. The Law and Order coalition stood with the charter authorities and supported a separate constitutional settlement. The rival texts and the later Supreme Court case show how a dispute about the franchise became a dispute about which government had authority.",
      sourceIds: ["REF_355","REF_359","HIST_RI_RIVAL_CONSTITUTIONS","HIST_RI_LUTHER"]
    },
    {
      profiles: ["aph-greenback-independent-and-greenback-labor-party","aph-national-labor-reform-party"],
      kind: "Historical comparison",
      heading: "Eight-hour legislation and Greenback monetary reform",
      text: "The National Labor Reform movement carried the eight-hour workday into presidential politics in the early 1870s. Later Greenback-Labor organizers linked labor demands to the circulation of paper money and the treatment of debtors. An eight-hour statute and the Greenback-Labor platform let readers compare the concrete reforms proposed at two stages of labor-party organizing.",
      sourceIds: ["REF_364","HIST_EIGHT_HOUR_ACT","HIST_EIGHT_HOUR_PROCLAMATION","HIST_GREENBACK_PLATFORM"]
    },
    {
      profiles: ["aph-farmer-labor-party-of-the-united-states-1920","aph-farmer-labor-party-of-illinois"],
      kind: "State and national organizing",
      heading: "The Illinois roots of the national Farmer–Labor ticket",
      text: "Chicago labor leaders helped organize independent municipal and state campaigns in 1919. The national Farmer–Labor convention met in Chicago in 1920 and nominated a presidential ticket, while the Illinois slate ran labor organizer John H. Walker for governor. State returns and the convention report identify the two levels of a common organizing effort.",
      sourceIds: ["LOCAL_IL_FL_RURAL","LOCAL_IL_FL_WALKER_BIO","LOCAL_IL_FL_GOV_RETURNS","REF_373","REF_375"]
    },
    {
      profiles: ["aph-jaybird-democratic-association","aph-national-democratic-party-of-alabama"],
      kind: "Historical comparison",
      heading: "Court challenges to electoral exclusion",
      text: "In Texas, the Jaybird Democratic Association’s whites-only primary was nearly decisive in Fort Bend County, and the Supreme Court ruled against it in 1953. In Alabama, the National Democratic Party used its ballot line to challenge exclusion and won a Supreme Court ruling in 1969 against discriminatory disqualification of candidates. The cases concern different barriers at different stages of an election.",
      sourceIds: ["REF_378","REF_379","LOCAL_086","LOCAL_088"]
    },
    {
      profiles: ["aph-liberal-party-of-utah-territory","aph-american-party-of-utah"],
      kind: "Historical comparison",
      heading: "Two Utah parties organized against church influence",
      text: "The Liberal Party confronted Latter-day Saint political dominance during the territorial period. A later American Party organized in Salt Lake City after statehood around demands about church influence in civic government. The names, election systems and organizations changed between the two episodes even where their supporters raised similar concerns.",
      sourceIds: ["DIR_051A","APH_REG39","REF_380","REF_381"]
    },
    {
      profiles: ["aph-charter-committee-of-cincinnati","aph-cambridge-civic-association"],
      kind: "Historical comparison",
      heading: "Civic slates under proportional representation",
      text: "Cincinnati’s Charter Committee built a municipal coalition around a new city charter and proportional representation. The Cambridge Civic Association later used council slates to compete under Cambridge’s own ranked system. The municipal records help explain why endorsements and the order of voters’ choices mattered differently from a conventional party primary.",
      sourceIds: ["REF_382","REF_384","LOCAL_076","LOCAL_077","LOCAL_078"]
    },
    {
      profiles: ["aph-washington-commonwealth-federation","aph-farmer-labor-party-of-washington"],
      kind: "Historical comparison",
      heading: "Labor organizing outside and inside Washington’s Democrats",
      text: "Washington’s Farmer–Labor organizers put candidates on an independent state and federal line in the early 1920s. The Washington Commonwealth Federation of the 1930s brought labor organizers into Democratic primaries and published a guide to its slate. The two campaigns illustrate how a labor coalition could change its route to office as election conditions and alliances changed.",
      sourceIds: ["LOCAL_WA_FL_PLATFORM_1920","LOCAL_WA_FL_CANVASS_1920","REF_390","REF_391"]
    },
    {
      profiles: ["aph-workingmens-party-of-california","aph-union-labor-party-of-san-francisco"],
      kind: "Historical comparison",
      heading: "Labor tickets in two San Francisco eras",
      text: "Denis Kearney’s Workingmen’s movement made anti-Chinese agitation central to its late-1870s electoral politics. San Francisco’s Union Labor Party grew out of a 1901 waterfront strike and concentrated on winning city offices. The records show separate campaigns shaped by different labor organizations and immediate disputes.",
      sourceIds: ["REF_400","REF_401","REF_403","REF_404"]
    },
    {
      profiles: ["aph-new-alliance-party","aph-u-s-labor-party-and-the-larouche-campaign"],
      kind: "Historical comparison",
      heading: "Minor-party campaigns and access to a national audience",
      text: "LaRouche’s U.S. Labor Party fielded its own presidential ticket in 1976 and appears in federal ballot-access records. A later campaign, Lenora Fulani’s New Alliance ticket, fought for access to a presidential debate and raised money through federal matching funds. The two collections make both ballot access and the means of reaching an audience visible.",
      sourceIds: ["REF_418","REF_419","DIR_071A","REF_211"]
    },
    {
      profiles: ["aph-independence-reform-independence-alliance-party-of-minnesota","aph-a-connecticut-party"],
      kind: "Historical comparison",
      heading: "Two independent gubernatorial victories",
      text: "Lowell Weicker won the Connecticut governorship in 1990 with A Connecticut Party. Jesse Ventura won Minnesota’s governorship in 1998 through that state’s Reform organization. Their archives document two state-level victories in which a separate ballot line was a route to executive office.",
      sourceIds: ["REF_428","REF_429","APH_REG26","APH_REG28"]
    },
    {
      profiles: ["aph-we-the-people-party-of-north-carolina","aph-justice-for-all-party-of-north-carolina"],
      kind: "Historical comparison",
      heading: "Two North Carolina ballot petitions in 2024",
      text: "North Carolina recognized We the People in July 2024 after a petition drive. Justice for All gained recognition in August following federal litigation over its petitions. The two orders and the state’s subsequent registration notice explain why the parties entered the same election on different schedules and what happened to their status afterward.",
      sourceIds: ["REF_431","REF_435","REF_438","REF_434"]
    },
    {
      profiles: ["aph-democratic-republican-party-or-jeffersonian-republicans","aph-toleration-party-of-connecticut"],
      kind: "State coalition",
      heading: "Jeffersonian politics and Connecticut’s new constitution",
      text: "In Connecticut, Republicans and opponents of the Congregational establishment assembled behind the Toleration coalition. The 1817 victory brought Oliver Wolcott Jr. into office, and the 1818 constitution changed the relationship between church and state. The Connecticut records show Jeffersonian opposition politics taking a form shaped by a long-lived state charter.",
      sourceIds: ["APH_EAR02","LOCAL_015","LOCAL_018","HIST_CT_CONVENTION"]
    },
    {
      profiles: ["aph-free-state-party-of-kansas-territory","aph-law-and-order-party-of-kansas-territory"],
      kind: "Rival parties",
      heading: "Topeka and Lecompton in territorial Kansas",
      text: "Free-State organizers drafted a constitution at Topeka to prohibit slavery. The Law and Order camp supported the proslavery government and a competing statehood constitution at Lecompton. Surviving texts, petitions and ballots document how constitutional conventions became a way to fight over which voters and institutions would determine the territory’s future.",
      sourceIds: ["HIST_KANSAS_TOPEKA","LOCAL_KS_LO_CONSTITUTIONS","LOCAL_KS_LECOMPTON_TEXT","LOCAL_KS_LECOMPTON_BALLOTS"]
    },
    {
      profiles: ["aph-peoples-party-of-san-francisco","aph-good-government-league-of-san-francisco"],
      kind: "Historical comparison",
      heading: "San Francisco’s reform tickets across half a century",
      text: "The People’s Party grew out of the 1856 vigilance movement and won municipal office. After the graft investigations of the early twentieth century, San Francisco’s Good Government League worked through elections and a cross-party agreement that backed Edward Robeson Taylor. The two campaigns show how the label of municipal reform could encompass very different methods of gaining authority.",
      sourceIds: ["LOCAL_031","LOCAL_032","LOCAL_CA_SF_GGL_GRAFT","LOCAL_CA_SF_GGL_FUSION"]
    },
    {
      profiles: ["aph-peoples-independent-party-of-california","aph-oregon-independent-ticket-of-1874"],
      kind: "Historical comparison",
      heading: "Independent tickets on the Pacific Coast",
      text: "California independents organized against railroad influence and helped send Newton Booth to the Senate. Oregon independents ran a separate ticket in 1874 and faced voters in state and congressional contests. Contemporary ticket lists and the Oregon canvass document two attempts to compete outside the established parties in neighboring states.",
      sourceIds: ["LOCAL_036","LOCAL_038","LOCAL_OR_1874_TICKET_PRINT","LOCAL_OR_1874_CANVASS"]
    },
    {
      profiles: ["aph-citizens-league-of-new-orleans","aph-crescent-city-democratic-association-of-new-orleans"],
      kind: "Historical comparison",
      heading: "New Orleans reform coalitions in two generations",
      text: "The Citizens’ League won the mayoralty with Walter Flower in 1896 and advanced municipal utility and sanitation improvements. The Crescent City Democratic Association supported Chep Morrison’s later administration, which governed during the adoption of a new home-rule charter. The public acts and charter show specific institutional outcomes of the two movements.",
      sourceIds: ["LOCAL_045","HIST_NOLA_TAX_ACT","HIST_NOLA_WATER_ACTS","LOCAL_LA_CRESCENT_PARKER","LOCAL_LA_CRESCENT_CHARTER"]
    },
    {
      profiles: ["aph-city-fusion-party-of-new-york","aph-citizens-union-of-new-york-city"],
      kind: "Historical comparison",
      heading: "Seth Low and La Guardia on reform tickets",
      text: "Citizens Union nominated Seth Low in 1897, and he later won the mayoralty with cross-party backing. The City Fusion Party backed Fiorello La Guardia in 1933 using a later coalition of municipal reformers. Their separate mayoral collections show how anti-machine organizations assembled tickets across changes in city election law and party alignments.",
      sourceIds: ["LOCAL_048","LOCAL_049","REF_385","REF_386"]
    },
    {
      profiles: ["aph-city-party-of-philadelphia","aph-keystone-party-of-pennsylvania"],
      kind: "Historical comparison",
      heading: "Philadelphia’s reform tickets in 1905 and 1911",
      text: "The City Party mobilized around opposition to a proposed gas lease and challenged the Philadelphia Republican organization in 1905. A later Keystone and Democratic fusion brought Rudolph Blankenburg to the mayoralty in 1911. Reading the returns from both contests shows civic reformers building new tickets as the earlier coalition’s electoral reach changed.",
      sourceIds: ["LOCAL_052","LOCAL_056","HIST_PHILA_REFORM_ELECTION","LOCAL_PA_KEYSTONE_PHILA_ELECTION","LOCAL_PA_KEYSTONE_PHILA_REFORM"]
    },
    {
      profiles: ["aph-municipal-ownership-party-of-seattle","aph-farmer-labor-party-of-washington"],
      kind: "Historical comparison",
      heading: "Municipal ownership and statewide Farmer–Labor politics",
      text: "Seattle’s Municipal Ownership Party concentrated on control of city utilities and the mayoralty. Washington Farmer–Labor organizers later placed issues such as public infrastructure into a statewide program and ran candidates for offices beyond Seattle. The city power records and state platform show how a local reform could become part of a broader political agenda.",
      sourceIds: ["LOCAL_059","HIST_SEATTLE_CITY_LIGHT_START","LOCAL_WA_FL_PLATFORM_1920","LOCAL_WA_FL_PORT"]
    },
    {
      profiles: ["aph-citizens-charter-association-of-dallas","aph-good-government-league-of-san-antonio"],
      kind: "Historical comparison",
      heading: "Council reform in Dallas and San Antonio",
      text: "The Citizens Charter Association organized Dallas council slates under an at-large election system. San Antonio’s Good Government League also assembled citywide slates before council elections shifted toward district representation. The city histories show how the way a city chose council members shaped access to office and the strategies available to reform coalitions.",
      sourceIds: ["LOCAL_071","LOCAL_072","HIST_DALLAS_ELECTING_COUNCIL","LOCAL_081","LOCAL_085"]
    },
    {
      profiles: ["aph-puerto-rican-independence-party-pip","aph-d-c-statehood-party"],
      kind: "Historical comparison",
      heading: "Different campaigns over U.S. political status",
      text: "The Puerto Rican Independence Party sought sovereignty for Puerto Rico. The D.C. Statehood Party sought admission for the District, using local campaigns and support for the proposed New Columbia constitution. These are different constitutional objectives, documented through territorial party records and Congress’s chronology of the District’s petition.",
      sourceIds: ["APH_TER16","LOCAL_091","HIST_DC_CONSTITUTION_VOTE","HIST_DC_PETITION"]
    },
    {
      profiles: ["aph-city-fusion-party-of-new-york","aph-harold-washington-party"],
      kind: "Historical comparison",
      heading: "Building municipal coalitions around mayors",
      text: "New York’s City Fusion Party gathered several groups behind La Guardia in 1933. Chicago’s Harold Washington Party drew on a different kind of coalition, organizing after Washington’s death when former supporters divided over who would carry on his work. City records, campaign returns, and the Illinois ballot litigation trace what each coalition needed to appear on the ballot.",
      sourceIds: ["REF_385","REF_386","HIST_CHI_WARD_RUNOFF","LOCAL_107","LOCAL_109"]
    },
    {
      profiles: ["aph-vermont-progressive-party","aph-progressive-dane"],
      kind: "Historical comparison",
      heading: "Progressives organizing in cities and at the state level",
      text: "Vermont Progressives turned a base in Burlington into a statewide party with legislative representation. Progressive Dane developed as a local organization in Wisconsin, endorsing council candidates and adopting a policy for holding them accountable. Their records illustrate the different work involved in building a municipal slate and sustaining a state legislative party.",
      sourceIds: ["APH_REG16","DIR_042A","LOCAL_113","LOCAL_117"]
    },
    {
      profiles: ["aph-socialist-party-of-butte","aph-socialist-party-of-schenectady"],
      kind: "Historical comparison",
      heading: "Socialist mayors faced labor conflicts",
      text: "Butte’s Socialist mayor Lewis Duncan governed through a miners’ union split and a state intervention that ended with his removal from office. Schenectady’s Socialist mayor George Lunn backed the nearby Little Falls textile strikers and defended their right to public speech. The court and contemporary newspaper records identify the different powers each municipal administration could exercise.",
      sourceIds: ["HIST_BUTTE_DISTRICT_REPORT","HIST_BUTTE_MAYOR_CHRONOLOGY","LOCAL_NY_SCH_LITTLE_FALLS","LOCAL_NY_SCH_LUNN_TELEGRAM"]
    },
    {
      profiles: ["aph-fireproof-party-of-chicago","aph-peoples-party-of-chicago"],
      kind: "Rival parties",
      heading: "Chicago’s postfire coalition gave way in 1873",
      text: "Fireproof voters put Joseph Medill in charge during the rebuilding after the 1871 fire. Building restrictions and the city’s enforcement choices divided former supporters. In 1873 the People’s Party elected Harvey Colvin, drawing on opposition to restrictions including Sunday saloon closing. The two campaigns trace how rebuilding and enforcement disputes changed which coalition held city office.",
      sourceIds: ["LOCAL_FIRE_ELECTION","LOCAL_FIRE_LIMITS","LOCAL_FIRE_PETITION","LOCAL_FIRE_POLITICS","LOCAL_CHI_PEOPLES_HESING"]
    },
    {
      profiles: ["aph-union-republican-party-of-delaware","aph-lincoln-party-of-pennsylvania"],
      kind: "Historical comparison",
      heading: "Republican splits took different forms in two states",
      text: "Delaware’s Union Republican faction organized around J. Edward Addicks and competed with other Republicans for legislative support to elect U.S. senators. Pennsylvania’s Lincoln Party formed to contest machine control through statewide elections and allied with reform candidates. Senate records and Pennsylvania’s vote returns trace the different institutional goals of the two factions.",
      sourceIds: ["LOCAL_DE_ADDICKS","LOCAL_DE_UNION_FACTION","LOCAL_DE_SENATE_ROSTER","HIST_PHILA_REFORM_ELECTION","LOCAL_PA_LINCOLN_VOTE"]
    },
    {
      profiles: ["aph-city-reform-association-of-baltimore","aph-citizens-association-of-kansas-city"],
      kind: "Historical comparison",
      heading: "Municipal victories against established organizations",
      text: "Baltimore’s City Reform Association won an election in 1860 during fights over voting, policing and control of city government. Kansas City’s Citizens Association won a reform campaign in 1940 as the Pendergast organization declined. The archival campaigns show how coalitions presented civic administration to voters at two very different points in American city history.",
      sourceIds: ["LOCAL_BAL_REFORM_CONTEXT","LOCAL_BAL_REFORM_POLICE_ACT","LOCAL_MO_KC_CA_DECLINE","LOCAL_MO_KC_CA_COOKINGHAM"]
    },
    {
      profiles: ["aph-good-government-league-of-san-antonio","aph-good-government-organization-of-los-angeles"],
      kind: "Historical comparison",
      heading: "Two organizations used the Good Government name",
      text: "Los Angeles’s Good Government Organization helped George Alexander win a mayoral recall election in 1909. The San Antonio Good Government League formed decades later around city council slates. Campaign and election records let readers place the shared reform language alongside the different local voting systems and offices in each city.",
      sourceIds: ["LOCAL_LA_GGO_RECALL","LOCAL_LA_GGO_CAMPAIGN_CARD","LOCAL_081","LOCAL_085"]
    },
    {
      profiles: ["aph-peoples-independent-party-of-california","aph-reform-party-of-wisconsin"],
      kind: "Historical comparison",
      heading: "Railroad grievances in California and Wisconsin",
      text: "California independents drew on criticism of railroad influence in state government. Wisconsin’s Reform Party won the governorship with William Robert Taylor and helped enact the Potter Law setting railroad rates. The California political accounts and the Wisconsin rate case show how a shared concern produced different legislative outcomes.",
      sourceIds: ["LOCAL_036","LOCAL_038","LOCAL_WI_REFORM_TAYLOR","LOCAL_WI_REFORM_COURT","LOCAL_WI_REFORM_PEIK"]
    },
    {
      profiles: ["aph-populist-republican-fusion-in-north-carolina","aph-jeffersonian-democrats-of-alabama"],
      kind: "Historical comparison",
      heading: "Southern opposition coalitions in the 1890s",
      text: "In Alabama, Reuben Kolb and the Jeffersonian Democrats made disputed bids for the governorship with agrarian support. In North Carolina, Populists and Republicans coordinated candidates and won statewide power. The Alabama returns and North Carolina fusion history show that seemingly similar challenges to Democratic rule could yield very different results.",
      sourceIds: ["LOCAL_AL_JD_KOLB","LOCAL_AL_JD_1892","LOCAL_AL_JD_SENATE_INQUIRY","APH_REG06","APH_REG08"]
    },
    {
      profiles: ["aph-citizens-union-of-new-york-city","aph-new-york-county-democracy"],
      kind: "Historical comparison",
      heading: "Organizing against Tammany Hall",
      text: "New York County Democracy challenged Tammany Hall as another Democratic organization and sometimes shared a local ticket with its rival. Citizens Union later backed Seth Low and built alliances across party lines for municipal reform. The campaign collections and mayoral results show how temporary agreements affected the contest over city government.",
      sourceIds: ["LOCAL_NY_CD_ORGANIZATION","LOCAL_NY_CD_1886_RACE","LOCAL_048","LOCAL_049"]
    },
    {
      profiles: ["aph-milwaukee-fusion-ticket","aph-socialist-party-of-reading"],
      kind: "Historical comparison",
      heading: "How municipal elections tested Socialist strength",
      text: "Milwaukee’s 1912 fusion ticket defeated the Socialist administration of Emil Seidel, before Socialists returned to the mayoralty with Daniel Hoan. In Reading, Socialist organizers broke through with J. Henry Stump in 1927. The local returns show how the fortunes of city Socialists changed with the strength and strategy of their opponents.",
      sourceIds: ["LOCAL_WI_MKE_FUSION_SEIDEL","LOCAL_WI_MKE_FUSION_RETURNS","LOCAL_WI_MKE_FUSION_HOAN","LOCAL_PA_RD_WIN_1927"]
    },
    {
      profiles: ["aph-farmer-labor-party-of-south-dakota","aph-farmer-labor-party-of-colorado"],
      kind: "Historical comparison",
      heading: "Reading the Farmer–Labor ballot labels",
      text: "South Dakota’s 1922 returns identify Alice L. Daly with a Non-Partisan ticket, while later state canvasses include Farmer–Labor candidates. Colorado’s 1924 governor’s returns identify J. Frank Coss on the Farmer–Labor and La Follette line. The documents make it possible to trace similar movements without treating each ballot label as interchangeable.",
      sourceIds: ["LOCAL_SD_FL_1922_CANVASS","LOCAL_SD_FL_1924_CANVASS","LOCAL_CO_FL_1924_GOV","LOCAL_CO_FL_1924_GOV_COUNTS"]
    },
    {
      profiles: ["aph-farmer-labor-reconstruction-league-of-oklahoma","aph-socialist-party-of-oklahoma"],
      kind: "Historical comparison",
      heading: "Oklahoma farm organizing on separate electoral tracks",
      text: "Oklahoma’s Socialists organized among tenant farmers and ran Fred W. Holt for governor under their own name in 1914. The later Farmer–Labor Reconstruction League adopted a farm-and-labor program and backed Jack Walton through the Democratic primary in 1922. The two official returns show how the choice of ballot line changed between the campaigns.",
      sourceIds: ["LOCAL_OK_SOC_OVERVIEW","LOCAL_OK_SOC_CANVASS_1914","LOCAL_OK_FLRL_PLATFORM","LOCAL_OK_FLRL_PRIMARY"]
    },
    {
      profiles: ["aph-social-democratic-party-of-milwaukee","aph-milwaukee-fusion-ticket"],
      kind: "Electoral opposition",
      heading: "Why Milwaukee’s parties backed a single challenger",
      text: "A Socialist majority won City Hall and the Common Council in 1910. Milwaukee’s Democrats and Republicans then united behind former health commissioner Gerhard Bading, who defeated Emil Seidel in 1912. In 1914 voters backed Bading for mayor and a Socialist, Daniel Hoan, for city attorney on the same nonpartisan ballot.",
      sourceIds: ["LOCAL_WI_SDP_ELECTION","LOCAL_WI_MKE_FUSION_TIMELINE","LOCAL_WI_MKE_FUSION_RETURNS","LOCAL_WI_MKE_FUSION_1914_RETURNS"]
    },
    {
      profiles: ["aph-socialist-party-of-bridgeport","aph-socialist-party-of-reading"],
      kind: "Historical comparison",
      heading: "What a municipal tax bill could tell a voter",
      text: "In Reading, Pennsylvania, Socialists made property assessments an election issue in 1927. In Bridgeport, Connecticut, Jasper McLevy asked who could authorize additional borrowing for a bridge. Each local party gave voters a way to judge the administration of a city through a financial decision they could follow.",
      sourceIds: ["LOCAL_CT_BPT_BONDS","LOCAL_CT_BPT_ELECTIONS","LOCAL_PA_RD_OVERVIEW","LOCAL_PA_RD_WIN_1927"]
    },
    {
      profiles: ["aph-socialist-party-of-washington","aph-farmer-labor-party-of-washington"],
      kind: "Historical comparison",
      heading: "Two Washington bids for governor",
      text: "Anna Maley’s Socialist campaign in 1912 won 37,155 votes. Eight years later a separate coalition of farmers and trade unionists ran Robert Bridges on the Farmer–Labor ticket. His 121,371 votes put him ahead of the Democratic candidate. The changing vote totals describe distinct coalitions in different elections.",
      sourceIds: ["LOCAL_WA_SP_VOTE","LOCAL_WA_SP_PRIMARY","LOCAL_WA_FL_GRANGE","LOCAL_WA_FL_CANVASS_1920"]
    },
    {
      profiles: ["aph-independent-party-of-south-dakota","aph-farmer-labor-party-of-south-dakota"],
      kind: "Historical comparison",
      heading: "Three names on South Dakota farm tickets",
      text: "Henry Loucks ran as an Independent in 1890. A generation later, South Dakota’s official records list Alice Daly as Non-Partisan in 1922 and identify the Farmer–Labor slate in 1924. The three elections show how differently farm organizers described their tickets across the decades.",
      sourceIds: ["LOCAL_SD_IND_GOVERNOR","LOCAL_SD_IND_ALLIANCE","LOCAL_SD_FL_1922_CANVASS","LOCAL_SD_FL_1924_CANVASS"]
    },
    {
      profiles: ["aph-farmer-labor-party-of-sheridan-county","aph-farmer-labor-party-of-colorado"],
      kind: "Historical comparison",
      heading: "When Farmer–Labor and Socialist appeared side by side",
      text: "Colorado counted separate Farmer–Labor and Socialist candidates for governor in 1924. Montana’s Second District did the same for Congress in 1926. Clair Stoner’s 2,382 Farmer–Labor votes and J. M. Kruse’s 270 Socialist votes appear on different lines of the House clerk’s return.",
      sourceIds: ["LOCAL_MT_SH_HOUSE","LOCAL_CO_FL_1924_GOV","LOCAL_CO_FL_1924_GOV_COUNTS"]
    },
    {
      profiles: ["aph-peoples-party-of-kansas","aph-union-labor-party"],
      kind: "Shared organizers",
      heading: "A county ticket in Wichita",
      text: "In June 1890 members of the Farmers’ Alliance and Union Labor met in Wichita and chose a Sedgwick County ticket together. Kansas organizers drew on the networks of the earlier Union Labor campaign to build the People’s Party. At the state level the new party also brought in the Knights of Labor and other farm organizations.",
      sourceIds: ["APH_AGR08","APH_AGR07","LOCAL_KS_POP_SIMPSON"]
    },
    {
      profiles: ["aph-peoples-independent-party-of-nebraska","aph-independent-party-of-south-dakota"],
      kind: "Parallel campaigns",
      heading: "Two Alliance presidents run for governor",
      text: "Nebraska’s John H. Powers and South Dakota’s Henry L. Loucks both led farmers’ alliances and ran for governor as Independents in 1890. Both lost. Nebraska’s Independents won both legislative chambers, while in South Dakota an agreement with Democrats helped the Independents elect James Kyle to the U.S. Senate.",
      sourceIds: ["LOCAL_NE_POP_STATE","LOCAL_NE_POP_RESULT","LOCAL_SD_IND_LOUCKS","LOCAL_SD_IND_GOVERNOR","LOCAL_SD_IND_BALLOT"]
    },
    {
      profiles: ["aph-peoples-party-of-colorado","aph-silver-republican-party-of-idaho"],
      kind: "Different routes to silver reform",
      heading: "Silver on two western tickets",
      text: "Davis Waite won in Colorado in 1892 as a Populist with a program that included both silver and shorter working hours. Four years later, Idaho Republicans who broke with their national party over gold backed William Jennings Bryan. They negotiated with Idaho Populists over other offices even as they shared a presidential candidate.",
      sourceIds: ["LOCAL_CO_POP_ORGANIZATION","LOCAL_CO_POP_CITY","LOCAL_ID_SR_ALIGNMENT","LOCAL_ID_SR_ROLL"]
    },
    {
      profiles: ["aph-peoples-party-of-georgia","aph-peoples-party-or-populist-party"],
      kind: "National and state nominations",
      heading: "One presidential candidate and two running mates",
      text: "Georgia’s Tom Watson joined William Jennings Bryan on the national Populist ticket in 1896. The Democrats nominated Bryan with Arthur Sewall. At the same time Georgia Populists backed Prohibitionist Seaborn Wright for governor. A common presidential nominee left the organizations free to make different choices for other offices.",
      sourceIds: ["LOCAL_GA_POP_PARTY","LOCAL_GA_POP_HOUSE","APH_AGR13","APH_AGR06"]
    },
    {
      profiles: ["aph-peoples-party-of-texas","aph-greenback-independent-and-greenback-labor-party"],
      kind: "Monetary reform",
      heading: "From paper money to crop loans",
      text: "Greenback organizers argued that the federal government could put more currency in circulation to ease tight credit. The Texas Populists carried that argument into the cotton market. Their proposed subtreasury system would let a grower borrow against a crop while waiting to sell it.",
      sourceIds: ["APH_AGR13","LOCAL_TX_POP_POLICY","APH_AGR04"]
    },
    {
      profiles: ["aph-peoples-party-of-kansas","aph-peoples-independent-party-of-nebraska"],
      kind: "Congressional endorsements",
      heading: "Where Democrats stood aside in 1890",
      text: "Kansas Populist Jerry Simpson and Nebraska Independent William McKeighan each won a House seat with a Democratic endorsement. In the next Nebraska district, Omer Kem had to beat a Democratic nominee as well as the Republican. The congressional directory lets readers compare the three races from the same election.",
      sourceIds: ["LOCAL_KS_POP_SIMPSON","LOCAL_NE_POP_DISTRICTS","LOCAL_NE_POP_COUNT"]
    },
    {
      profiles: ["aph-peoples-party-of-texas","aph-peoples-party-of-georgia"],
      kind: "Convention alliance",
      heading: "Why Texas delegates wanted Georgia’s Watson",
      text: "Texas organizers opposed turning their party’s presidential ticket over to the Democrats in 1896. Keeping Georgia’s Tom Watson in the race for vice president gave Populists a national nominee of their own even after they chose William Jennings Bryan for president.",
      sourceIds: ["LOCAL_TX_POP_BANNER","APH_AGR13","LOCAL_GA_POP_PARTY","LOCAL_GA_POP_HOUSE"]
    },
    {
      profiles: ["aph-liberal-republican-party-of-missouri","aph-liberal-republican-party"],
      kind: "Shared leadership",
      heading: "A Missouri governor on the 1872 ticket",
      text: "Benjamin Gratz Brown won the Missouri governorship in 1870 on a Liberal Republican ticket with Democratic support. Two years later the national Liberal Republicans chose Brown to run for vice president alongside Horace Greeley. The Missouri split over postwar voting rights came before the national convention.",
      sourceIds: ["LOCAL_MO_LR_BROWN","LOCAL_MO_LR_SPEECH","LOCAL_MO_LR_PRINT","APH_AGR01"]
    },
    {
      profiles: ["aph-municipal-ownership-league-of-new-york-city","aph-independence-party-and-hearsts-independence-league"],
      kind: "Shared organizer",
      heading: "Hearst changes tickets",
      text: "The Municipal Ownership League was William Randolph Hearst’s vehicle for the 1905 city election. In 1906 the Independence League nominated him for governor with Democratic backing. A national Independence Party campaign followed in 1908, this time with Thomas Hisgen at the head of the ticket.",
      sourceIds: ["LOCAL_NY_MOL_PORTRAIT","LOCAL_NY_MOL_LEAGUE","APH_AGR26","DIR_030A"]
    },
    {
      profiles: ["aph-progressive-party-of-california","aph-progressive-party-of-1912-or-bull-moose-party"],
      kind: "Shared candidate",
      heading: "A state victory after the national defeat",
      text: "Hiram Johnson was already California’s Republican governor when the national Progressives chose him as Theodore Roosevelt’s running mate in 1912. After that ticket lost, California voters gave Johnson a second term as governor under the Progressive label in 1914.",
      sourceIds: ["LOCAL_CA_BM_NATIONAL","LOCAL_CA_BM_ROSTER","LOCAL_CA_BM_VICTORY","APH_AGR30"]
    },
    {
      profiles: ["aph-womens-ticket-of-umatilla","aph-national-woman-s-party"],
      kind: "Electoral comparison",
      heading: "Two uses of the western vote in 1916",
      text: "Oregon women had won the vote in 1912. In 1916 the National Woman’s Party organized voters in western states to press Congress for a federal amendment. In Umatilla, a separate group used the local write-in ballot to take responsibility for streets, lights and town finances.",
      sourceIds: ["LOCAL_OR_UM_CITY","LOCAL_OR_UM_HISTORY","LOCAL_OR_UM_MESSAGE","APH_NWP01","APH_NWP04"]
    },
    {
      profiles: ["aph-womens-ticket-of-jackson","aph-equal-rights-and-national-equal-rights-presidential-tickets"],
      kind: "Electoral comparison",
      heading: "Choosing women to stand for office",
      text: "Belva Lockwood accepted the Equal Rights presidential nomination in 1884 after urging women to put forward candidates of their own. In Jackson in 1920, women organized a separate local ticket for five offices. The town’s election returns show how each candidate fared, down to the length of her council term.",
      sourceIds: ["DIR_024A","DIR_024B","LOCAL_WY_JH_RETURNS","LOCAL_WY_JH_TICKETS"]
    },
    {
      profiles: ["aph-womens-ticket-of-umatilla","aph-womens-ticket-of-jackson"],
      kind: "Municipal comparison",
      heading: "Two decisions about a town marshal",
      text: "In Umatilla, Laura Starcher saw little reason to pay a marshal when a deputy sheriff was already on duty. In Jackson, Grace Miller’s administration appointed Pearl Williams. The two independent tickets faced the same practical question about who would enforce town rules and made different choices.",
      sourceIds: ["LOCAL_OR_UM_MESSAGE","LOCAL_WY_JH_MARSHAL","LOCAL_WY_JH_CENTENNIAL"]
    },
    {
      profiles: ["aph-municipal-ownership-league-of-new-york-city","aph-municipal-ownership-party-of-seattle"],
      kind: "Municipal comparison",
      heading: "One cause in two city elections",
      text: "New York’s League took a program of public services into the 1905 race against Tammany Hall. In Seattle, a local league led by George Cotterill helped launch a municipal ticket in 1906 around water and power. The two campaigns shared an issue and a name, each with its own organizers.",
      sourceIds: ["LOCAL_NY_MOL_CAMPAIGN","LOCAL_NY_MOL_OWNERSHIP","LOCAL_058","LOCAL_059","LOCAL_060"]
    },
    {
      profiles: ["aph-greenback-party-of-maine","aph-greenback-independent-and-greenback-labor-party"],
      kind: "Shared campaign",
      heading: "What Plaisted brought to the Bangor conventions",
      text: "National Greenback organizers made the supply of paper money an election issue. In Maine they gained a former Republican congressman when Harris Plaisted joined in 1879. He could stand for the state Greenback organization and accept a separate Democratic nomination for governor in 1880.",
      sourceIds: ["LOCAL_ME_GB_VOTE","DIR_019A","APH_AGR04"]
    },
    {
      profiles: ["aph-greenback-party-of-iowa","aph-peoples-party-or-populist-party"],
      kind: "Shared candidate",
      heading: "Two presidential campaigns twelve years apart",
      text: "James B. Weaver ran for president as a Greenback in 1880 and as a Populist in 1892. Between campaigns he returned to the House from Iowa with Democratic and Greenback Labor support. The 1892 electoral count records 22 votes for him under the later campaign.",
      sourceIds: ["LOCAL_IA_GB_WEAVER","LOCAL_IA_GB_RETURN","APH_AGR49"]
    },
    {
      profiles: ["aph-greenback-party-of-texas","aph-peoples-party-of-texas"],
      kind: "Shared candidate",
      heading: "George Jones and the independent vote",
      text: "Greenback and Republican support helped George Jones enter Congress in 1878. In 1898 Texas Populists supported him as an independent in a losing race against Albert Burleson. Jones’s career connects two generations of third-party campaigning in Texas.",
      sourceIds: ["LOCAL_TX_GB_JONES","LOCAL_TX_GB_RECORD","APH_AGR13"]
    },
    {
      profiles: ["aph-peoples-party-of-milwaukee","aph-social-democratic-party-of-milwaukee"],
      kind: "Local comparison",
      heading: "Two routes from Milwaukee to Washington",
      text: "Milwaukee County elected Henry Smith in 1886 on a labor ticket. In 1910 Milwaukee’s Social Democrats elected Emil Seidel mayor and then sent Victor Berger to Congress. Smith and Berger took the same city’s labor politics to Washington a generation apart, through separate organizations.",
      sourceIds: ["LOCAL_WI_MKE_PP_HOUSE","LOCAL_WI_MKE_PP_BIO","LOCAL_WI_SDP_ELECTION","LOCAL_WI_SDP_HOUSE"]
    },
    {
      profiles: ["aph-united-labor-party-of-chicago","aph-united-labor-party-and-the-henry-george-coalition"],
      kind: "Parallel campaigns",
      heading: "Two cities used the United Labor name",
      text: "In 1886 New York labor organizations put Henry George forward for mayor. Chicago organizers contested Cook County offices that fall and backed Robert Nelson for mayor the following April. Each city had its own candidates and local organizing bodies.",
      sourceIds: ["LOCAL_IL_CHI_UL_HILLQUIT","LOCAL_IL_CHI_UL_BEFORE","LOCAL_IL_CHI_UL_MORGAN","APH_AGR09"]
    },
    {
      profiles: ["aph-greenback-party-of-maine","aph-greenback-party-of-iowa"],
      kind: "Parallel campaigns",
      heading: "Reading the Greenback returns district by district",
      text: "Maine’s George Ladd and Iowa’s Edward Gillette both won in 1878. The same congressional directory calls Ladd a Greenback Democrat and explains that Gillette received two nominations. In Maine’s neighboring Fifth District, Thompson Murch faced a Democratic opponent. The local contests show where fusion stopped.",
      sourceIds: ["LOCAL_ME_GB_HOUSE","LOCAL_IA_GB_HOUSE","LOCAL_IA_GB_RESULT"]
    },
    {
      profiles: ["aph-greenback-party-of-iowa","aph-greenback-party-of-texas"],
      kind: "Shared ticket",
      heading: "Iowa and Texas on one campaign ribbon",
      text: "In 1880 the Greenback presidential ticket joined Iowa congressman James B. Weaver with Texas organizer Barzillai J. Chambers. The surviving ribbon pairs their portraits. Chambers’s biography explains how rival Greenback groups came to accept the same vice presidential nominee.",
      sourceIds: ["LOCAL_IA_GB_WEAVER","LOCAL_TX_GB_CHAMBERS","LOCAL_TX_GB_RIBBON"]
    },
    {
      profiles: ["aph-peoples-party-of-milwaukee","aph-united-labor-party-of-chicago"],
      kind: "Parallel campaigns",
      heading: "Two Great Lakes campaigns for shorter hours",
      text: "The eight-hour movement brought Chicago workers into the streets in May 1886 and Milwaukee workers to the Bay View mills. That autumn Milwaukee’s Henry Smith won a seat in Congress while Chicago organizers ran a Cook County ticket. The campaigns shared an issue and drew on the Knights of Labor in each city.",
      sourceIds: ["LOCAL_WI_MKE_PP_BAY","LOCAL_WI_MKE_PP_PARADE","LOCAL_WI_MKE_PP_HOUSE","LOCAL_IL_CHI_UL_NOMINATION","LOCAL_IL_CHI_UL_HILLQUIT"]
    },
    {
      profiles: ["aph-liberty-party-of-chicago","aph-liberty-party"],
      kind: "Local organization",
      heading: "A national platform and a state demand",
      text: "The Chicago convention of 1842 adopted the Liberty Party’s antislavery program and added a demand to repeal Illinois’s Black Laws. A local association then asked members to carry their convictions into city elections. The 1843 national platform gives readers a point of comparison for the pledge.",
      sourceIds: ["LOCAL_IL_CHI_LIB_CONVENTION","LOCAL_IL_CHI_LIB_PLEDGE","DIR_009A"]
    },
    {
      profiles: ["aph-barnburner-democrats-of-new-york","aph-democratic-party-institutional-origins"],
      kind: "Party division",
      heading: "A party organizer becomes a rival nominee",
      text: "Martin Van Buren helped organize the Democrats behind Andrew Jackson and became their vice presidential nominee in 1832. In 1848 a dispute over whom to seat from New York helped take him to the head of a rival presidential ticket. New York’s Barnburners supplied the first nomination.",
      sourceIds: ["LOCAL_NY_BARN_RIVAL","LOCAL_NY_BARN_TICKETS","APH_EAR05","APH_EAR08"]
    },
    {
      profiles: ["aph-free-soil-party-of-massachusetts","aph-free-soil-party"],
      kind: "State organization",
      heading: "What Massachusetts delegates added at Worcester",
      text: "The 1848 national platform put the territories at the center of Free Soil campaigning. The next year Massachusetts delegates adopted a state address that also took up the cost of postage, improvements to waterways and land grants for settlers. Sumner later carried the antislavery campaign into the Senate.",
      sourceIds: ["LOCAL_MA_FS_ADDRESS","LOCAL_MA_FS_BALLOT","APH_EAR18","DIR_010B"]
    },
    {
      profiles: ["aph-free-soil-party-of-ohio","aph-anti-nebraska-coalitions-of-1854"],
      kind: "Coalition building",
      heading: "A new issue for the Western Reserve",
      text: "The Free Soil Party had carried Cuyahoga County for Martin Van Buren in 1848. Six years later the Kansas–Nebraska Act brought local Free Soilers into a campaign that also drew Whigs and dissenting Democrats. Ohio senator Salmon P. Chase helped organize opposition in Washington.",
      sourceIds: ["REF_029","APH_EAR10","REF_360"]
    },
    {
      profiles: ["aph-free-soil-party-of-wisconsin","aph-republican-party-institutional-origins"],
      kind: "Political realignment",
      heading: "From a Free Soil district to a Republican Senate seat",
      text: "Charles Durkee served Wisconsin’s First District as a Free Soiler. As opponents of the Kansas–Nebraska bill organized, a Free Soiler joined Whigs and a Democrat on the committee at Ripon. Durkee’s next term in Washington began in the Senate in 1855 as a Republican.",
      sourceIds: ["LOCAL_WI_FS_HOUSE","LOCAL_WI_FS_DISTRICT","LOCAL_WI_FS_RIPON","APH_EAR10"]
    },
    {
      profiles: ["aph-barnburner-democrats-of-new-york","aph-free-soil-party-of-massachusetts"],
      kind: "Shared ticket",
      heading: "How Utica and Worcester met in Buffalo",
      text: "New York’s Barnburners nominated Martin Van Buren in June 1848. Six days later opponents of both major nominees met in Worcester and chose delegates to go to Buffalo. There the two efforts produced a ticket pairing Van Buren with Massachusetts’s Charles Francis Adams.",
      sourceIds: ["LOCAL_NY_BARN_TICKETS","LOCAL_NY_BARN_BANNER","LOCAL_MA_FS_WORCESTER","LOCAL_MA_FS_HOAR"]
    },
    {
      profiles: ["aph-liberty-party-of-chicago","aph-free-soil-party-of-ohio"],
      kind: "Parallel campaigns",
      heading: "Taking state restrictions to the polls",
      text: "Illinois Liberty delegates demanded repeal of their state’s Black Laws in Chicago in 1842. Ohio activists pursued a similar demand through petitions and legislative bargaining. Ohio’s partial repeal in 1849 changed testimony and settlement rules while leaving jury service and voting restricted.",
      sourceIds: ["LOCAL_IL_CHI_LIB_CONVENTION","LOCAL_OH_FS_BLACK","LOCAL_OH_FS_LAW","LOCAL_OH_FS_REPEAL"]
    },
    {
      profiles: ["aph-free-soil-party-of-massachusetts","aph-free-soil-party-of-ohio"],
      kind: "Parallel coalitions",
      heading: "Two Senate seats chosen in state capitols",
      text: "In Ohio, antislavery legislators negotiated with Democrats over repeal of the Black Laws and the election of Salmon P. Chase. In Massachusetts, local alliances gave Free Soilers the opportunity to nominate Charles Sumner. The state House still took twenty-six ballots to elect him.",
      sourceIds: ["LOCAL_MA_FS_BALLOT","LOCAL_MA_FS_MEMOIR","LOCAL_OH_FS_REPEAL","LOCAL_OH_FS_LETTER"]
    },
    {
      profiles: ["aph-social-democratic-party-of-haverhill","aph-socialist-labor-party"],
      kind: "Local break",
      heading: "A council office divides a party",
      text: "James Carey accepted the presidency of Haverhill’s Common Council over the objections of Socialist Labor leaders. The local section moved to withdraw. Carey and John Chase later helped build the Social Democratic campaign in the city.",
      sourceIds: ["LOCAL_MA_HAV_SPLIT","APH_LFT01","LOCAL_MA_HAV_LETTER"]
    },
    {
      profiles: ["aph-socialist-party-of-minneapolis","aph-social-democratic-party-of-milwaukee"],
      kind: "Municipal comparison",
      heading: "How many allies did the mayor have?",
      text: "Emil Seidel’s 1910 Milwaukee victory came with a council majority. When Thomas Van Lear took office in Minneapolis in 1917, only eight of the twenty-six councilors were Socialists. The difference mattered when a mayor needed votes for public ownership.",
      sourceIds: ["LOCAL_MN_MPLS_MAYOR","LOCAL_MN_MPLS_PROFILE","LOCAL_WI_SDP_ELECTION","DIR_053A"]
    },
    {
      profiles: ["aph-socialist-party-of-los-angeles","aph-good-government-organization-of-los-angeles"],
      kind: "Election opponents",
      heading: "Two campaigns for the same new voters",
      text: "The Socialist Women’s Union and the Women’s Progressive League both worked to register Los Angeles women after California adopted woman suffrage in 1911. The first backed Job Harriman and the second helped George Alexander. Their organizers concentrated on different neighborhoods.",
      sourceIds: ["LOCAL_CA_LA_SP_VOTE","LOCAL_CA_LA_SP_NOVEMBER","LOCAL_LA_GGO_CAMPAIGN_CARD","LOCAL_LA_GGO_WOMEN_VOTERS"]
    },
    {
      profiles: ["aph-socialist-party-of-new-york-city","aph-socialist-party-of-schenectady"],
      kind: "Municipal comparison",
      heading: "Two routes to city office in New York",
      text: "Schenectady Socialists elected George Lunn mayor in 1911. Six years later Morris Hillquit finished third in New York City, where Socialist voters elected seven aldermen. The records of those aldermen show what a party could take up without winning the mayor’s office.",
      sourceIds: ["LOCAL_NY_NYC_SP_COUNT","LOCAL_NY_NYC_SP_FILES","LOCAL_NY_SCH_COUNTY_HISTORY","LOCAL_NY_SCH_ELECTED"]
    },
    {
      profiles: ["aph-socialist-party-of-texas","aph-socialist-party-of-oklahoma"],
      kind: "Organizing methods",
      heading: "Socialist gatherings on both sides of the Red River",
      text: "A photograph preserves an Oklahoma Socialist encampment in 1910. In East Texas, Tyler hosted three such gatherings and had a Socialist reading room. Both state organizations reached farm communities that lay beyond their regular meeting places.",
      sourceIds: ["LOCAL_TX_SPT_TYLER","LOCAL_TX_SPT_DUE","LOCAL_OK_SOC_CAMP_1910","LOCAL_OK_SOC_OVERVIEW"]
    },
    {
      profiles: ["aph-socialist-party-of-minneapolis","aph-socialist-party-of-new-york-city"],
      kind: "Shared party press",
      heading: "Two portraits on one election front page",
      text: "The American Socialist put Meyer London and Thomas Van Lear side by side on November 18, 1916. New Yorkers had returned a congressman to Washington. Minneapolis voters had chosen a mayor who would need to negotiate with a council where his party held fewer than a third of the seats.",
      sourceIds: ["LOCAL_MN_MPLS_DOUBLE","LOCAL_MN_MPLS_MAYOR","LOCAL_NY_NYC_SP_HOUSE"]
    },
    {
      profiles: ["aph-social-democratic-party-of-haverhill","aph-socialist-party-of-los-angeles"],
      kind: "Campaign comparison",
      heading: "Two plans for the city’s utility bills",
      text: "Haverhill Social Democrats won lower gas rates during John Chase’s time in office. In Los Angeles, Job Harriman’s campaign asked who would benefit from the new aqueduct. One city’s record shows what a mayor could secure, the other what challengers hoped to change.",
      sourceIds: ["LOCAL_MA_HAV_COUNCIL","LOCAL_CA_LA_SP_SLATE","LOCAL_CA_LA_SP_PAPER"]
    },
    {
      profiles: ["aph-socialist-party-of-texas","aph-socialist-party-of-los-angeles"],
      kind: "Campaign comparison",
      heading: "A newspaper takes a position",
      text: "In Los Angeles The Coming Victory attacked the interests that its writers thought would profit from the aqueduct. The Rebel in Texas gave a renters’ petition space beside a campaign appeal from Eugene Debs. The two papers made arguments about land and water part of election campaigns.",
      sourceIds: ["LOCAL_TX_SPT_ISSUE","LOCAL_TX_SPT_REBEL","LOCAL_CA_LA_SP_PAPER"]
    },
    {
      profiles: ["aph-peoples-party-of-washington","aph-peoples-party-or-populist-party"],
      kind: "Party platform",
      heading: "Who should run the railroads?",
      text: "The national Omaha platform called for public ownership of the railroads. In Washington a Populist governor also pursued a more immediate change. His bill would have set a freight ceiling and created a commission. His own allies divided over how far to go.",
      sourceIds: ["APH_AGR12","LOCAL_WA_POP_FREIGHT","LOCAL_WA_POP_RATES"]
    },
    {
      profiles: ["aph-peoples-party-of-oregon","aph-peoples-party-or-populist-party"],
      kind: "Presidential ticket",
      heading: "A national campaign in a Medford newspaper",
      text: "Medford’s Southern Oregon Mail put portraits of James Weaver and James Field below the names of the state’s four prospective electors. One of Oregon’s four electoral votes went to the national People’s Party ticket in 1892.",
      sourceIds: ["LOCAL_OR_POP_TICKET","APH_AGR49"]
    },
    {
      profiles: ["aph-peoples-party-of-idaho","aph-silver-republican-party-of-idaho"],
      kind: "Rival candidates",
      heading: "Two supporters of silver on opposing tickets",
      text: "In 1896 Populists and Democrats backed James Gunn for Idaho’s House seat. Senator Fred Dubois’s Silver Republicans ran William Borah against him. The dispute appears in the county returns as two separate columns for candidates on the silver side.",
      sourceIds: ["LOCAL_ID_POP_FUSION","LOCAL_ID_POP_RESULT","LOCAL_ID_SR_DUBOIS"]
    },
    {
      profiles: ["aph-peoples-party-of-montana","aph-peoples-party-of-colorado"],
      kind: "Voting rights",
      heading: "Running for office and voting for a candidate",
      text: "Montana Populists nominated Ella Knowles for attorney general in 1892 when women could not vote for that office. Colorado voters approved equal suffrage in 1893 during Populist governor Davis Waite’s first year in office. The two campaigns show how eligibility for office and eligibility to vote could change at different times.",
      sourceIds: ["LOCAL_MT_POP_LAW","LOCAL_MT_POP_DELEGATE","LOCAL_CO_POP_GOVERNOR","LOCAL_CO_POP_SUFFRAGE"]
    },
    {
      profiles: ["aph-peoples-party-of-seattle","aph-workingmens-party-of-california"],
      kind: "Exclusion politics",
      heading: "Two campaigns to drive Chinese residents out",
      text: "The Workingmen’s Party of California campaigned against Chinese labor in the 1870s. Seattle’s People’s Party backed expulsion in the mayoral race of 1886. The comparison concerns the use of anti-Chinese organizing in elections. The sources identify separate organizations.",
      sourceIds: ["LOCAL_WA_SEA_PP_RACE","REF_400","LOCAL_WA_SEA_PP_EVENTS"]
    },
    {
      profiles: ["aph-peoples-party-of-seattle","aph-peoples-party-of-washington"],
      kind: "Party names",
      heading: "The same words on two Washington ballots",
      text: "The People’s Party backed William Shoudy in Seattle after the anti-Chinese violence of 1886. In 1896 the statewide label covered candidates from three organizations. The place, office and date tell us which coalition a voter encountered.",
      sourceIds: ["LOCAL_WA_SEA_PP_TERMS","LOCAL_WA_SEA_PP_RACE","LOCAL_WA_POP_SEATS","LOCAL_WA_POP_AGREEMENT"]
    },
    {
      profiles: ["aph-peoples-party-of-idaho","aph-peoples-party-of-washington"],
      kind: "Coalition politics",
      heading: "A congressional seat could settle or divide an alliance",
      text: "In Washington in 1896 the offer of a House nomination helped Democrats and Populists reach an agreement that included Silver Republicans. In Idaho the same year, the Silver Republican candidate stayed in the race against the shared Democratic and Populist nominee.",
      sourceIds: ["LOCAL_ID_POP_RESULT","LOCAL_ID_POP_FUSION","LOCAL_WA_POP_AGREEMENT","LOCAL_WA_POP_FUSION"]
    },
    {
      profiles: ["aph-peoples-party-of-oregon","aph-peoples-party-of-idaho"],
      kind: "Electoral votes",
      heading: "Weaver’s votes on either side of the state line",
      text: "In 1892 the People’s Party won a single presidential elector in Oregon and all three in Idaho. The Medford ticket lists the people seeking the job. Idaho’s county table measures popular votes, while the National Archives table counts the votes cast by electors.",
      sourceIds: ["LOCAL_OR_POP_TICKET","APH_AGR49","LOCAL_ID_POP_COUNTIES"]
    },
    {
      profiles: ["aph-peoples-party-of-oregon","aph-peoples-party-of-washington"],
      kind: "State legislatures",
      heading: "The power to organize a legislature",
      text: "Washington’s allies used their 1896 victory to send George Turner to the U.S. Senate. In Oregon the following winter, U’Ren and the Populists helped keep the House from organizing at all. Legislators in both states held a power voters would later exercise directly, choosing U.S. senators.",
      sourceIds: ["LOCAL_OR_POP_HOUSE","LOCAL_OR_POP_UREN","LOCAL_WA_POP_FUSION"]
    },
    {
      profiles: ["aph-peoples-party-of-montana","aph-peoples-party-of-idaho"],
      kind: "Mining policy",
      heading: "Mining in the statehouse and in Congress",
      text: "Montana Populists campaigned to make mines safer. In Congress, Charles Hartman, who had defeated Montana Populist Robert Smith, served on the same mining committee as Idaho Populist James Gunn. That committee received Idaho’s request for a federal mining secretary.",
      sourceIds: ["LOCAL_MT_POP_COPPER","LOCAL_MT_POP_HOUSE","LOCAL_ID_POP_COMMITTEE","LOCAL_ID_POP_MEMORIAL"]
    },
    {
      profiles: ["aph-womens-ticket-of-oskaloosa","aph-womens-ticket-of-umatilla"],
      kind: "Street lighting",
      heading: "What a street lamp could cost a town",
      text: "Oskaloosa tried gasoline lamps and rejected them. In Umatilla, Laura Starcher used her first mayoral message to make the case for street lighting. Both tickets had to turn a campaign for improvements into a practical choice about equipment.",
      sourceIds: ["LOCAL_KS_OSK_RETURNS","LOCAL_OR_UM_MESSAGE"]
    },
    {
      profiles: ["aph-womens-ticket-of-kanab","aph-womens-ticket-of-jackson"],
      kind: "Town government",
      heading: "What the chair and the clerk recorded",
      text: "Kanab’s chair described a joint investment in flood protection in a personal letter. Jackson’s town minutes allow readers to follow another council through decisions about roads, electricity and taxes.",
      sourceIds: ["LOCAL_UT_KAN_WORK","LOCAL_WY_JH_MINUTES"]
    },
    {
      profiles: ["aph-womens-ticket-of-yoncalla","aph-womens-ticket-of-umatilla"],
      kind: "Oregon elections",
      heading: "Two changes of government along the Columbia and in Douglas County",
      text: "In Umatilla the retiring council finished its business before the new officers took their oaths. Yoncalla’s officials resigned so that Mary Burt’s ticket could begin work before the new year.",
      sourceIds: ["LOCAL_OR_YON_HANDOVER","LOCAL_OR_UM_OATH"]
    },
    {
      profiles: ["aph-progressive-party-of-illinois","aph-progressive-party-of-1912-or-bull-moose-party"],
      kind: "Campaign organization",
      heading: "From the convention floor to Hull House",
      text: "Jane Addams spoke for Roosevelt at the national convention. Back at Hull House, she received reports from the state committee listing Illinois speaking engagements, pamphlets and the money raised from campaign souvenirs.",
      sourceIds: ["LOCAL_IL_BM_REPORT","DIR_031A"]
    },
    {
      profiles: ["aph-washington-party-of-pennsylvania","aph-keystone-party-of-pennsylvania"],
      kind: "Overlapping tickets",
      heading: "Two reform labels in one district",
      text: "The Keystone Party had challenged the established organizations in 1910. Two years later its name appeared with Democratic backing for Eugene Bonniwell in the Seventh District, where the Washington Party ran Frederick Howard.",
      sourceIds: ["LOCAL_PA_WASH_SEVEN","LOCAL_PA_KEYSTONE_CONVENTION"]
    },
    {
      profiles: ["aph-womens-ticket-of-oskaloosa","aph-womens-ticket-of-kanab"],
      kind: "Ticket formation",
      heading: "Who put the names forward?",
      text: "Dr. Balsley promoted a slate before Oskaloosa went to the polls. Mary Chamberlain recalled that men in Kanab made up their ticket on election day and the women only later agreed to serve.",
      sourceIds: ["LOCAL_KS_OSK_SLATE","LOCAL_UT_KAN_ELECTION","LOCAL_UT_KAN_CHAIR"]
    },
    {
      profiles: ["aph-womens-ticket-of-yoncalla","aph-womens-ticket-of-oskaloosa"],
      kind: "Municipal campaigns",
      heading: "A sidewalk as an election issue",
      text: "Oskaloosa’s campaign raised the question of who should pay for the walk to school. In Yoncalla, women met over repairs, lighting and speeding cars before they put forward their own candidates.",
      sourceIds: ["LOCAL_OR_YON_FRONT","LOCAL_KS_OSK_RETURNS"]
    },
    {
      profiles: ["aph-womens-ticket-of-yoncalla","aph-womens-ticket-of-jackson"],
      kind: "Terms of office",
      heading: "Which seats came up again?",
      text: "Jackson’s tickets distinguished one-year and two-year council seats. In Yoncalla, a change of mayor after two years still left two women serving four-year terms.",
      sourceIds: ["LOCAL_OR_YON_RECORDS","LOCAL_WY_JH_TICKETS"]
    },
    {
      profiles: ["aph-progressive-party-of-illinois","aph-washington-party-of-pennsylvania"],
      kind: "Campaign speakers",
      heading: "Pinchot on an Illinois speaking schedule",
      text: "The Illinois committee listed Gifford Pinchot with Margaret Dreier Robins in Evanston in October 1912. Two years later he was the common Senate choice of three Progressive ballot lines in Pennsylvania.",
      sourceIds: ["LOCAL_IL_BM_WEEK","LOCAL_PA_WASH_PACT"]
    },
    {
      profiles: ["aph-washington-party-of-pennsylvania","aph-progressive-party-of-1912-or-bull-moose-party"],
      kind: "Ballot names",
      heading: "When a familiar nickname could mislead",
      text: "Pennsylvania supplied Roosevelt and Johnson with 38 electoral votes. In the Seventh District the congressional candidate on the Bull Moose line was Thomas Butler, while Frederick Howard carried the Washington label.",
      sourceIds: ["LOCAL_PA_WASH_SEVEN","LOCAL_PA_WASH_NAME","APH_AGR31"]
    },
    {
      profiles: ["aph-progressive-party-of-illinois","aph-progressive-party-of-california"],
      kind: "State elections",
      heading: "Different fortunes in 1914",
      text: "California voters returned Progressive governor Hiram Johnson. In Illinois that same year, Progressives Charles Thomson and William Hinebaugh both lost their bids for another term in Congress.",
      sourceIds: ["LOCAL_IL_BM_THOMSON","LOCAL_IL_BM_HINE","LOCAL_CA_BM_VICTORY"]
    },
    {
      profiles: ["aph-working-mens-party-of-philadelphia","aph-workingmen-s-parties-of-the-1820s-and-1830s"],
      kind: "District organization",
      heading: "Four district meetings in Philadelphia",
      text: "The Mechanics’ Union gave trades a place to act together. The August 1828 resolutions added a second way to organize, by the districts where workers voted. Each meeting could send delegates to make the city ticket.",
      sourceIds: ["LOCAL_PA_WORK_MEETING","REF_037"]
    },
    {
      profiles: ["aph-working-mens-party-of-new-york-city","aph-working-mens-party-of-philadelphia"],
      kind: "Choosing candidates",
      heading: "A written pledge or a draw from a box",
      text: "Philadelphia delegates asked for written answers before endorsing a legislator. New York’s committee found 22 willing candidates and let a draw settle which eleven would stand for Assembly. Each system settled a different question about who could speak for working people.",
      sourceIds: ["LOCAL_NYC_WORK_DRAW","LOCAL_PA_WORK_QUESTIONS"]
    },
    {
      profiles: ["aph-anti-masonic-party-of-new-york","aph-anti-masonic-party"],
      kind: "Convention delegates",
      heading: "Counting allies at Baltimore",
      text: "At the 1831 national convention, a report credited the New York ticket with about 120,000 votes while acknowledging that some came from allies. The district totals in Hammond’s account show just how much of that coalition came from western New York.",
      sourceIds: ["LOCAL_NY_ANTI_BALT","LOCAL_NY_ANTI_VOTE"]
    },
    {
      profiles: ["aph-anti-masonic-party-of-vermont","aph-anti-masonic-party-of-new-york"],
      kind: "Election rules",
      heading: "Where a lead in votes took a candidate",
      text: "Granger’s large western majority could not overcome Throop’s lead statewide. Palmer led across Vermont in 1831 but still needed nine ballots in joint assembly. The national convention report catches the moment when its authors expected Vermont to give them their first governor.",
      sourceIds: ["LOCAL_VT_ANTI_NINTH","LOCAL_VT_ANTI_JOINT","LOCAL_NY_ANTI_VOTE","LOCAL_NY_ANTI_BALT"]
    },
    {
      profiles: ["aph-anti-masonic-party-of-pennsylvania","aph-anti-masonic-party"],
      kind: "State organization",
      heading: "A statewide test in Pennsylvania",
      text: "A report to the 1831 national convention treated recent Pennsylvania returns as only a partial test of support. The next statewide race put a number on the challenge. Ritner finished just 3,170 votes behind Wolf in 1832.",
      sourceIds: ["LOCAL_PA_ANTI_VOTE32","LOCAL_PA_ANTI_REPORT"]
    },
    {
      profiles: ["aph-working-mens-party-of-new-york-city","aph-workingmen-s-parties-of-the-1820s-and-1830s"],
      kind: "Hours of work",
      heading: "Two campaigns for a ten-hour day",
      text: "Philadelphia carpenters struck to win a shorter day. Two years later New York mechanics organized to keep employers from lengthening the day they already had. Both efforts produced a committee or union able to turn a workplace dispute into a ticket.",
      sourceIds: ["LOCAL_NYC_WORK_APRIL","LOCAL_PA_WORK_HOURS","APH_EAR27"]
    },
    {
      profiles: ["aph-working-mens-party-of-new-york-city","aph-anti-masonic-party-of-new-york"],
      kind: "Local coalition",
      heading: "Allies in a spring election",
      text: "The New York labor ticket split into factions. In the spring of 1831 the group around the Journal combined with Anti-Masons and other opponents of Tammany in city contests. The Sentinel and Skidmore groups had their own electoral histories.",
      sourceIds: ["LOCAL_NYC_WORK_TICKETS","LOCAL_NY_ANTI_CITY"]
    },
    {
      profiles: ["aph-anti-masonic-party-of-pennsylvania","aph-working-mens-party-of-philadelphia"],
      kind: "Public schools",
      heading: "Who would pay to educate a child",
      text: "Philadelphia’s workingmen asked legislative candidates to promise a school for every child in 1829. Six years later Stevens defended free schools alongside Governor Wolf. A shared interest in public education brought different coalitions to Harrisburg at different times.",
      sourceIds: ["LOCAL_PA_ANTI_STUDY","LOCAL_PA_WORK_QUESTIONS"]
    },
    {
      profiles: ["aph-anti-masonic-party-of-pennsylvania","aph-anti-masonic-party-of-vermont"],
      kind: "Three-way elections",
      heading: "Two very different outcomes in 1835",
      text: "Ritner took office with 46.91 percent of Pennsylvania’s vote. Palmer led in Vermont with 46.4 percent, but the joint assembly could not give him another term. The difference lay in how the two states settled a race in which nobody reached half.",
      sourceIds: ["LOCAL_PA_ANTI_VOTE35","LOCAL_VT_ANTI_LATE","LOCAL_VT_ANTI_JOINT"]
    },
    {
      profiles: ["aph-anti-masonic-party-of-vermont","aph-anti-masonic-party"],
      kind: "National convention",
      heading: "A forecast from Baltimore",
      text: "The party’s 1831 convention celebrated a Vermont ticket with more than 15,000 votes and predicted it would govern. The state returns give Palmer 15,258 votes in all. The joint assembly still had to elect him.",
      sourceIds: ["LOCAL_VT_ANTI_EARLY","LOCAL_VT_ANTI_NINTH","LOCAL_NY_ANTI_BALT"]
    },
    {
      profiles: ["aph-anti-masonic-party-of-new-york","aph-whig-party"],
      kind: "Party transition",
      heading: "A new place for former rivals",
      text: "Weed recalled losing confidence in Anti-Masonry as an independent force after 1833. Granger’s congressional biography shows where one former nominee went next, first to an Anti-Jacksonian seat and later to a Whig one.",
      sourceIds: ["LOCAL_NY_ANTI_WHIG","LOCAL_NY_ANTI_HOUSE"]
    },
    {
      profiles: ["aph-anti-masonic-party-of-vermont","aph-whig-party"],
      kind: "Combined ticket",
      heading: "Two labels in one year and one in the next",
      text: "The Vermont returns list Jenison under a joint Whig and Anti-Masonic label in 1836 and under the Whig name alone in 1837. William Slade crossed the same divide during an uninterrupted run in the U.S. House.",
      sourceIds: ["LOCAL_VT_ANTI_LATE","LOCAL_VT_ANTI_UNION","LOCAL_VT_ANTI_FEDERAL"]
    },
    {
      "profiles": [
        "aph-peoples-party-of-minnesota",
        "aph-independent-party-of-north-dakota"
      ],
      "kind": "Alliances by office",
      "heading": "How far did the alliance extend?",
      "text": "North Dakota Democrats backed the fusion candidate for governor in 1892 while fielding their own candidate for Congress. In Minnesota two years later, Democrats endorsed a Populist for the court and ran against one for governor. In each case the office tells us where the agreement ended.",
      "sourceIds": [
        "LOCAL_MN_POP_SLATE",
        "LOCAL_ND_POP_VOTE"
      ]
    },
    {
      "profiles": [
        "aph-peoples-party-of-minnesota",
        "aph-peoples-party-of-iowa"
      ],
      "kind": "Regional comparison",
      "heading": "A shared candidate and a separate line",
      "text": "John Lind drew three parties together in Minnesota in 1896. Iowa’s returns for 1897 show two responses to cooperation with the Democrats. One candidate carried a combined designation and another appealed to Populists who wanted an independent choice.",
      "sourceIds": [
        "LOCAL_MN_POP_LIND",
        "LOCAL_IA_POP_VOTES"
      ]
    },
    {
      "profiles": [
        "aph-peoples-party-of-iowa",
        "aph-peoples-party-of-virginia"
      ],
      "kind": "Shared national ticket",
      "heading": "One ticket across two political careers",
      "text": "Iowa’s James Weaver and Virginia’s James Field met on the national People’s Party ticket in 1892. Weaver had already run for president as a Greenback. Field came to Omaha after presiding over the Virginia state convention. The lithograph places the two men together at the point where their separate paths crossed.",
      "sourceIds": [
        "LOCAL_IA_POP_WEAVER",
        "LOCAL_VA_POP_FIELD",
        "LOCAL_VA_POP_POSTER"
      ]
    },
    {
      "profiles": [
        "aph-peoples-party-of-virginia",
        "aph-peoples-party-of-mississippi"
      ],
      "kind": "Regional comparison",
      "heading": "Who administered the vote?",
      "text": "Edmund Cocke challenged Virginia’s election practices after serving as a local election official. Mississippi Populists took their complaints about the state constitution to congressional election contests. In both places voting rules became part of the party’s case against Democratic control.",
      "sourceIds": [
        "LOCAL_VA_POP_COCKE",
        "LOCAL_VA_POP_ADDRESS",
        "LOCAL_MS_POP_MOVEMENT",
        "LOCAL_MS_POP_VOTE"
      ]
    },
    {
      "profiles": [
        "aph-peoples-party-of-mississippi",
        "aph-peoples-party-of-louisiana"
      ],
      "kind": "Different coalition strategies",
      "heading": "Two decisions about fusion in 1896",
      "text": "Louisiana Populists cooperated with Republicans to challenge a Democratic governor. Mississippi’s delegates resisted cooperation with Democrats at the national presidential convention. The two decisions concerned different offices and different prospective allies.",
      "sourceIds": [
        "LOCAL_MS_POP_MOVEMENT",
        "LOCAL_LA_POP_STATE"
      ]
    },
    {
      "profiles": [
        "aph-peoples-party-of-louisiana",
        "aph-peoples-party-of-oklahoma-territory"
      ],
      "kind": "The 1896 elections",
      "heading": "Opposite partners in the same year",
      "text": "Louisiana Populists joined Republicans behind a sugar planter for governor. Oklahoma Populists joined Democrats behind a farmer for territorial delegate. John Pharr lost a disputed election in Louisiana. James Callahan took his seat in Washington.",
      "sourceIds": [
        "LOCAL_LA_POP_STATE",
        "LOCAL_OK_POP_BIO",
        "LOCAL_OK_POP_COUNT"
      ]
    },
    {
      "profiles": [
        "aph-peoples-party-of-oklahoma-territory",
        "aph-independent-party-of-north-dakota"
      ],
      "kind": "Legislative comparison",
      "heading": "What a winning coalition could deliver",
      "text": "Oklahoma Populists used a handful of legislative votes to help secure a college for Stillwater. In North Dakota a governor and an appropriation still could not secure an out-of-state grain elevator. A bargain within one legislature could only go so far when a project needed another state’s consent.",
      "sourceIds": [
        "LOCAL_OK_POP_PARTY",
        "LOCAL_ND_POP_GOV"
      ]
    },
    {
      "profiles": [
        "aph-socialist-party-of-berkeley",
        "aph-socialist-party-of-chicago"
      ],
      "kind": "City elections",
      "heading": "Where could two victories take a party?",
      "text": "Berkeley voters elected a Socialist mayor and one councilman. Chicago Socialists won two council seats while losing the mayoralty. In Berkeley the mayor could not win a majority for a municipal market. In Chicago the two aldermen found their opportunities on standing committees.",
      "sourceIds": [
        "LOCAL_CA_CIVIC_MAYOR",
        "LOCAL_CA_CIVIC_HISTORY",
        "LOCAL_IL_CIVIC_CITY",
        "LOCAL_IL_CIVIC_COUNCIL"
      ]
    },
    {
      "profiles": [
        "aph-socialist-party-of-chicago",
        "aph-socialist-party-of-davenport"
      ],
      "kind": "City services",
      "heading": "Who had a say in transportation?",
      "text": "In Chicago, William Rodriguez held a seat on the council committee for elevating rail tracks. In Davenport, a Socialist mayor and council majority faced a private streetcar operator seeking a fare increase. The offices gave the parties different ways to shape urban travel.",
      "sourceIds": [
        "LOCAL_IL_CIVIC_COUNCIL",
        "LOCAL_IA_CIVIC_STUDY"
      ]
    },
    {
      "profiles": [
        "aph-socialist-party-of-davenport",
        "aph-socialist-party-of-berkeley"
      ],
      "kind": "Party discipline",
      "heading": "How much authority did the local party have?",
      "text": "Berkeley’s mayor refused to lodge an undated resignation with his branch. Davenport’s mayor left his party while keeping his office and later faced the Socialist nominee at the polls. Both disputes tested a local organization’s ability to direct an elected official.",
      "sourceIds": [
        "LOCAL_IA_CIVIC_STUDY",
        "LOCAL_IA_CIVIC_LOCAL",
        "LOCAL_CA_CIVIC_BRANCH"
      ]
    },
    {
      "profiles": [
        "aph-progressive-party-of-new-york",
        "aph-progressive-party-of-indiana"
      ],
      "kind": "Primary elections",
      "heading": "A demand in one state and a ballot in another",
      "text": "New York Progressives wanted a direct primary for every elective office in 1912. Indiana Progressives held a statewide primary in 1916, though state conventions still chose some nominees. The new rules reached the party just as its support ebbed.",
      "sourceIds": [
        "LOCAL_NY_CIVIC_TEXT",
        "LOCAL_IN_CIVIC_PRIMARY"
      ]
    },
    {
      "profiles": [
        "aph-progressive-party-of-indiana",
        "aph-progressive-party-of-louisiana"
      ],
      "kind": "State elections",
      "heading": "Two bids to return to office",
      "text": "Albert Beveridge ran for the Senate as a Progressive in 1914 and a Republican in 1922. John Parker sought Louisiana’s governorship as a Progressive in 1916 and won it as a Democrat in 1920. Changing labels brought different results.",
      "sourceIds": [
        "LOCAL_IN_CIVIC_LEADER",
        "LOCAL_LA_CIVIC_PARKER",
        "LOCAL_LA_CIVIC_LATER"
      ]
    },
    {
      "profiles": [
        "aph-progressive-party-of-louisiana",
        "aph-progressive-party-of-washington"
      ],
      "kind": "Congressional elections",
      "heading": "A House delegation changes hands",
      "text": "Washington’s two at-large Progressives served in the 63rd Congress. Both left the House in 1915, just as Louisiana’s Whitmell Martin arrived for the first of his two Progressive terms. A single national count conceals that change in where the party won seats.",
      "sourceIds": [
        "LOCAL_LA_CIVIC_HOUSE",
        "LOCAL_WA_CIVIC_BRYAN",
        "LOCAL_WA_CIVIC_FALCONER"
      ]
    },
    {
      "profiles": [
        "aph-progressive-party-of-washington",
        "aph-progressive-party-of-new-york"
      ],
      "kind": "Women in politics",
      "heading": "A platform promise and a seat in the chamber",
      "text": "New York Progressives pledged support for a woman suffrage amendment in 1912. Washington women had already won the vote in 1910. The same autumn that Alice Carpenter explained the New York platform on Wall Street, Tacoma voters elected Nena Croake to the state House.",
      "sourceIds": [
        "LOCAL_WA_CIVIC_POLL",
        "LOCAL_WA_CIVIC_CROAKE",
        "LOCAL_NY_CIVIC_TEXT",
        "LOCAL_NY_CIVIC_MEETING"
      ]
    }
  ];
  const profiles = new Map(window.ATLAS_COMPANION.profiles.map(profile => [profile.id, profile]));
  const sources = new Set(window.ATLAS_DATA.content.sources.map(source => source.id));
  const pairs = new Set();

  for (const {profiles: [leftId, rightId], kind, heading, text, sourceIds} of connections) {
    const key = [leftId, rightId].sort().join('/');
    const left = profiles.get(leftId);
    const right = profiles.get(rightId);
    if (!left || !right || left === right || pairs.has(key)) {
      throw new Error('Invalid or repeated party connection ' + key);
    }
    if (!kind.trim() || !heading.trim() || !text.trim() ||
        sourceIds.length < 2 || sourceIds.some(id => !sources.has(id))) {
      throw new Error('Incomplete evidence for party connection ' + key);
    }
    pairs.add(key);
    for (const [profile, related] of [[left, right], [right, left]]) {
      profile.sections.push({
        id: profile.id + '-connection-' + related.id.slice(4),
        heading,
        paragraphs: [text + ' [' + sourceIds.join('; ') + ']'],
        connection: {id: related.id, kind, sourceIds}
      });
      profile.sourceIds = [...new Set([...profile.sourceIds, ...sourceIds])];
      profile.relatedIds = [...new Set([...profile.relatedIds, related.id])];
    }
  }
})();
