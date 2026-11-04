'use client';

import { useReducedMotion } from 'framer-motion';

type Node = { id: string; label: string; sub?: string; x: number; y: number; w: number; h: number; hot?: boolean };

const NODES: Node[] = [
  { id: 'compose', label: 'Kotlin / Compose', sub: 'native Android host', x: 20, y: 120, w: 130, h: 64, hot: true },
  { id: 'unity', label: 'Unity (UaaL)', sub: 'training scenes', x: 215, y: 30, w: 120, h: 58 },
  { id: 'arcore', label: 'ARCore', sub: 'spatial tracking', x: 385, y: 30, w: 110, h: 58 },
  { id: 'room', label: 'Room DB', sub: 'offline storage', x: 215, y: 215, w: 120, h: 58 },
  { id: 'api', label: 'FastAPI', sub: 'sync & modules', x: 385, y: 215, w: 110, h: 58 },
];

const EDGES = [
  'M150 140 C 180 140, 185 59, 215 59',
  'M335 59 L385 59',
  'M150 164 C 180 164, 185 244, 215 244',
  'M335 244 L385 244',
];

export default function KhananFlow() {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 520 300" className="size-full" role="img" aria-label="Architecture: Kotlin Compose host embeds Unity as a Library and ARCore, with Room database and FastAPI for offline-first data">
      <defs>
        <linearGradient id="kf-node" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#022351" />
          <stop offset="1" stopColor="#011530" />
        </linearGradient>
        <linearGradient id="kf-hot" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#055397" />
          <stop offset="1" stopColor="#022351" />
        </linearGradient>
      </defs>

      {EDGES.map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke="rgba(10,122,230,.5)" strokeWidth="1.6" className="dash-flow" />
          {!reduce && (
            <circle r="4" fill="#9fd4ff" style={{ filter: 'drop-shadow(0 0 6px #0A7AE6)' }}>
              <animateMotion dur={`${2.4 + (i % 2) * 0.6}s`} repeatCount="indefinite" path={d} begin={`${i * 0.4}s`} />
            </circle>
          )}
        </g>
      ))}

      {NODES.map((n) => (
        <g key={n.id} className={n.hot ? 'node-glow' : ''}>
          <rect
            x={n.x}
            y={n.y}
            width={n.w}
            height={n.h}
            rx="14"
            fill={n.hot ? 'url(#kf-hot)' : 'url(#kf-node)'}
            stroke={n.hot ? 'rgba(124,196,255,.8)' : 'rgba(10,122,230,.5)'}
            strokeWidth="1.3"
          />
          <text
            x={n.x + n.w / 2}
            y={n.y + n.h / 2 - 2}
            textAnchor="middle"
            fontSize="13.5"
            fontWeight="700"
            fill="#fff"
            style={{ fontFamily: 'var(--font-urbanist), sans-serif' }}
          >
            {n.label}
          </text>
          {n.sub && (
            <text
              x={n.x + n.w / 2}
              y={n.y + n.h / 2 + 15}
              textAnchor="middle"
              fontSize="10.5"
              fill="#94A3B8"
              style={{ fontFamily: 'var(--font-dm-sans), sans-serif' }}
            >
              {n.sub}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
