# Decisions and open questions

Add a row when something is decided. Move a question up to the log when it is answered.

## Decision log

| Date | Decision |
|------|----------|
| 2026-12-17 | The project is student-run for now. The goal is a POC that earns official UM support. |
| 2026-12-17 | The pilot area is the Department of Physics. |
| 2026-12-17 | Only UM students and staff can register. Registration requires a UM-registered identity. |
| 2026-12-17 | Map POC: show the user's GPS position and exactly where the searched room is. No navigation yet. |
| 2026-12-17 | Map POC includes search for amenities such as toilets, ATMs and vending machines, within physics only. |
| 2026-12-17 | All feedback is visible to every signed-in user. Feedback is stored by the project owner. |
| 2026-12-17 | The chatbot and booking agent are on hold until the POC is finished and UM supports the full build. |
| 2026-12-17 | Any AI inside the app uses self-hosted open models only, running on the project's own server. |
| 2026-12-17 | The 3D world is for VR and must also be displayable on UM's website. Models need not be measurement-precise. |
| 2026-12-17 | No speech model is needed. |
| 2026-12-17 | The self-hosted rule covers AI features inside the app only. Hosted tools are allowed for creating 3D assets. Higgsfield and Tripo are the chosen tools for modelling, texturing and compositing. |
| 2026-12-17 | The documentation lives on `main`. Changes go through pull requests. |
| 2026-12-17 | Stack confirmed: Expo (React Native) with TypeScript for the app, Supabase for login, data and storage, MapLibre for the map, and three.js on the web for the 3D world. The reasons are in [ARCHITECTURE.md](ARCHITECTURE.md). |
| 2026-12-19 | AI coding agents follow one workflow, Superpowers. It was chosen over GSD (lighter, enforces less) and BMAD (simulates a whole team and would repeat the planning already done). Do not add a second workflow framework. |
| 2026-12-20 | UM is not contacted until the POC is finished. The POC is then presented to UM, and help and resources are requested only after that. Floor plans for the POC come from the project's own LiDAR scans and survey. |
| 2026-12-20 | Build order for the POC: the map and feedback first, the 3D model last. |
| 2026-12-20 | Sign-in uses a 6-digit code sent to a UM email. No passwords. Only `@siswa.um.edu.my` (students) and `@um.edu.my` (staff) can register, and the role comes from the domain. The database enforces this. |

## Proposed, awaiting confirmation

| Proposal | Reason |
|----------|--------|
| Report button, posting rules and hide-a-post in the feedback POC | Public posts that name people carry legal risk for the person storing them. |

## Open questions

1. **Feedback authorship.** Are posts shown with the author's name, or anonymous to other users while known to moderators?
2. **Feedback about named people.** Are there rules or limits for posts that name a lecturer or staff member?
3. **VR hardware.** Which headset is the target for testing the 3D world?
4. **Hosting the 3D world.** Where does the web page live during the POC, before UM hosts it?
5. **Personal data.** What does Malaysia's Personal Data Protection Act require of a student-run app that stores UM emails and user posts?
