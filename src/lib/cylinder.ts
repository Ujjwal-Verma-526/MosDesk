/**
 * Pressure vessels and rotating discs (Unit 6). Pure functions; N, mm, MPa throughout the content.
 *
 * Lamé's equations in the form the teacher's slides and Khurmi use (§24.3): at radius x the radial
 * PRESSURE (compression positive) is p = b/x² − a and the hoop stress (tension positive) is
 * σ = b/x² + a, so σ − p is constant (= 2a) through the wall.
 * Rotating discs: Ryder Ch. XVI, with σθ the hoop stress and σr the radial stress, both tension positive.
 */

/** Thin cylinder of internal diameter d and thickness t (Pytel Eqs. 8.1–8.2, slides 18–20). */
export function thinCylinder({ p, d, t }: { p: number; d: number; t: number }) {
  return { hoop: (p * d) / (2 * t), longitudinal: (p * d) / (4 * t) }
}

/** Thin sphere: σ = pd/4t in every direction (Pytel Eq. 8.3). */
export const thinSphere = ({ p, d, t }: { p: number; d: number; t: number }) => (p * d) / (4 * t)

/** Strains of a closed thin cylinder: hoop, longitudinal, volumetric (slides 24–26). */
export function thinCylinderStrains({ p, d, t, E, nu }: { p: number; d: number; t: number; E: number; nu: number }) {
  const k = (p * d) / (4 * t * E)
  return { hoop: k * (2 - nu), longitudinal: k * (1 - 2 * nu), volumetric: k * (5 - 4 * nu) }
}

export interface Lame {
  a: number
  b: number
  /** radial pressure (compression positive) at radius x */
  pressure: (x: number) => number
  /** hoop stress (tension positive) at radius x */
  hoop: (x: number) => number
}

/** Lamé constants for a thick cylinder, inner radius ri with pressure pi, outer radius ro with pressure po. */
export function lame(ri: number, ro: number, pi: number, po = 0): Lame {
  const b = (pi - po) / (1 / ri ** 2 - 1 / ro ** 2)
  const a = b / ro ** 2 - po
  return { a, b, pressure: (x) => b / x ** 2 - a, hoop: (x) => b / x ** 2 + a }
}

/** Longitudinal stress in a closed thick cylinder with internal pressure only (slide 32): p·ri²/(ro² − ri²). */
export const thickLongitudinal = (ri: number, ro: number, p: number) => (p * ri ** 2) / (ro ** 2 - ri ** 2)

/**
 * Strains at radius x of a thick cylinder (generalised Hooke's law, stresses tension positive:
 * σr = −pressure). Closed ends add σl = a (internal pressure only).
 */
export function thickStrains(L: Lame, x: number, E: number, nu: number, closed = true) {
  const sr = -L.pressure(x)
  const sc = L.hoop(x)
  const sl = closed ? L.a : 0
  return {
    radial: (sr - nu * (sc + sl)) / E,
    hoop: (sc - nu * (sr + sl)) / E,
    longitudinal: (sl - nu * (sr + sc)) / E,
  }
}

/**
 * Shrink fit of two tubes of the same material: inner tube ri–rj, outer tube rj–ro, junction
 * pressure pj. The original difference of radii at the junction is δ = 2·rj·(a₂ − a₁)/E
 * (Khurmi §24.5), since b₂ − b₁ = rj²(a₂ − a₁) when both tubes see pj at rj.
 */
export function shrinkFit({ ri, rj, ro, pj, E }: { ri: number; rj: number; ro: number; pj: number; E: number }) {
  const inner = lame(ri, rj, 0, pj)
  const outer = lame(rj, ro, pj, 0)
  return { inner, outer, difference: (2 * rj * (outer.a - inner.a)) / E }
}

/** Rotating solid disc of radius R (Ryder §16.2): radial and hoop stress at r; ρ in kg/mm³-consistent units. */
export function solidDisc({ rho, omega, nu, R }: { rho: number; omega: number; nu: number; R: number }) {
  const k = (rho * omega ** 2) / 8
  return {
    radial: (r: number) => k * (3 + nu) * (R ** 2 - r ** 2),
    hoop: (r: number) => k * ((3 + nu) * R ** 2 - (1 + 3 * nu) * r ** 2),
    max: k * (3 + nu) * R ** 2,
  }
}

/** Rotating disc with a central hole, radii R1 < R2 (Ryder §16.3). */
export function hollowDisc({ rho, omega, nu, R1, R2 }: { rho: number; omega: number; nu: number; R1: number; R2: number }) {
  const k = (rho * omega ** 2) / 8
  return {
    radial: (r: number) => k * (3 + nu) * (R1 ** 2 + R2 ** 2 - (R1 ** 2 * R2 ** 2) / r ** 2 - r ** 2),
    hoop: (r: number) => k * ((3 + nu) * (R1 ** 2 + R2 ** 2 + (R1 ** 2 * R2 ** 2) / r ** 2) - (1 + 3 * nu) * r ** 2),
    hoopMax: ((rho * omega ** 2) / 4) * ((1 - nu) * R1 ** 2 + (3 + nu) * R2 ** 2),
    radialMax: k * (3 + nu) * (R2 - R1) ** 2,
  }
}

/** Long rotating cylinder (Ryder §16.4): a disc with ν replaced by ν/(1 − ν). Maximum hoop stress. */
export function rotatingCylinderMax({ rho, omega, nu, R1 = 0, R2 }: { rho: number; omega: number; nu: number; R1?: number; R2: number }) {
  if (R1 === 0) return ((3 - 2 * nu) / (1 - nu)) * ((rho * omega ** 2 * R2 ** 2) / 8)
  return ((rho * omega ** 2) / (4 * (1 - nu))) * ((1 - 2 * nu) * R1 ** 2 + (3 - 2 * nu) * R2 ** 2)
}

/** Disc of uniform strength σ: thickness t(r) = t0·exp(−ρω²r²/2σ) (Ryder §16.5). */
export const uniformStrengthThickness = (t0: number, rho: number, omega: number, sigma: number, r: number) =>
  t0 * Math.exp((-rho * omega ** 2 * r ** 2) / (2 * sigma))
