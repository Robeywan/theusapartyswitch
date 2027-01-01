'use strict';
const {spawnSync} = require('node:child_process');
const {isAbsolute} = require('node:path');
const {readFileSync} = require('node:fs');
const {createHash} = require('node:crypto');
const {trackedFiles, publicAssets} = require('./release-policy.cjs');

const tracked = trackedFiles();
if (process.argv.includes('--release')) publicAssets(tracked, require('./build.cjs').files);
// A local path is useful on machines that keep tools outside the system drive.
const config = spawnSync('git', ['config','--local','--get','atlas.gitleaksPath'], {encoding:'utf8'});
if (config.status !== 0 && config.status !== 1) throw new Error('Cannot read local scanner settings.');
const executable = config.stdout.trim();
if (executable && !isAbsolute(executable)) throw new Error('Use an absolute path for atlas.gitleaksPath.');
if (executable && process.platform === 'win32' && process.arch === 'x64') {
  const checksum = createHash('sha256').update(readFileSync(executable)).digest('hex');
  if (checksum !== '17157e2ee8b76fc8b1d8bee607a250e34b8a8023c8bc81822d4b5ee4d78fcb7c') {
    throw new Error('The configured scanner does not match Gitleaks 8.30.1 for Windows x64.');
  }
}
const scan = spawnSync(executable || 'gitleaks',
  ['git','--pre-commit','--staged','--redact=100','--no-banner','--no-color','.'], {stdio:'inherit'});
if (scan.error) console.error('Install Gitleaks on PATH or configure atlas.gitleaksPath. See SECURITY.md.');
if (scan.status !== 0) process.exit(1);
