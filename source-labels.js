// Display labels shared by the interactive and static source libraries.
// Source IDs and original citations stay intact.
(function (root) {
  'use strict';
  // Expand truncated titles from the corresponding bibliographic entries.
  const titles = new Map([
    ['APH_EAR12', 'People v. Mather, 1830'],
    ['APH_EAR30', 'The Anti-Rent War Prosecution of Dr. Smith Boughton, 1845'],
    ['APH_AGR06', 'Were the Populists Prophets?'],
    ['APH_AGR08', 'Road to a Republican Waterloo: The Farmers Alliance and the Election of 1890 in Kansas'],
    ['APH_AGR11', 'Ben Butlers Last Hurrah: The Presidential Campaign of 1884'],
    ['APH_AGR16', 'The Nevada Political Tradition at 150'],
    ['APH_REG20', 'The Withering Away of the American Labor Party'],
    ['APH_LFT23', 'Candidate Commoner'],
    ['APH_LFT46', 'Texas v. Johnson, 491 U.S. 397'],
    ['APH_MOD39', 'Anderson v. Celebrezze, 460 U.S. 780'],
    ['APH_MOD46', 'Reform Party of the United States v. John Hagelin; v. Gerald M. Moan'],
    ['APH_MOD48', 'RFK Jr. will appear on Mich. ballot, despite suspending campaign'],
    ['APH_MOD64', 'Maddox v. Wrightson, 421 F. Supp. 1249'],
    ['APH_SUP27', 'Alliance Party v. District of Columbia Board of Elections: Complaint'],
    ['APH_SUP38', 'United Utah Party v. Cox, 268 F. Supp. 3d 1227']
  ]);
  // These tags describe the title, independently of the document or publisher.
  const spanish = new Set([
    'APH_TER07', 'APH_TER19', 'APH_TER20', 'APH_TER91',
    'DIR_103A', 'DIR_103B', 'DIR_104A', 'DIR_105B', 'DIR_108A', 'DIR_108B',
    'DIR_109A', 'DIR_109B', 'DIR_109C', 'DIR_110B', 'DIR_112C',
    'REF_308', 'REF_309', 'REF_310', 'REF_312', 'REF_314', 'REF_315', 'REF_317',
    'REF_318', 'REF_319', 'REF_329', 'REF_333', 'REF_334', 'REF_439', 'REF_441',
    'REF_443', 'REF_444', 'REF_445', 'REF_446'
  ]);
  const mixed = new Map([
    ['APH_TER37', 'Codigo Electoral de Puerto Rico de 2020'],
    ['DIR_105A', 'Una década inquieta'],
    ['DIR_110A', 'Partido Independentista Puertorriqueño'],
    ['REF_192', 'La Verdad']
  ]);
  function title(id, fallback) { return titles.get(id) || fallback; }
  function language(id) { return id === 'REF_304' ? 'haw' : spanish.has(id) ? 'es' : 'en'; }
  // For mixed-language titles return only the part needing a language change.
  function passage(id, fallback) {
    if (mixed.has(id)) return {lang:'es', text:mixed.get(id)};
    const lang = language(id);
    return lang === 'en' ? null : {lang, text:title(id, fallback)};
  }
  const api = Object.freeze({ title, language, passage });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    // Register labels before any search index, citation or export reads the source list.
    const records = root.ATLAS_DATA.content;
    records.sources = records.sources.map(source => {
      const label = title(source.id, source.title);
      return label === source.title ? source : {...source, title:label};
    });
    root.ATLAS_SOURCE_LABELS = api;
    root.atlasSourceTitle = (source, escape) => {
      const part = passage(source.id, source.title);
      const safeTitle = escape(source.title);
      if (!part) return safeTitle;
      const text = escape(part.text);
      return safeTitle.replace(text, () => '<span lang="' + part.lang + '">' + text + '</span>');
    };
  }
})(typeof window === 'undefined' ? globalThis : window);
