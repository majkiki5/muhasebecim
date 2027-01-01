import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import { fetchAyah } from '../lib/api'
import { useAsync } from '../lib/useAsync'
import { useStored } from '../lib/storage'
import { CHAPTERS } from '../data/yasam'
import { SAHABE } from '../data/sahabe'
import { SURAH_TR } from '../data/quranMeta'
import { ErrorBox, Loading } from '../components/Status'
import { IconBook, IconCompass, IconHands, IconPath, IconScroll, IconPeople } from '../components/Icons'

export interface LastRead {
  surah: number
  ayah: number
}

export interface QuizProgress {
  [chapterId: string]: { best: number; done: boolean }
}

/** Günün ayeti: tarih bazlı, herkes aynı gün aynı ayeti görür. */
function dayAyahNumber() {
  const d = new Date()
  const key = d.getFullYear() * 1000 + (Math.floor((+d - +new Date(d.getFullYear(), 0, 0)) / 864e5))
  return ((key * 7919) % 6236) + 1
}

export default function Home() {
  const n = useMemo(dayAyahNumber, [])
  const ayah = useAsync(() => fetchAyah(n), [n])
  const [last] = useStored<LastRead | null>('lastRead', null)
  const [progress] = useStored<QuizProgress>('quiz', {})
  const done = CHAPTERS.filter((c) => progress[c.id]?.done).length

  return (
    <div className="page">
      <section className="hero">
        <p className="bismillah" lang="ar" dir="rtl">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ</p>
        <h1>Esselâmü aleyküm</h1>
        <p className="lead">Kur’an’ı oku, anlamını düşün, hayatına taşı.</p>
      </section>

      <section className="card verse-of-day">
        <div className="eyebrow">Günün ayeti</div>
        {ayah.loading && <Loading />}
        {ayah.error && <ErrorBox error={ayah.error} onRetry={ayah.reload} />}
        {ayah.data && (
          <>
            <p className="arabic" lang="ar" dir="rtl">{ayah.data.arabic}</p>
            <p className="meal">{ayah.data.meal}</p>
            <Link className="ref-link" to={`/kuran/${ayah.data.surah}#a${ayah.data.numberInSurah}`}>
              {ayah.data.surahTr} {ayah.data.surah}:{ayah.data.numberInSurah} →
            </Link>
          </>
        )}
      </section>

      {last && (
        <Link to={`/kuran/${last.surah}#a${last.ayah}`} className="card continue">
          <div>
            <div className="eyebrow">Kaldığın yerden devam et</div>
            <strong>{SURAH_TR[last.surah - 1]} Sûresi, {last.ayah}. ayet</strong>
          </div>
          <span aria-hidden>→</span>
        </Link>
      )}

      <section className="tiles">
        <Link to="/kuran" className="tile">
          <IconBook size={28} />
          <strong>Kur’an-ı Kerîm</strong>
          <span>Arapça metin, 8 meal, sûre tefsiri, sesli okuma</span>
        </Link>
        <Link to="/hadis" className="tile">
          <IconScroll size={28} />
          <strong>Hadisler</strong>
          <span>Sahîh-i Buhârî ve Sahîh-i Müslim</span>
        </Link>
        <Link to="/yasam" className="tile tile-accent">
          <IconPath size={28} />
          <strong>Kur’an’a Göre Yaşamak</strong>
          <span>{done}/{CHAPTERS.length} bölüm tamamlandı</span>
          <div className="progress"><div style={{ width: `${(done / CHAPTERS.length) * 100}%` }} /></div>
        </Link>
        <Link to="/sahabe" className="tile">
          <IconPeople size={28} />
          <strong>Sahâbe Hayatları</strong>
          <span>{SAHABE.length} sahâbînin hayatı ve örnekliği</span>
        </Link>
        <Link to="/dualar" className="tile">
          <IconHands size={28} />
          <strong>Namaz Duaları</strong>
          <span>Arapça, okunuş ve anlam</span>
        </Link>
        <Link to="/kible" className="tile">
          <IconCompass size={28} />
          <strong>Kıble Pusulası</strong>
          <span>Konumuna göre Kâbe yönü</span>
        </Link>
      </section>
    </div>
  )
}
