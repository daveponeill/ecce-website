// The hero's four tiles (the logo's E · C · C · E) and the three research themes behind them.
// One source for the hero panels, the home cards and the Research page headers.
//
// Engineering is the field the group works in, so it is a tile with no panel and no bubble.
// Cognition, Culture and Education are the research themes.

export type TileKey = 'engineering' | 'cognition' | 'culture' | 'education'
export type ThemeKey = Exclude<TileKey, 'engineering'>

export interface Tile {
  word: string        // logo word shown on the tile
  caption: string     // what the hero scene shows, in the floor strip under it
}

export interface Theme extends Tile {
  key: ThemeKey
  title: string
  long: string        // full card copy
  short: string       // one-line version shown in the hero panels
  href: string
}

/** All four tiles, in the order of the logo. */
export const TILE_ORDER: TileKey[] = ['engineering', 'cognition', 'culture', 'education']
/** The tiles that carry a research theme, in the same order. */
export const THEME_ORDER: ThemeKey[] = ['cognition', 'culture', 'education']

export const ENGINEERING: Tile = {
  word: 'Engineering',
  caption: 'The field we work in',
}

export const THEMES: Record<ThemeKey, Theme> = {
  cognition: {
    key: 'cognition',
    word: 'Cognition',
    title: 'Identity & Cognition',
    long: 'We study how people come to see themselves as engineers and researchers, from undergraduates to faculty mentors, and how faculty identity shapes the way they mentor graduate students.',
    short: 'How people see themselves as engineers and researchers, and how faculty identity shapes mentoring.',
    caption: 'How learners think',
    href: '/research#cognition',
  },
  culture: {
    key: 'culture',
    word: 'Culture',
    title: 'Culture & Community',
    long: 'We study how wellbeing and identity interact when BME doctoral students sit their qualifying exams, and what motivates students to attend office hours or keeps them away.',
    short: 'Doctoral wellbeing around qualifying exams, and what draws students to office hours or keeps them away.',
    caption: 'How groups work together',
    href: '/research#culture',
  },
  education: {
    key: 'education',
    word: 'Education',
    title: 'Teaching & Learning',
    long: 'We study how instructional practices shape learning: how students use testing aids and cheat sheets to organize what they know, how peer review and reflection work in laboratory courses, and how office hours can be run more equitably.',
    short: 'How instructional practices shape learning: testing aids, peer review, reflection and office hours.',
    caption: 'How instructors teach',
    href: '/research#education',
  },
}

export function tileOf(key: TileKey): Tile {
  return key === 'engineering' ? ENGINEERING : THEMES[key]
}
