/**
 * Paper analytics: everything the Insights page shows is computed here from the paper content.
 * Nothing in this file is measured exam data (no class results exist in the app). The
 * "toughness" score and the "predicted class average" are transparent models: every input is
 * listed in FACTOR_META and WEIGHTS, and the page prints the formula next to the numbers.
 */
import type { Paper, PaperPart, UnitId } from '../types'
import { TOPICS, getTopic } from '../index'
import { papersOfKind } from './index'

/* ---------------------------------------------------------------------------
 * Classifying a part
 * ------------------------------------------------------------------------ */

export type TaskKind = 'theory' | 'derivation' | 'numerical' | 'mixed'

export const TASK_LABEL: Record<TaskKind, string> = {
  theory: 'Theory',
  derivation: 'Derivation',
  numerical: 'Numerical',
  mixed: 'Derivation + numerical',
}

const DERIVE = /\b(derive|derived|derivation|prove|proof|obtain|establish|deduce|develop|show that)\b/i
/** A standalone number ("50 jobs", "Rs 3000", "= 20"), not a list marker ("1."), a label ("5S", "Q4") or part of a word. */
const HAS_NUMBER = /(^|[\s(=,:₹])\d+(\.\d+)?(?![\w])/

/** Parts the wording rule cannot classify. Empty unless the printed check finds one. */
const KIND_OVERRIDE: Record<string, TaskKind> = {}

export function taskKindOf(part: PaperPart): TaskKind {
  const forced = KIND_OVERRIDE[part.id]
  if (forced) return forced
  const text = part.prompt.replace(/^\s*\d+[.)]\s/gm, '')
  const derive = DERIVE.test(text)
  const numeric = HAS_NUMBER.test(text)
  if (derive && numeric) return 'mixed'
  if (derive) return 'derivation'
  if (numeric) return 'numerical'
  return 'theory'
}

/** Bloom level used when the paper prints none (papers that print none). Marked as inferred in the UI. */
const INFERRED_LEVEL: Record<TaskKind, number> = { theory: 2, derivation: 3, numerical: 3, mixed: 4 }

/* ---------------------------------------------------------------------------
 * The toughness model
 * ------------------------------------------------------------------------ */

export const WEIGHTS = { cognitive: 0.3, task: 0.2, work: 0.25, rarity: 0.25 } as const
export type Factor = keyof typeof WEIGHTS

export const FACTOR_META: Record<Factor, { label: string; how: string }> = {
  cognitive: { label: 'Cognitive level', how: 'Bloom level L1 to L5 mapped to 0 to 1 as (L − 1) / 4. Used as printed when a paper prints it; inferred from the wording otherwise (both ME207 papers print none).' },
  task: { label: 'Task type', how: 'Theory 0.25, numerical 0.55, derivation 0.60, derivation + numerical 0.90.' },
  work: { label: 'Work to do', how: 'Half from display equations in the model answer (6 or more = full), half from marking steps per mark (1.5 or more = full).' },
  rarity: { label: 'Rarity', how: 'How often other official papers examined the same topics: never 1.0, once 0.6, twice 0.3, three or more 0.1.' },
}

const TASK_WEIGHT: Record<TaskKind, number> = { theory: 0.25, numerical: 0.55, derivation: 0.6, mixed: 0.9 }
const RARITY_BY_REPEATS = [1, 0.6, 0.3, 0.1]

const clamp01 = (x: number) => Math.max(0, Math.min(1, x))

export interface PartProfile {
  paper: Paper
  part: PaperPart
  question: number
  marks: number
  kind: TaskKind
  /** 1 to 6 */
  level: number
  levelPrinted: boolean
  topicIds: string[]
  /** distinct other official papers that examined any of this part's topics */
  repeats: number
  equations: number
  steps: number
  factors: Record<Factor, number>
  /** 0 to 100 */
  toughness: number
}

export const levelNumber = (level: string): number => Number(level.slice(1))

const equationsIn = (answer: string): number => Math.floor((answer.match(/\$\$/g)?.length ?? 0) / 2)

export const OFFICIAL: Paper[] = papersOfKind('official')

/** Short label for charts, e.g. "Nov 2024". */
export function shortLabel(paper: Paper): string {
  return (paper.session ?? paper.title).replace('November', 'Nov')
}

function allParts(paper: Paper): { part: PaperPart; question: number }[] {
  return paper.questions.flatMap((q) => [...q.parts, ...(q.orPart ? [q.orPart] : [])].map((part) => ({ part, question: q.number })))
}

