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
    <Sketch w={560} h={300} label={label}>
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
      {reactions?.[0] && (
        <T x={x0 - 18} y={yBar + 58} anchor="start" size={13} ink="cool">
          {reactions[0]}
        </T>
      )}
      {reactions?.[1] && (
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

      {/* internal axial force diagram */}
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
