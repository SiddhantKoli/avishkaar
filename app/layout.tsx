import type { Metadata } from 'next';
import Link from 'next/link';
import { SearchCheck } from 'lucide-react';
import './globals.css';

export const metadata: Metadata = { title: 'FIN-SIGHT | Check financial claims', description: 'An educational tool for examining financial posts and checking what can be verified.' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="min-h-screen flex flex-col">
    <header className="border-b border-line bg-surface"><div className="container-page flex min-h-18 items-center justify-between gap-4">
      <Link href="/" className="flex items-center gap-2 font-bold tracking-[-.03em] text-navy text-xl" aria-label="FIN-SIGHT home"><SearchCheck size={26} strokeWidth={2.3}/><span>FIN-SIGHT</span></Link>
      <nav aria-label="Main navigation" className="flex items-center gap-4 sm:gap-7 text-sm font-semibold text-navy"><Link className="hover:underline" href="/check">Check content</Link><Link className="hover:underline" href="/about">About</Link></nav>
    </div></header>
    <main className="flex-1">{children}</main>
    <footer className="border-t border-line bg-surface"><div className="container-page py-7 flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-start text-sm text-muted"><p className="max-w-2xl">FIN-SIGHT is for financial education. It does not provide investment advice, certify a post as safe, or protect against loss.</p><div className="flex gap-5"><Link href="/about" className="underline underline-offset-4">How it works</Link><Link href="/check" className="underline underline-offset-4">Check a post</Link></div></div></footer>
  </body></html>;
}
