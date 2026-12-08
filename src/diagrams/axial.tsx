import { Arrow, INK, Line, Sketch, T, Wall, type Ink } from './kit'

/**
 * Sketches for axially loaded members (Unit 1), drawn for this desk. Each takes the numbers of
 * the worked solution that uses it, so the labels always match the working.
 */

const fmt = (v: number) => String(Number(v.toPrecision(4)))

/**
 * A straight bar between two supports (or one support and a free end), loaded axially at its
 * nodes, with the internal axial force diagram N(x) drawn underneath to scale.
 * `force[i]` is the internal force in segment i (tension positive), as found in the solution.
 */
export function AxialBar({
  lengths,
  lengthText,
  loads,
  force,
  rightEnd,
  reactions,
  unit = 'N',
  bare = false,
  label,
}: {
  lengths: number[]
  lengthText: string[]
  /** node index (0 = left end) → load text and direction */
  loads: { node: number; text: string; dir: 1 | -1 }[]
  force: number[]
  rightEnd: 'fixed' | 'free'
  /** reaction texts at the left and right supports */
  reactions?: [string, string?]
  unit?: string
  /** question figure: the bar and its loads only, no reactions or force diagram */
  bare?: boolean
  label: string
}) {
  const x0 = 70
  const x1 = 490
  const total = lengths.reduce((a, b) => a + b, 0)
  const nodes = lengths.reduce<number[]>((acc, l) => [...acc, acc[acc.length - 1] + ((x1 - x0) * l) / total], [x0])
  const yBar = 80
  const h = 22
  const maxF = Math.max(...force.map(Math.abs), 1e-9)
  const yN = 244
  const scale = 42 / maxF
  return (
    <Sketch w={560} h={bare ? 140 : 300} label={label}>
      <Wall x={x0 - 14} y={yBar - 40} w={14} h={80} />
      {rightEnd === 'fixed' && <Wall x={x1} y={yBar - 40} w={14} h={80} />}
      <rect x={x0} y={yBar - h / 2} width={x1 - x0} height={h} fill="var(--fill)" stroke={INK.ink} strokeWidth={1.5} />
      {loads.map((l) => {
        const x = nodes[l.node]
        return (
          <g key={l.node}>
            <Arrow x1={x - 34 * l.dir} y1={yBar} x2={x - 2 * l.dir} y2={yBar} ink="heat" width={2.2} />
            <T x={x} y={yBar - h / 2 - 8} size={12} ink="heat">
              {l.text}
            </T>
          </g>
        )
      })}
      {!bare && reactions?.[0] && (
        <T x={x0 - 18} y={yBar + 58} anchor="start" size={13} ink="cool">
          {reactions[0]}
        </T>
      )}
      {!bare && reactions?.[1] && (
        <T x={x1 + 16} y={yBar + 58} anchor="end" size={13} ink="cool">
          {reactions[1]}
        </T>
      )}
      {lengths.map((_, i) => (
        <g key={`d${i}`}>
          <Arrow x1={nodes[i] + 2} y1={yBar + 30} x2={nodes[i + 1] - 2} y2={yBar + 30} ink="faint" width={1} both />
          <T x={(nodes[i] + nodes[i + 1]) / 2} y={yBar + 26} size={11} ink="muted">
            {lengthText[i]}
          </T>
        </g>
      ))}

      {!bare && (
        <>
      <T x={x0 - 8} y={yN - 70} anchor="start" size={12} bold>
        {`axial force N (${unit}), tension +`}
      </T>
      <Line d={`M${x0},${yN} L${x1 + 10},${yN}`} ink="faint" width={1} />
      {force.map((f, i) => {
        const ink: Ink = f >= 0 ? 'heat' : 'cool'
        const y = yN - f * scale
        return (
          <g key={`n${i}`}>
            <rect
              x={nodes[i]}
              y={Math.min(y, yN)}
              width={nodes[i + 1] - nodes[i]}
              height={Math.max(Math.abs(y - yN), 0.5)}
              fill={INK[ink]}
              fillOpacity={0.18}
              stroke={INK[ink]}
              strokeWidth={1.6}
            />
            <T x={(nodes[i] + nodes[i + 1]) / 2} y={f >= 0 ? y - 6 : y + 16} size={12} ink={ink}>
              {f === 0 ? '0' : `${f > 0 ? '+' : '−'}${fmt(Math.abs(f))}${f > 0 ? ' (T)' : ' (C)'}`}
            </T>
          </g>
        )
      })}
        </>
      )}
    </Sketch>
  )
}

/**
 * A rigid bar hung from a ceiling by vertical wires, with a load on the bar. The wires' lengths
 * are drawn to scale, and the deflected bar is shown dashed (exaggerated).
 */
