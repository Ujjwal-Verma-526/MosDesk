import type { Paper } from '../types'

/**
 * Official ME-201 end-term papers, transcribed word for word from the scans in source/.
 * Scans on hand (E:\\MOS ENDSEM): 2018, 2019, 2022, 2024 (PDF) and 2025 (three JPEGs, pages 1, 2-3, 4).
 * None are transcribed yet. Each needs its own `format`, since the layout is not assumed.
 * Scans carry roll numbers: never commit them, never transcribe the roll numbers.
 */
export const OFFICIAL_PAPERS: Paper[] = []
