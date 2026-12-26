# Foundation design (POC milestone 1)

Approved by Bhanu on 2026-12-20.

## Intent

Give the map and feedback features something to stand on: an app that installs on iOS and Android, a database behind it, and sign-up that lets in only UM students and staff. No map or feedback screens yet.

## Goals

- A person signs in with a UM email and a 6-digit code sent to that email. No passwords.
- Only addresses ending in `@siswa.um.edu.my` (student) or `@um.edu.my` (staff) can register. The database enforces this, not only the app.
- The role is set from the email domain: `@siswa.um.edu.my` is a student, `@um.edu.my` is staff.
- After the first sign-in the person chooses a display name, then lands on a home screen with Map and Feedback tabs, empty for now.
- All user-facing text is in English and Bahasa Malaysia from day one.
- Tests cover the domain rule and the sign-in flow.

## Non-goals

- Map, places, feedback, moderation. They come in milestones 2 and 3.
- A production Supabase project and an email-sending service. Bhanu sets these up when the pilot nears; the repository documents how.
- App store releases.

## Anti-goals

- A non-UM email that gets in, through the app or by calling the API directly.
- Storing more about a person than sign-in needs.

## Constraints

From `CLAUDE.md`: Expo with TypeScript in strict mode in `apps/mobile`, Supabase with migrations in `supabase/migrations`, access rules written in the database, no hard-coded user-facing strings, no secrets in Git (`.env.example` only), no real user data in the repository.

## Approaches considered

| Approach | Trade-off | Verdict |
|----------|-----------|---------|
| Email with a 6-digit code | Nothing to remember or leak. Works the same in a native app on both platforms. Needs a custom email template that shows the code. | **Chosen.** |
| Email with a magic link | One tap, but the link must open the app through deep links, which is fragile on phones and in UM's webmail. | Rejected. |
| Email and password | Familiar, but needs reset flows and still needs email verification to prove UM membership. | Rejected. |

Domain enforcement: a Supabase "before user created" hook rejects other domains with a clear message, and a trigger on `auth.users` refuses them again, so turning the hook off by mistake does not open sign-up. The same trigger refuses changing an account's email to a non-UM address. The app checks the domain too, but only to give instant feedback.

## Data

`public.profiles`, one row per user, created by the database when the account is created:

| Column | Notes |
|--------|-------|
| `id` | The `auth.users` id. Deleted with the account. |
| `role` | `student` or `staff`, from the email domain. Users cannot change it. |
| `display_name` | Empty until chosen. 2 to 40 characters after trimming. |
| `created_at` | |

The email stays in Supabase's own `auth.users` table and is not copied. A signed-in user can read and update only their own row, and can change only `display_name`.

## The builder's calls

- Screens use Expo Router. Text uses i18next with the phone's language, falling back to English.
- Bahasa Malaysia text is a first draft by Claude and should be read by a native speaker.
- The sign-in email shows the code in both languages.
- Domain matching is exact and case-insensitive: `x@sub.um.edu.my` and `x@evilum.edu.my` are refused.
