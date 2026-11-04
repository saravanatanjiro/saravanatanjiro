'use client';

import { useEffect, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrainCircuit, Code, Cpu, Smartphone, Wrench } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { SKILL_TABS } from '@/data/content';

const ICONS = { code: Code, brain: BrainCircuit, phone: Smartphone, cpu: Cpu, wrench: Wrench } as const;

function useTyped(text: string, speed = 28) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setN(i);
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return { shown: text.slice(0, n), done: n >= text.length };
}

export default function Skills() {
  const [active, setActive] = useState(0);
  const tab = SKILL_TABS[active];
  const { shown, done } = useTyped(`cat ${tab.id}.txt`);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowRight') setActive((a) => (a + 1) % SKILL_TABS.length);
    if (e.key === 'ArrowLeft') setActive((a) => (a - 1 + SKILL_TABS.length) % SKILL_TABS.length);
  };

  const all = SKILL_TABS.flatMap((t) => t.items);
  const row = [...all, ...all];

  return (
    <section id="skills" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Technical stack"
          title={
            <>
              Tools &amp; <span className="text-gradient">technologies</span>
            </>
          }
          description="Pick a category and run it in the terminal."
        />

        <Reveal className="mx-auto mt-14 max-w-4xl">
          <div className="relative">
            <div className="absolute -inset-px rounded-[26px] bg-[conic-gradient(from_0deg,rgba(10,122,230,.8),transparent_30%,rgba(124,196,255,.7)_55%,transparent_80%,rgba(10,122,230,.8))] opacity-70 blur-[1px]" />
            <div className="relative overflow-hidden rounded-3xl bg-[#010b1c] shadow-[0_40px_100px_-30px_rgba(10,122,230,.55)]">
              <div className="flex items-center gap-2 border-b border-[rgba(5,83,151,.4)] bg-[rgba(2,35,81,.7)] px-5 py-3.5">
                <span className="size-3 rounded-full bg-[#ff5f57]" />
                <span className="size-3 rounded-full bg-[#febc2e]" />
                <span className="size-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 hidden font-mono text-xs text-text-muted sm:block">
                  saravana@portfolio: ~/stack
                </span>
              </div>

              <div role="tablist" aria-label="Skill categories" className="flex flex-wrap gap-2 border-b border-[rgba(5,83,151,.3)] px-4 py-3">
                {SKILL_TABS.map((t, i) => {
                  const Icon = ICONS[t.icon as keyof typeof ICONS];
                  const on = i === active;
                  return (
                    <button
                      key={t.id}
                      role="tab"
                      aria-selected={on}
                      tabIndex={on ? 0 : -1}
                      onClick={() => setActive(i)}
                      onKeyDown={onKey}
                      className={`relative inline-flex items-center gap-2 rounded-lg px-3.5 py-2 font-mono text-xs transition-colors duration-300 sm:text-sm ${
                        on ? 'text-white' : 'text-text-muted hover:text-white'
                      }`}
                    >
                      {on && (
                        <motion.span
                          layoutId="skill-tab"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-lg border border-[rgba(10,122,230,.45)] bg-[rgba(10,122,230,.18)]"
                        />
                      )}
                      <Icon className="relative size-4" />
                      <span className="relative">{t.id}</span>
                    </button>
                  );
                })}
              </div>

              <div className="min-h-[300px] p-6 font-mono text-sm sm:p-8">
                <p className="text-white">
                  <span className="text-[#28c840]">saravana@portfolio</span>
                  <span className="text-white/60">:</span>
                  <span className="text-[#7cc4ff]">~/stack</span>
                  <span className="text-white/60">$ </span>
                  {shown}
                  {!done && <span className="caret" />}
                </p>

                <AnimatePresence mode="wait">
                  {done && (
                    <motion.div
                      key={tab.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="mt-6 flex flex-wrap gap-3"
                    >
                      {tab.items.map((item, i) => (
                        <motion.span
                          key={item}
                          initial={{ opacity: 0, y: 14, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ delay: i * 0.07, type: 'spring', stiffness: 300, damping: 20 }}
                          whileHover={{ y: -4, scale: 1.06 }}
                          className="cursor-default rounded-xl border border-[rgba(10,122,230,.4)] bg-[rgba(10,122,230,.1)] px-4 py-2 text-[#cfe6ff] transition-colors hover:border-blue-400 hover:bg-[rgba(10,122,230,.28)] hover:text-white hover:shadow-[0_0_24px_rgba(10,122,230,.55)]"
                        >
                          {item}
                        </motion.span>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {done && (
                  <p className="mt-8 text-white/60">
                    <span className="text-[#28c840]">saravana@portfolio</span>:<span className="text-[#7cc4ff]">~/stack</span>$ <span className="caret" />
                  </p>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ambient skill marquee */}
      <div className="marquee-mask mt-20 overflow-hidden opacity-60" aria-hidden>
        <div className="anim-marquee-rev flex w-max">
          {row.map((s, i) => (
            <span key={`${s}-${i}`} className="mr-10 font-display text-3xl font-bold text-transparent [-webkit-text-stroke:1px_rgba(124,196,255,.35)] sm:text-5xl">
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
