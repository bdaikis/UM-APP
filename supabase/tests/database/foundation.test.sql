-- Foundation: UM-only sign-up, profiles and their access rules.
-- Run with: npx supabase test db
begin;
create extension if not exists pgtap with schema extensions;

select plan(27);

-- um_role_for_email: the domain rule
select is(public.um_role_for_email('ali@siswa.um.edu.my'), 'student', 'student domain');
select is(public.um_role_for_email('lee@um.edu.my'), 'staff', 'staff domain');
select is(public.um_role_for_email('  Ali@Siswa.UM.edu.my '), 'student', 'case and spaces ignored');
select is(public.um_role_for_email('a@gmail.com'), null, 'other domain refused');
select is(public.um_role_for_email('a@sub.um.edu.my'), null, 'subdomain refused');
select is(public.um_role_for_email('a@evilum.edu.my'), null, 'look-alike domain refused');
select is(public.um_role_for_email('a@um.edu.my.evil.com'), null, 'suffix trick refused');
select is(public.um_role_for_email('a@b@um.edu.my'), null, 'two @ signs refused');
select is(public.um_role_for_email('@um.edu.my'), null, 'empty local part refused');
select is(public.um_role_for_email(null), null, 'null refused');

-- The before-user-created hook
select is(
  public.hook_restrict_signup_to_um('{"user": {"email": "ali@siswa.um.edu.my"}}'::jsonb),
  '{}'::jsonb,
  'hook allows a UM email'
);
select is(
  (public.hook_restrict_signup_to_um('{"user": {"email": "x@gmail.com"}}'::jsonb)) -> 'error' ->> 'http_code',
  '403',
  'hook rejects other domains with 403'
);
select ok(
  not has_function_privilege('authenticated', 'public.hook_restrict_signup_to_um(jsonb)', 'execute'),
  'signed-in users cannot call the hook'
);

-- The auth.users trigger: second line of defence, and profile creation
select throws_ok(
  $$insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000000aa', 'x@gmail.com')$$,
  'P0001',
  null,
  'database refuses a non-UM user even without the hook'
);

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-000000000001', 'Ali@Siswa.UM.edu.my'),
  ('00000000-0000-0000-0000-000000000002', 'lee@um.edu.my');

select is(
  (select role from public.profiles where id = '00000000-0000-0000-0000-000000000001'),
  'student',
  'profile created with student role'
);
select is(
  (select role from public.profiles where id = '00000000-0000-0000-0000-000000000002'),
  'staff',
  'profile created with staff role'
);
select is(
  (select display_name from public.profiles where id = '00000000-0000-0000-0000-000000000001'),
  null,
  'display name starts empty'
);
select throws_ok(
  $$update auth.users set email = 'ali@gmail.com' where id = '00000000-0000-0000-0000-000000000001'$$,
  'P0001',
  null,
  'cannot change an account email to a non-UM address'
);
select lives_ok(
  $$update auth.users set email = 'ali2@siswa.um.edu.my' where id = '00000000-0000-0000-0000-000000000001'$$,
  'can change to another UM address'
);
select throws_ok(
  $$update auth.users set email = 'ali3@um.edu.my' where id = '00000000-0000-0000-0000-000000000001'$$,
  'P0001',
  null,
  'cannot change to an address with a different role'
);

-- Access rules, as signed-in user 1
set local role authenticated;
set local request.jwt.claims = '{"sub": "00000000-0000-0000-0000-000000000001", "role": "authenticated"}';

select is((select count(*) from public.profiles)::int, 1, 'a user sees only their own profile');
select lives_ok(
  $$update public.profiles set display_name = '  Ali  ' where id = '00000000-0000-0000-0000-000000000001'$$,
  'a user can set their display name'
);
select is(
  (select display_name from public.profiles where id = '00000000-0000-0000-0000-000000000001'),
  'Ali',
  'display name is stored trimmed'
);
select throws_ok(
  $$update public.profiles set role = 'staff' where id = '00000000-0000-0000-0000-000000000001'$$,
  '42501',
  null,
  'a user cannot change their role'
);
select throws_ok(
  $$update public.profiles set display_name = 'A' where id = '00000000-0000-0000-0000-000000000001'$$,
  '23514',
  null,
  'display name shorter than 2 characters is refused'
);
select throws_ok(
  $$update public.profiles set display_name = repeat('a', 41) where id = '00000000-0000-0000-0000-000000000001'$$,
  '23514',
  null,
  'display name longer than 40 characters is refused'
);
select throws_ok(
  $$insert into public.profiles (id, role) values ('00000000-0000-0000-0000-000000000003', 'staff')$$,
  '42501',
  null,
  'a user cannot create profiles'
);

select * from finish();
rollback;
