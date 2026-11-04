'use client';

import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { NAV_LINKS, PROFILE } from '@/data/content';

const iconBtn =
  'grid size-11 place-items-center rounded-full border border-[rgba(10,122,230,.35)] bg-[rgba(10,122,230,.08)] text-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-400 hover:shadow-[0_10px_30px_-6px_rgba(10,122,230,.9)]';

export default function Footer() {
  const sendMail = () => {
    window.location.href = `mailto:${PROFILE.emailUser}@${PROFILE.emailHost}`;
  };

  return (
    <footer className="relative overflow-hidden border-t border-[rgba(5,83,151,.3)] bg-[linear-gradient(180deg,rgba(1,21,48,.4),rgba(2,3,9,.95))]">
      {/* giant outlined wordmark */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-[-0.22em] select-none text-center font-display text-[clamp(3.5rem,14.5vw,13rem)] font-extrabold uppercase leading-none tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(10,122,230,.22)]"
      >
        Saravanakumar
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 lg:pb-32">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full border border-[rgba(10,122,230,.6)] bg-[rgba(10,122,230,.12)] font-display font-extrabold text-white shadow-[0_0_24px_rgba(10,122,230,.45)]">
                SV
              </span>
              <span className="font-display text-xl font-bold text-white">{PROFILE.name}</span>
            </div>
            <p className="mt-5 max-w-sm leading-relaxed">
              Building the future of local AI, systems programming and hardware-software
              integration.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconBtn}>
                <FaGithub className="size-5" />
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconBtn}>
                <FaLinkedinIn className="size-5" />
              </a>
              <button type="button" onClick={sendMail} aria-label="Send an email" className={iconBtn}>
                <Mail className="size-5" />
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-white">Navigate</h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-white">Connect</h3>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-white">
                  GitHub
                </a>
              </li>
              <li>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-white">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="/assets/resume.pdf" download className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-white">
                  Resume (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-[rgba(5,83,151,.3)] pt-6 text-sm sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {PROFILE.name}. {PROFILE.degree}, {PROFILE.college}.
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 rounded-full border border-[rgba(10,122,230,.35)] px-4 py-2 text-white transition-colors hover:bg-[rgba(10,122,230,.15)]"
          >
            Back to top
            <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </footer>
  );
}
