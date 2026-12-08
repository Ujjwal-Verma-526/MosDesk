import { solveBeam, type BeamSpec, type Load } from '../lib/beam'
import { Arrow, INK, Sketch, T } from './kit'

/**
 * Computed beam diagram: the loaded beam, then the shear force, bending moment and (when EI is
 * given) deflection diagrams, all drawn from `solveBeam`. Values printed on the diagrams come from
 * the same computation, so the picture and the numbers in a solution cannot disagree.
 */

export type Panel = 'load' | 'sfd' | 'bmd' | 'defl'

export interface BeamDiagramProps {
  spec: BeamSpec
  /** unit labels, e.g. { F: 'kN', L: 'm' } */
  units?: { F: string; L: string }
  /** named points along the beam, e.g. [{ x: 0, name: 'A' }] */
  points?: { x: number; name: string }[]
  panels?: Panel[]
  /** multiply deflection by this to print it (e.g. 1000 to show mm when lengths are in m) */
  deflScale?: { factor: number; unit: string }
  /** print the reaction values on the load panel (default: yes, unless only the load panel is drawn) */
  reactions?: boolean
  /** dashed section lines across every panel, e.g. the cuts between segments */
  cuts?: number[]
  /** a shaded band across every panel, e.g. the segment a step is about */
  highlight?: [number, number]
  /** labelled marker lines across every panel, e.g. the maximum moment or a point of contraflexure */
  marks?: { x: number; text: string }[]
  label: string
}

const W = 560
const X0 = 60
const X1 = 520

const fmt = (v: number) => {
  const r = Math.abs(v) < 1e-9 ? 0 : v
  const s = Math.abs(r) >= 100 ? r.toFixed(1) : Math.abs(r) >= 10 ? r.toFixed(2) : r.toFixed(3)
  return String(Number(s))
}

export function BeamDiagram({ spec, units = { F: 'kN', L: 'm' }, points = [], panels = ['load', 'sfd', 'bmd'], deflScale, reactions, cuts = [], highlight, marks = [], label }: BeamDiagramProps) {
  const r = solveBeam(spec)
  // a figure with only the loading is a question figure: the reactions are part of the answer
  const loadOnly = reactions === undefined ? panels.length === 1 && panels[0] === 'load' : !reactions
  const sx = (x: number) => X0 + ((X1 - X0) * x) / spec.length
  const heights: Record<Panel, number> = { load: 150, sfd: 130, bmd: 130, defl: 120 }
  const shown = panels.filter((p) => p !== 'defl' || r.y)
  const total = shown.reduce((s, p) => s + heights[p], 0)
  const keyXs = keyPositions(spec)
  let top = 0
  return (
    <Sketch w={W} h={total + 8 + (marks.length ? 18 : 0)} label={label}>
      {highlight && (
        <rect x={sx(highlight[0])} y={0} width={Math.max(2, sx(highlight[1]) - sx(highlight[0]))} height={total} fill="var(--cool, #3b82f6)" opacity={0.1} />
      )}
      {cuts.map((c) => (
        <line key={`c${c}`} x1={sx(c)} y1={14} x2={sx(c)} y2={total} stroke={INK.muted} strokeWidth={1} strokeDasharray="4 4" />
      ))}
      {marks.map((m, i) => (
        <g key={`m${i}`}>
          <line x1={sx(m.x)} y1={10} x2={sx(m.x)} y2={total} stroke="var(--heat, #e11d48)" strokeWidth={1.2} strokeDasharray="2 3" />
          <T x={sx(m.x)} y={total + 18} size={10.5} ink="heat" bold>
            {m.text}
          </T>
        </g>
      ))}
      {shown.map((p) => {
        const y = top
        top += heights[p]
        if (p === 'load') return <LoadPanel key={p} spec={spec} r={r} sx={sx} y={y} units={units} points={points} loadOnly={loadOnly} />
        if (p === 'sfd')
          return <Graph key={p} y={y} h={heights[p]} xs={r.xs} vs={r.V} keyXs={keyXs} sx={sx} title={`Shear force (${units.F})`} unit={units.F} ink="cool" />
        if (p === 'bmd')
          return <Graph key={p} y={y} h={heights[p]} xs={r.xs} vs={r.M} keyXs={keyXs} sx={sx} title={`Bending moment (${units.F}·${units.L}), sagging +`} unit={`${units.F}·${units.L}`} ink="heat" />
        const f = deflScale?.factor ?? 1
        return (
          <Graph
            key={p}
            y={y}
            h={heights[p]}
            xs={r.xs}
            vs={r.y!.map((v) => v * f)}
            keyXs={keyXs}
            sx={sx}
            title={`Deflection (${deflScale?.unit ?? units.L}), upward +`}
            unit={deflScale?.unit ?? units.L}
            ink="muted"
            onlyExtremes
          />
        )
      })}
    </Sketch>
  )
}