export function RigidBarWires({
  wires,
  barSpan,
  load,
  dims,
  drop,
  label,
}: {
  /** x along the bar in the problem's units, wire length in the same scale for drawing, name, length text */
  wires: { x: number; len: number; name: string; lenText: string; ink?: Ink }[]
  barSpan: [number, number]
  load: { x: number; text: string }
  /** dimension lines along the bar: [from, to, text] */
  dims: [number, number, string][]
  /** drawn drop of each wire's end (exaggerated), same order as wires */
  drop: number[]
  label: string
}) {
  const left = 80
  const right = 480
  const X = (v: number) => left + ((v - barSpan[0]) / (barSpan[1] - barSpan[0])) * (right - left)
  const maxLen = Math.max(...wires.map((w) => w.len))
  const yBar = 190
  const Y = (len: number) => yBar - (len / maxLen) * 150
  const bar = (dy: number[]) => {
    const x = wires.map((w) => X(w.x))
    // straight line through the first and last wire drops
    const slope = (dy[dy.length - 1] - dy[0]) / (x[x.length - 1] - x[0])
    const at = (px: number) => yBar + dy[0] + slope * (px - x[0])
    return { at }
  }
  const moved = bar(drop)
  return (
    <Sketch w={560} h={300} label={label}>
      {wires.map((w) => {
        const x = X(w.x)
        const top = Y(w.len)
        return (
          <g key={w.name}>
            <Wall x={x - 22} y={top - 10} w={44} h={10} />
            <Line d={`M${x},${top} L${x},${yBar - 6}`} ink={w.ink ?? 'cool'} width={2.6} />
            <T x={x + 8} y={(top + yBar) / 2 - 8} anchor="start" size={12} ink={w.ink ?? 'cool'} bold>
              {w.name}
            </T>
            <T x={x + 8} y={(top + yBar) / 2 + 8} anchor="start" size={11} ink="muted">
              {w.lenText}
            </T>
          </g>
        )
      })}
      <rect x={left - 10} y={yBar - 6} width={right - left + 20} height={12} fill="var(--fill)" stroke={INK.ink} strokeWidth={1.5} />
      <Line d={`M${left - 10},${moved.at(left - 10)} L${right + 10},${moved.at(right + 10)}`} ink="muted" width={1.2} dashed />
      <T x={left - 10} y={moved.at(left - 10) + 22} anchor="start" size={10} ink="muted">
        moved (exaggerated)
      </T>
      <Arrow x1={X(load.x)} y1={yBar + 8} x2={X(load.x)} y2={yBar + 50} ink="heat" width={2.2} />
      <T x={X(load.x) + 8} y={yBar + 44} anchor="start" size={12} ink="heat">
        {load.text}
      </T>
      {dims.map(([a, b, t], i) => (
        <g key={`dim${i}`}>
          <Arrow x1={X(a) + 2} y1={yBar + 72} x2={X(b) - 2} y2={yBar + 72} ink="faint" width={1} both />
          <T x={(X(a) + X(b)) / 2} y={yBar + 88} size={11} ink="muted">
            {t}
          </T>
        </g>
      ))}
    </Sketch>
  )
}

/**
 * A thin ring shrunk onto a rigid cylinder: (left) heated ring just slipping on, (right) after
 * cooling, the ring in hoop tension and pressing on the cylinder with pressure p.
 */
export function RingOnCylinder({ d, t, dT, sigma, p, label }: { d: string; t: string; dT: string; sigma: string; p: string; label: string }) {
  const cy = 140
  const ring = (cx: number, r: number, gap: number) => (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="var(--fill)" stroke={INK.ink} strokeWidth={1.4} />
      <circle cx={cx} cy={cy} r={r + gap + 10} fill="none" stroke={INK.cool} strokeWidth={10} strokeOpacity={0.55} />
    </g>
  )
  const cx2 = 400
  const r = 78
  const n = 12
  return (
    <Sketch w={560} h={290} label={label}>
      {ring(150, r, 6)}
      <T x={150} y={cy + 4} size={12}>
        rigid cylinder
      </T>
      <T x={150} y={cy + 20} size={11} ink="muted">
        {d}
      </T>
      <T x={150} y={34} size={12} bold>
        {`ring heated by ${dT}: just slips on`}
      </T>
      <T x={150} y={cy + r + 40} size={11} ink="cool">
        {`ring, thickness ${t}`}
      </T>

      {ring(cx2, r, 0)}
      <T x={cx2} y={34} size={12} bold>
        after cooling
      </T>
      {Array.from({ length: n }, (_, i) => {
        const th = (2 * Math.PI * i) / n
        const ro = r - 2
        const ri = r - 22
        return <Arrow key={i} x1={cx2 + ro * Math.cos(th)} y1={cy + ro * Math.sin(th)} x2={cx2 + ri * Math.cos(th)} y2={cy + ri * Math.sin(th)} ink="heat" width={1.4} />
      })}
      <T x={cx2} y={cy + 4} size={12} ink="heat">
        {p}
      </T>
      <Arrow x1={cx2 - 40} y1={cy - r - 22} x2={cx2 - 90} y2={cy - r + 8} ink="cool" width={1.8} />
      <Arrow x1={cx2 + 40} y1={cy - r - 22} x2={cx2 + 90} y2={cy - r + 8} ink="cool" width={1.8} />
      <T x={cx2} y={cy + r + 40} size={11} ink="cool">
        {sigma}
      </T>
    </Sketch>
  )
}

