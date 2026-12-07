import type { Paper } from '../types'

const md = String.raw

/**
 * Nov 2018 ME-201 end-semester paper, transcribed from source/2018 mos endsem.pdf (two scanned
 * spreads). No CO or Bloom tags are printed. Most questions are Pytel problems with the units
 * changed to SI: Q1(a) = SP 3.1, Q1(b) = SP 4.3, Q2(a) = SP 5.2's question on the SP 4.3 beam,
 * Q2(b) = P5.6, Q3(a) = the cantilever of §6.2, Q3(b) = SP 8.3, Q4(a) = SP 8.4, Q5(a) = P8.98,
 * Q5(b) = SP 12.7. Q1(b) prints kN where Pytel has lb, so the stresses in Q2(a) come out huge.
 */
export const PAPER_2018: Paper = {
  id: 'nov-2018',
  kind: 'official',
  title: 'Nov 2018 end-semester',
  session: 'November 2018',
  blurb: 'ME-201, answer any five of seven, 8 marks each. A stepped torque, an overhanging beam and its T-section, an inclined beam with a cable, Mohr, a thick cylinder, a pulley shaft, failure theories, Euler and four derivations.',
  sourceFile: 'source/2018 mos endsem.pdf',
  format: {
    attempt: 5,
    maxMarks: 40,
    note: ['Answer any five questions.', 'Assume suitable missing data, if any.', 'All questions carry equal marks.'],
    semester: 'THIRD SEMESTER',
    programme: 'B.Tech.(ME)',
    exam: 'END SEM EXAMINATION',
    course: 'ME-201 MECHANICS OF SOLIDS',
  },
  questions: [
    {
      number: 1,
      parts: [
        {
          id: 'n18-1a',
          label: 'a',
          marks: 4,
          prompt: md`Fig. 1 shows a 60-mm-diameter solid steel cylinder that is built into the support at C and subjected to the torques $T_A$ and $T_B$. Determine the maximum shear stresses in segments AB and BC of the cylinder. Compute the angle of rotation of end A. Use shear modulus value of 80 GPa for steel.

*(Fig. 1: C built in; CB = 1.5 m, BA = 2.5 m; $T_B=1600$ N·m at B, $T_A=3600$ N·m at the free end A, in opposite senses.)*

![Figure for this question.](diagram:qf-shaft-2018)`,
          topicIds: ['u4-circular-shafts'],
          answer: md`**Internal torques** (free bodies from the free end A, as in Pytel SP 3.1):
$$T_{AB}=3600\ \text{N·m},\qquad T_{BC}=3600-1600=2000\ \text{N·m}$$
and the wall reaction is $T_C=2000$ N·m.

**Stresses** ($\tau=16T/\pi d^3$, $\pi(60)^3/16=42\,412$ mm³):
$$\tau_{AB}=\frac{3600\times10^3}{42\,412}=84.9\ \text{MPa},\qquad \tau_{BC}=\frac{2000\times10^3}{42\,412}=47.2\ \text{MPa}$$

**Rotation of A** ($J=\pi(60)^4/32=1.272\times10^6$ mm⁴, $GJ=1.018\times10^{11}$ N·mm²):
$$\theta_A=\sum\frac{TL}{GJ}=\frac{3600\times10^3(2500)+2000\times10^3(1500)}{1.018\times10^{11}}=0.118\ \text{rad}=6.75°$$
in the sense of $T_A$.

![Shaft, internal torque and twist along CBA (computed).](diagram:shaft-2018)`,
          scheme: [
            { marks: 1, for: 'internal torques 3600 and 2000 N·m' },
            { marks: 1.5, for: 'τAB = 84.9, τBC = 47.2 MPa' },
            { marks: 1.5, for: 'θA = 0.118 rad = 6.75°' },
          ],
        },
        {
          id: 'n18-1b',
          label: 'b',
          marks: 4,
          prompt: md`The overhanging beam ABC in Fig. 2 carries a concentrated load and a uniformly distributed load. Draw the shear force and bending moment diagrams. Neglect the weight of the beam.

*(Fig. 2: 200 kN at the free end A; pin at B, 4 m from A; roller at C, 10 m from B; 120 kN/m over BC.)*

![Figure for this question.](diagram:qf-beam-2018-q1b)`,
          topicIds: ['u3-sfd-bmd'],
          answer: md`**Reactions** ($\sum M_B=0$, UDL resultant 1200 kN at 5 m from B):
$$10R_C=1200(5)-200(4)\ \Rightarrow\ R_C=520\ \text{kN},\qquad R_B=1400-520=880\ \text{kN}$$

**Segment AB** ($0<x<4$, $x$ from A): $V=-200$ kN, $M=-200x$; $M_B=-800$ kN·m.

**Segment BC** ($4<x<14$): $V=-200+880-120(x-4)=680-120(x-4)$;
$M=-200x+880(x-4)-60(x-4)^2$.

$V=0$ at $x-4=680/120=5.667$ m, i.e. $x=9.667$ m:
$$M_{max}=-200(9.667)+880(5.667)-60(5.667)^2=+1126.7\ \text{kN·m}$$

So the SFD steps from −200 to +680 kN at B, falls linearly to −520 kN at C; the BMD is a straight line to −800 kN·m at B, then a parabola up to +1126.7 kN·m and back to 0 at C (point of contraflexure 1.33 m right of B).

![Load, shear force and bending moment diagrams (computed).](diagram:beam-2018-q1b)`,
          scheme: [
            { marks: 1, for: 'reactions 880 and 520 kN' },
            { marks: 1.5, for: 'SFD with V = 0 at 9.67 m' },
            { marks: 1.5, for: 'BMD: −800 at B, +1126.7 kN·m max' },
          ],
        },
      ],
    },
    {
      number: 2,
      parts: [
        {
          id: 'n18-2a',
          label: 'a',
          marks: 4,
          prompt: md`The beam in Fig. 2 (Q1(b)) has the T-shaped cross-section shown in Fig. 3. Determine the values and locations of the maximum tensile and compressive bending stresses.

*(Fig. 3: flange 150 mm × 20 mm; web 20 mm thick, 200 mm deep.)*`,
          topicIds: ['u3-bending-stress'],
          answer: md`**Section** (from the bottom): web $4000$ mm² at $y=100$, flange $3000$ mm² at $y=210$.
$$\bar y=\frac{4000(100)+3000(210)}{7000}=147.1\ \text{mm}\quad(72.9\ \text{mm below the top})$$
$$I=\frac{20(200)^3}{12}+4000(47.1)^2+\frac{150(20)^3}{12}+3000(62.9)^2=34.18\times10^6\ \text{mm}^4$$

**Two critical sections** (from Q1(b)):
- $M=+1126.7$ kN·m at $x=9.67$ m (sagging: bottom in tension):
  $\sigma_t=\dfrac{1126.7\times10^6(147.1)}{34.18\times10^6}=4851$ MPa (bottom), $\sigma_c=2402$ MPa (top).
- $M=-800$ kN·m at B (hogging: top in tension):
  $\sigma_t=\dfrac{800\times10^6(72.9)}{34.18\times10^6}=1705$ MPa (top), $\sigma_c=3444$ MPa (bottom).

**Answer:** maximum tension **4851 MPa** at the bottom, 9.67 m from A; maximum compression **3444 MPa** at the bottom, over support B. The compression peak is at the hogging section even though that moment is smaller, because the bottom fibre is twice as far from the neutral axis.

The values are impossible for a real beam: the paper put kN where Pytel’s SP 4.3 has lb. Read the loads as N and every stress is 1000 times smaller (4.85 and 3.44 MPa); the method and locations are unchanged.

![T-section under the sagging maximum, +1126.7 kN·m (computed).](diagram:sec-2018-pos)

![T-section under the hogging maximum, −800 kN·m (computed).](diagram:sec-2018-neg)`,
          scheme: [
            { marks: 1, for: 'centroid and I' },
            { marks: 1, for: 'both critical moments identified' },
            { marks: 1.5, for: 'four fibre stresses' },
            { marks: 0.5, for: 'locations of the maxima' },
          ],
        },
        {
          id: 'n18-2b',
          label: 'b',
          marks: 4,
          prompt: md`A beam with the square cross-section shown carries a maximum bending moment of 24000 Nm. Determine the maximum bending stress if the beam is first oriented as shown in Fig. 4(a), and then as shown in Fig. 4(b). For both orientations, the z-axis is the neutral axis; that is, the axis about which the bending moment acts.

*(Fig. 4: a 150 mm square; (a) sides parallel to z, (b) turned 45°, a diagonal on z.)*

![Figure for this question.](diagram:qf-square-2018)`,
          topicIds: ['u3-bending-stress'],
          answer: md`The second moment of area of a square is the same about **every** centroidal axis: $I=\dfrac{b^4}{12}=\dfrac{150^4}{12}=42.19\times10^6$ mm⁴. Only $c$ changes.

**(a)** $c=75$ mm:
$$\sigma_{max}=\frac{Mc}{I}=\frac{24\times10^6(75)}{42.19\times10^6}=42.7\ \text{MPa}$$
(the same as $M/S$ with $S=b^3/6=562\,500$ mm³).

**(b)** $c=b/\sqrt2=106.1$ mm:
$$\sigma_{max}=\frac{24\times10^6(106.1)}{42.19\times10^6}=60.3\ \text{MPa}$$

Turned on its corner the beam is $\sqrt2=1.41$ times more highly stressed, because the corner fibres are farther out with little material near them.

![The two orientations and their extreme-fibre stresses (sketch).](diagram:square-2018)`,
          scheme: [
            { marks: 1, for: 'I the same in both orientations' },
            { marks: 1.5, for: '(a) 42.7 MPa' },
            { marks: 1.5, for: '(b) 60.3 MPa with c = b/√2' },
          ],
        },
      ],
    },
    {
      number: 3,
      parts: [
        {
          id: 'n18-3a',
          label: 'a',
          marks: 4,
          prompt: md`The cantilever AB of length L shown in Fig. 5 carries a uniformly distributed load of intensity w, which includes the weight of the beam. Derive the equation of deflection curve. Compute the maximum displacement of the beam.

*(Fig. 5: built in at A, free at B, w N/m over the whole length L.)*

![Figure for this question.](diagram:qf-beam-2018-q3a)`,
          topicIds: ['u3-deflection'],
          answer: md`$x$ from the wall A. **Moment** of the part to the right of a section: $M=-\dfrac{w(L-x)^2}{2}$.

**Integrate** $EIv''=M$:
$$EIv'=\frac{w(L-x)^3}{6}+C_1,\qquad EIv=-\frac{w(L-x)^4}{24}+C_1x+C_2$$

**Built-in end** $v'(0)=0$: $C_1=-\dfrac{wL^3}{6}$. $v(0)=0$: $C_2=\dfrac{wL^4}{24}$.

$$\boxed{v=-\frac{w}{24EI}\left[(L-x)^4-L^4+4L^3x\right]=-\frac{wx^2}{24EI}\left(x^2-4Lx+6L^2\right)}$$

**Maximum** at the free end $x=L$:
$$v_{max}=-\frac{wL^4}{8EI}\ (\text{downward}),\qquad \theta_B=-\frac{wL^3}{6EI}$$

![Cantilever with a full UDL: moment and elastic curve, drawn for w = 1 kN/m, L = 1 m, EI = 1 kN·m² (computed).](diagram:beam-2018-q3a)`,
          scheme: [
            { marks: 1, for: 'M(x)' },
            { marks: 1.5, for: 'integration with v = v′ = 0 at the wall' },
            { marks: 1.5, for: 'vmax = wL⁴/8EI at B' },
          ],
        },
        {
          id: 'n18-3b',
          label: 'b',
          marks: 4,
          prompt: md`The wood beam ABCD in Fig. 6 carries two vertical loads. The beam is supported by a pin at A and the horizontal cable CE. Determine the magnitude of the largest stress (tensile or compressive) in the beam and its location. Neglect the weight of the beam.

*(Fig. 6: horizontal spacing A–B, B–C, C–D 4 m each; C is 6 m above A; cable CE horizontal; 6000 N at B, 3000 N at D; section 150 mm × 300 mm.)*

![Figure for this question.](diagram:sp-8-3)`,
          topicIds: ['u3-bending-stress', 'u1-axial-stress'],
          answer: md`Pytel SP 8.3 with m for ft and N for lb. The beam rises 6 m in 8 m, so it is at $\theta=36.87°$ ($\cos=0.8$, $\sin=0.6$) and AB = BC = CD = 5 m along the beam.

**Section:** $A=150(300)=45\,000$ mm², $S=\dfrac{150(300)^2}{6}=2.25\times10^6$ mm³.

**Equilibrium:** $\sum M_A$: $6T=6000(4)+3000(12)$, so $T=10\,000$ N; $A_h=10\,000$ N, $A_v=9000$ N.

**Resolve along and across the beam:**

| Segment | Axial $P$ (N) | Shear $V$ (N) |
|---|---|---|
| AB | 13 400 C | 1200 |
| BC | 9800 C | −3600 |
| CD | 1800 C | 2400 |

**Moments:** $M_B=1200(5)=6000$ N·m; $M_C=6000-3600(5)=-12\,000$ N·m; $M_D=0$.

**Largest stress** is just below C in BC, where $|M|$ is largest and the axial force is 9800 N:
$$\sigma=-\frac{9800}{45\,000}-\frac{12\,000\times10^3}{2.25\times10^6}=-0.22-5.33=-5.55\ \text{MPa}$$
**5.55 MPa compression**, at C (on the lower face). The tension on the upper face there is $5.33-0.22=5.12$ MPa.

![The inclined beam, pin and cable; Pytel’s figure in ft and lb, the paper’s numbers in m and N (Pytel SP 8.3).](diagram:sp-8-3)`,
          scheme: [
            { marks: 1, for: 'T and the pin reactions' },
            { marks: 1, for: 'axial forces along the beam' },
            { marks: 1, for: 'bending moments, |M|max = 12 kN·m at C' },
            { marks: 1, for: 'σ = P/A + M/S = 5.55 MPa' },
          ],
        },
      ],
    },
    {
      number: 4,
      parts: [
        {
          id: 'n18-4a',
          label: 'a',
          marks: 4,
          prompt: md`The state of plane stress at a point with respect to the xy-axes is shown in Fig. 7. Determine the equivalent state of stress with respect to the x'y' axes. Show the results on a sketch of an element aligned with the x' and y' axes. Determine the principal stresses and maximum shear stress.

*(Fig. 7: $\sigma_x=30$ MPa, $\sigma_y=60$ MPa, $\tau_{xy}=40$ MPa; $x'$ at 30° counterclockwise from $x$.)*

![Figure for this question.](diagram:qf-el-2018)`,
          topicIds: ['u2-plane-stress'],
          answer: md`Pytel SP 8.4. $\bar\sigma=45$ MPa, $2\theta=60°$.
$$\sigma_{x'}=45+(-15)\cos60°+40\sin60°=72.1\ \text{MPa}$$
$$\sigma_{y'}=45-(-15)\cos60°-40\sin60°=17.9\ \text{MPa}$$
$$\tau_{x'y'}=-(-15)\sin60°+40\cos60°=33.0\ \text{MPa}$$
Check: $72.1+17.9=90=\sigma_x+\sigma_y$ ✓.

**Principal:** $R=\sqrt{15^2+40^2}=42.72$ MPa; $\sigma_1=87.7$ MPa, $\sigma_2=2.28$ MPa, at $\theta_1=55.3°$. $\tau_{max}=42.7$ MPa in the plane ($\tau_{abs}=\sigma_1/2=43.9$ MPa, since both are tensile).

![The given element and the element at 30° with its stresses (computed).](diagram:el-sp84)

![Mohr’s circle, the diameter rotated 60° to x′y′ (computed).](diagram:mohr-sp84)`,
          scheme: [
            { marks: 2, for: 'σx′, σy′, τx′y′ on a sketch' },
            { marks: 1, for: 'σ1, σ2' },
            { marks: 1, for: 'τmax' },
          ],
        },
        {
          id: 'n18-4b',
          label: 'b',
          marks: 4,
          prompt: md`Find radial and tangential stresses at inner and outer radii in a close-ended thick cylinder of outer radius 1m and thickness 0.25m for an internal pressure 5 MPa. What are the radial and circumferential strains at inner radius? What is the increase in inner radius of cylinder? $E=200$ GPa and $\nu=0.3$.`,
          topicIds: ['u6-thick'],
          answer: md`$r_i=750$, $r_o=1000$ mm. **Lamé:** $a=\dfrac{5(750)^2}{1000^2-750^2}=6.429$ MPa, $b=6.429\times10^6$.

| | $r_i=750$ | $r_o=1000$ |
|---|---|---|
| radial $\sigma_r$ | −5 MPa | 0 |
| tangential $\sigma_t$ | 17.86 MPa | 12.86 MPa |

Closed ends: $\sigma_l=a=6.43$ MPa.

**Strains at $r_i$:**
$$\varepsilon_r=\frac{-5-0.3(17.86+6.43)}{200\,000}=-61.4\times10^{-6},\qquad \varepsilon_t=\frac{17.86+0.3(5)-0.3(6.43)}{200\,000}=87.1\times10^{-6}$$

**Increase of inner radius:** $\delta r_i=r_i\varepsilon_t=750(87.1\times10^{-6})=0.065$ mm.

![Hoop and radial stress through the wall (computed).](diagram:lame-2018)`,
          scheme: [
            { marks: 1, for: 'Lamé constants' },
            { marks: 1, for: 'stresses at both radii' },
            { marks: 1, for: 'strains with σl' },
            { marks: 1, for: 'δri = 0.065 mm' },
          ],
        },
      ],
    },
    {
      number: 5,
      parts: [
        {
          id: 'n18-5a',
          label: 'a',
          marks: 4,
          prompt: md`A shaft carries the loads shown in Fig. 8. If the working shear stress is 80 MPa, determine the smallest allowable diameter of the shaft. Neglect the weight of the pulleys and the shaft as well as stress due to the transverse shear force.

*(Fig. 8: bearings A and D; pulleys B (radius 250 mm, belt pulls 150 N and 1350 N) and C (radius 125 mm, belt pulls 2700 N and 300 N); A–B, B–C, C–D 600 mm each; all belt pulls vertical.)*

![Figure for this question.](diagram:shaft-p898)`,
          topicIds: ['u4-combined'],
          answer: md`Pytel P8.98.

**Torque:** pulley B: $(1350-150)(0.25)=300$ N·m in; pulley C: $(2700-300)(0.125)=300$ N·m out. So $T=300$ N·m in BC, zero elsewhere.

**Bending** (all pulls vertical): 1500 N at B, 3000 N at C, span 1.8 m.
$R_D=\dfrac{1500(0.6)+3000(1.2)}{1.8}=2500$ N, $R_A=2000$ N.
$M_B=2000(0.6)=1200$ N·m, $M_C=2500(0.6)=1500$ N·m.

**Critical section:** C, where $M=1500$ N·m and $T=300$ N·m act together. Maximum shear stress:
$$\tau_{max}=\frac{16}{\pi d^3}\sqrt{M^2+T^2}=\frac{16(1529.7)}{\pi d^3}\le80\times10^6$$
$$d^3=\frac{16(1529.7)}{\pi(80\times10^6)}=9.74\times10^{-5}\ \text{m}^3,\qquad d=0.0460\ \text{m}=46.0\ \text{mm}$$
(At B: $\sqrt{1200^2+300^2}=1237$ N·m gives only 42.9 mm.)

![The shaft, pulleys and belt pulls (Pytel Fig. P8.98).](diagram:shaft-p898)

![Bending moment along the shaft from the vertical belt pulls (computed).](diagram:beam-2018-q5a)`,
          scheme: [
            { marks: 1, for: 'torques from the belt pulls' },
            { marks: 1, for: 'bearing reactions and BM at B and C' },
            { marks: 1, for: 'equivalent √(M² + T²) at C' },
            { marks: 1, for: 'd = 46.0 mm' },
          ],
        },
        {
          id: 'n18-5b',
          label: 'b',
          marks: 4,
          prompt: md`The 90-mm-diameter steel bar in Fig. 9 carries the bending moment $M=2.21$ kNm and a torque $T$. If the yield strength of steel is 40 MPa, determine the largest torque $T$ that can be applied without causing yielding. Use (1) the maximum shear stress theory; and (2) the maximum distortion energy theory.`,
          topicIds: ['u2-failure'],
          answer: md`Pytel SP 12.7 in SI.

**Surface stresses:** $\sigma=\dfrac{32M}{\pi d^3}=\dfrac{32(2210)}{\pi(0.09)^3}=30.88$ MPa; $\tau=\dfrac{16T}{\pi d^3}=6.987\times10^{-3}T$ MPa ($T$ in N·m).

Principal stresses $\sigma_{1,2}=15.44\pm R$, $R=\sqrt{15.44^2+\tau^2}$; they have opposite signs.

**(1) Tresca:** $\sigma_1-\sigma_2=2R=40$, $R=20$: $\tau=\sqrt{20^2-15.44^2}=12.71$ MPa, so $T=1820$ N·m $=1.82$ kN·m.

**(2) von Mises:** $\sigma_1^2+\sigma_2^2-\sigma_1\sigma_2=c^2+3R^2=40^2$ with $c=15.44$: $R=21.30$, $\tau=14.68$ MPa, so $T=2101$ N·m $=2.10$ kN·m.

von Mises allows about 15 % more torque.

![The two limiting states on the failure envelopes (computed).](diagram:failure-sp127)`,
          scheme: [
            { marks: 1, for: 'σ and τ at the surface' },
            { marks: 1.5, for: 'Tresca: T = 1.82 kN·m' },
            { marks: 1.5, for: 'von Mises: T = 2.10 kN·m' },
          ],
        },
      ],
    },
    {
      number: 6,
      parts: [
        {
          id: 'n18-6a',
          label: 'a',
          marks: 4,
          prompt: md`An aluminum bar of rectangular cross-section (30 mm × 60 mm) and length 2 m is fixed at the base and free at the top. E= 70 GPa. Determine the Euler buckling load.`,
          topicIds: ['u5-euler'],
          answer: md`Fixed–free: $L_e=2L=4$ m; weak axis $I_{min}=\dfrac{60(30)^3}{12}=1.35\times10^5$ mm⁴.
$$P_{cr}=\frac{\pi^2(70\,000)(1.35\times10^5)}{4000^2}=5829\ \text{N}=5.83\ \text{kN}$$
$\sigma=3.2$ MPa, far below the proportional limit, so Euler applies.

![Fixed–free column, Le = 2L (computed).](diagram:col-cantilever-modes)`,
          scheme: [
            { marks: 1, for: 'Le = 2L' },
            { marks: 1, for: 'least I' },
            { marks: 2, for: 'Pcr = 5.83 kN' },
          ],
        },
        {
          id: 'n18-6b',
          label: 'b',
          marks: 4,
          prompt: md`Given the material constants $E=210$ G Pa and $\nu=0.3$, find the strain tensor corresponding to the stress tensor given below:
$$\sigma\,(\text{MPa})=\begin{pmatrix}100&150&0\\150&200&0\\0&0&300\end{pmatrix}$$`,
          topicIds: ['u2-strain-hooke'],
          answer: md`$G=\dfrac{E}{2(1+\nu)}=80.77$ GPa.

**Normal strains** (generalised Hooke’s law):
$$\varepsilon_x=\frac{100-0.3(500)}{210\,000}=-238.1\times10^{-6},\quad \varepsilon_y=\frac{200-0.3(400)}{210\,000}=381.0\times10^{-6},\quad \varepsilon_z=\frac{300-0.3(300)}{210\,000}=1000\times10^{-6}$$

**Shear:** $\gamma_{xy}=150/80\,770=1857\times10^{-6}$; the tensor holds **half** of it, $\varepsilon_{xy}=928.6\times10^{-6}$. The other shears are zero.

$$[\varepsilon]=\begin{bmatrix}-238.1&928.6&0\\928.6&381.0&0\\0&0&1000\end{bmatrix}\times10^{-6}$$

![Mohr’s circle of the xy-part; σz = 300 MPa is already principal (computed).](diagram:mohr-q6b)`,
          scheme: [
            { marks: 2, for: 'three normal strains' },
            { marks: 1, for: 'γxy/2 in the tensor' },
            { marks: 1, for: 'tensor written out' },
          ],
        },
      ],
    },
    {
      number: 7,
      pick: 2,
      parts: [
        {
          id: 'n18-7a',
          label: 'a',
          marks: 4,
          prompt: md`Derive any two: Bending stress formula`,
          topicIds: ['u3-bending-stress'],
          answer: md`**Assumptions:** pure bending; straight beam with a plane of symmetry, loads in it; plane sections stay plane and normal to the axis; linear-elastic, homogeneous, same $E$ in tension and compression.

**Strain:** a fibre at distance $y$ from the neutral surface, radius $\rho$: $\varepsilon=-y/\rho$. **Stress:** $\sigma=-Ey/\rho$.

**Equilibrium:**
- $\int\sigma\,dA=0\Rightarrow\int y\,dA=0$: the neutral axis passes through the centroid.
- $M=\int-y\sigma\,dA=\dfrac{E}{\rho}\int y^2dA=\dfrac{EI}{\rho}$.

Hence
$$\frac{M}{I}=\frac{\sigma}{y}=\frac{E}{\rho},\qquad \sigma_{max}=\frac{Mc}{I}=\frac{M}{S}$$

![A beam slice before and after bending (Pytel Fig. 5.2).](diagram:bending-element)`,
          scheme: [
            { marks: 1, for: 'assumptions' },
            { marks: 1, for: 'strain linear in y' },
            { marks: 1, for: 'NA through the centroid' },
            { marks: 1, for: 'M/I = σ/y = E/R' },
          ],
        },
        {
          id: 'n18-7b',
          label: 'b',
          marks: 4,
          prompt: md`Derive any two: Torsional stress formula for a circular rod`,
          topicIds: ['u4-circular-shafts'],
          answer: md`**Assumptions:** sections stay plane and circular, radii stay straight, no change in length; homogeneous, linear-elastic; constant torque.

**Strain:** in a slice $dx$ the faces rotate by $d\theta$. A line at radius $\rho$ tilts by $\gamma$ with $\rho\,d\theta=\gamma\,dx$, so $\gamma=\rho\,\dfrac{d\theta}{dx}$.

**Stress:** $\tau=G\gamma=G\rho\dfrac{d\theta}{dx}$, linear in $\rho$.

**Equilibrium:** $T=\int\rho\tau\,dA=G\dfrac{d\theta}{dx}\int\rho^2dA=G\dfrac{d\theta}{dx}J$.

$$\frac{T}{J}=\frac{\tau}{\rho}=\frac{G\theta}{L},\qquad \tau_{max}=\frac{Tr}{J}=\frac{16T}{\pi d^3}\ (\text{solid})$$

![A core of radius ρ: the shear strain γ is the helix angle (Pytel Fig. 3.2).](diagram:torsion-strain)`,
          scheme: [
            { marks: 1, for: 'assumptions' },
            { marks: 1, for: 'γ = ρ dθ/dx' },
            { marks: 1, for: 'τ = Gρ dθ/dx' },
            { marks: 1, for: 'T/J = τ/ρ = Gθ/L' },
          ],
        },
        {
          id: 'n18-7c',
          label: 'c',
          marks: 4,
          prompt: md`Derive any two: Euler's critical load for a pin-ended column`,
          topicIds: ['u5-euler'],
          answer: md`**Assumptions:** straight, prismatic, homogeneous; axial load; elastic; small deflections; pinned ends.

Bent shape $v(x)$: $M=-Pv$, so $EIv''+Pv=0$, i.e. $v''+k^2v=0$ with $k^2=P/EI$.
$v=C_1\sin kx+C_2\cos kx$. $v(0)=0\Rightarrow C_2=0$. $v(L)=0\Rightarrow C_1\sin kL=0$, so for a bent shape $kL=n\pi$. Least load, $n=1$:
$$P_{cr}=\frac{\pi^2EI}{L^2}$$
with $I$ the least second moment; mode shape a half sine wave.

![Free body of the bent pinned column (Pytel Fig. 10.3).](diagram:col-euler-fbd)`,
          scheme: [
            { marks: 1, for: 'assumptions' },
            { marks: 1, for: 'EIv″ = −Pv' },
            { marks: 1, for: 'boundary conditions' },
            { marks: 1, for: 'Pcr = π²EI/L²' },
          ],
        },
        {
          id: 'n18-7d',
          label: 'd',
          marks: 4,
          prompt: md`Derive any two: Expression for Bulk modulus in terms of Young's modulus and Poisson's ratio.`,
          topicIds: ['u2-strain-hooke'],
          answer: md`A cube of side $l$ under equal normal stress $\sigma$ on all faces (isotropic, linear-elastic).

**Strain of each side** (its own stress stretches it, the other two contract it):
$$\varepsilon=\frac{\sigma}{E}-\nu\frac{\sigma}{E}-\nu\frac{\sigma}{E}=\frac{\sigma}{E}(1-2\nu)$$

**Volumetric strain:** $V=l^3$, $\delta V=3l^2\delta l$, so $\varepsilon_v=3\varepsilon=\dfrac{3\sigma}{E}(1-2\nu)$.

**Bulk modulus** $K=\sigma/\varepsilon_v$:
$$K=\frac{E}{3(1-2\nu)}$$
As $\nu\to0.5$, $K\to\infty$ (incompressible).

![Element under three normal stresses and the strains each produces (Pytel Fig. 2.10).](diagram:triaxial-hooke)`,
          scheme: [
            { marks: 1.5, for: 'strain of a side under hydrostatic stress' },
            { marks: 1.5, for: 'εv = 3ε' },
            { marks: 1, for: 'K = E/3(1 − 2ν)' },
          ],
        },
      ],
    },
  ],
}
