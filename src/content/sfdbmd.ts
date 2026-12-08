/**
 * SFD / BMD problems: every past-year shear-force and bending-moment question, and practice
 * problems of the same kinds. The step-by-step solutions are written by src/lib/beamSteps.ts from
 * the beam description, so every number comes from the equations and is checked by `npm run check-beam`.
 */
import type { BeamSpec } from '../lib/beam'
import type { Station, Units } from '../lib/beamSteps'

export interface SfdProblem {
  id: string
  title: string
  /** where it comes from */
  source: string
  /** markdown: the problem as set */
  statement: string
  spec: BeamSpec
  units: Units
  names: Station[]
  /** what the problem practises (practice tab) */
  skill?: string
  difficulty?: 1 | 2 | 3
  /** past-year questions: the paper and part */
  paperId?: string
  partId?: string
  /** markdown added after the generated steps */
  after?: string
  /** a past-year question that is not a plain beam: its own paper answer is shown instead */
  customOnly?: boolean
}

const kN: Units = { F: 'kN', L: 'm' }
const md = String.raw

const ss = (L: number): BeamSpec['supports'] => [
  { kind: 'pin', x: 0 },
  { kind: 'roller', x: L },
]

/* ------------------------------ past-year questions ------------------------------ */

export const PYQ_PROBLEMS: SfdProblem[] = [
  {
    id: 'pyq-2025-q3',
    title: 'Dec 2025 Q3: simply supported beam, two point loads',
    source: 'Dec 2025 end-semester, Q3 (4 marks, CO-4, L3). Pytel Sample Problem 4.1.',
    paperId: 'dec-2025',
    partId: 'd25-3',
    statement: md`The simply supported beam ABCD carries two concentrated loads: 14 kN at B and 28 kN at C. A–B = 2 m, B–C = 3 m, C–D = 2 m. (1) Derive the expressions for the shear force and bending moment for each segment. (2) Draw the shear force and bending moment diagrams. Neglect the weight of the beam. The reactions are $R_A=18$ kN and $R_D=24$ kN (given on the paper; the solution below finds them anyway).`,
    spec: { length: 7, supports: ss(7), loads: [{ kind: 'point', x: 2, P: 14 }, { kind: 'point', x: 5, P: 28 }] },
    units: kN,
    names: [{ x: 0, name: 'A' }, { x: 2, name: 'B' }, { x: 5, name: 'C' }, { x: 7, name: 'D' }],
  },
  {
    id: 'pyq-2025-q4',
    title: 'Dec 2025 Q4: beam with a couple and a point load',
    source: 'Dec 2025 end-semester, Q4 (4 marks, CO-4, L4). Pytel Problem 5.12. The question goes on to ask for the maximum bending stress.',
    paperId: 'dec-2025',
    partId: 'd25-4',
    statement: md`The beam ABCD with a rectangular cross section (50 mm wide × 80 mm deep) is pinned at A and on a roller at D. A clockwise couple of 5 kN·m acts at B, and a 2 kN load at C; AB = BC = CD = 1.0 m. Draw the shear force and bending moment diagrams, then find the magnitude and location of the maximum bending stress.`,
    spec: { length: 3, supports: ss(3), loads: [{ kind: 'moment', x: 1, M: -5 }, { kind: 'point', x: 2, P: 2 }] },
    units: kN,
    names: [{ x: 0, name: 'A' }, { x: 1, name: 'B' }, { x: 2, name: 'C' }, { x: 3, name: 'D' }],
    after: md`**Why the couple matters here.** A concentrated couple does not change the shear force at all, but it makes the bending moment jump at the point where it acts: a clockwise couple makes $M$ jump **up** by its size. That is the jump of 5 kN·m at B in the table.

**Maximum bending stress (the second ask).** The largest $|M|$ is read from the table above. For the rectangle, $I=bh^3/12=50(80)^3/12=2.133\times10^6$ mm⁴ and $c=40$ mm, so $\sigma_{max}=M_{max}c/I$. With $|M|_{max}=4$ kN·m $=4\times10^6$ N·mm: $\sigma_{max}=4\times10^6(40)/(2.133\times10^6)=75$ MPa, at section B (just right of the couple). The moment there is $+4$ kN·m (sagging), so the **bottom** fibre is in tension and the top in compression.`,
  },
  {
    id: 'pyq-2025-q5',
    title: 'Dec 2025 Q5: simply supported beam, partial UDL',
    source: 'Dec 2025 end-semester, Q5 (4 marks, CO-4, L3). Pytel Problem 5.23. The question goes on to find the allowable w0.',
    paperId: 'dec-2025',
    partId: 'd25-5',
    statement: md`The simply supported beam (D = 1 cm circular section) carries a uniformly distributed load of intensity $w_0$ over two-thirds of its length. Span A–C = 3 m, A–B = 1 m unloaded, the load $w_0$ acts over B–C (2 m). What is the maximum allowable $w_0$ if the working stress in bending is 50 MPa? The diagrams are drawn below for $w_0=1$ N/m: every value is simply multiplied by $w_0$.`,
    spec: { length: 3, supports: ss(3), loads: [{ kind: 'udl', x1: 1, x2: 3, w: 1 }] },
    units: { F: 'N', L: 'm' },
    names: [{ x: 0, name: 'A' }, { x: 1, name: 'B' }, { x: 3, name: 'C' }],
    after: md`**Allowable $w_0$ (the second ask).** The diagrams above are for $w_0=1$ N/m, so the maximum moment is $M_{max}=0.889\,w_0$ N·m at $x=1.667$ m. (Every number scales with $w_0$.) For the circular section, $I=\pi D^4/64$ and $c=D/2$, so $S=I/c=\pi D^3/32=\pi(10)^3/32=98.17$ mm³. Then $\sigma=M_{max}/S\le50$ MPa gives $M_{max}\le50(98.17)=4909$ N·mm $=4.909$ N·m, so $0.889\,w_0\le4.909$ and **$w_0\le5.52$ N/m**.`,
  },
  {
    id: 'pyq-2024-q2a',
    title: 'Nov 2024 Q2(a): cantilever with a full-length UDL',
    source: 'Nov 2024 end-semester, Q2(a) (4 marks, CO-2, L1).',
    paperId: 'nov-2024',
    partId: 'n24-2a',
    statement: md`Draw shear force and bending moment diagrams for the cantilever in Fig. 3, and find the reactions. The cantilever is 2 m long, built in at the left, with free end A at the right, and carries 1 kN/m over its whole length (section 10 mm wide × 20 mm deep).`,
    spec: { length: 2, supports: [{ kind: 'fixed', x: 0 }], loads: [{ kind: 'udl', x1: 0, x2: 2, w: 1 }] },
    units: kN,
    names: [{ x: 0, name: 'wall' }, { x: 2, name: 'A' }],
  },
  {
    id: 'pyq-2019-q2a',
    title: 'Nov 2019 Q2(a): overhanging beam with a tip load',
    source: 'Nov 2019 end-semester, Q2(a) (4 marks).',
    paperId: 'nov-2019',
    partId: 'n19-2a',
    statement: md`Draw shear force and bending moment diagrams for the beam shown in Fig. 3: pin at the left end A, roller at B, 2 m along, and an overhang of 1 m beyond B carrying 1 kN at the free end C.`,
    spec: { length: 3, supports: ss(2), loads: [{ kind: 'point', x: 3, P: 1 }] },
    units: kN,
    names: [{ x: 0, name: 'A' }, { x: 2, name: 'B' }, { x: 3, name: 'C' }],
    after: md`**Reading the result.** The reaction at A is **downward** (negative): the overhang tries to tip the beam over B, and A holds it down. The moment over B, $-1$ kN·m, is hogging and is the largest in the beam, and the whole span A–B is hogging (negative), so the beam bends the same way throughout: no contraflexure.`,
  },
  {
    id: 'pyq-2018-q1b',
    title: 'Nov 2018 Q1(b): overhanging beam, point load and UDL',
    source: 'Nov 2018 end-semester, Q1(b) (4 marks). Pytel Sample Problem 4.3, with kN in place of lb.',
    paperId: 'nov-2018',
    partId: 'n18-1b',
    statement: md`The overhanging beam ABC (Fig. 2) carries a 200 kN load at the free end A and a uniformly distributed load of 120 kN/m over BC. The pin is at B, 4 m from A, and the roller at C, 10 m from B (so the beam is 14 m long). Draw the shear force and bending moment diagrams. Neglect the weight of the beam.`,
    spec: { length: 14, supports: [{ kind: 'pin', x: 4 }, { kind: 'roller', x: 14 }], loads: [{ kind: 'point', x: 0, P: 200 }, { kind: 'udl', x1: 4, x2: 14, w: 120 }] },
    units: kN,
    names: [{ x: 0, name: 'A' }, { x: 4, name: 'B' }, { x: 14, name: 'C' }],
    after: md`**The two maxima.** The maximum hogging moment, $-800$ kN·m, is over the support B. The maximum sagging moment is at the point where $V=0$ in BC, and the point of contraflexure is where $M$ crosses zero between them. The paper then goes on to use $M=+1126.7$ and $-800$ kN·m for the bending stresses of the T-section (Q2(a)).`,
  },
  {
    id: 'pyq-2022-q1b',
    title: 'Nov 2022 Q1(b): bent bar (axial force, shear force, bending moment)',
    source: 'Nov 2022 end-semester, Q1(b) (4 marks, CO-1). The hand-drawn figure was read as described in the paper file.',
    paperId: 'nov-2022',
    partId: 'n22-1b',
    statement: md`For the structure of Fig. 2 plot the axial force, shear force and bending moment diagrams. (A bent bar: an inclined arm rises from the left end of a horizontal beam, with 50 N downward at its tip; the horizontal beam has a pin and a roller and 50 N downward at its right end.)`,
    spec: { length: 0.6, supports: ss(0.6), loads: [] },
    units: { F: 'N', L: 'm' },
    names: [],
    customOnly: true,
  },
]

