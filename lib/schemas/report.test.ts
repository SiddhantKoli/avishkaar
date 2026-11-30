import { describe, expect, it } from 'vitest';
import { makeDemoReport } from '@/data/demo/scenario';
import { reportSchema } from './report';

describe('report schema', () => {
  it('accepts the fictional demo report with no matched registration', () => {
    const report = reportSchema.parse(makeDemoReport());
    expect(report.demo).toBe(true);
    expect(report.regulatory.status).not.toBe('Registration matched');
    expect(report.liveVerificationPerformed).toBe(false);
  });
  it('rejects an unsupported verdict or status', () => {
    const report = makeDemoReport();
    expect(reportSchema.safeParse({ ...report, assessment: 'Fake' }).success).toBe(false);
    expect(reportSchema.safeParse({ ...report, regulatory: { ...report.regulatory, status: 'Probably registered' } }).success).toBe(false);
  });
});
