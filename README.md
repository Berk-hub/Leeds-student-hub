# Leeds Student Hub

COMP2850 mini-project: a responsive student hub prototype built with Kotlin, Ktor, HTML, CSS and JavaScript.

## Run

Install JDK 21, then from this directory run:

```sh
./gradlew run
```

Open <http://localhost:8080>. The room finder API is available at `/api/rooms?q=B101`.

## Tests

```sh
./gradlew test
node --test src/test/js/pages.test.cjs
```

The Kotlin tests cover the room finder service and API. The JavaScript tests cover timetable ordering and empty days, campus facilities and missing data, the 15-person event filter, and support form validation and local saving.

## Features and data

- **Study spaces:** example opening hours and filters for quiet areas and power sockets; favourites are stored in the same browser.
- **Room finder:** searches sample CSV room records by number or building. All sample rooms except A203 have a schematic floor plan with the selected room marked. A203 shows the building and floor with an unavailable-plan message.
- **Timetable:** sample Monday–Friday lessons, room links, written changes and an empty-day message.
- **Campus facilities:** an illustrative building layout with filters for step-free entrances, lifts and bike parking; unknown facilities are clearly marked.
- **Society events:** sample dated events with a small-group filter for 15 people or fewer. Events with unknown size are excluded from that filter.
- **Support:** FAQs and a link to the University's official Student Information Service. The example request form saves to browser `localStorage` only and sends nothing to the University.

All rooms, schedules, facility locations and events in the prototype are **illustrative**. Do not use them for real navigation, bookings or support. The support contact link, email and hours point to the University's published information; verify them on its official page before relying on them. There is no login or live University integration.

The original planning documents are under `docs/`. The room finder data is in `src/main/resources/data/rooms.csv`; the other example records are in `src/main/resources/static/js/demo-data.js`.
