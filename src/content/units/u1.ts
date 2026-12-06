import type { Formula, Question, Topic, WorkedExample } from '../types'

const md = String.raw

/* =============================================================================
 * UNIT 1 · Simple stresses and strains
 * Source: Pytel & Kiusalaas, Mechanics of Materials 2nd ed. Ch. 1 and Ch. 2 (printed pages).
 * Ch. 1 §1.2–1.3 (stress), Ch. 2 §2.2–2.6 (strain, compound bars, temperature) and
 * Ch. 12 §12.2–12.3 (strain energy, sudden and impact loads).
 * ========================================================================== */

export const topics: Topic[] = [
  {
    id: 'u1-axial-stress',
    unitId: 'u1',
    title: 'Stress, axial loading, Saint Venant and inclined planes',
    summary:
      'Internal forces and the definition of stress, the normal stress P/A in an axially loaded bar, Saint Venant’s principle, and the normal and shear stress on an inclined plane.',
    syllabusPhrases: [
      'Concept of stress and strain',
      'stress and strains in bars subjected to axial loading, stress produced',
      'Saint Venant’s principle (listed under Unit 2)',
    ],
    coverage: 'full',
    refs: [{ chapter: 1, section: '§1.2–1.3', pages: '2–8' }],
    sections: [
      {
        id: 'internal-forces',
        title: 'Internal forces and the definition of stress (§1.2)',
        body: md`Mechanics of materials starts where statics stops. Statics treats the body as rigid and finds the **external** reactions. Here we cut the body, draw the free-body diagram of one side, and find the **internal** force system on the cut section. It reduces to a force $R$ and a couple $C^R$ at the centroid, and each is split into a component normal to the section and one in its plane:

- **P**, the normal force, which stretches or shortens the bar.
- **V**, the shear force, which slides one part of the bar over the other.
- **T**, the twisting moment (torque).
- **M**, the bending moment.

![Deformations produced by the components of internal force and couple: elongation (P), shear (V), twisting (T) and bending (M) (Pytel Fig. 1.4).](diagram:internal-deformations)

The resultant alone does not decide whether a member fails. What matters is how the force is spread over the section, so we define the **force intensity** at a point, called **stress**:
$$\sigma=\lim_{\Delta A\to 0}\frac{\Delta P}{\Delta A}=\frac{dP}{dA},\qquad \tau=\lim_{\Delta A\to 0}\frac{\Delta V}{\Delta A}=\frac{dV}{dA}$$
$\sigma$ acts **normal** to the section and $\tau$ acts **in** it. For a uniform distribution they reduce to $\sigma=P/A$ and $\tau=V/A$; otherwise those are the *average* stresses.

![Normal and shear stress at a point O of a cross section: the stress vector splits into sigma (along the normal) and tau (in the plane) (Pytel Fig. 1.5).](diagram:stress-components)

> [!DEF] Stress
> Internal force per unit area. Unit: pascal, $1\ \text{Pa}=1\ \text{N/m}^2$; in practice MPa $=10^6$ Pa $=1$ N/mm². Tensile stress is positive, compressive negative. There is no simple sign rule for shear stress yet.`,
      },
      {
        id: 'axial-and-saint-venant',
        title: 'Axially loaded bars and Saint Venant’s principle (§1.3a–b)',
        body: md`A load whose resultant passes through the **centroid** of the cross section is an axial (centroidal) load. For a bar of constant area $A$ under axial force $P$:
$$\sigma=\frac{P}{A}$$

![A bar loaded axially by (a) a uniformly distributed load of intensity p and (b) a statically equivalent centroidal force P = pA (Pytel Fig. 1.6).](diagram:axial-load)

The two loadings in the figure are statically equivalent but the stress near the ends is **not** the same. A concentrated force produces a high, uneven stress close to its point of application, and the stress evens out to $P/A$ a short distance away. For a thin strip of width $b$, at $2.5b$ from the loaded end the peak stress is within 0.2 % of $P/A$.

![Normal stress in a strip loaded by a concentrated force: peak 2.58 P/A at 0.5b, 1.15 P/A at 1.5b and 1.002 P/A at 2.5b from the load (Pytel Fig. 1.7).](diagram:strip-stress)

> [!DEF] Saint Venant’s principle
> The difference between the effects of two different but statically equivalent loads becomes very small at sufficiently large distances from the load.

The same holds for an abrupt change of cross section: a groove disturbs the stress only near the groove.

![A grooved bar: the stress is disturbed only near the groove, with peak 1.60 P/A at the groove, and returns to P/A away from it (Pytel Fig. 1.8).](diagram:grooved-bar)

This is why we may replace loads by their resultants, ignore small holes and grooves, and still use $P/A$ on sections away from the ends and from sudden changes.

> [!EXAM] How to find the stress in an axially loaded member
> 1. Find the external reactions from the free-body diagram of the whole body, if needed.
> 2. Cut a section through the member and draw the FBD of one segment. $\Sigma F=0$ along the axis gives $P$ (tension positive).
> 3. Compute $\sigma=P/A$ using the area **at that section**. Lengths and the material do not enter.
> 4. Compare with the allowable (working) stress $\sigma_w$.

> [!WARN] The axial force changes where the load or the area changes
> A bar with several loads has a different $P$ in each segment, and a stepped bar a different $A$. Compute the stress segment by segment and draw the axial force diagram first.`,
      },
      {
        id: 'inclined-planes',
        title: 'Stresses on an inclined plane; complementary stresses (§1.3c)',
        body: md`An axial load also produces **shear** stress, on planes that are not perpendicular to the axis. Cut the bar along a plane $a$–$a$ at angle $\theta$ to the cross section. The inclined area is $A/\cos\theta$. The segment is a two-force body, so the internal force on the plane is still $P$, which resolves into $P\cos\theta$ (normal) and $P\sin\theta$ (shear):

![Stresses on an inclined section: (a) the cut a-a at angle theta, with area A/cos theta; (b) free-body diagram with P resolved into P cos theta and P sin theta; (c) the resulting stresses sigma and tau (Pytel Fig. 1.9).](diagram:inclined-plane)

$$\sigma_\theta=\frac{P\cos\theta}{A/\cos\theta}=\frac{P}{A}\cos^2\theta,\qquad \tau_\theta=\frac{P\sin\theta}{A/\cos\theta}=\frac{P}{2A}\sin 2\theta$$

- The **maximum normal stress** is $P/A$, on the cross section ($\theta=0$), where $\tau=0$.
- The **maximum shear stress** is $P/2A$, on planes at $\theta=45^\circ$.

Replacing $\theta$ by $\theta+90^\circ$ gives the stresses on the perpendicular plane $a'$–$a'$:
$$\sigma'=\frac{P}{A}\sin^2\theta,\qquad \tau'=-\frac{P}{2A}\sin 2\theta=-\tau$$

![Complementary stresses on two mutually perpendicular planes, drawn on a small element (Pytel Fig. 1.10).](diagram:complementary-stress)

> [!DEF] Complementary shear stress
> Shear stresses on two mutually perpendicular planes have the same magnitude and opposite sense, $\tau'=-\tau$. The two normal stresses add up to the same value, $\sigma+\sigma'=P/A$, for every $\theta$.

> [!NOTE] Why this matters later
> This is the simplest case of stress transformation. In Unit 2 the same idea gives principal stresses, Mohr’s circle and the failure theories. A brittle material loaded in tension can fail on the 45° plane because shear, not tension, is what limits it.`,
      },
    ],
    derivations: [
      {
        id: 'd-u1-inclined',
        title: 'Stresses on an inclined plane of an axially loaded bar',
        goal: md`Show that on a plane at angle $\theta$ to the cross-section, $\sigma_\theta=\dfrac{P}{A}\cos^2\theta$ and $\tau_\theta=\dfrac{P}{2A}\sin2\theta$.`,
        assumptions: ['Prismatic bar, axial load P, away from the ends (Saint-Venant)', 'Stress uniform on the cut plane'],
        steps: [
          { math: String.raw`A_\theta=\frac{A}{\cos\theta}`, why: md`The cut at angle $\theta$ to the cross-section is longer, so its area is larger (Pytel Fig. 1.9).` },
          { math: String.raw`P_n=P\cos\theta,\qquad P_t=P\sin\theta`, why: md`Resolve $P$ normal and tangential to the cut plane (free body of one part).` },
          { math: String.raw`\sigma_\theta=\frac{P\cos\theta}{A/\cos\theta}=\frac{P}{A}\cos^2\theta`, why: md`Normal stress = normal force over inclined area.` },
          { math: String.raw`\tau_\theta=\frac{P\sin\theta}{A/\cos\theta}=\frac{P}{A}\sin\theta\cos\theta=\frac{P}{2A}\sin2\theta`, why: md`Shear stress = tangential force over inclined area; $\sin2\theta=2\sin\theta\cos\theta$.` },
          { math: String.raw`\sigma_{max}=\frac{P}{A}\ (\theta=0),\qquad \tau_{max}=\frac{P}{2A}\ (\theta=45^\circ)`, why: 'Differentiate: the largest shear stress is half the axial stress, on 45° planes.' },
        ],
        result: String.raw`\sigma_\theta=\dfrac{P}{A}\cos^2\theta,\qquad \tau_\theta=\dfrac{P}{2A}\sin2\theta`,
        ref: { chapter: 1, section: '§1.6', pages: '20–24' },
      },
    ],
    keyPoints: [
      'Stress = internal force per unit area: σ = dP/dA (normal), τ = dV/dA (shear). Uniform case σ = P/A, τ = V/A.',
      'The internal force on a cut section resolves into P (normal), V (shear), T (torque) and M (bending moment).',
      'Axial stress σ = P/A uses the area at the section and the force in that segment: draw the axial force diagram first.',
      'Saint Venant: statically equivalent loads give the same stress at a sufficient distance from the load (about 2.5 × width for a strip). P/A is valid away from loads and abrupt changes of section.',
      'On a plane at θ to the cross section: σθ = (P/A)cos²θ and τθ = (P/2A) sin 2θ.',
      'σmax = P/A at θ = 0. τmax = P/2A at θ = 45°. Complementary shear stresses are equal and opposite, τ′ = −τ.',
    ],
    misconceptions: [
      'Stress does not depend on the material or on the length of a segment. Only P and A decide σ = P/A.',
      'θ in Pytel is the angle between the inclined plane and the cross section, so the plane’s normal is also at θ to the bar axis. Do not swap sin and cos.',
    ],
    flashcards: [
      { id: 'fc-u1-as1', front: 'Define stress and its units.', back: 'Internal force per unit area, σ = dP/dA (normal) and τ = dV/dA (shear). Pa = N/m², usually MPa = N/mm².' },
      { id: 'fc-u1-as2', front: 'State Saint Venant’s principle.', back: 'Statically equivalent loads give almost the same effect at a sufficiently large distance from where they act.' },
      { id: 'fc-u1-as3', front: 'Stress on an inclined plane at angle θ in an axially loaded bar?', back: 'σ = (P/A)cos²θ, τ = (P/2A) sin 2θ.' },
      { id: 'fc-u1-as4', front: 'Where is the shear stress maximum in an axially loaded bar, and how large?', back: 'On planes at 45° to the axis; τmax = P/2A, which is half the maximum normal stress.' },
      { id: 'fc-u1-as5', front: 'What are complementary shear stresses?', back: 'Shear stresses on mutually perpendicular planes: equal in magnitude, opposite in sense, τ′ = −τ.' },
    ],
    diagrams: ['internal-deformations', 'stress-components', 'axial-load', 'strip-stress', 'grooved-bar', 'inclined-plane', 'complementary-stress'],
  },
  {
    id: 'u1-strain',
    unitId: 'u1',
    title: 'Strain, the stress–strain diagram, Hooke’s law and axial deformation',
    summary:
      'Normal strain, the tension test and the stress–strain diagram of mild steel, Hooke’s law, Young’s modulus and Poisson’s ratio, working stress and factor of safety, and the elongation PL/EA of bars.',
    syllabusPhrases: ['Concept of stress and strain', 'stress and strain diagram, Hooke’s law, Young’s modulus, Poisson’s ratio', 'stress and strains in bars subjected to axial loading'],
    coverage: 'full',
    highlighted: true,
    refs: [
      { chapter: 2, section: '§2.2–2.3', pages: '32–40' },
      { chapter: 2, section: '§2.4', pages: '47–48' },
    ],
    sections: [
      {
        id: 'strain',
        title: 'Normal strain (§2.2a)',
        body: md`Strain describes the **geometry** of deformation, whatever causes it (load, temperature, or both). The normal strain is the elongation per unit length:
$$\varepsilon=\frac{\delta}{L}\qquad\text{or, at a point,}\qquad \varepsilon=\frac{d\delta}{dx}$$
It is dimensionless (often written mm/mm or µε). Elongation is positive, shortening negative. When the strain varies along the bar, $\delta=\int_0^L\varepsilon\,dx$.`,
      },
      {
        id: 'diagram',
        title: 'Tension test and the stress–strain diagram of mild steel (§2.2b)',
        body: md`A specimen is pulled slowly in a testing machine; load and the elongation of a gauge length are recorded and converted to **nominal** stress $\sigma=P/A_0$ and strain $\varepsilon=\delta/L_0$ (original area and length).

![Stress–strain diagram of structural (mild) steel from the tension test (Pytel Fig. 2.3).](diagram:stress-strain)

Points on the curve, in order:
- **Proportional limit**: the end of the straight line. Up to here **Hooke’s law** holds: $\sigma=E\varepsilon$, with $E$ Young’s modulus (≈ 200 GPa for steel).
- **Elastic limit**: the largest stress after which the specimen returns to its original length. Slightly above the proportional limit and usually taken equal to it. Beyond it a **permanent set** remains.
- **Yield point**: the curve becomes almost flat and the material stretches with no increase in load. Only structural steel shows a clear yield point; for other materials the yield stress is found by the **0.2 % offset** method.
- **Ultimate stress**: the highest point of the nominal curve.
- **Rupture**: the nominal rupture stress is lower than the ultimate, because the cross-section **necks** before breaking. The true rupture stress, on the necked area, is higher.

![The 0.2 % offset method for materials with no clear yield point (Pytel Fig. 2.5).](diagram:offset-yield)

**Working stress and factor of safety (§2.2c):** $\sigma_w=\sigma_{yp}/N$ or $\sigma_{ult}/N$. The yield stress is the basis for structural steel; the ultimate stress for brittle materials.`,
      },
      {
        id: 'poisson',
        title: 'Poisson’s ratio (§2.4)',
        body: md`A bar stretched axially gets thinner. Within the elastic range the lateral strain is a fixed fraction of the axial strain:
$$\nu=-\frac{\varepsilon_{\text{lateral}}}{\varepsilon_{\text{axial}}}$$
For most metals $\nu$ lies between 0.25 and 0.33; it cannot exceed 0.5 (above that the volume would shrink under tension). For uniaxial stress $\sigma$: $\varepsilon_x=\sigma/E$, $\varepsilon_y=\varepsilon_z=-\nu\sigma/E$. The full three-dimensional relation (generalised Hooke’s law) and $E=2G(1+\nu)$, $E=3K(1-2\nu)$ are in Unit 2.`,
      },
      {
        id: 'axial-deformation',
        title: 'Deformation of axially loaded bars (§2.3)',
        body: md`For a bar of constant $P$, $E$ and $A$ over its length:
$$\delta=\frac{PL}{EA}$$
For several segments add the contributions, $\delta=\sum\frac{PL}{EA}$, with $P$ the internal force in each segment from its free-body diagram (tension positive). If $P$ or $A$ varies continuously, $\delta=\int_0^L\frac{P}{EA}\,dx$.

**Bars supporting a rigid member.** Find the force in each rod from equilibrium, the elongation of each rod from $PL/EA$, and then the displacement of the rigid member from geometry. Displacements are small, so a rotating member moves along a straight line perpendicular to itself.

![Bar fixed at one end with 1 kN at its middle (Nov 2024 Q1 a): only the loaded half carries force (computed).](diagram:bar-2024)`,
      },
    ],
    keyPoints: [
      'ε = δ/L; σ = Eε up to the proportional limit (Hooke’s law).',
      'Mild steel curve: proportional limit → elastic limit → yield point → ultimate → rupture (necking).',
      'Poisson’s ratio ν = −ε_lateral/ε_axial, 0 ≤ ν ≤ 0.5.',
      'δ = PL/EA for each segment; add segments with signs.',
      'Working stress = yield (or ultimate) stress / factor of safety.',
    ],
    misconceptions: [
      'Nominal stress uses the original area, which is why the nominal curve falls after the ultimate point.',
      'The elastic limit and the proportional limit are different points, though usually taken as equal.',
      'In δ = ΣPL/EA use the internal force of each segment, not the applied load.',
    ],
    flashcards: [
      { id: 'fc-u1-st1', front: 'State Hooke’s law.', back: 'Within the proportional limit stress is proportional to strain: σ = Eε.' },
      { id: 'fc-u1-st2', front: 'Define Poisson’s ratio.', back: 'ν = −(lateral strain)/(axial strain) under uniaxial stress; 0.25–0.33 for metals.' },
      { id: 'fc-u1-st3', front: 'Elongation of a prismatic bar under axial load?', back: 'δ = PL/EA.' },
      { id: 'fc-u1-st4', front: 'Why is the nominal rupture stress of mild steel below its ultimate stress?', back: 'Necking reduces the area before fracture, but nominal stress divides by the original area.' },
      { id: 'fc-u1-st5', front: 'What is the 0.2 % offset yield stress?', back: 'Where a line parallel to the initial slope, starting at ε = 0.002, cuts the curve: the yield stress of materials with no clear yield point.' },
    ],
    diagrams: ['stress-strain', 'offset-yield', 'bar-2024', 'wires-2022'],
  },
  {
    id: 'u1-indeterminate',
    unitId: 'u1',
    title: 'Compound bars, temperature and pre-strain (statically indeterminate bars)',
    summary:
      'Equilibrium, compatibility and Hooke’s law for compound bars and rigid bars on several rods; thermal strain and thermal stress; lack of fit (pre-strain).',
    syllabusPhrases: ['stress produced In compound bars subject to axial loading', 'Temperature and pre-strain effects'],
    coverage: 'full',
    highlighted: true,
    refs: [
      { chapter: 2, section: '§2.5', pages: '54–58' },
      { chapter: 2, section: '§2.6', pages: '63–67' },
    ],
    sections: [
      {
        id: 'method',
        title: 'Equilibrium + compatibility + Hooke’s law (§2.5)',
        body: md`When there are more unknown forces than independent equilibrium equations, the problem is **statically indeterminate**. The extra equations come from geometry, the **compatibility** of the deformations with the supports. Pytel’s procedure:

1. Draw the free-body diagrams and write the **equilibrium** equations.
2. Write the **compatibility** equations from a sketch of the (exaggerated) deformation.
3. Use **Hooke’s law**, $\delta=PL/EA$, to put the compatibility equations in terms of forces.
4. Solve the two sets together.

**Compound bar** (two materials side by side, same length, loaded through a rigid plate): compatibility is $\delta_1=\delta_2$, i.e. $\sigma_1/E_1=\sigma_2/E_2$, so
$$\sigma_1=\frac{E_1}{E_2}\sigma_2,\qquad P=\sigma_1A_1+\sigma_2A_2$$
The stiffer material carries the higher stress. With allowable stresses, check which one reaches its limit first: you cannot put both allowables in the equilibrium equation.

![Concrete post reinforced with four steel bars (Pytel SP 2.7): (a) the post; (b) free-body diagram.](diagram:sp-concrete)

**Rigid bar on several rods:** the bar rotates (or drops) as a rigid body, so the rod elongations are proportional to their distances from the pivot.

![Rigid bar pinned at A, held by a steel and a bronze rod (Pytel SP 2.10): (a) loading; (b) FBD; (c) deformation.](diagram:sp-rigid-rods)`,
      },
      {
        id: 'thermal',
        title: 'Thermal stress (§2.6)',
        body: md`A temperature change $\Delta T$ produces the strain $\varepsilon_T=\alpha\,\Delta T$ in every direction, and a length change $\delta_T=\alpha\,\Delta T\,L$. If the bar is free, there is strain but no stress. If it is restrained, forces develop: the **thermal stresses**.

Procedure for the compatibility equation: remove the constraint and let the thermal deformation happen freely; apply the forces needed to restore the constraint; equate the deformations on the sketch.

For a bar held between rigid walls: $\delta_T=\delta_P$, so $\alpha\Delta TL=\sigma L/E$ and
$$\sigma=E\alpha\,\Delta T$$
independent of the length. If the walls yield by $\Delta$: $\sigma=E\left(\alpha\Delta T-\dfrac{\Delta}{L}\right)$.

![Steel rod between walls, cooled 40 °C (Pytel SP 2.11): (a) the rod; (b)–(c) free contraction and the force to restore it; (d)–(e) with the walls moving Δ.](diagram:sp-thermal-rod)

![Rigid block on two steel rods and one bronze rod, heated (Pytel SP 2.12): (a) set-up; (b) deformation; (c) FBD.](diagram:sp-thermal-block)`,
      },
      {
        id: 'prestrain',
        title: 'Pre-strain (lack of fit)',
        body: md`If a member is made too long or too short by a small amount $\Delta$ and forced into place, it is **pre-strained**: stresses exist with no load. The analysis is the same as for temperature, with the misfit $\Delta$ in place of $\alpha\Delta TL$ in the compatibility equation (Pytel SP 2.9: a copper rod 0.005 in. longer than its tube, $\delta_{cu}=\delta_{al}+0.005$).

A ring shrunk onto a shaft is the same idea in the hoop direction: the misfit in circumference, divided by the circumference, is the hoop strain.

![Thin ring heated, slipped onto a rigid cylinder and cooled (Nov 2022 Q5 a).](diagram:ring-2022)`,
      },
    ],
    keyPoints: [
      'Indeterminate: equilibrium + compatibility + Hooke’s law.',
      'Compound bar: equal strains, σ₁/E₁ = σ₂/E₂; P = σ₁A₁ + σ₂A₂.',
      'Thermal strain ε = αΔT; fully restrained bar: σ = EαΔT, independent of L.',
      'Yielding supports: σ = E(αΔT − Δ/L).',
      'Pre-strain: the misfit enters the compatibility equation like a thermal deformation.',
    ],
    misconceptions: [
      'Do not put both allowable stresses into the equilibrium equation of a compound bar; the strains must be equal.',
      'A free bar heated has thermal strain but zero stress.',
      'Assume all rod forces tensile; a negative answer means compression.',
    ],
    flashcards: [
      { id: 'fc-u1-in1', front: 'Three sets of equations for a statically indeterminate bar problem?', back: 'Equilibrium, compatibility (geometry of deformation), Hooke’s law (δ = PL/EA).' },
      { id: 'fc-u1-in2', front: 'Stress in a bar fully restrained against a temperature rise ΔT?', back: 'σ = EαΔT (compressive), independent of length.' },
      { id: 'fc-u1-in3', front: 'Compatibility condition of a compound bar?', back: 'Equal deformation: δ₁ = δ₂, i.e. σ₁/E₁ = σ₂/E₂ for equal lengths.' },
    ],
    diagrams: ['sp-concrete', 'sp-rigid-rods', 'wires-2024', 'sp-thermal-rod', 'sp-thermal-block', 'ring-2022'],
  },
  {
    id: 'u1-energy',
    unitId: 'u1',
    title: 'Strain energy; sudden and impact loads',
    summary:
      'Work and strain energy of an axially loaded bar, gradually applied, suddenly applied and impact loads, the impact factor, and the moduli of resilience and toughness.',
    syllabusPhrases: ['Strain Energy: Strain Energy due to axial loads', 'stresses due to sudden and impact loads'],
    coverage: 'full',
    highlighted: true,
    refs: [
      { chapter: 12, section: '§12.2a–b', pages: '426–427' },
      { chapter: 12, section: '§12.3', pages: '437–442' },
    ],
    sections: [
      {
        id: 'strain-energy',
        title: 'Work and strain energy (§12.2a–b)',
        body: md`A force applied **gradually** to an elastic body grows from 0 to $P$ while its point moves through $\delta$, so the work done is the area under the straight line:
$$U=\tfrac12P\delta$$
This work is stored as **strain energy** and returned when the load is removed. For a bar, $\delta=PL/EA$:
$$U=\frac{P^2L}{2EA}=\frac{\sigma^2}{2E}\,(AL)$$
so the energy per unit volume is $\sigma^2/2E$. For several segments, add $P^2L/2EA$ over the segments; for varying $P$ or $A$, $U=\int_0^L\frac{P^2\,dx}{2EA}$.

![Bar fixed at both ends with 1 kN at its middle (Nov 2019 Q1 b): one half in tension, the other in compression (computed).](diagram:bar-2019)`,
      },
      {
        id: 'impact',
        title: 'Sudden and impact loads (§12.3)',
        body: md`**Assumptions:** stresses stay below the proportional limit, the mass does not rebound, and no energy is lost. The real stresses are therefore somewhat lower.

A mass $m$ falls through $h$ onto a spring (or an elastic body) of stiffness $k$. At the maximum deflection the speed is zero, so the work done by gravity equals the energy stored:
$$mg(h+\delta_{max})=\tfrac12k\delta_{max}^2$$
With the static deflection $\delta_s=mg/k$:
$$\delta_{max}=n\,\delta_s,\qquad n=1+\sqrt{1+\frac{2h}{\delta_s}}$$
$n$ is the **impact factor**; it multiplies the static deflection, force and stress.

- **Suddenly applied load** ($h=0$): $n=2$. The stress is twice the gradually applied value.
- **Large drop** ($h\gg\delta_s$): $n\approx\sqrt{2h/\delta_s}$. For a rod hit at its end, $\sigma_{max}=\sqrt{\dfrac{2Eh\,mg}{AL}}$: impact stress falls with a lower $E$ and a larger volume $AL$, unlike static stress.

![(a) Mass about to fall onto a spring; (b) at the maximum deflection (Pytel Fig. 12.6).](diagram:impact-spring)

![Collar falling onto the stop of a rod (Pytel Fig. 12.7).](diagram:impact-rod)

![Impact factor against drop height (computed): n = 2 for a sudden load, √(2h/δs) for large drops.](diagram:impact-factor)`,
      },
      {
        id: 'resilience',
        title: 'Modulus of resilience and toughness (§12.3d)',
        body: md`- **Modulus of resilience** $U_r$: the energy per unit volume a material absorbs without permanent deformation, the area under the curve up to yield: $U_r=\dfrac{\sigma_{yp}^2}{2E}$.
- **Modulus of toughness** $U_t$: the energy per unit volume to rupture, the whole area under the curve.

Ductile materials have far more toughness, which is why they are chosen for shock loads.

![The areas equal to the modulus of resilience Ur and toughness Ut (Pytel Fig. 12.8).](diagram:resilience)`,
      },
    ],
    derivations: [
      {
        id: 'd-u1-impact',
        title: 'Impact factor for a falling weight on a bar (stress and deflection)',
        goal: md`A weight $W$ falls through $h$ onto a collar at the end of a vertical bar. Show $\sigma_{max}=\sigma_s\left[1+\sqrt{1+\dfrac{2h}{\delta_s}}\right]$, and $2\sigma_s$ for a suddenly applied load.`,
        assumptions: ['Elastic bar, no rebound, no energy lost to the collar or air', 'Bar mass negligible'],
        steps: [
          { math: String.raw`W(h+\delta)=\tfrac12P\delta=\frac{\sigma^2}{2E}AL,\qquad \delta=\frac{\sigma L}{E}`, why: 'At maximum extension the speed is zero: lost potential energy equals strain energy.' },
          { math: String.raw`\frac{AL}{2E}\sigma^2-\frac{WL}{E}\sigma-Wh=0`, why: md`Substitute $\delta$: a quadratic in $\sigma$.` },
          { math: String.raw`\sigma=\frac{W}{A}\left[1+\sqrt{1+\frac{2hEA}{WL}}\right]`, why: 'Take the positive root.' },
          { math: String.raw`\sigma_s=\frac{W}{A},\ \ \delta_s=\frac{WL}{EA}\ \Rightarrow\ \sigma=\sigma_s\left[1+\sqrt{1+\frac{2h}{\delta_s}}\right]`, why: 'Write it with the static stress and static stretch.' },
          { math: String.raw`h=0:\ \ \sigma=2\sigma_s`, why: 'A suddenly applied load doubles the stress.' },
        ],
        result: String.raw`n=1+\sqrt{1+\dfrac{2h}{\delta_s}},\qquad \sigma_{max}=n\sigma_s,\ \ \delta_{max}=n\delta_s`,
        ref: { chapter: 12, section: '§12.3b', pages: '438' },
      },
    ],
    keyPoints: [
      'Strain energy U = ½Pδ = P²L/2EA; per unit volume σ²/2E.',
      'Impact factor n = 1 + √(1 + 2h/δs); δmax = nδs, σmax = nσs.',
      'Suddenly applied load: n = 2, twice the static stress.',
      'Large drop: σmax ≈ √(2EhW/AL).',
      'Resilience Ur = σyp²/2E; toughness = whole area under the σ–ε curve.',
    ],
    misconceptions: [
      'A suddenly applied load is not a dropped load: h = 0 still doubles the stress.',
      'Impact stress depends on E and on the bar’s volume; static stress does not.',
      'Work done equals strain energy only for a gradually applied load (½Pδ, not Pδ).',
    ],
    flashcards: [
      { id: 'fc-u1-en1', front: 'Strain energy stored in a bar under axial load P?', back: 'U = P²L/2EA = (σ²/2E)·volume.' },
      { id: 'fc-u1-en2', front: 'Impact factor for a mass dropped through h?', back: 'n = 1 + √(1 + 2h/δs).' },
      { id: 'fc-u1-en3', front: 'Stress under a suddenly applied load?', back: 'Twice the stress under the same load applied gradually (n = 2).' },
      { id: 'fc-u1-en4', front: 'Modulus of resilience?', back: 'Energy per unit volume absorbed up to yield: σyp²/2E.' },
    ],
    diagrams: ['bar-2019', 'impact-spring', 'impact-rod', 'impact-factor', 'sp-elevator', 'sp-beam-impact', 'resilience'],
  },
]

