/**
 * Step-by-step shear force and bending moment solutions, written out from the loads and supports.
 *
 * Everything here is derived from the beam's description, not typed by hand: the reactions, the
 * equation of V(x) and M(x) for every segment (free body of the LEFT part), the values at every
 * station, the zero-shear points, the maximum moment and the points of contraflexure. The numbers are
 * checked against the numerical solver in src/lib/beam.ts by `npm run check-beam`.
 *
 * Conventions (same as beam.ts): loads positive downward, applied couples positive counterclockwise,
 * V = sum of upward forces left of the section, M sagging positive.
 */
import { solveBeam, type BeamSpec, type Load } from './beam'

export interface Units {
  F: string
  L: string
}

export interface Station {
  x: number
  name: string
}

export interface StepProblem {
  spec: BeamSpec
  units: Units
  /** a letter for every point of interest: supports, loads, ends */
  names: Station[]
}

/** the figure drawn for a step: which panels, and what to mark on them */
export interface StepFigure {
  panels: ('load' | 'sfd' | 'bmd')[]
  reactions?: boolean
  cuts?: number[]
  highlight?: [number, number]
  marks?: { x: number; text: string }[]
  caption: string
}

export interface Step {
  title: string
  body: string
  figure: StepFigure
}

/** Piece of V(x) and M(x) on one segment: V = v0 + v1 x, M = m0 + m1 x + m2 x². */
export interface Segment {
  a: number
  b: number
  v: [number, number]
  m: [number, number, number]
  vText: string
  mText: string
}

const EPS = 1e-9

export function fmt(v: number): string {
  const r = Math.abs(v) < 5e-7 ? 0 : v
  const s = String(Number(r.toFixed(3)))
  return s === '-0' ? '0' : s
}

const absFmt = (v: number) => fmt(Math.abs(v))

interface Term {
  neg: boolean
  text: string
}

function joinTerms(terms: Term[]): string {
  if (terms.length === 0) return '0'
  return terms.map((t, i) => (i === 0 ? (t.neg ? `-${t.text}` : t.text) : `${t.neg ? '-' : '+'} ${t.text}`)).join(' ')
}

/** polynomial c0 + c1 x + c2 x² written the usual way */
export function polyText(c: number[]): string {
  const parts: string[] = []
  const names = ['', 'x', 'x^2']
  for (let k = c.length - 1; k >= 0; k--) {
    const v = c[k]
    if (Math.abs(v) < 5e-7) continue
    const mag = absFmt(v)
    const body = k === 0 ? mag : mag === '1' ? names[k] : `${mag}${names[k]}`
    parts.push(parts.length === 0 ? (v < 0 ? `-${body}` : body) : `${v < 0 ? '-' : '+'} ${body}`)
  }
  return parts.length ? parts.join(' ') : '0'
}

const evalPoly = (c: number[], x: number) => c.reduce((s, v, k) => s + v * x ** k, 0)

const shiftText = (x0: number) => (Math.abs(x0) < EPS ? 'x' : `(x-${fmt(x0)})`)
const unitM = (u: Units) => `\\text{${u.F}·${u.L}}`
const unitF = (u: Units) => `\\text{${u.F}}`
const unitL = (u: Units) => `\\text{${u.L}}`
const unitW = (u: Units) => `\\text{${u.F}/${u.L}}`

function nameAt(names: Station[], x: number): string {
  const hit = names.find((n) => Math.abs(n.x - x) < 1e-6)
  return hit ? hit.name : `x=${fmt(x)}`
}

/** break points of the beam: every place where the load or the support changes */
function breakpoints(spec: BeamSpec): number[] {
  const set = new Set<number>([0, spec.length])
  spec.supports.forEach((s) => set.add(s.x))
  spec.loads.forEach((l) => {
    if (l.kind === 'point' || l.kind === 'moment') set.add(l.x)
    else {
      set.add(l.x1)
      set.add(l.x2)
    }
  })
  return [...set].sort((p, q) => p - q).filter((v, i, arr) => i === 0 || v - arr[i - 1] > EPS)
}

