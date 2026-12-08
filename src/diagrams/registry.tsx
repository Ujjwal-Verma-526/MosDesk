import type { ComponentType } from 'react'
import { BookFigure } from './book'
import { BeamDiagram, type BeamDiagramProps } from './BeamDiagram'
import { SectionDiagram, type SectionDiagramProps } from './SectionDiagram'
import { shapes } from '../lib/section'
import { ShaftDiagram, ShaftSectionStress, type ShaftDiagramProps } from './ShaftDiagram'
import { RectTorsion } from './sketches'
import { FailureEnvelope, MohrDiagram, StressElements, type MohrProps } from './MohrDiagram'
import { ColumnCurve, ColumnModes } from './ColumnDiagram'
import { RadialStress } from './CylinderDiagram'
import { AxialBar, CrossFrame, EllipseTorsion, RigidBarWires, RingOnCylinder, SquareOrientations } from './axial'
import { Plot } from './Plot'
import { hollowDisc, lame, shrinkFit, solidDisc, uniformStrengthThickness } from '../lib/cylinder'
import { HelicalSpring, LeafSpring, SpiralSpring, SpringSystems } from './springs'
import type { EndCondition } from '../lib/column'
import { principal, transform, type PlaneStress } from '../lib/mohr'
import type { DiagramMeta } from '../content/types'
import { SFD_PROBLEMS } from '../content/sfdbmd'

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

/** A cross-section with its bending and/or shear stress profiles, computed by the section solver. */
function section(title: string, topicId: string, caption: string, props: Omit<SectionDiagramProps, 'label'>): Def {
  return { title, topicId, kind: 'computed', caption, Render: () => <SectionDiagram {...props} label={caption} /> }
}

/** A shaft solved by the shaft solver: segments, applied torques, internal torque and twist. */
const SHAFT_2023 = {
  segments: [{ length: 0.5, d: 0.06, di: 0.044, G: 77e9 }, { length: 0.2, d: 0.06, G: 77e9 }, { length: 0.4, d: 0.03, G: 77e9 }],
  torques: [{ x: 0.7, T: 2000 }, { x: 1.1, T: 250 }],
  fixed: 'left' as const,
}

function shaft(title: string, topicId: string, caption: string, props: Omit<ShaftDiagramProps, 'label'>): Def {
  return { title, topicId, kind: 'computed', caption, Render: () => <ShaftDiagram {...props} label={caption} /> }
}

/** Shear stress across a solid or hollow circular section, τ = Tρ/J (SI: N·m, m → MPa, mm). */
function torsionSection(title: string, topicId: string, caption: string, d: number, T: number, di = 0): Def {
  return { title, topicId, kind: 'computed', caption, Render: () => <ShaftSectionStress d={d} di={di} T={T} label={caption} /> }
}

const SI_SHAFT = { T: { unit: 'N·m' }, L: { unit: 'm' }, d: { unit: 'mm', factor: 1000 }, tau: { unit: 'MPa', factor: 1e-6 } }
const US_SHAFT = { T: { unit: 'lb·ft', factor: 1 / 12 }, L: { unit: 'ft', factor: 1 / 12 }, d: { unit: 'in' }, tau: { unit: 'psi' } }

/** Mohr's circle drawn from the stress (or strain) state. */
function mohr(title: string, topicId: string, caption: string, props: Omit<MohrProps, 'label'>): Def {
  return { title, topicId, kind: 'computed', caption, Render: () => <MohrDiagram {...props} label={caption} /> }
}

/** Stress elements: the given state and the same state on elements rotated by each angle. */
function elements(title: string, topicId: string, caption: string, s: PlaneStress, unit: string, views: { deg: number; title: string }[]): Def {
  const items = views.map((v) => ({ s: v.deg === 0 ? s : transform(s, v.deg), deg: v.deg, title: v.title }))
  return { title, topicId, kind: 'computed', caption, Render: () => <StressElements items={items} unit={unit} label={caption} /> }
}

/** Failure envelopes with principal states (σ1/σY, σ2/σY) marked. */
function envelope(title: string, topicId: string, caption: string, points: { a: number; b: number; name: string }[]): Def {
  return { title, topicId, kind: 'computed', caption, Render: () => <FailureEnvelope points={points} label={caption} /> }
}

const fmt1 = (v: number) => String(Number(v.toFixed(1)))
const P84 = principal({ sx: 30, sy: 60, txy: 40 })
const P85 = principal({ sx: 8000, sy: 4000, txy: 3000 })
const P2024 = principal({ sx: 5, sy: 10, txy: 5 })

/** Buckled mode shapes for the given end conditions. */
function modes(title: string, topicId: string, caption: string, ends: EndCondition[]): Def {
  return { title, topicId, kind: 'computed', caption, Render: () => <ColumnModes ends={ends} label={caption} /> }
}

/** Hand-drawn sketch (no numbers computed in the drawing). */
function sketch(title: string, topicId: string, caption: string, Render: (p: { label: string }) => React.ReactElement): Def {
  return { title, topicId, kind: 'qualitative', caption, Render: () => <Render label={caption} /> }
}

/** Hoop and radial stress through a thick wall with internal pressure p. */
function thickWall(title: string, topicId: string, caption: string, ri: number, ro: number, p: number): Def {
  const L = lame(ri, ro, p)
  return {
    title,
    topicId,
    kind: 'computed',
    caption,
    Render: () => (
      <RadialStress
        rIn={ri}
        rOut={ro}
        pIn={`${p} MPa`}
        curves={[
          { name: 'hoop σ = b/x² + a', f: L.hoop },
          { name: 'radial σr = −p = a − b/x²', f: (x) => -L.pressure(x) },
        ]}
        label={caption}
      />
    ),
  }
}

