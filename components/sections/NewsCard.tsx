import Link from 'next/link'
import { type NewsEntry, newsDateText } from '@/data/news'

/** Compact news teaser for the home page. The full story lives on /news. */
export default function NewsCard({ entry }: { entry: NewsEntry }) {
  return (
    <Link href={`/news#${entry.id}`} className={`news-card news-card--${entry.kind.toLowerCase()}`}>
      <p className="news-card-meta">
        <span className="news-card-kind">{entry.kind}</span>
        <time dateTime={entry.date}>{newsDateText(entry)}</time>
      </p>
      <h3>{entry.title}</h3>
      <p className="news-card-summary">{entry.summary}</p>
      <span className="news-card-more" aria-hidden="true">Read more →</span>
    </Link>
  )
}
