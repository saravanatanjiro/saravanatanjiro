'use client';

import { useRef, type MouseEvent, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
  /** Max tilt in degrees. 0 disables tilt. */
  tilt?: number;
};

/** Card with a cursor-following spotlight, glowing border and optional 3D tilt. */
export default function SpotlightCard({ children, className = '', tilt = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    if (tilt) {
      const rx = (y / r.height - 0.5) * -2 * tilt;
      const ry = (x / r.width - 0.5) * 2 * tilt;
      el.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    }
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`spot-card ${className}`}
    >
      {children}
    </div>
  );
}
