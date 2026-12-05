'use client';

import { useSyncExternalStore } from 'react';

const MOTION_EVENT = 'portfolio-motion-change';
const MOTION_STORAGE_KEY = 'portfolio-motion';

export function isMotionEnabled() {
  return typeof document === 'undefined' || document.documentElement.dataset.motion !== 'paused';
}

export function isReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function setMotionEnabled(enabled: boolean) {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.motion = enabled ? 'running' : 'paused';
  try {
    window.localStorage.setItem(MOTION_STORAGE_KEY, enabled ? 'running' : 'paused');
  } catch {
    // The preference still applies to the current page when storage is unavailable.
  }
  window.dispatchEvent(new Event(MOTION_EVENT));
}

function subscribeMotion(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const onStorage = (event: StorageEvent) => {
    if (event.key === MOTION_STORAGE_KEY) {
      document.documentElement.dataset.motion = event.newValue === 'paused' ? 'paused' : 'running';
      callback();
    }
  };
  window.addEventListener(MOTION_EVENT, callback);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(MOTION_EVENT, callback);
    window.removeEventListener('storage', onStorage);
  };
}

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  preference.addEventListener('change', callback);
  return () => preference.removeEventListener('change', callback);
}

export function useMotionEnabled() {
  return useSyncExternalStore(subscribeMotion, isMotionEnabled, () => true);
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, isReducedMotion, () => false);
}
