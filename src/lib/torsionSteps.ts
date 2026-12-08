/**
 * Step-by-step torsion solutions for circular shafts (solid and hollow), written out from the data.
 *
 * Three kinds of problem:
 *  - analysis: a shaft of one or more segments with torques at stations (shaft.ts conventions);
 *    reactions, internal torque per segment, J, maximum shear stress and the angle of twist.
 *  - design:   find the diameter from a torque (or power and speed), a shear-stress limit and an
 *    angle-of-twist limit; optional hollow ratio and a comparison with the solid shaft.
 *  - capacity: the largest torque a given shaft can carry under both limits.
 *
 * SI throughout: N, m, Pa. Printed in N·m, mm, MPa and degrees. Every number comes from the formulas
 * below and is checked against src/lib/shaft.ts by `npm run check-beam`.
 */
import { polarJ, solveShaft, type ShaftSpec } from './shaft'

export interface Station {
  x: number
  name: string
}

export interface PowerItem {
  x: number
  /** kW; positive = power put in (driving), negative = power taken off */
  P: number
}

export type TorsionProblemData =
  | { kind: 'analysis'; spec: ShaftSpec; names: Station[]; power?: { rpm: number; items: PowerItem[] }; tauAllow?: number }
  | {
      kind: 'design'
      /** torque, N·m; or give power */
      T?: number
      power?: { kW: number; rpm: number }
      tauAllow: number
      /** allowed twist in degrees over `thetaLength` (m) */
      thetaDeg?: number
      thetaLength?: number
      G: number
      /** inner/outer diameter ratio; 0 = solid */
      k?: number
      /** also size a solid shaft for the same duty and compare weights (hollow problems) */
      compareSolid?: boolean
    }
  | { kind: 'capacity'; d: number; di?: number; tauAllow: number; thetaDeg?: number; thetaLength?: number; G: number }

export type TorsionFigure =
  | { type: 'shaft'; panels: ('shaft' | 'torque' | 'twist')[]; bare?: boolean; caption: string }
  | { type: 'section'; d: number; di: number; T: number; caption: string }

export interface TorsionStep {
  title: string
  body: string
  figure?: TorsionFigure
}

/* ------------------------------ formatting ------------------------------ */

export function fmt(v: number, digits = 4): string {
  if (!Number.isFinite(v)) return '—'
  if (Math.abs(v) < 1e-12) return '0'
  const p = Number(v.toPrecision(digits))
  return String(p)
}
const mm = (m: number) => fmt(m * 1000)
const MPa = (pa: number) => fmt(pa / 1e6)
const deg = (rad: number) => fmt((rad * 180) / Math.PI)
const Nm = (t: number) => fmt(t)
/** J in mm⁴ as a ×10⁶ number */
const Jmm = (j: number) => `${fmt((j * 1e12) / 1e6)}\\times10^{6}\\ \\text{mm}^4`
const GPa = (g: number) => fmt(g / 1e9)

function nameAt(names: Station[], x: number): string {
  const hit = names.find((n) => Math.abs(n.x - x) < 1e-9)
  return hit ? hit.name : `x=${fmt(x)}`
}

const SIGN_NOTE = String.raw`**Sign convention.** A torque is drawn as a double-headed vector along the shaft axis (right-hand rule: curl the fingers the way it turns, the thumb gives the vector). The internal torque $T$ in a segment is **positive when its vector points away from the cut face**. The sign only records the sense; the stress uses the magnitude.`

function jText(d: number, di: number): string {
  return di > 0
    ? String.raw`J=\frac{\pi}{32}\left(d_o^4-d_i^4\right)=\frac{\pi}{32}\left(${mm(d)}^4-${mm(di)}^4\right)=${Jmm(polarJ(d, di))}`
    : String.raw`J=\frac{\pi d^4}{32}=\frac{\pi(${mm(d)})^4}{32}=${Jmm(polarJ(d))}`
}

/* ------------------------------ analysis ------------------------------ */

