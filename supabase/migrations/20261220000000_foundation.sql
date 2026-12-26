-- Foundation: only UM students and staff can register, and each account gets a profile.
--
-- The domain rule is enforced twice:
--   1. hook_restrict_signup_to_um, a "before user created" auth hook, refuses other
--      domains with a clear 403 message before anything is written.
--   2. A trigger on auth.users refuses them again, so switching the hook off by
--      mistake does not open sign-up. It also blocks changing an account's email
--      to a non-UM address, or to one with a different role.

-- Returns 'student' for @siswa.um.edu.my, 'staff' for @um.edu.my, otherwise null.
-- Exact, case-insensitive domain match: subdomains and look-alikes are refused.
create or replace function public.um_role_for_email(email text)
returns text
language sql
immutable
set search_path = ''
as $$
  select case
    when lower(trim(email)) ~ '^[^@\s]+@siswa\.um\.edu\.my$' then 'student'
    when lower(trim(email)) ~ '^[^@\s]+@um\.edu\.my$' then 'staff'
    else null
  end
$$;

-- Auth hook. Enabled in supabase/config.jsonc locally, and in the dashboard
-- (Authentication > Hooks) for a hosted project.
create or replace function public.hook_restrict_signup_to_um(event jsonb)
returns jsonb
language plpgsql
stable
set search_path = ''
as $$
begin
  if public.um_role_for_email(event -> 'user' ->> 'email') is null then
    return jsonb_build_object(
      'error', jsonb_build_object(
        'message', 'Only UM student (@siswa.um.edu.my) and staff (@um.edu.my) emails can register.',
        'http_code', 403
      )
    );
  end if;
  return '{}'::jsonb;
end;
$$;

grant execute on function public.hook_restrict_signup_to_um(jsonb) to supabase_auth_admin;
revoke execute on function public.hook_restrict_signup_to_um(jsonb) from authenticated, anon, public;

-- One row per account. The email stays in auth.users and is not copied here.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('student', 'staff')),
  display_name text check (char_length(display_name) between 2 and 40),
  created_at timestamptz not null default now()
);

comment on table public.profiles is 'One row per UM account. Role comes from the email domain.';

-- Store display names trimmed, so the length check applies to what is shown.
create or replace function public.profiles_trim_display_name()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.display_name := nullif(trim(new.display_name), '');
  return new;
end;
$$;

create trigger profiles_trim_display_name
  before insert or update of display_name on public.profiles
  for each row execute function public.profiles_trim_display_name();

-- Create the profile when an account is created, refusing non-UM emails.
create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  user_role text := public.um_role_for_email(new.email);
begin
  if user_role is null then
    raise exception 'Only UM student and staff emails can register.';
  end if;
  insert into public.profiles (id, role) values (new.id, user_role);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

-- Refuse an email change to a non-UM address, or to one with a different role.
create or replace function public.guard_auth_user_email_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_role text := public.um_role_for_email(new.email);
begin
  if new_role is null then
    raise exception 'Only UM student and staff emails are allowed.';
  end if;
  if new_role is distinct from public.um_role_for_email(old.email) then
    raise exception 'An account cannot switch between student and staff email.';
  end if;
  return new;
end;
$$;

create trigger on_auth_user_email_change
  before update of email on auth.users
  for each row
  when (new.email is distinct from old.email)
  execute function public.guard_auth_user_email_change();

-- Access rules: a signed-in user reads and edits only their own profile,
-- and can change only the display name.
alter table public.profiles enable row level security;

create policy "Users read their own profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "Users update their own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

revoke all on table public.profiles from anon, authenticated;
grant select on table public.profiles to authenticated;
grant update (display_name) on table public.profiles to authenticated;
