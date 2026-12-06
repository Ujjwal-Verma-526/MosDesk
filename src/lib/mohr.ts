/**
 * Plane stress (or plane strain, with τ → γ/2) transformation. Pure functions, Pytel's
 * conventions (§8.4–8.5): tension positive; τxy positive when it acts in +y on the +x face;
 * θ measured counterclockwise from x to x′.
 */

export interface PlaneStress {
  sx: number
  sy: number
  txy: number
}

export interface Principal {
  /** centre of Mohr's circle, (σx + σy)/2 */
  c: number
  /** radius = maximum in-plane shear stress */
  R: number
  s1: number
  s2: number
  /** angle (degrees, CCW from x) of the σ1 direction, in (−90°, 90°] */
  theta1: number
  /** angle (degrees) of the plane of maximum shear on which τx′y′ = +R (θ1 − 45°) */
  thetaS: number
}

const rad = (d: number) => (d * Math.PI) / 180
const deg = (r: number) => (r * 180) / Math.PI

export function principal({ sx, sy, txy }: PlaneStress): Principal {
  const c = (sx + sy) / 2
  const R = Math.hypot((sx - sy) / 2, txy)
  // 2θ1 = atan2(2τ, σx − σy): the angle at which σx′ is largest (Eq. 8.7, choosing the root that gives σ1)
  const theta1 = R === 0 ? 0 : deg(Math.atan2(2 * txy, sx - sy)) / 2
  return { c, R, s1: c + R, s2: c - R, theta1, thetaS: theta1 - 45 }
}

/** Stresses on an element rotated θ (degrees, CCW) from the xy-axes (Eqs. 8.5a–c). */
export function transform({ sx, sy, txy }: PlaneStress, thetaDeg: number): PlaneStress {
  const t = rad(2 * thetaDeg)
  const c = (sx + sy) / 2
  const d = (sx - sy) / 2
  return {
    sx: c + d * Math.cos(t) + txy * Math.sin(t),
    sy: c - d * Math.cos(t) - txy * Math.sin(t),
    txy: -d * Math.sin(t) + txy * Math.cos(t),
  }
}

/** Absolute maximum shear stress from the three principal stresses (Eq. 8.16); σ3 = 0 for plane stress. */
export function absMaxShear(s1: number, s2: number, s3 = 0): number {
  return Math.max(Math.abs(s1 - s2), Math.abs(s2 - s3), Math.abs(s3 - s1)) / 2
}

/**
 * Failure theories for a principal state (σ1, σ2, σ3), each as an equivalent uniaxial stress
 * to compare with the yield (or ultimate) stress in simple tension. ν is needed only for the
 * principal-strain and strain-energy theories (Khurmi Ch. 31).
 */
export function equivalentStresses(p: [number, number, number], nu: number) {
  const [a, b, c] = [...p].sort((x, y) => y - x) as [number, number, number] // σ1 ≥ σ2 ≥ σ3
  return {
    rankine: Math.max(Math.abs(a), Math.abs(c)),
    tresca: a - c,
    stVenant: Math.max(Math.abs(a - nu * (b + c)), Math.abs(c - nu * (a + b))),
    haigh: Math.sqrt(a * a + b * b + c * c - 2 * nu * (a * b + b * c + c * a)),
    vonMises: Math.sqrt(((a - b) ** 2 + (b - c) ** 2 + (c - a) ** 2) / 2),
  }
}

/** Generalized Hooke's law, 3-D isotropic: strains (γ = τ/G) from stresses. */
export function hookeStrain(s: { sx: number; sy: number; sz: number; txy: number; tyz: number; tzx: number }, E: number, nu: number) {
  const G = E / (2 * (1 + nu))
  return {
    ex: (s.sx - nu * (s.sy + s.sz)) / E,
    ey: (s.sy - nu * (s.sz + s.sx)) / E,
    ez: (s.sz - nu * (s.sx + s.sy)) / E,
    gxy: s.txy / G,
    gyz: s.tyz / G,
    gzx: s.tzx / G,
  }
}
