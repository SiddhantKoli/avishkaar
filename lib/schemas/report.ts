import { z } from 'zod';

export const statementSchema = z.object({
  text: z.string().min(1),
  label: z.enum(['Verified fact', 'Unverified claim', 'AI interpretation']),
});
export const statusSchema = z.enum(['Registration matched', 'Registration not found', 'Could not be verified', 'Not applicable / not established as necessary']);
export const sourceSchema = z.object({ title: z.string().min(1), url: z.url().refine((value) => /^https?:\/\//.test(value)), purpose: z.string().min(1) });
export const claimSchema = z.object({
  contentType: z.string().min(1),
  entities: z.array(z.string()).max(20),
  products: z.array(z.string()).max(20),
  platforms: z.array(z.string()).max(20),
  investmentClaims: z.array(z.string()).max(20),
  promisedReturns: z.array(z.string()).max(10),
  recommendations: z.array(z.string()).max(10),
  registrationNumbers: z.array(z.string()).max(10),
});
export const reportSchema = z.object({
  id: z.string().min(1),
  demo: z.boolean(),
  assessment: z.enum(['Potential warning signs detected', 'Some information verified', 'Unable to verify important claims', 'Insufficient information']),
  summary: statementSchema,
  extractedText: z.string().max(40000),
  claims: claimSchema,
  regulatory: z.object({
    regulator: z.enum(['SEBI', 'RBI', 'IRDAI', 'PFRDA', 'Not established']),
    entity: z.string().nullable(),
    registrationNumber: z.string().nullable(),
    status: statusSchema,
    explanation: statementSchema,
    links: z.array(sourceSchema),
  }),
  indicators: z.array(z.object({ title: z.string(), why: statementSchema, excerpt: z.string().nullable() })),
  evidence: z.object({
    supported: z.array(statementSchema),
    unverified: z.array(statementSchema),
    inconsistent: z.array(statementSchema),
  }),
  checklist: z.array(statementSchema),
  sources: z.array(sourceSchema),
  liveVerificationPerformed: z.boolean(),
});
export type Report = z.infer<typeof reportSchema>;
export type Claims = z.infer<typeof claimSchema>;
export type Statement = z.infer<typeof statementSchema>;
