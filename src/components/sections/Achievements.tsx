'use client';

import { Award, Code, GraduationCap, Medal, Rocket, Trophy } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { ACHIEVEMENTS } from '@/data/content';

const ICONS = { rocket: Rocket, trophy: Trophy, medal: Medal, grad: GraduationCap, award: Award, code: Code } as const;

export default function Achievements() {
  return (
    <section id="achievements" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Recognition"
          title={
            <>
              Awards &amp; <span className="text-gradient">achievements</span>
            </>
          }
          description="Hackathons, competitions and certifications from the last couple of years."
        />

        <div className="mt-16 columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6">
          {ACHIEVEMENTS.map((a, i) => {
            const Icon = ICONS[a.icon as keyof typeof ICONS];
            return (
              <Reveal key={a.title} delay={(i % 3) * 0.1} className="break-inside-avoid">
                <SpotlightCard tilt={6} className="group overflow-hidden rounded-[28px]">
                  {a.featured && (
                    <>
                      <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full border border-[rgba(124,196,255,.25)] anim-spin-slow" />
                      <div className="pointer-events-none absolute -right-8 -top-8 size-36 rounded-full border border-dashed border-[rgba(124,196,255,.3)] anim-spin-slow-rev" />
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(10,122,230,.3),transparent_55%)]" />
                    </>
                  )}
                  <div className={`relative ${a.featured ? 'p-9 pb-12' : 'p-7'}`}>
                    <div className="flex items-start justify-between">
                      <span className="grid size-14 place-items-center rounded-full border border-[rgba(10,122,230,.45)] bg-[rgba(10,122,230,.14)] shadow-[0_0_28px_rgba(10,122,230,.3)] transition-all duration-500 group-hover:scale-110 group-hover:rotate-[360deg] group-hover:bg-blue-400">
                        <Icon className="size-6 text-white" />
                      </span>
                      <span className="rounded-full border border-[rgba(124,196,255,.35)] px-3 py-1 text-xs font-semibold text-blue-300">
                        {a.badge}
                      </span>
                    </div>
                    <h3 className={`mt-6 font-display font-bold ${a.featured ? 'text-3xl' : 'text-xl'}`}>{a.title}</h3>
                    <p className="mt-3 leading-relaxed">{a.text}</p>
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
