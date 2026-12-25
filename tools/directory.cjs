'use strict';
module.exports = function({A,C,page,data,h,link,originalLink,paras,source,origin}) {
  const path = id => '/atlas/parties/'+id+'.html';
  const {renderFigure} = window.ATLAS_PROFILE_EVIDENCE;
  const records = new Map(C.profiles.map(p=>[p.id,p]));
  const sources = new Map(A.content.sources.map(s=>[s.id,s]));
  const byName = (a,b) => a.title.localeCompare(b.title,'en');
  const list = ps => '<ul>'+ps.sort(byName).map(p=>
    '<li>'+link(path(p.id),p.title)+' · '+h(p.dateLabel)+'</li>').join('')+'</ul>';
  const index = '/atlas/parties/index.html';
  function sectionMarkup(section) {
    const related = section.connection && records.get(section.connection.id);
    const context = related ? '<p><b>'+h(section.connection.kind)+'</b> · ' + link(path(related.id),related.title) + '</p>' : '';
    return '<section id="'+h(section.id)+'"><h2>'+h(section.heading)+'</h2>'+context+paras(section.paragraphs)+renderFigure(section.image)+'</section>';
  }
  const entries = [];
  for (const p of C.profiles) {
    const year = p.timelineYear, theme = C.sections.find(t=>t.id===p.sectionId);
    const states = (p.coverage?.stateCodes || []).map(code=>A.states.states[code]);
    const otherNames = p.aliases.filter(a=>a!==p.title);
    const sections = p.sections.map(({id,heading,paragraphs,image,connection})=>({id,heading,paragraphs,image,connection}));
    const overview = [p.summary,...(p.overviewParagraphs||[]).slice(1)];
    const notes = new Map((p.referenceNotes||[]).map(r=>[r.id,r]));
    const reading = [...new Set(p.sourceIds)].map(id=>{
      const record = sources.get(id), local = notes.get(id);
      return {id, note:local?.note||record.description, url:local?.url||record.url};
    });
    const file = path(p.id);
    const links = [
      link(index+'#'+theme.id,theme.title),
      year>=1789 && year<=2026 ? link('/atlas/years/'+year+'.html','National context in '+year) : '',
      ...states.map(s=>link('/atlas/states/'+s.abbr+'.html',s.name+' election history'))
    ];
    const related = p.relatedIds.map(id=>records.get(id));
    const about = [{'@type':'Thing',name:p.title,identifier:p.id},
      ...states.map(s=>({'@type':'Place',name:s.name,url:origin+'/atlas/states/'+s.abbr+'.html'}))];
    const body = [
      '<p class="detail">'+h(p.dateLabel)+' · '+h(p.scopeLabel)+'</p>',
      '<p>'+links.filter(Boolean).join(' · ')+'</p>',
      paras(overview),
      otherNames.length?'<p><b>Names and search terms</b> · '+h(otherNames.join(' · '))+'</p>':'',
      ...sections.map(sectionMarkup),
      related.length?'<h2>Related histories</h2><p>These profiles offer comparisons across organizations and elections.</p>'+list(related):'',
      '<h2 id="evidence">Sources and further reading</h2><ol>'+reading.map(r=>
        '<li>'+source(r.id)+(r.note?paras(r.note,r.id):'')+originalLink(r.id,r.url,'Open original · '+r.id)+'</li>').join('')+'</ol>',
      '<p>'+link('/#view=parties&party='+p.id,'View in the interactive directory')+'</p>'
    ].join('\n');
    const images = sections.filter(s=>s.image).map(({image})=>({
      '@type':'ImageObject', contentUrl:origin+image.src, caption:image.caption, creditText:image.credit,
      isBasedOn:origin+'/atlas/sources/'+image.sourceId+'.html'
    }));
    page({path:file,title:p.title,section:'Party history · '+theme.title,description:p.summary,type:'Article',body,about,
      image:images.length?images:undefined});
    entries.push({id:p.id,title:p.title,url:origin+file,theme:theme.title,scope:p.scopeLabel,period:p.dateLabel,
      searchTerms:otherNames,overview,sections:sections.map(s=>s.image?{...s,image:{...s.image,src:origin+s.image.src}}:s),sourceIds:p.sourceIds,
      relatedProfileIds:p.relatedIds,stateCodes:states.map(s=>s.abbr),timelineYear:year});
  }
  // Fixed ID ranges keep download URLs stable as the directory grows.
  for (let i=0;i<entries.length;i+=40) {
    data('parties-'+(i+1),entries.slice(i,i+40),'Party histories '+(i+1)+'–'+Math.min(i+40,entries.length),
      'Profiles, historical periods, related records and references by source ID, in directory order.');
  }
  const local = C.profiles.filter(p=>p.isLocalAddition);
  page({path:index,title:'Party directory',section:'American political history',
    description:'Histories, elections and sources for national, state, local and territorial organizations.',
    body:`<p>Browse ${C.profiles.length} profiles. Dates describe the period covered. A profile can follow several organizations that used a similar name.</p>
<nav aria-label="Directory themes"><ul><li>${link('#state-local','State and local additions')}</li>${C.sections.map(t=>'<li>'+link('#'+t.id,t.title)+'</li>').join('')}</ul></nav>
<h2 id="state-local">State and local additions</h2>
<p>${local.length} histories of state parties, city tickets, county coalitions and local political clubs. The profiles identify who chose candidates and how votes translated into office.</p>
${list(local)}
${C.sections.map(t=>'<h2 id="'+h(t.id)+'">'+h(t.title)+'</h2>'+list(t.profileIds.map(id=>records.get(id)))).join('\n')}`});
};
