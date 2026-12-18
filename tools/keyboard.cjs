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
  }
  get innerHTML() { return this.html; }

  append(child) { this.children.push(child); }
  contains(child) { return this.children.includes(child); }
  after(child) { this.following = child; }
  insertAdjacentHTML(position, html) { this.adjacent = html; }
  scrollIntoView() {}
  click() {}
  remove() { this.isConnected = false; }

  querySelector(selector) {
    const state = selector.match(/^\[data-state="([A-Z]+)"\]$/);
    if (state) return this.children.find(child => child.dataset.state === state[1]);
    return get(selector);
  }
  querySelectorAll(selector) { return groups.get(selector) || []; }
  closest() { return this; }
  matches(selector) {
    if (selector === 'a') return this.name === 'a';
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

const window = {scrollTo() {}, matchMedia() { return {matches: true}; }, addEventListener() {}};
const context = vm.createContext({
  window, document, location, Blob, URLSearchParams, setTimeout() {}, clearInterval() {},
  URL: class extends URL {
    static createObjectURL(blob) { download = blob; return 'blob:test'; }
  },
  history: {pushState() {}, replaceState(state, title, url) { location.hash = url; }}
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
}

// Presidential and comparison layers must retain controls across redraws.
setYear(1964);
state('WV').focus();
selectFocused('WV', ' ');
const changes = modes.find(item => item.dataset.mapmode === 'changes');
click(changes);
assert.equal(changes.getAttribute('aria-pressed'), 'true');
hasTable('years/1960');
hasTable('years/1964');
assert.match(state('WV').getAttribute('aria-label'), /1960/);
get('#reset-state').onclick();
assert(!get('#map-tables').innerHTML.includes('/atlas/states/'));
assert.equal(document.activeElement, state('WV'));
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
  console.log('Atlas keyboard checks passed for both maps, tabs, navigation, ' +
    (last - first + 1) + ' years and ' + data.length + ' exported source records.');
}
checkExport().catch(error => { console.error(error); process.exitCode = 1; });
