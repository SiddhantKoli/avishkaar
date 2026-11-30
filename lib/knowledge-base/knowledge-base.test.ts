import { describe, expect, it } from 'vitest';
import { getKnowledgeBaseDocuments, queryKnowledgeBase } from '@/lib/knowledge-base';

describe('knowledge base engine', () => {
  it('loads all regulatory knowledge documents', () => {
    const docs = getKnowledgeBaseDocuments();
    expect(docs.length).toBeGreaterThanOrEqual(8);
    const authorities = new Set(docs.map((d) => d.authority));
    expect(authorities.has('RBI')).toBe(true);
    expect(authorities.has('SEBI')).toBe(true);
  });

  it('matches guaranteed return claims with BUDS Act and SEBI PFUTP', () => {
    const matches = queryKnowledgeBase('Guaranteed 30% monthly returns on stock trading club');
    expect(matches.length).toBeGreaterThan(0);
    const titles = matches.map((m) => m.doc.title);
    expect(titles.some((t) => t.includes('BUDS Act') || t.includes('Banning of Unregulated Deposit Schemes'))).toBe(true);
  });

  it('matches forex queries with FEMA and RBI Alert List', () => {
    const matches = queryKnowledgeBase('Trade forex currency pairs on OctaFX using our automated trading bot');
    const titles = matches.map((m) => m.doc.title);
    expect(titles.some((t) => t.includes('Forex') || t.includes('FEMA'))).toBe(true);
  });
});
