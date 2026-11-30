import type { Statement } from '@/lib/schemas/report';
export type Indicator = { title: string; why: Statement; excerpt: string | null };

const rules: { title: string; pattern: RegExp; why: string }[] = [
  { title: 'Guaranteed returns', pattern: /(?:guaranteed|assured|fixed)\s+(?:[\w%]+\s+){0,3}(?:returns?|profit|income)|(?:returns?|profit)\s+(?:is\s+)?guaranteed/i, why: 'Investment returns can change. A promise of a fixed outcome needs careful independent checking.' },
  { title: 'Unusually high return claim', pattern: /(?:\b(?:[2-9]\d|\d{3,})%\s*(?:per\s*)?(?:month|monthly|week|weekly|day|daily)\b|\b(?:double|triple)\s+(?:your\s+)?money\b)/i, why: 'Large short-term gains are difficult to sustain. Ask for independently checkable evidence and a clear account of risk.' },
  { title: 'Risk-free language', pattern: /\b(?:risk[ -]?free|zero risk|no risk|can't lose|cannot lose)\b/i, why: 'Financial products involve risk. Absolute safety language may hide possible losses.' },
  { title: 'Pressure to act quickly', pattern: /\b(?:last chance|only today|limited slots?|act now|hurry|don.t miss out|join before midnight)\b/i, why: 'Urgency can make it harder to check the claim or read the terms.' },
  { title: 'Personal payment request', pattern: /\b(?:send|pay|transfer)\b.{0,65}(?:personal\s+(?:account|upi)|my\s+upi|upi\s*id|gpay|phonepe)/i, why: 'Sending money to a personal account can make it harder to identify the recipient or recover funds.' },
  { title: 'Referral incentive', pattern: /\b(?:affiliate|referral|use my code|promo code)\b/i, why: 'A referral incentive may affect how the post presents the product. Check what the promoter receives and whether it is disclosed.' },
];

export function detectFlags(text: string): Indicator[] {
  const result: Indicator[] = rules.flatMap((rule) => {
    const match = text.match(rule.pattern);
    return match ? [{ title: rule.title, why: { text: rule.why, label: 'AI interpretation' as const }, excerpt: match[0] }] : [];
  });
  if (/(?:invest|returns?|profit|stock|crypto|trade)/i.test(text) && !/\b(?:risk|loss|can lose|may fall|disclosure)\b/i.test(text)) {
    result.push({ title: 'No risk disclosure in submitted text', why: { text: 'The text provided does not explain how money could be lost. The full post may contain information that was not submitted.', label: 'AI interpretation' }, excerpt: null });
  }
  if (/(?:guaranteed|assured|fixed)\s+(?:[\w%]+\s+){0,3}(?:returns?|profit|income)/i.test(text) && !/\b(?:audited|source|evidence|report|filing)\b/i.test(text)) {
    result.push({ title: 'Supporting evidence not provided', why: { text: 'The submitted text does not include a checkable source for the return promise. A link or document elsewhere in the full post may add context.', label: 'AI interpretation' }, excerpt: null });
  }
  return result;
}
