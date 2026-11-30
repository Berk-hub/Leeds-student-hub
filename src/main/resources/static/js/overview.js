const days = document.querySelectorAll('[data-day]');
const lessons = document.querySelector('#lessons');
const emptyDay = document.querySelector('#empty-day');
const heading = document.querySelector('#schedule-title');

days.forEach(day => {
    day.addEventListener('click', () => {
        days.forEach(item => {
            item.setAttribute('aria-pressed', String(item === day));
        });

        const monday = day.dataset.day === '0';

        lessons.hidden = !monday;
        emptyDay.hidden = monday;

        heading.textContent = monday
            ? "Today's timetable"
            : `${day.getAttribute('aria-label')} timetable`;
    });
});
