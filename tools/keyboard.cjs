'use strict';

// Run with node tools/keyboard.cjs. Exercise the shipped handlers without a network,
// browser or installed dependencies. A real browser is still needed to check layout,
// the accessibility tree, native tab order, pointer gestures and visible focus.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const index = read('index.html');

// Simulate just the DOM operations used here. Keep actual SVG nodes and focus state.
// For text-only sections the app produces HTML strings, which we assert directly.
const elements = new Map();
const groups = new Map();
const location = {hash: '#y=2026&mode=midterms', href: '/'};
let download;
let playback = null;

class Element {
  constructor(name) {
    this.name = name;
    this.id = name.startsWith('#') ? name.slice(1) : '';
    this.attributes = {};
    this.dataset = {};
    this.listeners = {};
    this.style = {};
    this.classList = {toggle() {}};
    this.textContent = '';
    this.value = '';
    this.innerHTML = '';
    this.isConnected = true;
  }

  set innerHTML(value) {
    this.html = value;
    this.children = [];
    // Replacing a parent invalidates the native select and its keyboard focus.
    if (this.id === 'story-content') {
      if (document.activeElement?.id === 'state-select') document.activeElement = document.body;
      elements.delete('#state-select');
    }
  }
  get innerHTML() { return this.html; }

  append(child) { this.children.push(child); }
  contains(child) { return this.children.includes(child); }
  after(child) { this.following = child; }
  insertAdjacentHTML(position, html) { this.adjacent = html; }
  scrollIntoView() {}
  getBoundingClientRect() { return {bottom: 0}; }
  replaceChildren() { this.innerHTML = ''; }
  click() {}
  remove() { this.isConnected = false; }

  querySelector(selector) {
    const state = selector.match(/^\[data-state="([A-Z]+)"\]$/);
    if (state) return this.children.find(child => child.dataset.state === state[1]);
    if (selector === '#state-select' && this.id === 'story-content' && !this.html.includes('id="state-select"')) return null;
    if (selector === 'h2') return get(this.name + ' h2');
    return get(selector);
  }
  querySelectorAll(selector) { return groups.get(selector) || []; }
  closest() { return this; }
  matches(selector) {
    if (selector === 'a') return this.name === 'a';
    if (selector === 'a[href="#main"]') return this.hash === '#main';
    if (selector === 'a[href^="#guide-"]') return this.hash?.startsWith('#guide-');
    return selector.includes('[data-view]') && Boolean(this.dataset.view);
  }
  setAttribute(key, value) {
    this.attributes[key] = String(value);
    if (key === 'data-state') this.dataset.state = value;
  }
  hasAttribute(key) { return Object.hasOwn(this.attributes, key); }
  getAttribute(key) { return this.attributes[key]; }
  removeAttribute(key) { delete this.attributes[key]; }
  addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
  dispatch(type, target, props = {}) {
    const event = {target, ...props, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }};
    assert(this.listeners[type]?.length, 'Missing ' + type + ' handler on ' + this.name);
    for (const fn of this.listeners[type]) fn(event);
    return event;
  }
  focus() {
    document.activeElement = this;
    if (this.dataset.state) map.dispatch('focusin', this);
  }
}

function get(selector) {
  if (!elements.has(selector)) elements.set(selector, new Element(selector));
  return elements.get(selector);
}
const document = new Element('document');
document.body = document.activeElement = get('body');
document.createElement = tag => new Element(tag);
document.createElementNS = (ns, tag) => new Element(tag);
document.getElementById = id => get('#' + id);
const map = get('#us-map');

function readControls(attribute) {
  const pattern = new RegExp('<(a|button)\\b[^>]*\\bdata-' + attribute + '="([^"]+)"[^>]*>', 'g');
  return Array.from(index.matchAll(pattern), ([tag, name, value]) => {
    const item = new Element(name);
    item.dataset[attribute] = value;
    item.markup = tag;
    return item;
  });
}
const tabs = readControls('panel');
assert.deepEqual(tabs.map(tab => tab.dataset.panel), ['story', 'evidence', 'state']);
for (const tab of tabs) elements.set('#tab-' + tab.dataset.panel, tab);
groups.set('.panel-tabs [data-panel]', tabs);
const nav = readControls('view').filter(link => link.markup.includes('nav-btn'));
assert(nav.some(link => link.dataset.view === 'atlas'));
assert(nav.some(link => link.dataset.view === 'library'));
groups.set('.nav-btn', nav);
groups.set('.view', nav.map(link => get('#' + link.dataset.view + '-view')));
const modes = readControls('mapmode');
groups.set('.map-top [data-mapmode]', modes);
for (const item of modes) elements.set('.map-top [data-mapmode="' + item.dataset.mapmode + '"]', item);
get('#source-kind').value = 'all';
const pagers = [get('#top-pager'), get('#bottom-pager')];
groups.set('.source-pagination', pagers);

