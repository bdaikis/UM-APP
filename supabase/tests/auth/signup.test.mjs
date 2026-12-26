// End-to-end check of UM-only sign-up against the local Supabase stack.
// Needs: npx supabase start   Run: npm run test:auth
import { before, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

function localStack() {
  const out = execFileSync('npx', ['supabase', 'status', '-o', 'env'], { encoding: 'utf8' });
  const env = Object.fromEntries(
    out
      .split('\n')
      .map((line) => line.match(/^([A-Z_]+)="?(.*?)"?$/))
      .filter(Boolean)
      .map((m) => [m[1], m[2]]),
  );
  return { api: env.API_URL, key: env.PUBLISHABLE_KEY ?? env.ANON_KEY, mail: env.MAILPIT_URL ?? env.INBUCKET_URL };
}

const { api, key, mail } = localStack();
const headers = { apikey: key, 'content-type': 'application/json' };

async function requestCode(email) {
  return fetch(`${api}/auth/v1/otp`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ email, create_user: true }),
  });
}

async function latestCodeFor(email) {
  for (let attempt = 0; attempt < 20; attempt++) {
    const search = await fetch(`${mail}/api/v1/search?query=${encodeURIComponent(`to:"${email}"`)}`).then((r) => r.json());
    if (search.messages?.length) {
      const message = await fetch(`${mail}/api/v1/message/${search.messages[0].ID}`).then((r) => r.json());
      return { count: search.messages.length, code: message.Text.match(/\b(\d{6})\b/)?.[1] };
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  return { count: 0, code: undefined };
}

// For about 10 seconds after a start, the local auth server has not loaded our email
// template yet and sends its default email, which has a link and no code. Wait for ours.
before(async () => {
  for (let attempt = 0; attempt < 10; attempt++) {
    const email = `warmup-${Date.now()}@siswa.um.edu.my`;
    assert.equal((await requestCode(email)).status, 200, 'local auth server accepts a UM email');
    if ((await latestCodeFor(email)).code) return;
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }
  throw new Error('Sign-in emails never contained a 6-digit code. Check supabase/templates/otp-code.html.');
});

test('a non-UM email is refused with the domain message', async () => {
  const res = await requestCode(`test-${Date.now()}@gmail.com`);
  assert.equal(res.status, 403);
  const body = await res.json();
  assert.match(body.msg ?? body.message ?? '', /@siswa\.um\.edu\.my/);
});

test('a look-alike domain is refused', async () => {
  const res = await requestCode(`test-${Date.now()}@sub.um.edu.my`);
  assert.equal(res.status, 403);
});

test('a UM student signs in with an emailed 6-digit code and gets a student profile', async () => {
  const email = `test-${Date.now()}@siswa.um.edu.my`;
  const res = await requestCode(email);
  assert.equal(res.status, 200);

  const { count, code } = await latestCodeFor(email);
  assert.equal(count, 1, 'one email sent');
  assert.match(code ?? '', /^\d{6}$/, 'email contains a 6-digit code');

  const verify = await fetch(`${api}/auth/v1/verify`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ type: 'email', email, token: code }),
  });
  assert.equal(verify.status, 200);
  const session = await verify.json();
  assert.ok(session.access_token, 'session returned');

  const profiles = await fetch(`${api}/rest/v1/profiles?select=role,display_name`, {
    headers: { ...headers, authorization: `Bearer ${session.access_token}` },
  }).then((r) => r.json());
  assert.deepEqual(profiles, [{ role: 'student', display_name: null }]);
});

test('a wrong code is refused', async () => {
  const email = `test-${Date.now()}-x@um.edu.my`;
  assert.equal((await requestCode(email)).status, 200);
  const { code } = await latestCodeFor(email);
  const wrong = code === '000000' ? '111111' : '000000';
  const verify = await fetch(`${api}/auth/v1/verify`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ type: 'email', email, token: wrong }),
  });
  assert.equal(verify.status, 403);
});
