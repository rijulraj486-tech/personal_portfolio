'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState, type CSSProperties } from 'react';
import { useMotionEnabled, usePrefersReducedMotion } from './motion-preferences';

type SectionBackgroundProps = Readonly<{
  className?: string;
  intensity?: number;
}>;

const SideRays = dynamic(() => import('@/components/react-bits/backgrounds/SideRays'), { ssr: false });

export function SectionBackground({ className = '', intensity = 1 }: SectionBackgroundProps) {
  const [node, setNode] = useState<HTMLSpanElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [smallScreen, setSmallScreen] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const motionEnabled = useMotionEnabled();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!node) return;
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting)), {
      threshold: 0,
      rootMargin: '120px 0px'
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [node]);

  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', update);
    update();
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  useEffect(() => {
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => {
      setSmallScreen(window.innerWidth < 700);
      setFinePointer(pointer.matches);
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    pointer.addEventListener('change', update);
    return () => {
      window.removeEventListener('resize', update);
      pointer.removeEventListener('change', update);
    };
  }, []);

  const active = visible && pageVisible && motionEnabled && !reducedMotion;
  const mobile = smallScreen;
  const opacity = Math.max(0.25, Math.min(1, intensity));
  const style = { '--section-bg-opacity': opacity } as CSSProperties;

  return (
    <span
      ref={setNode}
      className={`section-background section-background--banner${className ? ` ${className}` : ''}`}
      data-active={active ? 'true' : 'false'}
      data-variant="banner"
      style={style}
      aria-hidden="true"
    >
      {active ? (
        <span className="section-background-renderer" data-renderer="react-bits-webgl2">
          <SideRays rayColor1="#ffb45c" rayColor2="#e86d24" blend={0.68} origin="top-right" speed={2.3} intensity={2.8} spread={2.5} density={10} sharpness={0.7} tilt={-8} falloff={2.1} glow={1.55} saturation={0.9} dust={0.08} followMouse={finePointer} mouseInfluence={0.24} intro lightMode={false} opacity={opacity * 0.94} maxDevicePixelRatio={mobile ? 0.8 : 1.2} />
        </span>
      ) : null}
    </span>
  );
}
