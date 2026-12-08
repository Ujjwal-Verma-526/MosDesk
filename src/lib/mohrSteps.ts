/**
 * Step-by-step plane-stress transformation by Mohr's circle (and checked by the formulas).
 * Pytel's conventions, as in src/lib/mohr.ts: tension positive; τxy positive when it acts in +y on
 * the +x face; θ counterclockwise from x; on the circle a shear with a clockwise moment is plotted UP.
 * Every number comes from mohr.ts; `npm run check-beam` checks the steps.
 */
import { absMaxShear, principal, transform, type PlaneStress } from './mohr'

export interface MohrProblemData {
  s: PlaneStress
  unit: string
  /** angle (degrees, CCW from x) of an inclined plane's normal, if the question asks for it */
  theta?: number
  /** how the question names that plane, e.g. "plane AB" */
  planeName?: string
}

export type MohrFigure =
  | { type: 'element'; items: { s: PlaneStress; deg?: number; title: string }[]; caption: string }
  | { type: 'mohr'; rotate?: number; threeD?: boolean; caption: string }

export interface MohrStep {
  title: string
  body: string
  figure?: MohrFigure
}

export function fmt(v: number, digits = 4): string {
  if (!Number.isFinite(v)) return '—'
  if (Math.abs(v) < 1e-9) return '0'
  return String(Number(v.toPrecision(digits)))
}
/** a number in brackets if negative, for substitution */
const b = (v: number) => (v < 0 ? `(${fmt(v)})` : fmt(v))
const sgn = (v: number) => (v < 0 ? `- ${fmt(-v)}` : `+ ${fmt(v)}`)

