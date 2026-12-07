/**
 * Content model for the Solids Desk (ME-201, Mechanics of Solids).
 *
 * All study material lives in plain TypeScript objects under src/content so it can be
 * corrected or extended without touching UI code. Every item carries a source
 * attribution: either a textbook reference (Pytel, Mechanics of
 * Materials, Cengage, 2nd ed.) or an explicit "generated" / "supplementary" marker.
 *
 * Markdown fields support GitHub-flavoured markdown, $inline$ and $$display$$ KaTeX,
 * callouts written as `> [!DEF] Term`, `> [!EXAM]`, `> [!WARN]`, `> [!NOTE]`, `> [!SUPP]`,
 * and inline diagrams written as `![Caption](diagram:<diagram-id>)`.
 */

export type UnitId = 'u1' | 'u2' | 'u3' | 'u4' | 'u5' | 'u6'

/** How well the textbook covers a syllabus topic. */
export type Coverage = 'full' | 'partial' | 'missing'

/** The five sources this desk may cite, and nothing else (no web material). */
export type BookId = 'pytel' | 'khurmi' | 'gere' | 'ryder' | 'notes'

export interface BookRef {
  /** which source; Pytel when omitted */
  book?: BookId
  chapter: number
  /** e.g. "§25.12.5" */
  section?: string
  /** printed page numbers, e.g. "866–868" */
  pages: string
}

export interface Unit {
  id: UnitId
  number: number
  title: string
  hours: number
  /** syllabus text, verbatim from the official syllabus */
  syllabus: string
  chapterNote: string
  refs: BookRef[]
}

export interface TheorySection {
  id: string
  title: string
  /** markdown */
  body: string
  /** true when the section is NOT from the textbook (gap-filling material) */
  supplementary?: boolean
}

export interface DerivationStep {
  /** KaTeX (display) */
  math: string
  /** why this step is performed — markdown */
  why: string
}

export interface Derivation {
  id: string
  title: string
  /** what we are proving, markdown */
  goal: string
  assumptions?: string[]
  steps: DerivationStep[]
  /** final boxed result, KaTeX */
  result: string
  ref?: BookRef
}

export interface Flashcard {
  id: string
  front: string
  back: string
}

export interface Topic {
  id: string
  unitId: UnitId
  title: string
  /** one-line summary used in lists */
  summary: string
  /** the syllabus phrase(s) this topic answers to */
  syllabusPhrases: string[]
  coverage: Coverage
  coverageNote?: string
  /** examined in an official end-term paper */
  highlighted?: boolean
  refs: BookRef[]
  sections: TheorySection[]
  derivations?: Derivation[]
  /** exam-oriented takeaways; also the topic's revision notes */
  keyPoints: string[]
  misconceptions?: string[]
  flashcards: Flashcard[]
  diagrams?: string[]
}

export type Difficulty = 1 | 2 | 3

export type Source =
  | { kind: 'textbook'; ref: string; page: number; /** Pytel when omitted */ book?: BookId }
  | { kind: 'generated' }

export interface WorkedExample {
  id: string
  topicId: string
  title: string
  source: Source
  difficulty: Difficulty
  /** markdown problem statement (restated in our own words, with the book’s numbers and figure) */
  statement: string
  given: string[]
  find: string[]
  /** principle / formulas used, markdown */
  approach: string
  steps: { label: string; work: string }[]
  answer: string
  concept: string
  observations?: string[]
  /** note on independent re-calculation, e.g. book rounding differences */
  checkNote?: string
  /**
   * Every solution must carry a diagram (free-body, stress element, SFD/BMD, Mohr's circle, ...),
   * written as ![caption](diagram:id) in the solution text. Set this ONLY when a diagram would add
   * nothing (a pure definition); the value is the reason. The validator enforces the rule.
   */
  noDiagram?: string
}

export type QuestionType =
  | 'mcq'
  | 'conceptual'
  | 'short'
  | 'long'
  | 'numerical'
  | 'derivation'
  | 'application'
  | 'diagram'

export interface Question {
  id: string
  topicId: string
  type: QuestionType
  difficulty: Difficulty
  prompt: string
  source: Source
  hints?: string[]
  /** for mcq */
  options?: string[]
  answer?: number
  /** worked solution / model answer (markdown). For MCQs: explanation */
  solution: string
  /** answer printed in the book, when the book gives one */
  bookAnswer?: string
  /**
   * Every solution must carry a diagram (free-body, stress element, SFD/BMD, Mohr's circle, ...),
   * written as ![caption](diagram:id) in the solution text. Set this ONLY when a diagram would add
   * nothing (a pure definition); the value is the reason. The validator enforces the rule.
   */
  noDiagram?: string
}

