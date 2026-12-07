import { EXAMPLES, QUESTIONS, TOPICS, UNITS, getTopic } from '../content'
import { PAPERS } from '../content/papers'
import { topicFrequencies } from '../content/papers/analysis'
import type { Paper, PaperFormat, PaperPart, PaperQuestion, Topic } from '../content/types'

/**
 * Builds a practice paper from the topics the student picks. It never uses an official paper: the parts come
 * from the predicted papers, the worked examples, the question bank, and short notes taken from the topic pages.
 * Layout follows Nov/Dec 2025: questions of 10 marks split 3 + 3 + 4, an optional last question of five
 * 2-mark short notes, and the student answers about two thirds of the questions.
 */

interface Cand {
  topicId: string
  kind: 'theory' | 'numerical'
  /** 0 predicted part, 1 worked example, 2 question bank, 3 derived from the topic page */
  tier: 0 | 1 | 2 | 3
  prompt: string
  answer: string
  basis: string
  /** predicted parts keep their own marking scheme when the marks of the slot match */
  marks?: number
  scheme?: PaperPart['scheme']
  uid: string
}

/** small seeded random generator so a paper is reproducible from its seed */
function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffle<T>(items: T[], rand: () => number): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** keeps whole paragraphs up to about `limit` characters, so markdown blocks are never cut in half */
function trimBody(body: string, limit = 800): string {
  const paras = body.split(/\n{2,}/)
  let out = ''
  let cut = false
  for (const p of paras) {
    if (out && out.length + p.length > limit) {
      cut = true
      break
    }
    out += (out ? '\n\n' : '') + p
  }
  return cut ? `${out}\n\n*Trimmed here: the topic page has the full section.*` : out
}

/** question-bank prompts sometimes end with "(Nov/Dec 2025 Q6(i), 2 marks)": drop it, the paper sets its own marks */
const stripSource = (prompt: string) => prompt.replace(/\s*\([^()]*(?:Nov|Dec|20\d\d)[^()]*(?:\([^()]*\)[^()]*)*\)\s*$/, '').trim()
const cleanTitle = (t: string) => t.replace(/\s*\(§[^)]*\)\s*$/, '').trim()
const looksNumerical = (prompt: string) => /(calculate|find|determine|compute|how many|estimate|plot)/i.test(prompt) && /\d/.test(prompt)

function candidatesOf(topic: Topic): Cand[] {
  const out: Cand[] = []
  for (const paper of PAPERS) {
    if (paper.kind !== 'predicted') continue
    for (const q of paper.questions) {
      for (const part of q.orPart ? [...q.parts, q.orPart] : q.parts) {
        if (!part.topicIds.includes(topic.id)) continue
        out.push({
          topicId: topic.id,
          kind: looksNumerical(part.prompt) ? 'numerical' : 'theory',
          tier: 0,
          prompt: stripSource(part.prompt),
          answer: part.answer,
          basis: `${paper.title}, Q${q.number}`,
          marks: part.marks,
          scheme: part.scheme,
          uid: `p:${part.id}`,
        })
      }
    }
  }
  for (const ex of EXAMPLES.filter((e) => e.topicId === topic.id)) {
    const steps = ex.steps.map((s) => `**${s.label}.** ${s.work}`).join('\n\n')
    out.push({
      topicId: topic.id,
      kind: 'numerical',
      tier: 1,
      prompt: stripSource(ex.statement),
      answer: `**Approach.** ${ex.approach}\n\n${steps}\n\n**Answer:** ${ex.answer}`,
      basis: 'a worked example',
      uid: `e:${ex.id}`,
    })
  }
  for (const q of QUESTIONS.filter((x) => x.topicId === topic.id && x.type !== 'mcq' && x.type !== 'diagram')) {
    out.push({ topicId: topic.id, kind: q.type === 'numerical' ? 'numerical' : 'theory', tier: 2, prompt: stripSource(q.prompt), answer: q.solution, basis: 'the question bank', uid: `q:${q.id}` })
  }
  out.push({
    topicId: topic.id,
    kind: 'theory',
    tier: 3,
    prompt: `Write a short note on **${cleanTitle(topic.title)}**.`,
    answer: `${topic.summary}\n\n${topic.keyPoints.map((k) => `- ${k}`).join('\n')}`,
    basis: 'the topic page',
    uid: `t:${topic.id}`,
  })
  for (const sec of topic.sections) {
    out.push({
      topicId: topic.id,
      kind: 'theory',
      tier: 3,
      prompt: `Explain ${cleanTitle(sec.title)}.`,
      answer: trimBody(sec.body),
      basis: 'the topic page',
      uid: `s:${topic.id}:${sec.id}`,
    })
  }
  return out
}

