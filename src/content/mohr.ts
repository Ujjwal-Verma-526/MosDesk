/**
 * Mohr's circle, step by step: every past-year plane-stress question and practice problems.
 * The steps are written by src/lib/mohrSteps.ts from the data below (numbers from src/lib/mohr.ts).
 */
import type { MohrProblemData } from '../lib/mohrSteps'

export interface MohrProblem {
  id: string
  title: string
  source: string
  statement: string
  data: MohrProblemData
  skill?: string
  difficulty?: 1 | 2 | 3
  paperId?: string
  partId?: string
  after?: string
}

const md = String.raw

export const MOHR_PYQ: MohrProblem[] = [
  {
    id: 'm-2018-q4a',
    title: 'Nov 2018 Q4(a): stresses on x′y′ axes, principal stresses, maximum shear',
    source: 'Nov 2018 end-semester, Q4(a). Pytel Sample Problem 8.4.',
    paperId: 'nov-2018',
    partId: 'n18-4a',
    statement: md`The state of plane stress at a point with respect to the xy-axes is $\sigma_x=30$ MPa, $\sigma_y=60$ MPa, $\tau_{xy}=40$ MPa. Determine the equivalent state of stress with respect to the x′y′ axes, where x′ is at 30° counterclockwise from x. Show the results on a sketch of an element aligned with x′ and y′. Determine the principal stresses and the maximum shear stress.`,
    data: { s: { sx: 30, sy: 60, txy: 40 }, unit: 'MPa', theta: 30, planeName: 'the x′ face' },
  },
  {
    id: 'm-2019-q3a',
    title: 'Nov 2019 Q3(a): principal stresses and the plane at 30°',
    source: 'Nov 2019 end-semester, Q3(a).',
    paperId: 'nov-2019',
    partId: 'n19-3a',
    statement: md`A plane element is subjected to $\sigma_{xx}=50$ MPa, $\sigma_{yy}=100$ MPa, $\sigma_{xy}=25$ MPa. Find the principal stresses and the maximum shear stress in the element. Find the normal and shear stress on the plane whose normal is at 30° to the x-axis.`,
    data: { s: { sx: 50, sy: 100, txy: 25 }, unit: 'MPa', theta: 30, planeName: 'the plane at 30°' },
  },
  {
    id: 'm-2022-q4b',
    title: 'Nov 2022 Q4(b): stress components on plane AB',
    source: 'Nov 2022 end-semester, Q4(b). Gere Problem 6.2-2. Figure as read: x normal to the 100 MPa face, AB normal at 30° counterclockwise.',
    paperId: 'nov-2022',
    partId: 'n22-4b',
    statement: md`The state of stress at a point is $\sigma_x=100$ MPa, $\sigma_y=50$ MPa, $\tau_{xy}=28$ MPa. Determine the stress components on the plane AB, whose normal is at 30° to the x-axis.`,
    data: { s: { sx: 100, sy: 50, txy: 28 }, unit: 'MPa', theta: 30, planeName: 'plane AB' },
  },
  {
    id: 'm-2024-q3b',
    title: 'Nov 2024 Q3(b): principal stresses and their planes',
    source: 'Nov 2024 end-semester, Q3(b).',
    paperId: 'nov-2024',
    partId: 'n24-3b',
    statement: md`A plane element is subjected to $\sigma_{xx}=5$ MPa, $\sigma_{yy}=10$ MPa, $\sigma_{xy}=5$ MPa. Find the principal stresses and the maximum shear stress in the element and show the planes on which they act.`,
    data: { s: { sx: 5, sy: 10, txy: 5 }, unit: 'MPa' },
  },
  {
    id: 'm-2024-q4a',
    title: 'Nov 2024 Q4(a): principal stresses of a shaft in torsion (pure shear)',
    source: 'Nov 2024 end-semester, Q4(a), second half. τ = 16T/πd³ = 6.366 MPa for T = 10 kN·m, r = 10 cm (the torsion section works out the first half).',
    paperId: 'nov-2024',
    partId: 'n24-4a',
    statement: md`A torque of 10 kN·m acts on a solid rod of radius 10 cm, so the surface is in pure shear with $\tau=6.366$ MPa. Find the principal stresses and principal planes.`,
    data: { s: { sx: 0, sy: 0, txy: 6.366 }, unit: 'MPa' },
    after: md`**Why a chalk stick (brittle) twists off along a 45° helix:** the largest tension, $\sigma_1=\tau$, acts at 45° to the axis, and brittle materials fail in tension. A ductile shaft fails across a plane normal to the axis, where the shear is largest.`,
  },
]

