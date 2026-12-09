/**
 * Derivations asked in the official papers, grouped by what is derived.
 * Each `asked` entry points at a real paper part; the page shows that part's prompt and model answer,
 * so the text stays single-sourced in the paper files. check-beam fails if a reference breaks.
 * Only parts whose printed wording asks to derive are listed ("short notes" questions are left out).
 */
export interface DerivationGroup {
  id: string
  title: string
  /** the result to reach, LaTeX */
  result: string
  asked: { paperId: string; partId: string; q: string }[]
}

export const DERIVATIONS: DerivationGroup[] = [
  {
    id: 'd-euler',
    title: "Euler's critical load, pin-ended column",
    result: String.raw`P_{cr}=\dfrac{\pi^2EI}{L^2}`,
    asked: [
      { paperId: 'nov-2024', partId: 'n24-5b', q: 'Q5(b)' },
      { paperId: 'nov-2023', partId: 'n23-4', q: 'Q4' },
      { paperId: 'nov-2019', partId: 'n19-5a', q: 'Q5(a)' },
      { paperId: 'nov-2018', partId: 'n18-7c', q: 'Q7(c)' },
    ],
  },
  {
    id: 'd-bending',
    title: 'Bending stress formula',
    result: String.raw`\dfrac{M}{I}=\dfrac{\sigma}{y}=\dfrac{E}{R}`,
    asked: [
      { paperId: 'nov-2023', partId: 'n23-1', q: 'Q1' },
      { paperId: 'nov-2018', partId: 'n18-7a', q: 'Q7(a)' },
    ],
  },
  {
    id: 'd-torsion',
    title: 'Torsion equation, circular shaft',
    result: String.raw`\dfrac{T}{J}=\dfrac{\tau}{r}=\dfrac{G\theta}{L}`,
    asked: [
      { paperId: 'nov-2023', partId: 'n23-3', q: 'Q3' },
      { paperId: 'nov-2018', partId: 'n18-7b', q: 'Q7(b)' },
    ],
  },
  {
    id: 'd-bulk',
    title: "Bulk modulus in terms of E and Poisson's ratio",
    result: String.raw`K=\dfrac{E}{3(1-2\nu)}`,
    asked: [
      { paperId: 'nov-2024', partId: 'n24-3a', q: 'Q3(a)' },
      { paperId: 'nov-2018', partId: 'n18-7d', q: 'Q7(d)' },
    ],
  },
  {
    id: 'd-cantilever',
    title: 'Cantilever slope and deflection by double integration',
    result: String.raw`EI\dfrac{d^2y}{dx^2}=M`,
    asked: [
      { paperId: 'nov-2023', partId: 'n23-2', q: 'Q2' },
      { paperId: 'nov-2018', partId: 'n18-3a', q: 'Q3(a)' },
    ],
  },
  {
    id: 'd-lame',
    title: 'Hoop stress in a thick cylinder (Lamé)',
    result: String.raw`\sigma_\theta=A+\dfrac{B}{r^2},\ \ \sigma_r=A-\dfrac{B}{r^2}`,
    asked: [{ paperId: 'nov-2023', partId: 'n23-5', q: 'Q5' }],
  },
  {
    id: 'd-strain-energy',
    title: 'Strain energy in bending',
    result: String.raw`U=\displaystyle\int_0^L\dfrac{M^2}{2EI}\,dx`,
    asked: [{ paperId: 'nov-2019', partId: 'n19-5b', q: 'Q5(b)' }],
  },
]
