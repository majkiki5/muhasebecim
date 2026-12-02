import { useState } from 'react'
import { Link } from 'react-router-dom'
import ImanTab from '../components/ImanTab'
import { KURAN_DUALARI, NAMAZ_DUALARI, type Dua, type QuranDua } from '../data/dualar'
import { fetchAyahRange, joinMeal } from '../lib/api'
import { useAsync } from '../lib/useAsync'
import { useSettings, useStored } from '../lib/storage'
import { buildQueue, currentKey, player, usePlayer } from '../lib/audio'
import { IconPause, IconPlay } from '../components/Icons'
import { ZIKIRLER, type Zikir } from '../data/zikirler'
import { Loading } from '../components/Status'

function DuaCard({ d }: { d: Dua }) {
  return (
    <article className="card dua" id={d.id}>
      <header>
        <h3>{d.title}</h3>
        <p className="muted small">{d.when}</p>
      </header>
      <p className="arabic" lang="ar" dir="rtl">{d.arabic}</p>
      <div className="dua-block">
        <span className="eyebrow">Okunuşu</span>
        <p className="translit">{d.okunus}</p>
      </div>
      <div className="dua-block">
        <span className="eyebrow">Anlamı</span>
        <p>{d.anlam}</p>
      </div>
      {d.source && <p className="muted small">{d.source}</p>}
    </article>
  )
}

function QuranDuaCard({ d }: { d: QuranDua }) {
  const [open, setOpen] = useState(false)
  const [settings] = useSettings()
  const res = useAsync(async () => (open ? fetchAyahRange(d.surah, d.from, d.to, 'tr.diyanet') : null), [open, d.surah, d.from, d.to])
  const owner = `dua:${d.id}`
  const ps = usePlayer()
  const now = currentKey(ps, owner)
  const playing = ps.owner === owner && ps.playing
  const listen = () => {
    if (!res.data) return
    if (ps.owner === owner) return ps.playing ? player.pause() : player.resume()
    const q = buildQueue(res.data, d.surah, {
      mode: settings.listenMode,
      reciter: settings.reciter,
      trSource: settings.trSource,
      meal: 'tr.diyanet',
      // Sûrenin tamamı okunuyorsa (Fâtiha hariç) başa besmele eklenir
      besmele: d.from === 1 && d.surah !== 1 && d.surah !== 9,
      label: d.title,
    })
    player.play(owner, q)
  }
  return (
    <article className="card dua" id={d.id}>
      <button className="dua-toggle" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <span>
          <h3>{d.title}</h3>
          <span className="muted small">{d.when} · {d.surah}:{d.from}{d.to !== d.from ? `-${d.to}` : ''}</span>
        </span>
        <span aria-hidden>{open ? '−' : '+'}</span>
      </button>
      {open && res.loading && <Loading />}
      {open && res.error && <p className="muted small">Yüklenemedi, tekrar dene.</p>}
      {open && res.data && (
        <>
          <button className="btn btn-primary listen-btn" onClick={listen}>
            {playing ? <IconPause size={16} /> : <IconPlay size={16} />} {playing ? 'Duraklat' : ps.owner === owner ? 'Devam' : 'Dinle'}
          </button>
          <p className="arabic" lang="ar" dir="rtl">
            {res.data.map((a) => (
              <span key={a.numberInSurah} className={now === `${d.surah}:${a.numberInSurah}` ? 'hl' : ''}>{a.arabic} ۝ </span>
            ))}
          </p>
          <div className="dua-block">
            <span className="eyebrow">Okunuşu</span>
            <p className="translit">{res.data.map((a) => a.translit).join(' ')}</p>
          </div>
          <div className="dua-block">
            <span className="eyebrow">Anlamı (Diyanet)</span>
            <p>{joinMeal(res.data, 'tr.diyanet').map((p) => p.text).join(' ')}</p>
          </div>
          <Link className="ref-link" to={`/kuran/${d.surah}#a${d.from}`}>Kur’an’da aç →</Link>
        </>
      )}
    </article>
  )
}

function NamazTesbihati() {
  const steps = [
    { label: 'Sübhânallâh', ar: 'سُبْحَانَ اللّٰهِ', n: 33 },
    { label: 'Elhamdülillâh', ar: 'اَلْحَمْدُ لِلّٰهِ', n: 33 },
    { label: 'Allâhu ekber', ar: 'اَللّٰهُ أَكْبَرُ', n: 33 },
  ]
  const [state, setState] = useStored('tesbih', { step: 0, count: 0 })
  const cur = steps[state.step]
  const finished = state.step >= steps.length

  const tap = () => {
    if (finished) return
    navigator.vibrate?.(15)
    setState((s) => (s.count + 1 >= steps[s.step].n ? { step: s.step + 1, count: 0 } : { ...s, count: s.count + 1 }))
  }

  return (
    <section className="card tesbih">
      <h3>Namaz tesbihatı</h3>
      <p className="muted small">Namazdan sonra 33’er kez. Saymak için daireye dokun.</p>
      <button className="tesbih-btn" onClick={tap} aria-label="Say">
        {finished ? (
          <span className="tesbih-done">Tamamlandı<br /><small>Lâ ilâhe illallâhu vahdehû lâ şerîke leh…</small></span>
        ) : (
          <>
            <span className="arabic sm" lang="ar" dir="rtl">{cur.ar}</span>
            <span className="tesbih-count">{state.count}</span>
            <span className="small">{cur.label} · {cur.n}</span>
          </>
        )}
      </button>
      <div className="tesbih-steps">
        {steps.map((s, i) => (
          <span key={s.label} className={i < state.step ? 'done' : i === state.step ? 'cur' : ''}>{s.label}</span>
        ))}
      </div>
      <p className="muted small">Kaynak: Müslim, Mesâcid 146</p>
      <button className="btn btn-ghost" onClick={() => setState({ step: 0, count: 0 })}>Sıfırla</button>
    </section>
  )
}

