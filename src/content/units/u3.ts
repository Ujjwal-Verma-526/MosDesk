import type { Formula, Question, Topic, WorkedExample } from '../types'

const md = String.raw

/* =============================================================================
 * UNIT 3 · Bending; shear force and bending moment; slope and deflection
 * Sources: Pytel Ch. 4 (SFD/BMD), Ch. 5 (bending stress), Ch. 6 (deflection);
 * Khurmi for the Indian terms (point of contraflexure, Macaulay).
 * SFD/BMD is examined in every paper (2018 Q1b, 2019 Q2a, 2022 Q1b, 2024 Q2a, 2025 Q3).
 * ========================================================================== */

export const topics: Topic[] = [
  {
    id: 'u3-sfd-bmd',
    unitId: 'u3',
    title: 'Shear force and bending moment diagrams',
    summary:
      'Supports and loads, the sign conventions, V and M by the method of sections, and the area method (dV/dx = −w, dM/dx = V) for drawing SFD and BMD quickly, including points of contraflexure.',
    syllabusPhrases: ['Shear force and Bending moment diagrams'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 4, pages: '107–138' }],
    sections: [
      {
        id: 'supports-loads',
        title: 'Beams, supports and loads (§4.2)',
        body: md`A beam is classed by its supports. A **pin** stops displacement but not rotation; a **roller** stops only the transverse displacement; a **built-in (fixed)** support stops displacement and rotation and so supplies a force and a couple.

![Statically determinate beams: (a) simply supported, (b) cantilever, (c) overhanging (Pytel Fig. 4.1).](diagram:beam-types)

- **Simply supported**: pin at one end, roller at the other.
- **Cantilever**: built in at one end, free at the other.
- **Overhanging**: pin and roller, with one or both ends running past the supports.

All three are **statically determinate**: the reactions come from the equilibrium equations alone. A beam with more supports than that is statically indeterminate.

Loads are **concentrated** (a force on a very small length) or **distributed**, given as an intensity $w$ in N/m or kN/m, uniform (UDL) or varying (UVL).`,
      },
      {
        id: 'sign-procedure',
        title: 'Sign conventions and the method of sections (§4.3)',
        body: md`Pytel’s sign conventions, which this desk uses everywhere:

![Sign conventions for external loads, shear force and bending moment (Pytel Fig. 4.3).](diagram:sign-conventions)

- **Loads**: downward forces and clockwise couples are positive.
- **Shear force V**: positive when it tends to rotate the element **clockwise**. Equivalently, V at a section is the sum of the **upward** forces to the **left** of it.
- **Bending moment M**: positive when it bends the element **concave upward** (sagging, the beam “smiles”). Hogging is negative.

> [!EXAM] Procedure for V and M equations
> 1. Find the reactions from the FBD of the whole beam.
> 2. Split the beam into segments at every concentrated force, couple, and start or end of a distributed load.
> 3. In each segment cut a section at distance $x$, draw the FBD of the left (or right) part with $V$ and $M$ in their **positive** directions.
> 4. $\Sigma F_y=0$ gives $V(x)$; $\Sigma M=0$ about the cut gives $M(x)$.
> 5. Plot $V$ under the beam and $M$ under $V$, to scale, and mark every value at the segment ends.`,
      },
      {
        id: 'area-method',
        title: 'The area method: dV/dx = −w and dM/dx = V (§4.4)',
        body: md`Equilibrium of a slice $dx$ of the beam gives the two differential equations of equilibrium:

![A beam under a distributed load w(x) and the free-body diagram of a slice dx with V, M on the left face and V + dV, M + dM on the right (Pytel Fig. 4.4).](diagram:beam-element)

$$w=-\frac{dV}{dx},\qquad V=\frac{dM}{dx}$$

So, reading left to right:

- $V_B=V_A-(\text{area of the load diagram from }A\text{ to }B)$
- $M_B=M_A+(\text{area of the shear diagram from }A\text{ to }B)$
- A concentrated force $P$ (down) makes $V$ **jump down** by $P$; a clockwise couple $C$ makes $M$ **jump up** by $C$. A couple does not change $V$.

| Load on the segment | Shear diagram | Moment diagram |
|---|---|---|
| none | constant | straight line |
| UDL | straight line, slope $-w$ | parabola (2nd degree) |
| UVL (triangular) | parabola | cubic |
| point load | vertical jump | change of slope (a corner) |
| couple | no change | vertical jump |

> [!EXAM] Where is the bending moment largest?
> $dM/dx=V$, so $M$ is a maximum or minimum where the **shear force is zero or changes sign**. Find that $x$ from the SFD, then $M$ there.

> [!DEF] Point of contraflexure
> A point inside a span where the bending moment changes sign (passes through zero). It occurs in overhanging and fixed beams; the elastic curve changes from concave down to concave up there.`,
      },
      {
        id: 'standard-cases',
        title: 'Standard cases to remember',
        body: md`A simply supported beam with a UDL $w$ over span $L$: each reaction is $wL/2$, $V$ falls linearly from $wL/2$ to $-wL/2$, and $M$ is a parabola with $M_{max}=wL^2/8$ at midspan.

![Simply supported beam with a UDL of 10 kN/m on 4 m: reactions 20 kN, SFD from +20 to −20 kN, BMD a parabola with 20 kN·m at midspan (computed).](diagram:beam-ss-udl)

A cantilever of length $L$: under a tip load $P$ the wall carries $V=P$ and $M=-PL$; under a UDL $w$, $M=-wL^2/2$ at the wall. The moment is hogging everywhere and largest at the support.

![Cantilever, 3 m, built in at A, with 4 kN/m on the first 2 m and 6 kN at the free end: wall reaction 14 kN and 26 kN·m, BMD hogging throughout (computed).](diagram:beam-cantilever)`,
      },
    ],
    keyPoints: [
      'Sign convention: downward load +, clockwise couple +; V positive when it rotates the element clockwise (upward forces on the left); M positive when sagging.',
      'w = −dV/dx and V = dM/dx: V changes by minus the load area, M changes by the shear area.',
      'Point load: jump in SFD, corner in BMD. Couple: jump in BMD only. UDL: SFD linear, BMD parabolic.',
      'Maximum bending moment occurs where the shear force is zero or changes sign.',
      'Point of contraflexure: M = 0 inside a span, typical of overhanging beams.',
      'SS beam, UDL: M_max = wL²/8 at midspan. SS beam, central load P: M_max = PL/4. Cantilever: M_max = PL (tip load) or wL²/2 (UDL), at the wall.',
    ],
    misconceptions: [
      'The BMD does not jump at a point load; it only changes slope. Only a couple makes the BMD jump.',
      'The moment is not always largest under the biggest load: it is largest where V passes through zero.',
    ],
    flashcards: [
      { id: 'fc-u3-sf1', front: 'Relation between load, shear force and bending moment?', back: 'w = −dV/dx and V = dM/dx. V changes by minus the load area; M changes by the shear-force area.' },
      { id: 'fc-u3-sf2', front: 'Where is the bending moment a maximum?', back: 'Where the shear force is zero or changes sign (dM/dx = V = 0).' },
      { id: 'fc-u3-sf3', front: 'What is a point of contraflexure?', back: 'A point inside a span where the bending moment changes sign (M = 0); found in overhanging and fixed beams.' },
      { id: 'fc-u3-sf4', front: 'Shape of SFD and BMD under a UDL?', back: 'SFD a straight sloping line (slope −w); BMD a second-degree parabola.' },
      { id: 'fc-u3-sf5', front: 'Effect of a concentrated couple on SFD and BMD?', back: 'No change in the SFD; a vertical jump in the BMD equal to the couple (up for clockwise).' },
      { id: 'fc-u3-sf6', front: 'M_max for SS beam with UDL, and for a cantilever with UDL?', back: 'wL²/8 at midspan (sagging); wL²/2 at the wall (hogging).' },
    ],
    diagrams: ['beam-types', 'sign-conventions', 'beam-element', 'beam-ss-udl', 'beam-cantilever', 'beam-sp41', 'beam-sp46'],
  },
]

