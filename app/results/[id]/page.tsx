import { getReport } from '@/lib/analysis/store';
import { ResultResolver } from '@/components/result-resolver';

export const dynamic = 'force-dynamic';

export default async function ResultsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let serverReport = null;
  try {
    serverReport = getReport(id);
  } catch (err) {
    console.warn('Error retrieving server report for id:', id, err);
  }

  return <ResultResolver id={id} serverReport={serverReport} />;
}
