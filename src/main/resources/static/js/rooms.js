const form = document.querySelector('#room-form');
const input = document.querySelector('#room-query');
const button = document.querySelector('#search-button');
const status = document.querySelector('#search-status');
const results = document.querySelector('#room-results');

// Schematic sample plans, grouped by building and floor.
// A203 intentionally has no plan to demonstrate the missing-plan case.
const floorPlans = {
    'Example Building A': {
        0: ['A001'],
        1: ['A104'],
        2: ['A203']
    },
    'Example Building B': {
        1: ['B101', 'B102'],
        2: ['B201']
    },
    'Example Building C': {
        2: ['C205', 'C206']
    }
};

function createElement(tag, text, className) {
    const element = document.createElement(tag);

    if (text) {
        element.textContent = text;
    }

    if (className) {
        element.className = className;
    }

    return element;
}

function floorName(floor) {
    if (floor === 0) {
        return 'Ground floor';
    }

    if (floor < 0) {
        return `Basement ${Math.abs(floor)}`;
    }

    return `Floor ${floor}`;
}

function createFloorPlan(room) {
    const details = document.createElement('details');

    details.append(
        createElement('summary', 'View floor plan')
    );

    const plan = createElement('div', '', 'floor-plan');

    const planRooms = floorPlans[room.building][room.floor];
    plan.append(createElement('div', 'stairs', 'plan-room'));
    planRooms.forEach(number => {
        const selected = number === room.number;

        const cell = createElement(
            'div',
            selected ? `${number} (selected)` : number,
            selected ? 'plan-room selected' : 'plan-room'
        );

        plan.append(cell);
    });

        plan.append(createElement('div', 'Lift', 'plan-room'));
        plan.append(createElement('div', 'Lobby → Corridor', 'plan-corridor'));
    

    details.append(plan);

    details.append(
        createElement(
            'p',
            'Illustrative floor plan. Not for navigation.',
            'plan-note'
        )
    );

    return details;
}

function createRoomResult(room) {
    const card = createElement(
        'article', '', 'room-result'
    );

    card.append(
        createElement('h2', room.number),
        createElement('p', room.building),
        createElement('p', floorName(room.floor))
    );

    const hasPlan = floorPlans[room.building]?.[room.floor]
        ?.includes(room.number) === true;

    if (hasPlan) {
        card.append(createFloorPlan(room));
    } else {
        card.append(
            createElement(
                'p',
                'Floor plan currently unavailable.',
                'plan-note'
            )
        );
    }

    return card;
}

async function searchRooms(query) {
    if (button.disabled) {
        return;
    }

    const term = query.trim();

    results.replaceChildren();

    if (!term || term.length > 80) {
        status.textContent =
            'Enter a search between 1 and 80 characters.';
        return;
    }

    button.disabled = true;
    input.readOnly = true;
    button.textContent = 'Searching...';

    status.textContent = 'Searching for rooms...';
    results.setAttribute('aria-busy', 'true');

    const controller = new AbortController();

    const timeout = setTimeout(() => {
        controller.abort();
    }, 10000);

    try {
        const parameters = new URLSearchParams({
            q: term
        });

        const response = await fetch(
            `/api/rooms?${parameters}`,
            {
                headers: {
                    Accept: 'application/json'
                },
                signal: controller.signal
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const rooms = await response.json();

        if (!Array.isArray(rooms)) {
            throw new Error('Invalid response');
        }

        if (rooms.length === 0) {
            status.textContent =
                'Room not found. Try another room or building.';
            return;
        }

        status.textContent = rooms.length === 1
            ? '1 room found'
            : `${rooms.length} rooms found`;

        rooms.forEach(room => {
            results.append(createRoomResult(room));
        });

    } catch (error) {
        results.replaceChildren();

        status.textContent =
            error.name === 'AbortError'
                ? 'The search took too long. Please try again.'
                : 'Unable to search right now. Please try again.';

        console.error('Room search failed:', error);

    } finally {
        clearTimeout(timeout);

        button.disabled = false;
        input.readOnly = false;
        button.textContent = 'Search';

        results.setAttribute('aria-busy', 'false');
    }
}

form.addEventListener('submit', event => {
    event.preventDefault();

    if (button.disabled) {
        return;
    }

    const url = new URL(window.location.href);
    url.searchParams.set('q', input.value.trim());

    window.history.replaceState(null, '', url);

    searchRooms(input.value);
});

const initialQuery = new URLSearchParams(
    window.location.search
).get('q');

if (initialQuery !== null) {
    input.value = initialQuery;
    searchRooms(initialQuery);
}
