import type { Formula, Question, Topic, WorkedExample } from '../types'

const md = String.raw

/* =============================================================================
 * UNIT 4 · Torsion
 * Sources: Pytel Ch. 3 (circular shafts, thin-walled tubes, rectangular bars),
 * §8.8 (combined bending and torsion), §12.2 (strain energy); Khurmi Ch. 21.
 * Dec 2025 Q1 is Pytel Sample Problem 3.5 (rolling-mill shaft).
 * ========================================================================== */

export const topics: Topic[] = [
  {
    id: 'u4-circular-shafts',
    unitId: 'u4',
    title: 'Torsion of solid and hollow circular shafts',
    summary:
      'Assumptions and derivation of the torsion equation T/J = τ/r = Gθ/L, polar moment of inertia, torsional rigidity, power transmission, design for strength and stiffness, stepped and statically indeterminate shafts, and strain energy in torsion.',
    syllabusPhrases: [
      'Derivation of torsion equation and its assumptions',
      'Applications of the equation of the hollow and solid circular shafts',
      'torsional rigidity',
      'strain energy due to torsion',
    ],
    coverage: 'full',
    highlighted: true,
    refs: [
      { chapter: 3, section: '§3.2', pages: '76–90' },
      { chapter: 12, section: 'Eqs. 12.5–12.6', pages: '427' },
      { book: 'khurmi', chapter: 21, pages: '455–480' },
    ],
    sections: [
      {
        id: 'assumptions',
        title: 'Assumptions (§3.2a)',
        body: md`A scribed line $AB$ on the surface of a twisted shaft becomes a helix $AB'$ while the free end turns through $\theta$. Observation gives the assumptions:

1. Circular cross-sections remain **plane** and perpendicular to the axis (no warping).
2. Cross-sections do not distort: radii stay straight and keep their length.
3. The distance between cross-sections does not change (no axial strain).
4. The material is homogeneous, isotropic and linear-elastic (stress below the proportional limit in shear), and the shaft is straight and of uniform circular section (Khurmi §21.2).

So each cross-section rotates as a rigid disc about the axis.

![A circular shaft under torque T: the straight line AB becomes the helix AB′ as the free end rotates through θ (Pytel Fig. 3.1).](diagram:torsion-deform)`,
      },
      {
        id: 'derivation',
        title: 'Derivation of the torsion equation (§3.2b–d)',
        body: md`**Compatibility.** Peel a core of radius $\rho$ from a slice $dx$. The line $CD$ on its surface moves to $CD'$, with $DD'=\rho\,d\theta=\gamma\,dx$, so

$$\gamma=\rho\,\frac{d\theta}{dx}\qquad\Rightarrow\qquad \tau=G\gamma=G\,\frac{d\theta}{dx}\,\rho$$

The shear stress grows **linearly** with $\rho$, from zero at the axis to its maximum at the surface.

![(a) A core of radius ρ: CD becomes CD′ and the shear strain γ is the helix angle; (b) the matching shear stress (Pytel Fig. 3.2).](diagram:torsion-strain)

**Equilibrium.** The force on an element $dA$ is $\tau\,dA$, with moment $\rho\,\tau\,dA$ about the axis, so
$$T=\int_A\rho\,\tau\,dA=G\frac{d\theta}{dx}\int_A\rho^2dA=G\frac{d\theta}{dx}J$$
with $J=\int\rho^2dA$ the **polar moment of inertia**. Eliminating $G\,d\theta/dx$:

$$\frac{T}{J}=\frac{\tau}{\rho}=\frac{G\theta}{L}\qquad\text{(torsion equation)}$$

$$\tau_{max}=\frac{Tr}{J},\qquad \theta=\frac{TL}{GJ}\ \text{(radians)}$$

![Shear stress along a radius: zero at the centre, τ_max at the surface (Pytel Fig. 3.3).](diagram:torsion-stress-dist)`,
      },
      {
        id: 'solid-hollow',
        title: 'Solid and hollow shafts; torsional rigidity',
        body: md`![Polar moments of inertia: solid J = πd⁴/32; hollow J = π(D⁴ − d⁴)/32 (Pytel Fig. 3.6).](diagram:polar-moments)

| | Solid, diameter $d$ | Hollow, $D$ outside, $d$ inside |
|---|---|---|
| $J$ | $\dfrac{\pi d^4}{32}$ | $\dfrac{\pi(D^4-d^4)}{32}$ |
| $\tau_{max}$ | $\dfrac{16T}{\pi d^3}$ | $\dfrac{16TD}{\pi(D^4-d^4)}$ |
| polar modulus $Z_p=J/r$ | $\dfrac{\pi d^3}{16}$ | $\dfrac{\pi(D^4-d^4)}{16D}$ |

**Torsional rigidity** $GJ$ is the torque needed per unit twist per unit length: $GJ=TL/\theta$. The **torsional stiffness** of a given shaft is $k=T/\theta=GJ/L$.

A hollow shaft is stronger and stiffer than a solid one of the same weight, because the material near the axis carries little stress; removing it costs little torque capacity.

![Hollow shaft 125/75 mm under 10 kN·m: τ runs linearly from 18.0 MPa at the bore to 30.0 MPa at the surface; there is no material where τ would be small (computed).](diagram:sec-torsion-hollow)`,
      },
      {
        id: 'power',
        title: 'Power transmission and design (§3.2e)',
        body: md`A torque $T$ turning at $\omega$ rad/s transmits $P=T\omega$. With $N$ rev/min or $f$ Hz:
$$P=\frac{2\pi NT}{60}=2\pi fT\qquad(P\text{ in W with }T\text{ in N·m})$$

> [!EXAM] Design for strength and stiffness
> Find $T$ from the power (use the **maximum** torque if it exceeds the mean). Then find $d$ from **both** $\tau_{max}\le\tau_w$ and $\theta\le\theta_{allow}$ (convert degrees to radians), and choose the **larger** diameter.

![Rolling-mill shaft, 3 m, d = 58.7 mm, T = 1591.5 N·m: τ_max = 40 MPa and a twist of 2.83° (computed, Pytel Sample Problem 3.5, also Dec 2025 Q1).](diagram:shaft-sp35)`,
      },
      {
        id: 'stepped-indeterminate',
        title: 'Stepped shafts and statically indeterminate shafts (§3.2f)',
        body: md`For a shaft made of segments, the internal torque in each segment comes from a free-body diagram, and the twists add:
$$\theta_{total}=\sum\frac{T_iL_i}{G_iJ_i}$$

If **both ends are fixed** (or two shafts are joined so they must twist together), equilibrium alone is not enough. Add **compatibility**: the total twist between the fixed ends is zero, or the joined parts twist through the same angle. Then use $\theta=TL/GJ$ to turn it into an equation in the torques.

![Shaft built in at both ends: 3 in aluminium (6 ft) and 2 in steel (3 ft) with 10 kip·in at the joint. Torques 4576 and 5424 lb·in; the twist returns to zero at the far wall (computed, Pytel Sample Problem 3.2).](diagram:shaft-sp32)`,
      },
      {
        id: 'strain-energy',
        title: 'Strain energy in torsion',
        body: md`A gradually applied torque does work $\tfrac12T\theta$, so
$$U=\frac{T^2L}{2GJ}\qquad\text{or}\qquad U=\int_0^L\frac{T^2}{2GJ}dx$$
(Pytel Eqs. 12.5–12.6). In terms of the maximum shear stress (Khurmi §21.11):
$$U_{solid}=\frac{\tau_{max}^2}{4G}\times V,\qquad U_{hollow}=\frac{\tau_{max}^2}{4G}\cdot\frac{D^2+d^2}{D^2}\times V$$
where $V$ is the volume of the shaft. A solid shaft stores only half the energy it would if the whole volume were at $\tau_{max}$.`,
      },
    ],
    derivations: [
      {
        id: 'd-u4-torsion',
        title: 'Torsion formula T/J = τ/r = Gθ/L for a circular shaft',
        goal: md`Show that $\dfrac{T}{J}=\dfrac{\tau}{\rho}=\dfrac{G\theta}{L}$.`,
        assumptions: ['Circular section; sections stay plane and radii stay straight', 'No change in length; linear-elastic, homogeneous', 'Constant torque'],
        steps: [
          { math: String.raw`\rho\,d\theta=\gamma\,dx\ \Rightarrow\ \gamma=\rho\frac{d\theta}{dx}`, why: md`In a slice $dx$ the faces rotate by $d\theta$; a line at radius $\rho$ tilts by $\gamma$ (Pytel Fig. 3.2).` },
          { math: String.raw`\tau=G\gamma=G\rho\frac{d\theta}{dx}`, why: 'Hooke’s law in shear: τ is linear in ρ, zero at the centre.' },
          { math: String.raw`T=\int_A\rho\,\tau\,dA=G\frac{d\theta}{dx}\int_A\rho^2dA=G\frac{d\theta}{dx}J`, why: 'The shear stresses must add up to the torque.' },
          { math: String.raw`\frac{d\theta}{dx}=\frac{T}{GJ}\ \Rightarrow\ \theta=\frac{TL}{GJ}`, why: 'Constant T, G and J along the length.' },
          { math: String.raw`\frac{T}{J}=\frac{\tau}{\rho}=\frac{G\theta}{L},\qquad \tau_{max}=\frac{Tr}{J}=\frac{16T}{\pi d^3}`, why: md`Combine; for a solid shaft $J=\pi d^4/32$.` },
        ],
        result: String.raw`\dfrac{T}{J}=\dfrac{\tau}{\rho}=\dfrac{G\theta}{L}`,
        ref: { chapter: 3, section: '§3.2', pages: '76–82' },
      },
    ],
    keyPoints: [
      'Assumptions: plane sections remain plane, radii stay straight, no axial strain, linear-elastic homogeneous material.',
      'T/J = τ/r = Gθ/L. τ is linear in ρ, largest at the surface.',
      'Solid: τ_max = 16T/πd³, J = πd⁴/32. Hollow: J = π(D⁴ − d⁴)/32, τ_max = 16TD/π(D⁴ − d⁴).',
      'Torsional rigidity GJ; stiffness k = GJ/L.',
      'P = 2πNT/60 (N in rev/min). Design: take the larger d from the strength and stiffness conditions.',
      'Both ends fixed: equilibrium + compatibility (total twist zero).',
      'U = T²L/2GJ; U_solid = (τ²/4G)·V.',
    ],
    misconceptions: [
      'θ = TL/GJ is in radians; convert an allowable twist in degrees before using it.',
      'For a hollow shaft, use D (outer) in τ_max = T(D/2)/J, not the mean diameter.',
      'Use the maximum torque, not the mean, when the question says the maximum exceeds the mean by some percentage.',
    ],
    flashcards: [
      { id: 'fc-u4-cs1', front: 'State the torsion equation.', back: 'T/J = τ/r = Gθ/L.' },
      { id: 'fc-u4-cs2', front: 'Maximum shear stress in a solid shaft?', back: 'τ_max = 16T/(πd³).' },
      { id: 'fc-u4-cs3', front: 'What is torsional rigidity?', back: 'GJ: torque per unit angle of twist per unit length (T = GJ θ/L).' },
      { id: 'fc-u4-cs4', front: 'Power transmitted by a shaft?', back: 'P = 2πNT/60 W, with N in rev/min and T in N·m.' },
      { id: 'fc-u4-cs5', front: 'Strain energy in a solid shaft in terms of τ_max?', back: 'U = (τ_max²/4G) × volume.' },
      { id: 'fc-u4-cs6', front: 'Why is a hollow shaft better than a solid one of the same weight?', back: 'The material near the axis is lightly stressed; moving it outward raises J, so the hollow shaft carries more torque and twists less.' },
    ],
    diagrams: ['torsion-deform', 'torsion-strain', 'torsion-stress-dist', 'polar-moments', 'sec-torsion-hollow', 'sec-torsion-solid', 'shaft-sp31', 'shaft-sp32', 'shaft-sp35'],
  },
  {
    id: 'u4-combined',
    unitId: 'u4',
    title: 'Combined bending and torsion of shafts',
    summary:
      'Principal stresses and maximum shear stress in a shaft carrying a bending moment and a torque together; equivalent bending moment and equivalent torque; design of shafts with pulleys.',
    syllabusPhrases: ['principal stresses and maximum shear stresses under combined loading of bending and torsion'],
    coverage: 'full',
    highlighted: true,
    refs: [
      { chapter: 8, section: '§8.8', pages: '319–330' },
      { chapter: 8, section: '§8.4–8.5', pages: '293–303' },
    ],
    sections: [
      {
        id: 'stresses',
        title: 'Stresses at the critical point',
        body: md`A shaft of diameter $d$ carrying $M$ and $T$ at a section has, at the top or bottom fibre,
$$\sigma=\frac{32M}{\pi d^3}\ (\text{bending}),\qquad \tau=\frac{16T}{\pi d^3}\ (\text{torsion})$$
The direct shear from the transverse force is zero there and is neglected.

This is plane stress ($\sigma_x=\sigma$, $\sigma_y=0$, $\tau_{xy}=\tau$), so Pytel’s principal stress formulas (§8.4–8.5) give
$$\sigma_{1,2}=\frac{\sigma}{2}\pm\sqrt{\left(\frac{\sigma}{2}\right)^2+\tau^2}=\frac{16}{\pi d^3}\left(M\pm\sqrt{M^2+T^2}\right)$$
$$\tau_{max}=\sqrt{\left(\frac{\sigma}{2}\right)^2+\tau^2}=\frac{16}{\pi d^3}\sqrt{M^2+T^2}$$

![Shaft with pulleys (Pytel Sample Problem 8.11): the bending moment diagram from the belt pulls, largest at B (3750 N·m) (computed).](diagram:beam-sp811)`,
      },
      {
        id: 'equivalent',
        title: 'Equivalent bending moment and equivalent torque',
        body: md`Comparing with $\sigma=32M/\pi d^3$ and $\tau=16T/\pi d^3$:

> [!DEF] Equivalent moment and torque
> - **Equivalent bending moment** $M_e=\tfrac12\left(M+\sqrt{M^2+T^2}\right)$: the moment alone that would give the same $\sigma_1$.
> - **Equivalent torque** $T_e=\sqrt{M^2+T^2}$: the torque alone that would give the same $\tau_{max}$.

Design: $d$ from $\dfrac{32M_e}{\pi d^3}\le\sigma_w$ (maximum principal stress) and from $\dfrac{16T_e}{\pi d^3}\le\tau_w$ (maximum shear stress); take the larger. Check every section where $M$ or $T$ is large: the worst section for $\sigma$ may differ from the worst for $\tau$.

![The torque diagram of the same shaft: 1500 N·m in BC and 2500 N·m in CD (computed).](diagram:shaft-sp811)`,
      },
    ],
    keyPoints: [
      'σ = 32M/πd³, τ = 16T/πd³ at the surface fibre farthest from the neutral axis.',
      'σ₁,₂ = (16/πd³)(M ± √(M² + T²)); τ_max = (16/πd³)√(M² + T²).',
      'M_e = ½(M + √(M² + T²)); T_e = √(M² + T²).',
      'Check every critical section; the largest σ and the largest τ can occur at different sections.',
    ],
    misconceptions: [
      'The maximum shear stress is not 16T/πd³ when bending is present; it is (16/πd³)√(M² + T²).',
      'M_e has the factor ½; T_e does not.',
    ],
    flashcards: [
      { id: 'fc-u4-cb1', front: 'Equivalent bending moment for combined M and T?', back: 'M_e = ½ (M + √(M² + T²)).' },
      { id: 'fc-u4-cb2', front: 'Equivalent torque?', back: 'T_e = √(M² + T²).' },
      { id: 'fc-u4-cb3', front: 'Maximum shear stress in a shaft under M and T?', back: 'τ_max = (16/πd³) √(M² + T²).' },
    ],
    diagrams: ['beam-sp811', 'shaft-sp811', 'beam-q-comb'],
  },
  {
    id: 'u4-noncircular',
    unitId: 'u4',
    title: 'Thin-walled tubes and non-circular solid sections',
    summary:
      'Torsion of thin-walled closed tubes by shear flow (Bredt–Batho: q = T/2A₀, θ = TL∮ds/t /4GA₀²) and of solid rectangular bars (τ_max = T/C₁ab², θ = TL/C₂ab³G).',
    syllabusPhrases: ['torsion of thin-walled non-circular tubes', 'torsion of non-circular Solid sections'],
    coverage: 'full',
    highlighted: true,
    refs: [
      { chapter: 3, section: '§3.3', pages: '91–98' },
      { chapter: 3, section: '§3.4', pages: '99–102' },
    ],
    sections: [
      {
        id: 'thin-tubes',
        title: 'Thin-walled tubes: shear flow (§3.3)',
        body: md`In a thin wall the shear stress is nearly uniform through the thickness $t$ and tangent to the **median line**. The **shear flow** $q=\tau t$ (force per unit length of the median line) is **constant** all round the tube: longitudinal equilibrium of a wall element makes it so, even where $t$ varies.

![(a) A thin-walled tube under T; (b) the shear stress in the wall; (c) equilibrium of a wall element shows the shear flow q is constant (Pytel Fig. 3.7).](diagram:thin-tube)

The moment of $q\,ds$ about any point $O$ is $q\,r\,ds=2q\,dA_0$, so summing round the tube:
$$T=2A_0q\qquad\Rightarrow\qquad \tau=\frac{q}{t}=\frac{T}{2A_0t}$$
where $A_0$ is the area **enclosed by the median line** (not the area of the material). The largest $\tau$ is where the wall is thinnest.

![Median line, the area A₀ it encloses and the triangle r ds = 2 dA₀ (Pytel Fig. 3.8).](diagram:thin-tube-median)

Equating the strain energy of the wall to $\tfrac12T\theta$ gives the twist:
$$\theta=\frac{TL}{4GA_0^2}\oint\frac{ds}{t}\qquad\Rightarrow\qquad \theta=\frac{TLS}{4GA_0^2t}\ \ (t\ \text{constant},\ S=\text{median length})$$`,
      },
      {
        id: 'rectangular',
        title: 'Solid rectangular bars (§3.4)',
        body: md`A non-circular section **warps**: plane sections do not stay plane, so $T/J=\tau/r$ does not apply. The shear stress is **zero at the corners** (the two free faces there carry no stress, so by complementary shear neither does the element) and **largest at the middle of the longer sides**.

For a bar $a\times b$ ($a\ge b$), numerical solutions of the elasticity problem give
$$\tau_{max}=\frac{T}{C_1ab^2},\qquad \theta=\frac{TL}{C_2ab^3G}$$

| $a/b$ | 1.0 | 1.5 | 2.0 | 3.0 | 5.0 | 10 | ∞ |
|---|---|---|---|---|---|---|---|
| $C_1$ | 0.208 | 0.231 | 0.246 | 0.267 | 0.291 | 0.312 | 0.333 |
| $C_2$ | 0.141 | 0.196 | 0.229 | 0.263 | 0.291 | 0.312 | 0.333 |

(Pytel Table 3.1.) For a thin strip ($a/b\to\infty$), $C_1=C_2=1/3$.

![Rectangular bar 60 × 30 mm under 500 N·m: τ_max = 37.6 MPa at the middle of each long side, zero at the corners (sketch).](diagram:rect-torsion)`,
      },
      {
        id: 'ellipse',
        title: 'Solid elliptical shaft',
        body: md`> [!SUPP] Not in the course books
> The books give circular shafts, thin-walled tubes and rectangular bars. The solid ellipse is the standard exact solution of Saint-Venant’s torsion problem, so it is the usual example for “non-circular solid sections”. Learn the results below; the derivation is in the Derivations tab.

For an ellipse with semi-axes $a\ge b$ the exact solution is
$$\tau_{max}=\frac{2T}{\pi ab^2},\qquad \theta=\frac{TL\,(a^2+b^2)}{\pi a^3b^3G}$$
- $\tau_{max}$ acts at the ends of the **minor** axis (the points of the boundary nearest the centre); at the ends of the major axis the stress is smaller, $\tau=\tau_{max}\,b/a$; it is zero at the centre.
- Compare $\theta=TL/(GJ_{eff})$: the equivalent torsion constant is $J_{eff}=\dfrac{\pi a^3b^3}{a^2+b^2}$.
- For $a=b=r$ both reduce to the circular-shaft formulas: $\tau=2T/\pi r^3$, $\theta=2TL/\pi r^4G$.
- A **thin-walled elliptical tube** is a closed thin tube, so Bredt–Batho applies: $\tau=\dfrac{T}{2A_0t}$ with $A_0=\pi a_mb_m$, using the semi-axes of the median line.

![Elliptical shaft: shear stress largest at the ends of the minor axis, smaller at the ends of the major axis (sketch).](diagram:ellipse-torsion)`,
      },
    ],
    derivations: [
      {
        id: 'd-u4-ellipse',
        title: 'Torsion of a solid elliptical shaft (stress-function method)',
        goal: md`Show that for an ellipse of semi-axes $a$ and $b$, $\tau_{max}=\dfrac{2T}{\pi ab^2}$ and $\dfrac{\theta}{L}=\dfrac{T(a^2+b^2)}{\pi a^3b^3G}$.`,
        assumptions: ['Prismatic shaft, constant torque, linear-elastic', 'Warping of the section allowed (Saint-Venant)', md`$\theta'$ = twist per unit length`],
        steps: [
          { math: String.raw`\tau_{zx}=\frac{\partial\phi}{\partial y},\qquad \tau_{zy}=-\frac{\partial\phi}{\partial x}`, why: 'Prandtl stress function φ: equilibrium is satisfied automatically.' },
          { math: String.raw`\nabla^2\phi=-2G\theta',\qquad \phi=0\ \text{on the boundary}`, why: 'Compatibility of the strains, and a stress-free boundary.' },
          { math: String.raw`\phi=m\left(\frac{x^2}{a^2}+\frac{y^2}{b^2}-1\right)`, why: 'This is zero on the ellipse; try it.' },
          { math: String.raw`\nabla^2\phi=2m\left(\frac{1}{a^2}+\frac{1}{b^2}\right)=-2G\theta'\ \Rightarrow\ m=-\frac{G\theta'a^2b^2}{a^2+b^2}`, why: 'Fix the constant m from the field equation.' },
          { math: String.raw`T=2\iint\phi\,dA=2m\left(\tfrac14+\tfrac14-1\right)\pi ab=-\pi ab\,m`, why: md`The torque is twice the volume under $\phi$; $\iint x^2dA=\pi a^3b/4$ and $\iint y^2dA=\pi ab^3/4$.` },
          { math: String.raw`\theta'=\frac{T(a^2+b^2)}{\pi a^3b^3G}`, why: 'Substitute m.' },
          { math: String.raw`\tau=\frac{2|m|}{b^2}\sqrt{y^2+\frac{b^4x^2}{a^4}},\qquad \tau_{max}=\frac{2|m|}{b}=\frac{2T}{\pi ab^2}`, why: md`The resultant stress is largest at $(0,\pm b)$, the ends of the minor axis.` },
        ],
        result: String.raw`\tau_{max}=\dfrac{2T}{\pi ab^2},\qquad \theta=\dfrac{TL(a^2+b^2)}{\pi a^3b^3G}`,
      },
    ],
    keyPoints: [
      'Thin-walled closed tube: shear flow q = τt is constant; T = 2A₀q, τ = T/(2A₀t).',
      'A₀ = area enclosed by the median line.',
      'θ = (TL/4GA₀²)∮ds/t; constant t: θ = TLS/(4GA₀²t).',
      'Rectangular bar: τ_max = T/(C₁ab²) at the middle of the long side; θ = TL/(C₂ab³G); τ = 0 at the corners.',
      'Non-circular sections warp, so the circular-shaft formulas do not apply.',
      'Solid ellipse (semi-axes a ≥ b): τ_max = 2T/(πab²) at the ends of the minor axis; θ = TL(a² + b²)/(πa³b³G). (Not in the books; standard Saint-Venant result.)',
    ],
    misconceptions: [
      'A₀ is not the area of the wall material; it is the area inside the median line.',
      'In a rectangular bar the maximum shear stress is not at the corners (farthest from the axis) but at the middle of the longer sides.',
    ],
    flashcards: [
      { id: 'fc-u4-nc1', front: 'Shear stress in a thin-walled closed tube?', back: 'τ = T/(2A₀t), with A₀ the area enclosed by the median line.' },
      { id: 'fc-u4-nc2', front: 'Where is τ_max in a rectangular bar under torsion?', back: 'At the middle of the longer sides; τ = 0 at the corners.' },
      { id: 'fc-u4-nc3', front: 'Angle of twist of a thin-walled tube of constant thickness?', back: 'θ = TLS/(4GA₀²t), S the length of the median line.' },
      { id: 'fc-u4-nc4', front: 'Torsion of a solid ellipse (semi-axes a ≥ b): τ_max and θ?', back: 'τ_max = 2T/(πab²) at the ends of the minor axis; θ = TL(a² + b²)/(πa³b³G).' },
    ],
    diagrams: ['thin-tube', 'thin-tube-median', 'rect-torsion', 'ellipse-torsion'],
  },
]

