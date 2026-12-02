import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { HADITH_BOOKS, type HadithBook } from '../data/hadithBooks'
import { fetchHadith, searchHadith, type Hadith } from '../lib/api'
import HadithCard from '../components/HadithCard'
import { ErrorBox, Loading } from '../components/Status'
import { IconSearch } from '../components/Icons'

const sectionOf = (b: HadithBook, n: number) => b.sections.find((s) => n >= s.first && n <= s.last)

export default function HadithHome() {
  const [params, setParams] = useSearchParams()
  const book = HADITH_BOOKS.find((b) => b.slug === params.get('kitap')) ?? HADITH_BOOKS[0]
  const [mode, setMode] = useState<'no' | 'word'>('no')
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Hadith[] | null>(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  const run = async (e: React.FormEvent) => {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    setBusy(true)
    setErr(null)
    setResults(null)
    try {
      if (mode === 'no') {
        const n = Number(q)
        if (!Number.isInteger(n) || n < 1 || n > book.total) throw new Error(`1 ile ${book.total} arasında bir numara gir`)
        const h = await fetchHadith(book.api, n)
        setResults(h ? [h] : [])
      } else {
        if (q.length < 3) throw new Error('En az 3 harf gir')
        setResults(await searchHadith(book.api, q))
      }
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="page">
      <header className="page-head">
        <h1>Hadis-i Şerifler</h1>
        <p className="muted">İslâm âlimlerince en sahih kabul edilen iki hadis kitabı</p>
      </header>

      <div className="segmented" role="tablist">
        {HADITH_BOOKS.map((b) => (
          <button
            key={b.slug}
            role="tab"
            aria-selected={b.slug === book.slug}
            className={b.slug === book.slug ? 'on' : ''}
            onClick={() => {
              setParams({ kitap: b.slug })
              setResults(null)
            }}
          >
            {b.name}
          </button>
        ))}
      </div>
      <p className="muted small center">{book.author}</p>

      <form className="card search-card" onSubmit={run}>
        <div className="segmented sm">
          <button type="button" className={mode === 'no' ? 'on' : ''} onClick={() => setMode('no')}>Numarayla bul</button>
          <button type="button" className={mode === 'word' ? 'on' : ''} onClick={() => setMode('word')}>Kelimeyle ara</button>
        </div>
        <label className="search">
          <IconSearch size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            inputMode={mode === 'no' ? 'numeric' : 'text'}
            placeholder={mode === 'no' ? `Hadis no (1–${book.total})` : 'ör. niyet, komşu, sabır'}
          />
          <button className="btn btn-primary" disabled={busy}>Ara</button>
        </label>
        {mode === 'word' && (
          <p className="muted small">İlk aramada kitabın tamamı indirilir (yaklaşık 7–10 MB); sonraki aramalar hızlıdır.</p>
        )}
      </form>

      {busy && <Loading label={mode === 'word' ? 'Kitap indiriliyor ve aranıyor…' : 'Hadis getiriliyor…'} />}
      {err && <ErrorBox error={err} />}
      {results && (
        <section className="stack">
          <p className="muted small">{results.length ? `${results.length} sonuç${results.length >= 60 ? ' (ilk 60)' : ''}` : 'Sonuç bulunamadı.'}</p>
          {results.map((h) => (
            <HadithCard key={h.hadithnumber} h={h} bookName={book.name} sectionName={sectionOf(book, h.hadithnumber)?.tr} />
          ))}
        </section>
      )}

      <h2 className="section-title">Kitaplar (bölümler)</h2>
      <ul className="section-list">
        {book.sections.map((s) => (
          <li key={s.n}>
            <Link to={`/hadis/${book.slug}/${s.n}`}>
              <span className="num-badge">{s.n}</span>
              <span className="grow">{s.tr}</span>
              <small className="muted">{s.last - s.first + 1} hadis</small>
            </Link>
          </li>
        ))}
      </ul>
      <p className="muted small">
        Türkçe metinler ve numaralar açık kaynaklı <a href="https://github.com/fawazahmed0/hadith-api" target="_blank" rel="noreferrer">hadith-api</a> veri setinden gelir.
      </p>
    </div>
  )
}
