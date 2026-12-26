'use strict';
(async () => {
  const list = document.getElementById('saved-pages');
  const status = document.getElementById('reading-status');
  const clear = document.getElementById('clear-pages');
  const pages = 'aph-reading-v1', media = 'aph-media-v1';
  document.getElementById('missing').hidden = location.pathname === '/offline.html';
  try {
    const cache = await caches.open(pages);
    for (const key of (await cache.keys()).reverse()) {
      const url = new URL(key.url);
      if (url.origin !== location.origin || !/^\/atlas\/[\w/-]+\.html$/.test(url.pathname)) continue;
      const copy = await cache.match(key);
      if (!copy) continue;
      const title = (await copy.text()).match(/<title>([^<]*)<\/title>/i)?.[1];
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = url.pathname;
      link.textContent = title ? new DOMParser().parseFromString('<title>' + title + '</title>', 'text/html')
        .title.replace(/ · American Political History$/, '') : url.pathname;
      item.append(link);
      list.append(item);
    }
    status.textContent = list.childElementCount ? 'Most recently saved first.' : 'No reading pages saved yet.';
    clear.hidden = !list.childElementCount && !(await caches.has(media));
    clear.addEventListener('click', async () => {
      try {
        await Promise.all([caches.delete(pages), caches.delete(media)]);
        list.replaceChildren();
        clear.hidden = true;
        status.textContent = 'Saved pages and pictures cleared. The atlas remains available.';
        document.querySelector('main a').focus();
      } catch {
        status.textContent = 'Unable to clear saved pages. Try clearing site data in your browser.';
      }
    });
  } catch {
    status.textContent = 'Local storage is unavailable. Reconnect to read the atlas.';
  }
})();
