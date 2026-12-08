import { solveShaft, type ShaftSpec } from '../lib/shaft'
import { Arrow, INK, Sketch, T } from './kit'

/**
 * A stepped circular shaft drawn from its spec: segments to scale in length (diameter shown
 * proportionally), applied torques as double-headed vectors (right-hand rule), built-in ends,
 * then the internal torque diagram and the angle of twist along the shaft, from src/lib/shaft.ts.
 *
 * The spec is in consistent base units; `show` converts for display (e.g. lb·in → lb·ft with
 * factor 1/12, Pa → MPa with 1e-6).
 */
export interface ShaftDiagramProps {
  spec: ShaftSpec
  show: {
    T: { unit: string; factor?: number }
    L: { unit: string; factor?: number }
    d: { unit: string; factor?: number }
    tau: { unit: string; factor?: number }
  }
  points?: { x: number; name: string }[]
  panels?: ('shaft' | 'torque' | 'twist')[]
  /** question figure: hide the computed stress and wall reaction */
  bare?: boolean
  label: string
}

const W = 560
const X0 = 60
const X1 = 520
const fmt = (v: number) => String(Number(v.toPrecision(4)))

export function ShaftDiagram({ spec, show, points = [], panels = ['shaft', 'torque', 'twist'], bare = false, label }: ShaftDiagramProps) {
  const r = solveShaft(spec)
  const length = r.stations[r.stations.length - 1].x
  const sx = (x: number) => X0 + ((X1 - X0) * x) / length
  const f = (k: keyof ShaftDiagramProps['show']) => show[k].factor ?? 1
  const heights = { shaft: 170, torque: 120, twist: 120 }
  const total = panels.reduce((s, p) => s + heights[p], 0)
  let top = 0
  return (
    <Sketch w={W} h={total} label={label}>
      {panels.map((p) => {
        const y = top
        top += heights[p]
        if (p === 'shaft') return <ShaftPanel key={p} spec={spec} r={r} sx={sx} y={y} show={show} f={f} points={points} bare={bare} />
        if (p === 'torque')
          return (
            <Steps
              key={p}
              y={y}
              h={heights[p]}
              sx={sx}
              title={`Internal torque (${show.T.unit})`}
              pieces={r.segments.map((s) => ({ x0: s.x0, x1: s.x1, v: s.T * f('T') }))}
              ink="cool"
            />
          )
        return (
          <Twist
            key={p}
            y={y}
            h={heights[p]}
            sx={sx}
            pts={r.stations.map((s) => ({ x: s.x, v: (s.phi * 180) / Math.PI }))}
            points={points}
          />
        )
      })}
    </Sketch>
  )
}

function ShaftPanel({
  spec,
  r,
  sx,
  y,
  show,
  f,
  points,
  bare,
}: {
  spec: ShaftSpec
  r: ReturnType<typeof solveShaft>
  sx: (x: number) => number
  y: number
  show: ShaftDiagramProps['show']
  f: (k: keyof ShaftDiagramProps['show']) => number
  points: { x: number; name: string }[]
  bare: boolean
}) {
  const axis = y + 74
  const maxD = Math.max(...spec.segments.map((s) => s.d))
  const hOf = (d: number) => (44 * d) / maxD
  const length = r.stations[r.stations.length - 1].x
  const walls: { x: number; R: number; side: 'left' | 'right' }[] = []
  if (spec.fixed === 'left' || spec.fixed === 'both') walls.push({ x: 0, R: r.reactionLeft, side: 'left' })
  if (spec.fixed === 'right' || spec.fixed === 'both') walls.push({ x: length, R: r.reactionRight, side: 'right' })
  return (
    <g>
      <line x1={sx(0) - 14} y1={axis} x2={sx(length) + 14} y2={axis} stroke={INK.faint} strokeWidth={1} strokeDasharray="8 3 2 3" />
      {r.segments.map((s, i) => {
        const seg = spec.segments[i]
        const h = hOf(seg.d)
        const hi = seg.di ? hOf(seg.di) : 0
        return (
          <g key={i}>
            <rect x={sx(s.x0)} y={axis - h / 2} width={sx(s.x1) - sx(s.x0)} height={h} fill="var(--surface-2, var(--surface))" stroke={INK.ink} strokeWidth={1.4} />
            {hi > 0 && (
              <>
                <line x1={sx(s.x0)} y1={axis - hi / 2} x2={sx(s.x1)} y2={axis - hi / 2} stroke={INK.muted} strokeWidth={1} strokeDasharray="4 3" />
                <line x1={sx(s.x0)} y1={axis + hi / 2} x2={sx(s.x1)} y2={axis + hi / 2} stroke={INK.muted} strokeWidth={1} strokeDasharray="4 3" />
              </>
            )}
            <T x={(sx(s.x0) + sx(s.x1)) / 2} y={axis + 40} size={10} ink="muted">
              {`${seg.label ? `${seg.label}: ` : ''}d = ${fmt(seg.d * f('d'))}${seg.di ? `/${fmt(seg.di * f('d'))}` : ''} ${show.d.unit}`}
            </T>
            {!bare && (
              <T x={(sx(s.x0) + sx(s.x1)) / 2} y={axis + 55} size={10} ink="heat">
                {`τ_max = ${fmt(Math.abs(s.tauMax) * f('tau'))} ${show.tau.unit}`}
              </T>
            )}
            {/* length dimension */}
            <Arrow x1={sx(s.x0)} y1={axis + 80} x2={sx(s.x1)} y2={axis + 80} ink="faint" width={1} both />
            <T x={(sx(s.x0) + sx(s.x1)) / 2} y={axis + 76} size={10} ink="muted">
              {`${fmt(seg.length * f('L'))} ${show.L.unit}`}
            </T>
          </g>
        )
      })}
      {walls.map((w) => {
        const x = sx(w.x)
        const dir = w.side === 'left' ? -1 : 1
        return (
          <g key={w.side}>
            <rect x={w.side === 'left' ? x - 12 : x} y={axis - 36} width={12} height={72} fill="url(#fd-hatch)" stroke={INK.muted} strokeWidth={1} />
            {!bare && (
              <T x={x + dir * 6} y={axis - 42} size={10} ink="cool" anchor={w.side === 'left' ? 'start' : 'end'}>
                {`T = ${fmt(Math.abs(w.R) * f('T'))} ${show.T.unit}`}
              </T>
            )}
          </g>
        )
      })}
      {spec.torques.map((t, i) => {
        const x = sx(t.x)
        const yy = axis - 34
        const dir = t.T >= 0 ? 1 : -1
        const x2 = x + dir * 30
        return (
          <g key={i}>
            <Arrow x1={x} y1={yy} x2={x2} y2={yy} ink="heat" width={1.8} />
            <Arrow x1={x} y1={yy} x2={x2 - dir * 7} y2={yy} ink="heat" width={1.8} />
            <T x={Math.min(Math.max(x + dir * 15, 44), W - 44)} y={yy - 7} size={11} ink="heat">
              {t.label ?? `${fmt(Math.abs(t.T) * f('T'))} ${show.T.unit}`}
            </T>
          </g>
        )
      })}
      {points.map((p) => (
        <T key={p.name} x={sx(p.x)} y={axis + 4} size={12} italic ink="ink">
          {p.name}
        </T>
      ))}
    </g>
  )
}

