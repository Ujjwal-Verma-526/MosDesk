import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, FileText } from 'lucide-react'
import { Markdown } from '../components/Markdown'
import { DERIVATIONS, type DerivationGroup } from '../content/derivations'
import { getPaper, partsOf } from '../content/papers'

/* Same look as the Theory tab of a topic page (TopicPage.tsx): dark hero, numbered collapsible sections, "On this page" rail. */
const SECTION_COLOURS = ['#e0803a', '#2aa4ad', '#e0577b', '#8d6bd1', '#4a86d8', '#3fa56b']

const sessionOf = (paperId: string) => getPaper(paperId)?.session ?? paperId
const TOTAL = DERIVATIONS.reduce((n, d) => n + d.asked.length, 0)
const PAPERS_WITH = new Set(DERIVATIONS.flatMap((d) => d.asked.map((a) => a.paperId)))

const TAKEAWAYS = [
  `Euler's buckling load for a pin-ended column was asked in four of the six papers (2018, 2019, 2023, 2024). Learn it first.`,
  `Every derivation in these papers is worth 4 marks. Write the assumptions, a labelled figure, the steps and a boxed result.`,
  `Nov 2023 asked five derivations (bending, cantilever slope, torsion, Euler, thick cylinder), so a paper can be half derivations.`,
  `Nov 2022 and Dec 2025 asked no derivation. Nov 2022 asked "short notes" on bending and torsion instead, and those notes are derivations 2 and 3 in shorter form.`,
]

function SectionBody({ d }: { d: DerivationGroup }) {
  const [pick, setPick] = useState(0)
  const chosen = d.asked[pick]
  const paper = getPaper(chosen.paperId)
  const part = paper ? partsOf(paper).find((p) => p.id === chosen.partId) : undefined
  return (
    <div className="border-t border-rule px-5 pb-7 pt-5 sm:px-7">
      <div className="mb-4 rounded-lg border border-[var(--sec)]/40 bg-sunken px-4 py-2">
        <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--sec)]">Result to reach</div>
        <Markdown tight>{`$$${d.result}$$`}</Markdown>
      </div>
      {d.asked.length > 1 && (
        <div className="mb-4 flex flex-wrap items-center gap-2 text-[12.5px]">
          <span className="text-muted">Model answer from:</span>
          {d.asked.map((a, i) => (
            <button
              key={a.partId}
              onClick={() => setPick(i)}
              aria-pressed={i === pick}
              className={`num rounded-full border px-2.5 py-0.5 text-[11.5px] transition ${
                i === pick ? 'border-[var(--sec)] bg-[var(--sec)] text-white' : 'border-rule text-ink-2 hover:border-rule-strong'
              }`}
            >
              {sessionOf(a.paperId)} · {a.q}
            </button>
          ))}
        </div>
      )}
      {part && paper ? (
        <>
          <div className="mb-4 rounded-lg border-l-2 border-[var(--sec)] bg-paper px-4 py-2.5">
            <div className="num mb-0.5 text-[11px] uppercase tracking-[0.1em] text-muted">
              {paper.session} · {chosen.q} · {part.marks} marks
            </div>
            <Markdown tight>{part.prompt}</Markdown>
          </div>
          <Markdown>{part.answer}</Markdown>
          <div className="mt-5 rounded-lg border border-rule bg-sunken px-4 py-3">
            <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-2">How the marks split</div>
            <ul className="list-disc space-y-0.5 pl-5 text-[13.5px] text-ink-2">
              {part.scheme.map((s, i) => (
                <li key={i}>
                  <span className="num">{s.marks}</span> · {s.for}
                </li>
              ))}
            </ul>
          </div>
          <Link to={`/papers/${chosen.paperId}?part=${chosen.partId}`} className="mt-3 inline-flex items-center gap-1 text-[12.5px] text-ink-2 hover:text-ink">
            <FileText size={13} aria-hidden /> See it in the full paper
          </Link>
        </>
      ) : (
        <p className="text-sm text-muted">This part could not be found.</p>
      )}
    </div>
  )
}

