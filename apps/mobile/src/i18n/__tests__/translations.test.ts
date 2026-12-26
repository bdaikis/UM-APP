import en from '../en.json';
import ms from '../ms.json';

function keys(value: unknown, prefix = ''): string[] {
  if (typeof value !== 'object' || value === null) return [prefix];
  return Object.entries(value).flatMap(([key, child]) => keys(child, prefix ? `${prefix}.${key}` : key));
}

function values(value: unknown): unknown[] {
  if (typeof value !== 'object' || value === null) return [value];
  return Object.values(value).flatMap(values);
}

describe('translations', () => {
  it('English and Bahasa Malaysia have the same keys', () => {
    expect(keys(ms).sort()).toEqual(keys(en).sort());
  });

  it.each([
    ['en', en],
    ['ms', ms],
  ])('%s has no empty strings', (_name, table) => {
    for (const text of values(table)) {
      expect(typeof text).toBe('string');
      expect((text as string).trim()).not.toBe('');
    }
  });
});
