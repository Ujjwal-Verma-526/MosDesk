import { principal, transform, type PlaneStress } from '../lib/mohr'
import { Arrow, INK, Line, Sketch, T, sample } from './kit'

/** 4 significant figures, trailing zeros dropped */
const fmt = (v: number) => {
  if (Math.abs(v) < 1e-9) return '0'
  return String(Number(v.toPrecision(Math.abs(v) >= 1000 ? 4 : 3)))
}

/* =============================================================================
 * Mohr's circle, computed from (σx, σy, τxy). Pytel's plotting rule (§8.6b): a shear stress
 * with a clockwise moment about the element centre is plotted UP. So the x-face point is
 * (σx, −τxy) in "up" coordinates and the y-face point is (σy, +τxy).
 * For strain pass ε and γ/2 and set axes = { s: 'ε', t: 'γ/2' }.
 * ========================================================================== */

export interface MohrProps {
  s: PlaneStress
  unit: string
  /** also draw the diameter for an element rotated θ° CCW (labelled x′, y′) */
  rotate?: number
  /** draw the three circles of plane stress (σ3 = 0) for the absolute maximum shear */
  threeD?: boolean
  axes?: { s: string; t: string }
  label: string
}

export function MohrDiagram({ s, unit, rotate, threeD = false, axes = { s: 'σ', t: 'τ' }, label }: MohrProps) {
  const p = principal(s)
  const W = 560
  const H = 300
  const padL = 40
  const padR = 40
  const top = 44
  const bottom = 34
  const lo = Math.min(0, p.s2)
  const hi = Math.max(0, p.s1)
  const span = Math.max(hi - lo, 1e-12)
  const tauSpan = threeD ? Math.max(p.R, Math.abs(p.s1) / 2, Math.abs(p.s2) / 2) : p.R
  const scale = Math.min((W - padL - padR) / span, (H - top - bottom) / (2 * Math.max(tauSpan, 1e-12)))
  const ox = padL + ((W - padL - padR) - span * scale) / 2 - lo * scale // svg x of σ = 0
  const oy = top + (H - top - bottom) / 2 // svg y of τ = 0
  const X = (v: number) => ox + v * scale
  const Y = (up: number) => oy - up * scale

  const px = { x: X(s.sx), y: Y(-s.txy) }
  const py = { x: X(s.sy), y: Y(s.txy) }
  const rot = rotate !== undefined ? transform(s, rotate) : undefined

  const circle = (a: number, b: number, ink: 'cool' | 'faint', width: number, key: string) => (
    <circle key={key} cx={X((a + b) / 2)} cy={oy} r={(Math.abs(a - b) / 2) * scale} fill={ink === 'cool' ? INK.cool : 'none'} fillOpacity={0.07} stroke={INK[ink]} strokeWidth={width} />
  )
  /** a label placed just outside the circle, away from the centre */
  const outside = (x: number, y: number) => {
    const dx = x - X(p.c)
    const dy = y - oy
    const n = Math.hypot(dx, dy) || 1
    // on the σ-axis: below it (the principal labels sit above); keep clear of the side edges
    if (Math.abs(dy) < 6) return { x, y: y + 18, anchor: (x > W - 90 ? 'end' : x < 90 ? 'start' : 'middle') as 'start' | 'end' | 'middle' }
    // at the top or bottom of the circle: to the side (the τmax label and the footer are above/below)
    if (Math.abs(dx) < 0.35 * n) return { x: x + 10, y: y + (dy < 0 ? -4 : 12), anchor: 'start' as const }
    return { x: x + (dx / n) * 14, y: y + (dy / n) * 14 + 4, anchor: (dx > 4 ? 'start' : dx < -4 ? 'end' : 'middle') as 'start' | 'end' | 'middle' }
  }
  const lx = outside(px.x, px.y)
  const ly = outside(py.x, py.y)
  // angle 2θ1 arc from the x point to the σ1 point, centred on C (same sense as on the element)
  const a0 = Math.atan2(-(px.y - oy), px.x - X(p.c)) // math angle of x point
  const arcR = Math.min(26, p.R * scale * 0.45)
  const twoTheta1 = 2 * p.theta1 // CCW on the element is CCW on the circle

  return (
    <Sketch w={W} h={H} label={label}>
      {/* axes */}
      <Arrow x1={10} y1={oy} x2={W - 8} y2={oy} ink="faint" width={1} />
      <Arrow x1={X(0)} y1={H - 6} x2={X(0)} y2={8} ink="faint" width={1} />
      <T x={W - 10} y={H - 24} anchor="end" size={11} ink="muted">
        {`${axes.s} (${unit})`}
      </T>
      <T x={X(0) + 6} y={16} anchor="start" size={11} ink="muted">
        {`${axes.t} (cw ↑)`}
      </T>
      {threeD && [circle(p.s1, 0, 'faint', 1.2, 'z1'), circle(p.s2, 0, 'faint', 1.2, 'z2')]}
      {circle(p.s1, p.s2, 'cool', 1.6, 'xy')}
      {/* diameter x–y */}
      <line x1={px.x} y1={px.y} x2={py.x} y2={py.y} stroke={INK.ink} strokeWidth={1.3} />
      <circle cx={px.x} cy={px.y} r={3.5} fill={INK.ink} />
      <circle cx={py.x} cy={py.y} r={3.5} fill={INK.ink} />
      <T x={lx.x} y={lx.y} anchor={lx.anchor} size={10}>
        {`x (${fmt(s.sx)}, ${fmt(s.txy)})`}
      </T>
      <T x={ly.x} y={ly.y} anchor={ly.anchor} size={10}>
        {`y (${fmt(s.sy)}, ${fmt(s.txy)})`}
      </T>
      {/* centre, principal points, max-shear points */}
      <circle cx={X(p.c)} cy={oy} r={2.5} fill={INK.ink} />
      <T x={X(p.c) - 4} y={oy - 6} anchor="end" size={10} ink="muted">
        {`C = ${fmt(p.c)}`}
      </T>
      <circle cx={X(p.s1)} cy={oy} r={3} fill={INK.heat} />
      <circle cx={X(p.s2)} cy={oy} r={3} fill={INK.heat} />
      <T x={X(p.s1) + 5} y={oy - 6} anchor="start" size={10} ink="heat">
        {`${axes.s}_1 = ${fmt(p.s1)}`}
      </T>
      <T x={X(p.s2) - 5} y={oy - 6} anchor="end" size={10} ink="heat">
        {`${axes.s}_2 = ${fmt(p.s2)}`}
      </T>
      <line x1={X(p.c)} y1={Y(p.R)} x2={X(p.c)} y2={Y(-p.R)} stroke={INK.faint} strokeWidth={1} strokeDasharray="3 3" />
      <T x={X(p.c)} y={Y(p.R) + 16} anchor="middle" size={10} ink="cool">
        {axes.t === 'τ' ? `τ_max = R = ${fmt(p.R)}` : `R = ${fmt(p.R)}`}
      </T>
      {p.R > 0 && Math.abs(twoTheta1) > 1 && (
        <g>
          <Line
            d={sample((t) => [X(p.c) + arcR * Math.cos(a0 + t), oy - arcR * Math.sin(a0 + t)], 0, (twoTheta1 * Math.PI) / 180, 24)}
            ink="heat"
            width={1.2}
            arrow
          />
          <T x={X(p.c) + (arcR + 12) * Math.cos(a0 + (twoTheta1 * Math.PI) / 360)} y={oy - (arcR + 12) * Math.sin(a0 + (twoTheta1 * Math.PI) / 360) + 4} size={10} ink="heat">
            {`2θ_1 = ${fmt(twoTheta1)}°`}
          </T>
        </g>
      )}
      {rot && (
        <g>
          <line x1={X(rot.sx)} y1={Y(-rot.txy)} x2={X(rot.sy)} y2={Y(rot.txy)} stroke={INK.heat} strokeWidth={1.3} strokeDasharray="5 3" />
          <circle cx={X(rot.sx)} cy={Y(-rot.txy)} r={3.5} fill={INK.heat} />
          <circle cx={X(rot.sy)} cy={Y(rot.txy)} r={3.5} fill={INK.heat} />
          {(() => {
            const a = outside(X(rot.sx), Y(-rot.txy))
            const b = outside(X(rot.sy), Y(rot.txy))
            return (
              <g>
                <T x={a.x} y={a.y} anchor={a.anchor} size={10} ink="heat">
                  {`x′ (${fmt(rot.sx)}, ${fmt(rot.txy)})`}
                </T>
                <T x={b.x} y={b.y} anchor={b.anchor} size={10} ink="heat">
                  {`y′ (${fmt(rot.sy)}, ${fmt(rot.txy)})`}
                </T>
              </g>
            )
          })()}
        </g>
      )}
      <T x={W / 2} y={H - 8} size={10} ink="muted">
        {threeD
          ? `points labelled (${axes.s}, ${axes.t}) in the sign convention of the element; τ_abs = ${fmt(Math.max(p.R, Math.abs(p.s1) / 2, Math.abs(p.s2) / 2))}`
          : `points labelled (${axes.s}, ${axes.t}) in the sign convention of the element; 2θ on the circle = θ on the element${rotate !== undefined ? `, θ = ${fmt(rotate)}°` : ''}`}
      </T>
    </Sketch>
  )
}

