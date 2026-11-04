'use client';

import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import GlowBackground from '@/components/ui/GlowBackground';
import ScrollProgress from '@/components/layout/ScrollProgress';
import CursorGlow from '@/components/layout/CursorGlow';
import SmoothScroll from '@/components/layout/SmoothScroll';

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <GlowBackground />
      <ScrollProgress />
      <CursorGlow />
      <SmoothScroll>{children}</SmoothScroll>
    </MotionConfig>
  );
}