export const examples: WorkedExample[] = [
  {
    id: 'ex-u3-sp41',
    topicId: 'u3-sfd-bmd',
    title: 'Simply supported beam with two point loads (asked in Dec 2025 Q3)',
    source: { kind: 'textbook', ref: 'Sample Problem 4.1', page: 111 },
    difficulty: 1,
    statement: md`A simply supported beam $ABCD$, 7 m long, carries 14 kN at $B$ (2 m from $A$) and 28 kN at $C$ (5 m from $A$). The reactions are $R_A=18$ kN and $R_D=24$ kN. (1) Derive the shear force and bending moment for each segment. (2) Draw the SFD and BMD.

![The beam, its shear force diagram and its bending moment diagram (computed; the same beam as Pytel Sample Problem 4.1).](diagram:beam-sp41)`,
    given: ['L = 7 m; 14 kN at x = 2 m, 28 kN at x = 5 m', 'R_A = 18 kN, R_D = 24 kN'],
    find: ['V(x), M(x) in AB, BC, CD', 'SFD and BMD'],
    approach: md`Check the reactions, then cut one section in each of the three segments and take the FBD of the left part, with $V$ and $M$ drawn positive.`,
    steps: [
      {
        label: 'Reactions (check)',
        work: md`$\Sigma M_A=0$: $7R_D=14(2)+28(5)=168$, so $R_D=24$ kN; $\Sigma F_y=0$: $R_A=42-24=18$ kN.`,
      },
      { label: 'Segment AB (0 < x < 2 m)', work: md`$\Sigma F_y$: $18-V=0\Rightarrow V=+18$ kN. $\Sigma M$: $M=18x$ kN·m, so $M_B=36$ kN·m.` },
      {
        label: 'Segment BC (2 < x < 5 m)',
        work: md`$V=18-14=+4$ kN. $M=18x-14(x-2)=4x+28$ kN·m; $M_B=36$, $M_C=48$ kN·m.`,
      },
      {
        label: 'Segment CD (5 < x < 7 m)',
        work: md`$V=18-14-28=-24$ kN. $M=18x-14(x-2)-28(x-5)=-24x+168$ kN·m; $M_C=48$, $M_D=0$ (check).`,
      },
      {
        label: 'Diagrams',
        work: md`The SFD steps $+18\to+4\to-24$ kN, dropping by each load. The BMD is three straight lines through $0, 36, 48, 0$ kN·m. $V$ changes sign at $C$, so $M_{max}=48$ kN·m at $C$.

![SFD and BMD of the beam (computed).](diagram:beam-sp41)`,
      },
    ],
    answer: md`$V$: $+18$ (AB), $+4$ (BC), $-24$ kN (CD). $M$: $18x$, $4x+28$, $-24x+168$ kN·m. $M_{max}=48$ kN·m at $C$, where the shear changes sign.`,
    concept: 'Between point loads V is constant and M is linear; the moment peaks where the shear changes sign.',
    checkNote: 'Matches Pytel’s values (V = 18, 4, −24 kN; M = 18x, 4x + 28, −24x + 168). The diagram is drawn by the beam solver, which gives the same numbers.',
  },
  {
    id: 'ex-u3-sp46',
    topicId: 'u3-sfd-bmd',
    title: 'Overhanging beam by the area method, with points of contraflexure',
    source: { kind: 'textbook', ref: 'Sample Problem 4.6', page: 129 },
    difficulty: 3,
    statement: md`An overhanging beam $ABCDE$, 9 ft long, rests on a pin at $B$ ($x=2$ ft) and a roller at $D$ ($x=7$ ft). It carries 400 lb/ft on the overhang $AB$, a 400 lb force at $C$ ($x=3$ ft), and 200 lb/ft from $C$ to the free end $E$. Draw the SFD and BMD by the area method and find the points of contraflexure.

![The overhanging beam with its SFD and BMD (computed; the same beam as Pytel Sample Problem 4.6).](diagram:beam-sp46)`,
    given: ['Pin at B (x = 2 ft), roller at D (x = 7 ft), beam 0–9 ft', '400 lb/ft on 0–2 ft, 400 lb at 3 ft, 200 lb/ft on 3–9 ft'],
    find: ['Reactions', 'SFD and BMD', 'M_max and the points of contraflexure'],
    approach: md`Reactions from equilibrium, then walk left to right: $V$ drops by each load area and jumps at each point force; $M$ grows by the area of the $V$ diagram.`,
    steps: [
      {
        label: 'Reactions',
        work: md`Loads: $400(2)=800$ lb at $x=1$, 400 lb at $x=3$, $200(6)=1200$ lb at $x=6$.
$\Sigma M_B$: $5R_D=-800(1)+400(1)+1200(4)=4400\Rightarrow R_D=880$ lb. $R_B=2400-880=1520$ lb.`,
      },
      {
        label: 'Shear force',
        work: md`$V_A=0$; $V_{B^-}=0-400(2)=-800$ lb; $V_{B^+}=-800+1520=720$ lb; constant to $C$; $V_{C^+}=720-400=320$ lb; then $V$ falls at 200 lb/ft: $V_{D^-}=320-200(4)=-480$ lb; $V_{D^+}=-480+880=400$ lb; $V_E=400-200(2)=0$ ✓.
$V=0$ between $C$ and $D$ at $320/200=1.6$ ft past $C$, i.e. $x=4.6$ ft.`,
      },
      {
        label: 'Bending moment',
        work: md`$M_A=0$; $M_B=0-\tfrac12(800)(2)=-800$ lb·ft; $M_C=-800+720(1)=-80$; $M_{max}=-80+\tfrac12(320)(1.6)=176$ lb·ft at $x=4.6$ ft; $M_D=176-\tfrac12(480)(2.4)=-400$; $M_E=-400+\tfrac12(400)(2)=0$ ✓.`,
      },
      {
        label: 'Points of contraflexure',
        work: md`Between $C$ and $D$, with $u=x-3$: $M=-80+320u-100u^2=0\Rightarrow u=\dfrac{320\pm\sqrt{320^2-4(100)(80)}}{200}=0.273$ or $2.927$ ft.
So $M=0$ at $x=3.27$ ft and $x=5.93$ ft; between them the beam sags, outside them it hogs.

![BMD of the overhanging beam: hogging −800 at B and −400 at D, sagging peak 176 lb·ft at x = 4.6 ft (computed).](diagram:beam-sp46)`,
      },
    ],
    answer: md`$R_B=1520$ lb, $R_D=880$ lb. Largest moment magnitude $-800$ lb·ft (hogging) at $B$; largest sagging moment 176 lb·ft at $x=4.6$ ft. Points of contraflexure at $x=3.27$ ft and $5.93$ ft.`,
    concept: 'Overhangs produce hogging over the supports and sagging between them, so the BMD crosses zero: the points of contraflexure.',
    checkNote: 'Pytel’s values (1520, 880 lb; −800, −80, 176, −400 lb·ft; d = 1.6 ft) reproduced by hand and by the beam solver. The contraflexure points are computed here; the book does not ask for them.',
  },
  {
    id: 'ex-u3-cantilever',
    topicId: 'u3-sfd-bmd',
    title: 'Cantilever with a partial UDL and a tip load',
    source: { kind: 'generated' },
    difficulty: 2,
    statement: md`A cantilever $AB$, 3 m long, is built in at $A$. It carries a UDL of 4 kN/m over the 2 m next to the wall and a 6 kN load at the free end $B$. Draw the SFD and BMD and give the reactions at the wall.

![Cantilever with 4 kN/m on 0–2 m and 6 kN at the tip, with its SFD and BMD (computed).](diagram:beam-cantilever)`,
    given: ['L = 3 m, fixed at A', 'w = 4 kN/m on 0–2 m', 'P = 6 kN at x = 3 m'],
    find: ['Wall reaction and wall moment', 'SFD and BMD'],
    approach: md`For a cantilever it is quickest to take each section's FBD from the **free end**, so the wall reactions are not needed first.`,
    steps: [
      { label: 'Wall reactions', work: md`$R_A=4(2)+6=14$ kN (up). $M_A=4(2)(1)+6(3)=26$ kN·m, i.e. the bending moment at the wall is $-26$ kN·m (hogging).` },
      { label: 'Segment between UDL end and tip (2 < x < 3)', work: md`From the right: $V=+6$ kN; $M=-6(3-x)$, so $M=-6$ kN·m at $x=2$ and 0 at the tip.` },
      {
        label: 'Segment under the UDL (0 < x < 2)',
        work: md`$V=6+4(2-x)$ kN: 14 kN at the wall, 6 kN at $x=2$. $M=-6(3-x)-2(2-x)^2$: $-26$ kN·m at the wall, $-6$ kN·m at $x=2$ (a parabola).`,
      },
    ],
    answer: md`Wall: $R_A=14$ kN up and a hogging moment of 26 kN·m. SFD: 14 → 6 kN (linear) then 6 kN constant. BMD: $-26\to-6$ kN·m (parabola) then $-6\to0$ (straight).`,
    concept: 'In a cantilever V and M are largest at the wall, and the moment is hogging along the whole length.',
    checkNote: 'Computed by hand and by the beam solver: 14 kN, −26 kN·m, −6 kN·m at x = 2 m.',
  },
]

