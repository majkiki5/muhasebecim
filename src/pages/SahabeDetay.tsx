import { Link, Navigate, useParams } from 'react-router-dom'
import { GRUPLAR, SAHABE, getSahabi } from '../data/sahabe'
import { useStored } from '../lib/storage'
import AyetCard from '../components/AyetCard'
import { IconBack, IconNext } from '../components/Icons'

export default function SahabeDetay() {
  const { id } = useParams()
  const s = getSahabi(id)
  const [okunan, setOkunan] = useStored<Record<string, boolean>>('sahabeOkunan', {})
  if (!s) return <Navigate to="/sahabe" replace />
  const i = SAHABE.indexOf(s)
  const next = SAHABE[i + 1]
  const prev = SAHABE[i - 1]
  const grup = GRUPLAR.find((g) => g.id === s.grup)

  return (
    <article className="page lesson">
      <Link to="/sahabe" className="back-link"><IconBack size={18} /> Tüm sahâbîler</Link>
      <header className="page-head">
        <div className="eyebrow">{grup?.ad}</div>
        <h1>{s.ad}</h1>
        {s.lakap && <p className="sahabe-lakap lg">{s.lakap}</p>}
        <p className="muted small">Vefatı: {s.vefat}</p>
      </header>

      <p className="lead">{s.ozet}</p>

      <div className="degisim-kart" aria-label="Değişim">
        <span>{s.degisim.split('→')[0].trim()}</span>
        <span className="degisim-ok" aria-hidden>↓</span>
        <strong>{s.degisim.split('→')[1]?.trim()}</strong>
      </div>

      <ol className="hayat-akis">
        <li className="akis once">
          <div className="akis-baslik"><span className="akis-no">1</span><h2>İslâm’dan önce</h2></div>
          {s.once.map((p, j) => <p key={j}>{p}</p>)}
        </li>
        <li className="akis donum">
          <div className="akis-baslik"><span className="akis-no">2</span><h2>Dönüm noktası</h2></div>
          <p>{s.donum}</p>
        </li>
        <li className="akis sonra">
          <div className="akis-baslik"><span className="akis-no">3</span><h2>İslâm’dan sonra</h2></div>
          {s.sonra.map((p, j) => <p key={j}>{p}</p>)}
        </li>
      </ol>

      <section className="card">
        <h2>Öne çıkan özellikleri</h2>
        <ul className="tefsir-list">
          {s.ozellikler.map((o) => <li key={o}>{o}</li>)}
        </ul>
      </section>

      {(s.ayetler?.length || s.hadisler?.length) && (
        <section className="lesson-section">
          <h2>Kur’an’da ve hadislerde</h2>
          {s.ayetler?.map((r) => <AyetCard key={r} refStr={r} />)}
          {s.hadisler?.map((h, j) => (
            <figure key={j} className="hadis-quote">
              <blockquote>“{h.text}”</blockquote>
              <figcaption>{h.source}</figcaption>
            </figure>
          ))}
        </section>
      )}

      <section className="card amel">
        <h2>Bizim için ders</h2>
        <p>{s.ders}</p>
        <label className="toggle">
          <input type="checkbox" checked={!!okunan[s.id]} onChange={(e) => setOkunan((o) => ({ ...o, [s.id]: e.target.checked }))} />
          Okudum
        </label>
      </section>

      <nav className="pager">
        {prev ? <Link to={`/sahabe/${prev.id}`} className="btn btn-ghost"><IconBack size={18} /> {prev.ad.replace(/^Hz\. /, '')}</Link> : <span />}
        {next && <Link to={`/sahabe/${next.id}`} className="btn btn-primary">{next.ad.replace(/^Hz\. /, '')} <IconNext size={18} /></Link>}
      </nav>
    </article>
  )
}
