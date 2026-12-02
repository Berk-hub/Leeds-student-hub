const events = [
    { name: 'Example board games', date: 'Monday, 14:00', location: 'Example room A', size: 12 },
    { name: 'Example film night', date: 'Wednesday, 18:00', location: 'Example room B', size: 30 },
    { name: 'Example craft session', date: 'Friday, 12:00', location: 'Example room C', size: null }
];
const small = document.querySelector('#small');
const results = document.querySelector('#event-results');
function showEvents() {
    results.replaceChildren();
    const matches = events.filter(event => !small.checked || (event.size !== null && event.size <= 15));
    if (!matches.length) { results.textContent = 'No matching events found'; return; }
    matches.forEach(event => { const p = document.createElement('p'); p.textContent = `${event.name} — ${event.date}, ${event.location}; group size: ${event.size ?? 'unknown'}`; results.append(p); });
}
small.addEventListener('change', showEvents);
showEvents();
