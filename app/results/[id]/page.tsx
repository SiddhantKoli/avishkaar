import { makeDemoReport } from '@/data/demo/scenario';
import { getReport } from '@/lib/analysis/store';
import { ResultResolver } from '@/components/result-resolver';

export const dynamic = 'force-dynamic';

export default async function ResultsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const serverReport = id === 'demo' ? makeDemoReport() : getReport(id);

  return <ResultResolver id={id} serverReport={serverReport} />;
}
