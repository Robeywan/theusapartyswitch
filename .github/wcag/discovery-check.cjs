'use strict';

// Render the real party and question records offline. Exercise focus decisions
// made by our handlers, leaving native dialog behavior and layout to browser tests.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = name => fs.readFileSync(path.join(__dirname, '..', '..', name), 'utf8');
const nodes = new Map();
const get = selector => {
  if (!nodes.has(selector)) nodes.set(selector, new Element());
  return nodes.get(selector);
};
class Element {
  constructor(tag = 'button', dataset = {}) {
    this.tagName = tag.toUpperCase();
    this.attributes = {};
    this.dataset = dataset;
    this.listeners = {};
    this.classList = {add(){}, remove(){}};
    this.value = this.innerHTML = '';
    this.selectedOptions = [];
    this.children = [];
  }
  setAttribute(k,v) { this.attributes[k] = v; }
  removeAttribute(k) { delete this.attributes[k]; }
  hasAttribute(k) { return Object.hasOwn(this.attributes,k); }
  addEventListener(k,fn) { (this.listeners[k] ||= []).push(fn); }
  emit(type, target = this, options = {}) {
    const e = {type, currentTarget:this, target, preventDefault(){}, ...options};
    this['on'+type]?.(e);
    for (const listener of this.listeners[type] || []) listener(e);
  }
  append(el) { this.children.push(el); }
  prepend(el) { this.children.unshift(el); }
  replaceChildren() { this.innerHTML = ''; this.children = []; }
  contains(el) { return this.children.includes(el); }
  closest(selector) {
    if (selector === '[data-ask-cite]') return this.dataset.askCite ? this : null;
    if (selector === 'button') return this.tagName === 'BUTTON' ? this : null;
    return this;
  }
  querySelector(selector) {
    if (selector === 'h2 a, [data-party-clear]') return this.querySelectorAll('h2 a')[0];
    return null;
  }
  querySelectorAll(selector) {
    if (selector === '.ask-source-card') return this.innerHTML.match(/class="ask-source-card"/g) || [];
    if (selector === 'h2 a' || selector === '[data-party-open]') {
      this.children = Array.from(this.innerHTML.matchAll(/<h2><a data-party-open="([^"]+)"/g),
        m => new Element('a',{partyOpen:m[1]}));
    }
    return this.children;
  }
  focus() { document.activeElement = this; }
  reportValidity() {}
  setCustomValidity(s) { this.error = s; }
  scrollIntoView() {}
  select() { this.selected = true; }
  remove() {}
  showModal() { this.open = true; }
  // Dispatch close separately, as in browsers where it arrives after navigation.
  close() { this.open = false; }
}
const document = Object.assign(new Element('document'), {
  body: new Element('body'), querySelector:get, getElementById:id=>get('#'+id),
  createElement:tag=>new Element(tag)
});
const window = {addEventListener(){},requestAnimationFrame:fn=>fn()};
const context = vm.createContext({window, document, location:{hash:''}, URLSearchParams, URL});
for (const name of ['data', 'updates-data', 'election-review', 'companion-data', 'profile-research', 'directory-additions',
  'local-parties', 'profile-evidence', 'assets/elections/history', 'assets/elections/compare','assets/elections/midterm-data','assets/elections/general-data','assets/elections/congress','assets/elections/special-data','assets/elections/special', 'source-labels', 'parties', 'questions-data', 'updates-questions', 'questions-engine', 'questions']) {
  vm.runInContext(read(name+'.js'), context, {filename:name+'.js'});
}
const directory = window.ATLAS_PARTY_DIRECTORY;
const profiles = window.ATLAS_COMPANION.profiles;
const results = get('#party-results');
const button = attr => { const b = new Element(); b.setAttribute(attr,''); return b; };
const assertFocus = selector => assert.equal(document.activeElement, get(selector), 'Expected focus on '+selector);
window.ATLAS_NAV = {
  directoryChanged(){},
  jumpToYear(){get('#period-title').focus();},
  openParty(id) {
    directory.selectProfile(id);
    directory.render();
    get(id ? '#party-profile-title' : '#party-search').focus();
  }
};
const html = read('index.html');
assert(html.includes('interaction.css') && html.indexOf('discovery-access.css') > html.indexOf('interaction.css'),
  'Load the directory and question accessibility styles after interaction.css');
