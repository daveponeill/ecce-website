import type { Metadata } from 'next'
import PageHeader from '@/components/sections/PageHeader'
import ResearchDetail from '@/components/sections/ResearchDetail'
import SectionLabel from '@/components/primitives/SectionLabel'
import { type PublicationItemProps } from '@/components/primitives/PublicationItem'
import { THEMES, type Theme } from '@/data/themes'

export const metadata: Metadata = {
  title: 'Research — ECCE',
  description:
    'Four projects in three themes: faculty identity and graduate mentoring; doctoral wellbeing and office hours; and testing aids in engineering courses.',
}

const identityPubs: PublicationItemProps[] = [
  {
    authors: 'Cisneros, E. and <strong>O\'Neill, D.P.</strong>',
    title: 'Comparing Implicit and Explicit Measurements of Engineering and Research Science Identities in Engineering Doctoral Students.',
    venue: '132nd ASEE Annual Conference, Montreal',
    year: 2025,
    link: '/publications#cisneros-oneill-2025-asee',
  },
]

const wellbeingPubs: PublicationItemProps[] = [
  {
    authors: 'Tabora, J., Manion, K., and <strong>O\'Neill, D.P.</strong>',
    title: 'Reliability of PERMA-V(N): A Qualitative Coding Framework for Capturing Well-being Dimensions in Engineering Doctoral Students.',
    venue: '133rd ASEE Annual Conference, Charlotte NC',
    year: 2026,
    link: '/publications#tabora-manion-oneill-2026-perma-v',
  },
  {
    authors: 'Tabora, J., Manion, K., and <strong>O\'Neill, D.P.</strong>',
    title: 'Similar on Paper, Different in Practice: Well-being and Identity Divergence During BME Doctoral Qualifying Examinations.',
    venue: '133rd ASEE Annual Conference, Charlotte NC',
    year: 2026,
    link: '/publications#tabora-manion-oneill-2026-wellbeing-identity',
  },
  {
    authors: 'Manion, K., Tabora, J., and <strong>O\'Neill, D.P.</strong>',
    title: 'Comparing Broad and Focused Interview Prompts for Biomedical Engineering Doctoral Students Discussing Well-being and Identity.',
    venue: '133rd ASEE Annual Conference, Charlotte NC',
    year: 2026,
    link: '/publications#manion-tabora-oneill-2026-interview-prompts',
  },
  {
    authors: 'Tabora, J., and <strong>O\'Neill, D.P.</strong>',
    title: 'Work in Progress: Exploring Qualifying Exam Experiences in Engineering Doctoral Students using Well-Being Constructs.',
    venue: '132nd ASEE Annual Conference, Montreal',
    year: 2025,
    link: '/publications#tabora-oneill-2025-asee-wip',
  },
]

const assessmentPubs: PublicationItemProps[] = [
  {
    authors: '<strong>O\'Neill, D.P.</strong>',
    title: 'Testing Aids and Their Impacts in Engineering Education: An Early Look at a Scoping Review.',
    venue: '2024 IEEE Frontiers in Education Conference (FIE), Washington DC',
    year: 2024,
    link: '/publications#oneill-2024-fie',
  },
  {
    authors: 'Ankeny, C.J., <strong>O\'Neill, D.P.</strong>, Gentry, K., Eshun, P.',
    title: 'Effectiveness of Inclusive, Reflective Teaching Practices on Problem Solving Proficiency.',
    venue: '131st ASEE Annual Conference, Portland',
    year: 2024,
    link: '/publications#ankeny-oneill-gentry-eshun-2024-asee',
  },
  {
    authors: 'Ankeny, C.J., Gentry, K., <strong>O\'Neill, D.P.</strong>, Eshun, P.',
    title: 'Work-in-Progress: Can in-class peer reviews of written assignments improve problem solving and scientific writing in a standards-based, sophomore laboratory course?',
    venue: '130th ASEE Annual Conference, Baltimore',
    year: 2023,
    award: 'Best of Works-in-Progress Finalist',
    link: '/publications#ankeny-gentry-oneill-eshun-2023-asee-wip',
  },
  {
    authors: 'Ankeny, C.J., Adkins, A., <strong>O\'Neill, D.P.</strong>',
    title: 'Impact of Two Reflective Practices in an Engineering Laboratory Course using Standards-based Grading.',
    venue: '129th ASEE Annual Conference, Minneapolis',
    year: 2022,
    link: '/publications#ankeny-adkins-oneill-2022-asee',
  },
  {
    authors: '<strong>O\'Neill, D.P.</strong>',
    title: 'Redesign of a BME Lab Class to Maintain Hands-on Experimentation Despite Remote Learning Constraints.',
    venue: 'Biomedical Engineering Education, 1: 229–235',
    year: 2021,
    link: '/publications#oneill-2021-bme-education',
  },
  {
    authors: 'Adkins, A., Ankeny, C.J., <strong>O\'Neill, D.P.</strong>',
    title: 'Work-in-progress: Effectiveness of different reflection approaches for improving mastery in an engineering laboratory course.',
    venue: '128th ASEE Annual Conference, Online',
    year: 2021,
    link: '/publications#adkins-ankeny-oneill-2021-asee',
  },
  {
    authors: 'Ankeny, C.J., <strong>O\'Neill, D.P.</strong>, Beckmann, L.',
    title: 'Work-in-progress: Comparison of a standards-based assessment to a traditional, summative rubric in a biomedical engineering laboratory.',
    venue: '127th ASEE Annual Conference, Online',
    year: 2020,
    link: '/publications#ankeny-oneill-beckmann-2020-asee',
  },
  {
    authors: '<strong>O\'Neill, D.P.</strong>, Ankeny, C.J.',
    title: 'Work in progress: Aligning and assessing learning objectives for a biomedical engineering course sequence using standards-based grading within a learning management system.',
    venue: '126th ASEE Annual Conference, Tampa',
    year: 2019,
    award: 'Best of Works-in-Progress Finalist',
    link: '/publications#oneill-ankeny-2019-asee',
  },
]

