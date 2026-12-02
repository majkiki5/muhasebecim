import { useEffect, useRef, useSyncExternalStore } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { SURAH_TR } from '../data/quranMeta'
import { SESLI_MEAL, sureAraligi } from '../data/sesliMeal'
import { IconClose, IconNextTrack, IconPause, IconPlay, IconPrev } from './Icons'

/* ---------------- Küçük durum deposu ---------------- */

interface YtState {
  surah: number | null
  playing: boolean
  loading: boolean
}
let st: YtState = { surah: null, playing: false, loading: false }
const subs = new Set<() => void>()
const setSt = (p: Partial<YtState>) => {
  st = { ...st, ...p }
  subs.forEach((f) => f())
}
const useYt = () =>
  useSyncExternalStore(
    (f) => {
      subs.add(f)
      return () => subs.delete(f)
    },
    () => st,
  )

/** Ahmet Deniz'in sesinden Türkçe meali, YouTube oynatıcısıyla belirli bir sûreden başlatır. */
export const ytMeal = {
  open(surah: number) {
    setSt({ surah, loading: true })
    ytApi?.loadSurah(surah)
  },
  close() {
    ytApi?.stop()
    setSt({ surah: null, playing: false, loading: false })
  },
  isOpen: () => st.surah != null,
}

/* ---------------- YouTube IFrame API ---------------- */

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    YT?: any
    onYouTubeIframeAPIReady?: () => void
  }
}

let apiPromise: Promise<any> | null = null
function loadApi(): Promise<any> {
  if (window.YT?.Player) return Promise.resolve(window.YT)
  if (apiPromise) return apiPromise
  apiPromise = new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      prev?.()
      resolve(window.YT)
    }
    const s = document.createElement('script')
    s.src = 'https://www.youtube.com/iframe_api'
    document.head.appendChild(s)
  })
  return apiPromise
}

let ytApi: { loadSurah: (n: number) => void; stop: () => void; toggle: () => void } | null = null

/* ---------------- Ekrandaki oynatıcı ---------------- */

export default function YouTubeMealPanel() {
  const s = useYt()
  const box = useRef<HTMLDivElement>(null)
  const yt = useRef<any>(null)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    document.body.classList.toggle('has-yt', s.surah != null)
  }, [s.surah])

  // Oynatıcıyı ilk açılışta kur
  useEffect(() => {
    if (s.surah == null || yt.current || !box.current) return
    let cancelled = false
    const first = s.surah
    loadApi().then((YT) => {
      if (cancelled || !box.current) return
      const [start, end] = sureAraligi(first)
      // YouTube kendi iframe'ini koyar; React'in yönettiği düğümü değiştirmemesi için ayrı bir kap kullanıyoruz
      const host = document.createElement('div')
      box.current.replaceChildren(host)
      yt.current = new YT.Player(host, {
        videoId: SESLI_MEAL.videoId,
        width: '100%',
        height: '100%',
        playerVars: { start, end, playsinline: 1, rel: 0, autoplay: 1 },
        events: {
          onReady: (e: any) => {
            setSt({ loading: false })
            e.target.playVideo()
          },
          onStateChange: (e: any) => {
            // 1 oynuyor, 2 duraklatıldı, 3 yükleniyor, 0 bitti
            if (e.data === 1) setSt({ playing: true, loading: false })
            else if (e.data === 2) setSt({ playing: false })
            else if (e.data === 3) setSt({ loading: true })
            else if (e.data === 0) {
              // Sûre bitti: bir sonrakine geç
              if (st.surah && st.surah < 114) ytMeal.open(st.surah + 1)
              else setSt({ playing: false })
            }
          },
        },
      })
    })
    return () => {
      cancelled = true
    }
  }, [s.surah])

  // Dışarıdan kontrol
  useEffect(() => {
    ytApi = {
      loadSurah: (n) => {
        const p = yt.current
        if (!p?.loadVideoById) return
        const [startSeconds, endSeconds] = sureAraligi(n)
        p.loadVideoById({ videoId: SESLI_MEAL.videoId, startSeconds, endSeconds })
      },
      stop: () => {
        try {
          yt.current?.destroy?.()
        } catch {
          /* yoksay */
        }
        yt.current = null
      },
      toggle: () => {
        const p = yt.current
        if (!p?.getPlayerState) return
        if (p.getPlayerState() === 1) p.pauseVideo()
        else p.playVideo()
      },
    }
    return () => {
      ytApi = null
    }
  }, [])

  if (s.surah == null) return null
  const n = s.surah
  const go = (k: number) => ytMeal.open(Math.min(114, Math.max(1, k)))
  const onPage = pathname === `/kuran/${n}`

  return (
    <div className="yt-panel" role="region" aria-label="Türkçe meal dinleme">
      <div className="yt-video">
        <div ref={box} />
      </div>
      <div className="yt-bar">
        <button className="mp-title" onClick={() => (onPage ? window.scrollTo({ top: 0, behavior: 'smooth' }) : navigate(`/kuran/${n}`))}>
          <span className="mp-now">{s.loading ? 'Yükleniyor…' : s.playing ? 'Türkçe meal okunuyor' : 'Duraklatıldı'}</span>
          <span className="mp-name">{SURAH_TR[n - 1]} Sûresi</span>
        </button>
        <div className="mp-ctl">
          <button onClick={() => go(n - 1)} disabled={n === 1} aria-label="Önceki sûre"><IconPrev size={20} /></button>
          <button className="mp-main" onClick={() => ytApi?.toggle()} aria-label={s.playing ? 'Duraklat' : 'Devam'}>
            {s.playing ? <IconPause size={22} /> : <IconPlay size={22} />}
          </button>
          <button onClick={() => go(n + 1)} disabled={n === 114} aria-label="Sonraki sûre"><IconNextTrack size={20} /></button>
          <button onClick={ytMeal.close} aria-label="Kapat"><IconClose size={18} /></button>
        </div>
      </div>
      <p className="yt-credit">
        {SESLI_MEAL.okuyan} · {SESLI_MEAL.meal} meali · {SESLI_MEAL.kanal}
      </p>
    </div>
  )
}