const styles = read('discovery-access.css');
assert.match(styles,/prefers-reduced-motion:\s*reduce/);
assert.match(styles,/forced-colors:\s*active/);
assert.match(html, /id="party-result-count"[^>]*role="status"/);
assert.match(html, /<dialog id="ask-dialog"[^>]*aria-labelledby="ask-title"/);
assert.match(html, /<label[^>]*for="ask-input"/);
assert.match(html, /id="ask-status"[^>]*role="status"/);
assert.match(html, /id="ask-error"[^>]*role="alert"/);
assert.match(html, /id="ask-input-note"[^>]*>[^<]*600/);

directory.render();
assert.equal(get('#party-search').attributes['aria-controls'], 'party-results');
assert.equal(get('#party-search').attributes['aria-describedby'], 'party-search-help');
assert(get('#party-filters').children.some(node =>
  node.id === 'party-search-help' && node.textContent.includes('Enter') && node.className !== 'sr-only'));
assert.equal(get('#party-more').attributes['aria-controls'], 'party-results');
assert.equal(results.attributes.role, 'region');
assert.match(get('#party-result-count').textContent, /Showing 18 of /);
assert.equal(results.querySelectorAll('h2 a').length,18);
assert.match(results.innerHTML, /data-party-evidence href="[^"]+#evidence"/);
const theme=get('#party-section');
theme.value=profiles[0].sectionId;
theme.selectedOptions=[{textContent:'The complete theme name'}];
theme.emit('change');
assert.match(get('#party-result-count').textContent,/The complete theme name/);
assert.match(get('#party-themes').innerHTML,/aria-label="[^"]+ profiles" aria-pressed=/);
theme.value='all';
theme.emit('change');
get('#party-search').focus();
get('#party-search').emit('keydown',get('#party-search'),{key:'Enter',isComposing:true});
assertFocus('#party-search');
get('#party-search').emit('keydown',get('#party-search'),{key:'Enter'});
assert.equal(document.activeElement.dataset.partyOpen,profiles[0].id);
document.emit('click',button('data-party-more'));
assert.equal(document.activeElement.dataset.partyOpen,profiles[18].id);
const startingLink = document.activeElement;
document.emit('click',startingLink);
assertFocus('#party-profile-title');
const firstCite = new Element('button',{partyCite:profiles[18].sourceIds[0]});
document.emit('click',firstCite);
assertFocus('#directory-source-'+firstCite.dataset.partyCite);
document.activeElement.children.at(-1).emit('click');
assert.equal(document.activeElement,firstCite);
document.emit('click',button('data-party-back'));
assert.equal(document.activeElement.dataset.partyOpen,profiles[18].id);
assert.notEqual(document.activeElement,startingLink);
get('#party-search').value = 'unlikely phrase with no matching profiles';
get('#party-search').emit('input');
assert.match(results.innerHTML, /No matching profiles/);
document.emit('click',button('data-party-clear'));
assertFocus('#party-search');
assert.equal(get('#party-search').value,'');
const evidenceLink = new Element('a',{partyOpen:profiles[0].id});
evidenceLink.setAttribute('data-party-evidence','');
document.emit('click',evidenceLink);
assertFocus('#sources-title');
document.emit('click',button('data-party-back'));
for (const p of profiles) {
  const profile = directory.profileHTML(p);
  assert.match(profile, /<h1 id="party-profile-title" tabindex="-1">/);
  assert.match(profile, /id="sources-title" tabindex="-1"/);
  const ids = [...profile.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(ids.length,new Set(ids).size,p.id);
  for (const [,id] of profile.matchAll(/data-party-cite="([^"]+)"/g)) {
    assert(profile.includes('id="directory-source-'+id+'"'),p.id+' lacks target '+id);
    assert(profile.includes('aria-labelledby="directory-title-'+id+'"'),id);
    assert(profile.includes('id="directory-title-'+id+'"'),id);
    assert(profile.includes('aria-label="['+id+'] '),id);
  }
}

