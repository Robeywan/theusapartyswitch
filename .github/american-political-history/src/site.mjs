import {compareElections, fetchRecord, presidentialElection, searchRecords, senateSnapshot} from './research.mjs';

const atlas = 'https://americanpoliticalhistory.org';
const repository = 'https://github.com/Robeywan/theusapartyswitch';
const publisher = 'American Political History';
const menu = [
  ['/', 'Overview'], ['/install.html', 'Install'], ['/examples.html', 'Examples'], ['/support.html', 'Support']
];

export const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[char]);

function link(url, label, attributes = '') {
  return `<a href="${escapeHtml(url)}"${attributes}>${escapeHtml(label)}</a>`;
}

function layout({title, path, description, body, siteOrigin, schemaType = 'WebPage'}) {
  const data = {
    '@context':'https://schema.org', '@type':schemaType, name:title, url:siteOrigin + path, description,
    ...(schemaType === 'SoftwareApplication' ? {applicationCategory:'EducationalApplication', operatingSystem:'Web and desktop'} : {})
  };
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} · American Political History</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${escapeHtml(siteOrigin + path)}">
  <link rel="icon" href="/assets/atlas-compass.png">
  <link rel="stylesheet" href="/site.css">
  <script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
</head>
<body>
  <a class="skip" href="#main">Skip to main content</a>
  <header>
    <div class="header-inner">
      <a class="brand" href="/"><img src="/assets/atlas-compass.png" width="44" height="44" alt="">American Political History</a>
      <nav aria-label="Main navigation">
        ${menu.map(([href,label]) => link(href,label,href === path ? ' aria-current="page"' : '')).join('\n        ')}
      </nav>
    </div>
  </header>
  <main id="main" tabindex="-1">${body}</main>
  <footer><div class="footer-inner">
    <nav aria-label="Website and policies">
      ${link(atlas + '/atlas/index.html','American Political History Atlas')}
      ${link('/privacy.html','Privacy')}
      ${link('/terms.html','Terms of use')}
      ${link('/support.html','Get help')}
    </nav>
    <p>${publisher} · A public history reference for ChatGPT and Codex.</p>
  </div></footer>
