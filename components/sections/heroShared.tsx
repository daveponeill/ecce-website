import type { ReactNode } from 'react'
import type { ThemeKey, TileKey } from '@/data/themes'

/** The logo's two letterforms, in the 300×340 box the hero tiles and scene captions draw in. */
const E_BARS = 'M13 18H287M13 172H287M13 326H287'
const C_BRACKET = 'M287 18H60Q13 18 13 65V279Q13 326 60 326H287'

export const GLYPH_PATH: Record<TileKey, string> = {
  engineering: E_BARS,
  cognition: C_BRACKET,
  culture: C_BRACKET,
  education: E_BARS,
}

/** Bubble and panel icons, one per research theme (no background tile; the bubble supplies it). */
export const ICONS: Record<ThemeKey, ReactNode> = {
  cognition: (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="19" r="8" fill="#7B4FA6" />
      <path d="M10 43 Q10 31 24 31 Q38 31 38 43" fill="#7B4FA6" />
      <polygon points="24,3 25.8,9 32,9 27,12.8 29,19 24,15.2 19,19 21,12.8 16,9 22.2,9" fill="#C07C1A" />
    </svg>
  ),
  culture: (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="16" cy="19" r="6" fill="#4E2A84" />
      <path d="M8 39 Q8 30 16 30 Q24 30 24 39" fill="#4E2A84" />
      <circle cx="32" cy="19" r="6" fill="#2E7D6B" />
      <path d="M24 39 Q24 30 32 30 Q40 30 40 39" fill="#2E7D6B" />
      <path d="M19 14 Q24 7 29 14" fill="none" stroke="#C07C1A" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="8" r="3.5" fill="#C07C1A" />
    </svg>
  ),
  // An open book: this theme is about teaching and learning practice, not grading.
  education: (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d="M24 13 Q16 8 7 10 V35 Q16 33 24 38 Q32 33 41 35 V10 Q32 8 24 13Z" fill="#fff" stroke="#8F84B0" strokeWidth="2" strokeLinejoin="round" />
      <path d="M24 13 V38" stroke="#8F84B0" strokeWidth="2" />
      <path d="M12 17 Q17 16 20 18 M12 23 Q17 22 20 24 M12 29 Q16 28 19 29" fill="none" stroke="#B9B2C8" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M28 18 Q31 16 36 17 M28 24 Q31 22 36 23" fill="none" stroke="#B9B2C8" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M28 29 Q31 28 36 29" fill="none" stroke="#2E7D6B" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  ),
}
