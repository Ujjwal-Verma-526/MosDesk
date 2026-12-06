import type { Formula, Question, Topic, WorkedExample } from '../types'

const md = String.raw

/* =============================================================================
 * UNIT 1 · Simple stresses and strains
 * Source: Pytel & Kiusalaas, Mechanics of Materials 2nd ed. Ch. 1 and Ch. 2 (printed pages).
 * Written so far: the first topic (Ch. 1 §1.2-1.3). The rest of the unit follows.
 * ========================================================================== */

export const topics: Topic[] = [
  {
    id: 'u1-axial-stress',
    unitId: 'u1',
    title: 'Stress, axial loading, Saint Venant and inclined planes',
    summary:
      'Internal forces and the definition of stress, the normal stress P/A in an axially loaded bar, Saint Venant’s principle, and the normal and shear stress on an inclined plane.',
    syllabusPhrases: [
      'Concept of stress and strain',
      'stress and strains in bars subjected to axial loading, stress produced',
      'Saint Venant’s principle (listed under Unit 2)',
    ],
    coverage: 'full',
    refs: [{ chapter: 1, section: '§1.2–1.3', pages: '2–8' }],
    sections: [
      {
        id: 'internal-forces',
        title: 'Internal forces and the definition of stress (§1.2)',
        body: md`Mechanics of materials starts where statics stops. Statics treats the body as rigid and finds the **external** reactions. Here we cut the body, draw the free-body diagram of one side, and find the **internal** force system on the cut section. It reduces to a force $R$ and a couple $C^R$ at the centroid, and each is split into a component normal to the section and one in its plane:

- **P**, the normal force, which stretches or shortens the bar.
- **V**, the shear force, which slides one part of the bar over the other.
- **T**, the twisting moment (torque).
- **M**, the bending moment.

![Deformations produced by the components of internal force and couple: elongation (P), shear (V), twisting (T) and bending (M) (Pytel Fig. 1.4).](diagram:internal-deformations)

The resultant alone does not decide whether a member fails. What matters is how the force is spread over the section, so we define the **force intensity** at a point, called **stress**:
$$\sigma=\lim_{\Delta A\to 0}\frac{\Delta P}{\Delta A}=\frac{dP}{dA},\qquad \tau=\lim_{\Delta A\to 0}\frac{\Delta V}{\Delta A}=\frac{dV}{dA}$$
$\sigma$ acts **normal** to the section and $\tau$ acts **in** it. For a uniform distribution they reduce to $\sigma=P/A$ and $\tau=V/A$; otherwise those are the *average* stresses.

![Normal and shear stress at a point O of a cross section: the stress vector splits into sigma (along the normal) and tau (in the plane) (Pytel Fig. 1.5).](diagram:stress-components)

> [!DEF] Stress
> Internal force per unit area. Unit: pascal, $1\ \text{Pa}=1\ \text{N/m}^2$; in practice MPa $=10^6$ Pa $=1$ N/mm². Tensile stress is positive, compressive negative. There is no simple sign rule for shear stress yet.`,
      },
      {
        id: 'axial-and-saint-venant',
        title: 'Axially loaded bars and Saint Venant’s principle (§1.3a–b)',
        body: md`A load whose resultant passes through the **centroid** of the cross section is an axial (centroidal) load. For a bar of constant area $A$ under axial force $P$:
$$\sigma=\frac{P}{A}$$

![A bar loaded axially by (a) a uniformly distributed load of intensity p and (b) a statically equivalent centroidal force P = pA (Pytel Fig. 1.6).](diagram:axial-load)

The two loadings in the figure are statically equivalent but the stress near the ends is **not** the same. A concentrated force produces a high, uneven stress close to its point of application, and the stress evens out to $P/A$ a short distance away. For a thin strip of width $b$, at $2.5b$ from the loaded end the peak stress is within 0.2 % of $P/A$.

![Normal stress in a strip loaded by a concentrated force: peak 2.58 P/A at 0.5b, 1.15 P/A at 1.5b and 1.002 P/A at 2.5b from the load (Pytel Fig. 1.7).](diagram:strip-stress)

> [!DEF] Saint Venant’s principle
> The difference between the effects of two different but statically equivalent loads becomes very small at sufficiently large distances from the load.

The same holds for an abrupt change of cross section: a groove disturbs the stress only near the groove.

![A grooved bar: the stress is disturbed only near the groove, with peak 1.60 P/A at the groove, and returns to P/A away from it (Pytel Fig. 1.8).](diagram:grooved-bar)

This is why we may replace loads by their resultants, ignore small holes and grooves, and still use $P/A$ on sections away from the ends and from sudden changes.

> [!EXAM] How to find the stress in an axially loaded member
> 1. Find the external reactions from the free-body diagram of the whole body, if needed.
> 2. Cut a section through the member and draw the FBD of one segment. $\Sigma F=0$ along the axis gives $P$ (tension positive).
> 3. Compute $\sigma=P/A$ using the area **at that section**. Lengths and the material do not enter.
> 4. Compare with the allowable (working) stress $\sigma_w$.

> [!WARN] The axial force changes where the load or the area changes
> A bar with several loads has a different $P$ in each segment, and a stepped bar a different $A$. Compute the stress segment by segment and draw the axial force diagram first.`,
      },
      {
        id: 'inclined-planes',
        title: 'Stresses on an inclined plane; complementary stresses (§1.3c)',
        body: md`An axial load also produces **shear** stress, on planes that are not perpendicular to the axis. Cut the bar along a plane $a$–$a$ at angle $\theta$ to the cross section. The inclined area is $A/\cos\theta$. The segment is a two-force body, so the internal force on the plane is still $P$, which resolves into $P\cos\theta$ (normal) and $P\sin\theta$ (shear):

![Stresses on an inclined section: (a) the cut a-a at angle theta, with area A/cos theta; (b) free-body diagram with P resolved into P cos theta and P sin theta; (c) the resulting stresses sigma and tau (Pytel Fig. 1.9).](diagram:inclined-plane)

$$\sigma_\theta=\frac{P\cos\theta}{A/\cos\theta}=\frac{P}{A}\cos^2\theta,\qquad
\tau_\theta=\frac{P\sin\theta}{A/\cos\theta}=\frac{P}{2A}\sin 2\theta$$

- The **maximum normal stress** is $P/A$, on the cross section ($\theta=0$), where $\tau=0$.
- The **maximum shear stress** is $P/2A$, on planes at $\theta=45^\circ$.

Replacing $\theta$ by $\theta+90^\circ$ gives the stresses on the perpendicular plane $a'$–$a'$:
$$\sigma'=\frac{P}{A}\sin^2\theta,\qquad \tau'=-\frac{P}{2A}\sin 2\theta=-\tau$$

![Complementary stresses on two mutually perpendicular planes, drawn on a small element (Pytel Fig. 1.10).](diagram:complementary-stress)

> [!DEF] Complementary shear stress
> Shear stresses on two mutually perpendicular planes have the same magnitude and opposite sense, $\tau'=-\tau$. The two normal stresses add up to the same value, $\sigma+\sigma'=P/A$, for every $\theta$.

> [!NOTE] Why this matters later
> This is the simplest case of stress transformation. In Unit 2 the same idea gives principal stresses, Mohr’s circle and the failure theories. A brittle material loaded in tension can fail on the 45° plane because shear, not tension, is what limits it.`,
      },
    ],
    keyPoints: [
      'Stress = internal force per unit area: σ = dP/dA (normal), τ = dV/dA (shear). Uniform case σ = P/A, τ = V/A.',
      'The internal force on a cut section resolves into P (normal), V (shear), T (torque) and M (bending moment).',
      'Axial stress σ = P/A uses the area at the section and the force in that segment: draw the axial force diagram first.',
      'Saint Venant: statically equivalent loads give the same stress at a sufficient distance from the load (about 2.5 × width for a strip). P/A is valid away from loads and abrupt changes of section.',
      'On a plane at θ to the cross section: σθ = (P/A)cos²θ and τθ = (P/2A) sin 2θ.',
      'σmax = P/A at θ = 0. τmax = P/2A at θ = 45°. Complementary shear stresses are equal and opposite, τ′ = −τ.',
    ],
    misconceptions: [
      'Stress does not depend on the material or on the length of a segment. Only P and A decide σ = P/A.',
      'θ in Pytel is the angle between the inclined plane and the cross section, so the plane’s normal is also at θ to the bar axis. Do not swap sin and cos.',
    ],
    flashcards: [
      { id: 'fc-u1-as1', front: 'Define stress and its units.', back: 'Internal force per unit area, σ = dP/dA (normal) and τ = dV/dA (shear). Pa = N/m², usually MPa = N/mm².' },
      { id: 'fc-u1-as2', front: 'State Saint Venant’s principle.', back: 'Statically equivalent loads give almost the same effect at a sufficiently large distance from where they act.' },
      { id: 'fc-u1-as3', front: 'Stress on an inclined plane at angle θ in an axially loaded bar?', back: 'σ = (P/A)cos²θ, τ = (P/2A) sin 2θ.' },
      { id: 'fc-u1-as4', front: 'Where is the shear stress maximum in an axially loaded bar, and how large?', back: 'On planes at 45° to the axis; τmax = P/2A, which is half the maximum normal stress.' },
      { id: 'fc-u1-as5', front: 'What are complementary shear stresses?', back: 'Shear stresses on mutually perpendicular planes: equal in magnitude, opposite in sense, τ′ = −τ.' },
    ],
    diagrams: ['internal-deformations', 'stress-components', 'axial-load', 'strip-stress', 'grooved-bar', 'inclined-plane', 'complementary-stress'],
  },
]