/* ------------------------------ practice problems ------------------------------ */

export const PRACTICE_PROBLEMS: SfdProblem[] = [
  {
    id: 'pr-1',
    title: 'Central point load on a simply supported beam',
    source: 'Practice problem (generated).',
    skill: 'The basic case: one load, symmetrical reactions, triangular BMD.',
    difficulty: 1,
    statement: md`A simply supported beam AB of span 6 m carries a point load of 20 kN at its midpoint C. Draw the shear force and bending moment diagrams and find the maximum bending moment.`,
    spec: { length: 6, supports: ss(6), loads: [{ kind: 'point', x: 3, P: 20 }] },
    units: kN,
    names: [{ x: 0, name: 'A' }, { x: 3, name: 'C' }, { x: 6, name: 'B' }],
  },
  {
    id: 'pr-2',
    title: 'Simply supported beam with a full-span UDL',
    source: 'Practice problem (generated).',
    skill: 'A UDL: straight-line SFD through zero at midspan, parabolic BMD with $wL^2/8$.',
    difficulty: 1,
    statement: md`A simply supported beam AB of span 8 m carries a uniformly distributed load of 5 kN/m over the whole span. Draw the SFD and BMD, and check the maximum moment against $wL^2/8$.`,
    spec: { length: 8, supports: ss(8), loads: [{ kind: 'udl', x1: 0, x2: 8, w: 5 }] },
    units: kN,
    names: [{ x: 0, name: 'A' }, { x: 8, name: 'B' }],
  },
  {
    id: 'pr-3',
    title: 'Cantilever with a tip load and a UDL',
    source: 'Practice problem (generated).',
    skill: 'Cantilever: reaction and wall moment, both loads on the same side.',
    difficulty: 1,
    statement: md`A cantilever AB of length 4 m is built in at A and carries a 10 kN point load at the free end B and a uniformly distributed load of 2 kN/m over the whole length. Find the reactions at the wall and draw the SFD and BMD.`,
    spec: { length: 4, supports: [{ kind: 'fixed', x: 0 }], loads: [{ kind: 'udl', x1: 0, x2: 4, w: 2 }, { kind: 'point', x: 4, P: 10 }] },
    units: kN,
    names: [{ x: 0, name: 'A' }, { x: 4, name: 'B' }],
  },
  {
    id: 'pr-4',
    title: 'Cantilever with a UDL on part of its length',
    source: 'Practice problem (generated).',
    skill: 'Segments change where a UDL ends: V is a line, then constant; M is a parabola, then a line.',
    difficulty: 2,
    statement: md`A cantilever ABC, 3 m long, is built in at A. It carries a uniformly distributed load of 6 kN/m over the first 2 m (A to B) and a point load of 8 kN at the free end C. Draw the SFD and BMD.`,
    spec: { length: 3, supports: [{ kind: 'fixed', x: 0 }], loads: [{ kind: 'udl', x1: 0, x2: 2, w: 6 }, { kind: 'point', x: 3, P: 8 }] },
    units: kN,
    names: [{ x: 0, name: 'A' }, { x: 2, name: 'B' }, { x: 3, name: 'C' }],
  },
  {
    id: 'pr-5',
    title: 'Simply supported beam with a clockwise couple',
    source: 'Practice problem (generated).',
    skill: 'An applied couple: no change in V, a jump in M; reactions are found with the couple in the moment equation.',
    difficulty: 2,
    statement: md`A simply supported beam ABCD of span 6 m (A pinned, D on a roller) carries a clockwise couple of 24 kN·m at B, 2 m from A, and a point load of 10 kN at C, 4 m from A. Draw the SFD and BMD.`,
    spec: { length: 6, supports: ss(6), loads: [{ kind: 'moment', x: 2, M: -24 }, { kind: 'point', x: 4, P: 10 }] },
    units: kN,
    names: [{ x: 0, name: 'A' }, { x: 2, name: 'B' }, { x: 4, name: 'C' }, { x: 6, name: 'D' }],
  },
  {
    id: 'pr-6',
    title: 'Simply supported beam, partial UDL and a point load',
    source: 'Practice problem (generated).',
    skill: 'Zero shear inside a loaded segment: find the position of the maximum moment.',
    difficulty: 2,
    statement: md`A simply supported beam AD of span 5 m carries a 15 kN point load at B, 1 m from A, and a uniformly distributed load of 10 kN/m from C to D (2 m to 5 m from A). Draw the SFD and BMD, and find the position and value of the maximum bending moment.`,
    spec: { length: 5, supports: ss(5), loads: [{ kind: 'point', x: 1, P: 15 }, { kind: 'udl', x1: 2, x2: 5, w: 10 }] },
    units: kN,
    names: [{ x: 0, name: 'A' }, { x: 1, name: 'B' }, { x: 2, name: 'C' }, { x: 5, name: 'D' }],
  },
  {
    id: 'pr-7',
    title: 'Cantilever with a couple and a point load',
    source: 'Practice problem (generated).',
    skill: 'Cantilever with a counterclockwise couple at the free end: the couple sets the end moment.',
    difficulty: 2,
    statement: md`A cantilever AC of length 2 m is built in at A. It carries a 5 kN downward load at B, 1 m from the wall, and a counterclockwise couple of 10 kN·m at the free end C. Draw the SFD and BMD.`,
    spec: { length: 2, supports: [{ kind: 'fixed', x: 0 }], loads: [{ kind: 'point', x: 1, P: 5 }, { kind: 'moment', x: 2, M: 10 }] },
    units: kN,
    names: [{ x: 0, name: 'A' }, { x: 1, name: 'B' }, { x: 2, name: 'C' }],
  },
  {
    id: 'pr-8',
    title: 'Overhang on the right: point load in the span and a UDL on the overhang',
    source: 'Practice problem (generated), in the style of Nov 2019 Q2(a).',
    skill: 'Overhanging beam: the reaction at the first support can be small, the moment over the second support is hogging.',
    difficulty: 2,
    statement: md`A beam ABCD is pinned at A and on a roller at C, 6 m from A. It overhangs 2 m beyond C to the free end D. It carries a 30 kN point load at B (3 m from A) and a uniformly distributed load of 5 kN/m over the overhang CD. Draw the SFD and BMD and mark the point of contraflexure.`,
    spec: { length: 8, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 6 }], loads: [{ kind: 'point', x: 3, P: 30 }, { kind: 'udl', x1: 6, x2: 8, w: 5 }] },
    units: kN,
    names: [{ x: 0, name: 'A' }, { x: 3, name: 'B' }, { x: 6, name: 'C' }, { x: 8, name: 'D' }],
  },
  {
    id: 'pr-9',
    title: 'Overhanging at both ends, UDL between the supports',
    source: 'Practice problem (generated), in the style of Nov 2018 Q1(b).',
    skill: 'Two supports with overhangs on both sides: hogging over each support, sagging between.',
    difficulty: 3,
    statement: md`A beam AE, 10 m long, rests on a pin at B (2 m from A) and a roller at D (8 m from A). It carries a 6 kN point load at the left end A, a uniformly distributed load of 10 kN/m from B to D, and a 10 kN point load at the right end E. Draw the SFD and BMD, locate the points of contraflexure and the maximum sagging moment.`,
    spec: { length: 10, supports: [{ kind: 'pin', x: 2 }, { kind: 'roller', x: 8 }], loads: [{ kind: 'point', x: 0, P: 6 }, { kind: 'udl', x1: 2, x2: 8, w: 10 }, { kind: 'point', x: 10, P: 10 }] },
    units: kN,
    names: [{ x: 0, name: 'A' }, { x: 2, name: 'B' }, { x: 8, name: 'D' }, { x: 10, name: 'E' }],
  },
  {
    id: 'pr-10',
    title: 'Simply supported beam with three point loads',
    source: 'Practice problem (generated), in the style of Dec 2025 Q3.',
    skill: 'Many point loads: a stepped SFD and a polygonal BMD; the peak is where V changes sign.',
    difficulty: 2,
    statement: md`A simply supported beam AE of span 4 m carries three point loads: 10 kN at B (1 m from A), 20 kN at C (2 m) and 10 kN at D (3 m). Find the reactions, draw the SFD and BMD, and state the maximum moment and where it acts.`,
    spec: { length: 4, supports: ss(4), loads: [{ kind: 'point', x: 1, P: 10 }, { kind: 'point', x: 2, P: 20 }, { kind: 'point', x: 3, P: 10 }] },
    units: kN,
    names: [{ x: 0, name: 'A' }, { x: 1, name: 'B' }, { x: 2, name: 'C' }, { x: 3, name: 'D' }, { x: 4, name: 'E' }],
  },
]

export const SFD_PROBLEMS: SfdProblem[] = [...PYQ_PROBLEMS, ...PRACTICE_PROBLEMS]
