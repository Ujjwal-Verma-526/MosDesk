import type { CO } from '../types'

/**
 * Header defaults and course outcomes for ME-201 Mechanics of Solids (ETE = 40 marks).
 *
 * The real layout of each end-term paper (questions, choice rules, marks per part) is NOT assumed
 * here: every paper declares its own `format` (see types.ts) once it has been read from the scan,
 * and `npm run validate` checks that each paper adds up to its printed maximum.
 * The values below are placeholders for headers until the first paper is entered.
 */
export const PAPER_HEADER = {
  semester: 'Third Semester',
  programme: 'B.Tech.',
  exam: 'End Term Examination',
  course: 'ME-201 Mechanics of Solids',
  time: '3 Hours',
  maxMarks: 40,
  note: ['Assume suitable missing data, if any.'],
}

/** The six course outcomes printed in the ME-201 syllabus (source/Syllabus mos.jpeg). */
export const CO_LABEL: Record<CO, string> = {
  'CO-1': 'Analyse the behavior of solid bodies subjected to various loading conditions.',
  'CO-2': 'Draw shear force and bending moment diagrams for beams under various loading conditions.',
  'CO-3': 'Apply concepts like principal stresses and theories of failure to analyse stresses in 2D and 3D elements.',
  'CO-4':
    'Derive bending formulas and apply them to beams of various cross-sectional shapes. Derive and apply torsion equations for hollow and solid circular shafts. Calculate slope and deflection for various beams.',
  'CO-5': 'Analyse columns with different end conditions and predict failure using Euler’s formula, empirical formulas.',
  'CO-6':
    'Analyse thick cylinders and calculate hoop, radial, and longitudinal stresses. Understand the stresses in compound cylinders and during shrink fits.',
}
