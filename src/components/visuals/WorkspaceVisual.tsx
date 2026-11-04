const COLS = [
  { name: 'To do', cards: [70, 54] },
  { name: 'Doing', cards: [62, 78, 48] },
  { name: 'Done', cards: [58] },
];

export default function WorkspaceVisual() {
  return (
    <div className="relative flex size-full items-center gap-5 overflow-hidden bg-gradient-to-br from-navy-900 to-navy-800 p-5">
      <div className="grid-lines absolute inset-0 opacity-70" />

      {/* kanban */}
      <div className="relative grid flex-1 grid-cols-3 gap-2.5">
        {COLS.map((col, ci) => (
          <div key={col.name} className="rounded-xl border border-[rgba(10,122,230,.3)] bg-[rgba(1,21,48,.7)] p-2.5">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-blue-300">{col.name}</p>
            <div className="space-y-2">
              {col.cards.map((w, i) => (
                <div
                  key={i}
                  className="rounded-md border border-[rgba(10,122,230,.25)] bg-[rgba(10,122,230,.14)] p-1.5"
                >
                  <div className="h-1 rounded bg-[rgba(124,196,255,.55)]" style={{ width: `${w}%` }} />
                  <div className="mt-1 h-1 w-1/2 rounded bg-[rgba(124,196,255,.25)]" />
                </div>
              ))}
              {ci === 0 && (
                <div className="card-hop rounded-md border border-blue-400 bg-[rgba(10,122,230,.4)] p-1.5 shadow-[0_0_16px_rgba(10,122,230,.8)]">
                  <div className="h-1 w-4/5 rounded bg-white/80" />
                  <div className="mt-1 h-1 w-1/3 rounded bg-white/40" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Eisenhower matrix */}
      <div className="relative hidden grid-cols-2 gap-1.5 sm:grid">
        {[
          ['Do', 'bg-[rgba(10,122,230,.45)]'],
          ['Plan', 'bg-[rgba(10,122,230,.28)]'],
          ['Delegate', 'bg-[rgba(10,122,230,.18)]'],
          ['Drop', 'bg-[rgba(10,122,230,.08)]'],
        ].map(([t, c]) => (
          <div key={t} className={`grid size-14 place-items-center rounded-lg border border-[rgba(10,122,230,.3)] font-mono text-[9px] text-white ${c}`}>
            {t}
          </div>
        ))}
      </div>

      {/* git branch graph */}
      <svg viewBox="0 0 110 120" className="relative hidden h-28 w-24 md:block" aria-hidden>
        <path d="M20 8 V112" stroke="#0A7AE6" strokeWidth="2" fill="none" />
        <path d="M20 40 C 20 56, 70 50, 70 68 V86 C 70 100, 20 92, 20 100" stroke="#7cc4ff" strokeWidth="2" fill="none" className="dash-flow" />
        {[8, 40, 100, 112].map((y) => (
          <circle key={y} cx="20" cy={y} r="5" fill="#011530" stroke="#0A7AE6" strokeWidth="2" />
        ))}
        <circle cx="70" cy="68" r="5" fill="#011530" stroke="#7cc4ff" strokeWidth="2" />
        <circle cx="70" cy="86" r="5" fill="#7cc4ff" className="node-glow" />
      </svg>
    </div>
  );
}