/** Papers other than `paper`, among the official ones, that touch `topicId`. */
function paperIdsTouching(topicId: string): Set<string> {
  const ids = new Set<string>()
  for (const p of OFFICIAL) for (const { part } of allParts(p)) if (part.topicIds.includes(topicId)) ids.add(p.id)
  return ids
}

const touching = new Map<string, Set<string>>()
function touchingOf(topicId: string): Set<string> {
  let s = touching.get(topicId)
  if (!s) touching.set(topicId, (s = paperIdsTouching(topicId)))
  return s
}

export function profileOf(paper: Paper, part: PaperPart, question: number): PartProfile {
  const kind = taskKindOf(part)
  const levelPrinted = part.level !== undefined
  const level = part.level ? levelNumber(part.level) : INFERRED_LEVEL[kind]
  const others = new Set<string>()
  for (const t of part.topicIds) for (const id of touchingOf(t)) if (id !== paper.id) others.add(id)
  const repeats = others.size
  const steps = part.scheme.length
  const equations = equationsIn(part.answer)
  const factors: Record<Factor, number> = {
    cognitive: clamp01((level - 1) / 4),
    task: TASK_WEIGHT[kind],
    work: clamp01(0.5 * clamp01(equations / 6) + 0.5 * clamp01(steps / part.marks / 1.5)),
    rarity: RARITY_BY_REPEATS[Math.min(repeats, RARITY_BY_REPEATS.length - 1)],
  }
  const toughness = Math.round(100 * (Object.keys(WEIGHTS) as Factor[]).reduce((s, f) => s + WEIGHTS[f] * factors[f], 0))
  return { paper, part, question, marks: part.marks, kind, level, levelPrinted, topicIds: part.topicIds, repeats, equations, steps, factors, toughness }
}

const profileCache = new Map<string, PartProfile[]>()

/** Every part of a paper, profiled, in paper order (the either/or alternative follows its question). */
export function profilesOf(paper: Paper): PartProfile[] {
  let p = profileCache.get(paper.id)
  if (!p) profileCache.set(paper.id, (p = allParts(paper).map(({ part, question }) => profileOf(paper, part, question))))
  return p
}

const weightedToughness = (ps: PartProfile[]) => {
  const w = ps.reduce((s, p) => s + p.marks, 0)
  return w ? ps.reduce((s, p) => s + p.toughness * p.marks, 0) / w : 0
}

/**
 * The parts a sensible candidate actually answers: the easiest option wherever the paper gives a
 * choice (any N parts per question, attempt N of M questions, either/or). This is what a student
 * is judged on, so the class-average model uses it.
 */
export function chosenProfiles(paper: Paper): PartProfile[] {
  const all = profilesOf(paper)
  const byId = new Map(all.map((p) => [p.part.id, p]))
  const picked: PartProfile[][] = paper.questions.map((q) => {
    let ps = q.parts.map((x) => byId.get(x.id)!)
    if (q.orPart) {
      const last = ps[ps.length - 1]
      const alt = byId.get(q.orPart.id)!
      ps = [...ps.slice(0, -1), alt.toughness < last.toughness ? alt : last]
    }
    const n = q.pick ?? paper.format?.partsPerQuestion
    if (n) ps = [...ps].sort((a, b) => a.toughness - b.toughness).slice(0, n)
    return ps
  })
  const attempt = paper.format?.attempt ?? paper.questions.length
  const ranked = picked.map((ps, i) => ({ ps, i, t: weightedToughness(ps) })).sort((a, b) => a.t - b.t).slice(0, attempt)
  return ranked.sort((a, b) => a.i - b.i).flatMap((r) => r.ps)
}

/* ---------------------------------------------------------------------------
 * Per-paper statistics
 * ------------------------------------------------------------------------ */

export interface PaperStats {
  paper: Paper
  label: string
  parts: PartProfile[]
  chosen: PartProfile[]
  maxMarks: number
  /** % of the marks on offer, by task kind */
  kindShare: Record<TaskKind, number>
  /** % of the marks on offer, by unit */
  unitShare: Record<UnitId, number>
  /** mark-weighted average toughness over every part printed */
  toughnessAll: number
  /** the same over the parts a candidate would choose */
  toughnessChosen: number
  hardest: PartProfile
  easiest: PartProfile
  /** how many marks of choice the paper gives (printed marks minus marks that count) */
  choiceMarks: number
  printedMarks: number
  levelShare: Record<number, number>
  printedLevels: boolean
}

const UNIT_IDS: UnitId[] = ['u1', 'u2', 'u3', 'u4', 'u5', 'u6']
export { UNIT_IDS }

