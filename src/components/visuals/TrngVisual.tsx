import { Leaf } from 'lucide-react';

// One period of a bio-potential style signal, built from integer-period sines
// so the path tiles seamlessly. Spikes mimic action potentials. Deterministic.
function buildWave(): string {
  const pts: string[] = [];
  for (let x = 0; x <= 400; x += 4) {
    const t = (x / 400) * Math.PI * 2;
    let y = 78 + Math.sin(t * 3) * 8 + Math.sin(t * 7 + 1) * 4.5 + Math.sin(t * 11 + 2) * 2.5;
    for (const c of [62, 172, 292]) {
      const d = (x - c) / 6;
      y -= 54 * Math.exp(-d * d);
      const d2 = (x - (c + 16)) / 9;
      y += 12 * Math.exp(-d2 * d2);
    }
    pts.push(`${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

const WAVE = buildWave();
const BITS = '1011001110100101100111010010110'.split('');

export default function TrngVisual() {
  return (
    <div className="relative size-full overflow-hidden bg-gradient-to-br from-navy-900 to-navy-800">
      <div className="grid-lines absolute inset-0 opacity-70" />

      <svg viewBox="0 0 400 150" preserveAspectRatio="none" className="absolute inset-x-0 top-6 h-[132px] w-full" aria-hidden>
        <defs>
          <linearGradient id="tv-wave" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#055397" />
            <stop offset=".5" stopColor="#7cc4ff" />
            <stop offset="1" stopColor="#0A7AE6" />
          </linearGradient>
        </defs>
        <g className="wave-scroll" style={{ filter: 'drop-shadow(0 0 5px rgba(10,122,230,.9))' }}>
          <path d={WAVE} fill="none" stroke="url(#tv-wave)" strokeWidth="2.2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <path d={WAVE} transform="translate(400 0)" fill="none" stroke="url(#tv-wave)" strokeWidth="2.2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <path d={WAVE} transform="translate(800 0)" fill="none" stroke="url(#tv-wave)" strokeWidth="2.2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>

      <div className="absolute left-4 top-3 inline-flex items-center gap-1.5 rounded-full border border-[rgba(10,122,230,.35)] bg-[rgba(1,21,48,.7)] px-2.5 py-1 font-mono text-[10px] text-blue-300 backdrop-blur">
        <Leaf className="size-3" /> live plant signal
      </div>
      <div className="absolute right-4 top-3 rounded-full bg-[rgba(10,122,230,.2)] px-2.5 py-1 font-mono text-[10px] text-white">
        AD8232 &rarr; Arduino
      </div>

      <div className="absolute inset-x-4 bottom-3 flex items-center justify-between font-mono text-[10px] text-blue-400">
        {BITS.map((b, i) => (
          <span key={i} className="bit" style={{ animationDelay: `${(i * 0.13).toFixed(2)}s` }}>
            {b}
          </span>
        ))}
        <span className="ml-1 rounded bg-[rgba(10,122,230,.25)] px-1.5 py-0.5 text-white">AES-256</span>
      </div>
    </div>
  );
}
