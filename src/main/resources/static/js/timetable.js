const day = document.querySelector('#day');
const lessons = document.querySelector('#lessons-list');
const schedule = { Monday: [{time:'09:00–10:00', name:'Software Engineering', room:'B101'}, {time:'11:00–12:00', name:'Programming', room:'C205'}], Tuesday: [{time:'10:00–11:00', name:'Example lecture', room:'A104'}] };
function showLessons() {
    lessons.replaceChildren();
    const items = schedule[day.value] || [];
    if (!items.length) { lessons.textContent = 'No lectures scheduled'; return; }
    items.forEach(item => { const p = document.createElement('p'); p.textContent = `${item.time} — ${item.name}, ${item.room}`; lessons.append(p); });
}
day.addEventListener('change', showLessons);
showLessons();
document.querySelector('#updates').textContent = 'Example update: Programming has moved to room C205.';
