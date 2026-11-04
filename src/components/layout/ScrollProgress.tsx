'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[1100] h-[3px] w-full origin-left bg-gradient-to-r from-blue-500 via-blue-400 to-[#7cc4ff] shadow-[0_0_14px_rgba(10,122,230,.9)]"
    />
  );
}
