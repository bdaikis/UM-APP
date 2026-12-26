# Supabase

The database schema, access rules and auth settings for the UM App.

| Path | What it is |
|------|------------|
| `config.jsonc` | Local settings: the UM-only sign-up hook and the sign-in code email |
| `migrations/` | Schema and access rules, applied in order |
| `templates/otp-code.html` | The sign-in email, showing the 6-digit code in English and Bahasa Malaysia |
| `tests/database/` | pgTAP tests, run with `npm run test:db` |
| `tests/auth/` | Sign-up checked end to end, run with `npm run test:auth` |

Commands are in [CLAUDE.md](../CLAUDE.md#commands). Local emails are not sent: read them in Mailpit at http://127.0.0.1:54324. For about 10 seconds after `db:start`, the local auth server may send its default email with a link instead of a code. Ask for a new code and it will be right.

`npm run db:start` starts only the services the app uses now, to save memory. When a feature needs another one, such as storage for feedback photos, remove it from the `-x` list in the root `package.json`.

## Going live

`config.jsonc` only configures the local stack. A hosted Supabase project needs the same settings made by hand in its dashboard, once:

1. Create a free project at supabase.com. Apply the migrations with `npx supabase link` and `npx supabase db push`.
2. **Authentication > Hooks:** add a "Before User Created" hook of type Postgres, pointing at `public.hook_restrict_signup_to_um`.
3. **Authentication > Emails > Templates:** paste `templates/otp-code.html` into both "Confirm signup" and "Magic Link", with the subject `Your UM App sign-in code / Kod log masuk UM App`.
4. **Authentication > Providers > Email:** set the code length to 6.
5. **Authentication > Emails > SMTP:** connect an email-sending service. Supabase's built-in sender allows only a few emails an hour, which is too few for a pilot. Keep the service's password in the dashboard, never in Git.
6. Put the project's URL and publishable key in `apps/mobile/.env`.

Even without step 2, the trigger in the migration still refuses non-UM emails, but people see a generic error instead of the clear message.