export function buildSegments(spec: BeamSpec): Segment[] {
  const r = solveBeam(spec)
  const pts = breakpoints(spec)
  const out: Segment[] = []
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i]
    const b = pts[i + 1]
    const xm = (a + b) / 2
    const vT: Term[] = []
    const mT: Term[] = []
    const v: [number, number] = [0, 0]
    const m: [number, number, number] = [0, 0, 0]
    for (const re of r.reactions) {
      if (re.x < xm) {
        if (Math.abs(re.R) > EPS) {
          vT.push({ neg: re.R < 0, text: absFmt(re.R) })
          mT.push({ neg: re.R < 0, text: `${absFmt(re.R)}${re.x === 0 ? 'x' : shiftText(re.x)}` })
          v[0] += re.R
          m[1] += re.R
          m[0] -= re.R * re.x
        }
        if (re.M && Math.abs(re.M) > EPS) {
          mT.push({ neg: re.M > 0, text: absFmt(re.M) })
          m[0] -= re.M
        }
      }
    }
    for (const l of spec.loads as Load[]) {
      if (l.kind === 'point' && l.x < xm) {
        vT.push({ neg: l.P > 0, text: absFmt(l.P) })
        mT.push({ neg: l.P > 0, text: `${absFmt(l.P)}${shiftText(l.x)}` })
        v[0] -= l.P
        m[1] -= l.P
        m[0] += l.P * l.x
      } else if (l.kind === 'moment' && l.x < xm) {
        mT.push({ neg: l.M > 0, text: absFmt(l.M) })
        m[0] -= l.M
      } else if (l.kind === 'udl') {
        if (xm > l.x1 && xm < l.x2) {
          vT.push({ neg: l.w > 0, text: `${absFmt(l.w)}${shiftText(l.x1)}` })
          mT.push({ neg: l.w > 0, text: `${absFmt(l.w)}${shiftText(l.x1)}^2/2` })
          v[1] -= l.w
          v[0] += l.w * l.x1
          m[2] -= l.w / 2
          m[1] += l.w * l.x1
          m[0] -= (l.w * l.x1 * l.x1) / 2
        } else if (l.x2 < xm) {
          const W = l.w * (l.x2 - l.x1)
          const xc = (l.x1 + l.x2) / 2
          vT.push({ neg: W > 0, text: absFmt(W) })
          mT.push({ neg: W > 0, text: `${absFmt(W)}${shiftText(xc)}` })
          v[0] -= W
          m[1] -= W
          m[0] += W * xc
        }
      } else if (l.kind === 'uvl') {
        throw new Error('beamSteps: linearly varying loads are not written out')
      }
    }
    out.push({ a, b, v, m, vText: joinTerms(vT), mText: joinTerms(mT) })
  }
  return out
}

/** every station with V and M just left and right of it */
function stationTable(segs: Segment[]) {
  const rows: { x: number; vL?: number; vR?: number; mL?: number; mR?: number }[] = []
  segs.forEach((s, i) => {
    if (i === 0) rows.push({ x: s.a, vR: evalPoly(s.v, s.a), mR: evalPoly(s.m, s.a) })
    const last = i === segs.length - 1
    const nxt = segs[i + 1]
    rows.push({
      x: s.b,
      vL: evalPoly(s.v, s.b),
      mL: evalPoly(s.m, s.b),
      vR: last ? undefined : evalPoly(nxt.v, s.b),
      mR: last ? undefined : evalPoly(nxt.m, s.b),
    })
  })
  return rows
}

function rootsInside(m: [number, number, number], a: number, b: number): number[] {
  const [c, p, q] = m
  const res: number[] = []
  if (Math.abs(q) < 1e-12) {
    if (Math.abs(p) > 1e-12) res.push(-c / p)
  } else {
    const disc = p * p - 4 * q * c
    if (disc >= 0) {
      const sq = Math.sqrt(disc)
      res.push((-p + sq) / (2 * q), (-p - sq) / (2 * q))
    }
  }
  return res.filter((x) => x > a + 1e-7 && x < b - 1e-7).sort((u, w) => u - w)
}