function LoadPanel({
  spec,
  r,
  sx,
  y,
  units,
  points,
  loadOnly,
}: {
  spec: BeamSpec
  r: ReturnType<typeof solveBeam>
  sx: (x: number) => number
  y: number
  units: { F: string; L: string }
  points: { x: number; name: string }[]
  loadOnly: boolean
}) {
  const beamY = y + 62
  const marks = keyPositions(spec)
  return (
    <g>
      <rect x={sx(0)} y={beamY} width={sx(spec.length) - sx(0)} height={8} fill="var(--surface-2, var(--surface))" stroke={INK.ink} strokeWidth={1.4} />
      {spec.loads.map((l, i) => (
        <LoadGlyph key={i} l={l} sx={sx} beamY={beamY} units={units} pointXs={spec.loads.flatMap((q) => (q.kind === 'point' ? [sx(q.x)] : []))} />
      ))}
      {r.reactions.map((re, i) => (
        <g key={i}>
          <SupportGlyph kind={re.kind} x={sx(re.x)} beamY={beamY} atRight={re.x > spec.length / 2} />
          {!loadOnly && (
            <T x={sx(re.x)} y={beamY + 50} size={11} ink="cool">
              {`R = ${fmt(re.R)} ${units.F}${re.M ? `, M = ${fmt(re.M)} ${units.F}·${units.L}` : ''}`}
            </T>
          )}
        </g>
      ))}
      {points.map((p) => {
        // a load arrow or a couple drawn at the point would hide its letter: put the letter beside it
        const covered = spec.loads.some((l) => (l.kind === 'point' || l.kind === 'moment') && Math.abs(l.x - p.x) < 1e-9)
        const atRightEnd = sx(p.x) > X1 - 20
        return (
          <T key={p.name} x={covered ? sx(p.x) + (atRightEnd ? -20 : 20) : sx(p.x)} y={beamY - 6} size={12} italic ink="muted">
            {p.name}
          </T>
        )
      })}
      {/* dimension chain */}
      {marks.slice(1).map((m, i) => {
        const a = marks[i]
        const yy = beamY + 72
        return (
          <g key={m}>
            <Arrow x1={sx(a)} y1={yy} x2={sx(m)} y2={yy} ink="faint" width={1} both />
            <T x={(sx(a) + sx(m)) / 2} y={yy - 4} size={10} ink="muted">
              {`${fmt(m - a)} ${units.L}`}
            </T>
          </g>
        )
      })}
    </g>
  )
}

function loadMarks(l: Load): number[] {
  return l.kind === 'udl' || l.kind === 'uvl' ? [l.x1, l.x2] : [l.x]
}

