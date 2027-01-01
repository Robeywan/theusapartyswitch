'use strict';
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

// Also check the index, since Git can be told to force-add ignored files.
const privateNames = [
  /^(?:\.env|\.dev\.vars)(?:\.|$)/i,
  /^(?:\.wrangler|\.aws|\.ssh|\.npmrc|[._]netrc|\.git-credentials)$/i,
  /^(?:id_(?:rsa|dsa|ecdsa|ed25519)|credentials\.json|service-account.*\.json)$/i,
  /\.(?:pem|key|p12|pfx|jks|keystore|map|bak|log)$/i,
  /\.tfstate(?:\.|$)/i
];
function checkPath(file) {
  assert(!file.split('/').some(part => privateNames.some(pattern => pattern.test(part))),
    'Refusing to publish a possible credential, local state or debug file. Review the Git index.');
}

function trackedFiles() {
  const tracked = execFileSync('git', ['ls-files', '--stage', '-z'],
    {cwd:root, encoding:'utf8', maxBuffer:16 * 1024 * 1024}).split('\0').filter(Boolean);
  return tracked.map(entry => {
    assert.match(entry, /^100(?:644|755) [a-f0-9]+ 0\t/, 'Only resolved, regular files may be published.');
    const file = entry.slice(entry.indexOf('\t') + 1);
    checkPath(file);
    return file;
  });
}

const approvedAssets = new Set([
  'assets/compass.svg', 'assets/stars.svg', 'assets/credits.json', 'assets/sources.json',
  'assets/app/biographies.json', 'assets/app/atlas-180.png', 'assets/app/atlas-192.png',
  'assets/app/atlas-512.png', 'assets/app/atlas-maskable.png',
  'assets/elections/compare.js', 'assets/elections/congress.js', 'assets/elections/general-data.js',
  'assets/elections/history.js', 'assets/elections/midterm-data.js', 'assets/elections/returns.css',
  'assets/elections/special-data.js', 'assets/elections/special.js',
  'assets/officeholders/history.js', 'assets/officeholders/roster.css', 'assets/officeholders/terms.js',
  'flags/chronology.json', 'fonts/dmsans-OFL.txt', 'fonts/librecaslondisplay-OFL.txt'
]);

// Use the generator's exact output names for the research index, including its data.
function publicAssets(tracked, generated) {
  const assets = tracked.filter(file => /^(?:assets|atlas|flags|fonts)\//.test(file));
  const present = new Set(assets);
  for (const name of generated.keys()) {
    if (name.startsWith('/atlas/')) assert(present.has(name.slice(1)), 'Missing generated page or data file ' + name);
  }
  for (const file of assets) {
    const allowed = approvedAssets.has(file)
      || (file.startsWith('atlas/') && generated.has('/' + file))
      || /^flags\/us-\d+\.svg$/.test(file)
      || /^fonts\/font-[0-4]\.ttf$/.test(file)
      || /^assets\/(?:(?:elections|office-evidence|officeholders|party-evolution|party-history)\/)?[\w-]+\.(?:jpg|png|webp)$/.test(file);
    assert(allowed, 'Unexpected file in public folders. Review the Pages allowlist before release.');
  }
  return assets;
}

module.exports = {checkPath, trackedFiles, publicAssets};
