/**
 * Columns (Unit 5): Euler buckling, Rankine–Gordon and Johnson's parabolic formula, and spring
 * formulas (close-coiled helical, leaf, flat spiral). Pure functions in consistent units
 * (N and mm throughout the content, so stresses come out in MPa).
 * Sources: Pytel Ch. 10 (Euler, effective length), Ryder Ch. XIII–XIV (springs, Rankine,
 * Johnson), Khurmi Ch. 22 and 25.
 */

export type EndCondition = 'pinned-pinned' | 'fixed-free' | 'fixed-fixed' | 'fixed-pinned'

/** Effective-length factor K, Le = K·L (Pytel Eqs. 10.1–10.4; 0.7 is Pytel's rounding of 0.699). */
export const EFFECTIVE_LENGTH: Record<EndCondition, number> = {
  'pinned-pinned': 1,
  'fixed-free': 2,
  'fixed-fixed': 0.5,
  'fixed-pinned': 0.7,
}

/** Euler critical load π²EI/Le² (Pytel Eq. 10.5). */
export function euler(E: number, I: number, Le: number): number {
  return (Math.PI ** 2 * E * I) / Le ** 2
}

/** Euler critical stress π²E/(Le/k)² (Pytel Eq. 10.6). */
export function eulerStress(E: number, slenderness: number): number {
  return (Math.PI ** 2 * E) / slenderness ** 2
}

/** Slenderness ratio below which Euler's stress would exceed the limit stress σ (Pytel §10.3). */
export function limitingSlenderness(E: number, sigmaLimit: number): number {
  return Math.PI * Math.sqrt(E / sigmaLimit)
}

/** Rankine–Gordon load σc·A / (1 + a(Le/k)²) (Ryder §14.10, Khurmi §25.15). */
export function rankine(sigmaC: number, A: number, a: number, slenderness: number): number {
  return (sigmaC * A) / (1 + a * slenderness ** 2)
}

/** Johnson's parabolic load σc·A[1 − b(Le/k)²] (Ryder §14.11). Valid up to the tangent point with Euler. */
export function johnson(sigmaC: number, A: number, b: number, slenderness: number): number {
  return sigmaC * A * (1 - b * slenderness ** 2)
}

/** Close-coiled helical spring under axial load W (teacher's slides 5–7; Khurmi §22.11). */
export function helicalSpring({ W, D, d, n, G }: { W: number; D: number; d: number; n: number; G: number }) {
  const deflection = (8 * W * D ** 3 * n) / (G * d ** 4)
  return {
    deflection,
    stiffness: W / deflection,
    tauMax: (8 * W * D) / (Math.PI * d ** 3),
    energy: 0.5 * W * deflection,
  }
}

/** Semi-elliptic (carriage) leaf spring, span l, central load W (Khurmi §22.7; Ryder summary). */
export function semiEllipticLeaf({ W, l, n, b, t, E }: { W: number; l: number; n: number; b: number; t: number; E: number }) {
  return { stress: (3 * W * l) / (2 * n * b * t ** 2), deflection: (3 * W * l ** 3) / (8 * E * n * b * t ** 3) }
}

/** Quarter-elliptic (cantilever) leaf spring, length l, end load W (Khurmi §22.8). */
export function quarterEllipticLeaf({ W, l, n, b, t, E }: { W: number; l: number; n: number; b: number; t: number; E: number }) {
  return { stress: (6 * W * l) / (n * b * t ** 2), deflection: (6 * W * l ** 3) / (E * n * b * t ** 3) }
}

/** Flat spiral spring pinned at its outer end, wound by torque T (Ryder §13.4). */
export function spiralSpring({ T, l, b, t, E }: { T: number; l: number; b: number; t: number; E: number }) {
  const I = (b * t ** 3) / 12
  const theta = (1.25 * T * l) / (E * I)
  return { theta, turns: theta / (2 * Math.PI), stress: (12 * T) / (b * t ** 2), energy: 0.5 * T * theta }
}

/** Springs in series (same load) and in parallel (same deflection). */
export const seriesStiffness = (...k: number[]) => 1 / k.reduce((s, ki) => s + 1 / ki, 0)
export const parallelStiffness = (...k: number[]) => k.reduce((s, ki) => s + ki, 0)

/**
 * Buckled mode shape, normalised so the largest |v| is 1, at ξ = x/L from the fixed (or lower) end.
 * fixed-pinned: v ∝ sin kx − tan(kL)cos kx − kx + tan(kL), with tan kL = kL (kL = 4.4934).
 */
export function modeShape(end: EndCondition, xi: number): number {
  switch (end) {
    case 'pinned-pinned':
      return Math.sin(Math.PI * xi)
    case 'fixed-free':
      return 1 - Math.cos((Math.PI * xi) / 2)
    case 'fixed-fixed':
      return (1 - Math.cos(2 * Math.PI * xi)) / 2
    case 'fixed-pinned': {
      const kL = 4.493409457909064
      const t = Math.tan(kL)
      const v = (s: number) => Math.sin(kL * s) - t * Math.cos(kL * s) - kL * s + t
      // largest |v| on [0, 1], sampled once
      let m = 0
      for (let i = 0; i <= 200; i++) m = Math.max(m, Math.abs(v(i / 200)))
      return v(xi) / m
    }
  }
}
