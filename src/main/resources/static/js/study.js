const spaces = [
    { id: 'a', name: 'Example Study Room A', hours: 'Monday–Friday, 09:00–17:00', quiet: true, power: true },
    { id: 'b', name: 'Example Study Room B', hours: 'Monday–Friday, 10:00–18:00', quiet: true, power: false },
    { id: 'c', name: 'Example Study Room C', hours: 'Monday–Friday, 08:00–16:00', quiet: false, power: true },
    { id: 'd', name: 'Example Library D', hours: 'Monday–Saturday, 08:00–20:00', quiet: true, power: true },
    { id: 'e', name: 'Example Learning Hub E', hours: 'Monday–Friday, 09:00–18:00', quiet: false, power: true },
    { id: 'f', name: 'Example Reading Room F', hours: 'Monday–Friday, 10:00–17:00', quiet: true, power: false },
    { id: 'g', name: 'Example Study Centre G', hours: 'Monday–Sunday, 10:00–19:00', quiet: true, power: true }
];
const quiet = document.querySelector('#quiet-filter');
const power = document.querySelector('#power-filter');
const favouritesOnly = document.querySelector('#favourites-filter');
const results = document.querySelector('#study-results');
const status = document.querySelector('#study-status');
const storageStatus = document.querySelector('#storage-status');
let favourites = [];
try {
    const saved = JSON.parse(localStorage.getItem('study-favourites') || '[]');
    if (Array.isArray(saved)) favourites = saved.filter(id => typeof id === 'string');
} catch (error) {
    storageStatus.textContent = 'Saved favourites are unavailable in this browser.';
}
function render() {
    const matching = spaces.filter(space =>
        (!quiet.checked || space.quiet) && (!power.checked || space.power) &&
        (!favouritesOnly.checked || favourites.includes(space.id))
    );
    results.replaceChildren();
    status.textContent = matching.length ? matching.length === 1 ? '1 example space found.' : `${matching.length} example spaces found.` : 'No study spaces found.';
    matching.forEach(space => {
        const article = document.createElement('article');
        article.className = 'study-card';
        const title = document.createElement('h3');
        const details = document.createElement('p');
        const button = document.createElement('button');
        title.textContent = space.name;
        details.textContent = `Opening hours: ${space.hours} · Quiet area: ${space.quiet ? 'Yes' : 'No'} · Power sockets: ${space.power ? 'Yes' : 'No'}`;
        const saved = favourites.includes(space.id);
        button.type = 'button';
        button.className = 'study-favourite';
        button.setAttribute('aria-pressed', String(saved));
        button.textContent = saved ? 'Remove favourite' : 'Add to favourites';
        button.setAttribute('aria-label', `${button.textContent}: ${space.name}`);
        button.addEventListener('click', () => {
            favourites = saved ? favourites.filter(id => id !== space.id) : [...favourites, space.id];
            try {
                localStorage.setItem('study-favourites', JSON.stringify(favourites));
                storageStatus.textContent = 'Favourites saved in this browser.';
            } catch (error) {
                storageStatus.textContent = 'Unable to save favourites; they will be lost when you leave.';
            }
            render();
        });
        article.append(title, details, button);
        results.append(article);
    });
}
[quiet, power, favouritesOnly].forEach(filter => filter.addEventListener('change', render));
render();
