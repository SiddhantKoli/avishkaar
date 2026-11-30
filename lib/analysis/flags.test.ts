import { describe, expect, it } from 'vitest';
import { detectFlags } from './flags';

describe('risk indicator detection', () => {
  it('finds return, urgency, and personal payment language', () => {
    const flags = detectFlags('Guaranteed 30% monthly returns. Only today, send money to my personal UPI ID.');
    expect(flags.map((flag) => flag.title)).toEqual(expect.arrayContaining(['Guaranteed returns', 'Unusually high return claim', 'Pressure to act quickly', 'Personal payment request']));
    expect(flags.every((flag) => flag.why.label === 'AI interpretation')).toBe(true);
  });
  it('does not flag a neutral disclosure as a promise', () => {
    expect(detectFlags('Stocks can fall in value. Read the risk disclosure before deciding.')).toEqual([]);
  });
});
