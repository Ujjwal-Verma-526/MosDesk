import { Arrow, INK, Sketch, T } from './kit'

/**
 * Hand-built (qualitative) sketches. Numbers shown on them are computed in the text that uses
 * them; the drawing itself is schematic.
 */

/** Rectangular bar in torsion: shear stress along each edge, zero at the corners, largest at the middle of the long sides. */
export function RectTorsion({ a = 60, b = 30, tauMax, unit = 'MPa', label }: { a?: number; b?: number; tauMax?: number; unit?: string; label: string }) {
  const W = 220
  const H = (W * b) / a
  const x0 = 170
  const y0 = 130 - H / 2
  // arrows along an edge; length ∝ (1 − (2s − 1)²): 0 at the corners, max at mid-edge
  const edge = (xa: number, ya: number, xb: number, yb: number, n: number, scale: number, key: string) =>
    Array.from({ length: n }, (_, i) => {
      const s = (i + 0.5) / n
      const k = 1 - (2 * s - 1) ** 2
      const len = scale * k
      const x = xa + (xb - xa) * s
      const y = ya + (yb - ya) * s
      const ux = (xb - xa) / Math.hypot(xb - xa, yb - ya)
      const uy = (yb - ya) / Math.hypot(xb - xa, yb - ya)
      if (len < 3) return null
      return <Arrow key={`${key}${i}`} x1={x - (ux * len) / 2} y1={y - (uy * len) / 2} x2={x + (ux * len) / 2} y2={y + (uy * len) / 2} ink="heat" width={1.3} />
    })
  return (
    <Sketch w={560} h={260} label={label}>
      <rect x={x0} y={y0} width={W} height={H} fill="var(--fill)" stroke={INK.ink} strokeWidth={1.5} />
      {/* circulation: top edge to the right, right edge down, bottom to the left, left edge up */}
      {edge(x0, y0 - 8, x0 + W, y0 - 8, 9, 34, 't')}
      {edge(x0 + W + 8, y0, x0 + W + 8, y0 + H, 5, 22, 'r')}
      {edge(x0 + W, y0 + H + 8, x0, y0 + H + 8, 9, 34, 'b')}
      {edge(x0 - 8, y0 + H, x0 - 8, y0, 5, 22, 'l')}
      <circle cx={x0 + W / 2} cy={y0 - 8} r={3} fill={INK.heat} />
      <T x={x0 + W / 2} y={y0 - 20} size={11} ink="heat">
        {tauMax !== undefined ? `τ_max = ${tauMax} ${unit}` : 'τ_max'}
      </T>
      <T x={x0 - 14} y={y0 - 12} anchor="end" size={10} ink="muted">
        τ = 0 at corners
      </T>
      <Arrow x1={x0} y1={y0 + H + 34} x2={x0 + W} y2={y0 + H + 34} ink="faint" width={1} both />
      <T x={x0 + W / 2} y={y0 + H + 30} size={10} ink="muted">
        {`a = ${a} mm`}
      </T>
      <Arrow x1={x0 + W + 34} y1={y0} x2={x0 + W + 34} y2={y0 + H} ink="faint" width={1} both />
      <T x={x0 + W + 40} y={y0 + H / 2 + 4} anchor="start" size={10} ink="muted">
        {`b = ${b} mm`}
      </T>
      <T x={280} y={250} size={10} ink="muted">
        τ_max = T/(C₁ab²) at the middle of the long sides; the section warps
      </T>
    </Sketch>
  )
}