const dialog=get('#ask-dialog'), launcher=get('#ask-launcher'), input=get('#ask-input');
const answer=get('#ask-result');
const ask = text => {input.value=text;get('#ask-form').emit('submit');};
const focusTarget=new Element('button');
launcher.getBoundingClientRect=()=>({left:260,right:305,top:490,bottom:535});
focusTarget.getBoundingClientRect=()=>({left:160,right:300,top:480,bottom:510});
focusTarget.focus();
document.emit('focusin',focusTarget);
assert(launcher.hasAttribute('data-overlap'));
launcher.focus();
document.emit('focusin',launcher);
assert(!launcher.hasAttribute('data-overlap'));
focusTarget.focus();
document.emit('focusin',focusTarget);
focusTarget.getBoundingClientRect=()=>({left:160,right:300,top:330,bottom:360});
document.emit('scroll');
assert(!launcher.hasAttribute('data-overlap'));
const checkSources = () => {
  for (const [,id] of answer.innerHTML.matchAll(/data-ask-cite="([^"]+)"/g)) {
    assert(answer.innerHTML.includes('id="ask-source-'+id+'"'), 'Missing source '+id);
    assert(answer.innerHTML.includes('aria-label="['+id+'] '), 'Missing citation name '+id);
  }
};
launcher.emit('click');
assertFocus('#ask-input');
assert.equal(launcher.attributes['aria-expanded'],'true');
ask('   ');
assert(input.error);
assert.equal(input.attributes['aria-invalid'],'true');
assert.equal(get('#ask-error').textContent,input.error);
assert(get('#ask-result').hidden);
input.emit('input');
assert.equal(input.error,'');
assert(!input.attributes['aria-invalid']);
assert.equal(get('#ask-error').textContent,'');
input.maxLength=600;
input.value='a'.repeat(600);
input.emit('input');
assert.match(input.attributes['aria-describedby'],/ask-limit/);
const limitNote=get('#ask-form').children.find(child=>child.id==='ask-limit');
assert.match(limitNote.textContent,/600 characters/);
input.value='a';
input.emit('input');
assert.equal(limitNote.textContent,'');
assert.equal(input.attributes['aria-describedby'],'ask-input-note');
ask('<unmatched input> 2099');
assert(!answer.innerHTML.includes('<unmatched input>'));
assert.match(answer.innerHTML,/id="ask-answer-title" tabindex="-1"/);
assertFocus('#ask-answer-title');
checkSources();
for(const question of ['Civil War', 'The Constitution and party coalitions', 'Abraham Lincoln 1858']) {
  ask(question);
  checkSources();
}
for (const q of window.ATLAS_QUESTIONS) {
  dialog.emit('click',new Element('button',{askAnswer:q.id}));
  assertFocus('#ask-answer-title');
  assert.match(answer.innerHTML,/<h3 id="ask-answer-title" tabindex="-1">/);
  assert(answer.innerHTML.includes('class="ask-source-card"'),q.id);
  assert(answer.innerHTML.includes('data-ask-again'));
  checkSources();
}
ask('Did the parties switch?');
const id=answer.innerHTML.match(/data-ask-cite="([^"]+)"/)[1];
const cite=new Element('a',{askCite:id});
dialog.emit('click',cite);
assertFocus('#ask-source-'+id);
document.activeElement.children.at(-1).emit('click');
assert.equal(document.activeElement,cite);
dialog.emit('click',button('data-ask-again'));
assertFocus('#ask-input');
dialog.emit('click',new Element('button',{askYear:'1964'}));
dialog.emit('close');
assertFocus('#period-title');
assert.equal(launcher.attributes['aria-expanded'],'false');
launcher.emit('click');
dialog.emit('click',new Element('button',{askProfile:profiles[0].id}));
dialog.emit('close');
assertFocus('#party-profile-title');
launcher.emit('click');
get('#ask-close').emit('click');
dialog.emit('close');
assertFocus('#ask-launcher');
launcher.emit('click');
get('.ask-body').children.find(b=>b.className==='ask-finish').emit('click');
assert(!dialog.open);
dialog.emit('close');
assertFocus('#ask-launcher');
console.log('Checked party and question focus, labels and citation links across',
  profiles.length,'profiles and',window.ATLAS_QUESTIONS.length,'prepared answers.');
