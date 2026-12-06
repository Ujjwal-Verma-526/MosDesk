import type { Formula, Question, Topic, WorkedExample } from '../types'

const md = String.raw

/* =============================================================================
 * UNIT 6 · Cylinders and spheres; rotating discs
 * Sources: Pytel §8.2 (thin-walled cylinder and sphere); the teacher's Unit 6 slides 14–40
 * (thin vessels, strains, Lamé's theory with p = b/x² − a, σ = b/x² + a); Khurmi Ch. 23–24
 * (thin and thick shells, compound cylinders, shrink fit); Ryder Ch. XVI (rotating discs and
 * cylinders, disc of uniform strength).
 * Paper links: Nov 2018 Q4(b), Nov 2019 Q4(b), Nov 2024 Q5(a) (thick cylinders);
 * Dec 2025 Q8 = Pytel Prob. 8.5.
 * ========================================================================== */

export const topics: Topic[] = [
  {
    id: 'u6-thin',
    unitId: 'u6',
    title: 'Thin cylinders and spheres',
    summary: 'Hoop and longitudinal stress in a thin cylinder, stress in a thin sphere, maximum shear stress, and the changes in diameter, length and volume.',
    syllabusPhrases: ['Thin Cylinders and spheres', 'hoop stress, longitudinal stress in a thin cylinder and sphere'],
    coverage: 'full',
    highlighted: true,
    refs: [
      { chapter: 8, section: '§8.2', pages: '278–281' },
      { book: 'notes', chapter: 6, pages: '15–30' },
      { book: 'khurmi', chapter: 23, pages: '497–509' },
    ],
    sections: [
      {
        id: 'thin-cyl',
        title: 'Thin cylinder: hoop and longitudinal stress',
        body: md`A vessel is **thin** when its wall thickness is less than about 1/20 of the internal diameter (slide 15; Pytel uses $r/t\ge10$). The stress is then taken as uniform through the wall.

**Hoop (circumferential) stress.** Cut the cylinder along a diametral plane. The pressure force on the plane, $p\,dL$, is resisted by the two walls, $2\sigma_c tL$:
$$\sigma_c=\frac{pd}{2t}=\frac{pr}{t}$$
**Longitudinal stress.** Cut across the cylinder. The pressure on the end, $p\frac{\pi}{4}d^2$, is resisted by the ring of wall, $\sigma_l\pi dt$:
$$\sigma_l=\frac{pd}{4t}=\frac{pr}{2t}$$
The hoop stress is twice the longitudinal stress, so a cylinder bursts along a longitudinal line. That is why longitudinal riveted joints must be twice as strong as girth joints.

![(a) The stresses on the wall; (b) the half-cylinder used for the hoop stress; (c) the cut for the longitudinal stress (Pytel Fig. 8.1).](diagram:thin-cyl-fbd)

![Longitudinal and girth joints of a riveted vessel (Pytel Fig. 8.2).](diagram:thin-riveted)`,
      },
      {
        id: 'thin-sphere',
        title: 'Thin sphere',
        body: md`Cut a sphere through its centre. The pressure force $p\frac{\pi}{4}d^2$ is resisted by $\sigma\pi dt$ on the cut, and by symmetry this holds for every direction:
$$\sigma=\frac{pd}{4t}=\frac{pr}{2t}$$
For the same diameter and thickness a sphere carries twice the pressure of a cylinder.

![(a) Spherical vessel; (b) free-body diagram of a half (Pytel Fig. 8.3).](diagram:thin-sphere)`,
      },
      {
        id: 'shear',
        title: 'Maximum shear stress (slide 28)',
        body: md`The wall is in biaxial tension with $\sigma_3\approx0$ (the radial stress, at most $p$, is small).

- **Cylinder:** in-plane $\tau_{max}=\dfrac{\sigma_c-\sigma_l}{2}=\dfrac{pd}{8t}$; absolute $\tau_{max}=\dfrac{\sigma_c}{2}=\dfrac{pd}{4t}$.
- **Sphere:** in-plane $\tau_{max}=0$ (Mohr’s circle is a point); absolute $\tau_{max}=\dfrac{\sigma}{2}=\dfrac{pd}{8t}$.

![Mohr’s circles for the wall of a thin cylinder with σc = 80, σl = 40 MPa (slide 21): in-plane τmax = 20 MPa, absolute 40 MPa (computed).](diagram:mohr-thin-cyl)`,
      },
      {
        id: 'strains',
        title: 'Changes in dimensions and volume (slides 24–30)',
        body: md`By the generalised Hooke’s law (biaxial stress):

**Cylinder**
$$\varepsilon_c=\frac{\delta d}{d}=\frac{\sigma_c}{E}-\nu\frac{\sigma_l}{E}=\frac{pd}{4tE}(2-\nu),\qquad \varepsilon_l=\frac{\delta L}{L}=\frac{pd}{4tE}(1-2\nu)$$
$$\varepsilon_v=\frac{\delta V}{V}=2\varepsilon_c+\varepsilon_l=\frac{pd}{4tE}(5-4\nu)$$
**Sphere**
$$\varepsilon=\frac{\delta d}{d}=\frac{\sigma}{E}(1-\nu)=\frac{pd}{4tE}(1-\nu),\qquad \varepsilon_v=3\varepsilon=\frac{3pd}{4tE}(1-\nu)$$

Where a cylinder joins its end caps the two expand by different amounts, so local bending stresses appear at the joint. They die out a short distance away (Saint Venant; Pytel SP 8.1).`,
      },
    ],
    derivations: [
      {
        id: 'd-u6-thin',
        title: 'Hoop and longitudinal stress in a thin cylinder',
        goal: md`Show that $\sigma_c=pd/2t$ and $\sigma_l=pd/4t$.`,
        assumptions: ['t < d/20, so the stress is uniform through the wall', 'Weights of the vessel and fluid neglected'],
        steps: [
          { math: 'p\\,(d\\,L)=\\sigma_c\\,(2tL)', why: 'Half cylinder of length L: pressure on the diametral plane against the two cut walls.' },
          { math: '\\sigma_c=\\frac{pd}{2t}', why: 'Hoop stress.' },
          { math: 'p\\,\\frac{\\pi}{4}d^2=\\sigma_l\\,(\\pi d\\,t)', why: 'Cut across the cylinder: pressure on the end against the ring of wall.' },
          { math: '\\sigma_l=\\frac{pd}{4t}', why: 'Longitudinal stress.' },
        ],
        result: '\\sigma_c=\\dfrac{pd}{2t},\\qquad \\sigma_l=\\dfrac{pd}{4t}=\\dfrac{\\sigma_c}{2}',
        ref: { chapter: 8, section: '§8.2a', pages: '278–279' },
      },
    ],
    keyPoints: [
      'Thin if t < d/20; stress uniform through the wall.',
      'Cylinder: σc = pd/2t, σl = pd/4t; σc = 2σl.',
      'Sphere: σ = pd/4t in all directions.',
      'Cylinder τmax: in-plane pd/8t, absolute pd/4t. Sphere: in-plane 0, absolute pd/8t.',
      'Cylinder: εc = (pd/4tE)(2 − ν), εl = (pd/4tE)(1 − 2ν), εv = (pd/4tE)(5 − 4ν).',
      'Sphere: εv = 3(pd/4tE)(1 − ν).',
    ],
    misconceptions: [
      'Hoop stress governs the design of a cylinder, not longitudinal stress.',
      'Use the internal diameter in pd/2t (Pytel: either radius is acceptable for a thin vessel; the difference is a few percent).',
      'A spherical cap that is not a hemisphere has its own radius of curvature: use that radius in pr/2t.',
    ],
    flashcards: [
      { id: 'fc-u6-t1', front: 'Hoop stress in a thin cylinder?', back: 'σc = pd/2t.' },
      { id: 'fc-u6-t2', front: 'Longitudinal stress in a thin cylinder?', back: 'σl = pd/4t.' },
      { id: 'fc-u6-t3', front: 'Stress in a thin sphere?', back: 'σ = pd/4t.' },
      { id: 'fc-u6-t4', front: 'Volumetric strain of a thin cylinder?', back: 'εv = (pd/4tE)(5 − 4ν).' },
      { id: 'fc-u6-t5', front: 'Volumetric strain of a thin sphere?', back: 'εv = (3pd/4tE)(1 − ν).' },
    ],
    diagrams: ['thin-cyl-fbd', 'thin-riveted', 'thin-sphere', 'mohr-thin-cyl', 'thin-p85'],
  },
  {
    id: 'u6-thick',
    unitId: 'u6',
    title: 'Thick cylinders: Lamé’s theory',
    summary: 'Lamé’s equations for radial and hoop stress through a thick wall, boundary conditions for internal and external pressure, longitudinal stress, strains and change of radius.',
    syllabusPhrases: ['Thick cylinders', 'Hoop, radial and longitudinal stresses in thick cylinders due to internal and external pressures'],
    coverage: 'partial',
    coverageNote: 'Not in Pytel. Written from the teacher’s slides 31–40 and Khurmi Ch. 24, which use the same sign convention.',
    highlighted: true,
    refs: [
      { book: 'notes', chapter: 6, pages: '31–40' },
      { book: 'khurmi', chapter: 24, section: '§24.2–24.3', pages: '510–514' },
    ],
    sections: [
      {
        id: 'lame',
        title: 'Lamé’s equations',
        supplementary: true,
        body: md`> [!SUPP] Not in Pytel
> From the teacher’s slides and Khurmi Ch. 24. The sign convention follows them: the radial stress is written as a **pressure** $p$ (compression positive) and the hoop stress $\sigma$ as tension positive.

**Assumptions (Lamé):** the material is homogeneous and isotropic; plane cross-sections stay plane, so the longitudinal strain is the same at every radius.

**Equilibrium** of a thin ring at radius $x$, thickness $dx$ (slides 33–34):
$$\sigma\,dx=-p\,dx-x\,dp\quad\Rightarrow\quad\sigma=-p-x\frac{dp}{dx}$$
**Constant longitudinal strain:** $\varepsilon_l=\dfrac{\sigma_l}{E}-\dfrac{\nu}{E}(\sigma-p)$ is the same at every $x$, so
$$\sigma-p=2a\ (\text{constant})$$
Substituting and integrating, $\ln(p+a)=-2\ln x+\ln b$:
$$p=\frac{b}{x^2}-a,\qquad \sigma=\frac{b}{x^2}+a$$
The constants come from the boundary conditions: $p=p_i$ at $x=r_i$ and $p=p_o$ at $x=r_o$ (zero if open to air).

The hoop stress is greatest at the **inner** surface. With internal pressure only:
$$a=\frac{p_ir_i^2}{r_o^2-r_i^2},\quad b=ar_o^2,\qquad \sigma_{max}=p_i\frac{r_o^2+r_i^2}{r_o^2-r_i^2},\quad \sigma_{min}=\frac{2p_ir_i^2}{r_o^2-r_i^2}$$

![Thick pipe, ri = 200, ro = 300 mm, 12 MPa inside: hoop stress 31.2 → 19.2 MPa and radial stress −12 → 0 across the wall (computed; slides 38–40).](diagram:lame-notes)`,
      },
      {
        id: 'long',
        title: 'Longitudinal stress, strains and change of radius',
        supplementary: true,
        body: md`For a cylinder with closed ends, equilibrium of the end (slide 32) gives
$$\sigma_l=\frac{p_ir_i^2-p_or_o^2}{r_o^2-r_i^2}$$
With internal pressure only, $\sigma_l=a$: uniform through the wall.

The strains follow from the generalised Hooke’s law, writing the radial stress as $\sigma_r=-p$:
$$\varepsilon_c=\frac{1}{E}\left[\sigma+\nu p-\nu\sigma_l\right],\qquad \varepsilon_r=\frac{1}{E}\left[-p-\nu(\sigma+\sigma_l)\right],\qquad \varepsilon_l=\frac{1}{E}\left[\sigma_l-\nu(\sigma-p)\right]$$
The change of a radius is $\delta r=r\,\varepsilon_c$, since the circumference grows in the same proportion as the radius. For open ends, put $\sigma_l=0$.

**Volumetric strain.** Of the material, $\varepsilon_v=\varepsilon_r+\varepsilon_c+\varepsilon_l=\frac{1-2\nu}{E}(\sigma-p+\sigma_l)=\frac{3a(1-2\nu)}{E}$, the same at every point. Of the bore (internal volume), $\delta V/V=2\varepsilon_c(r_i)+\varepsilon_l$.`,
      },
    ],
    derivations: [
      {
        id: 'd-u6-lame',
        title: 'Lamé’s equations for a thick cylinder',
        goal: md`Show that the radial pressure and hoop stress at radius $x$ are $p=b/x^2-a$ and $\sigma=b/x^2+a$.`,
        assumptions: ['Homogeneous, isotropic, linear-elastic material', 'Longitudinal strain the same at all radii (plane sections remain plane)'],
        steps: [
          { math: '\\sigma\\cdot2\\,dx\\,l=p\\cdot2xl-(p+dp)\\cdot2(x+dx)l', why: 'Half of a ring of radius x and thickness dx: bursting force against resisting force.' },
          { math: '\\sigma=-p-x\\frac{dp}{dx}', why: 'Neglecting dp·dx.' },
          { math: '\\varepsilon_l=\\frac{\\sigma_l}{E}-\\frac{\\nu\\sigma}{E}+\\frac{\\nu p}{E}=\\text{const}\\ \\Rightarrow\\ \\sigma-p=2a', why: 'Lamé’s second assumption; σl and E are constants.' },
          { math: 'p+2a=-p-x\\frac{dp}{dx}\\ \\Rightarrow\\ \\frac{dp}{p+a}=-2\\frac{dx}{x}', why: 'Eliminate σ.' },
          { math: '\\ln(p+a)=-2\\ln x+\\ln b\\ \\Rightarrow\\ p=\\frac{b}{x^2}-a', why: 'Integrate; ln b is the constant.' },
        ],
        result: 'p=\\dfrac{b}{x^2}-a,\\qquad \\sigma=\\dfrac{b}{x^2}+a',
        ref: { book: 'notes', chapter: 6, pages: '33–37' },
      },
    ],
    keyPoints: [
      'Lamé: p = b/x² − a (radial pressure), σ = b/x² + a (hoop); σ − p = 2a.',
      'Boundary conditions: p = pi at ri, p = po (often 0) at ro.',
      'Internal pressure only: hoop stress maximum at the bore, σmax = pi(ro² + ri²)/(ro² − ri²).',
      'Closed ends: σl = (pi ri² − po ro²)/(ro² − ri²) = a for internal pressure only.',
      'δr = r·εc, with εc = [σ + νp − νσl]/E.',
    ],
    misconceptions: [
      'p in Lamé’s equations is compressive: the radial STRESS is −p.',
      'Thin-cylinder formulas under-estimate the bore stress of a thick cylinder.',
      'Write the strain with all three stresses; the radial pressure adds to the hoop strain through ν.',
    ],
    flashcards: [
      { id: 'fc-u6-k1', front: 'Lamé’s equations?', back: 'p = b/x² − a, σ = b/x² + a.' },
      { id: 'fc-u6-k2', front: 'Lamé’s two assumptions?', back: 'Homogeneous isotropic material; plane sections remain plane (longitudinal strain constant).' },
      { id: 'fc-u6-k3', front: 'Where is the hoop stress largest in a thick cylinder with internal pressure?', back: 'At the inner surface.' },
      { id: 'fc-u6-k4', front: 'Longitudinal stress in a closed thick cylinder with internal pressure?', back: 'σl = p ri²/(ro² − ri²), uniform.' },
    ],
    diagrams: ['lame-notes', 'lame-2018', 'lame-2019'],
  },
  {
    id: 'u6-compound',
    unitId: 'u6',
    title: 'Compound cylinders and shrink fits',
    summary: 'Shrinking one tube over another to put the inner tube in initial compression; stresses from the shrink pressure and from the working pressure; the difference of radii needed.',
    syllabusPhrases: ['Compound cylinders', 'Stresses in shrink fits'],
    coverage: 'partial',
    coverageNote: 'Not in Pytel. From Khurmi §24.4–24.5.',
    highlighted: true,
    refs: [{ book: 'khurmi', chapter: 24, section: '§24.4–24.5', pages: '514–521' }],
    sections: [
      {
        id: 'compound',
        title: 'Compound cylinders',
        supplementary: true,
        body: md`> [!SUPP] Not in Pytel
> From Khurmi §24.4–24.5.

The hoop stress in a single thick cylinder falls steeply from the bore outwards, so the material is poorly used. Shrinking an outer tube onto an inner one leaves a **junction pressure** $p_j$. That puts the inner tube in hoop **compression** and the outer tube in hoop tension. When the working pressure is applied, it acts on the two tubes as one thick cylinder. The final stress is the **sum** of the two states, and it is more uniform: this is how gun barrels are built.

**Procedure.**
1. Shrinkage alone: apply Lamé to the inner tube ($p=0$ at $r_i$, $p=p_j$ at $r_j$) and to the outer tube ($p=p_j$ at $r_j$, $p=0$ at $r_o$).
2. Working pressure alone: apply Lamé to the whole wall, $r_i$ to $r_o$.
3. Add the hoop stresses at each radius.

![Khurmi Ex 24.3: final hoop stress after shrinking (junction pressure 8 MPa) and an internal pressure of 60 MPa (computed). It jumps at the junction, r = 80 mm.](diagram:compound-k243)`,
      },
      {
        id: 'shrink',
        title: 'Difference of radii for shrinkage',
        supplementary: true,
        body: md`Before assembly the outer radius of the inner tube is slightly larger than the inner radius of the outer tube. After shrinking, the outer tube has grown and the inner tube has shrunk at the junction:
$$\delta=r_j\left(\varepsilon_{c,\text{outer}}-\varepsilon_{c,\text{inner}}\right)=\frac{r_j}{E}\left(\sigma_{\text{outer}}-\sigma_{\text{inner}}\right)\quad(\text{same }E,\nu)$$
The $\nu p_j$ terms cancel, because both tubes see the same radial pressure at the junction. With Lamé’s constants this becomes $\delta=\dfrac{2r_j(a_2-a_1)}{E}$.

![Khurmi Ex 24.4: hoop stress after shrinking, 150 mm outer tube on a 75 mm bore with junction pressure 28 MPa at r = 125 mm (computed).](diagram:shrink-k244)`,
      },
    ],
    keyPoints: [
      'Shrink fit: inner tube in initial hoop compression, outer tube in tension.',
      'Final stress = shrinkage stresses (each tube separately) + working-pressure stresses (whole wall as one).',
      'Original difference of radii: δ = (rj/E)(σouter − σinner) at the junction.',
    ],
    misconceptions: [
      'The working pressure is carried by the whole compound wall, not by the inner tube alone.',
      'The hoop stress jumps at the junction; the radial pressure does not.',
    ],
    flashcards: [
      { id: 'fc-u6-c1', front: 'Why shrink one cylinder onto another?', back: 'Initial compression in the inner tube makes the final hoop stress more uniform, so a higher pressure can be carried.' },
      { id: 'fc-u6-c2', front: 'Difference of radii for a shrink fit (same material)?', back: 'δ = (rj/E)(σouter − σinner) at the junction = 2rj(a₂ − a₁)/E.' },
    ],
    diagrams: ['compound-k243', 'shrink-k244'],
  },
  {
    id: 'u6-rotating',
    unitId: 'u6',
    title: 'Rotating discs and cylinders',
    summary: 'Stresses in a rotating disc of uniform thickness (solid and with a central hole), the long rotating cylinder, and the disc of uniform strength (variable thickness).',
    syllabusPhrases: ['Rotating disc of uniform thickness', 'disc of variable thickness', 'Rotating cylinder'],
    coverage: 'partial',
    coverageNote: 'Not in Pytel, Khurmi or the slides. From Ryder Ch. XVI only.',
    highlighted: true,
    refs: [{ book: 'ryder', chapter: 16, section: '§16.1–16.5', pages: '287–291' }],
    sections: [
      {
        id: 'disc',
        title: 'Disc of uniform thickness',
        supplementary: true,
        body: md`> [!SUPP] Ryder Ch. XVI only
> None of the other books covers rotating discs. Here $\sigma_\theta$ is the hoop stress and $\sigma_r$ the radial stress, both tension positive; $\rho$ is the density and $\omega$ the angular speed.

The centrifugal force $\rho r^2\omega^2\,\delta r\,\delta\theta$ on an element enters the radial equilibrium:
$$\sigma_\theta-\sigma_r-r\frac{d\sigma_r}{dr}=\rho r^2\omega^2$$
Combined with the stress–strain relations (axial stress zero, thin disc), this integrates to
$$\sigma_r=A-\frac{B}{r^2}-\frac{3+\nu}{8}\rho\omega^2r^2,\qquad \sigma_\theta=A+\frac{B}{r^2}-\frac{1+3\nu}{8}\rho\omega^2r^2$$

**Solid disc** ($B=0$, $\sigma_r=0$ at $r=R$):
$$\sigma_r=\frac{3+\nu}{8}\rho\omega^2(R^2-r^2),\qquad \sigma_\theta=\frac{\rho\omega^2}{8}\left[(3+\nu)R^2-(1+3\nu)r^2\right]$$
The maximum is at the centre, where $\sigma_r=\sigma_\theta=\dfrac{3+\nu}{8}\rho\omega^2R^2$.

**Disc with a central hole** ($\sigma_r=0$ at $R_1$ and $R_2$):
$$\hat\sigma_\theta=\frac{\rho\omega^2}{4}\left[(1-\nu)R_1^2+(3+\nu)R_2^2\right]\ \text{at }r=R_1,\qquad \hat\sigma_r=\frac{3+\nu}{8}\rho\omega^2(R_2-R_1)^2\ \text{at }r=\sqrt{R_1R_2}$$
A small hole **doubles** the maximum stress compared with the solid disc.

![Solid steel disc, R = 125 mm, 10 000 rev/min: radial and hoop stress from centre to rim (computed).](diagram:disc-solid)

![The same disc with a 50 mm hole: the hoop stress at the hole is 110 MPa, twice the solid disc’s maximum (computed, Ryder Ex 1).](diagram:disc-hollow)`,
      },
      {
        id: 'cylinder',
        title: 'Long rotating cylinder',
        supplementary: true,
        body: md`For a long cylinder the axial strain (not the axial stress) is constant. The results are those of the disc with $\nu$ replaced by $\nu/(1-\nu)$ (Ryder §16.4):
$$\text{solid: }\hat\sigma=\frac{3-2\nu}{1-\nu}\cdot\frac{\rho\omega^2R^2}{8}\ (\text{centre});\qquad \text{hollow: }\hat\sigma_\theta=\frac{\rho\omega^2}{4(1-\nu)}\left[(1-2\nu)R_1^2+(3-2\nu)R_2^2\right]$$
With $\nu=0.3$ the solid cylinder’s maximum is $0.43\rho\omega^2R^2$, against $0.41\rho\omega^2R^2$ for the disc: little different.`,
      },
      {
        id: 'uniform-strength',
        title: 'Disc of uniform strength (variable thickness)',
        supplementary: true,
        body: md`If the thickness $t$ varies so that $\sigma_r=\sigma_\theta=\sigma$ everywhere, equilibrium of an element gives $\dfrac{dt}{dr}=-\dfrac{\rho\omega^2rt}{\sigma}$, so
$$t=t_0\,e^{-\rho\omega^2r^2/2\sigma}$$
where $t_0$ is the thickness at the centre. The disc is thickest at the hub and thins towards the rim (turbine rotors).

![Turbine disc of uniform strength 200 MPa at 10 000 rev/min: thickness 9.5 mm at the rim (r = 300 mm) rising to 63 mm at the shaft (computed, Ryder Ex 2).](diagram:disc-uniform)`,
      },
    ],
    keyPoints: [
      'Solid disc: σr = σθ = (3 + ν)ρω²R²/8 at the centre (maximum).',
      'Disc with a hole: σθ max at the hole = (ρω²/4)[(1 − ν)R₁² + (3 + ν)R₂²], about twice the solid value.',
      'Long cylinder: replace ν by ν/(1 − ν); solid maximum (3 − 2ν)/(1 − ν)·ρω²R²/8.',
      'Uniform strength: t = t₀ exp(−ρω²r²/2σ).',
    ],
    misconceptions: [
      'Use ω in rad/s and ρ in kg/m³ with radii in m to get stresses in Pa.',
      'Even a pin-hole at the centre doubles the maximum stress of a disc.',
    ],
    flashcards: [
      { id: 'fc-u6-r1', front: 'Maximum stress in a rotating solid disc?', back: '(3 + ν)ρω²R²/8, at the centre (radial = hoop).' },
      { id: 'fc-u6-r2', front: 'Maximum hoop stress in a rotating disc with a central hole?', back: '(ρω²/4)[(1 − ν)R₁² + (3 + ν)R₂²], at the hole.' },
      { id: 'fc-u6-r3', front: 'Thickness profile of a disc of uniform strength?', back: 't = t₀ exp(−ρω²r²/2σ).' },
    ],
    diagrams: ['disc-solid', 'disc-hollow', 'disc-uniform'],
  },
]

