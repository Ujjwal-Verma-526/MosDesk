import type { Formula, Question, Topic, WorkedExample } from '../types'

const md = String.raw

/* =============================================================================
 * UNIT 2 · Compound stresses and strains
 * Sources: Pytel §1.3 (Saint Venant, inclined planes), §2.4 (generalized Hooke), §8.4–8.7
 * (stress at a point, transformation, Mohr's circle, absolute max shear), §8.9–8.11 (strain
 * transformation, rosettes, E–G–ν), §12.4 (failure theories); Khurmi Ch. 7 (bulk modulus)
 * and Ch. 31 (five theories of failure). Stress tensor and invariants are not in these books
 * beyond Pytel Fig. 8.9 and Eq. 8.6, so they are written as supplementary.
 * Paper links: Nov 2018 Q4(a) = Pytel SP 8.4; Nov 2018 Q5(b) is SP 12.7 in SI; Nov 2018 Q6(b)
 * strain tensor; Nov 2019 Q3(a); Nov 2022 Q4(a) weld; Nov 2024 Q3(a), Q3(b), Q4(a).
 * ========================================================================== */

export const topics: Topic[] = [
  {
    id: 'u2-stress-at-point',
    unitId: 'u2',
    title: 'State of stress at a point; stress tensor and invariants; Saint Venant’s principle',
    summary:
      'Stress components on a cube, sign convention and subscripts, complementary shear, the stress tensor and its invariants, stresses on an inclined plane of an axially loaded bar, and Saint Venant’s principle.',
    syllabusPhrases: ['State of stress at a point', 'stress tensor', 'stress invariants', 'Saint Venant’s principle'],
    coverage: 'partial',
    coverageNote: 'Pytel defines the state of stress and shows the triaxial element (Fig. 8.9) and the first invariant (Eq. 8.6); the full stress tensor and the invariants I₂, I₃ are supplementary.',
    highlighted: true,
    refs: [
      { chapter: 8, section: '§8.4', pages: '293–295' },
      { chapter: 1, section: '§1.3b–c', pages: '5–7' },
    ],
    sections: [
      {
        id: 'state',
        title: 'State of stress at a point (§8.4)',
        body: md`> [!DEF] State of stress
> The state of stress at a point is defined by the stress components acting on the faces of a differential volume element that encloses the point. Knowing it, the stresses on **any** plane through the point can be found.

**Sign convention.** A face is positive if its outward normal points along a positive axis. *Positive stresses act in positive coordinate directions on positive faces* (and opposite on negative faces). So tension is positive.

**Subscripts.** $\sigma_x$ acts on the $x$-face. $\tau_{xy}$ acts on the $x$-face in the $y$-direction. Moment equilibrium of the element gives **complementary shear**: $\tau_{xy}=\tau_{yx}$, $\tau_{yz}=\tau_{zy}$, $\tau_{zx}=\tau_{xz}$.

![Plane (biaxial) stress: components on the positive and negative x- and y-faces (Pytel Fig. 8.8).](diagram:stress-element-2d)

![Triaxial state of stress: a normal stress and two shear stresses on each face (Pytel Fig. 8.9).](diagram:stress-3d)`,
      },
      {
        id: 'tensor',
        title: 'Stress tensor and invariants',
        supplementary: true,
        body: md`> [!SUPP] Not developed in the prescribed books
> Pytel stops at the element of Fig. 8.9 and the plane-stress invariant σx′ + σy′ = σx + σy (Eq. 8.6). The tensor form below is the standard way to collect those same nine components, and it is what the Nov 2018 paper (Q6 b) writes.

The nine components form the symmetric **stress tensor**
$$[\sigma]=\begin{bmatrix}\sigma_x&\tau_{xy}&\tau_{xz}\\ \tau_{yx}&\sigma_y&\tau_{yz}\\ \tau_{zx}&\tau_{zy}&\sigma_z\end{bmatrix},\qquad \tau_{ij}=\tau_{ji}$$
so only six are independent. Row $i$ holds the stresses on the $i$-face.

The principal stresses are the eigenvalues: $\det([\sigma]-\sigma I)=0$, i.e.
$$\sigma^3-I_1\sigma^2+I_2\sigma-I_3=0$$
The coefficients do not depend on the choice of axes, so they are the **stress invariants**:
$$I_1=\sigma_x+\sigma_y+\sigma_z$$
$$I_2=\sigma_x\sigma_y+\sigma_y\sigma_z+\sigma_z\sigma_x-\tau_{xy}^2-\tau_{yz}^2-\tau_{zx}^2$$
$$I_3=\det[\sigma]$$
In principal axes: $I_1=\sigma_1+\sigma_2+\sigma_3$, $I_2=\sigma_1\sigma_2+\sigma_2\sigma_3+\sigma_3\sigma_1$, $I_3=\sigma_1\sigma_2\sigma_3$. For plane stress, $I_1$ reduces to Pytel’s Eq. 8.6.`,
      },
      {
        id: 'inclined',
        title: 'Stresses on an inclined plane of a bar (§1.3c)',
        body: md`For a bar under axial load $P$, a plane inclined at $\theta$ to the cross-section has area $A/\cos\theta$, so
$$\sigma=\frac{P}{A}\cos^2\theta,\qquad \tau=\frac{P}{2A}\sin2\theta$$
The largest normal stress $P/A$ acts on the cross-section. The largest shear stress $P/2A$ acts on planes at $45°$. An axial load therefore causes shear too, which is why ductile bars yield along $45°$ slip lines.

![Stresses on an inclined section of an axially loaded bar (Pytel Fig. 1.9).](diagram:inclined-plane)`,
      },
      {
        id: 'saint-venant',
        title: 'Saint Venant’s principle (§1.3b)',
        body: md`> [!DEF] Saint Venant’s principle
> The difference between the effects of two different but statically equivalent loads becomes very small at sufficiently large distances from the load.

In a strip of width $b$ under a concentrated end load, the stress is very uneven near the load. At $2.5b$ from the end, the maximum differs from $P/A$ by only 0.2%. The same holds near a groove or a hole: the disturbance stays local.

This is what justifies replacing loads and reactions by their resultants, and using $P/A$, $My/I$ and $Tr/J$ away from the points of loading.

![A concentrated load on a strip: the stress becomes uniform within a short distance (Pytel Fig. 1.7).](diagram:strip-stress)

![A groove disturbs the stress only in its vicinity (Pytel Fig. 1.8).](diagram:grooved-bar)`,
      },
    ],
    keyPoints: [
      'State of stress = stresses on the faces of an element enclosing the point.',
      'Positive stress: positive direction on a positive face. τxy acts on the x-face in the y-direction; τxy = τyx.',
      'Stress tensor: 3 × 3 symmetric, six independent components.',
      'Invariants: I₁ = σx + σy + σz, I₂ = σxσy + σyσz + σzσx − τxy² − τyz² − τzx², I₃ = det[σ].',
      'Principal stresses are the roots of σ³ − I₁σ² + I₂σ − I₃ = 0.',
      'Axial bar: σ = (P/A)cos²θ, τ = (P/2A)sin 2θ; τmax = P/2A at 45°.',
      'Saint Venant: statically equivalent loads give nearly the same stresses away from the load.',
    ],
    misconceptions: [
      'The stresses at a point are not one number: they depend on the plane chosen.',
      'Saint Venant’s principle does not say local stresses are unimportant; it says they decay with distance.',
    ],
    flashcards: [
      { id: 'fc-u2-sp1', front: 'Define the state of stress at a point.', back: 'The stress components acting on the faces of a differential element enclosing the point.' },
      { id: 'fc-u2-sp2', front: 'State Saint Venant’s principle.', back: 'The difference between the effects of two statically equivalent loads becomes very small at sufficiently large distances from the load.' },
      { id: 'fc-u2-sp3', front: 'The three stress invariants?', back: 'I₁ = σx+σy+σz; I₂ = σxσy+σyσz+σzσx−τxy²−τyz²−τzx²; I₃ = det[σ].' },
      { id: 'fc-u2-sp4', front: 'Maximum shear stress in an axially loaded bar?', back: 'P/2A, on planes at 45° to the cross-section.' },
    ],
    diagrams: ['stress-element-2d', 'stress-3d', 'inclined-plane', 'strip-stress', 'grooved-bar', 'mohr-q6b', 'el-weld'],
  },
  {
    id: 'u2-plane-stress',
    unitId: 'u2',
    title: 'Plane stress: principal stresses, principal planes and Mohr’s circle',
    summary:
      'Transformation equations, principal stresses and planes, maximum in-plane shear stress, Mohr’s circle (construction, sign rule, use), and the absolute maximum shear stress.',
    syllabusPhrases: ['principal stresses and principal planes', 'plane stress', 'Mohr’s circle'],
    coverage: 'full',
    highlighted: true,
    refs: [
      { chapter: 8, section: '§8.5', pages: '295–303' },
      { chapter: 8, section: '§8.6', pages: '305–311' },
      { chapter: 8, section: '§8.7', pages: '314–317' },
      { book: 'khurmi', chapter: 8, pages: '113–152' },
    ],
    sections: [
      {
        id: 'transformation',
        title: 'Transformation equations (§8.5a)',
        body: md`Cut the element along a plane whose normal $x'$ makes angle $\theta$ (counterclockwise) with $x$. Equilibrium of the wedge gives

$$\sigma_{x'}=\frac{\sigma_x+\sigma_y}{2}+\frac{\sigma_x-\sigma_y}{2}\cos2\theta+\tau_{xy}\sin2\theta$$
$$\sigma_{y'}=\frac{\sigma_x+\sigma_y}{2}-\frac{\sigma_x-\sigma_y}{2}\cos2\theta-\tau_{xy}\sin2\theta$$
$$\tau_{x'y'}=-\frac{\sigma_x-\sigma_y}{2}\sin2\theta+\tau_{xy}\cos2\theta$$

Adding the first two: $\sigma_{x'}+\sigma_{y'}=\sigma_x+\sigma_y$ (an invariant).

![(a) The original element; (b) the same state on rotated axes; (c)–(d) the wedge and its free-body diagram used to derive the equations (Pytel Fig. 8.10).](diagram:stress-transform)`,
      },
      {
        id: 'principal',
        title: 'Principal stresses and maximum in-plane shear (§8.5b–c)',
        body: md`Setting $d\sigma_{x'}/d\theta=0$:
$$\tan2\theta_p=\frac{2\tau_{xy}}{\sigma_x-\sigma_y}$$
Two roots, $90°$ apart. These are the **principal planes**, and they carry **no shear stress**. With
$$R=\sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}$$
the **principal stresses** are
$$\sigma_{1,2}=\frac{\sigma_x+\sigma_y}{2}\pm R$$
Substitute one root into $\sigma_{x'}$ to see which principal stress it gives.

The **maximum in-plane shear stress** is $\tau_{max}=R=\dfrac{|\sigma_1-\sigma_2|}{2}$. It acts on planes at $45°$ to the principal planes, $\tan2\theta_s=-\dfrac{\sigma_x-\sigma_y}{2\tau_{xy}}$, and those planes carry the normal stress $\bar\sigma=(\sigma_x+\sigma_y)/2$.`,
      },
      {
        id: 'mohr',
        title: 'Mohr’s circle (§8.6)',
        body: md`Eliminating $\theta$ from the transformation equations gives $(\sigma_{x'}-\bar\sigma)^2+\tau_{x'y'}^2=R^2$: a **circle** with centre $(\bar\sigma,0)$ and radius $R$.

**Construction.**
1. Axes: $\sigma$ horizontal, $\tau$ vertical.
2. Plot the $x$-face point $(\sigma_x,\tau_{xy})$ and the $y$-face point $(\sigma_y,\tau_{xy})$, using the **plotting rule**: a shear stress with a **clockwise** moment about the element centre is plotted **up**, a counterclockwise one **down**. Label the points.
3. Join them. That line is a diameter; draw the circle.

![Construction of Mohr’s circle from σx, σy and τxy (Pytel Fig. 8.13).](diagram:mohr-construction)

![The plotting rule: shear with a clockwise moment plotted up, counterclockwise plotted down (Pytel Fig. 8.14).](diagram:mohr-shear-convention)

**Use.**
- A rotation $\theta$ of the element is a rotation $2\theta$ of the diameter, **in the same sense**.
- The points on the $\sigma$-axis are the principal stresses $\sigma_{1,2}=\bar\sigma\pm R$.
- The top and bottom points give $\tau_{max}=R$ and the normal stress $\bar\sigma$ on those planes.

![Using Mohr’s circle: rotating the diameter through 2θ gives the stresses on the x′y′ element; points 1 and 2 are the principal planes, a and b the planes of maximum shear (Pytel Fig. 8.15).](diagram:mohr-use)

![Computed Mohr’s circle for σx = 40, σy = 20, τxy = 16 MPa, with the diameter rotated 100° for an element at 50° (Pytel Sample Problem 8.7).](diagram:mohr-sp87)`,
      },
      {
        id: 'abs-max',
        title: 'Absolute maximum shear stress (§8.7)',
        body: md`In-plane $\tau_{max}$ is not always the largest shear stress at the point. Out-of-plane rotations give two more circles, through the third principal stress (zero in plane stress):
$$\tau_{abs}=\max\left(\frac{|\sigma_1-\sigma_2|}{2},\ \frac{|\sigma_1|}{2},\ \frac{|\sigma_2|}{2}\right)\qquad\text{(plane stress)}$$
$$\tau_{abs}=\max\left(\frac{|\sigma_1-\sigma_2|}{2},\frac{|\sigma_2-\sigma_3|}{2},\frac{|\sigma_3-\sigma_1|}{2}\right)\qquad\text{(general)}$$

- If $\sigma_1$ and $\sigma_2$ have the **same sign**, $\tau_{abs}$ is half the larger of the two.
- If they have **opposite signs**, $\tau_{abs}=\tau_{max}$.

![The three Mohr’s circles of plane stress for σ₁ = 50, σ₂ = 20 ksi: the largest circle, through the origin, gives τ_abs = 25 ksi (computed, Pytel Sample Problem 8.8).](diagram:mohr-sp88)

![Triaxial stress: three principal stresses and their three circles (Pytel Fig. 8.19).](diagram:mohr-triaxial)`,
      },
    ],
    derivations: [
      {
        id: 'd-u2-transform',
        title: 'Stress transformation equations',
        goal: md`Find $\sigma_{x'}$ and $\tau_{x'y'}$ on a plane whose normal is at $\theta$ to $x$, from $\sigma_x$, $\sigma_y$, $\tau_{xy}$.`,
        assumptions: ['Plane stress; the wedge is in equilibrium; the area of the inclined face is dA.'],
        steps: [
          { math: '\\text{areas: } x\\text{-face } dA\\cos\\theta,\\quad y\\text{-face } dA\\sin\\theta', why: 'Geometry of the wedge cut from the element.' },
          {
            math: '\\sigma_{x\'}dA=\\sigma_x dA\\cos^2\\theta+\\sigma_y dA\\sin^2\\theta+2\\tau_{xy}dA\\sin\\theta\\cos\\theta',
            why: 'Sum of forces along the x′ normal.',
          },
          {
            math: '\\tau_{x\'y\'}dA=-(\\sigma_x-\\sigma_y)dA\\sin\\theta\\cos\\theta+\\tau_{xy}dA(\\cos^2\\theta-\\sin^2\\theta)',
            why: 'Sum of forces along the face, in the y′ direction.',
          },
          {
            math: '\\cos^2\\theta=\\tfrac{1+\\cos2\\theta}{2},\\ \\sin^2\\theta=\\tfrac{1-\\cos2\\theta}{2},\\ \\sin\\theta\\cos\\theta=\\tfrac12\\sin2\\theta',
            why: 'Double-angle identities.',
          },
        ],
        result: '\\sigma_{x\'}=\\tfrac{\\sigma_x+\\sigma_y}{2}+\\tfrac{\\sigma_x-\\sigma_y}{2}\\cos2\\theta+\\tau_{xy}\\sin2\\theta,\\quad \\tau_{x\'y\'}=-\\tfrac{\\sigma_x-\\sigma_y}{2}\\sin2\\theta+\\tau_{xy}\\cos2\\theta',
        ref: { chapter: 8, section: '§8.5a', pages: '295–296' },
      },
    ],
    keyPoints: [
      'σx′ = (σx+σy)/2 + (σx−σy)/2·cos2θ + τxy sin2θ; τx′y′ = −(σx−σy)/2·sin2θ + τxy cos2θ.',
      'tan 2θp = 2τxy/(σx − σy); principal planes carry no shear.',
      'σ₁,₂ = (σx+σy)/2 ± R, R = √[((σx−σy)/2)² + τxy²].',
      'τmax (in-plane) = R, on planes at 45° to the principal planes, with σ = (σx+σy)/2 on them.',
      'Mohr: x-point (σx, τxy), y-point (σy, τxy); clockwise shear plotted up; 2θ on the circle = θ on the element, same sense.',
      'τabs = max(|σ₁−σ₂|, |σ₁|, |σ₂|)/2 in plane stress.',
    ],
    misconceptions: [
      'Angles on Mohr’s circle are twice the physical angles.',
      'Check which root of tan 2θp gives σ₁ by substituting it; the formula alone does not say.',
      'τmax = R is only the in-plane maximum; with σ₁, σ₂ of the same sign, τabs = σ₁/2 is larger.',
    ],
    flashcards: [
      { id: 'fc-u2-ps1', front: 'Principal stresses in plane stress?', back: 'σ₁,₂ = (σx+σy)/2 ± √[((σx−σy)/2)² + τxy²].' },
      { id: 'fc-u2-ps2', front: 'Shear stress on a principal plane?', back: 'Zero.' },
      { id: 'fc-u2-ps3', front: 'Angle between principal planes and planes of maximum shear?', back: '45°.' },
      { id: 'fc-u2-ps4', front: 'Centre and radius of Mohr’s circle?', back: 'Centre ((σx+σy)/2, 0); radius R = √[((σx−σy)/2)² + τxy²].' },
      { id: 'fc-u2-ps5', front: 'Mohr’s circle plotting rule for shear (Pytel)?', back: 'Clockwise moment about the element centre: plot up; counterclockwise: plot down.' },
      { id: 'fc-u2-ps6', front: 'Absolute maximum shear when σ₁ = 50, σ₂ = 20 (plane stress)?', back: '25 (= σ₁/2), not 15.' },
    ],
    diagrams: ['stress-transform', 'mohr-construction', 'mohr-shear-convention', 'mohr-use', 'mohr-sp84', 'el-sp84', 'mohr-sp85', 'el-sp85', 'mohr-sp87', 'el-sp87', 'mohr-sp88', 'mohr-triaxial', 'mohr-q2019', 'el-q2019', 'mohr-q2024', 'el-q2024', 'mohr-torsion', 'el-torsion'],
  },
  {
    id: 'u2-strain-hooke',
    unitId: 'u2',
    title: 'Plane strain, strain tensor and generalized Hooke’s law',
    summary:
      'Strain transformation and Mohr’s circle for strain, strain rosettes, the strain tensor, generalized Hooke’s law in three dimensions, and the relations between E, G, K and ν.',
    syllabusPhrases: ['plane strain', 'strain tensor', 'Generalized Hooke’s law'],
    coverage: 'partial',
    coverageNote: 'Pytel covers plane strain, rosettes and Hooke’s law; the strain tensor is supplementary (one paragraph below). Bulk modulus from Khurmi Ch. 7.',
    highlighted: true,
    refs: [
      { chapter: 2, section: '§2.4', pages: '47–49' },
      { chapter: 8, section: '§8.9–8.11', pages: '331–343' },
      { book: 'khurmi', chapter: 7, section: '§7.8–7.9, §7.13', pages: '106–110' },
    ],
    sections: [
      {
        id: 'hooke',
        title: 'Generalized Hooke’s law (§2.4)',
        body: md`Poisson’s ratio $\nu=-\varepsilon_{lateral}/\varepsilon_{axial}$ (0.25–0.33 for metals). Superposing the three normal stresses:
$$\varepsilon_x=\frac{1}{E}\left[\sigma_x-\nu(\sigma_y+\sigma_z)\right],\quad \varepsilon_y=\frac{1}{E}\left[\sigma_y-\nu(\sigma_z+\sigma_x)\right],\quad \varepsilon_z=\frac{1}{E}\left[\sigma_z-\nu(\sigma_x+\sigma_y)\right]$$
$$\gamma_{xy}=\frac{\tau_{xy}}{G},\quad \gamma_{yz}=\frac{\tau_{yz}}{G},\quad \gamma_{zx}=\frac{\tau_{zx}}{G},\qquad G=\frac{E}{2(1+\nu)}$$

For biaxial stress ($\sigma_z=0$), inverting:
$$\sigma_x=\frac{E(\varepsilon_x+\nu\varepsilon_y)}{1-\nu^2},\qquad \sigma_y=\frac{E(\varepsilon_y+\nu\varepsilon_x)}{1-\nu^2}$$
Note that $\varepsilon_z=-\nu(\sigma_x+\sigma_y)/E\neq0$: plane stress is not plane strain.

![Triaxial loading of an element (Pytel Fig. 2.10).](diagram:triaxial-hooke)

![Shear stress distorts the element by the angle γ without changing the side lengths (Pytel Fig. 2.11).](diagram:shear-deform)`,
      },
      {
        id: 'constants',
        title: 'Elastic constants: E, G, K, ν',
        body: md`**Volumetric strain** $\varepsilon_v=\Delta V/V=\varepsilon_x+\varepsilon_y+\varepsilon_z=\dfrac{1-2\nu}{E}(\sigma_x+\sigma_y+\sigma_z)$.

**Bulk modulus** (Khurmi §7.8): under equal stresses $\sigma$ on all faces, $K=\sigma/\varepsilon_v$. Each side has strain $\varepsilon=\dfrac{\sigma}{E}(1-2\nu)$, and $\varepsilon_v=3\varepsilon$, so
$$K=\frac{E}{3(1-2\nu)}$$
**Modulus of rigidity** (Pytel §8.11): pure shear $\tau$ has principal stresses $\pm\tau$ at $45°$. Then $\varepsilon_1=(1+\nu)\tau/E$ from Hooke’s law, and $\varepsilon_1=\gamma/2=\tau/2G$ from strain transformation. So
$$G=\frac{E}{2(1+\nu)}$$
Eliminating $\nu$: $E=\dfrac{9KG}{3K+G}$. Only two of the four constants are independent. $\nu\le0.5$, since $K$ must be positive.`,
      },
      {
        id: 'strain-transform',
        title: 'Plane strain transformation and Mohr’s circle for strain (§8.9)',
        body: md`The strain transformation equations have the same form as the stress equations, with $(\sigma_x,\sigma_y,\tau_{xy})\to(\varepsilon_x,\varepsilon_y,\gamma_{xy}/2)$:
$$\varepsilon_{x'}=\frac{\varepsilon_x+\varepsilon_y}{2}+\frac{\varepsilon_x-\varepsilon_y}{2}\cos2\theta+\frac{\gamma_{xy}}{2}\sin2\theta,\qquad \frac{\gamma_{x'y'}}{2}=-\frac{\varepsilon_x-\varepsilon_y}{2}\sin2\theta+\frac{\gamma_{xy}}{2}\cos2\theta$$
So Mohr’s circle for strain plots $\gamma/2$ (not $\gamma$) on the vertical axis. The principal directions of strain and stress coincide.

The strain circle maps to the stress circle by $R_\sigma=\dfrac{E}{1+\nu}R_\varepsilon$ and $\bar\sigma=\dfrac{E}{1-\nu}\bar\varepsilon$ (Eq. 8.18).

> [!SUPP] Strain tensor
> Collecting the strains as $[\varepsilon]=\begin{bmatrix}\varepsilon_x&\gamma_{xy}/2&\gamma_{xz}/2\\ \gamma_{xy}/2&\varepsilon_y&\gamma_{yz}/2\\ \gamma_{xz}/2&\gamma_{yz}/2&\varepsilon_z\end{bmatrix}$ gives a symmetric tensor that transforms exactly like the stress tensor. That is why the off-diagonal terms are **half** the engineering shear strains, the same γ/2 that Mohr’s circle for strain uses.

![Mohr’s circle for strain: εx = 800, εy = 200, γxy = −600 (×10⁻⁶), and the diameter for axes at 60° (computed, Pytel Sample Problem 8.12).](diagram:mohr-sp812)`,
      },
      {
        id: 'rosette',
        title: 'Strain rosettes (§8.10)',
        body: md`Strain gauges measure only normal strain, so three gauges at known angles give $\varepsilon_x$, $\varepsilon_y$ and $\gamma_{xy}$.

**45° rosette** ($0°$, $45°$, $90°$): $\varepsilon_x=\varepsilon_a$, $\varepsilon_y=\varepsilon_c$, $\gamma_{xy}=2\varepsilon_b-(\varepsilon_a+\varepsilon_c)$.

**60° rosette** ($0°$, $60°$, $120°$): $\varepsilon_x=\varepsilon_a$, $\varepsilon_y=\tfrac13(2\varepsilon_b+2\varepsilon_c-\varepsilon_a)$, $\gamma_{xy}=\tfrac{2}{\sqrt3}(\varepsilon_b-\varepsilon_c)$.

![45° strain rosette (Pytel Fig. 8.24).](diagram:rosette-45)

![60° strain rosette (Pytel Fig. 8.25).](diagram:rosette-60)`,
      },
    ],
    derivations: [
      {
        id: 'd-u2-bulk',
        title: 'Bulk modulus in terms of E and ν (asked Nov 2018 Q7 d, Nov 2024 Q3 a)',
        goal: md`Show that $K=\dfrac{E}{3(1-2\nu)}$.`,
        assumptions: ['Isotropic, linear-elastic material; equal normal stress σ on all faces of a cube of side l.'],
        steps: [
          { math: '\\varepsilon=\\frac{\\sigma}{E}-\\nu\\frac{\\sigma}{E}-\\nu\\frac{\\sigma}{E}=\\frac{\\sigma}{E}(1-2\\nu)', why: 'Each side: its own stress stretches it; the other two contract it by Poisson’s effect.' },
          { math: 'V=l^3\\ \\Rightarrow\\ \\delta V=3l^2\\,\\delta l\\ \\Rightarrow\\ \\varepsilon_v=\\frac{\\delta V}{V}=3\\varepsilon', why: 'Differentiate the volume; small strains.' },
          { math: '\\varepsilon_v=\\frac{3\\sigma}{E}(1-2\\nu)', why: 'Substitute ε.' },
          { math: 'K=\\frac{\\sigma}{\\varepsilon_v}', why: 'Definition of bulk modulus.' },
        ],
        result: 'K=\\dfrac{E}{3(1-2\\nu)}',
        ref: { book: 'khurmi', chapter: 7, section: '§7.9', pages: '106–107' },
      },
      {
        id: 'd-u2-g',
        title: 'G = E / 2(1 + ν)',
        goal: md`Relate the shear modulus to $E$ and $\nu$.`,
        assumptions: ['Pure shear τ on the xy-element.'],
        steps: [
          { math: '\\sigma_1=\\tau,\\ \\sigma_2=-\\tau\\ \\text{ at } 45°', why: 'Mohr’s circle of pure shear is centred at the origin with radius τ.' },
          { math: '\\varepsilon_1=\\frac{1}{E}(\\sigma_1-\\nu\\sigma_2)=\\frac{(1+\\nu)\\tau}{E}', why: 'Hooke’s law along the principal direction.' },
          { math: '\\varepsilon_1=\\varepsilon_{x\'}\\big|_{\\theta=45°}=\\frac{\\gamma_{xy}}{2}=\\frac{\\tau}{2G}', why: 'Strain transformation with εx = εy = 0.' },
        ],
        result: 'G=\\dfrac{E}{2(1+\\nu)}',
        ref: { chapter: 8, section: '§8.11', pages: '342–343' },
      },
    ],
    keyPoints: [
      'εx = [σx − ν(σy + σz)]/E (and cyclic); γ = τ/G.',
      'Biaxial inverse: σx = E(εx + νεy)/(1 − ν²).',
      'εv = εx + εy + εz = (1 − 2ν)(σx + σy + σz)/E.',
      'K = E/3(1 − 2ν); G = E/2(1 + ν); E = 9KG/(3K + G).',
      'Strain transformation = stress transformation with τ → γ/2; Mohr’s circle for strain plots γ/2.',
      '45° rosette: εx = εa, εy = εc, γxy = 2εb − εa − εc.',
    ],
    misconceptions: [
      'Plot γ/2, not γ, on Mohr’s circle for strain.',
      'Plane stress (σz = 0) still has εz ≠ 0.',
      'The strain tensor’s off-diagonal entries are γ/2, not γ.',
    ],
    flashcards: [
      { id: 'fc-u2-hk1', front: 'Generalized Hooke’s law for εx?', back: 'εx = [σx − ν(σy + σz)]/E.' },
      { id: 'fc-u2-hk2', front: 'K in terms of E and ν?', back: 'K = E/[3(1 − 2ν)].' },
      { id: 'fc-u2-hk3', front: 'G in terms of E and ν?', back: 'G = E/[2(1 + ν)].' },
      { id: 'fc-u2-hk4', front: 'What goes on the vertical axis of Mohr’s circle for strain?', back: 'γ/2.' },
      { id: 'fc-u2-hk5', front: '45° rosette: γxy?', back: 'γxy = 2εb − (εa + εc).' },
    ],
    diagrams: ['triaxial-hooke', 'shear-deform', 'mohr-sp812', 'mohr-sp814', 'rosette-45', 'rosette-60', 'mohr-q6b'],
  },
  {
    id: 'u2-failure',
    unitId: 'u2',
    title: 'Theories of failure',
    summary:
      'Maximum principal stress (Rankine), maximum shear stress (Tresca/Guest), maximum principal strain (Saint Venant), total strain energy (Haigh) and shear strain energy (von Mises–Hencky); Mohr’s theory for brittle materials; failure envelopes.',
    syllabusPhrases: ['Theories of failure'],
    coverage: 'full',
    highlighted: true,
    refs: [
      { chapter: 12, section: '§12.4', pages: '444–449' },
      { book: 'khurmi', chapter: 31, pages: '693–704' },
    ],
    sections: [
      {
        id: 'idea',
        title: 'Why failure theories',
        body: md`Material strength comes from a **uniaxial** test, which gives $\sigma_{yp}$ (ductile) or $\sigma_{ult}$ (brittle). A real part is in a **multiaxial** state $\sigma_1\ge\sigma_2\ge\sigma_3$. A failure theory picks one quantity (stress, strain or energy), and predicts failure when that quantity reaches its value at failure in the uniaxial test.

For design, replace $\sigma_{yp}$ by the permissible stress $\sigma_t=\sigma_{yp}/\text{F.O.S.}$ (Khurmi §31.1).`,
      },
      {
        id: 'five',
        title: 'The five theories',
        body: md`| Theory | Failure when | Plane stress ($\sigma_3=0$) | Use |
|---|---|---|---|
| **Maximum principal stress** (Rankine) | $\sigma_1=\sigma_{et}$ or $\lvert\sigma_3\rvert=\sigma_{ec}$ | $\max(\lvert\sigma_1\rvert,\lvert\sigma_2\rvert)=\sigma_{ult}$ | brittle |
| **Maximum shear stress** (Tresca, Guest) | $\sigma_1-\sigma_3=\sigma_{yp}$ | $\max(\lvert\sigma_1\rvert,\lvert\sigma_2\rvert,\lvert\sigma_1-\sigma_2\rvert)=\sigma_{yp}$ | ductile (conservative) |
| **Maximum principal strain** (Saint Venant) | $\sigma_1-\nu(\sigma_2+\sigma_3)=\sigma_{et}$ | $\sigma_1-\nu\sigma_2=\sigma_{et}$ | rarely; brittle |
| **Total strain energy** (Haigh) | $\sigma_1^2+\sigma_2^2+\sigma_3^2-2\nu(\sigma_1\sigma_2+\sigma_2\sigma_3+\sigma_3\sigma_1)=\sigma_{et}^2$ | $\sigma_1^2+\sigma_2^2-2\nu\sigma_1\sigma_2=\sigma_{et}^2$ | ductile |
| **Shear strain (distortion) energy** (von Mises–Hencky) | $\tfrac12[(\sigma_1-\sigma_2)^2+(\sigma_2-\sigma_3)^2+(\sigma_3-\sigma_1)^2]=\sigma_{yp}^2$ | $\sigma_1^2+\sigma_2^2-\sigma_1\sigma_2=\sigma_{yp}^2$ | ductile (best) |

**Distortion energy.** The strain energy density splits into a volume-change part and a shape-change (distortion) part. For plane stress $U_d=\dfrac{1}{6G}(\sigma_1^2+\sigma_2^2-\sigma_1\sigma_2)$. Equating it to its value at yield in tension, $\sigma_{yp}^2/6G$, gives the von Mises criterion (Pytel Eq. 12.17).

![Failure envelopes for plane stress: the Rankine square, Tresca hexagon and von Mises ellipse. The ellipse encloses the hexagon, so Tresca is the more conservative (computed; Pytel Figs. 12.10, 12.12, 12.13).](diagram:failure-envelopes)`,
      },
      {
        id: 'mohr-theory',
        title: 'Mohr’s theory (brittle materials with σ_ult,t ≠ σ_ult,c)',
        body: md`Draw the Mohr’s circles of the uniaxial tension and compression tests at failure, and the two lines tangent to both: the **failure envelope**. A state is safe if its own Mohr’s circle lies entirely inside the envelope. A torsion test circle ($\tau_{ult}$) can be added to refine the envelope.

![Mohr’s failure envelope from the tension and compression circles; (b) refined with the torsion circle (Pytel Fig. 12.11).](diagram:mohr-failure)`,
      },
      {
        id: 'shafts',
        title: 'Shafts under M and T',
        body: md`At the surface $\sigma=32M/\pi d^3$ and $\tau=16T/\pi d^3$, so $\sigma_{1,3}=\frac{16}{\pi d^3}\left(M\pm\sqrt{M^2+T^2}\right)$ and $\sigma_2=0$. Then:

- **Tresca:** $\sigma_1-\sigma_3=\dfrac{32}{\pi d^3}\sqrt{M^2+T^2}=\sigma_t$.
- **von Mises:** $\sigma_1^2+\sigma_3^2-\sigma_1\sigma_3=\left(\dfrac{16}{\pi d^3}\right)^2(4M^2+3T^2)=\sigma_t^2$, i.e. $\dfrac{16}{\pi d^3}\sqrt{4M^2+3T^2}=\sigma_t$.

These are the design equations used in Khurmi Examples 31.4–31.7 and Pytel SP 12.7.`,
      },
    ],
    keyPoints: [
      'Rankine: σ₁ = σet or |σ₃| = σec. For brittle materials.',
      'Tresca: σ₁ − σ₃ = σyp (τabs = σyp/2). Ductile, conservative; hexagon.',
      'Saint Venant: σ₁ − ν(σ₂ + σ₃) = σet.',
      'Haigh: σ₁² + σ₂² + σ₃² − 2ν(σ₁σ₂ + σ₂σ₃ + σ₃σ₁) = σet².',
      'von Mises: ½[(σ₁−σ₂)² + (σ₂−σ₃)² + (σ₃−σ₁)²] = σyp²; plane stress σ₁² + σ₂² − σ₁σ₂ = σyp²; ellipse.',
      'Shafts: Tresca (32/πd³)√(M² + T²); von Mises (16/πd³)√(4M² + 3T²).',
      'In plane stress, take σ₃ = 0 and order the three principal stresses before applying Tresca.',
    ],
    misconceptions: [
      'In Tresca with σ₁ and σ₂ of the same sign, the governing difference is σ₁ − 0, not σ₁ − σ₂.',
      'A normal stress on a face that also carries shear is not a principal stress; find σ₁, σ₂ first.',
      'von Mises is less conservative than Tresca (its ellipse encloses the hexagon).',
    ],
    flashcards: [
      { id: 'fc-u2-f1', front: 'Tresca criterion?', back: 'Yield when σ₁ − σ₃ = σyp (max shear = σyp/2).' },
      { id: 'fc-u2-f2', front: 'von Mises criterion for plane stress?', back: 'σ₁² + σ₂² − σ₁σ₂ = σyp².' },
      { id: 'fc-u2-f3', front: 'Which theory suits brittle materials?', back: 'Maximum principal stress (Rankine), or Mohr’s theory when tension and compression strengths differ.' },
      { id: 'fc-u2-f4', front: 'Maximum principal strain theory (Saint Venant)?', back: 'σ₁ − ν(σ₂ + σ₃) = σet.' },
      { id: 'fc-u2-f5', front: 'Strain energy theory (Haigh)?', back: 'σ₁² + σ₂² + σ₃² − 2ν(σ₁σ₂ + σ₂σ₃ + σ₃σ₁) = σet².' },
      { id: 'fc-u2-f6', front: 'Shaft diameter by von Mises?', back: '(16/πd³)√(4M² + 3T²) = σt.' },
    ],
    diagrams: ['failure-envelopes', 'mohr-failure', 'failure-sp127', 'failure-khurmi314', 'failure-khurmi318'],
  },
]

