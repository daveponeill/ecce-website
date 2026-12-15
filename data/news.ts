export interface NewsLink {
  label: string   // e.g. "Northwestern Now"
  title: string   // headline of the piece
  href: string
}

export interface NewsEntry {
  id: string
  date: string        // ISO yyyy-mm-dd; used for sorting (and display unless dateLabel is set)
  dateLabel?: string  // for imprecise dates, e.g. 'Fall 2026' or 'September 2024'
  kind: 'Award' | 'Press' | 'Group'
  title: string
  summary: string
  quote?: { text: string; attribution: string }
  links: NewsLink[]
}

// Add new entries anywhere in the array — the page sorts newest-first.
export const news: NewsEntry[] = [
  {
    id: 'debut-kidney-prize-2026',
    date: '2026-10-22',
    kind: 'Press',
    title: 'Capstone team wins national prize for ICU hydration-monitoring device',
    summary:
      'A four-person BME capstone team, guided by David O\u2019Neill, won the $15,000 Kidney Technology Development Prize in the 2026\u201327 DEBUT Challenge, run by NIBIB and VentureWell. Their device, UroSense, sits between a Foley catheter and its collection bag and uses infrared sensors to track urine output and concentration in ICU patients.',
    quote: {
      text: 'It wasn\u2019t just research for research\u2019s sake',
      attribution: 'David O\u2019Neill',
    },
    links: [
      {
        label: 'McCormick News',
        title: 'Student Team Wins National Prize for ICU Hydration Monitoring Device',
        href: 'https://www.mccormick.northwestern.edu/news/articles/2026/10/student-team-wins-national-prize-for-icu-hydration-monitoring-device/',
      },
    ],
  },
  {
    id: 'university-teaching-award-2026',
    date: '2026-04-30',
    kind: 'Award',
    title: 'David O’Neill honored with a 2026 University Teaching Award',
    summary:
      'Northwestern named David O’Neill one of seven 2026 University Teaching Award recipients for undergraduate teaching. He holds the Charles Deering McCormick Distinguished Professor of Instruction title for a three-year term beginning in 2026–27.',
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
  {
    id: 'socratic-testing-ai-2026',
    date: '2026-09-01',
    dateLabel: 'Fall 2026',
    kind: 'Press',
    title: 'Piloting an AI-conducted \u201CSocratic\u201D exam in Fluid Mechanics',
    summary:
      'McCormick magazine profiles an AI-run conversational exam developed at Northwestern by Ilya Mikhelson. David O\u2019Neill piloted it as an optional midterm in his spring 2026 Fluid Mechanics course (66 students), hand-graded the transcripts, and is part of the research team refining the tool.',
    links: [
      {
        label: 'McCormick Magazine, Fall 2026',
        title: 'Socratic Testing Enabled by AI',
        href: 'https://www.mccormick.northwestern.edu/magazine/fall-2026/socratic-testing-enabled-by-ai/',
      },
    ],
  },
  {
    id: 'cole-higgins-award-2024',
    date: '2024-09-01',
    dateLabel: 'September 2024',
    kind: 'Award',
    title: 'David O\u2019Neill receives a 2024 Cole-Higgins Award for Excellence in Teaching',
    summary:
      'McCormick recognized David O\u2019Neill as one of five 2024 Cole-Higgins Award winners, honoring his work across the biomedical engineering curriculum and his mentoring of senior capstone design teams.',
    quote: {
      text: 'extraordinary impact on student learning and professional development across the biomedical engineering curriculum',
      attribution: 'Award citation',
    },
    links: [
      {
        label: 'McCormick News',
        title: 'Northwestern Engineering Names Winners of 2024 Cole-Higgins Awards',
        href: 'https://www.mccormick.northwestern.edu/news/articles/2024/09/northwestern-engineering-names-winners-of-2024-cole-higgins-awards/',
      },
    ],
  },
  {
    id: 'rising-to-the-challenge-2020',
    date: '2020-03-01',
    dateLabel: 'Spring 2020',
    kind: 'Press',
    title: 'Rebuilding the BME lab experience for remote learning',
    summary:
      'In McCormick magazine\u2019s roundup of the school\u2019s pandemic response, David O\u2019Neill describes how BME\u2019s hands-on experimental lab courses were rebuilt for remote learning after campus labs closed, including work with Matthew Tresch and Casey Ankeny.',
    quote: {
      text: 'We quickly realized that none of our planned experiments would be possible',
      attribution: 'David O\u2019Neill',
    },
    links: [
      {
        label: 'McCormick Magazine, Spring 2020',
        title: 'Rising to the Challenge',
        href: 'https://www.mccormick.northwestern.edu/magazine/spring-2020/rising-to-the-challenge.html',
      },
    ],
  },
  {
    id: 'asee-bed-teaching-award-2023',
    date: '2023-07-01',
    kind: 'Award',
    title: 'David O\u2019Neill wins the ASEE Biomedical Engineering Division Teaching Award',
    summary:
      'The ASEE Biomedical Engineering Division named David O\u2019Neill the recipient of its 2023 Biomedical Engineering Teaching Award, announced in the division\u2019s newsletter just after the 2023 ASEE Annual Conference.',
    links: [
      {
        label: 'ASEE BED Newsletter',
        title: '2023 BED Award Winners (July 1, 2023 issue)',
        href: 'https://sites.asee.org/bed/wp-content/uploads/sites/24/2023/07/July-1-Newsletter.pdf',
      },
    ],
  },
]

/** Newest first. Used by the News page and the home-page preview. */
export const sortedNews = (): NewsEntry[] =>
  [...news].sort((a, b) => b.date.localeCompare(a.date))

/** 'Fall 2026' style label if given, otherwise 'April 30, 2026'. */
export const newsDateText = (e: NewsEntry): string =>
  e.dateLabel ??
  new Date(`${e.date}T12:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
