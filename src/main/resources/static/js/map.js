const building = document.querySelector('#building');
const access = document.querySelector('#access');
const bike = document.querySelector('#bike');
const output = document.querySelector('#map-results');
const examples = {
    a: { access: 'Step-free entrance: north side. Lift: main lobby.', bike: 'Bike parking: example location near the entrance.' },
    b: { access: 'Step-free entrance: south side. Lift: reception.', bike: '' },
    c: { access: '', bike: '' }
};
function showLocations() {
    output.replaceChildren();
    const item = examples[building.value];
    const messages = [];
    if (access.checked) messages.push(item.access || 'Accessibility information unavailable');
    if (bike.checked) messages.push(item.bike || 'No bike parking found in the available data');
    if (!messages.length) messages.push('Select a filter to see example locations.');
    messages.forEach(message => { const p = document.createElement('p'); p.textContent = message; output.append(p); });
}
[building, access, bike].forEach(element => element.addEventListener('change', showLocations));
showLocations();
