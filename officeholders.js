/* Annual officeholders for the interactive timeline and the year guide. */
(() => {
  'use strict';

  const sources = [
    {
      id: 'OFFICE_PRESIDENTS',
      title: 'U.S. presidents in the census records',
      publisher: 'National Archives',
      kind: 'Official historical record',
      url: 'https://www.archives.gov/research/census/presidents',
      description: 'Lists the presidents and their terms in office, including successions outside regular inaugurations.'
    },
    {
      id: 'OFFICE_VICE_PRESIDENTS',
      title: 'Vice Presidents of the United States',
      publisher: 'United States Senate Historical Office',
      kind: 'Official historical record',
      url: 'https://www.senate.gov/about/officers-staff/vice-presidents.htm',
      description: 'Lists vice presidents, their years of service, and vacancies caused by succession, death or resignation.'
    },
    {
      id: 'OFFICE_PRESIDENT_PARTIES',
      title: 'Presidents, terms and party affiliations',
      publisher: 'Wikipedia contributors',
      kind: 'Reference table',
      url: 'https://en.wikipedia.org/wiki/List_of_presidents_of_the_United_States',
      description: 'A term-by-term chronology. The party columns and notes record changes of affiliation, tickets and successions.'
    },
    {
      id: 'OFFICE_STATE',
      title: 'Secretaries of State',
      publisher: 'Office of the Historian, U.S. Department of State',
      kind: 'Official historical record',
      url: 'https://history.state.gov/departmenthistory/people/principalofficers/secretary',
      description: 'Chronological register of principal secretaries with individual records of appointment, entry on duty and departure.'
    },
    {
      id: 'OFFICE_JAY',
      title: 'John Jay and the transition to the State Department',
      publisher: 'Office of the Historian, U.S. Department of State',
      kind: 'Official historical record',
      url: 'https://history.state.gov/departmenthistory/people/jay-john',
      description: 'Describes Jay’s interim supervision of foreign affairs before Jefferson entered office on March 22, 1790.'
    },
    {
      id: 'OFFICE_TREASURY',
      title: 'Prior Secretaries of the Treasury',
      publisher: 'U.S. Department of the Treasury',
      kind: 'Official historical record',
      url: 'https://home.treasury.gov/about/history/prior-secretaries/',
      description: 'Dates of service, biographies, portraits and collection notes, beginning with Alexander Hamilton.'
    },
    {
      id: 'OFFICE_WAR',
      title: 'Secretaries of War and Secretaries of the Army',
      publisher: 'U.S. Army Center of Military History',
      kind: 'Biographical register',
      url: 'https://history.army.mil/Publications/Publications-Catalog/Secretaries-of-War-and-Secretaries-of-the-Army/',
      description: 'William Gardner Bell’s biographical register and portrait collection covers the War Department and the subsequent Army office.'
    },
    {
      id: 'OFFICE_DEFENSE',
      title: 'Secretaries of Defense',
      publisher: 'Office of the Secretary of Defense, Historical Office',
      kind: 'Official historical record',
      url: 'https://history.defense.gov/DOD-DOW-History/Secretaries-of-Defense/',
      description: 'Tenures and biographies of the secretaries beginning with James Forrestal in September 1947.'
    },
    {
      id: 'OFFICE_REORGANIZATION',
      title: 'Records of the Office of the Secretary of War',
      publisher: 'National Archives',
      kind: 'Federal records guide',
      url: 'https://www.archives.gov/research/guide-fed-records/groups/107.html',
      description: 'Explains the War Department’s functions and the transfer of responsibilities under the National Security Act of 1947.'
    },
    {
      id: 'OFFICE_AG',
      title: 'Attorneys General of the United States',
      publisher: 'U.S. Department of Justice',
      kind: 'Official historical record',
      url: 'https://www.justice.gov/ag/historical-bios',
      description: 'Service years and biographies for the office created by the Judiciary Act of 1789.'
    },
    {
      id: 'OFFICE_CABINET',
      title: 'The Cabinet',
      publisher: 'The White House',
      kind: 'Official roster',
      url: 'https://www.whitehouse.gov/administration/cabinet/',
      description: 'Profiles of the cabinet in the second Trump administration. The roster changes as appointments change.'
    },
    {
      id: 'OFFICE_WAR_TITLE',
      title: 'Restoring the United States Department of War',
      publisher: 'The White House',
      kind: 'Executive order',
      url: 'https://www.whitehouse.gov/presidential-actions/2025/09/restoring-the-united-states-department-of-war/',
      description: 'The September 5, 2025 order authorizes Secretary of War as a secondary title for the Secretary of Defense.'
    },
    {
      id: 'OFFICE_BLANCHE',
      title: 'Todd Blanche, 88th attorney general',
      publisher: 'U.S. Department of Justice',
      kind: 'Official biography',
      url: 'https://www.justice.gov/ag/staff-profile/meet-attorney-general',
      description: 'Records Blanche’s acting service and his swearing-in as attorney general on August 10, 2026.'
    },
    {
      id: 'OFFICE_BONDI',
      title: 'Trump fires Pam Bondi as US attorney general',
      publisher: 'Reuters via Investing.com',
      kind: 'Contemporary reporting',
      url: 'https://www.investing.com/news/economy-news/trump-fires-pam-bondi-as-us-attorney-general-white-house-official-says-4596138',
      description: 'Reports the April 2026 transition from Pam Bondi to Acting Attorney General Todd Blanche.'
    },
    {
      id: 'OFFICE_FIRST_PARTIES',
      title: 'Formation of Political Parties',
      publisher: 'Library of Congress',
      kind: 'Historical exhibition',
      url: 'https://www.loc.gov/exhibits/creating-the-united-states/formation-of-political-parties.html',
      description: 'Documents the formation of the Federalist and Jeffersonian Republican camps during Washington’s administration.'
    },
    {
      id: 'OFFICE_ADAMS',
      title: '1828 Presidential Election of Andrew Jackson',
      publisher: 'Library of Congress',
      kind: 'Newspaper research guide',
      url: 'https://guides.loc.gov/chronicling-america-1828-presidential-election',
      description: 'Explains the split between Jackson’s Democrats and the National Republicans led by John Quincy Adams.'
    },
    {
      id: 'OFFICE_TYLER',
      title: 'John Tyler and the Whig break',
      publisher: 'Miller Center, University of Virginia',
      kind: 'Presidential history',
      url: 'https://millercenter.org/president/tyler/domestic-affairs',
      description: 'Traces the vetoes, cabinet resignations and expulsion of Tyler from the Whig Party in 1841.'
    },
    {
      id: 'OFFICE_HOLT',
      title: 'Joseph Holt, secretary of war in 1861',
      publisher: 'Miller Center, University of Virginia',
      kind: 'Cabinet biography',
      url: 'https://millercenter.org/president/buchanan/essays/holt-1861-secretary-of-war',
      description: 'Documents Holt’s Democratic affiliation during his service in Buchanan’s cabinet.'
    },
    {
      id: 'OFFICE_DILLON',
      title: 'C. Douglas Dillon oral history',
      publisher: 'John F. Kennedy Presidential Library and Museum',
      kind: 'Oral history',
      url: 'https://static.jfklibrary.org/vs5k2522rt2114e7lp8b2cnyrhn2j487.pdf?odc=20231115182055-0500',
      description: 'Dillon discusses serving as a Republican secretary of the treasury under President Kennedy.'
    },
    {
      id: 'OFFICE_RICHARDSON',
      title: 'William A. Richardson, secretary of the treasury',
      publisher: 'Miller Center, University of Virginia',
      kind: 'Cabinet biography',
      url: 'https://millercenter.org/president/grant/essays/richardson-1873-secretary-of-the-treasury',
      description: 'Traces Richardson’s path from the Whigs to the Republicans and into Grant’s Treasury Department.'
    }
  ];
  const registered = new Set(window.ATLAS_DATA.content.sources.map(source => source.id));
  for (const source of sources) {
    if (registered.has(source.id)) throw new Error('Duplicate officeholder source ' + source.id);
    window.ATLAS_DATA.content.sources.push(source);
  }

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const terms = window.ATLAS_EXECUTIVE_TERMS;
  const cabinetLabels = {
    state: 'Secretary of State',
    treasury: 'Secretary of the Treasury',
    war: 'Secretary of War',
    defense: 'Secretary of Defense',
    justice: 'Attorney general'
  };

  // Permanent person IDs survive changes to spelling, portrait and party.
  // A second appointment gets a distinct fragment, even for the same office.
  const profiles = new Map();
  const appointments = new WeakMap();
  const rosterSource = {
    president: 'OFFICE_PRESIDENTS', vicePresident: 'OFFICE_VICE_PRESIDENTS',
    state: 'OFFICE_STATE', treasury: 'OFFICE_TREASURY', war: 'OFFICE_WAR',
    defense: 'OFFICE_DEFENSE', justice: 'OFFICE_AG'
  };
  const formatDate = month => typeof month === 'number' ? String(month)
    : month ? months[Number(month.slice(5)) - 1] + ' ' + month.slice(0, 4) : 'present';
  for (const [office, series] of Object.entries(terms)) {
    series.forEach((record, index) => {
      if (!record.name) return;
      const id = record.personId;
      const year = parseInt(record.from, 10);
      const fragment = (office === 'vicePresident' ? 'vice-president' : office) + '-' + year;
      const path = '/atlas/officeholders/' + id + '.html#' + fragment;
      const account = window.ATLAS_EXECUTIVE_HISTORY?.[id + '#' + fragment];
      const end = typeof record.from === 'number' ? record.to : series[index + 1]?.from;
      const dates = end === record.from ? formatDate(end) : formatDate(record.from) + ' – ' + formatDate(end);
      const label = cabinetLabels[office] || (office === 'president' ? 'President' : 'Vice president');
      const entry = {office, label, dates, year, fragment, path, record,
        sourceId: rosterSource[office], account};
      appointments.set(record, entry);
      profiles.set(path, entry);
    });
  }

  // A change of party during a term does not create another term in office.
  function affiliation(record, year) {
    if (record.name === 'John Tyler' && record.from === '1841-04' && year === 1841) {
      return 'Whig, then unaffiliated';
    }
    if (record.name === 'John Quincy Adams' && record.from === '1825-03' && year === 1825) {
      return 'Democratic-Republican';
    }
    return record.party;
  }

  function person(record, year) {
    const entry = {
      name: record.name,
      profilePath: appointments.get(record).path,
      party: affiliation(record, year),
      portrait: '/assets/officeholders/' + record.portrait,
      biographyUrl: 'https://en.wikipedia.org/wiki/' + encodeURI(record.biography)
    };
    if (record.department) entry.departmentUrl = 'https://history.state.gov/departmenthistory/people/' + record.department;
    return entry;
  }

  function elected(year, records) {
    const previous = records.findLast(term => term.from < year + '-01');
    const changes = records.filter(term => term.from.startsWith(year + '-'));
    const serving = previous ? [previous, ...changes] : changes;
    return serving.map(record => ({
      ...(record.name ? person(record, year) : {name: null}),
      from: record === previous ? null : record.from
    }));
  }

  function cabinetOffice(year, office) {
    const members = terms[office]
      .filter(term => term.from <= year && (term.to === null || term.to >= year))
      .map(term => {
        const member = {...person(term, year), startYear: term.from, endYear: term.to};
        if (term.service) member.service = term.service;
        if (term.transition && year === 2026) member.transition = term.transition;
        return member;
      });
    return {office, label: cabinetLabels[office], members};
  }

  function forYear(value) {
    const year = Number(value);
    const cabinet = [cabinetOffice(year, 'state'), cabinetOffice(year, 'treasury')];
    const sourceIds = ['OFFICE_PRESIDENTS', 'OFFICE_VICE_PRESIDENTS', 'OFFICE_PRESIDENT_PARTIES',
      'OFFICE_STATE', 'OFFICE_TREASURY', 'OFFICE_AG'];
    if (year <= 1947) {
      cabinet.push(cabinetOffice(year, 'war'));
      sourceIds.push('OFFICE_WAR');
    }
    if (year >= 1947) {
      cabinet.push(cabinetOffice(year, 'defense'));
      sourceIds.push('OFFICE_DEFENSE');
    }
    cabinet.push(cabinetOffice(year, 'justice'));
    const notes = [];
    if (year <= 1790) {
      sourceIds.push('OFFICE_JAY');
      notes.push('John Jay oversaw foreign affairs until Thomas Jefferson began work as the first secretary of state on March 22, 1790.');
    }
    if (year <= 1797) {
      sourceIds.push('OFFICE_FIRST_PARTIES');
      notes.push('Early party labels describe the camps that formed around Hamilton and Jefferson during Washington’s presidency.');
    }
    if (year >= 1825 && year <= 1832) {
      sourceIds.push('OFFICE_ADAMS');
      notes.push('The Democratic-Republican coalition split in the 1820s. The Senate lists John C. Calhoun as a National Republican for both vice-presidential terms, including his years with Andrew Jackson.');
    }
    if (year >= 1841 && year <= 1845) {
      sourceIds.push('OFFICE_TYLER');
      notes.push('John Tyler won the vice presidency on the Whig ticket. The Whigs expelled him in September 1841, five months after he became president.');
    }
    if (year === 1861) sourceIds.push('OFFICE_HOLT');
    if (year >= 1864 && year <= 1869) {
      notes.push('Republican Abraham Lincoln and Democrat Andrew Johnson ran together on the National Union ticket in 1864.');
    }
    if (year === 1873 || year === 1874) sourceIds.push('OFFICE_RICHARDSON');
    if (year === 1947) {
      sourceIds.push('OFFICE_REORGANIZATION');
      notes.push('In September, the War Department became the Department of the Army. James Forrestal took up the new cabinet post of secretary of defense, overseeing the military departments.');
    }
    if (year >= 1961 && year <= 1965) sourceIds.push('OFFICE_DILLON');
    if (year >= 2025) {
      sourceIds.push('OFFICE_CABINET', 'OFFICE_WAR_TITLE');
      notes.push('Since September 2025 the secretary of defense has also been authorized to use the title Secretary of War.');
    }
    if (year === 2026) {
      sourceIds.push('OFFICE_BONDI', 'OFFICE_BLANCHE');
      notes.push('Todd Blanche served as acting attorney general after Pam Bondi left in April. He was sworn in as attorney general on August 10.');
    }
    return {
      president: elected(year, terms.president),
      vicePresident: elected(year, terms.vicePresident),
      cabinet, notes, sourceIds
    };
  }

  function termLabel(member, multiple) {
    if (member.transition) return member.transition;
    if (member.service) return member.service;
    if (!multiple) return '';
    if (member.from) return 'From ' + months[Number(member.from.slice(5)) - 1];
    if (!member.startYear) return '';
    if (member.startYear === member.endYear) return String(member.startYear);
    return member.startYear + '–' + (member.endYear ?? 'present');
  }

  function render(year, escape, reading = false) {
    const {president, vicePresident, cabinet} = forYear(year);
    function office(key, label, members) {
      const rows = members.map(member => {
        const when = termLabel(member, members.length > 1);
        const portrait = member.portrait ? '<img width="44" height="54" aria-hidden="true" alt="' +
          (reading ? escape('Portrait of ' + member.name) : '') + '" src="' + escape(member.portrait) + '">' : '';
        const party = member.party ? '<span class="officer-party">' + escape(member.party) + '</span>' : '';
        const date = when ? '<small>' + escape(when) + '</small>' : '';
        const content = portrait + '<span><span class="officer-name">' + escape(member.name ?? 'Vacant')
          + '</span>' + party + date + '</span>';
        if (!member.name) return '<li>' + content + '</li>';
        const purpose = '<span class="sr-only"> · ' + escape(label) + ' · Biography and sources</span>';
        return '<li><a class="officer-link" href="' + escape(member.profilePath)
          + (reading ? '">' : '" aria-haspopup="dialog">') + content + purpose + '</a></li>';
      }).join('');
      return '<div class="office-' + key + '"><dt>' + label + '</dt><dd><ul role="list">'
        + rows + '</ul></dd></div>';
    }
    return office('president', 'President', president)
      + office('vice-president', 'Vice president', vicePresident)
      + cabinet.map(group => office(group.office, group.label, group.members)).join('');
  }

  // Keep the quick view and the script-free reading edition on the same text and credits.
  function evidence({detail, context, illustrations = [], documents = []}, escape) {
    if (!detail) return '';
    const visual = illustrations.map(art =>
      '<figure class="office-evidence"><img src="' + escape(art.src) + '" width="' + art.width + '" height="' + art.height
      + '" alt="' + escape(art.alt) + '"><figcaption>' + escape(art.caption)
      + '<span class="evidence-credit">' + escape(art.credit) + ' · ' + escape(art.rights) + '</span>'
      + '<a href="' + escape(art.sourceUrl) + '">View original<span class="sr-only"> · ' + escape(art.caption) + '</span></a>'
      + '</figcaption></figure>').join('');
    const sources = documents.length ? '<h3>Primary sources</h3><ul class="bio-documents">'
      + documents.map(d => '<li><a href="' + escape(d.url) + '">' + escape(d.label) + '</a></li>').join('') + '</ul>' : '';
    return '<p class="bio-detail">' + escape(detail) + '</p>'
      + (context ? '<p class="bio-context">' + escape(context) + '</p>' : '') + visual + sources;
  }

  window.ATLAS_OFFICEHOLDERS = Object.freeze({forYear, render, profiles, person, evidence});
})();
