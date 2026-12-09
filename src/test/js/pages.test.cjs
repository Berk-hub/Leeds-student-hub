const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const staticDir = path.resolve(__dirname, '../../main/resources/static');

class Element {
    constructor(tag = 'div') {
        this.tag = tag;
        this.children = [];
        this.text = '';
        this.value = '';
        this.checked = false;
        this.listeners = {};
    }
    set textContent(value) { this.text = String(value); this.children = []; }
    get textContent() { return this.text + this.children.map(child => child.textContent).join(' '); }
    append(...items) { this.children.push(...items); }
    replaceChildren(...items) { this.children = items; this.text = ''; }
    addEventListener(type, callback) { this.listeners[type] = callback; }
    dispatch(type) { this.listeners[type]({ preventDefault() {} }); }
    focus() { this.focused = true; }
    reset() { this.elements.topic.value = ''; this.elements.message.value = ''; }
    reportValidity() { return Boolean(this.elements.topic.value && this.elements.message.value.trim().length >= 5); }
}

function loadPage(page, selectors, search = '') {
    const elements = Object.fromEntries(selectors.map(selector => [selector, new Element()]));
    const saved = new Map();
    const context = {
        window: { location: { search } },
        URLSearchParams,
        document: {
            body: { dataset: { page } },
            querySelector: selector => elements[selector],
            createElement: tag => new Element(tag)
        },
        localStorage: {
            getItem: key => saved.get(key) ?? null,
            setItem: (key, value) => saved.set(key, value)
        },
        Date
    };
    for (const file of ['js/demo-data.js', 'js/pages.js']) {
        vm.runInNewContext(fs.readFileSync(path.join(staticDir, file), 'utf8'), context, { filename: file });
    }
    return { elements, saved };
}

test('timetable sorts classes and handles a day without lectures', () => {
    const { elements } = loadPage('timetable', ['#day-select', '#timetable-list', '#timetable-updates']);
    elements['#day-select'].value = '0';
    elements['#day-select'].dispatch('change');
    const list = elements['#timetable-list'];
    assert.equal(list.children.length, 3);
    assert.match(list.children[0].textContent, /09:00.*B101/);
    elements['#day-select'].value = '4';
    elements['#day-select'].dispatch('change');
    assert.match(list.textContent, /No lectures scheduled/);
});

test('map reports known access and explicitly handles missing access and bikes', () => {
    const { elements } = loadPage('map', ['#building-select', '#access-filter', '#bike-filter', '#map-list', '#campus-diagram']);
    const building = elements['#building-select'];
    building.value = 'Example Building C';
    elements['#access-filter'].checked = true;
    elements['#bike-filter'].checked = true;
    building.dispatch('change');
    assert.match(elements['#map-list'].textContent, /Accessibility information unavailable/);
    assert.match(elements['#map-list'].textContent, /No bike parking found/);
    assert.match(elements['#campus-diagram'].textContent, /Access details unavailable/);
    building.value = 'Example Building B';
    building.dispatch('change');
    assert.match(elements['#map-list'].textContent, /Step-free main entrance/);
    assert.match(elements['#map-list'].textContent, /Bike stands/);
});

test('small event filter excludes groups above 15 and unknown sizes', () => {
    const { elements } = loadPage('events', ['#small-events', '#event-list']);
    assert.equal(elements['#event-list'].children.length, 4);
    elements['#small-events'].checked = true;
    elements['#small-events'].dispatch('change');
    assert.equal(elements['#event-list'].children.length, 2);
    assert.match(elements['#event-list'].textContent, /Expected group size: 15/);
    assert.doesNotMatch(elements['#event-list'].textContent, /International Social|Walking Group/);
});

test('support request requires both fields and saves locally only on success', () => {
    const { elements, saved } = loadPage('support', ['#support-form', '#support-status']);
    const form = elements['#support-form'];
    form.elements = { topic: new Element(), message: new Element() };
    form.dispatch('submit');
    assert.match(elements['#support-status'].textContent, /at least 5 characters/);
    assert.equal(form.elements.message.focused, true);
    form.elements.message.value = 'Valid message';
    form.dispatch('submit');
    assert.match(elements['#support-status'].textContent, /required fields/);
    assert.equal(saved.size, 0);
    form.elements.topic.value = 'Campus';
    form.elements.message.value = 'Where is the room?';
    form.dispatch('submit');
    assert.match(elements['#support-status'].textContent, /saved on this device/);
    assert.equal(JSON.parse(saved.get('hub-demo-requests'))[0].topic, 'Campus');
});

test('timetable opens the day supplied in the URL', () => {
    const { elements } = loadPage('timetable', ['#day-select', '#timetable-list', '#timetable-updates'], '?day=4');
    assert.equal(elements['#day-select'].value, '4');
    assert.match(elements['#timetable-list'].textContent, /No lectures scheduled/);
});