export const examples: WorkedExample[] = [
  {
    id: 'ex-u1-segments',
    topicId: 'u1-axial-stress',
    title: 'Stresses in a stepped bar with three axial loads',
    source: { kind: 'textbook', ref: 'Sample Problem 1.1', page: 9 },
    difficulty: 1,
    statement: md`A steel bar $ABCD$ has three cylindrical segments: $AB$ with area $1.2\ \text{in.}^2$ and length 1.3 ft, $BC$ with area $1.8\ \text{in.}^2$ and length 1.6 ft, and $CD$ with area $1.6\ \text{in.}^2$ and length 1.7 ft. Axial loads act as in the figure: 4000 lb pulling at $A$, 9000 lb at $B$ and 2000 lb at $C$ both pushing toward $D$, and 7000 lb pushing at $D$. Find the normal stress in each segment.

![The stepped bar with its loads (a), the free-body diagrams of the cut segments (b) and the axial force diagram (c) (Pytel Sample Problem 1.1).](diagram:sp-bar-segments)`,
    given: ['A_AB = 1.2 in.², A_BC = 1.8 in.², A_CD = 1.6 in.²', 'Loads 4000 lb, 9000 lb, 2000 lb, 7000 lb as in the figure'],
    find: ['σ_AB', 'σ_BC', 'σ_CD'],
    approach: md`Stress needs the **axial force in each segment**, so cut a section in each segment (1, 2, 3 in the figure), draw the FBD of one side and apply $\Sigma F_x=0$ along the bar. Then $\sigma=P/A$ with the area of that segment. Tension positive.`,
    steps: [
      {
        label: 'Check the whole bar',
        work: md`Leftward loads: $4000+7000=11\,000$ lb. Rightward loads: $9000+2000=11\,000$ lb. The bar is in equilibrium, so no support reaction is needed.`,
      },
      {
        label: 'Section 1 (in AB)',
        work: md`FBD of the part to the left of section 1: only the 4000 lb pull at $A$ acts, so $P_{AB}=4000$ lb (tension).`,
      },
      {
        label: 'Section 2 (in BC)',
        work: md`FBD of the part to the left of section 2 carries the 4000 lb pull at $A$ (leftward) and the 9000 lb at $B$ (rightward). Let $P_{BC}$ be the force on the cut face, pushing back leftward onto the segment, as in the figure. Taking right as positive:
$$-4000+9000-P_{BC}=0\ \Rightarrow\ P_{BC}=5000\ \text{lb (compression)}$$`,
      },
      {
        label: 'Section 3 (in CD)',
        work: md`The right-hand side is easier: only the 7000 lb push at $D$ acts there, so $P_{CD}=7000$ lb (compression).

The axial force diagram in the figure shows $+4000$, $-5000$ and $-7000$ lb. The force jumps at $B$, $C$ and $D$, so these stresses are valid only away from those points (Saint Venant).`,
      },
      {
        label: 'Stresses',
        work: md`$$\sigma_{AB}=\frac{4000}{1.2}=3333\ \text{psi (T)},\qquad \sigma_{BC}=\frac{5000}{1.8}=2778\ \text{psi (C)},\qquad \sigma_{CD}=\frac{7000}{1.6}=4375\ \text{psi (C)}$$`,
      },
    ],
    answer: md`$\sigma_{AB}\approx 3330$ psi (T), $\sigma_{BC}\approx 2780$ psi (C), $\sigma_{CD}\approx 4380$ psi (C).`,
    concept: 'The axial force changes at every load and the area at every step, so the stress is found segment by segment. Segment lengths and the material play no part.',
    checkNote: 'Re-computed: 3333.3, 2777.8 and 4375.0 psi. The book rounds to 3330, 2780 and 4380 psi.',
  },
  {
    id: 'ex-u1-inclined',
    topicId: 'u1-axial-stress',
    title: 'Stress on a 30° plane of a bar in tension',
    source: { kind: 'generated' },
    difficulty: 2,
    statement: md`A bar of rectangular section $25\ \text{mm}\times 40\ \text{mm}$ carries an axial tensile force $P=60$ kN. A plane $a$–$a$ is cut at $\theta=30^\circ$ to the cross section, as in the figure. Find the normal and shear stress on this plane, the stresses on the perpendicular plane, and the largest shear stress in the bar.

![Inclined section of an axially loaded bar: the cut at angle theta, the free-body diagram with P cos theta and P sin theta, and the stresses on the plane (Pytel Fig. 1.9, here with P = 60 kN, A = 1000 mm² and theta = 30°).](diagram:inclined-plane)`,
    given: ['P = 60 kN', 'A = 25 × 40 = 1000 mm²', 'θ = 30°'],
    find: ['σ and τ on the 30° plane', 'σ′ and τ′ on the perpendicular plane', 'τ_max'],
    approach: md`Use $\sigma_\theta=(P/A)\cos^2\theta$ and $\tau_\theta=(P/2A)\sin2\theta$, with $\theta+90^\circ$ for the perpendicular plane. First find $P/A$.`,
    steps: [
      { label: 'Axial stress', work: md`$P/A=60\,000\ \text{N}/1000\ \text{mm}^2=60\ \text{MPa}$.` },
      {
        label: 'On the 30° plane',
        work: md`In the free-body diagram the force on the plane is still $P$, split into $P\cos30^\circ$ (normal) and $P\sin30^\circ$ (shear), over the area $A/\cos30^\circ$.
$$\sigma=60\cos^2 30^\circ=60(0.75)=45\ \text{MPa},\qquad \tau=\frac{60}{2}\sin 60^\circ=30(0.8660)=25.98\ \text{MPa}$$`,
      },
      {
        label: 'On the perpendicular plane (θ + 90° = 120°)',
        work: md`$$\sigma'=60\sin^2 30^\circ=60(0.25)=15\ \text{MPa},\qquad \tau'=-\frac{60}{2}\sin60^\circ=-25.98\ \text{MPa}$$
Checks: $\sigma+\sigma'=45+15=60=P/A$, and $|\tau'|=|\tau|$ (complementary).`,
      },
      { label: 'Largest shear', work: md`$\tau_{max}=P/2A=30$ MPa, on planes at $45^\circ$.` },
    ],
    answer: md`$\sigma=45$ MPa, $\tau=25.98$ MPa on the 30° plane; $\sigma'=15$ MPa, $\tau'=-25.98$ MPa on the perpendicular plane; $\tau_{max}=30$ MPa at 45°.`,
    concept: 'One axial force gives a whole family of normal and shear stresses, depending on the plane. The normal stresses on perpendicular planes always add up to P/A.',
    checkNote: 'Re-computed in Python: 45.000, 25.981 and 15.000 MPa.',
  },
  {
    id: 'ex-u1-bar-2024',
    topicId: 'u1-strain',
    title: 'Change in length and strain energy of a bar loaded at its middle (Nov 2024 Q1 a)',
    source: { kind: 'generated' },
    difficulty: 1,
    statement: md`A bar of two 1 m halves, area 1 cm² and $E=210$ GPa, is fixed at its left end and free at the right. A force of 1 kN acts axially at its middle. Find the change in length and the strain energy stored.

![The bar and its axial force diagram (computed).](diagram:bar-2024)`,
    given: ['L₁ = L₂ = 1 m, A = 1 cm² = 1 × 10⁻⁴ m²', 'E = 210 GPa, P = 1 kN at the middle', 'left end fixed, right end free (as read from the figure)'],
    find: ['δ', 'U'],
    approach: md`Axial force diagram first: only the segment between the support and the load carries force.`,
    steps: [
      { label: 'Internal forces', work: md`Cut in the left half: $N_1=1000$ N (tension). Cut in the right half: nothing acts to its right, so $N_2=0$.` },
      { label: 'Change in length', work: md`$\delta=\dfrac{N_1L_1}{EA}+0=\dfrac{1000(1)}{210\times10^9(1\times10^{-4})}=4.76\times10^{-5}$ m $=0.0476$ mm.` },
      { label: 'Strain energy', work: md`$U=\dfrac{N_1^2L_1}{2EA}=\dfrac{1000^2(1)}{2(21\times10^6)}=0.0238$ J $=\tfrac12P\delta$.` },
      { label: 'If both ends were fixed', work: md`The total length cannot change; see the Nov 2019 Q1 b example in “Strain energy”.` },
    ],
    answer: md`$\delta=0.048$ mm (elongation of the loaded half; the whole bar lengthens by the same amount); $U=0.024$ J.`,
    concept: 'Elongation and strain energy come from the internal force of each segment.',
    checkNote: 'Computed. The scan does not show the end conditions clearly; one end fixed is assumed.',
  },
  {
    id: 'ex-u1-wires-2022',
    topicId: 'u1-strain',
    title: 'Rigid bar on a copper and an aluminium wire (Nov 2022 Q1 a)',
    source: { kind: 'generated' },
    difficulty: 2,
    statement: md`A rigid bar 40 mm long hangs from a copper-alloy wire (diameter 5 mm, $E=140$ GPa, 150 mm long) at its left end and an aluminium-alloy wire (diameter 7 mm, $E=70$ GPa, 200 mm long) at its right end. (i) A mass of 500 kg hangs 10 mm from the copper wire: how far does the bar move? (ii) Where should the weight be placed so the bar stays horizontal?

![The bar and wires as in the paper’s Fig. 1, with the movement exaggerated (computed).](diagram:wires-2022)`,
    given: ['W = 500(9.81) = 4905 N', 'A_cu = π(5)²/4 = 19.63 mm², A_al = π(7)²/4 = 38.48 mm²', 'L_cu = 150 mm, L_al = 200 mm'],
    find: ['displacement', 'position of W for a horizontal bar'],
    approach: md`Statically determinate: moments give the wire forces, $PL/EA$ the stretches, and the bar is straight between the two wire ends.`,
    steps: [
      { label: 'Wire forces', work: md`Moments about the aluminium wire: $F_{cu}(40)=4905(30)$, so $F_{cu}=3679$ N and $F_{al}=4905-3679=1226$ N.` },
      { label: 'Stretches', work: md`$\delta_{cu}=\dfrac{3679(150)}{140\,000(19.63)}=0.201$ mm; $\delta_{al}=\dfrac{1226(200)}{70\,000(38.48)}=0.091$ mm.` },
      { label: 'Movement', work: md`The left end drops 0.201 mm and the right end 0.091 mm. Under the weight: $0.201-(0.201-0.091)\tfrac{10}{40}=0.173$ mm. The bar tilts by $(0.110)/40=2.7\times10^{-3}$ rad.` },
      { label: 'Horizontal bar', work: md`Need $\delta_{cu}=\delta_{al}$. Wire stiffnesses $k=EA/L$: $k_{cu}=18\,330$ N/mm, $k_{al}=13\,470$ N/mm. Equal stretch means $F_{cu}/F_{al}=k_{cu}/k_{al}$. With $x$ measured from the copper wire, $F_{cu}=W(40-x)/40$ and $F_{al}=Wx/40$:
$$\frac{40-x}{x}=\frac{18\,330}{13\,470}\ \Rightarrow\ x=16.9\ \text{mm}$$
Both wires then stretch $W/(k_{cu}+k_{al})=0.154$ mm.` },
    ],
    answer: md`(i) Left end 0.201 mm, right end 0.091 mm, 0.173 mm under the load. (ii) 16.9 mm from the copper wire; the bar then drops 0.154 mm.`,
    concept: 'For a rigid bar, the wire stretches set its displacement; equal stretches need forces in the ratio of the wire stiffnesses EA/L.',
    checkNote: 'Computed. Dimensions read from the hand-drawn figure: wires 150 and 200 mm, load 10 mm from the copper wire on a 40 mm bar.',
  },
  {
    id: 'ex-u1-concrete',
    topicId: 'u1-indeterminate',
    title: 'Reinforced concrete post: stresses and safe load',
    source: { kind: 'textbook', ref: 'Sample Problems 2.7–2.8', page: 55 },
    difficulty: 2,
    statement: md`A 300 mm square concrete post is reinforced with four steel bars of 900 mm² each and carries 1000 kN through a rigid plate. $E_{st}=200$ GPa, $E_{co}=14$ GPa. (a) Find the stress in each material. (b) With allowable stresses of 120 MPa (steel) and 6 MPa (concrete), find the safe load.

![The post and its free-body diagram (Pytel SP 2.7).](diagram:sp-concrete)`,
    given: ['A_st = 4(900) = 3600 mm²', 'A_co = 300² − 3600 = 86 400 mm²', 'E_st/E_co = 200/14 = 14.29'],
    find: ['σ_st, σ_co', 'P_safe'],
    approach: md`Equilibrium $\sigma_{st}A_{st}+\sigma_{co}A_{co}=P$; compatibility $\varepsilon_{st}=\varepsilon_{co}$.`,
    steps: [
      { label: 'Compatibility', work: md`$\dfrac{\sigma_{st}}{200}=\dfrac{\sigma_{co}}{14}$, so $\sigma_{st}=14.29\,\sigma_{co}$.` },
      { label: '(a) Stresses', work: md`$14.29\sigma_{co}(3600)+\sigma_{co}(86\,400)=10^6$ N, so $\sigma_{co}=7.26$ MPa and $\sigma_{st}=103.6$ MPa.` },
      { label: '(b) Which limit governs', work: md`If concrete is at 6 MPa, steel is at $14.29(6)=85.7$ MPa < 120 MPa. If steel were at 120 MPa, concrete would be at 8.4 MPa > 6. So concrete governs.` },
      { label: 'Safe load', work: md`$P=85.7(3600)+6(86\,400)=827\times10^3$ N.` },
    ],
    answer: md`(a) $\sigma_{co}=7.26$ MPa, $\sigma_{st}=103.6$ MPa. (b) $P=827$ kN.`,
    concept: 'In a compound bar the strains are equal, so the stresses are in the ratio of the moduli.',
    checkNote: 'Matches Pytel (7.255, 103.6 MPa, 827 kN).',
  },
  {
    id: 'ex-u1-rigid-rods',
    topicId: 'u1-indeterminate',
    title: 'Rigid bar pinned at one end and held by two rods',
    source: { kind: 'textbook', ref: 'Sample Problem 2.10', page: 57 },
    difficulty: 2,
    statement: md`A rigid bar is pinned at A and held by a steel rod (600 mm², $E=200$ GPa, 1.0 m long) at 0.6 m from A and a bronze rod (300 mm², $E=83$ GPa, 2 m long) at 1.6 m. A 50 kN load hangs at 2.4 m. Find the stress in each rod.

![(a) The bar; (b) FBD; (c) rotation about A (Pytel SP 2.10).](diagram:sp-rigid-rods)`,
    given: ['steel: A 600 mm², E 200 GPa, L 1.0 m, at 0.6 m', 'bronze: A 300 mm², E 83 GPa, L 2 m, at 1.6 m', '50 kN at 2.4 m'],
    find: ['σ_st, σ_br'],
    approach: md`Moments about A (avoids the pin reactions); compatibility from the rigid rotation.`,
    steps: [
      { label: 'Equilibrium', work: md`$\sum M_A=0$: $0.6P_{st}+1.6P_{br}=2.4(50)=120$ kN·m.` },
      { label: 'Compatibility', work: md`Elongations proportional to distance from A: $\dfrac{\delta_{st}}{0.6}=\dfrac{\delta_{br}}{1.6}$.` },
      { label: 'Hooke', work: md`$\dfrac{1}{0.6}\cdot\dfrac{P_{st}(1.0)}{200(600)}=\dfrac{1}{1.6}\cdot\dfrac{P_{br}(2)}{83(300)}$, giving $P_{st}=3.614P_{br}$.` },
      { label: 'Solve', work: md`$0.6(3.614P_{br})+1.6P_{br}=120$: $P_{br}=31.84$ kN, $P_{st}=115.1$ kN.` },
      { label: 'Stresses', work: md`$\sigma_{st}=115\,080/600=191.8$ MPa; $\sigma_{br}=31\,840/300=106.1$ MPa.` },
    ],
    answer: md`$\sigma_{st}=191.8$ MPa, $\sigma_{br}=106.1$ MPa (both tension).`,
    concept: 'A rigid bar rotating about a pin makes the rod elongations proportional to their distances from the pin.',
    checkNote: 'Matches Pytel.',
  },
  {
    id: 'ex-u1-wires-2024',
    topicId: 'u1-indeterminate',
    title: 'Rigid bar on three wires of two materials (Nov 2024 Q1 b)',
    source: { kind: 'generated' },
    difficulty: 2,
    statement: md`A rigid bar is hung from three wires, each 1 m long and 5 cm² in area, spaced 0.5 m apart. The outer two are aluminium ($E=70$ GPa) and the middle one steel ($E=210$ GPa). A load of 1 kN acts at the middle of the bar. Find the force in each wire and the displacement of the bar.

![Three wires and the rigid bar (computed); by symmetry the bar drops without tilting.](diagram:wires-2024)`,
    given: ['L = 1 m, A = 5 × 10⁻⁴ m² for each wire', 'E_al = 70 GPa (outer), E_st = 210 GPa (middle)', 'P = 1 kN at the centre'],
    find: ['F_al, F_st', 'δ'],
    approach: md`Two unknowns ($F_{al}$ twice, $F_{st}$), one useful equilibrium equation: indeterminate. Symmetry means the bar stays level, so all three wires stretch equally.`,
    steps: [
      { label: 'Equilibrium', work: md`$2F_{al}+F_{st}=1000$ N.` },
      { label: 'Compatibility', work: md`$\delta_{al}=\delta_{st}$: $\dfrac{F_{al}L}{E_{al}A}=\dfrac{F_{st}L}{E_{st}A}$, so $F_{st}=\dfrac{210}{70}F_{al}=3F_{al}$.` },
      { label: 'Forces', work: md`$2F_{al}+3F_{al}=1000$: $F_{al}=200$ N each, $F_{st}=600$ N. (Stresses 0.4 and 1.2 MPa.)` },
      { label: 'Displacement', work: md`$\delta=\dfrac{600(1)}{210\times10^9(5\times10^{-4})}=5.71\times10^{-6}$ m $=0.0057$ mm.` },
    ],
    answer: md`Aluminium wires 200 N each, steel wire 600 N; the bar drops 0.0057 mm.`,
    concept: 'Equal stretch with equal L and A: the forces share in proportion to E.',
    checkNote: 'Computed.',
  },
  {
    id: 'ex-u1-thermal',
    topicId: 'u1-indeterminate',
    title: 'Rod between walls cooled by 40 °C',
    source: { kind: 'textbook', ref: 'Sample Problem 2.11', page: 65 },
    difficulty: 1,
    statement: md`A steel rod 2.5 m long, 1200 mm² in area, is fixed between two walls and is stress-free at 20 °C. Find its stress at −20 °C if (1) the walls do not move, (2) the walls move together by 0.5 mm. $\alpha=11.7\times10^{-6}$ /°C, $E=200$ GPa.

![Relaxing the support, then restoring it (Pytel SP 2.11).](diagram:sp-thermal-rod)`,
    given: ['L = 2.5 m, ΔT = −40 °C', 'α = 11.7 × 10⁻⁶ /°C, E = 200 GPa', 'Δ = 0.5 mm in case 2'],
    find: ['σ in each case'],
    approach: md`Let the rod contract freely, then find the force that pulls it back to the walls.`,
    steps: [
      { label: 'Case 1', work: md`$\delta_T=\delta_P$: $\alpha\Delta TL=\sigma L/E$, so $\sigma=E\alpha\Delta T=200\,000(11.7\times10^{-6})(40)=93.6$ MPa (tension). The length cancels.` },
      { label: 'Case 2', work: md`The walls take up part of the contraction: $\delta_T=\delta_P+\Delta$, so $\sigma=E\left(\alpha\Delta T-\dfrac{\Delta}{L}\right)=200\,000\left(468\times10^{-6}-\dfrac{0.5}{2500}\right)=53.6$ MPa.` },
    ],
    answer: md`(1) 93.6 MPa; (2) 53.6 MPa, both tension.`,
    concept: 'Thermal stress in a fully restrained bar is EαΔT, independent of length.',
    checkNote: 'Matches Pytel.',
  },
  {
    id: 'ex-u1-ring-2022',
    topicId: 'u1-indeterminate',
    title: 'Heated ring shrunk onto a rigid cylinder (Nov 2022 Q5 a)',
    source: { kind: 'generated' },
    difficulty: 2,
    statement: md`A thin ring is heated 150 °C above room temperature, at which it just slips onto a rigid solid cylinder of 200 mm diameter. Find (i) the hoop stress in the ring after cooling, and (ii) the bearing pressure between ring and cylinder. Ring thickness 5 mm, $\alpha=20\times10^{-6}$ /°C, $E=70$ GPa.

![The ring before and after cooling.](diagram:ring-2022)`,
    given: ['ΔT = 150 °C', 'd = 200 mm (r = 100 mm), t = 5 mm', 'α = 20 × 10⁻⁶ /°C, E = 70 GPa'],
    find: ['σ_hoop', 'p'],
    approach: md`The cylinder is rigid, so the ring is held at its hot diameter: its free thermal contraction is fully prevented in the hoop direction (pre-strain). Then equilibrium of half the ring, as for a thin cylinder.`,
    steps: [
      { label: 'Hoop strain', work: md`Prevented contraction: $\varepsilon=\alpha\Delta T=20\times10^{-6}(150)=3\times10^{-3}$.` },
      { label: 'Hoop stress', work: md`$\sigma=E\varepsilon=70\,000(3\times10^{-3})=210$ MPa (tension).` },
      { label: 'Bearing pressure', work: md`Half ring, width $b$: $p(2r)b=2\sigma tb$, so $p=\dfrac{\sigma t}{r}=\dfrac{210(5)}{100}=10.5$ MPa.` },
    ],
    answer: md`$\sigma=210$ MPa; $p=10.5$ MPa.`,
    concept: 'A rigid hub fully prevents the ring’s thermal contraction: σ = EαΔT; the hoop force then balances the contact pressure, p = σt/r.',
    checkNote: 'Computed (the paper’s figure gives 200 mm and 5 mm). 210 MPa is high for an aluminium alloy; it assumes the ring stays elastic.',
  },
  {
    id: 'ex-u1-energy-2019',
    topicId: 'u1-energy',
    title: 'Bar fixed at both ends, load at the middle: reactions and strain energy (Nov 2019 Q1 b)',
    source: { kind: 'generated' },
    difficulty: 2,
    statement: md`A bar of two 1 m halves, area 1 cm², $E=210$ GPa, is fixed at both ends and carries 1 kN axially at its middle. Find the reactions and the strain energy, and check that the work done by the load equals the strain energy.

![The bar and its axial force diagram (computed).](diagram:bar-2019)`,
    given: ['L₁ = L₂ = 1 m, A = 1 × 10⁻⁴ m²', 'E = 210 GPa, P = 1000 N'],
    find: ['R_A, R_B', 'U', 'work done'],
    approach: md`One equilibrium equation, two reactions: compatibility says the total length does not change.`,
    steps: [
      { label: 'Equilibrium', work: md`$R_A+R_B=1000$ N.` },
      { label: 'Compatibility', work: md`Left half in tension $R_A$, right half in compression $R_B$; total change zero: $\dfrac{R_A(1)}{EA}-\dfrac{R_B(1)}{EA}=0$, so $R_A=R_B=500$ N.` },
      { label: 'Strain energy', work: md`$U=2\cdot\dfrac{500^2(1)}{2(210\times10^9)(10^{-4})}=0.0119$ J.` },
      { label: 'Work done', work: md`The load point moves $\delta=\dfrac{500(1)}{21\times10^6}=2.38\times10^{-5}$ m. Work $=\tfrac12P\delta=\tfrac12(1000)(2.38\times10^{-5})=0.0119$ J $=U$.` },
    ],
    answer: md`$R_A=R_B=500$ N; $U=0.0119$ J, equal to the work done $\tfrac12P\delta$.`,
    concept: 'For a gradually applied load the external work ½Pδ is stored as strain energy.',
    checkNote: 'Computed.',
  },
  {
    id: 'ex-u1-elevator',
    topicId: 'u1-energy',
    title: 'Elevator cable stopped suddenly',
    source: { kind: 'textbook', ref: 'Sample Problem 12.4', page: 441 },
    difficulty: 2,
    statement: md`A 2000 kg elevator is lowered at 2 m/s. The drum stops suddenly when 30 m of cable is out. Cable area 600 mm², $E=100$ GPa. Find the maximum cable force, neglecting the cable’s weight.

![(a) Before stopping; (b) at maximum stretch; (c) cable force against extra stretch (Pytel SP 12.4).](diagram:sp-elevator)`,
    given: ['m = 2000 kg, v = 2 m/s', 'L = 30 m, A = 600 mm², E = 100 GPa'],
    find: ['P_max'],
    approach: md`Work–energy: the kinetic energy and the work of gravity go into stretching the cable beyond its static stretch.`,
    steps: [
      { label: 'Cable stiffness', work: md`$k=\dfrac{EA}{L}=\dfrac{100\times10^9(600\times10^{-6})}{30}=2.0\times10^6$ N/m.` },
      { label: 'Energy', work: md`Net work on the elevator during the extra stretch $\delta_{max}$ is $-\tfrac12k\delta_{max}^2$ (gravity’s work cancels the static part of the cable force). It equals the change in kinetic energy, $-\tfrac12(2000)(2)^2=-4000$ J: $\delta_{max}=\sqrt{4000/10^6}=63.2$ mm.` },
      { label: 'Maximum force', work: md`$P_{max}=k\delta_{max}+mg=2.0\times10^6(0.0632)+19\,620=146.1$ kN.` },
    ],
    answer: md`$P_{max}=146$ kN, about 7.4 times the elevator’s weight.`,
    concept: 'Sudden stopping converts kinetic energy into strain energy.',
    checkNote: 'Matches Pytel (146.1 kN).',
  },
  {
    id: 'ex-u1-beam-impact',
    topicId: 'u1-energy',
    title: 'Block dropped on a beam: impact factor',
    source: { kind: 'textbook', ref: 'Sample Problem 12.5', page: 442 },
    difficulty: 2,
    statement: md`An 80 kg block drops 10 mm onto the middle of a simply supported steel beam of span 1.2 m and section 60 mm wide × 30 mm deep. Find the impact factor and the maximum bending stress. $E=200$ GPa.

![The beam and the falling block (Pytel SP 12.5).](diagram:sp-beam-impact)`,
    given: ['m = 80 kg, h = 10 mm', 'L = 1.2 m, b = 60 mm, h_beam = 30 mm', 'E = 200 GPa'],
    find: ['n', 'σ_max'],
    approach: md`Static midspan deflection, impact factor, then the beam under $nmg$.`,
    steps: [
      { label: 'Static deflection', work: md`$I=\dfrac{60(30)^3}{12}=135\times10^3$ mm⁴; $\delta_s=\dfrac{mgL^3}{48EI}=\dfrac{784.8(1.2)^3}{48(200\times10^9)(135\times10^{-9})}=1.046$ mm.` },
      { label: 'Impact factor', work: md`$n=1+\sqrt{1+\dfrac{2(10)}{1.046}}=5.49$.` },
      { label: 'Stress', work: md`$P_{max}=5.49(784.8)=4305$ N; $M_{max}=\dfrac{4305}{2}(0.6)=1291.5$ N·m; $\sigma=\dfrac{Mc}{I}=\dfrac{1291.5(0.015)}{135\times10^{-9}}=143.5$ MPa.` },
    ],
    answer: md`$n=5.49$; $\sigma_{max}=143.5$ MPa.`,
    concept: 'The impact factor multiplies the static load; then the beam is analysed statically under nW.',
    checkNote: 'Matches Pytel. The beam part uses Unit 3 (bending stress, δ = PL³/48EI).',
  },
]

