const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
class Element {
    constructor() { this.checked = false; this.children = []; this.listeners = {}; this.textContent = ''; this.attributes = {}; }
    addEventListener(name, handler) { this.listeners[name] = handler; }
    replaceChildren() { this.children = []; }
    append(...items) { this.children.push(...items); }
    setAttribute(name, value) { this.attributes[name] = value; }
}
function setup(initial = {}, failSave = false) {
    const elements = Object.fromEntries(['quiet-filter', 'power-filter', 'favourites-filter', 'study-results', 'study-status', 'storage-status'].map(id => [id, new Element()]));
    const storage = { ...initial };
    const context = { document: { querySelector: selector => elements[selector.slice(1)], createElement: () => new Element() }, localStorage: { getItem: key => storage[key] ?? null, setItem: (key, value) => { if (failSave) throw Error('unavailable'); storage[key] = value; } } };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../../main/resources/static/js/study.js'), 'utf8'), context);
    return { elements, storage };
}
test('filters combine quiet and sockets and show opening hours', () => {
    const { elements: e } = setup();
    e['quiet-filter'].checked = true; e['power-filter'].checked = true; e['quiet-filter'].listeners.change();
    assert.equal(e['study-results'].children.length, 3);
    assert.match(e['study-results'].children[0].children[1].textContent, /Opening hours:/);
});
test('favourites persist, filter, and can be removed', () => {
    const { elements: e, storage } = setup();
    e['study-results'].children[0].children[2].listeners.click();
    assert.equal(storage['study-favourites'], '["a"]');
    const reloaded = setup(storage).elements;
    reloaded['favourites-filter'].checked = true; reloaded['favourites-filter'].listeners.change();
    assert.equal(reloaded['study-results'].children.length, 1);
    assert.equal(reloaded['study-results'].children[0].children[2].attributes['aria-pressed'], 'true');
    reloaded['study-results'].children[0].children[2].listeners.click();
    assert.equal(reloaded['study-status'].textContent, 'No study spaces found.');
});
test('reports when favourites cannot be saved', () => {
    const { elements: e } = setup({}, true);
    e['study-results'].children[0].children[2].listeners.click();
    assert.match(e['storage-status'].textContent, /Unable to save/);
});
