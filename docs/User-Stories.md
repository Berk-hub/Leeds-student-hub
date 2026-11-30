# User stories and acceptance criteria

These stories are from our Portfolio 1.7. See [Personas](Personas.md) for the users they are based on.

## 1. Room finder (Deniz)

As a new international student, I want to search for my classroom and see where it is on a floor plan so that I can get to lectures without getting lost.

**Acceptance criteria**

- Happy path: Given a room with a floor plan, when I search for its number, then I can see the building, floor and the room marked on the plan.
- Sad path: Given a room number that is not listed, when I search for it, then I see a "Room not found" message.
- Missing plan: Given a room with no floor plan, when I search for it, then I still see its building and floor and a message saying the plan is unavailable.

## 2. Accessible campus map (Emily)

As a wheelchair user, I want to find step-free entrances and lifts on the campus map so that I can plan how to get into buildings.

**Acceptance criteria**

- Happy path: Given recorded entrance and lift locations, when I use the accessibility filter, then the map shows those locations and their details.
- Sad path: Given a building with no confirmed accessibility details, when I view it, then I see "Accessibility information unavailable".

## 3. Written timetable updates (Alex)

As a deaf student, I want to see lecture changes in writing so that I do not miss updates that might be announced verbally.

**Acceptance criteria**

- Happy path: Given a recorded lecture change, when I open my timetable, then I see the affected lecture and its new time or room, or a cancellation message.
- Sad path: Given that timetable updates cannot be loaded, when I open the updates, then I see a message saying the information is unavailable.

## 4. Bike parking (Oliver)

As a student who cycles to campus, I want to find bike parking on the map so that I can park near my lectures.

**Acceptance criteria**

- Happy path: Given listed bike parking near a building, when I select that building and the bike parking filter, then the map shows those parking locations.
- Sad path: Given no listed bike parking near the selected building, when I use the filter, then I see "No bike parking found in the available data".

## 5. Society events (Sophie)

As a student with social anxiety, I want to filter events by group size so that I can find smaller events where I feel more comfortable.

**Acceptance criteria**

- Happy path: Given events with different expected group sizes, when I select the small group filter, then I only see events for 15 people or fewer with their date and location.
- Sad path: Given no events that match the filter, when I apply it, then I see "No matching events found".
- Unknown size: Given an event with no group size listed, when I use the small group filter, then it is not shown as a small event.

## 6. Student support (Deniz and Sophie)

As a student who prefers written information, I want to find FAQs, opening hours and send a written support request so that I can get help without visiting a support office.

**Acceptance criteria**

- Service information: Given available service details, when I select a support service, then I can see its FAQs, contact details and opening hours.
- Happy path: Given a completed support form, when I submit it, then I see a message confirming that the request was saved.
- Sad path: Given a missing required field, when I submit the form, then I see which information is missing and the request is not saved.

## 7. Daily timetable (Deniz)

As a first-year international student, I want to check my daily timetable on my phone so that I know when and where my classes are.

**Acceptance criteria**

- Happy path: Given lectures on the selected day, when I view my timetable, then I see the lectures in time order with their times and rooms.
- Sad path: Given no lectures on the selected day, when I view my timetable, then I see "No lectures scheduled".

## Plan for the first version

The room finder is the first feature to work on. The prototype can use clearly labelled sample data for rooms, floor plans, timetable and campus locations. The small group filter uses 15 people or fewer as a starting limit. Support requests will be saved for the demo, not sent to the university. Live navigation, smartwatch reminders and live chat can be added later.
