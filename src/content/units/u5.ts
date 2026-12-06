import type { Formula, Question, Topic, WorkedExample } from '../types'

const md = String.raw

/* =============================================================================
 * UNIT 5 · Columns and struts; springs
 * Sources: Pytel Ch. 10 §10.1–10.3 (Euler, effective length, slenderness, limit of validity);
 * Ryder Ch. XIV §14.10–14.11 (Rankine–Gordon, Johnson's parabolic formula) and Ch. XIII
 * (springs, incl. the flat spiral spring §13.4); Khurmi Ch. 22 (leaf and helical springs) and
 * Ch. 25 (end conditions, Rankine, Johnson); the teacher's Unit 5 slides (helical and leaf
 * springs, series and parallel).
 * Paper links: Nov 2018 Q6(a) = Nov 2019 Q4(a) (Al bar, fixed–free); Nov 2024 Q4(b) (tube);
 * Euler derivation: Nov 2018 Q7, Nov 2019 Q5(a), Nov 2024 Q5(b); Dec 2025 Q10 = Pytel Prob.
 * 10.4; Dec 2025 Q11 = Pytel Prob. 10.11.
 * ========================================================================== */

export const topics: Topic[] = [
  {
    id: 'u5-euler',
    unitId: 'u5',
    title: 'Columns: failure, Euler’s formula and end conditions',
    summary:
      'Short, intermediate and long columns; critical (buckling) load; Euler’s formula derived for pinned ends; effective length for the four standard end conditions; slenderness ratio and the limit of Euler’s formula.',
    syllabusPhrases: ['Columns of different end conditions', 'failure of columns', 'Euler’s formula'],
    coverage: 'full',
    highlighted: true,
    refs: [
      { chapter: 10, section: '§10.1–10.3', pages: '371–377' },
      { book: 'khurmi', chapter: 25, section: '§25.1–25.13', pages: '528–537' },
    ],
    sections: [
      {
        id: 'failure',
        title: 'How columns fail (§10.1)',
        body: md`A **column** (or **strut**, when it is not vertical) is a member carrying an axial compressive load.

- **Short columns** fail by **crushing**: the stress reaches the crushing (yield) stress, $P=\sigma_cA$.
- **Long columns** fail by **buckling**. At a critical load the straight shape becomes unstable, and the column bows sideways and collapses, often at a stress far below yield.
- **Intermediate columns** fail by a combination of the two. They are designed with empirical formulas (Rankine, Johnson).

![Buckling of a slender column under axial load (Pytel Fig. 10.1).](diagram:col-buckling)`,
      },
      {
        id: 'critical',
        title: 'Critical load and Euler’s formula (§10.2)',
        body: md`The **critical load** $P_{cr}$ is the largest axial load the column can carry and still stay straight. At $P_{cr}$ the column can be held in a slightly bent shape with no lateral load at all, so its lateral stiffness is zero.

![(a)–(c): as the end couples are removed, the axial load alone holds the deflected shape once it reaches P_cr (Pytel Fig. 10.2).](diagram:col-critical)

**Assumptions** (Khurmi §25.4): the column is initially straight and the load exactly axial; the material is homogeneous, isotropic and linear-elastic (stress below the proportional limit); the column is long, so it fails by buckling alone and the direct compression is ignored; deflections are small, and the self-weight is neglected.

For a column pinned at both ends, the bending moment at height $x$ is $M=Pv$ (Fig. 10.3), so $EI\,v''=-Pv$:
$$\frac{d^2v}{dx^2}+\frac{P}{EI}v=0\ \Rightarrow\ v=C_1\sin\sqrt{\tfrac{P}{EI}}\,x+C_2\cos\sqrt{\tfrac{P}{EI}}\,x$$
$v(0)=0$ gives $C_2=0$. $v(L)=0$ with $C_1\ne0$ needs $\sqrt{P/EI}\,L=n\pi$. The smallest non-zero load is **Euler’s formula**:
$$P_{cr}=\frac{\pi^2EI}{L^2}$$
Here $I$ is the **least** second moment of area: the column buckles about the axis of least resistance.

![Pinned column in its buckled shape, and the free-body diagram for M = Pv (Pytel Fig. 10.3).](diagram:col-euler-fbd)

![The first three mode shapes, n = 1, 2, 3; the higher ones need bracing at the midpoint or third points (Pytel Fig. 10.4).](diagram:col-modes-n)`,
      },
      {
        id: 'ends',
        title: 'End conditions and effective length',
        body: md`For other supports, $P_{cr}=\pi^2EI/L_e^2$, where the **effective length** $L_e$ is the length of the equivalent pinned column: the distance between points of zero moment (inflection points) of the buckled shape.

| End conditions | $L_e$ | $P_{cr}$ | Compared with pinned |
|---|---|---|---|
| Both ends pinned (hinged) | $L$ | $\pi^2EI/L^2$ | 1 |
| One end fixed, other free | $2L$ | $\pi^2EI/4L^2$ | ¼ |
| Both ends fixed | $L/2$ | $4\pi^2EI/L^2$ | 4 |
| One end fixed, other pinned | $0.7L$ (exactly $L/\sqrt{2}$ in Khurmi’s approximate analysis; $0.699L$ exact) | $\approx 2\pi^2EI/L^2$ | ≈ 2 |

![Mode shapes computed from the elastic-curve solutions, with the effective length between the points of zero moment (computed).](diagram:col-end-conditions)

![Fixed ends: the middle half, between the inflection points at L/4, is a pinned column of length L/2 (Pytel Fig. 10.5).](diagram:col-fixed-fixed)

![A cantilever column is the lower half of a pinned column of length 2L (Pytel Fig. 10.6).](diagram:col-cantilever)

![Propped cantilever: L_e ≈ 0.7L, from the inflection point to the pin (Pytel Fig. 10.7).](diagram:col-propped)`,
      },
      {
        id: 'slenderness',
        title: 'Slenderness ratio and the limit of Euler’s formula (§10.3)',
        body: md`With $I=Ak^2$ ($k$ = least radius of gyration):
$$\sigma_{cr}=\frac{P_{cr}}{A}=\frac{\pi^2E}{(L_e/k)^2}$$
$L_e/k$ is the **slenderness ratio**. Euler’s formula holds only while $\sigma_{cr}$ stays below the proportional limit (or crushing stress). Setting $\sigma_{cr}=\sigma_{pl}$ gives the limiting slenderness:
$$\left(\frac{L_e}{k}\right)_{lim}=\pi\sqrt{\frac{E}{\sigma_{pl}}}$$
For steel with $E=200$ GPa and $\sigma_{pl}=200$ MPa this is about 100 (Pytel). With Khurmi’s crushing stress of 320 MPa it is about 80. Below this, Euler **over-predicts** the strength, and an empirical formula is used.

![Critical stress against slenderness ratio for structural steel: below L_e/r = 100, Euler’s curve is not meaningful (Pytel Fig. 10.8).](diagram:col-sigma-cr)

$P_{cr}$ depends only on $E$ and the geometry, not on strength: a high-strength steel column buckles at the same load as a mild steel one. A working load is $P_{cr}$ divided by a factor of safety.`,
      },
    ],
    derivations: [
      {
        id: 'd-u5-euler-pinned',
        title: 'Euler’s critical load, both ends pinned (Nov 2018 Q7, Nov 2019 Q5 a, Nov 2024 Q5 b)',
        goal: md`Show that a column of length $L$, pinned at both ends, buckles at $P_{cr}=\pi^2EI/L^2$.`,
        assumptions: ['Initially straight, load axial', 'Linear-elastic, homogeneous, isotropic', 'Small deflections; buckling only, direct stress ignored'],
        steps: [
          { math: 'M=P\\,v', why: 'Moment at height x from the free-body diagram of the deflected column (Pytel Fig. 10.3 b).' },
          { math: 'EI\\frac{d^2v}{dx^2}=-Pv\\ \\Rightarrow\\ \\frac{d^2v}{dx^2}+\\alpha^2v=0,\\ \\alpha^2=\\frac{P}{EI}', why: 'Elastic curve; the moment Pv bends the column back towards the axis.' },
          { math: 'v=C_1\\sin\\alpha x+C_2\\cos\\alpha x', why: 'General solution.' },
          { math: 'v(0)=0\\Rightarrow C_2=0;\\quad v(L)=0\\Rightarrow C_1\\sin\\alpha L=0', why: 'Both ends are pinned.' },
          { math: '\\alpha L=n\\pi\\ \\Rightarrow\\ P=\\frac{n^2\\pi^2EI}{L^2}', why: 'C₁ ≠ 0 for a bent shape.' },
        ],
        result: 'P_{cr}=\\dfrac{\\pi^2EI}{L^2}\\quad(n=1),\\qquad v=C_1\\sin\\dfrac{\\pi x}{L}',
        ref: { chapter: 10, section: '§10.2b', pages: '373–374' },
      },
      {
        id: 'd-u5-euler-cantilever',
        title: 'Euler’s critical load, one end fixed and the other free',
        goal: md`Show that $P_{cr}=\pi^2EI/4L^2$ for a cantilever column.`,
        assumptions: ['Fixed at x = 0, free top deflects by a', 'Same assumptions as the pinned case'],
        steps: [
          { math: 'M=P(a-v)\\ \\Rightarrow\\ EIv\'\'=P(a-v)', why: 'At height x the load, offset a − v from the section, bends it.' },
          { math: 'v\'\'+\\alpha^2v=\\alpha^2a\\ \\Rightarrow\\ v=a+C_1\\sin\\alpha x+C_2\\cos\\alpha x', why: 'Particular solution v = a.' },
          { math: 'v(0)=0\\Rightarrow C_2=-a;\\quad v\'(0)=0\\Rightarrow C_1=0', why: 'Fixed base: no deflection or slope.' },
          { math: 'v(L)=a\\Rightarrow a\\cos\\alpha L=0\\Rightarrow \\alpha L=\\frac{\\pi}{2}', why: 'The top deflects by a; smallest root.' },
        ],
        result: 'P_{cr}=\\dfrac{\\pi^2EI}{4L^2}\\quad(L_e=2L)',
        ref: { book: 'khurmi', chapter: 25, section: '§25.8', pages: '531–532' },
      },
    ],
    keyPoints: [
      'Short columns crush, long columns buckle, intermediate columns do a bit of both.',
      'Euler: Pcr = π²EI/Le², with I the least second moment of area.',
      'Le: pinned–pinned L; fixed–free 2L; fixed–fixed L/2; fixed–pinned 0.7L.',
      'Pcr relative to pinned: ¼ (fixed–free), 4 (fixed–fixed), ≈ 2 (fixed–pinned).',
      'σcr = π²E/(Le/k)²; Le/k is the slenderness ratio, k = √(I/A) the least radius of gyration.',
      'Euler is valid only if σcr < σpl: Le/k > π√(E/σpl) (≈ 100 for steel in Pytel, ≈ 80 in Khurmi).',
      'Pcr depends on E and geometry, not on strength.',
    ],
    misconceptions: [
      'Use the least I (weak axis) unless bracing or end conditions differ between the two planes; then check both planes with their own Le.',
      'A cantilever column has Le = 2L, not L/2.',
      'Euler gives the failure load; divide by the factor of safety for the working load.',
      'For a short column Euler gives a load above the crushing load: it is not valid there.',
    ],
    flashcards: [
      { id: 'fc-u5-e1', front: 'Euler’s critical load?', back: 'Pcr = π²EI/Le².' },
      { id: 'fc-u5-e2', front: 'Effective length, one end fixed and the other free?', back: 'Le = 2L.' },
      { id: 'fc-u5-e3', front: 'Effective length, both ends fixed?', back: 'Le = L/2 (Pcr four times the pinned value).' },
      { id: 'fc-u5-e4', front: 'Effective length, one end fixed and the other pinned?', back: 'Le ≈ 0.7L (Pcr ≈ 2π²EI/L²).' },
      { id: 'fc-u5-e5', front: 'Slenderness ratio?', back: 'Le/k, with k = √(I/A) the least radius of gyration.' },
      { id: 'fc-u5-e6', front: 'Limit of Euler’s formula?', back: 'σcr = π²E/(Le/k)² must not exceed σpl, i.e. Le/k > π√(E/σpl).' },
    ],
    diagrams: ['col-buckling', 'col-critical', 'col-euler-fbd', 'col-modes-n', 'col-end-conditions', 'col-fixed-fixed', 'col-cantilever', 'col-propped', 'col-sigma-cr', 'col-p1011'],
  },
  {
    id: 'u5-empirical',
    unitId: 'u5',
    title: 'Rankine–Gordon and Johnson’s formulas',
    summary: 'Empirical formulas for columns of any length: Rankine–Gordon (combining crushing and Euler), Johnson’s parabolic and straight-line formulas, and their constants.',
    syllabusPhrases: ['Rankine-Gordon’s formula', 'Johnson’s empirical formula'],
    coverage: 'partial',
    coverageNote: 'Not in Pytel by these names (Pytel uses the AISC formulas). Written from Ryder §14.10–14.11 and Khurmi §25.14–25.18.',
    highlighted: true,
    refs: [
      { book: 'ryder', chapter: 14, section: '§14.10–14.11', pages: '247–250' },
      { book: 'khurmi', chapter: 25, section: '§25.14–25.18', pages: '541–547' },
    ],
    sections: [
      {
        id: 'rankine',
        title: 'Rankine–Gordon formula',
        supplementary: true,
        body: md`> [!SUPP] From Ryder and Khurmi
> Pytel designs intermediate columns with the AISC formulas instead; the syllabus asks for Rankine–Gordon and Johnson, which are in Ryder Ch. XIV and Khurmi Ch. 25.

Rankine combined the crushing load $P_c=\sigma_cA$ and the Euler load $P_E$:
$$\frac{1}{P_R}=\frac{1}{P_c}+\frac{1}{P_E}$$
For a **short** column $P_E$ is huge, so $P_R\approx P_c$. For a **long** column $P_c\gg P_E$, so $P_R\approx P_E$. In between, it blends the two. Substituting $P_E=\pi^2EAk^2/L_e^2$:
$$P_R=\frac{\sigma_cA}{1+a\left(\dfrac{L_e}{k}\right)^2},\qquad a=\frac{\sigma_c}{\pi^2E}\ (\text{Rankine’s constant, found by experiment})$$

| Material | $\sigma_c$ (MPa) | $a$, pinned ends |
|---|---|---|
| Mild steel | 320 | 1/7500 |
| Wrought iron | 250 | 1/9000 |
| Cast iron | 550 | 1/1600 |
| Timber | 35–40 | 1/3000 (Ryder), 1/750 (Khurmi) |

The constants are for **pinned ends** with $L_e$ the effective length. Ryder also tabulates fixed-end values (four times smaller, e.g. 1/30 000 for mild steel) to use with the actual length. A factor of safety can be put into $\sigma_c$, making it a working stress.

![P/A against L_e/k for mild steel: Euler (dashed where it exceeds σc), Rankine–Gordon and Johnson’s parabola (computed with E = 208 GPa, σc = 320 MPa, a = 1/7500; Johnson σc = 290 MPa, b = 0.00003).](diagram:col-curves)`,
      },
      {
        id: 'johnson',
        title: 'Johnson’s formulas',
        supplementary: true,
        body: md`**Parabolic formula** (Ryder §14.11):
$$P=\sigma_cA\left[1-b\left(\frac{L_e}{k}\right)^2\right]$$
For mild steel, Ryder gives $\sigma_c=290$ MPa, and $b=0.00003$ for pinned ends or $0.00002$ for fixed ends. The parabola starts at $\sigma_c$ for a very short column and meets Euler’s curve tangentially at $L_e/k=\sqrt{1/2b}$ (≈ 129 here). Use Euler beyond that point.

**Straight-line formula** (Khurmi §25.17): $P=\sigma_cA\left[1-n\dfrac{L_e}{k}\right]$, with, for example, $n=0.0053$ for mild steel.

Khurmi notes that both of Johnson’s formulas are “rarely used these days”; they are kept for their academic importance.`,
      },
    ],
    keyPoints: [
      'Rankine–Gordon: 1/P = 1/Pc + 1/PE, i.e. P = σcA/[1 + a(Le/k)²], a = σc/π²E.',
      'Short column: Rankine → σcA (crushing). Long column: Rankine → Euler.',
      'Mild steel σc = 320 MPa, a = 1/7500; cast iron 550 MPa, 1/1600 (pinned ends).',
      'Johnson’s parabola: P = σcA[1 − b(Le/k)²], tangent to Euler at Le/k = √(1/2b).',
      'Johnson’s straight line: P = σcA[1 − n(Le/k)].',
    ],
    misconceptions: [
      'Rankine’s constant a depends on the end conditions; with the pinned-end constant, use the effective length.',
      'Do not use Johnson’s parabola beyond its tangent point with Euler.',
    ],
    flashcards: [
      { id: 'fc-u5-r1', front: 'Rankine–Gordon formula?', back: 'P = σcA / [1 + a(Le/k)²].' },
      { id: 'fc-u5-r2', front: 'Rankine’s constant a in terms of σc and E?', back: 'a = σc/(π²E).' },
      { id: 'fc-u5-r3', front: 'Rankine’s constant for mild steel and cast iron?', back: '1/7500 (σc = 320 MPa) and 1/1600 (σc = 550 MPa), pinned ends.' },
      { id: 'fc-u5-r4', front: 'Johnson’s parabolic formula?', back: 'P = σcA[1 − b(Le/k)²].' },
    ],
    diagrams: ['col-curves'],
  },
  {
    id: 'u5-springs',
    unitId: 'u5',
    title: 'Springs: close-coiled helical, leaf and flat spiral',
    summary:
      'Spring terms (index, stiffness); close-coiled helical spring under axial load (shear stress, deflection, stiffness, energy); springs in series and parallel; semi- and quarter-elliptic leaf springs; flat spiral springs.',
    syllabusPhrases: ['Deflection of springs', 'Close-coiled helical spring', 'spiral and leaf springs'],
    coverage: 'partial',
    coverageNote: 'Springs are not in Pytel. Written from the teacher’s slides, Khurmi Ch. 22 and Ryder Ch. XIII (the only one of the books with the flat spiral spring).',
    highlighted: true,
    refs: [
      { book: 'notes', chapter: 5, pages: '1–13' },
      { book: 'khurmi', chapter: 22, pages: '481–496' },
      { book: 'ryder', chapter: 13, pages: '225–235' },
    ],
    sections: [
      {
        id: 'terms',
        title: 'Terms',
        supplementary: true,
        body: md`> [!SUPP] Not in Pytel
> From the teacher’s Unit 5 slides, Khurmi Ch. 22 and Ryder Ch. XIII.

A **spring** is an elastic element that deforms under load and recovers when the load is removed: it absorbs shock, stores energy, keeps a force between parts, or measures force.

- **Bending springs** (leaf springs) store energy in bending. **Torsion springs** (close-coiled helical) store it in twisting of the wire.
- $D$ = mean coil diameter, $d$ = wire diameter, $R=D/2$, $n$ = number of active coils.
- **Spring index** $C=D/d$.
- **Stiffness** (spring rate) $k=W/\delta$, in N/mm: the load per unit deflection.`,
      },
      {
        id: 'helical',
        title: 'Close-coiled helical spring under axial load',
        supplementary: true,
        body: md`The coils are so close (helix angle below about 10°) that each section of the wire is in **pure torsion**. The torque is $T=WR=WD/2$ (slides 5–7, Khurmi §22.11).

**Shear stress** (torsion of the wire, $T=\frac{\pi}{16}\tau d^3$):
$$\tau=\frac{16WR}{\pi d^3}=\frac{8WD}{\pi d^3}$$
**Deflection.** The wire has length $l=\pi Dn$, so its twist is $\theta=\dfrac{Tl}{GJ}=\dfrac{(WD/2)(\pi Dn)}{G\pi d^4/32}=\dfrac{16WD^2n}{Gd^4}$. The load moves by $\delta=R\theta$:
$$\delta=\frac{8WD^3n}{Gd^4}=\frac{64WR^3n}{Gd^4}$$
**Stiffness and energy:**
$$k=\frac{W}{\delta}=\frac{Gd^4}{8D^3n},\qquad U=\tfrac12W\delta=\frac{4W^2D^3n}{Gd^4}$$

![Close-coiled helical spring: the axial load W makes a torque T = WR on every section of the wire (drawn for this desk).](diagram:spring-helical)`,
      },
      {
        id: 'combination',
        title: 'Springs in series and in parallel',
        supplementary: true,
        body: md`- **Series**: each spring carries the same load $W$, and the deflections add: $\delta=\delta_1+\delta_2$, so $\dfrac1k=\dfrac1{k_1}+\dfrac1{k_2}$, i.e. $k=\dfrac{k_1k_2}{k_1+k_2}$.
- **Parallel**: each spring has the same deflection, and the loads add: $W=W_1+W_2$, so $k=k_1+k_2$.

Concentric springs compressed between the same plates are in parallel. They share the load in proportion to their stiffness.

![Springs in series and in parallel (drawn for this desk).](diagram:spring-systems)`,
      },
      {
        id: 'leaf',
        title: 'Leaf (laminated, carriage) springs',
        supplementary: true,
        body: md`$n$ leaves of width $b$ and thickness $t$ are stacked, with the lengths graded so that the spring is nearly of **uniform strength**. The leaves are bent to the same radius and straighten out under the design load.

**Semi-elliptic** (simply supported, span $l$, central load $W$, Khurmi §22.7). The central moment $Wl/4$ is shared by the $n$ leaves, each resisting $\sigma bt^2/6$:
$$\sigma=\frac{3Wl}{2nbt^2},\qquad \delta=\frac{\sigma l^2}{4Et}=\frac{3Wl^3}{8Enbt^3}$$
The deflection follows from the leaf’s radius, $\delta=l^2/8R$ and $R=Et/2\sigma$.

**Quarter-elliptic** (cantilever, length $l$, end load $W$, §22.8):
$$\sigma=\frac{6Wl}{nbt^2},\qquad \delta=\frac{6Wl^3}{Enbt^3}$$
In these formulas $l$ is the **full span** (semi-elliptic) or the **length** (quarter-elliptic), as in Khurmi and Ryder.

![Semi-elliptic leaf spring with the load W at the centre and W/2 at each eye (drawn for this desk).](diagram:spring-leaf)`,
      },
      {
        id: 'spiral',
        title: 'Flat spiral springs (Ryder §13.4)',
        supplementary: true,
        body: md`A thin strip ($b\times t$, length $l$) is wound into a spiral in one plane, pinned at its outer end and wound up by a torque $T$ on the spindle, as in clockwork. Treating the spiral as a uniform disc and using Castigliano’s theorem, Ryder finds:
$$\theta=\frac{1.25\,Tl}{EI},\quad I=\frac{bt^3}{12},\qquad U=\tfrac12T\theta=\frac{1.25\,T^2l}{2EI}$$
The bending moment is largest at the outer end, where it equals $2T$. So
$$\sigma_{max}=\frac{2T}{Z}=\frac{12T}{bt^2}$$

![Flat spiral spring wound by T on the spindle, pinned at its outer end O (drawn for this desk).](diagram:spring-spiral)`,
      },
    ],
    derivations: [
      {
        id: 'd-u5-helical',
        title: 'Deflection of a close-coiled helical spring',
        goal: md`Show that $\delta=\dfrac{8WD^3n}{Gd^4}$ and $k=\dfrac{Gd^4}{8D^3n}$.`,
        assumptions: ['Helix angle small, so each wire section is in pure torsion', 'Direct shear and curvature of the wire neglected'],
        steps: [
          { math: 'T=W\\frac{D}{2}', why: 'Moment of the axial load about the wire’s section.' },
          { math: 'l=\\pi Dn,\\quad J=\\frac{\\pi d^4}{32}', why: 'Wire length for n coils; polar moment of the wire.' },
          { math: '\\theta=\\frac{Tl}{GJ}=\\frac{16WD^2n}{Gd^4}', why: 'Twist of the wire, T/J = Gθ/l.' },
          { math: '\\delta=\\frac{D}{2}\\theta', why: 'The load end moves by R θ.' },
        ],
        result: '\\delta=\\dfrac{8WD^3n}{Gd^4},\\qquad k=\\dfrac{W}{\\delta}=\\dfrac{Gd^4}{8D^3n}',
        ref: { book: 'notes', chapter: 5, pages: '5–7' },
      },
    ],
    keyPoints: [
      'Spring index C = D/d; stiffness k = W/δ.',
      'Close-coiled: τ = 8WD/πd³; δ = 8WD³n/Gd⁴; k = Gd⁴/8D³n; U = ½Wδ.',
      'Series: 1/k = 1/k₁ + 1/k₂ (same load). Parallel: k = k₁ + k₂ (same deflection).',
      'Semi-elliptic leaf: σ = 3Wl/2nbt², δ = 3Wl³/8Enbt³ (l = span).',
      'Quarter-elliptic leaf: σ = 6Wl/nbt², δ = 6Wl³/Enbt³.',
      'Flat spiral (pinned outer end): θ = 1.25Tl/EI, σmax = 12T/bt², U = ½Tθ.',
    ],
    misconceptions: [
      'Use the mean coil diameter D, not the outside diameter, in the helical spring formulas.',
      'Helical springs store energy in torsion of the wire (use G); leaf and spiral springs in bending (use E).',
      'In the leaf-spring formulas, l is the full span of the semi-elliptic spring.',
    ],
    flashcards: [
      { id: 'fc-u5-s1', front: 'Deflection of a close-coiled helical spring?', back: 'δ = 8WD³n/(Gd⁴).' },
      { id: 'fc-u5-s2', front: 'Maximum shear stress in a close-coiled helical spring?', back: 'τ = 8WD/(πd³) = 16WR/(πd³).' },
      { id: 'fc-u5-s3', front: 'Stiffness of a close-coiled helical spring?', back: 'k = Gd⁴/(8D³n).' },
      { id: 'fc-u5-s4', front: 'Two springs in series?', back: '1/k = 1/k₁ + 1/k₂: same load, deflections add.' },
      { id: 'fc-u5-s5', front: 'Semi-elliptic leaf spring deflection?', back: 'δ = 3Wl³/(8Enbt³).' },
      { id: 'fc-u5-s6', front: 'Flat spiral spring, wind-up angle and maximum stress?', back: 'θ = 1.25Tl/EI; σmax = 12T/bt².' },
    ],
    diagrams: ['spring-helical', 'spring-systems', 'spring-leaf', 'spring-spiral'],
  },
]

