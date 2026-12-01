'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, LayoutDashboard, MessageSquareText } from 'lucide-react';
import { AnalysisView } from '@/components/analysis-view';
import { MessageView } from '@/components/message-view';
import { Skyline } from '@/components/skyline';
import type { Report } from '@/lib/schemas/report';

export function ReportView({ report }: { report: Report }) {
  const [mode, setMode] = useState<'message' | 'analysis'>('message');

  return (
    <div className="report-page">
      <section className="report-hero">
        <Skyline />
        <div className="container-page report-hero-inner">
          <div>
            <Link href="/check" className="report-back"><ArrowLeft size={16} aria-hidden="true" /> New check</Link>
            <h1 className="report-title">What we found.</h1>
            <p className="report-sub">
              Checked against built-in RBI, SEBI and consumer-protection references.
              {report.liveVerificationPerformed && <span className="report-live"><CheckCircle2 size={14} aria-hidden="true" /> AI-assisted analysis</span>}
            </p>
          </div>
          <div className="mode-wrap">
            <div role="group" aria-label="How to view this report" className="mode-switch">
              <button type="button" aria-pressed={mode === 'message'} className="mode-btn" onClick={() => setMode('message')}>
                <MessageSquareText size={17} aria-hidden="true" /> Message view
              </button>
              <button type="button" aria-pressed={mode === 'analysis'} className="mode-btn" onClick={() => setMode('analysis')}>
                <LayoutDashboard size={17} aria-hidden="true" /> Full analysis
              </button>
            </div>
            <p className="mode-hint">
              {mode === 'message' ? 'Your message, with the risky phrases marked' : 'A guided read of the findings and references'}
            </p>
          </div>
        </div>
      </section>

      <div className="container-page report-content">
        {mode === 'message' ? (
          <MessageView report={report} onOpenAnalysis={() => { setMode('analysis'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
        ) : (
          <AnalysisView report={report} />
        )}
      </div>
    </div>
  );
}
