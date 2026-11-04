'use client';

import { motion } from 'framer-motion';
import CountUp from '@/components/ui/CountUp';
import { STATS } from '@/data/content';

export default function StatsBand() {
  return (
    <section aria-label="Highlights" className="relative px-4 py-10 sm:px-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] border border-[var(--border-card)] bg-[linear-gradient(120deg,#022351,#011530_55%,#022351)]">
        {/* moving light sweep */}
        <motion.div
          aria-hidden
          initial={{ x: '-120%' }}
          animate={{ x: '120%' }}
          transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[rgba(124,196,255,.12)] to-transparent"
        />
        <div className="grid-lines absolute inset-0 opacity-50" />

        <div className="relative grid grid-cols-2 gap-y-10 px-6 py-12 sm:px-10 lg:grid-cols-5 lg:gap-y-0">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative px-4 text-center ${
                i === STATS.length - 1 ? 'col-span-2 lg:col-span-1' : ''
              } ${i > 0 ? 'lg:border-l lg:border-[rgba(10,122,230,.22)]' : ''}`}
            >
              <div className="font-display text-[clamp(2.2rem,4.2vw,3.4rem)] font-extrabold leading-none tracking-tight text-white transition-all duration-500 group-hover:scale-110 group-hover:text-[#9fd4ff] group-hover:drop-shadow-[0_0_22px_rgba(10,122,230,.9)]">
                <span className="whitespace-nowrap">
                  <CountUp to={s.to} prefix={s.prefix} suffix={s.suffix} />
                </span>
              </div>
              <p className="mt-3 font-medium text-white">{s.label}</p>
              <p className="mt-1 text-sm text-text-muted">{s.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
