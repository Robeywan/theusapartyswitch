'use strict';

const assert = require('node:assert/strict');

module.exports = async function appTest(browser, origin, width, audit, layout) {
  const context = await browser.newContext({
    viewport:{width,height:860}, hasTouch:width===320, reducedMotion:'reduce', serviceWorkers:'allow'
  });
  try {
    const page = await context.newPage(), errors = [];
    page.on('pageerror', e=>errors.push(e.message));
    const client = await context.newCDPSession(page);
    await client.send('Page.enable');
    const directory = '/atlas/officeholders/index.html';
    const profile = '/atlas/officeholders/thomas-jefferson.html';
    const unopened = '/atlas/officeholders/henry-d-gilpin.html';
    await page.goto(origin + profile);
    assert.equal((await client.send('Page.getAppManifest')).url,origin+'/app.webmanifest');
    await Promise.all([page.waitForURL(url=>url.pathname==='/'),
      page.getByRole('link',{name:'Install app',exact:true}).press('Enter')]);
    await page.waitForFunction(()=>navigator.serviceWorker.controller && document.body.dataset.ready !== undefined);
    await page.waitForFunction(()=>document.getElementById('offline-state').textContent.includes('ready for offline use'));
    assert(await page.locator('#install-app').evaluate(el=>el.open));
    const manifest = await client.send('Page.getAppManifest');
    assert.equal(manifest.url, origin+'/app.webmanifest');
    assert.deepEqual(manifest.errors.filter(e=>e.critical),[]);
    const app = JSON.parse(manifest.data);
    assert.equal(app.name,'American Political History');
    assert.equal(app.short_name,app.name);
    for (const key of ['apple-mobile-web-app-title','application-name']) {
      assert.equal(await page.locator('meta[name="'+key+'"]').getAttribute('content'),app.name);
    }
    assert.equal(app.display,'standalone');
    for (const key of ['id','start_url','scope']) assert.equal(app[key],'/');
    assert.deepEqual(app.shortcuts.map(item=>item.url),[directory,'/atlas/parties/index.html','/offline.html']);
    assert.deepEqual(app.icons.map(i=>i.sizes), ['192x192','512x512','512x512']);
    assert.equal(app.icons[2].purpose,'maskable');
    for (const icon of app.icons) {
      assert.equal(await page.evaluate(async src=>{
        const image = new Image(); image.src=src; await image.decode();
        return image.naturalWidth+'x'+image.naturalHeight;
      },icon.src), icon.sizes);
    }
    const {installabilityErrors} = await client.send('Page.getInstallabilityErrors');
    assert.deepEqual(installabilityErrors,[]);
    const summary = page.locator('#install-app summary');
    await summary.focus();
    await summary.press('Enter');
    assert.equal(await page.locator('#install-app').evaluate(el=>el.open),false);
    const launcher = page.locator('.site-header nav #install-link');
    assert.equal(await launcher.count(),1);
    assert(await launcher.isVisible());
    assert.equal(await page.locator('.patriotic-hero, .hero-facts, .hero-flag-ribbon').count(),0);
    if (width===320) await launcher.tap(); else await launcher.press('Enter');
    await page.waitForFunction(()=>document.querySelector('#install-app').open);
    assert(await summary.evaluate(el=>document.activeElement===el));
    await summary.press('Enter');
    if (width===320) await summary.tap(); else await summary.press('Space');
    await page.evaluate(()=>{
      const event = new Event('beforeinstallprompt',{cancelable:true});
      event.prompt=async()=>{window.prompted=true;};
      event.userChoice=Promise.resolve({outcome:'dismissed'});
      window.dispatchEvent(event);
    });
    const label = width+'px install and offline reading';
    await page.locator('#install-button').waitFor();
    await audit(page,label);
    await layout(page,label);
    await summary.focus();
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(()=>document.activeElement.id),'install-button');
    await page.keyboard.press('Enter');
    await page.waitForFunction(()=>window.prompted && document.getElementById('install-state').textContent.includes('canceled'));
    assert(await summary.evaluate(el=>document.activeElement===el));
    await page.evaluate(()=>window.dispatchEvent(new Event('appinstalled')));
    assert.equal(await launcher.getAttribute('href'),'/offline.html');
    assert.equal(await launcher.textContent(),'Offline reading');
    assert.equal(await launcher.innerText(),'OFFLINE READING');
    await page.goto(origin + profile + '?exclude=1');
    await page.goto(origin + profile);
    // Await the cache writes themselves. A pending promise is not a cache hit.
    assert(await page.evaluate(async path=>{
      const cache = await caches.open('aph-reading-v1');
      const deadline = performance.now()+10000;
      while (performance.now()<deadline) {
        if (await cache.match(path) && await caches.match(document.images[0].src,{cacheName:'aph-media-v1'})) return true;
        await new Promise(resolve=>setTimeout(resolve,50));
      }
      return false;
    },profile),'The profile and portrait must be stored before disconnecting');
    const keys = await page.evaluate(async()=> (await (await caches.open('aph-reading-v1')).keys()).map(r=>r.url));
    assert.deepEqual(keys,[origin+profile]);
    await context.setOffline(true);
    await page.goto(origin+'/');
    await page.waitForSelector('body[data-ready]');
    assert.equal(await page.locator('#year-label').innerText(),'2026');
    await page.goto(origin+'/atlas/parties/index.html');
    assert(await page.locator('main a[href^="/atlas/parties/"]').count()>100);
    await page.goto(origin+directory);
    assert.equal(await page.locator('main li a[href^="/atlas/officeholders/"]').count(),require('../../atlas/data/officeholders.json').length);
    await audit(page,width+'px offline officeholders');
    await layout(page,width+'px offline officeholders');
    const entry = page.getByRole('link',{name:'Henry D. Gilpin',exact:true});
    if (width===320) await entry.tap(); else await entry.press('Enter');
    await page.waitForURL(origin+unopened);
    assert.equal(await page.locator('h1').innerText(),'Henry D. Gilpin');
    assert((await page.locator('main').innerText()).includes('Offline edition'));
    assert((await page.locator('#justice-1840 .bio-context').innerText()).includes('James Covey'));
    assert(await page.locator('.bio-documents a[href^="https://"]').count()>0);
    assert.equal(await page.locator('img').count(),0);
    await audit(page,width+'px offline biography');
    await layout(page,width+'px offline biography');
    await page.goto(origin+'/atlas/years/1799.html');
    await page.locator('#missing').waitFor();
    await audit(page,width+'px unavailable offline page');
    await layout(page,width+'px unavailable offline page');
    await page.locator('#saved-pages a').press('Enter');
    await page.waitForURL(origin+profile);
    assert((await page.locator('main').innerText()).includes('Thomas Jefferson'));
    assert(await page.evaluate(()=>document.images[0].naturalWidth>0));
    await page.goto(origin+'/offline.html');
    await page.locator('#clear-pages').waitFor();
    await audit(page,width+'px saved reading');
    await layout(page,width+'px saved reading');
    await page.locator('#clear-pages').press('Enter');
    await page.waitForFunction(()=>document.getElementById('reading-status').textContent.includes('cleared'));
    assert.equal(await page.locator('#saved-pages li').count(),0);
    assert(await page.evaluate(async()=>!(await caches.has('aph-reading-v1')) && !(await caches.has('aph-media-v1'))));
    await page.goto(origin+profile);
    assert((await page.locator('main').innerText()).includes('Offline edition'));
    assert.equal(await page.locator('img').count(),0);
    assert(await page.evaluate(async()=>!(await caches.has('aph-reading-v1'))));
    await context.setOffline(false);
    await page.goto(origin+'/');
    await page.evaluate(()=>navigator.serviceWorker.ready.then(r=>r.update()).then(()=>true));
    await page.goto(origin+unopened);
    assert((await page.locator('img').count())>0);
    assert(!(await page.locator('main').innerText()).includes('Offline edition'));
    assert.deepEqual(errors,[]);
  } finally {
    await context.close();
  }
};
