import type { Paper } from '../types'

const md = String.raw

/**
 * Nov 2019 ME-201 end-semester paper, transcribed from source/2019 mos endsem.pdf (two pages).
 * No CO or Bloom tags are printed. "ν = 0.3" in 4(b) is hand-written on the scan.
 * Q1(a) is a statics (frame) problem, outside the ME-201 syllabus; it is answered anyway.
 */
export const PAPER_2019: Paper = {
  id: 'nov-2019',
  kind: 'official',
  title: 'Nov 2019 end-semester',
  session: 'November 2019',
  blurb: 'ME-201, answer any five of six, 8 marks each. A frame (statics), a fixed bar, an overhanging beam, Mohr, a hollow shaft, Euler, a thick cylinder.',
  sourceFile: 'source/2019 mos endsem.pdf',
  format: {
    attempt: 5,
    maxMarks: 40,
    note: ['Answer any five questions.', 'All questions carry equal marks.'],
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
          id: 'n19-1a',
          label: 'a',
          marks: 4,
          prompt: md`Calculate the total shear force on each of the pins A, B and F of the frame structure loaded as shown in Fig. 1. Each bar is inclined at 45° and AE and BD are connected at their mid-points F.

*(Fig. 1: A and B pinned to a wall, A above B; bars AE and BD cross at F; links DC and EC meet at C, which carries 1000 N downward.)*

![Figure for this question.](diagram:qf-frame-2019)`,
          topicIds: ['u1-axial-stress'],
          answer: md`*Statics of a frame: not in the ME-201 syllabus, but it is on the paper.*

Take $A(0,2a)$, $B(0,0)$, $D(2a,2a)$, $E(2a,0)$, $C(3a,a)$, $F(a,a)$, so every bar is at 45°.

**Links DC and EC** are two-force members. Joint C:
- $\sum F_x=0$: $F_{EC}=-F_{DC}$.
- $\sum F_y=0$: $\dfrac{F_{DC}}{\sqrt2}-\dfrac{F_{EC}}{\sqrt2}=1000$, so $F_{DC}=707$ N (tension), $F_{EC}=707$ N (compression).

So DC pulls D with (500, −500) N and EC pushes E with (−500, −500) N.

**Bar BD** (pins B, F, D), with the pin force at F on BD written $(F_x,F_y)$: $\sum M_B=0$: $a(F_y-F_x)+2a(-500-500)=0$, so $F_y-F_x=2000$.

**Bar AE** (pins A, F, E), carrying $(-F_x,-F_y)$ at F: $\sum M_A=0$: $a(-F_y-F_x)-2000a=0$, so $F_x+F_y=-2000$.

So $F_x=-2000$ N, $F_y=0$: **pin F carries 2000 N**.

**Wall pins:** BD: $\vec B=-(\vec F+\vec D)=(1500,\,500)$ N; AE: $\vec A=(-1500,\,500)$ N.
$$|A|=|B|=\sqrt{1500^2+500^2}=1581\ \text{N}$$
Check: $A_y+B_y=1000$ N ✓; moments about B: $2a(1500)-3a(1000)=0$ ✓.

![The frame with the pin forces (sketch; geometry as assumed above).](diagram:frame-2019)`,
          scheme: [
            { marks: 1, for: 'two-force links: 707 N each' },
            { marks: 1.5, for: 'moment equations of the two bars → F = 2000 N' },
            { marks: 1.5, for: 'A = B = 1581 N, with a check' },
          ],
        },
        {
          id: 'n19-1b',
          label: 'b',
          marks: 4,
          prompt: md`For the bar shown in Fig. 2, find the reactions when $E=210$ G Pa. Find the strain energy stored in the bar. Calculate the work done by external force. Is it equal to the strain energy?

*(Fig. 2: bar fixed at both ends, two 1 m lengths, 1 kN acting axially at the middle; $A=1$ cm².)*

![Figure for this question.](diagram:qf-bar-2019)`,
          topicIds: ['u1-indeterminate', 'u1-energy'],
          answer: md`**Equilibrium:** $R_A+R_B=1000$ N. **Compatibility:** total change in length zero; the left half is in tension $R_A$, the right half in compression $R_B$:
$$\frac{R_A(1)}{EA}-\frac{R_B(1)}{EA}=0\ \Rightarrow\ R_A=R_B=500\ \text{N}$$

**Strain energy:**
$$U=2\cdot\frac{500^2(1)}{2(210\times10^9)(10^{-4})}=0.0119\ \text{J}$$

**Work done:** the load point moves $\delta=\dfrac{500(1)}{21\times10^6}=2.38\times10^{-5}$ m, so
$$W=\tfrac12P\delta=\tfrac12(1000)(2.38\times10^{-5})=0.0119\ \text{J}$$

Yes, they are equal: for a gradually applied load the work done is stored as strain energy.

![The bar and its axial force diagram (computed).](diagram:bar-2019)`,
          scheme: [
            { marks: 1.5, for: 'compatibility → R = 500 N each' },
            { marks: 1, for: 'U = 0.0119 J' },
            { marks: 1, for: 'W = ½Pδ = 0.0119 J' },
            { marks: 0.5, for: 'equal, with reason' },
          ],
        },
      ],
    },
    {
      number: 2,
      parts: [
        {
          id: 'n19-2a',
          label: 'a',
          marks: 4,
          prompt: md`Draw shear force and bending moment diagrams for the beam shown in Fig. 3.

*(Fig. 3: pin at the left end, roller 2 m along, overhang 1 m with 1 kN at the free end; section 10 mm wide × 20 mm deep; $E=210$ GPa.)*

![Figure for this question.](diagram:qf-beam-2019)`,
          topicIds: ['u3-sfd-bmd'],
          answer: md`Call the pin A, the roller B and the free end C.

**Reactions:** $\sum M_A$: $2R_B=1(3)$, $R_B=1.5$ kN up; $R_A=1-1.5=-0.5$ kN (0.5 kN **down**).

**Shear force:** AB: $V=-0.5$ kN; BC: $V=-0.5+1.5=+1$ kN.

**Bending moment:** AB: $M=-0.5x$, so $M_B=-1$ kN·m; BC: $M=-1(3-x)$, back to 0 at C.

The beam is in hogging throughout; $|M|_{max}=1$ kN·m over the roller.

![Load, shear force and bending moment diagrams (computed).](diagram:beam-2019)`,
          scheme: [
            { marks: 1, for: 'reactions, R_A downward' },
            { marks: 1.5, for: 'SFD' },
            { marks: 1.5, for: 'BMD, Mmax = −1 kN·m at B' },
          ],
        },
        {
          id: 'n19-2b',
          label: 'b',
          marks: 4,
          prompt: md`Find maximum bending stress in the beam in Q 2(a). Find equation of deflection curve of the beam.

![Figure for this question.](diagram:qf-beam-2019)`,
          topicIds: ['u3-bending-stress', 'u3-deflection'],
          answer: md`**Stress.** $I=\dfrac{10(20)^3}{12}=6667$ mm⁴, $c=10$ mm:
$$\sigma_{max}=\frac{Mc}{I}=\frac{1\times10^6(10)}{6667}=1500\ \text{MPa}$$
at B (tension on top). This is far above any yield stress: the section is much too small for 1 kN on these spans, but this is what the numbers give.

**Deflection curve** (Macaulay, $x$ from A, kN and m): $EIy''=M=-0.5x+1.5\langle x-2\rangle$.
$$EIy'=-0.25x^2+0.75\langle x-2\rangle^2+C_1,\qquad EIy=-\frac{x^3}{12}+0.25\langle x-2\rangle^3+C_1x+C_2$$
$y(0)=0$: $C_2=0$. $y(2)=0$: $-\tfrac{8}{12}+2C_1=0$, $C_1=\tfrac13$.
$$EIy=-\frac{x^3}{12}+\frac{x}{3}+\frac14\langle x-2\rangle^3$$

With $EI=210\times10^9(6.667\times10^{-9})=1400$ N·m² $=1.4$ kN·m²: the span AB rises to $y=0.257/1.4=0.18$ m at $x=1.155$ m, and the tip C drops $y_C=-1.0/1.4=-0.71$ m. Again unrealistically large, for the same reason.

![Bending moment and deflected shape, EI = 1.4 kN·m² (computed).](diagram:beam-2019-defl)`,
          scheme: [
            { marks: 1, for: 'σ = Mc/I = 1500 MPa at B' },
            { marks: 2, for: 'Macaulay integration and constants' },
            { marks: 1, for: 'deflection curve stated' },
          ],
        },
      ],
    },
    {
      number: 3,
      parts: [
        {
          id: 'n19-3a',
          label: 'a',
          marks: 4,
          prompt: md`A plane element (Fig. 4) is subjected to the stresses $\sigma_{xx}=50$ MPa, $\sigma_{yy}=100$ MPa, $\sigma_{xy}=25$ MPa. Find principal stresses and maximum shear stress existing in the element. Find normal stress and shear stress on plane with normal at 30 degree with the x-axis.

![Figure for this question.](diagram:qf-el-2019)`,
          topicIds: ['u2-plane-stress'],
          answer: md`$\bar\sigma=75$ MPa, $R=\sqrt{(-25)^2+25^2}=35.36$ MPa.

- $\sigma_1=110.4$ MPa, $\sigma_2=39.6$ MPa. $\tan2\theta_p=\dfrac{50}{-50}=-1$: $\theta_1=67.5°$ (gives $\sigma_1$), $\theta_2=-22.5°$.
- $\tau_{max}=35.4$ MPa in the plane; both principal stresses are tensile, so the absolute maximum is $\sigma_1/2=55.2$ MPa.

**Plane with normal at 30°** ($2\theta=60°$):
$$\sigma_n=75+(-25)\cos60°+25\sin60°=84.2\ \text{MPa}$$
$$\tau=-(-25)\sin60°+25\cos60°=34.2\ \text{MPa}$$

![Mohr’s circle with the 30° plane marked (computed).](diagram:mohr-q2019)

![The element and the element rotated 30° (computed).](diagram:el-q2019)`,
          scheme: [
            { marks: 1.5, for: 'σ1, σ2 and their planes' },
            { marks: 1, for: 'τmax' },
            { marks: 1.5, for: 'σn = 84.2, τ = 34.2 MPa on the 30° plane' },
          ],
        },
        {
          id: 'n19-3b',
          label: 'b',
          marks: 4,
          prompt: md`A hollow shaft of inside diameter equal to one-half of outside diameter is subjected to a torque of 35 kNm. If outside diameter of the shaft is 10 cm, find the maximum shear stress in the shaft. Find the twist in the shaft if length of shaft is 1 m and shear modulus is 70 GPa.`,
          topicIds: ['u4-circular-shafts'],
          answer: md`$D=100$ mm, $d=50$ mm.
$$J=\frac{\pi}{32}\left(100^4-50^4\right)=9.204\times10^6\ \text{mm}^4$$
$$\tau_{max}=\frac{TR}{J}=\frac{35\times10^6(50)}{9.204\times10^6}=190.1\ \text{MPa}$$
$$\theta=\frac{TL}{GJ}=\frac{35\times10^6(1000)}{70\,000(9.204\times10^6)}=0.0543\ \text{rad}=3.11°$$
The stress at the bore is half the surface value, 95.1 MPa.

![Shear stress across the hollow section (computed).](diagram:sec-2019-q3b)`,
          scheme: [
            { marks: 1, for: 'J of the hollow shaft' },
            { marks: 1.5, for: 'τmax = 190 MPa' },
            { marks: 1.5, for: 'θ = 0.0543 rad = 3.11°' },
          ],
        },
      ],
    },
    {
      number: 4,
      parts: [
        {
          id: 'n19-4a',
          label: 'a',
          marks: 4,
          prompt: md`An aluminum bar of rectangular cross-section (30 mm × 60 mm) and length 2 m is fixed at the base and free at the top. E= 70 GPa. Determine the Euler buckling load.`,
          topicIds: ['u5-euler'],
          answer: md`Fixed–free: $L_e=2L=4$ m. Buckling is about the weak axis:
$$I_{min}=\frac{60(30)^3}{12}=1.35\times10^5\ \text{mm}^4$$
$$P_{cr}=\frac{\pi^2EI}{L_e^2}=\frac{\pi^2(70\,000)(1.35\times10^5)}{4000^2}=5829\ \text{N}=5.83\ \text{kN}$$
Check: $\sigma=5829/1800=3.2$ MPa, far below the proportional limit; Euler is valid ($L_e/k=462$).

![Fixed–free column: Le = 2L (computed).](diagram:col-cantilever-modes)`,
          scheme: [
            { marks: 1, for: 'Le = 2L' },
            { marks: 1, for: 'least I' },
            { marks: 2, for: 'Pcr = 5.83 kN' },
          ],
        },
        {
          id: 'n19-4b',
          label: 'b',
          marks: 4,
          prompt: md`Find radial and tangential stresses at inner and outer radii in a thick cylinder of outer radius 0.5m and thickness 0.1m for an internal pressure 5 MPa. Find radial and tangential strains. Find change in inner radius of cylinder. E=210 GPa. *(Hand-written:)* ν = 0.3`,
          topicIds: ['u6-thick'],
          answer: md`$r_i=400$, $r_o=500$ mm; ends taken closed.

**Lamé:** $5=\dfrac{b}{400^2}-a$, $0=\dfrac{b}{500^2}-a$: $a=8.889$ MPa, $b=2.222\times10^6$.

| | $r_i=400$ | $r_o=500$ |
|---|---|---|
| radial $\sigma_r$ | −5 MPa | 0 |
| tangential $\sigma_t$ | 22.78 MPa | 17.78 MPa |

$\sigma_l=a=8.89$ MPa.

**Strains at $r_i$:**
$$\varepsilon_r=\frac{-5-0.3(22.78+8.89)}{210\,000}=-69.0\times10^{-6},\qquad \varepsilon_t=\frac{22.78+0.3(5)-0.3(8.89)}{210\,000}=102.9\times10^{-6}$$

**Change in inner radius:** $\delta r_i=r_i\varepsilon_t=400(102.9\times10^{-6})=0.041$ mm (0.046 mm if the ends are open, $\sigma_l=0$).

![Hoop and radial stress through the wall (computed).](diagram:lame-2019)`,
          scheme: [
            { marks: 1, for: 'Lamé constants' },
            { marks: 1, for: 'stresses at both radii' },
            { marks: 1, for: 'strains' },
            { marks: 1, for: 'δri = 0.041 mm' },
          ],
        },
      ],
    },
    {
      number: 5,
      parts: [
        {
          id: 'n19-5a',
          label: 'a',
          marks: 4,
          prompt: md`Derive Euler's buckling load for pin-pin column.`,
          topicIds: ['u5-euler'],
          answer: md`**Assumptions:** straight, prismatic, homogeneous; load axial; elastic; small deflections; ends free to rotate.

The bent column, deflection $v(x)$: from the free body of the lower part, $M=-Pv$, so
$$EIv''=-Pv\ \Rightarrow\ v''+k^2v=0,\qquad k^2=\frac{P}{EI}$$
$v=C_1\sin kx+C_2\cos kx$. $v(0)=0$ gives $C_2=0$; $v(L)=0$ gives $C_1\sin kL=0$, and for a bent shape $kL=n\pi$. The least load ($n=1$):
$$P_{cr}=\frac{\pi^2EI}{L^2}$$
Mode shape $v=C_1\sin(\pi x/L)$, a half sine wave; $I$ is the least second moment.

![Free body of the bent pinned column (Pytel Fig. 10.3).](diagram:col-euler-fbd)`,
          scheme: [
            { marks: 1, for: 'assumptions' },
            { marks: 1, for: 'EIv″ = −Pv' },
            { marks: 1, for: 'boundary conditions' },
            { marks: 1, for: 'Pcr = π²EI/L²' },
          ],
        },
        {
          id: 'n19-5b',
          label: 'b',
          marks: 4,
          prompt: md`Derive expression for strain energy for bending of a circular rod.`,
          topicIds: ['u3-castigliano', 'u1-energy'],
          answer: md`**Energy density.** At a point with bending stress $\sigma$, the strain energy per unit volume is $\sigma^2/2E$. With $\sigma=My/I$:
$$U=\int_0^L\!\int_A\frac{\sigma^2}{2E}\,dA\,dx=\int_0^L\frac{M^2}{2EI^2}\left(\int_Ay^2\,dA\right)dx=\int_0^L\frac{M^2\,dx}{2EI}$$
(Equivalently, a slice $dx$ rotates by $d\theta=M\,dx/EI$ under a gradually applied $M$: $dU=\tfrac12M\,d\theta$.)

**Circular rod**, diameter $d$: $I=\dfrac{\pi d^4}{64}$, so
$$U=\frac{32}{\pi Ed^4}\int_0^LM^2\,dx$$
For a constant moment (pure bending): $U=\dfrac{M^2L}{2EI}=\dfrac{32M^2L}{\pi Ed^4}$. In terms of the peak stress $\sigma_{max}=\dfrac{32M}{\pi d^3}$:
$$U=\frac{\sigma_{max}^2}{8E}\cdot\frac{\pi d^2L}{4}=\frac{\sigma_{max}^2}{8E}\,V$$
a quarter of the energy a uniformly stressed rod ($\sigma^2V/2E$) would store, because most of the material is lightly stressed.

![A beam slice in bending: rotation dθ of the faces (Pytel Fig. 5.2).](diagram:bending-element)`,
          scheme: [
            { marks: 2, for: 'U = ∫M²dx/2EI from σ²/2E' },
            { marks: 1, for: 'I = πd⁴/64 substituted' },
            { marks: 1, for: 'pure-bending result' },
          ],
        },
      ],
    },
    {
      number: 6,
      pick: 2,
      parts: [
        {
          id: 'n19-6a',
          label: 'a',
          marks: 4,
          prompt: md`Write short notes on any two: Von-Mises and Tresca theories of failure`,
          topicIds: ['u2-failure'],
          answer: md`**Tresca (maximum shear stress).** Yield starts when the absolute maximum shear stress reaches its value at yield in simple tension, $\sigma_{yp}/2$: $\sigma_1-\sigma_3=\sigma_{yp}$. In plane stress, $\max(|\sigma_1|,|\sigma_2|,|\sigma_1-\sigma_2|)=\sigma_{yp}$: a **hexagon** in the $(\sigma_1,\sigma_2)$ plane. Simple and conservative.

**von Mises (maximum distortion energy).** Only the distortion part of the strain energy causes yield. Plane stress: $\sigma_1^2+\sigma_2^2-\sigma_1\sigma_2=\sigma_{yp}^2$, an **ellipse** through the hexagon’s corners. Best fit to ductile test data; up to 15 % less conservative than Tresca (pure shear: $\tau_y=\sigma_{yp}/\sqrt3$ against $\sigma_{yp}/2$).

Both are for ductile materials and both ignore hydrostatic stress.

![The Tresca hexagon inside the von Mises ellipse (computed).](diagram:failure-envelopes)`,
          scheme: [
            { marks: 2, for: 'Tresca: criterion and hexagon' },
            { marks: 2, for: 'von Mises: criterion and ellipse, comparison' },
          ],
        },
        {
          id: 'n19-6b',
          label: 'b',
          marks: 4,
          prompt: md`Write short notes on any two: Stress-strain diagram of mild steel`,
          topicIds: ['u1-strain'],
          answer: md`![Stress–strain diagram of mild steel (Pytel Fig. 2.3).](diagram:stress-strain)

Nominal $\sigma=P/A_0$ against $\varepsilon=\delta/L_0$ from a tension test:
- **Proportional limit:** end of the straight line; $\sigma=E\varepsilon$.
- **Elastic limit:** largest stress with full recovery.
- **Yield point:** stretching with no rise in load; basis of the working stress.
- **Ultimate stress:** peak of the nominal curve after strain hardening.
- **Necking and rupture:** nominal stress falls as the area shrinks; true stress rises.
- Area to yield = resilience; total area = toughness.`,
          scheme: [
            { marks: 1.5, for: 'labelled diagram' },
            { marks: 2.5, for: 'the points explained' },
          ],
        },
        {
          id: 'n19-6c',
          label: 'c',
          marks: 4,
          prompt: md`Write short notes on any two: Theory of bending`,
          topicIds: ['u3-bending-stress'],
          answer: md`**Assumptions:** pure bending; straight beam with a plane of symmetry, loads in that plane; plane sections remain plane; linear-elastic, homogeneous, same $E$ in tension and compression.

Strain $\varepsilon=-y/\rho$ is linear in $y$; stress $\sigma=-Ey/\rho$. $\int\sigma\,dA=0$ puts the neutral axis through the centroid; $\int-y\sigma\,dA=M$ gives $1/\rho=M/EI$. Hence
$$\frac{M}{I}=\frac{\sigma}{y}=\frac{E}{\rho},\qquad \sigma_{max}=\frac{Mc}{I}=\frac{M}{S}$$
with $S=bh^2/6$ (rectangle) or $\pi d^3/32$ (circle).

![A beam slice before and after bending (Pytel Fig. 5.2).](diagram:bending-element)`,
          scheme: [
            { marks: 1, for: 'assumptions' },
            { marks: 1.5, for: 'strain and stress distribution' },
            { marks: 1.5, for: 'M/I = σ/y = E/R' },
          ],
        },
      ],
    },
  ],
}
