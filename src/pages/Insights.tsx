import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { UNITS, getTopic } from '../content'
import { paperScore } from '../content/papers'
import {
  FACTOR_META,
  OFFICIAL,
  OFFICIAL_STATS,
  TASK_LABEL,
  UNIT_IDS,
  UNIT_SHORT,
  WEIGHTS,
  compareTopics,
  describeChange,
  normalCdf,
  predictClass,
  timePlan,
  topicFrequencies,
  type Factor,
  type PaperStats,
  type PartProfile,
  type TaskKind,
} from '../content/papers/analysis'
import type { Paper } from '../content/types'
import { useStore } from '../lib/store'
import { ClassCurve, KIND_COLOR, LegendDots, StackedBars, StripPlot, TrendLine, UNIT_COLOR, ValueBar } from '../components/charts'
import { PageHeader, input } from '../components/ui'

type Tab = 'compare' | 'toughness' | 'class' | 'trends'

const TABS: { id: Tab; label: string }[] = [
  { id: 'compare', label: 'Compare' },
  { id: 'toughness', label: 'Toughness' },
  { id: 'class', label: 'Class average' },
  { id: 'trends', label: 'Trends' },
]

const KINDS: TaskKind[] = ['theory', 'derivation', 'numerical', 'mixed']
const latest = OFFICIAL_STATS[OFFICIAL_STATS.length - 1]
const statsById = (id: string): PaperStats => OFFICIAL_STATS.find((s) => s.paper.id === id) ?? latest