export const examples: WorkedExample[] = [
  {
    id: 'ex-u4-sp31',
    topicId: 'u4-circular-shafts',
    title: 'Stepped loading: stresses and rotation of the free end',
    source: { kind: 'textbook', ref: 'Sample Problem 3.1', page: 81 },
    difficulty: 1,
    statement: md`A 2 in diameter solid steel shaft is built in at $C$. Torque $T_B=400$ lb·ft acts at $B$, 3 ft from the wall, and $T_A=900$ lb·ft acts in the opposite sense at the free end $A$, 5 ft further on. Find the maximum shear stress in $AB$ and $BC$ and the rotation of end $A$. $G=12\times10^6$ psi.

![The shaft with its internal torque diagram (500 lb·ft in BC, 900 lb·ft in AB) and the angle of twist rising to 2.63° at A (computed).](diagram:shaft-sp31)`,
    given: ['d = 2 in, G = 12 × 10⁶ psi', 'BC = 3 ft, AB = 5 ft', 'T_B = 400 lb·ft, T_A = 900 lb·ft (opposite senses)'],
    find: ['τ_max in AB and BC', 'θ_A'],
    approach: md`Internal torques from free-body diagrams cut in each segment; then $\tau=Tr/J$ and $\theta_A=\sum TL/GJ$.`,
    steps: [
      { label: 'Internal torques', work: md`FBD from the free end: $T_{AB}=900$ lb·ft; past $B$: $T_{BC}=900-400=500$ lb·ft. The wall reaction is 500 lb·ft.` },
      { label: 'J', work: md`$J=\dfrac{\pi(2)^4}{32}=1.5708$ in⁴.` },
      {
        label: 'Stresses',
        work: md`$(\tau_{max})_{AB}=\dfrac{(900\times12)(1.0)}{1.5708}=6880$ psi; $(\tau_{max})_{BC}=\dfrac{(500\times12)(1.0)}{1.5708}=3820$ psi.`,
      },
      {
        label: 'Rotation of A',
        work: md`$\theta_A=\dfrac{T_{AB}L_{AB}+T_{BC}L_{BC}}{GJ}=\dfrac{(10\,800)(60)+(6000)(36)}{(12\times10^6)(1.5708)}=0.04584$ rad $=2.63°$.

![Angle of twist along the shaft: 0 at the wall, 0.66° at B, 2.63° at A (computed).](diagram:shaft-sp31)`,
      },
    ],
    answer: md`$(\tau_{max})_{AB}=6880$ psi, $(\tau_{max})_{BC}=3820$ psi; $\theta_A=0.0458$ rad $=2.63°$.`,
    concept: 'Twists of segments in series add; each segment uses its own internal torque.',
    checkNote: 'Matches Pytel (6880, 3820 psi, 2.63°); the shaft solver gives 6875 psi and 0.04584 rad.',
  },
  {
    id: 'ex-u4-sp32',
    topicId: 'u4-circular-shafts',
    title: 'Statically indeterminate composite shaft',
    source: { kind: 'textbook', ref: 'Sample Problem 3.2', page: 82 },
    difficulty: 2,
    statement: md`A shaft is made of a 3 in diameter aluminium segment (6 ft, $G=4\times10^6$ psi) rigidly joined to a 2 in diameter steel segment (3 ft, $G=12\times10^6$ psi). Both ends are fixed to rigid supports. A torque $T=10$ kip·in is applied at the joint. Find the maximum shear stress in each segment.

![The shaft fixed at both ends, the torque at the joint, the internal torques and the twist (computed).](diagram:shaft-sp32)`,
    given: ['Al: d = 3 in, L = 72 in, G = 4 × 10⁶ psi', 'Steel: d = 2 in, L = 36 in, G = 12 × 10⁶ psi', 'T = 10 000 lb·in at the joint'],
    find: ['τ_max in the aluminium', 'τ_max in the steel'],
    approach: md`One equilibrium equation, two unknown torques: add compatibility (the joint turns through the same angle relative to each wall).`,
    steps: [
      { label: 'Equilibrium', work: md`$T_{st}+T_{al}=10\,000$ lb·in.` },
      {
        label: 'Compatibility',
        work: md`$\theta_{st}=\theta_{al}$: $\dfrac{T_{st}(36)}{(12\times10^6)\frac{\pi}{32}(2)^4}=\dfrac{T_{al}(72)}{(4\times10^6)\frac{\pi}{32}(3)^4}\Rightarrow T_{st}=1.1852\,T_{al}$.`,
      },
      { label: 'Torques', work: md`$T_{al}=4576$ lb·in, $T_{st}=5424$ lb·in.` },
      {
        label: 'Stresses',
        work: md`$(\tau_{max})_{al}=\dfrac{16(4576)}{\pi(3)^3}=863$ psi; $(\tau_{max})_{st}=\dfrac{16(5424)}{\pi(2)^3}=3450$ psi.

![Internal torque: 4576 lb·in in the aluminium, 5424 lb·in (opposite sign) in the steel; the twist at the joint is the same from either wall (computed).](diagram:shaft-sp32)`,
      },
    ],
    answer: md`$(\tau_{max})_{al}=863$ psi, $(\tau_{max})_{st}=3450$ psi.`,
    concept: 'Statically indeterminate torsion: equilibrium + compatibility of twist + T = GJθ/L.',
    checkNote: 'Matches Pytel (4576, 5424 lb·in; 863, 3450 psi); the shaft solver gives 863 and 3453 psi.',
  },
  {
    id: 'ex-u4-sp35',
    topicId: 'u4-circular-shafts',
    title: 'Design for strength and stiffness (asked in Dec 2025 Q1)',
    source: { kind: 'textbook', ref: 'Sample Problem 3.5', page: 85 },
    difficulty: 2,
    statement: md`A solid steel shaft in a rolling mill transmits 20 kW at 2 Hz. Find the smallest safe diameter if the shear stress must not exceed 40 MPa and the twist is limited to 6° in a length of 3 m. $G=83$ GPa.

![The shaft at the chosen diameter, 58.7 mm: τ_max = 40 MPa and twist 2.83° over 3 m (computed).](diagram:shaft-sp35)`,
    given: ['P = 20 kW, f = 2 Hz', 'τ_w = 40 MPa; θ ≤ 6° in L = 3 m', 'G = 83 GPa'],
    find: ['smallest d'],
    approach: md`Torque from the power, then a diameter from each condition; the larger one satisfies both.`,
    steps: [
      { label: 'Torque', work: md`$T=\dfrac{P}{2\pi f}=\dfrac{20\times10^3}{2\pi(2)}=1591.5$ N·m.` },
      { label: 'Strength', work: md`$40\times10^6=\dfrac{16(1591.5)}{\pi d^3}\Rightarrow d=58.7$ mm.` },
      {
        label: 'Stiffness',
        work: md`$6°=0.1047$ rad: $0.1047=\dfrac{1591.5(3)}{(83\times10^9)(\pi d^4/32)}\Rightarrow d=48.6$ mm.`,
      },
      {
        label: 'Choose',
        work: md`$d=58.7$ mm (strength governs). At this size the twist is only 2.83°, inside the 6° limit.

![Shear stress on the section at d = 58.7 mm: 40 MPa at the surface (computed).](diagram:sec-torsion-solid)`,
      },
    ],
    answer: md`$d=58.7$ mm (strength governs; stiffness alone needs 48.6 mm).`,
    concept: 'A shaft must satisfy both strength and stiffness; take the larger diameter.',
    checkNote: 'Matches Pytel (58.7 mm, 48.6 mm); recomputed independently.',
  },
  {
    id: 'ex-u4-sp811',
    topicId: 'u4-combined',
    title: 'Shaft with pulleys under combined bending and torsion',
    source: { kind: 'textbook', ref: 'Sample Problem 8.11', page: 323 },
    difficulty: 3,
    statement: md`A steel shaft $ABCD$ runs in bearings at $A$ and $D$ ($AB=1$ m, $BC=2$ m, $CD=1$ m). The pulley at $B$ gives a downward load of 4000 N and a torque of 1500 N·m; the pulley at $C$ gives 3000 N and 1000 N·m; 2500 N·m is taken off at $D$. Find the smallest diameter if $\sigma_w=120$ MPa and $\tau_w=70$ MPa (neglect direct shear).

![Bending: R_A = 3750 N, R_D = 3250 N; M = 3750 N·m at B and 3250 N·m at C (computed).](diagram:beam-sp811)`,
    given: ['Loads 4000 N at B (x = 1 m), 3000 N at C (x = 3 m), bearings at 0 and 4 m', 'Torque 1500 N·m in BC, 2500 N·m in CD', 'σ_w = 120 MPa, τ_w = 70 MPa'],
    find: ['smallest d'],
    approach: md`Draw the $M$ and $T$ diagrams, find the critical sections (largest $M$ at $B$, largest $T$ in $CD$), and check both just right of $B$ (a-a) and just left of $C$ (b-b).`,
    steps: [
      {
        label: 'M and T diagrams',
        work: md`$M_B=3750$ N·m, $M_C=3250$ N·m. $T_{BC}=1500$ N·m, $T_{CD}=2500$ N·m.

![Internal torque along the shaft (computed).](diagram:shaft-sp811)`,
      },
      {
        label: 'Section a-a (M = 3750, T = 1500)',
        work: md`$\sqrt{M^2+T^2}=4039$ N·m. $\sigma_{max}=\dfrac{16}{\pi d^3}(3750+4039)=\dfrac{124.6\times10^3}{\pi d^3}$ Pa; $\tau_{max}=\dfrac{16(4039)}{\pi d^3}=\dfrac{64.6\times10^3}{\pi d^3}$ Pa.`,
      },
      {
        label: 'Section b-b (M = 3250, T = 2500)',
        work: md`$\sqrt{M^2+T^2}=4100$ N·m. $\sigma_{max}=\dfrac{117.6\times10^3}{\pi d^3}$; $\tau_{max}=\dfrac{65.6\times10^3}{\pi d^3}$.`,
      },
      {
        label: 'Diameter',
        work: md`From $\sigma$ at a-a: $\dfrac{124.6\times10^3}{\pi d^3}=120\times10^6\Rightarrow d=69.1$ mm. From $\tau$ at b-b: $\dfrac{65.6\times10^3}{\pi d^3}=70\times10^6\Rightarrow d=66.8$ mm. Take the larger.`,
      },
    ],
    answer: md`$d=69.1$ mm (the normal-stress condition at $B$ governs).`,
    concept: 'Under combined M and T, check σ₁ = (16/πd³)(M + √(M² + T²)) and τ_max = (16/πd³)√(M² + T²) at every critical section.',
    checkNote: 'Matches Pytel (124.62/πd³, 65.60/πd³ kPa; d = 69.1 mm). Moments from the beam solver, torques from the shaft solver.',
  },
  {
    id: 'ex-u4-sp36',
    topicId: 'u4-noncircular',
    title: 'Thin-walled trapezoidal tube',
    source: { kind: 'textbook', ref: 'Sample Problem 3.6', page: 95 },
    difficulty: 2,
    statement: md`A steel tube 6 ft long has a trapezoidal median line: parallel sides 6 in and 4 in, height 5 in (so the sloping sides are $\sqrt{1^2+5^2}$ in each). The wall is 3/8 in thick. (1) Find the torsional stiffness $k=T/\theta$. (2) If the tube is twisted through 0.5°, find the shear stress in the wall. $G=12\times10^6$ psi.

![A thin-walled tube under torque: the shear flow q runs round the median line (Pytel Fig. 3.7).](diagram:thin-tube)`,
    given: ['A₀ = ½(6 + 4)(5) = 25 in²', 'S = 6 + 4 + 2√26 = 20.20 in', 't = 0.375 in, L = 72 in, G = 12 × 10⁶ psi'],
    find: ['k = T/θ', 'τ at θ = 0.5°'],
    approach: md`Constant wall thickness: $\theta=TLS/(4GA_0^2t)$ gives $k$; then $q=T/2A_0$ and $\tau=q/t$.`,
    steps: [
      { label: 'Stiffness', work: md`$k=\dfrac{4GA_0^2t}{LS}=\dfrac{4(12\times10^6)(25)^2(0.375)}{72(20.20)}=7.735\times10^6$ lb·in/rad $=135.0\times10^3$ lb·in/deg.` },
      { label: 'Torque for 0.5°', work: md`$T=k\theta=135.0\times10^3(0.5)=67.5\times10^3$ lb·in.` },
      {
        label: 'Shear stress',
        work: md`$q=\dfrac{T}{2A_0}=\dfrac{67.5\times10^3}{50}=1350$ lb/in; $\tau=\dfrac{q}{t}=\dfrac{1350}{0.375}=3600$ psi.

![The median line encloses A₀; the shear flow is the same all round (Pytel Fig. 3.8).](diagram:thin-tube-median)`,
      },
    ],
    answer: md`$k=7.735\times10^6$ lb·in/rad ($135.0\times10^3$ lb·in per degree); $\tau=3600$ psi.`,
    concept: 'For a closed thin-walled tube use the area enclosed by the median line, A₀, in both τ = T/2A₀t and θ.',
    checkNote: 'Matches Pytel (7.735 × 10⁶ lb·in/rad, 3600 psi); recomputed.',
  },
  {
    id: 'ex-u4-ellipse',
    topicId: 'u4-noncircular',
    title: 'Solid elliptical shaft against a circular one of the same area',
    source: { kind: 'generated' },
    difficulty: 2,
    statement: md`A solid steel shaft has an elliptical section with semi-axes $a=40$ mm and $b=20$ mm and carries $T=1$ kN·m over $L=1$ m. $G=80$ GPa. Find the maximum shear stress, where it acts, and the angle of twist. Compare the stress with a circular shaft of the same cross-sectional area.

![Elliptical section: τ_max at the ends of the minor axis, τ·b/a at the ends of the major axis (sketch).](diagram:ellipse-torsion)`,
    given: ['a = 40 mm, b = 20 mm', 'T = 1 kN·m, L = 1 m, G = 80 GPa'],
    find: ['τ_max and its location', 'θ', 'comparison with an equal-area circle'],
    approach: md`Use the exact elliptical-section results $\tau_{max}=2T/\pi ab^2$ and $\theta=TL(a^2+b^2)/\pi a^3b^3G$. This is a standard result, not from the course books.`,
    steps: [
      { label: 'Maximum stress', work: md`$\tau_{max}=\dfrac{2(1\times10^6)}{\pi(40)(20)^2}=39.8$ MPa, at the ends of the **minor** axis.` },
      { label: 'Stress at the major axis', work: md`$\tau=\tau_{max}\dfrac{b}{a}=39.8\left(\dfrac{20}{40}\right)=19.9$ MPa at the ends of the major axis.` },
      { label: 'Twist', work: md`$\theta=\dfrac{(10^6)(1000)(40^2+20^2)}{\pi(40)^3(20)^3(80\,000)}=\dfrac{2\times10^{12}}{1.287\times10^{14}}=0.01554$ rad $=0.89°$.` },
      {
        label: 'Equal-area circle',
        work: md`$\pi r^2=\pi ab$, so $r=\sqrt{ab}=28.28$ mm. $\tau=\dfrac{2T}{\pi r^3}=\dfrac{2(10^6)}{\pi(22\,627)}=28.1$ MPa.

The ellipse’s peak stress is $39.8/28.1=1.41$ times larger, and it twists more: the elongated shape is a poorer torsion member than the circle of the same material.

![Elliptical section with the stresses of this example (sketch).](diagram:ellipse-torsion)`,
      },
    ],
    answer: md`$\tau_{max}=39.8$ MPa at the ends of the minor axis ($19.9$ MPa at the ends of the major axis); $\theta=0.0155$ rad $=0.89°$. An equal-area circular shaft has $\tau=28.1$ MPa, so the ellipse is 41 % more highly stressed.`,
    concept: 'For an ellipse the peak shear stress is on the minor axis, and the section warps; for the same area a circle is the best torsion section.',
    checkNote: 'Computed by hand; the formulas reduce to the circular-shaft ones for a = b.',
  },
]