type ZikirSayac = { count: number; tur: number; hedef?: number }

function ZikirSayaci({ z }: { z: Zikir }) {
  const [all, setAll] = useStored<Record<string, ZikirSayac>>('zikirSayac', {})
  const st = all[z.id] ?? { count: 0, tur: 0 }
  const hedef = st.hedef ?? z.hedef
  const update = (fn: (s: ZikirSayac) => ZikirSayac) => setAll((a) => ({ ...a, [z.id]: fn(a[z.id] ?? { count: 0, tur: 0 }) }))

  const tap = () => {
    update((s) => {
      const h = s.hedef ?? z.hedef
      const next = s.count + 1
      if (next >= h) {
        navigator.vibrate?.([40, 60, 40])
        return { ...s, count: 0, tur: s.tur + 1 }
      }
      navigator.vibrate?.(15)
      return { ...s, count: next }
    })
  }
  const hedefler = Array.from(new Set([z.hedef, 33, 99, 100])).sort((a, b) => a - b)

  return (
    <section className="card tesbih">
      <h3>{z.title}</h3>
      <p className="arabic sm" lang="ar" dir="rtl">{z.ar}</p>
      <p className="translit center">{z.okunus}</p>
      <p className="small center">{z.anlam}</p>
      <button className="tesbih-btn" onClick={tap} aria-label="Say">
        <span className="tesbih-count">{st.count}</span>
        <span className="small">/ {hedef}</span>
        {st.tur > 0 && <span className="small tesbih-tur">{st.tur} tur tamam</span>}
      </button>
      <div className="tesbih-steps" role="group" aria-label="Hedef sayı">
        {hedefler.map((h) => (
          <button key={h} className={`chip sm ${h === hedef ? 'on' : ''}`} onClick={() => update((s) => ({ ...s, hedef: h, count: Math.min(s.count, h - 1) }))}>
            {h}
          </button>
        ))}
      </div>
      <figure className="hadis-quote">
        <blockquote>{z.fazilet}</blockquote>
        <figcaption>{z.kaynak}</figcaption>
      </figure>
      <button className="btn btn-ghost" onClick={() => update((s) => ({ ...s, count: 0, tur: 0 }))}>Sıfırla</button>
    </section>
  )
}

function Tesbih() {
  const [sec, setSec] = useStored<string>('zikirSecim', 'namaz')
  const z = ZIKIRLER.find((x) => x.id === sec)
  return (
    <>
      <div className="chips zikir-sec" role="tablist" aria-label="Zikir seç">
        <button role="tab" aria-selected={sec === 'namaz'} className={`chip ${sec === 'namaz' ? 'on' : ''}`} onClick={() => setSec('namaz')}>Namaz tesbihatı</button>
        {ZIKIRLER.map((x) => (
          <button key={x.id} role="tab" aria-selected={sec === x.id} className={`chip ${sec === x.id ? 'on' : ''}`} onClick={() => setSec(x.id)}>
            {x.title}
          </button>
        ))}
      </div>
      {z ? <ZikirSayaci key={z.id} z={z} /> : <NamazTesbihati />}
    </>
  )
}

const TABS = [
  { id: 'namaz', label: 'Namaz duaları' },
  { id: 'sureler', label: 'Namaz sûreleri' },
  { id: 'iman', label: 'İman' },
  { id: 'tesbih', label: 'Tesbih ve zikir' },
] as const

export default function Dualar() {
  const [tab, setTab] = useStored<(typeof TABS)[number]['id']>('duaTab', 'namaz')
  return (
    <div className="page">
      <header className="page-head">
        <h1>Namaz Duaları</h1>
        <p className="muted">Arapça aslı, Türkçe okunuşu ve anlamıyla</p>
      </header>
      <div className="segmented scroll" role="tablist">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="stack">
        {tab === 'namaz' && NAMAZ_DUALARI.map((d) => <DuaCard key={d.id} d={d} />)}
        {tab === 'sureler' && KURAN_DUALARI.map((d) => <QuranDuaCard key={d.id} d={d} />)}
        {tab === 'iman' && <ImanTab DuaCard={DuaCard} />}
        {tab === 'tesbih' && <Tesbih />}
      </div>

      <p className="note">
        Okunuşlar Türkçe harflerle yaklaşık telaffuzu gösterir. Doğru telaffuz için duaları bir hocadan ya da
        sesli kaynaktan dinleyerek öğrenmek en iyisidir.
      </p>
    </div>
  )
}
