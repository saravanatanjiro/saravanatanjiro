'use client';

import { useEffect, useState } from 'react';

type Props = { words: string[]; className?: string };

/** Types and deletes a rotating list of words. Starts fully rendered (no layout shift / SSR safe). */
export default function Typewriter({ words, className = '' }: Props) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let i = 0;
    let n = words[0].length;
    let deleting = true;
    let t: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (deleting) {
        n -= 1;
        setText(words[i].slice(0, n));
        if (n <= 0) {
          deleting = false;
          i = (i + 1) % words.length;
          t = setTimeout(tick, 260);
          return;
        }
        t = setTimeout(tick, 34);
      } else {
        n += 1;
        setText(words[i].slice(0, n));
        if (n >= words[i].length) {
          deleting = true;
          t = setTimeout(tick, 1900);
          return;
        }
        t = setTimeout(tick, 70);
      }
    };

    t = setTimeout(tick, 2000);
    return () => clearTimeout(t);
  }, [words]);

  return (
    <span className={className}>
      <span>{text}</span>
      <span className="caret" aria-hidden />
    </span>
  );
}
