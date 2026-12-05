'use client';

import { useEffect, useRef, useState } from 'react';

type CountUpProps = { value: number; decimals?: number; suffix?: string; prefix?: string; className?: string };

export function CountUp({ value, decimals = 0, suffix = '', prefix = '', className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(value);
  const hasAnimated = useRef(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || hasAnimated.current) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    let frameId = 0;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting) || hasAnimated.current) return;
      hasAnimated.current = true;
      observer.disconnect();
      const start = performance.now();
      const duration = 620;
      const frame = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - (1 - progress) ** 3;
        setCount(value * eased);
        if (progress < 1) frameId = requestAnimationFrame(frame);
        else setCount(value);
      };
      setCount(0);
      frameId = requestAnimationFrame(frame);
    }, { threshold: 0.55 });
    observer.observe(node);
    return () => { observer.disconnect(); cancelAnimationFrame(frameId); };
  }, [value]);
  const formatter = new Intl.NumberFormat('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  const formatted = `${prefix}${formatter.format(count)}${suffix}`;
  const finalValue = `${prefix}${formatter.format(value)}${suffix}`;
  return <span ref={ref} className={className}><span aria-hidden="true">{formatted}</span><span className="sr-only">{finalValue}</span></span>;
}