export const examples: WorkedExample[] = [
  {
    id: 'ex-u1-segments',
    topicId: 'u1-axial-stress',
    title: 'Stresses in a stepped bar with three axial loads',
    source: { kind: 'textbook', ref: 'Sample Problem 1.1', page: 9 },
    difficulty: 1,
    statement: md`A steel bar $ABCD$ has three cylindrical segments: $AB$ with area $1.2\ \text{in.}^2$ and length 1.3 ft, $BC$ with area $1.8\ \text{in.}^2$ and length 1.6 ft, and $CD$ with area $1.6\ \text{in.}^2$ and length 1.7 ft. Axial loads act as in the figure: 4000 lb pulling at $A$, 9000 lb at $B$ and 2000 lb at $C$ both pushing toward $D$, and 7000 lb pushing at $D$. Find the normal stress in each segment.

![The stepped bar with its loads (a), the free-body diagrams of the cut segments (b) and the axial force diagram (c) (Pytel Sample Problem 1.1).](diagram:sp-bar-segments)`,
    given: ['A_AB = 1.2 in.², A_BC = 1.8 in.², A_CD = 1.6 in.²', 'Loads 4000 lb, 9000 lb, 2000 lb, 7000 lb as in the figure'],
    find: ['σ_AB', 'σ_BC', 'σ_CD'],
    approach: md`Stress needs the **axial force in each segment**, so cut a section in each segment (1, 2, 3 in the figure), draw the FBD of one side and apply $\Sigma F_x=0$ along the bar. Then $\sigma=P/A$ with the area of that segment. Tension positive.`,
    steps: [
      {
        label: 'Check the whole bar',
        work: md`Leftward loads: $4000+7000=11\,000$ lb. Rightward loads: $9000+2000=11\,000$ lb. The bar is in equilibrium, so no support reaction is needed.`,
      },
      {
        label: 'Section 1 (in AB)',
        work: md`FBD of the part to the left of section 1: only the 4000 lb pull at $A$ acts, so $P_{AB}=4000$ lb (tension).`,
      },
      {
        label: 'Section 2 (in BC)',
        work: md`FBD of the part to the left of section 2 carries the 4000 lb pull at $A$ (leftward) and the 9000 lb at $B$ (rightward). Let $P_{BC}$ be the force on the cut face, pushing back leftward onto the segment, as in the figure. Taking right as positive:
$$-4000+9000-P_{BC}=0\ \Rightarrow\ P_{BC}=5000\ \text{lb (compression)}$$`,
      },
      {
        label: 'Section 3 (in CD)',
        work: md`The right-hand side is easier: only the 7000 lb push at $D$ acts there, so $P_{CD}=7000$ lb (compression).

The axial force diagram in the figure shows $+4000$, $-5000$ and $-7000$ lb. The force jumps at $B$, $C$ and $D$, so these stresses are valid only away from those points (Saint Venant).`,
      },
      {
        label: 'Stresses',
        work: md`$$\sigma_{AB}=\frac{4000}{1.2}=3333\ \text{psi (T)},\qquad \sigma_{BC}=\frac{5000}{1.8}=2778\ \text{psi (C)},\qquad \sigma_{CD}=\frac{7000}{1.6}=4375\ \text{psi (C)}$$`,
      },
    ],
    answer: md`$\sigma_{AB}\approx 3330$ psi (T), $\sigma_{BC}\approx 2780$ psi (C), $\sigma_{CD}\approx 4380$ psi (C).`,
    concept: 'The axial force changes at every load and the area at every step, so the stress is found segment by segment. Segment lengths and the material play no part.',
    checkNote: 'Re-computed: 3333.3, 2777.8 and 4375.0 psi. The book rounds to 3330, 2780 and 4380 psi.',
  },
  {
    id: 'ex-u1-inclined',
    topicId: 'u1-axial-stress',
    title: 'Stress on a 30° plane of a bar in tension',
    source: { kind: 'generated' },
    difficulty: 2,
    statement: md`A bar of rectangular section $25\ \text{mm}\times 40\ \text{mm}$ carries an axial tensile force $P=60$ kN. A plane $a$–$a$ is cut at $\theta=30^\circ$ to the cross section, as in the figure. Find the normal and shear stress on this plane, the stresses on the perpendicular plane, and the largest shear stress in the bar.

![Inclined section of an axially loaded bar: the cut at angle theta, the free-body diagram with P cos theta and P sin theta, and the stresses on the plane (Pytel Fig. 1.9, here with P = 60 kN, A = 1000 mm² and theta = 30°).](diagram:inclined-plane)`,
    given: ['P = 60 kN', 'A = 25 × 40 = 1000 mm²', 'θ = 30°'],
    find: ['σ and τ on the 30° plane', 'σ′ and τ′ on the perpendicular plane', 'τ_max'],
    approach: md`Use $\sigma_\theta=(P/A)\cos^2\theta$ and $\tau_\theta=(P/2A)\sin2\theta$, with $\theta+90^\circ$ for the perpendicular plane. First find $P/A$.`,
    steps: [
      { label: 'Axial stress', work: md`$P/A=60\,000\ \text{N}/1000\ \text{mm}^2=60\ \text{MPa}$.` },
      {
        label: 'On the 30° plane',
        work: md`In the free-body diagram the force on the plane is still $P$, split into $P\cos30^\circ$ (normal) and $P\sin30^\circ$ (shear), over the area $A/\cos30^\circ$.
$$\sigma=60\cos^2 30^\circ=60(0.75)=45\ \text{MPa},\qquad \tau=\frac{60}{2}\sin 60^\circ=30(0.8660)=25.98\ \text{MPa}$$`,
      },
      {
        label: 'On the perpendicular plane (θ + 90° = 120°)',
        work: md`$$\sigma'=60\sin^2 30^\circ=60(0.25)=15\ \text{MPa},\qquad \tau'=-\frac{60}{2}\sin60^\circ=-25.98\ \text{MPa}$$
Checks: $\sigma+\sigma'=45+15=60=P/A$, and $|\tau'|=|\tau|$ (complementary).`,
      },
      { label: 'Largest shear', work: md`$\tau_{max}=P/2A=30$ MPa, on planes at $45^\circ$.` },
    ],
    answer: md`$\sigma=45$ MPa, $\tau=25.98$ MPa on the 30° plane; $\sigma'=15$ MPa, $\tau'=-25.98$ MPa on the perpendicular plane; $\tau_{max}=30$ MPa at 45°.`,
    concept: 'One axial force gives a whole family of normal and shear stresses, depending on the plane. The normal stresses on perpendicular planes always add up to P/A.',
    checkNote: 'Re-computed in Python: 45.000, 25.981 and 15.000 MPa.',
  },
]

