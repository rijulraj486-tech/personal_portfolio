'use client';

import { useEffect, useState } from 'react';
import { useMotionEnabled, usePrefersReducedMotion } from '@/components/motion/motion-preferences';

export function HeroMotion() {
  const [hook, setHook] = useState<HTMLSpanElement | null>(null);
  const motionEnabled = useMotionEnabled();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const hero = hook?.closest<HTMLElement>('.reference-hero');
    if (!hero || !motionEnabled || reducedMotion) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let visible = false;
    let pageVisible = !document.hidden;
    const card = hero.querySelector<HTMLElement>('.reference-work-card');
    const action = hero.querySelector<HTMLElement>('.reference-hero-action');
    const onPageVisibility = () => { pageVisible = !document.hidden; update(); };
    const update = () => {
      const active = visible && pageVisible;
      hero.dataset.motionVisible = active ? 'true' : 'false';
      hero.classList.toggle('motion-enabled', active);
      if (active && !hero.dataset.motionPlayed) {
        hero.dataset.motionPlayed = 'true';
        hero.classList.add('motion-intro');
      }
      if (!active) resetPointerEffects();
    };
    const resetPointerEffects = () => {
      card?.style.removeProperty('--card-tilt-x');
      card?.style.removeProperty('--card-tilt-y');
      action?.style.removeProperty('--magnet-x');
      action?.style.removeProperty('--magnet-y');
    };
    const onCardMove = (event: PointerEvent) => {
      if (!finePointer || !hero.classList.contains('motion-enabled') || !card) return;
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.setProperty('--card-tilt-x', `${Math.max(-4, Math.min(4, y * -8))}deg`);
      card.style.setProperty('--card-tilt-y', `${Math.max(-4, Math.min(4, x * 8))}deg`);
    };
    const onActionMove = (event: PointerEvent) => {
      if (!finePointer || !hero.classList.contains('motion-enabled') || !action) return;
      const bounds = action.getBoundingClientRect();
      const x = (event.clientX - (bounds.left + bounds.width / 2)) / bounds.width;
      const y = (event.clientY - (bounds.top + bounds.height / 2)) / bounds.height;
      action.style.setProperty('--magnet-x', `${Math.max(-4, Math.min(4, x * 8))}px`);
      action.style.setProperty('--magnet-y', `${Math.max(-4, Math.min(4, y * 8))}px`);
    };
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => { visible = Boolean(entry?.isIntersecting); update(); }, { threshold: 0, rootMargin: '80px 0px' }) : null;
    if (observer) observer.observe(hero);
    else visible = true;
    if (finePointer) {
      card?.addEventListener('pointermove', onCardMove);
      card?.addEventListener('pointerleave', resetPointerEffects);
      action?.addEventListener('pointermove', onActionMove);
      action?.addEventListener('pointerleave', resetPointerEffects);
    }
    document.addEventListener('visibilitychange', onPageVisibility);
    update();
    return () => {
      observer?.disconnect();
      if (finePointer) {
        card?.removeEventListener('pointermove', onCardMove);
        card?.removeEventListener('pointerleave', resetPointerEffects);
        action?.removeEventListener('pointermove', onActionMove);
        action?.removeEventListener('pointerleave', resetPointerEffects);
      }
      document.removeEventListener('visibilitychange', onPageVisibility);
      resetPointerEffects();
      hero.classList.remove('motion-enabled');
      delete hero.dataset.motionVisible;
    };
  }, [hook, motionEnabled, reducedMotion]);

  return <span ref={setHook} className="hero-motion-hook" aria-hidden="true" />;
}