export interface FormulaVar {
  sym: string
  meaning: string
  unit: string
}

export interface Formula {
  id: string
  topicId: string
  name: string
  latex: string
  vars: FormulaVar[]
  conditions: string
  meaning: string
  important?: boolean
  related?: string[]
  ref?: BookRef
}

export type DiagramKind = 'computed' | 'recreated' | 'qualitative' | 'interactive' | 'book'

export interface DiagramMeta {
  id: string
  title: string
  topicId: string
  kind: DiagramKind
  caption: string
  /** which book figure it corresponds to, if any */
  bookFigure?: string
}

/* ------------------------------------------------------------------------------
 * Exam papers
 * ---------------------------------------------------------------------------- */

/** Course outcomes as tagged on the official paper. */
export type CO = 'CO-1' | 'CO-2' | 'CO-3' | 'CO-4' | 'CO-5' | 'CO-6'

export type PaperKind = 'official' | 'generated' | 'predicted'

export interface PaperPart {
  id: string
  /** "a", "b", "c" — or "or" for the alternative of an either/or part */
  label: string
  marks: number
  /** course outcome as printed on the paper; omitted when the paper prints no CO tags (May 2023) */
  co?: CO
  /** Bloom level as printed on the paper, e.g. "L3"; omitted when the paper prints none */
  level?: 'L1' | 'L2' | 'L3' | 'L4' | 'L5' | 'L6'
  /** question text, markdown */
  prompt: string
  /** topics this part examines (links into the study material) */
  topicIds: string[]
  /** model answer, markdown — written to the length the marks deserve */
  answer: string
  /** how the marks split, e.g. ["1 — statement of …", "2 — derivation …"]; must sum to `marks` */
  scheme: { marks: number; for: string }[]
  /** generated papers: the Pytel section/example the part was built from */
  bookRef?: string
  /** predicted papers: which official question this mirrors and why */
  alignsWith?: string
  /** papers the student created: where the part was built from, e.g. "a worked example" */
  basis?: string
  /**
   * Every solution must carry a diagram (free-body, stress element, SFD/BMD, Mohr's circle, ...),
   * written as ![caption](diagram:id) in the solution text. Set this ONLY when a diagram would add
   * nothing (a pure definition); the value is the reason. The validator enforces the rule.
   */
  noDiagram?: string
}

export interface PaperQuestion {
  number: number
  parts: PaperPart[]
  /** an "or" alternative that replaces the LAST part */
  orPart?: PaperPart
  /** "answer any N parts of this question" (for example four of six short notes); the N best-marked parts count */
  pick?: number
}

/**
 * A paper whose layout differs from the November 2024 scheme (e.g. Nov 2025: six questions,
 * "attempt any four"). Every ME-201 paper declares its own `format`.
 */
export interface PaperFormat {
  /** how many of the questions a candidate answers; the best ones count */
  attempt: number
  /** marks the paper is out of (attempt × marks per question) */
  maxMarks: number
  /** the instruction lines printed on the paper, word for word */
  note: string[]
  /** course title as printed, when it differs from PAPER_HEADER */
  course?: string
  /** header lines as printed, when they differ from PAPER_HEADER */
  semester?: string
  programme?: string
  exam?: string
  /**
   * "Answer any N parts from each question" (May 2023: any two of three). Every part of a question
   * carries equal marks, only the N best-marked parts count, and `maxMarks` = attempt × N × part marks.
   */
  partsPerQuestion?: number
}

export interface Paper {
  id: string
  kind: PaperKind
  title: string
  /** set only for papers that do not follow the 2024 scheme */
  format?: PaperFormat
  /** one-line description shown in lists */
  blurb: string
  /** e.g. "November 2024" for the official paper */
  session?: string
  questions: PaperQuestion[]
  /** for official papers, where the scan is kept */
  sourceFile?: string
  /** a paper the student created from chosen topics; kept in the browser, not in the content files */
  custom?: boolean
  /** a created paper made only of past-year questions, answered in full; each part keeps its own marks */
  pyq?: boolean
  /** the topics a created paper was built from */
  topicIds?: string[]
}
