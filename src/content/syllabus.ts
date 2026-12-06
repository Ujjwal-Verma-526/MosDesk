import type { Unit } from './types'

/**
 * Units and syllabus text for ME-201 Mechanics of Solids (L3 T0 P2, 4 credits, DCC; ETE 40 marks;
 * 42 contact hours), read from the official syllabus screenshot (source/Syllabus mos.jpeg).
 * The screenshot has run-together words in places ("Compoundstressesandstrains"); they are
 * spaced out here, nothing else is changed.
 *
 * Main textbook for this desk: Pytel, Mechanics of Materials, 2nd ed., Cengage (source/Andrew Pytel MOS Book.pdf).
 * The syllabus itself lists Gere & Timoshenko, Popov, Hibbeler, Fenner and Sadhu Singh as reference books.
 * Page numbers are PRINTED page numbers; the PDF page offset is not measured yet.
 *
 * `chapterNote` and `refs` are empty until each unit is mapped to Pytel's chapters.
 * The syllabus copy highlights part of Units 1, 2 and 3 (see HIGHLIGHTED_ON_SYLLABUS below).
 */
export const UNITS: Unit[] = [
  {
    id: 'u1',
    number: 1,
    title: 'Simple stresses and strains',
    hours: 8,
    syllabus:
      'Simple stresses and strains: Concept of stress and strain; stress and strain diagram, Hooke’s law, Young’s modulus, Poisson’s ratio, stress and strains in bars subjected to axial loading, stress produced In compound bars subject to axial loading. Temperature and pre-strain effects. Strain Energy: Strain Energy due to axial loads, stresses due to sudden and impact loads',
    chapterNote: 'To be mapped to Pytel’s chapters.',
    refs: [],
  },
  {
    id: 'u2',
    number: 2,
    title: 'Compound stresses and strains',
    hours: 7,
    syllabus:
      'Compound stresses and strains: State of stress at a point, stress tensor, stress invariants, principal stresses and principal planes, plane stress, plane strain, Mohr’s circle, Saint Venant’s principle, strain tensor, Generalized Hooke’s law, Theories of failure.',
    chapterNote: 'To be mapped to Pytel’s chapters.',
    refs: [],
  },
  {
    id: 'u3',
    number: 3,
    title: 'Bending; shear force and bending moment; slope and deflection',
    hours: 8,
    syllabus:
      'Bending: Theory of bending, derivation of bending formula: its application to beam of rectangular, circular and channel sections, strain energy in bending. Shear force and Bending moment diagrams. Slope and deflection: Relationship between moment, slope and deflection, Moment area method, Castigliano’s theorems, Macaulay’s method, Use of all these methods to calculate slope and deflection for the following: a) Cantilevers b) Simply supported beams with and without overhang. c) Under concentrated loads, uniformly distributed loads or combination of concentrated and uniformly distributed loads.',
    chapterNote: 'To be mapped to Pytel’s chapters.',
    refs: [],
  },
  {
    id: 'u4',
    number: 4,
    title: 'Torsion',
    hours: 6,
    syllabus:
      'Torsion: Derivation of torsion equation and its assumptions, Applications of the equation of the hollow and solid circular shafts, torsional rigidity, strain energy due to torsion, principal stresses and maximum shear stresses under combined loading of bending and torsion, torsion of thin-walled non-circular tubes, torsion of non-circular Solid sections.',
    chapterNote: 'To be mapped to Pytel’s chapters.',
    refs: [],
  },
  {
    id: 'u5',
    number: 5,
    title: 'Columns and struts; springs',
    hours: 7,
    syllabus:
      'Columns and struts: Columns of different end conditions and failure of columns, Euler’s formula; Rankine-Gordon’s formula, Johnson’s empirical formula for axially loaded columns and their applications. Springs: Deflection of springs, Close-coiled helical spring, spiral and leaf springs.',
    chapterNote: 'To be mapped to Pytel’s chapters.',
    refs: [],
  },
  {
    id: 'u6',
    number: 6,
    title: 'Cylinders and spheres',
    hours: 6,
    syllabus:
      'Cylinders and spheres: Thin Cylinders and spheres; Derivation of formulae and calculation of hoop stress, longitudinal stress in a thin cylinder and sphere subjected to internal pressure. Thick cylinders: Hoop, radial and longitudinal stresses in thick cylinders due to internal and external pressures, Compound cylinders, Stresses in shrink fits. Rotating disc of uniform thickness, disc of variable thickness, Rotating cylinder.',
    chapterNote: 'To be mapped to Pytel’s chapters.',
    refs: [],
  },
]

/**
 * What the student highlighted on their copy of the syllabus (the screenshot shows yellow marks).
 * Recorded as plain text so topics can be flagged `highlighted` later; it is a reading of the image.
 */
export const HIGHLIGHTED_ON_SYLLABUS: Record<string, string> = {
  u1: 'From “Concept of stress and strain” to “stress produced”, and the compound-bars / temperature / pre-strain / strain-energy lines',
  u2: 'From “principal stresses and principal planes” to “Theories of failure”',
  u3: '“Shear force and Bending moment diagrams”, and items (b) and (c) of the slope and deflection list',
}

export const TOTAL_HOURS = UNITS.reduce((s, u) => s + u.hours, 0)

export const BOOK = {
  title: 'Mechanics of Materials',
  author: 'Pytel',
  publisher: 'Cengage Learning',
  edition: '2nd edition',
  short: 'Pytel',
}

export const COURSE = {
  code: 'ME-201',
  title: 'Mechanics of Solids',
  semester: 'Third Semester',
}
