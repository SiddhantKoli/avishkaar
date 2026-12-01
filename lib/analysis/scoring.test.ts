import { describe, expect, it } from 'vitest';
import { calculateScoreAndViolations } from '@/lib/analysis/scoring';
import { extractClaimsLocally } from '@/lib/analysis/claims';

describe('regulatory scoring and violation detection', () => {
  it('assigns high risk score and legal violations to scam text', () => {
    const text = 'Guaranteed 30% monthly returns. Zero risk! Send joining fee to my personal UPI ID. Limited slots, act now!';
    const claims = extractClaimsLocally(text);
    const result = calculateScoreAndViolations(text, claims);

    expect(result.score.riskScore).toBeGreaterThanOrEqual(70);
    expect(result.score.riskLevel).toBe('Critical Risk');
    expect(result.legalViolations.length).toBeGreaterThanOrEqual(2);

    const rbiViolation = result.legalViolations.find((v) => v.authority === 'RBI');
    expect(rbiViolation).toBeDefined();
    expect(rbiViolation?.regulation).toContain('BUDS Act');

    const sebiViolation = result.legalViolations.find((v) => v.authority === 'SEBI');
    expect(sebiViolation).toBeDefined();
  });

  it('assigns low risk score to standard informational text', () => {
    const text = 'Public Provident Fund (PPF) is an Indian government-backed savings instrument with sovereign guarantee and fixed annual interest.';
    const claims = extractClaimsLocally(text);
    const result = calculateScoreAndViolations(text, claims);

    expect(result.score.riskScore).toBeLessThan(25);
    expect(result.score.riskLevel).toBe('Low Risk');
    expect(result.score.credibilityScore).toBeGreaterThanOrEqual(75);
  });

  it('does not add risk points for a registration number that needs manual checking', () => {
    const text = 'This adviser lists registration INA000123456 for readers to verify.';
    const claims = { ...extractClaimsLocally(text), registrationNumbers: ['INA000123456'] };
    const result = calculateScoreAndViolations(text, claims);
    const registration = result.score.breakdown.find((item) => item.category === 'Regulatory Licensing & Registration');

    expect(registration?.status).toBe('warning');
    expect(registration?.deduction).toBe(0);
    expect(result.score.riskScore).toBe(0);
  });
});
