'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, ChevronRight, CircleHelp, FileText, Scale, ShieldCheck } from 'lucide-react';
import type { Report, Statement } from '@/lib/schemas/report';

const sections = [
  { id: 'takeaway', label: 'The takeaway' },
  { id: 'signals', label: 'What stood out' },
  { id: 'rules', label: 'Relevant rules' },
  { id: 'verification', label: 'What needs checking' },
  { id: 'actions', label: 'What to do next' },
  { id: 'source-text', label: 'Text and sources' },
] as const;

function riskTone(level: Report['score']['riskLevel']) {
  if (level === 'Critical Risk') return 'critical';
  if (level === 'High Risk') return 'high';
  if (level === 'Moderate Risk') return 'moderate';
  return 'low';
}

function StatementList({ items, empty }: { items: Statement[]; empty: string }) {
  if (items.length === 0) return <p className="analysis-empty">{empty}</p>;
  return <ul className="analysis-plain-list">{items.map((item, index) => <li key={index}>{item.text}</li>)}</ul>;
}

export function AnalysisView({ report }: { report: Report }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = sections[activeIndex];
  const next = sections[activeIndex + 1];
  const scoreDrivers = report.score.breakdown.filter((item) => item.status === 'fail' && item.deduction > 0);
  const tone = riskTone(report.score.riskLevel);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const offset = window.innerWidth < 900 ? 132 : 160;
      let current = 0;
      sections.forEach((section, index) => {
        const node = rootRef.current?.querySelector(`#${section.id}`);
        if (node && node.getBoundingClientRect().top <= offset) current = index;
      });
      setActiveIndex(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="analysis-layout" ref={rootRef}>
      <aside className="analysis-track" aria-label="Analysis reading progress">
        <div className="analysis-track-inner">
          <div className={`analysis-score analysis-score-${tone}`}>
            <div>
              <p className="analysis-score-label">Risk score</p>
              <p className="analysis-score-number">{report.score.riskScore}<span>/100</span></p>
            </div>
            <span className="analysis-risk-level">{report.score.riskLevel}</span>
          </div>
          <div className="analysis-progress" aria-label={`Section ${activeIndex + 1} of ${sections.length}: ${active.label}`}>
            <div className="analysis-progress-copy"><span>Reading progress</span><strong>{activeIndex + 1} of {sections.length}</strong></div>
            <div className="analysis-progress-track"><span style={{ width: `${((activeIndex + 1) / sections.length) * 100}%` }} /></div>
          </div>
          <nav className="analysis-track-nav" aria-label="Full analysis sections">
            {sections.map((section, index) => (
              <a key={section.id} href={`#${section.id}`} aria-current={activeIndex === index ? 'location' : undefined}>
                <span className="analysis-track-marker" aria-hidden="true">{index < activeIndex ? <Check size={13} /> : index + 1}</span>
                <span>{section.label}</span>
              </a>
            ))}
          </nav>
          <div className="analysis-track-now">
            <span>Now: {active.label}</span>
            {next && <a href={`#${next.id}`}>Next: {next.label} <ChevronRight size={14} aria-hidden="true" /></a>}
          </div>
        </div>
      </aside>

      <div className="analysis-main">
        <section id="takeaway" className="analysis-section analysis-intro" aria-labelledby="takeaway-title">
          <p className="analysis-kicker">Full analysis</p>
          <h2 id="takeaway-title">The short version</h2>
          <div className="analysis-verdict">
            <p className="analysis-verdict-label">Overall assessment</p>
            <h3>{report.assessment}</h3>
            <p>{report.score.summary}</p>
          </div>
          <p className="analysis-caution">This score describes wording that needs a closer look. It does not confirm whether a person is registered or a financial claim is true.</p>

          <div className="analysis-subhead">
            <h3>What added to the score</h3>
            <span>{scoreDrivers.length} {scoreDrivers.length === 1 ? 'factor' : 'factors'}</span>
          </div>
          {scoreDrivers.length > 0 ? (
            <ul className="analysis-drivers">
              {scoreDrivers.map((item) => (
                <li key={item.category}>
                  <div><strong>{item.category}</strong><p>{item.reason}</p></div>
                  <span>+{item.deduction}</span>
                </li>
              ))}
            </ul>
          ) : <p className="analysis-empty">No score-raising patterns were found in the submitted text.</p>}
          <details className="analysis-disclosure">
            <summary>See every score check <ChevronRight size={17} aria-hidden="true" /></summary>
            <ul className="analysis-checks">
              {report.score.breakdown.map((item) => (
                <li key={item.category}>
                  <span className={`analysis-check-status analysis-check-${item.status}`}>{item.status === 'fail' ? 'Flagged' : item.status === 'warning' ? 'Review' : 'No flag'}</span>
                  <div><strong>{item.category}</strong><p>{item.reason}</p>{item.statuteCited && <small>{item.statuteCited}</small>}</div>
                  <b>{item.status === 'fail' && item.deduction > 0 ? `+${item.deduction}` : '0'}</b>
                </li>
              ))}
            </ul>
            <p className="analysis-footnote">The risk score is capped at 100. Credibility index: {report.score.credibilityScore}/100. This is the inverse of the risk score, not a separate verification.</p>
          </details>
        </section>

        <section id="signals" className="analysis-section" aria-labelledby="signals-title">
          <div className="analysis-section-heading"><span className="analysis-section-icon"><CircleHelp size={21} /></span><div><p className="analysis-kicker">The wording</p><h2 id="signals-title">What stood out</h2></div></div>
          <p className="analysis-lead">These patterns suggest questions to ask. A flag by itself is not proof of wrongdoing.</p>
          {report.indicators.length > 0 ? (
            <ol className="analysis-signals">
              {report.indicators.map((item, index) => (
                <li key={`${item.title}-${index}`}>
                  <span className="analysis-signal-number">{String(index + 1).padStart(2, '0')}</span>
                  <div><h3>{item.title}</h3><p>{item.why.text}</p>{item.excerpt && <blockquote>“{item.excerpt}”</blockquote>}</div>
                </li>
              ))}
            </ol>
          ) : <p className="analysis-empty">No specific wording patterns were found. That does not verify the post.</p>}
        </section>

        <section id="rules" className="analysis-section" aria-labelledby="rules-title">
          <div className="analysis-section-heading"><span className="analysis-section-icon"><Scale size={21} /></span><div><p className="analysis-kicker">Legal context</p><h2 id="rules-title">Relevant rules</h2></div></div>
          <p className="analysis-lead">The report matched wording to these rules. Open a reference to read why it was included; a match is not a legal finding.</p>
          {report.legalViolations.length > 0 ? (
            <div className="analysis-disclosure-list">
              {report.legalViolations.map((item, index) => (
                <details className="analysis-disclosure" key={`${item.regulation}-${index}`}>
                  <summary><span><small>{item.authority} · {item.severity} concern</small><strong>{item.regulation}</strong></span><ChevronRight size={18} aria-hidden="true" /></summary>
                  <div className="analysis-disclosure-body"><p>{item.summary}</p>{item.referenceQuote && <p className="analysis-quote">Wording noted: “{item.referenceQuote}”</p>}{item.officialActUrl && <a href={item.officialActUrl} target="_blank" rel="noopener noreferrer">Open official framework <ArrowUpRight size={15} aria-hidden="true" /></a>}</div>
                </details>
              ))}
            </div>
          ) : <p className="analysis-empty">No specific legal concerns were listed for this text.</p>}
          {report.knowledgeBaseCitations.length > 0 && (
            <div className="analysis-reference-group">
              <h3>Knowledge-base references <span>{report.knowledgeBaseCitations.length}</span></h3>
              <p>The passages used during the rule check are available below.</p>
              <div className="analysis-disclosure-list">
                {report.knowledgeBaseCitations.map((item, index) => (
                  <details className="analysis-disclosure" key={`${item.id}-${index}`}>
                    <summary><span><small>{item.issuingAuthority} · {item.sectionOrClause}</small><strong>{item.documentTitle}</strong></span><ChevronRight size={18} aria-hidden="true" /></summary>
                    <div className="analysis-disclosure-body"><p>{item.keyProvision}</p>{item.url && <a href={item.url} target="_blank" rel="noopener noreferrer">Read the official source <ArrowUpRight size={15} aria-hidden="true" /></a>}</div>
                  </details>
                ))}
              </div>
            </div>
          )}
        </section>

        <section id="verification" className="analysis-section" aria-labelledby="verification-title">
          <div className="analysis-section-heading"><span className="analysis-section-icon"><ShieldCheck size={21} /></span><div><p className="analysis-kicker">Evidence check</p><h2 id="verification-title">What needs checking</h2></div></div>
          <p className="analysis-lead">The report can find claims and point to official records. It cannot confirm a registration or return promise from the submitted text alone.</p>
          <dl className="analysis-facts">
            <div><dt>Relevant regulator</dt><dd>{report.regulatory.regulator}</dd></div>
            <div><dt>Entity named</dt><dd>{report.regulatory.entity || 'Not established'}</dd></div>
            <div><dt>Registration number shown</dt><dd>{report.regulatory.registrationNumber || 'None found'}</dd></div>
            <div><dt>Verification status</dt><dd>{report.regulatory.status === 'Could not be verified' ? 'Not verified automatically' : report.regulatory.status}</dd></div>
          </dl>
          <p className="analysis-explanation">{report.regulatory.explanation.text}</p>
          <div className="analysis-reference-group">
            <h3>Evidence in this report</h3>
            <div className="analysis-disclosure-list">
              <details className="analysis-disclosure"><summary><span><strong>Supported by available evidence</strong><small>{report.evidence.supported.length} items</small></span><ChevronRight size={18} aria-hidden="true" /></summary><div className="analysis-disclosure-body"><StatementList items={report.evidence.supported} empty="No claim was independently confirmed." /></div></details>
              <details className="analysis-disclosure"><summary><span><strong>Could not be verified</strong><small>{report.evidence.unverified.length} items</small></span><ChevronRight size={18} aria-hidden="true" /></summary><div className="analysis-disclosure-body"><StatementList items={report.evidence.unverified} empty="No explicit investment claim was extracted." /></div></details>
              <details className="analysis-disclosure"><summary><span><strong>Appears inconsistent with evidence</strong><small>{report.evidence.inconsistent.length} items</small></span><ChevronRight size={18} aria-hidden="true" /></summary><div className="analysis-disclosure-body"><StatementList items={report.evidence.inconsistent} empty="No independent comparison was performed." /></div></details>
            </div>
          </div>
        </section>

        <section id="actions" className="analysis-section" aria-labelledby="actions-title">
          <div className="analysis-section-heading"><span className="analysis-section-icon"><Check size={21} /></span><div><p className="analysis-kicker">Next steps</p><h2 id="actions-title">What to do next</h2></div></div>
          <p className="analysis-lead">Check the original claim before acting or sharing it.</p>
          <ol className="analysis-actions">
            {report.checklist.map((item, index) => <li key={index}><span>{index + 1}</span><p>{item.text}</p></li>)}
          </ol>
          {report.regulatory.links.length > 0 && <div className="analysis-official-links"><h3>Official lookups</h3>{report.regulatory.links.map((link) => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.title} <ArrowUpRight size={15} aria-hidden="true" /></a>)}</div>}
        </section>

        <section id="source-text" className="analysis-section" aria-labelledby="source-title">
          <div className="analysis-section-heading"><span className="analysis-section-icon"><FileText size={21} /></span><div><p className="analysis-kicker">For reference</p><h2 id="source-title">Text and sources</h2></div></div>
          <p className="analysis-lead">Return to the original wording and follow the source links if you want to check the details yourself.</p>
          <details className="analysis-disclosure"><summary><span><strong>Text examined</strong><small>{report.extractedText.length.toLocaleString('en-IN')} characters</small></span><ChevronRight size={18} aria-hidden="true" /></summary><div className="analysis-disclosure-body"><p className="analysis-original-text">{report.extractedText}</p></div></details>
          <p className="analysis-source-summary">{report.summary.text}</p>
          <div className="analysis-reference-group">
            <h3>Sources and official pages</h3>
            {report.sources.length > 0 ? <ul className="analysis-sources">{report.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title} <ArrowUpRight size={14} aria-hidden="true" /></a><p>{source.purpose}</p></li>)}</ul> : <p className="analysis-empty">No external source links were included.</p>}
          </div>
          <a className="analysis-back-top" href="#takeaway"><ArrowUp size={16} aria-hidden="true" /> Back to the takeaway</a>
        </section>
      </div>
    </div>
  );
}
