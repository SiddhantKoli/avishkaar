import Image from 'next/image';
import { ArrowUpRight, CircleHelp, ScanSearch } from 'lucide-react';

export function LandingScene() {
  return <div className="landing-scene" role="group" aria-label="Fictional example showing how a financial post becomes a credibility report">
    <div className="landing-scene-grid" aria-hidden="true" />
    <div className="scene-topline"><span>One post, examined</span><span className="font-mono">FIN-SIGHT / EXAMPLE 01</span></div>
    <div className="scene-content">
      <article className="scene-post">
        <div className="scene-post-head"><div className="scene-post-avatar" aria-hidden="true">NL</div><div><p className="scene-entity">Northstar Lantern Capital</p><p className="scene-meta">Fictional example post</p></div><ArrowUpRight className="scene-post-arrow" size={17} aria-hidden="true" /></div>
        <p className="scene-post-copy">Join our stock trading club. <mark className="claim-highlight">Guaranteed 30% monthly returns</mark> with zero risk. Only today: send the fee to my personal UPI ID.</p>
        <div className="scene-post-foot"><span className="scene-underlined">Claim selected for review</span><span>01 / 03</span></div>
      </article>

      <div className="scene-bridge" aria-hidden="true"><span className="scene-bridge-line" /><span className="scene-bridge-mark"><Image src="/fin-sight-mark.svg" alt="" width={42} height={42} /></span></div>

      <article className="scene-finding">
        <div className="scene-finding-head"><ScanSearch size={19} aria-hidden="true" /><span>FIN-SIGHT REPORT</span><span className="font-mono">01</span></div>
        <div className="scene-finding-body"><p className="scene-finding-kicker">Overall assessment</p><h2>Potential warning signs detected</h2><div className="scene-finding-rule" /><dl><div><dt>Return promise</dt><dd>Needs independent evidence</dd></div><div><dt>Registration</dt><dd>Could not be verified automatically</dd></div></dl></div>
        <div className="scene-finding-foot"><CircleHelp size={15} aria-hidden="true" /> No real or fake verdict</div>
      </article>
    </div>
    <div className="scene-bottomline"><span>Submitted wording</span><span>Claims extracted</span><span>Questions to check</span></div>
  </div>;
}
