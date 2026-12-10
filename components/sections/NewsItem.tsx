import type { NewsEntry } from '@/data/news'

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

export default function NewsItem({ entry }: { entry: NewsEntry }) {
  return (
    <article className="news-item" id={entry.id}>
      <p className="news-meta">
        <span className="news-kind">{entry.kind}</span>
        <time dateTime={entry.date}>{entry.dateLabel ?? formatDate(entry.date)}</time>
      </p>
      <h2>{entry.title}</h2>
      <p>{entry.summary}</p>
      {entry.quote && (
        <blockquote className="news-quote">
          &ldquo;{entry.quote.text}&rdquo;
          <cite>{entry.quote.attribution}</cite>
        </blockquote>
      )}
      <ul className="news-links">
        {entry.links.map((l) => (
          <li key={l.href}>
            <a href={l.href} target="_blank" rel="noopener noreferrer">
              <strong>{l.label}:</strong> {l.title} →
            </a>
          </li>
        ))}
      </ul>
    </article>
  )
}
