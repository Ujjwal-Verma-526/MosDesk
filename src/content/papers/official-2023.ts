import type { Paper } from '../types'

const md = String.raw

/**
 * Nov 2023 ME201 end-semester paper, transcribed from source/ENDSEM 2023.pdf.
 * Ten compulsory questions of 4 marks; margin tags give the CO only (no Bloom level printed).
 * Two printed values are odd and the answers say how they are read:
 *  - Q6 gives no wall thickness: the answer is σ = 1600/t MPa, with t = 10 mm as a worked value.
 *  - Q7 prints I = 5000 mm⁴, which gives a slope of 95 rad; 5000 cm⁴ is used, and both are shown.
 * Q8 is Beer & Johnston Problem 3.41 (torques read as acting in the same sense).
 */
export const PAPER_2023: Paper = {
  id: 'nov-2023',
  kind: 'official',
  title: 'Nov 2023 end-semester',
  session: 'November 2023',
  blurb: 'ME201, answer all ten, 4 marks each. Five derivations (bending, cantilever slope, torsion, Euler, thick cylinder) and five numericals.',
  sourceFile: 'source/ENDSEM 2023.pdf',
  format: {
    attempt: 10,
    maxMarks: 40,
    note: ['Answer all questions.', 'All questions carry equal marks.', 'Assume suitable missing data, if any.'],
    course: 'ME201 MECHANICS OF SOLIDS',
  },
  questions: [
    {
      number: 1,
      parts: [
        {
          id: 'n23-1',
          label: '',
          marks: 4,
          co: 'CO-4',
          prompt: md`Derive the expression for the maximum bending stress in a beam of rectangular cross-section.`,
          topicIds: ['u3-bending-stress'],
          answer: md`**Assumptions:** the beam is straight and of uniform section; the material is homogeneous, isotropic and linearly elastic with the same $E$ in tension and compression; plane sections stay plane (pure bending); the radius of curvature is large compared with the depth.

**Strain.** A fibre at distance $y$ from the neutral axis, on a segment bent to radius $\rho$, has length $(\rho-y)\,d\theta$ against $\rho\,d\theta$ on the neutral axis, so
$$\varepsilon=-\frac{y}{\rho}\qquad\Rightarrow\qquad \sigma=E\varepsilon=-\frac{E}{\rho}\,y$$
(the stress varies linearly with $y$; $y$ upward, a sagging moment compresses the top).

**Neutral axis.** No axial force: $\int\sigma\,dA=-\dfrac{E}{\rho}\int y\,dA=0$, so the neutral axis passes through the **centroid**.

**Moment.** $M=-\int y\,\sigma\,dA=\dfrac{E}{\rho}\int y^2dA=\dfrac{EI}{\rho}$. Together:
$$\frac{M}{I}=\frac{\sigma}{y}=\frac{E}{\rho}\qquad\Rightarrow\qquad \sigma=\frac{My}{I}$$

**Rectangle $b\times h$.** $I=\dfrac{bh^3}{12}$, the extreme fibre is at $c=h/2$:
$$\sigma_{max}=\frac{M(h/2)}{bh^3/12}=\frac{6M}{bh^2}=\frac{M}{Z},\qquad Z=\frac{bh^2}{6}$$
It acts at the top and bottom faces (one tension, one compression); the stress is zero on the neutral axis.

![Bending element: plane sections rotate about the neutral axis and the stress varies linearly with depth.](diagram:bending-element)`,
          scheme: [
            { marks: 1, for: 'assumptions and ε = −y/ρ' },
            { marks: 1, for: 'neutral axis through the centroid (ΣF = 0)' },
            { marks: 1, for: 'M/I = σ/y = E/ρ' },
            { marks: 1, for: 'σmax = 6M/bh² for the rectangle' },
          ],
        },
      ],
    },
    {
      number: 2,
      parts: [
        {
          id: 'n23-2',
          label: '',
          marks: 4,
          co: 'CO-4',
          prompt: md`Derive the differential equation for the slope of a cantilever beam with a point load at its free end, and solve it for the slope.`,
          topicIds: ['u3-deflection'],
          answer: md`**Elastic curve.** For small slopes $\dfrac{1}{\rho}\approx\dfrac{d^2y}{dx^2}$, and $\dfrac{1}{\rho}=\dfrac{M}{EI}$, so
$$EI\frac{d^2y}{dx^2}=M(x)$$

**The cantilever.** Fixed at $x=0$, length $L$, load $P$ (downward) at the free end $x=L$. A section at $x$ carries, from the part to its right, $M(x)=-P(L-x)$ (hogging). The slope equation:
$$EI\frac{d^2y}{dx^2}=-P(L-x)$$

**Integrate once:** $EI\dfrac{dy}{dx}=-P\left(Lx-\dfrac{x^2}{2}\right)+C_1$. At the wall the slope is zero, $y'(0)=0$, so $C_1=0$:
$$\frac{dy}{dx}=-\frac{P}{EI}\left(Lx-\frac{x^2}{2}\right)$$

**Slope at the free end** ($x=L$):
$$\theta_B=-\frac{PL^2}{2EI}\quad\text{(clockwise, i.e. downward)}$$

**Integrate again** (for completeness): $EIy=-P\left(\dfrac{Lx^2}{2}-\dfrac{x^3}{6}\right)+C_2$, $y(0)=0\Rightarrow C_2=0$, so the tip deflection is $\delta_B=\dfrac{PL^3}{3EI}$ downward.

![A cantilever with a tip load: bending moment and deflected shape (computed for Q7's data).](diagram:beam-2023-q7)`,
          scheme: [
            { marks: 1, for: 'EI y″ = M and M(x) = −P(L − x)' },
            { marks: 1, for: 'first integration' },
            { marks: 1, for: 'boundary condition y′(0) = 0' },
            { marks: 1, for: 'θ = PL²/2EI at the free end' },
          ],
        },
      ],
    },
    {
      number: 3,
      parts: [
        {
          id: 'n23-3',
          label: '',
          marks: 4,
          co: 'CO-5',
          prompt: md`Derive the torsion equation $\dfrac{T}{J}=\dfrac{\tau}{r}$.`,
          topicIds: ['u4-circular-shafts'],
          answer: md`**Assumptions:** circular shaft (solid or hollow) of uniform section and homogeneous linearly elastic material; plane cross-sections stay plane and radii stay straight; each section rotates as a rigid disc; the twist is small.

**Geometry.** On a shaft of length $L$ twisted through $\theta$, a line on the surface at radius $R$ moves to an angle $\gamma$ with $R\theta=L\gamma$. At any radius $\rho$:
$$\gamma=\frac{\rho\,\theta}{L}$$

**Hooke's law in shear:** $\tau=G\gamma=\dfrac{G\theta}{L}\rho$, so the shear stress is zero on the axis and grows linearly to the surface: $\dfrac{\tau}{\rho}=\dfrac{G\theta}{L}$.

**Equilibrium.** The torque is the moment of the shear stresses on the section:
$$T=\int_A\tau\,\rho\,dA=\frac{G\theta}{L}\int_A\rho^2dA=\frac{G\theta}{L}J$$
with $J=\int\rho^2dA$ the polar moment of area ($\pi d^4/32$ solid, $\pi(d_o^4-d_i^4)/32$ hollow).

**Combining:**
$$\boxed{\frac{T}{J}=\frac{\tau}{r}=\frac{G\theta}{L}}$$
so $\tau_{max}=\dfrac{Tr}{J}$ at the surface and $\theta=\dfrac{TL}{GJ}$.

![Torsion: radii stay straight; the surface line turns through γ with Rθ = Lγ.](diagram:torsion-deform)`,
          scheme: [
            { marks: 1, for: 'assumptions' },
            { marks: 1, for: 'γ = ρθ/L' },
            { marks: 1, for: 'τ = Gρθ/L' },
            { marks: 1, for: 'T = ∫τρ dA = GθJ/L, final equation' },
          ],
        },
      ],
    },
    {
      number: 4,
      parts: [
        {
          id: 'n23-4',
          label: '',
          marks: 4,
          co: 'CO-6',
          prompt: md`What is the critical load of a column? Derive Euler's formula for a column with both ends hinged.`,
          topicIds: ['u5-euler'],
          answer: md`**Critical (buckling) load:** the smallest axial load at which a straight column can be in equilibrium in a slightly bent shape; above it the straight form is unstable and the column buckles sideways, at a stress that may be far below the material's crushing stress.

**Assumptions:** initially straight, axially loaded, uniform section, homogeneous linearly elastic material, small deflections, length large compared with the section (long column); self-weight neglected.

**Derivation.** Pin-ended column of length $L$, load $P$. At a section $x$ with lateral deflection $y$, the bending moment is $M=-Py$, so
$$EI\frac{d^2y}{dx^2}=-Py\qquad\Rightarrow\qquad \frac{d^2y}{dx^2}+k^2y=0,\quad k^2=\frac{P}{EI}$$
General solution: $y=A\sin kx+B\cos kx$.
- $y(0)=0\Rightarrow B=0$.
- $y(L)=0\Rightarrow A\sin kL=0$. A bent shape needs $A\ne0$, so $\sin kL=0$, $kL=n\pi$.

The smallest non-zero load ($n=1$):
$$\boxed{P_{cr}=\frac{\pi^2EI}{L^2}}$$
with $I$ the **least** moment of inertia of the section. The column bends in a half sine wave, $y=A\sin(\pi x/L)$.

**Other ends:** $P_{cr}=\pi^2EI/L_e^2$ with $L_e=L$ (both hinged), $2L$ (one fixed, one free), $L/2$ (both fixed), $L/\sqrt2$ (one fixed, one hinged). **Limitation:** valid only for long columns ($\sigma_{cr}=P_{cr}/A$ below the proportional limit, high slenderness ratio $L_e/r$).

![Free body of a buckled pin-ended column: the load P and the moment Py at a section.](diagram:col-euler-fbd)`,
          scheme: [
            { marks: 1, for: 'definition of critical load' },
            { marks: 1, for: 'EI y″ = −Py and its solution' },
            { marks: 1, for: 'boundary conditions → sin kL = 0' },
            { marks: 1, for: 'Pcr = π²EI/L²' },
          ],
        },
      ],
    },
    {
      number: 5,
      parts: [
        {
          id: 'n23-5',
          label: '',
          marks: 4,
          co: 'CO-5',
          prompt: md`Derive the expression for the hoop stress in a thick cylinder subjected to internal pressure.`,
          topicIds: ['u6-thick'],
          answer: md`**Lamé's assumptions:** homogeneous isotropic elastic material; plane transverse sections stay plane, so the **longitudinal strain is the same everywhere** (constant across the wall).

**Equilibrium** of a ring element of radius $r$, thickness $dr$, unit length (radial stress $\sigma_r$, hoop stress $\sigma_\theta$):
$$\frac{d\sigma_r}{dr}+\frac{\sigma_r-\sigma_\theta}{r}=0$$

**Compatibility.** With $\sigma_z$ and $\varepsilon_z$ constant, $\varepsilon_z=\dfrac{1}{E}[\sigma_z-\nu(\sigma_r+\sigma_\theta)]$ gives $\sigma_r+\sigma_\theta=2A$ (a constant). Substituting $\sigma_\theta=2A-\sigma_r$:
$$r\frac{d\sigma_r}{dr}+2\sigma_r=2A\ \Rightarrow\ \frac{d}{dr}(r^2\sigma_r)=2Ar\ \Rightarrow\ \sigma_r=A-\frac{B}{r^2},\quad \sigma_\theta=A+\frac{B}{r^2}$$

**Boundary conditions:** $\sigma_r=-p$ at $r=r_i$ (pressure is compressive), $\sigma_r=0$ at $r=r_o$:
$$A=\frac{p\,r_i^2}{r_o^2-r_i^2},\qquad B=\frac{p\,r_i^2r_o^2}{r_o^2-r_i^2}$$

**Hoop stress:**
$$\boxed{\sigma_\theta=\frac{p\,r_i^2}{r_o^2-r_i^2}\left(1+\frac{r_o^2}{r^2}\right)}$$
largest at the bore, $\sigma_{\theta,max}=p\,\dfrac{r_o^2+r_i^2}{r_o^2-r_i^2}$, smallest at the outer surface, $\dfrac{2p\,r_i^2}{r_o^2-r_i^2}$. (For a thin wall it tends to $pr/t$.)

![Lamé's distribution of radial and hoop stress across a thick wall.](diagram:lame-notes)`,
          scheme: [
            { marks: 1, for: 'assumptions and equilibrium equation' },
            { marks: 1, for: 'σr + σθ = 2A, σr = A − B/r²' },
            { marks: 1, for: 'boundary conditions → A, B' },
            { marks: 1, for: 'σθ expression and its maximum at the bore' },
          ],
        },
      ],
    },
    {
      number: 6,
      parts: [
        {
          id: 'n23-6',
          label: '',
          marks: 4,
          co: 'CO-6',
          prompt: md`A thin-walled cylindrical pressure vessel has an internal pressure of 8 MPa and a radius of 200 mm. Find the hoop stress.`,
          topicIds: ['u6-thin'],
          answer: md`**Hoop stress.** Cut the cylinder along a diameter: the pressure on the projected area $2r\times L$ is carried by the two walls, $2\sigma_ht\,L$:
$$\sigma_h=\frac{pr}{t}=\frac{8(200)}{t}=\frac{1600}{t}\ \text{MPa}\quad(t\text{ in mm})$$

**The wall thickness is not printed**, so it has to be assumed ("assume suitable missing data"). Taking $t=10$ mm (still thin: $r/t=20>10$):
$$\sigma_h=\frac{1600}{10}=160\ \text{MPa},\qquad \sigma_l=\frac{pr}{2t}=80\ \text{MPa}$$
(For $t=8$ mm: 200 MPa; for $t=20$ mm: 80 MPa.) The hoop stress is always twice the longitudinal stress, so a cylinder splits along its length.

![Free body of half a thin cylinder: pressure on the diameter balanced by the hoop stress in the two walls.](diagram:thin-cyl-fbd)`,
          scheme: [
            { marks: 2, for: 'σh = pr/t from the half-cylinder free body' },
            { marks: 1, for: 'stating the assumed t' },
            { marks: 1, for: 'numerical value (160 MPa for t = 10 mm)' },
          ],
        },
      ],
    },
    {
      number: 7,
      parts: [
        {
          id: 'n23-7',
          label: '',
          marks: 4,
          co: 'CO-4',
          prompt: md`A cantilever beam of length 5 m carries a point load of 8 kN at its free end. $E=210$ GPa and $I=5000$ mm⁴. Find the slope at the free end.`,
          topicIds: ['u3-deflection'],
          answer: md`**Formula** (Q2): $\theta=\dfrac{PL^2}{2EI}$.

**As printed**, $I=5000$ mm⁴ $=5\times10^{-9}$ m⁴: $EI=210\times10^9(5\times10^{-9})=1050$ N·m², and
$$\theta=\frac{8000(5)^2}{2(1050)}=95.2\ \text{rad}$$
which is impossible (small-slope theory needs $\theta\ll1$). The printed unit must be a slip for **cm⁴**.

**With $I=5000$ cm⁴ $=5\times10^{-5}$ m⁴:** $EI=210\times10^9(5\times10^{-5})=1.05\times10^7$ N·m²,
$$\theta_B=\frac{PL^2}{2EI}=\frac{8000(25)}{2(1.05\times10^7)}=9.52\times10^{-3}\ \text{rad}=0.546°$$
clockwise (the free end slopes down). Tip deflection, for reference: $\delta=\dfrac{PL^3}{3EI}=\dfrac{8000(125)}{3(1.05\times10^7)}=31.7$ mm.

In the exam, show the formula, state the reading of $I$ you used, and give the value.

![The cantilever: bending moment and deflected shape, EI = 10 500 kN·m² (computed).](diagram:beam-2023-q7)`,
          scheme: [
            { marks: 1.5, for: 'θ = PL²/2EI' },
            { marks: 1, for: 'EI with consistent units (reading of I stated)' },
            { marks: 1.5, for: 'θ = 0.0095 rad (with I = 5000 cm⁴)' },
          ],
        },
      ],
    },
    {
      number: 8,
      parts: [
        {
          id: 'n23-8',
          label: '',
          marks: 4,
          co: 'CO-5',
          prompt: md`The horizontal shaft AD is attached to a fixed base at D and is subjected to the torques shown. A 44 mm diameter hole has been drilled into portion CD of the shaft. Knowing that the entire shaft is made of steel for which $G=77$ GPa, determine the angle of twist at end A.

*(Figure, as read: AB 30 mm diameter, 0.4 m, with 250 N·m at A; BC 60 mm, 0.2 m, with 2000 N·m at B; CD 60 mm with the 44 mm hole, 0.5 m; both torques in the same sense.)*

![Figure for this question.](diagram:qf-shaft-2023)`,
          topicIds: ['u4-circular-shafts'],
          answer: md`**Internal torques** (cut each segment and keep the free end A): $T_{AB}=250$ N·m; $T_{BC}=T_{CD}=250+2000=2250$ N·m.

**Polar moments:**
$J_{AB}=\dfrac{\pi(0.03)^4}{32}=7.952\times10^{-8}$ m⁴; $J_{BC}=\dfrac{\pi(0.06)^4}{32}=1.272\times10^{-6}$ m⁴; $J_{CD}=\dfrac{\pi(0.06^4-0.044^4)}{32}=9.044\times10^{-7}$ m⁴.

**Twists,** $\phi=TL/GJ$:
$$\phi_{AB}=\frac{250(0.4)}{77\times10^9(7.952\times10^{-8})}=0.01633\ \text{rad}$$
$$\phi_{BC}=\frac{2250(0.2)}{77\times10^9(1.272\times10^{-6})}=0.00459\ \text{rad}$$
$$\phi_{CD}=\frac{2250(0.5)}{77\times10^9(9.044\times10^{-7})}=0.01616\ \text{rad}$$

**Angle of twist at A:** $\phi_A=0.01633+0.00459+0.01616=0.0371$ rad $=\mathbf{2.12°}$.

(Shear stresses, for a check: AB 47.2 MPa, BC 53.1 MPa, CD 74.6 MPa. If the torques acted in **opposite** senses, BC and CD would carry 1750 N·m the other way and $\phi_A$ would be only about 0.011°.) The Torsion section works this through step by step.

![The shaft, its torque diagram and its rotation diagram (computed).](diagram:shaft-2023)`,
          scheme: [
            { marks: 1, for: 'internal torques in each portion' },
            { marks: 1, for: 'J for the solid parts and the drilled part' },
            { marks: 1, for: 'twist of each portion' },
            { marks: 1, for: 'φA = 0.0371 rad = 2.12°' },
          ],
        },
      ],
    },
    {
      number: 9,
      parts: [
        {
          id: 'n23-9',
          label: '',
          marks: 4,
          co: 'CO-5',
          prompt: md`A close-coiled helical spring is to have a deflection of 120 mm under an axial load of 1200 N. The mean coil radius is 40 mm and the shear stress is not to exceed 300 MPa. Find the wire diameter and the number of turns. Take $G=80$ GPa.`,
          topicIds: ['u5-springs'],
          answer: md`Close-coiled spring: the wire is in torsion with $T=WR$ (Wahl's correction neglected).

**Wire diameter** from the stress, $\tau=\dfrac{16WR}{\pi d^3}$:
$$d^3=\frac{16(1200)(40)}{\pi(300)}=814.9\ \text{mm}^3\ \Rightarrow\ d=9.34\ \text{mm}$$
(say $d=9.5$ mm in practice; the stress then drops to 285 MPa).

**Number of turns** from the deflection, $\delta=\dfrac{64WR^3n}{Gd^4}$:
$$n=\frac{\delta\,G\,d^4}{64WR^3}=\frac{120(80\,000)(9.34)^4}{64(1200)(40)^3}=14.9\ \approx\ \mathbf{15\ turns}$$

Stiffness $k=W/\delta=10$ N/mm. Solid length $\approx nd=15(9.34)=140$ mm; free length $\approx$ solid length + 120 mm $=260$ mm (plus clearance between coils).

![A close-coiled helical spring: the axial load W gives a torque WR in the wire.](diagram:spring-helical)`,
          scheme: [
            { marks: 1, for: 'τ = 16WR/πd³' },
            { marks: 1, for: 'd = 9.34 mm' },
            { marks: 1, for: 'δ = 64WR³n/Gd⁴' },
            { marks: 1, for: 'n ≈ 15' },
          ],
        },
      ],
    },
    {
      number: 10,
      parts: [
        {
          id: 'n23-10',
          label: '',
          marks: 4,
          co: 'CO-3',
          prompt: md`The principal stresses at a point are 200 MPa, 100 MPa and −50 MPa. The elastic limit in simple tension is 200 MPa and Poisson's ratio is 0.3. Check whether the material fails according to the maximum principal strain theory.`,
          topicIds: ['u2-failure'],
          answer: md`**Maximum principal strain theory (St Venant):** failure when the largest principal strain reaches the strain at the elastic limit in simple tension, $\sigma_{el}/E$. Multiplying by $E$, the condition is
$$\sigma_1-\nu(\sigma_2+\sigma_3)\le\sigma_{el}$$
(and, for a compressive strain, $\lvert\sigma_3-\nu(\sigma_1+\sigma_2)\rvert\le\sigma_{el}$).

With $\sigma_1=200$, $\sigma_2=100$, $\sigma_3=-50$ MPa, $\nu=0.3$:
$$\sigma_1-\nu(\sigma_2+\sigma_3)=200-0.3(100-50)=185\ \text{MPa}$$
$$\lvert\sigma_3-\nu(\sigma_1+\sigma_2)\rvert=\lvert-50-0.3(300)\rvert=140\ \text{MPa}$$

The larger equivalent stress, 185 MPa, is below 200 MPa, so **the material does not fail** (factor of safety $200/185=1.08$). Note that the maximum principal stress theory would put it exactly at the limit (σ1 = 200 MPa).

![Failure envelopes in the σ1–σ2 plane for the classical theories.](diagram:failure-envelopes)`,
          scheme: [
            { marks: 1, for: 'statement of the theory' },
            { marks: 1, for: 'equivalent stress σ1 − ν(σ2 + σ3)' },
            { marks: 1, for: '= 185 MPa' },
            { marks: 1, for: 'conclusion: safe (185 < 200)' },
          ],
        },
      ],
    },
  ],
}
