import { firstMomentAbove, sectionProps, shearStressAt, type Rect } from '../lib/section'
import { Arrow, INK, Sketch, T } from './kit'

/**
 * A cross-section drawn to scale with its neutral axis, and beside it the bending stress
 * profile σ = −My/I (when M is given) and the shear stress profile τ = VQ/(Ib) (when V is given).
 * Everything is computed from the rectangles by src/lib/section.ts.
 *
 * Units: rectangle sizes in `L` (mm or in). `mFactor` turns M·y/I into the stress unit
 * (kN·m with mm → MPa: 1e6; lb·ft with in → psi: 12). `vFactor` does the same for VQ/(Ib)
 * (kN with mm → MPa: 1e3; lb with in → psi: 1).
 */
export interface SectionDiagramProps {
  rects: Rect[]
  L?: string
  M?: number
  mFactor?: number
  V?: number
  vFactor?: number
  stressUnit?: string
  /** a level (height above the base) to mark, e.g. a glue line or a point asked about */
  mark?: { level: number; name: string }
  label: string
}

const SUP: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }

/** 4 significant figures; large or tiny values as m×10ⁿ with n a multiple of 3 (42.45×10⁶) */
const fmt = (v: number) => {
  const a = Math.abs(v)
  if (a === 0) return '0'
  if (a < 1e5 && a >= 1e-3) return String(Number(v.toPrecision(4)))
  const n = Math.floor(Math.log10(a) / 3) * 3
  const m = Number((v / 10 ** n).toPrecision(4))
  return `${m}×10${String(n).split('').map((c) => SUP[c]).join('')}`
}

