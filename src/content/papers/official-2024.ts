import type { Paper } from '../types'

const md = String.raw

/**
 * Nov 2024 ME-201 end-semester paper, transcribed from source/MOS Endsem 2024.pdf (one page).
 * The margin tags read "4 [n#] [m#]": marks, then CO-n and Bloom level Lm (as hand-written on the scan).
 * Part 2(b)'s last sentence is hand-written on the paper; it is kept, marked as such.
 */
export const PAPER_2024: Paper = {
  id: 'nov-2024',
  kind: 'official',
  title: 'Nov 2024 end-semester',
  session: 'November 2024',
  blurb: 'ME-201, answer any five of six, 8 marks each. Bars and wires, a cantilever, Mohr, torsion, Euler, a thick cylinder, short notes.',
  sourceFile: 'source/MOS Endsem 2024.pdf',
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
          id: 'n24-1a',
          label: 'a',
          marks: 4,
          co: 'CO-1',
          level: 'L2',
          prompt: md`For the bar shown in Fig. 1, find the change in length when $E=210$ G Pa. Find the strain energy stored in the bar.

*(Fig. 1: a bar of two 1 m lengths, $A=1$ cm², with 1 kN acting axially at the middle.)*

![Figure for this question.](diagram:qf-bar-2024)`,
          topicIds: ['u1-strain', 'u1-energy'],
          answer: md`The figure does not show the supports clearly; take the left end fixed and the right end free.

**Internal forces.** Left half: $N=1000$ N (tension). Right half: no force to its right, $N=0$.

**Change in length.**
$$\delta=\frac{NL}{EA}=\frac{1000(1)}{210\times10^9(1\times10^{-4})}=4.76\times10^{-5}\ \text{m}=0.048\ \text{mm}$$

**Strain energy.**
$$U=\frac{N^2L}{2EA}=\frac{1000^2(1)}{2(21\times10^6)}=0.0238\ \text{J}\ \left(=\tfrac12P\delta\right)$$

(If both ends were fixed, see Nov 2019 Q1(b): each end takes 500 N, the length does not change, and $U=0.0119$ J.)

![The bar and its axial force diagram (computed).](diagram:bar-2024)`,
          scheme: [
            { marks: 1, for: 'axial force in each segment' },
            { marks: 1.5, for: 'δ = ΣNL/EA = 0.048 mm' },
            { marks: 1.5, for: 'U = N²L/2EA = 0.024 J' },
          ],
        },
        {
          id: 'n24-1b',
          label: 'b',
          marks: 4,
          co: 'CO-1',
          level: 'L2',
          prompt: md`If a load of 1 kN is applied to a rigid bar suspended by three wires as shown in Fig. 2, what force will be resisted by each wire? The outside wires are aluminum (E=70 GPa). The inside wire is steel (E=210 GPa). Initially there is no slack in the wire. The rigid bar stays horizontal. What is the downward displacement of the bar?

*(Fig. 2: wires 1 m long, 0.5 m apart, cross-sectional area of each wire = 5 cm²; 1 kN at the middle.)*`,
          topicIds: ['u1-indeterminate'],
          answer: md`**Equilibrium:** $2F_{al}+F_{st}=1000$ N (by symmetry both aluminium wires carry the same force).

**Compatibility:** the bar stays horizontal, so all wires stretch equally:
$$\frac{F_{al}L}{E_{al}A}=\frac{F_{st}L}{E_{st}A}\ \Rightarrow\ F_{st}=\frac{210}{70}F_{al}=3F_{al}$$

**Forces:** $5F_{al}=1000$: $F_{al}=200$ N in each aluminium wire, $F_{st}=600$ N in the steel wire.

**Displacement:**
$$\delta=\frac{F_{st}L}{E_{st}A}=\frac{600(1)}{210\times10^9(5\times10^{-4})}=5.71\times10^{-6}\ \text{m}=0.0057\ \text{mm}$$

![The three wires and the rigid bar (computed).](diagram:wires-2024)`,
          scheme: [
            { marks: 1, for: 'equilibrium equation' },
            { marks: 1, for: 'compatibility: equal elongations' },
            { marks: 1, for: 'F = 200, 600, 200 N' },
            { marks: 1, for: 'δ = 0.0057 mm' },
          ],
        },
      ],
    },
    {
      number: 2,
      parts: [
        {
          id: 'n24-2a',
          label: 'a',
          marks: 4,
          co: 'CO-2',
          level: 'L1',
          prompt: md`Draw shear force and bending moment diagrams for the beam shown in Fig.3. Find reactions.

*(Fig. 3: cantilever 2 m long, built in at the left, free end A at the right, carrying 1 kN/m over its whole length; section 10 mm wide × 20 mm deep.)*

![Figure for this question.](diagram:qf-beam-2024)`,
          topicIds: ['u3-sfd-bmd'],
          answer: md`**Reactions at the wall:** $R=wL=1(2)=2$ kN upward; $M_{wall}=\dfrac{wL^2}{2}=2$ kN·m (hogging).

**From the free end A**, at distance $s$:
$$V=ws=s\ \text{kN},\qquad M=-\frac{ws^2}{2}=-\frac{s^2}{2}\ \text{kN·m}$$
The SFD is a straight line from 0 at A to 2 kN at the wall; the BMD is a parabola from 0 at A to −2 kN·m at the wall (hogging all along).

![Load, shear force and bending moment diagrams (computed).](diagram:beam-2024)`,
          scheme: [
            { marks: 1, for: 'reactions R = 2 kN, M = 2 kN·m' },
            { marks: 1.5, for: 'SFD, linear 0 → 2 kN' },
            { marks: 1.5, for: 'BMD, parabolic 0 → −2 kN·m' },
          ],
        },
        {
          id: 'n24-2b',
          label: 'b',
          marks: 4,
          co: 'CO-4',
          level: 'L2',
          prompt: md`Find maximum bending stress in the beam in Q 2(a). Find equation of deflection curve of the beam. *(Hand-written on the paper:)* What is rotation and deflection at end A?`,
          topicIds: ['u3-bending-stress', 'u3-deflection'],
          answer: md`$E$ is not given; take $E=210$ GPa (as in Q1).

**Bending stress.** $I=\dfrac{bh^3}{12}=\dfrac{10(20)^3}{12}=6667$ mm⁴, $c=10$ mm, $M_{max}=2$ kN·m at the wall:
$$\sigma_{max}=\frac{Mc}{I}=\frac{2\times10^6(10)}{6667}=3000\ \text{MPa}$$
(tension at the top, compression at the bottom, at the wall).

**Deflection curve.** With $x$ from the wall, $EIy''=M=-\dfrac{w(L-x)^2}{2}$, and $y=y'=0$ at $x=0$:
$$EIy=-\frac{w}{24}\left(x^4-4Lx^3+6L^2x^2\right)$$

**At A** ($x=L$), with $EI=210\times10^9(6.667\times10^{-9})=1400$ N·m²:
$$\theta_A=\frac{wL^3}{6EI}=\frac{1000(8)}{6(1400)}=0.95\ \text{rad},\qquad y_A=\frac{wL^4}{8EI}=\frac{1000(16)}{8(1400)}=1.43\ \text{m (down)}$$

These numbers show that a 10 × 20 mm section cannot carry this load: the stress is about twelve times the yield stress of mild steel, and the small-deflection theory does not hold. In the exam, give the formula values and say so.

![Bending moment and deflected shape, EI = 1.4 kN·m² (computed).](diagram:beam-2024-defl)`,
          scheme: [
            { marks: 1, for: 'I and σ = Mc/I = 3000 MPa' },
            { marks: 1.5, for: 'integration with y = y′ = 0 at the wall' },
            { marks: 1.5, for: 'θA = wL³/6EI, yA = wL⁴/8EI' },
          ],
        },
      ],
    },
    {
      number: 3,
      parts: [
        {
          id: 'n24-3a',
          label: 'a',
          marks: 4,
          co: 'CO-1',
          level: 'L1',
          prompt: md`Derive expression for bulk modulus in terms of Young's modulus and Poisson's ratio.`,
          topicIds: ['u2-strain-hooke'],
          answer: md`Take a cube of side $l$ with the same normal stress $\sigma$ on all six faces (hydrostatic stress).

**Strain of each side** (its own stress stretches it; Poisson’s effect of the other two shortens it):
$$\varepsilon=\frac{\sigma}{E}-\nu\frac{\sigma}{E}-\nu\frac{\sigma}{E}=\frac{\sigma}{E}(1-2\nu)$$

**Volumetric strain.** $V=l^3$, so $\delta V=3l^2\delta l$ and
$$\varepsilon_v=\frac{\delta V}{V}=3\varepsilon=\frac{3\sigma}{E}(1-2\nu)$$

**Bulk modulus** $K=\dfrac{\sigma}{\varepsilon_v}$:
$$K=\frac{E}{3(1-2\nu)}$$
As $\nu\to0.5$, $K\to\infty$: the material is incompressible, which is why $\nu$ cannot exceed 0.5.

![The three-dimensional stress element (Pytel Fig. 2.10).](diagram:triaxial-hooke)`,
          scheme: [
            { marks: 1.5, for: 'strain of each side under equal stresses' },
            { marks: 1.5, for: 'εv = 3ε' },
            { marks: 1, for: 'K = E/3(1 − 2ν)' },
          ],
        },
        {
          id: 'n24-3b',
          label: 'b',
          marks: 4,
          co: 'CO-3',
          level: 'L3',
          prompt: md`A plane element is subjected to the stresses $\sigma_{xx}=5$ MPa, $\sigma_{yy}=10$ MPa, $\sigma_{xy}=5$ MPa. Find principal stresses and maximum shear stress existing in the element and show the planes on which they act.`,
          topicIds: ['u2-plane-stress'],
          answer: md`Centre $\bar\sigma=\dfrac{5+10}{2}=7.5$ MPa; radius $R=\sqrt{2.5^2+5^2}=5.59$ MPa.

- $\sigma_1=7.5+5.59=13.09$ MPa, $\sigma_2=7.5-5.59=1.91$ MPa.
- $\tan2\theta_p=\dfrac{2\tau_{xy}}{\sigma_x-\sigma_y}=\dfrac{10}{-5}=-2$. The angle that gives $\sigma_1$ is $\theta_1=58.3°$ (check: $\sigma_{x'}=7.5-2.5\cos116.6°+5\sin116.6°=13.09$); $\sigma_2$ acts at $-31.7°$.
- $\tau_{max}$ (in plane) $=R=5.59$ MPa on planes at $\theta_1-45°=13.3°$ and $103.3°$, with normal stress 7.5 MPa on them.
- Both principal stresses are tensile, so the absolute maximum shear is $\sigma_1/2=6.55$ MPa (out of plane).

![Mohr’s circle (computed).](diagram:mohr-q2024)

![The given element, the principal element at 58.3° and the maximum-shear element at 13.3° (computed).](diagram:el-q2024)`,
          scheme: [
            { marks: 1.5, for: 'σ1 = 13.09, σ2 = 1.91 MPa' },
            { marks: 1, for: 'principal angles 58.3°, −31.7°' },
            { marks: 1, for: 'τmax = 5.59 MPa at 13.3°' },
            { marks: 0.5, for: 'planes shown on elements' },
          ],
        },
      ],
    },
    {
      number: 4,
      parts: [
        {
          id: 'n24-4a',
          label: 'a',
          marks: 4,
          co: 'CO-4',
          level: 'L2',
          prompt: md`Find maximum shear stress and twist per unit length for a torque of 10 kNm for a solid circular rod of radius 10 cm. Find corresponding principal stresses and principal planes.`,
          topicIds: ['u4-circular-shafts', 'u2-plane-stress'],
          answer: md`$G$ is not given; take $G=80$ GPa (steel). $J=\dfrac{\pi r^4}{2}=\dfrac{\pi(0.1)^4}{2}=1.571\times10^{-4}$ m⁴.

$$\tau_{max}=\frac{Tr}{J}=\frac{10^4(0.1)}{1.571\times10^{-4}}=6.37\ \text{MPa}$$
$$\frac{\theta}{L}=\frac{T}{GJ}=\frac{10^4}{80\times10^9(1.571\times10^{-4})}=7.96\times10^{-4}\ \text{rad/m}=0.046°\text{/m}$$

**Principal stresses.** The surface element is in pure shear: Mohr’s circle is centred at the origin with radius 6.37 MPa, so
$\sigma_1=+6.37$ MPa and $\sigma_2=-6.37$ MPa, on planes at ±45° to the axis (a 45° helix). A brittle shaft breaks along this helix.

![Pure shear: Mohr’s circle centred at the origin (computed).](diagram:mohr-torsion)

![The surface element and the principal element at 45° (computed).](diagram:el-torsion)`,
          scheme: [
            { marks: 1.5, for: 'τmax = Tr/J = 6.37 MPa' },
            { marks: 1, for: 'θ/L = T/GJ' },
            { marks: 1.5, for: 'pure shear → σ1,2 = ±6.37 MPa at ±45°' },
          ],
        },
        {
          id: 'n24-4b',
          label: 'b',
          marks: 4,
          co: 'CO-5',
          level: 'L4',
          prompt: md`A pin-ended strut of aluminum (E=80 GPa) with length 3m is constructed of a circular tubing with outside diameter 100 mm and thickness 10 mm. Determine the Euler buckling load.`,
          topicIds: ['u5-euler'],
          answer: md`Inside diameter $=100-2(10)=80$ mm.
$$I=\frac{\pi}{64}\left(100^4-80^4\right)=2.898\times10^6\ \text{mm}^4$$
Both ends pinned, so $L_e=L=3$ m:
$$P_{cr}=\frac{\pi^2EI}{L_e^2}=\frac{\pi^2(80\,000)(2.898\times10^6)}{3000^2}=254\times10^3\ \text{N}=254\ \text{kN}$$
Check: $A=2827$ mm², $\sigma_{cr}=89.9$ MPa, below the proportional limit of aluminium alloys, so Euler applies. ($k=32$ mm, $L/k=94$.)

![The pinned–pinned mode, Le = L (computed).](diagram:col-pinned-modes)`,
          scheme: [
            { marks: 1.5, for: 'I of the tube' },
            { marks: 2, for: 'Pcr = π²EI/L² = 254 kN' },
            { marks: 0.5, for: 'check σcr' },
          ],
        },
      ],
    },
    {
      number: 5,
      parts: [
        {
          id: 'n24-5a',
          label: 'a',
          marks: 4,
          co: 'CO-6',
          level: 'L4',
          prompt: md`Find radial and tangential stresses at inner and outer radii in a thick cylinder of outer radius 0.5m and thickness 0.1m for an internal pressure 5 MPa. Find radial and tangential strains. Find dilation of the cylinder.`,
          topicIds: ['u6-thick'],
          answer: md`$r_i=400$ mm, $r_o=500$ mm. $E$ and $\nu$ are not given; take $E=210$ GPa, $\nu=0.3$ and closed ends.

**Lamé constants** ($p=b/x^2-a$): $5=\dfrac{b}{400^2}-a$, $0=\dfrac{b}{500^2}-a$, so $a=8.889$ MPa, $b=2.222\times10^6$.

| | $r_i=400$ | $r_o=500$ |
|---|---|---|
| radial $\sigma_r=-p$ | −5 MPa | 0 |
| tangential $\sigma=b/x^2+a$ | 22.78 MPa | 17.78 MPa |

Longitudinal $\sigma_l=a=8.89$ MPa.

**Strains at the inner radius:**
$$\varepsilon_r=\frac{-5-0.3(22.78+8.89)}{210\,000}=-69.0\times10^{-6},\qquad \varepsilon_t=\frac{22.78+0.3(5)-0.3(8.89)}{210\,000}=102.9\times10^{-6}$$
(At the outer radius: $\varepsilon_t=\dfrac{17.78-0.3(8.89)}{210\,000}=72.0\times10^{-6}$.)

**Dilation.** Volumetric strain of the material, the same everywhere:
$$\varepsilon_v=\frac{(1-2\nu)(\sigma_r+\sigma_t+\sigma_l)}{E}=\frac{0.4(3a)}{E}=50.8\times10^{-6}$$
Change in internal volume: $\dfrac{\delta V}{V}=2\varepsilon_t(r_i)+\varepsilon_l=2(102.9)+16.9=222.8\times10^{-6}$.

![Hoop and radial stress through the wall (computed).](diagram:lame-2019)`,
          scheme: [
            { marks: 1, for: 'Lamé constants' },
            { marks: 1, for: 'stresses at both radii' },
            { marks: 1, for: 'strains with three stresses' },
            { marks: 1, for: 'dilation' },
          ],
        },
        {
          id: 'n24-5b',
          label: 'b',
          marks: 4,
          co: 'CO-5',
          level: 'L1',
          prompt: md`Derive Euler's buckling load for a column with pinned ends.`,
          topicIds: ['u5-euler'],
          answer: md`**Assumptions:** straight, prismatic, homogeneous column; load exactly axial; stresses within the proportional limit; small deflections; ends free to rotate.

Let the column (length $L$) bend slightly, with deflection $v$ at height $x$. From the free body of the lower part, $M=-Pv$, so
$$EI\frac{d^2v}{dx^2}=-Pv\quad\Rightarrow\quad v''+k^2v=0,\qquad k^2=\frac{P}{EI}$$
General solution: $v=C_1\sin kx+C_2\cos kx$.

- $v(0)=0$: $C_2=0$.
- $v(L)=0$: $C_1\sin kL=0$. For a bent shape $C_1\neq0$, so $kL=n\pi$.

The smallest non-zero load is $n=1$:
$$P_{cr}=\frac{\pi^2EI}{L^2}$$
with $I$ the smaller second moment of area. The buckled shape is a half sine wave, $v=C_1\sin(\pi x/L)$; its amplitude is undetermined by this linear theory.

![Free body of the bent pinned column (Pytel Fig. 10.3).](diagram:col-euler-fbd)

![Mode shapes n = 1, 2, 3 (Pytel Fig. 10.4).](diagram:col-modes-n)`,
          scheme: [
            { marks: 1, for: 'assumptions' },
            { marks: 1, for: 'EIv″ = −Pv' },
            { marks: 1, for: 'solution and boundary conditions' },
            { marks: 1, for: 'Pcr = π²EI/L²' },
          ],
        },
      ],
    },
    {
      number: 6,
      pick: 2,
      parts: [
        {
          id: 'n24-6a',
          label: 'a',
          marks: 4,
          co: 'CO-3',
          level: 'L1',
          prompt: md`Write short notes on any two: Stress-strain diagram of mild steel`,
          topicIds: ['u1-strain'],
          answer: md`![Stress–strain diagram of mild steel (Pytel Fig. 2.3).](diagram:stress-strain)

From a tension test, nominal $\sigma=P/A_0$ against $\varepsilon=\delta/L_0$:
- **Proportional limit:** end of the straight part; Hooke’s law $\sigma=E\varepsilon$, slope $E\approx200$ GPa.
- **Elastic limit:** largest stress with full recovery; just above the proportional limit.
- **Yield point:** the specimen stretches with no rise (often a drop) in load; the basis of working stress for steel.
- **Strain hardening** to the **ultimate stress**, the highest nominal stress.
- **Necking** then **rupture**: the nominal stress falls because the area shrinks; the true stress rises to fracture.
- Area to yield = modulus of resilience; total area = toughness. Mild steel is ductile: it necks and stretches a long way before rupture.`,
          scheme: [
            { marks: 1.5, for: 'labelled diagram' },
            { marks: 2.5, for: 'the points explained' },
          ],
        },
        {
          id: 'n24-6b',
          label: 'b',
          marks: 4,
          co: 'CO-3',
          level: 'L1',
          prompt: md`Write short notes on any two: Theory of bending`,
          topicIds: ['u3-bending-stress'],
          answer: md`**Assumptions (simple bending):** pure bending (no shear), initially straight beam of uniform section with a plane of symmetry; plane sections remain plane; linear-elastic, homogeneous, same $E$ in tension and compression.

**Strain.** A fibre at distance $y$ from the neutral surface, radius of curvature $\rho$: $\varepsilon=-y/\rho$, linear through the depth.

**Stress.** $\sigma=E\varepsilon=-Ey/\rho$. Equilibrium:
- $\int\sigma\,dA=0$ → the neutral axis passes through the centroid.
- $\int-y\sigma\,dA=M$ → $\dfrac{1}{\rho}=\dfrac{M}{EI}$.

Together: the **bending equation**
$$\frac{M}{I}=\frac{\sigma}{y}=\frac{E}{\rho},\qquad \sigma_{max}=\frac{Mc}{I}=\frac{M}{S}$$
$S=I/c$ is the section modulus ($bh^2/6$ for a rectangle, $\pi d^3/32$ for a circle). The stress is zero at the neutral axis and largest at the extreme fibres.

![A beam slice before and after bending (Pytel Fig. 5.2).](diagram:bending-element)`,
          scheme: [
            { marks: 1, for: 'assumptions' },
            { marks: 1.5, for: 'strain and stress distribution' },
            { marks: 1.5, for: 'M/I = σ/y = E/R' },
          ],
        },
        {
          id: 'n24-6c',
          label: 'c',
          marks: 4,
          co: 'CO-3',
          level: 'L1',
          prompt: md`Write short notes on any two: Theory of torsion`,
          topicIds: ['u4-circular-shafts'],
          answer: md`**Assumptions:** circular (solid or hollow) shaft of uniform section, homogeneous, linear-elastic; cross sections remain plane and circular, radii stay straight; small twist.

**Strain.** A radius at $\rho$ in a shaft of length $L$ twisted by $\theta$: $\gamma=\rho\theta/L$, linear in $\rho$.

**Stress.** $\tau=G\gamma=G\rho\theta/L$. The resultant torque $T=\int\rho\tau\,dA=\dfrac{G\theta}{L}J$, with $J=\int\rho^2dA$ the polar moment of area.

Together: the **torsion equation**
$$\frac{T}{J}=\frac{\tau}{\rho}=\frac{G\theta}{L},\qquad \tau_{max}=\frac{Tr}{J}=\frac{16T}{\pi d^3}\ \text{(solid)}$$
$J=\pi d^4/32$ (solid), $\pi(D^4-d^4)/32$ (hollow). Power $P=T\omega=2\pi NT/60$. Hollow shafts use material better because the stress near the centre is small.

![Twisting of a circular shaft: radii stay straight, γ = ρθ/L (Pytel Fig. 3.1).](diagram:torsion-deform)`,
          scheme: [
            { marks: 1, for: 'assumptions' },
            { marks: 1.5, for: 'strain and stress distribution' },
            { marks: 1.5, for: 'T/J = τ/r = Gθ/L' },
          ],
        },
      ],
    },
  ],
}
