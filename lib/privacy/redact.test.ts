import { describe, expect, it } from 'vitest';
import { redactSensitive } from './redact';

describe('sensitive text redaction', () => {
  it('redacts a valid card number, OTP, and UPI PIN', () => {
    const result = redactSensitive('Card 4111 1111 1111 1111 OTP: 123456 UPI PIN: 7788');
    expect(result).not.toContain('4111');
    expect(result).not.toContain('123456');
    expect(result).not.toContain('7788');
  });
  it('preserves an ordinary percentage', () => {
    expect(redactSensitive('30% monthly returns')).toBe('30% monthly returns');
  });
});
