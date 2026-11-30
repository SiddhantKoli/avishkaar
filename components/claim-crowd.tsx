import Image from 'next/image';
import { Flag } from 'lucide-react';

type Walker = { id: number; size: number; bottom: number; layer: 1 | 2; time: number };

/* Back row: smaller, higher, slower. Front row: larger, lower, faster. Peep 15 is the one holding a phone. */
const walkers: Walker[] = [
  { id: 2, size: 132, bottom: 62, layer: 1, time: 66 },
  { id: 4, size: 136, bottom: 60, layer: 1, time: 60 },
  { id: 7, size: 130, bottom: 64, layer: 1, time: 70 },
  { id: 9, size: 134, bottom: 62, layer: 1, time: 63 },
  { id: 12, size: 138, bottom: 60, layer: 1, time: 68 },
  { id: 14, size: 132, bottom: 63, layer: 1, time: 58 },
  { id: 3, size: 136, bottom: 61, layer: 1, time: 64 },
  { id: 1, size: 174, bottom: 18, layer: 2, time: 44 },
  { id: 6, size: 180, bottom: 14, layer: 2, time: 48 },
  { id: 8, size: 178, bottom: 16, layer: 2, time: 41 },
  { id: 11, size: 172, bottom: 18, layer: 2, time: 46 },
  { id: 13, size: 176, bottom: 15, layer: 2, time: 50 },
  { id: 16, size: 174, bottom: 17, layer: 2, time: 43 },
  { id: 5, size: 178, bottom: 15, layer: 2, time: 47 },
  { id: 10, size: 176, bottom: 16, layer: 2, time: 45 },
];

const peep = (id: number) => `/peeps/peep-${String(id).padStart(2, '0')}.svg`;

export function ClaimCrowd() {
  return <div className="crowd-stage">
    <div className="crowd-walkers" aria-hidden="true">
      {walkers.map((w, i) => <div
        key={w.id}
        className="crowd-walker"
        style={{
          width: `${w.size}px`,
          bottom: `${w.bottom}px`,
          zIndex: w.layer,
          ['--t' as string]: w.time,
          ['--p' as string]: ((i + 1) * 0.6180339) % 1,
        }}
      ><div className="crowd-step"><Image src={peep(w.id)} alt="" width={240} height={324} unoptimized /></div></div>)}
    </div>

    <div className="crowd-reader">
      <div className="crowd-step crowd-reader-step"><Image src={peep(15)} alt="" width={240} height={324} unoptimized priority /></div>
      <div className="crowd-post" role="group" aria-label="Fictional example: a social media post with one claim flagged">
        <p className="crowd-post-text">Join my trading club. <mark className="crowd-claim">Guaranteed 30% monthly returns.</mark> Zero risk. Message me today.</p>
        <div className="crowd-flag-wrap"><p className="crowd-flag"><span><Flag size={14} aria-hidden="true" />Red flag: returns can’t be guaranteed</span></p></div>
      </div>
    </div>

    <div className="crowd-ground" aria-hidden="true" />
  </div>;
}
