# Proof of concept

## Purpose

Show UM a working app that students in one department actually use, so the university supports building the full version.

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
| 0 | Data | Floor plans for the physics buildings, from UM or from LiDAR scans. A list of every room and amenity with its code, floor and position. |
| 1 | Foundation | Expo app, Supabase project, sign-up restricted to UM identities. |
| 2 | Map | Physics floor plans on the map, GPS position, room and amenity search. |
| 3 | Feedback | Posting, browsing, upvotes, photos, map pins, reporting, top issues. |
| 4 | 3D | Physics building model, published as a web page, working in VR. |
| 5 | Pilot | Physics students use it. Collect usage and feedback, then present to UM. |

Milestone 0 has no code in it and decides how fast everything else goes. It can start today.

## Getting floor plans

Two routes, and they can run in parallel.

1. **Ask UM.** See the contacts in [RESEARCH.md](RESEARCH.md). Start with the Department of Physics.
2. **Scan it.** An iPhone with LiDAR can capture rooms and corridors. Apple's RoomPlan and apps such as Polycam produce room models and floor plans. The same scans feed the 3D model.

## Risks

| Risk | Response |
|------|----------|
| UM does not provide floor plans | Scan the buildings with LiDAR. |
| GPS is poor inside buildings | Show the destination on the floor plan with a floor selector. Do not promise a live indoor position. |
| Feedback goes unanswered, so students lose interest | Show upvotes and top issues so posting feels worthwhile, and bring the summary to UM early. |
| Public posts that name individuals | Report button, posting rules, and the ability to hide posts from day one. |
| Identity check without access to UM systems | Verify a UM email address. See [DECISIONS.md](DECISIONS.md). |
| The 3D model grows beyond the POC | Keep it to the physics building exterior and a few rooms. |
