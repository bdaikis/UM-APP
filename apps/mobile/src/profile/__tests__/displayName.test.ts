import { validateDisplayName } from '../displayName';

describe('validateDisplayName', () => {
  it('trims and accepts a normal name', () => {
    expect(validateDisplayName('  Ali  ')).toEqual({ ok: true, value: 'Ali' });
  });

  it('refuses a name under 2 characters after trimming', () => {
    expect(validateDisplayName(' A ')).toEqual({ ok: false, error: 'tooShort' });
    expect(validateDisplayName('   ')).toEqual({ ok: false, error: 'tooShort' });
  });

  it('accepts exactly 40 characters and refuses 41', () => {
    expect(validateDisplayName('a'.repeat(40))).toEqual({ ok: true, value: 'a'.repeat(40) });
    expect(validateDisplayName('a'.repeat(41))).toEqual({ ok: false, error: 'tooLong' });
  });
});