const OMEGA = (10000 * 2 * Math.PI) / 60
const SOLID = solidDisc({ rho: 7700, omega: OMEGA, nu: 0.3, R: 0.125 })
const HOLE = hollowDisc({ rho: 7700, omega: OMEGA, nu: 0.3, R1: 0.025, R2: 0.125 })
const K243 = { inner: lame(60, 80, 0, 8), outer: lame(80, 100, 8, 0), work: lame(60, 100, 60) }
const K244 = shrinkFit({ ri: 75, rj: 125, ro: 150, pj: 28, E: 200e3 })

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

  /* ---- Unit 3: bending and shear stress ---- */
  'bending-element': book('fig-5-2', 'Deformation of a beam slice in bending', 'u3-bending-stress', 'Pytel Fig. 5.2', 'A beam slice before and after bending: rotation dθ about the neutral axis, radius of curvature ρ.'),
  'section-moduli': book('fig-5-4', 'Section moduli of simple shapes', 'u3-bending-stress', 'Pytel Fig. 5.4', 'Section moduli of a rectangle, solid circle, tube and triangle.'),
  'beam-sp51': beam('SS beam with UDL and point load', 'u3-bending-stress', 'Simply supported beam, 3 m, with 6 kN/m and 15 kN at D (Pytel Sample Problem 5.1).', {
    spec: { length: 3, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 3 }], loads: [{ kind: 'udl', x1: 0, x2: 3, w: 6 }, { kind: 'point', x: 2, P: 15 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 0.8, name: 'B' }, { x: 2, name: 'D' }, { x: 3, name: 'E' }],
  }),
  'beam-sp52': beam('Overhanging beam for the T-section', 'u3-bending-stress', 'Beam on supports at A and B with 400 lb/ft on AB and 1000 lb at the overhang end D (Pytel Sample Problem 5.2).', {
    spec: { length: 14, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 10 }], loads: [{ kind: 'udl', x1: 0, x2: 10, w: 400 }, { kind: 'point', x: 14, P: 1000 }] },
    units: lb,
    points: [{ x: 0, name: 'A' }, { x: 10, name: 'B' }, { x: 14, name: 'D' }],
  }),
  'sec-sp51-d': section('Bending stress on a rectangular section', 'u3-bending-stress', 'Rectangle 120 × 200 mm under M = 16 kN·m: ±20 MPa at the faces.', {
    rects: shapes.rect(120, 200),
    M: 16,
  }),
  'sec-sp51-b': section('Bending stress at a given point', 'u3-bending-stress', 'Rectangle 120 × 200 mm under M = 9.28 kN·m, with the level 25 mm below the top marked.', {
    rects: shapes.rect(120, 200),
    M: 9.28,
    mark: { level: 175, name: '25 mm below top' },
  }),
  'sec-sp52-pos': section('T-section, sagging moment', 'u3-bending-stress', 'T-section (6 × 0.8 in flange, 0.8 × 8 in web) under M = +3200 lb·ft.', {
    rects: shapes.tee(6, 0.8, 0.8, 8),
    L: 'in',
    M: 3200,
    mFactor: 12,
    stressUnit: 'psi',
  }),
  'sec-sp52-neg': section('T-section, hogging moment', 'u3-bending-stress', 'T-section (6 × 0.8 in flange, 0.8 × 8 in web) under M = −4000 lb·ft.', {
    rects: shapes.tee(6, 0.8, 0.8, 8),
    L: 'in',
    M: -4000,
    mFactor: 12,
    stressUnit: 'psi',
  }),
  'sec-sp56': section('Shear stress in a glued rectangular beam', 'u3-bending-stress', 'Rectangle 160 × 240 mm (three glued planks) with V = 24 kN; the upper glue line is marked (Pytel Sample Problem 5.6).', {
    rects: shapes.rect(160, 240),
    V: 24,
    mark: { level: 160, name: 'glue' },
  }),
  'sec-i-q': section('I-section: bending and shear stress', 'u3-bending-stress', 'I-section, flanges 120 × 20 mm, web 160 × 10 mm, with M = 40 kN·m and V = 50 kN.', {
    rects: shapes.eye(120, 20, 10, 160),
    M: 40,
    V: 50,
    mark: { level: 180, name: 'junction' },
  }),
  'sec-channel-q': section('Channel section, opening downward', 'u3-bending-stress', 'Channel: 150 × 15 mm top plate on two 10 × 100 mm legs, under a sagging moment of 6 kN·m.', {
    rects: [
      { b: 10, h: 100, y: 0, x: -70 },
      { b: 10, h: 100, y: 0, x: 70 },
      { b: 150, h: 15, y: 100 },
    ],
    M: 6,
  }),

  /* ---- Unit 3: slope and deflection ---- */
  'elastic-curve': book('fig-6-1', 'The elastic curve', 'u3-deflection', 'Pytel Fig. 6.1', 'Deformation of a beam and of a differential element of its axis: deflection v, slope θ, radius ρ.'),
  'moment-area-1': book('fig-6-4', 'First moment-area theorem', 'u3-moment-area', 'Pytel Fig. 6.4', 'Elastic curve of a beam segment and its M/EI diagram.'),
  'moment-area-2': book('fig-6-5', 'Second moment-area theorem', 'u3-moment-area', 'Pytel Fig. 6.5', 'Tangential deviation t_B/A and the first moment of the M/EI area about B.'),
  'beam-sp63': beam('Deflection of a SS beam with an off-centre load', 'u3-deflection', 'Simply supported beam, 3 m, with 300 N at 2 m and EI = 20.48 kN·m² (Pytel Sample Problems 6.3, 6.5, 6.9).', {
    spec: { length: 3, EI: 20.48e3, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 3 }], loads: [{ kind: 'point', x: 2, P: 300 }] },
    units: { F: 'N', L: 'm' },
    points: [{ x: 0, name: 'A' }, { x: 1, name: 'D' }, { x: 2, name: 'B' }, { x: 3, name: 'C' }],
    panels: ['load', 'bmd', 'defl'],
    deflScale: { factor: 1000, unit: 'mm' },
  }),
  'beam-sp66': beam('Macaulay: overhanging beam', 'u3-deflection', 'Overhanging beam on supports at 0 and 6 m with 400 N/m on 1–4 m and 600 N at E (Pytel Sample Problem 6.6); deflection shown as EIδ.', {
    spec: { length: 8, EI: 1, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 6 }], loads: [{ kind: 'udl', x1: 1, x2: 4, w: 400 }, { kind: 'point', x: 8, P: 600 }] },
    units: { F: 'N', L: 'm' },
    points: [{ x: 0, name: 'A' }, { x: 6, name: 'D' }, { x: 8, name: 'E' }],
    panels: ['load', 'bmd', 'defl'],
    deflScale: { factor: 1, unit: 'EIδ, N·m³' },
  }),
  'beam-q-mac': beam('Macaulay: two point loads', 'u3-deflection', 'Simply supported beam, 6 m, with 40 kN at 2 m and 20 kN at 4 m, EI = 20 000 kN·m².', {
    spec: { length: 6, EI: 2e4, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 6 }], loads: [{ kind: 'point', x: 2, P: 40 }, { kind: 'point', x: 4, P: 20 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 6, name: 'B' }],
    panels: ['load', 'bmd', 'defl'],
    deflScale: { factor: 1000, unit: 'mm' },
  }),
  'beam-q-udl-defl': beam('SS beam with UDL: deflection', 'u3-deflection', 'Simply supported beam, 6 m, with 20 kN/m and EI = 20 000 kN·m².', {
    spec: { length: 6, EI: 2e4, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 6 }], loads: [{ kind: 'udl', x1: 0, x2: 6, w: 20 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 6, name: 'B' }],
    panels: ['load', 'bmd', 'defl'],
    deflScale: { factor: 1000, unit: 'mm' },
  }),
  'beam-q-cant-defl': beam('Cantilever with tip load: deflection', 'u3-moment-area', 'Cantilever, 2 m, with 10 kN at the free end and EI = 20 000 kN·m².', {
    spec: { length: 2, EI: 2e4, supports: [{ kind: 'fixed', x: 0 }], loads: [{ kind: 'point', x: 2, P: 10 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 2, name: 'B' }],
    panels: ['load', 'bmd', 'defl'],
    deflScale: { factor: 1000, unit: 'mm' },
  }),

  /* ---- Unit 3: strain energy and Castigliano ---- */
  'beam-q-u-udl': beam('Strain energy of a SS beam with a UDL', 'u3-castigliano', 'Simply supported beam, 4 m, with 6 kN/m (EI = 2880 kN·m²).', {
    spec: { length: 4, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 4 }], loads: [{ kind: 'udl', x1: 0, x2: 4, w: 6 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 4, name: 'B' }],
    panels: ['load', 'bmd'],
  }),
  'beam-q-cast-half': beam('Cantilever with UDL on the outer half', 'u3-castigliano', 'Cantilever, 4 m, built in at A, with 10 kN/m from mid-length to the free end B; EI = 20 000 kN·m².', {
    spec: { length: 4, EI: 2e4, supports: [{ kind: 'fixed', x: 0 }], loads: [{ kind: 'udl', x1: 2, x2: 4, w: 10 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 4, name: 'B' }],
    panels: ['load', 'bmd', 'defl'],
    deflScale: { factor: 1000, unit: 'mm' },
  }),
  'beam-q-cast-ss': beam('SS beam with UDL: centre deflection', 'u3-castigliano', 'Simply supported beam, 3 m, with 20 kN/m; EI = 2250 kN·m².', {
    spec: { length: 3, EI: 2250, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 3 }], loads: [{ kind: 'udl', x1: 0, x2: 3, w: 20 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 3, name: 'B' }],
    panels: ['load', 'bmd', 'defl'],
    deflScale: { factor: 1000, unit: 'mm' },
  }),

  /* ---- Unit 2: compound stress and strain ---- */
  'stress-element-2d': book('fig-8-8', 'Plane stress element', 'u2-stress-at-point', 'Pytel Fig. 8.8', 'Biaxial (plane) state of stress; stress components shown acting in their positive directions.'),
  'stress-3d': book('fig-8-9', 'Triaxial stress element', 'u2-stress-at-point', 'Pytel Fig. 8.9', 'Triaxial state of stress; stress components shown acting in their positive directions.'),
  'stress-transform': book('fig-8-10', 'Transforming plane stress', 'u2-plane-stress', 'Pytel Fig. 8.10', 'Transforming the state of stress from the xy-planes to the x′y′-planes: original element, rotated element, wedge and its free-body diagram.'),
  'mohr-construction': book('fig-8-13', 'Constructing Mohr’s circle', 'u2-plane-stress', 'Pytel Fig. 8.13', 'Construction of Mohr’s circle from the given stress components.'),
  'mohr-shear-convention': book('fig-8-14', 'Mohr’s circle shear convention', 'u2-plane-stress', 'Pytel Fig. 8.14', 'Convention for plotting shear stress on Mohr’s circle: clockwise moment up, counterclockwise down.'),
  'mohr-use': book('fig-8-15', 'Using Mohr’s circle', 'u2-plane-stress', 'Pytel Fig. 8.15', 'Using Mohr’s circle to transform stress components from the xy-axes to the x′y′-axes.'),
  'mohr-triaxial': book('fig-8-19', 'Mohr’s circles for triaxial stress', 'u2-plane-stress', 'Pytel Fig. 8.19', 'Three principal stresses and the three Mohr’s circles; the largest gives the absolute maximum shear stress.'),
  'rosette-45': book('fig-8-24', '45° strain rosette', 'u2-strain-hooke', 'Pytel Fig. 8.24', '45° strain rosette: gauges a, b, c at 0°, 45° and 90°.'),
  'rosette-60': book('fig-8-25', '60° strain rosette', 'u2-strain-hooke', 'Pytel Fig. 8.25', '60° strain rosette: gauges a, b, c at 0°, 60° and 120°.'),
  'triaxial-hooke': book('fig-2-10', 'Triaxial loading', 'u2-strain-hooke', 'Pytel Fig. 2.10', 'Stresses acting on a material element in triaxial loading.'),
  'shear-deform': book('fig-2-11', 'Shear deformation', 'u2-strain-hooke', 'Pytel Fig. 2.11', 'Deformation of a material element caused by shear stress.'),
  'mohr-failure': book('fig-12-11', 'Mohr’s failure criterion', 'u2-failure', 'Pytel Fig. 12.11', 'Mohr’s failure envelope from the uniaxial tension and compression circles, refined with the torsion circle.'),
  'mohr-sp84': mohr('Mohr’s circle, SP 8.4', 'u2-plane-stress', 'Mohr’s circle for σx = 30, σy = 60, τxy = 40 MPa with the x′y′ diameter for θ = 30° (Pytel Sample Problem 8.4; Nov 2018 Q4 a).', { s: { sx: 30, sy: 60, txy: 40 }, unit: 'MPa', rotate: 30 }),
  'el-sp84': elements('Elements, SP 8.4', 'u2-plane-stress', 'The given element, the element at 30° and the principal element (Pytel Sample Problem 8.4).', { sx: 30, sy: 60, txy: 40 }, 'MPa', [
    { deg: 0, title: 'given' },
    { deg: 30, title: 'at 30°' },
    { deg: P84.theta1, title: `principal, ${fmt1(P84.theta1)}°` },
  ]),
  'mohr-sp85': mohr('Mohr’s circle, SP 8.5', 'u2-plane-stress', 'Mohr’s circle for σx = 8000, σy = 4000, τxy = 3000 psi (Pytel Sample Problem 8.5).', { s: { sx: 8000, sy: 4000, txy: 3000 }, unit: 'psi' }),
  'el-sp85': elements('Principal element, SP 8.5', 'u2-plane-stress', 'The given element and the principal element at 28.2° (Pytel Sample Problem 8.5).', { sx: 8000, sy: 4000, txy: 3000 }, 'psi', [
    { deg: 0, title: 'given' },
    { deg: P85.theta1, title: `principal, ${fmt1(P85.theta1)}°` },
  ]),
  'mohr-sp87': mohr('Mohr’s circle, SP 8.7', 'u2-plane-stress', 'Mohr’s circle for σx = 40, σy = 20, τxy = 16 MPa with the diameter for an element at 50° (Pytel Sample Problem 8.7).', { s: { sx: 40, sy: 20, txy: 16 }, unit: 'MPa', rotate: 50 }),
  'el-sp87': elements('Elements, SP 8.7', 'u2-plane-stress', 'The given element, the principal element at 29.0° and the element at 50° (Pytel Sample Problem 8.7).', { sx: 40, sy: 20, txy: 16 }, 'MPa', [
    { deg: 0, title: 'given' },
    { deg: 29.0, title: 'principal, 29.0°' },
    { deg: 50, title: 'at 50°' },
  ]),
  'mohr-sp88': mohr('Three Mohr’s circles, SP 8.8', 'u2-plane-stress', 'Plane stress σ₁ = 50, σ₂ = 20 ksi (σ₃ = 0): in-plane τmax = 15 ksi, absolute τmax = 25 ksi (Pytel Sample Problem 8.8).', { s: { sx: 50, sy: 20, txy: 0 }, unit: 'ksi', threeD: true }),
  'mohr-q2019': mohr('Mohr’s circle, Nov 2019 Q3 a', 'u2-plane-stress', 'Mohr’s circle for σx = 50, σy = 100, τxy = 25 MPa with the plane at 30° (Nov 2019 Q3 a).', { s: { sx: 50, sy: 100, txy: 25 }, unit: 'MPa', rotate: 30 }),
  'el-q2019': elements('Elements, Nov 2019 Q3 a', 'u2-plane-stress', 'The given element, the element at 30° and the principal element at 67.5° (Nov 2019 Q3 a).', { sx: 50, sy: 100, txy: 25 }, 'MPa', [
    { deg: 0, title: 'given' },
    { deg: 30, title: 'at 30°' },
    { deg: 67.5, title: 'principal, 67.5°' },
  ]),
  'mohr-q2024': mohr('Mohr’s circle, Nov 2024 Q3 b', 'u2-plane-stress', 'Mohr’s circle for σx = 5, σy = 10, τxy = 5 MPa (Nov 2024 Q3 b).', { s: { sx: 5, sy: 10, txy: 5 }, unit: 'MPa' }),
  'el-q2024': elements('Elements, Nov 2024 Q3 b', 'u2-plane-stress', 'The given element, the principal element at 58.3° and the maximum-shear element at 13.3° (Nov 2024 Q3 b).', { sx: 5, sy: 10, txy: 5 }, 'MPa', [
    { deg: 0, title: 'given' },
    { deg: P2024.theta1, title: `principal, ${fmt1(P2024.theta1)}°` },
    { deg: P2024.thetaS, title: `max shear, ${fmt1(P2024.thetaS)}°` },
  ]),
  'mohr-torsion': mohr('Mohr’s circle of pure shear', 'u2-plane-stress', 'Surface of a shaft in torsion: pure shear τ = 6.37 MPa, circle centred at the origin, σ₁,₂ = ±6.37 MPa (Nov 2024 Q4 a).', { s: { sx: 0, sy: 0, txy: 6.37 }, unit: 'MPa' }),
  'el-torsion': elements('Pure shear and its principal element', 'u2-plane-stress', 'Pure shear on the shaft surface and the principal element at 45°: tension along one diagonal, compression along the other (Nov 2024 Q4 a).', { sx: 0, sy: 0, txy: 6.37 }, 'MPa', [
    { deg: 0, title: 'surface element' },
    { deg: 45, title: 'principal, 45°' },
  ]),
  'el-weld': elements('Stresses on the weld', 'u2-stress-at-point', 'Bar stress 8 MPa; the element aligned with the weld normal (30° to the axis) carries σ = 6.0 MPa and τ = 3.46 MPa (Nov 2022 Q4 a).', { sx: 8, sy: 0, txy: 0 }, 'MPa', [
    { deg: 0, title: 'bar axis' },
    { deg: 30, title: 'weld normal, 30°' },
  ]),
  'mohr-q6b': mohr('Mohr’s circle of the xy-stresses', 'u2-strain-hooke', 'σx = 100, σy = 200, τxy = 150 MPa: in-plane principal stresses 308.1 and −8.1 MPa; σz = 300 MPa (Nov 2018 Q6 b).', { s: { sx: 100, sy: 200, txy: 150 }, unit: 'MPa' }),
  'mohr-sp812': mohr('Mohr’s circle for strain, SP 8.12', 'u2-strain-hooke', 'εx = 800, εy = 200, γxy = −600 (×10⁻⁶): principal strains 924.3 and 75.7; diameter for axes at 60° (Pytel Sample Problem 8.12).', { s: { sx: 800, sy: 200, txy: -300 }, unit: '×10⁻⁶', rotate: 60, axes: { s: 'ε', t: 'γ/2' } }),
  'mohr-sp814': mohr('Mohr’s circle for strain, SP 8.14', 'u2-strain-hooke', '45° rosette: εx = 100, εy = −200, γxy/2 = 350 (×10⁻⁶) (Pytel Sample Problem 8.14).', { s: { sx: 100, sy: -200, txy: 350 }, unit: '×10⁻⁶', axes: { s: 'ε', t: 'γ/2' } }),
  'failure-envelopes': envelope('Failure envelopes', 'u2-failure', 'Plane-stress failure envelopes in σ₁/σY–σ₂/σY: Rankine square, Tresca hexagon, von Mises ellipse; pure shear marked.', [{ a: 0.577, b: -0.577, name: 'pure shear (von Mises limit)' }]),
  'failure-sp127': envelope('Limiting torque states', 'u2-failure', '90 mm bar with M = 2.21 kN·m: the state at the Tresca limit (T = 1.82 kN·m) and at the von Mises limit (T = 2.10 kN·m), σY = 40 MPa (Nov 2018 Q5 b).', [
    { a: 35.44 / 40, b: -4.56 / 40, name: 'Tresca limit' },
    { a: 36.74 / 40, b: -5.86 / 40, name: 'von Mises limit' },
  ]),
  'failure-khurmi314': envelope('Shaft state at d = 92.6 mm', 'u2-failure', 'Principal stresses 128 and −32 MPa at d = 92.6 mm, σt = 160 MPa: on the Tresca hexagon, inside the von Mises ellipse (Khurmi Ex 31.4).', [{ a: 0.8, b: -0.2, name: 'd = 92.6 mm' }]),
  'failure-khurmi318': envelope('Thrust plus torsion', 'u2-failure', 'Principal stresses 30 and −120 MPa against σY = 300 MPa: Tresca F.O.S. 2.0, von Mises 2.18 (Khurmi Ex 31.8, corrected).', [{ a: 0.1, b: -0.4, name: '(30, −120) MPa' }]),

  /* ---- Past papers: beams not solved elsewhere ---- */
  'beam-2024': beam('Cantilever with a UDL (Nov 2024 Q2 a)', 'u3-sfd-bmd', 'Cantilever 2 m, built in at the left, free end A, 1 kN/m over the whole length: R = 2 kN, wall moment 2 kN·m.', {
    spec: { length: 2, supports: [{ kind: 'fixed', x: 0 }], loads: [{ kind: 'udl', x1: 0, x2: 2, w: 1 }] },
    units: kN,
    points: [{ x: 0, name: 'wall' }, { x: 2, name: 'A' }],
  }),
  'beam-2024-defl': beam('Cantilever with a UDL: deflection (Nov 2024 Q2 b)', 'u3-deflection', 'The same cantilever with EI = 1.4 kN·m² (10 × 20 mm section, E = 210 GPa assumed): θA = 0.95 rad, yA = 1.43 m by the formulas, far beyond small deflections.', {
    spec: { length: 2, EI: 1.4, supports: [{ kind: 'fixed', x: 0 }], loads: [{ kind: 'udl', x1: 0, x2: 2, w: 1 }] },
    units: kN,
    points: [{ x: 0, name: 'wall' }, { x: 2, name: 'A' }],
    panels: ['load', 'bmd', 'defl'],
    deflScale: { factor: 1000, unit: 'mm' },
  }),

  'sec-2025-q2': torsionSection('Hollow shaft at its torque limit (Dec 2025 Q2)', 'u4-circular-shafts', 'Hollow shaft 100/80 mm at T = 3.36 kN·m, the twist limit: 23.2 MPa at the bore, 29.0 MPa at the surface, well under 70 MPa.', 0.1, 3358.6, 0.08),
  'beam-2025-q4': beam('Beam with a couple and a point load (Dec 2025 Q4)', 'u3-sfd-bmd', 'Pytel P5.12: pin at A, clockwise 5 kN·m at B, 2 kN at C, roller at D (1 m spacing). R_A = 1 kN down, R_D = 3 kN up; M jumps from −1 to +4 kN·m at B.', {
    spec: { length: 3, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 3 }], loads: [{ kind: 'moment', x: 1, M: -5 }, { kind: 'point', x: 2, P: 2 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 1, name: 'B' }, { x: 2, name: 'C' }, { x: 3, name: 'D' }],
  }),
  'beam-2025-q5': beam('Partial UDL on a circular beam (Dec 2025 Q5)', 'u3-sfd-bmd', 'Pytel P5.23 with D = 1 cm: span 3 m, w0 = 5.52 N/m over the last 2 m. Mmax = 0.889 w0 = 4.91 N·m at 1.667 m from A.', {
    spec: { length: 3, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 3 }], loads: [{ kind: 'udl', x1: 1, x2: 3, w: 5.52 }] },
    units: { F: 'N', L: 'm' },
    points: [{ x: 0, name: 'A' }, { x: 1, name: 'B' }, { x: 3, name: 'C' }],
  }),
  'beam-2025-q7': beam('Beam under two end couples (Dec 2025 Q7)', 'u3-deflection', 'Pytel P6.8: span 3.6 m, clockwise couples 9.6 kN·m at A and 6.6 kN·m at B, EI = 276.5 kN·m² (160 × 120 mm, E = 12 GPa). vmax = 12.71 mm at 1.042 m.', {
    spec: { length: 3.6, EI: 276.48, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 3.6 }], loads: [{ kind: 'moment', x: 0, M: -9.6 }, { kind: 'moment', x: 3.6, M: -6.6 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 3.6, name: 'B' }],
    panels: ['load', 'bmd', 'defl'],
    deflScale: { factor: 1000, unit: 'mm' },
  }),
  'clamp-p816': book('fig-p8-16', 'Cast-iron C-clamp', 'u3-bending-stress', 'Pytel Fig. P8.16', 'C-clamp with section m-n 60 mm from the screw: I = 7800 mm⁴, A = 130 mm², fibres 14 mm and 11 mm from the centroidal axis (Dec 2025 Q9).'),

  'frame-2019': sketch('Frame with crossed bars (Nov 2019 Q1 a)', 'u1-axial-stress', 'AE and BD cross at their mid-points F; links DC and EC carry 1000 N at C; all bars at 45°. Pin forces: A and B 1581 N, F 2000 N (statics, outside the syllabus).', ({ label }) => <CrossFrame label={label} />),
  'beam-2019': beam('Overhanging beam with a tip load (Nov 2019 Q2 a)', 'u3-sfd-bmd', 'Pin at A, roller at B (2 m), 1 kN at the free end C (3 m): R_A = 0.5 kN down, R_B = 1.5 kN up; M = −1 kN·m over B.', {
    spec: { length: 3, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 2 }], loads: [{ kind: 'point', x: 3, P: 1 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 2, name: 'B' }, { x: 3, name: 'C' }],
  }),
  'beam-2019-defl': beam('Overhanging beam: deflection (Nov 2019 Q2 b)', 'u3-deflection', 'The same beam with EI = 1.4 kN·m² (10 × 20 mm, E = 210 GPa): the span rises 0.18 m and the tip drops 0.71 m by the formulas, far beyond small deflections.', {
    spec: { length: 3, EI: 1.4, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 2 }], loads: [{ kind: 'point', x: 3, P: 1 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 2, name: 'B' }, { x: 3, name: 'C' }],
    panels: ['load', 'bmd', 'defl'],
    deflScale: { factor: 1000, unit: 'mm' },
  }),
  'sec-2019-q3b': torsionSection('Hollow shaft, d = D/2 (Nov 2019 Q3 b)', 'u4-circular-shafts', 'D = 100 mm, d = 50 mm, T = 35 kN·m: 95.1 MPa at the bore, 190.1 MPa at the surface.', 0.1, 35e3, 0.05),

  'shaft-2018': shaft('Stepped torques on a built-in shaft (Nov 2018 Q1 a)', 'u4-circular-shafts', '60 mm steel shaft built in at C: 1600 N·m at B (1.5 m) and 3600 N·m in the opposite sense at the free end A (4 m); G = 80 GPa. Pytel SP 3.1 in SI.', {
    spec: { segments: [{ length: 1.5, d: 0.06, G: 80e9 }, { length: 2.5, d: 0.06, G: 80e9 }], torques: [{ x: 1.5, T: -1600 }, { x: 4, T: 3600 }], fixed: 'left' },
    show: SI_SHAFT,
    points: [{ x: 0, name: 'C' }, { x: 1.5, name: 'B' }, { x: 4, name: 'A' }],
  }),
  'beam-2018-q1b': beam('Overhanging beam with a UDL (Nov 2018 Q1 b)', 'u3-sfd-bmd', 'Pytel SP 4.3 with kN for lb: 200 kN at the free end A, pin at B (4 m), roller at C (14 m), 120 kN/m over BC. R_B = 880, R_C = 520 kN; M = −800 at B, +1126.7 kN·m at 9.67 m.', {
    spec: { length: 14, supports: [{ kind: 'pin', x: 4 }, { kind: 'roller', x: 14 }], loads: [{ kind: 'point', x: 0, P: 200 }, { kind: 'udl', x1: 4, x2: 14, w: 120 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 4, name: 'B' }, { x: 14, name: 'C' }],
  }),
  'sec-2018-pos': section('T-section, sagging maximum (Nov 2018 Q2 a)', 'u3-bending-stress', 'Flange 150 × 20, web 20 × 200 mm; NA 147.1 mm above the bottom; M = +1126.7 kN·m.', {
    rects: shapes.tee(150, 20, 20, 200),
    M: 1126.7,
  }),
  'sec-2018-neg': section('T-section, hogging maximum (Nov 2018 Q2 a)', 'u3-bending-stress', 'The same T-section over support B, M = −800 kN·m: the bottom fibre, 147.1 mm from the NA, carries the largest compression.', {
    rects: shapes.tee(150, 20, 20, 200),
    M: -800,
  }),
  'square-2018': sketch('Square section in two orientations (Nov 2018 Q2 b)', 'u3-bending-stress', '150 mm square, M = 24 kN·m: 42.7 MPa with the sides parallel to the NA, 60.3 MPa with a diagonal on it (Pytel P5.6 in SI).', ({ label }) => <SquareOrientations label={label} />),
  'beam-2018-q3a': beam('Cantilever with a full UDL (Nov 2018 Q3 a)', 'u3-deflection', 'Built in at A, free at B, w over the whole length. Drawn for w = 1 kN/m, L = 1 m, EI = 1 kN·m²: tip deflection wL⁴/8EI = 125 mm, tip slope wL³/6EI.', {
    spec: { length: 1, EI: 1, supports: [{ kind: 'fixed', x: 0 }], loads: [{ kind: 'udl', x1: 0, x2: 1, w: 1 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 1, name: 'B' }],
    panels: ['load', 'bmd', 'defl'],
    deflScale: { factor: 1000, unit: 'mm' },
  }),
  'sp-8-3': book('sp-8-3', 'Inclined beam held by a pin and a cable', 'u3-bending-stress', 'Pytel SP 8.3', 'Wood beam ABCD, pin at A, horizontal cable CE; loads at B and D. The Nov 2018 paper (Q3 b) uses the same numbers in m and N, with a 150 × 300 mm section.'),
  'shaft-p898': book('fig-p8-98', 'Shaft with two pulleys', 'u4-combined', 'Pytel Fig. P8.98', 'Shaft on bearings A and D with pulleys B (250 mm) and C (125 mm); all belt pulls vertical (Nov 2018 Q5 a).'),
  'beam-2018-q5a': beam('Bending of the two-pulley shaft (Nov 2018 Q5 a)', 'u4-combined', 'Bearings at A and D, 1500 N at B and 3000 N at C (0.6 m spacing): M_B = 1200, M_C = 1500 N·m. T = 300 N·m acts between B and C.', {
    spec: { length: 1.8, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 1.8 }], loads: [{ kind: 'point', x: 0.6, P: 1500 }, { kind: 'point', x: 1.2, P: 3000 }] },
    units: { F: 'N', L: 'm' },
    points: [{ x: 0, name: 'A' }, { x: 0.6, name: 'B' }, { x: 1.2, name: 'C' }, { x: 1.8, name: 'D' }],
  }),

  'bent-2022': beam('Bent bracket on two supports (Nov 2022 Q1 b)', 'u3-sfd-bmd', 'Drawn on the horizontal projection: 50 N at the arm’s tip (0) and at the end (600 mm), pin at 200 mm, roller at 400 mm. M = −10 N·m, constant between the supports. On the inclined arm itself V = 40 N and N = 30 N compression.', {
    spec: { length: 0.6, supports: [{ kind: 'pin', x: 0.2 }, { kind: 'roller', x: 0.4 }], loads: [{ kind: 'point', x: 0, P: 50 }, { kind: 'point', x: 0.6, P: 50 }] },
    units: { F: 'N', L: 'm' },
    points: [{ x: 0, name: 'tip' }, { x: 0.2, name: 'J' }, { x: 0.4, name: 'R' }, { x: 0.6, name: 'E' }],
  }),
  'beam-p828': book('fig-p8-28', 'Beam on a pin and a cable', 'u3-bending-stress', 'Pytel Fig. P8.28', 'Beam ABC, pin at A, cable CD at slope 4:3, load P at B (Nov 2022 Q2). The cable pushes the beam into compression P/2.'),
  'beam-2022-q2': beam('Beam ABC as a simple span (Nov 2022 Q2 ii)', 'u3-deflection', 'Rigid cable assumed: span 3 m, P = 914 kN at 2 m, EI = 213 300 kN·m² (200 × 400 mm, E = 200 GPa). δB = 1.90 mm.', {
    spec: { length: 3, EI: 213333, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 3 }], loads: [{ kind: 'point', x: 2, P: 914.3 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 2, name: 'B' }, { x: 3, name: 'C' }],
    panels: ['load', 'bmd', 'defl'],
    deflScale: { factor: 1000, unit: 'mm' },
  }),
  'beam-p829': book('fig-p8-29', 'Inclined beam on a pin and a roller', 'u3-bending-stress', 'Pytel Fig. P8.29', 'Beam ABC on a 3-4-5 slope, 150 kN at B, roller at C acting across the beam; section 300 × 100 mm (Nov 2022 Q3 a).'),
  'sec-2022-q3b': torsionSection('Shaft under the gauge reading (Nov 2022 Q3 b)', 'u4-circular-shafts', '20 mm shaft with γ = 8 × 10⁻³ at the surface: τ = 560 MPa, T = 880 N·m.', 0.02, 879.6),
  'el-2022-q4b': elements('Element and plane AB (Nov 2022 Q4 b)', 'u2-plane-stress', 'σx = 100, σy = 50, τxy = 28 MPa as read from the paper, and the element turned 30° to plane AB.', { sx: 100, sy: 50, txy: 28 }, 'MPa', [
    { deg: 0, title: 'given' },
    { deg: 30, title: 'plane AB, 30°' },
  ]),
  'mohr-2022-q4b': mohr('Mohr’s circle, Nov 2022 Q4 b', 'u2-plane-stress', 'σx = 100, σy = 50, τxy = 28 MPa with plane AB at 30°: σ = 111.7, τ = −7.7 MPa.', { s: { sx: 100, sy: 50, txy: 28 }, unit: 'MPa', rotate: 30 }),

  /* ---- Question figures: the setup only, no answers (used inside the paper questions) ---- */
  'qf-beam-2018-q1b': beam('Fig. 2 of Nov 2018: overhanging beam', 'u3-sfd-bmd', 'Overhanging beam ABC: 200 kN at the free end A, pin at B (4 m from A), roller at C (10 m from B), 120 kN/m over BC.', {
    spec: { length: 14, supports: [{ kind: 'pin', x: 4 }, { kind: 'roller', x: 14 }], loads: [{ kind: 'point', x: 0, P: 200 }, { kind: 'udl', x1: 4, x2: 14, w: 120 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 4, name: 'B' }, { x: 14, name: 'C' }],
    panels: ['load'],
  }),
  'qf-beam-2018-q3a': beam('Fig. 5 of Nov 2018: cantilever with a UDL', 'u3-deflection', 'Cantilever AB of length L, built in at A, with w per unit length over the whole length.', {
    spec: { length: 1, supports: [{ kind: 'fixed', x: 0 }], loads: [{ kind: 'udl', x1: 0, x2: 1, w: 1 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 1, name: 'B' }],
    panels: ['load'],
  }),
  'qf-beam-2019': beam('Fig. 3 of Nov 2019: overhanging beam', 'u3-sfd-bmd', 'Pin at A, roller at B (2 m), overhang BC of 1 m with 1 kN at the free end C.', {
    spec: { length: 3, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 2 }], loads: [{ kind: 'point', x: 3, P: 1 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 2, name: 'B' }, { x: 3, name: 'C' }],
    panels: ['load'],
  }),
  'qf-bent-2022': beam('Fig. 2 of Nov 2022: bent bracket (horizontal projection)', 'u3-sfd-bmd', 'Horizontal projection of the bracket: 50 N at the arm’s tip and at the right end, pin 200 mm and roller 400 mm from the tip.', {
    spec: { length: 0.6, supports: [{ kind: 'pin', x: 0.2 }, { kind: 'roller', x: 0.4 }], loads: [{ kind: 'point', x: 0, P: 50 }, { kind: 'point', x: 0.6, P: 50 }] },
    units: { F: 'N', L: 'm' },
    points: [{ x: 0, name: 'tip' }, { x: 0.2, name: 'J' }, { x: 0.4, name: 'R' }, { x: 0.6, name: 'E' }],
    panels: ['load'],
  }),
  'qf-beam-2024': beam('Fig. 3 of Nov 2024: cantilever with a UDL', 'u3-sfd-bmd', 'Cantilever 2 m, built in at the left, free end A, carrying 1 kN/m over its whole length.', {
    spec: { length: 2, supports: [{ kind: 'fixed', x: 0 }], loads: [{ kind: 'udl', x1: 0, x2: 2, w: 1 }] },
    units: kN,
    points: [{ x: 0, name: 'wall' }, { x: 2, name: 'A' }],
    panels: ['load'],
  }),
  'qf-beam-2025-q3': beam('Dec 2025 Q3: simply supported beam', 'u3-sfd-bmd', 'Simply supported beam ABCD, 7 m, with 14 kN at B and 28 kN at C.', {
    spec: { length: 7, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 7 }], loads: [{ kind: 'point', x: 2, P: 14 }, { kind: 'point', x: 5, P: 28 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 2, name: 'B' }, { x: 5, name: 'C' }, { x: 7, name: 'D' }],
    panels: ['load'],
  }),
  'qf-beam-2025-q4': beam('Dec 2025 Q4: beam with a couple', 'u3-sfd-bmd', 'Pin at A, clockwise 5 kN·m couple at B, 2 kN at C, roller at D; 1 m spacing.', {
    spec: { length: 3, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 3 }], loads: [{ kind: 'moment', x: 1, M: -5 }, { kind: 'point', x: 2, P: 2 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 1, name: 'B' }, { x: 2, name: 'C' }, { x: 3, name: 'D' }],
    panels: ['load'],
  }),
  'qf-beam-2025-q5': beam('Dec 2025 Q5: partial UDL', 'u3-sfd-bmd', 'Simply supported beam AC of 3 m with w0 over the last 2 m (B to C).', {
    spec: { length: 3, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 3 }], loads: [{ kind: 'udl', x1: 1, x2: 3, w: 1 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 1, name: 'B' }, { x: 3, name: 'C' }],
    panels: ['load'],
  }),
  'qf-beam-2025-q6': beam('Dec 2025 Q6: wood beam with an off-centre load', 'u3-deflection', 'Simply supported beam ABC: 300 N at B, 2 m from A; BC = 1 m.', {
    spec: { length: 3, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 3 }], loads: [{ kind: 'point', x: 2, P: 300 }] },
    units: { F: 'N', L: 'm' },
    points: [{ x: 0, name: 'A' }, { x: 2, name: 'B' }, { x: 3, name: 'C' }],
    panels: ['load'],
  }),
  'qf-beam-2025-q7': beam('Dec 2025 Q7: beam with end couples', 'u3-deflection', 'Simply supported span 3.6 m with clockwise couples of 9.6 kN·m at the left end and 6.6 kN·m at the right end.', {
    spec: { length: 3.6, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 3.6 }], loads: [{ kind: 'moment', x: 0, M: -9.6 }, { kind: 'moment', x: 3.6, M: -6.6 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 3.6, name: 'B' }],
    panels: ['load'],
  }),
  'qf-shaft-2023': shaft('Fig. of Nov 2023 Q8: stepped shaft with a drilled portion', 'u4-circular-shafts', 'Shaft AD fixed at D: CD 60 mm with a 44 mm hole (0.5 m), BC 60 mm (0.2 m), AB 30 mm (0.4 m); 2000 N·m at B and 250 N·m at A, same sense; G = 77 GPa.', {
    spec: SHAFT_2023,
    show: SI_SHAFT,
    points: [{ x: 0, name: 'D' }, { x: 0.5, name: 'C' }, { x: 0.7, name: 'B' }, { x: 1.1, name: 'A' }],
    panels: ['shaft'],
    bare: true,
  }),
  'shaft-2023': shaft('Stepped shaft with a hole (Nov 2023 Q8)', 'u4-circular-shafts', 'Torques 250 N·m in AB and 2250 N·m in BC and CD; the twists add to φA = 0.0371 rad = 2.12° (computed).', {
    spec: SHAFT_2023,
    show: SI_SHAFT,
    points: [{ x: 0, name: 'D' }, { x: 0.5, name: 'C' }, { x: 0.7, name: 'B' }, { x: 1.1, name: 'A' }],
    panels: ['shaft', 'torque', 'twist'],
  }),
  'beam-2023-q7': beam('Cantilever with a tip load (Nov 2023 Q7)', 'u3-deflection', 'Cantilever, 5 m, 8 kN at the free end, EI = 10 500 kN·m² (I read as 5000 cm⁴): θ = 0.00952 rad, δ = 31.7 mm.', {
    spec: { length: 5, EI: 10500, supports: [{ kind: 'fixed', x: 0 }], loads: [{ kind: 'point', x: 5, P: 8 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 5, name: 'B' }],
    panels: ['load', 'bmd', 'defl'],
    deflScale: { factor: 1000, unit: 'mm' },
  }),
  'qf-shaft-2018': shaft('Fig. 1 of Nov 2018: shaft with two torques', 'u4-circular-shafts', '60 mm steel shaft built in at C, 1600 N·m at B (1.5 m from C) and 3600 N·m, opposite sense, at the free end A (2.5 m beyond B).', {
    spec: { segments: [{ length: 1.5, d: 0.06, G: 80e9 }, { length: 2.5, d: 0.06, G: 80e9 }], torques: [{ x: 1.5, T: -1600 }, { x: 4, T: 3600 }], fixed: 'left' },
    show: SI_SHAFT,
    points: [{ x: 0, name: 'C' }, { x: 1.5, name: 'B' }, { x: 4, name: 'A' }],
    panels: ['shaft'],
    bare: true,
  }),
  'qf-frame-2019': sketch('Fig. 1 of Nov 2019: crossed-bar frame', 'u1-axial-stress', 'AE and BD cross at their mid-points F; links DC and EC carry 1000 N at C; every bar at 45°.', ({ label }) => <CrossFrame label={label} bare />),
  'qf-square-2018': sketch('Fig. 4 of Nov 2018: square section, two orientations', 'u3-bending-stress', '150 mm square beam bent about z: (a) sides parallel to z, (b) turned 45°.', ({ label }) => <SquareOrientations label={label} bare />),
  'qf-bar-2019': { title: 'Fig. 2 of Nov 2019: bar fixed at both ends', topicId: 'u1-energy', kind: 'computed', caption: 'Bar fixed at both ends, two 1 m lengths, A = 1 cm², 1 kN acting at the middle.', Render: () => (
    <AxialBar lengths={[1, 1]} lengthText={['1 m', '1 m']} loads={[{ node: 1, text: '1 kN', dir: 1 }]} force={[1, 1]} rightEnd="fixed" bare label="Bar fixed at both ends with 1 kN at its middle." />
  ) },
  'qf-bar-2024': { title: 'Fig. 1 of Nov 2024: bar fixed at one end', topicId: 'u1-strain', kind: 'computed', caption: 'Bar fixed at the left, two 1 m lengths, A = 1 cm², 1 kN acting at the middle.', Render: () => (
    <AxialBar lengths={[1, 1]} lengthText={['1 m', '1 m']} loads={[{ node: 1, text: '1 kN', dir: 1 }]} force={[1, 1]} rightEnd="free" bare label="Bar fixed at the left with 1 kN at its middle." />
  ) },
  'qf-el-2018': elements('Fig. 7 of Nov 2018: stress element', 'u2-plane-stress', 'Element with σx = 30, σy = 60, τxy = 40 MPa; x′ is 30° counterclockwise from x.', { sx: 30, sy: 60, txy: 40 }, 'MPa', [{ deg: 0, title: 'given' }]),
  'qf-el-2019': elements('Fig. 4 of Nov 2019: stress element', 'u2-plane-stress', 'Element with σxx = 50, σyy = 100, τxy = 25 MPa.', { sx: 50, sy: 100, txy: 25 }, 'MPa', [{ deg: 0, title: 'given' }]),
  'qf-el-2022': elements('Fig. 7 of Nov 2022: stress element', 'u2-plane-stress', 'Element with 100 MPa, 50 MPa and 28 MPa shear as read from the paper.', { sx: 100, sy: 50, txy: 28 }, 'MPa', [{ deg: 0, title: 'given' }]),

  /* ---- Unit 1: strain, compound bars, temperature, strain energy, impact ---- */
  'stress-strain': book('fig-2-3', 'Stress–strain diagram of mild steel', 'u1-strain', 'Pytel Fig. 2.3', 'Stress–strain diagram from the standard tension test on a structural steel specimen: proportional limit, elastic limit, yield point, ultimate strength, nominal and true rupture strength.'),
  'offset-yield': book('fig-2-5', 'Yield stress by the 0.2 % offset method', 'u1-strain', 'Pytel Fig. 2.5', 'Determining the yield point of a material with no clear yield by the 0.2 % offset method.'),
  'bar-2024': {
    title: 'Bar loaded at its middle, one end fixed (Nov 2024 Q1 a)',
    topicId: 'u1-strain',
    kind: 'computed',
    caption: 'Two 1 m halves, A = 1 cm², E = 210 GPa, 1 kN at the middle: the left half carries 1000 N tension, the right half nothing; δ = 0.048 mm, U = 0.024 J.',
    Render: () => (
      <AxialBar
        lengths={[1, 1]}
        lengthText={['1 m', '1 m']}
        loads={[{ node: 1, text: '1 kN', dir: 1 }]}
        force={[1000, 0]}
        rightEnd="free"
        reactions={['R = 1 kN']}
        label="Bar fixed at the left, free at the right, with 1 kN at its middle, and its axial force diagram."
      />
    ),
  },
  'bar-2019': {
    title: 'Bar fixed at both ends, load at the middle (Nov 2019 Q1 b)',
    topicId: 'u1-energy',
    kind: 'computed',
    caption: 'Both ends fixed, 1 kN at the middle: each support takes 500 N; the left half is in 500 N tension and the right half in 500 N compression; U = 0.0119 J.',
    Render: () => (
      <AxialBar
        lengths={[1, 1]}
        lengthText={['1 m', '1 m']}
        loads={[{ node: 1, text: '1 kN', dir: 1 }]}
        force={[500, -500]}
        rightEnd="fixed"
        reactions={['R_A = 500 N', 'R_B = 500 N']}
        label="Bar fixed at both ends with 1 kN at its middle, and its axial force diagram."
      />
    ),
  },
  'wires-2022': {
    title: 'Rigid bar on copper and aluminium wires (Nov 2022 Q1 a)',
    topicId: 'u1-strain',
    kind: 'computed',
    caption: 'Copper wire 150 mm (Ø5, E 140 GPa) and aluminium wire 200 mm (Ø7, E 70 GPa); 500 kg at 10 mm from the copper wire: the copper end drops 0.201 mm, the aluminium end 0.091 mm. For a level bar the load goes 16.9 mm from the copper wire.',
    Render: () => (
      <RigidBarWires
        wires={[
          { x: 0, len: 150, name: 'Cu', lenText: '150 mm', ink: 'heat' },
          { x: 40, len: 200, name: 'Al', lenText: '200 mm', ink: 'cool' },
        ]}
        barSpan={[0, 40]}
        load={{ x: 10, text: 'W = 500 kg' }}
        dims={[
          [0, 10, '10 mm'],
          [10, 40, '30 mm'],
        ]}
        drop={[20, 9]}
        label="Rigid bar hung from a copper and an aluminium wire, with the load 10 mm from the copper wire."
      />
    ),
  },
  'wires-2024': {
    title: 'Rigid bar on three wires (Nov 2024 Q1 b)',
    topicId: 'u1-indeterminate',
    kind: 'computed',
    caption: 'Three wires 1 m long, 5 cm² each, 0.5 m apart: aluminium outside, steel in the middle; 1 kN at the centre. Equal stretch: 200 N in each aluminium wire, 600 N in the steel; the bar drops 0.0057 mm.',
    Render: () => (
      <RigidBarWires
        wires={[
          { x: 0, len: 1, name: 'Al', lenText: '1 m', ink: 'cool' },
          { x: 0.5, len: 1, name: 'steel', lenText: '1 m', ink: 'heat' },
          { x: 1, len: 1, name: 'Al', lenText: '1 m', ink: 'cool' },
        ]}
        barSpan={[0, 1]}
        load={{ x: 0.5, text: '1 kN' }}
        dims={[
          [0, 0.5, '0.5 m'],
          [0.5, 1, '0.5 m'],
        ]}
        drop={[12, 12, 12]}
        label="Rigid bar hung from two aluminium wires and a steel wire, loaded at the centre."
      />
    ),
  },
  'ring-2022': sketch('Thin ring shrunk onto a rigid cylinder (Nov 2022 Q5 a)', 'u1-indeterminate', 'Ring heated 150 °C slips onto a rigid 200 mm cylinder; on cooling its contraction is prevented: σ = EαΔT = 210 MPa, contact pressure p = σt/r = 10.5 MPa.', ({ label }) => (
    <RingOnCylinder d="Ø 200 mm" t="5 mm" dT="150 °C" sigma="hoop σ = EαΔT = 210 MPa" p="p = 10.5 MPa" label={label} />
  )),
  'sp-concrete': book('sp-2-7', 'Reinforced concrete post', 'u1-indeterminate', 'Pytel SP 2.7', 'Concrete post 300 mm square with four steel bars of 900 mm², loaded by 1000 kN through a bearing plate: (a) the post and section; (b) free-body diagram.'),
  'sp-rigid-rods': book('sp-2-10', 'Rigid bar on a steel and a bronze rod', 'u1-indeterminate', 'Pytel SP 2.10', 'Rigid bar pinned at A, held by a steel rod (1.0 m) and a bronze rod (2 m), loaded by 50 kN: (a) the bar; (b) FBD; (c) the rotation about A.'),
  'sp-thermal-rod': book('sp-2-11', 'Rod between walls with a temperature drop', 'u1-indeterminate', 'Pytel SP 2.11', 'Steel rod 2.5 m between walls cooled 40 °C: (a) the rod; (b) free contraction δT; (c) the force P to restore it; (d)–(e) the same with the walls moving Δ.'),
  'sp-thermal-block': book('sp-2-12', 'Rigid block on three rods, heated', 'u1-indeterminate', 'Pytel SP 2.12', 'Rigid block on two steel rods and a bronze rod, heated 100 °F: (a) set-up; (b) thermal and load deformations; (c) FBD.'),
  'impact-spring': book('fig-12-6', 'Mass dropped on a spring', 'u1-energy', 'Pytel Fig. 12.6', 'Mass-spring model for dynamic loading: (a) before the mass is released; (b) at maximum deflection.'),
  'impact-rod': book('fig-12-7', 'Collar dropped on a rod', 'u1-energy', 'Pytel Fig. 12.7', 'The spring replaced by an elastic rod: a mass m falls through h onto the stop at the end of the rod.'),
  'resilience': book('fig-12-8', 'Modulus of resilience and toughness', 'u1-energy', 'Pytel Fig. 12.8', 'The area under the stress–strain curve up to yield is the modulus of resilience Ur; the whole area is the modulus of toughness Ut.'),
  'sp-elevator': book('sp-12-4', 'Elevator stopped suddenly', 'u1-energy', 'Pytel SP 12.4', 'Elevator of 2000 kg lowered at 2 m/s on 30 m of cable: (a) before stopping; (b) at maximum stretch; (c) cable force against extra stretch.'),
  'sp-beam-impact': book('sp-12-5', 'Block dropped on a beam', 'u1-energy', 'Pytel SP 12.5', '80 kg block dropped 10 mm onto the middle of a simply supported beam, span 1.2 m, section 60 × 30 mm.'),
  'impact-factor': {
    title: 'Impact factor against drop height',
    topicId: 'u1-energy',
    kind: 'computed',
    caption: 'n = 1 + √(1 + 2h/δs) (solid) against the large-drop approximation √(2h/δs) (dashed). At h = 0 (sudden load) n = 2.',
    Render: () => {
      const xs = Array.from({ length: 101 }, (_, i) => (i * 40) / 100)
      return (
        <Plot
          series={[
            { pts: xs.map((x): [number, number] => [x, 1 + Math.sqrt(1 + 2 * x)]), tone: 'heat', width: 2.2 },
            { pts: xs.map((x): [number, number] => [x, Math.sqrt(2 * x)]), tone: 'cool', width: 1.6, dashed: true },
          ]}
          marks={[
            { x: 0, y: 2, label: 'n = 2 (sudden load)', dx: 10, dy: -8, tone: 'heat', dot: true },
            { x: 30, y: 1 + Math.sqrt(61), label: 'exact', dx: -10, dy: -10, tone: 'heat' },
            { x: 30, y: Math.sqrt(60), label: '√(2h/δs)', dx: 4, dy: 18, tone: 'cool' },
          ]}
          xLabel="h/δs"
          yLabel="impact factor n"
          xRange={[0, 40]}
          yRange={[0, 10]}
          ticks={{ x: [0, 10, 20, 30, 40], y: [0, 2, 4, 6, 8, 10] }}
          width={480}
          height={280}
          ariaLabel="Impact factor n against the ratio of drop height to static deflection."
        />
      )
    },
  },

  /* ---- Unit 6: cylinders, spheres, rotating discs ---- */
  'thin-cyl-fbd': book('fig-8-1', 'Thin cylinder: hoop and longitudinal stress', 'u6-thin', 'Pytel Fig. 8.1', '(a) Hoop and longitudinal stress on the wall; (b) free body for the hoop stress; (c) free body for the longitudinal stress.'),
  'thin-riveted': book('fig-8-2', 'Riveted cylindrical vessel', 'u6-thin', 'Pytel Fig. 8.2', 'Cylindrical pressure vessel made of curved sheets: longitudinal and girth joints.'),
  'thin-sphere': book('fig-8-3', 'Thin spherical vessel', 'u6-thin', 'Pytel Fig. 8.3', '(a) Spherical pressure vessel; (b) free-body diagram of a half for the stress σ.'),
  'thin-p85': book('fig-p8-5', 'Tank with a spherical end cap', 'u6-thin', 'Pytel Fig. P8.5', 'Cylindrical tank, outer radius 2 m, with a spherical end cap meeting the wall at 45° (Dec 2025 Q8).'),
  'mohr-thin-cyl': mohr('Mohr’s circles of a thin cylinder wall', 'u6-thin', 'σc = 80, σl = 40 MPa, σ₃ ≈ 0: in-plane τmax = 20 MPa, absolute τmax = 40 MPa (slide 21).', { s: { sx: 80, sy: 40, txy: 0 }, unit: 'MPa', threeD: true }),
  'lame-notes': thickWall('Thick pipe, slides 38–40', 'u6-thick', 'ri = 200, ro = 300 mm, 12 MPa inside: a = 9.6, b = 864 000; hoop 31.2 → 19.2 MPa, radial −12 → 0 MPa.', 200, 300, 12),
  'lame-2018': thickWall('Thick cylinder, Nov 2018 Q4 b', 'u6-thick', 'ri = 750, ro = 1000 mm, 5 MPa inside: hoop 17.86 → 12.86 MPa, radial −5 → 0; σl = 6.43 MPa.', 750, 1000, 5),
  'lame-2019': thickWall('Thick cylinder, Nov 2019 Q4 b', 'u6-thick', 'ri = 400, ro = 500 mm, 5 MPa inside: hoop 22.78 → 17.78 MPa, radial −5 → 0; σl = 8.89 MPa.', 400, 500, 5),
  'compound-k243': {
    title: 'Compound cylinder, Khurmi Ex 24.3',
    topicId: 'u6-compound',
    kind: 'computed',
    caption: 'Final hoop stress = shrinkage (pj = 8 MPa) + working pressure (60 MPa): inner tube 90.9 → 57.9 MPa, outer tube 122.9 → 95.9 MPa; a single cylinder would have 127.5 MPa at the bore (dashed).',
    Render: () => (
      <RadialStress
        rIn={60}
        rOut={100}
        pIn="60 MPa"
        curves={[
          { name: 'final hoop (compound)', f: (x) => (x < 80 ? K243.inner.hoop(x) : K243.outer.hoop(x)) + K243.work.hoop(x) },
          { name: 'single cylinder, same pressure', f: K243.work.hoop, ink: 'muted' },
        ]}
        label="Final hoop stress in the compound cylinder of Khurmi Example 24.3, against a single cylinder."
      />
    ),
  },
  'shrink-k244': {
    title: 'Shrink-fit stresses, Khurmi Ex 24.4',
    topicId: 'u6-compound',
    kind: 'computed',
    caption: 'After shrinking (pj = 28 MPa at r = 125 mm): inner tube in hoop compression (−59.5 MPa at the junction), outer tube in tension (155.3 MPa); original difference of radii 0.134 mm.',
    Render: () => (
      <RadialStress
        rIn={75}
        rOut={150}
        curves={[
          { name: 'hoop after shrinking', f: (x) => (x < 125 ? K244.inner.hoop(x) : K244.outer.hoop(x)) },
          { name: 'radial σr = −p', f: (x) => -(x < 125 ? K244.inner.pressure(x) : K244.outer.pressure(x)) },
        ]}
        label="Hoop and radial stress after the shrink fit of Khurmi Example 24.4."
      />
    ),
  },
  'disc-solid': {
    title: 'Rotating solid disc',
    topicId: 'u6-rotating',
    kind: 'computed',
    caption: 'Solid steel disc, R = 125 mm, 10 000 rev/min, ν = 0.3: both stresses 54.4 MPa at the centre; at the rim σr = 0 and σθ = 23.1 MPa.',
    Render: () => (
      <RadialStress
        rIn={0}
        rOut={125}
        rotating
        curves={[
          { name: 'hoop σθ', f: (r) => SOLID.hoop(r / 1000) / 1e6 },
          { name: 'radial σr', f: (r) => SOLID.radial(r / 1000) / 1e6 },
        ]}
        label="Hoop and radial stress in a rotating solid disc."
      />
    ),
  },
  'disc-hollow': {
    title: 'Rotating disc with a central hole',
    topicId: 'u6-rotating',
    kind: 'computed',
    caption: 'The same disc with a 50 mm hole: σθ = 110 MPa at the hole (twice the solid disc), σr = 0 at both edges and largest (34.8 MPa) at r = √(R₁R₂) = 56 mm (Ryder Ex 1).',
    Render: () => (
      <RadialStress
        rIn={25}
        rOut={125}
        rotating
        curves={[
          { name: 'hoop σθ', f: (r) => HOLE.hoop(r / 1000) / 1e6 },
          { name: 'radial σr', f: (r) => HOLE.radial(r / 1000) / 1e6 },
        ]}
        label="Hoop and radial stress in a rotating disc with a central hole."
      />
    ),
  },
  'disc-uniform': {
    title: 'Disc of uniform strength',
    topicId: 'u6-rotating',
    kind: 'computed',
    caption: 'Thickness t = t₀·exp(−ρω²r²/2σ) for σ = 200 MPa at 10 000 rev/min, scaled to 9.5 mm at the rim (r = 300 mm): 62.7 mm at the shaft (r = 25 mm) (Ryder Ex 2).',
    Render: () => {
      const t0 = 9.5 / uniformStrengthThickness(1, 7700, OMEGA, 200e6, 0.3)
      const pts = Array.from({ length: 61 }, (_, i): [number, number] => {
        const r = 25 + (275 * i) / 60
        return [r, uniformStrengthThickness(t0, 7700, OMEGA, 200e6, r / 1000) / 2]
      })
      return (
        <Plot
          series={[
            { pts, tone: 'cool', width: 2.2 },
            { pts: pts.map(([r, t]): [number, number] => [r, -t]), tone: 'cool', width: 2.2 },
          ]}
          marks={[
            { x: 25, y: pts[0][1], label: 't = 62.7 mm at the shaft', dx: 8, dy: -4, tone: 'heat', dot: true },
            { x: 300, y: 4.75, label: 't = 9.5 mm at the rim', dx: -150, dy: -14, tone: 'heat', dot: true },
          ]}
          xLabel="r (mm)"
          yLabel="± t/2 profile (mm)"
          xRange={[0, 310]}
          yRange={[-40, 40]}
          ticks={{ x: [0, 100, 200, 300], y: [-30, -15, 0, 15, 30] }}
          width={480}
          height={280}
          ariaLabel="Thickness profile of a disc of uniform strength."
        />
      )
    },
  },

  /* ---- Unit 5: columns and springs ---- */
  'col-buckling': book('fig-10-1', 'Buckling of a slender column', 'u5-euler', 'Pytel Fig. 10.1', 'Buckling of a slender column under axial loading.'),
  'col-critical': book('fig-10-2', 'Definition of the critical load', 'u5-euler', 'Pytel Fig. 10.2', '(a) Column bent by end couples M₀; (b) with M < M₀ an axial load keeps the deflection; (c) at P = P_cr it is held with no couples.'),
  'col-euler-fbd': book('fig-10-3', 'Pinned column and its free-body diagram', 'u5-euler', 'Pytel Fig. 10.3', '(a) Buckling of a simply supported column; (b) free-body diagram for the bending moment M = Pv.'),
  'col-modes-n': book('fig-10-4', 'First three buckling modes', 'u5-euler', 'Pytel Fig. 10.4', 'First three buckling mode shapes of a simply supported column: P_cr, 4P_cr, 9P_cr.'),
  'col-fixed-fixed': book('fig-10-5', 'Column with built-in ends', 'u5-euler', 'Pytel Fig. 10.5', 'Buckling of a column with built-in ends: the middle half between the inflection points is a pinned column, L_e = L/2.'),
  'col-cantilever': book('fig-10-6', 'Cantilever column', 'u5-euler', 'Pytel Fig. 10.6', 'Buckling of a cantilever column: half of a pinned column of length 2L, so L_e = 2L.'),
  'col-propped': book('fig-10-7', 'Propped cantilever column', 'u5-euler', 'Pytel Fig. 10.7', 'Buckling of a propped cantilever column: L_e ≈ 0.7L.'),
  'col-sigma-cr': book('fig-10-8', 'Critical stress against slenderness', 'u5-euler', 'Pytel Fig. 10.8', 'Critical stress against slenderness ratio for structural steel; below L_e/r = 100 the Euler stress is not meaningful.'),
  'col-p1011': book('fig-p10-11', 'Column stayed by cables', 'u5-euler', 'Pytel Fig. P10.11', 'The 5 m wood column, 100 mm × 40 mm, built in at its base and stayed by two cables at 60° (Dec 2025 Q11).'),
  'col-end-conditions': modes('Mode shapes for the four end conditions', 'u5-euler', 'Buckled shapes from the elastic-curve solutions for the four end conditions, with L_e between the points of zero moment (dots).', ['pinned-pinned', 'fixed-free', 'fixed-fixed', 'fixed-pinned']),
  'col-pinned-modes': modes('Pinned–pinned column', 'u5-euler', 'Both ends pinned: half a sine wave, L_e = L.', ['pinned-pinned']),
  'col-cantilever-modes': modes('Fixed–free column', 'u5-euler', 'One end fixed, the other free: a quarter wave, L_e = 2L.', ['fixed-free']),
  'col-fixed-modes': modes('Fixed–fixed column', 'u5-euler', 'Both ends fixed: inflection points at L/4 from each end, L_e = L/2.', ['fixed-fixed']),
  'col-p1011-modes': modes('Two planes, two end conditions', 'u5-euler', 'In the cable plane the top is held (fixed–pinned, L_e = 0.7L, weak axis); out of it the top is free (fixed–free, L_e = 2L, strong axis).', ['fixed-pinned', 'fixed-free']),
  'col-curves': {
    title: 'Euler, Rankine and Johnson curves',
    topicId: 'u5-empirical',
    kind: 'computed',
    caption: 'Mild steel, pinned ends: Euler (E = 208 GPa, dashed above σc), Rankine–Gordon (σc = 320 MPa, a = 1/7500) and Johnson’s parabola (σc = 290 MPa, b = 0.00003) up to its tangent point; the 40 mm rod at L_e/k = 80 marked.',
    Render: () => (
      <ColumnCurve
        E={208e3}
        sigmaC={320}
        a={1 / 7500}
        b={0.00003}
        sigmaJ={290}
        marks={[
          { x: 80, y: 172.7, label: 'Rankine 172.7', dx: 8, dy: 14, tone: 'heat', dot: true },
          { x: 80, y: 234.3, label: 'Johnson 234.3', dx: 8, dy: -6, tone: 'ink', dot: true },
        ]}
        label="Mild steel, pinned ends: Euler, Rankine–Gordon and Johnson curves of P/A against slenderness ratio."
      />
    ),
  },
  'col-curves-khurmi': {
    title: 'Euler and Rankine, Khurmi Ex 25.6',
    topicId: 'u5-empirical',
    kind: 'computed',
    caption: 'Steel, σc = 335 MPa, a = 1/7500, E = 205 GPa: at L_e/k = 183 the Euler (60.6 MPa) and Rankine (61.4 MPa) stresses nearly coincide (Khurmi Ex 25.6).',
    Render: () => (
      <ColumnCurve
        E={205e3}
        sigmaC={335}
        a={1 / 7500}
        marks={[{ x: 182.8, y: 61.4, label: 'L_e/k = 183', dx: -78, dy: -14, tone: 'ink', dot: true }]}
        label="Euler and Rankine curves for the hollow steel column of Khurmi Example 25.6."
      />
    ),
  },
  'spring-helical': sketch('Close-coiled helical spring', 'u5-springs', 'Close-coiled helical spring under axial load W; each section of the wire carries the torque T = WR.', (p) => <HelicalSpring {...p} />),
  'spring-leaf': sketch('Semi-elliptic leaf spring', 'u5-springs', 'Semi-elliptic (carriage) leaf spring: load W at the centre, W/2 at each eye, span l.', (p) => <LeafSpring {...p} />),
  'spring-spiral': sketch('Flat spiral spring', 'u5-springs', 'Flat spiral spring wound by a torque T at the spindle, pinned at its outer end O.', (p) => <SpiralSpring {...p} />),
  'spring-systems': sketch('Springs in series and parallel', 'u5-springs', 'Springs in series carry the same load; springs in parallel have the same deflection.', (p) => <SpringSystems {...p} />),

  /* ---- Unit 4: torsion ---- */
  'torsion-deform': book('fig-3-1', 'Deformation of a shaft in torsion', 'u4-circular-shafts', 'Pytel Fig. 3.1', 'The straight line AB on the shaft becomes the helix AB′ as the free end rotates through θ.'),
  'torsion-strain': book('fig-3-2', 'Shear strain in a twisted core', 'u4-circular-shafts', 'Pytel Fig. 3.2', 'Shear strain of a material element caused by twisting, and the corresponding shear stress.'),
  'torsion-stress-dist': book('fig-3-3', 'Shear stress along a radius', 'u4-circular-shafts', 'Pytel Fig. 3.3', 'Distribution of shear stress along the radius of a circular shaft.'),
  'polar-moments': book('fig-3-6', 'Polar moments of inertia', 'u4-circular-shafts', 'Pytel Fig. 3.6', 'Polar moments of inertia of solid and hollow circular areas.'),
  'thin-tube': book('fig-3-7', 'Thin-walled tube in torsion', 'u4-noncircular', 'Pytel Fig. 3.7', 'Thin-walled tube under torque: wall shear stress and equilibrium of a wall element.'),
  'thin-tube-median': book('fig-3-8', 'Median line and enclosed area', 'u4-noncircular', 'Pytel Fig. 3.8', 'Shear flow on the median line; r ds = 2 dA₀, so T = 2A₀q.'),
  'shaft-sp31': shaft('Shaft built in at one end with two torques', 'u4-circular-shafts', '2 in steel shaft built in at C, 400 lb·ft at B and 900 lb·ft (opposite sense) at the free end A (Pytel Sample Problem 3.1).', {
    spec: { segments: [{ length: 36, d: 2, G: 12e6 }, { length: 60, d: 2, G: 12e6 }], torques: [{ x: 36, T: -4800 }, { x: 96, T: 10800 }], fixed: 'left' },
    show: US_SHAFT,
    points: [{ x: 0, name: 'C' }, { x: 36, name: 'B' }, { x: 96, name: 'A' }],
  }),
  'shaft-sp32': shaft('Composite shaft fixed at both ends', 'u4-circular-shafts', 'Aluminium (3 in, 6 ft) and steel (2 in, 3 ft) shaft fixed at both ends, with 10 kip·in at the joint (Pytel Sample Problem 3.2).', {
    spec: { segments: [{ length: 72, d: 3, G: 4e6, label: 'Al' }, { length: 36, d: 2, G: 12e6, label: 'steel' }], torques: [{ x: 72, T: 10e3 }], fixed: 'both' },
    show: { T: { unit: 'lb·in' }, L: { unit: 'ft', factor: 1 / 12 }, d: { unit: 'in' }, tau: { unit: 'psi' } },
  }),
  'shaft-sp35': shaft('Rolling-mill shaft', 'u4-circular-shafts', 'Solid steel shaft, 3 m, d = 58.74 mm, carrying 1591.5 N·m (20 kW at 2 Hz); G = 83 GPa (Pytel Sample Problem 3.5).', {
    spec: { segments: [{ length: 3, d: 0.05874, G: 83e9 }], torques: [{ x: 3, T: 1591.5 }], fixed: 'left' },
    show: SI_SHAFT,
  }),
  'shaft-sp811': shaft('Torque along the pulley shaft', 'u4-combined', 'Shaft ABCD on bearings: 1500 N·m in at B, 1000 N·m in at C, 2500 N·m out at D (Pytel Sample Problem 8.11).', {
    spec: { segments: [{ length: 1, d: 0.0691, G: 80e9 }, { length: 2, d: 0.0691, G: 80e9 }, { length: 1, d: 0.0691, G: 80e9 }], torques: [{ x: 1, T: -1500 }, { x: 3, T: -1000 }, { x: 4, T: 2500 }], fixed: 'none' },
    show: SI_SHAFT,
    points: [{ x: 0, name: 'A' }, { x: 1, name: 'B' }, { x: 3, name: 'C' }, { x: 4, name: 'D' }],
    panels: ['shaft', 'torque'],
  }),
  'beam-sp811': beam('Bending of the pulley shaft', 'u4-combined', 'Shaft on bearings at A and D with 4000 N at B and 3000 N at C (Pytel Sample Problem 8.11).', {
    spec: { length: 4, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 4 }], loads: [{ kind: 'point', x: 1, P: 4000 }, { kind: 'point', x: 3, P: 3000 }] },
    units: { F: 'N', L: 'm' },
    points: [{ x: 0, name: 'A' }, { x: 1, name: 'B' }, { x: 3, name: 'C' }, { x: 4, name: 'D' }],
    panels: ['load', 'bmd'],
  }),
  'beam-q-comb': beam('Shaft under bending and torsion', 'u4-combined', 'Shaft on bearings 2 m apart with 8 kN at midspan: M = 4 kN·m at the centre, where it also carries T = 6 kN·m.', {
    spec: { length: 2, supports: [{ kind: 'pin', x: 0 }, { kind: 'roller', x: 2 }], loads: [{ kind: 'point', x: 1, P: 8 }] },
    units: kN,
    points: [{ x: 0, name: 'A' }, { x: 1, name: 'C' }, { x: 2, name: 'B' }],
    panels: ['load', 'bmd'],
  }),
  'sec-torsion-solid': torsionSection('Torsional shear stress, solid shaft', 'u4-circular-shafts', 'Solid shaft d = 58.74 mm under 1591.5 N·m: τ = 40 MPa at the surface, zero at the axis.', 0.05874, 1591.5),
  'sec-torsion-hollow': torsionSection('Torsional shear stress, hollow shaft', 'u4-circular-shafts', 'Hollow shaft 125/75 mm under 10 kN·m: 18.0 MPa at the bore, 30.0 MPa at the surface.', 0.125, 10e3, 0.075),
  'sec-torsion-power': torsionSection('Shaft sized from power', 'u4-circular-shafts', 'Solid shaft d = 80.5 mm under the maximum torque 7162 N·m: 70 MPa at the surface.', 0.0805, 7162),
  'sec-torsion-energy': torsionSection('Shaft twisted to 80 MPa', 'u4-circular-shafts', 'Solid shaft d = 50 mm under 1963 N·m: τ_max = 80 MPa.', 0.05, 1963.5),
  'rect-torsion': {
    title: 'Rectangular bar in torsion',
    topicId: 'u4-noncircular',
    kind: 'qualitative',
    caption: 'Rectangular section 60 × 30 mm in torsion: shear stress zero at the corners and largest at the middle of the long sides.',
    Render: () => <RectTorsion a={60} b={30} tauMax={37.6} label="Rectangular section 60 × 30 mm in torsion: shear stress zero at the corners and largest at the middle of the long sides." />,
  },

  'ellipse-torsion': sketch('Solid elliptical shaft in torsion', 'u4-noncircular', 'Elliptical section, semi-axes a ≥ b: the shear stress is largest at the ends of the minor axis and τ_max·b/a at the ends of the major axis (not in the course books; standard Saint-Venant result).', ({ label }) => <EllipseTorsion label={label} />),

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

/* ---- SFD / BMD section: a question figure (load only) and a full solution figure for each problem ---- */
for (const p of SFD_PROBLEMS) {
  if (p.customOnly) continue
  const points = p.names.map((n) => ({ x: n.x, name: n.name }))
  defs[`sfdq-${p.id}`] = beam(`${p.title}: the beam`, 'u3-sfd-bmd', `The beam of "${p.title}": loads and supports only.`, {
    spec: p.spec,
    units: p.units,
    points,
    panels: ['load'],
  })
  defs[`sfd-${p.id}`] = beam(`${p.title}: loads, SFD and BMD`, 'u3-sfd-bmd', `${p.title}: the load diagram, shear force diagram and bending moment diagram, computed from the equations.`, {
    spec: p.spec,
    units: p.units,
    points,
  })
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
