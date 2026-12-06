/**
 * Circular shafts in torsion, made of prismatic segments (solid or hollow) with torques applied
 * at stations along the axis. Pure functions, so checks can run them.
 *
 * Units: any consistent set (N, m, Pa or lb, in, psi). x runs left to right from 0.
 * Applied torques are vectors along the axis: positive means pointing in +x (right-hand rule).
 * Internal torque T(x) follows Pytel's convention: positive when its vector points away from
 * the cut face. With the FBD of the part to the left of the cut, T(x) = −(sum of every torque
 * vector acting on that part, reactions included).
 */

export interface ShaftSegment {
  length: number
  /** outer diameter */
  d: number
  /** inner diameter (hollow shafts) */
  di?: number
  /** shear modulus */
  G: number
  label?: string
}

export interface ShaftSpec {
  segments: ShaftSegment[]
  /** applied torques at stations x (0 = left end) */
  torques: { x: number; T: number; label?: string }[]
  /** which ends are built in; 'none' = shaft on bearings whose applied torques balance */
  fixed: 'left' | 'right' | 'both' | 'none'
}

export interface SegmentResult {
  x0: number
  x1: number
  T: number
  J: number
  tauMax: number
  /** twist of this segment, T L / (G J), radians */
  twist: number
}

export interface ShaftResult {
  /** reaction torque vectors at the ends (0 where free) */
  reactionLeft: number
  reactionRight: number
  segments: SegmentResult[]
  /** rotation of each segment end, radians, relative to the fixed end(s) */
  stations: { x: number; phi: number }[]
}

export const polarJ = (d: number, di = 0) => (Math.PI * (d ** 4 - di ** 4)) / 32

export function solveShaft(spec: ShaftSpec): ShaftResult {
  const segs = spec.segments
  const bounds: number[] = [0]
  for (const s of segs) bounds.push(bounds[bounds.length - 1] + s.length)
  const appliedLeftOf = (x: number) => spec.torques.reduce((sum, t) => (t.x < x - 1e-12 ? sum + t.T : sum), 0)
  const total = spec.torques.reduce((s, t) => s + t.T, 0)
  const flex = segs.map((s) => s.length / (s.G * polarJ(s.d, s.di)))
  // torque applied strictly left of each segment's midpoint
  const S = segs.map((_, i) => appliedLeftOf((bounds[i] + bounds[i + 1]) / 2))

  let RL: number
  if (spec.fixed === 'none') {
    if (Math.abs(total) > 1e-9 * Math.max(1, ...spec.torques.map((t) => Math.abs(t.T)))) throw new Error('shaft: applied torques do not balance')
    RL = 0
  } else if (spec.fixed === 'right') RL = 0
  else if (spec.fixed === 'left') RL = -total
  else {
    // both ends fixed: total twist zero, Σ (−RL − S_i) f_i = 0
    RL = -S.reduce((s, Si, i) => s + Si * flex[i], 0) / flex.reduce((a, b) => a + b, 0)
  }
  const RR = -(total + RL)

  const out: SegmentResult[] = segs.map((s, i) => {
    const T = -(RL + S[i])
    const J = polarJ(s.d, s.di)
    return { x0: bounds[i], x1: bounds[i + 1], T, J, tauMax: (T * s.d) / 2 / J, twist: T * flex[i] }
  })
  // rotations: integrate from the left, then shift so that a fixed end does not rotate
  const phis = [0]
  for (const r of out) phis.push(phis[phis.length - 1] + r.twist)
  const shift = spec.fixed === 'right' ? phis[phis.length - 1] : 0
  return {
    reactionLeft: spec.fixed === 'left' || spec.fixed === 'both' ? RL : 0,
    reactionRight: spec.fixed === 'right' || spec.fixed === 'both' ? RR : 0,
    segments: out,
    stations: bounds.map((x, i) => ({ x, phi: phis[i] - shift })),
  }
}