function analysisSteps(p: Extract<TorsionProblemData, { kind: 'analysis' }>): TorsionStep[] {
  const { spec, names } = p
  const r = solveShaft(spec)
  const steps: TorsionStep[] = []
  const bounds = [0]
  spec.segments.forEach((s) => bounds.push(bounds[bounds.length - 1] + s.length))
  const segName = (i: number) => `${nameAt(names, bounds[i])}${nameAt(names, bounds[i + 1])}`

  const segLines = spec.segments
    .map(
      (s, i) =>
        `- **${segName(i)}**: length ${fmt(s.length)} m, ${s.di ? `hollow, $d_o=${mm(s.d)}$ mm, $d_i=${mm(s.di)}$ mm` : `solid, $d=${mm(s.d)}$ mm`}, $G=${GPa(s.G)}$ GPa`,
    )
    .join('\n')
  const torqueLines = spec.torques
    .map((t) => `- $${Nm(Math.abs(t.T))}$ N·m at **${nameAt(names, t.x)}**, vector pointing ${t.T > 0 ? 'right (+x)' : 'left (−x)'}`)
    .join('\n')
  const support =
    spec.fixed === 'left'
      ? `The left end **${nameAt(names, 0)}** is built in; the right end is free.`
      : spec.fixed === 'right'
        ? `The right end **${nameAt(names, bounds[bounds.length - 1])}** is built in; the left end is free.`
        : spec.fixed === 'both'
          ? `**Both ends are built in**: the wall torques cannot be found from statics alone (statically indeterminate).`
          : 'The shaft turns in bearings: the applied torques balance each other, and twists are measured relative to the left end.'
  steps.push({
    title: 'Read the problem and draw the shaft',
    body: [`Segments:\n\n${segLines}`, `Applied torques:\n\n${torqueLines}`, support, SIGN_NOTE].join('\n\n'),
    figure: { type: 'shaft', panels: ['shaft'], bare: true, caption: 'The shaft as set: segments, diameters and the applied torques.' },
  })

  if (p.power) {
    const { rpm, items } = p.power
    const omega = (2 * Math.PI * rpm) / 60
    steps.push({
      title: 'Torques from the power',
      body: [
        String.raw`Power and torque: $P=T\omega$ with $\omega=\dfrac{2\pi N}{60}$. Here $N=${fmt(rpm)}$ rpm, so $\omega=\dfrac{2\pi(${fmt(rpm)})}{60}=${fmt(omega)}$ rad/s.`,
        items
          .map((it) => `- At **${nameAt(names, it.x)}**: $T=\\dfrac{P}{\\omega}=\\dfrac{${fmt(Math.abs(it.P))}\\times10^3}{${fmt(omega)}}=${Nm((Math.abs(it.P) * 1000) / omega)}$ N·m (${it.P > 0 ? 'power put in: driving torque' : 'power taken off: resisting torque'})`)
          .join('\n'),
        'The driving torque must balance the resisting torques: the power in equals the power out.',
      ].join('\n\n'),
    })
  }

  // reactions and internal torque
  const total = spec.torques.reduce((s, t) => s + t.T, 0)
  const lines: string[] = []
  if (spec.fixed === 'left' || spec.fixed === 'right') {
    const at = spec.fixed === 'left' ? nameAt(names, 0) : nameAt(names, bounds[bounds.length - 1])
    const R = spec.fixed === 'left' ? r.reactionLeft : r.reactionRight
    lines.push(
      `**Equilibrium of the whole shaft**, $\\Sigma M_x=0$: the wall torque balances the applied ones, $T_{${at}}=-(${spec.torques.map((t) => fmt(t.T)).join(' + ')})=${Nm(R)}$ N·m (vector ${R >= 0 ? 'to the right' : 'to the left'}).`,
    )
    lines.push(
      spec.fixed === 'left'
        ? 'For each segment, cut it and take the part **to the right of the cut** (it has no unknown wall torque). Equilibrium of that part gives the internal torque = the sum of the torque vectors acting on it.'
        : 'For each segment, cut it and take the part **to the left of the cut** (it has no unknown wall torque). Equilibrium gives the internal torque = minus the sum of the torque vectors acting on it.',
    )
  } else if (spec.fixed === 'both') {
    const flex = spec.segments.map((s) => s.length / (s.G * polarJ(s.d, s.di)))
    lines.push(String.raw`Let the left wall exert an unknown torque vector $T_L$. Cut segment $i$ and take the part to its left: $T_i=-(T_L+\Sigma\,\text{applied torques to the left of the cut})$.`)
    lines.push(String.raw`**Compatibility:** both ends are fixed, so the total twist is zero: $\displaystyle\sum_i \frac{T_iL_i}{G_iJ_i}=0$.`)
    lines.push(
      `With the flexibilities $L_i/(G_iJ_i)$ = ${flex.map((f, i) => `${segName(i)}: $${fmt(f)}$ rad/(N·m)`).join(', ')}, this one equation gives $T_L=${Nm(r.reactionLeft)}$ N·m, and then $T_R=-(\\Sigma T_{applied}+T_L)=${Nm(r.reactionRight)}$ N·m.`,
    )
  } else {
    lines.push(`The applied torques add to ${fmt(total)} N·m (zero, as they must for a shaft in bearings). Take the part to the left of each cut: internal torque = minus the sum of the torque vectors on it.`)
  }
  const segT = r.segments.map((s, i) => `- **${segName(i)}**: $T_{${segName(i)}}=${Nm(s.T)}$ N·m`).join('\n')
  steps.push({
    title: spec.fixed === 'both' ? 'Wall torques (statically indeterminate) and internal torques' : 'Reactions and the internal torque in each segment',
    body: `${lines.join('\n\n')}\n\nInternal torques:\n\n${segT}`,
    figure: { type: 'shaft', panels: ['shaft', 'torque'], caption: 'The shaft and its torque diagram: the internal torque is constant in each segment and jumps at every applied torque.' },
  })

  r.segments.forEach((s, i) => {
    const seg = spec.segments[i]
    const di = seg.di ?? 0
    const tau = Math.abs(s.T) * (seg.d / 2) / s.J
    const tauIn = di > 0 ? (Math.abs(s.T) * (di / 2)) / s.J : 0
    steps.push({
      title: `Segment ${segName(i)}: polar moment and maximum shear stress`,
      body: [
        `$$${jText(seg.d, di)}$$`,
        String.raw`Torsion formula, $\dfrac{T}{J}=\dfrac{\tau}{\rho}$, so the shear stress grows linearly from the centre and is largest at the outer surface, $\rho=d_o/2=${mm(seg.d / 2)}$ mm:`,
        `$$\\tau_{max}=\\frac{T\\,(d_o/2)}{J}=\\frac{${Nm(Math.abs(s.T))}\\times10^3\\,(${mm(seg.d / 2)})}{${fmt((s.J * 1e12) / 1e6)}\\times10^{6}}=${MPa(tau)}\\ \\text{MPa}$$`,
        di > 0
          ? `At the bore, $\\rho=${mm(di / 2)}$ mm: $\\tau_{inner}=\\tau_{max}\\dfrac{d_i}{d_o}=${MPa(tauIn)}$ MPa. (A hollow shaft has no lightly stressed core, which is why it is efficient.)`
          : `At the centre $\\tau=0$. ${seg.di ? '' : String.raw`(Same thing in one step: $\tau_{max}=\dfrac{16T}{\pi d^3}$.)`}`,
      ].join('\n\n'),
      figure: { type: 'section', d: seg.d, di, T: Math.abs(s.T), caption: `Shear stress across the section of ${segName(i)}: zero at the centre (or ${di > 0 ? 'smallest at the bore' : 'the axis'}), largest at the surface.` },
    })
  })

  const twistRows = r.segments
    .map((s, i) => {
      const seg = spec.segments[i]
      return `- **${segName(i)}**: $\\theta=\\dfrac{TL}{GJ}=\\dfrac{${Nm(s.T)}\\,(${fmt(seg.length)})}{${GPa(seg.G)}\\times10^9\\,(${fmt(s.J * 1e6)}\\times10^{-6})}=${fmt(s.twist)}$ rad $=${deg(s.twist)}°$`
    })
    .join('\n')
  const ref = spec.fixed === 'right' ? nameAt(names, bounds[bounds.length - 1]) : nameAt(names, 0)
  const stationRows = r.stations.map((st) => `${nameAt(names, st.x)}: $${fmt(st.phi)}$ rad $(${deg(st.phi)}°)$`).join('; ')
  steps.push({
    title: 'Angle of twist',
    body: [
      `Each segment twists by $\\theta=TL/(GJ)$, with the sign of its internal torque (J in m⁴ here: $10^{6}$ mm⁴ $=10^{-6}$ m⁴):`,
      twistRows,
      `Add the twists from the ${spec.fixed === 'none' ? 'left end' : 'fixed end'} (${ref}, which does not rotate${spec.fixed === 'none' ? ' by choice' : ''}). Rotation at each station: ${stationRows}.`,
    ].join('\n\n'),
    figure: { type: 'shaft', panels: ['shaft', 'twist'], caption: 'Rotation of each section along the shaft, measured from the fixed end: a straight line in each segment.' },
  })

  const worst = r.segments.reduce((a, s, i) => (Math.abs(s.tauMax) > Math.abs(a.t) ? { t: s.tauMax, i } : a), { t: 0, i: 0 })
  const freeEnd = spec.fixed === 'left' ? r.stations[r.stations.length - 1] : r.stations[0]
  steps.push({
    title: 'Answer',
    body: [
      `- Maximum shear stress: **$${MPa(Math.abs(worst.t))}$ MPa** in segment ${segName(worst.i)}${p.tauAllow ? `, against the allowed ${MPa(p.tauAllow)} MPa: ${Math.abs(worst.t) <= p.tauAllow ? 'safe' : 'NOT safe'}` : ''}.`,
      spec.fixed === 'left' || spec.fixed === 'right'
        ? `- Rotation of the free end ${nameAt(names, freeEnd.x)}: **$${fmt(freeEnd.phi)}$ rad $=${deg(freeEnd.phi)}°$**.`
        : `- Largest rotation: ${(() => {
            const m = r.stations.reduce((a, s) => (Math.abs(s.phi) > Math.abs(a.phi) ? s : a), r.stations[0])
            return `**$${deg(m.phi)}°$** at ${nameAt(names, m.x)}`
          })()}.`,
      '- Check: the torque diagram closes (the wall torque or the balance of applied torques), and every stress used the magnitude of the internal torque of its own segment.',
    ].join('\n'),
    figure: { type: 'shaft', panels: ['shaft', 'torque', 'twist'], caption: 'Summary: the shaft, its torque diagram and its rotation diagram (computed).' },
  })
  return steps
}

