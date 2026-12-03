import { describe, expect, it } from 'vitest';
import { formatDate, formatListMeta, plainText } from './format.js';

describe('formatDate', () => {
  it('uses Albanian month names', () => {
    // Midday UTC keeps the calendar day the same in any timezone.
    expect(formatDate('2026-11-27T12:00:00.000Z')).toBe('27 nëntor 2026');
    expect(formatDate('2026-01-05T12:00:00.000Z')).toBe('5 janar 2026');
  });

  it('shows duration in whole minutes in the list line', () => {
    expect(formatListMeta({ meeting_at: '2026-11-24T12:00:00.000Z', duration_sec: 2520 })).toBe(
      '24 nëntor 2026 · 42 min',
    );
  });
});

describe('plainText', () => {
  it('removes Markdown markers from an excerpt', () => {
    expect(plainText('## Vendimet\n- Heqim importuesin\n- [ ] Detyra')).toBe('Vendimet Heqim importuesin Detyra');
    expect(plainText('**Përfundimi** kryesor: [lidhje](https://example.com)')).toBe('Përfundimi kryesor: lidhje');
  });
});
