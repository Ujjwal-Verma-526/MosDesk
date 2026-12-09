/**
 * Checks the beam and cross-section solvers against closed-form results and Pytel's
 * printed answers. Run: npm run check-beam
 */
import { solveBeam, valueAt } from '../src/lib/beam'
import { analyse, stepsFor } from '../src/lib/beamSteps'
import { SFD_PROBLEMS } from '../src/content/sfdbmd'
import { torsionSteps, designResult, capacityResult } from '../src/lib/torsionSteps'
import { TORSION_PYQ, TORSION_PRACTICE } from '../src/content/torsion'
import { mohrSteps } from '../src/lib/mohrSteps'
import { MOHR_PYQ, MOHR_PRACTICE } from '../src/content/mohr'
import { DERIVATIONS } from '../src/content/derivations'
import { getPaper, partsOf } from '../src/content/papers'
import { sectionProps, shapes, shearStressAt } from '../src/lib/section'
import { solveShaft } from '../src/lib/shaft'
import { absMaxShear, equivalentStresses, hookeStrain, principal, transform } from '../src/lib/mohr'
import { hollowDisc, lame, shrinkFit, solidDisc, thickStrains, thinCylinder, uniformStrengthThickness } from '../src/lib/cylinder'
import { euler, helicalSpring, modeShape, rankine, semiEllipticLeaf, seriesStiffness, spiralSpring } from '../src/lib/column'

// Node global, declared here so the script needs no @types/node.
declare const process: { exitCode?: number }