const window = new Element('window');
window.scrollTo = () => {};
window.matchMedia = () => ({matches: true});
window.innerHeight = 900;
const context = vm.createContext({
  window, document, location, Blob, URLSearchParams, setTimeout() {},
  setInterval(callback) { playback = callback; return 1; },
  clearInterval() { playback = null; },
  URL: class extends URL {
    static createObjectURL(blob) { download = blob; return 'blob:test'; }
  },
  history: {
    pushState(state, title, url) { if (url.startsWith('#')) location.hash = url; },
    replaceState(state, title, url) { location.hash = url; }
  }
});
for (const file of [
  'data.js', 'updates-data.js', 'companion-data.js', 'profile-research.js',
  'directory-additions.js', 'local-parties.js', 'flags.js', 'updates.js', 'app.js'
]) vm.runInContext(read(file), context, {filename: file});

function states() {
  const paths = map.children.filter(child => child.dataset.state);
  assert.equal(paths.length, 51, 'All states and DC');
  assert.equal(paths.filter(p => p.getAttribute('tabindex') === '0').length, 1, 'One map Tab stop');
  for (const p of paths) {
    assert.equal(p.getAttribute('role'), 'button');
    assert(p.getAttribute('aria-label'), 'Missing label on ' + p.dataset.state);
    assert.equal(p.getAttribute('aria-controls'), 'story-content');
  }
  return paths;
}
function state(id) { return states().find(node => node.dataset.state === id); }
function key(handler, key) {
  const event = handler.dispatch('keydown', document.activeElement, {key});
  assert(event.defaultPrevented, 'Unhandled ' + key + ' on ' + handler.name);
}
function click(target, modifiers = {}) {
  return document.dispatch('click', target, {button: 0, ...modifiers});
}
function setYear(value) { get('#year-range').oninput({target: {value}}); }
function hasTable(path) {
  assert(get('#map-tables').innerHTML.includes('href="/atlas/' + path + '.html"'), 'Missing table for ' + path);
}
function selectFocused(id, activation) {
  const before = document.activeElement;
  assert.equal(before.dataset.state, id);
  key(before, activation);
  const selected = state(id);
  assert.equal(document.activeElement, selected, 'Lost keyboard focus when redrawing ' + id);
  assert.equal(selected.getAttribute('aria-pressed'), 'true');
  assert.equal(tabs[2].tabIndex, 0);
  hasTable('states/' + id);
}

// Senate map. Arrow keys and letter search move the cursor without selecting a state.
assert.equal(state('AL').getAttribute('tabindex'), '0');
state('AL').focus();
key(map, 'ArrowRight');
assert.equal(document.activeElement, state('AK'));
key(map, 'c');
assert.equal(document.activeElement.getAttribute('aria-pressed'), 'false');
selectFocused('CA', 'Enter');
hasTable('years/2026');
assert.match(state('CA').getAttribute('aria-label'), /Senate/);
assert.match(get('#map-status').textContent, /California selected/);
assert.equal(get('#flag-info-toggle').getAttribute('aria-labelledby'), 'period-flag-label');
assert.equal(get('#flag-info-toggle').getAttribute('aria-describedby'), 'flag-description');
assert.match(get('#period-flag-label').textContent, /50-star flag/);
assert.match(get('#flag-description').textContent, /2026/);
assert.match(get('#story-content').innerHTML, /aria-controls="state-data us-map"/);
assert.match(get('#state-data').innerHTML, /<h2>California<\/h2>/);
get('#map-skip').onclick();
const senateSelector = get('#state-select');
assert.equal(document.activeElement, senateSelector);
senateSelector.value = 'WA';
document.dispatch('change', senateSelector);
assert.equal(get('#state-select'), senateSelector, 'Changing a state must preserve the native select');
assert.equal(document.activeElement, senateSelector);
assert.match(get('#map-status').textContent, /Washington.*Senate/);
assert.match(get('#state-data').innerHTML, /<h2>Washington<\/h2>/);
assert.equal(get('#tab-state').getAttribute('aria-label'), 'State detail, Washington');

