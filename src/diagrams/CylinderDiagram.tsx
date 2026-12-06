import { Arrow, INK, Line, Sketch, T, sample, type Ink } from './kit'

/**
 * Stress through the wall of a thick cylinder, or across a rotating disc: the section on the
 * left (to scale), and on the right each stress plotted against radius from the inner to the
 * outer radius, with its value labelled at both ends. Curves are computed from the formulas
 * in src/lib/cylinder.ts.
 */
export interface RadialCurve {
  name: string
  f: (r: number) => number
  ink?: Ink
}

const fmt = (v: number) => {
  const a = Math.abs(v)
  return String(Number(v.toPrecision(a >= 100 ? 4 : 3)))
}

export function RadialStress({
  rIn,
  rOut,
  curves,
  unit = 'MPa',
  rUnit = 'mm',
  pIn,
  pOut,
  rotating = false,
  label,
}: {
  /** inner radius (0 for a solid disc) */
  rIn: number
  rOut: number
  curves: RadialCurve[]
  unit?: string
  rUnit?: string
  /** label for the internal / external pressure arrows, if any */
  pIn?: string
  pOut?: string
  rotating?: boolean
  label: string
}) {
  // section: circle of radius 95 at (120, 150)
  const cx = 118
  const cy = 150
  const Ro = 92
  const Ri = (rIn / rOut) * Ro
  // plot box
  const x0 = 268
  const x1 = 530
  const yTop = 40
  const yBot = 250
  const vals: number[] = []
  for (const c of curves) for (let i = 0; i <= 40; i++) vals.push(c.f(rIn + ((rOut - rIn) * i) / 40))
  const lo = Math.min(0, ...vals)
  const hi = Math.max(0, ...vals)
  const span = hi - lo || 1
  const Y = (v: number) => yBot - ((v - lo) / span) * (yBot - yTop)
  const X = (r: number) => x0 + ((r - rIn) / (rOut - rIn)) * (x1 - x0)
  const inks: Ink[] = ['heat', 'cool', 'ink', 'muted']
  const arrows = 10
  return (
    <Sketch w={560} h={306} label={label}>
      {/* the section */}
      <circle cx={cx} cy={cy} r={Ro} fill="var(--fill)" stroke={INK.ink} strokeWidth={1.6} />
      {rIn > 0 && <circle cx={cx} cy={cy} r={Ri} fill="var(--bg, transparent)" stroke={INK.ink} strokeWidth={1.6} />}
      {pIn &&
        Array.from({ length: arrows }, (_, i) => {
          const th = (2 * Math.PI * i) / arrows + 0.3
          const r0 = Ri * 0.35
          return <Arrow key={`pi${i}`} x1={cx + r0 * Math.cos(th)} y1={cy + r0 * Math.sin(th)} x2={cx + (Ri - 3) * Math.cos(th)} y2={cy + (Ri - 3) * Math.sin(th)} ink="cool" width={1.3} />
        })}
      {pIn && (
        <T x={cx} y={cy + 4} size={11} ink="cool">
          {pIn}
        </T>
      )}
      {pOut &&
        Array.from({ length: arrows }, (_, i) => {
          const th = (2 * Math.PI * i) / arrows
          return <Arrow key={`po${i}`} x1={cx + (Ro + 22) * Math.cos(th)} y1={cy + (Ro + 22) * Math.sin(th)} x2={cx + (Ro + 3) * Math.cos(th)} y2={cy + (Ro + 3) * Math.sin(th)} ink="cool" width={1.3} />
        })}
      {rotating && (
        <g>
          <path d={`M${cx + 26},${cy - 10} A28,28 0 1 0 ${cx + 24},${cy + 16}`} fill="none" stroke={INK.heat} strokeWidth={1.8} markerEnd="url(#fd-arrow-heat)" />
          <T x={cx + 34} y={cy + 4} anchor="start" size={11} ink="heat">
            ω
          </T>
        </g>
      )}
      <Line d={`M${cx},${cy} L${cx + Ro},${cy}`} ink="faint" width={1} dashed />
      <T x={cx + Ro / 2 + (Ri > 0 ? Ri / 2 : 0)} y={cy - 6} size={10} ink="muted">
        {`${fmt(rOut)} ${rUnit}`}
      </T>
      {rIn > 0 && (
        <T x={cx + Ri / 2} y={cy + 16} size={10} ink="muted">
          {fmt(rIn)}
        </T>
      )}

      {/* the plot */}
      <Line d={`M${x0},${yTop - 6} L${x0},${yBot}`} ink="faint" width={1} />
      <Line d={`M${x0},${Y(0)} L${x1 + 8},${Y(0)}`} ink="faint" width={1} />
      <T x={x1 + 8} y={Y(0) + 16} anchor="end" size={10} ink="muted">
        {`r (${rUnit})`}
      </T>
      <T x={x0 - 6} y={yTop - 12} anchor="start" size={10} ink="muted">
        {`stress (${unit})`}
      </T>
      <T x={X(rIn)} y={yBot + 18} size={10} ink="muted">
        {fmt(rIn)}
      </T>
      <T x={X(rOut)} y={yBot + 18} size={10} ink="muted">
        {fmt(rOut)}
      </T>
      {curves.map((c, i) => {
        const ink = c.ink ?? inks[i % inks.length]
        const d = sample((t) => {
          const r = rIn + (rOut - rIn) * t
          return [X(r), Y(c.f(r))]
        }, 0, 1, 80)
        const a = c.f(rIn)
        const b = c.f(rOut)
        return (
          <g key={c.name}>
            <Line d={d} ink={ink} width={2.2} />
            <circle cx={X(rIn)} cy={Y(a)} r={3} fill={INK[ink]} />
            <circle cx={X(rOut)} cy={Y(b)} r={3} fill={INK[ink]} />
            <T x={X(rIn) + 6} y={Y(a) + (a >= 0 ? -6 : 14)} anchor="start" size={10} ink={ink}>
              {fmt(a)}
            </T>
            <T x={X(rOut) - 6} y={Y(b) + (b >= 0 ? -6 : 14)} anchor="end" size={10} ink={ink}>
              {fmt(b)}
            </T>
            <T x={cx} y={262 + 14 * i} size={11} ink={ink}>
              {`— ${c.name}`}
            </T>
          </g>
        )
      })}
    </Sketch>
  )
}