/** key results used by both the steps and the checker */
export function analyse(problem: StepProblem) {
  const segs = buildSegments(problem.spec)
  const table = stationTable(segs)
  const candidates: { x: number; M: number; why: string }[] = []
  table.forEach((row) => {
    ;[row.mL, row.mR].forEach((M) => M !== undefined && candidates.push({ x: row.x, M, why: 'station' }))
  })
  const zeroV: { x: number; M: number }[] = []
  segs.forEach((s) => {
    if (Math.abs(s.v[1]) > 1e-12) {
      const x0 = -s.v[0] / s.v[1]
      if (x0 > s.a + 1e-7 && x0 < s.b - 1e-7) {
        const M = evalPoly(s.m, x0)
        zeroV.push({ x: x0, M })
        candidates.push({ x: x0, M, why: 'V = 0' })
      }
    }
  })
  const contra: number[] = []
  segs.forEach((s) => contra.push(...rootsInside(s.m, s.a, s.b)))
  // a moment jump through zero (couple) is also a sign change
  table.forEach((row) => {
    if (row.mL !== undefined && row.mR !== undefined && row.mL * row.mR < -1e-9) contra.push(row.x)
  })
  const sag = candidates.reduce((p, c) => (c.M > p.M ? c : p), { x: 0, M: 0, why: '' })
  const hog = candidates.reduce((p, c) => (c.M < p.M ? c : p), { x: 0, M: 0, why: '' })
  let maxAbsV = { x: 0, V: 0 }
  for (const r of table) {
    for (const v of [r.vL, r.vR]) {
      if (v !== undefined && Math.abs(v) > Math.abs(maxAbsV.V)) maxAbsV = { x: r.x, V: v }
    }
  }
  return { segs, table, zeroV, contra: [...new Set(contra.map((c) => Number(c.toFixed(6))))].sort((p, q) => p - q), sag, hog, maxAbsV }
}

/* ------------------------------------------------------------------ */

function describeLoads(p: StepProblem): string[] {
  const { spec, units, names } = p
  const items: string[] = []
  for (const l of spec.loads) {
    if (l.kind === 'point') {
      items.push(`point load $${absFmt(l.P)}\\ ${unitF(units)}$ ${l.P > 0 ? 'downward' : 'upward'} at **${nameAt(names, l.x)}** ($x=${fmt(l.x)}\\ ${unitL(units)}$)`)
    } else if (l.kind === 'udl') {
      const W = l.w * (l.x2 - l.x1)
      items.push(
        `uniformly distributed load $${absFmt(l.w)}\\ ${unitW(units)}$ from **${nameAt(names, l.x1)}** to **${nameAt(names, l.x2)}** (${fmt(l.x2 - l.x1)} ${units.L} long). Its resultant is $W=${absFmt(l.w)}\\times${fmt(l.x2 - l.x1)}=${absFmt(W)}\\ ${unitF(units)}$ acting at the centre of the loaded length, $x=${fmt((l.x1 + l.x2) / 2)}\\ ${unitL(units)}$`,
      )
    } else if (l.kind === 'moment') {
      items.push(`applied couple $${absFmt(l.M)}\\ ${unitM(units)}$ ${l.M > 0 ? 'counterclockwise' : 'clockwise'} at **${nameAt(names, l.x)}** ($x=${fmt(l.x)}\\ ${unitL(units)}$)`)
    }
  }
  return items
}