export const examples: WorkedExample[] = [
  {
    id: 'ex-u2-sp84',
    topicId: 'u2-plane-stress',
    title: 'Stresses on a rotated element (asked in Nov 2018 Q4 a)',
    source: { kind: 'textbook', ref: 'Sample Problem 8.4', page: 301 },
    difficulty: 1,
    statement: md`The state of plane stress at a point is $\sigma_x=30$ MPa, $\sigma_y=60$ MPa, $\tau_{xy}=40$ MPa (all positive). Find the equivalent state of stress on axes $x'y'$ rotated $30°$ counterclockwise, and show it on a sketch. (The Nov 2018 paper also asks for the principal stresses and the maximum shear stress.)

![The original element and the element at 30° with its stresses (computed).](diagram:el-sp84)`,
    given: ['σx = 30 MPa, σy = 60 MPa, τxy = 40 MPa', 'θ = 30° (2θ = 60°)'],
    find: ['σx′, σy′, τx′y′', 'σ₁, σ₂, τmax'],
    approach: md`Substitute $2\theta=60°$ into Eqs. 8.5. For the paper’s extra parts use $R$ and $\bar\sigma$.`,
    steps: [
      { label: 'σx′', work: md`$\sigma_{x'}=\frac{30+60}{2}+\frac{30-60}{2}\cos60°+40\sin60°=45-7.5+34.64=72.1$ MPa.` },
      { label: 'σy′', work: md`$\sigma_{y'}=45+7.5-34.64=17.9$ MPa. Check: $72.1+17.9=90=\sigma_x+\sigma_y$ ✓.` },
      { label: 'τx′y′', work: md`$\tau_{x'y'}=-\frac{30-60}{2}\sin60°+40\cos60°=12.99+20=33.0$ MPa (positive: along $+y'$ on the $+x'$ face).` },
      {
        label: 'Principal stresses (paper part)',
        work: md`$\bar\sigma=45$, $R=\sqrt{15^2+40^2}=42.72$ MPa: $\sigma_1=87.7$ MPa, $\sigma_2=2.28$ MPa, $\tau_{max}=42.7$ MPa. $\tan2\theta_p=\frac{80}{-30}$, giving $\theta_1=55.3°$. Both principal stresses are tensile, so $\tau_{abs}=\sigma_1/2=43.9$ MPa.

![Mohr’s circle with the diameter rotated 60° to x′y′ (computed).](diagram:mohr-sp84)`,
      },
    ],
    answer: md`$\sigma_{x'}=72.1$, $\sigma_{y'}=17.9$, $\tau_{x'y'}=33.0$ MPa. $\sigma_1=87.7$, $\sigma_2=2.28$ MPa at $\theta_1=55.3°$; $\tau_{max}=42.7$ MPa (in-plane), $\tau_{abs}=43.9$ MPa.`,
    concept: 'The transformation equations give the stresses on any plane; the sum of the normal stresses is invariant.',
    checkNote: 'Matches Pytel (72.1, 17.9, 33.0 MPa). Principal values recomputed; the stress-transformation solver is checked against SP 8.4–8.8 in CI.',
  },
  {
    id: 'ex-u2-sp85',
    topicId: 'u2-plane-stress',
    title: 'Principal stresses and principal directions',
    source: { kind: 'textbook', ref: 'Sample Problem 8.5', page: 301 },
    difficulty: 1,
    statement: md`For $\sigma_x=8000$ psi, $\sigma_y=4000$ psi, $\tau_{xy}=3000$ psi, find the principal stresses and directions, and show them on an element.

![The element and the principal element at θ₁ = 28.2° (computed).](diagram:el-sp85)`,
    given: ['σx = 8000, σy = 4000, τxy = 3000 psi'],
    find: ['σ₁, σ₂', 'θ₁, θ₂'],
    approach: md`Eq. 8.9 for $R$, Eq. 8.10 for $\sigma_{1,2}$, Eq. 8.7 for the angles; substitute one angle to identify $\sigma_1$.`,
    steps: [
      { label: 'R', work: md`$R=\sqrt{2000^2+3000^2}=3606$ psi.` },
      { label: 'σ₁, σ₂', work: md`$6000\pm3606$: $\sigma_1=9610$ psi, $\sigma_2=2390$ psi.` },
      { label: 'Angles', work: md`$\tan2\theta=\frac{6000}{4000}=1.5$: $2\theta=56.31°$ or $236.31°$, so $\theta=28.16°$ or $118.16°$.` },
      {
        label: 'Which is σ₁?',
        work: md`$\sigma_{x'}(28.16°)=6000+2000\cos56.31°+3000\sin56.31°=9610$ psi, so $\theta_1=28.2°$ and $\theta_2=118.2°$.

![Mohr’s circle: the x point is rotated 2θ₁ = 56.3° to the σ₁ point (computed).](diagram:mohr-sp85)`,
      },
    ],
    answer: md`$\sigma_1=9610$ psi at $\theta_1=28.2°$; $\sigma_2=2390$ psi at $\theta_2=118.2°$; no shear on these planes.`,
    concept: 'tan 2θp gives two directions 90° apart; substitute to tell σ₁ from σ₂.',
    checkNote: 'Matches Pytel; solver gives 9605.6, 2394.4 psi, 28.15°.',
  },
  {
    id: 'ex-u2-sp87',
    topicId: 'u2-plane-stress',
    title: 'Mohr’s circle: principal stresses, maximum shear and a rotated element',
    source: { kind: 'textbook', ref: 'Sample Problem 8.7', page: 309 },
    difficulty: 2,
    statement: md`For $\sigma_x=40$ MPa, $\sigma_y=20$ MPa, $\tau_{xy}=16$ MPa, use Mohr’s circle to find (1) the principal stresses and planes, (2) the maximum in-plane shear stress, and (3) the stresses on axes rotated $50°$ counterclockwise.

![Mohr’s circle with the x–y diameter and the x′–y′ diameter at 2θ = 100° (computed).](diagram:mohr-sp87)`,
    given: ['σx = 40, σy = 20, τxy = 16 MPa', 'θ = 50° CCW'],
    find: ['σ₁, σ₂, θ₁', 'τmax', 'σx′, σy′, τx′y′'],
    approach: md`Plot $x$ at $(40,16)$ below the axis (τxy on the x-face has a counterclockwise moment), and $y$ at $(20,16)$ above. Then use trigonometry on the circle.`,
    steps: [
      { label: 'Circle', work: md`$\bar\sigma=30$ MPa, $R=\sqrt{10^2+16^2}=18.87$ MPa.` },
      { label: 'Principal', work: md`$\sigma_1=48.9$ MPa, $\sigma_2=11.13$ MPa. $\tan2\theta_1=16/10$, so $2\theta_1=58.0°$ and $\theta_1=29.0°$ counterclockwise.` },
      { label: 'Max shear', work: md`$\tau_{max}=R=18.87$ MPa, at $45°$ from the principal planes, with $\sigma=30$ MPa on them.` },
      {
        label: 'Rotated element',
        work: md`Rotate the diameter $100°$ counterclockwise. $x'$ lies $100°-58°=42°$ past the $\sigma_1$ point:
$\sigma_{x'}=30+18.87\cos42°=44.0$ MPa, $\sigma_{y'}=30-18.87\cos42°=15.98$ MPa, $|\tau_{x'y'}|=18.87\sin42°=12.63$ MPa. The $x'$ point lies above the axis, so the shear on the $x'$-face is clockwise, i.e. $\tau_{x'y'}=-12.63$ MPa in the standard sign convention.

![The element at 50° with its stresses (computed).](diagram:el-sp87)`,
      },
    ],
    answer: md`$\sigma_1=48.9$, $\sigma_2=11.13$ MPa, $\theta_1=29.0°$; $\tau_{max}=18.87$ MPa; $\sigma_{x'}=44.0$, $\sigma_{y'}=15.98$, $\tau_{x'y'}=-12.63$ MPa.`,
    concept: 'Rotating the element by θ rotates the diameter of Mohr’s circle by 2θ in the same sense.',
    checkNote: 'Matches Pytel (48.9, 11.13, 29.0°, 18.87, 44.0, 15.98, 12.63 MPa); Eqs. 8.5 give τx′y′ = −12.63.',
  },
  {
    id: 'ex-u2-q2019',
    topicId: 'u2-plane-stress',
    title: 'Principal stresses and stresses on a 30° plane (Nov 2019 Q3 a)',
    source: { kind: 'generated' },
    difficulty: 1,
    statement: md`A plane element carries $\sigma_{xx}=50$ MPa, $\sigma_{yy}=100$ MPa and $\sigma_{xy}=25$ MPa. Find the principal stresses and the maximum shear stress, and the normal and shear stress on the plane whose normal is at $30°$ to the $x$-axis.

![Mohr’s circle with the x′ point for the plane at 30° (computed).](diagram:mohr-q2019)`,
    given: ['σx = 50, σy = 100, τxy = 25 MPa', 'normal at θ = 30°'],
    find: ['σ₁, σ₂, τmax', 'σn, τ on the 30° plane'],
    approach: md`$R$ and $\bar\sigma$ for the principal values; Eqs. 8.5 with $2\theta=60°$ for the plane.`,
    steps: [
      { label: 'Circle', work: md`$\bar\sigma=75$ MPa, $R=\sqrt{(-25)^2+25^2}=35.36$ MPa.` },
      { label: 'Principal', work: md`$\sigma_1=110.4$ MPa, $\sigma_2=39.6$ MPa. $\tan2\theta_p=\frac{50}{-50}=-1$, so $\theta_1=67.5°$ (check: $\sigma_{x'}(67.5°)=75+17.68+17.68=110.4$ ✓) and $\theta_2=-22.5°$.` },
      { label: 'Max shear', work: md`$\tau_{max}=35.4$ MPa (in-plane). Both principal stresses are tensile, so $\tau_{abs}=\sigma_1/2=55.2$ MPa.` },
      {
        label: 'Plane at 30°',
        work: md`$\sigma_n=75+(-25)\cos60°+25\sin60°=75-12.5+21.65=84.2$ MPa;
$\tau=-(-25)\sin60°+25\cos60°=21.65+12.5=34.2$ MPa.

![The element and the element rotated 30° (computed).](diagram:el-q2019)`,
      },
    ],
    answer: md`$\sigma_1=110.4$ MPa ($\theta_1=67.5°$), $\sigma_2=39.6$ MPa; $\tau_{max}=35.4$ MPa ($\tau_{abs}=55.2$ MPa). On the 30° plane: $\sigma_n=84.2$ MPa, $\tau=34.2$ MPa.`,
    concept: 'Same transformation equations; check the absolute maximum shear when both principal stresses are tensile.',
    checkNote: 'Computed by the stress-transformation solver and by hand.',
  },
  {
    id: 'ex-u2-q6b',
    topicId: 'u2-strain-hooke',
    title: 'Strain tensor from a stress tensor (Nov 2018 Q6 b)',
    source: { kind: 'generated' },
    difficulty: 2,
    statement: md`With $E=210$ GPa and $\nu=0.3$, find the strain tensor for
$$[\sigma]=\begin{bmatrix}100&150&0\\150&200&0\\0&0&300\end{bmatrix}\ \text{MPa}$$

![Mohr’s circle of the xy-part (σx = 100, σy = 200, τxy = 150 MPa); σz = 300 MPa is already principal (computed).](diagram:mohr-q6b)`,
    given: ['σx = 100, σy = 200, σz = 300, τxy = 150, τyz = τzx = 0 MPa', 'E = 210 GPa, ν = 0.3'],
    find: ['[ε]'],
    approach: md`Generalized Hooke’s law for the normal strains, $\gamma=\tau/G$ for the shear, and **half** of each $\gamma$ in the tensor.`,
    steps: [
      { label: 'G', work: md`$G=\dfrac{210}{2(1.3)}=80.77$ GPa.` },
      {
        label: 'Normal strains',
        work: md`$\varepsilon_x=\frac{100-0.3(200+300)}{210\,000}=-238.1\times10^{-6}$
$\varepsilon_y=\frac{200-0.3(300+100)}{210\,000}=381.0\times10^{-6}$
$\varepsilon_z=\frac{300-0.3(100+200)}{210\,000}=1000\times10^{-6}$`,
      },
      { label: 'Shear', work: md`$\gamma_{xy}=\frac{150}{80\,770}=1857\times10^{-6}$, so the tensor entry is $\varepsilon_{xy}=\gamma_{xy}/2=928.6\times10^{-6}$; $\gamma_{yz}=\gamma_{zx}=0$.` },
      {
        label: 'Invariants (check)',
        work: md`$I_1=600$ MPa, $I_2=100(200)+200(300)+300(100)-150^2=87\,500$ MPa², $I_3=300(100\cdot200-150^2)=-750\,000$ MPa³. Principal stresses: $\sigma_z=300$ and $150\pm158.1$, i.e. $308.1$, $300$, $-8.1$ MPa. Their sum is 600 ✓.`,
      },
    ],
    answer: md`$$[\varepsilon]=\begin{bmatrix}-238.1&928.6&0\\928.6&381.0&0\\0&0&1000\end{bmatrix}\times10^{-6}$$`,
    concept: 'Strain tensor: Hooke’s law on the diagonal, γ/2 = τ/2G off the diagonal.',
    checkNote: 'Computed with the hookeStrain solver; invariants recomputed by hand.',
  },
  {
    id: 'ex-u2-sp814',
    topicId: 'u2-strain-hooke',
    title: '45° strain rosette to principal stresses',
    source: { kind: 'textbook', ref: 'Sample Problem 8.14', page: 341 },
    difficulty: 2,
    statement: md`A 45° rosette reads $\varepsilon_a=100\times10^{-6}$, $\varepsilon_b=300\times10^{-6}$, $\varepsilon_c=-200\times10^{-6}$. With $E=180$ GPa and $\nu=0.28$, find the principal stresses and their directions.

![45° strain rosette (Pytel Fig. 8.24).](diagram:rosette-45)`,
    given: ['εa = 100, εb = 300, εc = −200 (×10⁻⁶)', 'E = 180 GPa, ν = 0.28'],
    find: ['σ₁, σ₂', 'θ₁'],
    approach: md`Eqs. 8.19, then Mohr’s circle for strain, then scale it to the stress circle (Eq. 8.18).`,
    steps: [
      { label: 'Strains', work: md`$\varepsilon_x=100$, $\varepsilon_y=-200$, $\gamma_{xy}/2=300-\frac{100-200}{2}=350$ ($\times10^{-6}$).` },
      {
        label: 'Strain circle',
        work: md`$\bar\varepsilon=-50\times10^{-6}$, $R=\sqrt{350^2+150^2}=380.8\times10^{-6}$.

![Mohr’s circle for strain, γ/2 on the vertical axis (computed).](diagram:mohr-sp814)`,
      },
      { label: 'Stress circle', work: md`$\bar\sigma=\frac{180\times10^9}{0.72}(-50\times10^{-6})=-12.50$ MPa; $R_\sigma=\frac{180\times10^9}{1.28}(380.8\times10^{-6})=53.55$ MPa.` },
      { label: 'Principal', work: md`$\sigma_1=41.1$ MPa, $\sigma_2=-66.1$ MPa. $2\theta_1=\tan^{-1}(350/150)=66.8°$, so $\theta_1=33.4°$ (stress and strain share principal directions).` },
    ],
    answer: md`$\sigma_1=41.1$ MPa, $\sigma_2=-66.1$ MPa, $\theta_1=33.4°$.`,
    concept: 'Three gauge readings fix the plane strain; Hooke’s law turns the strain circle into the stress circle.',
    checkNote: 'Matches Pytel (41.1, −66.1 MPa, 33.4°); recomputed.',
  },
  {
    id: 'ex-u2-sp127',
    topicId: 'u2-failure',
    title: 'Largest torque by Tresca and von Mises (Nov 2018 Q5 b, SI version of SP 12.7)',
    source: { kind: 'textbook', ref: 'Sample Problem 12.7', page: 448 },
    difficulty: 2,
    statement: md`A 90 mm diameter steel bar carries a bending moment $M=2.21$ kN·m and a torque $T$. The yield strength is 40 MPa. Find the largest $T$ without yielding by (1) the maximum shear stress theory and (2) the maximum distortion energy theory. (Pytel’s version: 3 in bar, 2.21 kip·ft, 40 ksi, giving $T$ = 102.67 and 118.5 kip·in.)

![The two limiting states on the failure envelopes: Tresca at T = 1.82 kN·m and von Mises at T = 2.10 kN·m (computed).](diagram:failure-sp127)`,
    given: ['d = 90 mm, M = 2.21 kN·m', 'σyp = 40 MPa'],
    find: ['T (Tresca)', 'T (von Mises)'],
    approach: md`$\sigma$ and $\tau$ at the surface, Mohr’s circle $\sigma_{1,2}=\sigma/2\pm R$; principal stresses of opposite sign.`,
    steps: [
      { label: 'Stresses', work: md`$\sigma=\dfrac{32(2210)}{\pi(0.09)^3}=30.88$ MPa; $\tau=\dfrac{16T}{\pi(0.09)^3}=6.987\times10^{-3}\,T$ MPa ($T$ in N·m).` },
      { label: 'Circle', work: md`$R=\sqrt{15.44^2+\tau^2}$; $\sigma_{1,2}=15.44\pm R$ (opposite signs, so $\tau_{abs}=R$).` },
      { label: 'Tresca', work: md`$\sigma_1-\sigma_2=2R=40\Rightarrow R=20$: $\tau=\sqrt{20^2-15.44^2}=12.71$ MPa, so $T=1820$ N·m.` },
      {
        label: 'von Mises',
        work: md`$(c+R)^2+(c-R)^2-(c+R)(c-R)=c^2+3R^2=40^2$ with $c=15.44$: $R=21.30$ MPa, $\tau=14.68$ MPa, so $T=2101$ N·m.`,
      },
    ],
    answer: md`$T=1.82$ kN·m (Tresca); $T=2.10$ kN·m (von Mises). von Mises allows about 15% more.`,
    concept: 'Tresca: σ₁ − σ₂ = σyp when the principal stresses differ in sign; von Mises: σ₁² + σ₂² − σ₁σ₂ = σyp².',
    checkNote: 'Same method as Pytel SP 12.7; the solver reproduces Pytel’s 102.67 and 118.5 kip·in in CI, and gives 1820 and 2101 N·m here.',
  },
  {
    id: 'ex-u2-khurmi314',
    topicId: 'u2-failure',
    title: 'Shaft diameter by three theories',
    source: { kind: 'textbook', ref: 'Examples 31.4, 31.6, 31.7', page: 697, book: 'khurmi' },
    difficulty: 2,
    statement: md`At a section of a shaft the maximum torque is 10 kN·m and the maximum bending moment is 7.5 kN·m. The allowable equivalent stress in simple tension is 160 MPa ($\nu=0.24$). Find the diameter by (a) the maximum shear stress theory, (b) the maximum strain energy theory, (c) the maximum shear strain energy theory.

![The shaft’s surface state for d = 92.6 mm on the failure envelopes (computed).](diagram:failure-khurmi314)`,
    given: ['T = 10 kN·m, M = 7.5 kN·m', 'σt = 160 MPa, ν = 0.24'],
    find: ['d by three theories'],
    approach: md`With $k=16/\pi d^3$: $\sigma_1=k(M+\sqrt{M^2+T^2})=20k$, $\sigma_2=0$, $\sigma_3=k(M-\sqrt{M^2+T^2})=-5k$ (kN·m units).`,
    steps: [
      { label: 'Tresca', work: md`$\sigma_1-\sigma_3=25k=\sigma_t$: $d^3=\dfrac{16(25\times10^3)}{\pi(160\times10^6)}=7.957\times10^{-4}$, so $d=92.6$ mm.` },
      { label: 'Haigh', work: md`$\sqrt{20^2+5^2+2(0.24)(100)}\,k=21.75k=\sigma_t$: $d^3=6.922\times10^{-4}$, so $d=88.5$ mm.` },
      { label: 'von Mises', work: md`$\sqrt{20^2+5^2+100}\,k=22.91k=\sigma_t$: $d^3=7.293\times10^{-4}$, so $d=90.0$ mm.` },
    ],
    answer: md`Tresca 92.6 mm; Haigh 88.5 mm; von Mises 90.0 mm. Tresca is the most conservative.`,
    concept: 'For shafts: Tresca (32/πd³)√(M²+T²); von Mises (16/πd³)√(4M²+3T²).',
    checkNote: 'Matches Khurmi (92.6, 88.5, 90 mm); recomputed.',
  },
]

