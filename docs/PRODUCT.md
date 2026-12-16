# Product

## Vision

One app that makes Universiti Malaya easier to live and study in. A student should be able to find any room on campus, tell the university what needs fixing, get answers to any UM question, and explore the campus in 3D.

## Who it is for

- **Students**, who are the main users.
- **Staff and lecturers**, who can also register.
- **UM administration**, who read the feedback and, later, respond to it.
- **Prospective students and visitors**, who see the 3D campus on UM's website. They do not get app accounts.

Registration requires a UM-registered student or staff identity, so the public cannot use the app. How that identity is checked is an open question, see [DECISIONS.md](DECISIONS.md).

## Feature 1: Campus map

**Goal.** An interactive, highly detailed map of the entire campus. It covers general locations such as faculties and also every classroom and office.

**POC version.**
- Shows the user's current position using GPS.
- Shows exactly where the room they searched for is: which building, which floor, and where on that floor.
- Search by room name or the room code printed on a timetable.
- Search for amenities such as toilets, ATMs, vending machines, suraus, printers and food.
- Covers the Department of Physics only.
- No turn-by-turn navigation.

**Later.**
- Whole-campus coverage, faculty by faculty.
- Directions to the room itself and not only the building, with options for sheltered and step-free paths.
- An AI assistant that takes a question like "how do I get to the physics lecture hall" and returns the fastest route. The route comes from a routing engine. The AI only works out which place the user means.
- Shuttle bus stops, and tapping a class in a timetable to see where it is.
- Users report wrong or missing rooms to keep the map accurate.

**Known limits.** GPS is accurate to several metres outdoors and unreliable indoors. Inside a building the app shows the destination on a floor plan. It does not show a live moving dot indoors.

## Feature 2: Feedback

**Goal.** An easy way to give feedback on anything about the university: lecturers, the campus, facilities, food, transport, administration and more.

**POC version.**
- Post feedback with a category, a title and text, and optionally a photo.
- Facility feedback can be pinned to a place on the map, for example "broken aircon in this room".
- All feedback is visible to every signed-in user.
- Upvotes, so common issues rise to the top.
- A report button on every post, and posting rules shown before the first post.
- A "top issues" summary. This is what gets shown to UM when asking for support.

**Later.**
- UM departments reply and set a status from received to resolved.
- Automatic grouping of duplicates and theme summaries, using a self-hosted model.

**Moderation.** Feedback is public and stored by the project owner, so posts that name individuals carry legal risk. Reporting, posting rules and the ability to hide a post are part of the POC, not an add-on.

## Feature 3: AI chatbot and booking agent

**On hold.** Work starts only after the POC is finished and UM supports the full build.

**Goal.** A chatbot that answers any question about the university, and an agent that can book facilities such as a private library room.

**Constraints already decided.**
- Only self-hosted, open models. No hosted AI services.
- The models run on the project's own server.
- Booking needs official access to UM's systems. Today the project has only what a normal student sees.

**Ideas for when it starts.** Answers drawn from UM's public material with a source shown each time, replies in Bahasa Malaysia and English, "where is X" answers that open the map, and bookings the agent prepares and the student confirms.

## Feature 4: 3D replica and VR

**Goal.** A full one-to-one replica of the university in a 3D world that is VR ready, and that can also be displayed on UM's website.

**POC version.** The physics building: its exterior and a few key rooms. Viewable in a browser, in the app, and in a VR headset.

**Later.** The whole campus as simple 3D blocks first, then detailed models of key buildings, then interiors.

**Approach.** The world is built with web technology, so one link works on UM's website, on a phone and in a headset's browser. Models do not need precise measurements. Each room has the same ID in the map and in the 3D world, so one set of data feeds both. See [3D-PIPELINE.md](3D-PIPELINE.md).
