import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { LandingScene } from '@/components/landing-scene';
import { ClaimCrowd } from '@/components/claim-crowd';

export default function HomePage() {
  return <>
    <section className="landing-hero">
      <div className="container-page home-container landing-intro">
        <p className="landing-kicker"><span className="landing-kicker-line" />Financial claims, in focus</p>
        <h1 className="display landing-title">A post travels fast.<br />A claim deserves a closer look.</h1>
        <p className="landing-lead">See the post. Check the facts. Think before you invest. FIN-SIGHT helps you separate a confident promise from what can actually be checked.</p>
        <div className="landing-actions"><Link href="/check" className="btn btn-primary">Check content <ArrowRight size={18} aria-hidden="true" /></Link><Link href="/results/demo" className="btn btn-secondary">View sample report</Link></div>
        <p className="landing-caveat">An educational check, never investment advice.</p>
      </div>
      <div className="container-page crowd-shell"><ClaimCrowd /></div>
      <div className="container-page scene-shell"><LandingScene /></div>
    </section>
    <section className="border-b border-line bg-surface"><div className="container-page home-container py-14 sm:py-18 grid lg:grid-cols-[.8fr_1.2fr] gap-10 lg:gap-18"><div><p className="eyebrow mb-4">The method</p><h2 className="section-heading max-w-sm">A report that shows its limits.</h2><p className="mt-4 text-muted leading-7 max-w-md">A confident claim is still a claim. The report points out warning signs and gives you official places to check next.</p></div><ol className="divide-y divide-line border-t border-b border-line">{[['01','Submit','Upload a screenshot, paste text, or add a public URL.'],['02','Examine','We extract the claims, name possible warning signs, and identify a relevant regulator when one is clear.'],['03','Check further','Use the report’s official links to verify names and registration details yourself.']].map(([n,t,d])=><li key={n} className="grid grid-cols-[3rem_1fr] gap-4 py-5"><span className="font-mono text-sm text-teal">{n}</span><div><h3 className="font-bold text-navy">{t}</h3><p className="mt-1 text-sm text-muted leading-6">{d}</p></div></li>)}</ol></div></section>
    <section className="container-page home-container py-16 sm:py-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6"><div><p className="eyebrow mb-4">Keep the question open</p><h2 className="section-heading max-w-xl">What is the source? What is missing? What can be checked?</h2></div><Link href="/check" className="btn btn-primary shrink-0 self-start md:self-auto">Start a check <ArrowRight size={18} aria-hidden="true" /></Link></section>
  </>;
}
