import Image from 'next/image';
import { Check, Clock, Cpu, Trash2 } from 'lucide-react';
import { Skyline } from '@/components/skyline';

const include = ['The promised return', 'The company or product name', 'Who is making the claim', 'Any registration number shown'];
const crowd = [
  { id: 3, left: '3%', width: 232, p: 0.1 },
  { id: 12, left: '32%', width: 256, p: 0.5 },
  { id: 4, left: '64%', width: 236, p: 0.8 },
];

export function CheckSide() {
  return <aside className="check-side" aria-label="Before you submit">
    <Skyline />
    <div className="side-card">
      <h2>Include these if you can</h2>
      <ul>{include.map((item) => <li key={item}><Check size={16} strokeWidth={3} aria-hidden="true" />{item}</li>)}</ul>
      <p>Crop out unrelated personal information before uploading.</p>
    </div>
    <div className="side-handling">
      <h2>How your content is handled</h2>
      <ul>
        <li><Trash2 size={16} aria-hidden="true" />Screenshots are discarded after extraction.</li>
        <li><Clock size={16} aria-hidden="true" />Reports expire from server memory after about 30 minutes.</li>
        <li><Cpu size={16} aria-hidden="true" />If AI is enabled, redacted text may be sent to Gemini for claim extraction.</li>
      </ul>
    </div>
    <div className="side-crowd" aria-hidden="true">
      {crowd.map((c) => <div key={c.id} className="side-peep" style={{ left: c.left, width: `${c.width}px`, ['--p' as string]: c.p }}><div className="crowd-step"><Image src={`/peeps/peep-${String(c.id).padStart(2, '0')}.svg`} alt="" width={240} height={324} unoptimized /></div></div>)}
      <div className="side-ground" />
    </div>
  </aside>;
}
