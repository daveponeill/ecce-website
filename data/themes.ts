// The four research themes. One source for the hero panels and the Research cards.
// `word` is the logo word (E·C·C·E) each theme sits behind in the hero scenes.

export type ThemeKey = 'identity' | 'wellbeing' | 'mentorship' | 'assessment'

export interface Theme {
  key: ThemeKey
  word: string        // logo word shown on the tile
  tile: 'engineering' | 'cognition' | 'culture' | 'education'  // CSS colour set
  title: string
  long: string        // full card copy
  short: string       // one-line version shown in the hero panels
  caption: string     // what the hero scene shows, in the floor strip under it
  href: string
}

export const THEME_ORDER: ThemeKey[] = ['identity', 'wellbeing', 'mentorship', 'assessment']

export const THEMES: Record<ThemeKey, Theme> = {
  identity: {
    key: 'identity',
    word: 'Engineering',
    tile: 'engineering',
    title: 'Engineering Identity',
    long: 'We study identity formation across career stages, from undergraduates to faculty mentors: how people come to see themselves as engineers and researchers.',
    short: 'How people come to see themselves as engineers and researchers, from undergraduates to faculty mentors.',
    caption: 'Who I am as an engineer',
    href: '/research#identity',
  },
  wellbeing: {
    key: 'wellbeing',
    word: 'Cognition',
    tile: 'cognition',
    title: 'Doctoral Wellbeing',
    long: 'We study how wellbeing and identity interact when BME doctoral students sit their qualifying exams.',
    short: 'How wellbeing and identity interact for doctoral students facing qualifying exams.',
    caption: 'How learners think',
    href: '/research#wellbeing',
  },
  mentorship: {
    key: 'mentorship',
    word: 'Culture',
    tile: 'culture',
    title: 'Mentorship & Culture',
    long: 'We examine how faculty identities shape graduate mentoring: the professional self-perceptions mentors bring, and how those perceptions affect the students they guide.',
    short: 'How faculty identities shape the way they mentor graduate students.',
    caption: 'How groups work together',
    href: '/research#mentorship',
  },
  assessment: {
    key: 'assessment',
    word: 'Education',
    tile: 'education',
    title: 'Assessment Practice',
    long: 'We study what office hours, cheat sheets and peer review reveal about how students learn, and which assessment practices are equitable and effective.',
    short: 'What office hours, cheat sheets and peer review reveal about learning.',
    caption: 'How instructors teach',
    href: '/research#assessment',
  },
}
