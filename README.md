# UM App

A mobile app for Universiti Malaya (UM) students and staff. It helps people find any room or facility on campus, give feedback on anything about the university, and, later, explore a 3D replica of the campus in VR.

This is a student-run project. The current goal is a proof of concept (POC) covering the Department of Physics, strong enough to earn official support from UM.

## Status

Milestone 1 (foundation) is built: the app installs, and UM students and staff sign in with a code sent to their UM email. The map and feedback come next. See [docs/POC.md](docs/POC.md) for the plan, and [CLAUDE.md](CLAUDE.md#commands) for how to run it.

## The four features

| # | Feature | In the POC? |
|---|---------|-------------|
| 1 | **Campus map** down to every classroom, office and amenity | Yes, Department of Physics only, without turn-by-turn navigation |
| 2 | **Feedback** on anything at UM, visible to all signed-in users | Yes |
| 3 | **AI chatbot and booking agent** for UM questions and facility bookings | No. Starts after the POC, once UM supports the project |
| 4 | **3D replica of the campus**, VR ready and viewable on UM's website | A small slice: the physics building |

Only UM students and staff can register.

## Documentation

| Document | What it covers |
|----------|----------------|
| [docs/PRODUCT.md](docs/PRODUCT.md) | The vision and each feature in detail |
| [docs/POC.md](docs/POC.md) | POC scope, milestones and what "done" means |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Tech stack, repository layout and data model |
| [docs/3D-PIPELINE.md](docs/3D-PIPELINE.md) | How the 3D world is captured, built and published |
| [docs/RESEARCH.md](docs/RESEARCH.md) | Similar apps, how other universities do VR, and UM contacts |
| [docs/TOOLS.md](docs/TOOLS.md) | Libraries and AI-agent tools: what to install, keep or skip |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Decision log and open questions |
| [CLAUDE.md](CLAUDE.md) | Instructions for AI coding agents working in this repository |

## Stack, in one line

Expo (React Native) and TypeScript for the app, Supabase for login and data, MapLibre for the map, three.js for the 3D world, and open models on a self-hosted server for any AI.
