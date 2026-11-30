/* A quiet, tone-on-tone city skyline. Generated from a fixed seed so server and client always match. */
function buildings() {
  let seed = 7;
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const out: { x: number; w: number; h: number; mast: boolean }[] = [];
  let x = -20;
  while (x < 1620) {
    const w = 46 + Math.round(rand() * 70);
    const h = 90 + Math.round(rand() * rand() * 230);
    out.push({ x, w, h, mast: rand() > 0.72 });
    x += w + Math.round(rand() * 8);
  }
  return out;
}

const city = buildings();

export function Skyline() {
  return <svg className="landing-skyline" viewBox="0 0 1600 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
    {city.map((b, i) => <g key={i}>
      <rect x={b.x} y={360 - b.h} width={b.w} height={b.h} />
      {b.mast && <rect x={b.x + b.w / 2 - 1.5} y={360 - b.h - 34} width={3} height={34} />}
    </g>)}
  </svg>;
}