export const questions: Question[] = [
  {
    id: 'q-u2-mcq1',
    topicId: 'u2-plane-stress',
    type: 'mcq',
    difficulty: 1,
    prompt: 'The planes of maximum in-plane shear stress are inclined to the principal planes at',
    options: ['30°', '45°', '60°', '90°'],
    answer: 1,
    solution: md`On Mohr’s circle the maximum-shear points are $90°$ from the principal points, which is $45°$ on the element.`,
    source: { kind: 'textbook', ref: '§8.5c', page: 298 },
  },
  {
    id: 'q-u2-mcq2',
    topicId: 'u2-plane-stress',
    type: 'mcq',
    difficulty: 1,
    prompt: 'The shear stress on a principal plane is',
    options: ['maximum', 'equal to the normal stress', 'zero', 'half the principal stress'],
    answer: 2,
    solution: md`Substituting $\tan2\theta_p$ into $\tau_{x'y'}$ gives zero (Pytel §8.5b).`,
    source: { kind: 'textbook', ref: '§8.5b', page: 297 },
  },
  {
    id: 'q-u2-mcq3',
    topicId: 'u2-failure',
    type: 'mcq',
    difficulty: 1,
    prompt: 'The theory of failure best suited to ductile materials is',
    options: ['maximum principal stress', 'maximum principal strain', 'maximum shear strain energy (von Mises)', 'Mohr’s theory'],
    answer: 2,
    solution: md`Distortion energy (von Mises) agrees best with tests on ductile metals; Tresca is close and more conservative (Khurmi §31.6, Pytel §12.4b).`,
    source: { kind: 'textbook', ref: '§31.6', page: 703, book: 'khurmi' },
  },
  {
    id: 'q-u2-mcq4',
    topicId: 'u2-strain-hooke',
    type: 'mcq',
    difficulty: 1,
    prompt: 'For an alloy with E = 150 GPa and ν = 0.25, the bulk modulus is',
    options: ['60 GPa', '100 GPa', '150 GPa', '300 GPa'],
    answer: 1,
    solution: md`$K=\dfrac{E}{3(1-2\nu)}=\dfrac{150}{3(0.5)}=100$ GPa (Khurmi Ex 7.9).`,
    source: { kind: 'textbook', ref: 'Example 7.9', page: 107, book: 'khurmi' },
  },
  {
    id: 'q-u2-q2024',
    topicId: 'u2-plane-stress',
    type: 'numerical',
    difficulty: 1,
    prompt: 'A plane element is subjected to σxx = 5 MPa, σyy = 10 MPa and σxy = 5 MPa. Find the principal stresses and the maximum shear stress, and show the planes on which they act. (Nov 2024 Q3 b)',
    source: { kind: 'generated' },
    solution: md`$\bar\sigma=7.5$ MPa, $R=\sqrt{2.5^2+5^2}=5.59$ MPa.

- $\sigma_1=13.09$ MPa, $\sigma_2=1.91$ MPa.
- $\tan2\theta_p=\frac{10}{-5}=-2$. The root that gives $\sigma_1$ is $2\theta_1=116.6°$, so $\theta_1=58.3°$ (check: $\sigma_{x'}=7.5+(-2.5)(-0.447)+5(0.894)=13.09$ ✓), and $\theta_2=-31.7°$.
- $\tau_{max}=5.59$ MPa on planes at $\theta_1-45°=13.3°$ and $103.3°$, with $\sigma=7.5$ MPa on them.
- Both principal stresses are tensile, so $\tau_{abs}=\sigma_1/2=6.55$ MPa.

![Mohr’s circle (computed).](diagram:mohr-q2024)

![The element, the principal element at 58.3° and the maximum-shear element at 13.3° (computed).](diagram:el-q2024)`,
  },
  {
    id: 'q-u2-torsion',
    topicId: 'u2-plane-stress',
    type: 'numerical',
    difficulty: 1,
    prompt: 'A solid circular rod of radius 10 cm carries a torque of 10 kN·m. Find the maximum shear stress and the twist per unit length, and the corresponding principal stresses and principal planes. Take G = 80 GPa (not given in the paper). (Nov 2024 Q4 a)',
    source: { kind: 'generated' },
    solution: md`$J=\pi r^4/2=1.571\times10^{-4}$ m⁴.

- $\tau_{max}=\dfrac{Tr}{J}=\dfrac{10^4(0.1)}{1.571\times10^{-4}}=6.37$ MPa.
- $\dfrac{\theta}{L}=\dfrac{T}{GJ}=\dfrac{10^4}{80\times10^9(1.571\times10^{-4})}=7.96\times10^{-4}$ rad/m $=0.0456°$/m.

At the surface the element is in **pure shear**: Mohr’s circle is centred at the origin with radius $\tau$. So $\sigma_1=+6.37$ MPa and $\sigma_2=-6.37$ MPa, on planes at $\pm45°$ to the axis (a helix at 45°). This is why a brittle shaft such as chalk breaks along a 45° helix.

![Pure shear: Mohr’s circle centred at the origin (computed).](diagram:mohr-torsion)

![The surface element and the principal element at 45° (computed).](diagram:el-torsion)`,
  },
  {
    id: 'q-u2-weld',
    topicId: 'u2-stress-at-point',
    type: 'numerical',
    difficulty: 1,
    prompt: 'A bar 25 mm thick and 50 mm wide carries an axial load of 10 kN. It is joined by a weld at 60° to the horizontal (the bar axis). Find the shear stress parallel to the weld and the normal stress perpendicular to it. (Nov 2022 Q4 a; width read as 50 mm from the figure)',
    source: { kind: 'generated' },
    solution: md`$\sigma=\dfrac{P}{A}=\dfrac{10\,000}{25(50)}=8$ MPa along the bar.

The weld is at $60°$ to the axis, so its normal is at $30°$ to the axis, i.e. the weld plane is inclined at $\theta=30°$ to the cross-section. By Pytel Eq. 1.5:
$$\sigma_n=\sigma\cos^2 30°=8(0.75)=6.0\ \text{MPa},\qquad \tau=\frac{\sigma}{2}\sin60°=3.46\ \text{MPa}$$

![The stresses on the weld plane as a rotated element: σ = 6.0 MPa normal to the weld and τ = 3.46 MPa along it (computed).](diagram:el-weld)`,
  },
  {
    id: 'q-u2-khurmi318',
    topicId: 'u2-failure',
    type: 'numerical',
    difficulty: 2,
    prompt: 'A steel shaft carries an end thrust producing a compressive stress of 90 MPa, and torsion produces a maximum surface shear stress of 60 MPa. The yield point in simple tension is 300 MPa. Find the factor of safety by (i) the maximum shear stress theory and (ii) the maximum distortion energy theory.',
    source: { kind: 'textbook', ref: 'Example 31.8', page: 703, book: 'khurmi' },
    solution: md`The surface element has $\sigma_x=-90$, $\sigma_y=0$, $\tau_{xy}=60$ MPa, so first find its principal stresses:
$$\sigma_{1,3}=-45\pm\sqrt{45^2+60^2}=-45\pm75\ \Rightarrow\ \sigma_1=30,\ \sigma_3=-120\ \text{MPa},\ \sigma_2=0$$

- (i) Tresca: $\sigma_1-\sigma_3=150$ MPa, so $\text{F.O.S.}=300/150=2.0$.
- (ii) von Mises: $\sqrt{30^2+120^2+30(120)}=137.5$ MPa, so $\text{F.O.S.}=300/137.5=2.18$.

> [!ERRATA] Khurmi Example 31.8
> Khurmi takes $\sigma_3=-90$ MPa directly and sets $\sigma_1-\sigma_3=2(60)$, getting $\sigma_1=30$ and F.O.S. 2.5 (Tresca) and $\sqrt{11\,700}=108.2$, F.O.S. 2.77 (von Mises). But −90 MPa acts on a face that also carries 60 MPa of shear, so it is **not** a principal stress, and 60 MPa is the torsional shear on that face, not the maximum shear. The principal stresses are 30 and −120 MPa, and the answers are **2.0** and **2.18**.

![The surface state (30, −120)/300 on the failure envelopes (computed).](diagram:failure-khurmi318)`,
  },
  {
    id: 'q-u2-khurmi315',
    topicId: 'u2-failure',
    type: 'numerical',
    difficulty: 1,
    prompt: 'The principal stresses at a point are +175, +125 and −50 MPa. The elastic limit in simple tension is 180 MPa and ν = 0.24. Will the material fail by the maximum principal strain theory?',
    source: { kind: 'textbook', ref: 'Example 31.5', page: 699, book: 'khurmi' },
    solution: md`The largest tensile strain is along $\sigma_1$:
$$E\varepsilon_1=\sigma_1-\nu(\sigma_2+\sigma_3)=175-0.24(125-50)=157\ \text{MPa}$$
Compare with $E\varepsilon_{et}=\sigma_{et}=180$ MPa: $157<180$, so it **does not fail** (F.O.S. $=180/157=1.15$).

By contrast, Rankine compares 175 with 180 (safe, barely), and Tresca compares $175-(-50)=225$ with 180, which predicts **yield**. The theories disagree for triaxial states.

![Principal stresses on Mohr’s three circles: σ₁ = 175, σ₂ = 125, σ₃ = −50 MPa (Pytel Fig. 8.19 shows the triaxial circles).](diagram:mohr-triaxial)`,
  },
  {
    id: 'q-u2-notes',
    topicId: 'u2-failure',
    type: 'short',
    difficulty: 2,
    prompt: 'Write a short note on the von Mises and Tresca theories of failure. (Nov 2019 Q6 a; Nov 2022 Q6 iii)',
    source: { kind: 'textbook', ref: '§12.4b', page: 446 },
    solution: md`**Tresca (maximum shear stress, Guest).** Yielding starts when the absolute maximum shear stress reaches its value at yield in simple tension, $\sigma_{yp}/2$: $\sigma_1-\sigma_3=\sigma_{yp}$. For plane stress, $\max(\lvert\sigma_1\rvert,\lvert\sigma_2\rvert,\lvert\sigma_1-\sigma_2\rvert)=\sigma_{yp}$, which plots as a **hexagon** in the $(\sigma_1,\sigma_2)$ plane. It is simple and conservative, and is used for ductile materials.

**von Mises (maximum distortion energy, Huber–Hencky).** Strain energy splits into a volumetric part and a distortion part, and only the distortion part causes yielding. For plane stress $U_d=\frac{1}{6G}(\sigma_1^2+\sigma_2^2-\sigma_1\sigma_2)$. Setting it equal to $\sigma_{yp}^2/6G$ gives $\sigma_1^2+\sigma_2^2-\sigma_1\sigma_2=\sigma_{yp}^2$, an **ellipse** that encloses the Tresca hexagon. It fits ductile test data best and is less conservative than Tresca (by up to 15%, in pure shear: $\tau_y=\sigma_{yp}/\sqrt3$ against $\sigma_{yp}/2$).

Both ignore hydrostatic stress, which does not cause yielding.

![The Tresca hexagon inside the von Mises ellipse (computed).](diagram:failure-envelopes)`,
  },
  {
    id: 'q-u2-rubber',
    topicId: 'u2-strain-hooke',
    type: 'numerical',
    difficulty: 2,
    prompt: 'A 50 mm diameter rubber rod, 300 mm long, fits without clearance in a hole with rigid, lubricated walls. Find the change in length when an 8 kN axial compressive load is applied. E = 40 MPa, ν = 0.45.',
    source: { kind: 'textbook', ref: 'Sample Problem 2.4', page: 49 },
    solution: md`$\sigma_x=-\dfrac{8000}{\frac{\pi}{4}(0.05)^2}=-4.074$ MPa. The walls prevent lateral strain, so $\varepsilon_y=\varepsilon_z=0$ with $\sigma_y=\sigma_z=-p$:
$$\varepsilon_y=\frac{-p-\nu(-p+\sigma_x)}{E}=0\ \Rightarrow\ p=-\frac{\nu\sigma_x}{1-\nu}=3.333\ \text{MPa}$$
$$\varepsilon_x=\frac{\sigma_x-\nu(-2p)}{E}=\frac{-4.074+0.45(6.667)}{40}=-0.02686$$
$\delta=\varepsilon_xL=-8.06$ mm (contraction). Without the hole it would be 30.6 mm: confinement stiffens the rod almost four times.

![Triaxial loading: the wall pressure p acts on the sides while σx acts along the rod (Pytel Fig. 2.10).](diagram:triaxial-hooke)`,
  },
  {
    id: 'q-u2-deriv-transform',
    topicId: 'u2-plane-stress',
    type: 'derivation',
    difficulty: 2,
    prompt: 'Derive expressions for the normal and shear stress on an oblique plane in a two-dimensional stress system, and hence the principal stresses and the maximum shear stress.',
    source: { kind: 'textbook', ref: '§8.5', page: 295 },
    solution: md`Take a wedge whose inclined face (area $dA$) has its normal at $\theta$ to $x$. The $x$-face has area $dA\cos\theta$ and the $y$-face $dA\sin\theta$. Force balance along the normal and along the face gives
$$\sigma_{x'}=\sigma_x\cos^2\theta+\sigma_y\sin^2\theta+2\tau_{xy}\sin\theta\cos\theta$$
$$\tau_{x'y'}=-(\sigma_x-\sigma_y)\sin\theta\cos\theta+\tau_{xy}(\cos^2\theta-\sin^2\theta)$$
With double angles these become Eqs. 8.5. Setting $d\sigma_{x'}/d\theta=0$ gives $\tan2\theta_p=2\tau_{xy}/(\sigma_x-\sigma_y)$, and so
$$\sigma_{1,2}=\frac{\sigma_x+\sigma_y}{2}\pm\sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}$$
Setting $d\tau_{x'y'}/d\theta=0$ gives planes at $45°$ to these, with $\tau_{max}=\sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}=\frac{\sigma_1-\sigma_2}{2}$.

![The wedge and its free-body diagram (Pytel Fig. 8.10 c–d).](diagram:stress-transform)`,
  },
]

