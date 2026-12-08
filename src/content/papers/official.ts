import type { Paper } from '../types'
import { PAPER_2024 } from './official-2024'
import { PAPER_2025 } from './official-2025'
import { PAPER_2019 } from './official-2019'
import { PAPER_2018 } from './official-2018'
import { PAPER_2022 } from './official-2022'
import { PAPER_2023 } from './official-2023'

/**
 * Official ME-201 end-term papers, transcribed word for word from the scans in source/.
 * Scans on hand (E:\\MOS ENDSEM): 2018, 2019, 2022, 2023, 2024 (PDF) and 2025 (three JPEGs, pages 1, 2-3, 4).
 * Each paper is in its own file and declares its own `format`, since the layouts differ.
 * Scans carry roll numbers: never commit them, never transcribe the roll numbers.
 */
export const OFFICIAL_PAPERS: Paper[] = [PAPER_2025, PAPER_2024, PAPER_2023, PAPER_2022, PAPER_2019, PAPER_2018]
