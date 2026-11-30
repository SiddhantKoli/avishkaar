import fs from 'node:fs';
import path from 'node:path';
import type { Claims } from '@/lib/schemas/report';

export type KnowledgeProvision = {
  section: string;
  heading: string;
  content: string;
  triggers: string[];
};

export type KnowledgeDocument = {
  id: string;
  title: string;
  shortTitle: string;
  authority: 'RBI' | 'SEBI' | 'IRDAI' | 'PFRDA' | 'Consumer Protection / Law';
  authorityFull: string;
  category: string;
  officialUrl: string;
  summary: string;
  provisions: KnowledgeProvision[];
  riskPenaltyScore: number;
  guidance: string;
};

export type KnowledgeBaseMatch = {
  doc: KnowledgeDocument;
  matchedProvisions: KnowledgeProvision[];
  triggeredTerms: string[];
  relevanceScore: number;
};

let cachedDocs: KnowledgeDocument[] | null = null;

export function getKnowledgeBaseDocuments(): KnowledgeDocument[] {
  if (cachedDocs) return cachedDocs;
  const dir = path.join(process.cwd(), 'data', 'knowledge-base');
  if (!fs.existsSync(dir)) {
    return [];
  }
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'));
  const docs: KnowledgeDocument[] = [];
  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(dir, file), 'utf-8');
      const doc = JSON.parse(raw) as KnowledgeDocument;
      docs.push(doc);
    } catch {
      // Ignore unparseable files
    }
  }
  cachedDocs = docs;
  return docs;
}

export function queryKnowledgeBase(text: string, claims?: Claims): KnowledgeBaseMatch[] {
  const docs = getKnowledgeBaseDocuments();
  const searchLower = `${text} ${claims?.products.join(' ') ?? ''} ${claims?.platforms.join(' ') ?? ''} ${claims?.investmentClaims.join(' ') ?? ''}`.toLowerCase();
  const matches: KnowledgeBaseMatch[] = [];

  for (const doc of docs) {
    const matchedProvisions: KnowledgeProvision[] = [];
    const triggeredTerms = new Set<string>();
    let docScore = 0;

    for (const provision of doc.provisions) {
      let provisionMatched = false;
      for (const trigger of provision.triggers) {
        if (searchLower.includes(trigger.toLowerCase())) {
          triggeredTerms.add(trigger);
          provisionMatched = true;
          docScore += 10;
        }
      }
      if (provisionMatched) {
        matchedProvisions.push(provision);
      }
    }

    // Keyword relevance in category/title
    if (doc.category.toLowerCase().split(' ').some((word) => searchLower.includes(word))) {
      docScore += 5;
    }

    if (matchedProvisions.length > 0 || docScore > 0) {
      matches.push({
        doc,
        matchedProvisions,
        triggeredTerms: Array.from(triggeredTerms),
        relevanceScore: docScore,
      });
    }
  }

  // Sort by relevance score descending
  return matches.sort((a, b) => b.relevanceScore - a.relevanceScore);
}

export function formatKnowledgeBaseForAI(matches: KnowledgeBaseMatch[]): string {
  if (matches.length === 0) {
    // Return all summaries if no specific match
    const docs = getKnowledgeBaseDocuments();
    return docs.map((d) => `### ${d.title} (${d.authority})\nCategory: ${d.category}\nOfficial URL: ${d.officialUrl}\nSummary: ${d.summary}`).join('\n\n');
  }

  return matches
    .slice(0, 5)
    .map((m) => {
      const provs = m.matchedProvisions
        .map((p) => `- ${p.section} (${p.heading}): ${p.content}`)
        .join('\n');
      return `### ${m.doc.title} (${m.doc.authority})\nOfficial URL: ${m.doc.officialUrl}\nSummary: ${m.doc.summary}\nRelevant Provisions:\n${provs}\nGuidance: ${m.doc.guidance}`;
    })
    .join('\n\n');
}
