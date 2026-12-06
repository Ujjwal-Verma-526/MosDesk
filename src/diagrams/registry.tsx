import type { ComponentType } from 'react'
import { BookFigure } from './book'
import { BeamDiagram, type BeamDiagramProps } from './BeamDiagram'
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

/** A beam drawn and solved by the beam solver (load, SFD, BMD and, with EI, deflection). */
function beam(title: string, topicId: string, caption: string, props: Omit<BeamDiagramProps, 'label'>): Def {
  return { title, topicId, kind: 'computed', caption, Render: () => <BeamDiagram {...props} label={caption} /> }
}

const kN = { F: 'kN', L: 'm' }
const lb = { F: 'lb', L: 'ft' }

const defs: Record<string, Def> = {
  /* ---- Unit 3: shear force and bending moment ---- */
  'beam-types': book('fig-4-1', 'Statically determinate beams', 'u3-sfd-bmd', 'Pytel Fig. 4.1', 'Statically determinate beams: simply supported, cantilever and overhanging.'),
  'sign-conventions': book('fig-4-3', 'Sign conventions for loads, shear force and bending moment', 'u3-sfd-bmd', 'Pytel Fig. 4.3', 'Sign conventions for external loads, shear force and bending moment.'),
  'beam-element': book('fig-4-4', 'Free-body diagram of a beam slice', 'u3-sfd-bmd', 'Pytel Fig. 4.4', 'A simply supported beam under distributed loading and the free-body diagram of an infinitesimal slice.'),
  'beam-ss-udl': beam('Simply supported beam with a UDL', 'u3-sfd-bmd', 'Simply supported beam, 4 m, with 10 kN/m: reactions 20 kN, SFD +20 to −20 kN, BMD a parabola peaking at 20 kN·m.', {
    spec: { length: 4, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 4 }], loads: [{ kind: 'udl', x1: 0, x2: 4, w: 10 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 4, name: 'B' }],
  }),
  'beam-cantilever': beam('Cantilever with partial UDL and tip load', 'u3-sfd-bmd', 'Cantilever, 3 m, built in at A, with 4 kN/m over 0–2 m and 6 kN at the free end B.', {
    spec: { length: 3, supports: [{ kind: 'fixed', x: 0 }], loads: [{ kind: 'udl', x1: 0, x2: 2, w: 4 }, { kind: 'point', x: 3, P: 6 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 3, name: 'B' }],
  }),
  'beam-sp41': beam('Simply supported beam with two point loads', 'u3-sfd-bmd', 'Simply supported beam ABCD, 7 m, with 14 kN at B and 28 kN at C (Pytel Sample Problem 4.1, also Dec 2025 Q3).', {
    spec: { length: 7, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 7 }], loads: [{ kind: 'point', x: 2, P: 14 }, { kind: 'point', x: 5, P: 28 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 2, name: 'B' }, { x: 5, name: 'C' }, { x: 7, name: 'D' }],
  }),
  'beam-sp46': beam('Overhanging beam with two UDLs and a point load', 'u3-sfd-bmd', 'Overhanging beam ABCDE on supports at B and D, with 400 lb/ft on AB, 400 lb at C and 200 lb/ft from C to E (Pytel Sample Problem 4.6).', {
    spec: {
      length: 9,
      supports: [{ kind: 'pin', x: 2 }, { kind: 'roller', x: 7 }],
      loads: [{ kind: 'udl', x1: 0, x2: 2, w: 400 }, { kind: 'point', x: 3, P: 400 }, { kind: 'udl', x1: 3, x2: 9, w: 200 }],
    },
    units: lb,
    points: [{ x: 0, name: 'A' }, { x: 2, name: 'B' }, { x: 3, name: 'C' }, { x: 7, name: 'D' }, { x: 9, name: 'E' }],
  }),
  'beam-q-ss': beam('SS beam: UDL plus central load', 'u3-sfd-bmd', 'Simply supported beam, 6 m, with 10 kN/m and 20 kN at midspan.', {
    spec: { length: 6, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 6 }], loads: [{ kind: 'udl', x1: 0, x2: 6, w: 10 }, { kind: 'point', x: 3, P: 20 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 3, name: 'C' }, { x: 6, name: 'B' }],
  }),
  'beam-q-cant': beam('Cantilever: tip load plus UDL', 'u3-sfd-bmd', 'Cantilever, 2 m, with 5 kN at the free end and 3 kN/m over the whole length.', {
    spec: { length: 2, supports: [{ kind: 'fixed', x: 0 }], loads: [{ kind: 'udl', x1: 0, x2: 2, w: 3 }, { kind: 'point', x: 2, P: 5 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 2, name: 'B' }],
  }),

  /* ---- Unit 1 ---- */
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
