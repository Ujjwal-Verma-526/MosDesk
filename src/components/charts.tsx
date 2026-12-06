import type { ReactNode } from 'react'
import type { UnitId } from '../content/types'
import type { TaskKind } from '../content/papers/analysis'
import { normalPdf } from '../content/papers/analysis'

/**
 * Small, dependency-free charts for the Insights page. Bars are plain HTML (they wrap and scale
 * with the layout and stay readable to a screen reader); only the curve and the strip plot need SVG.
 * Colours come from the theme tokens, so both themes work. Meaning is never carried by colour
 * alone: every segment is labelled with its value and every row is named.
 */

export const UNIT_COLOR: Record<UnitId, string> = {
  u1: 'var(--ok)',
  u2: 'var(--cool)',
  u3: 'var(--heat)',
  u4: 'var(--warn)',
  u5: 'var(--chart-5)',
  u6: 'var(--chart-6)',
}

export const KIND_COLOR: Record<TaskKind, string> = {
  theory: 'var(--cool)',
  derivation: 'var(--chart-5)',
  numerical: 'var(--heat)',
  mixed: 'var(--warn)',
}

export interface Segment {
  key: string
  value: number
  color: string
  /** shown on hover and read out by screen readers */
  title: string
}

export interface BarRow {
  label: ReactNode
  segments: Segment[]
}

export function LegendDots({ items }: { items: { color: string; label: string }[] }) {
  return (
    <ul className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-ink-2">
      {items.map((i) => (
        <li key={i.label} className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: i.color }} aria-hidden />
          {i.label}
        </li>
      ))}
    </ul>
  )
}

