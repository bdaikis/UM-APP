// Same limits as the check on public.profiles.display_name.
export const DISPLAY_NAME_MIN = 2;
export const DISPLAY_NAME_MAX = 40;

export type DisplayNameResult = { ok: true; value: string } | { ok: false; error: 'tooShort' | 'tooLong' };

export function validateDisplayName(input: string): DisplayNameResult {
  const value = input.trim();
  if (value.length < DISPLAY_NAME_MIN) return { ok: false, error: 'tooShort' };
  if (value.length > DISPLAY_NAME_MAX) return { ok: false, error: 'tooLong' };
  return { ok: true, value };
}