/**
 * Nov 2019 Q1(a): two bars AE and BD crossing at their mid-points F (pinned), pinned to a wall
 * at A and B, with links DC and EC carrying 1000 N at C. Every bar at 45°. Geometry taken as
 * A(0, 2a), B(0, 0), D(2a, 2a), E(2a, 0), C(3a, a); pin resultants from the solution.
 */
export function CrossFrame({ label, bare = false }: { label: string; bare?: boolean }) {
  const a = 70
  const ox = 110
  const oy = 250
  const P = (x: number, y: number): [number, number] => [ox + a * x, oy - a * y]
  const A = P(0, 2)
  const B = P(0, 0)
  const D = P(2, 2)
  const E = P(2, 0)
  const C = P(3, 1)
  const F = P(1, 1)
  const bar = (p: [number, number], q: [number, number], ink: Ink, w: number) => <Line d={`M${p[0]},${p[1]} L${q[0]},${q[1]}`} ink={ink} width={w} />
  const pin = (p: [number, number]) => <circle cx={p[0]} cy={p[1]} r={5} fill="var(--fill)" stroke={INK.ink} strokeWidth={1.4} />
  return (
    <Sketch w={560} h={300} label={label}>
      <Wall x={ox - 16} y={A[1] - 30} w={16} h={B[1] - A[1] + 60} />
      {bar(A, E, 'cool', 4)}
      {bar(B, D, 'cool', 4)}
      {bar(D, C, 'ink', 2)}
      {bar(E, C, 'ink', 2)}
      {[A, B, D, E, C, F].map((p, i) => (
        <g key={i}>{pin(p)}</g>
      ))}
      <Arrow x1={C[0]} y1={C[1] + 8} x2={C[0]} y2={C[1] + 54} ink="heat" width={2.2} />
      <T x={C[0] + 8} y={C[1] + 44} anchor="start" size={12} ink="heat">
        1000 N
      </T>
      <T x={A[0] + 10} y={A[1] - 10} anchor="start" size={13} bold>
        A
      </T>
      <T x={B[0] + 10} y={B[1] + 20} anchor="start" size={13} bold>
        B
      </T>
      <T x={D[0] + 8} y={D[1] - 10} anchor="start" size={13} bold>
        D
      </T>
      <T x={E[0] + 8} y={E[1] + 20} anchor="start" size={13} bold>
        E
      </T>
      <T x={C[0] + 10} y={C[1] - 6} anchor="start" size={13} bold>
        C
      </T>
      <T x={F[0]} y={F[1] - 12} size={13} bold>
        F
      </T>
      <T x={F[0] + 14} y={F[1] + 6} anchor="start" size={10} ink="muted">
        45°
      </T>
      {!bare && (
        <>
      <T x={420} y={70} anchor="start" size={12} bold>
        pin forces
      </T>
      <T x={420} y={92} anchor="start" size={12} ink="cool">
        A: 1581 N
      </T>
      <T x={420} y={112} anchor="start" size={12} ink="cool">
        B: 1581 N
      </T>
      <T x={420} y={132} anchor="start" size={12} ink="cool">
        F: 2000 N
      </T>
      <T x={420} y={160} anchor="start" size={11} ink="muted">
        DC: 707 N (T)
      </T>
      <T x={420} y={178} anchor="start" size={11} ink="muted">
        EC: 707 N (C)
      </T>
        </>
      )}
    </Sketch>
  )
}

/**
 * Nov 2018 Q2(b), Pytel P5.6 in SI: the same 150 mm square section bent about z, first with
 * its sides parallel to z, then turned 45° so a diagonal lies on z. Stresses from the solution.
 */
