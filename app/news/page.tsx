import type { Metadata } from 'next'
import PageHeader from '@/components/sections/PageHeader'
import NewsItem from '@/components/sections/NewsItem'
import { sortedNews } from '@/data/news'

export const metadata: Metadata = {
  title: 'News — ECCE',
  description:
    'Teaching awards for David O\'Neill, McCormick and Northwestern coverage, and prizes won by capstone teams he advises.',
}

export default function NewsPage() {
  const sorted = sortedNews()
  return (
    <main>
      <PageHeader label="In the press" title="News" />
      <section className="section section-white">
        <div className="section-inner news-list">
          {sorted.map((entry) => (
            <NewsItem key={entry.id} entry={entry} />
          ))}
        </div>
      </section>
    </main>
  )
}
