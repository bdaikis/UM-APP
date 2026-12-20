# UM App: instructions for AI agents

Read this before doing anything in this repository.

## What this project is

A mobile app for Universiti Malaya (UM) students and staff: a room-level campus map, public feedback, and a 3D replica of the campus for VR. It is a student-run project. The current goal is a proof of concept (POC) for the Department of Physics that earns official UM support.

The foundation is built: the Expo app in `apps/mobile` with UM-only sign-in, and the Supabase schema in `supabase/`. The map and feedback are next.

## Read first

| File | Read it when |
|------|--------------|
| `docs/POC.md` | Always. It defines what is in and out of scope right now. |
| `docs/DECISIONS.md` | Before proposing or changing anything. Decisions listed there are settled. |
| `docs/ARCHITECTURE.md` | Before writing code or changing structure. |
| `docs/PRODUCT.md` | When working on a feature. |
| `docs/3D-PIPELINE.md` | When working on the 3D world. |
| `docs/TOOLS.md` | Before adding a dependency or tool. |
| `docs/RESEARCH.md` | For background on similar apps and UM contacts. |

## Hard rules

1. **Stay inside the POC.** The pilot area is the Department of Physics. Do not build turn-by-turn navigation, route finding, the AI chatbot, the booking agent, or any integration with MAYA, Spectrum or UM booking systems. If a task seems to need one of these, stop and ask.
2. **Self-hosted AI only.** Any AI feature inside the app must use open models running on the project's own server. Never add a hosted AI service or its SDK, such as OpenAI, Anthropic or Google, to the app or backend. This rule is about what runs in the product. Hosted tools are allowed for creating 3D assets, see `docs/3D-PIPELINE.md`.
3. **UM users only.** Every feature sits behind sign-in. Registration is limited to UM students and staff.
4. **Feedback is public to signed-in users.** Every post needs a report button, and moderators must be able to hide a post. Do not ship feedback without these.
5. **No secrets in Git.** Keys and passwords go in environment files that are not committed. Provide a `.env.example` with placeholder values.
6. **Do not invent campus data.** Room names, codes, floors and positions must come from real floor plans, scans or a survey. Use clearly labelled sample data for development, and never mix it with real data.
7. **Minimal personal data.** Store only what a feature needs. This is a public repository, so never commit real user data, emails or student IDs.
8. **Do not contact UM or anyone else** on the project's behalf. UM is not approached until the POC is finished, so do not plan work that depends on UM's help, data or permission, and do not draft outreach to UM unless the owner asks.

## Stack

Confirmed on 2026-12-17, see `docs/DECISIONS.md`. Do not swap a part of it without asking.

- App: Expo (React Native), TypeScript, in `apps/mobile`.
- Backend: Supabase (Postgres), with schema and access rules in `supabase/migrations`.
- Map: MapLibre with floor plans stored as GeoJSON, in `data/`.
- 3D world: three.js with react-three-fiber as a web page, in `apps/world`.
- Tests: Maestro for end-to-end flows.

## Conventions

- TypeScript in strict mode. No `any` without a comment explaining why.
- Database access rules are written in the database, not only checked in the app.
- A place has one stable ID, shared by the map, feedback pins and the 3D world. Never create a second identifier for the same room.
- Text shown to users must be ready for translation into Bahasa Malaysia and English. Do not hard-code user-facing strings.
- Large 3D source files and raw scans stay out of Git. Commit only optimised models.
- Check current library documentation before using an API. Expo, Supabase and MapLibre change often.

## Working agreement

- Make small, focused changes with clear commit messages.
- Open a pull request for review. Do not push directly to `main`.
- When a decision is made, add it to `docs/DECISIONS.md`. When a tool is added, add it to `docs/TOOLS.md`. When scope changes, update `docs/POC.md`.
- If the documents and the code disagree, say so and ask which is right.
- Report honestly: if something is untested or unfinished, say that.

## Coding workflow: Superpowers

This repository uses [Superpowers](https://github.com/obra/superpowers) as its one coding workflow. Do not add a second workflow framework, such as GSD or BMAD. `.claude/settings.json` turns the plugin on for Claude Code. If its skills are not available in your session, follow the same steps by hand.

The steps, in order:

1. **Brainstorm** before building anything. Ask questions until the goal is clear, then write a short design.
2. **Write a plan** of small tasks, each with exact files and a way to check it.
3. **Build test-first.** Write a failing test, make it pass, then tidy up.
4. **Review** the work against the plan before it is finished.
5. **Finish** by opening a pull request.

How Superpowers fits the rules above:

- **This file wins.** If a Superpowers skill and this file disagree, follow this file. Superpowers itself puts project instructions ahead of its skills.
- **Brainstorming stays inside the POC.** A design that needs navigation, the chatbot, booking or a UM system integration is out of scope: stop and ask.
- **Designs and plans** are saved where Superpowers puts them, in `docs/superpowers/specs/` and `docs/superpowers/plans/`. They are working notes. Settled decisions still go in `docs/DECISIONS.md`, and scope changes in `docs/POC.md`.
- **Finishing always means a pull request.** Never merge into `main` locally or push to `main`, even if the finishing skill offers it.
- **Branches.** Use the branch name your session gives you if it gives one. Otherwise create a branch per feature. Do not leave stray worktrees or branches behind.
- **Tests.** Until test runners are set up, a task is not finished until its check is written down and run. Report anything left untested.
- **Telemetry** from the plugin's optional visual companion is turned off in `.claude/settings.json`.

## Commands

Database (repository root, needs Docker):

```bash
npm install            # Supabase CLI, pinned
npm run db:start       # local Supabase: database, auth, and Mailpit for emails at http://127.0.0.1:54324
npm run db:reset       # rebuild the local database from supabase/migrations
npm run test:db        # pgTAP tests in supabase/tests/database
npm run test:auth      # sign-up checked end to end against the local auth server
```

App (`apps/mobile`):

```bash
npm install
cp .env.example .env   # then fill in the values printed by npm run db:start
npm start              # Expo dev server
npm test               # Jest unit and screen tests
npm run typecheck
npm run lint
maestro test .maestro/sign-in.yaml -e EMAIL=test-1@siswa.um.edu.my   # needs a development build on a simulator
```

Add packages to the app with `npx expo install <package>`, not `npm install`, so versions match the Expo SDK.
