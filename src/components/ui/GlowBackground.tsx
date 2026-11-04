// Fixed, site-wide background: aurora blobs, grid, twinkling stars and film grain.
// Star positions are deterministic so server and client render identically.

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const rand = seeded(2026);
const STARS = Array.from({ length: 72 }, () => ({
  x: (rand() * 100).toFixed(2),
  y: (rand() * 100).toFixed(2),
  size: (rand() * 1.8 + 0.8).toFixed(2),
  delay: (rand() * 6).toFixed(2),
  dur: (rand() * 4 + 3).toFixed(2),
}));

export default function GlowBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-page-bg"
    >
      <div className="aurora aurora-a" />
      <div className="aurora aurora-b" />
      <div className="aurora aurora-c" />
      <div className="absolute inset-0 grid-lines" />
      {STARS.map((s, i) => (
        <span
          key={i}
          className="star"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
          }}
        />
      ))}
      <div className="noise absolute inset-0" />
    </div>
  );
}