export const examples: WorkedExample[] = [
  {
    id: 'ex-u6-notes-thin',
    topicId: 'u6-thin',
    title: 'Stresses and maximum shear in a thin vessel',
    source: { kind: 'textbook', ref: 'Unit 6, Q.1', page: 21, book: 'notes' },
    difficulty: 1,
    statement: md`A thin pressure vessel has internal pressure 2 MPa, internal radius 200 mm and wall thickness 5 mm. Find (i) $\sigma_l$ and $\sigma_h$, (ii) $\tau_{max}$.

![Mohr’s circles for the wall (computed).](diagram:mohr-thin-cyl)`,
    given: ['p = 2 MPa, d = 400 mm, t = 5 mm'],
    find: ['σh, σl', 'τmax'],
    approach: md`Thin-cylinder formulas; then Mohr’s circles with $\sigma_3\approx0$.`,
    steps: [
      { label: 'Hoop', work: md`$\sigma_h=\dfrac{pd}{2t}=\dfrac{2(400)}{10}=80$ MPa.` },
      { label: 'Longitudinal', work: md`$\sigma_l=\dfrac{pd}{4t}=40$ MPa.` },
      { label: 'Shear', work: md`In-plane $\tau_{max}=\dfrac{80-40}{2}=20$ MPa (at 45° in the wall). Absolute $\tau_{max}=\dfrac{80-0}{2}=40$ MPa (out of plane, through the thickness).` },
    ],
    answer: md`$\sigma_h=80$ MPa, $\sigma_l=40$ MPa; $\tau_{max}=20$ MPa in-plane, 40 MPa absolute.`,
    concept: 'A thin-walled vessel is in biaxial tension; the absolute maximum shear uses σ₃ = 0.',
    checkNote: 'Computed; the slide leaves the answer blank.',
  },
  {
    id: 'ex-u6-p85',
    topicId: 'u6-thin',
    title: 'Tank with a spherical end cap (Dec 2025 Q8)',
    source: { kind: 'textbook', ref: 'Problem 8.5', page: 282 },
    difficulty: 2,
    statement: md`A cylindrical tank with a spherical end cap has an outer radius of 2 m and a wall thickness of 25 mm. It is pressurised to 1.5 MPa. Find the longitudinal and circumferential stresses in the cylinder, and the stress in the end cap.

![The tank: the cap meets the cylinder at 45° (Pytel Fig. P8.5).](diagram:thin-p85)`,
    given: ['r (outer) = 2 m, t = 25 mm, so r (inner) = 1.975 m', 'p = 1.5 MPa'],
    find: ['σc, σl', 'σ in the cap'],
    approach: md`Thin-wall formulas with the inner radius. For the cap use **its own** radius of curvature, which the figure fixes through the 45° angle.`,
    steps: [
      { label: 'Cylinder', work: md`$\sigma_c=\dfrac{pr}{t}=\dfrac{1.5(1975)}{25}=118.5$ MPa; $\sigma_l=\dfrac{pr}{2t}=59.3$ MPa.` },
      { label: 'Cap radius', work: md`The cap meets the wall where its radius makes 45° with the axis, so $R=\dfrac{r}{\sin45°}=1.975\sqrt2=2.793$ m.` },
      { label: 'Cap stress', work: md`$\sigma=\dfrac{pR}{2t}=\dfrac{1.5(2793)}{50}=83.8$ MPa.` },
      { label: 'If the cap were a hemisphere', work: md`$R=r$, and $\sigma=pr/2t=59.3$ MPa, equal to $\sigma_l$. Read the figure on the paper to decide which applies.` },
    ],
    answer: md`$\sigma_c=118.5$ MPa, $\sigma_l=59.3$ MPa; cap ≈ 84 MPa with Pytel’s 45° cap (59.3 MPa if hemispherical).`,
    concept: 'Stress in a spherical shell is pR/2t with R its own radius of curvature.',
    checkNote: 'Computed with the inner radius (Pytel allows either; the mean radius gives 119.3 / 59.6 / 84.3 MPa).',
  },
  {
    id: 'ex-u6-thick-notes',
    topicId: 'u6-thick',
    title: 'Maximum and minimum hoop stress in a thick pipe',
    source: { kind: 'textbook', ref: 'Unit 6, Q.1 (thick)', page: 38, book: 'notes' },
    difficulty: 1,
    statement: md`A thick-walled pipe of internal diameter 400 mm and thickness 100 mm contains fluid at 12 MPa. Find the maximum and minimum hoop stress, and the longitudinal stress if the ends are closed.

![Hoop and radial stress through the wall (computed).](diagram:lame-notes)`,
    given: ['ri = 200 mm, ro = 300 mm', 'pi = 12 MPa, po = 0'],
    find: ['σmax, σmin', 'σl'],
    approach: md`Lamé with $p=12$ at $x=200$ and $p=0$ at $x=300$.`,
    steps: [
      { label: 'Constants', work: md`$12=\dfrac{b}{200^2}-a$ and $0=\dfrac{b}{300^2}-a$. Subtracting: $b=864\,000$, $a=9.6$.` },
      { label: 'Hoop', work: md`$\sigma_{max}=\dfrac{864\,000}{200^2}+9.6=31.2$ MPa at the bore; $\sigma_{min}=\dfrac{864\,000}{300^2}+9.6=19.2$ MPa at the outside.` },
      { label: 'Longitudinal', work: md`$\sigma_l=\dfrac{12(200)^2}{300^2-200^2}=9.6$ MPa $=a$.` },
    ],
    answer: md`$\sigma_{max}=31.2$ MPa, $\sigma_{min}=19.2$ MPa; $\sigma_l=9.6$ MPa.`,
    concept: 'Lamé constants from the two boundary pressures; hoop stress largest at the bore.',
    checkNote: 'Matches the slides (31.2, 19.2 MPa); checked in CI.',
  },
  {
    id: 'ex-u6-2018',
    topicId: 'u6-thick',
    title: 'Thick cylinder: stresses, strains and increase of bore (Nov 2018 Q4 b)',
    source: { kind: 'generated' },
    difficulty: 2,
    statement: md`A closed-ended thick cylinder has outer radius 1 m and thickness 0.25 m, with internal pressure 5 MPa. Find the radial and circumferential stresses at the inner and outer radii, the radial and circumferential strains at the inner radius, and the increase in the inner radius. $E=200$ GPa, $\nu=0.3$.

![Stresses through the wall, ri = 750, ro = 1000 mm (computed).](diagram:lame-2018)`,
    given: ['ri = 750 mm, ro = 1000 mm', 'pi = 5 MPa, closed ends', 'E = 200 GPa, ν = 0.3'],
    find: ['σr, σc at ri and ro', 'εr, εc at ri', 'δri'],
    approach: md`Lamé constants, then the generalised Hooke’s law with $\sigma_r=-p$ and $\sigma_l=a$.`,
    steps: [
      { label: 'Constants', work: md`$a=\dfrac{5(750)^2}{1000^2-750^2}=6.429$ MPa, $b=a(1000)^2=6.429\times10^6$.` },
      { label: 'Stresses', work: md`At $r_i$: $\sigma_r=-5$ MPa, $\sigma_c=\dfrac{b}{750^2}+a=11.43+6.43=17.86$ MPa. At $r_o$: $\sigma_r=0$, $\sigma_c=2a=12.86$ MPa. Longitudinal $\sigma_l=a=6.43$ MPa.` },
      { label: 'Strains at ri', work: md`$\varepsilon_r=\dfrac{-5-0.3(17.86+6.43)}{200\,000}=-61.4\times10^{-6}$;
$\varepsilon_c=\dfrac{17.86+0.3(5)-0.3(6.43)}{200\,000}=87.1\times10^{-6}$.` },
      { label: 'Increase of bore', work: md`$\delta r_i=r_i\varepsilon_c=750(87.1\times10^{-6})=0.0654$ mm. (With open ends, 0.0726 mm.)` },
    ],
    answer: md`At $r_i$: $\sigma_r=-5$, $\sigma_c=17.86$ MPa; at $r_o$: 0 and 12.86 MPa. $\varepsilon_r=-61.4\times10^{-6}$, $\varepsilon_c=87.1\times10^{-6}$; $\delta r_i=0.065$ mm.`,
    concept: 'Thick-cylinder strains need all three stresses: hoop, radial (−p) and longitudinal.',
    checkNote: 'Computed by the cylinder solver; checked in CI.',
  },
  {
    id: 'ex-u6-2019',
    topicId: 'u6-thick',
    title: 'Thick cylinder: strains, change of radius and dilation (Nov 2019 Q4 b, Nov 2024 Q5 a)',
    source: { kind: 'generated' },
    difficulty: 2,
    statement: md`A thick cylinder has outer radius 0.5 m and thickness 0.1 m, with internal pressure 5 MPa. Find the radial and circumferential stresses at the inner and outer radii, the radial and tangential strains at the inner radius, the change in inner radius, and the dilation. $E=210$ GPa, $\nu=0.3$. Take the ends as closed.

![Stresses through the wall, ri = 400, ro = 500 mm (computed).](diagram:lame-2019)`,
    given: ['ri = 400 mm, ro = 500 mm', 'pi = 5 MPa', 'E = 210 GPa, ν = 0.3'],
    find: ['stresses', 'εr, εc at ri', 'δri', 'dilation'],
    approach: md`As in Nov 2018 Q4 b.`,
    steps: [
      { label: 'Constants', work: md`$a=\dfrac{5(400)^2}{500^2-400^2}=8.889$ MPa, $b=a(500)^2=2.222\times10^6$.` },
      { label: 'Stresses', work: md`At $r_i$: $\sigma_r=-5$, $\sigma_c=13.89+8.89=22.78$ MPa. At $r_o$: $\sigma_r=0$, $\sigma_c=17.78$ MPa. $\sigma_l=8.89$ MPa.` },
      { label: 'Strains at ri', work: md`$\varepsilon_r=\dfrac{-5-0.3(22.78+8.89)}{210\,000}=-69.0\times10^{-6}$; $\varepsilon_c=\dfrac{22.78+1.5-2.67}{210\,000}=102.9\times10^{-6}$; $\varepsilon_l=\dfrac{8.89-0.3(22.78-5)}{210\,000}=16.9\times10^{-6}$.` },
      { label: 'Change of radius', work: md`$\delta r_i=400(102.9\times10^{-6})=0.0412$ mm (0.0462 mm with open ends).` },
      { label: 'Dilation', work: md`Of the material, at every point: $\varepsilon_v=\dfrac{3a(1-2\nu)}{E}=50.8\times10^{-6}$. Of the bore volume: $2\varepsilon_c(r_i)+\varepsilon_l=222.8\times10^{-6}$. State which one you give.` },
    ],
    answer: md`$\sigma_c=22.78$ / 17.78 MPa, $\sigma_r=-5$ / 0. $\varepsilon_r=-69.0\times10^{-6}$, $\varepsilon_c=102.9\times10^{-6}$; $\delta r_i=0.041$ mm; dilation $50.8\times10^{-6}$ (material) or $222.8\times10^{-6}$ (bore).`,
    concept: 'Volumetric strain of an elastic solid: (1 − 2ν)(sum of normal stresses)/E.',
    checkNote: 'Computed; the papers do not say whether the ends are closed, so closed is assumed and the open-end values are given.',
  },
  {
    id: 'ex-u6-k243',
    topicId: 'u6-compound',
    title: 'Final stresses in a compound cylinder',
    source: { kind: 'textbook', ref: 'Example 24.3', page: 515, book: 'khurmi' },
    difficulty: 3,
    statement: md`A compound cylinder is made by shrinking a tube of 160 mm internal diameter and 20 mm thick over another tube of 160 mm external diameter and 20 mm thick. The radial pressure at the common surface after shrinking is 8 MPa. Find the final hoop stresses when the compound cylinder carries an internal pressure of 60 MPa.

![Final hoop stress across the compound wall (computed).](diagram:compound-k243)`,
    given: ['inner tube 60–80 mm, outer tube 80–100 mm', 'pj = 8 MPa, p = 60 MPa'],
    find: ['final hoop stress at 60, 80 (both tubes) and 100 mm'],
    approach: md`Shrinkage stresses in each tube, plus the stresses from 60 MPa on the whole wall 60–100 mm.`,
    steps: [
      { label: 'Shrinkage, inner tube', work: md`$0=\frac{b_1}{60^2}-a_1$, $8=\frac{b_1}{80^2}-a_1$: hoop $-36.57$ MPa at 60 and $-28.57$ MPa at 80.` },
      { label: 'Shrinkage, outer tube', work: md`$8=\frac{b_2}{80^2}-a_2$, $0=\frac{b_2}{100^2}-a_2$: hoop 36.44 MPa at 80 and 28.44 MPa at 100.` },
      { label: 'Working pressure', work: md`$60=\frac{b}{60^2}-a$, $0=\frac{b}{100^2}-a$: $a=33.75$, $b=337\,500$; hoop 127.5 (60), 86.48 (80), 67.5 (100) MPa.` },
      { label: 'Final', work: md`Inner tube: $127.5-36.57=90.9$ MPa at 60, $86.48-28.57=57.9$ MPa at 80. Outer tube: $86.48+36.44=122.9$ MPa at 80, $67.5+28.44=95.9$ MPa at 100.` },
    ],
    answer: md`Inner tube 90.9 → 57.9 MPa; outer tube 122.9 → 95.9 MPa. Without the shrink fit the bore would see 127.5 MPa.`,
    concept: 'Superpose the shrinkage stresses (tube by tube) and the working stresses (whole wall).',
    checkNote: 'Computed by the cylinder solver.',
  },
  {
    id: 'ex-u6-k244',
    topicId: 'u6-compound',
    title: 'Original difference of radii for a shrink fit',
    source: { kind: 'textbook', ref: 'Example 24.4', page: 519, book: 'khurmi' },
    difficulty: 2,
    statement: md`A compound cylinder is formed by shrinking a tube of external diameter 300 mm over a tube of internal diameter 150 mm. After shrinking, the junction diameter is 250 mm and the radial pressure there is 28 MPa. Find the original difference in radii at the junction. $E=200$ GPa.

![Hoop stress after shrinking (computed).](diagram:shrink-k244)`,
    given: ['ri = 75, rj = 125, ro = 150 mm', 'pj = 28 MPa, E = 200 GPa'],
    find: ['δ'],
    approach: md`Lamé in each tube; $\delta=\dfrac{r_j}{E}(\sigma_{outer}-\sigma_{inner})$ at the junction.`,
    steps: [
      { label: 'Inner tube', work: md`$0=\frac{b_1}{75^2}-a_1$, $28=\frac{b_1}{125^2}-a_1$: $a_1=-43.75$; hoop at 125 mm $=-59.5$ MPa.` },
      { label: 'Outer tube', work: md`$28=\frac{b_2}{125^2}-a_2$, $0=\frac{b_2}{150^2}-a_2$: $a_2=63.64$; hoop at 125 mm $=155.3$ MPa.` },
      { label: 'Difference', work: md`$\delta=\dfrac{125}{200\,000}(155.3+59.5)=0.134$ mm $=\dfrac{2(125)(63.64+43.75)}{200\,000}$.` },
    ],
    answer: md`$\delta=0.134$ mm (Khurmi: 0.13 mm).`,
    concept: 'The interference equals the difference of the two tubes’ hoop strains at the junction, times its radius.',
    checkNote: 'Matches Khurmi; checked in CI.',
  },
  {
    id: 'ex-u6-disc',
    topicId: 'u6-rotating',
    title: 'Rotating disc with a central hole',
    source: { kind: 'textbook', ref: 'Example 1', page: 289, book: 'ryder' },
    difficulty: 2,
    statement: md`A thin uniform steel disc, 250 mm diameter with a central hole of 50 mm diameter, runs at 10 000 rev/min. Find the maximum principal stress and the maximum shear stress. $\nu=0.3$, $\rho=7700$ kg/m³.

![Radial and hoop stress across the disc (computed).](diagram:disc-hollow)`,
    given: ['R₁ = 0.025 m, R₂ = 0.125 m', 'N = 10 000 rev/min, ω = 1047 rad/s', 'ν = 0.3, ρ = 7700 kg/m³'],
    find: ['σmax', 'τmax'],
    approach: md`Hoop stress at the hole is the largest; there $\sigma_r=0$, so $\tau_{max}=\sigma_\theta/2$.`,
    steps: [
      { label: 'Hoop at the hole', work: md`$\hat\sigma_\theta=\dfrac{7700(1047.2)^2}{4}\left[0.7(0.025)^2+3.3(0.125)^2\right]=110$ MPa.` },
      { label: 'Shear', work: md`The greatest difference $\sigma_\theta-\sigma_r$ is at the hole: $\tau_{max}=110/2=55$ MPa.` },
      { label: 'Compare', work: md`A solid disc of the same size has $\sigma_{max}=\dfrac{3.3}{8}\rho\omega^2R^2=54.4$ MPa: the hole doubles the stress.` },
    ],
    answer: md`$\sigma_{max}=110$ MPa (hoop, at the hole); $\tau_{max}=55$ MPa.`,
    concept: 'A central hole roughly doubles the peak stress of a rotating disc.',
    checkNote: 'Matches Ryder (110, 55 MPa); checked in CI.',
  },
  {
    id: 'ex-u6-uniform',
    topicId: 'u6-rotating',
    title: 'Turbine disc of uniform strength',
    source: { kind: 'textbook', ref: 'Example 2', page: 291, book: 'ryder' },
    difficulty: 2,
    statement: md`A turbine rotor disc is 0.6 m in diameter at the blade ring and keyed to a 50 mm diameter shaft. Its thickness at the rim is 9.5 mm. Find the thickness at the shaft for a uniform stress of 200 MPa at 10 000 rev/min. $\rho=7700$ kg/m³.

![Thickness profile of the disc (computed).](diagram:disc-uniform)`,
    given: ['rim r = 0.3 m, t = 9.5 mm', 'shaft r = 0.025 m', 'σ = 200 MPa, ω = 1047 rad/s'],
    find: ['t at the shaft'],
    approach: md`$t=Ae^{-\rho\omega^2r^2/2\sigma}$; the ratio of thicknesses removes $A$.`,
    steps: [
      { label: 'Exponent', work: md`$\dfrac{\rho\omega^2}{2\sigma}(0.3^2-0.025^2)=\dfrac{7700(1047.2)^2(0.0894)}{2(200\times10^6)}=1.89$.` },
      { label: 'Thickness', work: md`$t=9.5\,e^{1.89}=62.7$ mm.` },
    ],
    answer: md`$t\approx63$ mm at the shaft.`,
    concept: 'A disc of uniform strength thickens exponentially towards the hub.',
    checkNote: 'Matches Ryder (63 mm); the scan’s “50 mm” for the minimum thickness reads as 9.5 mm from the working. Checked in CI.',
  },
]