/** marks split for a part, since only predicted parts come with their own */
function schemeFor(kind: Cand['kind'], marks: number): PaperPart['scheme'] {
  if (kind === 'numerical') {
    if (marks <= 2) return [{ marks: marks - 1, for: 'Correct formula and working' }, { marks: 1, for: 'Final answer with its unit' }]
    return [
      { marks: 1, for: 'Formula and the data written down' },
      { marks: marks - 2, for: 'Correct substitution and working' },
      { marks: 1, for: 'Final answer with its unit' },
    ]
  }
  if (marks <= 2) return [{ marks, for: 'Two or three correct key points' }]
  return [
    { marks: marks - 1, for: 'The key points of the model answer, credited point by point' },
    { marks: 1, for: 'Clear structure, a sketch or an example' },
  ]
}

export interface GeneratedPaper {
  paper: Paper
  questionCount: number
  attempt: number
  maxMarks: number
}

/** Why a paper cannot be built, or its shape; `null` when no topics are chosen. */
export function buildCustomPaper(topicIds: string[], seed: number, id: string, createdAt: string): GeneratedPaper | null {
  const topics = topicIds.map((t) => getTopic(t)).filter((t): t is Topic => t !== undefined)
  if (topics.length === 0) return null
  const rand = rng(seed)
  const freq = new Map(topicFrequencies().map((f) => [f.topicId, f]))
  const order = new Map(TOPICS.map((t, i) => [t.id, i]))
  const priority = (t: Topic) => (freq.get(t.id)?.papers ?? 0) * 100 + (freq.get(t.id)?.totalMarks ?? 0) * 4 + rand() * 25

  /* queue per topic: best source first, random inside a source */
  const queues = new Map<string, Cand[]>()
  for (const t of topics) {
    const all = candidatesOf(t)
    queues.set(t.id, [0, 1, 2, 3].flatMap((tier) => shuffle(all.filter((c) => c.tier === tier), rand)))
  }
  const byPriority = [...topics].sort((a, b) => priority(b) - priority(a))
  /** takes the next candidate round-robin across topics, most likely-asked topics first */
  const draw = (accept: (c: Cand) => boolean, n: number, used: Set<string>): Cand[] => {
    const out: Cand[] = []
    let progressed = true
    while (out.length < n && progressed) {
      progressed = false
      for (const t of byPriority) {
        if (out.length >= n) break
        const q = queues.get(t.id) ?? []
        const i = q.findIndex((c) => !used.has(c.uid) && accept(c))
        if (i >= 0) {
          used.add(q[i].uid)
          out.push(q[i])
          progressed = true
        }
      }
    }
    return out
  }

  const used = new Set<string>()
  const total = [...queues.values()].reduce((s, q) => s + q.length, 0)
  const derivedTotal = [...queues.values()].reduce((s, q) => s + q.filter((c) => c.tier === 3).length, 0)
  // a last question of five short notes, as in the 2025 paper, when there is enough material
  const withNotes = derivedTotal >= 5 && total - 5 >= 9
  const notes = withNotes ? draw((c) => c.tier === 3, 5, used) : []
  const contentQuestions = Math.min(5 + (withNotes ? 0 : 1), Math.max(1, Math.floor((total - notes.length) / 3)))
  const chosen = draw(() => true, contentQuestions * 3, used)
  const usable = Math.floor(chosen.length / 3)
  const trimmed = chosen.slice(0, usable * 3).sort((a, b) => (order.get(a.topicId) ?? 0) - (order.get(b.topicId) ?? 0))
  const hasNotes = withNotes && notes.length === 5 && usable >= 1

  const toPart = (c: Cand, label: string, marks: number, partId: string): PaperPart => ({
    id: partId,
    label,
    marks,
    prompt: c.prompt,
    topicIds: [c.topicId],
    answer: c.answer,
    scheme: c.scheme && c.marks === marks ? c.scheme : schemeFor(c.kind, marks),
    basis: c.basis,
  })

  const questions: PaperQuestion[] = []
  for (let n = 0; n < usable; n++) {
    const trio = trimmed.slice(n * 3, n * 3 + 3)
    // the numerical part takes the 4-mark slot
    const numIdx = trio.findIndex((c) => c.kind === 'numerical')
    const four = numIdx >= 0 ? trio.splice(numIdx, 1)[0] : (trio.pop() as Cand)
    const [a, b] = trio
    questions.push({
      number: n + 1,
      parts: [toPart(a, 'a', 3, `${id}-q${n + 1}a`), toPart(b, 'b', 3, `${id}-q${n + 1}b`), toPart(four, 'c', 4, `${id}-q${n + 1}c`)],
    })
  }
  if (hasNotes) {
    const number = questions.length + 1
    questions.push({
      number,
      parts: notes.map((c, i) => toPart(c, String.fromCharCode(97 + i), 2, `${id}-q${number}${String.fromCharCode(97 + i)}`)),
    })
  }
  if (questions.length === 0) return null

  const attempt = Math.max(1, Math.round((questions.length * 2) / 3))
  const maxMarks = attempt * 10
  const format: PaperFormat = {
    attempt,
    maxMarks,
    semester: 'Third Semester',
    programme: 'B.Tech.',
    exam: 'END-SEMESTER EXAMINATION',
    course: 'ME-201 MECHANICS OF SOLIDS',
    note: [
      `Answer any ${attempt === 1 ? 'ONE question' : `${attempt} questions`}.`,
      'Predicted paper built from the topics you chose. It is not an official paper: the parts come from the predicted papers, worked examples, the question bank and the topic pages.',
    ],
  }
  const units = new Set(topics.map((t) => t.unitId))
  const paper: Paper = {
    id,
    kind: 'predicted',
    custom: true,
    topicIds: topics.map((t) => t.id),
    title: `Your predicted paper (${topics.length} topic${topics.length === 1 ? '' : 's'})`,
    session: createdAt,
    blurb: `Built from ${topics.length} topic${topics.length === 1 ? '' : 's'} across ${[...units].map((u) => 'U' + (UNITS.find((x) => x.id === u)?.number ?? '')).join(', ')}.`,
    format,
    questions,
  }
  return { paper, questionCount: questions.length, attempt, maxMarks }
}

