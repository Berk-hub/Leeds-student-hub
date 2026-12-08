const days = document.querySelectorAll('[data-day]');
const lessons = document.querySelector('#lessons');
const emptyDay = document.querySelector('#empty-day');
const heading = document.querySelector('#schedule-title');

function showDay(day) {
    const number = Number(day.dataset.day);
    document.querySelector('#full-timetable').href = `/timetable.html?day=${number}`;
    days.forEach(item => item.setAttribute('aria-pressed', String(item === day)));
    heading.textContent = `${day.getAttribute('aria-label')}'s sample timetable`;
    lessons.replaceChildren();
    const matching = window.hubData.lessons.filter(item => item.day === number)
        .sort((a, b) => a.start.localeCompare(b.start));
    emptyDay.hidden = matching.length > 0;
    matching.forEach(item => {
        const article = document.createElement('article');
        article.className = 'lesson';
        const time = document.createElement('div');
        time.className = 'time';
        const start = document.createElement('b');
        start.textContent = item.start;
        time.append(start, document.createTextNode(item.end));
        const details = document.createElement('div');
        const title = document.createElement('h3');
        title.textContent = item.title;
        const info = document.createElement('p');
        info.textContent = `${item.module} · ${item.room}`;
        details.append(title, info);
        const link = document.createElement('a');
        link.className = 'roomlink';
        link.href = `/rooms.html?q=${encodeURIComponent(item.room)}`;
        link.setAttribute('aria-label', `Find room ${item.room}`);
        link.textContent = 'Find room →';
        article.append(time, details, link);
        lessons.append(article);
    });
}

days.forEach(day => day.addEventListener('click', () => showDay(day)));
showDay(days[0]);
