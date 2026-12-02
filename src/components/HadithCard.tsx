import { useState } from 'react'
import type { Hadith } from '../lib/api'

interface Props {
  h: Hadith
  bookName: string
  sectionName?: string
  highlight?: string
}

/** Türkçe metindeki kaba OCR boşluklarını ve fazladan satırları toparlar. */
const tidy = (s: string) =>
  s
    .replace(/İZAHI İÇİN BURAYA TIKLA/gi, '')
    .replace(/\s+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim()

export default function HadithCard({ h, bookName, sectionName }: Props) {
  const [showAr, setShowAr] = useState(false)
  const [open, setOpen] = useState(false)
  const text = tidy(h.text || '')
  const long = text.length > 900

  return (
    <article className="card hadith">
      <header className="hadith-head">
        <span className="tag">{bookName} · {h.hadithnumber}</span>
        {sectionName && <span className="muted small">{sectionName}</span>}
      </header>
      {text ? (
        <p className={`hadith-text ${long && !open ? 'clamp' : ''}`}>{text}</p>
      ) : (
        <p className="muted">Bu numara için Türkçe metin bulunmuyor.</p>
      )}
      <div className="hadith-actions">
        {long && (
          <button className="link-btn" onClick={() => setOpen((v) => !v)}>
            {open ? 'Kısalt' : 'Devamını oku'}
          </button>
        )}
        {h.arabic && (
          <button className="link-btn" onClick={() => setShowAr((v) => !v)}>
            {showAr ? 'Arapçayı gizle' : 'Arapça metin'}
          </button>
        )}
      </div>
      {showAr && h.arabic && (
        <p className="arabic hadith-ar" lang="ar" dir="rtl">{h.arabic}</p>
      )}
    </article>
  )
}