export const questions: Question[] = [
  {
    id: 'q-u4-mcq1',
    topicId: 'u4-circular-shafts',
    type: 'mcq',
    difficulty: 1,
    prompt: 'The torsion equation for a circular shaft is',
    options: ['T/I = σ/y = E/R', 'T/J = τ/r = Gθ/L', 'T/J = τ/r = Eθ/L', 'T/Z = τ/r = Gθ/L'],
    answer: 1,
    solution: md`From compatibility $\tau=G\rho\,d\theta/dx$ and equilibrium $T=G(d\theta/dx)J$. ($M/I=\sigma/y=E/R$ is the bending equation.)`,
    source: { kind: 'textbook', ref: 'Eqs. 3.3–3.5', page: 78 },
  },
  {
    id: 'q-u4-mcq2',
    topicId: 'u4-circular-shafts',
    type: 'mcq',
    difficulty: 1,
    prompt: 'In a solid circular shaft under torsion, the shear stress at the axis is',
    options: ['maximum', 'zero', 'equal to the average shear stress', 'half the maximum'],
    answer: 1,
    solution: md`$\tau=T\rho/J$ is linear in $\rho$, so it is zero at $\rho=0$ and largest at the surface.`,
    source: { kind: 'textbook', ref: '§3.2b, Fig. 3.3', page: 77 },
  },
  {
    id: 'q-u4-mcq3',
    topicId: 'u4-noncircular',
    type: 'mcq',
    difficulty: 2,
    prompt: 'In a bar of rectangular cross-section under torsion, the maximum shear stress occurs',
    options: ['at the corners', 'at the centre', 'at the middle of the longer sides', 'at the middle of the shorter sides'],
    answer: 2,
    solution: md`The corners are stress-free (two free faces). The largest stress is at the middle of the wider face (Pytel §3.4, element B of Fig. 3.11).`,
    source: { kind: 'textbook', ref: '§3.4', page: 99 },
  },
  {
    id: 'q-u4-deriv',
    topicId: 'u4-circular-shafts',
    type: 'derivation',
    difficulty: 2,
    prompt: 'State the assumptions made in the theory of pure torsion and derive T/J = τ/r = Gθ/L.',
    source: { kind: 'textbook', ref: '§3.2', page: 76 },
    solution: md`**Assumptions:** plane sections remain plane and perpendicular to the axis; radii remain straight (no distortion of the section); no change in length; homogeneous, isotropic, linear-elastic material; uniform circular section and constant torque along the length.

**Strain:** in a slice $dx$ the two faces rotate by $d\theta$. A generator at radius $\rho$ shifts by $\rho\,d\theta=\gamma\,dx$, so $\gamma=\rho\,d\theta/dx$ and, by Hooke’s law, $\tau=G\rho\,d\theta/dx$. Over a length $L$ with constant $T$: $\tau/\rho=G\theta/L$.

**Equilibrium:** $T=\int\rho\,\tau\,dA=G\frac{\theta}{L}\int\rho^2dA=G\frac{\theta}{L}J$, so $T/J=G\theta/L$.

Together: $\dfrac{T}{J}=\dfrac{\tau}{\rho}=\dfrac{G\theta}{L}$.

![A core of radius ρ: the line CD becomes CD′; the helix angle is the shear strain γ (Pytel Fig. 3.2).](diagram:torsion-strain)

![Linear distribution of τ along a radius (Pytel Fig. 3.3).](diagram:torsion-stress-dist)`,
  },
  {
    id: 'q-u4-power',
    topicId: 'u4-circular-shafts',
    type: 'numerical',
    difficulty: 2,
    prompt: 'A solid shaft transmits 100 kW at 160 rev/min. The maximum torque is 20% more than the mean. Find the diameter if the shear stress must not exceed 70 MPa.',
    source: { kind: 'generated' },
    solution: md`Mean torque: $T=\dfrac{60P}{2\pi N}=\dfrac{60(100\times10^3)}{2\pi(160)}=5968$ N·m. Maximum: $T_{max}=1.2(5968)=7162$ N·m.

$$70\times10^6=\frac{16(7162)}{\pi d^3}\ \Rightarrow\ d=80.5\ \text{mm}$$
Use, say, $d=81$ mm.

![Shear stress on the 80.5 mm section under 7162 N·m: 70 MPa at the surface, zero at the axis (computed).](diagram:sec-torsion-power)`,
  },
  {
    id: 'q-u4-hollow',
    topicId: 'u4-circular-shafts',
    type: 'numerical',
    difficulty: 2,
    prompt: 'A hollow shaft has an inside diameter 0.6 times its outside diameter. Compare the torque it can carry with that of a solid shaft of the same material, weight and length, at the same maximum shear stress.',
    source: { kind: 'textbook', ref: '§21.8 Replacing a shaft', page: 466, book: 'khurmi' },
    solution: md`Same weight ⇒ same area: $\frac{\pi}{4}d^2=\frac{\pi}{4}D^2(1-0.6^2)\Rightarrow D=1.25\,d$.

At the same $\tau$: $T\propto J/r$.
$$\frac{T_h}{T_s}=\frac{\frac{\pi}{16}D^3(1-0.6^4)}{\frac{\pi}{16}d^3}=1.25^3(1-0.1296)=1.70$$
The hollow shaft carries **70% more** torque.

![Hollow section 125/75 mm (same area as a 100 mm solid shaft) under 10 kN·m: no material near the axis, where τ would be small (computed).](diagram:sec-torsion-hollow)`,
  },
  {
    id: 'q-u4-energy',
    topicId: 'u4-circular-shafts',
    type: 'numerical',
    difficulty: 1,
    prompt: 'A solid shaft 50 mm in diameter and 1 m long is twisted until the maximum shear stress is 80 MPa. Find the strain energy stored. G = 80 GPa.',
    source: { kind: 'textbook', ref: '§21.11 Strain energy due to torsion', page: 474, book: 'khurmi' },
    solution: md`For a solid shaft $U=\dfrac{\tau_{max}^2}{4G}V$, with $V=\frac{\pi}{4}(0.05)^2(1)=1.963\times10^{-3}$ m³:
$$U=\frac{(80\times10^6)^2}{4(80\times10^9)}(1.963\times10^{-3})=39.3\ \text{J}$$
Check via $T$: $T=\tau\pi d^3/16=1963$ N·m, $\theta=TL/GJ=0.0400$ rad, $U=\tfrac12T\theta=39.3$ J ✓.

![Section of the 50 mm shaft at τ_max = 80 MPa: the stress, and so the energy density τ²/2G, grows from the axis outward (computed).](diagram:sec-torsion-energy)`,
  },
  {
    id: 'q-u4-comb',
    topicId: 'u4-combined',
    type: 'numerical',
    difficulty: 2,
    prompt: 'A shaft of 80 mm diameter carries a bending moment of 4 kN·m and a torque of 6 kN·m at a section. Find the principal stresses, the maximum shear stress, and the equivalent bending moment and torque.',
    source: { kind: 'generated' },
    solution: md`$\dfrac{16}{\pi d^3}=\dfrac{16}{\pi(0.08)^3}=9947$ m⁻³ and $\sqrt{M^2+T^2}=\sqrt{4^2+6^2}=7.211$ kN·m.

- $\sigma_1=9947(4+7.211)\times10^3=111.5$ MPa
- $\sigma_2=9947(4-7.211)\times10^3=-31.9$ MPa
- $\tau_{max}=9947(7.211)\times10^3=71.7$ MPa
- $M_e=\tfrac12(4+7.211)=5.61$ kN·m, $T_e=7.21$ kN·m

![The shaft as a simply supported beam whose load gives M = 4 kN·m at midspan, with T = 6 kN·m carried along it; σ and τ are largest at the top and bottom fibres of that section (computed).](diagram:beam-q-comb)`,
  },
  {
    id: 'q-u4-rect',
    topicId: 'u4-noncircular',
    type: 'numerical',
    difficulty: 2,
    prompt: 'A steel bar of rectangular section 60 mm × 30 mm, 1 m long, carries a torque of 500 N·m. Find the maximum shear stress and the angle of twist. G = 80 GPa.',
    source: { kind: 'generated' },
    solution: md`$a/b=60/30=2$, so $C_1=0.246$ and $C_2=0.229$ (Pytel Table 3.1).

$$\tau_{max}=\frac{T}{C_1ab^2}=\frac{500}{0.246(0.06)(0.03)^2}=37.6\ \text{MPa}$$
$$\theta=\frac{TL}{C_2ab^3G}=\frac{500(1)}{0.229(0.06)(0.03)^3(80\times10^9)}=0.0168\ \text{rad}=0.97°$$
The maximum stress is at the middle of the 60 mm sides.

![Rectangular bar in torsion: τ largest at the middle of the long sides, zero at the corners (sketch).](diagram:rect-torsion)`,
  },
  {
    id: 'q-u4-tube',
    topicId: 'u4-noncircular',
    type: 'numerical',
    difficulty: 2,
    prompt: 'A thin-walled rectangular box tube has a median line 100 mm × 50 mm and a wall 4 mm thick. It is 1 m long and carries 2 kN·m. Find the shear stress and the angle of twist. G = 80 GPa.',
    source: { kind: 'generated' },
    solution: md`$A_0=100(50)=5000$ mm², $S=2(100+50)=300$ mm.

$$q=\frac{T}{2A_0}=\frac{2\times10^6}{2(5000)}=200\ \text{N/mm},\qquad \tau=\frac{q}{t}=\frac{200}{4}=50\ \text{MPa}$$
$$\theta=\frac{TLS}{4GA_0^2t}=\frac{2\times10^6(1000)(300)}{4(80\times10^3)(5000)^2(4)}=0.0188\ \text{rad}=1.07°$$

![Median line enclosing A₀ and the constant shear flow q round the wall (Pytel Fig. 3.8).](diagram:thin-tube-median)`,
  },
  {
    id: 'q-u4-ellipse-tube',
    topicId: 'u4-noncircular',
    type: 'numerical',
    difficulty: 1,
    prompt: 'A thin-walled tube has an elliptical median line with semi-axes 60 mm and 40 mm and a constant wall thickness of 3 mm. Find the shear stress when it carries a torque of 2 kN·m.',
    source: { kind: 'textbook', ref: '§3.3 (cf. Problem 3.40)', page: 91 },
    solution: md`A closed thin tube: Bredt–Batho. The area enclosed by the median line is $A_0=\pi a_mb_m=\pi(60)(40)=7540$ mm².
$$\tau=\frac{T}{2A_0t}=\frac{2\times10^6}{2(7540)(3)}=44.2\ \text{MPa}$$
The stress is the same all round, because the thickness is constant.

![Median line, the area A₀ it encloses and the triangle r ds = 2 dA₀ (Pytel Fig. 3.8).](diagram:thin-tube-median)`,
  },
  {
    id: 'q-u4-ellipse-solid',
    topicId: 'u4-noncircular',
    type: 'short',
    difficulty: 2,
    prompt: 'State the maximum shear stress and the angle of twist of a solid elliptical shaft (semi-axes a ≥ b) under a torque T, and say where the maximum stress acts.',
    source: { kind: 'generated' },
    solution: md`$$\tau_{max}=\frac{2T}{\pi ab^2},\qquad \theta=\frac{TL(a^2+b^2)}{\pi a^3b^3G}$$
$\tau_{max}$ is at the ends of the **minor** axis; at the ends of the major axis the stress is $\tau_{max}b/a$. For $a=b$ both reduce to the circular-shaft results. (Standard Saint-Venant solution; the derivation is in the Derivations tab.)

![Elliptical shaft: shear stress largest at the ends of the minor axis (sketch).](diagram:ellipse-torsion)`,
  },
]