export const formulas: Formula[] = [
  {
    id: 'f-u2-transform',
    topicId: 'u2-plane-stress',
    name: 'Stress transformation',
    latex: '\\sigma_{x\'}=\\tfrac{\\sigma_x+\\sigma_y}{2}+\\tfrac{\\sigma_x-\\sigma_y}{2}\\cos2\\theta+\\tau_{xy}\\sin2\\theta,\\quad \\tau_{x\'y\'}=-\\tfrac{\\sigma_x-\\sigma_y}{2}\\sin2\\theta+\\tau_{xy}\\cos2\\theta',
    vars: [
      { sym: '\\theta', meaning: 'angle from x to x′, counterclockwise', unit: '°' },
      { sym: '\\tau_{xy}', meaning: 'shear on the x-face in the y-direction', unit: 'Pa' },
    ],
    conditions: 'Plane stress; tension positive.',
    meaning: 'Stresses on any plane through the point.',
    important: true,
    ref: { chapter: 8, section: 'Eqs. 8.5', pages: '296' },
  },
  {
    id: 'f-u2-principal',
    topicId: 'u2-plane-stress',
    name: 'Principal stresses and maximum in-plane shear',
    latex: '\\sigma_{1,2}=\\tfrac{\\sigma_x+\\sigma_y}{2}\\pm R,\\quad R=\\tau_{max}=\\sqrt{\\left(\\tfrac{\\sigma_x-\\sigma_y}{2}\\right)^2+\\tau_{xy}^2},\\quad \\tan2\\theta_p=\\tfrac{2\\tau_{xy}}{\\sigma_x-\\sigma_y}',
    vars: [{ sym: 'R', meaning: 'radius of Mohr’s circle', unit: 'Pa' }],
    conditions: 'Plane stress.',
    meaning: 'Principal planes carry no shear; max-shear planes are at 45° to them.',
    important: true,
    ref: { chapter: 8, section: 'Eqs. 8.7–8.12', pages: '297–298' },
  },
  {
    id: 'f-u2-absmax',
    topicId: 'u2-plane-stress',
    name: 'Absolute maximum shear stress',
    latex: '\\tau_{abs}=\\max\\left(\\tfrac{|\\sigma_1-\\sigma_2|}{2},\\tfrac{|\\sigma_2-\\sigma_3|}{2},\\tfrac{|\\sigma_3-\\sigma_1|}{2}\\right)',
    vars: [{ sym: '\\sigma_3', meaning: 'third principal stress (0 in plane stress)', unit: 'Pa' }],
    conditions: 'Any state of stress.',
    meaning: 'Radius of the largest of the three Mohr’s circles.',
    ref: { chapter: 8, section: 'Eqs. 8.15–8.16', pages: '315–316' },
  },
  {
    id: 'f-u2-invariants',
    topicId: 'u2-stress-at-point',
    name: 'Stress invariants',
    latex: 'I_1=\\sigma_x+\\sigma_y+\\sigma_z,\\ I_2=\\sigma_x\\sigma_y+\\sigma_y\\sigma_z+\\sigma_z\\sigma_x-\\tau_{xy}^2-\\tau_{yz}^2-\\tau_{zx}^2,\\ I_3=\\det[\\sigma]',
    vars: [{ sym: '[\\sigma]', meaning: 'stress tensor', unit: 'Pa' }],
    conditions: 'Supplementary; principal stresses solve σ³ − I₁σ² + I₂σ − I₃ = 0.',
    meaning: 'Quantities that do not change with the choice of axes.',
    ref: { chapter: 8, section: 'Eq. 8.6 (I₁ for plane stress)', pages: '296' },
  },
  {
    id: 'f-u2-hooke',
    topicId: 'u2-strain-hooke',
    name: 'Generalized Hooke’s law',
    latex: '\\varepsilon_x=\\tfrac{1}{E}[\\sigma_x-\\nu(\\sigma_y+\\sigma_z)],\\ \\ldots,\\quad \\gamma_{xy}=\\tfrac{\\tau_{xy}}{G}',
    vars: [
      { sym: '\\nu', meaning: 'Poisson’s ratio', unit: '' },
      { sym: 'G', meaning: 'shear modulus', unit: 'Pa' },
    ],
    conditions: 'Isotropic, linear-elastic.',
    meaning: 'Strains from a triaxial state of stress.',
    important: true,
    ref: { chapter: 2, section: 'Eqs. 2.12–2.13', pages: '48' },
  },
  {
    id: 'f-u2-constants',
    topicId: 'u2-strain-hooke',
    name: 'Elastic constants',
    latex: 'G=\\dfrac{E}{2(1+\\nu)},\\qquad K=\\dfrac{E}{3(1-2\\nu)},\\qquad E=\\dfrac{9KG}{3K+G}',
    vars: [{ sym: 'K', meaning: 'bulk modulus', unit: 'Pa' }],
    conditions: 'Isotropic material; 0 ≤ ν ≤ 0.5.',
    meaning: 'Only two elastic constants are independent.',
    important: true,
    ref: { chapter: 2, section: 'Eq. 2.14', pages: '48' },
  },
  {
    id: 'f-u2-rosette',
    topicId: 'u2-strain-hooke',
    name: 'Strain rosettes',
    latex: '45°:\\ \\varepsilon_x=\\varepsilon_a,\\ \\varepsilon_y=\\varepsilon_c,\\ \\gamma_{xy}=2\\varepsilon_b-\\varepsilon_a-\\varepsilon_c;\\quad 60°:\\ \\varepsilon_y=\\tfrac{2\\varepsilon_b+2\\varepsilon_c-\\varepsilon_a}{3},\\ \\gamma_{xy}=\\tfrac{2(\\varepsilon_b-\\varepsilon_c)}{\\sqrt3}',
    vars: [{ sym: '\\varepsilon_{a,b,c}', meaning: 'gauge readings', unit: '' }],
    conditions: 'Gauge a along x.',
    meaning: 'Plane strain from three normal-strain readings.',
    ref: { chapter: 8, section: 'Eqs. 8.19–8.20', pages: '340' },
  },
  {
    id: 'f-u2-failure',
    topicId: 'u2-failure',
    name: 'Theories of failure',
    latex: '\\text{Tresca: }\\sigma_1-\\sigma_3=\\sigma_{yp};\\quad \\text{von Mises: }\\tfrac12[(\\sigma_1-\\sigma_2)^2+(\\sigma_2-\\sigma_3)^2+(\\sigma_3-\\sigma_1)^2]=\\sigma_{yp}^2',
    vars: [{ sym: '\\sigma_{yp}', meaning: 'yield stress in simple tension', unit: 'Pa' }],
    conditions: 'Ductile materials; σ₁ ≥ σ₂ ≥ σ₃. Rankine: σ₁ = σut; Saint Venant: σ₁ − ν(σ₂+σ₃) = σet; Haigh: Σσᵢ² − 2νΣσᵢσⱼ = σet².',
    meaning: 'Predict yield under combined stress from the tension test.',
    important: true,
    ref: { chapter: 12, section: 'Eqs. 12.15–12.17', pages: '445–447' },
  },
]