function Steps({ y, h, sx, title, pieces, ink }: { y: number; h: number; sx: (x: number) => number; title: string; pieces: { x0: number; x1: number; v: number }[]; ink: 'cool' | 'heat' }) {
  const maxAbs = Math.max(1e-12, ...pieces.map((p) => Math.abs(p.v)))
  const base = y + h / 2 + 4
  const sy = (v: number) => base - ((h / 2 - 22) * v) / maxAbs
  return (
    <g>
      <T x={X0 - 52} y={y + 14} anchor="start" size={11} ink="muted">
        {title}
      </T>
      <line x1={sx(pieces[0].x0)} y1={base} x2={sx(pieces[pieces.length - 1].x1)} y2={base} stroke={INK.faint} strokeWidth={1} />
      {pieces.map((p, i) => (
        <g key={i}>
          <rect
            x={sx(p.x0)}
            y={Math.min(sy(p.v), base)}
            width={sx(p.x1) - sx(p.x0)}
            height={Math.abs(sy(p.v) - base)}
            fill={INK[ink]}
            fillOpacity={0.16}
            stroke={INK[ink]}
            strokeWidth={1.6}
          />
          <T x={(sx(p.x0) + sx(p.x1)) / 2} y={p.v >= 0 ? sy(p.v) - 5 : sy(p.v) + 13} size={10} ink={ink}>
            {fmt(p.v)}
          </T>
        </g>
      ))}
    </g>
  )
}

function Twist({ y, h, sx, pts, points }: { y: number; h: number; sx: (x: number) => number; pts: { x: number; v: number }[]; points: { x: number; name: string }[] }) {
  const maxAbs = Math.max(1e-12, ...pts.map((p) => Math.abs(p.v)))
  const base = y + h / 2 + 4
  const sy = (v: number) => base - ((h / 2 - 22) * v) / maxAbs
  const path = pts.map((p) => `${sx(p.x)},${sy(p.v)}`).join(' L ')
  return (
    <g>
      <T x={X0 - 52} y={y + 14} anchor="start" size={11} ink="muted">
        Angle of twist (degrees)
      </T>
      <line x1={sx(pts[0].x)} y1={base} x2={sx(pts[pts.length - 1].x)} y2={base} stroke={INK.faint} strokeWidth={1} />
      <path d={`M ${sx(pts[0].x)},${base} L ${path} L ${sx(pts[pts.length - 1].x)},${base} Z`} fill={INK.muted} fillOpacity={0.12} stroke="none" />
      <polyline points={pts.map((p) => `${sx(p.x)},${sy(p.v)}`).join(' ')} fill="none" stroke={INK.ink} strokeWidth={1.6} />
      {pts.map((p, i) => {
        const name = points.find((q) => Math.abs(q.x - p.x) < 1e-9)?.name
        if (Math.abs(p.v) < maxAbs * 0.01 && !name) return null
        return (
          <g key={i}>
            <circle cx={sx(p.x)} cy={sy(p.v)} r={2.2} fill={INK.ink} />
            <T x={sx(p.x) + (i === pts.length - 1 ? -4 : 4)} y={sy(p.v) + (p.v >= 0 ? -6 : 14)} anchor={i === pts.length - 1 ? 'end' : 'start'} size={10} ink="ink">
              {`${name ? `${name}: ` : ''}${fmt(p.v)}°`}
            </T>
          </g>
        )
      })}
    </g>
  )
}

