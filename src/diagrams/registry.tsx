import type { ComponentType } from 'react'
import type { DiagramMeta } from '../content/types'

export interface DiagramEntry {
  meta: DiagramMeta
  Render: ComponentType
}

type Def = Omit<DiagramMeta, 'id'> & { Render: ComponentType }

const defs: Record<string, Def> = {}

export const DIAGRAMS: Record<string, DiagramEntry> = Object.fromEntries(
  Object.entries(defs).map(([id, { Render, ...meta }]) => [id, { meta: { id, ...meta }, Render }]),
)

export const KIND_LABEL: Record<DiagramMeta['kind'], string> = {
  computed: 'Computed from the equations',
  recreated: 'Recreated illustration',
  qualitative: 'Qualitative sketch',
  interactive: 'Interactive',
  book: 'Figure from Pytel',
}