export function SquareOrientations({ label, bare = false }: { label: string; bare?: boolean }) {
  const s = 110
  const cy = 150
  const ax = 140
  const bx = 400
  const h = (s * Math.SQRT2) / 2
  const stroke = { fill: 'var(--fill)', stroke: INK.cool, strokeWidth: 2 }
  return (
    <Sketch w={560} h={300} label={label}>
      <rect x={ax - s / 2} y={cy - s / 2} width={s} height={s} {...stroke} />
      <polygon points={`${bx},${cy - h} ${bx + h},${cy} ${bx},${cy + h} ${bx - h},${cy}`} {...stroke} />
      {[ax, bx].map((x) => (
        <g key={x}>
          <Line d={`M${x - 100},${cy} L${x + 100},${cy}`} ink="muted" width={1} dashed />
          <T x={x + 104} y={cy + 4} anchor="start" size={12} ink="muted">
            z
          </T>
        </g>
      ))}
      {!bare && (
        <>
      <T x={ax} y={cy - s / 2 - 12} size={12} ink="heat">
        −42.7 MPa
      </T>
      <T x={ax} y={cy + s / 2 + 22} size={12} ink="cool">
        +42.7 MPa
      </T>
      <T x={bx} y={cy - h - 12} size={12} ink="heat">
        −60.3 MPa
      </T>
      <T x={bx} y={cy + h + 22} size={12} ink="cool">
        +60.3 MPa
      </T>
        </>
      )}
      <T x={ax} y={30} size={13} bold>
        {bare ? '(a) sides parallel to z' : '(a) c = 75 mm'}
      </T>
      <T x={bx} y={30} size={13} bold>
        {bare ? '(b) turned 45°' : '(b) c = 106.1 mm'}
      </T>
      <T x={280} y={288} size={11} ink="muted">
        {bare ? 'Square 150 mm; z is the neutral axis; M = 24 kN·m' : 'Same I = 42.2 × 10⁶ mm⁴; M = 24 kN·m (sagging): compression above z, tension below'}
      </T>
    </Sketch>
  )
}

/**
 * Solid elliptical shaft section: semi-axes a ≥ b, with the shear stress largest at the ends of the
 * minor axis (τ_max) and τ_max·b/a at the ends of the major axis. Qualitative sketch for Unit 4.
 */
export function EllipseTorsion({ label }: { label: string }) {
  const cx = 280
  const cy = 150
  const a = 190
  const b = 95
  return (
    <Sketch w={560} h={300} label={label}>
      <ellipse cx={cx} cy={cy} rx={a} ry={b} fill="var(--fill)" stroke={INK.ink} strokeWidth={1.6} />
      <Line d={`M${cx - a - 14},${cy} L${cx + a + 14},${cy}`} ink="muted" width={1} dashed />
      <Line d={`M${cx},${cy - b - 14} L${cx},${cy + b + 14}`} ink="muted" width={1} dashed />
      <Arrow x1={cx} y1={cy} x2={cx + a} y2={cy} ink="cool" width={1.4} />
      <Arrow x1={cx} y1={cy} x2={cx} y2={cy - b} ink="cool" width={1.4} />
      <T x={cx + a / 2} y={cy + 16} size={13} ink="cool" bold>
        a
      </T>
      <T x={cx + 12} y={cy - b / 2} anchor="start" size={13} ink="cool" bold>
        b
      </T>
      {/* shear stress arrows, tangent to the boundary, circulating */}
      <Arrow x1={cx - 44} y1={cy - b - 2} x2={cx + 44} y2={cy - b - 2} ink="heat" width={2.4} />
      <Arrow x1={cx + 44} y1={cy + b + 2} x2={cx - 44} y2={cy + b + 2} ink="heat" width={2.4} />
      <Arrow x1={cx + a + 3} y1={cy - 22} x2={cx + a + 3} y2={cy + 22} ink="heat" width={1.4} />
      <Arrow x1={cx - a - 3} y1={cy + 22} x2={cx - a - 3} y2={cy - 22} ink="heat" width={1.4} />
      <T x={cx} y={cy - b - 14} size={12} ink="heat" bold>
        τ_max = 2T/πab² (ends of the minor axis)
      </T>
      <T x={cx} y={cy + b + 24} size={12} ink="heat" bold>
        τ_max
      </T>
      <T x={cx + a - 4} y={cy - 30} anchor="end" size={11} ink="heat">
        τ_max·b/a
      </T>
      <T x={cx + 6} y={cy + 16} anchor="start" size={11} ink="muted">
        τ = 0 at the centre
      </T>
      <T x={cx} y={290} size={11} ink="muted">
        T/J does not apply: the section warps. Same shape of result as a circle when a = b.
      </T>
    </Sketch>
  )
}
