import { TOPICS, UNITS, getTopic, topicsOfUnit } from '../content'
import { topicFrequencies } from '../content/papers/analysis'

/**
 * PLACEHOLDER: the ME-201 exam date is not known yet. Set EXAM_START to the real start time;
 * the planning deadline is half an hour before it. (Industrial Desk used 6 Dec 2026, 10:00.)
 */
export const EXAM_START = new Date(2026, 11, 10, 10, 0)
export const DEADLINE = new Date(EXAM_START.getTime() - 30 * 60_000)

const fmt = (d: Date) =>
  `${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}, ${d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`
/** e.g. "10 Dec, 10:00 AM"; shown wherever the exam time is mentioned. */
export const EXAM_LABEL = fmt(EXAM_START)
export const DEADLINE_LABEL = fmt(DEADLINE)

export type SegmentKind = 'study' | 'meal' | 'sleep' | 'practice' | 'final' | 'break' | 'revise'

export interface Segment {
  start: Date
  end: Date
  kind: SegmentKind
  label: string
  topicId?: string
  /** why this slot: tier and marks, or what to do in a practice block */
  note?: string
  /** set on a break the student added, so it can be removed again */
  breakId?: string
}

/** A break the student added; the plan flows around it. */
export interface PlanBreak {
  id: string
  start: Date
  end: Date
  label: string
}

/** how much of the free time is kept for revision at the end (before the exam), as a share with a cap in minutes */
export type RevisionLevel = 'light' | 'balanced' | 'heavy'
export const REVISION_LEVELS: Record<RevisionLevel, { label: string; share: number; cap: number }> = {
  light: { label: 'Light', share: 0.1, cap: 120 },
  balanced: { label: 'Balanced', share: 0.25, cap: 300 },
  heavy: { label: 'Heavy', share: 0.4, cap: 480 },
}

export interface PlanInput {
  start: Date
  deadline: Date
  /** minutes after midnight, e.g. 120 = 02:00 */
  sleepFrom: number
  sleepTo: number
  completedUnits: string[]
  completedTopics: string[]
  breaks?: PlanBreak[]
  /** defaults to light, the original behaviour */
  revision?: RevisionLevel
  /** share (0 to 1) of each topic already studied, from earlier sittings; a topic that is nearly done is dropped */
  progress?: Record<string, number>
  /** timed papers already sat, so fewer are scheduled */
  papersDone?: number
}

export interface Plan {
  segments: Segment[]
  freeMinutes: number
  studyMinutes: number
  covered: { topicId: string; minutes: number }[]
  skipped: string[]
  /** topics dropped because earlier sittings already covered them */
  finished: string[]
  error?: string
}

const MIN = 60_000
const addMin = (d: Date, m: number) => new Date(d.getTime() + m * MIN)
const minutesBetween = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / MIN)
const atMinute = (day: Date, m: number) => new Date(day.getFullYear(), day.getMonth(), day.getDate(), 0, m)

type Busy = { start: Date; end: Date; kind: SegmentKind; label: string; breakId?: string }
type Span = { start: Date; end: Date }

/** Removes the part of every span that overlaps `block`. */
function subtractBlock(spans: Span[], block: Span): Span[] {
  const out: Span[] = []
  for (const p of spans) {
    if (block.end <= p.start || block.start >= p.end) {
      out.push(p)
      continue
    }
    if (block.start > p.start) out.push({ start: p.start, end: block.start })
    if (block.end < p.end) out.push({ start: block.end, end: p.end })
  }
  return out
}

