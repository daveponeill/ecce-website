import type { Metadata } from 'next'
import PageHeader from '@/components/sections/PageHeader'
import PubSection from '@/components/sections/PubSection'
import { engineeringEducationPubs, otherPubs } from '@/data/publications'

export const metadata: Metadata = {
  title: 'Publications — ECCE',
  description:
    'Publications from David O\'Neill and the ECCE group: ASEE and other conference papers on engineering education, plus earlier physiology and biomedical engineering work.',
}

export default function PublicationsPage() {
  return (
    <main>
      <PageHeader label="Our work" title="Publications" />
      <section className="section">
        <div className="section-inner">
          <PubSection id="engineering-education" category="Engineering Education" publications={engineeringEducationPubs} />
          <PubSection category="Other" publications={otherPubs} />
        </div>
      </section>
    </main>
  )
}
