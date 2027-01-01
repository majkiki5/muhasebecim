import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getBook } from '../data/hadithBooks'
import { fetchHadithSection } from '../lib/api'
import { useAsync } from '../lib/useAsync'
import HadithCard from '../components/HadithCard'
import { ErrorBox, Loading } from '../components/Status'
import { IconBack, IconNext } from '../components/Icons'

const PAGE = 20

export default function HadithSection() {
  const { kitap, bolum } = useParams()
  const book = getBook(kitap)
  const n = Number(bolum)
  const idx = book?.sections.findIndex((s) => s.n === n) ?? -1
  const section = book?.sections[idx]
  const [shown, setShown] = useState(PAGE)
  const res = useAsync(async () => (book ? fetchHadithSection(book.api, n) : []), [book?.api, n])

  if (!book || !section) return <div className="page"><p>Bölüm bulunamadı.</p><Link to="/hadis">Hadislere dön</Link></div>

  const prev = book.sections[idx - 1]
  const next = book.sections[idx + 1]
  const items = res.data?.filter((h) => h.text?.trim()) ?? []

  return (
    <div className="page">
      <Link to={`/hadis?kitap=${book.slug}`} className="back-link"><IconBack size={18} /> {book.name}</Link>
      <header className="page-head">
        <div className="eyebrow">{book.name} · {section.n}. kitap</div>
        <h1>{section.tr}</h1>
        {res.data && <p className="muted">{items.length} hadis</p>}
      </header>

      {res.loading && <Loading label="Hadisler yükleniyor…" />}
      {res.error && <ErrorBox error={res.error} onRetry={res.reload} />}

      <section className="stack">
        {items.slice(0, shown).map((h) => (
          <HadithCard key={h.hadithnumber} h={h} bookName={book.name} />
        ))}
      </section>

      {items.length > shown && (
        <button className="btn btn-ghost wide" onClick={() => setShown((s) => s + PAGE)}>
          Daha fazla göster ({items.length - shown} kaldı)
        </button>
      )}

      <nav className="pager">
        {prev ? (
          <Link to={`/hadis/${book.slug}/${prev.n}`} className="btn btn-ghost" onClick={() => setShown(PAGE)}><IconBack size={18} /> {prev.tr}</Link>
        ) : <span />}
        {next && (
          <Link to={`/hadis/${book.slug}/${next.n}`} className="btn btn-primary" onClick={() => setShown(PAGE)}>{next.tr} <IconNext size={18} /></Link>
        )}
      </nav>
    </div>
  )
}
