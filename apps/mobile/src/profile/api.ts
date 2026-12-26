import { supabase } from '@/lib/supabase';
import type { UmRole } from '@/auth/umEmail';

export type Profile = {
  id: string;
  role: UmRole;
  display_name: string | null;
};

// Row-level security returns only the signed-in user's own row.
export async function getMyProfile(): Promise<Profile | null> {
  const { data, error } = await supabase.from('profiles').select('id, role, display_name').maybeSingle();
  if (error) throw error;
  return data as Profile | null;
}

export async function saveDisplayName(name: string): Promise<void> {
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) throw userError ?? new Error('Not signed in');
  const { error } = await supabase.from('profiles').update({ display_name: name }).eq('id', userData.user.id);
  if (error) throw error;
}
