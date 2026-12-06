import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, CalendarClock, Coffee, Flag, Moon, Printer, Repeat, RotateCw, Sparkles, Timer, Utensils, X } from 'lucide-react'
import { TOPICS, UNITS, getTopic } from '../content'
import { DEADLINE, EXAM_LABEL, DEADLINE_LABEL, REVISION_LEVELS, buildPlan, type RevisionLevel, type Segment, type SegmentKind } from '../lib/planner'
import { useStore } from '../lib/store'

const KEY = 'solids-desk:planner'

interface Saved {
  start: string
  sleepFrom: string
  sleepTo: string
  units: string[]
  revision: RevisionLevel
}

const pad = (n: number) => String(n).padStart(2, '0')
const toLocalInput = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
const hhmm = (d: Date) => d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true }).replace('am', 'AM').replace('pm', 'PM')
const dayLabel = (d: Date) => d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })
const toMinutes = (v: string) => {
  const [h, m] = v.split(':').map(Number)
  return (h || 0) * 60 + (m || 0)
}
const fmtDur = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}` : `${m} min`)

function defaults(): Saved {
  const now = new Date()
  now.setMinutes(Math.ceil(now.getMinutes() / 5) * 5, 0, 0)
  const saved = localStorage.getItem(KEY)
  if (saved) {
    try {
      const s = JSON.parse(saved) as Saved
      return { ...s, revision: s.revision ?? 'heavy', start: toLocalInput(now) }
    } catch {
      /* fall through to defaults */
    }
  }
  return { start: toLocalInput(now), sleepFrom: '02:00', sleepTo: '07:00', units: [], revision: 'heavy' }
}

const KIND_DOT: Record<SegmentKind, string> = {
  study: 'bg-[#5cc2c8]',
  practice: 'bg-[#e0803a]',
  final: 'bg-[#5fbf86]',
  meal: 'bg-white/30',
  sleep: 'bg-white/30',
  break: 'bg-[#e0a548]',
  revise: 'bg-[#a493f2]',
}
const KIND_CARD: Record<SegmentKind, string> = {
  study: 'border-[#5cc2c8]/25 bg-[#5cc2c8]/[0.07] hover:bg-[#5cc2c8]/[0.12]',
  practice: 'border-[#e0803a]/40 bg-[#e0803a]/[0.12] hover:bg-[#e0803a]/[0.18]',
  final: 'border-[#5fbf86]/40 bg-[#5fbf86]/[0.12] hover:bg-[#5fbf86]/[0.18]',
  meal: '',
  sleep: '',
  break: '',
  revise: 'border-[#a493f2]/35 bg-[#a493f2]/[0.10] hover:bg-[#a493f2]/[0.16]',
}
const KIND_ICON = { study: BookOpen, practice: Timer, final: Flag, meal: Utensils, sleep: Moon, break: Coffee, revise: Repeat }

const BREAK_LENGTHS = [10, 15, 20, 30, 45, 60]

/** A break the student added. `start` is a datetime-local string. */
interface BreakItem {
  id: string
  start: string
  minutes: number
}

interface Built {
  start: string
  sleepFrom: string
  sleepTo: string
  units: string[]
  completedTopics: string[]
  /** older saved timetables have none */
  breaks?: BreakItem[]
  /** older saved timetables were built with light revision */
  revision?: RevisionLevel
  /** from earlier sittings: share of each topic already studied, and timed papers already sat */
  progress?: Record<string, number>
  papersDone?: number
}

const BUILT_KEY = 'solids-desk:planner-built'
const CHECKS_KEY = 'solids-desk:planner-checks'

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function saveJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (err) {
    console.error('Could not save the planner to localStorage', err)
  }
}

export function Planner() {
  const [form, setForm] = useState<Saved>(defaults)
  // the timetable is built from a saved snapshot, so reloading shows it again and later edits to the form do not reshuffle it
  const [built, setBuilt] = useState<Built | null>(() => loadJson<Built | null>(BUILT_KEY, null))
  const [checks, setChecks] = useState<string[]>(() => loadJson<string[]>(CHECKS_KEY, []))
  const topicState = useStore((s) => s.topics)
  const completedTopics = useMemo(() => TOPICS.filter((t) => topicState[t.id]?.status === 'completed').map((t) => t.id), [topicState])
  const generated = built !== null
  const [breakAt, setBreakAt] = useState(() => toLocalInput(new Date()))
  const [breakLen, setBreakLen] = useState(15)
  const [breakError, setBreakError] = useState('')
  const [nowAt, setNowAt] = useState(() => toLocalInput(new Date()))
  const [nowError, setNowError] = useState('')

  const build = () => {
    // a rebuild keeps the breaks already added
    const snapshot: Built = { start: form.start, sleepFrom: form.sleepFrom, sleepTo: form.sleepTo, units: form.units, completedTopics, breaks: built?.breaks ?? [], revision: form.revision }
    setBuilt(snapshot)
    saveJson(BUILT_KEY, snapshot)
  }

  const plan = useMemo(() => {
    if (!built) return null
    return buildPlan({
      start: new Date(built.start),
      deadline: DEADLINE,
      sleepFrom: toMinutes(built.sleepFrom),
      sleepTo: toMinutes(built.sleepTo),
      completedUnits: built.units,
      completedTopics: built.completedTopics,
      revision: built.revision,
      progress: built.progress,
      papersDone: built.papersDone,
      breaks: (built.breaks ?? []).map((b) => {
        const st = new Date(b.start)
        return { id: b.id, start: st, end: new Date(st.getTime() + b.minutes * 60_000), label: 'Break' }
      }),
    })
  }, [built])

  const saveBreaks = (breaks: BreakItem[]) => {
    if (!built) return
    const next: Built = { ...built, breaks }
    setBuilt(next)
    saveJson(BUILT_KEY, next)
  }
  const addBreak = (startStr: string, minutes: number) => {
    const st = new Date(startStr)
    if (Number.isNaN(st.getTime())) return setBreakError('Pick the time the break starts.')
    if (st >= DEADLINE) return setBreakError('That is after the planning deadline.')
    setBreakError('')
    saveBreaks([...(built?.breaks ?? []), { id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, start: startStr, minutes }])
  }
  /** "I have done up to here, and it is now this time": keep what is ticked, drop what is not, and re-plan from the real time */
  const continueFrom = () => {
    if (!built || !plan) return
    const st = new Date(nowAt)
    if (Number.isNaN(st.getTime())) return setNowError('Pick the time it is now.')
    if (st >= DEADLINE) return setNowError('That is after the planning deadline.')
    setNowError('')
    const tickedMin = new Map<string, number>()
    let papers = 0
    keyed.forEach(({ seg, key }) => {
      if (!checks.includes(key)) return
      if (seg.kind === 'practice') papers += 1
      else if (seg.kind === 'study' && seg.topicId) tickedMin.set(seg.topicId, (tickedMin.get(seg.topicId) ?? 0) + (seg.end.getTime() - seg.start.getTime()) / 60000)
    })
    const progress = { ...(built.progress ?? {}) }
    for (const c of plan.covered) {
      const done = tickedMin.get(c.topicId) ?? 0
      if (done <= 0) continue
      const before = progress[c.topicId] ?? 0
      progress[c.topicId] = Math.min(1, before + (1 - before) * Math.min(1, done / c.minutes))
    }
    const next: Built = { ...built, start: nowAt, progress, papersDone: (built.papersDone ?? 0) + papers, breaks: (built.breaks ?? []).filter((b) => new Date(b.start) >= st) }
    setBuilt(next)
    saveJson(BUILT_KEY, next)
    // the ticks are now part of the saved progress; stale ticks would wrongly tick the new blocks
    setChecks([])
    saveJson(CHECKS_KEY, [])
    update({ start: nowAt })
  }
  const removeBreak = (id: string) => saveBreaks((built?.breaks ?? []).filter((b) => b.id !== id))

  const update = (patch: Partial<Saved>) => {
    const next = { ...form, ...patch }
    setForm(next)
    saveJson(KEY, next)
  }
  const toggleUnit = (id: string) => update({ units: form.units.includes(id) ? form.units.filter((u) => u !== id) : [...form.units, id] })

  // a stable key per block: what it is, plus which occurrence of it (a topic split by sleep appears twice)
  const keyed = useMemo(() => {
    const seen = new Map<string, number>()
    return (plan?.segments ?? []).map((seg) => {
      const base = seg.breakId ? `break:${seg.breakId}` : `${seg.kind}:${seg.topicId ?? seg.label}`
      const n = seen.get(base) ?? 0
      seen.set(base, n + 1)
      return { seg, key: `${base}#${n}` }
    })
  }, [plan])
  const toggleCheck = (key: string) => {
    const next = checks.includes(key) ? checks.filter((k) => k !== key) : [...checks, key]
    setChecks(next)
    saveJson(CHECKS_KEY, next)
  }
  const actionable = keyed.filter((k) => k.seg.kind !== 'meal' && k.seg.kind !== 'sleep' && k.seg.kind !== 'break')
  // breaks that sit entirely inside sleep or a meal never reach the timeline, so list them here to be removable
  const hiddenBreaks = (built?.breaks ?? []).filter((b) => !(plan?.segments ?? []).some((s) => s.breakId === b.id))
  const doneCount = actionable.filter((k) => checks.includes(k.key)).length

  const byDay = new Map<string, { seg: Segment; key: string }[]>()
  keyed.forEach((k) => {
    const day = dayLabel(k.seg.start)
    byDay.set(day, [...(byDay.get(day) ?? []), k])
  })

  const field = 'mt-1.5 block w-full rounded-lg border border-white/10 bg-white/[0.06] px-2 py-2 text-[13px] text-white outline-none transition focus:border-[#e0803a] focus:bg-white/[0.1] [color-scheme:dark]'
  const dayStudy = (items: { seg: Segment }[]) => items.map((i) => i.seg).filter((s) => s.kind === 'study' || s.kind === 'practice' || s.kind === 'final' || s.kind === 'revise').reduce((a, s) => a + (s.end.getTime() - s.start.getTime()) / 60000, 0)
  const papersCount = plan?.segments.filter((s) => s.kind === 'practice').length ?? 0
  return (
    <section id="planner" aria-labelledby="plan-h" className="relative mb-12 scroll-mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1517] p-6 text-white shadow-[0_20px_60px_-24px_rgba(0,0,0,0.7)] sm:p-8 print:bg-white print:text-black print:shadow-none">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.12] print:hidden"
        style={{
          backgroundImage: 'linear-gradient(rgba(92,194,200,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(92,194,200,.6) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse at 20% 0%, black, transparent 65%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 20% 0%, black, transparent 65%)',
        }}
      />
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-[340px] w-[340px] rounded-full bg-[#5cc2c8]/15 blur-3xl print:hidden" />
      <div className="relative">
        <div className="num mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#7fd0d5]">
          <CalendarClock size={13} aria-hidden /> Study planner · exam {EXAM_LABEL}
        </div>
        <h2 id="plan-h" className="text-[28px] font-semibold leading-tight tracking-[-0.02em] sm:text-[36px]">
          Build yourself a time table.
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-white/60">Tell it when you start and what you have finished. It fills every free hour up to {DEADLINE_LABEL}, highest-priority topics first.</p>

        <div className="mt-6 grid gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur sm:grid-cols-2 lg:grid-cols-4 print:hidden">
          <label className="text-[11px] uppercase tracking-[0.12em] text-white/50">
            Starting (date and time)
            <input type="datetime-local" value={form.start} onChange={(e) => update({ start: e.target.value })} className={field} />
          </label>
          <label className="text-[11px] uppercase tracking-[0.12em] text-white/50">
            Sleep from
            <input type="time" value={form.sleepFrom} onChange={(e) => update({ sleepFrom: e.target.value })} className={field} />
          </label>
          <label className="text-[11px] uppercase tracking-[0.12em] text-white/50">
            Wake up at
            <input type="time" value={form.sleepTo} onChange={(e) => update({ sleepTo: e.target.value })} className={field} />
          </label>
          <div className="text-[11px] uppercase tracking-[0.12em] text-white/50">
            Units completed · <span className="num text-[#e0a06a]">{form.units.length}</span>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {UNITS.map((u) => {
                const on = form.units.includes(u.id)
                return (
                  <button
                    key={u.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleUnit(u.id)}
                    title={u.title}
                    className={`num rounded-md border px-2.5 py-1.5 text-xs normal-case transition ${on ? 'border-[#5fbf86] bg-[#5fbf86]/20 text-[#8fdcae]' : 'border-white/10 text-white/70 hover:border-white/30 hover:text-white'}`}
                  >
                    {on ? '✓ ' : ''}U{u.number}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 print:hidden">
          <div className="text-[11px] uppercase tracking-[0.12em] text-white/50">Revision time at the end</div>
          <div role="radiogroup" aria-label="Revision time" className="flex gap-1.5">
            {(Object.keys(REVISION_LEVELS) as RevisionLevel[]).map((r) => (
              <button
                key={r}
                type="button"
                role="radio"
                aria-checked={form.revision === r}
                onClick={() => update({ revision: r })}
                className={`rounded-md border px-3 py-1.5 text-xs transition ${form.revision === r ? 'border-[#5fbf86] bg-[#5fbf86]/20 text-[#8fdcae]' : 'border-white/10 text-white/70 hover:border-white/30 hover:text-white'}`}
              >
                {REVISION_LEVELS[r].label}
              </button>
            ))}
          </div>
          <span className="text-xs text-white/45">
            {form.revision === 'heavy'
              ? 'About 40% of your free time (up to 8 h): revision blocks every few topics, covering the new topics and the earlier ones, plus a long final pass. No timed papers.'
              : form.revision === 'balanced'
                ? 'About 25% (up to 5 h), revision every few topics, and one timed paper.'
                : 'About 10% (up to 2 h) as short revision blocks and a final pass, and up to two timed papers.'}{' '}
            Press Rebuild to apply.
          </span>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3 print:hidden">
          <button
            type="button"
            onClick={build}
            className="inline-flex items-center gap-2 rounded-lg bg-[#e0803a] px-5 py-2.5 text-sm font-semibold text-[#1a0f06] shadow-[0_8px_24px_-8px_rgba(224,128,58,0.8)] transition hover:-translate-y-0.5 hover:brightness-110"
          >
            <Sparkles size={15} aria-hidden /> {generated ? 'Rebuild timetable' : 'Build my timetable'}
          </button>
          {generated && (
            <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.07] px-3.5 py-2.5 text-sm text-white transition hover:bg-white/[0.13]">
              <Printer size={14} aria-hidden /> Print
            </button>
          )}
          <span className="text-xs text-white/45">Topics you mark Completed are left out too. Lunch 1:00 PM and dinner 8:00 PM are blocked for 45 min.</span>
        </div>

        {plan?.error && <p className="mt-5 text-sm text-[#f4a0b4]">{plan.error}</p>}
        {plan && !plan.error && (
          <div className="mt-7">
            <div className="mb-5 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3">
              <div className="mb-2 flex items-baseline justify-between text-xs text-white/60">
                <span>Ticked off</span>
                <span className="num text-white">
                  {doneCount} of {actionable.length} blocks
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                <div className="h-full rounded-full bg-gradient-to-r from-[#e0803a] to-[#5fbf86] transition-all duration-500" style={{ width: `${actionable.length ? (doneCount / actionable.length) * 100 : 0}%` }} />
              </div>
            </div>
            <div className="mb-4 rounded-xl border border-[#5cc2c8]/25 bg-[#5cc2c8]/[0.07] px-4 py-3 print:hidden">
              <div className="flex flex-wrap items-end gap-3">
                <div className="flex items-center gap-2 pb-2 text-sm font-medium text-[#9be0e4]">
                  <RotateCw size={15} aria-hidden /> Continue from now
                </div>
                <label className="text-[11px] uppercase tracking-[0.12em] text-white/50">
                  The time is now
                  <input type="datetime-local" value={nowAt} onChange={(e) => setNowAt(e.target.value)} className={`${field} w-[210px]`} />
                </label>
                <button type="button" onClick={() => setNowAt(toLocalInput(new Date()))} className="rounded-lg border border-white/15 bg-white/[0.07] px-3 py-2 text-sm text-white transition hover:bg-white/[0.13]">
                  Use the clock
                </button>
                <button type="button" onClick={continueFrom} className="rounded-lg bg-[#5cc2c8] px-4 py-2 text-sm font-semibold text-[#06191b] transition hover:brightness-110">
                  Continue from this time
                </button>
              </div>
              <p className="mt-2 text-xs text-white/50">
                Tick every block you really finished, then press this. Ticked work is kept as done, anything you missed or only half did goes back into the queue, and the rest is re-planned from the time above up to {DEADLINE_LABEL}.
              </p>
              {nowError && <p className="mt-1 text-xs text-[#f4a0b4]">{nowError}</p>}
              {(plan.finished.length > 0 || (built?.papersDone ?? 0) > 0) && (
                <p className="mt-1 text-xs text-[#9be0e4]">
                  Already done in earlier sittings: {plan.finished.length} topic{plan.finished.length === 1 ? '' : 's'}
                  {(built?.papersDone ?? 0) > 0 ? `, ${built?.papersDone} timed paper${built?.papersDone === 1 ? '' : 's'}` : ''}.
                </p>
              )}
            </div>
            <div className="mb-6 rounded-xl border border-[#e0a548]/25 bg-[#e0a548]/[0.07] px-4 py-3 print:hidden">
              <div className="flex flex-wrap items-end gap-3">
                <div className="flex items-center gap-2 pb-2 text-sm font-medium text-[#f0cf90]">
                  <Coffee size={15} aria-hidden /> Take a break
                </div>
                <label className="text-[11px] uppercase tracking-[0.12em] text-white/50">
                  Starts at
                  <input type="datetime-local" value={breakAt} onChange={(e) => setBreakAt(e.target.value)} className={`${field} w-[210px]`} />
                </label>
                <label className="text-[11px] uppercase tracking-[0.12em] text-white/50">
                  For
                  <select value={breakLen} onChange={(e) => setBreakLen(Number(e.target.value))} className={`${field} w-[110px]`}>
                    {BREAK_LENGTHS.map((m) => (
                      <option key={m} value={m} className="bg-[#0d1517]">
                        {m} min
                      </option>
                    ))}
                  </select>
                </label>
                <button type="button" onClick={() => addBreak(breakAt, breakLen)} className="rounded-lg bg-[#e0a548] px-4 py-2 text-sm font-semibold text-[#1d1403] transition hover:brightness-110">
                  Add break
                </button>
              </div>
              <p className="mt-2 text-xs text-white/50">
                The timetable re-flows around it: the rest of the topics shift later, and the smallest slots shrink if time runs short. You can also press "Break after" on any block.
              </p>
              {breakError && <p className="mt-1 text-xs text-[#f4a0b4]">{breakError}</p>}
              {hiddenBreaks.length > 0 && (
                <ul className="mt-2 flex flex-wrap gap-2">
                  {hiddenBreaks.map((b) => (
                    <li key={b.id} className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] py-1 pl-3 pr-1.5 text-xs text-white/60">
                      {hhmm(new Date(b.start))} · {b.minutes} min, not shown (inside sleep, a meal or outside the plan)
                      <button type="button" onClick={() => removeBreak(b.id)} aria-label="Remove this break" className="rounded-full p-0.5 hover:bg-white/10">
                        <X size={12} aria-hidden />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                { v: fmtDur(plan.freeMinutes), l: `free before ${DEADLINE_LABEL}` },
                { v: String(plan.covered.length), l: 'topics scheduled' },
                { v: String(papersCount), l: 'timed papers' },
                { v: String(plan.skipped.length), l: 'did not fit' },
              ].map((c) => (
                <div key={c.l} className="rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3">
                  <div className="num text-2xl font-semibold tabular-nums text-white">{c.v}</div>
                  <div className="text-[11px] uppercase tracking-[0.12em] text-white/45">{c.l}</div>
                </div>
              ))}
            </div>
            {plan.skipped.length > 0 && (
              <p className="mb-6 rounded-lg border border-[#e0a548]/30 bg-[#e0a548]/10 px-4 py-3 text-xs leading-relaxed text-[#f0cf90]">
                Lowest priority and did not fit, so skim their key points: {plan.skipped.map((id) => getTopic(id)?.title).join(' · ')}.
              </p>
            )}
            <div className="space-y-8">
              {[...byDay.entries()].map(([day, items]) => (
                <div key={day}>
                  <div className="mb-3 flex items-baseline justify-between border-b border-white/10 pb-2">
                    <h3 className="text-base font-semibold text-white">{day}</h3>
                    <span className="num text-xs text-[#7fd0d5]">{fmtDur(Math.round(dayStudy(items)))} of study</span>
                  </div>
                  <ul className="relative ml-[7px] space-y-2 border-l border-white/10 pl-5">
                    {items.map(({ seg: s, key }, i) => {
                      const mins = Math.round((s.end.getTime() - s.start.getTime()) / 60000)
                      const quiet = s.kind === 'meal' || s.kind === 'sleep' || s.kind === 'break'
                      const Icon = KIND_ICON[s.kind]
                      const checked = checks.includes(key)
                      return (
                        <li key={i} className="relative">
                          <span className={`absolute -left-[27px] top-3.5 h-2.5 w-2.5 rounded-full ring-4 ring-[#0d1517] ${KIND_DOT[s.kind]}`} />
                          {quiet ? (
                            <div className="flex items-center gap-3 px-1 py-1 text-xs text-white/40">
                              <Icon size={13} aria-hidden />
                              <span className="num w-[150px] shrink-0">
                                {hhmm(s.start)} – {hhmm(s.end)}
                              </span>
                              <span className={s.kind === 'break' ? 'text-[#f0cf90]' : ''}>{s.label}</span>
                              <span className="num ml-auto">{fmtDur(mins)}</span>
                              {s.breakId && (
                                <button type="button" onClick={() => removeBreak(s.breakId as string)} aria-label={`Remove the break at ${hhmm(s.start)}`} className="rounded-full p-1 text-white/50 transition hover:bg-white/10 hover:text-white print:hidden">
                                  <X size={13} aria-hidden />
                                </button>
                              )}
                            </div>
                          ) : (
                            <div className={`rounded-lg border px-4 py-3 transition hover:translate-x-0.5 ${KIND_CARD[s.kind]} ${checked ? 'opacity-50' : ''}`}>
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleCheck(key)}
                                  aria-label={`Mark done: ${s.label}`}
                                  className="h-4 w-4 shrink-0 cursor-pointer accent-[#e0803a]"
                                />
                                <span className="num shrink-0 text-xs text-white/60">
                                  {hhmm(s.start)} – {hhmm(s.end)}
                                </span>
                                {s.topicId ? (
                                  <Link to={`/topic/${s.topicId}`} className={`min-w-0 flex-1 text-[14px] font-medium text-white hover:underline ${checked ? 'line-through' : ''}`}>
                                    {s.label}
                                  </Link>
                                ) : (
                                  <span className={`min-w-0 flex-1 text-[14px] font-semibold text-white ${checked ? 'line-through' : ''}`}>{s.label}</span>
                                )}
                                <span className="num rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white/70">{fmtDur(mins)}</span>
                                <button
                                  type="button"
                                  onClick={() => addBreak(toLocalInput(s.end), breakLen)}
                                  title={`Add a ${breakLen} min break after this block`}
                                  className="inline-flex items-center gap-1 rounded-full border border-[#e0a548]/30 px-2 py-0.5 text-[11px] text-[#f0cf90] transition hover:bg-[#e0a548]/15 print:hidden"
                                >
                                  <Coffee size={11} aria-hidden /> Break after
                                </button>
                              </div>
                              <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[0.08]">
                                <div className={`h-full rounded-full ${KIND_DOT[s.kind]}`} style={{ width: `${Math.min(100, (mins / 180) * 100)}%` }} />
                              </div>
                              {s.note && <div className="mt-1.5 text-xs text-white/50">{s.note}</div>}
                            </div>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