export const examples: WorkedExample[] = [
  {
    id: 'ex-u5-al-bar',
    topicId: 'u5-euler',
    title: 'Euler load of a fixed–free aluminium bar (Nov 2018 Q6 a, Nov 2019 Q4 a)',
    source: { kind: 'generated' },
    difficulty: 1,
    statement: md`An aluminium bar of rectangular section 30 mm × 60 mm and length 2 m is fixed at its base and free at the top. Find the Euler buckling load. $E=70$ GPa.

![Fixed–free column: L_e = 2L (computed mode shape).](diagram:col-cantilever-modes)`,
    given: ['b × h = 30 × 60 mm', 'L = 2 m, fixed–free', 'E = 70 GPa'],
    find: ['P_cr'],
    approach: md`Fixed–free gives $L_e=2L$. Buckling is about the weak axis, so use the least $I$.`,
    steps: [
      { label: 'Least I', work: md`$I_{min}=\dfrac{60(30)^3}{12}=135\,000$ mm⁴ (the 30 mm side bends). The other axis has $I=540\,000$ mm⁴.` },
      { label: 'Effective length', work: md`$L_e=2(2000)=4000$ mm.` },
      { label: 'Euler', work: md`$P_{cr}=\dfrac{\pi^2(70\,000)(135\,000)}{4000^2}=5829$ N $=5.83$ kN.` },
      { label: 'Validity', work: md`$\sigma_{cr}=5829/1800=3.24$ MPa, far below any yield stress of aluminium. $k=\sqrt{135\,000/1800}=8.66$ mm and $L_e/k=462$: a very long column, so Euler applies.` },
    ],
    answer: md`$P_{cr}=5.83$ kN.`,
    concept: 'Use the effective length for the end conditions and the least second moment of area.',
    checkNote: 'Computed by the column solver (euler).',
  },
  {
    id: 'ex-u5-tube',
    topicId: 'u5-euler',
    title: 'Pin-ended aluminium tube (Nov 2024 Q4 b)',
    source: { kind: 'generated' },
    difficulty: 1,
    statement: md`A pin-ended aluminium strut is a tube 3 m long with outer diameter 100 mm and wall thickness 10 mm. Find the Euler buckling load. $E=80$ GPa.

![Pinned–pinned column, L_e = L (computed mode shape).](diagram:col-pinned-modes)`,
    given: ['D = 100 mm, t = 10 mm (d = 80 mm)', 'L = 3 m, pinned–pinned', 'E = 80 GPa'],
    find: ['P_cr'],
    approach: md`A tube has the same $I$ about every diameter. $L_e=L$.`,
    steps: [
      { label: 'Section', work: md`$I=\dfrac{\pi}{64}(100^4-80^4)=2.898\times10^6$ mm⁴, $A=\dfrac{\pi}{4}(100^2-80^2)=2827$ mm², $k=\sqrt{I/A}=32.0$ mm.` },
      { label: 'Euler', work: md`$P_{cr}=\dfrac{\pi^2(80\,000)(2.898\times10^6)}{3000^2}=254\,300$ N $=254$ kN.` },
      { label: 'Validity', work: md`$L_e/k=93.7$ and $\sigma_{cr}=254\,300/2827=89.9$ MPa. That is below the proportional limit of structural aluminium alloys (well above 100 MPa), so Euler applies. The check is worth one line in the exam.` },
    ],
    answer: md`$P_{cr}=254$ kN.`,
    concept: 'Hollow sections give a large k for their area, so they resist buckling efficiently.',
    checkNote: 'Computed by the column solver.',
  },
  {
    id: 'ex-u5-p104',
    topicId: 'u5-euler',
    title: 'Inner diameter for a factor of safety of 2 (Dec 2025 Q10)',
    source: { kind: 'textbook', ref: 'Problem 10.4', page: 378 },
    difficulty: 2,
    statement: md`An aluminium tube 8 m long is used as a simply supported column carrying a 1.2 kN axial load. Its outer diameter is 50 mm. Find the inner diameter that gives a factor of safety of 2 against buckling. $E=70$ GPa.

![Pinned–pinned column, L_e = L (computed mode shape).](diagram:col-pinned-modes)`,
    given: ['L = 8 m, pinned–pinned', 'P = 1.2 kN, F.S. = 2', 'D = 50 mm, E = 70 GPa'],
    find: ['inner diameter d'],
    approach: md`Required $P_{cr}=2(1.2)=2.4$ kN; solve Euler for $I$, then for $d$.`,
    steps: [
      { label: 'Required I', work: md`$I=\dfrac{P_{cr}L^2}{\pi^2E}=\dfrac{2400(8000)^2}{\pi^2(70\,000)}=222\,300$ mm⁴.` },
      { label: 'Inner diameter', work: md`$\dfrac{\pi}{64}(50^4-d^4)=222\,300\Rightarrow d^4=6.25\times10^6-4.529\times10^6=1.721\times10^6$, so $d=36.2$ mm.` },
      { label: 'Check', work: md`$A=\frac{\pi}{4}(50^2-36.2^2)=934$ mm², so $\sigma=2400/934=2.6$ MPa: a long column, and Euler applies.` },
    ],
    answer: md`$d=36.2$ mm (wall 6.9 mm).`,
    concept: 'Design: multiply the load by the factor of safety, then size the section from Euler.',
    checkNote: 'Computed; Pytel gives no answer for Prob. 10.4 in the text.',
  },
  {
    id: 'ex-u5-p1011',
    topicId: 'u5-euler',
    title: 'Column stayed by cables: different end conditions in each plane (Dec 2025 Q11)',
    source: { kind: 'textbook', ref: 'Problem 10.11', page: 379 },
    difficulty: 3,
    statement: md`A 5 m wood column, 100 mm × 40 mm, is built in at its base and stayed at the top by two cables, each at 60° to the ground. The turnbuckles are tightened until the tension in each cable is $T$. Find the $T$ that makes the column buckle. $E=10$ GPa.

![Wood column 100 × 40 mm, 5 m, built in, two cables at 60° (Pytel Fig. P10.11).](diagram:col-p1011)`,
    given: ['L = 5 m, section 100 × 40 mm', 'base built in; cables at 60° to the ground', 'E = 10 GPa'],
    find: ['T at buckling'],
    approach: md`The cables lie in the plane of the 40 mm dimension (the weak direction), so they hold the top **in that plane only**.
- In the cable plane the column is fixed–pinned: $L_e=0.7L$ with $I_{weak}$.
- In the other plane it is fixed–free: $L_e=2L$ with $I_{strong}$.

The column buckles at the smaller of the two loads. The axial load comes from the cables: $P=2T\sin60°$.`,
    steps: [
      { label: 'Second moments', work: md`$I_{weak}=\dfrac{100(40)^3}{12}=0.533\times10^6$ mm⁴; $I_{strong}=\dfrac{40(100)^3}{12}=3.333\times10^6$ mm⁴.` },
      {
        label: 'Cable plane (fixed–pinned)',
        work: md`$P=\dfrac{\pi^2(10\,000)(0.533\times10^6)}{(3500)^2}=4297$ N.

![Mode shapes: fixed–pinned in the cable plane, fixed–free in the other (computed).](diagram:col-p1011-modes)`,
      },
      { label: 'Other plane (fixed–free)', work: md`$P=\dfrac{\pi^2(10\,000)(3.333\times10^6)}{(10\,000)^2}=3290$ N. This governs.` },
      { label: 'Cable tension', work: md`$2T\sin60°=3290$, so $T=1900$ N $=1.90$ kN.` },
    ],
    answer: md`$T\approx1.90$ kN. The column buckles as a cantilever about its strong axis, out of the plane of the cables, at $P=3.29$ kN.`,
    concept: 'Check each plane with its own effective length and its own I; the smaller load governs.',
    checkNote: 'Computed. The figure shows the 60° angle between each cable and the ground; if it were measured from the column, T = 3.29 kN.',
  },
  {
    id: 'ex-u5-khurmi256',
    topicId: 'u5-empirical',
    title: 'Euler and Rankine loads for a hollow steel column',
    source: { kind: 'textbook', ref: 'Example 25.6', page: 542, book: 'khurmi' },
    difficulty: 2,
    statement: md`A hollow cylindrical steel column, 38 mm external diameter and 2.5 mm thick, is 2.3 m long and hinged at both ends. Find the crippling load by Euler’s formula ($E=205$ GPa) and by Rankine’s formula ($\sigma_c=335$ MPa, $a=1/7500$).

![P/A against L_e/k with this column’s point at L_e/k = 183 (computed).](diagram:col-curves-khurmi)`,
    given: ['D = 38 mm, d = 33 mm', 'L = 2.3 m, hinged both ends', 'E = 205 GPa; σc = 335 MPa, a = 1/7500'],
    find: ['P_E', 'P_R'],
    approach: md`Section properties, then the two formulas with $L_e=L$.`,
    steps: [
      { label: 'Section', work: md`$I=\frac{\pi}{64}(38^4-33^4)=44\,140$ mm⁴, $A=\frac{\pi}{4}(38^2-33^2)=278.8$ mm², $k=\sqrt{I/A}=12.6$ mm, $L_e/k=183$.` },
      { label: 'Euler', work: md`$P_E=\dfrac{\pi^2(205\,000)(44\,140)}{2300^2}=16\,880$ N $=16.9$ kN.` },
      { label: 'Rankine', work: md`$P_R=\dfrac{335(278.8)}{1+\frac{1}{7500}(183)^2}=\dfrac{93\,400}{5.46}=17\,100$ N $=17.1$ kN (Khurmi 17.16 kN, with $k$ rounded to 12.6 mm).` },
      { label: 'Comment', work: md`For such a slender column the two agree. Rankine comes out slightly higher only because these constants imply $E=\sigma_c/(\pi^2a)=255$ GPa, more than the 205 GPa used for Euler.` },
    ],
    answer: md`$P_E=16.9$ kN; $P_R=17.1$ kN.`,
    concept: 'For a long column Rankine’s formula reduces to Euler’s.',
    checkNote: 'Matches Khurmi (16.88 and 17.16 kN); checked in CI.',
  },
  {
    id: 'ex-u5-ryder7',
    topicId: 'u5-empirical',
    title: 'Thickness of a hollow cast-iron column by Rankine',
    source: { kind: 'textbook', ref: 'Example 7', page: 249, book: 'ryder' },
    difficulty: 2,
    statement: md`A hollow cast-iron column with fixed ends supports an axial load of 1 MN. It is 5 m long, with external diameter 250 mm. Find the wall thickness by Rankine’s formula, with $a=1/6400$ (fixed ends, actual length) and a working stress of 80 MPa.

![Both ends fixed (computed mode shape).](diagram:col-fixed-modes)`,
    given: ['P = 1 MN, L = 5 m, fixed ends', 'D = 250 mm', 'σ = 80 MPa (working), a = 1/6400'],
    find: ['thickness t'],
    approach: md`Write $A$ and $k^2$ in terms of the inner diameter $d$ (in m), and solve Rankine’s formula.`,
    steps: [
      { label: 'Section', work: md`$A=\frac{\pi}{4}(0.0625-d^2)$ m², $k^2=\dfrac{D^2+d^2}{16}=\dfrac{0.0625+d^2}{16}$ m².` },
      { label: 'Rankine', work: md`$1=\dfrac{80\cdot\frac{\pi}{4}(0.0625-d^2)}{1+\frac{1}{6400}\cdot\frac{25\times16}{0.0625+d^2}}$ (MN). This rearranges to $1000d^4+16d^2-1.93=0$.` },
      { label: 'Solve', work: md`$d^2=\dfrac{-16+\sqrt{256+7720}}{2000}=0.0366$, so $d=0.191$ m.` },
      { label: 'Thickness', work: md`$t=\dfrac{250-191}{2}=29.5$ mm.` },
    ],
    answer: md`$t\approx29.5$ mm (inner diameter 191 mm).`,
    concept: 'Rankine’s formula in design: the unknown sits in both A and k.',
    checkNote: 'Matches Ryder (29.5 mm); checked in CI (d = 191.2 mm gives P = 1.000 MN).',
  },
  {
    id: 'ex-u5-compare',
    topicId: 'u5-empirical',
    title: 'Euler, Rankine and Johnson for an intermediate strut',
    source: { kind: 'generated' },
    difficulty: 2,
    statement: md`A mild steel rod 40 mm in diameter, 0.8 m long, is pinned at both ends. Compare the failure loads by Euler ($E=208$ GPa), Rankine ($\sigma_c=320$ MPa, $a=1/7500$) and Johnson’s parabolic formula ($\sigma_c=290$ MPa, $b=0.00003$), with the constants from Ryder §14.10–14.11.

![The three curves with this strut’s point at L_e/k = 80 (computed).](diagram:col-curves)`,
    given: ['d = 40 mm, L = 0.8 m, pinned', 'Constants from Ryder §14.10–14.11'],
    find: ['P by each formula'],
    approach: md`$k=d/4$ for a solid circle. Find $L_e/k$, then apply each formula.`,
    steps: [
      { label: 'Slenderness', work: md`$k=10$ mm, $L_e/k=80$, $A=1257$ mm².` },
      { label: 'Euler', work: md`$\sigma=\dfrac{\pi^2(208\,000)}{80^2}=321$ MPa, above $\sigma_c$, so **Euler is not valid**. It would give 403 kN.` },
      { label: 'Rankine', work: md`$\sigma=\dfrac{320}{1+6400/7500}=172.7$ MPa, $P=217$ kN.` },
      { label: 'Johnson', work: md`$\sigma=290[1-0.00003(6400)]=234.3$ MPa, $P=294$ kN.` },
    ],
    answer: md`Euler 403 kN (invalid, since $L_e/k<$ the limit); Rankine 217 kN; Johnson 294 kN.`,
    concept: 'For intermediate columns use an empirical formula; Euler over-predicts.',
    checkNote: 'Computed by the column solver.',
  },
  {
    id: 'ex-u5-helical',
    topicId: 'u5-springs',
    title: 'Deflection, stiffness and stress of a helical spring',
    source: { kind: 'textbook', ref: 'Unit 5, Q.1', page: 12, book: 'notes' },
    difficulty: 1,
    statement: md`A close-coiled helical spring has mean coil diameter 100 mm, wire diameter 10 mm and 10 active coils. An axial load of 500 N is applied. Find the deflection and stiffness, and also the maximum shear stress and the energy stored. $G=80\,000$ N/mm².

![Helical spring: W causes the torque WR in the wire (drawn for this desk).](diagram:spring-helical)`,
    given: ['D = 100 mm, d = 10 mm, n = 10', 'W = 500 N, G = 80 GPa'],
    find: ['δ, k', 'τ, U'],
    approach: md`Formulas from slides 5–7.`,
    steps: [
      { label: 'Deflection', work: md`$\delta=\dfrac{8(500)(100)^3(10)}{80\,000(10)^4}=50$ mm.` },
      { label: 'Stiffness', work: md`$k=500/50=10$ N/mm.` },
      { label: 'Shear stress', work: md`$\tau=\dfrac{8(500)(100)}{\pi(10)^3}=127.3$ MPa.` },
      { label: 'Energy', work: md`$U=\tfrac12(500)(50)=12\,500$ N·mm $=12.5$ J.` },
    ],
    answer: md`$\delta=50$ mm, $k=10$ N/mm, $\tau=127.3$ MPa, $U=12.5$ J.`,
    concept: 'A helical spring is a twisted wire: torque WR, length πDn.',
    checkNote: 'Matches the slides (50 mm, 10 N/mm); τ and U added.',
  },
  {
    id: 'ex-u5-leaf',
    topicId: 'u5-springs',
    title: 'Number of leaves and deflection of a carriage spring',
    source: { kind: 'textbook', ref: 'Example 22.1', page: 484, book: 'khurmi' },
    difficulty: 1,
    statement: md`A laminated spring 1 m long is made of plates 50 mm wide and 10 mm thick. The bending stress is limited to 100 MPa. How many plates are needed to carry a central load of 2 kN, and what is the deflection? $E=200$ GPa.

![Semi-elliptic leaf spring (drawn for this desk).](diagram:spring-leaf)`,
    given: ['l = 1000 mm, b = 50 mm, t = 10 mm', 'σ ≤ 100 MPa, W = 2 kN, E = 200 GPa'],
    find: ['n', 'δ'],
    approach: md`$\sigma=3Wl/2nbt^2$ for $n$; then $\delta=\sigma l^2/4Et$.`,
    steps: [
      { label: 'Plates', work: md`$100=\dfrac{3(2000)(1000)}{2n(50)(10)^2}=\dfrac{600}{n}$, so $n=6$.` },
      { label: 'Deflection', work: md`$\delta=\dfrac{\sigma l^2}{4Et}=\dfrac{100(1000)^2}{4(200\,000)(10)}=12.5$ mm. (Equivalently $3Wl^3/8Enbt^3$.)` },
    ],
    answer: md`$n=6$ plates, $\delta=12.5$ mm.`,
    concept: 'Leaf springs share the bending moment equally between leaves.',
    checkNote: 'Matches Khurmi; checked in CI.',
  },
  {
    id: 'ex-u5-spiral',
    topicId: 'u5-springs',
    title: 'Flat spiral spring',
    source: { kind: 'textbook', ref: 'Example 9', page: 235, book: 'ryder' },
    difficulty: 2,
    statement: md`A flat spiral spring is 6 mm wide, 0.25 mm thick and 2.5 m long. The maximum stress of 800 MPa occurs at the point of greatest bending moment. Find the torque, the energy stored and the number of turns to wind up the spring. $E=208$ GPa.

![Flat spiral spring (drawn for this desk).](diagram:spring-spiral)`,
    given: ['b = 6 mm, t = 0.25 mm, l = 2500 mm', 'σmax = 800 MPa, E = 208 GPa'],
    find: ['T', 'U', 'turns'],
    approach: md`$\sigma=12T/bt^2$ for $T$; $\theta=1.25Tl/EI$; $U=\frac12T\theta$.`,
    steps: [
      { label: 'Torque', work: md`$800=\dfrac{12T}{6(0.25)^2}$, so $T=25$ N·mm.` },
      { label: 'Wind-up', work: md`$\theta=\dfrac{1.25(25)(2500)(12)}{208\,000(6)(0.25)^3}=48$ rad $=7.6$ turns.` },
      { label: 'Energy', work: md`$U=\tfrac12(25)(48)=600$ N·mm.` },
    ],
    answer: md`$T=25$ N·mm, $\theta=48$ rad (7.6 turns), $U=600$ N·mm.`,
    concept: 'Spiral springs store energy in bending; the outer pinned end carries the largest moment, 2T.',
    checkNote: 'Matches Ryder; checked in CI.',
  },
]