/** Fixed non-study blocks inside [start, deadline]: sleep each night, lunch and dinner, then the student's own breaks (clipped so nothing overlaps). */
function busyBlocks(start: Date, deadline: Date, sleepFrom: number, sleepTo: number, breaks: PlanBreak[]) {
  const fixed: Busy[] = []
  const first = new Date(start.getFullYear(), start.getMonth(), start.getDate() - 1)
  for (let d = first; d <= deadline; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
    const sleepStart = atMinute(d, sleepFrom)
    const sleepEnd = sleepTo > sleepFrom ? atMinute(d, sleepTo) : atMinute(new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1), sleepTo)
    fixed.push({ start: sleepStart, end: sleepEnd, kind: 'sleep', label: 'Sleep' })
    fixed.push({ start: atMinute(d, 13 * 60), end: atMinute(d, 13 * 60 + 45), kind: 'meal', label: 'Lunch' })
    fixed.push({ start: atMinute(d, 20 * 60), end: atMinute(d, 20 * 60 + 45), kind: 'meal', label: 'Dinner' })
  }
  const clamp = (b: Busy): Busy => ({ ...b, start: b.start < start ? start : b.start, end: b.end > deadline ? deadline : b.end })
  const out: Busy[] = fixed.map(clamp).filter((b) => b.end > b.start)
  const byStart = [...breaks].sort((a, b) => a.start.getTime() - b.start.getTime())
  for (const br of byStart) {
    let pieces: Span[] = [{ start: br.start < start ? start : br.start, end: br.end > deadline ? deadline : br.end }].filter((p) => p.end > p.start)
    for (const blocker of out) pieces = subtractBlock(pieces, blocker)
    for (const p of pieces) out.push({ start: p.start, end: p.end, kind: 'break', label: br.label, breakId: br.id })
  }
  return out.sort((a, b) => a.start.getTime() - b.start.getTime())
}

function freeIntervals(start: Date, deadline: Date, busy: { start: Date; end: Date }[]) {
  const free: { start: Date; end: Date }[] = []
  let cursor = start
  for (const b of busy) {
    if (b.start > cursor) free.push({ start: cursor, end: b.start })
    if (b.end > cursor) cursor = b.end
  }
  if (cursor < deadline) free.push({ start: cursor, end: deadline })
  return free.filter((f) => minutesBetween(f.start, f.end) >= 10)
}

interface Task {
  kind: 'study' | 'practice' | 'final' | 'revise'
  label: string
  minutes: number
  topicId?: string
  note?: string
}

function describeTier(papers: number, marks: number, total: number): string {
  if (papers === total) return `in both papers · ${Math.round(marks * 10) / 10} marks`
  if (papers > 0) return `in ${papers} of ${total} papers · ${Math.round(marks * 10) / 10} marks`
  return 'not asked yet, so lowest priority'
}