export function SectionDiagram({ rects, L = 'mm', M, mFactor = 1e6, V, vFactor = 1e3, stressUnit = 'MPa', mark, label }: SectionDiagramProps) {
  const p = sectionProps(rects)
  const base = Math.min(...rects.map((r) => r.y))
  const maxW = Math.max(...rects.map((r) => Math.abs(r.x ?? 0) * 2 + r.b))
  const top = 34
  const boxH = 180
  const scale = Math.min(150 / maxW, boxH / p.H)
  const cx = 110
  const yOf = (level: number) => top + boxH - (level - base) * scale // section level → svg y
  const naY = yOf(p.ybar)
  const panels = (M !== undefined ? 1 : 0) + (V !== undefined ? 1 : 0)
  const h = 262

  // bending stress profile
  const sigma = (level: number) => (M === undefined ? 0 : (-(M * mFactor) * (level - p.ybar)) / p.I)
  const sTop = sigma(base + p.H)
  const sBot = sigma(base)
  // shear stress profile
  const eps = p.H * 1e-6
  const edges = rects.flatMap((r) => [r.y, r.y + r.h]).filter((e) => e > base + eps && e < base + p.H - eps)
  const levels = [...Array.from({ length: 121 }, (_, i) => base + (p.H * i) / 120), ...edges.flatMap((e) => [e - eps, e + eps])].sort((a, b) => a - b)
  const tau = (lv: number) => (V === undefined ? 0 : shearStressAt(rects, V * vFactor, lv))
  /** τ just below and just above a level: differ where the width changes (flange-web junction) */
  const tauSides = (lv: number) => {
    const lo = tau(lv - eps)
    const hi = tau(lv + eps)
    return Math.abs(lo - hi) > 1e-9 * Math.max(1, Math.abs(lo)) ? `${fmt(Math.min(lo, hi))} / ${fmt(Math.max(lo, hi))}` : fmt(tau(lv))
  }
  const taus = levels.map(tau)
  const tauMax = Math.max(1e-12, ...taus.map(Math.abs))

  const sigmaX = 300
  const tauX = panels === 2 ? 440 : 300
  const amp = 55

  return (
    <Sketch w={560} h={h} label={label}>
      {/* the section */}
      {rects.map((r, i) => (
        <rect
          key={i}
          x={cx + (r.x ?? 0) * scale - (r.b * scale) / 2}
          y={yOf(r.y + r.h)}
          width={r.b * scale}
          height={r.h * scale}
          fill="var(--surface-2, var(--surface))"
          stroke={INK.ink}
          strokeWidth={1.3}
        />
      ))}
      <line x1={20} y1={naY} x2={540} y2={naY} stroke={INK.muted} strokeWidth={1} strokeDasharray="5 4" />
      <T x={540} y={naY + 13} anchor="end" size={11} ink="muted">
        NA
      </T>
      <circle cx={cx} cy={naY} r={2.5} fill={INK.ink} />
      {/* depth and centroid dimensions */}
      <Arrow x1={cx + (maxW * scale) / 2 + 14} y1={yOf(base)} x2={cx + (maxW * scale) / 2 + 14} y2={naY} ink="faint" width={1} both />
      <T x={cx + (maxW * scale) / 2 + 18} y={(yOf(base) + naY) / 2 + 4} anchor="start" size={10} ink="muted">
        {`ȳ = ${fmt(p.ybar)} ${L}`}
      </T>
      <T x={cx} y={top + boxH + 22} size={10} ink="muted">
        {`I = ${fmt(p.I)} ${L}⁴ · c_top = ${fmt(p.cTop)}, c_bot = ${fmt(p.cBot)} ${L}`}
      </T>
      {mark && (
        <g>
          <line x1={cx - (maxW * scale) / 2 - 8} y1={yOf(mark.level)} x2={540} y2={yOf(mark.level)} stroke={INK.heat} strokeWidth={1} strokeDasharray="2 3" />
          <T x={cx - (maxW * scale) / 2 - 10} y={yOf(mark.level) + 4} anchor="end" size={10} ink="heat">
            {mark.name}
          </T>
        </g>
      )}

      {/* bending stress */}
      {M !== undefined && (
        <g>
          <T x={sigmaX} y={18} size={11} ink="muted">
            {`Bending stress σ (${stressUnit})`}
          </T>
          <line x1={sigmaX} y1={yOf(base)} x2={sigmaX} y2={yOf(base + p.H)} stroke={INK.ink} strokeWidth={1} />
          {(() => {
            const m = Math.max(Math.abs(sTop), Math.abs(sBot), 1e-12)
            const xT = sigmaX + (amp * sTop) / m
            const xB = sigmaX + (amp * sBot) / m
            return (
              <g>
                <path
                  d={`M ${sigmaX},${yOf(base + p.H)} L ${xT},${yOf(base + p.H)} L ${xB},${yOf(base)} L ${sigmaX},${yOf(base)} Z`}
                  fill={INK.heat}
                  fillOpacity={0.16}
                  stroke={INK.heat}
                  strokeWidth={1.5}
                />
                <T x={xT + (sTop >= 0 ? 4 : -4)} y={yOf(base + p.H) - 4} anchor={sTop >= 0 ? 'start' : 'end'} size={10} ink="heat">
                  {`${fmt(sTop)} (${sTop < 0 ? 'C' : 'T'})`}
                </T>
                <T x={xB + (sBot >= 0 ? 4 : -4)} y={yOf(base) + 13} anchor={sBot >= 0 ? 'start' : 'end'} size={10} ink="heat">
                  {`${fmt(sBot)} (${sBot < 0 ? 'C' : 'T'})`}
                </T>
                {mark && (
                  <T x={sigmaX + (sigma(mark.level) >= 0 ? -4 : 4)} y={yOf(mark.level) + 12} anchor={sigma(mark.level) >= 0 ? 'end' : 'start'} size={10} ink="heat">
                    {`${fmt(sigma(mark.level))} here`}
                  </T>
                )}
              </g>
            )
          })()}
          <T x={sigmaX} y={top + boxH + 22} size={10} ink="muted">
            {`M = ${fmt(M)}, σ = −My/I`}
          </T>
        </g>
      )}

      {/* shear stress */}
      {V !== undefined && (
        <g>
          <T x={tauX + 20} y={18} size={11} ink="muted">
            {`Shear stress τ (${stressUnit})`}
          </T>
          <line x1={tauX} y1={yOf(base)} x2={tauX} y2={yOf(base + p.H)} stroke={INK.ink} strokeWidth={1} />
          <path
            d={`M ${tauX},${yOf(base)} ${levels.map((lv, i) => `L ${tauX + (amp * taus[i]) / tauMax},${yOf(lv)}`).join(' ')} L ${tauX},${yOf(base + p.H)} Z`}
            fill={INK.cool}
            fillOpacity={0.16}
            stroke={INK.cool}
            strokeWidth={1.5}
          />
          <T x={tauX + (amp * tau(p.ybar)) / tauMax + 4} y={naY - 4} anchor="start" size={10} ink="cool">
            {`${fmt(tau(p.ybar))} max`}
          </T>
          {mark && (
            <T x={tauX + (amp * tau(mark.level)) / tauMax + 4} y={yOf(mark.level) + 12} anchor="start" size={10} ink="cool">
              {tauSides(mark.level)}
            </T>
          )}
          <T x={tauX + 20} y={top + boxH + 22} size={10} ink="muted">
            {`V = ${fmt(V)}, Q_NA = ${fmt(firstMomentAbove(rects, p.ybar))} ${L}³`}
          </T>
        </g>
      )}
    </Sketch>
  )
}
