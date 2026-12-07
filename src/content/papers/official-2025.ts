import type { Paper } from '../types'

const md = String.raw

/**
 * Dec 2025 end-semester paper, coded ME-209n (the new-scheme code for Mechanics of Solids),
 * transcribed from the three JPEGs in source/ (page 1; pages 2–3; page 4, photographed sideways).
 * Eleven single-part questions, answer any ten, 4 marks each; CO and Bloom level printed after each.
 * Most questions are Pytel problems word for word: Q1 = SP 3.5, Q3 = SP 4.1, Q4 = P5.12,
 * Q5 = P5.23, Q6 = SP 6.3, Q7 = P6.8, Q8 = P8.5, Q9 = P8.16, Q10 = P10.4, Q11 = P10.11.
 */
export const PAPER_2025: Paper = {
  id: 'dec-2025',
  kind: 'official',
  title: 'Dec 2025 end-semester (ME-209n)',
  session: 'December 2025',
  blurb: 'ME-209n, answer any ten of eleven, 4 marks each. Almost every question is a Pytel problem: shafts, beams, deflection, a tank, a C-clamp, columns.',
  sourceFile: 'source/mos endsem 2025 p1.jpeg (+ p2p3, p4)',
  format: {
    attempt: 10,
    maxMarks: 40,
    note: ['Answer any 10 questions', 'All questions carry equal marks.', 'Assume suitable missing data, if any.'],
    semester: '3rd SEMESTER',
    programme: 'B.Tech (ME)',
    exam: 'END SEMESTER EXAMINATION',
    course: 'ME-209n Mechanics of Solids',
  },
  questions: [
    {
      number: 1,
      parts: [
        {
          id: 'd25-1',
          label: '',
          marks: 4,
          co: 'CO-3',
          level: 'L3',
          prompt: md`A solid steel shaft in a rolling mill transmits 20 kW of power at 2 Hz. Determine the smallest safe diameter of the shaft if the shear stress is not to exceed 40 MPa and the angle of twist is limited to 6° in a length of 3 m. Use G = 83 GPa.`,
          topicIds: ['u4-circular-shafts'],
          answer: md`**Torque:** $T=\dfrac{P}{2\pi f}=\dfrac{20\times10^3}{2\pi(2)}=1591.5$ N·m.

**Strength:** $\tau=\dfrac{16T}{\pi d^3}\le40\times10^6$:
$$d\ge\left(\frac{16(1591.5)}{\pi(40\times10^6)}\right)^{1/3}=0.0587\ \text{m}=58.7\ \text{mm}$$

**Stiffness:** $\theta=\dfrac{TL}{GJ}\le6°=0.1047$ rad, with $J=\pi d^4/32$:
$$d\ge\left(\frac{32(1591.5)(3)}{\pi(83\times10^9)(0.1047)}\right)^{1/4}=0.0486\ \text{m}=48.6\ \text{mm}$$

**Answer:** the larger, $d=58.7$ mm (strength governs). At this diameter the twist is 2.83°.

![Shear stress across the 58.7 mm section: 40 MPa at the surface (computed).](diagram:sec-torsion-solid)`,
          scheme: [
            { marks: 1, for: 'T = P/2πf' },
            { marks: 1.5, for: 'd from strength = 58.7 mm' },
            { marks: 1, for: 'd from stiffness = 48.6 mm' },
            { marks: 0.5, for: 'choose the larger' },
          ],
        },
      ],
    },
    {
      number: 2,
      parts: [
        {
          id: 'd25-2',
          label: '',
          marks: 4,
          co: 'CO-3',
          level: 'L3',
          prompt: md`Determine the maximum torque that can be applied to a hollow circular steel shaft of 100-mm outer diameter and 80-mm inner diameter. The shear stress is limited to 70 MPa, and the angle of twist must not exceed 0.4° in a length of 1.0 m. Use G = 83 GPa for steel.`,
          topicIds: ['u4-circular-shafts'],
          answer: md`$$J=\frac{\pi}{32}\left(100^4-80^4\right)=5.796\times10^6\ \text{mm}^4$$

**Strength:** $T=\dfrac{\tau J}{c}=\dfrac{70(5.796\times10^6)}{50}=8.11\times10^6$ N·mm $=8.11$ kN·m.

**Stiffness:** $0.4°=6.981\times10^{-3}$ rad;
$$T=\frac{GJ\theta}{L}=\frac{83\,000(5.796\times10^6)(6.981\times10^{-3})}{1000}=3.36\times10^6\ \text{N·mm}=3.36\ \text{kN·m}$$

**Answer:** the smaller, $T_{max}=3.36$ kN·m (stiffness governs). The stress is then only $3.36\times10^6(50)/5.796\times10^6=29$ MPa.

![Shear stress across the hollow section at T = 3.36 kN·m (computed).](diagram:sec-2025-q2)`,
          scheme: [
            { marks: 1, for: 'J of the hollow section' },
            { marks: 1, for: 'T from stress = 8.11 kN·m' },
            { marks: 1.5, for: 'T from twist = 3.36 kN·m' },
            { marks: 0.5, for: 'choose the smaller' },
          ],
        },
      ],
    },
    {
      number: 3,
      parts: [
        {
          id: 'd25-3',
          label: '',
          marks: 4,
          co: 'CO-4',
          level: 'L3',
          prompt: md`The simply supported beam in Fig. carries two concentrated loads. (1) Derive the expressions for the shear force and the bending moment for each segment of the beam. (2) Draw the shear force and bending moment diagrams. Neglect the weight of the beam. Note that the support reactions at A and D have been computed and are shown in Fig. given below:

*(Fig.: A–B 2 m, B–C 3 m, C–D 2 m; 14 kN at B, 28 kN at C; $R_A=18$ kN, $R_D=24$ kN.)*

![Figure for this question.](diagram:qf-beam-2025-q3)`,
          topicIds: ['u3-sfd-bmd'],
          answer: md`Check: $\sum M_A$: $7R_D=14(2)+28(5)=168$, $R_D=24$ kN; $R_A=42-24=18$ kN. ✓

| Segment | $V$ (kN) | $M$ (kN·m) |
|---|---|---|
| AB, $0<x<2$ | $+18$ | $18x$ |
| BC, $2<x<5$ | $18-14=+4$ | $18x-14(x-2)=4x+28$ |
| CD, $5<x<7$ | $18-14-28=-24$ | $-24x+168$ |

Values: $M_B=36$, $M_C=48$, $M_D=0$ kN·m. The SFD steps $+18\to+4\to-24$; the BMD is three straight lines. $V$ changes sign at C, so $M_{max}=48$ kN·m at C.

![Load, shear force and bending moment diagrams (computed).](diagram:beam-sp41)`,
          scheme: [
            { marks: 2, for: 'V and M expressions in the three segments' },
            { marks: 1, for: 'SFD' },
            { marks: 1, for: 'BMD with Mmax = 48 kN·m at C' },
          ],
        },
      ],
    },
    {
      number: 4,
      parts: [
        {
          id: 'd25-4',
          label: '',
          marks: 4,
          co: 'CO-4',
          level: 'L4',
          prompt: md`The beam ABCD with a rectangular cross section carries the loading shown in the figure. Determine the magnitude and location of the maximum bending stress in the beam.

*(Fig.: pin at A, a 5 kN·m couple at B, 2 kN at C, roller at D; AB = BC = CD = 1.0 m; section 50 mm wide × 80 mm deep.)*

![Figure for this question.](diagram:qf-beam-2025-q4)`,
          topicIds: ['u3-sfd-bmd', 'u3-bending-stress'],
          answer: md`The couple at B is clockwise (as drawn, and as Pytel P5.12 intends: its answer is 75.0 MPa just right of B).

**Reactions** ($\sum M_A=0$, clockwise couple):
$$3R_D-2(2)-5=0\ \Rightarrow\ R_D=3\ \text{kN}\uparrow,\qquad R_A=2-3=-1\ \text{kN}\ (1\ \text{kN downward})$$

**Bending moments:** just left of B, $M=-1(1)=-1$ kN·m; the clockwise couple raises it by 5, so just right of B $M=+4$ kN·m; at C, $M=-1(2)+5=+3$ kN·m; at D, 0.

So $|M|_{max}=4$ kN·m just to the right of B.

**Stress:** $S=\dfrac{bh^2}{6}=\dfrac{50(80)^2}{6}=53\,333$ mm³:
$$\sigma_{max}=\frac{M}{S}=\frac{4\times10^6}{53\,333}=75.0\ \text{MPa}$$
just to the right of B (compression at the top, tension at the bottom).

![Load, SFD and BMD: the moment jumps by 5 kN·m at B (computed).](diagram:beam-2025-q4)`,
          scheme: [
            { marks: 1, for: 'reactions with the couple' },
            { marks: 1.5, for: 'BMD showing the jump at B, Mmax = 4 kN·m' },
            { marks: 1.5, for: 'σ = M/S = 75 MPa, just right of B' },
          ],
        },
      ],
    },
    {
      number: 5,
      parts: [
        {
          id: 'd25-5',
          label: '',
          marks: 4,
          co: 'CO-4',
          level: 'L3',
          prompt: md`The simply supported beam of circular(D=1cm) cross section carries a uniformly distributed load of intensity $w_0$ over two-thirds of its length. What is the maximum allowable value of $w_0$ if the working stress in bending is 50 MPa?

*(Fig.: span A–C 3 m; A–B 1.0 m unloaded; $w_0$ over B–C, 2 m.)*

![Figure for this question.](diagram:qf-beam-2025-q5)`,
          topicIds: ['u3-sfd-bmd', 'u3-bending-stress'],
          answer: md`**Reactions** (load $2w_0$ acting 2 m from A):
$$R_A=\frac{2w_0(1)}{3}=0.667w_0,\qquad R_C=1.333w_0$$

**Maximum moment** where $V=0$ in BC: $0.667w_0-w_0(x-1)=0$, $x=1.667$ m.
$$M_{max}=0.667w_0(1.667)-\frac{w_0(0.667)^2}{2}=0.889w_0\ \ \text{(N·m, with } w_0\text{ in N/m)}$$

**Section:** $S=\dfrac{\pi D^3}{32}=\dfrac{\pi(10)^3}{32}=98.2$ mm³. Allowable $M=50(98.2)=4909$ N·mm $=4.909$ N·m.

$$w_0=\frac{4.909}{0.889}=5.52\ \text{N/m}$$

The paper prints D = 1 cm; with so thin a rod the allowable load is tiny. Use the same method if a different diameter was intended: $w_0\propto D^3$.

![The beam with the partial UDL, SFD and BMD at w0 = 5.52 N/m (computed).](diagram:beam-2025-q5)`,
          scheme: [
            { marks: 1, for: 'reactions' },
            { marks: 1.5, for: 'Mmax = 0.889 w0 at x = 1.667 m' },
            { marks: 1.5, for: 'σ = 32M/πD³ → w0 = 5.52 N/m' },
          ],
        },
      ],
    },
    {
      number: 6,
      parts: [
        {
          id: 'd25-6',
          label: '',
          marks: 4,
          co: 'CO-4',
          level: 'L3',
          prompt: md`The simply supported wood beam ABC in Fig. given below, has the rectangular cross section shown. The beam supports a concentrated load of 300 N located 2 m from the left support. Determine the maximum displacement and the maximum slope angle of the beam. Use E = 12 GPa for the modulus of elasticity. Neglect the weight of the beam. (Note that the reactions at A and C have already been computed by equilibrium analysis.)

*(Fig.: AB = 2 m, BC = 1.0 m; $R_A=100$ N, $R_C=200$ N; section 40 mm wide × 80 mm deep.)*

![Figure for this question.](diagram:qf-beam-2025-q6)`,
          topicIds: ['u3-deflection'],
          answer: md`$I=\dfrac{40(80)^3}{12}=1.7067\times10^6$ mm⁴, $EI=12\times10^9(1.7067\times10^{-6})=20.48\times10^3$ N·m².

**Moments:** AB: $M=100x$; BC: $M=100x-300(x-2)$ (N·m).

**Integrate** $EIv''=M$:
- AB: $EIv'=50x^2+C_1$, $EIv=\tfrac{50}{3}x^3+C_1x+C_2$
- BC: $EIv'=50x^2-150(x-2)^2+C_3$, $EIv=\tfrac{50}{3}x^3-50(x-2)^3+C_3x+C_4$

Conditions $v(0)=0$, $v(3)=0$, and continuity of $v'$ and $v$ at B give $C_2=C_4=0$, $C_1=C_3=-\tfrac{400}{3}$ N·m².

**Maximum displacement** (in AB, where $v'=0$): $50x^2=\tfrac{400}{3}$, $x=1.633$ m;
$$EIv=\tfrac{50}{3}(1.633)^3-\tfrac{400}{3}(1.633)=-145.2\ \Rightarrow\ v_{max}=\frac{-145.2}{20\,480}=-7.09\ \text{mm}$$

**Maximum slope** (at a support): $\theta_A=\dfrac{-400/3}{20\,480}=-6.51\times10^{-3}$ rad; $\theta_C=\dfrac{50(9)-150(1)-400/3}{20\,480}=8.14\times10^{-3}$ rad. So $\theta_{max}=8.14\times10^{-3}$ rad $=0.466°$ at C.

![Load, bending moment and deflected shape (computed).](diagram:beam-sp63)`,
          scheme: [
            { marks: 1, for: 'M in both segments and EI' },
            { marks: 1, for: 'integration constants from 4 conditions' },
            { marks: 1, for: 'vmax = 7.09 mm at x = 1.633 m' },
            { marks: 1, for: 'θmax = 8.14 × 10⁻³ rad at C' },
          ],
        },
      ],
    },
    {
      number: 7,
      parts: [
        {
          id: 'd25-7',
          label: '',
          marks: 4,
          co: 'CO-4',
          level: 'L4',
          prompt: md`Determine the maximum deflection of the rectangular wood beam when it is loaded by the two end couples. Use E = 12 GPa.

*(Fig.: simply supported, span 3.6 m; couples 9.6 kN·m at the left end and 6.6 kN·m at the right end; section 160 mm × 120 mm.)*

![Figure for this question.](diagram:qf-beam-2025-q7)`,
          topicIds: ['u3-deflection'],
          answer: md`Read the section as 160 mm wide × 120 mm deep and the couples as both clockwise, which gives Pytel’s answer (P6.8: 12.71 mm at $x=1.042$ m).

$I=\dfrac{160(120)^3}{12}=23.04\times10^6$ mm⁴; $EI=12\times10^9(23.04\times10^{-6})=276.5$ kN·m².

**Moment:** the reactions form a couple, $R=\dfrac{9.6+6.6}{3.6}=4.5$ kN (down at A, up at B). With $x$ from A:
$$M=9.6-4.5x\ \text{kN·m}\qquad(+9.6\text{ at A},\ -6.6\text{ at B})$$

**Integrate:** $EIv'=9.6x-2.25x^2+C_1$; $EIv=4.8x^2-0.75x^3+C_1x$ (with $v(0)=0$).
$v(3.6)=0$: $4.8(12.96)-0.75(46.66)+3.6C_1=0$, so $C_1=-7.56$ kN·m².

**Maximum deflection** where $v'=0$: $2.25x^2-9.6x+7.56=0$, $x=1.042$ m;
$$EIv=4.8(1.086)-0.75(1.131)-7.56(1.042)=-3.515\ \text{kN·m}^3\ \Rightarrow\ v_{max}=\frac{-3.515}{276.5}=-12.71\ \text{mm}$$

![Bending moment and deflected shape under the two end couples (computed).](diagram:beam-2025-q7)`,
          scheme: [
            { marks: 1, for: 'I, EI and M(x)' },
            { marks: 1.5, for: 'integration and boundary conditions' },
            { marks: 1.5, for: 'vmax = 12.7 mm at x = 1.04 m' },
          ],
        },
      ],
    },
    {
      number: 8,
      parts: [
        {
          id: 'd25-8',
          label: '',
          marks: 4,
          co: 'CO-4',
          level: 'L4',
          prompt: md`The cylindrical tank with a spherical end-cap has an outer radius of 2 m and a wall thickness of 25 mm. If the tank is pressurized to 1.5 MPa, determine the longitudinal and circumferential stresses in the cylinder, and the stress in the end-cap.

![Figure for this question.](diagram:thin-p85)`,
          topicIds: ['u6-thin'],
          answer: md`Inner radius $r=2000-25=1975$ mm; $r/t=79$, so thin-wall theory applies.

**Cylinder:**
$$\sigma_c=\frac{pr}{t}=\frac{1.5(1975)}{25}=118.5\ \text{MPa},\qquad \sigma_l=\frac{pr}{2t}=59.3\ \text{MPa}$$

**End cap.** A spherical shell has $\sigma=pR/2t$ with $R$ its **own** radius of curvature. In Pytel’s figure (P8.5) the cap meets the cylinder at 45°, so $R=r/\sin45°=2.793$ m and
$$\sigma=\frac{1.5(2793)}{2(25)}=83.8\ \text{MPa}$$
If the cap on your paper is a hemisphere ($R=r$), $\sigma=pr/2t=59.3$ MPa, equal to $\sigma_l$.

![The tank and its 45° end cap (Pytel Fig. P8.5).](diagram:thin-p85)`,
          scheme: [
            { marks: 1.5, for: 'σc = pr/t = 118.5 MPa' },
            { marks: 1, for: 'σl = pr/2t = 59.3 MPa' },
            { marks: 1.5, for: 'cap stress with its own radius' },
          ],
        },
      ],
    },
    {
      number: 9,
      parts: [
        {
          id: 'd25-9',
          label: '',
          marks: 4,
          co: 'CO-5',
          level: 'L4',
          prompt: md`Find the largest clamping force that can be applied by the cast iron C-clamp if the allowable normal stresses on section m-n are 15 MPa in tension and 30 MPa in compression.

*(Fig.: section m-n with $I=7800$ mm⁴, $A=130$ mm²; centroidal axis 60 mm from the screw; outer fibre 14 mm and inner fibre 11 mm from the centroidal axis.)*

![Figure for this question.](diagram:clamp-p816)`,
          topicIds: ['u3-bending-stress', 'u1-axial-stress'],
          answer: md`The clamping force $P$ acts along the screw, 60 mm from the centroid of m-n. Cutting at m-n, the section carries a tensile force $P$ and a bending moment $M=60P$ (N·mm), which puts the inner fibre (towards the screw) in tension.

**Combined stress** $\sigma=\dfrac{P}{A}\pm\dfrac{Mc}{I}$:
- Inner fibre (tension, $c=11$ mm): $\sigma_t=P\left(\dfrac{1}{130}+\dfrac{60(11)}{7800}\right)=0.0923P\le15$ → $P\le162.5$ N.
- Outer fibre (compression, $c=14$ mm): $\sigma_c=P\left(\dfrac{60(14)}{7800}-\dfrac{1}{130}\right)=0.1000P\le30$ → $P\le300$ N.

**Answer:** $P_{max}=162.5$ N (tension governs).

![The C-clamp and section m-n (Pytel Fig. P8.16).](diagram:clamp-p816)`,
          scheme: [
            { marks: 1, for: 'axial force P and moment 60P on m-n' },
            { marks: 1.5, for: 'tension fibre: P ≤ 162.5 N' },
            { marks: 1, for: 'compression fibre: P ≤ 300 N' },
            { marks: 0.5, for: 'choose 162.5 N' },
          ],
        },
      ],
    },
    {
      number: 10,
      parts: [
        {
          id: 'd25-10',
          label: '',
          marks: 4,
          co: 'CO-6',
          level: 'L3',
          prompt: md`An aluminium tube of length 8 m is used as a simply supported column carrying a 1.2-kN axial load. if the outer diameter of the tube is 50 mm, compute the inner diameter that would provide a factor of safety of 2 against buckling. Use E = 70 GPa for aluminium.`,
          topicIds: ['u5-euler'],
          answer: md`Required critical load $P_{cr}=2(1.2)=2.4$ kN. Pinned ends, $L_e=8$ m.

$$I=\frac{P_{cr}L^2}{\pi^2E}=\frac{2400(8000)^2}{\pi^2(70\,000)}=2.223\times10^5\ \text{mm}^4$$
$$\frac{\pi}{64}\left(50^4-d^4\right)=2.223\times10^5\ \Rightarrow\ d^4=6.25\times10^6-4.529\times10^6=1.721\times10^6,\quad d=36.2\ \text{mm}$$

Check: $A=934$ mm², $\sigma=2.6$ MPa, far below the proportional limit, so Euler applies.

![Pinned–pinned buckling mode, Le = L (computed).](diagram:col-pinned-modes)`,
          scheme: [
            { marks: 1, for: 'Pcr = FS × P = 2.4 kN' },
            { marks: 1.5, for: 'required I from Euler' },
            { marks: 1.5, for: 'd = 36.2 mm' },
          ],
        },
      ],
    },
    {
      number: 11,
      parts: [
        {
          id: 'd25-11',
          label: '',
          marks: 4,
          co: 'CO-6',
          level: 'L4',
          prompt: md`The 5-m-long wood column is built in at its base and stayed by two cables at the top. The turnbuckles in the cables are turned until the tensile force in each cable is T. Determine the value of T that would cause the column to buckle. Use E = 10 GPa for wood.

*(Fig.: section 100 mm × 40 mm; cables at 60° to the ground on either side, in the plane of the 40 mm dimension.)*

![Figure for this question.](diagram:col-p1011)`,
          topicIds: ['u5-euler'],
          answer: md`The cables add a compressive force $P=2T\sin60°$ and hold the top against sideways movement **in their own plane only**.

- **In the cable plane** (bending about the weak axis, $I=\dfrac{100(40)^3}{12}=0.533\times10^6$ mm⁴): fixed–pinned, $L_e=0.7L=3.5$ m:
$$P=\frac{\pi^2(10\,000)(0.533\times10^6)}{3500^2}=4297\ \text{N}$$
- **Out of the cable plane** (strong axis, $I=\dfrac{40(100)^3}{12}=3.333\times10^6$ mm⁴): the top is free, fixed–free, $L_e=2L=10$ m:
$$P=\frac{\pi^2(10\,000)(3.333\times10^6)}{10\,000^2}=3290\ \text{N}$$

The smaller governs: $P_{cr}=3290$ N. Then $2T\sin60°=3290$:
$$T=1900\ \text{N}=1.90\ \text{kN}$$

![The stayed column (Pytel Fig. P10.11).](diagram:col-p1011)

![Mode shapes: fixed–pinned in the cable plane, fixed–free out of it (computed).](diagram:col-p1011-modes)`,
          scheme: [
            { marks: 1, for: 'P = 2T sin 60°' },
            { marks: 1, for: 'cable plane: fixed–pinned, 4.30 kN' },
            { marks: 1, for: 'other plane: fixed–free, 3.29 kN' },
            { marks: 1, for: 'T = 1.90 kN' },
          ],
        },
      ],
    },
  ],
}
