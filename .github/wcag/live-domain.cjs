'use strict';
// Run after the site changes hostnames to verify the live redirect with TLS validation.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const canonical = fs.readFileSync(path.join(__dirname, '../../CNAME'), 'utf8').trim();
const legacy = ['americanpoliticalhistory.org', 'www.americanpoliticalhistory.org'];
const allowed = new Set([canonical, 'www.' + canonical, ...legacy]);

async function follow(base, resource) {
  const start = new URL(resource, base);
  let current = start;
  for (let step = 0; step < 5; step++) {
    const response = await fetch(current, {
      redirect: 'manual',
      signal: AbortSignal.timeout(10000)
    });
    if (![301, 308].includes(response.status)) {
      assert.equal(response.status, 200, current.href);
      assert.equal(current.href, 'https://' + canonical + start.pathname + start.search);
      await response.body?.cancel();
      return;
    }
    const next = new URL(response.headers.get('location'), current);
    assert(allowed.has(next.hostname) && next.protocol === 'https:', next.href);
    assert.equal(next.pathname + next.search, start.pathname + start.search);
    await response.body?.cancel();
    current = next;
  }
  throw new Error('Too many redirects from ' + start.href);
}

(async () => {
  const homepage = await fetch('https://' + canonical + '/', {
    redirect: 'error',
    signal: AbortSignal.timeout(10000)
  });
  assert.equal(homepage.status, 200);
  assert((await homepage.text()).includes('<link rel="canonical" href="https://' + canonical + '/">'));
  const cases = [];
  for (const hostname of [...legacy, 'www.' + canonical]) {
    for (const scheme of ['http', 'https']) {
      for (const resource of ['/', '/atlas/years/1964.html?source=archive%20link&view=map', '/atlas/data/catalog.json']) {
        cases.push(follow(scheme + '://' + hostname, resource));
      }
    }
  }
  await Promise.all(cases);
  console.log('Verified the canonical homepage and ' + cases.length + ' live redirect paths.');
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
