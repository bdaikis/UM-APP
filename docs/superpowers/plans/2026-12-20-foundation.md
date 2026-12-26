# Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** An Expo app where UM students and staff sign in with an emailed 6-digit code, choose a display name, and reach empty Map and Feedback tabs, backed by a Supabase database that refuses every other email domain.

**Architecture:** Supabase holds accounts and a `profiles` table. A "before user created" hook plus a trigger on `auth.users` enforce the UM domains and create the profile with its role. The Expo Router app keeps the session in `expo-sqlite` local storage and routes between sign-in, display name and the tabs based on session and profile.

**Tech Stack:** Supabase CLI 3.7 (Postgres 17, pgTAP), Expo SDK 58 with Expo Router, `@supabase/supabase-js` 2, i18next with `react-i18next` and `expo-localization`, Jest with `jest-expo` and React Native Testing Library, Maestro.

**Spec:** `docs/superpowers/specs/2026-12-20-foundation-design.md`

## Global Constraints

- Allowed domains, exact and case-insensitive: `siswa.um.edu.my` gives `student`, `um.edu.my` gives `staff`. Nothing else, no subdomains.
- Display name: 2 to 40 characters after trimming.
- Email OTP length 6.
- TypeScript strict. No `any` without a comment.
- No user-facing string outside `apps/mobile/src/i18n/en.json` and `ms.json`.
- No secrets committed. `apps/mobile/.env.example` holds placeholders. Local Supabase demo keys are not secrets but still go in `.env`, not in code.

## Review Focus

1. Email typed with capitals or spaces (` Ali@Siswa.UM.edu.my `): accepted and normalised, in the app and in the database.
2. Look-alike domains (`a@sub.um.edu.my`, `a@evilum.edu.my`, `a@um.edu.my.evil.com`): refused in both places.
3. Changing an existing account's email to a non-UM address through the API: refused.
4. A user trying to change their own `role`, or read another person's profile: refused by row-level security.
5. Wrong or expired code: a clear translated error, and the person stays on the code step and can resend.

---

### Task 1: Database: domain rule, profiles, access rules

**Files:**
- Modify: `supabase/config.jsonc` (enable the hook, email templates)
- Create: `supabase/templates/otp-code.html`
- Create: `supabase/migrations/20261220000000_foundation.sql`
- Test: `supabase/tests/database/foundation.test.sql`

**Interfaces:**
- Produces: `public.um_role_for_email(email text) returns text` (`'student'`, `'staff'` or null); `public.hook_restrict_signup_to_um(event jsonb) returns jsonb`; table `public.profiles(id uuid, role text, display_name text, created_at timestamptz)`.

- [ ] **Step 1: Write the pgTAP test.** Asserts: `um_role_for_email` returns student, staff, and null for each Review Focus case; the hook returns `{}` for a UM email and an `error` object with `http_code` 403 for `x@gmail.com`; inserting a `gmail.com` user into `auth.users` raises; inserting a UM user creates a profile with the right role and a null display name; updating a user's email to gmail raises; as `authenticated` user A: selecting profiles returns only A's row, updating A's `display_name` works, updating `role` raises a permission error, a 1-character display name violates the check.
- [ ] **Step 2: Run `npx supabase test db`.** Expected: FAIL, functions do not exist.
- [ ] **Step 3: Write the migration** with the functions, trigger functions on `auth.users` insert and email update, the table with its checks, RLS policies (select own, update own), column-level `update (display_name)` grant, and hook grants to `supabase_auth_admin` only.
- [ ] **Step 4: Configure the hook and templates** in `config.jsonc` (`confirmation` and `magic_link` both use `otp-code.html`, which shows `{{ .Token }}` in English and Bahasa Malaysia). Run `npx supabase db reset`, then `npx supabase test db`. Expected: PASS.
- [ ] **Step 5: Commit.**

### Task 2: Sign-up through the real auth server

**Files:**
- Create: `supabase/tests/auth/signup.test.mjs` (Node test runner, no dependencies)

**Interfaces:**
- Consumes: Task 1, running local stack (`API_URL`, `PUBLISHABLE_KEY` from `npx supabase status -o env`), Mailpit API at `http://127.0.0.1:54324/api/v1`.

