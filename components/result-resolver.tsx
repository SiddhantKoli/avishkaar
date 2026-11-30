'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { ReportView } from '@/components/report-view';
import type { Report } from '@/lib/schemas/report';

const memoryCache = new Map<string, { raw: string; report: Report }>();

function getStoredReportSnapshot(id: string): Report | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw =
      sessionStorage.getItem(`finsight_report_${id}`) ||
      localStorage.getItem(`finsight_report_${id}`);

    if (!raw) return null;

    const cached = memoryCache.get(id);
    if (cached && cached.raw === raw) {
      return cached.report;
    }

    const report = JSON.parse(raw) as Report;
    memoryCache.set(id, { raw, report });
    return report;
  } catch {}
  return null;
}

function subscribeStorage(callback: () => void): () => void {
  window.addEventListener('storage', callback);
  return () => window.removeEventListener('storage', callback);
}

export function ResultResolver({
  id,
  serverReport,
}: {
  id: string;
  serverReport: Report | null;
}) {
  const clientReport = useSyncExternalStore(
    subscribeStorage,
    () => getStoredReportSnapshot(id),
    () => null
  );

  const report = serverReport ?? clientReport;

  if (report) {
    return <ReportView report={report} />;
  }

  return (
    <div className="container-page py-24 max-w-3xl">
      <h1 className="display text-5xl text-navy">Report unavailable.</h1>
      <p className="mt-5 text-muted leading-7">
        Reports are kept in temporary session memory for about 30 minutes and expire automatically. Run the check again to generate a new report.
      </p>
      <Link className="btn btn-primary mt-8" href="/check">
        Start a new check
      </Link>
    </div>
  );
}