export const questions: Question[] = [
  {
    id: 'q-u3-sf-mcq1',
    topicId: 'u3-sfd-bmd',
    type: 'mcq',
    difficulty: 1,
    prompt: 'Over a length of beam carrying a uniformly distributed load, the bending moment diagram is',
    options: ['a horizontal line', 'an inclined straight line', 'a second-degree parabola', 'a cubic curve'],
    answer: 2,
    solution: md`$dV/dx=-w$ (constant) makes $V$ linear, and $dM/dx=V$ then makes $M$ quadratic: a second-degree parabola.`,
    source: { kind: 'textbook', ref: '§4.4, theorem 5', page: 124 },
  },
  {
    id: 'q-u3-sf-mcq2',
    topicId: 'u3-sfd-bmd',
    type: 'mcq',
    difficulty: 1,
    prompt: 'The bending moment in a beam is a maximum where',
    options: ['the shear force is a maximum', 'the shear force is zero or changes sign', 'the load is a maximum', 'the deflection is zero'],
    answer: 1,
    solution: md`Since $dM/dx=V$, the moment has a stationary value where $V=0$ (or where $V$ jumps through zero at a point load).`,
    source: { kind: 'textbook', ref: '§4.4', page: 123 },
  },
  {
    id: 'q-u3-sf-mcq3',
    topicId: 'u3-sfd-bmd',
    type: 'mcq',
    difficulty: 2,
    prompt: 'A concentrated clockwise couple acts at a point of a simply supported beam. At that point',
    options: ['the SFD jumps and the BMD is continuous', 'the BMD jumps and the SFD is continuous', 'both diagrams jump', 'neither diagram changes'],
    answer: 1,
    solution: md`A couple has no resultant force, so $V$ is unchanged; it changes the moment suddenly by its own value ($M^+=M^-+C$ for clockwise $C$).`,
    source: { kind: 'textbook', ref: '§4.4b', page: 125 },
  },
  {
    id: 'q-u3-sf-num1',
    topicId: 'u3-sfd-bmd',
    type: 'numerical',
    difficulty: 2,
    prompt: md`A simply supported beam of span 6 m carries a UDL of 10 kN/m over its whole length and a 20 kN load at midspan. Draw the SFD and BMD and find the maximum bending moment.`,
    source: { kind: 'generated' },
    solution: md`By symmetry $R_A=R_B=(10\times6+20)/2=40$ kN.

$V$: 40 kN at $A$, falling at 10 kN/m to $40-30=10$ kN just left of midspan, jumping to $-10$ kN, then down to $-40$ kN at $B$. $V$ changes sign at midspan, so $M_{max}$ is there:
$$M_{max}=40(3)-10(3)(1.5)=120-45=75\ \text{kN·m}$$

![The beam with its SFD (40 → 10, −10 → −40 kN) and BMD (75 kN·m at midspan) (computed).](diagram:beam-q-ss)`,
  },
  {
    id: 'q-u3-sf-num2',
    topicId: 'u3-sfd-bmd',
    type: 'numerical',
    difficulty: 1,
    prompt: md`A cantilever 2 m long carries 5 kN at its free end and a UDL of 3 kN/m over the whole length. Find the shear force and bending moment at the wall and draw the SFD and BMD.`,
    source: { kind: 'generated' },
    solution: md`Taking the free end as the origin of the FBDs:

- $V_{wall}=5+3(2)=11$ kN.
- $M_{wall}=-[5(2)+3(2)(1)]=-16$ kN·m (hogging).

The SFD rises linearly from 5 kN at the tip to 11 kN at the wall; the BMD is a parabola from 0 at the tip to $-16$ kN·m at the wall.

![Cantilever with 5 kN at the tip and 3 kN/m: SFD 5 → 11 kN, BMD 0 → −16 kN·m (computed).](diagram:beam-q-cant)`,
  },
  {
    id: 'q-u3-sf-conc1',
    topicId: 'u3-sfd-bmd',
    type: 'conceptual',
    difficulty: 2,
    prompt: 'What is a point of contraflexure? Why does it occur in an overhanging beam but not in a simply supported beam carrying downward loads?',
    source: { kind: 'textbook', ref: '§13.16 Point of contraflexure', page: 282, book: 'khurmi' },
    solution: md`A **point of contraflexure** is a point inside a span where the bending moment changes sign, so $M=0$ there and the elastic curve changes from hogging to sagging.

In a simply supported beam with only downward loads, every section bends the same way (sagging), so $M$ never changes sign inside the span. In an overhanging beam, the overhang loads hog the beam over the supports while the span loads sag it between them, so $M$ must pass through zero between the two zones.

![Overhanging beam: hogging over B and D, sagging between them; the BMD crosses zero at x = 3.27 ft and 5.93 ft (computed, Pytel Sample Problem 4.6).](diagram:beam-sp46)`,
  },
]

