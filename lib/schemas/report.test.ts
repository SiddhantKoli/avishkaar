import { describe, expect, it } from 'vitest';
import { assembleReport } from '@/lib/analysis/report';
import { reportSchema } from './report';

const exampleText = 'Fictional WhatsApp post: guaranteed 30% monthly returns with zero risk. Send the joining fee to my personal UPI ID.';

const makeReport = () => assembleReport(exampleText, {});

describe('report schema', () => {
  it('accepts a rules-based report for submitted text with no matched registration', () => {
    const report = reportSchema.parse(makeReport());
    expect(report.extractedText).toBe(exampleText);
    expect(report.knowledgeBaseCitations.length).toBeGreaterThan(0);
    expect(report.regulatory.status).not.toBe('Registration matched');
    expect(report.liveVerificationPerformed).toBe(false);
  });
  it('rejects an unsupported verdict or status', () => {
    const report = makeReport();
    expect(reportSchema.safeParse({ ...report, assessment: 'Fake' }).success).toBe(false);
    expect(reportSchema.safeParse({ ...report, regulatory: { ...report.regulatory, status: 'Probably registered' } }).success).toBe(false);
  });
});
