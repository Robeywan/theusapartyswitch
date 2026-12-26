'use strict';

const assert = require('node:assert/strict');

module.exports = function ({offices, publicMember, bioIndex, page, data, h, link, refs, origin, yearPath}) {
  const stylesheet = '/assets/officeholders/roster.css?v=3';
  const people = new Map();
  const history = window.ATLAS_EXECUTIVE_HISTORY;
  const bySurname = name => name.replace(/ (Jr\.|Sr\.)$/, '').split(' ').at(-1);
  const sortName = name => name.endsWith('Van Buren') ? 'Van Buren' : bySurname(name);
  const imageObject = p => ({
    '@type':'ImageObject', contentUrl:p.src, creditText:p.credit, caption:p.alt,
    license:p.rightsUrl, acquireLicensePage:p.sourceUrl
  });
  assert.equal(Object.keys(history).length, offices.profiles.size, 'Unlinked or missing office histories');
  for (const entry of offices.profiles.values()) {
    const {record, office, year, label, dates, account, path, fragment, sourceId} = entry;
    const {name, personId:id} = record;
    assert.match(id,/^[a-z0-9-]+$/);
    assert(account?.history?.length >= 80 && account.references.length >= 2, 'Incomplete term ' + path);
    const {detail, context, illustrations, documents} = account;
    assert(detail?.length > 100 && detail !== account.history, 'Missing service detail ' + path);
    assert(context?.length > 100 && context !== detail && context !== account.history, 'Missing historical context ' + path);
    assert(Array.isArray(illustrations) && Array.isArray(documents));
    for (const {src, alt, width, height, caption, credit, rights, sourceUrl} of illustrations) {
      assert(/^\/assets\/office-evidence\/[a-z0-9-]+\.(?:jpg|png)$/.test(src) && width > 0 && height > 0, path);
      assert(alt && caption && credit && rights && new URL(sourceUrl).protocol === 'https:', path);
    }
    for (const {label,url} of documents) {
      const target = new URL(url);
      assert(label && target.protocol === 'https:' && !target.username && !target.password, url);
    }
    const pagePath = path.split('#')[0];
    if (!people.has(id)) people.set(id, {id, name, path:pagePath, terms:[]});
    const person = people.get(id);
    assert.equal(person.name, name, 'Conflicting names for ' + id);
    const {party, partyUrl, portrait} = publicMember(offices.person(record,year));
    const references = account.references.map(({label,url}) => {
      const target = new URL(url);
      assert(label && target.protocol === 'https:' && !target.username && !target.password, url);
      return {label, url};
    });
    assert.equal(new Set(references.map(r=>r.url)).size, references.length, 'Repeated source ' + path);
    const sourceIds = [sourceId];
    if (id === 'john-jay') sourceIds.push('OFFICE_JAY');
    if (id === 'todd-blanche') sourceIds.push('OFFICE_BLANCHE');
    if (id === 'john-tyler' && office === 'president') sourceIds.push('OFFICE_TYLER');
    if (id === 'john-quincy-adams' && office === 'president') sourceIds.push('OFFICE_ADAMS');
    if (id === 'pam-bondi') sourceIds.push('OFFICE_BONDI');
    if (id === 'kenneth-royall' || id === 'james-forrestal') sourceIds.push('OFFICE_REORGANIZATION');
    const affiliation = id === 'john-quincy-adams' && office === 'president' ? 'Democratic-Republican, then National Republican' : party;
    person.terms.push({office, label, year, dates, fragment, path, party:affiliation,
      ...(partyUrl && party === affiliation ? {partyUrl} : {}),
      ...((record.service || record.transition) ? {note:record.service || record.transition} : {}),
      portrait, history:account.history, detail, context, illustrations, documents, references, sourceIds});
  }
  const profiles = Array.from(people.values()).sort((a,b) =>
    sortName(a.name).localeCompare(sortName(b.name),'en') || a.name.localeCompare(b.name,'en'));
  const yearLink = year => yearPath(year) + '#officeholders';
  function section(term, name) {
    const {label, year, dates, party, partyUrl, fragment, portrait:p, references, note} = term;
    const citation = p.rightsUrl === p.sourceUrl ? h(p.rights) : link(p.rightsUrl,p.rights);
    const research = references.map(r => '<li>' + link(r.url,r.label) + '</li>').join('');
    return '<section class="service-entry" id="' + h(fragment) + '" tabindex="-1" aria-labelledby="role-' + h(fragment) + '">'
      + '<div class="bio-intro"><img alt="' + h(p.alt) + '" src="' + h(new URL(p.src).pathname) + '" width="104" height="130">'
      + '<div><h2 id="role-' + h(fragment) + '">' + h(label) + '</h2>'
      + '<p>' + h(name) + ' · ' + h(dates) + '</p><p>' + (partyUrl ? link(new URL(partyUrl).pathname,party) : h(party))
      + (note ? ' · ' + h(note) : '') + '</p></div></div>'
      + '<p class="bio-account">' + h(term.history) + '</p>'
      + offices.evidence(term, h)
      + '<h3>Sources</h3><ul>' + research + '</ul>'
      + '<p class="portrait-byline">' + link(p.sourceUrl,'Portrait of ' + name) + ' · ' + h(p.credit) + ' · ' + citation
      + (p.collectionUrl ? ' · ' + link(p.collectionUrl,'Treasury collection entry') : '') + '</p>'
      + '<p>' + link(yearLink(year),'See who served in ' + year) + ' · ' + link('#' + fragment,'Link to this term', 'Link to this term as ' + label + ' in ' + year) + '</p></section>';
  }
  for (const p of profiles) {
    const {name,path,terms} = p;
    // In a same-year move the vice presidency or military post came first.
    const order = t => ['vicePresident','war','defense'].includes(t.office) ? 0 : 1;
    terms.sort((a,b) => a.year-b.year || order(a)-order(b));
    const summary = terms.map(t => t.label + ' (' + t.dates + ')').join(' · ');
    const photo = terms.map(t=>imageObject(t.portrait));
    const evidence = terms.flatMap(t=>t.illustrations.map(a=>({
      '@type':'ImageObject', contentUrl:origin+a.src, caption:a.caption, creditText:a.credit,
      acquireLicensePage:a.sourceUrl, isBasedOn:a.sourceUrl, copyrightNotice:a.rights
    })));
    const jumps = terms.length > 1 ? '<nav class="ranges" aria-label="Offices held">' + terms.map(t =>
      link('#'+t.fragment,t.label + ' · ' + t.year)).join(' ') + '</nav>' : '';
    const citations = [...new Set(terms.flatMap(t=>t.sourceIds))];
    const direct = [...new Set(terms.flatMap(t=>[
      ...t.references.map(r=>r.url), ...t.documents.map(r=>r.url), ...t.illustrations.map(a=>a.sourceUrl)
    ]))];
    page({path, title:name, section:'Federal officeholders', type:'ProfilePage', stylesheet,
      description:name + ' · ' + summary + '. History in office, supporting records and portrait credits.',
      mainEntity:{'@type':'Person','@id':origin+path+'#person',name,url:origin+path,
        jobTitle:[...new Set(terms.map(t=>t.label))],image:photo,subjectOf:[...new Set(terms.flatMap(t=>t.references.map(r=>r.url)))].map(url=>({'@type':'CreativeWork',url}))},
      image:[...photo,...evidence], citation:direct,
      body:'<p>' + link(bioIndex,'All officeholders') + ' · ' + link('/atlas/years/index.html','Browse years') + '</p>'
        + jumps + terms.map(t=>section(t,name)).join('\n') + '<h2>Service records</h2>' + refs(citations)
        + '<p>Dates cover the offices shown in the Atlas. Cabinet dates are calendar years. Portraits may show a person at another point in life.</p>'
        + '<p>' + link(bioIndex,'Browse other officeholders') + '</p>'});
  }
  const dataset = data('officeholders',profiles,'Federal officeholder biographies',
    'Actions in office by appointment, with dates, affiliations, sources and credited archival images. Join to each year by the profile path.');
  const groups = new Map();
  for (const person of profiles) {
    const letter = sortName(person.name)[0];
    if (!groups.has(letter)) groups.set(letter,[]);
    groups.get(letter).push(person);
  }
  page({path:bioIndex, title:'Federal officeholders', section:'Biographical directory', stylesheet,
    description:'Presidents, vice presidents, secretaries of State, Treasury, War and Defense, and attorneys general, listed by surname.',
    body:'<p>Browse ' + profiles.length + ' people by surname. Each biography covers selected actions as president, vice president, secretary of State, Treasury, War or Defense, or attorney general. Where available, primary sources and archival images accompany the accounts. Brief acting appointments are generally omitted.</p>'
      + '<p>' + link('/atlas/years/index.html','Browse by year') + ' · ' + link('/atlas/people/index.html','Candidate index') + ' · ' + link(dataset,'Biographies (JSON)') + '</p>'
      + '<nav class="jump-links" aria-label="Browse by surname" id="surname">' + [...groups.keys()].map(l=>link('#letter-'+l,l)).join(' ') + '</nav>'
      + [...groups].map(([l,list])=>'<h2 tabindex="-1" id="letter-'+l+'">'+l+'</h2><ul class="officeholder-index">'+list.map(p=>
        '<li>' + link(p.path,p.name) + '<br><span>' + p.terms.map(t=>h(t.label)+' · '+t.year).join(', ') + '</span></li>').join('')
        + '</ul><p>'+link('#surname','Back to surname index')+'</p>').join('')});
};
