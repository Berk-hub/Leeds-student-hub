const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
class Element {
    constructor() { this.checked = false; this.hidden = false; this.children = []; this.listeners = {}; this.dataset = {}; this.attributes = {}; this.textContent = ''; }
    addEventListener(name, handler) { this.listeners[name] = handler; }
    replaceChildren() { this.children = []; }
    append(item) { this.children.push(item); }
    setAttribute(name, value) { this.attributes[name] = value; }
}
function setup() {
    const e = Object.fromEntries(['access', 'bike', 'map-results', 'building-name', 'building-description', 'matching-buildings', 'match-count'].map(id => [id, new Element()]));
    const markers = ['a', 'b', 'c', 'd', 'e', 'f'].map(id => { const x = new Element(); x.dataset.building = id; return x; });
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../../main/resources/static/js/map.js'), 'utf8'), { document: { querySelector: selector => e[selector.slice(1)], querySelectorAll: () => markers, createElement: () => new Element() } });
    return { e, markers };
}
test('filters show only buildings matching all selected facilities', () => {
    const { e, markers } = setup();
    assert.equal(e['matching-buildings'].children.length, 6);
    e.access.checked = true; e.bike.checked = true; e.access.listeners.change();
    assert.equal(e['match-count'].textContent, '4 matching buildings');
    assert.deepEqual(markers.map(x => x.hidden), [false, false, true, false, false, true]);
});
test('selecting a result shows the building details', () => {
    const { e, markers } = setup();
    e.access.checked = true; e.bike.checked = true; e.access.listeners.change();
    e['matching-buildings'].children[2].listeners.click();
    assert.equal(e['building-name'].textContent, 'Example Library D');
    assert.match(e['map-results'].children[0].textContent, /east side/);
    assert.equal(markers[3].attributes['aria-pressed'], 'true');
});
test('selecting a different filter clears a building that no longer matches', () => {
    const { e, markers } = setup();
    markers[2].listeners.click();
    assert.equal(e['building-name'].textContent, 'Example Building C');
    assert.match(e['map-results'].children[0].textContent, /unavailable/);
    e.access.checked = true; e.access.listeners.change();
    assert.equal(e['building-name'].textContent, 'Choose a building');
    assert.equal(markers[2].hidden, true);
});