export function InsightsPage() {
  const [params, setParams] = useSearchParams()
  const tab = (TABS.some((t) => t.id === params.get('tab')) ? params.get('tab') : 'compare') as Tab

  // The tabs all compare real papers, so with none entered there is nothing to show yet.
  if (OFFICIAL_STATS.length === 0) {
    return (
      <div className="max-w-5xl">
        <PageHeader eyebrow="Papers" title="Paper insights">
          Compare papers, toughness and trends are computed from the official papers in the desk. None are entered yet.
        </PageHeader>
        <Link to="/papers" className="inline-flex items-center gap-1 text-sm text-cool hover:underline">
          Back to papers <ArrowRight size={14} aria-hidden />
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-5xl">
      <PageHeader eyebrow="Papers · Insights" title="Paper insights">
        Two official papers side by side: what each one asked, how the later paper differs from the earlier, which parts were toughest, and what a class average might look like. Everything here is computed from the papers in the desk. The toughness score and the class-average prediction are models, not measurements, and the page says how each number is built.
      </PageHeader>

      <div role="tablist" aria-label="Insights section" className="mb-6 flex flex-wrap gap-1 rounded-lg border border-rule bg-surface p-0.5 sm:inline-flex">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setParams(t.id === 'compare' ? {} : { tab: t.id })}
            className={`flex-1 rounded-md px-4 py-1.5 text-sm sm:flex-none ${tab === t.id ? 'bg-ink font-medium text-paper' : 'text-ink-2 hover:text-ink'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'compare' && <CompareTab />}
      {tab === 'toughness' && <ToughnessTab />}
      {tab === 'class' && <ClassTab />}
      {tab === 'trends' && <TrendsTab />}
    </div>
  )
}

/* ------------------------------------------------------------------------------
 * shared bits
 * ---------------------------------------------------------------------------- */

function Card({ title, children, note }: { title: string; children: React.ReactNode; note?: React.ReactNode }) {
  return (
    <section className="mb-6 rounded-xl border border-rule bg-surface p-5">
      <h2 className="mb-3 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-2">{title}</h2>
      {children}
      {note && <p className="mt-3 text-xs leading-relaxed text-muted">{note}</p>}
    </section>
  )
}

function PaperSelect({ label, value, onChange }: { label: string; value: string; onChange: (id: string) => void }) {
  return (
    <label className="flex items-center gap-2 text-sm text-ink-2">
      {label}
      <select className={`${input} w-auto`} value={value} onChange={(e) => onChange(e.target.value)}>
        {OFFICIAL.map((p) => (
          <option key={p.id} value={p.id}>
            {p.session ?? p.title}
          </option>
        ))}
      </select>
    </label>
  )
}

const unitLegend = UNIT_IDS.map((u) => ({ color: UNIT_COLOR[u], label: UNIT_SHORT[u] }))
const kindLegend = KINDS.map((k) => ({ color: KIND_COLOR[k], label: TASK_LABEL[k] }))

const unitRow = (s: PaperStats) => ({
  label: s.label,
  segments: UNIT_IDS.map((u) => ({ key: u, value: s.unitShare[u], color: UNIT_COLOR[u], title: UNIT_SHORT[u] })),
})
const kindRow = (s: PaperStats) => ({
  label: s.label,
  segments: KINDS.map((k) => ({ key: k, value: s.kindShare[k], color: KIND_COLOR[k], title: TASK_LABEL[k] })),
})

function layoutOf(p: Paper): string {
  const n = p.questions.length
  const parts = p.questions.map((q) => q.parts.length)
  const same = parts.every((x) => x === parts[0])
  const pick = p.format?.partsPerQuestion
  const attempt = p.format?.attempt ?? n
  const bits = [`${n} questions`, same ? `${parts[0]} parts each` : `${Math.min(...parts)} to ${Math.max(...parts)} parts each`]
  if (pick) bits.push(`answer any ${pick} parts of each`)
  if (attempt < n) bits.push(`answer any ${attempt} of ${n}`)
  if (p.questions.some((q) => q.orPart)) bits.push('one either/or')
  if (!pick && attempt === n && !p.questions.some((q) => q.orPart)) bits.push('all compulsory')
  return bits.join(', ')
}

const partName = (p: PartProfile) => `Q${p.question}${p.part.label === 'or' ? ' (or)' : `(${p.part.label})`}`

/* ------------------------------------------------------------------------------
 * Compare
 * ---------------------------------------------------------------------------- */

function CompareTab() {
  const [aId, setA] = useState(OFFICIAL_STATS[OFFICIAL_STATS.length - 2].paper.id)
  const [bId, setB] = useState(latest.paper.id)
  const a = statsById(aId)
  const b = statsById(bId)
  const changes = useMemo(() => describeChange(a, b), [a, b])
  const topics = useMemo(() => compareTopics(a.paper, b.paper), [a, b])

  const rows: [string, string, string][] = [
    ['Layout', layoutOf(a.paper), layoutOf(b.paper)],
    ['Marks that count', `${a.maxMarks} (of ${a.printedMarks} printed)`, `${b.maxMarks} (of ${b.printedMarks} printed)`],
    ['Bloom levels', a.printedLevels ? 'printed on the paper' : 'inferred from the wording', b.printedLevels ? 'printed on the paper' : 'inferred from the wording'],
    ['Average toughness, parts you would choose', a.toughnessChosen.toFixed(1), b.toughnessChosen.toFixed(1)],
    ['Average toughness, every printed part', a.toughnessAll.toFixed(1), b.toughnessAll.toFixed(1)],
    ['Hardest part', `${partName(a.hardest)} · ${a.hardest.toughness}`, `${partName(b.hardest)} · ${b.hardest.toughness}`],
    ['Easiest part', `${partName(a.easiest)} · ${a.easiest.toughness}`, `${partName(b.easiest)} · ${b.easiest.toughness}`],
  ]

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-4">
        <PaperSelect label="Paper A" value={aId} onChange={setA} />
        <span className="text-muted" aria-hidden>
          →
        </span>
        <PaperSelect label="Paper B" value={bId} onChange={setB} />
      </div>

      {aId === bId ? (
        <p className="mb-6 rounded-lg border border-rule bg-sunken px-4 py-3 text-sm text-ink-2">Pick two different papers to compare.</p>
      ) : (
        <Card title={`What changed from ${a.label} to ${b.label}`}>
          {changes.length === 0 ? (
            <p className="text-sm text-ink-2">No shift of 10 points or more in unit mix or question type, and the toughness is within 2 points. The two papers are very alike.</p>
          ) : (
            <ul className="space-y-2 text-[14px] leading-relaxed text-ink">
              {changes.map((c, i) => (
                <li key={i} className="flex gap-2">
                  <ArrowRight size={14} className="mt-1 shrink-0 text-cool" aria-hidden />
                  {c}
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}

      <Card title="Side by side">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-rule text-left text-[12px] text-muted">
                <th className="py-2 pr-3 font-medium" />
                <th className="py-2 pr-3 font-medium">{a.label}</th>
                <th className="py-2 font-medium">{b.label}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {rows.map(([k, x, y]) => (
                <tr key={k}>
                  <td className="py-2 pr-3 text-ink-2">{k}</td>
                  <td className="num py-2 pr-3 text-ink">{x}</td>
                  <td className="num py-2 text-ink">{y}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title="Marks by unit (% of the marks that count)" note="A part that names two topics splits its marks between them. Units come from the topics each part is linked to.">
        <LegendDots items={unitLegend} />
        <StackedBars rows={[unitRow(a), unitRow(b)]} />
      </Card>

      <Card title="Marks by question type (% of the marks that count)" note="Type comes from the wording: 'derive', 'prove', 'obtain' or 'develop' is a derivation; any number in the question makes it numerical; both is mixed.">
        <LegendDots items={kindLegend} />
        <StackedBars rows={[kindRow(a), kindRow(b)]} />
      </Card>

      {aId !== bId && (
        <Card title="Topic overlap" note="Overlap is by topic, the unit of the study material. It is not the same as asking the same question.">
          <p className="mb-4 text-sm text-ink-2">
            <span className="num text-[22px] font-semibold text-ink">{Math.round(topics.jaccard * 100)}%</span> of the topics in either paper appear in both.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            <TopicChips title="In both" ids={topics.shared} tone="ok" />
            <TopicChips title={`Only in ${a.label}`} ids={topics.onlyA} tone="muted" />
            <TopicChips title={`Only in ${b.label}`} ids={topics.onlyB} tone="heat" />
          </div>
        </Card>
      )}
    </div>
  )
}

function TopicChips({ title, ids, tone }: { title: string; ids: string[]; tone: 'ok' | 'muted' | 'heat' }) {
  const colour = tone === 'ok' ? 'text-ok' : tone === 'heat' ? 'text-heat' : 'text-muted'
  return (
    <div>
      <h3 className={`mb-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] ${colour}`}>
        {title} <span className="num font-normal">({ids.length})</span>
      </h3>
      {ids.length === 0 ? (
        <p className="text-xs text-muted">None</p>
      ) : (
        <ul className="space-y-1">
          {ids.map((id) => (
            <li key={id}>
              <Link to={`/topic/${id}`} className="text-[13px] text-ink-2 underline-offset-2 hover:text-cool hover:underline">
                {getTopic(id)?.title ?? id}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------------------
 * Toughness
 * ---------------------------------------------------------------------------- */

function ToughnessTab() {
  const [paperId, setPaperId] = useState(latest.paper.id)
  const s = statsById(paperId)
  const ranked = [...OFFICIAL_STATS].sort((x, y) => y.toughnessChosen - x.toughnessChosen)
  const plan = useMemo(() => timePlan(s.chosen), [s])
  const planMax = Math.max(...plan.map((p) => p.minutes))

  return (
    <div>
      <Card
        title="Which paper is toughest"
        note="Average toughness (0 to 100), weighted by marks, over the parts a candidate would choose: the easiest option wherever a paper lets you pick. Papers with a lot of choice score lower here than their printed questions suggest."
      >
        <ol className="space-y-3">
          {ranked.map((r, i) => (
            <li key={r.paper.id} className="grid grid-cols-[28px_104px_1fr_auto] items-center gap-3 text-sm">
              <span className="num text-[12px] text-muted">#{i + 1}</span>
              <span className="num text-ink-2">{r.label}</span>
              <ValueBar value={r.toughnessChosen} max={100} color={r.paper.id === latest.paper.id ? 'var(--heat)' : 'var(--cool)'} label={`${r.label}: ${r.toughnessChosen.toFixed(0)} of 100`} />
              <span className="num w-16 text-right font-medium text-ink">{r.toughnessChosen.toFixed(1)}</span>
            </li>
          ))}
        </ol>
      </Card>

      <Card title="Every part of every paper" note="Each dot is one part, placed by its toughness score; bigger dots carry more marks. Read it left to right: further right means harder.">
        <StripPlot
          min={20}
          max={Math.min(100, Math.ceil((Math.max(...OFFICIAL_STATS.flatMap((p) => p.parts.map((x) => x.toughness))) + 4) / 10) * 10)}
          rows={OFFICIAL_STATS.map((p) => ({
            label: p.label,
            mean: p.toughnessAll,
            dots: p.parts.map((x) => ({
              x: x.toughness,
              size: x.marks,
              emphasis: x === p.hardest,
              title: `${p.label} ${partName(x)}: toughness ${x.toughness}, ${x.marks} marks, ${TASK_LABEL[x.kind]}`,
            })),
          }))}
        />
      </Card>

      <div className="mb-3">
        <PaperSelect label="Part by part for" value={paperId} onChange={setPaperId} />
      </div>

      <Card title={`${s.label}: part by part`} note="Open a part to see the four things its score is built from.">
        <ul className="divide-y divide-rule">
          {s.parts.map((p) => (
            <li key={p.part.id}>
              <details className="group py-2.5">
                <summary className="grid cursor-pointer list-none grid-cols-[64px_1fr_auto] items-center gap-3 text-sm">
                  <span className="num font-medium text-ink">{partName(p)}</span>
                  <div className="min-w-0">
                    <div className="mb-1 flex flex-wrap items-center gap-x-2 text-[12px] text-ink-2">
                      <span style={{ color: KIND_COLOR[p.kind] }} className="font-medium">
                        {TASK_LABEL[p.kind]}
                      </span>
                      <span className="num">
                        L{p.level}
                        {p.levelPrinted ? '' : ' (inferred)'}
                      </span>
                      <span className="num">{p.marks} marks</span>
                    </div>
                    <ValueBar value={p.toughness} max={100} color={KIND_COLOR[p.kind]} label={`toughness ${p.toughness}`} />
                  </div>
                  <span className="num w-8 text-right font-medium text-ink">{p.toughness}</span>
                </summary>
                <div className="mt-3 grid gap-x-6 gap-y-2 pl-[76px] sm:grid-cols-2">
                  {(Object.keys(WEIGHTS) as Factor[]).map((f) => (
                    <div key={f} title={FACTOR_META[f].how}>
                      <div className="flex justify-between text-[12px] text-ink-2">
                        <span>
                          {FACTOR_META[f].label} <span className="text-muted">(weight {Math.round(WEIGHTS[f] * 100)}%)</span>
                        </span>
                        <span className="num">{p.factors[f].toFixed(2)}</span>
                      </div>
                      <ValueBar value={p.factors[f]} max={1} color="var(--ink-2)" label={`${FACTOR_META[f].label} ${p.factors[f].toFixed(2)}`} />
                    </div>
                  ))}
                  <p className="text-[12px] leading-relaxed text-muted sm:col-span-2">
                    {p.repeats === 0 ? 'No other official paper examined these topics.' : `Other official papers that examined these topics: ${p.repeats}.`} {p.equations} display equations in the model answer, {p.steps} marking steps.
                  </p>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </Card>

      <Card title={`A time plan for ${s.label}`} note="The 3 hours minus 15 minutes to read the paper and check, split in proportion to each part's marks, tilted towards the tougher parts (weight = marks × (0.6 + 0.8 × toughness/100)). A starting point, not a rule.">
        <ul className="space-y-1.5">
          {plan.map((x) => (
            <li key={x.profile.part.id} className="grid grid-cols-[64px_1fr_56px] items-center gap-3 text-sm">
              <span className="num text-ink-2">{partName(x.profile)}</span>
              <ValueBar value={x.minutes} max={planMax} color={KIND_COLOR[x.profile.kind]} label={`${Math.round(x.minutes)} minutes`} />
              <span className="num text-right text-ink">{Math.round(x.minutes)} min</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card title="How toughness is calculated">
        <p className="mb-3 text-sm leading-relaxed text-ink-2">
          Each part gets four scores from 0 to 1. The toughness is <span className="num">100 × (0.30 × cognitive + 0.20 × task + 0.25 × work + 0.25 × rarity)</span>.
        </p>
        <dl className="space-y-2 text-sm">
          {(Object.keys(WEIGHTS) as Factor[]).map((f) => (
            <div key={f} className="grid gap-x-3 sm:grid-cols-[170px_1fr]">
              <dt className="font-medium text-ink">
                {FACTOR_META[f].label} <span className="num font-normal text-muted">{Math.round(WEIGHTS[f] * 100)}%</span>
              </dt>
              <dd className="text-ink-2">{FACTOR_META[f].how}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          This is a way to compare parts on the same scale, not a measure of how hard students found them. The weights are judgement, chosen so that a derivation or a multi-step numerical on a rarely asked topic scores high and a short definition on a frequently asked topic scores low. Only the Nov/Dec 2026 paper prints Bloom levels; for the older papers they are inferred from the wording.
        </p>
      </Card>
    </div>
  )
}

/* ------------------------------------------------------------------------------
 * Predicted class average
 * ---------------------------------------------------------------------------- */

function ClassTab() {
  const [paperId, setPaperId] = useState(latest.paper.id)
  const [avgPct, setAvgPct] = useState(55)
  const [sd, setSd] = useState(6)
  const s = statsById(paperId)
  const marks = useStore((st) => st.paperMarks)
  const prediction = useMemo(() => predictClass(s.chosen, avgPct), [s, avgPct])
  const mu = prediction.expectedTotal
  const max = prediction.maxTotal
  const sc = paperScore(s.paper, marks)
  const you = sc.marked > 0 ? Math.round((sc.awarded / sc.marked) * sc.max * 10) / 10 : undefined
  const youPct = you !== undefined ? Math.round(normalCdf((you - mu) / sd) * 100) : undefined
  const bleed = [...prediction.parts].sort((x, y) => y.profile.marks - y.expected - (x.profile.marks - x.expected)).slice(0, 3)
  const cut = (z: number) => Math.min(max, Math.max(0, mu + z * sd))

  return (
    <div>
      <p className="mb-5 max-w-3xl rounded-lg border border-warn/40 bg-warn-soft px-4 py-3 text-[13.5px] leading-relaxed text-ink">
        <b>This is a model, not class data.</b> No results from your class are in the desk, so nothing here is a measured average. You choose the class average; the model spreads it across the parts so that tougher parts lose more marks, and draws a bell curve around it. When the real average is announced, set the slider to it and everything else recalibrates.
      </p>

      <div className="mb-5 grid gap-4 rounded-xl border border-rule bg-surface p-5 sm:grid-cols-3">
        <PaperSelect label="Paper" value={paperId} onChange={setPaperId} />
        <label className="text-sm text-ink-2">
          Class average: <span className="num font-medium text-ink">{avgPct}%</span> ({((avgPct / 100) * max).toFixed(1)}/{max})
          <input type="range" min={30} max={85} step={1} value={avgPct} onChange={(e) => setAvgPct(Number(e.target.value))} className="mt-1 w-full accent-[var(--cool)]" />
        </label>
        <label className="text-sm text-ink-2">
          Spread (standard deviation): <span className="num font-medium text-ink">{sd} marks</span>
          <input type="range" min={3} max={10} step={0.5} value={sd} onChange={(e) => setSd(Number(e.target.value))} className="mt-1 w-full accent-[var(--cool)]" />
        </label>
      </div>

      <Card title="Predicted distribution of class marks">
        <ClassCurve mu={mu} sd={sd} max={max} you={you} />
        <div className="mt-3 grid gap-3 sm:grid-cols-4">
          <Stat label="Class average" value={`${mu.toFixed(1)} / ${max}`} />
          <Stat label="Top 25% scored about" value={`${cut(0.674).toFixed(0)}+`} />
          <Stat label="Top 10% scored about" value={`${cut(1.282).toFixed(0)}+`} />
          <Stat label="Top 2% scored about" value={`${cut(2.054).toFixed(0)}+`} />
        </div>
        {you !== undefined && youPct !== undefined ? (
          <p className="mt-4 rounded-lg bg-heat-soft px-4 py-3 text-sm text-ink">
            Your self-marked score on this paper is <b className="num">{you}</b> out of {max}
            {sc.marked < sc.max ? ` (scaled up from ${sc.awarded} on the ${sc.marked} marks you have marked so far)` : ''}. On this model that is about <b className="num">{youPct}%</b> of the class below you.
          </p>
        ) : (
          <p className="mt-4 text-sm text-muted">
            Mark yourself on this paper (open a part's model answer and choose your marks on <Link to={`/papers/${s.paper.id}`} className="text-cool underline-offset-2 hover:underline">the paper page</Link>) and your score appears on the curve.
          </p>
        )}
      </Card>

      <Card title="Where the class loses marks" note="Expected marks for the average student on each part, out of its marks. Tougher parts sit lower. The three biggest expected losses are marked.">
        <ul className="space-y-2">
          {prediction.parts.map((x) => {
            const isBleed = bleed.includes(x)
            return (
              <li key={x.profile.part.id} className="grid grid-cols-[64px_1fr_92px] items-center gap-3 text-sm">
                <span className="num text-ink-2">{partName(x.profile)}</span>
                <div className="h-3 overflow-hidden rounded-full bg-sunken" role="img" aria-label={`${x.expected.toFixed(1)} of ${x.profile.marks}`}>
                  <div className="h-full rounded-full" style={{ width: `${x.p * 100}%`, background: isBleed ? 'var(--heat)' : 'var(--cool)' }} />
                </div>
                <span className="num text-right text-ink">
                  {x.expected.toFixed(1)}/{x.profile.marks}
                  {isBleed && <span className="ml-1 text-heat">●</span>}
                </span>
              </li>
            )
          })}
        </ul>
      </Card>

      <Card title="How this is built">
        <ol className="list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-ink-2">
          <li>The parts a candidate would choose are taken (the easiest option wherever there is a choice). That gives {max} marks.</li>
          <li>Each part's expected share of its marks is proportional to 1 − 0.6 × toughness/100, kept between 10% and 95%.</li>
          <li>The shares are scaled so that the total matches the class average you set. The curve is a normal distribution around it with the spread you set.</li>
        </ol>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          Real marks are rarely a perfect bell: they bunch up, and a strict or lenient marker shifts the whole class. Treat percentiles as a rough guide. The 55% starting point is a placeholder, not a finding.
        </p>
      </Card>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-rule bg-paper px-3 py-2">
      <div className="text-[11px] uppercase tracking-[0.08em] text-muted">{label}</div>
      <div className="num mt-0.5 text-[17px] font-semibold text-ink">{value}</div>
    </div>
  )
}

/* ------------------------------------------------------------------------------
 * Trends
 * ---------------------------------------------------------------------------- */

function TrendsTab() {
  const freq = useMemo(() => topicFrequencies(), [])
  const asked = freq.filter((t) => t.papers > 0).sort((a, b) => b.papers - a.papers || b.totalMarks - a.totalMarks)
  const never = freq.filter((t) => t.papers === 0)
  const maxCell = Math.max(...asked.flatMap((t) => Object.values(t.marksByPaper)))

  return (
    <div>
      <Card title="Toughness over the papers" note="Solid: the parts a candidate would choose. Dashed: every printed part. They differ where a paper gives a choice.">
        <TrendLine
          min={35}
          max={55}
          series={[
            { name: 'chosen', color: 'var(--cool)', points: OFFICIAL_STATS.map((s) => ({ label: s.label, value: s.toughnessChosen })) },
            { name: 'all', color: 'var(--muted)', dashed: true, points: OFFICIAL_STATS.map((s) => ({ label: s.label, value: s.toughnessAll })) },
          ]}
        />
      </Card>

      <Card title="Marks by unit, paper by paper (%)">
        <LegendDots items={unitLegend} />
        <StackedBars rows={OFFICIAL_STATS.map(unitRow)} />
      </Card>

      <Card title="Marks by question type, paper by paper (%)">
        <LegendDots items={kindLegend} />
        <StackedBars rows={OFFICIAL_STATS.map(kindRow)} />
      </Card>

      <Card
        title="Topic heat map"
        note="Marks each topic carried in each paper (a part naming several topics splits its marks). A topic asked in every paper is a safe bet to know cold; the model cannot say it will be asked again."
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="text-left text-[12px] text-muted">
                <th className="py-1.5 pr-3 font-medium">Topic</th>
                {OFFICIAL_STATS.map((s) => (
                  <th key={s.paper.id} className="num px-1 py-1.5 text-center font-medium">
                    {s.label}
                  </th>
                ))}
                <th className="num px-2 py-1.5 text-right font-medium">Papers</th>
              </tr>
            </thead>
            <tbody>
              {asked.map((t) => (
                <tr key={t.topicId} className="border-t border-rule">
                  <td className="py-1.5 pr-3">
                    <Link to={`/topic/${t.topicId}`} className="text-ink-2 underline-offset-2 hover:text-cool hover:underline">
                      <span className="mr-1.5 inline-block h-2 w-2 rounded-sm align-middle" style={{ background: UNIT_COLOR[t.unitId] }} aria-hidden />
                      {t.title}
                    </Link>
                  </td>
                  {OFFICIAL_STATS.map((s) => {
                    const m = t.marksByPaper[s.paper.id]
                    return (
                      <td key={s.paper.id} className="px-1 py-1 text-center">
                        {m ? (
                          <span className="num inline-flex h-7 w-full items-center justify-center rounded text-[12px] font-medium text-ink" style={{ background: `color-mix(in srgb, var(--cool) ${Math.round(18 + (m / maxCell) * 62)}%, transparent)` }}>
                            {Number.isInteger(m) ? m : m.toFixed(1)}
                          </span>
                        ) : (
                          <span className="text-muted" aria-label="not asked">
                            ·
                          </span>
                        )}
                      </td>
                    )
                  })}
                  <td className="num px-2 text-right text-ink">{t.papers}/{OFFICIAL_STATS.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {never.length > 0 && (
        <Card title="Never asked in these two papers" note="Syllabus topics that no official paper here has examined. That makes them less likely, not impossible, so a skim is worth it after the frequent topics.">
          <ul className="flex flex-wrap gap-2">
            {never.map((t) => (
              <li key={t.topicId}>
                <Link to={`/topic/${t.topicId}`} className="rounded-full border border-rule bg-paper px-3 py-1 text-[13px] text-ink-2 hover:border-rule-strong hover:text-ink">
                  <span className="num mr-1.5 text-[11px] text-muted">{UNITS.find((u) => u.id === t.unitId)?.number ? `U${UNITS.find((u) => u.id === t.unitId)?.number}` : ''}</span>
                  {t.title}
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  )
}