export function statsOf(paper: Paper): PaperStats {
  const parts = profilesOf(paper)
  const chosen = chosenProfiles(paper)
  const printedMarks = parts.reduce((s, p) => s + p.marks, 0)
  const counted = chosen.reduce((s, p) => s + p.marks, 0)
  const kindShare = { theory: 0, derivation: 0, numerical: 0, mixed: 0 } as Record<TaskKind, number>
  const unitShare = Object.fromEntries(UNIT_IDS.map((u) => [u, 0])) as Record<UnitId, number>
  const levelShare: Record<number, number> = {}
  for (const p of chosen) {
    kindShare[p.kind] += (100 * p.marks) / counted
    levelShare[p.level] = (levelShare[p.level] ?? 0) + (100 * p.marks) / counted
    // marks are split evenly over the part's topics, each credited to its own unit
    const topics = p.topicIds.map((t) => getTopic(t)).filter((t): t is NonNullable<typeof t> => !!t)
    for (const t of topics) unitShare[t.unitId] += (100 * p.marks) / counted / topics.length
  }
  const sorted = [...parts].sort((a, b) => a.toughness - b.toughness)
  return {
    paper,
    label: shortLabel(paper),
    parts,
    chosen,
    maxMarks: paper.format?.maxMarks ?? 40,
    kindShare,
    unitShare,
    toughnessAll: weightedToughness(parts),
    toughnessChosen: weightedToughness(chosen),
    hardest: sorted[sorted.length - 1],
    easiest: sorted[0],
    choiceMarks: printedMarks - counted,
    printedMarks,
    levelShare,
    printedLevels: parts.every((p) => p.levelPrinted),
  }
}

export const OFFICIAL_STATS: PaperStats[] = OFFICIAL.map(statsOf)

/* ---------------------------------------------------------------------------
 * Topics across papers
 * ------------------------------------------------------------------------ */

export interface TopicFrequency {
  topicId: string
  title: string
  unitId: UnitId
  /** official paper id → marks that topic carried in it (split evenly when a part names several topics) */
  marksByPaper: Record<string, number>
  papers: number
  totalMarks: number
}

export function topicFrequencies(): TopicFrequency[] {
  return TOPICS.map((t) => {
    const marksByPaper: Record<string, number> = {}
    for (const p of OFFICIAL) {
      let m = 0
      for (const { part } of allParts(p)) if (part.topicIds.includes(t.id)) m += part.marks / part.topicIds.length
      if (m > 0) marksByPaper[p.id] = m
    }
    return {
      topicId: t.id,
      title: t.title,
      unitId: t.unitId,
      marksByPaper,
      papers: Object.keys(marksByPaper).length,
      totalMarks: Object.values(marksByPaper).reduce((a, b) => a + b, 0),
    }
  })
}

/** What two papers have in common and what is unique to each, by topic. */
export function compareTopics(a: Paper, b: Paper) {
  const set = (p: Paper) => new Set(allParts(p).flatMap(({ part }) => part.topicIds))
  const sa = set(a)
  const sb = set(b)
  const shared = [...sa].filter((t) => sb.has(t))
  const onlyA = [...sa].filter((t) => !sb.has(t))
  const onlyB = [...sb].filter((t) => !sa.has(t))
  const union = new Set([...sa, ...sb]).size
  return { shared, onlyA, onlyB, jaccard: union ? shared.length / union : 0 }
}

/* ---------------------------------------------------------------------------
 * Predicted class average
 * ------------------------------------------------------------------------ */

export interface ClassPart {
  profile: PartProfile
  /** expected fraction of the part's marks the average student earns */
  p: number
  expected: number
}

const MIN_P = 0.1
const MAX_P = 0.95
/** How steeply a tougher part pulls the expected fraction down. */
const SLOPE = 0.6

/**
 * Spreads a chosen class average (a % of the paper) over the parts: a part's expected fraction is
 * proportional to (1 − SLOPE × toughness/100), scaled so that the marks-weighted mean matches the
 * chosen average. The scale is found by bisection because clamping at MIN_P/MAX_P makes it non-linear.
 */
