/**
 * Torsion of circular shafts, step by step: every past-year torsion question and practice problems
 * of the same kinds. The steps are written by src/lib/torsionSteps.ts from the data below, so every
 * number comes from the formulas; `npm run check-beam` checks them against the shaft solver.
 */
import type { TorsionProblemData } from '../lib/torsionSteps'

export interface TorsionProblem {
  id: string
  title: string
  source: string
  statement: string
  data: TorsionProblemData
  skill?: string
  difficulty?: 1 | 2 | 3
  paperId?: string
  partId?: string
  after?: string
  /** a past-year question that is not a plain shaft problem: its own paper answer is shown */
  customOnly?: boolean
}

const md = String.raw
const GPa = 1e9
const MPa = 1e6

export const TORSION_PYQ: TorsionProblem[] = [
  {
    id: 't-2025-q1',
    title: 'Dec 2025 Q1: size a solid shaft from power, stress and twist',
    source: 'Dec 2025 end-semester, Q1 (4 marks). Pytel Problem 3.20.',
    paperId: 'dec-2025',
    partId: 'd25-1',
    statement: md`A solid steel shaft in a rolling mill transmits 20 kW of power at 2 Hz. Determine the smallest safe diameter of the shaft if the shear stress is not to exceed 40 MPa and the angle of twist is limited to 6° in a length of 3 m. Use G = 83 GPa.`,
    data: { kind: 'design', power: { kW: 20, rpm: 120 }, tauAllow: 40 * MPa, thetaDeg: 6, thetaLength: 3, G: 83 * GPa },
    after: md`**Note on rounding.** The exact answer is 58.7 mm; in an exam write $d=58.7$ mm and, if asked for a practical size, round **up** (59 mm or the next standard size). Never round down: the stress would exceed the limit.`,
  },
  {
    id: 't-2025-q2',
    title: 'Dec 2025 Q2: maximum torque on a hollow shaft',
    source: 'Dec 2025 end-semester, Q2 (4 marks). Pytel Problem 3.19.',
    paperId: 'dec-2025',
    partId: 'd25-2',
    statement: md`Determine the maximum torque that can be applied to a hollow circular steel shaft of 100 mm outer diameter and 80 mm inner diameter. The shear stress is limited to 70 MPa, and the angle of twist must not exceed 0.4° in a length of 1.0 m. Use G = 83 GPa.`,
    data: { kind: 'capacity', d: 0.1, di: 0.08, tauAllow: 70 * MPa, thetaDeg: 0.4, thetaLength: 1, G: 83 * GPa },
  },
  {
    id: 't-2018-q1a',
    title: 'Nov 2018 Q1(a): stepped torques on a cantilevered shaft',
    source: 'Nov 2018 end-semester, Q1(a) (4 marks). Pytel Sample Problem 3.1 in SI.',
    paperId: 'nov-2018',
    partId: 'n18-1a',
    statement: md`A 60 mm diameter solid steel cylinder is built into the support at C and carries the torques $T_B=1600$ N·m at B and $T_A=3600$ N·m at the free end A, in opposite senses. CB = 1.5 m, BA = 2.5 m. Find the maximum shear stresses in segments AB and BC and the angle of rotation of end A. G = 80 GPa.`,
    data: {
      kind: 'analysis',
      spec: { segments: [{ length: 1.5, d: 0.06, G: 80 * GPa }, { length: 2.5, d: 0.06, G: 80 * GPa }], torques: [{ x: 1.5, T: -1600 }, { x: 4, T: 3600 }], fixed: 'left' },
      names: [{ x: 0, name: 'C' }, { x: 1.5, name: 'B' }, { x: 4, name: 'A' }],
    },
  },
  {
    id: 't-2019-q3b',
    title: 'Nov 2019 Q3(b): hollow shaft, stress and twist',
    source: 'Nov 2019 end-semester, Q3(b) (4 marks).',
    paperId: 'nov-2019',
    partId: 'n19-3b',
    statement: md`A hollow shaft with inside diameter equal to half the outside diameter carries a torque of 35 kN·m. The outside diameter is 10 cm. Find the maximum shear stress, and the twist over a length of 1 m. G = 70 GPa.`,
    data: {
      kind: 'analysis',
      spec: { segments: [{ length: 1, d: 0.1, di: 0.05, G: 70 * GPa }], torques: [{ x: 1, T: 35000 }], fixed: 'left' },
      names: [{ x: 0, name: 'A' }, { x: 1, name: 'B' }],
    },
    after: md`The question gives only a torque, so the shaft is modelled as held at one end (A) with the torque at the other (B): the twist of B relative to A is the "twist in the shaft".`,
  },
  {
    id: 't-2024-q4a',
    title: 'Nov 2024 Q4(a): solid rod, stress, twist per length and principal stresses',
    source: 'Nov 2024 end-semester, Q4(a) (4 marks). G is not given: 80 GPa (steel) is assumed, as in the paper answer.',
    paperId: 'nov-2024',
    partId: 'n24-4a',
    statement: md`Find the maximum shear stress and the twist per unit length for a torque of 10 kN·m on a solid circular rod of radius 10 cm. Find the corresponding principal stresses and principal planes. (G assumed 80 GPa; the twist below is over 1 m, i.e. per metre.)`,
    data: {
      kind: 'analysis',
      spec: { segments: [{ length: 1, d: 0.2, G: 80 * GPa }], torques: [{ x: 1, T: 10000 }], fixed: 'left' },
      names: [{ x: 0, name: 'A' }, { x: 1, name: 'B' }],
    },
    after: md`**Principal stresses.** The surface is in **pure shear**: $\sigma_x=\sigma_y=0$, $\tau_{xy}=\tau_{max}$. Mohr's circle is centred at the origin with radius $\tau_{max}$, so $\sigma_1=+\tau_{max}$ and $\sigma_2=-\tau_{max}$, on planes at **45°** to the shaft axis (a brittle shaft breaks along a 45° helix for this reason). The Mohr's circle section works this case out in full.`,
  },
  {
    id: 't-2022-q3b',
    title: 'Nov 2022 Q3(b): torque from a strain gauge reading',
    source: 'Nov 2022 end-semester, Q3(b) (4 marks). A strain gauge at 45° reads the principal strain of pure shear.',
    paperId: 'nov-2022',
    partId: 'n22-3b',
    statement: md`A 20 mm round shaft 500 mm long is built in at one end and carries a torque $T$ at the free end. A gauge on the surface at 45° to the axis reads $4\times10^{-3}$. Find the angle of twist. E = 180 GPa, G = 70 GPa.`,
    data: { kind: 'capacity', d: 0.02, tauAllow: 1, G: 70 * GPa },
    customOnly: true,
  },
  {
    id: 't-2023-q8',
    title: 'Nov 2023 Q8: stepped shaft with a drilled hole',
    paperId: 'nov-2023',
    partId: 'n23-8',
    source: 'Nov 2023 end-semester, Q8 (4 marks). Beer & Johnston Problem 3.41. Read from the figure: both torques act in the same sense.',
    statement: md`The horizontal shaft AD is attached to a fixed base at D and carries the torques shown: 250 N·m at the free end A and 2000 N·m at B. AB is 30 mm diameter, 0.4 m long; BC is 60 mm, 0.2 m; CD is 60 mm with a 44 mm hole drilled through it, 0.5 m. G = 77 GPa. Find the angle of twist at end A.`,
    data: {
      kind: 'analysis',
      spec: {
        segments: [
          { length: 0.5, d: 0.06, di: 0.044, G: 77 * GPa },
          { length: 0.2, d: 0.06, G: 77 * GPa },
          { length: 0.4, d: 0.03, G: 77 * GPa },
        ],
        torques: [{ x: 0.7, T: 2000 }, { x: 1.1, T: 250 }],
        fixed: 'left',
      },
      names: [{ x: 0, name: 'D' }, { x: 0.5, name: 'C' }, { x: 0.7, name: 'B' }, { x: 1.1, name: 'A' }],
    },
    after: md`**If the two torques were in opposite senses**, BC and CD would carry $2000-250=1750$ N·m in the other direction and the twists would nearly cancel: A would rotate only about 0.011°. The arrows in the scan read as the same sense, which gives the 2.12° above.`,
  },
]

