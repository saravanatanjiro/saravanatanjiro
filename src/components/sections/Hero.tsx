'use client';

import Image from 'next/image';
import { useRef, type ReactNode } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowDown, ArrowRight, Download, MapPin, Medal, Rocket } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import Crystal from '@/components/ui/Crystal';
import ParticleField from '@/components/ui/ParticleField';
import Typewriter from '@/components/ui/Typewriter';
import MagneticButton from '@/components/ui/MagneticButton';
import { ORBIT_TECH, PROFILE, ROLES } from '@/data/content';

function Layer({
  mx,
  my,
  depth,
  className,
  children,
}: {
  mx: MotionValue<number>;
  my: MotionValue<number>;
  depth: number;
  className?: string;
  children: ReactNode;
}) {
  const x = useTransform(mx, [-0.5, 0.5], [-depth, depth]);
  const y = useTransform(my, [-0.5, 0.5], [-depth, depth]);
  return (
    <motion.div style={{ x, y }} className={className}>
      {children}
    </motion.div>
  );
}

const NAME_WORDS = PROFILE.name.split(' ');

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 55, damping: 18 });
  const smy = useSpring(my, { stiffness: 55, damping: 18 });

  const rotateY = useTransform(smx, [-0.5, 0.5], [-12, 12]);
  const rotateX = useTransform(smy, [-0.5, 0.5], [9, -9]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  let letterIndex = 0;

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-24 pt-32 sm:px-6 lg:pt-28"
    >
      <ParticleField className="absolute inset-0 h-full w-full opacity-80" />

      {/* radial glow behind everything */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(5,83,151,.28),transparent_62%)]"
      />

      {/* parallax crystals */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Layer mx={smx} my={smy} depth={42} className="absolute -left-10 top-[10%] opacity-60 sm:opacity-80">
          <div className="anim-float-a">
            <Crystal uid="hc1" size={300} rotate={-8} />
          </div>
        </Layer>
        <Layer mx={smx} my={smy} depth={-34} className="absolute -right-8 top-[6%] opacity-60 sm:opacity-80">
          <div className="anim-float-b">
            <Crystal uid="hc2" size={210} rotate={12} />
          </div>
        </Layer>
        <Layer mx={smx} my={smy} depth={62} className="absolute bottom-[10%] left-[6%] hidden sm:block">
          <div className="anim-float-c">
            <Crystal uid="hc3" size={120} rotate={20} glow={0.4} />
          </div>
        </Layer>
        <Layer mx={smx} my={smy} depth={-52} className="absolute bottom-[8%] right-[7%] hidden sm:block">
          <div className="anim-float-a">
            <Crystal uid="hc4" size={140} rotate={-16} glow={0.45} />
          </div>
        </Layer>
        <Layer mx={smx} my={smy} depth={28} className="absolute left-[46%] top-[5%] hidden lg:block">
          <div className="anim-float-b">
            <Crystal uid="hc5" size={64} rotate={6} glow={0.35} />
          </div>
        </Layer>
      </div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]"
      >
        {/* ---------------- Left: text ---------------- */}
        <div className="text-center lg:text-left">
          <motion.a
            href="#achievements"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="btn-shine group mb-7 inline-flex max-w-full items-center gap-3 rounded-full border border-[var(--border-card)] bg-[rgba(1,21,48,.7)] py-1.5 pl-1.5 pr-4 text-xs text-white backdrop-blur-md sm:text-sm"
          >
            <span className="rounded-full bg-gradient-to-r from-blue-500 to-blue-400 px-3 py-1 text-xs font-semibold">
              New
            </span>
            <span className="text-left">
              Top 800 finalist &mdash; Meta &times; PyTorch &times; Hugging Face OpenEnv
            </span>
            <ArrowRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.a>

          <h1
            aria-label={PROFILE.name}
            className="font-display text-[clamp(2.7rem,6.4vw,5.4rem)] font-extrabold leading-[1.04] tracking-tight"
          >
            <span aria-hidden>
              {NAME_WORDS.map((word, wi) => (
                <span key={wi} className="mr-[0.25em] inline-block whitespace-nowrap">
                  {word.split('').map((ch) => {
                    const i = letterIndex++;
                    return (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, y: 46, rotateX: -70, filter: 'blur(8px)' }}
                        animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
                        transition={{
                          duration: 0.7,
                          delay: 0.35 + i * 0.045,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="text-gradient-white inline-block transition-transform duration-300 hover:-translate-y-2 hover:scale-110"
                      >
                        {ch}
                      </motion.span>
                    );
                  })}
                </span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0 }}
            className="mt-5 min-h-[2.4rem] font-display text-[clamp(1.3rem,2.9vw,2rem)] font-bold"
          >
            <span className="mr-2 font-mono text-blue-400">&gt;_</span>
            <Typewriter words={ROLES} className="text-gradient" />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.15 }}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-text-muted lg:mx-0"
          >
            Computer Science &amp; Design undergraduate building the future of local AI, systems
            programming and hardware-software integration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.3 }}
            className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
          >
            <MagneticButton href="#projects">
              View Projects
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton href="/assets/resume.pdf" download variant="outline">
              <Download className="size-4" />
              Download Resume
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid size-11 place-items-center rounded-full border border-[rgba(10,122,230,.35)] bg-[rgba(10,122,230,.08)] text-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-400 hover:shadow-[0_10px_30px_-6px_rgba(10,122,230,.9)]"
            >
              <FaGithub className="size-5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid size-11 place-items-center rounded-full border border-[rgba(10,122,230,.35)] bg-[rgba(10,122,230,.08)] text-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-400 hover:shadow-[0_10px_30px_-6px_rgba(10,122,230,.9)]"
            >
              <FaLinkedinIn className="size-5" />
            </a>
            <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(5,83,151,.35)] px-4 py-2 text-sm">
              <MapPin className="size-4 text-blue-400" />
              {PROFILE.location}
            </span>
          </motion.div>
        </div>

        {/* ---------------- Right: photo orbit ---------------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto grid size-[320px] place-items-center [--orbit-r:150px] sm:size-[420px] sm:[--orbit-r:195px] lg:size-[500px] lg:[--orbit-r:228px] lg:justify-self-end"
        >
          {/* glow */}
          <div className="absolute inset-[14%] rounded-full bg-blue-500/30 blur-3xl" />

          {/* dashed orbit rings */}
          <svg className="anim-spin-slow absolute inset-0 size-full" viewBox="0 0 100 100" aria-hidden>
            <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(10,122,230,.35)" strokeWidth=".25" strokeDasharray="1.2 2.4" />
          </svg>
          <svg className="anim-spin-slow-rev absolute inset-[9%] size-[82%]" viewBox="0 0 100 100" aria-hidden>
            <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(124,196,255,.3)" strokeWidth=".3" strokeDasharray="14 7" />
          </svg>

          {/* orbiting tech chips */}
          <div className="anim-spin absolute inset-0" aria-hidden>
            {ORBIT_TECH.map((tech, i) => {
              const a = (360 / ORBIT_TECH.length) * i;
              return (
                <div
                  key={tech}
                  className="absolute left-1/2 top-1/2"
                  style={{ transform: `rotate(${a}deg) translateX(var(--orbit-r)) rotate(${-a}deg)` }}
                >
                  <div className="anim-spin-rev -translate-x-1/2 -translate-y-1/2">
                    <span className="glass block whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_0_22px_rgba(10,122,230,.4)] sm:text-sm">
                      {tech}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* photo with 3D tilt */}
          <motion.div
            style={{ rotateX, rotateY, transformPerspective: 1000 }}
            className="relative size-[210px] sm:size-[270px] lg:size-[320px]"
          >
            <div
              className="anim-spin-slow absolute inset-0 rounded-full"
              style={{
                background:
                  'conic-gradient(from 0deg, #0A7AE6, transparent 28%, #055397 52%, transparent 74%, #7cc4ff)',
              }}
            />
            <div className="absolute inset-[3px] rounded-full bg-page-bg p-[7px]">
              <div className="relative size-full overflow-hidden rounded-full">
                <Image
                  src="/assets/Profile.png"
                  alt={`Portrait of ${PROFILE.name}`}
                  fill
                  priority
                  sizes="(min-width:1024px) 320px, (min-width:640px) 270px, 210px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(1,21,48,.55)] via-transparent to-transparent" />
                <div className="scan-line" />
              </div>
            </div>
          </motion.div>

          {/* floating glass badges */}
          <div className="anim-float-b absolute right-0 top-[8%] hidden sm:block">
            <div className="glass flex items-center gap-2.5 rounded-2xl px-4 py-2.5 shadow-[0_18px_40px_-14px_rgba(10,122,230,.6)]">
              <span className="grid size-8 place-items-center rounded-full bg-[rgba(10,122,230,.2)]">
                <Rocket className="size-4 text-blue-300" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold text-white">Top 800</span>
                <span className="block text-xs">OpenEnv finalist</span>
              </span>
            </div>
          </div>
          <div className="anim-float-a absolute bottom-[8%] left-0 hidden sm:block">
            <div className="glass flex items-center gap-2.5 rounded-2xl px-4 py-2.5 shadow-[0_18px_40px_-14px_rgba(10,122,230,.6)]">
              <span className="grid size-8 place-items-center rounded-full bg-[rgba(10,122,230,.2)]">
                <Medal className="size-4 text-blue-300" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold text-white">1st &middot; TCS Day</span>
                <span className="block text-xs">Technical competition</span>
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-text-muted transition-colors hover:text-white md:flex"
      >
        Scroll
        <span className="grid h-9 w-6 place-items-start justify-center rounded-full border border-[rgba(124,196,255,.5)] pt-1.5">
          <motion.span
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="block h-2 w-1 rounded-full bg-blue-300"
          />
        </span>
        <ArrowDown className="size-3.5 opacity-60" />
      </motion.a>
    </section>
  );
}