export const formulas: Formula[] = [
  {
    id: 'f-u3-load-shear',
    topicId: 'u3-sfd-bmd',
    name: 'Load–shear relation',
    latex: 'w=-\\dfrac{dV}{dx},\\qquad V_B=V_A-\\int_A^B w\\,dx',
    vars: [
      { sym: 'w', meaning: 'load intensity, downward positive', unit: 'kN/m' },
      { sym: 'V', meaning: 'shear force', unit: 'kN' },
    ],
    conditions: 'x increases to the right; Pytel’s sign conventions.',
    meaning: 'The SFD falls by the area of the load diagram; a point force P makes it jump down by P.',
    important: true,
    ref: { chapter: 4, section: 'Eqs. 4.1, 4.3', pages: '122–124' },
  },
  {
    id: 'f-u3-shear-moment',
    topicId: 'u3-sfd-bmd',
    name: 'Shear–moment relation',
    latex: 'V=\\dfrac{dM}{dx},\\qquad M_B=M_A+\\int_A^B V\\,dx',
    vars: [
      { sym: 'M', meaning: 'bending moment, sagging positive', unit: 'kN·m' },
      { sym: 'V', meaning: 'shear force', unit: 'kN' },
    ],
    conditions: 'Between concentrated couples; a clockwise couple C makes M jump up by C.',
    meaning: 'The BMD rises by the area of the SFD; M is extreme where V = 0.',
    important: true,
    related: ['f-u3-load-shear'],
    ref: { chapter: 4, section: 'Eqs. 4.2, 4.4', pages: '123–124' },
  },
  {
    id: 'f-u3-ss-udl',
    topicId: 'u3-sfd-bmd',
    name: 'Simply supported beam: standard maximum moments',
    latex: 'M_{max}=\\dfrac{wL^2}{8}\\ \\text{(UDL)},\\qquad M_{max}=\\dfrac{PL}{4}\\ \\text{(central load)}',
    vars: [
      { sym: 'w', meaning: 'UDL over the whole span', unit: 'kN/m' },
      { sym: 'P', meaning: 'load at midspan', unit: 'kN' },
      { sym: 'L', meaning: 'span', unit: 'm' },
    ],
    conditions: 'Simply supported, load symmetric about midspan; maximum at midspan.',
    meaning: 'Quick checks for the peak of the BMD.',
    ref: { chapter: 4, pages: '107–138' },
  },
  {
    id: 'f-u3-cantilever',
    topicId: 'u3-sfd-bmd',
    name: 'Cantilever: moment at the wall',
    latex: 'M_{wall}=-PL\\ \\text{(tip load)},\\qquad M_{wall}=-\\dfrac{wL^2}{2}\\ \\text{(UDL)}',
    vars: [
      { sym: 'P', meaning: 'load at the free end', unit: 'kN' },
      { sym: 'w', meaning: 'UDL over the whole length', unit: 'kN/m' },
    ],
    conditions: 'Built in at one end, free at the other.',
    meaning: 'The moment is hogging and largest at the wall.',
    ref: { chapter: 4, pages: '107–138' },
  },
]