/** equilibrium equations for the reactions, with numbers */
function reactionStep(p: StepProblem): string {
  const { spec, units, names } = p
  const r = solveBeam(spec)
  const down = spec.loads.filter((l): l is Extract<Load, { kind: 'point' | 'udl' }> => l.kind === 'point' || l.kind === 'udl')
  const couples = spec.loads.filter((l): l is Extract<Load, { kind: 'moment' }> => l.kind === 'moment')
  const resultant = (l: (typeof down)[number]) => (l.kind === 'point' ? { W: l.P, x: l.x } : { W: l.w * (l.x2 - l.x1), x: (l.x1 + l.x2) / 2 })
  const totalDown = down.reduce((s, l) => s + resultant(l).W, 0)
  const sumCcw = couples.reduce((s, c) => s + c.M, 0)
  const lines: string[] = []

  if (spec.supports.length === 1) {
    const sup = spec.supports[0]
    const re = r.reactions[0]
    const nm = nameAt(names, sup.x)
    const arms = down.map((l) => {
      const { W, x } = resultant(l)
      return { W, arm: x - sup.x }
    })
    const momTerms = arms.map((t) => `${absFmt(t.W)}(${fmt(t.arm)})`).join(' + ')
    lines.push(`The beam is built in at **${nm}** (a cantilever), so the support supplies a vertical reaction and a reaction couple.`)
    lines.push(`**Vertical equilibrium**, $\\Sigma F_y=0$: $R_{${nm}}=${down.map((l) => absFmt(resultant(l).W)).join('+')}=${fmt(re.R)}\\ ${unitF(units)}$ upward.`)
    const MsumArms = arms.reduce((s, t) => s + t.W * t.arm, 0)
    const coupleTxt = couples.length ? ` ${sumCcw > 0 ? '-' : '+'} ${absFmt(sumCcw)}` : ''
    lines.push(
      `**Moments about ${nm}**, $\\Sigma M_{${nm}}=0$: the loads turn the beam clockwise, so the wall couple must be counterclockwise: $M_{${nm}}=${momTerms}${coupleTxt}=${fmt(MsumArms - sumCcw)}\\ ${unitM(units)}$ (${(re.M ?? 0) >= 0 ? 'counterclockwise' : 'clockwise'}).`,
    )
  } else {
    const [s1, s2] = [...spec.supports].sort((u, w) => u.x - w.x)
    const n1 = nameAt(names, s1.x)
    const n2 = nameAt(names, s2.x)
    const d = s2.x - s1.x
    const R2 = r.reactions.find((q) => Math.abs(q.x - s2.x) < 1e-9)!.R
    const R1 = r.reactions.find((q) => Math.abs(q.x - s1.x) < 1e-9)!.R
    const terms = down.map((l) => {
      const { W, x } = resultant(l)
      return `${absFmt(W)}(${fmt(x - s1.x)})`
    })
    const sumArm = down.reduce((s, l) => s + resultant(l).W * (resultant(l).x - s1.x), 0)
    const coupleTxt = couples.length ? ` ${sumCcw > 0 ? '-' : '+'} ${absFmt(sumCcw)}` : ''
    lines.push(`The supports are at **${n1}** ($x=${fmt(s1.x)}$) and **${n2}** ($x=${fmt(s2.x)}$), ${fmt(d)} ${units.L} apart. Two unknowns, two equations.`)
    lines.push(
      `**Moments about ${n1}**, $\\Sigma M_{${n1}}=0$ (a load to the right of ${n1} turns the beam clockwise; $R_{${n2}}$ turns it counterclockwise; a load to the left of ${n1} has a negative arm): $R_{${n2}}\\times${fmt(d)}=${terms.join(' + ')}${coupleTxt}=${fmt(sumArm - sumCcw)}$, so $R_{${n2}}=${fmt(R2)}\\ ${unitF(units)}$ ${R2 >= 0 ? 'upward' : 'downward'}.`,
    )
    lines.push(`**Vertical equilibrium**, $\\Sigma F_y=0$: $R_{${n1}}+R_{${n2}}=${fmt(totalDown)}$, so $R_{${n1}}=${fmt(totalDown)}-${fmt(R2)}=${fmt(R1)}\\ ${unitF(units)}$ ${R1 >= 0 ? 'upward' : 'downward'}.`)
    const chkTerms = down.map((l) => {
      const { W, x } = resultant(l)
      return `${absFmt(W)}(${fmt(s2.x - x)})`
    })
    const chkRhs = down.reduce((s, l) => s + resultant(l).W * (s2.x - resultant(l).x), 0) + sumCcw
    lines.push(`**Check by moments about ${n2}**: $R_{${n1}}\\times${fmt(d)}=${chkTerms.join(' + ')}${couples.length ? ` ${sumCcw >= 0 ? '+' : '-'} ${absFmt(sumCcw)}` : ''}=${fmt(chkRhs)}$, and $${fmt(R1)}\\times${fmt(d)}=${fmt(R1 * d)}$ ✓.`)
  }
  return lines.join('\n\n')
}

