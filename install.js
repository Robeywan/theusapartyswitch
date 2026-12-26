'use strict';
(() => {
  const panel = document.getElementById('install-app');
  const button = document.getElementById('install-button');
  const info = document.getElementById('install-state');
  const help = document.getElementById('install-help');
  const status = document.getElementById('offline-state');
  const standalone = window.matchMedia('(display-mode: standalone)');
  let offer;
  const requested = location.hash === '#install-app';
  function showHelp(event) {
    if (location.hash !== '#install-app' && !(requested && event.type === 'load')) return;
    panel.open = true;
    panel.querySelector('summary').focus();
    panel.scrollIntoView({block:'center'});
  }
  function installed() {
    offer = null;
    button.hidden = true;
    help.hidden = true;
    info.textContent = 'American Political History is installed.';
  }
  if (standalone.matches || navigator.standalone) installed();
  window.addEventListener('hashchange', showHelp);
  window.addEventListener('load', showHelp);
  window.addEventListener('appinstalled', installed);
  window.addEventListener('beforeinstallprompt', event => {
    if (standalone.matches) return;
    event.preventDefault();
    offer = event;
    button.hidden = false;
    info.textContent = '';
  });
  button.addEventListener('click', async () => {
    if (!offer) return;
    const choice = offer;
    offer = null;
    try {
      await choice.prompt();
      const {outcome} = await choice.userChoice;
      if (!help.hidden) info.textContent = outcome === 'accepted'
        ? 'Installation requested. Follow your browser’s instructions.'
        : 'Installation canceled. You can still use the atlas in your browser.';
    } catch {
      info.textContent = 'Use the installation instructions below to continue.';
    } finally {
      if (!offer) button.hidden = true;
      panel.querySelector('summary').focus();
    }
  });
  function unavailable() {
    status.textContent = 'Offline storage is unavailable. Stay connected to read the atlas.';
  }
  if (window.isSecureContext && 'serviceWorker' in navigator && 'caches' in window) {
    navigator.serviceWorker.register('/service-worker.js', {scope:'/', updateViaCache:'none'})
      .then(() => navigator.serviceWorker.ready)
      .then(() => { status.textContent = 'The atlas is ready for offline use.'; })
      .catch(unavailable);
  } else unavailable();
})();
