import { EFFECTIVE_LENGTH, eulerStress, modeShape, type EndCondition } from '../lib/column'
import { Arrow, INK, Line, Sketch, T, Wall, sample } from './kit'
import { Plot, type Mark, type Series } from './Plot'

/**
 * Buckled mode shapes for the standard end conditions, computed from the elastic-curve
 * solutions (Pytel §10.2), with the effective length marked between points of zero moment.
 */
const TOP = 46
const BOT = 236
const H = BOT - TOP

/** ξ (from the lower end) of the points of zero moment that bound Le, for drawing the bracket. */
const LE_SPAN: Record<EndCondition, [number, number] | null> = {
  'pinned-pinned': [0, 1],
  'fixed-free': null, // Le = 2L extends beyond the column: it is the lower half of a pinned column of length 2L
  'fixed-fixed': [0.25, 0.75],
  'fixed-pinned': [0.3008, 1], // tan kLξ = kL gives the inflection at ξ = 0.3008 (Le = 0.699L)
}

const NAMES: Record<EndCondition, string> = {
  'pinned-pinned': 'both ends pinned',
  'fixed-free': 'fixed – free',
  'fixed-fixed': 'both ends fixed',
  'fixed-pinned': 'fixed – pinned',
}

function Support({ x, y, kind, top }: { x: number; y: number; kind: 'fixed' | 'pinned' | 'free'; top: boolean }) {
  if (kind === 'free') return null
  if (kind === 'fixed') return <Wall x={x - 22} y={top ? y - 10 : y} w={44} h={10} />
  // pin: a triangle under the lower end; a guided pin (roller in a slot) at the upper end
  return top ? (
    <g>
      <circle cx={x} cy={y - 6} r={5} fill="var(--fill)" stroke={INK.ink} strokeWidth={1.3} />
      <Wall x={x - 18} y={y - 20} w={36} h={8} />
    </g>
  ) : (
    <g>
      <path d={`M${x},${y} L${x - 10},${y + 14} L${x + 10},${y + 14} Z`} fill="var(--fill)" stroke={INK.ink} strokeWidth={1.3} />
      <Wall x={x - 18} y={y + 14} w={36} h={7} />
    </g>
  )
}

export function ColumnModes({ ends, label }: { ends: EndCondition[]; label: string }) {
  const w = 140
  const W = Math.max(ends.length * w + 20, 300)
  return (
    <Sketch w={W} h={326} label={label}>
      {ends.map((end, i) => {
        const x0 = 10 + w * i + w / 2
        const amp = 26
        const [bottom, topKind] = end === 'pinned-pinned' ? (['pinned', 'pinned'] as const) : end === 'fixed-free' ? (['fixed', 'free'] as const) : end === 'fixed-fixed' ? (['fixed', 'fixed'] as const) : (['fixed', 'pinned'] as const)
        const path = sample((xi) => [x0 + amp * modeShape(end, xi), BOT - H * xi], 0, 1, 80)
        const span = LE_SPAN[end]
        const K = EFFECTIVE_LENGTH[end]
        const topX = x0 + amp * modeShape(end, 1)
        return (
          <g key={end}>
            <Line d={`M${x0},${TOP} L${x0},${BOT}`} ink="faint" width={1} dashed />
            <Line d={path} ink="cool" width={2.2} />
            <Support x={x0} y={BOT} kind={bottom} top={false} />
            <Support x={x0} y={TOP} kind={topKind} top />
            <Arrow x1={topX} y1={TOP - (topKind === 'free' ? 30 : 46)} x2={topX} y2={TOP - (topKind === 'free' ? 4 : 22)} ink="heat" width={1.8} />
            <T x={topX + 8} y={TOP - (topKind === 'free' ? 22 : 36)} anchor="start" size={10} ink="heat">
              P
            </T>
            {span && (
              <g>
                {span.map((xi) =>
                  xi > 0 && xi < 1 ? <circle key={xi} cx={x0 + amp * modeShape(end, xi)} cy={BOT - H * xi} r={3} fill={INK.heat} /> : null,
                )}
                <Arrow x1={x0 - 34} y1={BOT - H * span[0]} x2={x0 - 34} y2={BOT - H * span[1]} ink="muted" width={1} both />
                <T x={x0 - 38} y={BOT - (H * (span[0] + span[1])) / 2 + 4} anchor="end" size={13} ink="muted">
                  L_e
                </T>
              </g>
            )}
            <T x={x0} y={BOT + 42} size={14} bold>
              {NAMES[end]}
            </T>
            <T x={x0} y={BOT + 60} size={13} ink="muted">
              {`L_e = ${K === 1 ? 'L' : `${K}L`}`}
            </T>
            <T x={x0} y={BOT + 78} size={13} ink="muted">
              {`P_cr ${K === 0.7 ? '≈ 2π²EI/L²' : `= ${K === 1 ? 'π²EI/L²' : K === 2 ? 'π²EI/4L²' : '4π²EI/L²'}`}`}
            </T>
          </g>
        )
      })}
    </Sketch>
  )
}

