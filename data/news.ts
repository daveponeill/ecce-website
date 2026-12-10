export interface NewsLink {
  label: string   // e.g. "Northwestern Now"
  title: string   // headline of the piece
  href: string
}

export interface NewsEntry {
  id: string
  date: string        // ISO yyyy-mm-dd; used for sorting and display
  kind: 'Award' | 'Press' | 'Group'
  title: string
  summary: string
  quote?: { text: string; attribution: string }
  links: NewsLink[]
}

// Add new entries anywhere in the array — the page sorts newest-first.
export const news: NewsEntry[] = [
  {
    id: 'university-teaching-award-2026',
    date: '2026-04-30',
    kind: 'Award',
    title: 'David O’Neill honored with a 2026 University Teaching Award',
    summary:
      'Northwestern named David O’Neill one of seven 2026 University Teaching Award recipients, recognizing excellence in undergraduate teaching. He holds the Charles Deering McCormick Distinguished Professor of Instruction title for a three-year term beginning in 2026–27.',
    quote: {
      text: 'He is not merely teaching material, he is shaping how students understand themselves as engineers.',
      attribution: 'Mitra Hartmann, Chair of Biomedical Engineering',
    },
    links: [
      {
        label: 'Northwestern Now',
        title: 'Seven honored with University Teaching Awards',
        href: 'https://news.northwestern.edu/stories/2026/4/northwestern-announces-university-teaching-awards',
      },
      {
        label: 'McCormick News',
        title: 'Bain, O’Neill, and Vijayaraghavan Honored with 2026 University Teaching Awards',
        href: 'https://www.mccormick.northwestern.edu/news/articles/2026/05/bain-oneill-and-vijayaraghavan-honored-with-2026-university-teaching-awards/',
      },
    ],
  },
]