export const TORSION_PRACTICE: TorsionProblem[] = [
  {
    id: 'tp-1',
    title: 'Solid shaft: stress and twist',
    source: 'Practice problem (generated).',
    skill: 'The basic analysis: J, τ = Tr/J, θ = TL/GJ.',
    difficulty: 1,
    statement: md`A solid steel shaft 50 mm in diameter and 1.5 m long is fixed at one end and carries a torque of 1.2 kN·m at the other. Find the maximum shear stress and the angle of twist. G = 80 GPa.`,
    data: {
      kind: 'analysis',
      spec: { segments: [{ length: 1.5, d: 0.05, G: 80 * GPa }], torques: [{ x: 1.5, T: 1200 }], fixed: 'left' },
      names: [{ x: 0, name: 'A' }, { x: 1.5, name: 'B' }],
    },
  },
  {
    id: 'tp-2',
    title: 'Hollow shaft: stress at the surface and at the bore',
    source: 'Practice problem (generated).',
    skill: 'Hollow J and the stress at both radii.',
    difficulty: 1,
    statement: md`A hollow shaft, 80 mm outside and 60 mm inside diameter, 2 m long, carries 4 kN·m. Find the shear stress at the outer and inner surfaces and the angle of twist. G = 80 GPa.`,
    data: {
      kind: 'analysis',
      spec: { segments: [{ length: 2, d: 0.08, di: 0.06, G: 80 * GPa }], torques: [{ x: 2, T: 4000 }], fixed: 'left' },
      names: [{ x: 0, name: 'A' }, { x: 2, name: 'B' }],
    },
  },
  {
    id: 'tp-3',
    title: 'Design a solid shaft from power (strength and stiffness)',
    source: 'Practice problem (generated), in the style of Dec 2025 Q1.',
    skill: 'Power → torque; size for τ and for θ; the larger governs.',
    difficulty: 2,
    statement: md`A solid shaft transmits 100 kW at 300 rpm. The shear stress must not exceed 60 MPa and the twist must not exceed 1° in a length of 1 m. G = 80 GPa. Find the diameter.`,
    data: { kind: 'design', power: { kW: 100, rpm: 300 }, tauAllow: 60 * MPa, thetaDeg: 1, thetaLength: 1, G: 80 * GPa },
  },
  {
    id: 'tp-4',
    title: 'Hollow shaft design and the weight saving over a solid shaft',
    source: 'Practice problem (generated).',
    skill: 'Hollow sizing with k = di/do; area (weight) comparison.',
    difficulty: 2,
    statement: md`A hollow shaft with inside diameter 0.6 times the outside diameter transmits 200 kW at 400 rpm with an allowable shear stress of 70 MPa. Find the diameters. Compare its weight with a solid shaft of the same material for the same duty.`,
    data: { kind: 'design', power: { kW: 200, rpm: 400 }, tauAllow: 70 * MPa, G: 80 * GPa, k: 0.6, compareSolid: true },
  },
  {
    id: 'tp-5',
    title: 'Safe torque on a hollow shaft',
    source: 'Practice problem (generated), in the style of Dec 2025 Q2.',
    skill: 'Torque allowed by stress, torque allowed by twist; the smaller governs.',
    difficulty: 1,
    statement: md`A hollow shaft has 60 mm outer and 40 mm inner diameter. The shear stress is limited to 80 MPa and the twist to 2° in 2 m. G = 80 GPa. Find the largest torque it can carry.`,
    data: { kind: 'capacity', d: 0.06, di: 0.04, tauAllow: 80 * MPa, thetaDeg: 2, thetaLength: 2, G: 80 * GPa },
  },
  {
    id: 'tp-6',
    title: 'Stepped shaft with two opposite torques',
    source: 'Practice problem (generated), in the style of Nov 2018 Q1(a).',
    skill: 'Internal torque per segment from a free body; adding signed twists.',
    difficulty: 2,
    statement: md`A stepped steel shaft is fixed at A. AB is 60 mm diameter and 1 m long; BC is 40 mm and 0.8 m long. A torque of 2 kN·m acts at B and a torque of 0.8 kN·m in the opposite sense at the free end C. Find the maximum shear stress in each segment and the rotation of C. G = 80 GPa.`,
    data: {
      kind: 'analysis',
      spec: { segments: [{ length: 1, d: 0.06, G: 80 * GPa }, { length: 0.8, d: 0.04, G: 80 * GPa }], torques: [{ x: 1, T: 2000 }, { x: 1.8, T: -800 }], fixed: 'left' },
      names: [{ x: 0, name: 'A' }, { x: 1, name: 'B' }, { x: 1.8, name: 'C' }],
    },
  },
  {
    id: 'tp-7',
    title: 'Shaft fixed at both ends (statically indeterminate)',
    source: 'Practice problem (generated).',
    skill: 'Compatibility: total twist zero gives the wall torques.',
    difficulty: 3,
    statement: md`A solid 50 mm steel shaft AC is built in at both ends. A torque of 1.5 kN·m is applied at B, 0.6 m from A; BC is 0.9 m. Find the wall torques, the maximum shear stress and the rotation of B. G = 80 GPa.`,
    data: {
      kind: 'analysis',
      spec: { segments: [{ length: 0.6, d: 0.05, G: 80 * GPa }, { length: 0.9, d: 0.05, G: 80 * GPa }], torques: [{ x: 0.6, T: 1500 }], fixed: 'both' },
      names: [{ x: 0, name: 'A' }, { x: 0.6, name: 'B' }, { x: 1.5, name: 'C' }],
    },
  },
  {
    id: 'tp-8',
    title: 'Compound shaft: solid and hollow parts in series',
    source: 'Practice problem (generated).',
    skill: 'Same torque, different J: compare the stresses and add the twists.',
    difficulty: 2,
    statement: md`A shaft fixed at A consists of a solid part AB, 50 mm diameter and 1 m long, joined to a hollow part BC, 70 mm outside and 50 mm inside diameter, 1.2 m long. A torque of 1.8 kN·m acts at the free end C. Find the maximum shear stress in each part and the rotation of C. G = 80 GPa.`,
    data: {
      kind: 'analysis',
      spec: { segments: [{ length: 1, d: 0.05, G: 80 * GPa }, { length: 1.2, d: 0.07, di: 0.05, G: 80 * GPa }], torques: [{ x: 2.2, T: 1800 }], fixed: 'left' },
      names: [{ x: 0, name: 'A' }, { x: 1, name: 'B' }, { x: 2.2, name: 'C' }],
    },
  },
  {
    id: 'tp-9',
    title: 'Gear shaft driven in the middle, from powers',
    source: 'Practice problem (generated).',
    skill: 'Torques from powers; a shaft in bearings with balanced torques; twist between gears.',
    difficulty: 3,
    statement: md`A 60 mm solid shaft turns at 200 rpm in bearings. A motor puts 60 kW into gear B; gear A (1 m to the left of B) takes off 20 kW and gear C (1.5 m to the right of B) takes off 40 kW. Find the maximum shear stress and the angle of twist between A and C. G = 80 GPa.`,
    data: {
      kind: 'analysis',
      spec: {
        segments: [{ length: 1, d: 0.06, G: 80 * GPa }, { length: 1.5, d: 0.06, G: 80 * GPa }],
        torques: [
          { x: 0, T: -(20e3 / ((2 * Math.PI * 200) / 60)) },
          { x: 1, T: 60e3 / ((2 * Math.PI * 200) / 60) },
          { x: 2.5, T: -(40e3 / ((2 * Math.PI * 200) / 60)) },
        ],
        fixed: 'none',
      },
      names: [{ x: 0, name: 'A' }, { x: 1, name: 'B' }, { x: 2.5, name: 'C' }],
      power: { rpm: 200, items: [{ x: 0, P: -20 }, { x: 1, P: 60 }, { x: 2.5, P: -40 }] },
    },
  },
]