export const questions: Question[] = [
  {
    id: 'q-u1-as-mcq1',
    topicId: 'u1-axial-stress',
    type: 'mcq',
    difficulty: 1,
    prompt: 'A bar is loaded in pure axial tension. On which plane is the shear stress largest?',
    options: ['On the cross section (θ = 0)', 'On a plane at 45° to the axis', 'On a plane parallel to the axis (θ = 90°)', 'Shear stress is zero on every plane'],
    answer: 1,
    solution: md`$\tau_\theta=(P/2A)\sin2\theta$ is largest when $\sin2\theta=1$, that is $\theta=45^\circ$, giving $\tau_{max}=P/2A$. It is zero at $\theta=0$ and $\theta=90^\circ$.`,
    source: { kind: 'textbook', ref: '§1.3c', page: 7 },
  },
  {
    id: 'q-u1-as-mcq2',
    topicId: 'u1-axial-stress',
    type: 'mcq',
    difficulty: 1,
    prompt: 'A 10 kN axial force acts on a bar of cross-section 100 mm². What is the maximum shear stress in the bar?',
    options: ['25 MPa', '50 MPa', '100 MPa', '200 MPa'],
    answer: 1,
    solution: md`$\tau_{max}=P/2A=10\,000/(2\times100)=50$ MPa (the normal stress $P/A$ is 100 MPa).`,
    source: { kind: 'generated' },
  },
  {
    id: 'q-u1-as-short1',
    topicId: 'u1-axial-stress',
    type: 'short',
    difficulty: 1,
    prompt: 'Name the four components of the internal force system on a cut section and say what deformation each one produces.',
    source: { kind: 'textbook', ref: '§1.2', page: 3 },
    solution: md`Cutting a body and taking the free-body diagram of one side gives, at the section centroid, a resultant force and a resultant couple. Each splits into a component normal to the section and one in its plane:

- **Normal force P**: elongation or shortening.
- **Shear force V**: sliding of one segment relative to the other.
- **Torque T**: twisting.
- **Bending moment M**: bending.

![Deformations produced by P, V, T and M (Pytel Fig. 1.4).](diagram:internal-deformations)`,
  },
  {
    id: 'q-u1-as-conc1',
    topicId: 'u1-axial-stress',
    type: 'conceptual',
    difficulty: 2,
    prompt: 'State Saint Venant’s principle. A strip of width b is pulled by a concentrated force. At what distance from the load can σ = P/A be used, and why does this principle justify replacing loads by their resultants?',
    source: { kind: 'textbook', ref: '§1.3b', page: 5 },
    solution: md`**Principle.** The difference between the effects of two different but statically equivalent loads becomes very small at sufficiently large distances from the load.

**Strip.** The stress is far from uniform close to the load (peak $2.58P/A$ at $0.5b$, $1.15P/A$ at $1.5b$) but by $2.5b$ it is within 0.2 % of $P/A$, so $\sigma=P/A$ is good from about $2.5b$ onward.

![Stress distribution in a strip under a concentrated force at 0.5b, 1.5b and 2.5b from the load (Pytel Fig. 1.7).](diagram:strip-stress)

**Why it matters.** Real loads and supports are rarely uniform. Because only the resultant matters far from the load, we may replace a complicated load by its resultant and use $P/A$ on sections away from the ends. The same applies to holes and grooves, whose effect stays local.`,
  },
  {
    id: 'q-u1-as-num1',
    topicId: 'u1-axial-stress',
    type: 'numerical',
    difficulty: 2,
    prompt: md`An axial force $P=48$ kN acts on a bar of cross-sectional area $600\ \text{mm}^2$. For a plane at $\theta=35^\circ$ to the cross section find the normal and shear stress, and the stresses on the perpendicular plane.`,
    source: { kind: 'generated' },
    solution: md`The geometry is that of the inclined-section figure, with $\theta=35^\circ$:

![Inclined section a-a at angle theta, its free-body diagram and the stresses on it (Pytel Fig. 1.9).](diagram:inclined-plane)

$P/A=48\,000/600=80$ MPa.

$$\sigma=80\cos^2 35^\circ=53.68\ \text{MPa},\qquad \tau=40\sin70^\circ=37.59\ \text{MPa}$$

Perpendicular plane ($\theta+90^\circ$): $\sigma'=80\sin^2 35^\circ=26.32$ MPa, $\tau'=-37.59$ MPa.

Check: $53.68+26.32=80=P/A$.`,
  },
  {
    id: 'q-u1-as-num2',
    topicId: 'u1-axial-stress',
    type: 'numerical',
    difficulty: 2,
    prompt: md`A tension bar of area $400\ \text{mm}^2$ is made of a material with allowable normal stress $150$ MPa and allowable shear stress $80$ MPa. Find the largest axial force $P$ it can carry.`,
    source: { kind: 'generated' },
    solution: md`The bar must satisfy both limits, and the shear is largest on the 45° plane:

![The 45° plane carries the maximum shear P/2A; the cross section carries the maximum normal stress P/A (Pytel Fig. 1.9).](diagram:inclined-plane)

- Normal stress governs: $P/A\le150$ gives $P\le150\times400=60\,000$ N $=60$ kN.
- Shear governs: $P/2A\le80$ gives $P\le2\times80\times400=64\,000$ N $=64$ kN.

The smaller value controls: **$P_{max}=60$ kN** (normal stress governs).`,
  },
]

