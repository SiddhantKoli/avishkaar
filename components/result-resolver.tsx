'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';
import { ReportView } from '@/components/report-view';
import type { Report } from '@/lib/schemas/report';

export function ResultResolver({
  id,
  serverReport,
}: {
  id: string;
  serverReport: Report | null;
}) {
  const [report, setReport] = useState<Report | null>(serverReport);
  const [isChecking, setIsChecking] = useState<boolean>(!serverReport);

  useEffect(() => {
    if (serverReport) {
      setReport(serverReport);
      setIsChecking(false);
      return;
    }

    try {
      const stored =
        sessionStorage.getItem(`finsight_report_${id}`) ||
        localStorage.getItem(`finsight_report_${id}`);

      if (stored) {
        const parsed = JSON.parse(stored) as Report;
        setReport(parsed);
      }
    } catch (err) {
      console.warn('Failed to resolve report from browser storage:', err);
    } finally {
      setIsChecking(false);
    }
  }, [id, serverReport]);

  if (report) {
    return <ReportView report={report} />;
  }

  if (isChecking) {
    return (
      <div className="container-page py-24 max-w-3xl flex flex-col items-center justify-center text-center">
        <Loader2 className="h-8 w-8 animate-spin text-teal mb-4" />
        <h2 className="text-xl font-semibold text-navy">Retrieving your analysis report…</h2>
        <p className="mt-2 text-sm text-muted">Checking secure session cache.</p>
      </div>
    );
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
