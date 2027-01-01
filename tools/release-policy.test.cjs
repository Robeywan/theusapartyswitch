'use strict';
const assert = require('node:assert/strict');
const {checkPath, trackedFiles, publicAssets} = require('./release-policy.cjs');

for (const path of ['.env','scripts/.env.production','client/.dev.vars.test','.wrangler/state/storage',
                    'nested/.npmrc','id_ed25519','TLS.KEY','backup/file.pfx','assets/credentials.json',
                    'tools/local.tfstate.backup','debug.js.map','debug.log','index.html.bak']) {
  assert.throws(() => checkPath(path), /Refusing/, path);
}
const manifest = new Map([['/atlas/index.html',''],['/atlas/data/catalog.json','']]);
const publicFiles = ['atlas/index.html','atlas/data/catalog.json','assets/officeholders/terms.js',
  'assets/party-history/portrait.jpg','flags/us-50.svg','fonts/font-0.ttf'];
assert.deepEqual(publicAssets([...publicFiles,'tools/check.cjs','.github/workflows/atlas.yml'],manifest),publicFiles);
assert.throws(() => publicAssets(publicFiles.slice(1),manifest),/Missing generated/);
for (const path of ['atlas/data/draft.json','atlas/notes.html','assets/unreviewed.js','assets/app/extra.json',
                    'assets/.cache/photo.jpg','assets/officeholders/archive.zip','fonts/debug.txt','flags/notes.svg']) {
  assert.throws(() => publicAssets([...publicFiles,path],manifest),/Unexpected file/,path);
}
trackedFiles();
console.log('Verified Git file policy and Pages inclusion and exclusion rules.');
