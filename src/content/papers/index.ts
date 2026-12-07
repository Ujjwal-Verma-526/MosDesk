import type { Paper, PaperKind, PaperPart } from '../types'
import { OFFICIAL_PAPERS } from './official'
import { GENERATED_PAPERS } from './generated'
import { PREDICTED_PAPERS } from './predicted'

export { PAPER_HEADER, CO_LABEL } from './scheme'

export const PAPERS: Paper[] = [...OFFICIAL_PAPERS, ...GENERATED_PAPERS, ...PREDICTED_PAPERS]

export const PAPER_KIND_META: Record<PaperKind, { label: string; blurb: string }> = {
  official: {
    label: 'Official paper',
    blurb: 'The real ME-201 end-term papers, transcribed word for word from your scans, with model answers written to the marks.',
  },
  generated: {
    label: 'Generated from the books',
    blurb:
      'Full papers built from the books’ chapters and solved problems, in the layout of the latest official paper.',
  },
  predicted: {
    label: 'Predicted for the end-term',
    blurb:
      'Papers built to mirror the official ones. Each part says which official question it shadows and why it is likely to come up.',
  },
}

const paperById = new Map(PAPERS.map((p) => [p.id, p]))
export const getPaper = (id: string): Paper | undefined => paperById.get(id)
export const papersOfKind = (kind: PaperKind): Paper[] => PAPERS.filter((p) => p.kind === kind)

/** Every part of a paper, including the Q5 "or" alternative. */
export function partsOf(paper: Paper): PaperPart[] {
  return paper.questions.flatMap((q) => (q.orPart ? [...q.parts, q.orPart] : q.parts))
}

/** All paper parts across the desk, with their paper and question, for search and topic links. */
export const PAPER_PARTS = PAPERS.flatMap((paper) =>
  paper.questions.flatMap((q) => (q.orPart ? [...q.parts, q.orPart] : q.parts).map((part) => ({ paper, question: q.number, part }))),
)

/** Label printed before a part, e.g. "(a)"; empty for an OR alternative. */
export const partLabel = (p: PaperPart): string => (p.label && p.label !== 'or' ? `(${p.label})` : '')

/** Which official papers examined a topic, for the topic page. Practice papers are left out: they were not asked. */
export function papersOfTopic(topicId: string): { paper: Paper; question: number; part: PaperPart }[] {
  return PAPER_PARTS.filter((x) => x.paper.kind === 'official' && x.part.topicIds.includes(topicId))
}

/**
 * "Attempt any N" papers: every question is compulsory-looking but only the best `attempt`
 * count. Unmarked questions score 0 and are not counted as marked.
 */
function attemptAnyScore(paper: Paper, marks: Record<string, number>, attempt: number): { awarded: number; marked: number; max: number } {
  const perQuestion = paper.questions.map((q) => {
    const parts = q.orPart ? [...q.parts, q.orPart] : q.parts
    const markedParts = parts.filter((p) => marks[p.id] !== undefined)
    // "Any N parts" questions: only the N best-marked parts count, as the examiner would take them.
    const pick = q.pick ?? paper.format?.partsPerQuestion
    const counted = pick ? [...markedParts].sort((a, b) => marks[b.id] - marks[a.id]).slice(0, pick) : markedParts
    return {
      awarded: counted.reduce((s, p) => s + marks[p.id], 0),
      of: counted.reduce((s, p) => s + p.marks, 0),
      full: pick ? pick * q.parts[0].marks : q.parts.reduce((s, p) => s + p.marks, 0),
    }
  })
  const best = perQuestion
    .filter((q) => q.of > 0)
    .sort((a, b) => b.awarded - a.awarded)
    .slice(0, attempt)
  const questionMax = Math.max(...perQuestion.map((q) => q.full))
  return {
    awarded: best.reduce((s, q) => s + q.awarded, 0),
    marked: best.reduce((s, q) => s + q.of, 0),
    max: questionMax * attempt,
  }
}

/**
 * Self-awarded score for a paper. In a question with an either/or, only the better of the
 * last part and its alternative counts, because a candidate answers one of them.
 */
export function paperScore(paper: Paper, marks: Record<string, number>): { awarded: number; marked: number; max: number } {
  if (paper.format && !paper.pyq) return attemptAnyScore(paper, marks, paper.format.attempt)
  let awarded = 0
  let marked = 0
  let max = 0
  for (const q of paper.questions) {
    const main = q.orPart ? q.parts.slice(0, -1) : q.parts
    for (const p of main) {
      max += p.marks
      if (marks[p.id] !== undefined) {
        awarded += marks[p.id]
        marked += p.marks
      }
    }
    if (q.orPart) {
      const last = q.parts[q.parts.length - 1]
      max += last.marks
      const a = marks[last.id]
      const b = marks[q.orPart.id]
      if (a !== undefined || b !== undefined) {
        awarded += Math.max(a ?? 0, b ?? 0)
        marked += last.marks
      }
    }
  }
  return { awarded, marked, max }
}