/** one past-year part that matches the chosen topics, with the paper it came from */
export interface PyqHit {
  paperTitle: string
  questionNumber: number
  part: PaperPart
}

/** Every part of every official paper that tests at least one of the chosen topics, newest paper first. */
export function pyqHits(topicIds: string[]): PyqHit[] {
  const wanted = new Set(topicIds)
  const hits: PyqHit[] = []
  const official = PAPERS.filter((p) => p.kind === 'official')
  for (const paper of official) {
    for (const q of paper.questions) {
      for (const part of q.orPart ? [...q.parts, q.orPart] : q.parts) {
        if (part.topicIds.some((t) => wanted.has(t))) hits.push({ paperTitle: paper.title, questionNumber: q.number, part })
      }
    }
  }
  return hits
}

/**
 * A paper made only of past-year questions: every official part on the chosen topics, however many there
 * are. Each part keeps its own marks, wording, model answer and marking scheme; the student answers all of them.
 */
export function buildPyqPaper(topicIds: string[], id: string, createdAt: string): GeneratedPaper | null {
  const topics = topicIds.map((t) => getTopic(t)).filter((t): t is Topic => t !== undefined)
  const hits = pyqHits(topics.map((t) => t.id))
  if (hits.length === 0) return null
  const order = new Map(TOPICS.map((t, i) => [t.id, i]))
  const firstTopic = (h: PyqHit) => Math.min(...h.part.topicIds.map((t) => order.get(t) ?? 999))
  // follow the syllabus order, keeping the newest paper first inside a topic (hits are already newest first)
  const sorted = [...hits].sort((a, b) => firstTopic(a) - firstTopic(b))
  const questions: PaperQuestion[] = sorted.map((h, i) => ({
    number: i + 1,
    parts: [{ ...h.part, id: `${id}-${h.part.id}`, label: '', basis: `asked in ${h.paperTitle}, Q${h.questionNumber}${h.part.label ? ` (${h.part.label})` : ''}` }],
  }))
  const maxMarks = questions.reduce((s, q) => s + q.parts[0].marks, 0)
  const format: PaperFormat = {
    attempt: questions.length,
    maxMarks,
    semester: 'Third Semester',
    programme: 'B.Tech.',
    exam: 'PAST-YEAR QUESTIONS',
    course: 'ME-201 MECHANICS OF SOLIDS',
    note: [`Answer all ${questions.length} questions.`, 'Every question is a real past-year part on the topics you chose, with its original marks.'],
  }
  const paper: Paper = {
    id,
    kind: 'predicted',
    custom: true,
    pyq: true,
    topicIds: topics.map((t) => t.id),
    title: `Past-year questions (${topics.length} topic${topics.length === 1 ? '' : 's'})`,
    session: createdAt,
    blurb: `${questions.length} real question${questions.length === 1 ? '' : 's'} from the official papers on ${topics.length} topic${topics.length === 1 ? '' : 's'}, ${maxMarks} marks.`,
    format,
    questions,
  }
  return { paper, questionCount: questions.length, attempt: questions.length, maxMarks }
}
