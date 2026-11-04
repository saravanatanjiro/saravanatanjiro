import { FileText, Mic, Siren } from 'lucide-react';

const EQ = [0.6, 1, 0.45, 0.85, 0.55, 0.95, 0.5];

export default function ResqVisual() {
  return (
    <div className="relative size-full overflow-hidden bg-gradient-to-br from-navy-900 to-navy-800">
      <div className="grid-lines absolute inset-0 opacity-70" />

      {/* pulsing radar rings */}
      {[0, 1.05, 2.1].map((d) => (
        <span
          key={d}
          className="pulse-ring size-36 border border-blue-400/70"
          style={{ animationDelay: `${d}s` }}
        />
      ))}
      <div className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[rgba(124,196,255,.7)] bg-[rgba(10,122,230,.25)] shadow-[0_0_40px_rgba(10,122,230,.8)]">
        <Siren className="size-7 text-white" />
      </div>

      {/* OCR document */}
      <div className="absolute left-[9%] top-1/2 -translate-y-1/2">
        <div className="relative h-24 w-[74px] overflow-hidden rounded-lg border border-[rgba(10,122,230,.5)] bg-[rgba(1,21,48,.85)] p-2">
          <FileText className="mb-1.5 size-4 text-blue-300" />
          {[100, 80, 92, 60, 86].map((w, i) => (
            <div key={i} className="mb-1.5 h-1 rounded bg-[rgba(124,196,255,.4)]" style={{ width: `${w}%` }} />
          ))}
          <div className="scan-line" />
        </div>
        <p className="mt-1.5 text-center font-mono text-[10px] text-blue-300">OCR</p>
      </div>

      {/* voice equalizer */}
      <div className="absolute right-[9%] top-1/2 -translate-y-1/2">
        <div className="flex h-24 items-end gap-1.5 rounded-lg border border-[rgba(10,122,230,.5)] bg-[rgba(1,21,48,.85)] px-2.5 pb-2.5 pt-3">
          {EQ.map((h, i) => (
            <span
              key={i}
              className="eq-bar block w-1.5 rounded-full bg-gradient-to-t from-blue-500 to-[#7cc4ff]"
              style={{ height: `${h * 100}%`, animationDelay: `${(i * 0.17).toFixed(2)}s` }}
            />
          ))}
        </div>
        <p className="mt-1.5 flex items-center justify-center gap-1 font-mono text-[10px] text-blue-300">
          <Mic className="size-3" /> VOICE
        </p>
      </div>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-[rgba(10,122,230,.4)] bg-[rgba(1,21,48,.75)] px-3 py-1 font-mono text-[10px] text-white backdrop-blur">
        <span className="mr-1.5 inline-block size-1.5 animate-pulse rounded-full bg-[#4ade80]" />
        real-time status
      </div>
    </div>
  );
}
