import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronUp, FileText } from 'lucide-react'
import { Markdown } from '../components/Markdown'
import { Chip, PageHeader, btn } from '../components/ui'
import { DERIVATIONS, type DerivationGroup } from '../content/derivations'
import { getPaper, partsOf } from '../content/papers'

function findPart(paperId: string, partId: string) {
  const paper = getPaper(paperId)
  const part = paper ? partsOf(paper).find((p) => p.id === partId) : undefined
  return { paper, part }
}

function DerivationCard({ d, number, open, onToggle }: { d: DerivationGroup; number: number; open: boolean; onToggle: () => void }) {
  const [pick, setPick] = useState(0)
  const chosen = d.asked[pick]
  const { paper, part } = findPart(chosen.paperId, chosen.partId)
  const askedIn = d.asked.map((a) => `${getPaper(a.paperId)?.session ?? a.paperId} ${a.q}`).join(' · ')
  return (
    <article id={d.id} className="scroll-mt-24 rounded-xl border border-rule bg-surface">
      <button className="flex w-full items-start gap-3 px-4 py-3.5 text-left sm:px-5" onClick={onToggle} aria-expanded={open}>
        <span className="num mt-0.5 w-6 shrink-0 text-sm text-muted">{number}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-medium text-ink">
            {d.title}
            <span className="num ml-2 rounded-full bg-sunken px-2 py-0.5 text-[11px] text-ink-2">asked {d.asked.length}×</span>
          </span>
          <span className="mt-0.5 block text-[12.5px] text-muted">{askedIn}</span>
        </span>
        {open ? <ChevronUp size={16} className="mt-1 text-muted" aria-hidden /> : <ChevronDown size={16} className="mt-1 text-muted" aria-hidden />}
      </button>
      {open && (
        <div className="border-t border-rule px-4 py-5 sm:px-6">
          <div className="mb-3 rounded-lg border border-rule bg-paper px-4 py-2">
            <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-2">Result to reach</div>
            <Markdown tight>{`$$${d.result}$$`}</Markdown>
          </div>
          {d.asked.length > 1 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {d.asked.map((a, i) => (
                <Chip key={a.partId} active={i === pick} onClick={() => setPick(i)}>
                  {getPaper(a.paperId)?.session ?? a.paperId} {a.q}
                </Chip>
              ))}
            </div>
          )}
          {part && paper ? (
            <>
              <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-2">
                Question ({paper.title}, {chosen.q}, {part.marks} marks)
              </div>
              <Markdown tight>{part.prompt}</Markdown>
              <div className="mb-1 mt-5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-2">Model answer</div>
              <Markdown>{part.answer}</Markdown>
              <div className="mt-4 rounded-lg border border-rule bg-sunken px-4 py-3">
                <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-2">Marking</div>
                <ul className="list-disc pl-5 text-[13.5px] text-ink-2">
                  {part.scheme.map((s, i) => (
                    <li key={i}>
                      <span className="num">{s.marks}</span> · {s.for}
                    </li>
                  ))}
                </ul>
              </div>
              <Link to={`/papers/${chosen.paperId}?part=${chosen.partId}`} className={`${btn.secondary} mt-3`}>
                <FileText size={14} aria-hidden /> See it in the paper
              </Link>
            </>
          ) : (
            <p className="text-sm text-muted">This part could not be found.</p>
          )}
        </div>
      )}
    </article>
  )
}

export function DerivationsPage() {
  const [open, setOpen] = useState<Set<string>>(() => new Set([DERIVATIONS[0].id]))
  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  const total = DERIVATIONS.reduce((n, d) => n + d.asked.length, 0)
  return (
    <div className="max-w-4xl">
      <PageHeader eyebrow="Past-year questions" title="Derivations">
        Every question in the official papers (2018–2025) that asks you to derive something: {total} questions, {DERIVATIONS.length} derivations. The
        most-asked derivation comes first. Repeats are grouped, so you can switch between each paper's wording and model answer. "Short notes" questions
        are not included.
      </PageHeader>
      <div className="mb-4 flex justify-end gap-2">
        <button className={btn.ghost} onClick={() => setOpen(new Set(DERIVATIONS.map((d) => d.id)))}>
          Open all
        </button>
        <button className={btn.ghost} onClick={() => setOpen(new Set())}>
          Close all
        </button>
      </div>
      <div className="space-y-3">
        {DERIVATIONS.map((d, i) => (
          <DerivationCard key={d.id} d={d} number={i + 1} open={open.has(d.id)} onToggle={() => toggle(d.id)} />
        ))}
      </div>
    </div>
  )
}
