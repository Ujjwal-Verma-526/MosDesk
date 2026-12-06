import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarClock, FileText, Flame, ListOrdered, Map as MapIcon, Repeat, Star, Target } from 'lucide-react'
import { FLASHCARDS, QUESTIONS, TOPICS, TOTAL_HOURS, UNITS, getTopic, topicsOfUnit } from '../content'
import { PAPERS, paperScore } from '../content/papers'
import { OFFICIAL, shortLabel, topicFrequencies } from '../content/papers/analysis'
import { isCardDue, isWeak, useStore, type TopicStatus } from '../lib/store'
import { Planner } from '../components/Planner'
import { EXAM_LABEL, EXAM_START } from '../lib/planner'
import { FlowGlyph, LOOP, STATUS_META, StatusGlyph } from '../components/ui'

const EXAM = EXAM_START

function useNow(): number {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])
  return now
}

function Countdown() {
  const now = useNow()
  const ms = Math.max(0, EXAM.getTime() - now)
  const parts = [
    { v: Math.floor(ms / 86_400_000), l: 'days' },
    { v: Math.floor(ms / 3_600_000) % 24, l: 'hours' },
    { v: Math.floor(ms / 60_000) % 60, l: 'min' },
    { v: Math.floor(ms / 1000) % 60, l: 'sec' },
  ]
  return (
    <div role="timer" aria-label="Time until the ME-201 exam" className="flex gap-2">
      {parts.map((p) => (
        <div key={p.l} className="w-[62px] rounded-lg border border-white/10 bg-white/[0.06] px-2 py-2 text-center backdrop-blur">
          <div className="num text-2xl font-semibold tabular-nums text-white">{String(p.v).padStart(2, '0')}</div>
          <div className="text-[10px] uppercase tracking-[0.14em] text-white/50">{p.l}</div>
        </div>
      ))}
    </div>
  )
}

function jumpTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function unitStats(unitId: string, statuses: Record<string, { status: TopicStatus } | undefined>) {
  const ts = topicsOfUnit(unitId)
  const by = (st: TopicStatus) => ts.filter((t) => (statuses[t.id]?.status ?? 'not-started') === st).length
  return { total: ts.length, completed: by('completed'), learning: by('learning'), revision: by('revision') }
}