function LoadGlyph({ l, sx, beamY, units, pointXs = [] }: { l: Load; sx: (x: number) => number; beamY: number; units: { F: string; L: string }; pointXs?: number[] }) {
  if (l.kind === 'point') {
    const x = sx(l.x)
    const up = l.P < 0
    return (
      <g>
        <Arrow x1={x} y1={up ? beamY + 46 : beamY - 40} x2={x} y2={up ? beamY + 10 : beamY - 2} ink="heat" width={2} />
        <T x={x} y={up ? beamY + 58 : beamY - 44} size={11} ink="heat">
          {l.label ?? `${fmt(Math.abs(l.P))} ${units.F}`}
        </T>
      </g>
    )
  }
  if (l.kind === 'moment') {
    const x = sx(l.x)
    const ccw = l.M > 0
    // a three-quarter circle with an arrowhead showing the sense
    const rr = 14
    const d = ccw
      ? `M ${x + rr} ${beamY + 4} A ${rr} ${rr} 0 1 0 ${x} ${beamY + 4 + rr}`
      : `M ${x - rr} ${beamY + 4} A ${rr} ${rr} 0 1 1 ${x} ${beamY + 4 + rr}`
    return (
      <g>
        <path d={d} fill="none" stroke={INK.heat} strokeWidth={1.8} markerEnd="url(#fd-arrow-heat)" />
        <T x={x < X0 + 60 ? x + 18 : x - 18} y={beamY - 20} anchor={x < X0 + 60 ? 'start' : 'end'} size={11} ink="heat">
          {l.label ?? `${fmt(Math.abs(l.M))} ${units.F}·${units.L}`}
        </T>
      </g>
    )
  }
  const x1 = sx(l.x1)
  const x2 = sx(l.x2)
  const w1 = l.kind === 'udl' ? l.w : l.w1
  const w2 = l.kind === 'udl' ? l.w : l.w2
  const peak = Math.max(Math.abs(w1), Math.abs(w2)) || 1
  const hAt = (t: number) => 8 + 26 * (Math.abs(w1 + (w2 - w1) * t) / peak)
  const n = Math.max(3, Math.round((x2 - x1) / 22))
  const arrows = Array.from({ length: n + 1 }, (_, i) => i / n)
  return (
    <g>
      <path d={`M ${x1} ${beamY - 2 - hAt(0)} L ${x2} ${beamY - 2 - hAt(1)}`} stroke={INK.heat} strokeWidth={1.4} />
      {arrows.map((t) => {
        const xx = x1 + (x2 - x1) * t
        const h = hAt(t)
        return h > 9 ? <Arrow key={t} x1={xx} y1={beamY - 2 - h} x2={xx} y2={beamY - 2} ink="heat" width={1.1} /> : null
      })}
      <T x={udlLabelX(x1, x2, pointXs)} y={beamY - 44} size={11} ink="heat">
        {l.label ?? (l.kind === 'udl' ? `${fmt(l.w)} ${units.F}/${units.L}` : `${fmt(w1)} → ${fmt(w2)} ${units.F}/${units.L}`)}
      </T>
    </g>
  )
}

/** centre of the UDL, moved aside when a point-load label sits there */
function udlLabelX(x1: number, x2: number, pointXs: number[]): number {
  const mid = (x1 + x2) / 2
  if (!pointXs.some((p) => Math.abs(p - mid) < 45)) return mid
  for (const c of [mid + 60, mid - 60, (x1 + mid) / 2, (mid + x2) / 2]) {
    if (c > x1 + 15 && c < x2 - 15 && !pointXs.some((p) => Math.abs(p - c) < 45)) return c
  }
  return mid
}

function SupportGlyph({ kind, x, beamY, atRight }: { kind: 'pin' | 'roller' | 'fixed'; x: number; beamY: number; atRight: boolean }) {
  const b = beamY + 8
  if (kind === 'fixed') {
    const dir = atRight ? 1 : -1
    return (
      <g>
        <line x1={x} y1={beamY - 22} x2={x} y2={beamY + 30} stroke={INK.ink} strokeWidth={2} />
        <rect x={atRight ? x : x - 10} y={beamY - 22} width={10} height={52} fill="url(#fd-hatch)" />
        <line x1={x + dir * 10} y1={beamY - 22} x2={x + dir * 10} y2={beamY + 30} stroke="none" />
      </g>
    )
  }
  return (
    <g>
      <path d={`M ${x} ${b} L ${x - 10} ${b + 16} L ${x + 10} ${b + 16} Z`} fill="none" stroke={INK.ink} strokeWidth={1.4} />
      {kind === 'roller' ? (
        <>
          <circle cx={x - 5} cy={b + 20} r={3.5} fill="none" stroke={INK.ink} strokeWidth={1.2} />
          <circle cx={x + 5} cy={b + 20} r={3.5} fill="none" stroke={INK.ink} strokeWidth={1.2} />
          <line x1={x - 14} y1={b + 24} x2={x + 14} y2={b + 24} stroke={INK.ink} strokeWidth={1.2} />
        </>
      ) : (
        <line x1={x - 14} y1={b + 16} x2={x + 14} y2={b + 16} stroke={INK.ink} strokeWidth={1.2} />
      )}
    </g>
  )
}

