/**
 * Checks the beam solver against closed-form results. Run: npm run check-beam
 */
import { solveBeam } from '../src/lib/beam'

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
if (failures) {
  console.error(`\n${failures} check(s) failed`)
  process.exitCode = 1
} else console.log('\nbeam solver OK')
