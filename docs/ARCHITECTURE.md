# Architecture

This is the planned design. Nothing is built yet, so treat it as the starting point and update it as decisions are made.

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
| `profiles` | One row per user: role (student or staff), display name. |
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

Only UM students and staff may register. Without access to UM's systems, the practical check is a verified UM email address. The exact email domains need confirming before this is built.

## Security basics

- Access rules live in the database, not only in the app.
- No secrets in the repository. Keys go in environment files that are not committed.
- The AI server is never exposed directly to the internet.
- Collect as little personal data as possible: the UM email, a role and a display name.
