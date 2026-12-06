export interface LoopLayout {
  copies: number;
  primary: number;
}

export interface MeasuredLoopLayout extends LoopLayout {
  lead: number;
}

const EDGE_TOLERANCE_PX = 0.5;

function stableCeil(distance: number, period: number): number {
  const ratio = distance / period;
  const nearest = Math.round(ratio);
  return Math.abs(distance - nearest * period) <= EDGE_TOLERANCE_PX ? nearest : Math.ceil(ratio);
}

function stableFloor(distance: number, period: number): number {
  const ratio = distance / period;
  const nearest = Math.round(ratio);
  return Math.abs(distance - nearest * period) <= EDGE_TOLERANCE_PX ? nearest : Math.floor(ratio);
}

export function calculateLoopLayout(
  uMin: number,
  uMax: number,
  viewportLength: number,
  sequenceLength: number,
  hasLinks: boolean
): MeasuredLoopLayout {
  if (![uMin, uMax, viewportLength, sequenceLength].every(Number.isFinite) || sequenceLength <= 0) {
    return { copies: 2, primary: 0, lead: 0 };
  }

  const extra = hasLinks ? 2 : 0;
  const lead = (Math.max(0, stableCeil(-uMin - viewportLength / 2, sequenceLength)) + extra) * sequenceLength;
  const copies = Math.max(
    2,
    stableCeil(uMax + viewportLength / 2 + lead, sequenceLength) + 2 + (extra ? 1 : 0)
  );
  const primary = Math.min(copies - 1, stableFloor(lead + viewportLength / 2, sequenceLength));
  return { copies, primary, lead };
}

export function sameLoopLayout(a: LoopLayout, b: LoopLayout): boolean {
  return a.copies === b.copies && a.primary === b.primary;
}