const officeHoursPubs: PublicationItemProps[] = [
  {
    authors: 'Manion, K., Denzler, J., Strong, T.M., and <strong>O\'Neill, D.P.</strong>',
    title: 'Post-Pandemic Motivations and Barriers for Office Hours Attendance in Biomedical Engineering.',
    venue: '132nd ASEE Annual Conference, Montreal',
    year: 2025,
    award: 'ASEE BED Best DEI Paper Award',
    link: '/publications#manion-denzler-strong-oneill-2025-office-hours',
  },
  {
    authors: 'Schafer, E.A. and <strong>O\'Neill, D.P.</strong>',
    title: 'Work-in-Progress: Improving Student–Instructor Relationships and Help-seeking through Office Hours.',
    venue: '130th ASEE Annual Conference, Baltimore',
    year: 2023,
    award: 'Best of Works-in-Progress Finalist',
    link: '/publications#schafer-oneill-2023-asee-wip',
  },
]

function ThemeHeader({ theme }: { theme: Theme }) {
  return (
    <>
      <SectionLabel>{theme.word}</SectionLabel>
      <h2 className="section-h">{theme.title}</h2>
      <p className="section-lede">{theme.short}</p>
    </>
  )
}

export default function ResearchPage() {
  return (
    <main>
      <PageHeader
        label="What we study"
        title="Research"
        description="Four projects in three themes: faculty identity and graduate mentoring; doctoral wellbeing and office hours; and testing aids in engineering courses."
      />

      <section className="section section-white" id="cognition">
        <div className="section-inner">
          <ThemeHeader theme={THEMES.cognition} />
          <ResearchDetail
            id="identity"
            status="nsf-active"
            statusLabel="NSF Funded · Award #2306239 · $199,982 · 2023–2026"
            title="Engineering & Science Identity in Graduate Mentorship"
            description={
              <>
                <p>The project studies BME and MechE faculty at Northwestern and asks how their identities as engineers and scientists relate to the way they mentor graduate students.</p>
              </>
            }
            publications={identityPubs}
          />
        </div>
      </section>

      <section className="section section-alt" id="culture">
        <div className="section-inner">
          <ThemeHeader theme={THEMES.culture} />
          <ResearchDetail
            id="wellbeing"
            status="nsf-pending"
            statusLabel="Pending NSF Funding"
            title="Doctoral Wellbeing & Identity at the Qualifying Exam"
            description={
              <>
                <p>This project uses longitudinal qualitative methods and the PERMA-V(N) wellbeing framework to understand how BME doctoral students experience qualifying exams.</p>
                <p>We look at how wellbeing and engineering identity interact around the exam, and what that suggests for supporting doctoral students.</p>
              </>
            }
            publications={wellbeingPubs}
          />
          <ResearchDetail
            id="office-hours"
            status="internal"
            statusLabel="Internal Funding · URAP, Murphy Society"
            title="Office Hours: Barriers, Motivations & Inclusive Practice"
            description={
              <>
                <p>This project asks why students do and don&apos;t attend office hours, and which instructional practices make them more equitable and effective.</p>
              </>
            }
            publications={officeHoursPubs}
          />
        </div>
      </section>

      <section className="section section-white" id="education">
        <div className="section-inner">
          <ThemeHeader theme={THEMES.education} />
          <ResearchDetail
            id="testing-aids"
            status="internal"
            statusLabel="Internal Funding · URAP"
            title="Testing Aids in Engineering Assessment"
            description={
              <>
                <p>This project develops methods for rating the quality and strategic use of testing aids in undergraduate engineering courses, and reads cheat sheets and reference sheets as evidence of how students organize and prioritize knowledge.</p>
              </>
            }
            publications={assessmentPubs}
          />
          <p className="also-in">
            Also part of this theme: <a href="#office-hours">Office Hours: Barriers, Motivations &amp; Inclusive Practice</a>, listed under {THEMES.culture.title}.
          </p>
        </div>
      </section>

      <section className="section section-alt" id="opportunities">
        <div className="section-inner">
          <SectionLabel>Get involved</SectionLabel>
          <h2 className="section-h">Opportunities</h2>
          <div className="research-grid">
            <div className="r-card">
              <h3>Postdoctoral Positions</h3>
              <p>No current openings.</p>
            </div>
            <div className="r-card">
              <h3>Students</h3>
              <p>Current Northwestern undergraduate and graduate students can join any active project, with flexible time commitment. Students with their own research questions are welcome.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
