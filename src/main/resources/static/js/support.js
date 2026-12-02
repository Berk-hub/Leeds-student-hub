const details = { study: 'Example hours: Monday–Friday 09:00–17:00. Contact: example@example.com. FAQ: Ask about study skills and coursework support.', wellbeing: 'Example hours: Monday–Friday 10:00–16:00. Contact: example@example.com. FAQ: Ask about wellbeing services.' };
const service = document.querySelector('#service');
const info = document.querySelector('#service-details');
function showService() { info.textContent = details[service.value]; }
service.addEventListener('change', showService);
showService();
document.querySelector('#support-form').addEventListener('submit', event => {
    event.preventDefault();
    const name = document.querySelector('#request-name');
    const message = document.querySelector('#request-message');
    const status = document.querySelector('#support-status');
    const missing = [];
    if (!name.value.trim()) missing.push('name');
    if (!message.value.trim()) missing.push('request');
    if (missing.length) { status.textContent = `Please enter: ${missing.join(' and ')}.`; return; }
    try {
        const requests = JSON.parse(localStorage.getItem('demo-support-requests') || '[]');
        if (!Array.isArray(requests)) throw new Error('Invalid stored data');
        requests.push({ service: service.value, name: name.value.trim(), message: message.value.trim() });
        localStorage.setItem('demo-support-requests', JSON.stringify(requests));
        status.textContent = 'Demo request saved in this browser. It was not sent to the university.';
        event.target.reset(); showService();
    } catch (error) { status.textContent = 'Unable to save the request in this browser. Please try again.'; }
});