export const questions: Question[] = [
  {
    id: 'q-u6-mcq1',
    topicId: 'u6-thin',
    type: 'mcq',
    difficulty: 1,
    prompt: 'In a thin cylinder under internal pressure, the hoop stress is',
    options: ['equal to the longitudinal stress', 'half the longitudinal stress', 'twice the longitudinal stress', 'four times the longitudinal stress'],
    answer: 2,
    solution: md`$\sigma_c=pd/2t$ and $\sigma_l=pd/4t$ (Pytel §8.2).`,
    source: { kind: 'textbook', ref: '§8.2', page: 279 },
  },
  {
    id: 'q-u6-mcq2',
    topicId: 'u6-thin',
    type: 'mcq',
    difficulty: 1,
    prompt: 'The stress in a thin sphere of diameter d and thickness t under pressure p is',
    options: ['pd/2t', 'pd/4t', 'pd/8t', 'pd/t'],
    answer: 1,
    solution: md`$\sigma\pi dt=p\frac{\pi}{4}d^2$, so $\sigma=pd/4t$ (Pytel Eq. 8.3).`,
    source: { kind: 'textbook', ref: 'Eq. 8.3', page: 280 },
  },
  {
    id: 'q-u6-mcq3',
    topicId: 'u6-thick',
    type: 'mcq',
    difficulty: 1,
    prompt: 'In a thick cylinder with internal pressure only, the hoop stress is greatest at',
    options: ['the outer surface', 'the mean radius', 'the inner surface', 'it is uniform'],
    answer: 2,
    solution: md`$\sigma=b/x^2+a$ falls with radius, so it is largest at the bore.`,
    source: { kind: 'textbook', ref: '§24.3', page: 512, book: 'khurmi' },
  },
  {
    id: 'q-u6-water-main',
    topicId: 'u6-thin',
    type: 'numerical',
    difficulty: 1,
    prompt: 'A water main 80 cm in diameter contains water at a pressure head of 100 m. With the weight density of water 9810 N/m³, find the thickness of metal required if the permissible stress is 20 N/mm².',
    source: { kind: 'textbook', ref: 'Unit 6, slide 22', page: 22, book: 'notes' },
    solution: md`$p=wh=9810(100)=0.981\times10^6$ N/m² $=0.981$ MPa. The hoop stress governs:
$$t=\frac{pd}{2\sigma}=\frac{0.981(800)}{2(20)}=19.6\ \text{mm}$$

![Half-cylinder free body for the hoop stress (Pytel Fig. 8.1 b).](diagram:thin-cyl-fbd)`,
  },
  {
    id: 'q-u6-thickness',
    topicId: 'u6-thin',
    type: 'numerical',
    difficulty: 1,
    prompt: 'A thin cylinder of internal diameter 1.25 m contains fluid at 2 N/mm². Find the thickness needed if (i) the longitudinal stress must not exceed 30 N/mm² and (ii) the circumferential stress must not exceed 45 N/mm².',
    source: { kind: 'textbook', ref: 'Unit 6, slide 23', page: 23, book: 'notes' },
    solution: md`(i) $t=\dfrac{pd}{4\sigma_l}=\dfrac{2(1250)}{4(30)}=20.8$ mm. (ii) $t=\dfrac{pd}{2\sigma_c}=\dfrac{2(1250)}{2(45)}=27.8$ mm.

Both conditions must hold, so take the larger: $t=27.8$ mm.

![Thin cylinder: hoop and longitudinal cuts (Pytel Fig. 8.1).](diagram:thin-cyl-fbd)`,
  },
  {
    id: 'q-u6-p89',
    topicId: 'u6-thin',
    type: 'numerical',
    difficulty: 1,
    prompt: 'A cylindrical steel pressure vessel has a 400 mm inner radius and 8 mm walls. Find the change in the inner radius when it is pressurised to 1.2 MPa. E = 200 GPa, ν = 0.3.',
    source: { kind: 'textbook', ref: 'Problem 8.9', page: 282 },
    solution: md`$\sigma_c=\dfrac{pr}{t}=\dfrac{1.2(400)}{8}=60$ MPa, $\sigma_l=30$ MPa.
$$\varepsilon_c=\frac{60-0.3(30)}{200\,000}=255\times10^{-6},\qquad \delta r=400(255\times10^{-6})=0.102\ \text{mm}$$

![Mohr’s circles of a thin cylinder wall (computed).](diagram:mohr-thin-cyl)`,
  },
  {
    id: 'q-u6-deriv-volume',
    topicId: 'u6-thin',
    type: 'derivation',
    difficulty: 2,
    prompt: 'Show that the volumetric strain of a thin cylinder under internal pressure is (pd/4tE)(5 − 4ν).',
    source: { kind: 'textbook', ref: 'Unit 6, slides 24–26', page: 24, book: 'notes' },
    solution: md`With $\sigma_c=pd/2t$ and $\sigma_l=pd/4t$:
$$\varepsilon_c=\frac{\sigma_c-\nu\sigma_l}{E}=\frac{pd}{4tE}(2-\nu),\qquad \varepsilon_l=\frac{\sigma_l-\nu\sigma_c}{E}=\frac{pd}{4tE}(1-2\nu)$$
$V=\frac{\pi}{4}d^2L$, so $\dfrac{\delta V}{V}=2\dfrac{\delta d}{d}+\dfrac{\delta L}{L}=2\varepsilon_c+\varepsilon_l$:
$$\varepsilon_v=\frac{pd}{4tE}\left[2(2-\nu)+(1-2\nu)\right]=\frac{pd}{4tE}(5-4\nu)$$

![The two stresses on the wall element (Pytel Fig. 8.1 a).](diagram:thin-cyl-fbd)`,
  },
  {
    id: 'q-u6-deriv-lame',
    topicId: 'u6-thick',
    type: 'derivation',
    difficulty: 2,
    prompt: 'State the assumptions of Lamé’s theory and derive the expressions for radial pressure and hoop stress in a thick cylinder.',
    source: { kind: 'textbook', ref: 'Unit 6, slides 31–37', page: 31, book: 'notes' },
    solution: md`**Assumptions:** homogeneous, isotropic, linear-elastic material; plane sections remain plane, so the longitudinal strain is the same at every radius.

**Equilibrium** of half a ring of radius $x$, thickness $dx$, length $l$: $\sigma\cdot2dx\,l=p\cdot2xl-(p+dp)2(x+dx)l$, giving (neglecting $dp\,dx$)
$$\sigma=-p-x\frac{dp}{dx}\qquad(1)$$
**Compatibility:** $\varepsilon_l=\dfrac{\sigma_l}{E}-\dfrac{\nu}{E}(\sigma-p)$ is constant, so $\sigma-p=2a$. (2)

From (1) and (2): $2(p+a)=-x\dfrac{dp}{dx}$, so $\displaystyle\int\frac{dp}{p+a}=-2\int\frac{dx}{x}$, i.e. $\ln(p+a)=-2\ln x+\ln b$:
$$p=\frac{b}{x^2}-a,\qquad \sigma=\frac{b}{x^2}+a$$
$a$ and $b$ come from $p=p_i$ at $r_i$ and $p=p_o$ at $r_o$.

![Hoop and radial stress through a thick wall (computed).](diagram:lame-notes)`,
  },
  {
    id: 'q-u6-k242',
    topicId: 'u6-thick',
    type: 'numerical',
    difficulty: 2,
    prompt: 'A thick cylindrical shell of 150 mm internal diameter must withstand an internal pressure of 8 N/mm². Find the thickness needed if the permissible tensile stress is 20 N/mm².',
    source: { kind: 'textbook', ref: 'Example 24.2', page: 514, book: 'khurmi' },
    solution: md`At $x=75$ mm: $8=\dfrac{b}{75^2}-a$ and $20=\dfrac{b}{75^2}+a$. Adding: $b=14(5625)=78\,750$, and $a=6$.

At the outside $p=0$: $\dfrac{78\,750}{r_o^2}=6$, so $r_o=114.6$ mm.

Thickness $=114.6-75\approx40$ mm.

![Hoop stress falls from the bore to the outside (computed, similar wall).](diagram:lame-notes)`,
  },
  {
    id: 'q-u6-k245',
    topicId: 'u6-compound',
    type: 'numerical',
    difficulty: 2,
    prompt: 'A steel tube of 240 mm external diameter is shrunk onto another steel tube of 80 mm internal diameter. After shrinking, the diameter at the junction is 160 mm. Before shrinking, the difference of diameters at the junction was 0.08 mm. Find the radial pressure at the junction and the hoop stresses in the two tubes. E = 200 GPa.',
    source: { kind: 'textbook', ref: 'Example 24.5', page: 521, book: 'khurmi' },
    solution: md`Radii: inner tube 40–80 mm, outer tube 80–120 mm. Difference of radii $\delta=0.04$ mm. Let $p_j$ be the junction pressure.

- Inner tube ($p=0$ at 40, $p_j$ at 80): $a_1=-\tfrac43p_j$, hoop at 80 mm $=-\tfrac53p_j$.
- Outer tube ($p_j$ at 80, 0 at 120): $a_2=0.8p_j$, hoop at 80 mm $=2.6p_j$.

$$\delta=\frac{r_j}{E}(\sigma_{outer}-\sigma_{inner})=\frac{80}{200\,000}\left(2.6+\tfrac53\right)p_j=0.04\ \Rightarrow\ p_j=23.44\ \text{MPa}$$

Hoop stresses: inner tube $-62.5$ MPa at 40 mm and $-39.1$ MPa at 80 mm (compressive); outer tube 60.9 MPa at 80 mm and 37.5 MPa at 120 mm (tensile).

![Hoop stress after a shrink fit: compression in the inner tube, tension in the outer (computed, Khurmi Ex 24.4).](diagram:shrink-k244)`,
  },
  {
    id: 'q-u6-disc-solid',
    topicId: 'u6-rotating',
    type: 'numerical',
    difficulty: 1,
    prompt: 'A solid steel disc 250 mm in diameter rotates at 10 000 rev/min. Find the maximum stress and the hoop stress at the rim. ν = 0.3, ρ = 7700 kg/m³.',
    source: { kind: 'generated' },
    solution: md`$\omega=1047.2$ rad/s, $\rho\omega^2=8.444\times10^9$ N/m⁴.

- Centre: $\sigma_r=\sigma_\theta=\dfrac{3.3}{8}(8.444\times10^9)(0.125)^2=54.4$ MPa (the maximum).
- Rim: $\sigma_\theta=\dfrac{\rho\omega^2R^2}{8}(3.3-1.9)=\dfrac{1.4}{3.3}(54.4)=23.1$ MPa, with $\sigma_r=0$.

![Solid disc stresses (computed).](diagram:disc-solid)`,
  },
]

