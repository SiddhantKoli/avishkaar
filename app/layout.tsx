import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ThemeToggle } from '@/components/theme-toggle';
import './globals.css';

export const metadata: Metadata = {
  title: 'FIN-SIGHT | Check financial claims',
  description: 'An educational tool for examining financial posts and checking what can be verified.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('finsight_theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <header className="site-header border-b border-line bg-surface">
          <div className="container-page flex min-h-18 items-center justify-between gap-4">
            <Link href="/" className="brand-lockup flex items-center gap-2 text-navy" aria-label="FIN-SIGHT home">
              <Image src="/fin-sight-mark-v2.png" alt="" width={42} height={42} priority />
              <span>FIN-SIGHT</span>
            </Link>
            <div className="flex items-center gap-3 sm:gap-6">
              <nav aria-label="Main navigation" className="flex items-center gap-4 sm:gap-7 text-sm font-semibold text-navy">
                <Link className="hover:underline" href="/check">Check content</Link>
                <Link className="hover:underline" href="/about">About</Link>
              </nav>
              <ThemeToggle />
            </div>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="site-footer border-t border-line bg-surface">
          <div className="container-page py-4 flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-start text-sm text-muted">
            <p className="max-w-4xl">
              FIN-SIGHT is for financial education. It does not provide investment advice, certify a post as safe, or protect against loss.
            </p>
            <div className="flex gap-5">
              <Link href="/about" className="underline underline-offset-4">How it works</Link>
              <Link href="/check" className="underline underline-offset-4">Check a post</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