/**
 * Failure stress P/A against slenderness ratio for one material: Euler's hyperbola (dashed where
 * it exceeds the crushing stress and so is meaningless), Rankine–Gordon, and Johnson's parabola
 * up to its tangent point with Euler.
 */
export function ColumnCurve({
  E,
  sigmaC,
  a,
  b,
  sigmaJ,
  maxSlenderness = 200,
  marks = [],
  label,
}: {
  E: number
  sigmaC: number
  a: number
  b?: number
  /** σc used in Johnson's formula, if different (Ryder: 290 MPa for mild steel) */
  sigmaJ?: number
  maxSlenderness?: number
  marks?: Mark[]
  label: string
}) {
  const xs = Array.from({ length: 121 }, (_, i) => 1 + ((maxSlenderness - 1) * i) / 120)
  const eulerAbove: [number, number][] = []
  const eulerBelow: [number, number][] = []
  const cap = sigmaC * 1.6
  for (const s of xs) {
    const v = eulerStress(E, s)
    if (v > cap) continue
    ;(v > sigmaC ? eulerAbove : eulerBelow).push([s, v])
  }
  if (eulerAbove.length && eulerBelow.length) eulerAbove.push(eulerBelow[0])
  const series: Series[] = [
    { pts: [[0, sigmaC], [maxSlenderness, sigmaC]], tone: 'faint', dashed: true, width: 1 },
    { pts: eulerAbove, tone: 'cool', dashed: true, width: 1.6 },
    { pts: eulerBelow, tone: 'cool', width: 2.2 },
    { pts: [[0, sigmaC], ...xs.map((s): [number, number] => [s, sigmaC / (1 + a * s * s)])], tone: 'heat', width: 2.2 },
  ]
  if (b !== undefined) {
    const sj = sigmaJ ?? sigmaC
    const tangent = Math.sqrt(1 / (2 * b))
    series.push({ pts: [[0, sj], ...xs.filter((s) => s <= tangent).map((s): [number, number] => [s, sj * (1 - b * s * s)])], tone: 'ink', width: 2 })
  }
  return (
    <Plot
      series={series}
      marks={marks}
      notes={[
        { x: maxSlenderness * 0.97, y: sigmaC * 1.04, text: `σc = ${sigmaC} MPa`, anchor: 'end', tone: 'muted', size: 10 },
        { x: maxSlenderness * 0.6, y: eulerStress(E, maxSlenderness * 0.6) + sigmaC * 0.1, text: 'Euler', tone: 'cool', size: 10, anchor: 'start' },
        { x: maxSlenderness * 0.6, y: sigmaC / (1 + a * (maxSlenderness * 0.6) ** 2) - sigmaC * 0.09, text: 'Rankine', tone: 'heat', size: 10, anchor: 'start' },
        ...(b !== undefined ? [{ x: 18, y: (sigmaJ ?? sigmaC) * (1 - b * 18 * 18) - sigmaC * 0.12, text: 'Johnson', tone: 'ink' as const, size: 10, anchor: 'start' as const }] : []),
      ]}
      xLabel="L_e/k"
      yLabel="P/A (MPa)"
      xRange={[0, maxSlenderness]}
      yRange={[0, cap]}
      ticks={{ x: [0, 50, 100, 150, 200].filter((t) => t <= maxSlenderness), y: [0, 100, 200, 300, 400, 500].filter((t) => t <= cap) }}
      width={480}
      height={300}
      ariaLabel={label}
    />
  )
}
