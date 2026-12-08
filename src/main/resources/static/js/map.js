const access = document.querySelector('#access');
const bike = document.querySelector('#bike');
const output = document.querySelector('#map-results');
const heading = document.querySelector('#building-name');
const description = document.querySelector('#building-description');
const markers = document.querySelectorAll('[data-building]');
const list = document.querySelector('#matching-buildings');
const count = document.querySelector('#match-count');
let selected = null;
const examples = {
    a: { name: 'Example Building A', description: 'An example teaching building.', access: 'Step-free entrance: east side. Lift: near main reception.', bike: 'Bike parking: by the east entrance.' },
    b: { name: 'Example Building B', description: 'An example classroom building.', access: 'Step-free main entrance. Lift: beside the foyer.', bike: 'Bike parking: beside the north entrance.' },
    c: { name: 'Example Building C', description: 'An example lecture building.', access: '', bike: '' },
    d: { name: 'Example Library D', description: 'An example library and study area.', access: 'Step-free entrance: east side. Lift: entrance hall.', bike: 'Bike parking: example stands outside the east entrance.' },
    e: { name: 'Example Learning Hub E', description: 'An example shared study and teaching space.', access: 'Step-free entrance: courtyard side. Lift: central lobby.', bike: 'Bike parking: example covered racks near the courtyard.' },
    f: { name: 'Example Student Centre F', description: 'An example student services building.', access: '', bike: 'Bike parking: example stands beside the entrance.' }
};
function draw() {
    const matches = Object.entries(examples).filter(([, item]) =>
        (!access.checked || item.access) && (!bike.checked || item.bike)
    );
    const ids = matches.map(([id]) => id);
    if (!ids.includes(selected)) selected = null;
    count.textContent = matches.length === 1 ? '1 matching building' : `${matches.length} matching buildings`;
    list.replaceChildren();
    markers.forEach(marker => {
        marker.hidden = !ids.includes(marker.dataset.building);
        marker.setAttribute('aria-pressed', String(marker.dataset.building === selected));
    });
    if (!matches.length) {
        const message = document.createElement('p');
        message.textContent = 'No buildings match these filters in the example data.';
        list.append(message);
    }
    matches.forEach(([id, item]) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'matching-building';
        button.textContent = item.name;
        button.setAttribute('aria-pressed', String(id === selected));
        button.addEventListener('click', () => { selected = id; draw(); });
        list.append(button);
    });
    output.replaceChildren();
    if (!selected) {
        heading.textContent = 'Choose a building';
        description.textContent = 'Select a matching building to see its example details.';
        return;
    }
    const item = examples[selected];
    heading.textContent = item.name;
    description.textContent = item.description;
    [item.access || 'Accessibility information unavailable', item.bike || 'No bike parking found in the available data'].forEach(message => {
        const p = document.createElement('p'); p.textContent = message; output.append(p);
    });
}
[access, bike].forEach(element => element.addEventListener('change', draw));
markers.forEach(marker => marker.addEventListener('click', () => { selected = marker.dataset.building; draw(); }));
draw();