/* =============================================================================
 * Stress elements: one or more squares, each rotated θ° CCW, with normal and shear arrows
 * drawn in their actual directions (Pytel Fig. 8.10 style).
 * ========================================================================== */

export interface ElementSpec {
  s: PlaneStress
  /** rotation of the element, degrees CCW from x */
  deg?: number
  title: string
}

function Element({ cx, cy, e, unit }: { cx: number; cy: number; e: ElementSpec; unit: string }) {
  const th = ((e.deg ?? 0) * Math.PI) / 180
  const a = 30
  const e1 = [Math.cos(th), Math.sin(th)] as const
  const e2 = [-Math.sin(th), Math.cos(th)] as const
  const P = (x: number, y: number) => [cx + x, cy - y] as const // math → svg
  const corners = [
    [a * (e1[0] + e2[0]), a * (e1[1] + e2[1])],
    [a * (-e1[0] + e2[0]), a * (-e1[1] + e2[1])],
    [a * (-e1[0] - e2[0]), a * (-e1[1] - e2[1])],
    [a * (e1[0] - e2[0]), a * (e1[1] - e2[1])],
  ].map(([x, y]) => P(x, y).join(','))
  const faces: { n: readonly [number, number]; t: readonly [number, number]; sig: number; sgn: number; show: boolean; name: string }[] = [
    { n: e1, t: e2, sig: e.s.sx, sgn: 1, show: true, name: 'x' },
    { n: [-e1[0], -e1[1]], t: e2, sig: e.s.sx, sgn: -1, show: false, name: 'x' },
    { n: e2, t: e1, sig: e.s.sy, sgn: 1, show: true, name: 'y' },
    { n: [-e2[0], -e2[1]], t: e1, sig: e.s.sy, sgn: -1, show: false, name: 'y' },
  ]
  const L = 22
  // values below 0.5% of the largest component are rounding left over from a rounded angle
  const tiny = 0.005 * Math.max(Math.abs(e.s.sx), Math.abs(e.s.sy), Math.abs(e.s.txy))
  return (
    <g>
      <polygon points={corners.join(' ')} fill="var(--fill)" stroke={INK.ink} strokeWidth={1.4} />
      {faces.map((f, i) => {
        const c = [a * f.n[0], a * f.n[1]]
        const out: React.ReactNode[] = []
        if (Math.abs(f.sig) > tiny) {
          const near = [c[0] + f.n[0] * 5, c[1] + f.n[1] * 5]
          const far = [c[0] + f.n[0] * (5 + L), c[1] + f.n[1] * (5 + L)]
          const [from, to] = f.sig > 0 ? [near, far] : [far, near]
          out.push(<Arrow key={`n${i}`} x1={P(from[0], from[1])[0]} y1={P(from[0], from[1])[1]} x2={P(to[0], to[1])[0]} y2={P(to[0], to[1])[1]} ink="heat" width={1.4} />)
          if (f.show) {
            const lp = P(c[0] + f.n[0] * (L + 16), c[1] + f.n[1] * (L + 16))
            out.push(
              <T key={`nl${i}`} x={lp[0]} y={lp[1] + 4} size={10} ink="heat">
                {fmt(f.sig)}
              </T>,
            )
          }
        }
        if (Math.abs(e.s.txy) > tiny) {
          // positive τ acts along +t on a positive face, −t on a negative face
          const dir = Math.sign(e.s.txy) * f.sgn
          const base = [c[0] + f.n[0] * 7, c[1] + f.n[1] * 7]
          const from = [base[0] - (dir * f.t[0] * L) / 2, base[1] - (dir * f.t[1] * L) / 2]
          const to = [base[0] + (dir * f.t[0] * L) / 2, base[1] + (dir * f.t[1] * L) / 2]
          out.push(<Arrow key={`t${i}`} x1={P(from[0], from[1])[0]} y1={P(from[0], from[1])[1]} x2={P(to[0], to[1])[0]} y2={P(to[0], to[1])[1]} ink="cool" width={1.3} />)
          if (i === 0) {
            const lp = P(c[0] + f.n[0] * 18 + f.t[0] * 22, c[1] + f.n[1] * 18 + f.t[1] * 22)
            out.push(
              <T key="tl" x={lp[0]} y={lp[1] + 4} size={10} ink="cool">
                {fmt(Math.abs(e.s.txy))}
              </T>,
            )
          }
        }
        return <g key={i}>{out}</g>
      })}
      {/* rotation reference */}
      {Math.abs(e.deg ?? 0) > 0.05 && (
        <g>
          <line x1={cx} y1={cy} x2={cx + 64} y2={cy} stroke={INK.faint} strokeWidth={1} strokeDasharray="3 3" />
          <Line d={sample((t) => [cx + 50 * Math.cos(t), cy - 50 * Math.sin(t)], 0, th, 16)} ink="muted" width={1} />
        </g>
      )}
      <T x={cx} y={cy + 86} size={10} ink="muted">
        {`${e.title}${Math.abs(e.deg ?? 0) > 0.05 && !e.title.includes('°') ? `, θ = ${fmt(e.deg ?? 0)}°` : ''} (${unit})`}
      </T>
    </g>
  )
}

