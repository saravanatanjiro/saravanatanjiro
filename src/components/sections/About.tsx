'use client';

import { motion } from 'framer-motion';
import { BrainCircuit, Cpu, GraduationCap, MapPin, Smartphone } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { ABOUT_CARDS, PROFILE } from '@/data/content';

const ICONS = { brain: BrainCircuit, cpu: Cpu, phone: Smartphone } as const;

const CODE_LINES: { k?: string; v?: string; raw?: string }[] = [
  { raw: 'const saravanakumar = {' },
  { k: 'location', v: '"Chennai, India"' },
  { k: 'studying', v: '"B.E. Computer Science & Design"' },
  { k: 'college', v: '"Easwari Engineering College"' },
  { k: 'graduating', v: '2029' },
  { k: 'focus', v: '["Systems", "Edge AI", "Embedded"]' },
  { k: 'buildsWith', v: '["C/C++", "Python", "Kotlin", "Arduino"]' },
  { raw: '};' },
];

export default function About() {
  return (
    <section id="about" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="About me"
              title={
                <>
                  Building where <span className="text-gradient">software meets the physical world</span>
                </>
              }
            />
            <Reveal delay={0.15} className="mt-6 space-y-5 text-lg leading-relaxed text-text-muted">
              <p>
                I&rsquo;m a Computer Science &amp; Design undergraduate at Easwari Engineering College,
                Chennai, working across local AI agents, embedded hardware and spatial mobile apps.
              </p>
              <p>
                From a true random number generator powered by living plants to an offline AR safety
                trainer for miners, I like projects where code has to talk to the real world.
              </p>
            </Reveal>
            <Reveal delay={0.25} className="mt-8 flex flex-wrap gap-3">
              {[
                { icon: MapPin, text: PROFILE.location },
                { icon: GraduationCap, text: `${PROFILE.degree} \u00b7 ${PROFILE.expected}` },
              ].map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className="inline-flex items-center gap-2 rounded-full border border-[rgba(10,122,230,.3)] bg-[rgba(10,122,230,.07)] px-4 py-2 text-sm text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-[rgba(10,122,230,.15)]"
                >
                  <Icon className="size-4 text-blue-400" />
                  {text}
                </span>
              ))}
            </Reveal>
          </div>

          {/* code card */}
          <Reveal x={40} y={0}>
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle,rgba(10,122,230,.25),transparent_70%)] blur-2xl" />
              <div className="glass relative overflow-hidden rounded-3xl shadow-[0_30px_80px_-30px_rgba(10,122,230,.55)]">
                <div className="flex items-center gap-2 border-b border-[rgba(5,83,151,.35)] bg-[rgba(2,35,81,.6)] px-5 py-3.5">
                  <span className="size-3 rounded-full bg-[#ff5f57]" />
                  <span className="size-3 rounded-full bg-[#febc2e]" />
                  <span className="size-3 rounded-full bg-[#28c840]" />
                  <span className="ml-3 font-mono text-xs text-text-muted">about.ts</span>
                </div>
                <pre className="overflow-x-auto p-6 font-mono text-[0.82rem] leading-7 sm:text-sm sm:leading-8">
                  <code>
                    {CODE_LINES.map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -14 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.25 + i * 0.1, duration: 0.5 }}
                      >
                        {line.raw ? (
                          <span className="text-[#c792ea]">{line.raw}</span>
                        ) : (
                          <>
                            <span className="pl-5 text-[#7cc4ff]">{line.k}</span>
                            <span className="text-white/70">: </span>
                            <span className={line.v?.startsWith('"') || line.v?.startsWith('[') ? 'text-[#a5e3a1]' : 'text-[#f6c177]'}>
                              {line.v}
                            </span>
                            <span className="text-white/70">,</span>
                          </>
                        )}
                      </motion.div>
                    ))}
                  </code>
                </pre>
              </div>
            </div>
          </Reveal>
        </div>

        {/* focus cards */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {ABOUT_CARDS.map((card, i) => {
            const Icon = ICONS[card.icon as keyof typeof ICONS];
            return (
              <Reveal key={card.title} delay={i * 0.12}>
                <SpotlightCard tilt={6} className="group h-full rounded-[28px] p-8">
                  <div className="relative">
                    <div className="mb-6 grid size-14 place-items-center rounded-2xl border border-[rgba(10,122,230,.4)] bg-[rgba(10,122,230,.12)] shadow-[0_0_30px_rgba(10,122,230,.25)] transition-all duration-500 group-hover:scale-110 group-hover:rotate-[-6deg] group-hover:bg-[rgba(10,122,230,.3)]">
                      <Icon className="size-7 text-blue-300" />
                    </div>
                    <h3 className="font-display text-2xl font-bold">{card.title}</h3>
                    <p className="mt-3 leading-relaxed text-text-muted">{card.text}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {card.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-[rgba(10,122,230,.28)] px-3 py-1 text-xs text-blue-300 transition-colors duration-300 group-hover:border-blue-400/70 group-hover:bg-[rgba(10,122,230,.12)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