</body>
</html>
`;
}

function citationList(sources, count) {
  return ' <ul>' + sources.slice(0,count).map(({url,title}) => '<li>' + link(url,title) + '</li>').join('') + '</ul>';
}

function electoralTable(allocations, label) {
  return `<table>
    <caption>${escapeHtml(label)}</caption>
    <thead><tr><th scope="col">Candidate</th><th scope="col">Group</th><th scope="col">Votes</th></tr></thead>
    <tbody>${allocations.map(({candidate,party,votes}) => `<tr><th scope="row">${escapeHtml(candidate)}</th><td>${escapeHtml(party || 'No group specified')}</td><td>${votes}</td></tr>`).join('')}</tbody>
  </table>`;
}

export function buildSite(catalog, manifest, siteOrigin) {
  const {version} = manifest;
  const get = id => fetchRecord(catalog,id);
  const plainFirstParagraph = text => text.replace(/\s*\[[\w; ,–-]+\]/gu,'').split('\n\n').find(p => p.length > 70);
  const mf = searchRecords(catalog,'Mississippi Freedom Democratic Party').results.find(r => r.id.startsWith('party:'));
  const party = get(mf.id);
  const study = get('source:S01');
  const maine = presidentialElection(catalog,{year:2020,stateCode:'ME'});
  const ms = compareElections(catalog,{earlierYear:1960,laterYear:1964,stateCode:'MS'});
  const ak = senateSnapshot(catalog,{stateCode:'AK'});
  const race = ak.contests[0];

  const pages = [
    {path:'/', title:'American Political History', schemaType:'SoftwareApplication',
     description:'Research American parties, elections, people and primary sources through the public American Political History Atlas.',
     body:`<section class="hero" aria-labelledby="heading"><div>
      <p class="kicker">A research plugin for ChatGPT and Codex</p>
      <h1 id="heading">American Political History</h1>
      <p class="intro">Follow a party from its local beginnings, look up a state’s electoral votes, or trace a historical claim back to the evidence.</p>
      <div class="actions"><a class="primary" href="/install.html">Install the plugin</a><a href="/examples.html">See research examples</a></div>
      </div><img src="/assets/atlas-compass.png" width="512" height="512" alt=""></section>
      <section aria-labelledby="research">
        <h2 id="research">What you can research</h2>
        <div class="cards">
          <article><h3>Parties and people</h3><p>Find national parties, territorial coalitions and local organizations by name, era or place.</p>
          ${link(atlas + '/atlas/parties/index.html','Browse the party directory')}</article>
          <article><h3>Results by election</h3><p>Explore recorded presidential electoral allocations from 1789 to 2024, including split results and changes between elections.</p>
          ${link(atlas + '/atlas/years/index.html','Browse election years')}</article>
          <article><h3>Evidence and citations</h3><p>Open source records, follow their original publications, and see where the Atlas uses them.</p>
          ${link(atlas + '/atlas/sources/index.html','Browse the source library')}</article>
        </div>
      </section>`},
    {path:'/install.html', title:'Install the plugin', description:'Install the Atlas plugin from its public GitHub marketplace or connect to its public MCP server.',
     body:`<h1>Install American Political History</h1>
      <p class="intro">The Atlas connection is read-only and works without an Atlas account.</p>
      <section class="reading"><h2>Codex desktop or CLI</h2>
        <ol><li>In Codex CLI, add the public Atlas marketplace using this command.
          <pre><code>codex plugin marketplace add https://github.com/Robeywan/theusapartyswitch.git --sparse .agents/plugins --sparse .github/american-political-history/package</code></pre></li>
          <li>Open Plugins, choose the <strong>American Political History</strong> marketplace, then install the plugin.</li>
          <li>Start a chat and ask for a party history or election result with sources.</li></ol>
        <p>${link('https://developers.openai.com/plugins/build/plugins','Read the Codex marketplace instructions')}.</p>
      </section>
      <section class="reading"><h2>ChatGPT with custom MCP access or another MCP client</h2>
        <p>In ChatGPT, open Plugins, choose <strong>Add custom MCP server</strong>, and enter the following Streamable HTTP URL. Select no authentication. Your workspace controls access to custom MCP.</p>
        <p><code class="endpoint">${escapeHtml(siteOrigin)}/mcp</code></p>
        <p>Other MCP clients can use the same URL with Streamable HTTP. ${link('https://developers.openai.com/api/docs/guides/custom-mcp-server','Read the ChatGPT connection instructions')}.</p>
      </section>
      <section class="reading"><h2>Portable plugin package</h2>
        <p>${link('/american-political-history-' + version + '.zip', 'Download American Political History ' + version + ' (ZIP)')} for clients that import a portable Agent Plugins package.</p>
      </section>`},
    {path:'/examples.html', title:'Research examples', description:'Examples of party histories, presidential election comparisons and source citations from the connected Atlas.',
     body:`<h1>Research examples</h1>
      <p class="intro">These results come from the public Atlas data used by this release. Ask one of the questions in ChatGPT or Codex to retrieve the supporting records.</p>
      <article class="reading">
        <h2>How did the Mississippi Freedom Democratic Party organize?</h2>
        <p>${escapeHtml(plainFirstParagraph(party.text))}</p>
        <p>${link(party.url,party.title + ' profile and evidence')}</p>
        ${citationList(party.metadata.sources,3)}
      </article>
      <article class="reading">
        <h2>How did Maine split its 2020 electoral votes?</h2>
        ${electoralTable(maine.states[0].allocations,'Maine’s 4 presidential electoral votes in 2020')}
        <p>${link(maine.states[0].url,'Maine’s 2020 Atlas record')}</p>
      </article>
      <article class="reading">
        <h2>Who received Mississippi’s votes in 1960 and 1964?</h2>
        ${electoralTable(ms.states[0].earlier.allocations,'Mississippi’s presidential electoral votes in 1960')}
        ${electoralTable(ms.states[0].later.allocations,'Mississippi’s presidential electoral votes in 1964')}
        <p>${link(ms.states[0].earlier.url,'Mississippi in 1960')} · ${link(ms.states[0].later.url,'Mississippi in 1964')}</p>
      </article>
      <article class="reading">
        <h2>What did the Atlas record about Alaska’s 2026 Senate race?</h2>
        <p>Snapshot date <time datetime="${escapeHtml(ak.asOfDate)}">${escapeHtml(ak.asOfDate)}</time>. ${escapeHtml(race.note)}</p>
        <p>${escapeHtml(ak.warning)} ${link(race.url,'Alaska’s Senate evidence and reporting notes')}</p>
      </article>
      <article class="reading">
        <h2>Where can I read <cite>Why Did the Democrats Lose the South?</cite></h2>
        <p>${escapeHtml(study.text.split('\n\n')[0])}</p>
        <p>${link(study.url,'Atlas source S01')} · ${link(study.metadata.originalUrl,'Read the original study')}</p>
      </article>`},
    {path:'/support.html', title:'Support and corrections', description:'Get help with the Atlas research plugin and report accessibility problems or historical corrections.',
     body:`<h1>Support and corrections</h1>
      <div class="reading"><p>Use the Atlas project tracker for connection issues, accessibility barriers, or corrections to a historical record. Include a link to the record, the client you used, and what you expected to happen. For a factual correction, include a citation when you have one.</p>
      <p>${link(repository + '/issues/new','Open a support request on GitHub')}.</p>
      <p>Public support posts can be seen by anyone. Share public examples and omit account information, private correspondence, and sensitive details.</p>
      <p>${link('/install.html','Review connection and installation steps')}.</p></div>`},
    {path:'/privacy.html', title:'Plugin privacy', description:'What the American Political History research plugin processes and how tool and support data are handled.',
     body:`<h1>Plugin privacy</h1>
      <div class="reading"><h2>Tool requests</h2>
      <p>The Atlas plugin uses the historical search terms, record IDs, years and state codes sent by your MCP client to find public records. Its endpoint has no sign-in, user profile, cookies, or user database. The service code has no advertising, analytics, or request logging and does not store your prompts or tool arguments after a response.</p>
      <h2>Service providers</h2>
      <p>Cloudflare hosts the HTTPS endpoint and processes network information such as IP addresses to deliver and protect the service. The plugin does not forward search terms to another search service or to cited publications. The host and your MCP client handle their own processing and retention under their policies. ${link('https://www.cloudflare.com/privacypolicy/','Cloudflare Privacy Policy')} · ${link('https://openai.com/policies/privacy-policy/','OpenAI Privacy Policy')}.</p>
      <h2>Your choices</h2>
      <p>Send only the public historical terms needed for your research. Disconnect the plugin in your client to stop future tool requests. Use your client’s controls to manage chat history. If you post a support issue, GitHub handles that information under its own policy.</p>
      <p>${link('/support.html','Contact Atlas support')}.</p></div>`},
    {path:'/terms.html', title:'Plugin terms of use', description:'Scope and use of the American Political History research plugin and its sources.',
     body:`<h1>Plugin terms of use</h1>
      <div class="reading"><p>American Political History provides read-only access to selected public Atlas records for historical research, education and source discovery. The plugin has no accounts, payments, publishing tools or control over third-party publications.</p>
      <p>Cite the relevant Atlas record and original work. The authors or institutions credited by a source retain any applicable rights. Check the original publication for reuse terms.</p>
      <p>Use the archived reporting date and source notes when interpreting an election record. The plugin includes historical and dated records with differing methods, coverage, and certification status.</p>
      <p>${link('/support.html','Report a correction or accessibility issue')}.</p></div>`}
  ];
  if (manifest.extensions['com.openai'].review.demo_recording_url) {
    pages.push({path:'/review.html', title:'Plugin walkthrough', description:'A silent walkthrough of five verified Codex research examples using the public Atlas plugin.',
      body:`<h1>American Political History walkthrough</h1>
      <p class="intro">This silent replay uses real results from the live plugin in Codex. It covers party research, split electoral votes, comparing elections, dated Senate reporting, and citing a source.</p>
      <video controls playsinline preload="metadata" width="900" height="506" aria-label="American Political History plugin walkthrough">
        <source src="/review/atlas-walkthrough.webm" type="video/webm">
        <track kind="captions" src="/review/atlas-walkthrough-en.vtt" srclang="en" label="English captions">
      </video>
      <p>${link('/examples.html','Read the walkthrough examples and citations')}.</p>
      <p>${link('/review/atlas-walkthrough.webm','Open the walkthrough video directly')}.</p>`});
  }
  const files = new Map();
  for (const page of pages) {
    files.set(page.path === '/' ? 'index.html' : page.path.slice(1),layout({...page,siteOrigin}));
  }
  files.set('robots.txt','User-agent: *\nAllow: /\nSitemap: ' + siteOrigin + '/sitemap.xml\n');
  files.set('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages.map(page => '  <url><loc>' + escapeHtml(siteOrigin + page.path) + '</loc></url>').join('\n') + '\n</urlset>\n');
  return files;
}
