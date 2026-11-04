'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'center' | 'left';
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className = '',
}: Props) {
  const center = align === 'center';
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className={`mb-5 flex items-center gap-3 ${center ? 'justify-center' : ''}`}
      >
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-blue-400" />
        <span className="text-xs font-semibold uppercase tracking-[0.28em] text-blue-300">
          {eyebrow}
        </span>
        <span className={`h-px w-10 bg-gradient-to-l from-transparent to-blue-400 ${center ? '' : 'hidden'}`} />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-[clamp(2rem,4.6vw,3.4rem)] font-bold tracking-tight"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.18 }}
          className="mt-5 text-base leading-relaxed text-text-muted sm:text-lg"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
