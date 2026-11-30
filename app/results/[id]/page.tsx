import { notFound } from 'next/navigation';
import { makeDemoReport } from '@/data/demo/scenario';
import { getReport } from '@/lib/analysis/store';
import { ReportView } from '@/components/report-view';

export const dynamic = 'force-dynamic';
export default async function ResultsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const report = id === 'demo' ? makeDemoReport() : getReport(id);
  if (!report) notFound();
  return <ReportView report={report}/>;
}
