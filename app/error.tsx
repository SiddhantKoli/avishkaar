'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertCircle, RotateCcw } from 'lucide-react';

export default function GlobalErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('FIN-SIGHT application error caught:', error);
  }, [error]);

  return (
    <div className="container-page py-24 max-w-3xl">
      <div className="flex items-center gap-3 text-red mb-3">
        <AlertCircle size={28} />
        <span className="eyebrow text-red">Something went wrong</span>
      </div>
      <h1 className="display text-4xl sm:text-5xl text-navy">We couldn&apos;t load this page.</h1>
      <p className="mt-4 text-muted leading-7">
        An unexpected error occurred while processing the content. You can try loading the page again, or start a fresh check.
      </p>
      {error.message && (
        <div className="mt-4 p-3 rounded bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs font-mono text-red-700 dark:text-red-300">
          {error.message}
        </div>
      )}
      <div className="mt-8 flex flex-wrap gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="btn btn-secondary inline-flex items-center gap-2"
        >
          <RotateCcw size={16} /> Try again
        </button>
        <Link href="/check" className="btn btn-primary">
          Start a new check
        </Link>
      </div>
    </div>
  );
}
