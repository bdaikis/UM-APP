# UM App: phone app

Expo (React Native) app for iOS and Android. Screens live in `src/app` (Expo Router); everything else in `src/`.

| Folder | What it holds |
|--------|---------------|
| `src/app` | Screens. `_layout.tsx` sends people to sign-in, display name or the tabs |
| `src/auth` | Sign-in screen, session provider, and the UM email rule |
| `src/profile` | Display name screen and profile reads and writes |
| `src/i18n` | All user-facing text, in `en.json` and `ms.json` |
| `src/lib/supabase.ts` | The Supabase client |
| `.maestro` | End-to-end flows |

## Run it

1. At the repository root: `npm install` and `npm run db:start` (needs Docker).
2. Here: `npm install`, then `cp .env.example .env` and fill in the URL and publishable key that `db:start` printed.
3. `npm start`, then open the app on a simulator, a phone, or press `w` for the web.
4. Sign in with any `@siswa.um.edu.my` or `@um.edu.my` address. Locally no email is sent: read the code at http://127.0.0.1:54324.

## Text

Never write user-facing text in a component. Add a key to both `src/i18n/en.json` and `src/i18n/ms.json`; a test fails if they differ. The Bahasa Malaysia text is a first draft and should be checked by a native speaker.

## Before a store release

`app.json` uses the placeholder identifier `com.anonymous.umapp`. Choose the real one before the first build for a store, because it cannot change afterwards.
