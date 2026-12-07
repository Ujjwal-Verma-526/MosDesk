import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FileText, History, Sparkles, Trash2 } from 'lucide-react'
import { UNITS, topicsOfUnit } from '../content'
import { topicFrequencies } from '../content/papers/analysis'
import { paperScore } from '../content/papers'
import { buildCustomPaper, buildPyqPaper, pyqHits } from '../lib/paperGen'
import { addCustomPaper, removeCustomPaper, useCustomPapers } from '../lib/customPapers'
import { useStore } from '../lib/store'
import { btn } from './ui'

const PICKS_KEY = 'solids-desk:paper-picks'

/** the student's last choice, or null if they have never chosen */
function loadPicks(): string[] | null {
  try {
    const raw = localStorage.getItem(PICKS_KEY)
    return raw ? (JSON.parse(raw) as string[]) : null
  } catch {
    return null
  }
}

/** "Create your own": pick topics, get a predicted practice paper that never uses an official paper. */
export function PaperBuilder() {
  const navigate = useNavigate()
  const customs = useCustomPapers()
  const marks = useStore((s) => s.paperMarks)
  const topicState = useStore((s) => s.topics)
  const covered = useMemo(
    () => UNITS.flatMap((u) => topicsOfUnit(u.id)).filter((t) => topicState[t.id]?.status === 'completed').map((t) => t.id),
    [topicState],
  )
  // first visit: start with the topics marked Completed; after that, remember exactly what the student ticked
  const [picked, setPicked] = useState<string[]>(() => loadPicks() ?? covered)
  const [confirmId, setConfirmId] = useState<string | null>(null)
  const freq = useMemo(() => new Map(topicFrequencies().map((f) => [f.topicId, f])), [])
  const allIds = useMemo(() => UNITS.flatMap((u) => topicsOfUnit(u.id).map((t) => t.id)), [])

  const setPicks = (next: string[]) => {
    setPicked(next)
    try {
      localStorage.setItem(PICKS_KEY, JSON.stringify(next))
    } catch (err) {
      console.error('Could not remember the chosen topics', err)
    }
  }
  const toggle = (id: string) => setPicks(picked.includes(id) ? picked.filter((p) => p !== id) : [...picked, id])
  const toggleUnit = (ids: string[]) => {
    const all = ids.every((i) => picked.includes(i))
    setPicks(all ? picked.filter((p) => !ids.includes(p)) : [...new Set([...picked, ...ids])])
  }
  const asked = (min: number) => allIds.filter((id) => (freq.get(id)?.papers ?? 0) >= min)

  const preview = useMemo(() => buildCustomPaper(picked, 1, 'preview', ''), [picked])

  const pyq = useMemo(() => {
    const hits = pyqHits(picked)
    return { count: hits.length, marks: hits.reduce((s, h) => s + h.part.marks, 0) }
  }, [picked])

  const createPyq = () => {
    const stamp = Date.now()
    const id = `custom-${stamp.toString(36)}`
    const when = new Date(stamp).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true })
    const made = buildPyqPaper(picked, id, when)
    if (!made) return
    addCustomPaper(made.paper)
    navigate(`/papers/${id}`)
  }

  const create = () => {
    const stamp = Date.now()
    const id = `custom-${stamp.toString(36)}`
    const when = new Date(stamp).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true })
    const made = buildCustomPaper(picked, stamp, id, when)
    if (!made) return
    addCustomPaper(made.paper)
    navigate(`/papers/${id}`)
  }

  return (
    <div>
      <section className="rounded-xl border border-rule bg-surface p-5 sm:p-6">
        <h2 className="text-[17px] font-semibold text-ink">Pick the topics, get a predicted paper</h2>
        <p className="mt-1 max-w-3xl text-sm text-ink-2">
          Topics you have marked Completed start ticked; untick any you like, or choose others, not only whole units. The paper follows the Nov/Dec 2025 layout (questions of 10 marks split 3 + 3 + 4, then five 2-mark short notes) and never uses an official paper. Parts come from the predicted papers, worked examples, the question bank and the topic pages, with model answers. Press create again for a different mix.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button type="button" className={btn.secondary} onClick={() => setPicks(covered)} title="Topics you marked Completed">
            My covered topics · {covered.length}
          </button>
          <button type="button" className={btn.secondary} onClick={() => setPicks(asked(2))}>
            Asked in both papers
          </button>
          <button type="button" className={btn.secondary} onClick={() => setPicks(asked(1))}>
            Asked in any paper
          </button>
          <button type="button" className={btn.secondary} onClick={() => setPicks(allIds)}>
            Every topic
          </button>
          <button type="button" className={btn.ghost} onClick={() => setPicks([])}>
            Clear
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {UNITS.map((u) => {
            const ts = topicsOfUnit(u.id)
            const ids = ts.map((t) => t.id)
            const n = ids.filter((i) => picked.includes(i)).length
            return (
              <fieldset key={u.id}>
                <legend className="mb-2 flex w-full items-center gap-3 text-sm font-semibold text-ink">
                  <span className="num">U{u.number}</span>
                  <span className="min-w-0 flex-1 truncate font-medium text-ink-2">{u.title}</span>
                  <span className="num text-xs font-normal text-muted">
                    {n}/{ids.length}
                  </span>
                  <button type="button" onClick={() => toggleUnit(ids)} className="text-xs font-normal text-cool underline-offset-2 hover:underline">
                    {n === ids.length ? 'Clear unit' : 'Select unit'}
                  </button>
                </legend>
                <ul className="grid gap-1.5 sm:grid-cols-2">
                  {ts.map((t) => {
                    const on = picked.includes(t.id)
                    const papers = freq.get(t.id)?.papers ?? 0
                    return (
                      <li key={t.id}>
                        <label className={`flex cursor-pointer items-start gap-2.5 rounded-lg border px-3 py-2 text-[13.5px] transition ${on ? 'border-cool bg-cool-soft text-ink' : 'border-rule bg-paper text-ink-2 hover:border-rule-strong'}`}>
                          <input type="checkbox" checked={on} onChange={() => toggle(t.id)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#e0803a]" />
                          <span className="min-w-0 flex-1">{t.title}</span>
                          {papers > 0 && (
                            <span className={`num shrink-0 rounded-full px-1.5 py-0.5 text-[10.5px] ${papers === 2 ? 'bg-heat/15 text-heat' : 'bg-sunken text-muted'}`} title={`Asked in ${papers} of the 2 official papers`}>
                              {papers}/2
                            </span>
                          )}
                        </label>
                      </li>
                    )
                  })}
                </ul>
              </fieldset>
            )
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-rule pt-4">
          <button type="button" className={btn.primary} onClick={create} disabled={!preview}>
            <Sparkles size={14} aria-hidden /> Create predicted paper
          </button>
          <span className="text-sm text-ink-2">
            {preview
              ? `${picked.length} topic${picked.length === 1 ? '' : 's'}: ${preview.questionCount} question${preview.questionCount === 1 ? '' : 's'}, answer any ${preview.attempt}, ${preview.maxMarks} marks.`
              : 'Pick at least one topic.'}
            {preview && preview.questionCount < 4 && picked.length > 0 ? ' Pick more topics for a fuller paper.' : ''}
          </span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button type="button" className={btn.secondary} onClick={createPyq} disabled={pyq.count === 0}>
            <History size={14} aria-hidden /> Past-year questions only
          </button>
          <span className="text-sm text-ink-2">
            {pyq.count > 0
              ? `Every official question on these topics: ${pyq.count} question${pyq.count === 1 ? '' : 's'}, ${pyq.marks} marks, with the original marks and model answers.`
              : 'No official question has been asked on the topics ticked.'}
          </span>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-3 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-2">Your created papers · {customs.length}</h2>
        {customs.length === 0 ? (
          <p className="text-sm text-muted">Nothing yet. They are saved in this browser (the newest 12 are kept).</p>
        ) : (
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {customs.map((p) => {
              const sc = paperScore(p, marks)
              return (
                <li key={p.id} className="flex flex-col gap-3 rounded-xl border border-rule bg-surface p-5">
                  <Link to={`/papers/${p.id}`} className="flex items-start gap-3 hover:underline">
                    <FileText size={18} className="mt-0.5 shrink-0 text-cool" aria-hidden />
                    <div className="min-w-0">
                      <h3 className="text-[15.5px] font-semibold leading-snug text-ink">{p.title}</h3>
                      <div className="num mt-0.5 text-[11px] uppercase tracking-[0.1em] text-muted">{p.session}</div>
                    </div>
                  </Link>
                  <p className="text-[13px] leading-relaxed text-ink-2">{p.blurb}</p>
                  <div className="mt-auto flex items-center gap-3 text-xs text-muted">
                    <span className="num">{p.format?.maxMarks} marks · 3 h</span>
                    {sc.marked > 0 && (
                      <span className="num text-ink">
                        self-marked {sc.awarded}/{sc.marked}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        if (confirmId === p.id) {
                          removeCustomPaper(p.id)
                          setConfirmId(null)
                        } else setConfirmId(p.id)
                      }}
                      className="ml-auto inline-flex items-center gap-1 rounded-md px-2 py-1 text-muted hover:text-heat"
                    >
                      <Trash2 size={13} aria-hidden /> {confirmId === p.id ? 'Press again to delete' : 'Delete'}
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}
