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
  {
    id: 'u3-bending-stress',
    unitId: 'u3',
    title: 'Theory of bending: bending and shear stresses',
    summary:
      'Assumptions of simple bending, the flexure formula M/I = σ/y = E/R, the neutral axis through the centroid, section modulus, unsymmetric (T, channel) sections, and the shear stress τ = VQ/(Ib) in rectangular, circular and I sections.',
    syllabusPhrases: ['Theory of bending, derivation of bending formula', 'beam of rectangular, circular and channel sections'],
    coverage: 'full',
    highlighted: true,
    refs: [
      { chapter: 5, section: '§5.2', pages: '140–157' },
      { chapter: 5, section: '§5.4', pages: '164–176' },
      { book: 'khurmi', chapter: 14, section: '§14.2–14.6', pages: '313–318' },
      { book: 'khurmi', chapter: 16, section: '§16.2–16.9', pages: '352–366' },
    ],
    sections: [
      {
        id: 'assumptions',
        title: 'Assumptions of simple bending (§5.2a)',
        body: md`The theory of simple (pure) bending assumes:

1. The beam has an axial plane of symmetry and the loads lie in it, perpendicular to the axis.
2. The axis of the beam bends but does not stretch.
3. **Plane sections remain plane** and perpendicular to the deformed axis (no warping).
4. The material is homogeneous, isotropic and obeys Hooke’s law, with the same $E$ in tension and compression (Khurmi §14.2 adds these explicitly).
5. Changes in the cross-sectional dimensions are negligible, and the beam is initially straight.

So each section rotates as a rigid body about the **neutral axis**; fibres on the **neutral surface** keep their length, fibres above it shorten and fibres below it stretch (for sagging $M$).

![A beam slice dx before and after bending: the section rotates by dθ about the neutral axis and the neutral surface takes radius ρ (Pytel Fig. 5.2).](diagram:bending-element)`,
      },
      {
        id: 'flexure-formula',
        title: 'Derivation of the bending formula (§5.2b–d)',
        body: md`**Compatibility.** A fibre at height $y$ above the neutral surface has length $(\rho-y)\,d\theta$ after bending, against $\rho\,d\theta$ before, so
$$\varepsilon=-\frac{y}{\rho}\qquad\Rightarrow\qquad \sigma=E\varepsilon=-\frac{E}{\rho}\,y\qquad(5.1)$$
The stress varies **linearly** with distance from the neutral axis.

**Equilibrium.** There is no axial force: $\int_A\sigma\,dA=-\dfrac{E}{\rho}\int_A y\,dA=0$, so $\int_A y\,dA=0$: the **neutral axis passes through the centroid** of the section.
The stresses add up to the moment: $-\int_A y\,\sigma\,dA=\dfrac{E}{\rho}\int_A y^2\,dA=\dfrac{EI}{\rho}=M$, which gives
$$\frac{1}{\rho}=\frac{M}{EI}\qquad(5.2)$$

Combining the two gives the **flexure formula** (Pytel’s sign form and Khurmi’s magnitude form):
$$\sigma=-\frac{My}{I}\qquad\qquad \frac{M}{I}=\frac{\sigma}{y}=\frac{E}{R}$$

A positive (sagging) moment puts the fibres **above** the neutral axis in compression and those **below** in tension.

![Rectangular section 120 × 200 mm under M = 16 kN·m: the stress grows linearly from 0 at the neutral axis to ±20 MPa at the faces (computed).](diagram:sec-sp51-d)`,
      },
      {
        id: 'section-modulus',
        title: 'Section modulus and the maximum stress',
        body: md`The largest stress is at the fibre farthest from the neutral axis, distance $c$:
$$\sigma_{max}=\frac{|M|_{max}\,c}{I}=\frac{|M|_{max}}{S},\qquad S=\frac{I}{c}$$
$S$ (mm³) is the **section modulus**; $M=\sigma S$ is the **moment of resistance** of the section at stress $\sigma$.

![Section moduli of simple shapes: rectangle bh²/6, solid circle πd³/32, tube π(R⁴ − r⁴)/(4R), triangle bh²/24 (Pytel Fig. 5.4).](diagram:section-moduli)

> [!EXAM] Unsymmetric sections (T, channel)
> If the neutral axis is not an axis of symmetry, $c_{top}\neq c_{bot}$. Locate the centroid $\bar y=\Sigma A_i\bar y_i/\Sigma A_i$, find $I=\Sigma\,[\bar I_i+A_i(\bar y_i-\bar y)^2]$ (parallel-axis theorem), and check **both** the largest positive and the largest negative moment: the largest tension may come from either.

An I-section (or a channel) is economic in bending because it puts most of its area far from the neutral axis, where the stress is high; a solid rectangle wastes material near the neutral axis.`,
      },
      {
        id: 'shear-stress',
        title: 'Shear stress in beams: τ = VQ/(Ib) (§5.4)',
        body: md`Where the moment varies, $V\neq0$ and horizontal layers of the beam tend to slide over each other. Equilibrium of the part of a slice above a level $y_1$ gives the **shear stress formula**
$$\tau=\frac{VQ}{Ib},\qquad Q=A'\bar y'$$
where $Q$ is the first moment, about the neutral axis, of the area $A'$ above the level, and $b$ is the width of the section **at** that level. The vertical shear stress at a point equals the horizontal one (complementary shear).

| Section | Distribution | $\tau_{max}$ |
|---|---|---|
| Rectangle $b\times h$ | parabola, 0 at the top and bottom | $\dfrac32\,\dfrac{V}{A}$ at the NA |
| Solid circle | parabola | $\dfrac43\,\dfrac{V}{A}$ at the NA |
| I-section | small in the flanges, jumps at the junction (width drops from $b_f$ to $t_w$), parabola in the web | at the NA, in the web |

![Rectangular section 160 × 240 mm with V = 24 kN: τ is a parabola with 0.938 MPa at the neutral axis and 0.833 MPa at the glue line 40 mm above it (computed, Pytel Sample Problem 5.6).](diagram:sec-sp56)

The web of an I-section carries almost all of the shear force, while the flanges carry most of the bending moment.`,
      },
    ],
    keyPoints: [
      'Assumptions: plane sections remain plane, Hooke’s law, same E in tension and compression, loads in a plane of symmetry, initially straight beam.',
      'M/I = σ/y = E/R. The stress is linear in y; the neutral axis passes through the centroid.',
      'σ_max = M c / I = M/S. Rectangle S = bh²/6; solid circle S = πd³/32.',
      'Unsymmetric (T, channel) sections: c_top ≠ c_bot; check the largest sagging and the largest hogging moment.',
      'Shear stress τ = VQ/(Ib). Rectangle: τ_max = 1.5 V/A; circle: τ_max = (4/3) V/A; both at the NA.',
      'I-section: the web carries nearly all the shear, the flanges most of the moment.',
    ],
    misconceptions: [
      'The neutral axis is through the centroid, not at mid-depth, unless the section is symmetric about it.',
      'In τ = VQ/(Ib), b is the width at the level considered, not the flange width everywhere: that is why τ jumps at a flange-web junction.',
    ],
    flashcards: [
      { id: 'fc-u3-bs1', front: 'State the bending equation.', back: 'M/I = σ/y = E/R (Pytel: σ = −My/I and 1/ρ = M/EI).' },
      { id: 'fc-u3-bs2', front: 'Why does the neutral axis pass through the centroid?', back: 'With no axial force, ∫σ dA = −(E/ρ)∫y dA = 0, so ∫y dA = 0: y is measured from the centroid.' },
      { id: 'fc-u3-bs3', front: 'Section modulus of a rectangle and of a solid circle?', back: 'bh²/6 and πd³/32.' },
      { id: 'fc-u3-bs4', front: 'Maximum shear stress in a rectangular and in a circular section?', back: '1.5 × V/A and 4/3 × V/A, both at the neutral axis.' },
      { id: 'fc-u3-bs5', front: 'What is Q in τ = VQ/(Ib)?', back: 'The first moment, about the neutral axis, of the area above (or below) the level where τ is wanted.' },
    ],
    diagrams: ['bending-element', 'section-moduli', 'sec-sp51-d', 'sec-sp51-b', 'sec-sp52-pos', 'sec-sp52-neg', 'sec-sp56', 'sec-i-q', 'sec-channel-q', 'beam-sp51', 'beam-sp52'],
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
  {
    id: 'ex-u3-sp51',
    topicId: 'u3-bending-stress',
    title: 'Maximum bending stress in a rectangular beam',
    source: { kind: 'textbook', ref: 'Sample Problem 5.1', page: 146 },
    difficulty: 1,
    statement: md`A simply supported beam $ABDE$, 3 m long, carries 6 kN/m over its whole length and 15 kN at $D$, 2 m from $A$. Its cross-section is a rectangle 120 mm wide and 200 mm deep. (1) Find the maximum bending stress. (2) Sketch the stress distribution on that section. (3) Find the bending stress at a point on section $B$ ($x=0.8$ m) 25 mm below the top.

![The beam with its SFD and BMD: R_A = 14 kN, R_E = 19 kN, M = 9.28 kN·m at B and 16 kN·m at D (computed, Pytel Sample Problem 5.1).](diagram:beam-sp51)`,
    given: ['L = 3 m; w = 6 kN/m; P = 15 kN at x = 2 m', 'b = 120 mm, h = 200 mm'],
    find: ['σ_max', 'stress distribution at D', 'σ at B, 25 mm below the top'],
    approach: md`Find $M_{max}$ from the BMD, then $\sigma=-My/I$ with $I=bh^3/12$ and $c=h/2$.`,
    steps: [
      { label: 'Reactions and moments', work: md`$\Sigma M_A$: $3R_E=18(1.5)+15(2)=57\Rightarrow R_E=19$ kN, $R_A=33-19=14$ kN. $V$ changes sign at $D$, so $M_{max}=M_D=14(2)-6(2)(1)=16$ kN·m. At $B$: $M_B=14(0.8)-6(0.8)(0.4)=9.28$ kN·m.` },
      { label: 'Section properties', work: md`$I=\dfrac{bh^3}{12}=\dfrac{120(200)^3}{12}=80.0\times10^6\ \text{mm}^4$, $c=100$ mm.` },
      {
        label: '(1), (2) Maximum stress at D',
        work: md`$\sigma_{max}=\dfrac{Mc}{I}=\dfrac{16\times10^6(100)}{80\times10^6}=20.0$ MPa: compression on top, tension at the bottom, varying linearly through zero at the neutral axis.

![Stress distribution at D: −20 MPa (C) at the top, +20 MPa (T) at the bottom (computed).](diagram:sec-sp51-d)`,
      },
      {
        label: '(3) Stress at B, 25 mm below the top',
        work: md`$y=100-25=75$ mm above the NA: $\sigma=-\dfrac{My}{I}=-\dfrac{9.28\times10^6(75)}{80\times10^6}=-8.70$ MPa (compression).

![Section at B with M = 9.28 kN·m; the marked level 25 mm below the top carries −8.70 MPa (computed).](diagram:sec-sp51-b)`,
      },
    ],
    answer: md`$\sigma_{max}=20.0$ MPa at $D$ (top compression, bottom tension). At $B$, 25 mm below the top: $\sigma=8.70$ MPa compression.`,
    concept: 'Bending stress is linear across the depth; for a symmetric section the top and bottom stresses are equal and opposite.',
    checkNote: 'Matches Pytel (20.0 MPa, −8.70 MPa); the moments come from the beam solver and the stresses from the section solver.',
  },
  {
    id: 'ex-u3-sp52',
    topicId: 'u3-bending-stress',
    title: 'T-section: maximum tensile and compressive stresses',
    source: { kind: 'textbook', ref: 'Sample Problem 5.2', page: 147 },
    difficulty: 3,
    statement: md`A beam on supports at $A$ ($x=0$) and $B$ ($x=10$ ft) carries 400 lb/ft from $A$ to $B$ and 1000 lb at the end $D$ of a 4 ft overhang. Its T-section has a 6 in × 0.8 in flange on top of an 8 in × 0.8 in web. Find the maximum tensile and compressive bending stresses and where they occur.

![The overhanging beam: R_A = 1600 lb, R_B = 3400 lb; largest sagging moment 3200 lb·ft at x = 4 ft, largest hogging −4000 lb·ft at B (computed, Pytel Sample Problem 5.2).](diagram:beam-sp52)`,
    given: ['Supports at x = 0 and 10 ft; 400 lb/ft on 0–10 ft; 1000 lb at x = 14 ft', 'Flange 6 × 0.8 in, web 0.8 × 8 in'],
    find: ['(σ_T)max and (σ_C)max with their locations'],
    approach: md`The section is not symmetric about its neutral axis, so check both the largest sagging and the largest hogging moment at both the top and the bottom fibre.`,
    steps: [
      { label: 'Moments', work: md`$R_B=[400(10)(5)+1000(14)]/10=3400$ lb, $R_A=1600$ lb. $V=0$ at $x=1600/400=4$ ft: $M=1600(4)-400(4)(2)=3200$ lb·ft. Over $B$: $M_B=-1000(4)=-4000$ lb·ft.` },
      {
        label: 'Centroid and I',
        work: md`$A_1=0.8(8)=6.4$ in² at $\bar y_1=4$ in; $A_2=6(0.8)=4.8$ in² at $\bar y_2=8.4$ in.
$\bar y=\dfrac{6.4(4)+4.8(8.4)}{11.2}=5.886$ in, so $c_{bot}=5.886$ in and $c_{top}=8.8-5.886=2.914$ in.
$I=\left[\dfrac{0.8(8)^3}{12}+6.4(1.886)^2\right]+\left[\dfrac{6(0.8)^3}{12}+4.8(2.514)^2\right]=87.49$ in⁴.`,
      },
      {
        label: 'x = 4 ft (M = +3200 lb·ft)',
        work: md`$\sigma_{top}=-\dfrac{3200(12)(2.914)}{87.49}=-1279$ psi; $\sigma_{bot}=+\dfrac{3200(12)(5.886)}{87.49}=+2580$ psi.

![T-section under the sagging moment: 1279 psi C at the top, 2580 psi T at the bottom (computed).](diagram:sec-sp52-pos)`,
      },
      {
        label: 'x = 10 ft (M = −4000 lb·ft)',
        work: md`$\sigma_{top}=+\dfrac{4000(12)(2.914)}{87.49}=+1599$ psi; $\sigma_{bot}=-\dfrac{4000(12)(5.886)}{87.49}=-3230$ psi.

![T-section under the hogging moment: 1599 psi T at the top, 3230 psi C at the bottom (computed).](diagram:sec-sp52-neg)`,
      },
    ],
    answer: md`$(\sigma_T)_{max}=2580$ psi at the bottom of the section at $x=4$ ft; $(\sigma_C)_{max}=3230$ psi at the bottom of the section at $B$ ($x=10$ ft).`,
    concept: 'With an unsymmetric section the critical stress can come from the smaller moment, because the far fibre is farther away on one side.',
    checkNote: 'Matches Pytel (ȳ = 5.886 in, I = 87.49 in⁴, 2580 and 3230 psi); recomputed by the beam and section solvers.',
  },
  {
    id: 'ex-u3-sp56',
    topicId: 'u3-bending-stress',
    title: 'Shear stress in a glued beam',
    source: { kind: 'textbook', ref: 'Sample Problem 5.6', page: 170 },
    difficulty: 2,
    statement: md`A simply supported wood beam is made by gluing three 160 mm × 80 mm planks into a 160 mm wide, 240 mm deep section. The largest shear force is $V_{max}=24$ kN, at the supports. Find the maximum shear stress (1) in the glue and (2) in the wood.

![The 160 × 240 mm section with the upper glue line marked and the shear stress profile for V = 24 kN (computed).](diagram:sec-sp56)`,
    given: ['b = 160 mm, h = 240 mm (three 80 mm planks)', 'V_max = 24 kN'],
    find: ['τ in the glue', 'τ_max in the wood'],
    approach: md`Glue lines are 40 mm from the neutral axis; use $\tau=VQ/(Ib)$ with $Q$ of the plank above the glue line. The wood’s maximum is at the neutral axis.`,
    steps: [
      { label: 'I', work: md`$I=\dfrac{160(240)^3}{12}=184.32\times10^6$ mm⁴.` },
      { label: '(1) Glue', work: md`$Q=A'\bar y'=(160\times80)(80)=1.024\times10^6$ mm³. $\tau=\dfrac{24\times10^3(1.024\times10^6)}{184.32\times10^6(160)}=0.833$ MPa.` },
      {
        label: '(2) Wood, at the NA',
        work: md`$\tau_{max}=\dfrac32\,\dfrac{V}{A}=\dfrac32\,\dfrac{24\times10^3}{160(240)}=0.938$ MPa. Check by $VQ/(Ib)$ with $Q=(160\times120)(60)=1.152\times10^6$ mm³: same result.

![Shear stress profile: parabola, 0.938 MPa at the NA, 0.833 MPa at the glue line (computed).](diagram:sec-sp56)`,
      },
    ],
    answer: md`Glue: $\tau=833$ kPa. Wood: $\tau_{max}=938$ kPa at the neutral axis, over the supports.`,
    concept: 'Shear stress is largest at the neutral axis and zero at the top and bottom faces.',
    checkNote: 'Matches Pytel (833 kPa, 938 kPa); the section solver gives 0.8333 and 0.9375 MPa.',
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
  {
    id: 'q-u3-bs-mcq1',
    topicId: 'u3-bending-stress',
    type: 'mcq',
    difficulty: 1,
    prompt: 'In the theory of simple bending, the neutral axis of a beam section passes through',
    options: ['the top fibre', 'the centroid of the section', 'the shear centre only when the section is a circle', 'mid-depth for every section'],
    answer: 1,
    solution: md`With no axial force, $\int_A\sigma\,dA=-\frac{E}{\rho}\int_A y\,dA=0$, so $y$ must be measured from the centroid.`,
    source: { kind: 'textbook', ref: '§5.2c', page: 142 },
  },
  {
    id: 'q-u3-bs-mcq2',
    topicId: 'u3-bending-stress',
    type: 'mcq',
    difficulty: 1,
    prompt: 'For a rectangular beam section, the maximum shear stress is how many times the average shear stress?',
    options: ['1.0', '4/3', '1.5', '2.0'],
    answer: 2,
    solution: md`$\tau_{max}=\dfrac{VQ}{Ib}$ at the NA with $Q=b\frac h2\cdot\frac h4$ and $I=\frac{bh^3}{12}$ gives $\dfrac32\dfrac{V}{bh}$. (For a circle it is 4/3.)`,
    source: { kind: 'textbook', ref: 'Eq. 5.9', page: 169 },
  },
  {
    id: 'q-u3-bs-mcq3',
    topicId: 'u3-bending-stress',
    type: 'mcq',
    difficulty: 2,
    prompt: 'The section modulus of a solid circular section of diameter d is',
    options: ['πd³/16', 'πd³/32', 'πd⁴/64', 'πd²/4'],
    answer: 1,
    solution: md`$S=\dfrac{I}{c}=\dfrac{\pi d^4/64}{d/2}=\dfrac{\pi d^3}{32}$. ($\pi d^3/16$ is the polar section modulus used in torsion.)`,
    source: { kind: 'textbook', ref: 'Fig. 5.4', page: 144 },
  },
  {
    id: 'q-u3-bs-deriv',
    topicId: 'u3-bending-stress',
    type: 'derivation',
    difficulty: 2,
    prompt: 'State the assumptions of the theory of simple bending and derive the bending equation M/I = σ/y = E/R.',
    source: { kind: 'textbook', ref: '§5.2', page: 140 },
    solution: md`**Assumptions:** loads in a plane of symmetry, perpendicular to the axis; the axis bends but does not stretch; plane sections remain plane and normal to the deformed axis; linear-elastic, homogeneous, isotropic material with the same $E$ in tension and compression; section dimensions do not change.

**Strain.** A slice $dx=R\,d\theta$ bends so that its neutral surface has radius $R$. A fibre at distance $y$ from the neutral surface (on the convex, tension side) becomes $(R+y)\,d\theta$ long, so
$$\varepsilon=\frac{(R+y)d\theta-R\,d\theta}{R\,d\theta}=\frac{y}{R},\qquad \sigma=E\varepsilon=\frac{E}{R}\,y\ \Rightarrow\ \frac{\sigma}{y}=\frac{E}{R}$$

**No net force:** $\int\sigma\,dA=\frac{E}{R}\int y\,dA=0$, so the neutral axis passes through the centroid.

**Moment:** $M=\int\sigma\,y\,dA=\frac{E}{R}\int y^2\,dA=\frac{EI}{R}\Rightarrow\frac{M}{I}=\frac{E}{R}$.

Together: $\dfrac{M}{I}=\dfrac{\sigma}{y}=\dfrac{E}{R}$.

![A beam slice before and after bending: the section rotates about the neutral axis and the neutral surface takes radius ρ (Pytel Fig. 5.2).](diagram:bending-element)

![The resulting linear stress distribution on a rectangular section (computed).](diagram:sec-sp51-d)`,
  },
  {
    id: 'q-u3-bs-wire',
    topicId: 'u3-bending-stress',
    type: 'numerical',
    difficulty: 1,
    prompt: 'A steel wire of 5 mm diameter is bent into a circle of 5 m radius. Find the maximum bending stress in the wire. E = 200 GPa.',
    source: { kind: 'textbook', ref: 'Example 14.1', page: 316, book: 'khurmi' },
    solution: md`From $\dfrac{\sigma}{y}=\dfrac{E}{R}$ with $y=d/2=2.5$ mm and $R=5000$ mm:
$$\sigma=\frac{E\,y}{R}=\frac{200\times10^3(2.5)}{5000}=100\ \text{MPa}$$
Tension on the outer side of the bend, compression on the inner side.

![The wire cross-section: stress linear across the diameter, largest at the outer fibres y = ±2.5 mm (Pytel Fig. 5.2 shows the bent slice).](diagram:bending-element)`,
  },
  {
    id: 'q-u3-bs-isec',
    topicId: 'u3-bending-stress',
    type: 'numerical',
    difficulty: 3,
    prompt: md`An I-section has flanges 120 mm × 20 mm and a web 160 mm × 10 mm (overall depth 200 mm). At a section, $M=40$ kN·m and $V=50$ kN. Find the maximum bending stress, the shear stress at the flange–web junction (in the flange and in the web), and the maximum shear stress. Sketch the distributions.`,
    source: { kind: 'generated' },
    solution: md`$I=\dfrac{120(200)^3}{12}-\dfrac{110(160)^3}{12}=42.45\times10^6$ mm⁴.

**Bending:** $\sigma_{max}=\dfrac{Mc}{I}=\dfrac{40\times10^6(100)}{42.45\times10^6}=94.2$ MPa (C at the top, T at the bottom).

**Junction:** $Q_f=120(20)(90)=216\times10^3$ mm³.
- In the flange ($b=120$): $\tau=\dfrac{50\times10^3(216\times10^3)}{42.45\times10^6(120)}=2.12$ MPa.
- In the web ($b=10$): $\tau=25.4$ MPa. The jump is due only to the change of width.

**Maximum (NA):** $Q=216\times10^3+10(80)(40)=248\times10^3$ mm³, $\tau_{max}=\dfrac{50\times10^3(248\times10^3)}{42.45\times10^6(10)}=29.2$ MPa.

![I-section with its bending stress (±94.2 MPa) and shear stress profiles: small in the flanges, 25.4 MPa at the junction in the web, 29.2 MPa at the NA (computed).](diagram:sec-i-q)`,
  },
  {
    id: 'q-u3-bs-channel',
    topicId: 'u3-bending-stress',
    type: 'numerical',
    difficulty: 3,
    prompt: md`A channel section used with its opening downward has a top plate 150 mm × 15 mm and two legs 10 mm thick and 100 mm deep below it (overall depth 115 mm). It carries a sagging moment of 6 kN·m. Find the position of the neutral axis and the maximum tensile and compressive stresses.`,
    source: { kind: 'generated' },
    solution: md`Measure $y$ up from the bottom of the legs.

- Plate: $A_1=2250$ mm² at $\bar y_1=107.5$ mm. Legs: $A_2=2(10)(100)=2000$ mm² at $\bar y_2=50$ mm.
- $\bar y=\dfrac{2250(107.5)+2000(50)}{4250}=80.44$ mm, so $c_{bot}=80.44$ mm and $c_{top}=34.56$ mm.
- $I=\left[\dfrac{150(15)^3}{12}+2250(27.06)^2\right]+\left[2\cdot\dfrac{10(100)^3}{12}+2000(30.44)^2\right]=5.21\times10^6$ mm⁴.

Sagging moment, so tension at the bottom (the leg tips) and compression at the top:
$$\sigma_t=\frac{6\times10^6(80.44)}{5.21\times10^6}=92.6\ \text{MPa},\qquad \sigma_c=\frac{6\times10^6(34.56)}{5.21\times10^6}=39.8\ \text{MPa}$$

![Channel section (opening downward): neutral axis 80.4 mm above the leg tips; 39.8 MPa C at the top and 92.6 MPa T at the bottom (computed).](diagram:sec-channel-q)`,
  },
  {
    id: 'q-u3-bs-conc',
    topicId: 'u3-bending-stress',
    type: 'conceptual',
    difficulty: 2,
    prompt: 'Why is an I-section preferred to a rectangular section of the same area for a beam? Explain with the stress distributions.',
    source: { kind: 'textbook', ref: '§5.3 Economic sections', page: 158 },
    solution: md`Bending stress grows linearly with distance from the neutral axis, so material near the neutral axis is lightly stressed and adds little to $I$. The I-section puts most of its area in the flanges, far from the axis, so for the same area it has a much larger $I$ and section modulus $S$, and so a much larger moment of resistance $M=\sigma S$.

The thin web is still enough because shear stress is carried mainly by the web, and $\tau=VQ/(Ib)$ stays moderate there.

![I-section: the flanges sit where the bending stress is highest, and the web carries the shear (computed).](diagram:sec-i-q)`,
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
  {
    id: 'f-u3-flexure',
    topicId: 'u3-bending-stress',
    name: 'Bending equation (flexure formula)',
    latex: '\\dfrac{M}{I}=\\dfrac{\\sigma}{y}=\\dfrac{E}{R},\\qquad \\sigma=-\\dfrac{My}{I}',
    vars: [
      { sym: 'M', meaning: 'bending moment at the section', unit: 'N·mm' },
      { sym: 'I', meaning: 'second moment of area about the neutral axis', unit: 'mm⁴' },
      { sym: 'y', meaning: 'distance from the neutral axis (up positive in Pytel’s form)', unit: 'mm' },
      { sym: 'R', meaning: 'radius of curvature of the neutral surface', unit: 'mm' },
    ],
    conditions: 'Linear-elastic, loads in a plane of symmetry, plane sections remain plane.',
    meaning: 'Stress is linear in y; sagging M compresses the fibres above the neutral axis.',
    important: true,
    ref: { chapter: 5, section: 'Eqs. 5.1–5.3', pages: '141–143' },
  },
  {
    id: 'f-u3-section-modulus',
    topicId: 'u3-bending-stress',
    name: 'Maximum bending stress and section modulus',
    latex: '\\sigma_{max}=\\dfrac{|M|_{max}\\,c}{I}=\\dfrac{|M|_{max}}{S},\\quad S_{rect}=\\dfrac{bh^2}{6},\\quad S_{circle}=\\dfrac{\\pi d^3}{32}',
    vars: [
      { sym: 'c', meaning: 'distance from the NA to the farthest fibre', unit: 'mm' },
      { sym: 'S', meaning: 'section modulus I/c', unit: 'mm³' },
    ],
    conditions: 'For unsymmetric sections use c_top and c_bot separately.',
    meaning: 'The moment of resistance of a section is σS.',
    important: true,
    related: ['f-u3-flexure'],
    ref: { chapter: 5, section: 'Eq. 5.4, Fig. 5.4', pages: '143–144' },
  },
  {
    id: 'f-u3-shear-stress',
    topicId: 'u3-bending-stress',
    name: 'Shear stress in beams',
    latex: '\\tau=\\dfrac{VQ}{Ib},\\qquad \\tau_{max,rect}=\\dfrac32\\dfrac{V}{A},\\qquad \\tau_{max,circle}=\\dfrac43\\dfrac{V}{A}',
    vars: [
      { sym: 'V', meaning: 'shear force at the section', unit: 'N' },
      { sym: 'Q', meaning: 'first moment of the area beyond the level, about the NA', unit: 'mm³' },
      { sym: 'b', meaning: 'width of the section at that level', unit: 'mm' },
    ],
    conditions: 'Linear-elastic; b is the width at the level considered.',
    meaning: 'Zero at the top and bottom faces, largest at the neutral axis for common sections.',
    important: true,
    ref: { chapter: 5, section: 'Eqs. 5.8–5.9', pages: '167–169' },
  },
]
