'use client';

import { useEffect, useState } from 'react';
import { isMotionEnabled, usePrefersReducedMotion } from '@/components/motion/motion-preferences';

export function HeroMotion() {
  const [hook, setHook] = useState<HTMLSpanElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const hero = hook?.closest<HTMLElement>('.professional-hero');
    if (!hero) return;

    const lastEntranceItem = hero.querySelector<HTMLElement>('.professional-hero-tech li:last-child');
    let visible = false;
    let pageVisible = !document.hidden;
    let motionEnabled = isMotionEnabled();

    const update = () => {
      const active = visible && pageVisible;
      const shouldAnimate = active && motionEnabled && !reducedMotion;
      hero.classList.toggle('motion-enabled', shouldAnimate);
      hero.dataset.motionVisible = active ? 'true' : 'false';
      if (shouldAnimate && !hero.dataset.motionPlayed) {
        hero.classList.add('motion-intro');
        hero.dataset.motionPlayed = 'true';
      }
    };
    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => { visible = Boolean(entry?.isIntersecting); update(); }, { threshold: 0, rootMargin: '80px 0px' })
      : null;
    if (observer) observer.observe(hero);
    else visible = true;

    const onVisibilityChange = () => { pageVisible = !document.hidden; update(); };
    const onMotionChange = () => { motionEnabled = isMotionEnabled(); update(); };
    const onIntroComplete = (event: AnimationEvent) => {
      if (event.animationName === 'hero-content-in') hero.classList.remove('motion-intro');
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('portfolio-motion-change', onMotionChange);
    lastEntranceItem?.addEventListener('animationend', onIntroComplete);
    update();

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('portfolio-motion-change', onMotionChange);
      lastEntranceItem?.removeEventListener('animationend', onIntroComplete);
      hero.classList.remove('motion-enabled', 'motion-intro');
      delete hero.dataset.motionVisible;
    };
  }, [hook, reducedMotion]);

  return <span ref={setHook} className="hero-motion-hook" aria-hidden="true" />;
}
