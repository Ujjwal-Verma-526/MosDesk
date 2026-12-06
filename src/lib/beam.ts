/**
 * Statically determinate beam solver: reactions, shear force, bending moment and (given EI)
 * slope and deflection. Pure functions, no React, so the validator and tests can run them.
 *
 * Conventions (the usual Indian-textbook ones, also Pytel's):
 *  - x runs left to right from 0 to `length`.
 *  - Point loads and UDLs are positive DOWNWARD. Reactions are reported positive UPWARD.
 *  - Applied couples are positive COUNTERCLOCKWISE.
 *  - Shear V(x): sum of the upward forces to the left of the section.
 *  - Moment M(x): sagging positive (the beam bends concave up).
 *  - Deflection y(x): positive UPWARD, so a sagging beam under downward load has y < 0.
 */

export type Support =
  | { kind: 'pin'; x: number }
  | { kind: 'roller'; x: number }
  | { kind: 'fixed'; x: number }

export type Load =
  | { kind: 'point'; x: number; P: number; label?: string }
  | { kind: 'udl'; x1: number; x2: number; w: number; label?: string }
  /** linearly varying load from w1 at x1 to w2 at x2 (both downward intensities) */
  | { kind: 'uvl'; x1: number; x2: number; w1: number; w2: number; label?: string }
  | { kind: 'moment'; x: number; M: number; label?: string }

export interface BeamSpec {
  length: number
  supports: Support[]
  loads: Load[]
  /** flexural rigidity, in the same force and length units as the loads (e.g. kN·m²); needed for deflection */
  EI?: number
}

export interface Reaction {
  x: number
  kind: Support['kind']
  /** upward force */
  R: number
  /** counterclockwise reaction couple (fixed supports only) */
  M?: number
}

export interface BeamResult {
  reactions: Reaction[]
  xs: number[]
  V: number[]
  M: number[]
  /** slope (rad) and deflection, when EI is given */
  theta?: number[]
  y?: number[]
  maxM: { x: number; M: number }
  minM: { x: number; M: number }
  maxV: { x: number; V: number }
  /** largest |deflection| and where, when EI is given */
  maxDefl?: { x: number; y: number }
}

/** resultant and its position for a distributed load between x1 and x2, cut off at `upTo` */
function distributedLeftOf(l: Extract<Load, { kind: 'udl' | 'uvl' }>, upTo: number): { W: number; xc: number } {
  const a = l.x1
  const b = Math.min(l.x2, upTo)
  if (b <= a) return { W: 0, xc: a }
  const w1 = l.kind === 'udl' ? l.w : l.w1
  const w2 = l.kind === 'udl' ? l.w : l.w2
  const slope = (w2 - w1) / (l.x2 - l.x1)
  const wb = w1 + slope * (b - a)
  // trapezoid from w1 (at a) to wb (at b)
  const W = ((w1 + wb) / 2) * (b - a)
  if (Math.abs(W) < 1e-15) return { W: 0, xc: (a + b) / 2 }
  const xc = a + ((b - a) * (w1 + 2 * wb)) / (3 * (w1 + wb))
  return { W, xc }
}

/** total downward force and its moment (counterclockwise-positive) about point `about` */
function loadTotals(loads: Load[], about: number): { F: number; Mccw: number } {
  let F = 0
  let Mccw = 0
  for (const l of loads) {
    if (l.kind === 'point') {
      F += l.P
      Mccw -= l.P * (l.x - about)
    } else if (l.kind === 'moment') {
      Mccw += l.M
    } else {
      const { W, xc } = distributedLeftOf(l, Infinity)
      F += W
      Mccw -= W * (xc - about)
    }
  }
  return { F, Mccw }
}

export function solveReactions(spec: BeamSpec): Reaction[] {
  const fixed = spec.supports.filter((s) => s.kind === 'fixed')
  const simple = spec.supports.filter((s) => s.kind !== 'fixed')
  if (fixed.length === 1 && simple.length === 0) {
    const s = fixed[0]
    const { F, Mccw } = loadTotals(spec.loads, s.x)
    // R upward balances F; the wall couple balances the load moment
    return [{ x: s.x, kind: 'fixed', R: F, M: -Mccw }]
  }
  if (fixed.length === 0 && simple.length === 2) {
    const [a, b] = [...simple].sort((p, q) => p.x - q.x)
    const { F, Mccw } = loadTotals(spec.loads, a.x)
    // about a: Rb (b - a) + Mccw(loads) = 0
    const Rb = -Mccw / (b.x - a.x)
    const Ra = F - Rb
    return [
      { x: a.x, kind: a.kind, R: Ra },
      { x: b.x, kind: b.kind, R: Rb },
    ]
  }
  throw new Error('beam: only a cantilever (one fixed support) or two simple supports are statically determinate here')
}

