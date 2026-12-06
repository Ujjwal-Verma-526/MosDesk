import type { ComponentType } from 'react'
import { BookFigure } from './book'
import type { DiagramMeta } from '../content/types'

export interface DiagramEntry {
  meta: DiagramMeta
  Render: ComponentType
}

type Def = Omit<DiagramMeta, 'id'> & { Render: ComponentType }

/** A figure cropped from Pytel (public/book/<file>.png), cited by its book figure number. */
function book(file: string, title: string, topicId: string, bookFigure: string, caption: string): Def {
  return { title, topicId, kind: 'book', caption, bookFigure, Render: () => <BookFigure file={file} alt={caption} /> }
}

const defs: Record<string, Def> = {
  'internal-deformations': book('fig-1-4', 'Deformations produced by P, V, T and M', 'u1-axial-stress', 'Pytel Fig. 1.4', 'Deformations produced by the components of the internal force and couple: elongation, shear, twisting and bending.'),
  'stress-components': book('fig-1-5', 'Normal and shear stress at a point', 'u1-axial-stress', 'Pytel Fig. 1.5', 'Normal and shear stress acting on a cross section at point O.'),
  'axial-load': book('fig-1-6', 'A bar loaded axially', 'u1-axial-stress', 'Pytel Fig. 1.6', 'A bar loaded axially by a uniformly distributed load and by a statically equivalent centroidal force P = pA.'),
  'strip-stress': book('fig-1-7', 'Stress in a strip under a concentrated load', 'u1-axial-stress', 'Pytel Fig. 1.7', 'Normal stress distribution in a strip caused by a concentrated load, at 0.5b, 1.5b and 2.5b from the load.'),
  'grooved-bar': book('fig-1-8', 'Stress in a grooved bar', 'u1-axial-stress', 'Pytel Fig. 1.8', 'Normal stress distribution in a grooved bar: the disturbance stays near the groove.'),
  'inclined-plane': book('fig-1-9', 'Stresses on an inclined section', 'u1-axial-stress', 'Pytel Fig. 1.9', 'Determining the stresses acting on an inclined section of an axially loaded bar.'),
  'complementary-stress': book('fig-1-10', 'Complementary stresses', 'u1-axial-stress', 'Pytel Fig. 1.10', 'Stresses acting on two mutually perpendicular inclined sections of a bar.'),
  'sp-bar-segments': book('sp-1-1', 'Stepped bar: loads, FBDs and axial force diagram', 'u1-axial-stress', 'Pytel Sample Problem 1.1', 'A stepped bar with three axial loads, the free-body diagrams of the cut segments and the axial force diagram.'),
}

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