export function stepsFor(p: StepProblem): Step[] {
  const { spec, units, names } = p
  const a = analyse(p)
  const steps: Step[] = []
  const FU = unitF(units)
  const MU = unitM(units)

  steps.push({
    title: 'Read the problem and draw the beam',
    body: [
      `Beam length $${fmt(spec.length)}\\ ${unitL(units)}$. Mark a letter at every support, every load and both ends (as in the figure). The loads are:`,
      describeLoads(p)
        .map((t) => `- ${t}`)
        .join('\n'),
      `**Sign convention used throughout.** Take the *left* part of the beam as the free body. Shear force $V$ is the sum of the upward forces on that left part (so $V$ is positive when the left part is pushed up). Bending moment $M$ is positive when it makes the beam **sag** (concave up, tension at the bottom): upward forces on the left part make it positive, downward loads make it negative.`,
    ].join('\n\n'),
    figure: { panels: ['load'], reactions: false, caption: 'The beam as set: the loads, the supports and the lengths.' },
  })

  const inner = a.segs.slice(1).map((sg) => sg.a)
  steps.push({
    title: 'Find the support reactions',
    body: reactionStep(p),
    figure: { panels: ['load'], reactions: true, caption: 'Free body of the whole beam: the reactions found in this step are printed under the supports.' },
  })

  const segNames = a.segs.map((s) => `${nameAt(names, s.a)}${nameAt(names, s.b)}`)
  steps.push({
    title: 'Divide the beam into segments',
    body: `$V$ and $M$ follow a different equation wherever a load, a couple or a support occurs. Cut the beam at every such point. Here that gives **${a.segs.length} segment${a.segs.length === 1 ? '' : 's'}**: ${a.segs
      .map((s, i) => `${segNames[i]} ($${fmt(s.a)}\\le x\\le${fmt(s.b)}$)`)
      .join(', ')}. Measure $x$ from the left end of the beam.`,
    figure: {
      panels: ['load'],
      reactions: true,
      cuts: inner,
      caption: `The beam cut at every load, couple and support (dashed lines): ${a.segs.length} segment${a.segs.length === 1 ? '' : 's'}.`,
    },
  })

  a.segs.forEach((s, i) => {
    const vA = evalPoly(s.v, s.a)
    const vB = evalPoly(s.v, s.b)
    const mA = evalPoly(s.m, s.a)
    const mB = evalPoly(s.m, s.b)
    const shapeV = Math.abs(s.v[1]) < 1e-12 ? `constant at $${fmt(vA)}\\ ${FU}$ (a horizontal line)` : `a straight line, falling at $${absFmt(-s.v[1])}\\ ${unitW(units)}$ ${s.v[1] < 0 ? '' : '(rising) '}from $${fmt(vA)}$ to $${fmt(vB)}\\ ${FU}$`
    const shapeM =
      Math.abs(s.m[2]) > 1e-12
        ? `a parabola (V changes linearly, so M is curved), from $${fmt(mA)}$ to $${fmt(mB)}\\ ${MU}$`
        : Math.abs(s.m[1]) < 1e-12
          ? `constant at $${fmt(mA)}\\ ${MU}$`
          : `a straight line with slope $V=${fmt(s.m[1])}$, from $${fmt(mA)}$ to $${fmt(mB)}\\ ${MU}$`
    steps.push({
      title: `Segment ${segNames[i]}: $${fmt(s.a)}\\le x\\le${fmt(s.b)}$`,
      body: [
        `Cut the beam at a distance $x$ from the left end, inside this segment, and look at the **left** part.`,
        `$$V(x)=${s.vText}=${polyText(s.v)}\\ ${FU}$$`,
        `$$M(x)=${s.mText}=${polyText(s.m)}\\ ${MU}$$`,
        `Evaluate at the two ends: at $x=${fmt(s.a)}$, $V=${fmt(vA)}\\ ${FU}$ and $M=${fmt(mA)}\\ ${MU}$; at $x=${fmt(s.b)}$, $V=${fmt(vB)}\\ ${FU}$ and $M=${fmt(mB)}\\ ${MU}$.`,
        `Shape: $V$ is ${shapeV}; $M$ is ${shapeM}.`,
      ].join('\n\n'),
      figure: {
        panels: ['load', 'sfd', 'bmd'],
        reactions: true,
        highlight: [s.a, s.b],
        marks: [{ x: (s.a + s.b) / 2, text: 'section x' }],
        caption: `Segment ${segNames[i]} is shaded. The section at x cuts it; the part to its left gives V(x) and M(x), and the shaded stretch of the SFD and BMD is what those two equations draw.`,
      },
    })
  })

  const header = '| Section | V just left | V just right | M just left | M just right |\n|---|---|---|---|---|'
  const dash = '–'
  const rows = a.table
    .map((r) => `| ${nameAt(names, r.x)} (x = ${fmt(r.x)}) | ${r.vL === undefined ? dash : fmt(r.vL)} | ${r.vR === undefined ? dash : fmt(r.vR)} | ${r.mL === undefined ? dash : fmt(r.mL)} | ${r.mR === undefined ? dash : fmt(r.mR)} |`)
    .join('\n')
  const jumps: string[] = []
  a.table.forEach((r) => {
    if (r.vL !== undefined && r.vR !== undefined && Math.abs(r.vR - r.vL) > 1e-9) jumps.push(`at ${nameAt(names, r.x)} the shear jumps by ${fmt(r.vR - r.vL)} ${units.F} (a point load or a reaction: V jumps by the force, upward positive)`)
    if (r.mL !== undefined && r.mR !== undefined && Math.abs(r.mR - r.mL) > 1e-9) jumps.push(`at ${nameAt(names, r.x)} the moment jumps by ${fmt(r.mR - r.mL)} ${units.F}·${units.L} (an applied couple: a clockwise couple makes M jump up)`)
  })
  steps.push({
    title: 'Table of values at every section',
    figure: { panels: ['load', 'sfd', 'bmd'], reactions: true, cuts: inner, caption: 'The table values at every section (dashed lines), read off the SFD and BMD.' },
    body: `Values in ${units.F} and ${units.F}·${units.L}. "Just left" and "just right" differ where a concentrated load or couple acts.\n\n${header}\n${rows}\n\n${jumps.length ? `Jumps: ${jumps.join('; ')}.` : 'There are no jumps: no concentrated loads or couples act inside the beam.'}`,
  })

  const maxLines: string[] = []
  if (a.zeroV.length) {
    a.zeroV.forEach((z) =>
      maxLines.push(`$V$ changes sign inside a segment, so $M$ has a maximum or minimum there. Set $V(x)=0$: $x=${fmt(z.x)}\\ ${unitL(units)}$ (measured from the left end). Put it into $M(x)$: $M=${fmt(z.M)}\\ ${MU}$.`),
    )
  } else {
    maxLines.push('$V$ does not pass through zero inside any segment, so the largest and smallest $M$ occur at the sections in the table (supports, loads or couples).')
  }
  maxLines.push(
    `**Largest sagging moment:** $${fmt(a.sag.M)}\\ ${MU}$ at $x=${fmt(a.sag.x)}\\ ${unitL(units)}$.` +
      (a.hog.M < -1e-9 ? ` **Largest hogging moment:** $${fmt(a.hog.M)}\\ ${MU}$ at $x=${fmt(a.hog.x)}\\ ${unitL(units)}$.` : ' There is no hogging moment.'),
  )
  maxLines.push(`**Largest shear force:** $|V|_{max}=${absFmt(a.maxAbsV.V)}\\ ${FU}$ at $x=${fmt(a.maxAbsV.x)}\\ ${unitL(units)}$.`)
  const maxMarks: { x: number; text: string }[] = a.zeroV.map((z) => ({ x: z.x, text: `V = 0, M = ${fmt(z.M)}` }))
  const addMark = (x: number, text: string) => {
    if (!maxMarks.some((m) => Math.abs(m.x - x) < 1e-6)) maxMarks.push({ x, text })
  }
  if (a.sag.M > 1e-9) addMark(a.sag.x, `max sagging ${fmt(a.sag.M)}`)
  if (a.hog.M < -1e-9) addMark(a.hog.x, `max hogging ${fmt(a.hog.M)}`)
  steps.push({
    title: 'Maximum shear force and bending moment',
    body: maxLines.join('\n\n'),
    figure: { panels: ['sfd', 'bmd'], marks: maxMarks, caption: 'Where the shear force passes through zero the bending moment peaks. The largest moments are marked.' },
  })

  steps.push({
    title: 'Point of contraflexure',
    body: a.contra.length
      ? `The bending moment changes sign (the curvature of the beam reverses) at $x=${a.contra.map((c) => fmt(c)).join('$ and $x=')}\\ ${unitL(units)}$. Found by solving $M(x)=0$ in the segment where $M$ changes sign.`
      : 'The bending moment never changes sign, so there is **no point of contraflexure**: the beam bends one way only.',
    figure: {
      panels: ['load', 'bmd'],
      reactions: true,
      marks: a.contra.map((c) => ({ x: c, text: `M = 0 at x = ${fmt(c)}` })),
      caption: a.contra.length ? 'The BMD crosses zero at the marked point: the beam changes between hogging and sagging there.' : 'The BMD stays on one side of the axis: no point of contraflexure.',
    },
  })

  steps.push({
    title: 'Draw the diagrams and check them',
    body: [
      'Plot the values: draw the load diagram, then the SFD underneath it with the same $x$-scale, then the BMD. The figure below is computed from these equations.',
      '**Checks:**',
      `- The SFD must close to zero at the right end. ${Math.abs(a.table[a.table.length - 1].vL ?? 0) < 1e-9 ? 'Here $V$ is already zero at the right end.' : `Just left of the right end $V=${fmt(a.table[a.table.length - 1].vL ?? 0)}\\ ${FU}$, and the ${(a.table[a.table.length - 1].vL ?? 0) < 0 ? 'upward' : 'downward'} force of $${absFmt(a.table[a.table.length - 1].vL ?? 0)}\\ ${FU}$ at that end (the ${(a.table[a.table.length - 1].vL ?? 0) < 0 ? 'reaction' : 'end load'}) brings it back to zero.`}`,
      `- At a free end or a simple support with no couple, $M=0$. Here $M$ ends at $${fmt(a.table[a.table.length - 1].mL ?? 0)}\\ ${MU}$.`,
      '- The slope of the BMD equals $V$: where $V>0$ the moment rises as $x$ increases, where $V<0$ it falls, and where $V=0$ the moment is at a peak. The area under the SFD between two sections equals the change in $M$ between them.',
    ].join('\n'),
    figure: { panels: ['load', 'sfd', 'bmd'], reactions: true, caption: 'The finished load, shear force and bending moment diagrams, computed from these equations.' },
  })

  return steps
}