/* ------------------------------ design ------------------------------ */

export function designResult(p: Extract<TorsionProblemData, { kind: 'design' }>) {
  const omega = p.power ? (2 * Math.PI * p.power.rpm) / 60 : 0
  const T = p.T ?? (p.power!.kW * 1000) / omega
  const k = p.k ?? 0
  const f = 1 - k ** 4
  const dStrength = Math.cbrt((16 * T) / (Math.PI * p.tauAllow * f))
  const thetaPerLen = p.thetaDeg !== undefined && p.thetaLength ? (p.thetaDeg * Math.PI) / 180 / p.thetaLength : undefined
  const dStiff = thetaPerLen ? Math.pow((32 * T) / (Math.PI * p.G * thetaPerLen * f), 0.25) : undefined
  const dReq = Math.max(dStrength, dStiff ?? 0)
  const dChosen = Math.ceil(dReq * 1000 - 1e-9) / 1000
  return { omega, T, k, f, dStrength, dStiff, thetaPerLen, dReq, dChosen }
}

function designSteps(p: Extract<TorsionProblemData, { kind: 'design' }>): TorsionStep[] {
  const res = designResult(p)
  const { T, k, f, dStrength, dStiff, thetaPerLen, dReq, dChosen } = res
  const hollow = k > 0
  const steps: TorsionStep[] = []
  steps.push({
    title: 'Read the problem',
    body: [
      `${hollow ? `Hollow shaft with $d_i=${fmt(k)}\\,d_o$` : 'Solid shaft'}. Limits: shear stress $\\tau\\le${MPa(p.tauAllow)}$ MPa${p.thetaDeg !== undefined ? `, angle of twist $\\le${fmt(p.thetaDeg)}°$ in ${fmt(p.thetaLength!)} m` : ''}; $G=${GPa(p.G)}$ GPa.`,
      'A shaft must satisfy **both** conditions, strength and stiffness. Size it for each, then take the larger diameter.',
    ].join('\n\n'),
  })
  if (p.power) {
    steps.push({
      title: 'Torque from the power',
      body: String.raw`$P=T\omega$, $\omega=\dfrac{2\pi N}{60}=\dfrac{2\pi(${fmt(p.power.rpm)})}{60}=${fmt(res.omega)}$ rad/s (a frequency $f$ in Hz gives $\omega=2\pi f$).

$$T=\frac{P}{\omega}=\frac{${fmt(p.power.kW)}\times10^3}{${fmt(res.omega)}}=${Nm(T)}\ \text{N·m}$$`,
    })
  }
  steps.push({
    title: 'Strength: diameter for the allowed shear stress',
    body: [
      hollow
        ? String.raw`$\tau_{max}=\dfrac{T(d_o/2)}{J}$ with $J=\dfrac{\pi d_o^4}{32}(1-k^4)$, $k=d_i/d_o=${fmt(k)}$, gives $\tau_{max}=\dfrac{16T}{\pi d_o^3(1-k^4)}$, so`
        : String.raw`$\tau_{max}=\dfrac{T(d/2)}{J}=\dfrac{16T}{\pi d^3}$, so`,
      `$$d${hollow ? '_o' : ''}\\ge\\left[\\frac{16T}{\\pi\\tau_{allow}${hollow ? '(1-k^4)' : ''}}\\right]^{1/3}=\\left[\\frac{16(${Nm(T)})}{\\pi(${MPa(p.tauAllow)}\\times10^6)${hollow ? `(${fmt(f)})` : ''}}\\right]^{1/3}=${mm(dStrength)}\\ \\text{mm}$$`,
    ].join('\n\n'),
  })
  if (dStiff !== undefined) {
    steps.push({
      title: 'Stiffness: diameter for the allowed angle of twist',
      body: [
        String.raw`Allowed twist per unit length: $\dfrac{\theta}{L}=\dfrac{${fmt(p.thetaDeg!)}\times\pi/180}{${fmt(p.thetaLength!)}}=${fmt(thetaPerLen!)}$ rad/m. From $\dfrac{T}{J}=\dfrac{G\theta}{L}$: $J\ge\dfrac{T}{G(\theta/L)}$, with $J=\dfrac{\pi d${hollow ? '_o' : ''}^4}{32}${hollow ? '(1-k^4)' : ''}$:`,
        `$$d${hollow ? '_o' : ''}\\ge\\left[\\frac{32T}{\\pi G(\\theta/L)${hollow ? '(1-k^4)' : ''}}\\right]^{1/4}=\\left[\\frac{32(${Nm(T)})}{\\pi(${GPa(p.G)}\\times10^9)(${fmt(thetaPerLen!)})${hollow ? `(${fmt(f)})` : ''}}\\right]^{1/4}=${mm(dStiff)}\\ \\text{mm}$$`,
      ].join('\n\n'),
    })
  }
  const J = polarJ(dChosen, k * dChosen)
  const tau = (T * dChosen) / 2 / J
  steps.push({
    title: 'Choose the diameter and check it',
    body: [
      dStiff !== undefined
        ? `Strength needs ${mm(dStrength)} mm, stiffness needs ${mm(dStiff)} mm. The **${dStiff > dStrength ? 'stiffness' : 'strength'}** condition governs: $d${hollow ? '_o' : ''}\\ge${mm(dReq)}$ mm.`
        : `$d${hollow ? '_o' : ''}\\ge${mm(dReq)}$ mm.`,
      `Round up to a whole millimetre: **$d${hollow ? '_o' : ''}=${mm(dChosen)}$ mm**${hollow ? `, $d_i=${fmt(k)}\\times${mm(dChosen)}=${mm(k * dChosen)}$ mm` : ''}.`,
      `Check: $${jText(dChosen, k * dChosen)}$; $\\tau_{max}=\\dfrac{T(d/2)}{J}=${MPa(tau)}$ MPa $\\le${MPa(p.tauAllow)}$ ✓${thetaPerLen ? `; $\\theta/L=\\dfrac{T}{GJ}=${fmt(T / (p.G * J))}$ rad/m $\\le${fmt(thetaPerLen)}$ ✓` : ''}.`,
    ].join('\n\n'),
    figure: { type: 'section', d: dChosen, di: k * dChosen, T, caption: `The chosen section under T = ${Nm(T)} N·m: shear stress largest at the surface.` },
  })
  if (hollow && p.compareSolid) {
    const solid = designResult({ ...p, k: 0 })
    const aH = (Math.PI / 4) * (dChosen ** 2 - (k * dChosen) ** 2)
    const aS = (Math.PI / 4) * solid.dChosen ** 2
    steps.push({
      title: 'Compare with a solid shaft for the same duty',
      body: [
        `Repeat the sizing with $k=0$: strength gives ${mm(solid.dStrength)} mm${solid.dStiff !== undefined ? `, stiffness ${mm(solid.dStiff)} mm` : ''}, so a solid shaft needs **$d=${mm(solid.dChosen)}$ mm**.`,
        `Weight is proportional to the cross-sectional area (same material and length): hollow $A=\\tfrac{\\pi}{4}(${mm(dChosen)}^2-${mm(k * dChosen)}^2)=${fmt(aH * 1e6)}$ mm², solid $A=\\tfrac{\\pi}{4}(${mm(solid.dChosen)})^2=${fmt(aS * 1e6)}$ mm².`,
        `The hollow shaft weighs **${fmt((aH / aS) * 100, 3)} %** of the solid one: a saving of ${fmt((1 - aH / aS) * 100, 3)} %. The material near the centre carries little stress, so removing it costs little strength.`,
      ].join('\n\n'),
      figure: { type: 'section', d: solid.dChosen, di: 0, T, caption: `The equivalent solid shaft, d = ${mm(solid.dChosen)} mm, under the same torque.` },
    })
  }
  return steps
}

