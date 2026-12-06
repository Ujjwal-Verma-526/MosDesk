import { Arrow, INK, Line, Sketch, T, Wall, sample } from './kit'

/**
 * Spring sketches drawn for this desk (the books' figures are not reproduced). Geometry is
 * schematic; the numbers in the labels come from the worked solution that uses the sketch.
 */

/** Close-coiled helical spring under axial load W, with the wire's torque T = WR shown on a cut. */
export function HelicalSpring({ W = 'W', D = 'D', d = 'd', label }: { W?: string; D?: string; d?: string; label: string }) {
  const cx = 160
  const R = 52 // mean radius in svg units
  const top = 62
  const pitch = 22
  const n = 7
  const bottom = top + pitch * n
  // front half of each coil solid (rising left → right), back half dashed
  const front = Array.from({ length: n }, (_, i) =>
    sample((t) => [cx - R * Math.cos(Math.PI * t), top + pitch * i + (pitch / 2) * t + 9 * Math.sin(Math.PI * t)], 0, 1, 24),
  )
  const back = Array.from({ length: n }, (_, i) =>
    sample((t) => [cx + R * Math.cos(Math.PI * t), top + pitch * i + pitch / 2 + (pitch / 2) * t - 9 * Math.sin(Math.PI * t)], 0, 1, 24),
  )
  return (
    <Sketch w={560} h={300} label={label}>
      <rect x={cx - R - 16} y={top - 14} width={2 * R + 32} height={8} fill="var(--fill)" stroke={INK.ink} strokeWidth={1.2} />
      <rect x={cx - R - 16} y={bottom + 6} width={2 * R + 32} height={8} fill="var(--fill)" stroke={INK.ink} strokeWidth={1.2} />
      {back.map((d, i) => (
        <Line key={`b${i}`} d={d} ink="muted" width={2} dashed />
      ))}
      {front.map((d, i) => (
        <Line key={`f${i}`} d={d} ink="cool" width={3.2} />
      ))}
      <Arrow x1={cx} y1={top - 52} x2={cx} y2={top - 16} ink="heat" width={2} />
      <T x={cx + 8} y={top - 36} anchor="start" size={11} ink="heat">
        {W}
      </T>
      <Arrow x1={cx} y1={bottom + 52} x2={cx} y2={bottom + 16} ink="heat" width={2} />
      <T x={cx + 8} y={bottom + 44} anchor="start" size={11} ink="heat">
        {W}
      </T>
      <Arrow x1={cx - R} y1={bottom + 30} x2={cx + R} y2={bottom + 30} ink="faint" width={1} both />
      <T x={cx - R - 6} y={bottom + 34} anchor="end" size={10} ink="muted">
        {`${D} (mean)`}
      </T>
      <Line d={`M${cx},${top - 6} L${cx},${bottom + 6}`} ink="faint" width={1} dashed />

      {/* free body: cut through the wire, the axial load W balanced by the torque T = WR on the wire section */}
      <T x={420} y={44} size={11} bold>
        cut through the wire
      </T>
      <Line d={`M340,150 L420,150`} ink="faint" width={1} dashed />
      <circle cx={420} cy={150} r={16} fill="var(--fill)" stroke={INK.ink} strokeWidth={1.5} />
      <T x={420} y={154} size={10}>
        {d}
      </T>
      <path d={`M${420 - 26},${150 - 14} A30,30 0 1 1 ${420 - 22},${150 + 20}`} fill="none" stroke={INK.heat} strokeWidth={1.8} markerEnd={`url(#fd-arrow-heat)`} />
      <T x={466} y={122} anchor="start" size={11} ink="heat">
        T = WR
      </T>
      <Arrow x1={340} y1={110} x2={340} y2={146} ink="heat" width={1.6} />
      <T x={334} y={118} anchor="end" size={10} ink="heat">
        {W}
      </T>
      <Arrow x1={340} y1={162} x2={418} y2={162} ink="faint" width={1} both />
      <T x={379} y={178} size={10} ink="muted">
        R = D/2
      </T>
      <T x={420} y={210} size={10} ink="muted">
        {'τ = 16T/πd³ = 8WD/πd³'}
      </T>
      <T x={420} y={228} size={10} ink="muted">
        {'δ = 8WD³n/Gd⁴'}
      </T>
    </Sketch>
  )
}

