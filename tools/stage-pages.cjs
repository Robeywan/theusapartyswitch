'use strict';
// Copy the checked public files into a fresh Pages artifact directory.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');

const root = path.resolve(__dirname, '..');
const destination = process.argv[2] && path.resolve(process.argv[2]);
assert(destination && !fs.existsSync(destination), 'Supply a new, empty artifact path.');
const publicRoots = new Set(['assets', 'atlas', 'flags', 'fonts']);
const publicFiles = new Set([
  'index.html', 'app.webmanifest', 'install.js', 'install.css', 'offline.html', 'offline.js', 'service-worker.js', 'CNAME', 'robots.txt', 'sitemap.xml', 'ACCESSIBILITY.md', 'research-notes.md',
  'map-license.txt', 'election-data-validation.json',
  'accessibility.css', 'discovery-access.css', 'evolution.css', 'interaction.css', 'landscapes.css',
  'map-panel.css', 'parties.css', 'patriotic.css', 'questions.css', 'reading.css', 'style.css', 'updates.css',
  'app.js', 'companion-data.js', 'data.js', 'directory-additions.js', 'evolution-images.js', 'flags.js', 'local-parties.js', 'officeholders.js',
  'parties.js', 'party-connections.js', 'profile-evidence.js', 'profile-research.js', 'questions-data.js', 'questions-engine.js', 'questions.js',
  'source-labels.js', 'updates-data.js', 'election-review.js', 'updates-questions.js', 'updates.js'
]);
const tracked = execFileSync('git', ['ls-files', '-z'], {cwd: root, encoding: 'utf8'}).split('\0').filter(Boolean);
const publicAssets = tracked.filter(file => {
  const segments = file.split('/');
  return segments.length > 1 && publicRoots.has(segments[0]) && segments.every(part => !part.startsWith('.'));
});
assert(publicAssets.some(file => file.startsWith('atlas/')), 'The reading pages are missing.');
assert([...publicFiles].every(file => tracked.includes(file)), 'A required public file is missing.');

const files = [...publicFiles, ...publicAssets];
for (const file of files) {
  const input = path.join(root, file);
  assert(fs.lstatSync(input).isFile() && fs.realpathSync(input) === input, 'Expected a regular file ' + file);
  const output = path.join(destination, file);
  fs.mkdirSync(path.dirname(output), {recursive: true});
  fs.copyFileSync(input, output);
}
console.log('Assembled ' + files.length + ' public website files.');
