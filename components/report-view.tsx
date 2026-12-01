'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileQuestion,
  Info,
  LayoutDashboard,
  MessageSquareText,
  Scale,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { MessageView } from '@/components/message-view';
import { Skyline } from '@/components/skyline';
import type { Report, Statement, ReportScore, LegalViolation, KnowledgeBaseCitation } from '@/lib/schemas/report';

function StatementTag({ label }: { label: Statement['label'] }) {
  const style =
    label === 'Verified fact'
      ? 'tag-verified'
      : label === 'Unverified claim'
      ? 'tag-claim'
      : 'tag-interpretation';
  return <span className={`tag ${style}`}>{label}</span>;
}

function Tagged({ item, className = '' }: { item: Statement; className?: string }) {
  return (
    <div className={className}>
      <p>{item.text}</p>
      <div className="mt-2">
        <StatementTag label={item.label} />
      </div>
    </div>
  );
}

function HighlightedText({ text, excerpts }: { text: string; excerpts: string[] }) {
  const spans: { text: string; marked: boolean }[] = [];
  let cursor = 0;
  const ranges = excerpts
    .map((part) => ({ at: text.toLowerCase().indexOf(part.toLowerCase()), part }))
    .filter((entry) => entry.at >= 0)
    .sort((a, b) => a.at - b.at);

  for (const entry of ranges) {
    if (entry.at < cursor) continue;
    if (entry.at > cursor) spans.push({ text: text.slice(cursor, entry.at), marked: false });
    spans.push({ text: text.slice(entry.at, entry.at + entry.part.length), marked: true });
    cursor = entry.at + entry.part.length;
  }
  if (cursor < text.length) spans.push({ text: text.slice(cursor), marked: false });

  return (
    <p className="whitespace-pre-wrap break-words leading-8">
      {spans.map((span, index) =>
        span.marked ? (
          <mark key={index} className="claim-highlight" title="Language flagged for closer review">
            {span.text}
          </mark>
        ) : (
          <span key={index}>{span.text}</span>
        )
      )}
    </p>
  );
}

