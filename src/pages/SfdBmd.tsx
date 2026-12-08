import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronDown, ChevronUp, FileText } from 'lucide-react'
import { Markdown } from '../components/Markdown'
import { Chip, DifficultyDots, PageHeader, btn } from '../components/ui'
import { PRACTICE_PROBLEMS, PYQ_PROBLEMS, type SfdProblem } from '../content/sfdbmd'
import { getPaper, partsOf } from '../content/papers'
import { stepsFor } from '../lib/beamSteps'
import { BeamDiagram } from '../diagrams/BeamDiagram'

const METHOD = String.raw`1. **Draw the beam** with a letter at every support and load.
2. **Reactions** from $\Sigma M=0$ about one support, then $\Sigma F_y=0$. 
3. **Cut the beam** wherever a load, couple or support occurs. 
4. For every segment write $V(x)$ and $M(x)$ from the **left** part. 
5. Tabulate $V$ and $M$ at every section (note the jumps). 
6. $V=0$ gives the **maximum moment**; $M=0$ gives the **contraflexure**. 
7. Draw: SFD, then BMD, and check they close to zero.

**Rules that save marks.** A point load makes $V$ jump by its size (downward load: down). A UDL makes $V$ a sloping line (slope $-w$) and $M$ a parabola. A couple does not change $V$ but makes $M$ jump (clockwise: up). Where $V=0$, $M$ peaks. $M=0$ at a free end and at a simple support with no couple.`

function PaperAnswer({ paperId, partId }: { paperId: string; partId: string }) {
  const paper = getPaper(paperId)
  const part = paper ? partsOf(paper).find((p) => p.id === partId) : undefined
  if (!part) return null
  return (
    <div className="space-y-3">
      <Markdown>{part.answer}</Markdown>
    </div>
  )
}

function ProblemCard({ p, open, onToggle, number }: { p: SfdProblem; open: boolean; onToggle: () => void; number: number }) {
  const steps = useMemo(() => (open && !p.customOnly ? stepsFor({ spec: p.spec, units: p.units, names: p.names }) : []), [open, p])
  const paper = p.paperId ? getPaper(p.paperId) : undefined
  return (
    <article id={p.id} className="scroll-mt-24 rounded-xl border border-rule bg-surface">
      <button className="flex w-full items-start gap-3 px-4 py-3.5 text-left sm:px-5" onClick={onToggle} aria-expanded={open}>
        <span className="num mt-0.5 w-6 shrink-0 text-sm text-muted">{number}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-medium text-ink">{p.title}</span>
          <span className="mt-0.5 block text-[12.5px] text-muted">{p.skill ?? p.source}</span>
        </span>
        {p.difficulty && <DifficultyDots level={p.difficulty} />}
        {open ? <ChevronUp size={16} className="mt-1 text-muted" aria-hidden /> : <ChevronDown size={16} className="mt-1 text-muted" aria-hidden />}
      </button>

      {open && (
        <div className="border-t border-rule px-4 py-5 sm:px-6">
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-2">Problem</div>
          <Markdown tight>{p.statement}</Markdown>
          <p className="mt-2 text-[12.5px] text-muted">{p.source}</p>
          {p.paperId && p.partId && paper && (
            <Link to={`/papers/${p.paperId}?part=${p.partId}`} className={`${btn.secondary} mt-3`}>
              <FileText size={14} aria-hidden /> See it in {paper.title}
            </Link>
          )}

          {p.customOnly && p.paperId && p.partId ? (
            <div className="mt-5">
              <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-2">Solution</div>
              <p className="mb-2 text-[13px] text-muted">This is a bent bar (an inclined arm and a horizontal beam), so it has an axial force diagram as well. The full solution from the paper:</p>
              <PaperAnswer paperId={p.paperId} partId={p.partId} />
            </div>
          ) : (
            <>
              <div className="mt-5 space-y-5">
                {steps.map((st, i) => (
                  <section key={i} className="rounded-lg border border-rule bg-paper px-4 py-3.5">
                    <h3 className="mb-2 flex items-baseline gap-2 text-[14px] font-semibold text-ink">
                      <span className="num text-[12px] font-medium text-cool">Step {i + 1}</span>
                      <span className="min-w-0">
                        <Markdown tight>{st.title}</Markdown>
                      </span>
                    </h3>
                    <Markdown tight>{st.body}</Markdown>
                    <figure className="mt-3 rounded-lg border border-rule bg-surface px-2 py-3">
                      <BeamDiagram
                        spec={p.spec}
                        units={p.units}
                        points={p.names}
                        panels={st.figure.panels}
                        reactions={st.figure.reactions}
                        cuts={st.figure.cuts}
                        highlight={st.figure.highlight}
                        marks={st.figure.marks}
                        label={st.figure.caption}
                      />
                      <figcaption className="mt-2 px-2 text-[12.5px] text-ink-2">{st.figure.caption}</figcaption>
                    </figure>
                  </section>
                ))}
              </div>
              {p.after && (
                <div className="mt-4 rounded-lg border border-rule bg-sunken px-4 py-3">
                  <Markdown tight>{p.after}</Markdown>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </article>
  )
}

export function SfdBmdPage() {
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') === 'practice' ? 'practice' : 'pyq'
  const list = tab === 'practice' ? PRACTICE_PROBLEMS : PYQ_PROBLEMS
  const [open, setOpen] = useState<Set<string>>(() => new Set([params.get('q') ?? (tab === 'practice' ? PRACTICE_PROBLEMS[0].id : PYQ_PROBLEMS[0].id)]))

  const wanted = params.get('q')
  useEffect(() => {
    if (!wanted) return
    setOpen((prev) => new Set(prev).add(wanted))
    requestAnimationFrame(() => document.getElementById(wanted)?.scrollIntoView({ block: 'start' }))
  }, [wanted, tab])

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  return (
    <div className="max-w-4xl">
      <PageHeader eyebrow="Unit 3 · shear force and bending moment" title="SFD / BMD, step by step">
        Every past-year shear-force and bending-moment question, solved in full detail: the reactions, the equation for every segment, a table of values, the maximum
        moment, the point of contraflexure and the finished diagrams. Then ten practice problems of the same kinds. All numbers are computed from the equations.
      </PageHeader>

      <div className="mb-6 rounded-xl border border-rule bg-surface px-5 py-4">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-2">The method in seven steps</div>
        <Markdown tight>{METHOD}</Markdown>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Chip active={tab === 'pyq'} onClick={() => setParams({})}>
          Past-year questions ({PYQ_PROBLEMS.length})
        </Chip>
        <Chip active={tab === 'practice'} onClick={() => setParams({ tab: 'practice' })}>
          Practice examples ({PRACTICE_PROBLEMS.length})
        </Chip>
        <span className="ml-auto flex gap-2">
          <button className={btn.ghost} onClick={() => setOpen(new Set(list.map((p) => p.id)))}>
            Open all
          </button>
          <button className={btn.ghost} onClick={() => setOpen(new Set())}>
            Close all
          </button>
        </span>
      </div>

      <div className="space-y-3">
        {list.map((p, i) => (
          <ProblemCard key={p.id} p={p} number={i + 1} open={open.has(p.id)} onToggle={() => toggle(p.id)} />
        ))}
      </div>
    </div>
  )
}
