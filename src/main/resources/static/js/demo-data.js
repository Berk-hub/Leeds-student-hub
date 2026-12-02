// Illustrative records for the student project. No live university data is used.
window.hubData = {
    lessons: [
        { day: 0, start: '09:00', end: '10:00', title: 'Software Engineering', module: 'COMP2850', room: 'B101' },
        { day: 0, start: '11:00', end: '12:00', title: 'Programming', module: 'Sample module', room: 'C205' },
        { day: 0, start: '14:00', end: '15:00', title: 'Algorithms', module: 'Sample module', room: 'A104' },
        { day: 1, start: '10:00', end: '11:00', title: 'Web Development', module: 'COMP2850', room: 'B102' },
        { day: 2, start: '13:00', end: '14:00', title: 'Software Engineering Lab', module: 'COMP2850', room: 'B201' },
        { day: 3, start: '09:00', end: '10:00', title: 'Data Structures', module: 'Sample module', room: 'A203' }
    ],
    updates: [
        { day: 2, module: 'COMP2850', message: 'Sample update: lab room changed to B201.' }
    ],
    buildings: [
        { name: 'Example Building A', entrance: 'Step-free entrance on the east side', lift: 'Lift near main reception', bike: 'Bike stands by the east entrance' },
        { name: 'Example Building B', entrance: 'Step-free main entrance', lift: 'Lift beside the foyer', bike: 'Bike stands beside the north entrance' },
        { name: 'Example Building C', entrance: null, lift: null, bike: null }
    ],
    events: [
        { title: 'Board Games Evening', day: '7 Dec 2026', time: '18:00', place: 'Sample Union Room 1', size: 12 },
        { title: 'Coding Society Meetup', day: '9 Dec 2026', time: '17:30', place: 'Sample Union Room 2', size: 15 },
        { title: 'International Social', day: '11 Dec 2026', time: '19:00', place: 'Sample Union Hall', size: 40 },
        { title: 'Walking Group', day: '12 Dec 2026', time: '11:00', place: 'Sample campus meeting point', size: null }
    ]
};
