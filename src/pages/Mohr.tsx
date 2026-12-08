import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronDown, ChevronUp, FileText } from 'lucide-react'
import { Markdown } from '../components/Markdown'
import { Chip, DifficultyDots, PageHeader, btn } from '../components/ui'
import { MOHR_PRACTICE, MOHR_PYQ, type MohrProblem } from '../content/mohr'
import { getPaper } from '../content/papers'
import { mohrSteps, type MohrFigure, type MohrProblemData } from '../lib/mohrSteps'
import { MohrDiagram, StressElements } from '../diagrams/MohrDiagram'

const METHOD = String.raw`1. **Read** $\sigma_x,\ \sigma_y,\ \tau_{xy}$ with signs: tension $+$; $\tau_{xy}>0$ acts in $+y$ on the $+x$ face. Draw the element.
2. **Plot** point x at $\sigma=\sigma_x$ and point y at $\sigma=\sigma_y$, each $\lvert\tau_{xy}\rvert$ off the axis, by the rule *a shear that turns the element clockwise is plotted up*. With $\tau_{xy}>0$ the x face turns counterclockwise (x plotted below) and the y face clockwise (y above). Join x and y: a diameter.
3. **Centre** $C=\dfrac{\sigma_x+\sigma_y}{2}$, **radius** $R=\sqrt{\left(\dfrac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}$.
4. **Principal stresses** $\sigma_{1,2}=C\pm R$ (where the circle cuts the σ-axis; no shear there).
5. **Principal planes**: $\tan2\theta_p=\dfrac{2\tau_{xy}}{\sigma_x-\sigma_y}$; the arc from x to $\sigma_1$ on the circle is $2\theta_1$, in the same sense on the element.
6. **Maximum in-plane shear** $\tau_{max}=R$ on planes at $45°$ to the principal planes, with $\sigma=C$ on them.
7. **Any plane at θ**: turn the diameter $2\theta$ the same way; or use $\sigma_{x'}=C+\tfrac{\sigma_x-\sigma_y}{2}\cos2\theta+\tau_{xy}\sin2\theta$, $\tau_{x'y'}=-\tfrac{\sigma_x-\sigma_y}{2}\sin2\theta+\tau_{xy}\cos2\theta$.
8. **Absolute maximum shear** (plane stress, $\sigma_3=0$): the largest of $R$, $\lvert\sigma_1\rvert/2$, $\lvert\sigma_2\rvert/2$.

**Rule of thumb:** *angles double on the circle*, and $\sigma_x+\sigma_y=\sigma_1+\sigma_2$ on every element (a free check).`

function Figure({ fig, data }: { fig: MohrFigure; data: MohrProblemData }) {
  return (
    <figure className="mt-3 rounded-lg border border-rule bg-surface px-2 py-3">
      {fig.type === 'mohr' ? (
        <MohrDiagram s={data.s} unit={data.unit} rotate={fig.rotate} threeD={fig.threeD} label={fig.caption} />
      ) : (
        <StressElements items={fig.items} unit={data.unit} label={fig.caption} />
      )}
      <figcaption className="mt-2 px-2 text-[12.5px] text-ink-2">{fig.caption}</figcaption>
    </figure>
  )
}

function ProblemCard({ p, open, onToggle, number }: { p: MohrProblem; open: boolean; onToggle: () => void; number: number }) {
  const steps = useMemo(() => (open ? mohrSteps(p.data) : []), [open, p])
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
          {(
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

export function MohrPage() {
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') === 'practice' ? 'practice' : 'pyq'
  const list = tab === 'practice' ? MOHR_PRACTICE : MOHR_PYQ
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
      <PageHeader eyebrow="Unit 2 · plane stress transformation" title="Mohr’s circle, step by step">
        Every past-year plane-stress question solved on Mohr’s circle and checked with the transformation equations: plotting the points, centre and radius,
        principal stresses and planes, maximum shear, any inclined plane, rotated elements and the absolute maximum shear. Then practice problems covering every sign case.
      </PageHeader>
      <div className="mb-6 rounded-xl border border-rule bg-surface px-5 py-4">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-2">The method</div>
        <Markdown tight>{METHOD}</Markdown>
      </div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Chip active={tab === 'pyq'} onClick={() => setParams({})}>
          Past-year questions ({MOHR_PYQ.length})
        </Chip>
        <Chip active={tab === 'practice'} onClick={() => setParams({ tab: 'practice' })}>
          Practice examples ({MOHR_PRACTICE.length})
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
