import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchSurahList, normalizeTr } from '../lib/api'
import { useAsync } from '../lib/useAsync'
import { ErrorBox, Loading } from '../components/Status'
import { IconSearch } from '../components/Icons'

export default function SurahList() {
  const list = useAsync(fetchSurahList, [])
  const [q, setQ] = useState('')

  const filtered = useMemo(() => {
    if (!list.data) return []
    const nq = normalizeTr(q.trim())
    if (!nq) return list.data
    return list.data.filter((s) => normalizeTr(s.tr).includes(nq) || String(s.number) === nq)
  }, [list.data, q])

  return (
    <div className="page">
      <header className="page-head">
        <h1>Kur’an-ı Kerîm</h1>
        <p className="muted">114 sûre · 6236 ayet</p>
      </header>

      <label className="search">
        <IconSearch size={18} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Sûre adı ya da numarası (ör. Yâsîn, 36)" />
      </label>

      {list.loading && <Loading />}
      {list.error && <ErrorBox error={list.error} onRetry={list.reload} />}

      <ul className="surah-grid">
        {filtered.map((s) => (
          <li key={s.number}>
            <Link to={`/kuran/${s.number}`} className="surah-item">
              <span className="num-badge">{s.number}</span>
              <span className="surah-meta">
                <strong>{s.tr}</strong>
                <small className="muted">
                  {s.revelationType === 'Meccan' ? 'Mekkî' : 'Medenî'} · {s.numberOfAyahs} ayet
                </small>
              </span>
              <span className="surah-ar" lang="ar" dir="rtl">{s.name.replace('سُورَةُ ', '')}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
