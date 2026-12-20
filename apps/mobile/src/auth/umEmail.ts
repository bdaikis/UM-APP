export type UmRole = 'student' | 'staff';

// Mirrors public.um_role_for_email in supabase/migrations. The database is the
// authority; this copy only gives instant feedback in the app.
const STUDENT = /^[^@\s]+@siswa\.um\.edu\.my$/;
const STAFF = /^[^@\s]+@um\.edu\.my$/;

export function classifyUmEmail(input: string): { email: string; role: UmRole } | null {
  const email = input.trim().toLowerCase();
  if (STUDENT.test(email)) return { email, role: 'student' };
  if (STAFF.test(email)) return { email, role: 'staff' };
  return null;
}