export const formulas: Formula[] = [
  {
    id: 'f-u6-thin',
    topicId: 'u6-thin',
    name: 'Thin cylinder and sphere',
    latex: '\\sigma_c=\\dfrac{pd}{2t},\\quad \\sigma_l=\\dfrac{pd}{4t};\\qquad \\text{sphere: }\\sigma=\\dfrac{pd}{4t}',
    vars: [
      { sym: 'd', meaning: 'internal diameter', unit: 'm' },
      { sym: 't', meaning: 'wall thickness', unit: 'm' },
    ],
    conditions: 't < d/20.',
    meaning: 'Membrane stresses from internal pressure.',
    important: true,
    ref: { chapter: 8, section: 'Eqs. 8.1–8.3', pages: '279–280' },
  },
  {
    id: 'f-u6-thin-strain',
    topicId: 'u6-thin',
    name: 'Thin vessels: strains',
    latex: '\\varepsilon_c=\\tfrac{pd}{4tE}(2-\\nu),\\ \\varepsilon_l=\\tfrac{pd}{4tE}(1-2\\nu),\\ \\varepsilon_v=\\tfrac{pd}{4tE}(5-4\\nu);\\quad \\text{sphere }\\varepsilon_v=\\tfrac{3pd}{4tE}(1-\\nu)',
    vars: [{ sym: '\\nu', meaning: 'Poisson’s ratio', unit: '' }],
    conditions: 'Closed thin cylinder; biaxial Hooke’s law.',
    meaning: 'Changes in diameter, length and volume.',
    important: true,
    ref: { book: 'notes', chapter: 6, pages: '24–30' },
  },
  {
    id: 'f-u6-lame',
    topicId: 'u6-thick',
    name: 'Lamé’s equations',
    latex: 'p=\\dfrac{b}{x^2}-a,\\qquad \\sigma=\\dfrac{b}{x^2}+a',
    vars: [
      { sym: 'p', meaning: 'radial pressure (compression positive)', unit: 'Pa' },
      { sym: '\\sigma', meaning: 'hoop stress (tension positive)', unit: 'Pa' },
    ],
    conditions: 'a, b from p = pi at ri and p = po at ro.',
    meaning: 'Stresses through the wall of a thick cylinder.',
    important: true,
    ref: { book: 'notes', chapter: 6, pages: '36–37' },
  },
  {
    id: 'f-u6-thick-long',
    topicId: 'u6-thick',
    name: 'Thick cylinder: longitudinal stress and peak hoop stress',
    latex: '\\sigma_l=\\dfrac{p_ir_i^2-p_or_o^2}{r_o^2-r_i^2},\\qquad \\sigma_{max}=p_i\\dfrac{r_o^2+r_i^2}{r_o^2-r_i^2}\\ (p_o=0)',
    vars: [{ sym: 'r_i,r_o', meaning: 'inner and outer radii', unit: 'm' }],
    conditions: 'Closed ends for σl.',
    meaning: 'σl is uniform; the hoop stress peaks at the bore.',
    ref: { book: 'notes', chapter: 6, pages: '32' },
  },
  {
    id: 'f-u6-shrink',
    topicId: 'u6-compound',
    name: 'Shrink fit: difference of radii',
    latex: '\\delta=\\dfrac{r_j}{E}\\left(\\sigma_{\\text{outer}}-\\sigma_{\\text{inner}}\\right)_{r_j}=\\dfrac{2r_j(a_2-a_1)}{E}',
    vars: [{ sym: 'r_j', meaning: 'junction radius', unit: 'm' }],
    conditions: 'Both tubes of the same material.',
    meaning: 'Interference needed for a given junction pressure.',
    ref: { book: 'khurmi', chapter: 24, section: '§24.5', pages: '518–519' },
  },
  {
    id: 'f-u6-disc',
    topicId: 'u6-rotating',
    name: 'Rotating disc',
    latex: '\\text{solid: }\\hat\\sigma=\\tfrac{3+\\nu}{8}\\rho\\omega^2R^2;\\quad \\text{hole: }\\hat\\sigma_\\theta=\\tfrac{\\rho\\omega^2}{4}\\left[(1-\\nu)R_1^2+(3+\\nu)R_2^2\\right]',
    vars: [
      { sym: '\\rho', meaning: 'density', unit: 'kg/m³' },
      { sym: '\\omega', meaning: 'angular speed', unit: 'rad/s' },
    ],
    conditions: 'Thin disc of uniform thickness.',
    meaning: 'Peak stress at the centre (solid) or at the hole.',
    important: true,
    ref: { book: 'ryder', chapter: 16, section: '§16.2–16.3', pages: '288–289' },
  },
  {
    id: 'f-u6-cylinder-rot',
    topicId: 'u6-rotating',
    name: 'Long rotating cylinder',
    latex: '\\text{solid: }\\hat\\sigma=\\dfrac{3-2\\nu}{1-\\nu}\\cdot\\dfrac{\\rho\\omega^2R^2}{8}',
    vars: [{ sym: 'R', meaning: 'outer radius', unit: 'm' }],
    conditions: 'Axial strain constant; disc results with ν → ν/(1 − ν).',
    meaning: 'Maximum stress at the axis.',
    ref: { book: 'ryder', chapter: 16, section: '§16.4', pages: '289–290' },
  },
  {
    id: 'f-u6-uniform',
    topicId: 'u6-rotating',
    name: 'Disc of uniform strength',
    latex: 't=t_0\\,e^{-\\rho\\omega^2r^2/2\\sigma}',
    vars: [{ sym: 't_0', meaning: 'thickness at the centre', unit: 'm' }],
    conditions: 'σr = σθ = σ at all radii.',
    meaning: 'Thickness profile of a disc of variable thickness.',
    ref: { book: 'ryder', chapter: 16, section: '§16.5', pages: '291' },
  },
]