export const questions: Question[] = [
  {
    id: 'q-u1-as-mcq1',
    topicId: 'u1-axial-stress',
    type: 'mcq',
    difficulty: 1,
    prompt: 'A bar is loaded in pure axial tension. On which plane is the shear stress largest?',
    options: ['On the cross section (θ = 0)', 'On a plane at 45° to the axis', 'On a plane parallel to the axis (θ = 90°)', 'Shear stress is zero on every plane'],
    answer: 1,
    solution: md`$\tau_\theta=(P/2A)\sin2\theta$ is largest when $\sin2\theta=1$, that is $\theta=45^\circ$, giving $\tau_{max}=P/2A$. It is zero at $\theta=0$ and $\theta=90^\circ$.`,
    source: { kind: 'textbook', ref: '§1.3c', page: 7 },
  },
  {
    id: 'q-u1-as-mcq2',
    topicId: 'u1-axial-stress',
    type: 'mcq',
    difficulty: 1,
    prompt: 'A 10 kN axial force acts on a bar of cross-section 100 mm². What is the maximum shear stress in the bar?',
    options: ['25 MPa', '50 MPa', '100 MPa', '200 MPa'],
    answer: 1,
    solution: md`$\tau_{max}=P/2A=10\,000/(2\times100)=50$ MPa (the normal stress $P/A$ is 100 MPa).`,
    source: { kind: 'generated' },
  },
  {
    id: 'q-u1-as-short1',
    topicId: 'u1-axial-stress',
    type: 'short',
    difficulty: 1,
    prompt: 'Name the four components of the internal force system on a cut section and say what deformation each one produces.',
    source: { kind: 'textbook', ref: '§1.2', page: 3 },
    solution: md`Cutting a body and taking the free-body diagram of one side gives, at the section centroid, a resultant force and a resultant couple. Each splits into a component normal to the section and one in its plane:

- **Normal force P**: elongation or shortening.
- **Shear force V**: sliding of one segment relative to the other.
- **Torque T**: twisting.
- **Bending moment M**: bending.

![Deformations produced by P, V, T and M (Pytel Fig. 1.4).](diagram:internal-deformations)`,
  },
  {
    id: 'q-u1-as-conc1',
    topicId: 'u1-axial-stress',
    type: 'conceptual',
    difficulty: 2,
    prompt: 'State Saint Venant’s principle. A strip of width b is pulled by a concentrated force. At what distance from the load can σ = P/A be used, and why does this principle justify replacing loads by their resultants?',
    source: { kind: 'textbook', ref: '§1.3b', page: 5 },
    solution: md`**Principle.** The difference between the effects of two different but statically equivalent loads becomes very small at sufficiently large distances from the load.

**Strip.** The stress is far from uniform close to the load (peak $2.58P/A$ at $0.5b$, $1.15P/A$ at $1.5b$) but by $2.5b$ it is within 0.2 % of $P/A$, so $\sigma=P/A$ is good from about $2.5b$ onward.

![Stress distribution in a strip under a concentrated force at 0.5b, 1.5b and 2.5b from the load (Pytel Fig. 1.7).](diagram:strip-stress)

**Why it matters.** Real loads and supports are rarely uniform. Because only the resultant matters far from the load, we may replace a complicated load by its resultant and use $P/A$ on sections away from the ends. The same applies to holes and grooves, whose effect stays local.`,
  },
  {
    id: 'q-u1-as-num1',
    topicId: 'u1-axial-stress',
    type: 'numerical',
    difficulty: 2,
    prompt: md`An axial force $P=48$ kN acts on a bar of cross-sectional area $600\ \text{mm}^2$. For a plane at $\theta=35^\circ$ to the cross section find the normal and shear stress, and the stresses on the perpendicular plane.`,
    source: { kind: 'generated' },
    solution: md`The geometry is that of the inclined-section figure, with $\theta=35^\circ$:

![Inclined section a-a at angle theta, its free-body diagram and the stresses on it (Pytel Fig. 1.9).](diagram:inclined-plane)

$P/A=48\,000/600=80$ MPa.

$$\sigma=80\cos^2 35^\circ=53.68\ \text{MPa},\qquad \tau=40\sin70^\circ=37.59\ \text{MPa}$$

Perpendicular plane ($\theta+90^\circ$): $\sigma'=80\sin^2 35^\circ=26.32$ MPa, $\tau'=-37.59$ MPa.

Check: $53.68+26.32=80=P/A$.`,
  },
  {
    id: 'q-u1-as-num2',
    topicId: 'u1-axial-stress',
    type: 'numerical',
    difficulty: 2,
    prompt: md`A tension bar of area $400\ \text{mm}^2$ is made of a material with allowable normal stress $150$ MPa and allowable shear stress $80$ MPa. Find the largest axial force $P$ it can carry.`,
    source: { kind: 'generated' },
    solution: md`The bar must satisfy both limits, and the shear is largest on the 45° plane:

![The 45° plane carries the maximum shear P/2A; the cross section carries the maximum normal stress P/A (Pytel Fig. 1.9).](diagram:inclined-plane)

- Normal stress governs: $P/A\le150$ gives $P\le150\times400=60\,000$ N $=60$ kN.
- Shear governs: $P/2A\le80$ gives $P\le2\times80\times400=64\,000$ N $=64$ kN.

The smaller value controls: **$P_{max}=60$ kN** (normal stress governs).`,
  },
  {
    id: 'q-u1-mcq-poisson',
    topicId: 'u1-strain',
    type: 'mcq',
    difficulty: 1,
    prompt: 'For most metals, Poisson’s ratio lies in the range',
    options: ['0.05 – 0.15', '0.25 – 0.33', '0.5 – 0.7', '1.0 – 1.5'],
    answer: 1,
    solution: md`Pytel §2.4: “ranges between 0.25 and 0.33 for most metals”. It cannot exceed 0.5.`,
    source: { kind: 'textbook', ref: '§2.4a', page: 47 },
  },
  {
    id: 'q-u1-mcq-sudden',
    topicId: 'u1-energy',
    type: 'mcq',
    difficulty: 1,
    prompt: 'The stress produced by a load applied suddenly (with no drop) compared with the same load applied gradually is',
    options: ['the same', 'half', 'twice', 'four times'],
    answer: 2,
    solution: md`With $h=0$ the impact factor $n=1+\sqrt{1+0}=2$ (Pytel §12.3b).`,
    source: { kind: 'textbook', ref: '§12.3b', page: 439 },
  },
  {
    id: 'q-u1-mcq-thermal',
    topicId: 'u1-indeterminate',
    type: 'mcq',
    difficulty: 1,
    prompt: 'A bar held between two rigid walls is heated by ΔT. Doubling the length of the bar makes the thermal stress',
    options: ['double', 'half', 'unchanged', 'four times'],
    answer: 2,
    solution: md`$\sigma=E\alpha\Delta T$: the length cancels (Pytel SP 2.11).`,
    source: { kind: 'textbook', ref: 'Sample Problem 2.11', page: 65 },
  },
  {
    id: 'q-u1-stress-strain-note',
    topicId: 'u1-strain',
    type: 'long',
    difficulty: 1,
    prompt: 'Write a short note on the stress–strain diagram of mild steel. (Nov 2019 Q6, Nov 2024 Q6)',
    source: { kind: 'textbook', ref: '§2.2b', page: 34 },
    solution: md`Draw the diagram first and label every point.

![Stress–strain diagram of mild steel (Pytel Fig. 2.3).](diagram:stress-strain)

- **Test:** a standard specimen is pulled slowly; nominal stress $\sigma=P/A_0$ and strain $\varepsilon=\delta/L_0$ are plotted.
- **O to proportional limit:** straight line, Hooke’s law $\sigma=E\varepsilon$; slope = Young’s modulus (≈ 200 GPa).
- **Elastic limit:** largest stress with full recovery on unloading; just above the proportional limit, usually taken equal.
- **Yield point:** large stretching with no increase (often a drop) in load; the basis of the working stress for steel.
- **Strain hardening** up to the **ultimate stress**, the peak of the nominal curve.
- **Necking and rupture:** the area shrinks locally, so the nominal stress falls to the rupture point; the true stress (on the actual area) keeps rising.
- Materials without a clear yield point use the 0.2 % offset yield stress.
- The area under the curve to yield is the modulus of resilience; the total area is the toughness.`,
  },
  {
    id: 'q-u1-column-steel',
    topicId: 'u1-indeterminate',
    type: 'numerical',
    difficulty: 2,
    prompt: 'A reinforced concrete column 200 mm in diameter carries 320 kN. Find the area of steel needed if the allowable stresses are 6 MPa for concrete and 120 MPa for steel. E_co = 14 GPa, E_st = 200 GPa.',
    source: { kind: 'textbook', ref: 'Problem 2.45', page: 59 },
    solution: md`Equal strains: $\sigma_{st}=\dfrac{200}{14}\sigma_{co}=14.29\sigma_{co}$. With concrete at 6 MPa, steel is at 85.7 MPa < 120, so concrete governs.

Gross area $A=\pi(200)^2/4=31\,416$ mm². With $A_{st}$ of steel:
$$85.7A_{st}+6(31\,416-A_{st})=320\,000\ \Rightarrow\ A_{st}=\frac{320\,000-188\,500}{79.7}=1650\ \text{mm}^2$$

![Compound post: steel and concrete share the load through a rigid cap (Pytel SP 2.7).](diagram:sp-concrete)`,
  },
  {
    id: 'q-u1-rails',
    topicId: 'u1-indeterminate',
    type: 'numerical',
    difficulty: 1,
    prompt: 'Steel rails 10 m long are laid with an end gap of 3 mm at 15 °C. (a) At what temperature do they just touch? (b) What stress would arise at that temperature with no gap? α = 11.7 × 10⁻⁶ /°C, E = 200 GPa.',
    source: { kind: 'textbook', ref: 'Problem 2.76', page: 68 },
    solution: md`(a) The gap closes when $\alpha\Delta TL=3$ mm: $\Delta T=\dfrac{3}{11.7\times10^{-6}(10\,000)}=25.6$ °C, so $T=40.6$ °C.

(b) Fully restrained: $\sigma=E\alpha\Delta T=200\,000(11.7\times10^{-6})(25.6)=60$ MPa (compression).

![Free thermal deformation, then the force needed to restore the constraint (Pytel SP 2.11).](diagram:sp-thermal-rod)`,
  },
  {
    id: 'q-u1-deriv-impact',
    topicId: 'u1-energy',
    type: 'derivation',
    difficulty: 2,
    prompt: 'A load W falls through a height h onto a collar at the end of a vertical bar of length L and area A. Derive the maximum stress in the bar, and show that a suddenly applied load gives twice the static stress.',
    source: { kind: 'textbook', ref: '§12.3b–c', page: 438 },
    solution: md`Assume elastic behaviour, no rebound, no energy loss. At maximum extension $\delta$ the speed is zero, so the loss of potential energy equals the strain energy:
$$W(h+\delta)=\frac{\sigma^2}{2E}AL,\qquad \delta=\frac{\sigma L}{E}$$
This is a quadratic in $\sigma$: $\dfrac{AL}{2E}\sigma^2-\dfrac{WL}{E}\sigma-Wh=0$, so
$$\sigma=\frac{W}{A}\left[1+\sqrt{1+\frac{2hEA}{WL}}\right]=\sigma_s\left[1+\sqrt{1+\frac{2h}{\delta_s}}\right]$$
with $\sigma_s=W/A$ and $\delta_s=WL/EA$ the static values.

- $h=0$ (sudden load): $\sigma=2W/A$, twice the static stress.
- $h\gg\delta_s$: $\sigma\approx\sqrt{\dfrac{2EWh}{AL}}$.

![Collar falling onto the stop of a rod (Pytel Fig. 12.7).](diagram:impact-rod)`,
  },
  {
    id: 'q-u1-rope',
    topicId: 'u1-energy',
    type: 'numerical',
    difficulty: 2,
    prompt: 'An 80 lb weight falls 5 ft and is then caught at the end of a wire rope 90 ft long with a cross-sectional area of 0.5 in². Find the maximum dynamic stress in the rope. E = 15 × 10⁶ psi.',
    source: { kind: 'textbook', ref: 'Problem 12.28', page: 443 },
    solution: md`Static stretch $\delta_s=\dfrac{WL}{EA}=\dfrac{80(1080)}{15\times10^6(0.5)}=0.0115$ in.
$$n=1+\sqrt{1+\frac{2(60)}{0.0115}}=103.1$$
$\sigma=n\dfrac{W}{A}=103.1\left(\dfrac{80}{0.5}\right)=16\,500$ psi. (The large-drop form $\sqrt{2h/\delta_s}=102$ gives almost the same.)

![Impact factor against drop height (computed).](diagram:impact-factor)`,
  },
  {
    id: 'q-u1-resilience',
    topicId: 'u1-energy',
    type: 'short',
    difficulty: 1,
    prompt: 'Define the modulus of resilience and the modulus of toughness. Find the modulus of resilience of a steel with yield stress 250 MPa and E = 200 GPa.',
    source: { kind: 'textbook', ref: '§12.3d', page: 439 },
    solution: md`Modulus of resilience: energy per unit volume absorbed up to yield without permanent set, $U_r=\sigma_{yp}^2/2E$. Modulus of toughness: energy per unit volume absorbed up to rupture, the whole area under the curve.

$U_r=\dfrac{250^2}{2(200\,000)}=0.156$ MPa $=0.156$ N·mm/mm³ $=156$ kJ/m³.

![The two areas under the stress–strain curve (Pytel Fig. 12.8).](diagram:resilience)`,
  },
]

