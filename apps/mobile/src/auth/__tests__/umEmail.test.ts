import { classifyUmEmail } from '../umEmail';

describe('classifyUmEmail', () => {
  it('accepts a student address', () => {
    expect(classifyUmEmail('ali@siswa.um.edu.my')).toEqual({ email: 'ali@siswa.um.edu.my', role: 'student' });
  });

  it('accepts a staff address', () => {
    expect(classifyUmEmail('lee@um.edu.my')).toEqual({ email: 'lee@um.edu.my', role: 'staff' });
  });

  it('ignores capitals and surrounding spaces, and returns the normalised email', () => {
    expect(classifyUmEmail('  Ali@Siswa.UM.edu.my ')).toEqual({ email: 'ali@siswa.um.edu.my', role: 'student' });
  });

  it.each([
    'a@gmail.com',
    'a@sub.um.edu.my',
    'a@evilum.edu.my',
    'a@um.edu.my.evil.com',
    'a@b@um.edu.my',
    '@um.edu.my',
    'a b@um.edu.my',
    '',
  ])('refuses %p', (input) => {
    expect(classifyUmEmail(input)).toBeNull();
  });
});