export function StressElements({ items, unit, label }: { items: ElementSpec[]; unit: string; label: string }) {
  const W = 560
  const H = 210
  const step = W / items.length
  return (
    <Sketch w={W} h={H} label={label}>
      {items.map((e, i) => (
        <Element key={i} cx={step * (i + 0.5)} cy={96} e={e} unit={unit} />
      ))}
    </Sketch>
  )
}

/* =============================================================================
 * Failure envelopes in the (σ1/σY, σ2/σY) plane for plane stress (Pytel Figs. 12.10, 12.12,
 * 12.13): Rankine square, Tresca hexagon, von Mises ellipse, with given states plotted.
 * ========================================================================== */

export function FailureEnvelope({
  points,
  show = ['rankine', 'tresca', 'mises'],
  label,
}: {
  /** states as (σ1/σY, σ2/σY) */
  points: { a: number; b: number; name: string }[]
  show?: ('rankine' | 'tresca' | 'mises')[]
  label: string
}) {
  const W = 560
  const H = 300
  const cx = 200
  const cy = 150
  const k = 95 // svg units per σY
  const P = (a: number, b: number) => `${(cx + a * k).toFixed(1)},${(cy - b * k).toFixed(1)}`
  const ellipse = sample(
    (t) => {
      const u = Math.SQRT2 * Math.cos(t)
      const v = Math.sqrt(2 / 3) * Math.sin(t)
      return [cx + ((u + v) / Math.SQRT2) * k, cy - ((u - v) / Math.SQRT2) * k]
    },
    0,
    2 * Math.PI,
    90,
  )
  const legend: [string, string, boolean][] = [
    ['Rankine (max normal stress)', INK.muted, show.includes('rankine')],
    ['Tresca (max shear stress)', INK.heat, show.includes('tresca')],
    ['von Mises (distortion energy)', INK.cool, show.includes('mises')],
  ]
  return (
    <Sketch w={W} h={H} label={label}>
      <Arrow x1={cx - 1.5 * k} y1={cy} x2={cx + 1.55 * k} y2={cy} ink="faint" width={1} />
      <Arrow x1={cx} y1={cy + 1.45 * k} x2={cx} y2={cy - 1.5 * k} ink="faint" width={1} />
      <T x={cx + 1.55 * k} y={cy + 16} anchor="end" size={11} ink="muted">
        σ_1/σ_Y
      </T>
      <T x={cx + 6} y={cy - 1.4 * k} anchor="start" size={11} ink="muted">
        σ_2/σ_Y
      </T>
      {[-1, 1].map((v) => (
        <g key={v}>
          <T x={cx + v * k} y={cy + 14} size={9} ink="muted">
            {String(v)}
          </T>
          <T x={cx - 8} y={cy - v * k + 3} anchor="end" size={9} ink="muted">
            {String(v)}
          </T>
        </g>
      ))}
      {show.includes('rankine') && <polygon points={[P(1, 1), P(-1, 1), P(-1, -1), P(1, -1)].join(' ')} fill="none" stroke={INK.muted} strokeWidth={1.2} strokeDasharray="4 3" />}
      {show.includes('mises') && <path d={ellipse} fill={INK.cool} fillOpacity={0.08} stroke={INK.cool} strokeWidth={1.6} />}
      {show.includes('tresca') && (
        <polygon points={[P(1, 0), P(1, 1), P(0, 1), P(-1, 0), P(-1, -1), P(0, -1)].join(' ')} fill={INK.heat} fillOpacity={0.08} stroke={INK.heat} strokeWidth={1.6} />
      )}
      {points.map((q, i) => (
        <g key={i}>
          <circle cx={cx + q.a * k} cy={cy - q.b * k} r={4} fill={INK.ink} />
          {/* numbered at the point, named in the list under the legend, so close points never collide */}
          <T x={cx + q.a * k - 7 + i * 14} y={cy - q.b * k - 7} size={10}>
            {String(i + 1)}
          </T>
          <text x={380} y={150 + i * 18} style={{ fill: INK.ink, fontSize: 11 }}>
            {`${i + 1}  ${q.name}`}
          </text>
        </g>
      ))}
      {legend
        .filter((l) => l[2])
        .map(([text, color], i) => (
          <g key={text}>
            <line x1={380} y1={60 + i * 22} x2={404} y2={60 + i * 22} stroke={color} strokeWidth={2} />
            <text x={410} y={64 + i * 22} style={{ fill: INK.ink, fontSize: 11 }}>
              {text}
            </text>
          </g>
        ))}
      <T x={470} y={132} size={10} ink="muted">
        inside the curve: safe
      </T>
    </Sketch>
  )
}