export function predictClass(chosen: PartProfile[], targetPct: number): { parts: ClassPart[]; expectedTotal: number; maxTotal: number } {
  const maxTotal = chosen.reduce((s, p) => s + p.marks, 0)
  const frac = (scale: number) => chosen.map((p) => Math.max(MIN_P, Math.min(MAX_P, scale * (1 - (SLOPE * p.toughness) / 100))))
  const total = (scale: number) => frac(scale).reduce((s, f, i) => s + f * chosen[i].marks, 0)
  const goal = (targetPct / 100) * maxTotal
  let lo = 0
  let hi = 4
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (total(mid) < goal) lo = mid
    else hi = mid
  }
  const ps = frac((lo + hi) / 2)
  const parts = chosen.map((profile, i) => ({ profile, p: ps[i], expected: ps[i] * profile.marks }))
  return { parts, expectedTotal: parts.reduce((s, x) => s + x.expected, 0), maxTotal }
}

/** Standard normal cumulative distribution (Abramowitz and Stegun 7.1.26 for erf). */
export function normalCdf(x: number): number {
  const t = 1 / (1 + 0.3275911 * Math.abs(x / Math.SQRT2))
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-(x * x) / 2)
  return x >= 0 ? 0.5 * (1 + y) : 0.5 * (1 - y)
}

export const normalPdf = (x: number, mu: number, sd: number) => Math.exp(-0.5 * ((x - mu) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI))

/** Minutes to spend on each part: the paper's time split by marks, tilted towards the tougher parts. */
export function timePlan(chosen: PartProfile[], totalMinutes = 180, reserveMinutes = 15): { profile: PartProfile; minutes: number }[] {
  const budget = totalMinutes - reserveMinutes
  const weight = (p: PartProfile) => p.marks * (0.6 + (0.8 * p.toughness) / 100)
  const sum = chosen.reduce((s, p) => s + weight(p), 0)
  return chosen.map((profile) => ({ profile, minutes: (budget * weight(profile)) / sum }))
}


/* ---------------------------------------------------------------------------
 * Plain-language comparison
 * ------------------------------------------------------------------------ */

export const UNIT_SHORT: Record<UnitId, string> = {
  u1: 'U1 Simple stresses and strains',
  u2: 'U2 Compound stresses and strains',
  u3: 'U3 Bending, SFD/BMD and deflection',
  u4: 'U4 Torsion',
  u5: 'U5 Columns and springs',
  u6: 'U6 Cylinders and spheres',
}

const pct = (x: number) => `${Math.round(x)}%`

/** What changed from paper `a` to paper `b`, as sentences, biggest shifts first. Only moves of 10 points or more are mentioned. */
export function describeChange(a: PaperStats, b: PaperStats): string[] {
  const out: { size: number; text: string }[] = []
  for (const u of UNIT_IDS) {
    const d = b.unitShare[u] - a.unitShare[u]
    if (Math.abs(d) < 10) continue
    const name = UNIT_SHORT[u]
    out.push({
      size: Math.abs(d),
      text:
        b.unitShare[u] < 1
          ? `${name} disappeared: ${pct(a.unitShare[u])} of the marks in ${a.label}, none in ${b.label}.`
          : a.unitShare[u] < 1
            ? `${name} appeared: none in ${a.label}, ${pct(b.unitShare[u])} of the marks in ${b.label}.`
            : `${name} ${d > 0 ? 'grew' : 'shrank'} from ${pct(a.unitShare[u])} to ${pct(b.unitShare[u])} of the marks.`,
    })
  }
  for (const k of ['numerical', 'theory', 'derivation', 'mixed'] as TaskKind[]) {
    const d = b.kindShare[k] - a.kindShare[k]
    if (Math.abs(d) < 10) continue
    out.push({
      size: Math.abs(d),
      text: `${TASK_LABEL[k]} questions ${d > 0 ? 'rose' : 'fell'} from ${pct(a.kindShare[k])} to ${pct(b.kindShare[k])} of the marks.`,
    })
  }
  const dt = b.toughnessChosen - a.toughnessChosen
  if (Math.abs(dt) >= 2) out.push({ size: Math.abs(dt) * 3, text: `The model rates ${b.label} ${dt > 0 ? 'tougher' : 'easier'} than ${a.label}: ${b.toughnessChosen.toFixed(0)} against ${a.toughnessChosen.toFixed(0)} on the 0 to 100 scale (for the parts a candidate would choose).` })
  if (a.choiceMarks !== b.choiceMarks)
    out.push({
      size: Math.abs(a.choiceMarks - b.choiceMarks),
      text:
        b.choiceMarks === 0
          ? `${b.label} gives no choice: every part is compulsory (${a.label} let you skip ${a.choiceMarks} of ${a.printedMarks} printed marks).`
          : `${b.label} lets you skip ${b.choiceMarks} of ${b.printedMarks} printed marks; ${a.label} let you skip ${a.choiceMarks}.`,
    })
  return out.sort((x, y) => y.size - x.size).map((x) => x.text)
}
