import type { Unit } from './types'

/**
 * Units and syllabus text for ME-201 Mechanics of Solids (L3 T0 P2, 4 credits, DCC; ETE 40 marks;
 * 42 contact hours), read from the official syllabus screenshot (source/Syllabus mos.jpeg).
 * The screenshot has run-together words in places ("Compoundstressesandstrains"); they are
 * spaced out here, nothing else is changed.
 *
 * Main textbook for this desk: Pytel, Mechanics of Materials, 2nd ed., Cengage (source/Andrew Pytel MOS Book.pdf).
 * The syllabus itself lists Gere & Timoshenko, Popov, Hibbeler, Fenner and Sadhu Singh as reference books.
 * Page numbers are PRINTED page numbers: printed = PDF page − 18 (Chapter 1 starts on PDF page 19).
 *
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
    chapterNote:
      'Ch. 1 (stress, bar under axial load, shear and bearing), Ch. 2 §2.2–2.3 (stress-strain diagram, axial deformation), §2.5–2.6 (statically indeterminate and thermal problems; compound bars and temperature effects), and Ch. 12 §12.2–12.3 (strain energy, sudden and impact loads). Not in Pytel under that name: “pre-strain” (lack-of-fit problems in §2.5 are the nearest) and strain energy due to axial load as a standalone topic (it sits inside §12.2).',
    refs: [{ chapter: 1, pages: '1–30' }, { chapter: 2, section: '§2.2–2.3', pages: '32–46' }, { chapter: 2, section: '§2.5–2.6', pages: '54–74' }, { chapter: 12, section: '§12.2–12.3', pages: '426–443' }],
  },
  {
    id: 'u2',
    number: 2,
    title: 'Compound stresses and strains',
    hours: 7,
    syllabus:
      'Compound stresses and strains: State of stress at a point, stress tensor, stress invariants, principal stresses and principal planes, plane stress, plane strain, Mohr’s circle, Saint Venant’s principle, strain tensor, Generalized Hooke’s law, Theories of failure.',
    chapterNote:
      'Ch. 8 §8.4–8.7 (state of stress at a point, plane-stress transformation, Mohr’s circle, absolute maximum shear), §8.9–8.11 (strain transformation, Mohr’s circle for strain, rosette, relation between E, G and ν), Ch. 2 §2.4 (generalized Hooke’s law) and Ch. 12 §12.4 (theories of failure). Saint Venant’s principle is in Ch. 1 §1.3b (p. 5) and stresses on inclined planes in §1.3c (pp. 6–7). Not in Pytel: stress tensor and stress invariants; write these as supplementary.',
    refs: [{ chapter: 1, section: '§1.3b–c', pages: '5–7' }, { chapter: 2, section: '§2.4', pages: '47–53' }, { chapter: 8, section: '§8.4–8.7', pages: '293–318' }, { chapter: 8, section: '§8.9–8.11', pages: '331–348' }, { chapter: 12, section: '§12.4', pages: '444–451' }],
  },
  {
    id: 'u3',
    number: 3,
    title: 'Bending; shear force and bending moment; slope and deflection',
    hours: 8,
    syllabus:
      'Bending: Theory of bending, derivation of bending formula: its application to beam of rectangular, circular and channel sections, strain energy in bending. Shear force and Bending moment diagrams. Slope and deflection: Relationship between moment, slope and deflection, Moment area method, Castigliano’s theorems, Macaulay’s method, Use of all these methods to calculate slope and deflection for the following: a) Cantilevers b) Simply supported beams with and without overhang. c) Under concentrated loads, uniformly distributed loads or combination of concentrated and uniformly distributed loads.',
    chapterNote:
      'Ch. 4 (shear and moment in beams, SFD/BMD), Ch. 5 §5.1–5.5 (bending stress, shear stress, rectangular and I/channel sections), Ch. 6 (double integration, bracket functions = Macaulay’s method, moment-area, superposition) and Ch. 12 §12.2 (strain energy in bending, Castigliano’s theorem). Appendix A has centroids and second moments of area.',
    refs: [{ chapter: 4, pages: '107–138' }, { chapter: 5, section: '§5.1–5.5', pages: '139–183' }, { chapter: 6, pages: '195–248' }, { chapter: 12, section: '§12.2', pages: '426–436' }],
  },
  {
    id: 'u4',
    number: 4,
    title: 'Torsion',
    hours: 6,
    syllabus:
      'Torsion: Derivation of torsion equation and its assumptions, Applications of the equation of the hollow and solid circular shafts, torsional rigidity, strain energy due to torsion, principal stresses and maximum shear stresses under combined loading of bending and torsion, torsion of thin-walled non-circular tubes, torsion of non-circular Solid sections.',
    chapterNote:
      'Ch. 3 (torsion of circular shafts, thin-walled tubes, rectangular bars), plus Ch. 8 §8.8 for combined bending and torsion and Ch. 12 §12.2 for strain energy in torsion. Pytel’s “torsion of rectangular bars” is the non-circular solid section in the syllabus.',
    refs: [{ chapter: 3, pages: '75–106' }, { chapter: 8, section: '§8.8', pages: '319–330' }, { chapter: 12, section: '§12.2', pages: '426–436' }],
  },
  {
    id: 'u5',
    number: 5,
    title: 'Columns and struts; springs',
    hours: 7,
    syllabus:
      'Columns and struts: Columns of different end conditions and failure of columns, Euler’s formula; Rankine-Gordon’s formula, Johnson’s empirical formula for axially loaded columns and their applications. Springs: Deflection of springs, Close-coiled helical spring, spiral and leaf springs.',
    chapterNote:
      'Ch. 10 §10.1–10.5 (Euler, critical load, intermediate-column design formulas, secant formula) covers columns. Springs (close-coiled helical, spiral, leaf) are NOT in Pytel at all, and neither is Rankine-Gordon or Johnson’s formula by those names (Johnson’s is the parabolic intermediate-column formula): write them as supplementary from Gere, Popov or Hibbeler.',
    refs: [{ chapter: 10, section: '§10.1–10.5', pages: '371–396' }],
  },
  {
    id: 'u6',
    number: 6,
    title: 'Cylinders and spheres',
    hours: 6,
    syllabus:
      'Cylinders and spheres: Thin Cylinders and spheres; Derivation of formulae and calculation of hoop stress, longitudinal stress in a thin cylinder and sphere subjected to internal pressure. Thick cylinders: Hoop, radial and longitudinal stresses in thick cylinders due to internal and external pressures, Compound cylinders, Stresses in shrink fits. Rotating disc of uniform thickness, disc of variable thickness, Rotating cylinder.',
    chapterNote:
      'Only thin-walled pressure vessels are in Pytel: Ch. 8 §8.2 (cylinder and sphere, hoop and longitudinal stress). Thick cylinders, compound cylinders, shrink fits, rotating discs and rotating cylinders are NOT in Pytel: write them as supplementary from the syllabus reference books.',
    refs: [{ chapter: 8, section: '§8.2', pages: '278–283' }],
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
