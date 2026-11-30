import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ClaimCrowd } from '@/components/claim-crowd';
import { Skyline } from '@/components/skyline';

const steps = [
  { title: 'Send it in', text: 'Upload a screenshot, paste the caption, or drop a link.' },
  { title: 'See what it claims', text: 'The promises, the names and the warning signs, in plain words.' },
  { title: 'Check it officially', text: 'Links to the regulator’s own records, so you can verify it yourself.' },
];

export default function HomePage() {
  return <>
    <section className="landing-hero">
      <Skyline />
      <div className="container-page landing-copy">
        <h1 className="landing-title">Seen a money tip online? Check it before you act.</h1>
        <p className="landing-lead">FIN-SIGHT reads a finance post, reel or WhatsApp forward and shows what it claims, what looks risky, and where to verify it.</p>
        <div className="landing-actions">
          <Link href="/check" className="btn btn-primary">Check a post <ArrowRight size={18} aria-hidden="true" /></Link>
          <Link href="/results/demo" className="landing-link">See a sample report</Link>
        </div>
        <p className="landing-note">Screenshots aren’t saved. Educational, not investment advice.</p>
      </div>
      <ClaimCrowd />
    </section>

    <section className="landing-steps" aria-labelledby="how-it-works">
      <div className="container-page">
        <h2 id="how-it-works" className="landing-steps-title">How it works</h2>
        <ol className="landing-steps-list">
          {steps.map((s, i) => <li key={s.title}>
            <span className="landing-step-n" aria-hidden="true">{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>)}
        </ol>
      </div>
    </section>
  </>;
}
