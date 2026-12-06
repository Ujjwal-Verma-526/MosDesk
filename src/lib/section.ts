/**
 * Cross-sections built from rectangles: centroid, second moment of area about the neutral
 * axis, first moment Q of the area above a level, and the width at a level. Pure functions.
 *
 * A rectangle is given by its width b, depth h, the height `y` of its bottom edge above the
 * base of the section, and an optional horizontal offset `x` of its centre (0 = on the axis
 * of symmetry). Lengths are in any one unit; results come out in that unit.
 */

export interface Rect {
  b: number
  h: number
  /** bottom edge, measured up from the base of the section */
  y: number
  /** centre offset from the vertical axis (for drawing only) */
  x?: number
}

export interface SectionProps {
  A: number
  /** centroid (neutral axis) height above the base */
  ybar: number
  /** second moment of area about the neutral axis */
  I: number
  /** overall depth */
  H: number
  /** distances from the neutral axis to the top and bottom fibres */
  cTop: number
  cBot: number
}

export function sectionProps(rects: Rect[]): SectionProps {
  if (rects.length === 0) throw new Error('section: no rectangles')
  const A = rects.reduce((s, r) => s + r.b * r.h, 0)
  const ybar = rects.reduce((s, r) => s + r.b * r.h * (r.y + r.h / 2), 0) / A
  const I = rects.reduce((s, r) => s + (r.b * r.h ** 3) / 12 + r.b * r.h * (r.y + r.h / 2 - ybar) ** 2, 0)
  const H = Math.max(...rects.map((r) => r.y + r.h)) - Math.min(...rects.map((r) => r.y))
  const base = Math.min(...rects.map((r) => r.y))
  return { A, ybar, I, H, cTop: base + H - ybar, cBot: ybar - base }
}

/** total width of the section at height `level` above the base (0 outside it) */
export function widthAt(rects: Rect[], level: number): number {
  return rects.reduce((s, r) => (level > r.y - 1e-12 && level < r.y + r.h + 1e-12 ? s + r.b : s), 0)
}

/** first moment, about the neutral axis, of the part of the section above `level` */
export function firstMomentAbove(rects: Rect[], level: number): number {
  const { ybar } = sectionProps(rects)
  let Q = 0
  for (const r of rects) {
    const lo = Math.max(r.y, level)
    const hi = r.y + r.h
    if (hi <= lo) continue
    Q += r.b * (hi - lo) * ((lo + hi) / 2 - ybar)
  }
  return Q
}

/** shear stress τ = VQ/(Ib) at height `level` (consistent units) */
export function shearStressAt(rects: Rect[], V: number, level: number): number {
  const { I } = sectionProps(rects)
  const b = widthAt(rects, level)
  if (b <= 0) return 0
  return (V * firstMomentAbove(rects, level)) / (I * b)
}

/** handy shapes */
export const shapes = {
  rect: (b: number, h: number): Rect[] => [{ b, h, y: 0 }],
  /** T: flange bf × tf on top of a web tw × hw */
  tee: (bf: number, tf: number, tw: number, hw: number): Rect[] => [
    { b: tw, h: hw, y: 0 },
    { b: bf, h: tf, y: hw },
  ],
  /** symmetric I: flanges bf × tf, web tw × hw between them */
  eye: (bf: number, tf: number, tw: number, hw: number): Rect[] => [
    { b: bf, h: tf, y: 0 },
    { b: tw, h: hw, y: tf },
    { b: bf, h: tf, y: tf + hw },
  ],
}