export const formulas: Formula[] = [
  {
    id: 'f-u1-normal-stress',
    topicId: 'u1-axial-stress',
    name: 'Average normal stress, axial load',
    latex: '\\sigma=\\dfrac{P}{A}',
    vars: [
      { sym: '\\sigma', meaning: 'normal stress', unit: 'Pa (N/m²), MPa' },
      { sym: 'P', meaning: 'axial force in the segment (tension +)', unit: 'N' },
      { sym: 'A', meaning: 'cross-sectional area at the section', unit: 'm², mm²' },
    ],
    conditions: 'Centroidal load; section away from loads and abrupt changes of section (Saint Venant).',
    meaning: 'The force in a segment divided by its area. Segment length and material do not enter.',
    important: true,
    ref: { chapter: 1, section: 'Eq. 1.4', pages: '4' },
  },
  {
    id: 'f-u1-shear-stress',
    topicId: 'u1-axial-stress',
    name: 'Average shear stress',
    latex: '\\tau=\\dfrac{V}{A}',
    vars: [
      { sym: '\\tau', meaning: 'shear stress', unit: 'Pa, MPa' },
      { sym: 'V', meaning: 'shear force on the section', unit: 'N' },
      { sym: 'A', meaning: 'area resisting the shear', unit: 'm², mm²' },
    ],
    conditions: 'Uniform distribution over the area; otherwise this is the average.',
    meaning: 'The shear force divided by the area it acts on.',
    ref: { chapter: 1, section: 'Eq. 1.3', pages: '4' },
  },
  {
    id: 'f-u1-inclined',
    topicId: 'u1-axial-stress',
    name: 'Stresses on an inclined plane (axial load)',
    latex: '\\sigma_\\theta=\\dfrac{P}{A}\\cos^2\\theta,\\qquad \\tau_\\theta=\\dfrac{P}{2A}\\sin 2\\theta',
    vars: [
      { sym: '\\theta', meaning: 'angle of the plane to the cross section', unit: 'deg' },
      { sym: 'P/A', meaning: 'axial stress on the cross section', unit: 'MPa' },
    ],
    conditions: 'Axially loaded prismatic bar, plane section at θ to the cross section.',
    meaning: 'Normal stress is largest (P/A) at θ = 0; shear stress is largest (P/2A) at θ = 45°.',
    important: true,
    related: ['f-u1-normal-stress'],
    ref: { chapter: 1, section: 'Eq. 1.5', pages: '6' },
  },
  {
    id: 'f-u1-complementary',
    topicId: 'u1-axial-stress',
    name: 'Complementary stresses',
    latex: '\\sigma^{\\prime}=\\dfrac{P}{A}\\sin^2\\theta,\\qquad \\tau^{\\prime}=-\\tau',
    vars: [
      { sym: '\\sigma^{\\prime}', meaning: 'normal stress on the perpendicular plane', unit: 'MPa' },
      { sym: '\\tau^{\\prime}', meaning: 'shear stress on the perpendicular plane', unit: 'MPa' },
    ],
    conditions: 'Mutually perpendicular planes through the same point.',
    meaning: 'Shear stresses on perpendicular planes are equal and opposite; the normal stresses add up to P/A.',
    related: ['f-u1-inclined'],
    ref: { chapter: 1, section: 'Eqs. 1.6–1.7', pages: '7' },
  },
  {
    id: 'f-u1-hooke',
    topicId: 'u1-strain',
    name: 'Strain, Hooke’s law, Poisson’s ratio',
    latex: '\\varepsilon=\\dfrac{\\delta}{L},\\qquad \\sigma=E\\varepsilon,\\qquad \\nu=-\\dfrac{\\varepsilon_{lat}}{\\varepsilon_{axial}}',
    vars: [
      { sym: 'E', meaning: 'Young’s modulus', unit: 'Pa' },
      { sym: '\\nu', meaning: 'Poisson’s ratio', unit: '' },
    ],
    conditions: 'Below the proportional limit.',
    meaning: 'Linear elastic behaviour in uniaxial stress.',
    important: true,
    ref: { chapter: 2, section: 'Eqs. 2.1, 2.4, §2.4a', pages: '32–47' },
  },
  {
    id: 'f-u1-elongation',
    topicId: 'u1-strain',
    name: 'Elongation of a bar',
    latex: '\\delta=\\dfrac{PL}{EA}=\\sum\\dfrac{PL}{EA},\\qquad \\delta=\\int_0^L\\dfrac{P\\,dx}{EA}',
    vars: [{ sym: 'P', meaning: 'internal axial force (tension +)', unit: 'N' }],
    conditions: 'Elastic; P, E, A constant in each segment for the sum.',
    meaning: 'Axial deformation.',
    important: true,
    ref: { chapter: 2, section: 'Eqs. 2.6–2.7', pages: '37' },
  },
  {
    id: 'f-u1-compound',
    topicId: 'u1-indeterminate',
    name: 'Compound bar',
    latex: '\\dfrac{\\sigma_1}{E_1}=\\dfrac{\\sigma_2}{E_2},\\qquad P=\\sigma_1A_1+\\sigma_2A_2',
    vars: [{ sym: 'A_1,A_2', meaning: 'areas of the two materials', unit: 'm²' }],
    conditions: 'Equal lengths loaded through a rigid plate.',
    meaning: 'Equal strains; stresses in the ratio of the moduli.',
    ref: { chapter: 2, section: 'SP 2.7', pages: '55' },
  },
  {
    id: 'f-u1-thermal',
    topicId: 'u1-indeterminate',
    name: 'Thermal strain and stress',
    latex: '\\varepsilon_T=\\alpha\\,\\Delta T,\\qquad \\sigma=E\\alpha\\,\\Delta T,\\qquad \\sigma=E\\left(\\alpha\\Delta T-\\dfrac{\\Delta}{L}\\right)',
    vars: [
      { sym: '\\alpha', meaning: 'coefficient of thermal expansion', unit: '1/°C' },
      { sym: '\\Delta', meaning: 'yield of the supports', unit: 'm' },
    ],
    conditions: 'Fully restrained bar; the last form with supports yielding by Δ.',
    meaning: 'Stress from a prevented thermal deformation.',
    important: true,
    ref: { chapter: 2, section: 'Eq. 2.15, SP 2.11', pages: '63–65' },
  },
  {
    id: 'f-u1-energy',
    topicId: 'u1-energy',
    name: 'Strain energy of a bar',
    latex: 'U=\\tfrac12P\\delta=\\dfrac{P^2L}{2EA}=\\dfrac{\\sigma^2}{2E}\\,AL',
    vars: [{ sym: 'U', meaning: 'strain energy', unit: 'J' }],
    conditions: 'Gradually applied load, elastic.',
    meaning: 'Work done by the load, stored in the bar.',
    important: true,
    ref: { chapter: 12, section: 'Eq. 12.3', pages: '426' },
  },
  {
    id: 'f-u1-impact',
    topicId: 'u1-energy',
    name: 'Impact factor',
    latex: 'n=1+\\sqrt{1+\\dfrac{2h}{\\delta_s}},\\qquad \\delta_{max}=n\\delta_s,\\ \\sigma_{max}=n\\sigma_s',
    vars: [
      { sym: 'h', meaning: 'drop height', unit: 'm' },
      { sym: '\\delta_s', meaning: 'static deflection under the weight', unit: 'm' },
    ],
    conditions: 'Elastic, no rebound, no energy loss. n = 2 for a sudden load.',
    meaning: 'Multiplier from static to dynamic deflection, force and stress.',
    important: true,
    ref: { chapter: 12, section: 'Eq. 12.12', pages: '438' },
  },
  {
    id: 'f-u1-resilience',
    topicId: 'u1-energy',
    name: 'Modulus of resilience',
    latex: 'U_r=\\dfrac{\\sigma_{yp}^2}{2E}',
    vars: [{ sym: '\\sigma_{yp}', meaning: 'yield stress', unit: 'Pa' }],
    conditions: 'Per unit volume, up to yield.',
    meaning: 'Energy absorbed without permanent set.',
    ref: { chapter: 12, section: 'Eq. 12.14', pages: '439' },
  },
]
