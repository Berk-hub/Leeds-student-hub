const data = window.hubData;
const page = document.body.dataset.page;

function node(tag, text, className) {
    const item = document.createElement(tag);
    if (text !== undefined && text !== null) item.textContent = text;
    if (className) item.className = className;
    return item;
}

function empty(container, message) {
    container.replaceChildren(node('p', message, 'empty-state'));
}

function renderTimetable() {
    const day = document.querySelector('#day-select');
    const selectedDay = new URLSearchParams(window.location.search).get('day');
    if (['0', '1', '2', '3', '4'].includes(selectedDay)) {
        day.value = selectedDay;
    }
    const list = document.querySelector('#timetable-list');
    const updates = document.querySelector('#timetable-updates');

    function draw() {
        const selected = Number(day.value);
        const lessons = data.lessons.filter(item => item.day === selected)
            .sort((a, b) => a.start.localeCompare(b.start));
        list.replaceChildren();
        updates.replaceChildren();
        if (!lessons.length) empty(list, 'No lectures scheduled.');
        lessons.forEach(item => {
            const card = node('article', null, 'demo-card');
            card.append(node('strong', `${item.start}–${item.end}`), node('h3', item.title),
                node('p', `${item.module} · ${item.room}`));
            const link = node('a', `Find room ${item.room} →`);
            link.href = `/rooms.html?q=${encodeURIComponent(item.room)}`;
            card.append(link);
            list.append(card);
        });
        const notices = data.updates.filter(item => item.day === selected);
        if (!notices.length) empty(updates, 'No recorded changes for this day.');
        notices.forEach(item => updates.append(node('p', `${item.module}: ${item.message}`, 'demo-card')));
    }
    day.addEventListener('change', draw);
    draw();
}

function renderMap() {
    const buildingSelect = document.querySelector('#building-select');
    const access = document.querySelector('#access-filter');
    const bike = document.querySelector('#bike-filter');
    const output = document.querySelector('#map-list');
    const diagram = document.querySelector('#campus-diagram');
    data.buildings.forEach(item => {
        const option = node('option', item.name);
        option.value = item.name;
        buildingSelect.append(option);
    });
    function draw() {
        output.replaceChildren();
        diagram.replaceChildren();
        const buildings = data.buildings.filter(item =>
            !buildingSelect.value || item.name === buildingSelect.value);
        buildings.forEach(item => {
            const marker = node('div', null, 'map-building');
            marker.append(node('strong', item.name));
            if (access.checked) marker.append(node('span', item.entrance && item.lift
                ? '♿ Step-free entrance · Lift' : 'Access details unavailable'));
            if (bike.checked) marker.append(node('span', item.bike
                ? '🚲 Bike stands' : 'Bike parking not listed'));
            diagram.append(marker);
            const card = node('article', null, 'demo-card');
            card.append(node('h2', item.name));
            if (access.checked) {
                card.append(node('h3', 'Step-free access and lifts'));
                card.append(node('p', item.entrance && item.lift
                    ? `${item.entrance}. ${item.lift}.`
                    : 'Accessibility information unavailable.'));
            }
            if (bike.checked) {
                card.append(node('h3', 'Bike parking'));
                card.append(node('p', item.bike || 'No bike parking found in the available data.'));
            }
            if (!access.checked && !bike.checked) card.append(node('p', 'Select a filter to see available facilities.'));
            output.append(card);
        });
    }
    [buildingSelect, access, bike].forEach(control => control.addEventListener('change', draw));
    draw();
}

function renderEvents() {
    const small = document.querySelector('#small-events');
    const output = document.querySelector('#event-list');
    function draw() {
        output.replaceChildren();
        const events = data.events.filter(item => !small.checked ||
            (item.size !== null && item.size <= 15));
        if (!events.length) empty(output, 'No matching events found.');
        events.forEach(item => {
            const card = node('article', null, 'demo-card');
            card.append(node('h2', item.title), node('p', `${item.day} · ${item.time} · ${item.place}`),
                node('p', item.size === null ? 'Group size not listed' : `Expected group size: ${item.size}`));
            output.append(card);
        });
    }
    small.addEventListener('change', draw);
    draw();
}

function renderSupport() {
    const form = document.querySelector('#support-form');
    const status = document.querySelector('#support-status');
    form.addEventListener('submit', event => {
        event.preventDefault();
        const message = form.elements.message;
        message.value = message.value.trim();

        if (message.value.length < 5) {
            status.textContent = 'Please enter a message of at least 5 characters.';
            message.focus();
            return;
        }

        if (!form.reportValidity()) {
            status.textContent = 'Please complete the required fields.';
            return;
        }
        try {
            const requests = JSON.parse(localStorage.getItem('hub-demo-requests') || '[]');
            if (!Array.isArray(requests)) throw new Error('Invalid saved requests');
            requests.push({
                topic: form.elements.topic.value,
                message: form.elements.message.value.trim(),
                savedAt: new Date().toISOString()
            });
            localStorage.setItem('hub-demo-requests', JSON.stringify(requests));
            form.reset();
            status.textContent = 'Your sample request was saved on this device. It was not sent to the university.';
        } catch (_) {
            status.textContent = 'Could not save your request on this device. Please try again.';
        }
    });
}

if (page === 'timetable') renderTimetable();
if (page === 'map') renderMap();
if (page === 'events') renderEvents();
if (page === 'support') renderSupport();