/** ends, supports and every load boundary: where the diagrams can jump or change shape */
function keyPositions(spec: BeamSpec): number[] {
  return [...new Set([0, spec.length, ...spec.supports.map((s) => s.x), ...spec.loads.flatMap(loadMarks)])].sort((a, b) => a - b)
}

function Graph({
  y,
  h,
  xs,
  vs,
  keyXs,
  sx,
  title,
  unit,
  ink,
  onlyExtremes = false,
}: {
  y: number
  h: number
  xs: number[]
  vs: number[]
  keyXs: number[]
  sx: (x: number) => number
  title: string
  unit: string
  ink: 'cool' | 'heat' | 'muted'
  onlyExtremes?: boolean
}) {
  const maxAbs = Math.max(1e-12, ...vs.map((v) => Math.abs(v)))
  const base = y + h / 2 + 4
  const amp = h / 2 - 26
  const sy = (v: number) => base - (amp * v) / maxAbs
  const pts = xs.map((x, i) => `${sx(x).toFixed(1)},${sy(vs[i]).toFixed(1)}`)
  const area = `M ${sx(xs[0])},${base} L ${pts.join(' L ')} L ${sx(xs[xs.length - 1])},${base} Z`

  // label the values worth reading: every jump and corner, plus the extremes, skipping near-duplicates
  const picks: { i: number; v: number }[] = []
  const push = (i: number) => {
    const v = vs[i]
    if (Math.abs(v) < maxAbs * 0.02) return
    if (picks.some((p) => Math.abs(sx(xs[p.i]) - sx(xs[i])) < 26 && Math.abs(p.v - v) < maxAbs * 0.12)) return
    picks.push({ i, v })
  }
  let iMax = 0
  let iMin = 0
  vs.forEach((v, i) => {
    if (v > vs[iMax]) iMax = i
    if (v < vs[iMin]) iMin = i
  })
  push(iMax)
  push(iMin)
  if (!onlyExtremes) {
    // values at each key position (both sides when the diagram jumps there)
    for (const k of keyXs) {
      xs.forEach((x, i) => {
        if (Math.abs(x - k) < 1e-9) push(i)
      })
    }
    // interior extremes (e.g. M where V crosses zero under a UDL)
    for (let i = 1; i < xs.length - 1; i++) {
      if (xs[i] === xs[i - 1] || xs[i + 1] === xs[i]) continue
      const d1 = vs[i] - vs[i - 1]
      const d2 = vs[i + 1] - vs[i]
      if ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) push(i)
    }
  }
  return (
    <g>
      <T x={X0 - 52} y={y + 13} anchor="start" size={11} ink="muted">
        {title}
      </T>
      <line x1={sx(xs[0])} y1={base} x2={sx(xs[xs.length - 1])} y2={base} stroke={INK.faint} strokeWidth={1} />
      <path d={area} fill={INK[ink]} fillOpacity={0.14} stroke="none" />
      <polyline points={pts.join(' ')} fill="none" stroke={INK[ink]} strokeWidth={1.8} />
      {picks.map(({ i, v }) => (
        <g key={i}>
          <circle cx={sx(xs[i])} cy={sy(v)} r={2.2} fill={INK[ink]} />
          <T x={sx(xs[i]) + (sx(xs[i]) > (onlyExtremes ? 360 : 480) ? -4 : 4)} y={sy(v) + (v >= 0 ? -6 : 14)} anchor={sx(xs[i]) > (onlyExtremes ? 360 : 480) ? 'end' : 'start'} size={10} ink={ink}>
            {`${fmt(v)}${onlyExtremes ? ` ${unit} at x = ${fmt(xs[i])}` : ''}`}
          </T>
        </g>
      ))}
    </g>
  )
}