/** Semi-elliptic leaf spring: n leaves of width b, thickness t, span l, load W at the centre. */
export function LeafSpring({ label, l = 'l', W = 'W' }: { label: string; l?: string; W?: string }) {
  const cx = 280
  const half = 210
  const n = 6
  const t = 7
  const sag = 34
  // leaf i spans ±half·(1 − i/n) and follows the top leaf's arc, offset downward by i·t
  const y = (x: number) => 110 + sag * (1 - (x / half) ** 2)
  const leaves = Array.from({ length: n }, (_, i) => {
    const L = half * (1 - i / (n + 0.5))
    const upper = sample((s) => [cx + s, y(s) + i * t], -L, L, 40)
    const lower = sample((s) => [cx - s, y(-s) + (i + 1) * t], -L, L, 40).replace('M', 'L')
    return `${upper} ${lower} Z`
  })
  return (
    <Sketch w={560} h={290} label={label}>
      {leaves.map((d, i) => (
        <path key={i} d={d} fill={i === 0 ? 'var(--fill)' : 'var(--fill)'} stroke={i === 0 ? INK.cool : INK.ink} strokeWidth={i === 0 ? 2 : 1.2} />
      ))}
      <circle cx={cx - half} cy={y(-half) - 2} r={7} fill="none" stroke={INK.cool} strokeWidth={2} />
      <circle cx={cx + half} cy={y(half) - 2} r={7} fill="none" stroke={INK.cool} strokeWidth={2} />
      <rect x={cx - 16} y={y(0) - 4} width={32} height={n * t + 10} fill="none" stroke={INK.muted} strokeWidth={1.2} />
      <Arrow x1={cx} y1={y(0) + n * t + 62} x2={cx} y2={y(0) + n * t + 10} ink="heat" width={2} />
      <T x={cx + 8} y={y(0) + n * t + 48} anchor="start" size={11} ink="heat">
        {W}
      </T>
      <Arrow x1={cx - half} y1={y(-half) - 50} x2={cx - half} y2={y(-half) - 12} ink="heat" width={1.8} />
      <Arrow x1={cx + half} y1={y(half) - 50} x2={cx + half} y2={y(half) - 12} ink="heat" width={1.8} />
      <T x={cx - half} y={y(-half) - 56} size={11} ink="heat">
        W/2
      </T>
      <T x={cx + half} y={y(half) - 56} size={11} ink="heat">
        W/2
      </T>
      <Arrow x1={cx - half} y1={262} x2={cx + half} y2={262} ink="faint" width={1} both />
      <T x={cx} y={256} size={10} ink="muted">
        {`span ${l}`}
      </T>
      <T x={cx + half - 10} y={226} anchor="end" size={10} ink="muted">
        {'n leaves, b × t'}
      </T>
      <T x={cx - half + 10} y={226} anchor="start" size={10} ink="muted">
        {'σ = 3Wl/2nbt², δ = 3Wl³/8Enbt³'}
      </T>
    </Sketch>
  )
}

