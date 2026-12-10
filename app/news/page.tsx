import type { Metadata } from 'next'
import PageHeader from '@/components/sections/PageHeader'
import NewsItem from '@/components/sections/NewsItem'
import { news } from '@/data/news'

export const metadata: Metadata = { title: 'News — ECCE' }

export default function NewsPage() {
  const sorted = [...news].sort((a, b) => b.date.localeCompare(a.date))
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