export const MOHR_PRACTICE: MohrProblem[] = [
  {
    id: 'mp-1',
    title: 'Two tensile stresses with shear',
    source: 'Practice problem (generated).',
    skill: 'The full routine: C, R, σ1, σ2, θp, τmax.',
    difficulty: 1,
    statement: md`$\sigma_x=80$ MPa, $\sigma_y=20$ MPa, $\tau_{xy}=40$ MPa. Find the principal stresses, their planes and the maximum shear stress.`,
    data: { s: { sx: 80, sy: 20, txy: 40 }, unit: 'MPa' },
  },
  {
    id: 'mp-2',
    title: 'Tension and compression, negative shear',
    source: 'Practice problem (generated).',
    skill: 'Signs: a compressive σ and a negative τ; the plane at −30°.',
    difficulty: 2,
    statement: md`$\sigma_x=60$ MPa, $\sigma_y=-40$ MPa, $\tau_{xy}=-30$ MPa. Find the principal stresses and planes, the maximum shear, and the stresses on the plane whose normal is at 30° clockwise from x.`,
    data: { s: { sx: 60, sy: -40, txy: -30 }, unit: 'MPa', theta: -30, planeName: 'the plane at −30°' },
  },
  {
    id: 'mp-3',
    title: 'Both normal stresses compressive',
    source: 'Practice problem (generated).',
    skill: 'A circle entirely left of the origin; absolute maximum shear.',
    difficulty: 2,
    statement: md`$\sigma_x=-50$ MPa, $\sigma_y=-90$ MPa, $\tau_{xy}=20$ MPa. Find the principal stresses, the maximum in-plane shear and the absolute maximum shear stress.`,
    data: { s: { sx: -50, sy: -90, txy: 20 }, unit: 'MPa' },
  },
  {
    id: 'mp-4',
    title: 'Uniaxial tension: stress on an inclined plane',
    source: 'Practice problem (generated).',
    skill: 'The simplest circle: τ = 0, and the 45° plane carries τmax = σ/2.',
    difficulty: 1,
    statement: md`A bar carries a uniaxial tensile stress of 100 MPa. Find the normal and shear stresses on a plane whose normal is at 40° to the bar's axis, and the maximum shear stress.`,
    data: { s: { sx: 100, sy: 0, txy: 0 }, unit: 'MPa', theta: 40, planeName: 'the plane at 40°' },
  },
  {
    id: 'mp-5',
    title: 'Biaxial tension, same sign: absolute maximum shear',
    source: 'Practice problem (generated), like a thin cylinder wall.',
    skill: 'σ1 and σ2 both tensile: τabs = σ1/2, not (σ1 − σ2)/2.',
    difficulty: 2,
    statement: md`The wall of a thin cylinder carries a hoop stress of 120 MPa and a longitudinal stress of 60 MPa (no shear). Find the maximum in-plane shear and the absolute maximum shear stress, and the stresses on a plane at 30° to the axis.`,
    data: { s: { sx: 60, sy: 120, txy: 0 }, unit: 'MPa', theta: 30, planeName: 'the plane at 30°' },
  },
  {
    id: 'mp-6',
    title: 'Shaft under bending and torsion',
    source: 'Practice problem (generated), in the style of combined loading.',
    skill: 'σx from bending, τ from torsion, σy = 0.',
    difficulty: 2,
    statement: md`At the top of a shaft, bending gives $\sigma_x=70$ MPa and torsion gives $\tau_{xy}=-35$ MPa ($\sigma_y=0$). Find the principal stresses, their planes and the maximum shear stress.`,
    data: { s: { sx: 70, sy: 0, txy: -35 }, unit: 'MPa' },
  },
  {
    id: 'mp-7',
    title: 'Equal normal stresses with shear',
    source: 'Practice problem (generated).',
    skill: 'σx = σy: the principal planes are always at ±45°.',
    difficulty: 1,
    statement: md`$\sigma_x=\sigma_y=40$ MPa and $\tau_{xy}=30$ MPa. Find the principal stresses and planes, and the maximum in-plane and absolute shear stresses.`,
    data: { s: { sx: 40, sy: 40, txy: 30 }, unit: 'MPa' },
  },
  {
    id: 'mp-8',
    title: 'Find the stresses on a plane at 60°',
    source: 'Practice problem (generated).',
    skill: 'Turning the diameter by 2θ = 120°.',
    difficulty: 3,
    statement: md`$\sigma_x=-20$ MPa, $\sigma_y=60$ MPa, $\tau_{xy}=-25$ MPa. Find the stresses on the plane whose normal is at 60° counterclockwise from x, and the principal stresses.`,
    data: { s: { sx: -20, sy: 60, txy: -25 }, unit: 'MPa', theta: 60, planeName: 'the plane at 60°' },
  },
]
