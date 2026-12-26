# Architecture

The stack below is confirmed. Nothing is built yet, so the layout and data model are a starting point. Update this document as the design firms up.

## Overview

```
 Phone app (Expo / React Native)          3D world (web page, three.js)
        |            |                              |
        |            +--------- opens --------------+
        v                                           v
   Supabase: login, database, file storage, access rules
        |
        v   (later, chatbot phase only)
   API layer  --->  self-hosted AI server (open models)
```

- The **phone app** is the main product: map, search and feedback.
- The **3D world** is a separate web page. The app opens it, UM's website can embed it, and a VR headset can open it in its browser.
- **Supabase** holds accounts, places, feedback and files.
- The **AI server** is not part of the POC. When the chatbot phase starts, the app never talks to it directly. Requests go through an API layer that checks login and applies rate limits.

## Stack

| Layer | Choice | Reason |
|-------|--------|--------|
| App | Expo (React Native), TypeScript | One codebase for iOS and Android. Same language as the 3D world. |
| Backend | Supabase (Postgres) | Login, database, storage and row-level access rules in one place. |
| Map | MapLibre, through MapLibre React Native | Open source, and able to draw custom floor plans per level. |
| Location | Device GPS through Expo's location module | Enough for "where am I" outdoors and near buildings. |
| 3D world | three.js with react-three-fiber, and its XR package for VR | Runs in any browser, including a headset's. |
| Tests | Maestro for end-to-end flows | Simple scripts that run on both platforms. |
| AI, later | Open models served with vLLM on the project's own server | Project rule: self-hosted models only. |

Deferred until needed: route finding (pgRouting), document search (pgvector), and the chat interface.

### Why this stack

The four features span a phone app, a database, a map and a 3D world. This set lets all of them be written in one language, TypeScript, which suits a small team.

- **Expo over Flutter.** The 3D world must run on UM's website and in VR, and three.js is the standard for that. React Native shares its language and component style with three.js. Expo also builds iPhone apps in the cloud, so a Mac is not required.
- **Supabase over Firebase.** It runs on Postgres. Rooms, floors and feedback are related data, and Postgres has extensions for map queries, routing and document search that later phases need. It is open source, so UM could host it itself.
- **MapLibre over Google or Apple Maps.** Those do not allow custom floor plans per level. MapLibre does, with no per-use fees.
- **three.js over Unity or Unreal.** It runs in any browser, including a headset's, so one link serves the website, the app and VR. Game engines look better but need a separate app.

Known trade-offs: Expo apps are slightly less smooth than fully native ones. MapLibre's React Native package has a small community, and Mapbox is the fallback. Web 3D cannot match a game engine's graphics.

## Repository layout

```
apps/
  mobile/        Expo app
  world/         3D world web page
supabase/
  migrations/    Database schema and access rules
data/
  physics/       Floor plans and place data for the pilot area
docs/            Project documentation
CLAUDE.md        Instructions for AI coding agents
```

Large 3D source files such as raw scans do not belong in Git. Store them in Supabase storage or similar, and commit only the optimised models the app loads.

## Data model

A first sketch. Names may change when the schema is written.

| Table | Holds |
|-------|-------|
| `profiles` | One row per user: role (student or staff), display name. Built. |
| `buildings` | Name, code, outline on the map. |
| `floors` | Building, level number, floor plan geometry. |
| `places` | Every room, office and amenity: name, code, type, building, floor, position, optional photo. |
| `feedback` | Author, category, title, text, optional photo, optional place, status, hidden flag. |
| `feedback_votes` | One row per user per post. |
| `feedback_reports` | Reports raised against a post, with a reason. |

Rules that shape the schema:
- A place has one stable ID, used by the map, by feedback pins and by the 3D world.
- Place types include classroom, lecture hall, lab, office, toilet, ATM, vending machine, surau, printer and food.
- Feedback is readable by every signed-in user. Only the author can edit their post. Only moderators can hide one.
- Authors are identified to moderators. Whether they are shown to other users is an open question, see [DECISIONS.md](DECISIONS.md).

## Map data

- Floor plans are stored as vector shapes (GeoJSON), one set per floor, positioned on real-world coordinates.
- The base map of the campus comes from open map data.
- The app shows one floor at a time, with a floor selector.
- Search runs over `places`, matching names and room codes.

## Sign-up

Only UM students and staff may register. Without access to UM's systems, the check is a verified UM email address.

- A person enters their UM email and receives a 6-digit code. There are no passwords.
- Only `@siswa.um.edu.my` (student) and `@um.edu.my` (staff) are accepted, matched exactly and ignoring capitals. Subdomains and look-alikes are refused.
- The role comes from the domain and cannot be changed by the user.
- The database enforces the rule twice: a "before user created" auth hook refuses other domains with a clear message, and a trigger on `auth.users` refuses them again and creates the profile. The app checks the domain too, but only for instant feedback.
- An account's email cannot be changed to a non-UM address, or between student and staff.
- `profiles` holds the role and display name. The email stays in Supabase's own `auth.users` table and is not copied.

The schema is in `supabase/migrations/20261220000000_foundation.sql`.

## Security basics

- Access rules live in the database, not only in the app.
- No secrets in the repository. Keys go in environment files that are not committed.
- The AI server is never exposed directly to the internet.
- Collect as little personal data as possible: the UM email, a role and a display name.