// A single shared tabpanel must have the accessible name of the selected tab.
tabs[2].focus();
for (const [button, position] of [['ArrowLeft', 1], ['Home', 0], ['End', 2], ['ArrowRight', 0]]) {
  key(get('.panel-tabs'), button);
  const tab = tabs[position];
  assert.equal(document.activeElement, tab);
  assert.equal(tab.getAttribute('aria-selected'), 'true');
  assert.equal(tab.getAttribute('aria-controls'), 'story-content');
  assert.equal(get('#story-content').getAttribute('aria-labelledby'), tab.id);
  assert.equal(tabs.filter(item => item.tabIndex === 0).length, 1);
}

// Browser link gestures must remain native. Normal activation should switch views.
const library = nav.find(link => link.dataset.view === 'library');
const link = new Element('a');
link.dataset.view = 'library';
for (const gesture of [{ctrlKey: true}, {metaKey: true}, {shiftKey: true}, {button: 1}]) {
  assert(!click(link, gesture).defaultPrevented);
  assert.equal(document.body.dataset.view, 'atlas');
}
assert(click(link).defaultPrevented);
assert.equal(document.body.dataset.view, 'library');
assert.equal(library.getAttribute('aria-current'), 'page');
assert.match(document.title, /Source library.*American Political History/);
assert.equal(document.activeElement, get('#library-view h1'));
assert.equal(get('#source-results').getAttribute('role'), 'region');
assert.equal(get('#source-results').getAttribute('aria-label'), 'Source search results');
for (const pager of pagers) {
  assert.match(pager.innerHTML, /aria-label="Next page of sources"/);
  assert.match(pager.innerHTML, /aria-controls="source-results"/);
}
const page = new Element('select');
page.value = '2';
pagers[1].dispatch('change', page);
assert.match(get('#source-result-count').textContent, /11–20/);
assert.equal(document.activeElement, get('select'));
get('#source-search').value = 'no such Atlas source, impossible sample';
get('#source-search').oninput();
assert.equal(get('#source-result-count').textContent, 'No matching sources');
assert(pagers.every(pager => pager.hidden));
get('#source-search').value = '';
get('#source-search').oninput();
const sources = window.ATLAS_DATA.content.sources;
const results = get('#source-results').innerHTML;
assert.equal(results.match(/class="record-link"/g)?.length, 10);
for (const source of sources.slice(0, 10)) {
  assert(results.includes('/atlas/sources/' + encodeURIComponent(source.id) + '.html'));
}
for (const view of ['guide', 'evolution', 'parties', 'atlas']) {
  const item = nav.find(control => control.dataset.view === view);
  assert(item, 'Missing navigation item for ' + view);
  click(item);
  assert.equal(document.body.dataset.view, view);
  assert.equal(item.getAttribute('aria-current'), 'page');
  if (view === 'guide') {
    const guide = get('#guide-content').innerHTML;
    const count = window.ATLAS_DATA.content.demographicTables.length;
    assert.equal(guide.match(/<caption\b/g)?.length, count);
    assert.match(guide, /<th scope="col">Year<\/th>/);
    assert.match(guide, /<th scope="row">1976<\/th>/);
    const section = new Element('a');
    section.hash = '#guide-1';
    assert(click(section).defaultPrevented);
    assert.equal(location.hash, '#guide-1');
    assert.equal(document.activeElement, get('#guide-1 h2'));
  }
  if (view === 'evolution') {
    const select = get('#evolution-select');
    const chapter = window.ATLAS_DATA.content.chapters[0];
    select.value = chapter.id;
    select.selectedOptions = [{textContent: chapter.title}];
    select.focus();
    select.onchange();
    assert.equal(document.activeElement, select);
    assert(get('#evolution-status').textContent.includes(chapter.title));
  }
}

