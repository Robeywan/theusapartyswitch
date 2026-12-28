'use strict';
// Only reviewed browser data modules belong on this list. Never copy raw objects into public files.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const labels = require('../source-labels.js');
const root = path.resolve(__dirname, '..');
const origin = 'https://americanpoliticalhistory.com';
const files = new Map(), catalog = [], pages = new Map(), backlinks = new Map();
global.window = {};
for (const name of ['data','updates-data','election-review','companion-data','profile-research','directory-additions',
                    'local-parties','profile-evidence','assets/elections/history','assets/elections/compare','assets/elections/midterm-data','assets/elections/general-data','assets/elections/congress','assets/elections/special-data','assets/elections/special','party-connections','evolution-images','flags','assets/officeholders/terms','assets/officeholders/history','officeholders','questions-data','updates-questions']) require('../'+name+'.js');
const { ATLAS_DATA:A, ATLAS_COMPANION:C, ATLAS_UPDATES:U, ATLAS_FLAGS:F, ATLAS_QUESTIONS:Q, ATLAS_EVOLUTION:G } = window;
const passages = new Map();
const sources = new Map(A.content.sources.map(s => {
  const title = labels.title(s.id, s.title);
  if (title !== s.title) assert(s.citation?.includes(title), 'Check title against citation '+s.id);
  const part = labels.passage(s.id,title);
  if (part) {
    assert(part.text && title.includes(part.text) && ['es','haw'].includes(part.lang), 'Check title language '+s.id);
    passages.set(s.id, part);
  }
  return [s.id, title === s.title ? s : {...s,title}];
}));
assert.equal(sources.size, A.content.sources.length, 'Duplicate source');
for (const s of U.senate.sources) assert(sources.has(s.id), s.id);
const h = s => String(s ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  .replaceAll('"','&quot;').replaceAll("'",'&#39;');
const slug = s => String(s).normalize('NFD').replace(/[\u0300-\u036f’'ʻ]/g,'').toLowerCase()
  .replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const json = x => JSON.stringify(x).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');
function sourceText(text,id) {
  const part = passages.get(id);
  if (!part) return h(text);
  return h(text).replaceAll(h(part.text), () => '<span lang="'+h(part.lang)+'">'+h(part.text)+'</span>');
}
function anchor(href, content, spokenName, lang) {
  const u = new URL(href, origin);
  assert(/^https?:$/.test(u.protocol) && !u.username && !u.password && !/^\/\//.test(href), href);
  const name = spokenName ? ' aria-label="'+h(spokenName)+'"' : '';
  const language = lang && lang !== 'en' ? ' lang="'+h(lang)+'"' : '';
  return `<a href="${h(href)}"${name}${language}>${content}</a>`;
}
function link(href, label, spokenName) {
  return anchor(href,h(label),spokenName);
}
function originalLink(id,href,label) {
  const title = sources.get(id).title;
  if (!passages.has(id)) return link(href,label,label+' · '+title);
  // An aria-label cannot mark a language change within an English link.
  return anchor(href,h(label)+'<span class="sr-only"> · '+sourceText(title,id)+'</span>');
}
const sourcePath = id => '/atlas/sources/'+id+'.html';
function source(id) {
  const s = sources.get(id);
  assert(s, 'Unknown source '+id);
  return anchor(sourcePath(id),h(id)+' · '+sourceText(s.title,id));
}
function refs(ids) {
  return ids?.length ? '<ul>'+[...new Set(ids)].map(id => '<li>'+source(id)+'</li>').join('')+'</ul>' : '';
}
function paras(text, sourceId) {
  return (Array.isArray(text) ? text : [text]).filter(Boolean).map(p => {
    assert(typeof p === 'string','Use only plain educational text');
    const content = sourceText(p,sourceId).replace(/\[([^\]]+)\]/g, (original, raw) => {
      const ids = raw.split(/[;,]/).map(x => x.trim());
      if (!ids.some(id => sources.has(id))) return original;
      return ids.map(id => sources.has(id) ? anchor(sourcePath(id),h('['+id+']'),'['+id+'] '+sources.get(id).title,labels.language(id)) : '['+id+']').join(' ');
    });
    return '<p>'+content+'</p>';
  }).join('\n');
}
function table(caption, headings, rows) {
  const cells = headings.map(title => '<th scope="col">'+h(title)+'</th>').join('');
  const body = rows.map(row => {
    assert.equal(row.length,headings.length,caption);
    return '<tr><th scope="row">'+row[0]+'</th>'+row.slice(1).map(cell => '<td>'+cell+'</td>').join('')+'</tr>';
  }).join('\n');
  return `<div class="scroll" role="group" aria-label="Scrollable table" tabindex="0"><table><caption>${h(caption)}</caption><thead><tr>${cells}</tr></thead><tbody>${body}</tbody></table></div>`;
}
function put(file, text) {
  assert(file==='/assets/app/biographies.json' || /^\/atlas\/[a-z0-9/_-]+\.(html|json)$|^\/(?:robots\.txt|sitemap\.xml|service-worker\.js)$/i.test(file),file);
  assert(!files.has(file),'Duplicate output '+file);
  files.set(file, text.replace(/\r\n/g,'\n').replace(/[ \t]+$/gm,'').trim()+'\n');
}
function data(key, records, title, description) {
  const file = '/atlas/data/'+key+'.json';
  put(file, json(records));
  catalog.push({title,description,url:origin+file});
  return file;
}
const nav = [['/atlas/index.html','All collections'],['/atlas/years/index.html','Timeline'],
  ['/atlas/states/index.html','States & D.C.'],['/atlas/parties/index.html','Party directory'],
  ['/atlas/sources/index.html','Sources'],['/atlas/guide/index.html','Guide'],['/atlas/data/index.html','Public data'],
  ['/#install-app','Install app'],['/offline.html','Offline reading']];
function page({path:file, title, section, body, description, type, about, mainEntity, image, citation = [], sourceId, stylesheet}) {
  assert(file && title && section && body, 'Incomplete '+file);
  const url = origin+file;
  const ids = [...new Set([...body.matchAll(/href="\/atlas\/sources\/([\w-]+)\.html"/g)].map(m=>m[1]).filter(id=>sources.has(id)))];
  if (!file.startsWith('/atlas/sources/')) for (const id of ids) {
    if (!backlinks.has(id)) backlinks.set(id, []);
    backlinks.get(id).push({file,title});
  }
  const citations = file.startsWith('/atlas/sources/') ? citation
    : [...new Set([...ids.map(id=>origin+sourcePath(id)), ...citation])];
  const ld = {'@context':'https://schema.org','@type':type || (file.endsWith('index.html')?'CollectionPage':'WebPage'),
    '@id':url, url, name:title, inLanguage:'en', description, about, mainEntity, image,
    isPartOf:{'@type':'WebSite','@id':origin+'/#site',url:origin+'/',name:'American Political History'},
    citation:citations.length ? citations : undefined};
  pages.set(file,{title,ids});
  put(file,`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${h(title)}${section.startsWith('Source library · ') ? ' · '+h(section) : ''} · American Political History</title>
${description?'<meta name="description" content="'+h(description)+'">':''}
<link rel="canonical" href="${h(url)}">
<meta name="theme-color" content="#172f40">
<link rel="manifest" href="/app.webmanifest">
<link rel="apple-touch-icon" href="/assets/app/atlas-180.png">
<link rel="stylesheet" href="/reading.css?v=4">
${stylesheet ? [stylesheet].flat().map(url=>'<link rel="stylesheet" href="'+h(url)+'">\n').join('') : ''}<link rel="icon" href="/flags/us-50.svg">
<link rel="sitemap" type="application/xml" href="/sitemap.xml">
<script type="application/ld+json">${json(ld)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div><a class="brand" href="/">American Political History</a>
<nav aria-label="Atlas collections">${nav.map(([target,label])=>link(target,label)).join(' ')}</nav></div></header>
<main id="main" tabindex="-1"><article>
<p class="kicker">${h(section)}</p>
<h1>${sourceText(title,sourceId)}</h1>
${body}
</article></main>
<footer><p>${anchor(url,'Permanent link to '+sourceText(title,sourceId))}</p><p>${link('/atlas/index.html','Browse the full Atlas')} · ${link('/','Interactive atlas')} · ${link('/offline.html','Offline reading')} · ${link('/sitemap.xml','XML sitemap')}</p></footer>
</body></html>`);
}
const api = {A,C,U,F,Q,G,page,data,h,link,originalLink,paras,refs,table,source,slug,origin};
require('./directory.cjs')(api);
require('./maps.cjs')(api);
require('./studies.cjs')(api);
require('./library.cjs')({...api,sources,backlinks,sourcePath,catalog});
put('/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
  ['/', ...Array.from(pages.keys()).sort()].map(file=>'  <url><loc>'+h(origin+file)+'</loc></url>').join('\n')+'\n</urlset>');
put('/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml');
// One compressed transfer instead of a separate installation request per person.
// Start with the same approved public pages. Keep the sources, credits, figure
// descriptions and term anchors, without requiring a single photograph to load.
const offlineProfiles = {};
for (const {path: address} of JSON.parse(files.get('/atlas/data/officeholders.json'))) {
  assert(/^\/atlas\/officeholders\/[a-z0-9-]+\.html$/.test(address));
  offlineProfiles[address] = files.get(address)
    .replace('<article>', '<article><p><strong>Offline edition</strong> · Reconnect for photographs and original documents.</p>')
    .replace(/<img alt="[^"]*" src="\/assets\/officeholders\/[^"]+"[^>]*>/g, '')
    .replace(/<img src="\/assets\/office-evidence\/[^"]+"[^>]* alt="([^"]+)">/g, '<p>$1</p>');
  assert(!offlineProfiles[address].includes('<img '), 'Unaccounted offline image '+address);
}
put('/assets/app/biographies.json',JSON.stringify(offlineProfiles));
function generateWorker() {
  const normalized = file => fs.readFileSync(path.join(root,file),'utf8').replace(/\r\n/g,'\n');
  const home = normalized('index.html');
  const template = normalized('tools/worker-template.js');
  const manifest = JSON.parse(normalized('app.webmanifest'));
  const paths = new Set(['/', '/offline.html', '/offline.js', '/reading.css', '/reading.css?v=3', '/app.webmanifest',
    '/reading.css?v=4', '/assets/app/biographies.json', '/atlas/index.html',
    ...manifest.shortcuts.map(s => s.url), ...manifest.icons.map(icon => icon.src)]);
  for (const [,file] of home.matchAll(/<(?:link|script)\b[^>]*?(?:href|src)="\/?([\w./-]+\.(?:js|css|svg|png)(?:\?v=[\w.-]+)?)"/gi))
    paths.add('/'+file);
  for (const font of fs.readdirSync(path.join(root,'fonts')).filter(f=>/\.(?:woff2|ttf)$/.test(f)).sort())
    paths.add('/fonts/'+font);
  const hash = require('node:crypto').createHash('sha256').update(template);
  for (const key of paths) {
    const file = key === '/' ? 'index.html' : key.split('?')[0];
    const content = files.get(file) ?? (/\.(?:html|css|js|webmanifest|svg)$/.test(file) ? normalized(file) : fs.readFileSync(path.join(root,file)));
    hash.update(key).update(content);
  }
  return template.replace('__RELEASE__',hash.digest('hex').slice(0,16)).replace('__FILES__',JSON.stringify([...paths],null,2));
}
put('/service-worker.js',generateWorker());
function build(check) {
  const stale = [];
  for (const [file, content] of files) {
    const dest = path.join(root,file);
    if (fs.existsSync(dest) && fs.readFileSync(dest,'utf8').replace(/\r\n/g,'\n')===content) continue;
    if (check) stale.push(file);
    else {
      fs.mkdirSync(path.dirname(dest),{recursive:true});
      fs.writeFileSync(dest,content);
    }
  }
  assert(!stale.length, 'Run node tools/build.cjs to refresh '+stale.length+' files including '+stale.slice(0,4));
  console.log(check?'Verified':'Generated',pages.size,'HTML pages,',catalog.length,'datasets,',sources.size,'sources,',C.profiles.length,'profiles.');
}
if (require.main===module) build(process.argv.includes('--check'));
module.exports = {...api,root,files,pages,build,sources,catalog,backlinks};