export function DerivationsPage() {
  const [open, setOpen] = useState<Set<string>>(() => new Set([DERIVATIONS[0].id]))
  const allOpen = open.size === DERIVATIONS.length
  const toggle = (id: string) =>
    setOpen((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })

  return (
    <div>
      <header className="relative mb-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1517] p-6 text-white shadow-[0_20px_60px_-24px_rgba(0,0,0,0.7)] sm:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.13]"
          style={{
            backgroundImage: 'linear-gradient(rgba(92,194,200,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(92,194,200,.6) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            maskImage: 'radial-gradient(ellipse at 90% 0%, black, transparent 65%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 90% 0%, black, transparent 65%)',
          }}
        />
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 h-[300px] w-[300px] rounded-full bg-[#e0803a]/20 blur-3xl" />
        <span aria-hidden className="num pointer-events-none absolute -bottom-10 right-4 select-none text-[170px] font-bold leading-none text-white/[0.05]">
          ∫
        </span>
        <div className="relative">
          <div className="num mb-3 text-[11px] uppercase tracking-[0.14em] text-[#e0a06a]">Past-year questions · official papers 2018–2025</div>
          <h1 className="max-w-3xl text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-[38px]">Derivations</h1>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-white/70">
            Every question that asked you to derive something: {TOTAL} questions from {PAPERS_WITH.size} papers, which come down to {DERIVATIONS.length}{' '}
            derivations. The most-asked comes first. Where a derivation repeats, switch between each paper's wording and model answer.
          </p>
          <div className="mt-4 flex max-w-3xl flex-wrap items-center gap-x-2 gap-y-1.5 text-[12.5px]">
            <span className="inline-flex items-center gap-1 font-medium text-white/80">
              <FileText size={13} aria-hidden /> Asked in papers:
            </span>
            {DERIVATIONS.flatMap((d) =>
              d.asked.map((a) => (
                <Link
                  key={a.partId}
                  to={`/papers/${a.paperId}?part=${a.partId}`}
                  className="num rounded-full border border-[#e0803a]/40 bg-[#e0803a]/10 px-2 py-0.5 text-[11.5px] text-[#f0b98a] transition hover:bg-[#e0803a]/25"
                >
                  {sessionOf(a.paperId)} · {a.q}
                </Link>
              )),
            )}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_240px]">
        <div className="min-w-0 space-y-3">
          <div className="flex justify-end">
            <button className="text-xs text-muted hover:text-ink" onClick={() => setOpen(allOpen ? new Set() : new Set(DERIVATIONS.map((d) => d.id)))}>
              {allOpen ? 'Collapse all' : 'Expand all'}
            </button>
          </div>
          {DERIVATIONS.map((d, i) => {
            const isOpen = open.has(d.id)
            const colour = SECTION_COLOURS[i % SECTION_COLOURS.length]
            return (
              <section
                key={d.id}
                style={{ '--sec': colour } as CSSProperties}
                id={`sec-${d.id}`}
                className={`relative scroll-mt-32 overflow-hidden rounded-xl border bg-surface transition-shadow ${isOpen ? 'border-rule-strong shadow-[var(--shadow)]' : 'border-rule hover:border-rule-strong'}`}
              >
                <span aria-hidden className={`absolute inset-y-0 left-0 w-1 bg-[var(--sec)] transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0'}`} />
                <button onClick={() => toggle(d.id)} aria-expanded={isOpen} className="flex w-full items-center gap-3 px-5 py-3.5 text-left">
                  <span
                    className={`num flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-semibold transition-colors ${isOpen ? 'bg-[var(--sec)] text-white' : 'bg-sunken text-[var(--sec)]'}`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h2 className="flex-1 text-[16.5px] font-semibold tracking-[-0.005em] text-ink">{d.title}</h2>
                  <span className="num rounded border border-rule px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-ink-2">
                    asked {d.asked.length}×
                  </span>
                  <ChevronDown size={16} className={`text-muted transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} aria-hidden />
                </button>
                <div className="collapse-grid" data-open={isOpen} inert={!isOpen}>
                  <div className="collapse-inner"><SectionBody d={d} /></div>
                </div>
              </section>
            )
          })}

          <section className="mt-8 rounded-xl border border-heat/40 bg-heat-soft/50 px-5 py-5">
            <h2 className="mb-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-heat">Exam takeaways</h2>
            <ol className="space-y-2">
              {TAKEAWAYS.map((k, i) => (
                <li key={k} className="flex gap-3 text-[14.5px] leading-relaxed text-ink">
                  <span className="num mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-heat text-[10.5px] font-semibold text-white">{i + 1}</span>
                  <span>{k}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="hidden xl:block">
          <div className="sticky top-20 space-y-1">
            <div className="num mb-2 text-[10px] uppercase tracking-[0.14em] text-muted">On this page</div>
            {DERIVATIONS.map((d) => (
              <button
                key={d.id}
                onClick={() => {
                  setOpen((o) => new Set(o).add(d.id))
                  requestAnimationFrame(() => document.getElementById(`sec-${d.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
                }}
                className="block w-full truncate rounded px-2 py-1 text-left text-[12.5px] text-ink-2 hover:bg-sunken hover:text-ink"
              >
                {d.title}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
