import { useEffect } from 'react'
import { SURAH_TR } from '../data/quranMeta'
import { getSureTefsir } from '../data/sureTefsir'
import { parseRef } from '../data/yasam'

interface Props {
  surah: number
  mekki?: boolean
  ayetSayisi?: number
  onClose: () => void
  /** Öne çıkan bir ayete tıklanınca (aynı sûredeki) ayet numarası */
  onGoto: (ayah: number) => void
}

/** Sûre tefsiri: adının anlamı, ana konusu ve öne çıkan ayetleri. */
export default function TafsirPanel({ surah, mekki, ayetSayisi, onClose, onGoto }: Props) {
  const t = getSureTefsir(surah)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label="Sûre tefsiri" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-head">
          <div>
            <div className="eyebrow">Sûre tefsiri</div>
            <h2>{SURAH_TR[surah - 1]} Sûresi</h2>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Kapat">✕</button>
        </div>

        <div className="sheet-body tefsir">
          {!t ? (
            <p className="note">Bu sûre için tefsir özeti henüz eklenmedi.</p>
          ) : (
            <>
              <dl className="tefsir-meta">
                <div><dt>Adının anlamı</dt><dd>{t.anlam}</dd></div>
                {mekki != null && <div><dt>İndiği yer</dt><dd>{mekki ? 'Mekke' : 'Medine'}</dd></div>}
                {ayetSayisi != null && <div><dt>Ayet sayısı</dt><dd>{ayetSayisi}</dd></div>}
              </dl>

              <p className="tefsir-ozet">{t.ozet}</p>

              <h3>Ana konuları</h3>
              <ul className="tefsir-list">
                {t.konular.map((k) => <li key={k}>{k}</li>)}
              </ul>

              {t.ayetler.length > 0 && (
                <>
                  <h3>Öne çıkan ayetler</h3>
                  <ul className="tefsir-ayetler">
                    {t.ayetler.map((a) => {
                      const r = parseRef(a.ref)
                      return (
                        <li key={a.ref}>
                          <button className="link-btn" onClick={() => onGoto(r.from)}>
                            {r.surah}:{r.from}{r.to !== r.from ? `–${r.to}` : ''}
                          </button>{' '}
                          <span>{a.not}</span>
                        </li>
                      )
                    })}
                  </ul>
                </>
              )}
            </>
          )}
        </div>
        <p className="muted small sheet-foot">
          Bu özet Kıblenümâ için hazırlanmıştır; bir hocanın kontrolünden geçirilmesi önerilir. Tefsirler âlimlerin açıklamalarıdır, ayetin kendisi değildir.
        </p>
      </div>
    </div>
  )
}
