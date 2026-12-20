# Proof of concept

## Purpose

Show UM a working app that students in one department actually use, so the university supports building the full version.

The POC is built without asking UM for anything. UM is approached only once it is finished, so the university sees finished work before it is asked for help and resources.

## Scope

**Area.** The Department of Physics.

**In.**
- Sign-up limited to UM students and staff.
- Map of the physics buildings with every classroom, office and amenity.
- The user's GPS position and the exact location of the place they searched for.
- Search for rooms and for amenities such as toilets, ATMs and vending machines.
- Public feedback with categories, upvotes, photos, map pins and a report button.
- A "top issues" summary of feedback.
- A 3D model of the physics building, viewable in a browser and in VR.

**Out.**
- Turn-by-turn navigation and route finding.
- The AI chatbot and the booking agent.
- Any integration with MAYA, Spectrum or UM booking systems.
- Areas of campus outside physics.

## What "done" means

1. A physics student can install the app, register with their UM identity, search for any room in the department and see where it is and where they are.
2. They can find the nearest toilet, ATM or vending machine within the department.
3. They can post feedback, see other people's feedback and upvote it.
4. Anyone with the link can open the physics building in 3D in a browser, and in VR with a headset.
5. There is a short demo and a summary of real usage and top issues to present to UM.

## Milestones

| # | Milestone | Outcome |
|---|-----------|---------|
| 0 | Data | Floor plans for the physics buildings, made from the project's own LiDAR scans and survey. A list of every room and amenity with its code, floor and position. |
| 1 | Foundation | Expo app, Supabase project, sign-up restricted to UM identities. |
| 2 | Map | Physics floor plans on the map, GPS position, room and amenity search. |
| 3 | Feedback | Posting, browsing, upvotes, photos, map pins, reporting, top issues. |
| 4 | Pilot | Physics students use the map and feedback. Collect usage and top issues. |
| 5 | 3D | Physics building model, published as a web page, working in VR. |
| 6 | Present | Demo, usage summary and top issues presented to UM. |

**Priority.** The map and feedback are built first. The 3D model is built last, and the pilot does not wait for it.

Milestone 0 has no code in it and decides how fast everything else goes. It can start today.

## Getting floor plans

The project makes its own. UM is not asked for drawings during the POC.

- An iPhone with LiDAR captures corridors and rooms. Apple's RoomPlan and apps such as Polycam produce room models and floor plans.
- Walk every floor and record each room's code, name and type, and each amenity, with its position.
- The same scans feed the 3D model, so capture once and use it twice.

Ground rules for surveying:

- Scan only areas a student is already allowed to enter. Do not enter locked labs, offices or staff areas.
- For a room that cannot be entered, record its door position and room code from the corridor. That is enough to show where it is.
- Avoid capturing people. Scan at quiet times, and remove or blur anyone who appears.
- Do not photograph notices, screens or equipment that look private or sensitive.

Official drawings from UM would improve accuracy later. The contacts for that are in [RESEARCH.md](RESEARCH.md), for use after the POC.

## Risks

| Risk | Response |
|------|----------|
| Some rooms cannot be entered or scanned | Record the door position and room code from the corridor. Mark the interior as not surveyed. |
| Self-made floor plans are less accurate than official drawings | Accept it for the POC. Positions need to be right to within a room, not to the centimetre. |
| GPS is poor inside buildings | Show the destination on the floor plan with a floor selector. Do not promise a live indoor position. |
| Feedback goes unanswered, so students lose interest | Show upvotes and top issues so posting feels worthwhile, and make the summary part of the presentation to UM. |
| Public posts that name individuals | Report button, posting rules, and the ability to hide posts from day one. |
| Identity check without access to UM systems | Verify a UM email address. See [DECISIONS.md](DECISIONS.md). |
| The 3D model grows beyond the POC | Keep it to the physics building exterior and a few rooms. |