/** Flat spiral spring: strip of length l wound on a spindle by torque T, outer end pinned at O. */
export function SpiralSpring({ label }: { label: string }) {
  const cx = 200
  const cy = 145
  const turns = 4.5
  const r0 = 14
  const r1 = 104
  const path = sample(
    (s) => {
      const th = 2 * Math.PI * turns * s
      const r = r0 + (r1 - r0) * s
      return [cx + r * Math.cos(th), cy - r * Math.sin(th)]
    },
    0,
    1,
    360,
  )
  const ox = cx + r1
  const oy = cy
  return (
    <Sketch w={560} h={290} label={label}>
      <Line d={path} ink="cool" width={2.4} />
      <circle cx={cx} cy={cy} r={r0 - 3} fill="var(--fill)" stroke={INK.ink} strokeWidth={1.4} />
      <path d={`M${cx - 30},${cy - 16} A34,34 0 0 1 ${cx + 22},${cy - 26}`} fill="none" stroke={INK.heat} strokeWidth={1.8} markerEnd={`url(#fd-arrow-heat)`} />
      <T x={cx - 34} y={cy - 26} anchor="end" size={11} ink="heat">
        T
      </T>
      <circle cx={ox} cy={oy} r={4} fill={INK.ink} />
      <Wall x={ox + 4} y={oy - 14} w={10} h={28} />
      <T x={ox + 20} y={oy + 4} anchor="start" size={11}>
        O (pinned)
      </T>
      <Arrow x1={cx} y1={cy + r1 + 18} x2={cx + r1} y2={cy + r1 + 18} ink="faint" width={1} both />
      <T x={cx + r1 / 2} y={cy + r1 + 14} size={10} ink="muted">
        R
      </T>
      <T x={430} y={70} size={11} bold>
        strip b × t, length l
      </T>
      <T x={430} y={96} size={10} ink="muted">
        {'θ = 1.25 Tl/EI'}
      </T>
      <T x={430} y={114} size={10} ink="muted">
        {'σ_max = 12T/bt²'}
      </T>
      <T x={430} y={132} size={10} ink="muted">
        {'U = ½Tθ'}
      </T>
      <T x={430} y={160} size={10} ink="muted">
        {'outer-end moment = 2T'}
      </T>
    </Sketch>
  )
}

/** Two springs in series (same load) and in parallel (same deflection). */
export function SpringSystems({ label, k1 = 'k₁', k2 = 'k₂' }: { label: string; k1?: string; k2?: string }) {
  const coil = (x: number, y0: number, y1: number) => {
    const n = 8
    const pts = [`M${x},${y0}`, `L${x},${y0 + 8}`]
    for (let i = 0; i < n; i++) pts.push(`L${x + (i % 2 ? -10 : 10)},${y0 + 8 + ((y1 - y0 - 16) * (i + 0.5)) / n}`)
    pts.push(`L${x},${y1 - 8}`, `L${x},${y1}`)
    return pts.join(' ')
  }
  return (
    <Sketch w={560} h={290} label={label}>
      <Wall x={80} y={20} w={80} h={10} />
      <Line d={coil(120, 30, 110)} ink="cool" width={2} />
      <rect x={104} y={110} width={32} height={8} fill="var(--fill)" stroke={INK.ink} strokeWidth={1.2} />
      <Line d={coil(120, 118, 198)} ink="heat" width={2} />
      <Arrow x1={120} y1={200} x2={120} y2={240} ink="ink" width={1.8} />
      <T x={128} y={232} anchor="start" size={11}>
        W
      </T>
      <T x={140} y={74} anchor="start" size={11} ink="cool">
        {k1}
      </T>
      <T x={140} y={162} anchor="start" size={11} ink="heat">
        {k2}
      </T>
      <T x={120} y={270} size={11} bold>
        series: same W, δ = δ₁ + δ₂
      </T>
      <T x={120} y={286} size={10} ink="muted">
        1/k = 1/k₁ + 1/k₂
      </T>
      <Wall x={360} y={20} w={140} h={10} />
      <Line d={coil(390, 30, 170)} ink="cool" width={2} />
      <Line d={coil(470, 30, 170)} ink="heat" width={2} />
      <rect x={370} y={170} width={120} height={9} fill="var(--fill)" stroke={INK.ink} strokeWidth={1.2} />
      <Arrow x1={430} y1={180} x2={430} y2={222} ink="ink" width={1.8} />
      <T x={438} y={214} anchor="start" size={11}>
        W
      </T>
      <T x={378} y={100} anchor="end" size={11} ink="cool">
        {k1}
      </T>
      <T x={482} y={100} anchor="start" size={11} ink="heat">
        {k2}
      </T>
      <T x={430} y={270} size={11} bold>
        parallel: same δ, W = W₁ + W₂
      </T>
      <T x={430} y={286} size={10} ink="muted">
        k = k₁ + k₂
      </T>
    </Sketch>
  )
}
