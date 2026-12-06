import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateLoopLayout, sameLoopLayout } from '../components/react-bits/logo-loop-layout';

test('layout remains stable around fractional pixel boundaries', () => {
  const measurements = [999.8, 1000, 1000.2, 1000.4].map(viewport =>
    calculateLoopLayout(-viewport / 2, viewport / 2, viewport, 100, false)
  );

  assert.ok(measurements.every(layout => sameLoopLayout(layout, measurements[0])));
  assert.deepEqual(measurements[0], { copies: 12, primary: 5, lead: 0 });
});

test('layout responds when the viewport crosses a real copy boundary', () => {
  const before = calculateLoopLayout(-500, 500, 1000.4, 100, false);
  const after = calculateLoopLayout(-500.3, 500.3, 1000.6, 100, false);

  assert.equal(before.copies, 12);
  assert.equal(after.copies, 13);
});

test('linked sequences retain the extra coverage and choose the matching primary copy', () => {
  const layout = calculateLoopLayout(-500, 500, 1000, 100, true);

  assert.deepEqual(layout, { copies: 15, primary: 7, lead: 200 });
});

test('invalid or zero sequence measurements fall back to a safe two-copy layout', () => {
  assert.deepEqual(calculateLoopLayout(-10, 10, 20, 0, false), { copies: 2, primary: 0, lead: 0 });
  assert.deepEqual(calculateLoopLayout(Number.NaN, 10, 20, 10, false), { copies: 2, primary: 0, lead: 0 });
});