// Browser Back/Forward and main-content links must preserve active views and dates.
location.hash = '#y=1948&view=guide';
window.dispatch('popstate', window);
assert.equal(document.activeElement, get('#guide-view h1'));
const skip = new Element('a');
skip.hash = '#main';
const oldHash = location.hash;
assert(click(skip).defaultPrevented);
assert.equal(location.hash, oldHash);
assert.equal(document.activeElement, get('#main'));
window.dispatch('hashchange', window);
assert.equal(document.activeElement, get('#main'), 'A duplicate history event must not steal focus');
location.hash = '#y=1948&panel=evidence';
window.dispatch('popstate', window);
assert.equal(document.activeElement, get('#period-title'));
assert.equal(tabs[1].getAttribute('aria-selected'), 'true');
assert.equal(get('#period-title').getAttribute('aria-describedby'), 'year-label');
assert.match(get('#story-content').innerHTML, /<h3 class="section-label">/);
get('#play').onclick();
assert.match(get('#map-status').textContent, /Playing.*1948/);
playback();
assert.equal(get('#map-status').textContent, '1952');
get('#play').onclick();
assert.equal(playback, null);
assert.match(get('#map-status').textContent, /paused.*1952/);
for (const section of ['#map-note', '#map-tables', '#flag-details', '.story-panel']) {
  get('#play').onclick();
  assert(playback);
  get(section).dispatch('focusin', new Element('a'));
  assert.equal(playback, null, 'Playback must pause before replacing a focused link in ' + section);
}

// Presidential and comparison layers must retain controls across redraws.
setYear(1964);
state('WV').focus();
selectFocused('WV', ' ');
assert.match(state('WV').getAttribute('aria-label'), /presidential election.*electoral votes/);
assert.match(get('#state-data').innerHTML, /<h3 class="section-label">1964 recorded presidential electoral votes/);
get('#map-skip').onclick();
const presidentSelector = get('#state-select');
presidentSelector.value = 'ME';
document.dispatch('change', presidentSelector);
assert.equal(document.activeElement, presidentSelector);
assert.match(get('#map-status').textContent, /Maine.*1964.*electoral votes/);
assert.match(get('#state-data').innerHTML, /id="history-skip"/);
assert.match(get('#state-data').innerHTML, /aria-describedby="allocations-1964"/);
assert.match(get('#state-data').innerHTML, /id="allocations-1964" hidden>[^<]*electoral votes/);
get('#history-skip').onclick();
assert.equal(document.activeElement, get('#heritage-title'));
state('WV').focus();
selectFocused('WV', 'Enter');
const changes = modes.find(item => item.dataset.mapmode === 'changes');
click(changes);
assert.equal(changes.getAttribute('aria-pressed'), 'true');
hasTable('years/1960');
hasTable('years/1964');
assert.match(state('WV').getAttribute('aria-label'), /1960/);
get('#reset-state').onclick();
assert(!get('#map-tables').innerHTML.includes('/atlas/states/'));
assert.equal(document.activeElement, state('WV'));
assert.match(get('#map-status').textContent, /State selection cleared/);
const years = index.match(/id="year-range"[^>]*min="(\d+)"[^>]*max="(\d+)"/);
assert(years, 'Missing timeline bounds');
const first = Number(years[1]), last = Number(years[2]);
assert(last > first);
for (let year = first; year <= last; year++) {
  setYear(year);
  states();
  hasTable('years/' + year);
  assert.equal(get('#previous-year').disabled, year === first);
  assert.equal(get('#next-year').disabled, year === last);
}

// Intercept the public download in memory. No user files are written.
async function checkExport() {
  get('#download-sources').onclick();
  const data = JSON.parse(await download.text());
  assert.equal(data.length, sources.length);
  const approved = new Set(['id', 'title', 'publisher', 'kind', 'url', 'description', 'year', 'date', 'sourceDateLabel', 'profiles']);
  for (const record of data) {
    assert(record.id && record.title && /^https?:$/.test(new URL(record.url).protocol));
    for (const key of Object.keys(record)) assert(approved.has(key), 'Unexpected source export field ' + key);
  }
  console.log('Atlas keyboard checks passed for both maps, tabs, announcements, history, guide tables, navigation, ' +
    (last - first + 1) + ' years and ' + data.length + ' exported source records.');
}
checkExport().catch(error => { console.error(error); process.exitCode = 1; });
