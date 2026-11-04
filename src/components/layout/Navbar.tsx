'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '@/data/content';

export default function Navbar() {
  const [active, setActive] = useState<string>('home');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const els = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => !!el,
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className="fixed left-1/2 top-4 z-[1000] w-[calc(100%-1.5rem)] max-w-[1200px] -translate-x-1/2 sm:top-6"
      >
        <nav
          aria-label="Primary"
          className={`flex items-center justify-between gap-4 rounded-full border px-3 py-2.5 pl-4 backdrop-blur-xl transition-all duration-500 sm:px-4 sm:pl-6 ${
            scrolled
              ? 'border-[rgba(10,122,230,.35)] bg-[rgba(1,21,48,.82)] shadow-[0_12px_50px_-12px_rgba(10,122,230,.45)]'
              : 'border-[rgba(5,83,151,.3)] bg-[rgba(1,21,48,.55)]'
          }`}
        >
          <a href="#home" className="group flex items-center gap-3" aria-label="Go to top">
            <span className="relative grid size-9 place-items-center rounded-full border border-[rgba(10,122,230,.6)] bg-[rgba(10,122,230,.12)] font-display text-sm font-extrabold text-white shadow-[0_0_20px_rgba(10,122,230,.45)] transition-transform duration-500 group-hover:rotate-[360deg]">
              SV
            </span>
            <span className="hidden font-display text-lg font-bold text-white sm:block">
              Saravanakumar
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={`relative block rounded-full px-4 py-2 text-[0.93rem] font-medium transition-colors duration-300 ${
                    active === l.id ? 'text-white' : 'text-text-muted hover:text-white'
                  }`}
                >
                  {active === l.id && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full border border-[rgba(10,122,230,.4)] bg-[rgba(10,122,230,.16)] shadow-[0_0_22px_rgba(10,122,230,.3)]"
                    />
                  )}
                  <span className="relative">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="btn-shine group hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-500 to-blue-400 px-6 py-2.5 text-sm font-semibold text-white transition-shadow duration-300 hover:shadow-[0_10px_34px_-6px_rgba(10,122,230,.8)] sm:inline-flex"
            >
              Let&rsquo;s Talk
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="grid size-10 place-items-center rounded-full border border-[rgba(10,122,230,.35)] text-white transition-colors hover:bg-[rgba(10,122,230,.15)] lg:hidden"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[1900] bg-black/65 backdrop-blur-sm"
            />
            <motion.aside
              key="panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              className="fixed bottom-0 right-0 top-0 z-[2000] flex w-[min(320px,86vw)] flex-col border-l border-[var(--border-card)] bg-navy-900/95 p-8 backdrop-blur-xl"
            >
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="absolute right-5 top-5 grid size-10 place-items-center rounded-full border border-[rgba(10,122,230,.35)] text-white"
              >
                <X className="size-5" />
              </button>
              <nav aria-label="Mobile" className="mt-16 flex flex-col gap-1">
                {NAV_LINKS.map((l, i) => (
                  <motion.a
                    key={l.id}
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.06 }}
                    className={`rounded-2xl px-4 py-3 font-display text-xl font-semibold transition-colors ${
                      active === l.id
                        ? 'bg-[rgba(10,122,230,.16)] text-white'
                        : 'text-text-muted hover:text-white'
                    }`}
                  >
                    {l.label}
                  </motion.a>
                ))}
              </nav>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn-shine mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-400 px-6 py-3.5 font-semibold text-white"
              >
                Let&rsquo;s Talk
                <ArrowUpRight className="size-4" />
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
