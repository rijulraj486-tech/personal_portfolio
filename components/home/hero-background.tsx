'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import LiquidEther from '@/components/react-bits/backgrounds/LiquidEther';
import { useMotionEnabled, usePrefersReducedMotion } from '@/components/motion/motion-preferences';

function subscribeTheme(callback: () => void) {
  if (typeof document === 'undefined') return () => {};
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function getServerThemeSnapshot() {
  return 'pending';
}

export function HeroBackground() {
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [compact, setCompact] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const dark = theme === 'dark';
  const motionEnabled = useMotionEnabled();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!host) return;
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting)), { threshold: 0, rootMargin: '80px 0px' });
    observer.observe(host);
    return () => observer.disconnect();
  }, [host]);

  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', update);
    update();
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  useEffect(() => {
    const breakpoint = window.matchMedia('(max-width: 960px)');
    const mobileBreakpoint = window.matchMedia('(max-width: 520px)');
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => {
      setCompact(breakpoint.matches);
      setMobile(mobileBreakpoint.matches);
      setFinePointer(pointer.matches);
    };
    update();
    breakpoint.addEventListener('change', update);
    mobileBreakpoint.addEventListener('change', update);
    pointer.addEventListener('change', update);
    return () => {
      breakpoint.removeEventListener('change', update);
      mobileBreakpoint.removeEventListener('change', update);
      pointer.removeEventListener('change', update);
    };
  }, []);

  const active = theme !== 'pending' && visible && pageVisible && motionEnabled && !reducedMotion;

  return (
    <div ref={setHost} className="professional-hero-background-layer" aria-hidden="true">
      {theme !== 'pending' ? <LiquidEther
        className="professional-hero-liquid-ether"
        colors={dark
          ? compact
            ? ['#0C1527', '#101827', '#294B77', '#98765F', '#BD8A66']
            : ['#0C1527', '#101827', '#294B77', '#B65A28', '#E98543']
          : compact
            ? ['#FAF6F0', '#FFF8F1', '#F9E4D2', '#E8C9AA', '#D8A879']
            : ['#FAF6F0', '#FFF8F1', '#F9CBA5', '#EFA15C', '#C84900']}
        intensity={mobile ? 0.74 : compact ? 0.82 : 0.9}
        mouseForce={13}
        pointerEnabled={finePointer}
        cursorSize={mobile ? 164 : compact ? 104 : 122}
        persistence={mobile ? 0.9 : compact ? 0.86 : 0.79}
        viscosity={mobile ? 0.55 : compact ? 0.3 : 0.12}
        resolution={mobile ? 0.4 : compact ? 0.38 : 0.52}
        bounceEdges={false}
        clickBurst={false}
        autoDemo
        autoSpeed={mobile ? 0.28 : compact ? 0.32 : 0.36}
        autoIntensity={mobile ? 0.88 : compact ? 0.95 : 1.15}
        autoResumeDelay={650}
        intro={false}
        lightMode={!dark}
        backgroundColor="transparent"
        maxDevicePixelRatio={compact ? 0.75 : 0.95}
        paused={!active}
      /> : null}
    </div>
  );
}
