'use client';

import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import Reveal from '@/components/ui/Reveal';
import { PROFILE } from '@/data/content';

type Status = 'idle' | 'sending' | 'success' | 'error';

// Set NEXT_PUBLIC_FORMSPREE_URL (e.g. https://formspree.io/f/xxxxxxx) in .env.local.
const ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_URL;

const field =
  'w-full rounded-2xl border border-[rgba(10,122,230,.28)] bg-[rgba(1,21,48,.75)] px-5 py-3.5 text-white placeholder:text-text-muted/70 outline-none transition-all duration-300 focus:border-blue-400 focus:bg-[rgba(2,35,81,.7)] focus:shadow-[0_0_0_4px_rgba(10,122,230,.2),0_0_30px_rgba(10,122,230,.25)]';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  const mailAddress = () => `${PROFILE.emailUser}@${PROFILE.emailHost}`;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('_gotcha')) return; // honeypot

    if (!ENDPOINT) {
      // Fallback until a Formspree endpoint is configured: open the visitor's mail app.
      const name = String(data.get('name') ?? '');
      const email = String(data.get('email') ?? '');
      const message = String(data.get('message') ?? '');
      window.location.href = `mailto:${mailAddress()}?subject=${encodeURIComponent(
        `Portfolio message from ${name}`,
      )}&body=${encodeURIComponent(`${message}\n\n${name} (${email})`)}`;
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[36px] border border-[var(--border-card)] bg-[linear-gradient(160deg,#011530,#020a1f_60%,#011530)] px-6 py-14 sm:px-12 sm:py-16">
          {/* glowing light streaks */}
          <svg aria-hidden className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 1000 600" preserveAspectRatio="none">
            <defs>
              <linearGradient id="ct-l" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#0A7AE6" stopOpacity="0" />
                <stop offset="1" stopColor="#7cc4ff" stopOpacity=".9" />
              </linearGradient>
              <linearGradient id="ct-r" x1="1" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor="#0A7AE6" stopOpacity="0" />
                <stop offset="1" stopColor="#7cc4ff" stopOpacity=".9" />
              </linearGradient>
            </defs>
            {[0, 14, 28].map((o, i) => (
              <g key={o} className="streak" style={{ animationDelay: `${i * 0.8}s` }}>
                <path d={`M -10 ${610 - o} C 140 ${560 - o}, 250 ${470 - o}, 330 ${330 - o}`} fill="none" stroke="url(#ct-l)" strokeWidth={2.2 - i * 0.5} />
                <path d={`M 1010 ${610 - o} C 860 ${560 - o}, 750 ${470 - o}, 670 ${330 - o}`} fill="none" stroke="url(#ct-r)" strokeWidth={2.2 - i * 0.5} />
              </g>
            ))}
          </svg>
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_50%_120%,rgba(10,122,230,.25),transparent_65%)]" />

          <div className="relative text-center">
            <h2 className="font-display text-[clamp(2rem,4.6vw,3.4rem)] font-bold tracking-tight">
              Let&rsquo;s build something <span className="text-gradient">together</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg">
              Have a project, idea or opportunity in mind? Send a message and I&rsquo;ll get back to you.
            </p>
          </div>

          <div className="relative mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="space-y-5">
              <button
                type="button"
                onClick={() => {
                  window.location.href = `mailto:${mailAddress()}`;
                }}
                className="btn-shine group flex w-full items-center gap-4 rounded-2xl border border-[rgba(10,122,230,.35)] bg-[rgba(10,122,230,.08)] p-4 text-left text-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:bg-[rgba(10,122,230,.18)]"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-400 shadow-[0_0_24px_rgba(10,122,230,.6)]">
                  <Mail className="size-5" />
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold">Email me</span>
                  <span className="block text-sm text-text-muted">Opens your mail app</span>
                </span>
              </button>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-[rgba(10,122,230,.35)] bg-[rgba(10,122,230,.08)] p-4 text-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:bg-[rgba(10,122,230,.18)]"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-[rgba(10,122,230,.25)] transition-colors group-hover:bg-blue-400">
                  <FaLinkedinIn className="size-5" />
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold">LinkedIn</span>
                  <span className="block text-sm text-text-muted">Connect with me</span>
                </span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-[rgba(10,122,230,.35)] bg-[rgba(10,122,230,.08)] p-4 text-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:bg-[rgba(10,122,230,.18)]"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-[rgba(10,122,230,.25)] transition-colors group-hover:bg-blue-400">
                  <FaGithub className="size-5" />
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold">GitHub</span>
                  <span className="block text-sm text-text-muted">See the code</span>
                </span>
              </a>
              <p className="flex items-center gap-2 pt-1 text-sm">
                <MapPin className="size-4 text-blue-400" /> {PROFILE.location}
              </p>
            </div>

            <form onSubmit={onSubmit} className="relative space-y-5">
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-white">Name</span>
                  <input name="name" required placeholder="Your name" autoComplete="name" className={field} />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-white">Email</span>
                  <input name="email" type="email" required placeholder="you@example.com" autoComplete="email" className={field} />
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-white">Message</span>
                <textarea name="message" required rows={5} placeholder="Tell me about your idea..." className={`${field} resize-none`} />
              </label>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-shine group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-400 px-8 py-4 font-semibold text-white transition-all duration-300 hover:shadow-[0_14px_44px_-8px_rgba(10,122,230,.85)] disabled:opacity-70"
              >
                {status === 'sending' ? 'Sending...' : 'Send message'}
                <Send className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>

              <div aria-live="polite" className="min-h-6">
                <AnimatePresence>
                  {status === 'success' && (
                    <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center justify-center gap-2 text-[#4ade80]">
                      <CheckCircle2 className="size-5" /> Message sent &mdash; thank you!
                    </motion.p>
                  )}
                  {status === 'error' && (
                    <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-center text-[#f87171]">
                      Something went wrong. Please try the email button instead.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
