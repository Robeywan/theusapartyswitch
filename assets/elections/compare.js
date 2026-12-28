// Shared by the interactive map, the static year pages and the downloadable data.
(() => {
  'use strict';
  const {elections:{elections,parties},states:{states}} = window.ATLAS_DATA;
  const codes = Object.keys(states).sort((a,b) => states[a].name.localeCompare(states[b].name,'en'));
  const categories = {
    changed: ['Leading group changed','#b47d31'],
    divided: ['Same group, vote distribution changed','#459492'],
    weight: ['Same group, elector count changed','#7f89bc'],
    same: ['Same group and distribution','#bdcdcd'],
    tie: ['Tie in either election','#a77fa0'],
    gained: ['Recorded only in selected election','#91b666'],
    lost: ['Recorded only in baseline','#d49d87'],
    none: ['No allocation in either election','#e8eae5'],
    first: ['First election in the series','#91b666']
  };
  function previous(e) {
    return elections.findLast(item => item.year < e.year);
  }
  const party = row => row ? parties[row.party].name : 'No recorded allocation';
  const number = row => row?.electoralVotes ?? null;
  function votes(row) {
    return row?.allocations.map(a => a.candidate + ' ' + a.votes).join(', ') || 'No recorded allocation';
  }
  // A change of nominee alone is not a change in how votes divided.
  // Keep multiple choices within one party visible and account for votes not counted.
  function pattern(e, row) {
    const n = row.electoralVotes;
    const groups = row.allocations.map(a => a.party + ':' + (a.votes/n)).sort();
    return (e.year < 1804 ? 'paired' : 'single') + ' ' + groups.join(' ');
  }
  function classify(base, current, id) {
    const a = base?.states[id], b = current.states[id];
    if (!base) return b ? 'first' : 'none';
    if (!a) return b ? 'gained' : 'none';
    if (!b) return 'lost';
    if (a.party === 'TIE' || b.party === 'TIE') return 'tie';
    if (a.party !== b.party) return 'changed';
    if (pattern(base,a) !== pattern(current,b)) return 'divided';
    if (number(a) !== number(b)) return 'weight';
    return 'same';
  }
  function describe(base,current,id) {
    const kind = classify(base,current,id);
    const a = base?.states[id], b = current.states[id];
    if (!base) return b ? 'First recorded election' : 'No recorded allocation';
    if (kind === 'gained') {
      const earlier = elections.some(e=>e.year < current.year && e.states[id]);
      return 'No comparable allocation. ' + (earlier ? 'Recorded in ' + current.year + ' only in this pair' : 'First recorded in ' + current.year);
    }
    if (kind === 'lost') return 'No comparable allocation. Recorded in ' + base.year + ' only in this pair';
    if (kind === 'none') return 'No comparable allocation';
    if (kind === 'tie') return 'No single leading group in ' + (a.party === b.party ? 'either election' : a.party === 'TIE' ? base.year : current.year);
    if (kind === 'changed') return 'Changed leading group';
    if (kind === 'divided') return 'Unchanged leading group. ' + ((base.year < 1804) !== (current.year < 1804)
      ? 'Electoral rules changed' : 'Different division of votes');
    return kind === 'weight' ? 'Unchanged leading group. Elector count changed' : 'Unchanged leading group and distribution';
  }
  function compare(base,current) {
    const sets = Object.fromEntries(Object.keys(categories).map(k=>[k,[]]));
    const counts = [];
    for (const id of codes) {
      sets[classify(base,current,id)].push(id);
      const a = base?.states[id], b = current.states[id];
      if (a && b && number(a) !== number(b)) counts.push(id);
    }
    const comparable = sets.changed.length + sets.same.length + sets.weight.length + sets.divided.length;
    const caveats = [];
    if (base && (base.year < 1804) !== (current.year < 1804))
      caveats.push('This comparison crosses the Twelfth Amendment. Early electors made two undifferentiated choices. From 1804 only presidential votes appear here.');
    if (base && Math.min(base.year,current.year) < 1796)
      caveats.push('The first two maps follow Washington’s nonpartisan affiliation even where a second choice matched his state total. A later party label does not on its own show a shift in voters’ views.');
    if (base && [base.year,current.year].includes(1824))
      caveats.push('The 1824 colors distinguish four factions in one political family. A new label can reflect a reorganization of parties.');
    const transitions = new Map();
    for (const id of sets.changed) {
      const from = base.states[id].party, to = current.states[id].party;
      const key = from + '-' + to;
      if (!transitions.has(key)) transitions.set(key,{from,to,states:[]});
      transitions.get(key).states.push(id);
    }
    return {directions:[...transitions.values()],baseline:base?.year ?? null,selected:current.year,comparable,groups:sets,electorCountChanges:counts,caveats};
  }
  function houseAt(year) {
    return Object.values(window.ATLAS_DATA.content.house).findLast(r => r.year <= year);
  }
  function houseText(entry, h) {
    const rows = entry.groups.map(([name,count],i) => {
      const change = entry.changes[i];
      const delta = change === null ? '' : change === 0 ? ' (unchanged)' :
        ' (' + (change > 0 ? 'up ' : 'down ') + Math.abs(change) + ')';
      return '<li>' + h(name) + ' · <strong>' + count + '</strong>' + delta + '</li>';
    });
    return '<div class="house-return"><p>Congress ' + entry.congress + ' · ' + entry.seats + ' House seats. ' +
      (entry.previous ? 'Changes are measured from <a href="/atlas/years/'+entry.previous+'.html#house">'+entry.previous+
      '</a> where the House uses the same label.' : 'This was the first House election.') +
      '</p><ul>' + rows.join('') + '</ul>' + entry.notes.map(note=>'<p>'+h(note)+'</p>').join('') +
      '<p>Voting in a cycle could extend across calendar years. Figures reflect initial results, before later vacancies, special elections and party switches. ' +
      '<a href="/atlas/sources/H15.html">House Historian’s party divisions</a></p></div>';
  }
  function figures(images,h) {
    return '<div class="election-plates">' + images.map(p =>
      '<figure><a href="'+h(p.src)+'"><img width="'+p.width+'" height="'+p.height+'" loading="lazy" decoding="async" src="'+h(p.src)+'" alt="'+h(p.alt)+'"><span class="sr-only"> · Open full image</span></a>'+
      '<figcaption><strong>'+h(p.caption)+'</strong><br>'+h(p.credit)+' · '+h(p.rights)+
      ' <a href="'+h(p.sourceUrl)+'">Original record<span class="sr-only"> for '+h(p.caption)+'</span></a></figcaption></figure>'
    ).join('') + '</div>';
  }
  function documents(e,id,h) {
    const links = e.states[id]?.certificates;
    if (!links) return '';
    const context = '<span class="sr-only"> · '+h(states[id].name)+' '+e.year+'</span>';
    return '<span class="elector-docs"><a href="'+h(links.ascertainment)+'">Elector appointments (PDF)'+context+'</a> · '+
      '<a href="'+h(links.vote)+'">Certificate of vote (PDF)'+context+'</a></span>';
  }
  function directions(report,h) {
    return report.directions.map(({from,to,states:ids}) =>
      '<p><strong>'+h(parties[from].name)+' → '+h(parties[to].name)+' ('+ids.length+')</strong> · '+
      ids.map(id=>h(states[id].name)).join(', ')+'.</p>').join('');
  }
  function changesText(report,h) {
    const rows = Object.entries(report.groups).filter(([,ids]) => ids.length).map(([key,ids]) =>
      '<li><strong>'+h(categories[key][0])+' ('+ids.length+')</strong> · '+ids.map(id=>h(states[id].name)).join(', ')+'</li>');
    const counts = report.electorCountChanges;
    return '<ul class="change-list">'+rows.join('')+'</ul>' + (counts.length ?
      '<p><strong>The number of electors listed changed in '+counts.length+'</strong> · '+counts.map(id=>h(states[id].name)).join(', ')+'. This includes places where the leader or distribution also changed.</p>' : '') +
      report.caveats.map(note=>'<p>'+h(note)+'</p>').join('');
  }

  window.ATLAS_COMPARISON = {directions, houseAt, houseText, figures, documents, changesText, compare, previous, classify, describe, party, votes, categories};
})();
