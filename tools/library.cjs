'use strict';
module.exports = function({page,data,h,link,originalLink,paras,source,origin,sources,sourcePath,backlinks,catalog}) {
  const register = [];
  for (const [id,s] of sources) {
    const url = origin+sourcePath(id);
    const used = backlinks.get(id) || [];
    const date = s.publishedAt?.slice(0,10) || s.date || s.year;
    const details = [...new Set([s.citation,s.description].filter(Boolean))];
    const publication = [s.publisher,date].filter(Boolean).join(' · ');
    const body = [
      '<p class="detail">'+h([s.kind,publication].filter(Boolean).join(' · '))+'</p>',
      paras(details,id),
      '<p>'+originalLink(id,s.url,'Original publication · '+new URL(s.url).hostname)+'</p>',
      used.length ? '<h2>Where the Atlas uses this source</h2><ul>'+used.map(p=>'<li>'+link(p.file,p.title)+'</li>').join('')+'</ul>' : '',
      '<p>'+link('/atlas/sources/index.html','Browse all sources')+' · '+link('/atlas/guide/index.html','How to read the evidence')+'</p>'
    ].join('\n');
    page({path:sourcePath(id),title:s.title,section:'Source library · '+id,body,sourceId:id,
      description:s.description || s.title,citation:[s.url],
      mainEntity:{'@type':'CreativeWork',name:s.title,url:s.url,identifier:id}});
    register.push({id,title:s.title,kind:s.kind,publisher:s.publisher,date,description:s.description,
      citation:s.citation,original:s.url,url,usedBy:used.map(p=>origin+p.file)});
  }
  for (let i=0;i<register.length;i+=300) {
    data('sources-'+(i+1),register.slice(i,i+300),'Source records '+(i+1)+'–'+Math.min(i+300,register.length),
      'Bibliographic details, publisher links, record identifiers and links to citing pages.');
  }
  const batch = 10, count = Math.ceil(register.length/batch);
  const file = n=>'/atlas/sources/'+(n===1?'index':('page-'+n))+'.html';
  const pointer = n=>{
    const range = ((n-1)*batch+1)+'–'+Math.min(n*batch,register.length);
    const anchor = link(file(n),range,'Source records '+range);
    return n===1 ? anchor.replace('<a ', '<a aria-current="page" ') : anchor;
  };
  for (let n=1;n<=count;n++) {
    const start = (n-1)*batch;
    const current = register.slice(start,start+batch);
    const nextCount = Math.min(batch, register.length - n*batch);
    const next = nextCount === batch ? 'Next ten' : 'Next ' + nextCount;
    const controls = [
      n>1 ? link(file(n-1),'Previous ten','Previous ten source records, '+(start-batch+1)+' to '+start) : '',
      n>1 ? link(file(1)+'#ranges','All ranges','All ranges of source records') : '',
      n<count ? link(file(n+1),next,next+' source records, '+(start+batch+1)+' to '+(start+batch+nextCount)) : ''
    ].filter(Boolean).join(' · ');
    page({path:file(n),title:n===1?'Source library':'Source library · Page '+n,
      type:'CollectionPage',section:'Evidence and further reading',
      body:`<p>Records ${start+1}–${start+current.length} of ${register.length}. Source IDs also appear alongside the passages they support. Some original publications require a subscription.</p>
<nav aria-label="Source pages">${controls}</nav>
<ol start="${start+1}">${current.map(s=>'<li>'+source(s.id)+'<br>'+h(s.publisher || s.kind)+'</li>').join('')}</ol>
${n===1?'<h2 id="ranges">All source ranges</h2><nav aria-label="Source record ranges" class="ranges">'+Array.from({length:count},(_,i)=>pointer(i+1)).join(' ')+'</nav>':''}`});
  }
  const datasets = catalog.map(d=>({'@type':'Dataset',name:d.title,description:d.description,url:d.url,
    distribution:{'@type':'DataDownload',encodingFormat:'application/json',contentUrl:d.url}}));
  const manifest = '/atlas/data/catalog.json';
  const paths = catalog.map(d=>'<li>'+link(new URL(d.url).pathname,d.title)+'<br>'+h(d.description)+'</li>');
  data('catalog',catalog.slice(),'Data catalog','Index of the public JSON files.');
  page({path:'/atlas/data/index.html',section:'Research tools',title:'Public data',
    mainEntity:{'@type':'DataCatalog',name:'American Political History public data',dataset:datasets},
    body:`<p>Download the ${link(manifest,'catalog in JSON')} or use the individual files below. Join records by their identifiers. See the ${link('/atlas/guide/index.html','reading guide')} for historical qualifications. A reported election call can precede certification.</p>
<h2>JSON files</h2><ul>${paths.join('\n')}</ul>`});
  const collections = [
    ['years','Year-by-year timeline','Follow national developments from 1789 to 2026, including presidential allocations and midterms.'],
    ['years/evolution.html','Party evolution','Compare positions and coalitions across periods.'],
    ['states','States and the District of Columbia','Trace the electoral history of one jurisdiction.'],
    ['officeholders','Presidents, vice presidents and cabinet members','Read about their time in office and follow the historical sources.'],
    ['people','People','Find candidates and the elections in which they appeared.'],
    ['parties','Party directory','Explore organizations, local tickets and political movements by theme.'],
    ['events','Election updates','Read the dated accounts and check their sources.'],
    ['flags','Historical flags','Match changes in the flag to their historical setting.'],
    ['questions','Questions and answers','Browse the prepared answers and their evidence.'],
    ['guide','Reading guide','Review the methods, definitions and demographic tables.'],
    ['sources','Source library','Read bibliographic records and see which histories cite them.'],
    ['data','Public data','Download tables and source records in JSON.']
  ];
  page({path:'/atlas/index.html',section:'American Political History',title:'Atlas index',
    description:'A linked guide to political parties, elections, places, candidates, historical sources and public data.',
    body:`<p>Start with a year, a place or a political organization. Each reading page has a permanent address and works without JavaScript.</p>
<p>${link('/atlas/parties/index.html#state-local','Browse the state and local additions')}</p>
<h2>Collections</h2><ul>${collections.map(([p,label,note])=>'<li>'+link('/atlas/'+p+(p.endsWith('.html')?'':'/index.html'),label)+'<br>'+h(note)+'</li>').join('\n')}</ul>`});
};
