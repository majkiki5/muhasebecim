import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { GRUPLAR, SAHABE } from '../data/sahabe'
import { normalizeTr } from '../lib/api'
import { useStored } from '../lib/storage'
import { IconCheck, IconNext } from '../components/Icons'

export default function SahabeHome() {
  const [q, setQ] = useState('')
  const [okunan] = useStored<Record<string, boolean>>('sahabeOkunan', {})
  const list = useMemo(() => {
    const n = normalizeTr(q.trim())
    if (!n) return SAHABE
    return SAHABE.filter((s) => normalizeTr([s.ad, s.lakap ?? '', s.ozet, s.degisim, ...s.ozellikler].join(' ')).includes(n))
  }, [q])
  const count = SAHABE.filter((s) => okunan[s.id]).length

  return (
    <div className="page">
      <header className="page-head">
        <h1>Sahâbe Hayatları</h1>
        <p className="muted">
          Peygamberimizi görüp ona iman eden ve Müslüman olarak vefat eden nesil. Her hayat üç adımda anlatılır:
          İslâm’dan önce kimdi, nasıl Müslüman oldu ve İslâm onu nasıl bir insana dönüştürdü.
        </p>
        <p className="muted small">{count} / {SAHABE.length} sahâbînin hayatını okudun</p>
      </header>

      <label className="search">
        <input type="search" placeholder="İsim ya da özellik ara (ör. Bilâl, cömert, ilim)" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Sahâbe ara" />
      </label>

      {GRUPLAR.map((g) => {
        const items = list.filter((s) => s.grup === g.id)
        if (!items.length) return null
        return (
          <section key={g.id} className="stack-sm">
            <div>
              <h2 className="section-title">{g.ad}</h2>
              <p className="muted small">{g.aciklama}</p>
            </div>
            <div className="sahabe-list">
              {items.map((s) => (
                <Link key={s.id} to={`/sahabe/${s.id}`} className="card sahabe-item">
                  <span className={`sahabe-badge ${okunan[s.id] ? 'done' : ''}`} aria-hidden>
                    {okunan[s.id] ? <IconCheck size={18} /> : s.ad.replace(/^Hz\. /, '').charAt(0)}
                  </span>
                  <span className="sahabe-txt">
                    <strong>{s.ad}</strong>
                    {s.lakap && <span className="sahabe-lakap">{s.lakap}</span>}
                    <span className="sahabe-degisim small">
                      <span>{s.degisim.split('→')[0].trim()}</span>
                      <span aria-hidden> → </span>
                      <span className="sonra">{s.degisim.split('→')[1]?.trim()}</span>
                    </span>
                  </span>
                  <IconNext size={18} />
                </Link>
              ))}
            </div>
          </section>
        )
      })}
      {list.length === 0 && <p className="muted">Sonuç bulunamadı.</p>}

      <p className="note">
        Hayat bilgileri siyer kaynaklarındaki yaygın anlatımlara, hadisler Buhârî ve Müslim’e dayanır. Metinler bir hocanın
        kontrolünden geçirilmelidir.
      </p>
    </div>
  )
}