/**
 * Cross-section of a solid or hollow circular shaft and its torsional shear stress, τ = Tρ/J,
 * plotted across a diameter: zero at the centre (solid) and largest at the surface.
 * T and diameters in consistent base units; `tauFactor` converts τ for display.
 */
export function ShaftSectionStress({
  d,
  di = 0,
  T: torque,
  tauUnit = 'MPa',
  tauFactor = 1e-6,
  dUnit = 'mm',
  dFactor = 1000,
  label,
}: {
  d: number
  di?: number
  T: number
  tauUnit?: string
  tauFactor?: number
  dUnit?: string
  dFactor?: number
  label: string
}) {
  const J = (Math.PI * (d ** 4 - di ** 4)) / 32
  const tauO = ((torque * d) / 2 / J) * tauFactor
  const tauI = ((torque * di) / 2 / J) * tauFactor
  const cx = 120
  const cy = 125
  const R = 85
  const Ri = (R * di) / d
  const ax = 330
  const amp = 120
  const yOf = (rho: number) => cy - (R * rho) / (d / 2) // rho signed, + up
  return (
    <Sketch w={560} h={250} label={label}>
      <circle cx={cx} cy={cy} r={R} fill="var(--fill)" stroke={INK.ink} strokeWidth={1.4} />
      {Ri > 0 && <circle cx={cx} cy={cy} r={Ri} fill="var(--surface)" stroke={INK.ink} strokeWidth={1.4} />}
      <line x1={cx} y1={cy - R} x2={cx} y2={cy + R} stroke={INK.muted} strokeWidth={1} strokeDasharray="5 4" />
      <line x1={cx} y1={cy - R} x2={ax} y2={cy - R} stroke={INK.faint} strokeWidth={0.8} strokeDasharray="2 3" />
      <line x1={cx} y1={cy + R} x2={ax} y2={cy + R} stroke={INK.faint} strokeWidth={0.8} strokeDasharray="2 3" />
      {/* tangential stress arrows on the rim */}
      <Arrow x1={cx - 30} y1={cy - R - 10} x2={cx + 30} y2={cy - R - 10} ink="heat" width={1.4} />
      <Arrow x1={cx + 30} y1={cy + R + 10} x2={cx - 30} y2={cy + R + 10} ink="heat" width={1.4} />
      <T x={cx} y={cy + R + 30} size={10} ink="muted">
        {`d = ${fmt(d * dFactor)}${di ? `, d_i = ${fmt(di * dFactor)}` : ''} ${dUnit}`}
      </T>
      <T x={ax} y={18} size={11} ink="muted">
        {`τ = Tρ/J (${tauUnit})`}
      </T>
      <line x1={ax} y1={cy - R - 4} x2={ax} y2={cy + R + 4} stroke={INK.ink} strokeWidth={1} />
      {/* profile: two triangles (or trapezia) */}
      <path
        d={`M ${ax},${yOf(di / 2)} L ${ax + (amp * tauI) / tauO},${yOf(di / 2)} L ${ax + amp},${yOf(d / 2)} L ${ax},${yOf(d / 2)} Z`}
        fill={INK.heat}
        fillOpacity={0.16}
        stroke={INK.heat}
        strokeWidth={1.5}
      />
      <path
        d={`M ${ax},${yOf(-di / 2)} L ${ax - (amp * tauI) / tauO},${yOf(-di / 2)} L ${ax - amp},${yOf(-d / 2)} L ${ax},${yOf(-d / 2)} Z`}
        fill={INK.heat}
        fillOpacity={0.16}
        stroke={INK.heat}
        strokeWidth={1.5}
      />
      <T x={ax + amp + 4} y={yOf(d / 2) + 4} anchor="start" size={10} ink="heat">
        {`τ_max = ${fmt(tauO)}`}
      </T>
      {di > 0 && (
        <T x={ax + (amp * tauI) / tauO + 4} y={yOf(di / 2) + 12} anchor="start" size={10} ink="heat">
          {`τ_inner = ${fmt(tauI)}`}
        </T>
      )}
      <T x={ax + 6} y={cy + 4} anchor="start" size={10} ink="muted">
        {di > 0 ? 'no material' : '0 at the axis'}
      </T>
      <T x={ax} y={cy + R + 30} size={10} ink="muted">
        {`T = ${fmt(torque)}, J = π(d⁴ − d_i⁴)/32`}
      </T>
    </Sketch>
  )
}