/** Exam priority: how often each unit and topic appeared in the official papers, and how many marks it carried. */
function PriorityPanel({ statuses }: { statuses: Record<string, { status: TopicStatus } | undefined> }) {
  const freq = topicFrequencies()
  const papers = OFFICIAL
  const unitRows = UNITS.map((u) => {
    const fs = freq.filter((f) => f.unitId === u.id)
    const marks = papers.map((p) => fs.reduce((a, f) => a + (f.marksByPaper[p.id] ?? 0), 0))
    return { u, marks, topicsHit: fs.filter((f) => f.papers > 0).length, topics: fs.length, total: marks.reduce((a, b) => a + b, 0) }
  })
  const grand = Math.max(1, unitRows.reduce((a, r) => a + r.total, 0))
  const maxMark = Math.max(1, ...unitRows.flatMap((r) => r.marks))
  const ranked = freq
    .filter((f) => f.papers > 0)
    .sort((a, b) => b.papers - a.papers || b.totalMarks - a.totalMarks)
  const maxTopic = Math.max(1, ...ranked.map((f) => f.totalMarks))
  const never = freq.filter((f) => f.papers === 0)
  const round1 = (n: number) => Math.round(n * 10) / 10
  const barColors = ['linear-gradient(90deg,#1b8a93,#5cc2c8)', 'linear-gradient(90deg,#e0803a,#f06c8c)']
  return (
    <section id="priority" aria-labelledby="prio-h" className="relative mb-12 scroll-mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1517] p-6 text-white shadow-[0_20px_60px_-24px_rgba(0,0,0,0.7)] sm:p-8">
      <div aria-hidden className="pointer-events-none absolute -left-20 -top-24 h-[360px] w-[360px] rounded-full bg-[#f06c8c]/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 right-0 h-[320px] w-[320px] rounded-full bg-[#e0803a]/15 blur-3xl" />
      <div className="relative">
        <div className="num mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#f08aa3]">
          <Flame size={13} aria-hidden /> Exam priority · from the {papers.length} official papers
        </div>
        <h2 id="prio-h" className="text-[28px] font-semibold leading-tight tracking-[-0.02em] sm:text-[36px]">
          Where the marks actually are.
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-white/60">Marks printed on the parts, before the choice of questions. The hotter the bar, the more marks that unit has carried.</p>

        <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
            <div className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-white/60">
              {papers.map((p, i) => (
                <span key={p.id} className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2 w-4 rounded-full" style={{ background: barColors[i % 2] }} />
                  {shortLabel(p)}
                </span>
              ))}
            </div>
            <ul className="space-y-4">
              {unitRows.map((r) => (
                <li key={r.u.id}>
                  <div className="mb-1.5 flex items-baseline gap-2 text-[13px]">
                    <span className="num rounded bg-white/10 px-1.5 py-0.5 text-[10.5px] text-white/70">U{r.u.number}</span>
                    <span className="min-w-0 flex-1 truncate text-white/90">{r.u.title}</span>
                    <span className="num text-lg font-semibold tabular-nums text-white">{round1(r.total)}</span>
                    <span className="num w-10 text-right text-[11px] text-[#e0a06a]">{Math.round((r.total / grand) * 100)}%</span>
                  </div>
                  {r.marks.map((m, i) => (
                    <div key={i} className="mb-1 flex items-center gap-2">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.07]">
                        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${(m / maxMark) * 100}%`, background: barColors[i % 2], boxShadow: m > 0 ? '0 0 12px rgba(224,128,58,0.45)' : 'none' }} />
                      </div>
                      <span className="num w-8 text-right text-[11px] text-white/55">{m ? round1(m) : 0}</span>
                    </div>
                  ))}
                  <div className="num text-[10.5px] text-white/40">
                    {r.topicsHit} of {r.topics} topics asked
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-[11px] uppercase tracking-[0.14em] text-white/50">
              <span>Topic leaderboard</span>
              <span>{ranked.length} asked</span>
            </div>
            <ol className="max-h-[470px] overflow-y-auto">
              {ranked.map((f, i) => {
                const both = f.papers === papers.length
                return (
                  <li key={f.topicId} className="border-b border-white/[0.06] last:border-0">
                    <Link to={`/topic/${f.topicId}`} className="group flex items-center gap-3 px-5 py-2.5 transition-colors hover:bg-white/[0.06]">
                      <span className={`num w-6 text-right text-lg font-semibold tabular-nums ${i < 3 ? 'text-[#e0803a]' : 'text-white/30'}`}>{i + 1}</span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <StatusGlyph status={statuses[f.topicId]?.status ?? 'not-started'} size={14} />
                          <span className="truncate text-[13.5px] text-white/90 group-hover:text-white">{f.title}</span>
                        </div>
                        <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/[0.07]">
                          <div className="h-full rounded-full" style={{ width: `${(f.totalMarks / maxTopic) * 100}%`, background: both ? barColors[1] : barColors[0] }} />
                        </div>
                      </div>
                      <span className={`num inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${both ? 'bg-[#f06c8c]/20 text-[#f4a0b4]' : 'bg-[#5cc2c8]/15 text-[#7fd0d5]'}`}>
                        {both && <Flame size={10} aria-hidden />}
                        {both ? 'Both' : `${f.papers} of ${papers.length}`}
                      </span>
                      <span className="num w-12 shrink-0 whitespace-nowrap text-right text-[12px] text-white/60">{round1(f.totalMarks)}m</span>
                    </Link>
                  </li>
                )
              })}
            </ol>
            <p className="border-t border-white/10 px-5 py-3 text-xs leading-relaxed text-white/45">
              <span className="text-white/65">Never asked ({never.length}):</span> {never.map((f) => f.title).join(' · ')}. Not asked yet is not the same as safe: the syllabus lists them.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Dashboard() {
  const s = useStore((x) => x)
  const done = TOPICS.filter((t) => s.topics[t.id]?.status === 'completed').length
  const started = TOPICS.filter((t) => (s.topics[t.id]?.status ?? 'not-started') !== 'not-started').length
  const now = Date.now()
  const dueCards = FLASHCARDS.filter((c) => isCardDue(s.cards[c.id], now)).length
  const weak = QUESTIONS.filter((q) => isWeak(s.attempts[q.id])).length
  const attempted = QUESTIONS.filter((q) => (s.attempts[q.id]?.tries ?? 0) > 0).length
  const revisionTopics = TOPICS.filter((t) => s.topics[t.id]?.status === 'revision' || s.topics[t.id]?.difficult)
  const recent = s.recent.map((r) => getTopic(r.topicId)).filter((t): t is NonNullable<typeof t> => !!t).slice(0, 4)
  const nextUp = TOPICS.find((t) => (s.topics[t.id]?.status ?? 'not-started') === 'not-started')
  const highlighted = TOPICS.filter((t) => t.highlighted)
  const highlightedDone = highlighted.filter((t) => s.topics[t.id]?.status === 'completed').length
  const lastQuiz = s.quizzes[0]
  const marked = PAPERS.filter((p) => paperScore(p, s.paperMarks).marked > 0)
  const paperLine =
    marked.length > 0
      ? `${marked.length} of ${PAPERS.length} papers self-marked · open the papers`
      : `${PAPERS.length} end-term papers, answers and marking · sit one`

  return (
    <div>
      <section className="relative mb-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1517] p-6 text-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] sm:p-9">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage: 'linear-gradient(rgba(92,194,200,.55) 1px, transparent 1px), linear-gradient(90deg, rgba(92,194,200,.55) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            maskImage: 'radial-gradient(ellipse at 80% 40%, black, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 80% 40%, black, transparent 70%)',
          }}
        />
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[#e0803a]/20 blur-3xl" />
        <svg aria-hidden viewBox="0 0 24 24" className="gear-spin pointer-events-none absolute -right-16 top-1/2 h-[380px] w-[380px] -translate-y-1/2 opacity-[0.13]">
          <path d={LOOP} fill="none" stroke="#e0803a" strokeWidth={0.5} strokeLinejoin="round" />
          <circle cx={12} cy={12} r={3.2} fill="none" stroke="#e0803a" strokeWidth={0.5} />
        </svg>
        <svg aria-hidden viewBox="0 0 24 24" className="gear-spin-rev pointer-events-none absolute right-[260px] top-[-60px] hidden h-[200px] w-[200px] opacity-[0.1] md:block">
          <path d={LOOP} fill="none" stroke="#5cc2c8" strokeWidth={0.6} strokeLinejoin="round" />
        </svg>

        <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <div className="num mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#e0a06a]">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#e0803a]" />
              ME-201 Mechanics of Solids · {UNITS.length} units · {TOTAL_HOURS} h
            </div>
            <h1 className="max-w-2xl text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[48px]">
              {TOPICS.length > 0 && done === TOPICS.length ? 'Every unit covered.' : started === 0 ? 'Start with Unit 1, simple stresses and strains.' : 'Pick up where you left off.'}
            </h1>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/65">
              Every topic is mapped to your syllabus and to a chapter and page in your books. The Papers section will hold the real past papers with model answers written to the marks.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {(recent[0] ?? nextUp) && (
                <Link
                  to={`/topic/${(recent[0] ?? nextUp)!.id}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#e0803a] px-4 py-2.5 text-sm font-semibold text-[#1a0f06] shadow-[0_8px_24px_-8px_rgba(224,128,58,0.8)] transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  {recent[0] ? 'Continue' : 'Begin'}: {(recent[0] ?? nextUp)!.title} <ArrowRight size={15} aria-hidden />
                </Link>
              )}
              <button type="button" onClick={() => jumpTo('planner')} className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.07] px-4 py-2.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-white/[0.13]">
                <CalendarClock size={15} aria-hidden /> Build yourself a time table
              </button>
              <button type="button" onClick={() => jumpTo('priority')} className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.07] px-4 py-2.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-white/[0.13]">
                <ListOrdered size={15} aria-hidden /> Check Priority of Units
              </button>
              <Link to="/syllabus" className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.07] px-4 py-2.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-white/[0.13]">
                <MapIcon size={15} aria-hidden /> Syllabus map
              </Link>
            </div>
          </div>
          <div className="lg:text-right">
            <div className="num mb-2 text-[11px] uppercase tracking-[0.16em] text-white/50">Exam in · {EXAM_LABEL}</div>
            <Countdown />
          </div>
        </div>
      </section>

      <section aria-label="Progress" className="mb-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: 'Topics completed', value: `${done}/${TOPICS.length}`, sub: `${TOPICS.length - done} to go`, tone: 'text-ok', glyph: true },
          { label: 'Questions tried', value: `${attempted}`, sub: `of ${QUESTIONS.length}`, tone: 'text-cool' },
          { label: 'Flashcards due', value: `${dueCards}`, sub: 'review today', tone: 'text-heat' },
          { label: 'Paper topics done', value: `${highlightedDone}/${highlighted.length}`, sub: 'asked in past papers', tone: 'text-warn' },
        ].map((c) => (
          <div key={c.label} className="group relative overflow-hidden rounded-xl border border-rule bg-surface p-4 shadow-[var(--shadow)] transition hover:-translate-y-0.5 hover:border-rule-strong">
            <div className="text-[11px] uppercase tracking-[0.12em] text-muted">{c.label}</div>
            <div className="mt-1 flex items-center gap-3">
              <span className={`num text-3xl font-semibold tabular-nums ${c.tone}`}>{c.value}</span>
              {c.glyph && <FlowGlyph progress={done / TOPICS.length} tone="ok" size={30} animate />}
            </div>
            <div className="mt-0.5 text-xs text-muted">{c.sub}</div>
          </div>
        ))}
      </section>

      <section aria-labelledby="units-h" className="mb-12">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 id="units-h" className="text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-2">
            Units
          </h2>
          <span className="num text-xs text-muted">{TOTAL_HOURS} contact hours · tap a unit to open it</span>
        </div>
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {UNITS.map((u) => {
            const st = unitStats(u.id, s.topics)
            const hl = topicsOfUnit(u.id).some((t) => t.highlighted)
            const pct = Math.round((st.completed / st.total) * 100)
            const extra = u.hours === 0
            return (
              <li key={u.id}>
                <Link
                  to={`/syllabus#${u.id}`}
                  className="group relative flex h-full min-h-[190px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1517] p-5 text-white shadow-[0_12px_36px_-18px_rgba(0,0,0,0.7)] transition duration-300 hover:-translate-y-1 hover:border-[#e0803a]/60 hover:shadow-[0_22px_48px_-16px_rgba(224,128,58,0.45)]"
                >
                  <span aria-hidden className="num pointer-events-none absolute -right-2 -top-6 select-none text-[120px] font-bold leading-none text-white/[0.05] transition-colors duration-300 group-hover:text-[#e0803a]/[0.14]">
                    {extra ? '+' : u.number}
                  </span>
                  <svg aria-hidden viewBox="0 0 24 24" className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 opacity-[0.07] transition duration-700 group-hover:rotate-45 group-hover:opacity-[0.16]">
                    <path d={LOOP} fill="none" stroke="#e0803a" strokeWidth={0.6} strokeLinejoin="round" />
                  </svg>
                  <div className="relative flex items-center justify-between gap-3">
                    <span className="num text-[11px] uppercase tracking-[0.16em] text-[#e0a06a]">
                      {extra ? 'Extra · off-syllabus' : `Unit ${u.number} · ${u.hours} h`}
                    </span>
                    {hl && (
                      <span className="flex items-center gap-1 rounded-full bg-[#e0a548]/15 px-2 py-0.5 text-[10.5px] font-medium text-[#f0cf90]">
                        <Star size={10} fill="currentColor" aria-hidden /> in past papers
                      </span>
                    )}
                  </div>
                  <h3 className="relative mt-3 max-w-[85%] text-[19px] font-semibold leading-snug tracking-[-0.01em]">{u.title}</h3>
                  <div className="relative mt-auto pt-5">
                    <div className="mb-2 flex items-end justify-between">
                      <span className="num text-[28px] font-semibold leading-none tabular-nums">
                        {pct}
                        <span className="text-sm text-white/50">%</span>
                      </span>
                      <span className="num text-xs text-white/55">
                        {st.completed}/{st.total} topics
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                      <div className="h-full rounded-full bg-gradient-to-r from-[#e0803a] to-[#5fbf86] transition-all duration-700" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-[11px]">
                      {st.learning > 0 && <span className="num rounded-full bg-[#5cc2c8]/15 px-2 py-0.5 text-[#7fd0d5]">{st.learning} learning</span>}
                      {st.revision > 0 && <span className="num rounded-full bg-[#f06c8c]/20 px-2 py-0.5 text-[#f4a0b4]">{st.revision} to revise</span>}
                      {st.completed === st.total && <span className="num rounded-full bg-[#5fbf86]/20 px-2 py-0.5 text-[#8fdcae]">complete</span>}
                      <ArrowRight size={15} className="ml-auto -translate-x-1 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
                    </div>
                  </div>
                </Link>
              </li>
            )
          })}
        </ol>
      </section>

      <Planner />

      <PriorityPanel statuses={s.topics} />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <section aria-labelledby="hl-h">
          <div className="mb-4 flex items-baseline justify-between">
            <h2 id="hl-h" className="text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-2">
              Examined in past papers
            </h2>
            <span className="num text-xs text-muted">
              {highlightedDone}/{highlighted.length}
            </span>
          </div>
          <ul className="divide-y divide-rule rounded-xl border border-rule bg-surface">
            {highlighted.map((t) => {
              const st = s.topics[t.id]?.status ?? 'not-started'
              return (
                <li key={t.id}>
                  <Link to={`/topic/${t.id}`} className="flex items-center gap-3 px-4 py-2.5 hover:bg-paper">
                    <StatusGlyph status={st} />
                    <span className="min-w-0 flex-1 truncate text-[14px] text-ink">{t.title}</span>
                    <span className="num shrink-0 text-[11px] text-muted">{STATUS_META[st].label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>

        <div className="space-y-8">
          <section aria-labelledby="today-h">
            <h2 id="today-h" className="mb-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-2">
              Today
            </h2>
            <div className="grid grid-cols-1 gap-3">
              <Link to="/revision" className="flex items-center gap-3 rounded-xl border border-rule bg-surface px-4 py-3 hover:border-rule-strong">
                <Repeat size={17} className="text-heat" aria-hidden />
                <span className="flex-1 text-sm text-ink">
                  {dueCards > 0 ? `${dueCards} flashcards due for review` : 'No flashcards due — nice.'}
                </span>
                <ArrowRight size={14} className="text-muted" aria-hidden />
              </Link>
              <Link to="/revision?tab=weak" className="flex items-center gap-3 rounded-xl border border-rule bg-surface px-4 py-3 hover:border-rule-strong">
                <Target size={17} className="text-cool" aria-hidden />
                <span className="flex-1 text-sm text-ink">
                  {weak + revisionTopics.length > 0
                    ? `${weak} weak question${weak === 1 ? '' : 's'} · ${revisionTopics.length} topic${revisionTopics.length === 1 ? '' : 's'} to revise`
                    : 'No weak spots recorded yet.'}
                </span>
                <ArrowRight size={14} className="text-muted" aria-hidden />
              </Link>
              <Link to="/papers" className="flex items-center gap-3 rounded-xl border border-rule bg-surface px-4 py-3 hover:border-rule-strong">
                <FileText size={17} className="text-cool" aria-hidden />
                <span className="flex-1 text-sm text-ink">{paperLine}</span>
                <ArrowRight size={14} className="text-muted" aria-hidden />
              </Link>
              <Link to="/questions?mode=quiz" className="flex items-center gap-3 rounded-xl border border-rule bg-surface px-4 py-3 hover:border-rule-strong">
                <span className="num w-[17px] text-center text-xs font-semibold text-ink">Q</span>
                <span className="flex-1 text-sm text-ink">
                  {lastQuiz ? `Last quiz: ${lastQuiz.score}/${lastQuiz.total} · take another` : 'Take a 10-question quiz'}
                </span>
                <ArrowRight size={14} className="text-muted" aria-hidden />
              </Link>
            </div>
          </section>

          {recent.length > 0 && (
            <section aria-labelledby="recent-h">
              <h2 id="recent-h" className="mb-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-2">
                Recently opened
              </h2>
              <ul className="space-y-1">
                {recent.map((t) => (
                  <li key={t.id}>
                    <Link to={`/topic/${t.id}`} className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-ink-2 hover:bg-sunken hover:text-ink">
                      <StatusGlyph status={s.topics[t.id]?.status ?? 'not-started'} size={15} />
                      {t.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