let failures = 0
function near(name: string, got: number, want: number, tol = 1e-3) {
  const ok = Math.abs(got - want) <= tol * Math.max(1, Math.abs(want))
  if (!ok) failures++
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: got ${got.toPrecision(6)}, want ${want.toPrecision(6)}`)
}

// 1. simply supported, UDL w over L: R = wL/2, Mmax = wL²/8 at mid, ymax = -5wL⁴/384EI
{
  const w = 2, L = 6, EI = 1000
  const r = solveBeam({ length: L, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: L }], loads: [{ kind: 'udl', x1: 0, x2: L, w }], EI })
  near('SS UDL R_A', r.reactions[0].R, (w * L) / 2)
  near('SS UDL Mmax', r.maxM.M, (w * L * L) / 8)
  near('SS UDL Mmax at', r.maxM.x, L / 2)
  near('SS UDL ymax', r.maxDefl!.y, (-5 * w * L ** 4) / (384 * EI), 2e-3)
}
// 2. cantilever fixed at 0, tip load P: R = P, wall moment PL (ccw), M(0) = -PL, ytip = -PL³/3EI
{
  const P = 5, L = 3, EI = 2000
  const r = solveBeam({ length: L, supports: [{ kind: 'fixed', x: 0 }], loads: [{ kind: 'point', x: L, P }], EI })
  near('cantilever R', r.reactions[0].R, P)
  near('cantilever wall couple', r.reactions[0].M!, P * L)
  near('cantilever Mmin', r.minM.M, -P * L)
  near('cantilever tip y', r.maxDefl!.y, (-P * L ** 3) / (3 * EI), 2e-3)
}
// 3. Pytel/2025 Q3: SS 7 m, 14 kN at 2 m, 28 kN at 5 m -> R_A = 18, R_D = 24, M_B = 36, M_C = 48
{
  const r = solveBeam({ length: 7, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 7 }], loads: [{ kind: 'point', x: 2, P: 14 }, { kind: 'point', x: 5, P: 28 }] })
  near('2025 Q3 R_A', r.reactions[0].R, 18)
  near('2025 Q3 R_D', r.reactions[1].R, 24)
  near('2025 Q3 Mmax', r.maxM.M, 48)
  near('2025 Q3 Mmax at', r.maxM.x, 5)
}
// 4. SS beam L with a ccw couple M0 at mid: moments about A give R_B = -M0/L, so R_A = +M0/L
{
  const L = 4, M0 = 8
  const r = solveBeam({ length: L, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: L }], loads: [{ kind: 'moment', x: 2, M: M0 }] })
  near('couple R_A', r.reactions[0].R, M0 / L)
  near('couple R_B', r.reactions[1].R, -M0 / L)
  near('couple |M| peak', Math.max(Math.abs(r.maxM.M), Math.abs(r.minM.M)), M0 / 2)
}
// 5. cantilever fixed at 0 with UDL: wall moment wL²/2, ytip = -wL⁴/8EI
{
  const w = 3, L = 2, EI = 500
  const r = solveBeam({ length: L, supports: [{ kind: 'fixed', x: 0 }], loads: [{ kind: 'udl', x1: 0, x2: L, w }], EI })
  near('cantilever UDL wall couple', r.reactions[0].M!, (w * L * L) / 2)
  near('cantilever UDL tip y', r.maxDefl!.y, (-w * L ** 4) / (8 * EI), 2e-3)
}
// 6. SS beam, triangular load 0 -> w0 over L: R_A = w0L/6, R_B = w0L/3, Mmax = w0L²/(9√3)
{
  const w0 = 6, L = 3
  const r = solveBeam({ length: L, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: L }], loads: [{ kind: 'uvl', x1: 0, x2: L, w1: 0, w2: w0 }] })
  near('UVL R_A', r.reactions[0].R, (w0 * L) / 6)
  near('UVL R_B', r.reactions[1].R, (w0 * L) / 3)
  near('UVL Mmax', r.maxM.M, (w0 * L * L) / (9 * Math.sqrt(3)), 2e-3)
}
// 7. cantilever fixed at the RIGHT end (x = L), tip load at x = 0
{
  const P = 4, L = 2, EI = 100
  const r = solveBeam({ length: L, supports: [{ kind: 'fixed', x: L }], loads: [{ kind: 'point', x: 0, P }], EI })
  near('right-fixed R', r.reactions[0].R, P)
  near('right-fixed M at wall', r.minM.M, -P * L)
  near('right-fixed tip y', r.y![0], (-P * L ** 3) / (3 * EI), 2e-3)
}
// 8. overhang: supports at 0 and 4, load P at 6 -> R_B = 1.5P, R_A = -0.5P, M_B = -2P
{
  const P = 10
  const r = solveBeam({ length: 6, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 4 }], loads: [{ kind: 'point', x: 6, P }] })
  near('overhang R_A', r.reactions[0].R, -0.5 * P)
  near('overhang R_B', r.reactions[1].R, 1.5 * P)
  near('overhang M_B', r.minM.M, -2 * P)
}
// 9. Pytel SP 5.1: 3 m SS beam, 6 kN/m over the span, 15 kN at 2 m -> R 14/19 kN, M_B 9.28, M_D 16
{
  const r = solveBeam({ length: 3, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 3 }], loads: [{ kind: 'udl', x1: 0, x2: 3, w: 6 }, { kind: 'point', x: 2, P: 15 }] })
  near('SP5.1 R_A', r.reactions[0].R, 14)
  near('SP5.1 M_B', valueAt(r.xs, r.M, 0.8), 9.28)
  near('SP5.1 Mmax', r.maxM.M, 16)
}
// 10. sections: rectangle bh³/12; Pytel SP 5.2 T (ȳ 5.886 in, I 87.49 in⁴); SP 5.6 glue 833 kPa, NA 938 kPa
{
  near('rect I', sectionProps(shapes.rect(120, 200)).I, 80e6)
  const tee = sectionProps(shapes.tee(6, 0.8, 0.8, 8))
  near('SP5.2 ybar', tee.ybar, 5.886)
  near('SP5.2 I', tee.I, 87.49)
  const glued = shapes.rect(160, 240)
  near('SP5.6 tau glue (MPa)', shearStressAt(glued, 24e3, 160), 0.8333)
  near('SP5.6 tau NA (MPa)', shearStressAt(glued, 24e3, 120), 0.9375)
}
// 11. Pytel SP 3.1: C fixed, BC 3 ft, AB 5 ft, 2 in dia, G 12e6 psi; T_BC 500, T_AB 900 lb·ft
{
  const r = solveShaft({
    segments: [{ length: 36, d: 2, G: 12e6 }, { length: 60, d: 2, G: 12e6 }],
    torques: [{ x: 36, T: -400 * 12 }, { x: 96, T: 900 * 12 }],
    fixed: 'left',
  })
  near('SP3.1 T_BC', r.segments[0].T, 6000)
  near('SP3.1 tau_AB (psi)', r.segments[1].tauMax, 6875.5, 2e-3)
  near('SP3.1 phi_A (rad)', r.stations[2].phi, 0.04584, 2e-3)
}
// 12. Pytel SP 3.2: both ends fixed, Al 6 ft 3 in G 4e6 + steel 3 ft 2 in G 12e6, 10 kip·in at the joint
{
  const r = solveShaft({
    segments: [{ length: 72, d: 3, G: 4e6 }, { length: 36, d: 2, G: 12e6 }],
    torques: [{ x: 72, T: 10e3 }],
    fixed: 'both',
  })
  near('SP3.2 |T_al|', Math.abs(r.segments[0].T), 4576, 2e-3)
  near('SP3.2 |tau_al|', Math.abs(r.segments[0].tauMax), 863, 2e-3)
  near('SP3.2 |tau_st|', Math.abs(r.segments[1].tauMax), 3450, 2e-3)
  near('SP3.2 twist closes', Math.abs(r.stations[2].phi), 0)
}
// ---- plane stress (Pytel §8.5–8.7) and failure theories (Pytel §12.4, Khurmi Ch. 31) ----
{
  const t = transform({ sx: 30, sy: 60, txy: 40 }, 30) // SP 8.4
  near('SP8.4 sx prime', t.sx, 72.1, 2e-3)
  near('SP8.4 sy prime', t.sy, 17.9, 3e-3)
  near('SP8.4 txy prime', t.txy, 33.0, 2e-3)
  const p5 = principal({ sx: 8000, sy: 4000, txy: 3000 }) // SP 8.5
  near('SP8.5 s1', p5.s1, 9606, 1e-3)
  near('SP8.5 s2', p5.s2, 2394, 1e-3)
  near('SP8.5 theta1', p5.theta1, 28.15, 1e-3)
  const p6 = principal({ sx: 40, sy: -100, txy: -50 }) // SP 8.6
  near('SP8.6 tau_max', p6.R, 86.0, 1e-3)
  near('SP8.6 tau at 27.23 deg', transform({ sx: 40, sy: -100, txy: -50 }, 27.23).txy, -86.0, 1e-3)
  const p7 = principal({ sx: 40, sy: 20, txy: 16 }) // SP 8.7
  near('SP8.7 s1', p7.s1, 48.87, 1e-3)
  near('SP8.7 s2', p7.s2, 11.13, 2e-3)
  near('SP8.7 theta1', p7.theta1, 29.0, 2e-3)
  const t7 = transform({ sx: 40, sy: 20, txy: 16 }, 50)
  near('SP8.7 sx prime', t7.sx, 44.0, 2e-3)
  near('SP8.7 sy prime', t7.sy, 15.98, 2e-3)
  near('SP8.7 txy prime', t7.txy, -12.63, 2e-3)
  near('SP8.8 tau_abs', absMaxShear(50, 20), 25)
  // SP 12.7: 3 in bar, M = 2.21 kip·ft, sigma_yp = 40 ksi -> T = 102.67 (Tresca), 118.5 kip·in (von Mises)
  const sig = (32 * 2.21 * 12) / (Math.PI * 27)
  const tauOf = (T: number) => (16 * T) / (Math.PI * 27)
  const pr = (T: number) => principal({ sx: sig, sy: 0, txy: tauOf(T) })
  const solve = (f: (T: number) => number) => {
    let a = 0
    let b = 1000
    for (let i = 0; i < 80; i++) {
      const m = (a + b) / 2
      if (f(m) > 40) b = m
      else a = m
    }
    return a
  }
  near('SP12.7 Tresca T', solve((T) => { const q = pr(T); return equivalentStresses([q.s1, q.s2, 0], 0.3).tresca }), 102.67, 2e-3)
  near('SP12.7 von Mises T', solve((T) => { const q = pr(T); return equivalentStresses([q.s1, q.s2, 0], 0.3).vonMises }), 118.5, 2e-3)
  // Khurmi Ex 31.5: 175, 125, -50 MPa, nu 0.24 -> equivalent 157
  near('Khurmi 31.5 St Venant', equivalentStresses([175, 125, -50], 0.24).stVenant, 157)
  // SP 8.13 inverse: principal strains 924.3, 75.7 με -> 208, 77.6 MPa (E 200 GPa, nu 0.3)
  const st = hookeStrain({ sx: 208.0e6, sy: 77.6e6, sz: 0, txy: 0, tyz: 0, tzx: 0 }, 200e9, 0.3)
  near('SP8.13 e1', st.ex * 1e6, 924.3, 2e-3)
  near('SP8.13 e2', st.ey * 1e6, 75.7, 1e-2)
}
{
  // Unit 5: columns and springs (N, mm, MPa)
  near('Khurmi 25.1 Euler fixed-free', euler(200e3, (Math.PI * 40 ** 4) / 64, 10e3), 2480, 2e-3)
  const Ih = (Math.PI * (38 ** 4 - 33 ** 4)) / 64
  const Ah = (Math.PI * (38 ** 2 - 33 ** 2)) / 4
  near('Khurmi 25.6 Euler', euler(205e3, Ih, 2300), 16880, 2e-3)
  near('Khurmi 25.6 Rankine', rankine(335, Ah, 1 / 7500, 2300 / Math.sqrt(Ih / Ah)), 17160, 5e-3)
  near('Ryder Ex 7 Rankine (d = 191.2 mm)', rankine(80, (Math.PI / 4) * (250 ** 2 - 191.157 ** 2), 1 / 6400, 5000 / Math.sqrt((250 ** 2 + 191.157 ** 2) / 16)), 1e6, 1e-4)
  const hs = helicalSpring({ W: 100, D: 50, d: 5, n: 12, G: 80e3 })
  near('Khurmi 22.6 deflection', hs.deflection, 24)
  near('Khurmi 22.6 tau', hs.tauMax, 101.9, 2e-3)
  near('notes Q1 helical deflection', helicalSpring({ W: 500, D: 100, d: 10, n: 10, G: 80e3 }).deflection, 50)
  near('Khurmi 22.1 leaf deflection (n = 6)', semiEllipticLeaf({ W: 2000, l: 1000, n: 6, b: 50, t: 10, E: 200e3 }).deflection, 12.5)
  near('Khurmi 22.1 leaf stress (n = 6)', semiEllipticLeaf({ W: 2000, l: 1000, n: 6, b: 50, t: 10, E: 200e3 }).stress, 100)
  const sp = spiralSpring({ T: 25, l: 2500, b: 6, t: 0.25, E: 208e3 })
  near('Ryder Ex 9 spiral stress', sp.stress, 800)
  near('Ryder Ex 9 spiral turns', sp.turns, 7.6, 1e-2)
  near('series 10 & 15 N/mm', seriesStiffness(10, 15), 6)
  near('mode fixed-pinned v(0)', modeShape('fixed-pinned', 0) + 1, 1, 1e-9)
  near('mode fixed-pinned v(1)', modeShape('fixed-pinned', 1) + 1, 1, 1e-9)
}
{
  // Unit 6: cylinders and discs (N, mm, MPa; discs in SI)
  const k241 = lame(200, 300, 8)
  near('Khurmi 24.1 hoop inner', k241.hoop(200), 20.8)
  near('Khurmi 24.1 hoop outer', k241.hoop(300), 12.8)
  near('notes thick pipe hoop inner', lame(200, 300, 12).hoop(200), 31.2)
  near('notes thick pipe a', lame(200, 300, 12).a, 9.6)
  near('Khurmi 24.1 inner pressure', k241.pressure(200), 8)
  near('Khurmi 24.4 shrink difference', shrinkFit({ ri: 75, rj: 125, ro: 150, pj: 28, E: 200e3 }).difference, 0.1342, 2e-3)
  near('Pytel SP8.1 hoop (psi)', thinCylinder({ p: 125, d: 48, t: 0.25 }).hoop, 12000)
  const L18 = lame(750, 1000, 5)
  near('2018 Q4b hoop strain at ri', thickStrains(L18, 750, 200e3, 0.3).hoop * 1e6, 87.14, 2e-3)
  const rho = 7700
  const w = (10000 * 2 * Math.PI) / 60
  near('Ryder 16 Ex 1 hoop max', hollowDisc({ rho, omega: w, nu: 0.3, R1: 0.025, R2: 0.125 }).hoopMax / 1e6, 110, 5e-3)
  near('Ryder 16 Ex 1 hoop at R1 = hoopMax', hollowDisc({ rho, omega: w, nu: 0.3, R1: 0.025, R2: 0.125 }).hoop(0.025) / 1e6, hollowDisc({ rho, omega: w, nu: 0.3, R1: 0.025, R2: 0.125 }).hoopMax / 1e6)
  near('solid disc: radial = hoop at centre', solidDisc({ rho, omega: w, nu: 0.3, R: 0.125 }).radial(0), solidDisc({ rho, omega: w, nu: 0.3, R: 0.125 }).hoop(0))
  near('Ryder 16 Ex 2 thickness at shaft', 9.5 / uniformStrengthThickness(1, rho, w, 200e6, 0.3) * uniformStrengthThickness(1, rho, w, 200e6, 0.025), 63, 1e-2)
}
/* SFD / BMD section: the written-out equations of every segment must reproduce the numerical solver */
for (const p of SFD_PROBLEMS) {
  if (p.customOnly) continue
  const prob = { spec: p.spec, units: p.units, names: p.names }
  const r = solveBeam(p.spec)
  const a = analyse(prob)
  let worst = 0
  for (const seg of a.segs) {
    // compare at the solver's own grid points inside the segment (its interpolation smooths across a jump)
    r.xs.forEach((x, k) => {
      if (x <= seg.a + 1e-6 || x >= seg.b - 1e-6) return
      const v = seg.v[0] + seg.v[1] * x
      const m = seg.m[0] + seg.m[1] * x + seg.m[2] * x * x
      worst = Math.max(worst, Math.abs(v - r.V[k]) / Math.max(1, Math.abs(r.V[k])), Math.abs(m - r.M[k]) / Math.max(1, Math.abs(r.M[k])))
    })
  }
  near(`SFD problem ${p.id}: segment equations vs solver (worst gap)`, worst, 0, 2e-3)
  near(`SFD problem ${p.id}: max sagging M`, a.sag.M, Math.max(0, r.maxM.M), 2e-3)
  near(`SFD problem ${p.id}: min M`, a.hog.M, Math.min(0, r.minM.M), 2e-3)
  if (stepsFor(prob).length < 8) failures++
}
/* Torsion section: printed answers of the past-year questions, and every problem generates its steps */
{
  const byId = (id: string) => [...TORSION_PYQ, ...TORSION_PRACTICE].find((p) => p.id === id)!.data
  const q1 = byId('t-2025-q1')
  if (q1.kind === 'design') near('torsion Dec 2025 Q1 d (mm)', designResult(q1).dReq * 1000, 58.7, 2e-3)
  const q2 = byId('t-2025-q2')
  if (q2.kind === 'capacity') near('torsion Dec 2025 Q2 Tmax (N·m)', capacityResult(q2).Tmax, 3360, 2e-3)
  const q18 = byId('t-2018-q1a')
  if (q18.kind === 'analysis') {
    const r = solveShaft(q18.spec)
    near('torsion Nov 2018 Q1a tau BC (MPa)', Math.abs(r.segments[0].tauMax) / 1e6, 47.16, 2e-3)
    near('torsion Nov 2018 Q1a tau AB (MPa)', Math.abs(r.segments[1].tauMax) / 1e6, 84.88, 2e-3)
  }
  const q23 = byId('t-2023-q8')
  if (q23.kind === 'analysis') near('torsion Nov 2023 Q8 phi_A (deg)', (solveShaft(q23.spec).stations.at(-1)!.phi * 180) / Math.PI, 2.1245, 2e-3)
  for (const p of [...TORSION_PYQ, ...TORSION_PRACTICE]) {
    if (p.customOnly) continue
    const st = torsionSteps(p.data)
    if (st.length < 4 || st.some((s) => /NaN|undefined|Infinity/.test(s.body))) {
      failures++
      console.log(`FAIL torsion steps for ${p.id}`)
    }
  }
}
/* Mohr section: printed paper answers, and every problem generates its steps */
{
  const st22 = mohrSteps(MOHR_PYQ.find((p) => p.id === 'm-2022-q4b')!.data)
  const ab = st22.find((s) => s.title.startsWith('Stresses on plane AB'))!.body
  if (!/111\.7/.test(ab) || !/-7\.651/.test(ab)) { failures++; console.log('FAIL mohr Nov 2022 Q4b: plane AB should be 111.7, -7.65') } else console.log('ok   mohr Nov 2022 Q4b plane AB 111.7 / -7.65')
  for (const p of [...MOHR_PYQ, ...MOHR_PRACTICE]) {
    const st = mohrSteps(p.data)
    if (st.length < 7 || st.some((s) => /NaN|undefined|Infinity|—/.test(s.body)) || st.some((s) => !s.figure && !/Centre|Principal stresses/.test(s.title))) {
      failures++
      console.log(`FAIL mohr steps for ${p.id}`)
    }
  }
}
for (const d of DERIVATIONS)
  for (const a of d.asked) {
    const paper = getPaper(a.paperId)
    const part = paper ? partsOf(paper).find((x) => x.id === a.partId) : undefined
    if (!part || !/deriv/i.test(part.prompt)) {
      failures++
      console.error(`derivations: ${a.paperId}/${a.partId} missing or not a derivation`)
    }
  }

if (failures) {
  console.error(`\n${failures} check(s) failed`)
  process.exitCode = 1
} else console.log('\nbeam, section, shaft, stress-transformation and column/spring and cylinder/disc solvers OK')