/* ------------------------------ capacity ------------------------------ */

export function capacityResult(p: Extract<TorsionProblemData, { kind: 'capacity' }>) {
  const di = p.di ?? 0
  const J = polarJ(p.d, di)
  const Tstrength = (p.tauAllow * J) / (p.d / 2)
  const thetaPerLen = p.thetaDeg !== undefined && p.thetaLength ? (p.thetaDeg * Math.PI) / 180 / p.thetaLength : undefined
  const Tstiff = thetaPerLen ? p.G * J * thetaPerLen : undefined
  const Tmax = Math.min(Tstrength, Tstiff ?? Infinity)
  return { di, J, Tstrength, Tstiff, thetaPerLen, Tmax }
}

function capacitySteps(p: Extract<TorsionProblemData, { kind: 'capacity' }>): TorsionStep[] {
  const { di, J, Tstrength, Tstiff, thetaPerLen, Tmax } = capacityResult(p)
  return [
    {
      title: 'Read the problem',
      body: `${di > 0 ? `Hollow shaft, $d_o=${mm(p.d)}$ mm, $d_i=${mm(di)}$ mm` : `Solid shaft, $d=${mm(p.d)}$ mm`}. Limits: $\\tau\\le${MPa(p.tauAllow)}$ MPa${p.thetaDeg !== undefined ? `, twist $\\le${fmt(p.thetaDeg)}°$ in ${fmt(p.thetaLength!)} m` : ''}; $G=${GPa(p.G)}$ GPa. The safe torque is the **smaller** of the torques allowed by each limit.`,
    },
    {
      title: 'Polar moment of the section',
      body: `$$${jText(p.d, di)}=${fmt(J)}\\ \\text{m}^4$$`,
    },
    {
      title: 'Torque allowed by the shear stress',
      body: `$$T=\\frac{\\tau_{allow}J}{d_o/2}=\\frac{(${MPa(p.tauAllow)}\\times10^6)(${fmt(J)})}{${fmt(p.d / 2)}}=${Nm(Tstrength)}\\ \\text{N·m}$$`,
      figure: { type: 'section', d: p.d, di, T: Tstrength, caption: `At T = ${Nm(Tstrength)} N·m the surface reaches the allowed ${MPa(p.tauAllow)} MPa.` },
    },
    ...(Tstiff !== undefined
      ? [
          {
            title: 'Torque allowed by the angle of twist',
            body: String.raw`$\theta/L=\dfrac{${fmt(p.thetaDeg!)}\times\pi/180}{${fmt(p.thetaLength!)}}=${fmt(thetaPerLen!)}$ rad/m, and from $\dfrac{T}{J}=\dfrac{G\theta}{L}$:

$$T=GJ\frac{\theta}{L}=(${GPa(p.G)}\times10^9)(${fmt(J)})(${fmt(thetaPerLen!)})=${Nm(Tstiff)}\ \text{N·m}$$`,
          },
        ]
      : []),
    {
      title: 'Answer',
      body: `The safe torque is the smaller: **$T_{max}=${Nm(Tmax)}$ N·m** (${Tstiff !== undefined && Tstiff < Tstrength ? 'the twist limit governs: the stress is then only ' + MPa((Tmax * p.d) / 2 / J) + ' MPa' : Tstiff !== undefined ? 'the stress limit governs: the twist is then ' + deg(((Tmax / (p.G * J)) * (p.thetaLength ?? 1))) + '° in ' + fmt(p.thetaLength ?? 1) + ' m' : 'the stress limit'}).`,
      figure: { type: 'section', d: p.d, di, T: Tmax, caption: `The section at the safe torque, ${Nm(Tmax)} N·m.` },
    },
  ]
}

export function torsionSteps(p: TorsionProblemData): TorsionStep[] {
  if (p.kind === 'analysis') return analysisSteps(p)
  if (p.kind === 'design') return designSteps(p)
  return capacitySteps(p)
}
