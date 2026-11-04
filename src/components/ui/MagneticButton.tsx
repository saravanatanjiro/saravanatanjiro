'use client';

import { useRef, type MouseEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type Props = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'outline';
  className?: string;
  download?: boolean;
  target?: string;
  rel?: string;
  strength?: number;
};

/** Pill button that is gently pulled toward the cursor. */
export default function MagneticButton({
  href,
  children,
  variant = 'primary',
  className = '',
  download,
  target,
  rel,
  strength = 0.28,
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 240, damping: 16, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 240, damping: 16, mass: 0.35 });

  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    'btn-shine group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[0.95rem] font-semibold transition-[box-shadow,border-color,background-color] duration-300';
  const styles =
    variant === 'primary'
      ? 'bg-gradient-to-r from-blue-500 to-blue-400 text-white hover:shadow-[0_14px_44px_-8px_rgba(10,122,230,.85)]'
      : 'border border-[rgba(10,122,230,.45)] bg-white/[0.03] text-white backdrop-blur-md hover:border-blue-400 hover:bg-[rgba(10,122,230,.14)] hover:shadow-[0_14px_44px_-12px_rgba(10,122,230,.6)]';

  return (
    <motion.a
      ref={ref}
      href={href}
      download={download}
      target={target}
      rel={rel}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.96 }}
      className={`${base} ${styles} ${className}`}
    >
      {children}
    </motion.a>
  );
}
