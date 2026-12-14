// The four research themes. One source for the hero panels and the Research cards.
// `word` is the logo word (E·C·C·E) each theme sits behind in the hero tiles.

export type ThemeKey = 'identity' | 'wellbeing' | 'mentorship' | 'assessment'

export interface Theme {
  key: ThemeKey
  word: string        // logo word shown on the tile
  tile: 'engineering' | 'cognition' | 'culture' | 'education'  // CSS colour set
  title: string
  long: string        // full card copy
  short: string       // used where the panel is small
  href: string
}

export const THEME_ORDER: ThemeKey[] = ['identity', 'wellbeing', 'mentorship', 'assessment']

export const THEMES: Record<ThemeKey, Theme> = {
  identity: {
    key: 'identity',
    word: 'Engineering',
    tile: 'engineering',
    title: 'Engineering Identity',
    long: 'How do engineers and researchers come to see themselves as such? We study identity formation across career stages — from undergraduates to faculty mentors.',
    short: 'How engineers and researchers come to see themselves as such, from undergraduates to faculty mentors.',
    href: '/research#identity',
  },
  wellbeing: {
    key: 'wellbeing',
    word: 'Cognition',
    tile: 'cognition',
    title: 'Doctoral Wellbeing',
    long: 'Qualifying exams are among the most consequential and stressful doctoral milestones. We study how wellbeing and identity interact across this critical transition.',
    short: 'How wellbeing and identity interact for doctoral students facing qualifying exams.',
    href: '/research#wellbeing',
  },
  mentorship: {
    key: 'mentorship',
    word: 'Culture',
    tile: 'culture',
    title: 'Mentorship & Culture',
    long: 'How do faculty identities shape graduate mentoring? We examine the professional self-perceptions mentors bring — and how those perceptions affect the students they guide.',
    short: 'How faculty identities shape the way they mentor graduate students.',
    href: '/research#mentorship',
  },
  assessment: {
    key: 'assessment',
    word: 'Education',
    tile: 'education',
    title: 'Assessment Practice',
    long: 'What do office hours, cheat sheets, and peer review reveal about learning? We study assessment practices that are equitable, transparent, and genuinely effective.',
    short: 'What office hours, cheat sheets and peer review reveal about learning.',
    href: '/research#assessment',
  },
}