export function buildPlan(input: PlanInput): Plan {
  const { start, deadline } = input
  if (!(deadline > start)) return { segments: [], freeMinutes: 0, studyMinutes: 0, covered: [], skipped: [], finished: [], error: 'The start time is after the deadline.' }

  const busy = busyBlocks(start, deadline, input.sleepFrom, input.sleepTo, input.breaks ?? [])
  const free = freeIntervals(start, deadline, busy)
  const freeMinutes = free.reduce((s, f) => s + minutesBetween(f.start, f.end), 0)

  /* ---- priority order ---- */
  const freq = new Map(topicFrequencies().map((f) => [f.topicId, f]))
  const total = 2
  const remaining = TOPICS.filter((t) => !input.completedUnits.includes(t.unitId) && !input.completedTopics.includes(t.id))
  const score = (id: string, highlighted: boolean) => {
    const f = freq.get(id)
    return (f?.papers ?? 0) * 100 + (f?.totalMarks ?? 0) * 4 + (highlighted ? 8 : 0)
  }
  const ordered = [...remaining].sort((a, b) => score(b.id, !!b.highlighted) - score(a.id, !!a.highlighted) || a.unitId.localeCompare(b.unitId))

  /* ---- reserve the end of the timeline first: final revision, then timed papers working backwards ---- */
  type Iv = { start: Date; end: Date }
  let pool: Iv[] = free.map((f) => ({ ...f }))
  const cutFromEnd = (minutes: number): Iv[] => {
    // takes `minutes` of free time from the end of the pool, returning the pieces in time order
    const taken: Iv[] = []
    let need = minutes
    while (need > 0 && pool.length > 0) {
      const last = pool[pool.length - 1]
      const len = minutesBetween(last.start, last.end)
      if (len <= need) {
        taken.unshift(pool.pop() as Iv)
        need -= len
      } else {
        taken.unshift({ start: addMin(last.end, -need), end: last.end })
        last.end = addMin(last.end, -need)
        need = 0
      }
    }
    return taken
  }
  const level = REVISION_LEVELS[input.revision ?? 'light']
  const revisionTotal = Math.min(level.cap, Math.max(30, Math.round((freeMinutes * level.share) / 5) * 5))
  // most of the revision time is spent between the study blocks, the rest is kept for the end
  const interBudget = revisionTotal * 0.6 >= 24 ? Math.round((revisionTotal * 0.6) / 5) * 5 : 0
  const finalMin = Math.max(30, revisionTotal - interBudget)
  const finalPieces = cutFromEnd(finalMin)

  const papersDone = input.papersDone ?? 0
  // more revision means fewer timed papers: a 3-hour paper is practice, not the read-through a theory paper needs
  const paperCap = input.revision === 'heavy' ? 0 : input.revision === 'balanced' ? 1 : 2
  const wantPapers = Math.max(0, Math.min(paperCap, freeMinutes >= 720 ? 2 : freeMinutes >= 420 ? 1 : 0) - papersDone)
  const paperSlots: Iv[] = []
  for (let i = pool.length - 1; i >= 0 && paperSlots.length < wantPapers; i--) {
    while (paperSlots.length < wantPapers && minutesBetween(pool[i].start, pool[i].end) >= 180) {
      const iv = pool[i]
      paperSlots.unshift({ start: addMin(iv.end, -180), end: iv.end })
      iv.end = addMin(iv.end, -180)
    }
  }
  pool = pool.filter((iv) => minutesBetween(iv.start, iv.end) >= 10)
  const contentCap = Math.max(0, pool.reduce((sum, iv) => sum + minutesBetween(iv.start, iv.end), 0) - interBudget)

  /* every remaining topic gets a slot: ideal lengths first, then shrunk (never below 15 min) to fit the free time */
  const MIN_SLOT = 15
  const progress = input.progress ?? {}
  const finished: string[] = []
  const ideal = ordered.flatMap((t) => {
    const unit = UNITS.find((u) => u.id === t.unitId)
    const base = unit && unit.hours > 0 ? (unit.hours * 60) / Math.max(1, topicsOfUnit(t.unitId).length) : 45
    const f = freq.get(t.id)
    const mult = (f?.papers ?? 0) >= total ? 1.25 : (f?.papers ?? 0) > 0 ? 1 : 0.7
    const full = Math.round(Math.min(75, Math.max(30, base * 0.6 * mult)) / 5) * 5
    const done = Math.min(1, Math.max(0, progress[t.id] ?? 0))
    if (done >= 0.8) {
      finished.push(t.id)
      return []
    }
    return [{ t, f, minutes: done > 0 ? Math.max(15, Math.round((full * (1 - done)) / 5) * 5) : full }]
  })
  const idealTotal = ideal.reduce((a, x) => a + x.minutes, 0)
  const factor = idealTotal > contentCap ? contentCap / idealTotal : 1
  const sized = ideal.map((x) => ({ ...x, minutes: factor < 1 ? Math.max(MIN_SLOT, Math.floor((x.minutes * factor) / 5) * 5) : x.minutes }))
  // the 15-minute floor can push the total back over: trim the longest slots of the least important topics first
  let over = sized.reduce((a, x) => a + x.minutes, 0) - contentCap
  for (let i = sized.length - 1; i >= 0 && over > 0; i--) {
    const cut = Math.min(over, sized[i].minutes - MIN_SLOT)
    if (cut > 0) {
      sized[i] = { ...sized[i], minutes: sized[i].minutes - cut }
      over -= cut
    }
  }
  // only if even 15 minutes each cannot fit are the very last topics skipped
  const tasks: Task[] = []
  const covered: Plan['covered'] = []
  const skipped: string[] = []
  let used = 0
  for (const x of sized) {
    if (used + x.minutes > contentCap) {
      skipped.push(x.t.id)
      continue
    }
    used += x.minutes
    covered.push({ topicId: x.t.id, minutes: x.minutes })
    tasks.push({
      kind: 'study',
      label: x.t.title,
      minutes: x.minutes,
      topicId: x.t.id,
      note: describeTier(x.f?.papers ?? 0, x.f?.totalMarks ?? 0, total) + (x.minutes < 30 ? ' · quick skim' : ''),
    })
  }

  /* ---- revision between the blocks: after every few topics, revise the new ones and the earlier ones too ---- */
  const shortTitle = (id: string) => (getTopic(id)?.title ?? id).split(/[:,(]/)[0].trim()
  const sequence: Task[] = []
  if (interBudget > 0 && tasks.length > 0) {
    const groupCount = Math.max(1, Math.min(Math.ceil(tasks.length / 3), Math.floor(interBudget / 12)))
    const per = Math.ceil(tasks.length / groupCount)
    const groups: { fresh: string[]; older: number }[] = []
    for (let i = 0; i < tasks.length; i += per) {
      groups.push({ fresh: tasks.slice(i, i + per).map((t) => t.topicId as string), older: i })
    }
    // later blocks are longer because more has piled up: new topics weigh 5 each, earlier ones 1.5 each
    const raw = groups.map((g) => 5 * g.fresh.length + 1.5 * g.older)
    const scale = interBudget / raw.reduce((a, b) => a + b, 0)
    const mins = raw.map((r) => Math.min(60, Math.max(10, Math.floor((r * scale) / 5) * 5)))
    let guard = 200
    while (mins.reduce((a, b) => a + b, 0) > interBudget && guard-- > 0) {
      const i = mins.indexOf(Math.max(...mins))
      mins[i] = Math.max(10, mins[i] - 5)
    }
    let ti = 0
    groups.forEach((g, gi) => {
      for (const t of tasks.slice(ti, ti + g.fresh.length)) sequence.push(t)
      ti += g.fresh.length
      sequence.push({
        kind: 'revise',
        label: `Revision ${gi + 1}: ${g.fresh.map(shortTitle).join(' · ')}${g.older > 0 ? ' + the earlier blocks' : ''}`,
        minutes: mins[gi],
        note: `Close the book and recall the key points of: ${g.fresh.map(shortTitle).join(', ')}.${g.older > 0 ? ` Then run back over the ${g.older} earlier topic${g.older === 1 ? '' : 's'} (key points and flashcards).` : ''} Mark what you could not recall.`,
      })
    })
  } else {
    sequence.push(...tasks)
  }

  /* ---- lay the content topics into the remaining free time, in priority order ---- */
  const segments: Segment[] = []
  const push = (st: Date, en: Date, t: Task) => {
    const prev = segments[segments.length - 1]
    if (prev && prev.kind === t.kind && prev.label === t.label && prev.end.getTime() === st.getTime()) prev.end = en
    else segments.push({ start: st, end: en, kind: t.kind, label: t.label, topicId: t.topicId, note: t.note })
  }
  let fi = 0
  let cursor = pool[0]?.start ?? start
  for (const task of sequence) {
    let left = task.minutes
    while (left > 0 && fi < pool.length) {
      const room = minutesBetween(cursor, pool[fi].end)
      if (room <= 0) {
        fi++
        cursor = pool[fi]?.start ?? deadline
        continue
      }
      const chunk = Math.min(left, room)
      push(cursor, addMin(cursor, chunk), task)
      cursor = addMin(cursor, chunk)
      left -= chunk
    }
  }
  // any time the topics did not use (rounding) goes to consolidation
  while (fi < pool.length) {
    if (minutesBetween(cursor, pool[fi].end) > 0)
      push(cursor, pool[fi].end, { kind: 'study', label: 'Spare time: re-read key points of the topics above', minutes: 0, note: 'Consolidate: key points and flashcards.' })
    fi++
    cursor = pool[fi]?.start ?? deadline
  }
  const paperLabels = ['Timed paper: Nov/Dec 2025 (3 h), then mark it', 'Timed paper: Predicted paper A (3 h), then mark it']
  const paperNotes = ['Sit it under exam conditions, then mark it with the scheme and note the weak topics.', 'Same again, then re-read the topics you lost marks on.']
  paperSlots.forEach((iv, i) =>
    segments.push({ start: iv.start, end: iv.end, kind: 'practice', label: paperLabels[papersDone + i] ?? paperLabels[0], note: paperNotes[papersDone + i] ?? paperNotes[0] }),
  )
  finalPieces.forEach((iv) =>
    segments.push({ start: iv.start, end: iv.end, kind: 'final', label: 'Final revision: formula sheet, key points and the weak list', note: 'No new topics. Formulas, errata callouts and the Revision page only.' }),
  )
  for (const b of busy) segments.push({ start: b.start, end: b.end, kind: b.kind, label: b.label, breakId: b.breakId })
  segments.sort((a, b) => a.start.getTime() - b.start.getTime())
  const studyMinutes = segments.filter((s) => s.kind === 'study' || s.kind === 'practice' || s.kind === 'final' || s.kind === 'revise').reduce((s, x) => s + minutesBetween(x.start, x.end), 0)
  return { segments, freeMinutes, studyMinutes, covered, skipped, finished }
}
