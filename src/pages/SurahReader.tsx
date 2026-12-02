import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { fetchSurah, fetchSurahList } from '../lib/api'
import { useAsync } from '../lib/useAsync'
import { useSettings, useStored } from '../lib/storage'
import { MEALS, mealName, SURAH_TR } from '../data/quranMeta'
import { ErrorBox, Loading } from '../components/Status'
import TafsirPanel from '../components/TafsirPanel'
import { IconBack, IconBookmark, IconCopy, IconNext, IconPause, IconPlay, IconStop } from '../components/Icons'
import { buildQueue, currentKey, LISTEN_MODES, player, usePlayer } from '../lib/audio'
import { ytMeal } from '../components/YouTubeMeal'
import type { LastRead } from './Home'

const toArabicDigits = (n: number) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d])

export default function SurahReader() {
  const { sure } = useParams()
  const surah = Math.min(114, Math.max(1, Number(sure) || 1))
  const { hash } = useLocation()
  const [settings, setSettings] = useSettings()
  const [last, setLast] = useStored<LastRead | null>('lastRead', null)
  const [tafsir, setTafsir] = useState(false)
  const [showMeals, setShowMeals] = useState(false)
  const [copied, setCopied] = useState<number | null>(null)

  const meals = settings.meals.length ? settings.meals : ['tr.diyanet']
  const list = useAsync(fetchSurahList, [])
  const info = list.data?.[surah - 1]
  const ayahs = useAsync(() => fetchSurah(surah, meals), [surah, meals.join(',')])

  // ---- Sesli okuma ----
  const owner = `surah:${surah}`
  const ps = usePlayer()
  const nowKey = currentKey(ps, owner)
  const mine = ps.owner === owner
  const listen = (fromAyah = 1) => {
    // Ahmet Deniz'in sesinden Türkçe meal: sûre bazında YouTube oynatıcısı
    if (settings.listenMode === 'tr' && settings.trSource === 'ahmet') {
      player.stop()
      ytMeal.open(surah)
      return
    }
    if (!ayahs.data) return
    const q = buildQueue(
      ayahs.data.filter((a) => a.numberInSurah >= fromAyah),
      surah,
      {
        mode: settings.listenMode,
        reciter: settings.reciter,
        trSource: settings.trSource,
        meal: meals[0],
        besmele: fromAyah === 1 && surah !== 1 && surah !== 9,
        label: SURAH_TR[surah - 1],
      },
    )
    player.play(owner, q)
  }
  useEffect(() => {
    if (!nowKey || !settings.autoScroll || nowKey === 'besmele') return
    document.getElementById(`a${nowKey.split(':')[1]}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [nowKey, settings.autoScroll])

  // #a12 gibi bir bağlantıyla gelindiyse o ayete kaydır
  const scrolled = useRef('')
  useEffect(() => {
    if (!ayahs.data || !hash) return
    const key = surah + hash
    if (scrolled.current === key) return
    scrolled.current = key
    requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' }))
  }, [ayahs.data, hash, surah])

  const toggleMeal = (id: string) =>
    setSettings((s) => {
      const cur = s.meals ?? []
      const next = cur.includes(id) ? cur.filter((m) => m !== id) : [...cur, id]
      return { ...s, meals: next.length ? next : cur }
    })

  const copy = useCallback(
    async (n: number) => {
      const a = ayahs.data?.find((x) => x.numberInSurah === n)
      if (!a) return
      const text = `${a.arabic}\n\n${meals.map((m) => { const sp = a.mealSpan[m]; const note = sp && sp[0] !== sp[1] ? ` [${sp[0]}–${sp[1]}. ayetlerin ortak meali]` : ''; return `${a.meals[m]}${note} (${mealName(m)})` }).join('\n')}\n— ${SURAH_TR[surah - 1]} ${surah}:${n}`
      try {
        await navigator.clipboard.writeText(text)
        setCopied(n)
        setTimeout(() => setCopied(null), 1500)
      } catch {
        /* pano izni yoksa geç */
      }
    },
    [ayahs.data, meals, surah],
  )

  return (
    <div className="page reader">
      <div className="reader-head">
        <Link to="/kuran" className="back-link"><IconBack size={18} /> Sûreler</Link>
        <div className="reader-title">
          <span className="num-badge lg">{surah}</span>
          <div>
            <h1>{SURAH_TR[surah - 1]} Sûresi</h1>
            {info && (
              <p className="muted">
                {info.revelationType === 'Meccan' ? 'Mekkî' : 'Medenî'} · {info.numberOfAyahs} ayet
              </p>
            )}
          </div>
          {info && <span className="surah-ar lg" lang="ar" dir="rtl">{info.name.replace('سُورَةُ ', '')}</span>}
        </div>

        <div className="toolbar">
          <div className="segmented sm" role="radiogroup" aria-label="Dinleme dili">
            {LISTEN_MODES.map((m) => (
              <button
                key={m.id}
                role="radio"
                aria-checked={settings.listenMode === m.id}
                className={settings.listenMode === m.id ? 'on' : ''}
                onClick={() => {
                  if (mine) player.stop()
                  setSettings((p) => ({ ...p, listenMode: m.id }))
                }}
              >
                {m.label}
              </button>
            ))}
          </div>
          {settings.listenMode !== 'ar' && (
            <label className="tr-src">
              <span className="sr-only">Türkçe ses</span>
              <select
                value={settings.trSource}
                onChange={(e) => {
                  player.stop()
                  ytMeal.close()
                  setSettings((p) => ({ ...p, trSource: e.target.value as typeof p.trSource }))
                }}
              >
                <option value="ahmet" disabled={settings.listenMode === 'artr'}>Ahmet Deniz (sûre sûre)</option>
                <option value="vakfi">Diyanet Vakfı kaydı</option>
                <option value="tts">Telefonun sesi</option>
              </select>
            </label>
          )}
          {!mine ? (
            <button className="btn btn-primary" onClick={() => listen(1)} disabled={!ayahs.data}>
              <IconPlay size={16} /> Sûreyi dinle
            </button>
          ) : (
            <span className="player-ctl">
              <button className="btn btn-primary" onClick={() => (ps.playing ? player.pause() : player.resume())} aria-label={ps.playing ? 'Duraklat' : 'Devam'}>
                {ps.playing ? <IconPause size={16} /> : <IconPlay size={16} />} {ps.loading ? 'Yükleniyor…' : ps.playing ? 'Duraklat' : 'Devam'}
              </button>
              <button className="btn btn-ghost" onClick={player.stop} aria-label="Durdur"><IconStop size={16} /></button>
            </span>
          )}
          <button className="btn btn-ghost" onClick={() => setTafsir(true)}>Sûre tefsiri</button>
          <button className="btn btn-ghost" onClick={() => setShowMeals((v) => !v)} aria-expanded={showMeals}>
            Mealler ({meals.length})
          </button>
          <label className="toggle">
            <input
              type="checkbox"
              checked={settings.showTransliteration}
              onChange={(e) => setSettings((s) => ({ ...s, showTransliteration: e.target.checked }))}
            />
            Okunuş
          </label>
          <div className="size-ctl" aria-label="Arapça yazı boyutu">
            <button onClick={() => setSettings((s) => ({ ...s, arabicSize: Math.max(20, s.arabicSize - 2) }))} aria-label="Küçült">A−</button>
            <button onClick={() => setSettings((s) => ({ ...s, arabicSize: Math.min(52, s.arabicSize + 2) }))} aria-label="Büyüt">A+</button>
          </div>
        </div>

        {showMeals && (
          <div className="chips" role="group" aria-label="Meal seçimi">
            {MEALS.map((m) => (
              <button key={m.id} className={`chip ${meals.includes(m.id) ? 'on' : ''}`} onClick={() => toggleMeal(m.id)} aria-pressed={meals.includes(m.id)}>
                {m.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {mine && ps.error && <p className="note">{ps.error}</p>}
      {surah !== 1 && surah !== 9 && (
        <p className={`bismillah center ${nowKey === 'besmele' ? 'playing' : ''}`} lang="ar" dir="rtl">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ</p>
      )}

      {ayahs.loading && <Loading label="Sûre yükleniyor…" />}
      {ayahs.error && <ErrorBox error={ayahs.error} onRetry={ayahs.reload} />}

      <ol className="ayahs">
        {ayahs.data?.map((a) => {
          const isLast = last?.surah === surah && last.ayah === a.numberInSurah
          return (
            <li key={a.number} id={`a${a.numberInSurah}`} className={`ayah ${nowKey === `${surah}:${a.numberInSurah}` ? 'playing' : ''}`}>
              <div className="ayah-bar">
                <span className="ayah-num">{surah}:{a.numberInSurah}</span>
                {typeof a.sajda === 'object' && <span className="tag">Secde ayeti</span>}
                <span className="spacer" />
                <button
                  className="icon-btn sm"
                  onClick={() => (nowKey === `${surah}:${a.numberInSurah}` && ps.playing ? player.pause() : listen(a.numberInSurah))}
                  aria-label="Bu ayetten itibaren dinle"
                  title="Dinle"
                >
                  {nowKey === `${surah}:${a.numberInSurah}` && ps.playing ? <IconPause size={16} /> : <IconPlay size={16} />}
                </button>
                <button className="icon-btn sm" onClick={() => copy(a.numberInSurah)} aria-label="Kopyala">
                  {copied === a.numberInSurah ? '✓' : <IconCopy size={17} />}
                </button>
                <button
                  className={`icon-btn sm ${isLast ? 'active' : ''}`}
                  onClick={() => setLast({ surah, ayah: a.numberInSurah })}
                  aria-label="Kaldığım yer olarak işaretle"
                  title="Kaldığım yer"
                >
                  <IconBookmark size={17} filled={isLast} />
                </button>
              </div>
              <p className="arabic" lang="ar" dir="rtl" style={{ fontSize: settings.arabicSize }}>
                {a.arabic} <span className="ayah-end">{toArabicDigits(a.numberInSurah)}</span>
              </p>
              {settings.showTransliteration && a.translit && <p className="translit">{a.translit}</p>}
              <div className="meals">
                {meals.map((m) => {
                  const [from, to] = a.mealSpan[m] ?? [a.numberInSurah, a.numberInSurah]
                  const grouped = from !== to
                  const head = a.numberInSurah === from
                  return (
                    <div key={m} className="meal-row">
                      {meals.length > 1 && <span className="meal-name">{mealName(m)}</span>}
                      {!grouped || head ? (
                        <p className="meal">
                          {a.meals[m]}
                          {grouped && <span className="meal-span"> ({from}–{to}. ayetler birlikte çevrilmiştir)</span>}
                        </p>
                      ) : (
                        <p className="meal muted small">
                          Bu mealde {from}–{to}. ayetler tek cümleyle çevrilmiştir; meali <a href={`#a${from}`}>{from}. ayettedir ↑</a>
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>
            </li>
          )
        })}
      </ol>

      {ayahs.data && (
        <nav className="pager">
          {surah > 1 ? (
            <Link to={`/kuran/${surah - 1}`} className="btn btn-ghost"><IconBack size={18} /> {SURAH_TR[surah - 2]}</Link>
          ) : <span />}
          {surah < 114 && (
            <Link to={`/kuran/${surah + 1}`} className="btn btn-primary">{SURAH_TR[surah]} <IconNext size={18} /></Link>
          )}
        </nav>
      )}

      {tafsir && (
        <TafsirPanel
          surah={surah}
          mekki={info ? info.revelationType === 'Meccan' : undefined}
          ayetSayisi={info?.numberOfAyahs}
          onClose={() => setTafsir(false)}
          onGoto={(n) => {
            setTafsir(false)
            requestAnimationFrame(() => document.getElementById(`a${n}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
          }}
        />
      )}
    </div>
  )
}
