import { useSyncExternalStore } from 'react'
import type { Paper } from '../content/types'

const KEY = 'solids-desk:custom-papers'
const MAX_KEPT = 12

let papers: Paper[] = load()
const listeners = new Set<() => void>()

function load(): Paper[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Paper[]) : []
  } catch (err) {
    console.error('Could not read your created papers', err)
    return []
  }
}

function commit(next: Paper[]) {
  papers = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch (err) {
    console.error('Could not save your created papers to localStorage', err)
  }
  listeners.forEach((l) => l())
}

export const addCustomPaper = (paper: Paper) => commit([paper, ...papers].slice(0, MAX_KEPT))
export const removeCustomPaper = (id: string) => commit(papers.filter((p) => p.id !== id))
export const getCustomPaper = (id: string) => papers.find((p) => p.id === id)

export function useCustomPapers(): Paper[] {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => papers,
  )
}