/** V and M at x, from everything strictly to the left of x (plus reactions at x when `inclusive`) */
function internal(spec: BeamSpec, reactions: Reaction[], x: number, inclusive: boolean): { V: number; M: number } {
  const left = (p: number) => (inclusive ? p <= x + 1e-12 : p < x - 1e-12)
  let V = 0
  let M = 0
  for (const r of reactions) {
    if (!left(r.x)) continue
    V += r.R
    M += r.R * (x - r.x)
    if (r.M) M -= r.M
  }
  for (const l of spec.loads) {
    if (l.kind === 'point') {
      if (!left(l.x)) continue
      V -= l.P
      M -= l.P * (x - l.x)
    } else if (l.kind === 'moment') {
      if (!left(l.x)) continue
      M -= l.M
    } else {
      const { W, xc } = distributedLeftOf(l, x)
      V -= W
      M -= W * (x - xc)
    }
  }
  return { V, M }
}

/** sample points: a fine grid plus both sides of every load and support position */
function samplePoints(spec: BeamSpec, n = 600): number[] {
  const pts = new Set<number>()
  for (let i = 0; i <= n; i++) pts.add((spec.length * i) / n)
  const marks = [
    ...spec.supports.map((s) => s.x),
    ...spec.loads.flatMap((l) => (l.kind === 'udl' || l.kind === 'uvl' ? [l.x1, l.x2] : [l.x])),
  ]
  for (const m of marks) pts.add(m)
  return [...pts].filter((p) => p >= 0 && p <= spec.length).sort((a, b) => a - b)
}

export function solveBeam(spec: BeamSpec): BeamResult {
  const reactions = solveReactions(spec)
  const grid = samplePoints(spec)
  const xs: number[] = []
  const V: number[] = []
  const M: number[] = []
  // each mark appears twice (just left and just right) so jumps show as vertical lines
  for (const x of grid) {
    const before = internal(spec, reactions, x, false)
    const after = internal(spec, reactions, x, true)
    if (Math.abs(before.V - after.V) > 1e-9 || Math.abs(before.M - after.M) > 1e-9) {
      xs.push(x, x)
      V.push(before.V, after.V)
      M.push(before.M, after.M)
    } else {
      xs.push(x)
      V.push(after.V)
      M.push(after.M)
    }
  }
  // the ends: nothing acts outside the beam
  V[0] = 0
  M[0] = 0
  V[V.length - 1] = 0
  M[M.length - 1] = 0
  if (xs[1] === xs[0]) {
    V[0] = 0
    M[0] = 0
  }

  let iMax = 0
  let iMin = 0
  let iV = 0
  for (let i = 0; i < xs.length; i++) {
    if (M[i] > M[iMax]) iMax = i
    if (M[i] < M[iMin]) iMin = i
    if (Math.abs(V[i]) > Math.abs(V[iV])) iV = i
  }
  const result: BeamResult = {
    reactions,
    xs,
    V,
    M,
    maxM: { x: xs[iMax], M: M[iMax] },
    minM: { x: xs[iMin], M: M[iMin] },
    maxV: { x: xs[iV], V: V[iV] },
  }
  if (spec.EI) Object.assign(result, deflection(reactions, xs, M, spec.EI))
  return result
}

/** EI y'' = M, integrated twice with the support conditions fixing the two constants */
function deflection(reactions: Reaction[], xs: number[], M: number[], EI: number) {
  const n = xs.length
  const t0 = new Array<number>(n).fill(0) // integral of M/EI from 0 (slope with C1 = 0)
  const y0 = new Array<number>(n).fill(0) // integral of t0 (deflection with C1 = C2 = 0)
  for (let i = 1; i < n; i++) {
    const dx = xs[i] - xs[i - 1]
    t0[i] = t0[i - 1] + (dx * (M[i] + M[i - 1])) / (2 * EI)
    y0[i] = y0[i - 1] + (dx * (t0[i] + t0[i - 1])) / 2
  }
  const at = (arr: number[], x: number) => {
    let i = xs.findIndex((p) => p >= x - 1e-12)
    if (i < 0) i = n - 1
    return arr[i]
  }
  // y = y0 + C1 x + C2
  let C1: number
  let C2: number
  const fixed = reactions.find((r) => r.kind === 'fixed')
  if (fixed) {
    C1 = -at(t0, fixed.x)
    C2 = -at(y0, fixed.x) - C1 * fixed.x
  } else {
    const [a, b] = reactions
    C1 = -(at(y0, b.x) - at(y0, a.x)) / (b.x - a.x)
    C2 = -at(y0, a.x) - C1 * a.x
  }
  const theta = t0.map((t) => t + C1)
  const y = y0.map((v, i) => v + C1 * xs[i] + C2)
  let iy = 0
  for (let i = 0; i < n; i++) if (Math.abs(y[i]) > Math.abs(y[iy])) iy = i
  return { theta, y, maxDefl: { x: xs[iy], y: y[iy] } }
}

/** value of an array at position x (first sample at or after x) */
export function valueAt(xs: number[], arr: number[], x: number, side: 'left' | 'right' = 'right'): number {
  if (side === 'left') {
    let i = -1
    for (let k = 0; k < xs.length; k++) if (xs[k] <= x + 1e-12) i = k
    const first = xs.findIndex((p) => Math.abs(p - x) < 1e-12)
    return arr[first >= 0 ? first : Math.max(0, i)]
  }
  let i = -1
  for (let k = 0; k < xs.length; k++) if (Math.abs(xs[k] - x) < 1e-12) i = k
  if (i >= 0) return arr[i]
  const j = xs.findIndex((p) => p >= x)
  return arr[j < 0 ? xs.length - 1 : j]
}
