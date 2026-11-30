import type { Report } from '@/lib/schemas/report';

const ttlMs = 30 * 60 * 1000;
const globalStore = globalThis as typeof globalThis & { __finSightReports?: Map<string, { report: Report; expires: number }> };
const reports = globalStore.__finSightReports ?? new Map<string, { report: Report; expires: number }>();
globalStore.__finSightReports = reports;

export function saveReport(report: Report): void {
  for (const [id, item] of reports) if (item.expires < Date.now()) reports.delete(id);
  reports.set(report.id, { report, expires: Date.now() + ttlMs });
}
export function getReport(id: string): Report | null {
  const item = reports.get(id);
  if (!item) return null;
  if (item.expires < Date.now()) { reports.delete(id); return null; }
  return item.report;
}
