import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronDown, ChevronUp, FileText } from 'lucide-react'
import { Markdown } from '../components/Markdown'
import { Chip, DifficultyDots, PageHeader, btn } from '../components/ui'
import { TORSION_PRACTICE, TORSION_PYQ, type TorsionProblem } from '../content/torsion'
import { getPaper, partsOf } from '../content/papers'
import { torsionSteps, type TorsionFigure, type TorsionProblemData } from '../lib/torsionSteps'
import { ShaftDiagram, ShaftSectionStress } from '../diagrams/ShaftDiagram'

const SI_SHAFT = { T: { unit: 'N·m' }, L: { unit: 'm' }, d: { unit: 'mm', factor: 1000 }, tau: { unit: 'MPa', factor: 1e-6 } }

const METHOD = String.raw`1. **Draw the shaft**: segments, diameters, where it is fixed, and every torque as a vector (right-hand rule).
2. If power is given, **convert it**: $T=P/\omega$, $\omega=2\pi N/60$ (N in rpm) or $2\pi f$ (f in Hz).
3. **Internal torque** in each segment from a free body (cut, keep the side without the unknown wall torque). Both ends fixed? Add **compatibility**: total twist $=0$.
4. **Polar moment**: solid $J=\pi d^4/32$; hollow $J=\pi(d_o^4-d_i^4)/32$.
5. **Stress**: $\tau_{max}=T r/J$ (solid: $16T/\pi d^3$); it is zero at the centre and largest at the surface.
6. **Twist**: $\theta=TL/GJ$ per segment; add them with their signs.
7. **Design**: size for strength and for stiffness, take the larger diameter. **Capacity**: the smaller torque governs.

**The torsion equation:** $\dfrac{T}{J}=\dfrac{\tau}{r}=\dfrac{G\theta}{L}$. Keep units consistent: N, mm, MPa (N/mm²) or N, m, Pa.`

function Figure({ fig, data }: { fig: TorsionFigure; data: TorsionProblemData }) {
  return (
    <figure className="mt-3 rounded-lg border border-rule bg-surface px-2 py-3">
      {fig.type === 'shaft' && data.kind === 'analysis' ? (
        <ShaftDiagram spec={data.spec} show={SI_SHAFT} points={data.names} panels={fig.panels} bare={fig.bare} label={fig.caption} />
      ) : fig.type === 'section' ? (
        <ShaftSectionStress d={fig.d} di={fig.di} T={fig.T} label={fig.caption} />
      ) : null}
      <figcaption className="mt-2 px-2 text-[12.5px] text-ink-2">{fig.caption}</figcaption>
    </figure>
  )
}

function PaperAnswer({ paperId, partId }: { paperId: string; partId: string }) {
  const paper = getPaper(paperId)
  const part = paper ? partsOf(paper).find((p) => p.id === partId) : undefined
  return part ? <Markdown>{part.answer}</Markdown> : null
}

function ProblemCard({ p, open, onToggle, number }: { p: TorsionProblem; open: boolean; onToggle: () => void; number: number }) {
  const steps = useMemo(() => (open && !p.customOnly ? torsionSteps(p.data) : []), [open, p])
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
              <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-2">Solution (from the paper)</div>
              <PaperAnswer paperId={p.paperId} partId={p.partId} />
            </div>
          ) : (
            <>
              <div className="mt-5 space-y-5">
                {steps.map((st, i) => (
                  <section key={i} className="rounded-lg border border-rule bg-paper px-4 py-3.5">
                    <h3 className="mb-2 flex items-baseline gap-2 text-[14px] font-semibold text-ink">
                      <span className="num text-[12px] font-medium text-cool">Step {i + 1}</span>
                      <span className="min-w-0">{st.title}</span>
                    </h3>
                    <Markdown tight>{st.body}</Markdown>
                    {st.figure && <Figure fig={st.figure} data={p.data} />}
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

export function TorsionPage() {
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') === 'practice' ? 'practice' : 'pyq'
  const list = tab === 'practice' ? TORSION_PRACTICE : TORSION_PYQ
  const [open, setOpen] = useState<Set<string>>(() => new Set([params.get('q') ?? list[0].id]))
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
      <PageHeader eyebrow="Unit 4 · torsion of circular shafts" title="Torsion, step by step">
        Solid and hollow circular shafts: every past-year torsion question solved in full (internal torque, J, stress, twist, design and safe torque), then practice
        problems of the same kinds, including stepped, compound and both-ends-fixed shafts. Every number is computed from the formulas.
      </PageHeader>
      <div className="mb-6 rounded-xl border border-rule bg-surface px-5 py-4">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-2">The method</div>
        <Markdown tight>{METHOD}</Markdown>
      </div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Chip active={tab === 'pyq'} onClick={() => setParams({})}>
          Past-year questions ({TORSION_PYQ.length})
        </Chip>
        <Chip active={tab === 'practice'} onClick={() => setParams({ tab: 'practice' })}>
          Practice examples ({TORSION_PRACTICE.length})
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
