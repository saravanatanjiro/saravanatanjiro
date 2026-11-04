'use client';

import { useReducedMotion } from 'framer-motion';

const ACTION = 'M166 150 C 214 150, 214 62, 166 62';
const REWARD = 'M70 62 C 22 62, 22 150, 70 150';
const CURVE = 'M232 158 C 262 156, 272 126, 300 112 S 346 70, 388 48';

export default function RlVisual() {
  const reduce = useReducedMotion();
  const font = { fontFamily: 'var(--font-urbanist), sans-serif' } as const;
  return (
    <div className="relative size-full overflow-hidden bg-gradient-to-br from-navy-900 to-navy-800">
      <div className="grid-lines absolute inset-0 opacity-70" />
      <svg viewBox="0 0 420 210" className="absolute inset-0 size-full" aria-hidden>
        <defs>
          <linearGradient id="rl-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0A7AE6" stopOpacity=".35" />
            <stop offset="1" stopColor="#0A7AE6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="rl-node" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#055397" />
            <stop offset="1" stopColor="#022351" />
          </linearGradient>
        </defs>

        {/* loop paths */}
        {[ACTION, REWARD].map((d, i) => (
          <g key={d}>
            <path d={d} fill="none" stroke="rgba(10,122,230,.55)" strokeWidth="1.6" className="dash-flow" />
            {!reduce && (
              <circle r="4" fill="#9fd4ff" style={{ filter: 'drop-shadow(0 0 6px #0A7AE6)' }}>
                <animateMotion dur="2.6s" repeatCount="indefinite" path={d} begin={`${i * 1.3}s`} />
              </circle>
            )}
          </g>
        ))}
        <text x="170" y="110" fontSize="10" fill="#7cc4ff" style={font}>action</text>
        <text x="42" y="110" fontSize="10" fill="#7cc4ff" style={font}>reward</text>

        {/* nodes */}
        <g>
          <rect x="70" y="40" width="96" height="44" rx="12" fill="url(#rl-node)" stroke="rgba(10,122,230,.6)" />
          <text x="118" y="67" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" style={font}>Environment</text>
        </g>
        <g className="node-glow">
          <rect x="70" y="128" width="96" height="44" rx="12" fill="url(#rl-node)" stroke="rgba(124,196,255,.85)" />
          <text x="118" y="155" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" style={font}>Agent</text>
        </g>

        {/* reward curve */}
        <line x1="232" y1="170" x2="396" y2="170" stroke="rgba(148,163,184,.35)" />
        <line x1="232" y1="170" x2="232" y2="34" stroke="rgba(148,163,184,.35)" />
        <path d={`${CURVE} L388 170 L232 170 Z`} fill="url(#rl-area)" />
        <path d={CURVE} fill="none" stroke="#7cc4ff" strokeWidth="2.4" strokeLinecap="round" className="draw-line" pathLength={300} style={{ filter: 'drop-shadow(0 0 5px rgba(10,122,230,.9))' }} />
        <text x="314" y="190" textAnchor="middle" fontSize="10" fill="#94A3B8" style={font}>training &rarr; reward</text>
      </svg>
    </div>
  );
}
