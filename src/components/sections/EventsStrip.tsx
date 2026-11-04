'use client';

import { EVENTS } from '@/data/content';

export default function EventsStrip() {
  const row = [...EVENTS, ...EVENTS];
  return (
    <section
      aria-label="Events and competitions"
      className="relative border-y border-[rgba(5,83,151,.28)] bg-[linear-gradient(90deg,rgba(1,21,48,.65),rgba(2,35,81,.35),rgba(1,21,48,.65))] py-9 backdrop-blur-sm"
    >
      <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.3em] text-text-muted">
        Competitions &amp; events
      </p>
      <div className="marquee-mask overflow-hidden">
        <div className="anim-marquee hover-pause flex w-max">
          {row.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="group mr-5 inline-flex items-center gap-3 rounded-full border border-[rgba(10,122,230,.22)] bg-[rgba(1,21,48,.6)] px-6 py-3 font-display text-lg font-semibold text-white/70 transition-all duration-300 hover:border-blue-400 hover:bg-[rgba(10,122,230,.14)] hover:text-white hover:shadow-[0_0_30px_rgba(10,122,230,.35)]"
            >
              <span className="text-blue-400 transition-transform duration-500 group-hover:rotate-[180deg]">
                &#10022;
              </span>
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
