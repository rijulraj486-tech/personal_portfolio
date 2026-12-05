'use client';

import { setMotionEnabled, useMotionEnabled } from './motion-preferences';

export function MotionToggle() {
  const enabled = useMotionEnabled();
  return <button className="motion-toggle" type="button" aria-label={enabled ? 'Pause motion effects' : 'Resume motion effects'} aria-pressed={enabled} title={enabled ? 'Pause motion effects' : 'Resume motion effects'} onClick={() => setMotionEnabled(!enabled)}>
    <span aria-hidden="true">{enabled ? 'Ⅱ' : '▶'}</span>
    <span className="sr-only">Motion effects</span>
  </button>;
}
