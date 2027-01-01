import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { IMAN_ESASLARI, IMANIN_SARTLARI, ISLAMIN_SARTLARI, SARTLAR_KAYNAK, type Dua, type Sart } from '../data/dualar'
import { ESMA, ESMA_HADIS } from '../data/esma'
import { normalizeTr } from '../lib/api'

function SartCard({ title, items, foot, refs }: { title: string; items: Sart[]; foot: string; refs?: string[] }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <ol className="sart-list">
        {items.map((s) => (
          <li key={s.ad}>
            <strong>{s.ad}</strong>
            <span>{s.aciklama}</span>
          </li>
        ))}
      </ol>
      <p className="muted small">{foot}</p>
      {refs && (
        <p className="small">
          {refs.map((r) => {
            const [s, a] = r.split(':')
            return <Link key={r} className="ref-link" to={`/kuran/${s}#a${a.split('-')[0]}`} style={{ marginRight: 12 }}>{r} →</Link>
          })}
        </p>
      )}
    </article>
  )
}

function EsmaCard() {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<number | null>(null)
  const list = useMemo(() => {
    const n = normalizeTr(q.trim())
    return ESMA.map((e, i) => ({ ...e, no: i + 1 })).filter(
      (e) => !n || normalizeTr(e.okunus).includes(n) || normalizeTr(e.anlam).includes(n) || String(e.no) === n,
    )
  }, [q])

  return (
    <article className="card esma" id="esma">
      <h3>Esmâ-ül Hüsnâ — Allah’ın 99 güzel ismi</h3>
      <figure className="hadis-quote">
        <blockquote>{ESMA_HADIS.text}</blockquote>
        <figcaption>{ESMA_HADIS.source}</figcaption>
      </figure>
      <label className="search">
        <input type="search" placeholder="İsim ya da anlam ara (ör. Rahîm, affeden)" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Esmâ ara" />
      </label>
      <ol className="esma-list">
        {list.map((e) => (
          <li key={e.no}>
            <button className="esma-row" onClick={() => setOpen(open === e.no ? null : e.no)} aria-expanded={open === e.no}>
              <span className="esma-no">{e.no}</span>
              <span className="esma-tr">
                <strong>{e.okunus}</strong>
                <span className="muted small">{e.anlam}</span>
              </span>
              <span className="esma-ar" lang="ar" dir="rtl">{e.ar}</span>
            </button>
          </li>
        ))}
        {list.length === 0 && <li className="muted small">Sonuç yok.</li>}
      </ol>
      <p className="muted small">
        Sıralama, Tirmizî’nin rivayetine dayanan ve Türkiye’de yaygın kullanılan listedir. Bazı rivayetlerde birkaç isim farklıdır.
      </p>
    </article>
  )
}

export default function ImanTab({ DuaCard }: { DuaCard: (p: { d: Dua }) => React.ReactNode }) {
  return (
    <>
      <nav className="chips">
        <a className="chip" href="#esma">Esmâ-ül Hüsnâ</a>
        <a className="chip" href="#sartlar">İmanın ve İslâm’ın şartları</a>
      </nav>
      {IMAN_ESASLARI.map((d) => <DuaCard key={d.id} d={d} />)}
      <div id="sartlar" className="stack">
        <SartCard title="İmanın şartları (6)" items={IMANIN_SARTLARI} foot={SARTLAR_KAYNAK.iman.hadis} refs={SARTLAR_KAYNAK.iman.ayetler} />
        <SartCard title="İslâm’ın şartları (5)" items={ISLAMIN_SARTLARI} foot={SARTLAR_KAYNAK.islam.hadis} />
      </div>
      <EsmaCard />
    </>
  )
}