export const formulas: Formula[] = [
  {
    id: 'f-u4-torsion',
    topicId: 'u4-circular-shafts',
    name: 'Torsion equation',
    latex: '\\dfrac{T}{J}=\\dfrac{\\tau}{r}=\\dfrac{G\\theta}{L}',
    vars: [
      { sym: 'T', meaning: 'torque', unit: 'N·m' },
      { sym: 'J', meaning: 'polar moment of inertia', unit: 'm⁴' },
      { sym: '\\tau', meaning: 'shear stress at radius r', unit: 'Pa' },
      { sym: '\\theta', meaning: 'angle of twist over length L', unit: 'rad' },
    ],
    conditions: 'Circular (solid or hollow) shaft, linear-elastic, constant T over L.',
    meaning: 'τ is linear in the radius; θ = TL/GJ.',
    important: true,
    ref: { chapter: 3, section: 'Eqs. 3.3–3.5', pages: '77–79' },
  },
  {
    id: 'f-u4-solid-hollow',
    topicId: 'u4-circular-shafts',
    name: 'Polar moment and maximum shear stress',
    latex: 'J=\\dfrac{\\pi d^4}{32},\\ \\tau_{max}=\\dfrac{16T}{\\pi d^3};\\qquad J=\\dfrac{\\pi(D^4-d^4)}{32},\\ \\tau_{max}=\\dfrac{16TD}{\\pi(D^4-d^4)}',
    vars: [
      { sym: 'd', meaning: 'diameter (inner, for a hollow shaft)', unit: 'm' },
      { sym: 'D', meaning: 'outer diameter of a hollow shaft', unit: 'm' },
    ],
    conditions: 'Solid (left) and hollow (right) circular shafts.',
    meaning: 'Torsion formulas (Pytel Eqs. 3.5c, 3.5d).',
    important: true,
    related: ['f-u4-torsion'],
    ref: { chapter: 3, section: 'Eqs. 3.5c–d, Fig. 3.6', pages: '79' },
  },
  {
    id: 'f-u4-power',
    topicId: 'u4-circular-shafts',
    name: 'Power transmitted',
    latex: 'P=T\\omega=\\dfrac{2\\pi NT}{60}=2\\pi fT',
    vars: [
      { sym: 'P', meaning: 'power', unit: 'W' },
      { sym: 'N', meaning: 'speed', unit: 'rev/min' },
      { sym: 'f', meaning: 'frequency', unit: 'Hz' },
    ],
    conditions: 'T in N·m gives P in W.',
    meaning: 'Find T from the power, then size the shaft.',
    important: true,
    ref: { chapter: 3, section: 'Eq. 3.6', pages: '79–80' },
  },
  {
    id: 'f-u4-energy',
    topicId: 'u4-circular-shafts',
    name: 'Strain energy in torsion',
    latex: 'U=\\dfrac{T^2L}{2GJ},\\qquad U_{solid}=\\dfrac{\\tau_{max}^2}{4G}V,\\qquad U_{hollow}=\\dfrac{\\tau_{max}^2}{4G}\\,\\dfrac{D^2+d^2}{D^2}\\,V',
    vars: [{ sym: 'V', meaning: 'volume of the shaft', unit: 'm³' }],
    conditions: 'Gradually applied torque, linear-elastic.',
    meaning: 'Energy stored by twisting.',
    ref: { chapter: 12, section: 'Eq. 12.5', pages: '427' },
  },
  {
    id: 'f-u4-combined',
    topicId: 'u4-combined',
    name: 'Combined bending and torsion',
    latex: '\\sigma_{1,2}=\\dfrac{16}{\\pi d^3}\\left(M\\pm\\sqrt{M^2+T^2}\\right),\\ \\tau_{max}=\\dfrac{16}{\\pi d^3}\\sqrt{M^2+T^2};\\ M_e=\\tfrac12\\left(M+\\sqrt{M^2+T^2}\\right),\\ T_e=\\sqrt{M^2+T^2}',
    vars: [
      { sym: 'M', meaning: 'bending moment at the section', unit: 'N·m' },
      { sym: 'T', meaning: 'torque at the section', unit: 'N·m' },
    ],
    conditions: 'Solid circular shaft; direct shear neglected.',
    meaning: 'Principal stresses at the extreme fibre and the equivalent moment and torque used for design.',
    important: true,
    ref: { chapter: 8, section: '§8.8', pages: '319–325' },
  },
  {
    id: 'f-u4-thin-tube',
    topicId: 'u4-noncircular',
    name: 'Thin-walled closed tube (Bredt–Batho)',
    latex: 'q=\\tau t=\\dfrac{T}{2A_0},\\qquad \\theta=\\dfrac{TL}{4GA_0^2}\\oint\\dfrac{ds}{t}',
    vars: [
      { sym: 'A_0', meaning: 'area enclosed by the median line', unit: 'm²' },
      { sym: 'q', meaning: 'shear flow', unit: 'N/m' },
    ],
    conditions: 'Thin closed wall; constant t gives θ = TLS/(4GA₀²t).',
    meaning: 'Shear flow is constant round the tube; τ is largest where t is smallest.',
    important: true,
    ref: { chapter: 3, section: 'Eqs. 3.8–3.9', pages: '93–94' },
  },
  {
    id: 'f-u4-rect',
    topicId: 'u4-noncircular',
    name: 'Solid rectangular bar in torsion',
    latex: '\\tau_{max}=\\dfrac{T}{C_1ab^2},\\qquad \\theta=\\dfrac{TL}{C_2ab^3G}\\quad(a\\ge b)',
    vars: [
      { sym: 'a, b', meaning: 'long and short sides', unit: 'm' },
      { sym: 'C_1, C_2', meaning: 'coefficients from a/b (Table 3.1)', unit: '' },
    ],
    conditions: 'Rectangular section; a/b = 1 → C₁ = 0.208, C₂ = 0.141; a/b → ∞ → 1/3.',
    meaning: 'τ_max at the middle of the long sides.',
    ref: { chapter: 3, section: 'Eqs. 3.10, Table 3.1', pages: '100' },
  },
  {
    id: 'f-u4-ellipse',
    topicId: 'u4-noncircular',
    name: 'Solid elliptical shaft in torsion',
    latex: '\\tau_{max}=\\dfrac{2T}{\\pi ab^2},\\qquad \\theta=\\dfrac{TL\\,(a^2+b^2)}{\\pi a^3b^3G}\\quad(a\\ge b)',
    vars: [
      { sym: 'a, b', meaning: 'semi-axes of the ellipse', unit: 'm' },
    ],
    conditions: 'Solid elliptical section, linear-elastic. τ_max at the ends of the minor axis; a = b gives the circular shaft. Not in the course books (standard Saint-Venant result).',
    meaning: 'Exact elasticity solution for an elliptical bar.',
    important: true,
    ref: { chapter: 3, section: 'cf. §3.4', pages: '99–102' },
  },
]
