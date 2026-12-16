import Hero from '@/components/sections/Hero'
import ResearchCard from '@/components/sections/ResearchCard'
import FundingStrip from '@/components/sections/FundingStrip'
import PeoplePreviewCard from '@/components/sections/PeoplePreviewCard'
import NewsCard from '@/components/sections/NewsCard'
import PublicationItem from '@/components/primitives/PublicationItem'
import SectionLabel from '@/components/primitives/SectionLabel'
import Button from '@/components/primitives/Button'
import { THEMES, THEME_ORDER, type ThemeKey } from '@/data/themes'
import { sortedNews } from '@/data/news'
import { engineeringEducationPubs, otherPubs } from '@/data/publications'

const allPubs = [...engineeringEducationPubs, ...otherPubs]
// Newest published work: skip anything still under review, keep list order within a year.
const recentPubs = allPubs
  .filter((p) => !p.venue.includes('under review'))
  .sort((a, b) => b.year - a.year)
  .slice(0, 3)
const underReview = allPubs.filter((p) => p.venue.includes('under review')).length
const latestNews = sortedNews().slice(0, 3)

const CognitionIcon = () => (
  <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="48" height="48" rx="10" fill="#E0EFE8"/>
    <circle cx="24" cy="18" r="8" fill="#7B4FA6"/>
    <path d="M10 42 Q10 30 24 30 Q38 30 38 42" fill="#7B4FA6"/>
    <polygon points="24,4 25.8,10 32,10 27,13.8 29,20 24,16.2 19,20 21,13.8 16,10 22.2,10"
             fill="#C07C1A"/>
  </svg>
)

const CultureIcon = () => (
  <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="48" height="48" rx="10" fill="#FBF3E0"/>
    <circle cx="16" cy="18" r="6" fill="#4E2A84"/>
    <path d="M8 38 Q8 29 16 29 Q24 29 24 38" fill="#4E2A84"/>
    <circle cx="32" cy="18" r="6" fill="#2E7D6B"/>
    <path d="M24 38 Q24 29 32 29 Q40 29 40 38" fill="#2E7D6B"/>
    <path d="M19 13 Q24 6 29 13"
          fill="none" stroke="#C07C1A" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="24" cy="7" r="3.5" fill="#C07C1A"/>
  </svg>
)

const EducationIcon = () => (
  <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="48" height="48" rx="10" fill="#F0EDE4"/>
    <path d="M24 13 Q16 8 7 10 V35 Q16 33 24 38 Q32 33 41 35 V10 Q32 8 24 13Z"
          fill="white" stroke="#C8BEE0" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M24 13 V38" stroke="#C8BEE0" strokeWidth="1.5"/>
    <path d="M12 17 Q17 16 20 18 M12 23 Q17 22 20 24 M12 29 Q16 28 19 29 M28 18 Q31 16 36 17 M28 24 Q31 22 36 23"
          fill="none" stroke="#E2DDD6" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M28 29 Q31 28 36 29" fill="none" stroke="#2E7D6B" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
)

const THEME_CARD_ICON: Record<ThemeKey, React.ReactNode> = {
  cognition: <CognitionIcon />,
  culture: <CultureIcon />,
  education: <EducationIcon />,
}

export default function Home() {
  return (
    <main>
      <Hero />

      <hr className="divider" />

      {/* Research themes */}
      <section className="section section-alt">
        <div className="section-inner">
          <SectionLabel>What we study</SectionLabel>
          <h2 className="section-h">Research themes</h2>
          <p className="section-lede">
            Four projects in three themes, from faculty identity in graduate mentoring to office hours.
          </p>
          <div className="research-grid">
            {THEME_ORDER.map((k) => (
              <ResearchCard
                key={k}
                icon={THEME_CARD_ICON[k]}
                title={THEMES[k].title}
                description={THEMES[k].long}
                href={THEMES[k].href}
              />
            ))}
          </div>
        </div>
      </section>

      {/* NSF funding strip */}
      <FundingStrip
        awardTitle="Research Initiation: The Influences of Engineering and Science Identities among Faculty in the Mentoring of Graduate Students"
        awardNumber="2306239"
        amount="$199,982"
        years="2023–2026"
      />

      {/* Team preview */}
      <section className="section section-white">
        <div className="section-inner">
          <SectionLabel>The team</SectionLabel>
          <h2 className="section-h">Who we are</h2>
          <p className="section-lede">
            David O&apos;Neill&apos;s research group in Northwestern BME, working with collaborators in
            the Feinberg School of Medicine and McCormick.
          </p>
          <div className="people-grid">
            <PeoplePreviewCard
              name="David O'Neill"
              role="Distinguished Professor of Instruction · Principal Investigator"
              imageSrc="/images/headshots/david-oneill.jpg"
              href="/people#dave"
            />
            <PeoplePreviewCard
              name="Delan Hao"
              role="PhD Candidate"
              href="/people#delan"
            />
            <PeoplePreviewCard
              name="Kate Manion"
              role="Undergraduate Researcher"
              imageSrc="/images/headshots/kate-manion.png"
              href="/people#kate"
            />
            <PeoplePreviewCard
              name="Ethan Cisneros"
              role="PhD Candidate Collaborator"
              imageSrc="/images/headshots/ethan-cisneros.png"
              href="/people#ethan"
            />
          </div>
          <Button variant="ghost" href="/people">Meet the full team →</Button>
        </div>
      </section>

      {/* Publications preview */}
      <section className="section section-alt">
        <div className="section-inner">
          <SectionLabel>Our work</SectionLabel>
          <h2 className="section-h">Recent publications</h2>
          <p className="section-lede">
            The full list has {allPubs.length} publications, {underReview} of them under review.
          </p>
          <ul className="pub-list home-pubs">
            {recentPubs.map((pub) => (
              <PublicationItem key={pub.id ?? pub.title} {...pub} />
            ))}
          </ul>
          <Button variant="ghost" href="/publications">All publications →</Button>
        </div>
      </section>

      {/* News preview */}
      <section className="section section-white">
        <div className="section-inner">
          <SectionLabel>In the press</SectionLabel>
          <h2 className="section-h">News</h2>
          <p className="section-lede">Teaching awards, McCormick coverage and prizes won by capstone teams.</p>
          <div className="news-grid">
            {latestNews.map((entry) => (
              <NewsCard key={entry.id} entry={entry} />
            ))}
          </div>
          <Button variant="ghost" href="/news">All news →</Button>
        </div>
      </section>

      {/* Contact band */}
      <section className="section section-alt">
        <div className="section-inner contact-band">
          <div>
            <SectionLabel>Get in touch</SectionLabel>
            <h2 className="section-h">Questions or collaborations?</h2>
            <p className="section-lede" style={{ marginBottom: 0 }}>
              Northwestern students can join active projects. Collaborators and other
              education researchers: write to David.
            </p>
          </div>
          <div className="contact-band-actions">
            <Button variant="primary" href="mailto:david.oneill@northwestern.edu">Email David</Button>
            <Button variant="ghost" href="/contact">Contact details</Button>
          </div>
        </div>
      </section>
    </main>
  )
}