export const formulas: Formula[] = [
  {
    id: 'f-u1-normal-stress',
    topicId: 'u1-axial-stress',
    name: 'Average normal stress, axial load',
    latex: '\\sigma=\\dfrac{P}{A}',
    vars: [
      { sym: '\\sigma', meaning: 'normal stress', unit: 'Pa (N/m²), MPa' },
      { sym: 'P', meaning: 'axial force in the segment (tension +)', unit: 'N' },
      { sym: 'A', meaning: 'cross-sectional area at the section', unit: 'm², mm²' },
    ],
    conditions: 'Centroidal load; section away from loads and abrupt changes of section (Saint Venant).',
    meaning: 'The force in a segment divided by its area. Segment length and material do not enter.',
    important: true,
    ref: { chapter: 1, section: 'Eq. 1.4', pages: '4' },
  },
  {
    id: 'f-u1-shear-stress',
    topicId: 'u1-axial-stress',
    name: 'Average shear stress',
    latex: '\\tau=\\dfrac{V}{A}',
    vars: [
      { sym: '\\tau', meaning: 'shear stress', unit: 'Pa, MPa' },
      { sym: 'V', meaning: 'shear force on the section', unit: 'N' },
      { sym: 'A', meaning: 'area resisting the shear', unit: 'm², mm²' },
    ],
    conditions: 'Uniform distribution over the area; otherwise this is the average.',
    meaning: 'The shear force divided by the area it acts on.',
    ref: { chapter: 1, section: 'Eq. 1.3', pages: '4' },
  },
  {
    id: 'f-u1-inclined',
    topicId: 'u1-axial-stress',
    name: 'Stresses on an inclined plane (axial load)',
    latex: '\\sigma_\\theta=\\dfrac{P}{A}\\cos^2\\theta,\\qquad \\tau_\\theta=\\dfrac{P}{2A}\\sin 2\\theta',
    vars: [
      { sym: '\\theta', meaning: 'angle of the plane to the cross section', unit: 'deg' },
      { sym: 'P/A', meaning: 'axial stress on the cross section', unit: 'MPa' },
    ],
    conditions: 'Axially loaded prismatic bar, plane section at θ to the cross section.',
    meaning: 'Normal stress is largest (P/A) at θ = 0; shear stress is largest (P/2A) at θ = 45°.',
    important: true,
    related: ['f-u1-normal-stress'],
    ref: { chapter: 1, section: 'Eq. 1.5', pages: '6' },
  },
  {
    id: 'f-u1-complementary',
    topicId: 'u1-axial-stress',
    name: 'Complementary stresses',
    latex: '\\sigma^{\\prime}=\\dfrac{P}{A}\\sin^2\\theta,\\qquad \\tau^{\\prime}=-\\tau',
    vars: [
      { sym: '\\sigma^{\\prime}', meaning: 'normal stress on the perpendicular plane', unit: 'MPa' },
      { sym: '\\tau^{\\prime}', meaning: 'shear stress on the perpendicular plane', unit: 'MPa' },
    ],
    conditions: 'Mutually perpendicular planes through the same point.',
    meaning: 'Shear stresses on perpendicular planes are equal and opposite; the normal stresses add up to P/A.',
    related: ['f-u1-inclined'],
    ref: { chapter: 1, section: 'Eqs. 1.6–1.7', pages: '7' },
  },
]
