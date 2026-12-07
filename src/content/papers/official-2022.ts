import type { Paper } from '../types'

const md = String.raw

/**
 * Nov 2022 ME-201 end-semester paper, transcribed from source/2022mos endsem.pdf (two pages).
 * Each part has a printed "4 [CO-n]"; no Bloom levels. Q2 is one 4-mark question in the scan
 * although "all questions carry equal marks" (8): it is split here into its two asks, 4 + 4.
 * Sources: Q2 = Pytel P8.28, Q3(a) = Pytel P8.29, Q4(b) = Gere Prob. 6.2-2 (the scan's
 * σy reads 50 MPa; Gere has 80), Q5(a) = the heated ring; the rest are set from figures.
 */
export const PAPER_2022: Paper = {
  id: 'nov-2022',
  kind: 'official',
  title: 'Nov 2022 end-semester',
  session: 'November 2022',
  blurb: 'ME-201, answer any five of six, 8 marks each. Wires on a rigid bar, a bent bracket, a beam on a cable, an inclined beam, a strain gauge on a shaft, a weld, a rotated element, a shrunk ring and a strut.',
  sourceFile: 'source/2022mos endsem.pdf',
  format: {
    attempt: 5,
    maxMarks: 40,
    note: ['Answer any five questions.', 'All questions carry equal marks.', 'Assume suitably any missing data.'],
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
          id: 'n22-1a',
          label: 'a',
          marks: 4,
          co: 'CO-1',
          prompt: md`Two wires are connected to a rigid bar. The wire on the left is of copper alloy having diameter 5 mm and Young's modulus 140 GPa. The aluminum-alloy wire on the right has diameter 7 mm and Young's modulus 70 GPa. (i) If a weight $W=500$ kg is applied as shown, how much will it displace due to stretch in the wires? (ii) Where should the weight be located such that the bar would remain horizontal? (Fig. 1)

*(Fig. 1: copper wire 150 mm long, aluminium wire 200 mm long; W hangs 10 mm from the copper wire, 30 mm from the aluminium wire.)*`,
          topicIds: ['u1-strain'],
          answer: md`$W=500(9.81)=4905$ N; $A_{cu}=19.63$ mm², $A_{al}=38.48$ mm²; bar 40 mm between the wires.

**Wire forces** (moments about the aluminium wire): $F_{cu}(40)=4905(30)$, $F_{cu}=3679$ N; $F_{al}=1226$ N.

**Stretches:**
$$\delta_{cu}=\frac{3679(150)}{140\,000(19.63)}=0.201\ \text{mm},\qquad \delta_{al}=\frac{1226(200)}{70\,000(38.48)}=0.091\ \text{mm}$$

**(i)** The bar is straight between the wire ends, so under $W$:
$$\delta_W=0.201-(0.201-0.091)\tfrac{10}{40}=0.173\ \text{mm}$$

**(ii)** Equal stretches need $F_{cu}/F_{al}=k_{cu}/k_{al}$ with $k=EA/L$: $k_{cu}=18\,330$, $k_{al}=13\,470$ N/mm. With $x$ from the copper wire, $\dfrac{40-x}{x}=\dfrac{18\,330}{13\,470}$, so $x=16.9$ mm. Both wires then stretch 0.154 mm.

![The bar and wires with the movement exaggerated (computed).](diagram:wires-2022)`,
          scheme: [
            { marks: 1, for: 'wire forces' },
            { marks: 1, for: 'stretches' },
            { marks: 1, for: 'displacement under W = 0.173 mm' },
            { marks: 1, for: 'x = 16.9 mm for a level bar' },
          ],
        },
        {
          id: 'n22-1b',
          label: 'b',
          marks: 4,
          co: 'CO-1',
          prompt: md`For the structure shown in Fig. 2, plot the axial force, shear force and bending moment diagrams.

*(Fig. 2, as read: a bent bar. An inclined arm rises from the left end of a horizontal beam to a point 200 mm to the left and 150 mm up, carrying 50 N downward; the horizontal beam (600 mm from the arm's tip, measured horizontally) has a pin 200 mm from the tip, a roller at 400 mm, and 50 N downward at its right end, 600 mm.)*

![Figure for this question.](diagram:qf-bent-2022)`,
          topicIds: ['u3-sfd-bmd'],
          answer: md`Horizontal distances from the arm’s tip T: joint J (and pin) at 200 mm, roller R at 400 mm, end E at 600 mm.

**Reactions** ($\sum M_J=0$): $R_R(0.2)=50(0.4)-50(0.2)$, so $R_R=50$ N up; $R_J=100-50=50$ N up. No horizontal load, so no horizontal reaction.

**Inclined arm TJ** (250 mm long, at $\tan^{-1}(150/200)=36.9°$): resolve the 50 N tip load along and across the arm:
- axial $50\sin36.9°=30$ N **compression**;
- shear $50\cos36.9°=40$ N;
- moment grows linearly with horizontal distance: $M=-50s$ (hogging), reaching $-10$ N·m at J.

**Horizontal beam:**

| Segment | $N$ | $V$ (N) | $M$ (N·m) |
|---|---|---|---|
| J–R | 0 | $-50+50=0$ | $-10$ (constant) |
| R–E | 0 | $+50$ | $-10\to0$ |

So J–R is in **pure bending** at 10 N·m (hogging), the arm carries 30 N of compression, and the horizontal beam carries no axial force.

![Shear and moment along the horizontal projection; on the inclined arm the shear is 40 N and the axial force 30 N compression (computed).](diagram:bent-2022)`,
          scheme: [
            { marks: 1, for: 'reactions 50 N and 50 N' },
            { marks: 1, for: 'AFD: 30 N compression in the arm only' },
            { marks: 1, for: 'SFD' },
            { marks: 1, for: 'BMD: −10 N·m, constant between the supports' },
          ],
        },
      ],
    },
    {
      number: 2,
      parts: [
        {
          id: 'n22-2a',
          label: 'i',
          marks: 4,
          co: 'CO-2',
          prompt: md`The rectangular beam ABC is supported by a pin at A and the cable CD. Determine the largest vertical force P that can be applied at B if the normal stress in the beam is limited to 120 MPa. (Fig. 3)

*(Fig. 3: AB = 2 m, BC = 1 m; cable CD with slope 4 vertical : 3 horizontal, going up and back over the beam; section 200 mm wide × 400 mm deep as read. Pytel P8.28 has 100 mm × 400 mm.)*

![Figure for this question.](diagram:beam-p828)`,
          topicIds: ['u3-bending-stress', 'u1-axial-stress'],
          answer: md`**Cable force** ($\sum M_A=0$): vertical component $T_v(3)=P(2)$, $T_v=\tfrac23P$; horizontal $T_h=\tfrac34T_v=\tfrac12P$, which pushes the beam towards A.

So the beam carries **axial compression** $N=P/2$ over its whole length, and bending with $R_A=P/3$ up: $M_B=\tfrac{P}{3}(2)=\tfrac23P$ (N·m, $P$ in N).

**Section** 200 × 400: $A=80\,000$ mm², $S=\dfrac{200(400)^2}{6}=5.333\times10^6$ mm³.

**Largest stress** (compression, top fibre at B):
$$\frac{P/2}{80\,000}+\frac{(2P/3)(1000)}{5.333\times10^6}=P\left(6.25\times10^{-6}+1.25\times10^{-4}\right)=1.3125\times10^{-4}P\le120$$
$$P=914\ \text{kN}$$

With Pytel’s 100 mm width every area halves and $P=457$ kN (Pytel’s answer).

![Beam ABC on the pin A and the cable CD (Pytel Fig. P8.28).](diagram:beam-p828)`,
          scheme: [
            { marks: 1, for: 'cable components' },
            { marks: 1, for: 'N = P/2 and M = 2P/3' },
            { marks: 2, for: 'P/A + M/S = 120 → P' },
          ],
        },
        {
          id: 'n22-2b',
          label: 'ii',
          marks: 4,
          co: 'CO-2',
          prompt: md`Find deflection of point B. (Fig. 3)

![Figure for this question.](diagram:beam-p828)`,
          topicIds: ['u3-deflection'],
          answer: md`**Assumed data** (the paper gives none): steel, $E=200$ GPa; the cable is rigid, so C does not move; the axial force does not affect bending.

The beam is then simply supported over $L=3$ m with $P=914$ kN at $a=2$ m from A, $b=1$ m from C. Deflection under the load:
$$\delta_B=\frac{Pa^2b^2}{3EIL}$$
$I=\dfrac{200(400)^3}{12}=1.067\times10^9$ mm⁴:
$$\delta_B=\frac{914.3\times10^3(2000)^2(1000)^2}{3(200\,000)(1.067\times10^9)(3000)}=1.90\ \text{mm}$$
downward. The beam’s largest deflection, 2.01 mm, is slightly nearer the middle, at 1.63 m from A. (Pytel’s 100 mm beam at 457 kN gives the same 1.90 mm: halving both $P$ and $I$ leaves it unchanged.) Cable stretch would add to this; the paper gives no cable data.

![Bending moment and deflected shape at P = 914 kN, EI = 213 300 kN·m² (computed).](diagram:beam-2022-q2)`,
          scheme: [
            { marks: 1, for: 'assumptions stated (E, rigid cable)' },
            { marks: 1, for: 'I of the section' },
            { marks: 2, for: 'δB = Pa²b²/3EIL = 1.90 mm' },
          ],
        },
      ],
    },
    {
      number: 3,
      parts: [
        {
          id: 'n22-3a',
          label: 'a',
          marks: 4,
          co: 'CO-2',
          prompt: md`Find the maximum compressive normal stress in the inclined beam ABC. (Fig. 4)

*(Fig. 4: pin at A; B 2 m and C 3 m horizontally from A, C 4 m above A; 150 kN vertical at B; roller at C on a surface parallel to the beam. Cross-section is 300 mm × 100 mm.)*

![Figure for this question.](diagram:beam-p829)`,
          topicIds: ['u3-bending-stress', 'u1-axial-stress'],
          answer: md`Pytel P8.29. The beam is a 3-4-5 line: AC = 5 m, AB = $\tfrac{10}{3}$ m, $\cos=0.6$, $\sin=0.8$ to the horizontal.

**Resolve the 150 kN at B:** along the beam $150(0.8)=120$ kN (down-slope), across it $150(0.6)=90$ kN.

**Reactions:** the roller at C acts across the beam only: $R_C(5)=90\left(\tfrac{10}{3}\right)$, $R_C=60$ kN; so A takes 30 kN across and all 120 kN along the beam.

So AB carries **120 kN compression**, BC none, and $M_B=30\left(\tfrac{10}{3}\right)=100$ kN·m.

**Section** (depth 300 in the plane of bending): $A=30\,000$ mm², $S=\dfrac{100(300)^2}{6}=1.5\times10^6$ mm³.

$$\sigma_c=\frac{120\times10^3}{30\,000}+\frac{100\times10^6}{1.5\times10^6}=4.0+66.7=70.7\ \text{MPa}$$
at B, on the face towards the load, just below B (in AB).

![The inclined beam (Pytel Fig. P8.29).](diagram:beam-p829)`,
          scheme: [
            { marks: 1, for: 'components along and across the beam' },
            { marks: 1, for: 'reactions, N = 120 kN in AB' },
            { marks: 1, for: 'M_B = 100 kN·m' },
            { marks: 1, for: 'σ = 70.7 MPa compression at B' },
          ],
        },
        {
          id: 'n22-3b',
          label: 'b',
          marks: 4,
          co: 'CO-3',
          prompt: md`A 20 mm round shaft 500 mm long is built in at one end subjected to a torque $T$ at the free end, as shown in Fig. 5. If a linear gage placed on the surface at 45° with the horizontal reads a strain of $4\times10^{-3}$ mm/mm when the torque is applied, what would be the angle of twist of the shaft? Let E=180 GPa and G=70 GPa.`,
          topicIds: ['u4-circular-shafts', 'u2-strain-hooke'],
          answer: md`The surface is in **pure shear**: principal strains act at 45° to the axis, and a gauge there reads $\varepsilon_{45}=\gamma/2$.
$$\gamma=2\varepsilon_{45}=8\times10^{-3}\ \text{rad}$$

**Twist:** $\gamma=\dfrac{r\theta}{L}$ at the surface, so
$$\theta=\frac{\gamma L}{r}=\frac{8\times10^{-3}(500)}{10}=0.40\ \text{rad}=22.9°$$

(Check with the stress: $\tau=G\gamma=70\,000(8\times10^{-3})=560$ MPa, $T=\tau J/r=880$ N·m. The same $\tau$ from $E$: $\nu=E/2G-1=0.286$, $\tau=E\varepsilon_{45}/(1+\nu)=560$ MPa ✓. The strain is very large; a real steel shaft would have yielded.)

![Shear stress across the section, 560 MPa at the surface (computed).](diagram:sec-2022-q3b)`,
          scheme: [
            { marks: 1.5, for: 'ε45 = γ/2 in pure shear' },
            { marks: 1.5, for: 'γ = rθ/L' },
            { marks: 1, for: 'θ = 0.40 rad = 22.9°' },
          ],
        },
      ],
    },
    {
      number: 4,
      parts: [
        {
          id: 'n22-4a',
          label: 'a',
          marks: 4,
          co: 'CO-3',
          prompt: md`The 25 mm thick reactangular bar is subjected to the axial load of 10 kN. If the bar is joined by a weld, which makes an angle of 60° with the horizontal, determine the shear stress parallel to the weld and the normal stress perpendicular to the weld. (Fig. 6)

*(Fig. 6: bar 50 mm wide, 10 kN at each end, weld at 60° to the bar axis.)*

![Figure for this question.](diagram:inclined-plane)`,
          topicIds: ['u2-stress-at-point', 'u1-axial-stress'],
          answer: md`$\sigma=\dfrac{P}{A}=\dfrac{10\,000}{25(50)}=8$ MPa along the bar.

The weld is at 60° to the axis, so it is inclined at $\theta=30°$ to the cross-section (Pytel Eq. 1.5):
$$\sigma_n=\sigma\cos^2 30°=8(0.75)=6.0\ \text{MPa},\qquad \tau=\frac{\sigma}{2}\sin60°=3.46\ \text{MPa}$$

![The stresses on the weld plane as a rotated element (computed).](diagram:el-weld)`,
          scheme: [
            { marks: 1, for: 'σ = P/A = 8 MPa' },
            { marks: 1, for: 'angle of the weld plane' },
            { marks: 2, for: 'σn = 6.0, τ = 3.46 MPa' },
          ],
        },
        {
          id: 'n22-4b',
          label: 'b',
          marks: 4,
          co: 'CO-2',
          prompt: md`The state of stress at a point in a member is shown on the element in Fig. 7. Determine the stress components acting on the plane AB.

*(Fig. 7, as read: normal stresses 100 MPa and 50 MPa on the element faces, shear 28 MPa; plane AB at 30° to the face carrying 100 MPa.)*

![Figure for this question.](diagram:qf-el-2022)`,
          topicIds: ['u2-plane-stress'],
          answer: md`Take $x$ normal to the 100 MPa face: $\sigma_x=100$, $\sigma_y=50$, $\tau_{xy}=28$ MPa (all positive, as in Gere Prob. 6.2-2), and the normal of AB at $\theta=30°$ counterclockwise.

$\bar\sigma=75$, $\dfrac{\sigma_x-\sigma_y}{2}=25$, $2\theta=60°$:
$$\sigma_{AB}=75+25\cos60°+28\sin60°=75+12.5+24.2=111.7\ \text{MPa}$$
$$\tau_{AB}=-25\sin60°+28\cos60°=-21.7+14.0=-7.7\ \text{MPa}$$
The face at right angles carries $150-111.7=38.3$ MPa.

If the faint “50” is Gere’s 80 MPa: $\sigma_{AB}=119.2$ MPa, $\tau_{AB}=5.3$ MPa. If any arrow on your copy points the other way, change that sign and use the same two equations.

![The element and the element turned 30° (computed).](diagram:el-2022-q4b)

![Mohr’s circle with the plane AB marked (computed).](diagram:mohr-2022-q4b)`,
          scheme: [
            { marks: 1, for: 'stresses and angle identified' },
            { marks: 1.5, for: 'σ on AB = 111.7 MPa' },
            { marks: 1.5, for: 'τ on AB = −7.7 MPa' },
          ],
        },
      ],
    },
    {
      number: 5,
      parts: [
        {
          id: 'n22-5a',
          label: 'a',
          marks: 4,
          co: 'CO-2',
          prompt: md`A thin ring is heated in oil 150°C above room temperature. In this condition, the ring just slips on a solid cylinder, as shown in the Fig. 8. Assuming the cylinder to be completely rigid, (i) determine the circumferential stress that develops in the ring upon cooling, and (ii) determine what bearing pressure develops between the ring and the cylinder. Let $\alpha=20\times10^{-6}$ deg C⁻¹ and $E=70$ GPa.

*(Fig. 8: cylinder 200 mm diameter; ring 5 mm thick.)*

![Figure for this question.](diagram:ring-2022)`,
          topicIds: ['u1-indeterminate', 'u6-thin'],
          answer: md`The rigid cylinder holds the ring at its hot size, so the whole thermal contraction is prevented:
$$\varepsilon=\alpha\Delta T=20\times10^{-6}(150)=3\times10^{-3},\qquad \sigma=E\varepsilon=70\,000(3\times10^{-3})=210\ \text{MPa (tension)}$$

**Bearing pressure** (half ring, unit width): $p(2r)=2\sigma t$:
$$p=\frac{\sigma t}{r}=\frac{210(5)}{100}=10.5\ \text{MPa}$$

![The ring before and after cooling (sketch).](diagram:ring-2022)`,
          scheme: [
            { marks: 1, for: 'prevented strain αΔT' },
            { marks: 1.5, for: 'σ = 210 MPa' },
            { marks: 1.5, for: 'p = σt/r = 10.5 MPa' },
          ],
        },
        {
          id: 'n22-5b',
          label: 'b',
          marks: 4,
          co: 'CO-3',
          prompt: md`What force F can be applied to the system shown in Fig. 9, governed by the 25x16 mm aluminum-alloy bar AB? The factor of safety on the Euler buckling load is to be 2.5. Assume the ends are pinned. E=70 GPa.

*(Fig. 9, as read: bar AB from a pin at A up to joint B, 300 mm across and 400 mm up; a horizontal rod from a wall to B; F vertical, downward, at B.)*`,
          topicIds: ['u5-euler'],
          answer: md`**Joint B:** AB is 500 mm long at $\sin^{-1}(0.8)$ to the horizontal. The horizontal rod takes no vertical force, so the vertical component of AB carries $F$:
$$C_{AB}=\frac{F}{0.8}=1.25F\ \text{(compression)}$$

**Euler, pinned–pinned,** $L=500$ mm, weak axis: $I_{min}=\dfrac{25(16)^3}{12}=8533$ mm⁴.
$$P_{cr}=\frac{\pi^2(70\,000)(8533)}{500^2}=23\,580\ \text{N}$$
$P_{allow}=23\,580/2.5=9432$ N.

$$F=0.8(9432)=7550\ \text{N}=7.55\ \text{kN}$$

Check: $\sigma=23\,580/400=59$ MPa at buckling, below an aluminium alloy’s proportional limit, so Euler holds ($L/k=108$).

![Pinned–pinned buckling mode, Le = L (computed).](diagram:col-pinned-modes)`,
          scheme: [
            { marks: 1, for: 'force in AB = 1.25F' },
            { marks: 1, for: 'least I' },
            { marks: 1, for: 'Pcr and Pcr/2.5' },
            { marks: 1, for: 'F = 7.55 kN' },
          ],
        },
      ],
    },
    {
      number: 6,
      pick: 2,
      parts: [
        {
          id: 'n22-6i',
          label: 'i',
          marks: 4,
          co: 'CO-2',
          prompt: md`Write short notes on any two: Theory of bending`,
          topicIds: ['u3-bending-stress'],
          answer: md`**Assumptions:** pure bending; straight beam with a plane of symmetry, loads in it; plane sections stay plane; linear-elastic, homogeneous, same $E$ in tension and compression.

Strain $\varepsilon=-y/\rho$ is linear in $y$; stress $\sigma=-Ey/\rho$. $\int\sigma\,dA=0$ puts the neutral axis through the centroid; $\int-y\sigma\,dA=M$ gives $1/\rho=M/EI$:
$$\frac{M}{I}=\frac{\sigma}{y}=\frac{E}{\rho},\qquad \sigma_{max}=\frac{M}{S}$$

![A beam slice before and after bending (Pytel Fig. 5.2).](diagram:bending-element)`,
          scheme: [
            { marks: 1, for: 'assumptions' },
            { marks: 1.5, for: 'strain and stress distribution' },
            { marks: 1.5, for: 'M/I = σ/y = E/R' },
          ],
        },
        {
          id: 'n22-6ii',
          label: 'ii',
          marks: 4,
          co: 'CO-2',
          prompt: md`Write short notes on any two: Theory of torsion`,
          topicIds: ['u4-circular-shafts'],
          answer: md`**Assumptions:** circular sections stay plane and circular, radii stay straight, length unchanged; linear-elastic, homogeneous material.

A line at radius $\rho$ tilts by $\gamma=\rho\,d\theta/dx$; $\tau=G\gamma$ grows linearly from zero at the centre. Equilibrium $T=\int\rho\tau\,dA$ gives
$$\frac{T}{J}=\frac{\tau}{\rho}=\frac{G\theta}{L}$$
with $J=\pi d^4/32$ (solid) or $\pi(D^4-d^4)/32$ (hollow). Power $P=T\omega=2\pi NT/60$. A hollow shaft uses material better, because the core carries little stress.

![A core of radius ρ: the shear strain γ is the helix angle (Pytel Fig. 3.2).](diagram:torsion-strain)`,
          scheme: [
            { marks: 1, for: 'assumptions' },
            { marks: 1.5, for: 'linear τ distribution' },
            { marks: 1.5, for: 'T/J = τ/r = Gθ/L' },
          ],
        },
        {
          id: 'n22-6iii',
          label: 'iii',
          marks: 4,
          co: 'CO-2',
          prompt: md`Write short notes on any two: Theories of failure`,
          topicIds: ['u2-failure'],
          answer: md`A failure theory predicts yield or fracture under combined stress from a simple tension test.
- **Maximum principal stress (Rankine):** $\sigma_1=\sigma_{ult}$. For brittle materials.
- **Maximum shear stress (Tresca, Guest):** $\sigma_1-\sigma_3=\sigma_{yp}$; a hexagon in the $(\sigma_1,\sigma_2)$ plane. Ductile, conservative.
- **Maximum distortion energy (von Mises):** $\sigma_1^2+\sigma_2^2-\sigma_1\sigma_2=\sigma_{yp}^2$; an ellipse through the hexagon’s corners. Best fit for ductile metals.
- **Mohr’s theory** for materials with different tensile and compressive strengths.

In pure shear Tresca gives $\tau_y=\sigma_{yp}/2$ and von Mises $\sigma_{yp}/\sqrt3$.

![Tresca hexagon inside the von Mises ellipse (computed).](diagram:failure-envelopes)`,
          scheme: [
            { marks: 1, for: 'purpose' },
            { marks: 2, for: 'the theories with their criteria' },
            { marks: 1, for: 'where each applies' },
          ],
        },
      ],
    },
  ],
}
