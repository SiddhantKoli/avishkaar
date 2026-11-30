import Image from 'next/image';

const people = [
  { id: 1, x: -5, size: 158, bottom: 4, travel: 52, time: 6.8, delay: -1.2, layer: 1 },
  { id: 2, x: 5, size: 184, bottom: -9, travel: -60, time: 7.4, delay: -3.5, layer: 2 },
  { id: 3, x: 14, size: 162, bottom: 8, travel: 50, time: 6.2, delay: -4.8, layer: 1 },
  { id: 4, x: 24, size: 190, bottom: -11, travel: -68, time: 8.2, delay: -2.2, layer: 2 },
  { id: 5, x: 33, size: 165, bottom: 12, travel: 55, time: 7.1, delay: -5.4, layer: 1 },
  { id: 6, x: 43, size: 190, bottom: -7, travel: -62, time: 7.7, delay: -1.7, layer: 2 },
  { id: 7, x: 52, size: 164, bottom: 10, travel: 60, time: 8.1, delay: -4.2, layer: 1 },
  { id: 8, x: 61, size: 188, bottom: -13, travel: -53, time: 6.6, delay: -3.9, layer: 2 },
  { id: 9, x: 71, size: 163, bottom: 7, travel: 50, time: 7.6, delay: -5.8, layer: 1 },
  { id: 10, x: 81, size: 191, bottom: -9, travel: -60, time: 8.4, delay: -1.3, layer: 2 },
  { id: 11, x: 91, size: 167, bottom: 11, travel: 55, time: 7.2, delay: -4.7, layer: 1 },
  { id: 12, x: 102, size: 182, bottom: -8, travel: -65, time: 6.9, delay: -2.6, layer: 2 },
  { id: 13, x: 0, size: 137, bottom: 27, travel: 45, time: 8.3, delay: -3.1, layer: 0 },
  { id: 14, x: 38, size: 142, bottom: 29, travel: -42, time: 7.5, delay: -5.1, layer: 0 },
  { id: 15, x: 68, size: 139, bottom: 26, travel: 48, time: 6.7, delay: -2.9, layer: 0 },
  { id: 16, x: 97, size: 144, bottom: 28, travel: -45, time: 7.9, delay: -4.4, layer: 0 },
] as const;

export function ClaimCrowd() {
  return <div className="claim-crowd" role="img" aria-label="Illustrated people moving through a crowd, with a fictional financial claim highlighted for closer inspection">
    <div className="claim-crowd-caption" aria-hidden="true"><span>Claims move through a crowd</span><span>Look closer at one</span></div>
    <div className="claim-crowd-people" aria-hidden="true">
      {people.map((person) => <div
        key={person.id}
        className="claim-crowd-walker"
        style={{
          left: `${person.x}%`,
          bottom: `${person.bottom}px`,
          width: `${person.size}px`,
          zIndex: person.layer,
          ['--crowd-travel' as string]: `${person.travel}px`,
          ['--crowd-time' as string]: `${person.time}s`,
          ['--crowd-delay' as string]: `${person.delay}s`,
        }}
      ><div className="claim-crowd-step"><Image src={`/peeps/peep-${String(person.id).padStart(2, '0')}.svg`} alt="" width={240} height={324} unoptimized /></div></div>)}
    </div>
    <div className="claim-crowd-focus" aria-hidden="true"><span className="claim-crowd-focus-label">A claim worth checking</span><span className="claim-crowd-focus-text">“Guaranteed 30% monthly returns”</span><span className="claim-crowd-focus-dot" /></div>
  </div>;
}