function ScoreBadge({ score }: { score: ReportScore }) {
  const isCritical = score.riskLevel === 'Critical Risk';
  const isHigh = score.riskLevel === 'High Risk';
  const isModerate = score.riskLevel === 'Moderate Risk';

  const badgeColor = isCritical
    ? 'bg-red-900/10 text-red-700 dark:text-red-400 border-red-300 dark:border-red-800'
    : isHigh
    ? 'bg-amber-900/10 text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-800'
    : isModerate
    ? 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 border-amber-200'
    : 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-200';

  return (
    <div className={`surface p-6 sm:p-8 border-l-[5px] ${isCritical || isHigh ? 'border-l-red' : isModerate ? 'border-l-amber' : 'border-l-teal'}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Scale size={20} className="text-teal" />
            <span className="eyebrow">Regulatory Compliance & Risk Assessment</span>
          </div>
          <h2 className="section-heading mt-2 text-navy">
            Risk Score: {score.riskScore}/100
          </h2>
          <p className="text-sm text-muted mt-1">
            Credibility Index: <span className="font-semibold text-navy">{score.credibilityScore}/100</span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${badgeColor}`}>
            {isCritical || isHigh ? <ShieldAlert size={15} /> : <ShieldCheck size={15} />}
            {score.riskLevel}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-5">
        <div className="h-3 w-full rounded-full bg-line overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              isCritical ? 'bg-red-600' : isHigh ? 'bg-amber-600' : isModerate ? 'bg-amber-500' : 'bg-teal-600'
            }`}
            style={{ width: `${Math.max(5, score.riskScore)}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-muted mt-1.5 font-mono">
          <span>0 (Clean / Compliant)</span>
          <span>50 (Caution)</span>
          <span>100 (Severe Fraud Risk)</span>
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-muted">{score.summary}</p>

      {/* Breakdown list */}
      <div className="mt-6 border-t border-line pt-5">
        <h3 className="font-bold text-sm text-navy mb-3">Statutory Rule Checklist</h3>
        <ul className="space-y-3">
          {score.breakdown.map((item, index) => (
            <li
              key={index}
              className="flex items-start justify-between gap-4 p-3 rounded-md bg-soft/50 text-xs sm:text-sm"
            >
              <div className="flex items-start gap-2.5">
                {item.status === 'fail' ? (
                  <XCircle size={17} className="text-red shrink-0 mt-0.5" />
                ) : item.status === 'warning' ? (
                  <AlertTriangle size={17} className="text-amber shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 size={17} className="text-teal shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="font-semibold text-navy">{item.category}</span>
                  <p className="text-muted mt-0.5">{item.reason}</p>
                  {item.statuteCited && (
                    <span className="inline-block mt-1 font-mono text-xs text-teal font-medium">
                      Law: {item.statuteCited}
                    </span>
                  )}
                </div>
              </div>
              <span
                className={`font-mono font-bold shrink-0 text-xs ${
                  item.deduction > 0 ? 'text-red' : 'text-teal'
                }`}
              >
                {item.deduction > 0 ? `+${item.deduction} Risk` : 'Compliant'}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function LegalViolationsSection({ violations }: { violations: LegalViolation[] }) {
  if (violations.length === 0) {
    return (
      <section id="violations" className="rule pt-10">
        <div className="flex items-center gap-2 mb-2">
          <Scale size={20} className="text-teal" />
          <h2 className="section-heading">Legal & Regulatory Violations</h2>
        </div>
        <p className="text-sm text-muted">
          No explicit violations of statutory RBI, SEBI, or Consumer Protection directives were detected in the submitted wording.
        </p>
      </section>
    );
  }

  return (
    <section id="violations" className="rule pt-10">
      <div className="flex items-center gap-2 mb-2">
        <Scale size={20} className="text-red" />
        <h2 className="section-heading">Legal & Regulatory Violations ({violations.length})</h2>
      </div>
      <p className="text-sm text-muted">
        The submitted content triggers specific prohibitions under Indian financial laws and regulatory directives.
      </p>

      <div className="mt-5 space-y-4">
        {violations.map((violation, index) => {
          const isCritical = violation.severity === 'critical';
          const isHigh = violation.severity === 'high';
          const badgeClass = isCritical
            ? 'bg-red-100 text-red-800 border-red-300 dark:bg-red-950 dark:text-red-300'
            : isHigh
            ? 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950 dark:text-amber-300'
            : 'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-300';

          return (
            <div key={index} className="surface p-5 border-l-4 border-l-red">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-navy text-white">
                    {violation.authority}
                  </span>
                  <h3 className="font-bold text-navy text-sm sm:text-base">{violation.regulation}</h3>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded border font-semibold uppercase ${badgeClass}`}>
                  {violation.severity} severity
                </span>
              </div>

              <p className="mt-3 text-sm leading-6 text-muted">{violation.summary}</p>

              {violation.referenceQuote && (
                <div className="mt-3 p-3 rounded bg-soft text-xs text-navy border border-line">
                  <span className="font-bold">Flagged content quote: </span>
                  <span className="italic">“{violation.referenceQuote}”</span>
                </div>
              )}

              {violation.officialActUrl && (
                <div className="mt-3">
                  <a
                    href={violation.officialActUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-teal underline font-semibold"
                  >
                    View official regulatory framework <ExternalLink size={12} />
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function KnowledgeBaseSection({ citations }: { citations: KnowledgeBaseCitation[] }) {
  if (citations.length === 0) return null;

  return (
    <section id="knowledge-base" className="rule pt-10">
      <div className="flex items-center gap-2 mb-2">
        <BookOpen size={20} className="text-teal" />
        <h2 className="section-heading">Statutory Knowledge Base References</h2>
      </div>
      <p className="text-sm text-muted">
        Provisions from the official legal knowledge base referenced during AI regulatory verification.
      </p>

      <div className="mt-5 grid sm:grid-cols-2 gap-4">
        {citations.map((citation, index) => (
          <div key={`${citation.id}-${index}`} className="surface p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-mono font-bold text-teal px-1.5 py-0.5 rounded bg-soft">
                  {citation.issuingAuthority}
                </span>
                <span className="text-xs text-muted font-mono">{citation.sectionOrClause}</span>
              </div>
              <h3 className="font-bold text-sm text-navy">{citation.documentTitle}</h3>
              <p className="text-xs text-muted mt-2 leading-5 line-clamp-4">{citation.keyProvision}</p>
            </div>
            {citation.url && (
              <div className="mt-4 pt-3 border-t border-line">
                <a
                  href={citation.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-teal underline font-medium"
                >
                  Official Reference <ExternalLink size={12} />
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

const nav = [
  ['score', 'Risk score'],
  ['overview', 'Overall assessment'],
  ['violations', 'Legal violations'],
  ['knowledge-base', 'Legal knowledge base'],
  ['summary', 'Content summary'],
  ['regulatory', 'Regulatory check'],
  ['indicators', 'Risk indicators'],
  ['evidence', 'Evidence'],
  ['checklist', 'What to check'],
  ['sources', 'Sources'],
];

export function ReportView({ report }: { report: Report }) {
  const warning = report.assessment === 'Potential warning signs detected';
  const [mode, setMode] = useState<'message' | 'analysis'>('message');

  const modes = [
    { id: 'message' as const, label: 'Message view', hint: 'Your message, with the risky phrases marked', Icon: MessageSquareText },
    { id: 'analysis' as const, label: 'Full analysis', hint: 'Score, rules checked, evidence and sources', Icon: LayoutDashboard },
  ];

  return (
    <div className="report-page">
      <section className="report-hero">
        <Skyline />
        <div className="container-page report-hero-inner">
          <div>
            <Link href="/check" className="report-back"><ArrowLeft size={16} aria-hidden="true" /> New check</Link>
            <h1 className="report-title">What we found.</h1>
            <p className="report-sub">
              {report.demo
                ? 'Sample report showing how financial claims are assessed.'
                : 'Assessed against RBI, SEBI and consumer-protection rules.'}
              {report.liveVerificationPerformed && <span className="report-live"><CheckCircle2 size={14} aria-hidden="true" /> Live AI verification</span>}
            </p>
          </div>
          <div className="mode-wrap">
            <div role="group" aria-label="How to view this report" className="mode-switch">
              {modes.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={mode === id}
                  className="mode-btn"
                  onClick={() => setMode(id)}
                >
                  <Icon size={17} aria-hidden="true" /> {label}
                </button>
              ))}
            </div>
            <p className="mode-hint">{modes.find((m) => m.id === mode)?.hint}</p>
          </div>
        </div>
      </section>

      <div className="container-page py-8 sm:py-10">
        {report.demo && (
          <div role="status" className="mb-8 flex items-start gap-3 rounded-lg border demo-banner px-5 py-4 text-sm font-semibold">
            <AlertTriangle size={18} className="shrink-0" /> DEMO MODE: sample result, not a live regulatory check
          </div>
        )}

        {mode === 'message' ? (
          <div>
            <MessageView report={report} onOpenAnalysis={() => { setMode('analysis'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
          </div>
        ) : (
          <div>
      <div className="grid lg:grid-cols-[210px_minmax(0,1fr)] gap-10 lg:gap-14">
        <nav aria-label="Report sections" className="hidden lg:block">
          <div className="sticky top-7 border-l border-line pl-4 text-sm space-y-3">
            {nav.map(([id, title]) => (
              <a key={id} href={`#${id}`} className="block text-muted hover:text-navy hover:underline">
                {title}
              </a>
            ))}
          </div>
        </nav>

        <div className="min-w-0 space-y-12 pb-10">
          {/* Section 1: Score & Breakdown */}
          <section id="score">
            <ScoreBadge score={report.score} />
          </section>

          {/* Section 2: Overview */}
          <section
            id="overview"
            className={`surface p-6 sm:p-8 border-l-[5px] ${warning ? 'border-l-amber' : 'border-l-teal'}`}
          >
            <div className="flex gap-3 items-center">
              {warning ? <AlertTriangle className="text-amber" size={23} /> : <Info className="text-teal" size={23} />}
              <span className="eyebrow">Overall assessment</span>
            </div>
            <h2 className="section-heading mt-4 text-navy">{report.assessment}</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              This describes the submitted wording against RBI, SEBI, and Indian financial regulations. It is not an endorsement of any person, company, or investment.
            </p>
            <div className="mt-4">
              <StatementTag label="AI interpretation" />
            </div>
          </section>

          {/* Section 3: Legal Violations */}
          <LegalViolationsSection violations={report.legalViolations} />

          {/* Section 4: Knowledge Base Citations */}
          <KnowledgeBaseSection citations={report.knowledgeBaseCitations} />

          {/* Section 5: Summary */}
          <section id="summary" className="rule pt-10">
            <h2 className="section-heading">Content summary</h2>
            <div className="mt-5 leading-7">
              <Tagged item={report.summary} />
            </div>
            <div className="surface mt-6 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h3 className="font-bold text-sm text-navy">Text examined</h3>
                <StatementTag label="Unverified claim" />
              </div>
              <HighlightedText
                text={report.extractedText}
                excerpts={report.indicators
                  .map((item) => item.excerpt)
                  .filter((value): value is string => Boolean(value))}
              />
            </div>
          </section>

          {/* Section 6: Regulatory Check */}
          <section id="regulatory" className="rule pt-10">
            <h2 className="section-heading">Regulatory check</h2>
            <div className="mt-5 grid sm:grid-cols-2 gap-x-8 gap-y-5 text-sm">
              <div>
                <p className="text-muted">Relevant regulator</p>
                <p className="font-semibold mt-1">{report.regulatory.regulator}</p>
                <StatementTag label="AI interpretation" />
              </div>
              <div>
                <p className="text-muted">Entity named</p>
                <p className="font-semibold mt-1">{report.regulatory.entity || 'Not established'}</p>
                <StatementTag label={report.regulatory.entity ? 'Unverified claim' : 'AI interpretation'} />
              </div>
              <div>
                <p className="text-muted">Registration number in post</p>
                <p className="font-mono text-xs font-semibold mt-1 break-all">
                  {report.regulatory.registrationNumber || 'None found'}
                </p>
                <StatementTag
                  label={report.regulatory.registrationNumber ? 'Unverified claim' : 'AI interpretation'}
                />
              </div>
              <div>
                <p className="text-muted">Verification status</p>
                <p className="font-semibold mt-1">
                  {report.regulatory.status === 'Could not be verified'
                    ? 'Could not be verified automatically'
                    : report.regulatory.status}
                </p>
                <StatementTag label="AI interpretation" />
              </div>
            </div>
            <div className="mt-6 rounded-lg soft-panel px-5 py-4 text-sm leading-6">
              <Tagged item={report.regulatory.explanation} />
            </div>
            {report.regulatory.links.length > 0 && (
              <div className="mt-5">
                <p className="text-sm font-semibold mb-2">Official pages for manual lookup</p>
                <ul className="space-y-2">
                  {report.regulatory.links.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-teal underline underline-offset-4"
                      >
                        {source.title}
                        <ExternalLink size={14} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* Section 7: Risk Indicators */}
          <section id="indicators" className="rule pt-10">
            <h2 className="section-heading">Risk indicators</h2>
            <p className="mt-3 text-sm text-muted">These are prompts for further checking, not proof of wrongdoing.</p>
            {report.indicators.length ? (
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {report.indicators.map((item, index) => (
                  <li key={`${item.title}-${index}`} className="py-5 grid sm:grid-cols-[180px_1fr] gap-2 sm:gap-7">
                    <h3 className="font-bold text-navy">{item.title}</h3>
                    <Tagged item={item.why} className="text-sm leading-6 text-muted" />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 text-sm text-muted">
                No specific wording patterns were detected in the submitted text. This does not verify the claims.
              </p>
            )}
          </section>

          {/* Section 8: Evidence */}
          <section id="evidence" className="rule pt-10">
            <h2 className="section-heading">Evidence</h2>
            <p className="mt-3 text-sm text-muted">
              Live verification not performed. Claims need checking against independent evidence.
            </p>
            <Accordion type="multiple" defaultValue={['unverified']} className="mt-5 border-t border-line">
              <AccordionItem value="supported">
                <AccordionTrigger>
                  <span className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-teal" />
                    Supported by available evidence ({report.evidence.supported.length})
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  {report.evidence.supported.length ? (
                    <ul className="space-y-4">
                      {report.evidence.supported.map((item, index) => (
                        <li key={index}>
                          <Tagged item={item} />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    'No claim was independently confirmed.'
                  )}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="unverified">
                <AccordionTrigger>
                  <span className="flex items-center gap-2">
                    <FileQuestion size={18} className="text-amber" />
                    Could not be verified ({report.evidence.unverified.length})
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  {report.evidence.unverified.length ? (
                    <ul className="space-y-4">
                      {report.evidence.unverified.map((item, index) => (
                        <li key={index}>
                          <Tagged item={item} />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    'No explicit investment claim was extracted.'
                  )}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="inconsistent">
                <AccordionTrigger>
                  <span className="flex items-center gap-2">
                    <ShieldCheck size={18} className="text-muted" />
                    Appears inconsistent with evidence ({report.evidence.inconsistent.length})
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  {report.evidence.inconsistent.length ? (
                    <ul className="space-y-4">
                      {report.evidence.inconsistent.map((item, index) => (
                        <li key={index}>
                          <Tagged item={item} />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    'No independent comparison was performed.'
                  )}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>

          {/* Section 9: Checklist */}
          <section id="checklist" className="rule pt-10">
            <h2 className="section-heading">What to check before acting</h2>
            <ol className="mt-5 space-y-5">
              {report.checklist.map((item, index) => (
                <li key={index} className="grid grid-cols-[2rem_1fr] gap-3">
                  <span className="font-mono text-sm text-teal mt-1">{String(index + 1).padStart(2, '0')}</span>
                  <Tagged item={item} className="text-sm leading-6" />
                </li>
              ))}
            </ol>
          </section>

          {/* Section 10: Sources */}
          <section id="sources" className="rule pt-10">
            <h2 className="section-heading">Sources & Legal References</h2>
            <p className="mt-3 text-sm text-muted">
              Official regulatory lookup portals, statutes from the knowledge base, and submitted pages referenced in this report.
            </p>
            <ul className="mt-5 space-y-4">
              {report.sources.map((source) => (
                <li key={source.url} className="flex items-start gap-3">
                  <ExternalLink size={16} className="text-teal shrink-0 mt-1" />
                  <div>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-sm text-teal underline underline-offset-4"
                    >
                      {source.title}
                    </a>
                    <p className="text-xs text-muted mt-1">{source.purpose}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
          </div>
        )}
      </div>
    </div>
  );
}
