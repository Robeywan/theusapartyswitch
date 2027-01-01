import assert from 'node:assert/strict';
import {mkdir, readFile, readdir, writeFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {gzipSync} from 'node:zlib';
import {zipSync, unzipSync} from 'fflate';
import {build} from 'esbuild';
import {buildCatalog} from './catalog.mjs';
import {buildSite} from './site.mjs';

const root = fileURLToPath(new URL('..',import.meta.url));
const packageDir = join(root,'package');
const publicDir = join(root,'dist','public');
const manifest = JSON.parse(await readFile(join(packageDir,'plugin.json'),'utf8'));
const mcpSpec = JSON.parse(await readFile(join(packageDir,'mcp.json'),'utf8'));
const openai = manifest.extensions['com.openai'];
const listing = openai.interface;
const siteOrigin = new URL(listing.websiteURL).origin;
// Never package extra servers, local commands, credentials or custom headers.
assert.equal(siteOrigin,'https://american-political-history.robeys-atlas.workers.dev');
assert.deepEqual(mcpSpec.mcpServers, {
  'american-political-history': {
    type:'streamable-http', url:siteOrigin + '/mcp',
    extensions:{'com.openai':{auth:{type:'none'}}}
  }
});
assert.equal(manifest.name,'american-political-history');
assert.match(manifest.version,/^\d+\.\d+\.\d+$/);
assert.equal(listing.displayName,'American Political History');
assert(listing.shortDescription.length <= 30 && listing.longDescription.length <= 4000);
assert.equal(openai.review.test_cases.positive.length,5);
assert.equal(openai.review.test_cases.negative.length,3);
for (const field of ['websiteURL','supportURL','privacyPolicyURL','termsOfServiceURL']) {
  assert(listing[field].startsWith(siteOrigin + '/') && listing[field].length <= 1024);
}

const permitted = ['assets/atlas-compass.png','mcp.json','plugin.json','skills/american-political-history/SKILL.md'];
const packageFiles = new Map();
async function readPackage(directory, prefix = '') {
  const items = await readdir(directory,{withFileTypes:true});
  for (const item of items.sort((a,b) => a.name.localeCompare(b.name,'en'))) {
    const name = prefix + item.name;
    const path = join(directory,item.name);
    if (item.isDirectory()) await readPackage(path,name + '/');
    else {
      assert(item.isFile(),'Unexpected archive entry ' + name);
      assert(permitted.includes(name),'Unexpected file in the public plugin package.');
      packageFiles.set(name,await readFile(path));
    }
  }
}
await readPackage(packageDir);
assert.deepEqual([...packageFiles.keys()].sort(),permitted);
for (const field of ['logo','composerIcon']) {
  const png = packageFiles.get(listing[field].replace(/^\.\//,''));
  assert(png?.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])),'PNG signature');
  assert.equal(png.readUInt32BE(16),png.readUInt32BE(20),'Square icon');
  assert(png.readUInt32BE(16) >= 256 && png.length < 5 * 1024 * 1024,'Listing icon size');
}
const zip = zipSync(Object.fromEntries(packageFiles),{level:9,mtime:new Date(2020,0,1)});
const extracted = unzipSync(zip);
assert.equal(Object.keys(extracted).length,packageFiles.size);
for (const [path,bytes] of packageFiles) assert(Buffer.from(extracted[path]).equals(bytes),'Archive changed ' + path);

const catalog = await buildCatalog(resolve(root,'../../atlas/data'));
const files = buildSite(catalog,manifest,siteOrigin);
files.set('site.css',await readFile(join(root,'src','site.css'),'utf8'));
files.set('assets/atlas-compass.png', packageFiles.get('assets/atlas-compass.png'));
files.set('american-political-history-' + manifest.version + '.zip', zip);
if (openai.review.demo_recording_url) {
  assert.equal(openai.review.demo_recording_url,siteOrigin + '/review.html');
  for (const path of ['review/atlas-walkthrough.webm','review/atlas-walkthrough-en.vtt']) {
    files.set(path,await readFile(join(root,path)));
  }
}
const types = {
  html:'text/html; charset=utf-8', css:'text/css; charset=utf-8', png:'image/png',
  xml:'application/xml; charset=utf-8', txt:'text/plain; charset=utf-8', zip:'application/zip',
  webm:'video/webm', vtt:'text/vtt; charset=utf-8'
};
const staticAssets = {};
for (const [path,data] of files) {
  const destination = join(publicDir,path);
  await mkdir(resolve(destination,'..'),{recursive:true});
  await writeFile(destination,data);
  const binary = typeof data !== 'string';
  staticAssets[path] = {type:types[path.split('.').at(-1)], binary,
    body:binary ? Buffer.from(data).toString('base64') : data};
}

const generated = {
  staticAssets, siteOrigin, version:manifest.version,
  catalogBytes:gzipSync(Buffer.from(JSON.stringify(catalog)),{level:9}).toString('base64')
};
const generatedModule = Object.entries(generated).map(([name,data]) =>
  'export const ' + name + ' = ' + JSON.stringify(data) + ';').join('\n');
await build({
  absWorkingDir:root,
  entryPoints:['src/worker.mjs'], outfile:'dist/worker.mjs', bundle:true, minify:true, format:'esm',
  platform:'browser', conditions:['workerd','worker','browser'], target:'es2024',
  legalComments:'inline',
  plugins:[{name:'generated-atlas',setup(builder) {
    builder.onResolve({filter:/^\.\/generated\.mjs$/},() => ({path:'compiled-atlas',namespace:'atlas'}));
    builder.onLoad({filter:/.*/,namespace:'atlas'},() => ({contents:generatedModule,loader:'js'}));
  }}]
});
console.log('Built ' + manifest.version + ' with ' + Object.keys(catalog.records).length + ' records and ' +
  Object.keys(catalog.elections).length + ' elections. Verified ' + packageFiles.size + ' archived files.');
