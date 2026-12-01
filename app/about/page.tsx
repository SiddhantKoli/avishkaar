import Link from 'next/link';
import { ArrowRight, BookOpen, Scale, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container-page about-page py-14 sm:py-20">
      <div className="max-w-3xl">
        <p className="eyebrow mb-5">About FIN-SIGHT</p>
        <h1 className="display text-5xl sm:text-6xl text-navy">A habit of checking.</h1>
        <p className="mt-7 text-lg leading-8 text-muted">
          FIN-SIGHT is an AI-powered financial literacy and regulatory verification tool. It helps readers, investors, and consumers critically examine financial posts, ads, trading tips, or forwarded messages before acting or risking funds.
        </p>
      </div>

      <div className="mt-14 grid lg:grid-cols-[1fr_1fr] gap-x-20 border-t border-line">
        <section className="py-8 border-b border-line">
          <div className="flex items-center gap-2 mb-2">
            <Scale size={20} className="text-teal" />
            <h2 className="section-heading">Regulatory Risk Scoring</h2>
          </div>
          <p className="mt-4 leading-7 text-muted">
            FIN-SIGHT evaluates submitted claims and produces a Risk Score (0–100) and Credibility Index. It penalizes illegal promises of guaranteed returns, unauthorized advice, personal payment solicitations, and deceptive dark patterns.
          </p>
        </section>

        <section className="py-8 border-b border-line">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen size={20} className="text-teal" />
            <h2 className="section-heading">RBI & SEBI Knowledge Base</h2>
          </div>
          <p className="mt-4 leading-7 text-muted">
            The verification engine references official Indian financial regulations: the Banning of Unregulated Deposit Schemes Act (BUDS Act, 2019), RBI Digital Lending Guidelines, FEMA 1999 Forex Alert List, SEBI (Investment Advisers) Regulations, SEBI Finfluencer Circulars, and CCPA Dark Patterns Guidelines.
          </p>
        </section>

        <section className="py-8 border-b border-line">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck size={20} className="text-teal" />
            <h2 className="section-heading">Privacy & Data Handling</h2>
          </div>
          <p className="mt-4 leading-7 text-muted">
            Screenshots are processed in memory and never stored on disk. Local OCR screens for sensitive patterns (PAN, Aadhaar, debit cards, OTPs) and redacts them before AI analysis. Reports are held in ephemeral memory for 30 minutes.
          </p>
        </section>

        <section className="py-8 border-b border-line">
          <h2 className="section-heading">How the analysis works</h2>
          <p className="mt-4 leading-7 text-muted">
            FIN-SIGHT checks submitted wording with local rules and a built-in legal knowledge base. When Google Gemini is configured, it can also help extract claims and compare them with those references. The report does not independently confirm a person’s registration or the truth of a financial claim.
          </p>
        </section>
      </div>

      <div className="mt-10">
        <Link href="/check" className="btn btn-primary">
          Check content <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
