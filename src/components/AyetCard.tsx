import { Link } from 'react-router-dom'
import { fetchAyahRange, joinMeal } from '../lib/api'
import { useAsync } from '../lib/useAsync'
import { useSettings } from '../lib/storage'
import { SURAH_TR } from '../data/quranMeta'
import { parseRef } from '../data/yasam'

/** "2:155-157" gibi bir referansın Arapça metnini ve mealini canlı olarak gösterir. */
export default function AyetCard({ refStr }: { refStr: string }) {
  const { surah, from, to } = parseRef(refStr)
  const [settings] = useSettings()
  const meal = settings.meals[0] ?? 'tr.diyanet'
  const res = useAsync(() => fetchAyahRange(surah, from, to, meal), [surah, from, to, meal])
  const label = `${SURAH_TR[surah - 1]} ${surah}:${from}${to !== from ? `-${to}` : ''}`

  return (
    <figure className="ayet-card">
      {res.loading && <div className="skeleton" />}
      {res.error && <p className="muted small">Ayet yüklenemedi ({label}).</p>}
      {res.data && (
        <>
          <p className="arabic sm" lang="ar" dir="rtl">{res.data.map((a) => a.arabic).join(' ۝ ')}</p>
          <blockquote>
            {joinMeal(res.data, meal).map((p, _i, all) => (
              <span key={p.label}>
                {(all.length > 1 || p.label.includes('–')) && <sup>{p.label}</sup>} {p.text}{' '}
              </span>
            ))}
          </blockquote>
        </>
      )}
      <figcaption>
        <Link to={`/kuran/${surah}#a${from}`}>{label} →</Link>
      </figcaption>
    </figure>
  )
}
