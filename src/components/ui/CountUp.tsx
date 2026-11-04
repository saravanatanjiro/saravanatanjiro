'use client';

import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

type Props = {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
};

export default function CountUp({ to, prefix = '', suffix = '', duration = 2.2 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el || reduce) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = `${prefix}${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, to, prefix, suffix, duration, reduce]);

  // Server render shows the final value so nothing breaks without JS.
  return (
    <span ref={ref}>
      {prefix}
      {to}
      {suffix}
    </span>
  );
}