export const questions: Question[] = [
  {
    id: 'q-u5-mcq1',
    topicId: 'u5-euler',
    type: 'mcq',
    difficulty: 1,
    prompt: 'The effective length of a column fixed at one end and free at the other is',
    options: ['L/2', '0.7L', 'L', '2L'],
    answer: 3,
    solution: md`It behaves as half of a pinned column of length $2L$ (Pytel Fig. 10.6), so $L_e=2L$ and $P_{cr}=\pi^2EI/4L^2$.`,
    source: { kind: 'textbook', ref: '§10.2', page: 374 },
  },
  {
    id: 'q-u5-mcq2',
    topicId: 'u5-euler',
    type: 'mcq',
    difficulty: 1,
    prompt: 'A column with both ends fixed has a crippling load equal to how many times that of the same column with both ends pinned?',
    options: ['1/4', '2', '4', '16'],
    answer: 2,
    solution: md`$L_e=L/2$, so $P_{cr}=\pi^2EI/(L/2)^2=4\pi^2EI/L^2$ (Pytel Eq. 10.2).`,
    source: { kind: 'textbook', ref: 'Eq. 10.2', page: 374 },
  },
  {
    id: 'q-u5-mcq3',
    topicId: 'u5-empirical',
    type: 'mcq',
    difficulty: 1,
    prompt: 'For a very short column, Rankine’s formula gives a load close to',
    options: ['Euler’s load', 'the crushing load σcA', 'zero', 'half the Euler load'],
    answer: 1,
    solution: md`$1/P_R=1/P_c+1/P_E$. For a short column $P_E$ is very large, so $P_R\to P_c=\sigma_cA$ (Khurmi §25.15).`,
    source: { kind: 'textbook', ref: '§25.15', page: 541, book: 'khurmi' },
  },
  {
    id: 'q-u5-mcq4',
    topicId: 'u5-springs',
    type: 'mcq',
    difficulty: 1,
    prompt: 'Two springs of stiffness 10 N/mm and 15 N/mm are connected in series. The combined stiffness is',
    options: ['6 N/mm', '12.5 N/mm', '25 N/mm', '150 N/mm'],
    answer: 0,
    solution: md`$k=\dfrac{k_1k_2}{k_1+k_2}=\dfrac{150}{25}=6$ N/mm. In parallel it would be 25 N/mm.`,
    source: { kind: 'textbook', ref: 'Unit 5, slide 10', page: 10, book: 'notes' },
  },
  {
    id: 'q-u5-deriv-euler',
    topicId: 'u5-euler',
    type: 'derivation',
    difficulty: 2,
    prompt: 'Derive Euler’s formula for the critical load of a column with both ends pinned. State the assumptions. (Nov 2018 Q7, Nov 2019 Q5 a, Nov 2024 Q5 b)',
    source: { kind: 'textbook', ref: '§10.2b', page: 373 },
    solution: md`**Assumptions:** the column is initially straight and the load is axial; the material is homogeneous, isotropic and linear-elastic; deflections are small; failure is by buckling alone (direct compression ignored); self-weight is neglected.

Let $v$ be the lateral deflection at height $x$. From the free-body diagram the moment is $M=Pv$, and $EI\,v''=-Pv$. With $\alpha^2=P/EI$:
$$v''+\alpha^2v=0\ \Rightarrow\ v=C_1\sin\alpha x+C_2\cos\alpha x$$
- $v(0)=0$ gives $C_2=0$.
- $v(L)=0$ gives $C_1\sin\alpha L=0$. A bent shape needs $C_1\ne0$, so $\alpha L=n\pi$, i.e. $P=n^2\pi^2EI/L^2$.

The smallest non-trivial load ($n=1$) is the critical load:
$$P_{cr}=\frac{\pi^2EI}{L^2},\qquad v=C_1\sin\frac{\pi x}{L}$$
$C_1$ (the amplitude) stays undetermined: at $P_{cr}$ the column is in neutral equilibrium. $I$ is the least second moment of area.

![The pinned column and its free-body diagram (Pytel Fig. 10.3).](diagram:col-euler-fbd)

![Mode shapes n = 1, 2, 3 (Pytel Fig. 10.4).](diagram:col-modes-n)`,
  },
  {
    id: 'q-u5-timber',
    topicId: 'u5-euler',
    type: 'numerical',
    difficulty: 1,
    prompt: 'A 40 mm × 80 mm timber, 2.2 m long, is used as a column with built-in ends. If E = 10 GPa and σpl = 30 MPa, find the largest axial load that can be carried with a factor of safety of 2.',
    source: { kind: 'textbook', ref: 'Problem 10.3', page: 378 },
    solution: md`Built-in ends: $L_e=L/2=1100$ mm. The weak axis has $I=\dfrac{80(40)^3}{12}=426\,700$ mm⁴.
$$P_{cr}=\frac{\pi^2(10\,000)(426\,700)}{1100^2}=34\,800\ \text{N}$$
Check: $\sigma_{cr}=34\,800/3200=10.9$ MPa $<30$ MPa, so Euler applies.

Allowable load: $34.8/2=17.4$ kN.

![Both ends fixed: L_e = L/2 between the inflection points (computed mode shape).](diagram:col-fixed-modes)`,
  },
  {
    id: 'q-u5-alloy-tube',
    topicId: 'u5-euler',
    type: 'numerical',
    difficulty: 2,
    prompt: 'A hollow alloy tube 4 m long, 40 mm external and 25 mm internal diameter, extends 4.8 mm under a tensile load of 60 kN. Find the buckling load for the tube used as a column with both ends pinned, and the safe load with a factor of safety of 5.',
    source: { kind: 'textbook', ref: 'Example 25.2', page: 537, book: 'khurmi' },
    solution: md`First find $E$ from the tension test:
- $A=\frac{\pi}{4}(40^2-25^2)=765.8$ mm² and strain $=4.8/4000=0.0012$.
- So $E=\dfrac{60\,000}{765.8(0.0012)}=65\,290$ MPa.

$I=\frac{\pi}{64}(40^4-25^4)=106\,500$ mm⁴, and $L_e=L=4000$ mm:
$$P_{cr}=\frac{\pi^2(65\,290)(106\,500)}{4000^2}=4290\ \text{N}$$
Safe load $=4.29/5=0.858$ kN.

![Pinned–pinned column (computed mode shape).](diagram:col-pinned-modes)`,
  },
  {
    id: 'q-u5-leaf-notes',
    topicId: 'u5-springs',
    type: 'numerical',
    difficulty: 1,
    prompt: 'A semi-elliptical leaf spring has 10 leaves, each 50 mm wide and 10 mm thick. The total span is 1000 mm. Find the central deflection under a load of 2000 N, and the bending stress. E = 200 000 N/mm².',
    source: { kind: 'textbook', ref: 'Unit 5, Q.2', page: 13, book: 'notes' },
    solution: md`$$\delta=\frac{3Wl^3}{8Enbt^3}=\frac{3(2000)(1000)^3}{8(200\,000)(10)(50)(10)^3}=\frac{6\times10^{12}}{8\times10^{11}}=7.5\ \text{mm}$$
$$\sigma=\frac{3Wl}{2nbt^2}=\frac{3(2000)(1000)}{2(10)(50)(100)}=60\ \text{MPa}$$

> [!ERRATA] Slide 13
> The slide sets up the same expression but writes the result as 0.75 mm. The arithmetic gives **7.5 mm**. Khurmi’s Example 22.1 (same plates, 6 leaves, 100 MPa) gives 12.5 mm, and scaling by 6/10 gives 7.5 mm, which confirms it.

![Semi-elliptic leaf spring (drawn for this desk).](diagram:spring-leaf)`,
  },
  {
    id: 'q-u5-concentric',
    topicId: 'u5-springs',
    type: 'numerical',
    difficulty: 2,
    prompt: 'Two close-coiled helical springs wound from the same 10 mm wire, with equal numbers of coils and mean radii 100 mm and 75 mm, are compressed between the same rigid plates by a load of 500 N. Find the maximum shear stress in each spring.',
    source: { kind: 'textbook', ref: 'Example 22.9', page: 494, book: 'khurmi' },
    solution: md`The plates give both springs the same deflection: they are **in parallel**. With $\delta=64WR^3n/Gd^4$ and the same $n$, $d$ and $G$:
$$W_1R_1^3=W_2R_2^3\ \Rightarrow\ W_1(100)^3=W_2(75)^3\ \Rightarrow\ W_1=0.4219W_2$$
With $W_1+W_2=500$: $W_2=351.6$ N and $W_1=148.4$ N.
$$\tau_1=\frac{16W_1R_1}{\pi d^3}=\frac{16(148.4)(100)}{\pi(1000)}=75.6\ \text{MPa},\qquad \tau_2=\frac{16(351.6)(75)}{\pi(1000)}=134.3\ \text{MPa}$$
The smaller (stiffer) inner spring carries more of the load and is more highly stressed.

![Springs in parallel share the load in proportion to stiffness (drawn for this desk).](diagram:spring-systems)`,
  },
  {
    id: 'q-u5-helical-design',
    topicId: 'u5-springs',
    type: 'numerical',
    difficulty: 1,
    prompt: 'A closely-coiled helical spring of round steel wire 5 mm in diameter has 12 complete coils of 50 mm mean diameter and carries an axial load of 100 N. Find the deflection and the maximum shear stress. G = 80 GPa.',
    source: { kind: 'textbook', ref: 'Example 22.6', page: 490, book: 'khurmi' },
    solution: md`$$\delta=\frac{8WD^3n}{Gd^4}=\frac{8(100)(50)^3(12)}{80\,000(5)^4}=24\ \text{mm}$$
$$\tau=\frac{8WD}{\pi d^3}=\frac{8(100)(50)}{\pi(125)}=101.9\ \text{MPa}$$
Stiffness $=100/24=4.17$ N/mm.

![Helical spring under axial load (drawn for this desk).](diagram:spring-helical)`,
  },
  {
    id: 'q-u5-notes-columns',
    topicId: 'u5-empirical',
    type: 'short',
    difficulty: 1,
    prompt: 'Explain the limitations of Euler’s formula and how Rankine’s formula overcomes them.',
    source: { kind: 'textbook', ref: '§25.13–25.15', page: 536, book: 'khurmi' },
    solution: md`Euler’s formula assumes failure by buckling alone, with the stress below the proportional limit. Its critical stress $\pi^2E/(L_e/k)^2$ grows without limit as $L_e/k$ falls. Below $L_e/k=\pi\sqrt{E/\sigma_{pl}}$ (≈ 80–100 for mild steel) it predicts a stress higher than the material can bear. So it is valid only for **long** columns, and ignores direct crushing and imperfections.

Rankine’s formula $\dfrac1{P}=\dfrac1{P_c}+\dfrac1{P_E}$, i.e. $P=\dfrac{\sigma_cA}{1+a(L_e/k)^2}$, covers all lengths: it tends to the crushing load $\sigma_cA$ for short columns and to Euler’s load for long ones. Its constant $a$ is found by experiment, which brings real imperfections into it.

![Euler, Rankine and Johnson curves for mild steel (computed).](diagram:col-curves)`,
  },
]

