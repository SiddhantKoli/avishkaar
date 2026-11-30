import fs from 'node:fs';
import path from 'node:path';
import type { Report } from '@/lib/schemas/report';

const ttlMs = 30 * 60 * 1000;
const reportsDir = path.join(process.cwd(), '.next', 'cache', 'reports');

// Ensure reports directory exists
try {
  if (!fs.existsSync(reportsDir)) {
    fs.mkdirSync(reportsDir, { recursive: true });
  }
} catch {
  // Ignore filesystem error during static builds
}

const globalStore = globalThis as typeof globalThis & {
  __finSightReports?: Map<string, { report: Report; expires: number }>;
};
const reports = globalStore.__finSightReports ?? new Map<string, { report: Report; expires: number }>();
globalStore.__finSightReports = reports;

export function saveReport(report: Report): void {
  const expires = Date.now() + ttlMs;

  // 1. In-memory save
  for (const [id, item] of reports) {
    if (item.expires < Date.now()) reports.delete(id);
  }
  reports.set(report.id, { report, expires });

  // 2. Persistent disk save (survives Next.js multi-process workers and dev server restarts)
  try {
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, { recursive: true });
    }
    const filePath = path.join(reportsDir, `${report.id}.json`);
    fs.writeFileSync(filePath, JSON.stringify({ report, expires }), 'utf-8');
  } catch (err) {
    console.warn('Failed to persist report to disk cache:', err);
  }
}

export function getReport(id: string): Report | null {
  // 1. Check in-memory map
  const item = reports.get(id);
  if (item) {
    if (item.expires < Date.now()) {
      reports.delete(id);
      return null;
    }
    return item.report;
  }

  // 2. Check persistent disk cache (for cross-worker access in Next.js)
  try {
    const filePath = path.join(reportsDir, `${id}.json`);
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf-8');
      const data = JSON.parse(raw) as { report: Report; expires: number };
      if (data.expires < Date.now()) {
        try {
          fs.unlinkSync(filePath);
        } catch {}
        return null;
      }
      // Re-populate in-memory cache
      reports.set(id, data);
      return data.report;
    }
  } catch (err) {
    console.warn('Failed to read report from disk cache:', err);
  }

  return null;
}