/** Horizontal 100 % stacked bars, one row per paper. A segment shows its value when it is wide enough. */
export function StackedBars({ rows, labelWidth = 112 }: { rows: BarRow[]; labelWidth?: number }) {
  return (
    <div className="space-y-2.5">
      {rows.map((row, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="num shrink-0 text-[12px] text-ink-2" style={{ width: labelWidth }}>
            {row.label}
          </div>
          <div className="flex h-8 min-w-0 flex-1 overflow-hidden rounded-md border border-rule bg-sunken" role="img" aria-label={row.segments.filter((s) => s.value > 0.5).map((s) => `${s.title} ${Math.round(s.value)} percent`).join(', ')}>
            {row.segments
              .filter((s) => s.value > 0.05)
              .map((s) => (
                <div
                  key={s.key}
                  title={`${s.title}: ${s.value.toFixed(0)}%`}
                  className="num flex items-center justify-center overflow-hidden text-[11px] font-medium"
                  style={{ width: `${s.value}%`, background: s.color, color: 'var(--paper)' }}
                >
                  {s.value >= 7 ? `${Math.round(s.value)}` : ''}
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/** A single value as a bar against a fixed scale, with its number at the end. */
export function ValueBar({ value, max, color = 'var(--cool)', label }: { value: number; max: number; color?: string; label?: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-sunken" role="img" aria-label={label}>
        <div className="h-full rounded-full" style={{ width: `${Math.max(0, Math.min(100, (100 * value) / max))}%`, background: color }} />
      </div>
    </div>
  )
}

export interface Dot {
  x: number
  size: number
  title: string
  emphasis?: boolean
}

/**
 * One row per paper, one dot per part positioned by its toughness; dot area follows marks.
 * The crossbar marks each row's average.
 */
export function StripPlot({ rows, min = 20, max = 80 }: { rows: { label: string; dots: Dot[]; mean: number }[]; min?: number; max?: number }) {
  const W = 640
  const left = 104
  const right = 16
  const rowH = 46
  const top = 8
  const H = top + rows.length * rowH + 44
  const x = (v: number) => left + ((v - min) / (max - min)) * (W - left - right)
  const ticks = [] as number[]
  for (let t = Math.ceil(min / 10) * 10; t <= max; t += 10) ticks.push(t)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Toughness of every part, one row per paper">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x(t)} x2={x(t)} y1={top} y2={top + rows.length * rowH} stroke="var(--rule)" />
          <text x={x(t)} y={top + rows.length * rowH + 16} textAnchor="middle" fontSize="11" fill="var(--muted)" className="num">
            {t}
          </text>
        </g>
      ))}
      {rows.map((r, i) => {
        const cy = top + i * rowH + rowH / 2
        return (
          <g key={r.label}>
            <text x={left - 10} y={cy + 4} textAnchor="end" fontSize="12" fill="var(--ink-2)" className="num">
              {r.label}
            </text>
            <line x1={left} x2={W - right} y1={cy} y2={cy} stroke="var(--rule)" strokeDasharray="2 4" />
            <line x1={x(r.mean)} x2={x(r.mean)} y1={cy - 15} y2={cy + 15} stroke="var(--ink)" strokeWidth="2" />
            {r.dots.map((d, j) => (
              <circle
                key={j}
                cx={x(d.x)}
                cy={cy + ((j % 3) - 1) * 4}
                r={3 + d.size * 0.9}
                fill={d.emphasis ? 'var(--heat)' : 'var(--cool)'}
                fillOpacity={0.55}
                stroke={d.emphasis ? 'var(--heat)' : 'var(--cool)'}
              >
                <title>{d.title}</title>
              </circle>
            ))}
          </g>
        )
      })}
      <text x={(left + W - right) / 2} y={H - 4} textAnchor="middle" fontSize="11" fill="var(--muted)">
        toughness (0 to 100) · dot size = marks · dark bar = average · red = hardest part
      </text>
    </svg>
  )
}

/** The class-marks bell curve, with the expected mean, an optional marker for you, and the area at or above your score. */
export function ClassCurve({ mu, sd, max, you }: { mu: number; sd: number; max: number; you?: number }) {
  const W = 640
  const H = 220
  const left = 14
  const right = 14
  const top = 12
  const bottom = 30
  const x = (v: number) => left + (v / max) * (W - left - right)
  const peak = normalPdf(mu, mu, sd)
  const y = (d: number) => top + (1 - d / (peak * 1.08)) * (H - top - bottom)
  const pts: [number, number][] = []
  for (let v = 0; v <= max; v += max / 160) pts.push([v, normalPdf(v, mu, sd)])
  const line = pts.map(([v, d], i) => `${i ? 'L' : 'M'}${x(v).toFixed(1)},${y(d).toFixed(1)}`).join(' ')
  const base = y(0)
  const area = (from: number) => {
    const part = pts.filter(([v]) => v >= from)
    if (part.length < 2) return ''
    return `M${x(part[0][0]).toFixed(1)},${base} ` + part.map(([v, d]) => `L${x(v).toFixed(1)},${y(d).toFixed(1)}`).join(' ') + ` L${x(part[part.length - 1][0]).toFixed(1)},${base} Z`
  }
  const ticks = Array.from({ length: 9 }, (_, i) => (max / 8) * i)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Predicted distribution of class marks">
      {you !== undefined && <path d={area(you)} fill="var(--heat)" fillOpacity={0.18} />}
      <path d={line} fill="none" stroke="var(--cool)" strokeWidth="2.5" />
      <line x1={left} x2={W - right} y1={base} y2={base} stroke="var(--rule-strong)" />
      {ticks.map((t) => (
        <text key={t} x={x(t)} y={H - 12} textAnchor="middle" fontSize="11" fill="var(--muted)" className="num">
          {Math.round(t)}
        </text>
      ))}
      <line x1={x(mu)} x2={x(mu)} y1={top} y2={base} stroke="var(--ink)" strokeDasharray="4 3" />
      <text x={x(mu) + 6} y={top + 12} fontSize="12" fill="var(--ink)" className="num">
        class average {mu.toFixed(1)}
      </text>
      {you !== undefined && (
        <g>
          <line x1={x(you)} x2={x(you)} y1={top + 26} y2={base} stroke="var(--heat)" strokeWidth="2.5" />
          <text x={x(you) + (you > mu ? 6 : -6)} y={top + 40} textAnchor={you > mu ? 'start' : 'end'} fontSize="12" fill="var(--heat)" fontWeight="600" className="num">
            you {you}
          </text>
        </g>
      )}
    </svg>
  )
}

/** Toughness across papers as a line, with each point labelled. */
export function TrendLine({ series, min = 30, max = 60 }: { series: { name: string; color: string; dashed?: boolean; points: { label: string; value: number }[] }[]; min?: number; max?: number }) {
  const W = 640
  const H = 220
  const left = 40
  const right = 56
  const top = 16
  const bottom = 34
  const n = series[0]?.points.length ?? 0
  const x = (i: number) => left + (n <= 1 ? 0 : (i / (n - 1)) * (W - left - right))
  const y = (v: number) => top + (1 - (v - min) / (max - min)) * (H - top - bottom)
  const ticks = [min, (min + max) / 2, max]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Average toughness by paper">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={left} x2={W - right} y1={y(t)} y2={y(t)} stroke="var(--rule)" />
          <text x={left - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="var(--muted)" className="num">
            {t}
          </text>
        </g>
      ))}
      {series[0]?.points.map((p, i) => (
        <text key={p.label} x={x(i)} y={H - 12} textAnchor="middle" fontSize="11" fill="var(--ink-2)" className="num">
          {p.label}
        </text>
      ))}
      {series.map((s) => (
        <g key={s.name}>
          <polyline fill="none" stroke={s.color} strokeWidth="2.5" strokeDasharray={s.dashed ? '5 4' : undefined} points={s.points.map((p, i) => `${x(i)},${y(p.value)}`).join(' ')} />
          {s.points.map((p, i) => (
            <g key={p.label}>
              <circle cx={x(i)} cy={y(p.value)} r="4" fill={s.color} />
              <text x={x(i)} y={y(p.value) + (s.dashed ? 16 : -9)} textAnchor="middle" fontSize="11" fill={s.color} className="num" fontWeight="600">
                {p.value.toFixed(0)}
              </text>
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}