- [ ] **Step 1: Write the tests.** `POST /auth/v1/otp` with a gmail address returns 403 and the domain message; with a fresh `@siswa.um.edu.my` address returns 200, Mailpit receives one email whose body has a 6-digit code; `POST /auth/v1/verify` with that code returns a session; `GET /rest/v1/profiles` with that session returns one row with role `student`.
- [ ] **Step 2: Run `node --test supabase/tests/auth/`.** Expected: PASS (Task 1 already provides the behaviour; this proves it end to end). If it fails, fix Task 1's config, not the test.
- [ ] **Step 3: Commit.**

### Task 3: Expo app shell, translations and the email rule

**Files:**
- Create: `apps/mobile/` from `create-expo-app` (blank TypeScript template), with Expo Router added
- Create: `apps/mobile/src/i18n/{index.ts,en.json,ms.json}`
- Create: `apps/mobile/src/auth/umEmail.ts`, `apps/mobile/src/profile/displayName.ts`
- Test: `apps/mobile/src/**/__tests__/*.test.ts`

**Interfaces:**
- Produces: `classifyUmEmail(input: string): { email: string; role: 'student' | 'staff' } | null`; `validateDisplayName(input: string): { ok: true; value: string } | { ok: false; error: 'tooShort' | 'tooLong' }`; `i18n` initialised with `en` and `ms`, language from `expo-localization`, fallback `en`.

- [ ] **Step 1: Write failing tests.** `classifyUmEmail` covers the Review Focus cases 1 and 2. `validateDisplayName` covers `' A '` (tooShort), 40 and 41 characters, and trimming. An i18n test asserts `en.json` and `ms.json` have identical key sets and no empty values.
- [ ] **Step 2: Run `npm test`.** Expected: FAIL.
- [ ] **Step 3: Implement** the two functions and the i18n setup.
- [ ] **Step 4: Run `npm test` and `npx tsc --noEmit`.** Expected: PASS.
- [ ] **Step 5: Commit.**

### Task 4: Sign-in, display name and tabs

**Files:**
- Create: `apps/mobile/src/lib/supabase.ts` (client as in Expo's Supabase guide: `expo-sqlite/localStorage/install`, `detectSessionInUrl: false`, AppState refresh)
- Create: `apps/mobile/src/auth/AuthProvider.tsx`, `apps/mobile/src/profile/api.ts`
- Create: `apps/mobile/app/_layout.tsx`, `app/sign-in.tsx`, `app/display-name.tsx`, `app/(tabs)/_layout.tsx`, `app/(tabs)/map.tsx`, `app/(tabs)/feedback.tsx`
- Create: `apps/mobile/.env.example`, `apps/mobile/.maestro/sign-in.yaml`
- Test: `apps/mobile/app/__tests__/sign-in.test.tsx`

**Interfaces:**
- Consumes: Task 3 functions; `profiles` from Task 1.
- Produces: `useAuth(): { session: Session | null; profile: Profile | null; loading: boolean; refreshProfile(): Promise<void>; signOut(): Promise<void> }`; `getMyProfile(): Promise<Profile | null>`; `saveDisplayName(name: string): Promise<void>`.

- [ ] **Step 1: Write failing screen tests** with `@supabase/supabase-js` mocked: a non-UM email shows the translated domain error and never calls `signInWithOtp`; a UM email calls `signInWithOtp({ email, options: { shouldCreateUser: true } })` with the normalised email and shows the code step; a wrong code shows the translated error and stays on the code step; a correct code calls `verifyOtp({ email, token, type: 'email' })`.
- [ ] **Step 2: Run `npm test`.** Expected: FAIL.
- [ ] **Step 3: Implement** the client, provider and screens. Root layout redirects: no session to `sign-in`, session without display name to `display-name`, otherwise the tabs. Tabs show a translated "coming soon" line and a sign-out button.
- [ ] **Step 4: Run `npm test`, `npx tsc --noEmit`, and `npx expo export --platform web` as a build check.** Expected: PASS. Write the Maestro flow; it needs a simulator and is reported as not run.
- [ ] **Step 5: Commit.**

### Task 5: Documents

- [ ] Fill in the Commands section of `CLAUDE.md`, add `apps/mobile/README.md` setup steps, add the decisions (sign-in method, domains, roles) to `docs/DECISIONS.md` and move open question 1 into the log, add the new libraries to `docs/TOOLS.md`, update the Sign-up section of `docs/ARCHITECTURE.md`, and add a "Going live" note listing what Bhanu must set up in the hosted Supabase project (hook, templates, SMTP).
- [ ] Commit, push, open the pull request.