export const formulas: Formula[] = [
  {
    id: 'f-u5-euler',
    topicId: 'u5-euler',
    name: 'Euler’s critical load',
    latex: 'P_{cr}=\\dfrac{\\pi^2EI}{L_e^2},\\qquad \\sigma_{cr}=\\dfrac{\\pi^2E}{(L_e/k)^2}',
    vars: [
      { sym: 'L_e', meaning: 'effective length: L, 2L, L/2, 0.7L', unit: 'm' },
      { sym: 'I', meaning: 'least second moment of area', unit: 'm⁴' },
      { sym: 'k', meaning: 'least radius of gyration √(I/A)', unit: 'm' },
    ],
    conditions: 'Long columns only: σcr below the proportional limit.',
    meaning: 'Axial load at which the straight column becomes unstable.',
    important: true,
    ref: { chapter: 10, section: 'Eqs. 10.5–10.6', pages: '375' },
  },
  {
    id: 'f-u5-le',
    topicId: 'u5-euler',
    name: 'Effective length',
    latex: 'L_e=L\\ (\\text{pin–pin}),\\ 2L\\ (\\text{fixed–free}),\\ L/2\\ (\\text{fixed–fixed}),\\ 0.7L\\ (\\text{fixed–pin})',
    vars: [{ sym: 'L', meaning: 'actual length', unit: 'm' }],
    conditions: 'Distance between points of zero moment in the buckled shape.',
    meaning: 'Length of the equivalent pinned column.',
    important: true,
    ref: { chapter: 10, section: 'Eqs. 10.1–10.4', pages: '374' },
  },
  {
    id: 'f-u5-rankine',
    topicId: 'u5-empirical',
    name: 'Rankine–Gordon formula',
    latex: 'P=\\dfrac{\\sigma_cA}{1+a\\left(\\frac{L_e}{k}\\right)^2},\\qquad a=\\dfrac{\\sigma_c}{\\pi^2E}',
    vars: [
      { sym: '\\sigma_c', meaning: 'crushing stress (320 MPa mild steel, 550 cast iron)', unit: 'Pa' },
      { sym: 'a', meaning: 'Rankine’s constant (1/7500 mild steel, 1/1600 cast iron)', unit: '' },
    ],
    conditions: 'Any length; constants for pinned ends with Le.',
    meaning: '1/P = 1/Pcrushing + 1/PEuler.',
    important: true,
    ref: { book: 'ryder', chapter: 14, section: '§14.10', pages: '247–248' },
  },
  {
    id: 'f-u5-johnson',
    topicId: 'u5-empirical',
    name: 'Johnson’s parabolic formula',
    latex: 'P=\\sigma_cA\\left[1-b\\left(\\frac{L_e}{k}\\right)^2\\right]',
    vars: [{ sym: 'b', meaning: 'constant (mild steel 0.00003 pinned, 0.00002 fixed; σc = 290 MPa)', unit: '' }],
    conditions: 'Intermediate columns, up to the tangent point with Euler, Le/k = √(1/2b).',
    meaning: 'Parabola from σcA to Euler’s curve.',
    ref: { book: 'ryder', chapter: 14, section: '§14.11', pages: '249–250' },
  },
  {
    id: 'f-u5-helical',
    topicId: 'u5-springs',
    name: 'Close-coiled helical spring',
    latex: '\\tau=\\dfrac{8WD}{\\pi d^3},\\quad \\delta=\\dfrac{8WD^3n}{Gd^4},\\quad k=\\dfrac{Gd^4}{8D^3n},\\quad U=\\tfrac12W\\delta',
    vars: [
      { sym: 'D', meaning: 'mean coil diameter', unit: 'm' },
      { sym: 'd', meaning: 'wire diameter', unit: 'm' },
      { sym: 'n', meaning: 'active coils', unit: '' },
    ],
    conditions: 'Small helix angle; wire in pure torsion.',
    meaning: 'Axially loaded close-coiled spring.',
    important: true,
    ref: { book: 'notes', chapter: 5, pages: '5–7' },
  },
  {
    id: 'f-u5-combine',
    topicId: 'u5-springs',
    name: 'Springs in series and parallel',
    latex: '\\text{series: }\\dfrac1k=\\dfrac1{k_1}+\\dfrac1{k_2};\\qquad \\text{parallel: }k=k_1+k_2',
    vars: [{ sym: 'k', meaning: 'stiffness W/δ', unit: 'N/m' }],
    conditions: 'Series: same load. Parallel: same deflection.',
    meaning: 'Combined stiffness.',
    ref: { book: 'notes', chapter: 5, pages: '10–11' },
  },
  {
    id: 'f-u5-leaf',
    topicId: 'u5-springs',
    name: 'Leaf springs',
    latex: '\\text{semi-elliptic: }\\sigma=\\dfrac{3Wl}{2nbt^2},\\ \\delta=\\dfrac{3Wl^3}{8Enbt^3};\\quad \\text{quarter: }\\sigma=\\dfrac{6Wl}{nbt^2},\\ \\delta=\\dfrac{6Wl^3}{Enbt^3}',
    vars: [
      { sym: 'l', meaning: 'span (semi) or length (quarter)', unit: 'm' },
      { sym: 'n,b,t', meaning: 'number, width, thickness of leaves', unit: '' },
    ],
    conditions: 'Leaves of uniform strength.',
    meaning: 'Carriage and cantilever leaf springs.',
    ref: { book: 'khurmi', chapter: 22, section: '§22.7–22.8', pages: '483–487' },
  },
  {
    id: 'f-u5-spiral',
    topicId: 'u5-springs',
    name: 'Flat spiral spring',
    latex: '\\theta=\\dfrac{1.25\\,Tl}{EI},\\quad \\sigma_{max}=\\dfrac{12T}{bt^2},\\quad U=\\tfrac12T\\theta',
    vars: [
      { sym: 'T', meaning: 'winding torque', unit: 'N·m' },
      { sym: 'l', meaning: 'length of strip', unit: 'm' },
    ],
    conditions: 'Outer end pinned; spiral treated as a uniform disc.',
    meaning: 'Clock-type spiral spring.',
    ref: { book: 'ryder', chapter: 13, section: '§13.4', pages: '234–235' },
  },
]
