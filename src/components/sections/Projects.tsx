'use client';

import type { ReactNode } from 'react';
import { ArrowUpRight, BrainCircuit, HardHat, KeyRound, Siren, FolderKanban } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import SpotlightCard from '@/components/ui/SpotlightCard';
import KhananFlow from '@/components/visuals/KhananFlow';
import TrngVisual from '@/components/visuals/TrngVisual';
import RlVisual from '@/components/visuals/RlVisual';
import ResqVisual from '@/components/visuals/ResqVisual';
import WorkspaceVisual from '@/components/visuals/WorkspaceVisual';
import { PROFILE } from '@/data/content';

// TODO: replace with each project's own repo URL when available.
const GITHUB = PROFILE.github;

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <span
          key={t}
          className="rounded-full border border-[rgba(10,122,230,.28)] px-3 py-1 text-xs text-blue-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-[rgba(10,122,230,.16)] hover:text-white"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function GithubLink() {
  return (
    <a
      href={GITHUB}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-shine group inline-flex items-center gap-2 rounded-full border border-[rgba(10,122,230,.45)] bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:border-blue-400 hover:bg-[rgba(10,122,230,.18)] hover:shadow-[0_10px_30px_-10px_rgba(10,122,230,.8)]"
    >
      <FaGithub className="size-4" />
      GitHub
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

function ProjectCard({
  visual,
  icon,
  badge,
  title,
  text,
  tags,
}: {
  visual: ReactNode;
  icon: ReactNode;
  badge: string;
  title: string;
  text: string;
  tags: string[];
}) {
  return (
    <SpotlightCard tilt={5} className="group flex h-full flex-col overflow-hidden rounded-[28px]">
      <div className="relative h-52 overflow-hidden rounded-t-[27px] border-b border-[rgba(5,83,151,.35)]">
        <div className="size-full transition-transform duration-700 group-hover:scale-[1.06]">{visual}</div>
        <span className="absolute bottom-3 right-3 rounded-full border border-[rgba(124,196,255,.4)] bg-[rgba(1,21,48,.8)] px-3 py-1 text-[11px] font-semibold text-blue-300 backdrop-blur">
          {badge}
        </span>
      </div>
      <div className="relative flex flex-1 flex-col p-7">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl border border-[rgba(10,122,230,.4)] bg-[rgba(10,122,230,.14)] text-blue-300 transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-[rgba(10,122,230,.35)] group-hover:text-white">
            {icon}
          </span>
          <h3 className="font-display text-2xl font-bold">{title}</h3>
        </div>
        <p className="mt-4 flex-1 leading-relaxed">{text}</p>
        <div className="mt-5">
          <Tags tags={tags} />
        </div>
        <div className="mt-6">
          <GithubLink />
        </div>
      </div>
    </SpotlightCard>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Featured work"
          title={
            <>
              Projects that <span className="text-gradient">push boundaries</span>
            </>
          }
          description="Hardware, spatial computing and reinforcement learning, built end to end."
        />

        {/* Lead project */}
        <Reveal className="mt-16">
          <SpotlightCard tilt={2} className="group overflow-hidden rounded-[32px]">
            <div className="grid lg:grid-cols-[1.05fr_1fr]">
              <div className="relative min-h-[320px] border-b border-[rgba(5,83,151,.35)] bg-[radial-gradient(circle_at_30%_30%,rgba(10,122,230,.18),transparent_60%)] p-6 sm:p-10 lg:border-b-0 lg:border-r">
                <div className="grid-lines absolute inset-0 opacity-60" />
                <div className="relative mx-auto aspect-[520/300] w-full max-w-[560px] transition-transform duration-700 group-hover:scale-[1.03]">
                  <KhananFlow />
                </div>
              </div>
              <div className="relative p-8 sm:p-10 lg:p-12">
                <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(124,196,255,.4)] bg-[rgba(10,122,230,.12)] px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-blue-300">
                  <HardHat className="size-3.5" /> AR &middot; Mobile
                </span>
                <h3 className="mt-5 font-display text-3xl font-bold sm:text-4xl">Khanan Mitra (SafetyAr)</h3>
                <p className="mt-3 text-lg">
                  Offline augmented reality vocational safety training app tailored for mining personnel.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    'Unity as a Library (UaaL) and ARCore integrated inside a native Kotlin / Jetpack Compose Android app.',
                    'Room Database and FastAPI power offline data persistence and task tracking.',
                    'Modular training delivery that keeps working without a connection.',
                  ].map((b) => (
                    <li key={b} className="flex gap-3 leading-relaxed">
                      <span className="mt-1 text-blue-400">&#10022;</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <Tags tags={['Kotlin', 'Jetpack Compose', 'Unity (UaaL)', 'ARCore', 'Room DB', 'FastAPI']} />
                </div>
                <div className="mt-8">
                  <GithubLink />
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Three cards */}
        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Reveal delay={0.05}>
            <ProjectCard
              visual={<TrngVisual />}
              icon={<KeyRound className="size-5" />}
              badge="Hardware &times; Crypto"
              title="Smart Botanical TRNG"
              text="A physical true random number generator that harvests action potentials from live plants via an AD8232 bio-amplifier and an Arduino MCU. The analog bio-potentials become high-entropy AES-256 keys through custom Python and Java pipelines."
              tags={['Arduino', 'AD8232', 'Python', 'Java', 'AES-256']}
            />
          </Reveal>
          <Reveal delay={0.15}>
            <ProjectCard
              visual={<RlVisual />}
              icon={<BrainCircuit className="size-5" />}
              badge="Top 800 Finalist"
              title="Cloud Arena RL"
              text="Autonomous cloud cost optimization: reinforcement learning with Unsloth trains lightweight local agentic models under OpenEnv. Presented at the Meta &times; PyTorch &times; Hugging Face OpenEnv Hackathon grand finale, Scaler School of Technology, Bangalore."
              tags={['Reinforcement Learning', 'Unsloth', 'OpenEnv', 'Python']}
            />
          </Reveal>
          <Reveal delay={0.25} className="md:col-span-2 lg:col-span-1">
            <ProjectCard
              visual={<ResqVisual />}
              icon={<Siren className="size-5" />}
              badge="3rd of 500+ teams"
              title="ResQ-AI"
              text="An AI-driven emergency response prototype built within 48 hours at Vibe-a-Thon 2026, with OCR, voice input processing and real-time status tracking."
              tags={['OCR', 'Voice input', 'Real-time tracking']}
            />
          </Reveal>
        </div>

        {/* Workspace project */}
        <Reveal className="mt-8">
          <SpotlightCard tilt={2} className="group overflow-hidden rounded-[28px]">
            <div className="grid md:grid-cols-[1.1fr_1fr]">
              <div className="h-56 border-b border-[rgba(5,83,151,.35)] md:h-auto md:min-h-[240px] md:border-b-0 md:border-r">
                <WorkspaceVisual />
              </div>
              <div className="relative p-8 sm:p-10">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-[rgba(10,122,230,.4)] bg-[rgba(10,122,230,.14)] text-blue-300 transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-[rgba(10,122,230,.35)] group-hover:text-white">
                    <FolderKanban className="size-5" />
                  </span>
                  <h3 className="font-display text-2xl font-bold">Developer Workspace &amp; Local Project Manager</h3>
                </div>
                <p className="mt-4 leading-relaxed">
                  A desktop productivity tool for local-first LLM workflow tracking, with Kanban boards,
                  Eisenhower priority matrices and interactive Git branch visualization for multi-repository
                  workflows.
                </p>
                <div className="mt-5">
                  <Tags tags={['Kanban', 'Eisenhower matrix', 'Git visualization', 'Local LLMs']} />
                </div>
                <div className="mt-6">
                  <GithubLink />
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