export function mohrSteps(p: MohrProblemData): MohrStep[] {
  const { s, unit: u } = p
  const pr = principal(s)
  const d = (s.sx - s.sy) / 2
  const steps: MohrStep[] = []
  const pure = Math.abs(s.sx) < 1e-12 && Math.abs(s.sy) < 1e-12

  /* 1 ------------------------------------------------------------------ */
  steps.push({
    title: 'Read the stresses and fix the sign convention',
    body: [
      `$$\\sigma_x=${fmt(s.sx)}\\ \\text{${u}},\\qquad \\sigma_y=${fmt(s.sy)}\\ \\text{${u}},\\qquad \\tau_{xy}=${fmt(s.txy)}\\ \\text{${u}}$$`,
      pure ? 'Both normal stresses are zero: the element is in **pure shear** (the state at the surface of a shaft in torsion).' : '',
      String.raw`**Conventions** (Pytel; the same as most Indian texts):

- Normal stress: **tension positive**, compression negative.
- Shear stress: $\tau_{xy}$ is **positive when it acts in the $+y$ direction on the $+x$ face** (and so, by moment balance, in $+x$ on the $+y$ face). Positive $\tau_{xy}$ therefore turns the element's $x$ faces **counterclockwise** and its $y$ faces **clockwise**.
- Angles $\theta$ are measured **counterclockwise from the $x$-axis** to the normal of the plane.`,
      `Here $\\tau_{xy}${s.txy >= 0 ? '>0' : '<0'}$: on the right ($+x$) face the shear acts ${s.txy >= 0 ? 'upward' : 'downward'}.`,
    ]
      .filter(Boolean)
      .join('\n\n'),
    figure: { type: 'element', items: [{ s, title: 'given element' }], caption: 'The given state of stress on an element aligned with x and y.' },
  })

  /* 2 ------------------------------------------------------------------ */
  const xUp = -s.txy
  const yUp = s.txy
  steps.push({
    title: 'Plot the two face points',
    body: [
      String.raw`Axes: $\sigma$ horizontal (tension to the right), $\tau$ vertical. **Plotting rule:** a shear stress that tends to turn the element **clockwise** is plotted **above** the axis, counterclockwise below. With this rule an angle $2\theta$ on the circle runs in the **same sense** as $\theta$ on the element.`,
      `- **Point x** (the $x$ face): $\\sigma=\\sigma_x=${fmt(s.sx)}$; the shear on the $x$ face turns it ${s.txy >= 0 ? 'counterclockwise' : 'clockwise'}, so it is plotted ${Math.abs(s.txy) < 1e-12 ? 'on the axis' : s.txy >= 0 ? `**below**: x at $(${fmt(s.sx)},\\ ${fmt(xUp)})$` : `**above**: x at $(${fmt(s.sx)},\\ ${fmt(xUp)})$`}.`,
      `- **Point y** (the $y$ face): $\\sigma=\\sigma_y=${fmt(s.sy)}$; the shear on the $y$ face turns it the other way, so it is plotted ${Math.abs(s.txy) < 1e-12 ? 'on the axis' : `at $(${fmt(s.sy)},\\ ${fmt(yUp)})$`}.`,
      '- Join x and y: the line is a **diameter** of the circle. The x and y faces are 90° apart on the element, so they are 180° apart on the circle.',
    ].join('\n'),
    figure: { type: 'mohr', caption: 'Mohr’s circle: points x and y, the diameter through them, the centre C and the principal points.' },
  })

  /* 3 ------------------------------------------------------------------ */
  steps.push({
    title: 'Centre and radius',
    body: [
      'The centre lies on the σ-axis halfway between x and y; the radius is the hypotenuse of the triangle from C to point x.',
      `$$C=\\frac{\\sigma_x+\\sigma_y}{2}=\\frac{${fmt(s.sx)}+${b(s.sy)}}{2}=${fmt(pr.c)}\\ \\text{${u}}$$`,
      `$$R=\\sqrt{\\left(\\frac{\\sigma_x-\\sigma_y}{2}\\right)^2+\\tau_{xy}^2}=\\sqrt{(${fmt(d)})^2+(${fmt(s.txy)})^2}=${fmt(pr.R)}\\ \\text{${u}}$$`,
      `(Horizontal leg of the triangle $=\\lvert\\sigma_x-C\\rvert=${fmt(Math.abs(d))}$, vertical leg $=\\lvert\\tau_{xy}\\rvert=${fmt(Math.abs(s.txy))}$.)`,
    ].join('\n\n'),
  })

  /* 4 ------------------------------------------------------------------ */
  steps.push({
    title: 'Principal stresses',
    body: [
      'The circle cuts the σ-axis at the two points where the shear stress is zero: these are the **principal stresses**.',
      `$$\\sigma_1=C+R=${fmt(pr.c)}+${fmt(pr.R)}=${fmt(pr.s1)}\\ \\text{${u}},\\qquad \\sigma_2=C-R=${fmt(pr.c)}-${fmt(pr.R)}=${fmt(pr.s2)}\\ \\text{${u}}$$`,
      String.raw`Formula check: $\sigma_{1,2}=\dfrac{\sigma_x+\sigma_y}{2}\pm\sqrt{\left(\dfrac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}$, the same numbers.` +
        ` Invariant check: $\\sigma_1+\\sigma_2=${fmt(pr.s1 + pr.s2)}=\\sigma_x+\\sigma_y=${fmt(s.sx + s.sy)}$ ✓.`,
    ].join('\n\n'),
  })

  /* 5 ------------------------------------------------------------------ */
  const t1 = pr.theta1
  const t2 = t1 > 0 ? t1 - 90 : t1 + 90
  const atRot = transform(s, t1)
  const ratio = Math.abs(s.sx - s.sy) < 1e-12 ? null : (2 * s.txy) / (s.sx - s.sy)
  steps.push({
    title: 'Principal planes (the angle θp)',
    body: [
      ratio === null
        ? String.raw`Here $\sigma_x=\sigma_y$, so $\tan 2\theta_p=\dfrac{2\tau_{xy}}{\sigma_x-\sigma_y}$ is infinite: $2\theta_p=\pm90°$, $\theta_p=\pm45°$.`
        : `$$\\tan 2\\theta_p=\\frac{2\\tau_{xy}}{\\sigma_x-\\sigma_y}=\\frac{2(${fmt(s.txy)})}{${fmt(s.sx)}-${b(s.sy)}}=${fmt(ratio)}$$`,
      String.raw`This equation has two roots 90° apart, and they give the two principal planes. **Which is $\sigma_1$?** On the circle, the angle from x to $\sigma_1$ is $2\theta_1$. Its tangent is the vertical leg over the horizontal leg, and the quadrant of point x fixes its sign:`,
      `$$2\\theta_1=${fmt(2 * t1)}°\\quad\\Rightarrow\\quad \\theta_1=${fmt(t1)}°\\ \\text{(${t1 >= 0 ? 'counterclockwise' : 'clockwise'} from } x)$$`,
      `So $\\sigma_1=${fmt(pr.s1)}$ ${u} acts on the plane whose normal is at **${fmt(t1)}°** from $x$, and $\\sigma_2=${fmt(pr.s2)}$ ${u} on the plane at **${fmt(t2)}°**. There is no shear stress on either.`,
      `Check with the transformation equation $\\sigma_{x'}=C+\\dfrac{\\sigma_x-\\sigma_y}{2}\\cos2\\theta+\\tau_{xy}\\sin2\\theta$ at $\\theta=${fmt(t1)}°$: $${fmt(pr.c)}${sgn(d)}\\cos(${fmt(2 * t1)}°)${sgn(s.txy)}\\sin(${fmt(2 * t1)}°)=${fmt(atRot.sx)}$ ✓ $(=\\sigma_1)$, and $\\tau_{x'y'}=${fmt(Math.abs(atRot.txy) < 1e-9 ? 0 : atRot.txy)}$ ✓.`,
    ].join('\n\n'),
    figure: {
      type: 'element',
      items: [
        { s, title: 'given' },
        { s: { sx: pr.s1, sy: pr.s2, txy: 0 }, deg: t1, title: `principal, θ1 = ${fmt(t1)}°` },
      ],
      caption: `The principal element: rotate the element ${fmt(Math.abs(t1))}° ${t1 >= 0 ? 'counterclockwise' : 'clockwise'}; σ1 = ${fmt(pr.s1)} along x′, σ2 = ${fmt(pr.s2)} along y′, no shear.`,
    },
  })

  /* 6 ------------------------------------------------------------------ */
  const ts = pr.thetaS
  const atS = transform(s, ts)
  steps.push({
    title: 'Maximum in-plane shear stress and its planes',
    body: [
      'The highest and lowest points of the circle carry the largest shear. Their height is the radius:',
      `$$\\tau_{max}=R=\\frac{\\sigma_1-\\sigma_2}{2}=\\frac{${fmt(pr.s1)}-${b(pr.s2)}}{2}=${fmt(pr.R)}\\ \\text{${u}}$$`,
      `These points are 90° around the circle from the principal points, so the planes of maximum shear are **45° from the principal planes**: $\\theta_s=\\theta_1-45°=${fmt(ts)}°$ (and $${fmt(ts + 90)}°$).`,
      `On these planes the normal stress is **not zero**: both faces carry $\\sigma=C=${fmt(pr.c)}$ ${u}. Check by transformation at $\\theta=${fmt(ts)}°$: $\\sigma_{x'}=${fmt(atS.sx)}$, $\\tau_{x'y'}=${fmt(atS.txy)}$ ✓.`,
    ].join('\n\n'),
    figure: {
      type: 'element',
      items: [
        { s: { sx: pr.s1, sy: pr.s2, txy: 0 }, deg: t1, title: 'principal' },
        { s: atS, deg: ts, title: `max shear, θs = ${fmt(ts)}°` },
      ],
      caption: `The element of maximum in-plane shear, at 45° to the principal element: τ = ${fmt(pr.R)} with σ = ${fmt(pr.c)} on both faces.`,
    },
  })

  /* 7 ------------------------------------------------------------------ */
  if (p.theta !== undefined) {
    const th = p.theta
    const r = transform(s, th)
    const name = p.planeName ?? 'the inclined plane'
    const twoTh = 2 * th
    const ang = 2 * t1 - twoTh // angle between x′ point and σ1 point, on the circle
    steps.push({
      title: `Stresses on ${name} (θ = ${fmt(th)}°)`,
      body: [
        `**By the circle.** The normal of ${name} is at $\\theta=${fmt(th)}°$ from $x$, so on the circle rotate the diameter **$2\\theta=${fmt(twoTh)}°$ ${th >= 0 ? 'counterclockwise' : 'clockwise'}** from point x to point x′ (and from y to y′).`,
        `Point x′ is then ${fmt(Math.abs(ang))}° from the σ1 point ($2\\theta_1-2\\theta=${fmt(2 * t1)}°-${b(twoTh)}°$), so`,
        `$$\\sigma_{x'}=C+R\\cos(2\\theta_1-2\\theta)=${fmt(pr.c)}+${fmt(pr.R)}\\cos(${fmt(ang)}°)=${fmt(r.sx)}\\ \\text{${u}}$$`,
        `$$\\lvert\\tau_{x'y'}\\rvert=R\\,\\lvert\\sin(2\\theta_1-2\\theta)\\rvert=${fmt(pr.R)}\\,\\lvert\\sin(${fmt(ang)}°)\\rvert=${fmt(Math.abs(r.txy))}\\ \\text{${u}}$$`,
        '**By the transformation equations** (the same answer, with the sign of the shear):',
        `$$\\sigma_{x'}=\\frac{\\sigma_x+\\sigma_y}{2}+\\frac{\\sigma_x-\\sigma_y}{2}\\cos2\\theta+\\tau_{xy}\\sin2\\theta=${fmt(pr.c)}${sgn(d)}\\cos(${fmt(twoTh)}°)${sgn(s.txy)}\\sin(${fmt(twoTh)}°)=${fmt(r.sx)}$$`,
        `$$\\tau_{x'y'}=-\\frac{\\sigma_x-\\sigma_y}{2}\\sin2\\theta+\\tau_{xy}\\cos2\\theta=${fmt(-d)}\\sin(${fmt(twoTh)}°)${sgn(s.txy)}\\cos(${fmt(twoTh)}°)=${fmt(r.txy)}$$`,
        `$$\\sigma_{y'}=\\sigma_x+\\sigma_y-\\sigma_{x'}=${fmt(s.sx + s.sy)}-${b(r.sx)}=${fmt(r.sy)}$$`,
        `So on ${name}: **normal stress ${fmt(r.sx)} ${u}** (${r.sx >= 0 ? 'tension' : 'compression'}) and **shear stress ${fmt(Math.abs(r.txy))} ${u}**. $\\tau_{x'y'}${r.txy >= 0 ? '>0' : '<0'}$: on the $x'$ face it acts in the ${r.txy >= 0 ? '$+y\'$' : '$-y\'$'} direction. The resultant stress on the plane is $\\sqrt{\\sigma_{x'}^2+\\tau_{x'y'}^2}=${fmt(Math.hypot(r.sx, r.txy))}$ ${u}.`,
      ].join('\n\n'),
      figure: { type: 'mohr', rotate: th, caption: `The diameter turned 2θ = ${fmt(twoTh)}°: the dashed line x′y′ gives the stresses on ${name}.` },
    })
    steps.push({
      title: `Sketch the rotated element`,
      body: `Draw the element turned ${fmt(Math.abs(th))}° ${th >= 0 ? 'counterclockwise' : 'clockwise'} and put the stresses on it: $\\sigma_{x'}=${fmt(r.sx)}$, $\\sigma_{y'}=${fmt(r.sy)}$, $\\tau_{x'y'}=${fmt(r.txy)}$ ${u}. Check: $\\sigma_{x'}+\\sigma_{y'}=${fmt(r.sx + r.sy)}=\\sigma_x+\\sigma_y$ ✓ (the sum of normal stresses does not depend on the orientation).`,
      figure: {
        type: 'element',
        items: [
          { s, title: 'given' },
          { s: r, deg: th, title: `θ = ${fmt(th)}°` },
        ],
        caption: `The same state of stress, on an element rotated ${fmt(th)}°.`,
      },
    })
  }

  /* 8 ------------------------------------------------------------------ */
  const tAbs = absMaxShear(pr.s1, pr.s2, 0)
  const sameSign = pr.s1 * pr.s2 > 0
  steps.push({
    title: 'Absolute maximum shear stress (the third dimension)',
    body: [
      String.raw`In plane stress the third principal stress (normal to the element) is $\sigma_3=0$. The three principal stresses give **three circles**, on diameters $(\sigma_1,\sigma_2)$, $(\sigma_1,0)$ and $(\sigma_2,0)$; the largest of them gives the absolute maximum shear:`,
      `$$\\tau_{abs}=\\max\\left(\\frac{\\lvert\\sigma_1-\\sigma_2\\rvert}{2},\\ \\frac{\\lvert\\sigma_1\\rvert}{2},\\ \\frac{\\lvert\\sigma_2\\rvert}{2}\\right)=\\max(${fmt(pr.R)},\\ ${fmt(Math.abs(pr.s1) / 2)},\\ ${fmt(Math.abs(pr.s2) / 2)})=${fmt(tAbs)}\\ \\text{${u}}$$`,
      sameSign
        ? `σ1 and σ2 have the **same sign**, so the in-plane circle is not the biggest: the absolute maximum shear (${fmt(tAbs)}) is larger than the in-plane value (${fmt(pr.R)}), and it acts on planes at 45° to the element's surface.`
        : `σ1 and σ2 have **opposite signs**, so the in-plane circle is the biggest: $\\tau_{abs}=\\tau_{max}=${fmt(pr.R)}$ ${u}.`,
    ].join('\n\n'),
    figure: { type: 'mohr', threeD: true, caption: 'The three Mohr’s circles of plane stress (σ3 = 0): the outer circle gives the absolute maximum shear.' },
  })

  /* 9 ------------------------------------------------------------------ */
  const r = p.theta !== undefined ? transform(s, p.theta) : undefined
  steps.push({
    title: 'Answer',
    body: [
      `- Principal stresses: **σ1 = ${fmt(pr.s1)} ${u}**, **σ2 = ${fmt(pr.s2)} ${u}**, on planes at **θp = ${fmt(t1)}°** and **${fmt(t2)}°** from x.`,
      `- Maximum in-plane shear: **τmax = ${fmt(pr.R)} ${u}**, on planes at ${fmt(ts)}° and ${fmt(ts + 90)}°, with normal stress ${fmt(pr.c)} ${u} on them.`,
      r ? `- On ${p.planeName ?? 'the inclined plane'} (θ = ${fmt(p.theta!)}°): **σ = ${fmt(r.sx)} ${u}, τ = ${fmt(Math.abs(r.txy))} ${u}** (σy′ = ${fmt(r.sy)}).` : '',
      `- Absolute maximum shear (σ3 = 0): ${fmt(tAbs)} ${u}.`,
    ]
      .filter(Boolean)
      .join('\n'),
    figure: { type: 'mohr', rotate: p.theta, caption: 'The finished circle with every answer marked on it.' },
  })
  return steps
}
