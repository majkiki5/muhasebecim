import { useSyncExternalStore } from 'react'
import type { Ayah } from './api'
import { ytMeal } from '../components/YouTubeMeal'

/** Ayet ayet kayıtları islamic.network CDN'inde bulunan kâriler. */
export const RECITERS = [
  { id: 'ar.alafasy', name: 'Mişârî Râşid el-Afâsî', bitrate: 128 },
  { id: 'ar.husary', name: 'Mahmûd Halîl el-Husarî', bitrate: 128 },
  { id: 'ar.abdulbasitmurattal', name: 'Abdulbâsıt Abdüssamed (murattal)', bitrate: 64 },
  { id: 'ar.minshawi', name: 'Muhammed Sıddîk el-Minşâvî', bitrate: 128 },
] as const

export const DEFAULT_RECITER = RECITERS[0].id

/** Ne dinlenecek: yalnız Arapça, yalnız Türkçe meal ya da her ayette önce Arapça sonra Türkçe */
export type ListenMode = 'ar' | 'tr' | 'artr'
/** Türkçe mealin kaynağı: seslendirilmiş Diyanet Vakfı kaydı ya da seçili mealin cihaz sesiyle okunması */
export type TrSource = 'vakfi' | 'tts' | 'ahmet'

export const LISTEN_MODES: { id: ListenMode; label: string }[] = [
  { id: 'ar', label: 'Arapça' },
  { id: 'tr', label: 'Türkçe' },
  { id: 'artr', label: 'Arapça + Türkçe' },
]

/** alquran.cloud'daki seslendirilmiş Türkçe meal (Diyanet Vakfı) */
const TR_AUDIO = 'tr.vakfi-audio'

function arabicUrl(reciter: string, globalAyah: number) {
  const r = RECITERS.find((x) => x.id === reciter) ?? RECITERS[0]
  return `https://cdn.islamic.network/quran/audio/${r.bitrate}/${r.id}/${globalAyah}.mp3`
}
function turkishUrl(globalAyah: number) {
  return `https://cdn.islamic.network/quran/audio/128/${TR_AUDIO}/${globalAyah}.mp3`
}

export interface Track {
  /** Ekranda vurgulanacak anahtar, ör. "2:255" ya da "besmele" */
  key: string
  title: string
  /** Çalınacak ses dosyası */
  url?: string
  /** Cihazın Türkçe sesiyle okunacak metin (url yoksa) */
  tts?: string
  /** Kilit ekranında gösterilecek okuyan */
  artist?: string
}

interface PlayerState {
  owner: string | null
  queue: Track[]
  index: number
  playing: boolean
  loading: boolean
  error: string | null
}

let state: PlayerState = { owner: null, queue: [], index: 0, playing: false, loading: false, error: null }
const listeners = new Set<() => void>()
let audio: HTMLAudioElement | null = null

function set(patch: Partial<PlayerState>) {
  state = { ...state, ...patch }
  listeners.forEach((l) => l())
}

function next() {
  if (state.index + 1 < state.queue.length) load(state.index + 1)
  else set({ owner: null, queue: [], index: 0, playing: false, loading: false })
}

function el() {
  if (audio) return audio
  audio = new Audio()
  audio.preload = 'auto'
  audio.addEventListener('playing', () => set({ playing: true, loading: false, error: null }))
  audio.addEventListener('waiting', () => set({ loading: true }))
  audio.addEventListener('pause', () => {
    if (!speaking) set({ playing: false })
  })
  audio.addEventListener('ended', next)
  audio.addEventListener('error', () => {
    const t = state.queue[state.index]
    if (!audio?.getAttribute('src')) return
    // Türkçe kayıt yüklenemezse aynı ayeti cihaz sesiyle oku
    if (t?.tts) return speak(t.tts)
    set({ playing: false, loading: false, error: 'Ses yüklenemedi. İnternet bağlantını kontrol et.' })
  })
  return audio
}

/* ---------- Cihaz sesi (Web Speech API) ---------- */

let speaking = false
export const ttsAvailable = () => typeof window !== 'undefined' && 'speechSynthesis' in window

function turkishVoice(): SpeechSynthesisVoice | undefined {
  const vs = window.speechSynthesis.getVoices()
  return vs.find((v) => v.lang?.toLowerCase().startsWith('tr') && /enhanced|premium|neural|natural/i.test(v.name)) ?? vs.find((v) => v.lang?.toLowerCase().startsWith('tr'))
}

function speak(text: string) {
  if (!ttsAvailable()) {
    set({ playing: false, loading: false, error: 'Bu cihaz Türkçe sesli okumayı desteklemiyor.' })
    return
  }
  audio?.pause()
  const synth = window.speechSynthesis
  synth.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'tr-TR'
  const v = turkishVoice()
  if (v) u.voice = v
  u.rate = 0.95
  const myIndex = state.index
  u.onstart = () => set({ playing: true, loading: false, error: null })
  u.onend = () => {
    if (!speaking || state.index !== myIndex) return
    speaking = false
    next()
  }
  u.onerror = (e) => {
    if (e.error === 'interrupted' || e.error === 'canceled') return
    speaking = false
    set({ playing: false, loading: false, error: 'Türkçe ses okunamadı.' })
  }
  speaking = true
  set({ loading: true })
  synth.speak(u)
}

function stopSpeaking() {
  speaking = false
  if (ttsAvailable()) window.speechSynthesis.cancel()
}

/* ---------- Oynatma ---------- */

function load(index: number) {
  const t = state.queue[index]
  if (!t) return
  set({ index, loading: true, error: null })
  stopSpeaking()
  if (t.url) {
    const a = el()
    a.src = t.url
    void a.play().catch(() => set({ playing: false, loading: false }))
  } else if (t.tts) {
    speak(t.tts)
  } else {
    next()
    return
  }
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist ?? '', album: 'Kıblenümâ' })
    navigator.mediaSession.setActionHandler('nexttrack', () => load(Math.min(state.queue.length - 1, state.index + 1)))
    navigator.mediaSession.setActionHandler('previoustrack', () => load(Math.max(0, state.index - 1)))
  }
}

export const player = {
  play(owner: string, queue: Track[], start = 0) {
    // YouTube'daki Türkçe meal açıksa kapat; iki ses aynı anda çalmasın
    if (ytMeal.isOpen()) ytMeal.close()
    set({ owner, queue })
    load(start)
  },
  pause() {
    if (speaking) {
      // iOS'ta konuşmayı duraklatmak güvenilir değil; durdurup devamda aynı ayeti baştan okuyoruz
      stopSpeaking()
      set({ playing: false })
    } else el().pause()
  },
  resume() {
    const t = state.queue[state.index]
    if (!t) return
    if (!t.url || (audio && audio.error)) load(state.index)
    else void el().play()
  },
  /** Sonraki ayete geç (aynı ayetin Arapça/Türkçe parçalarını atlar) */
  next() {
    const key = state.queue[state.index]?.key
    const i = state.queue.findIndex((t, j) => j > state.index && t.key !== key)
    if (i >= 0) load(i)
  },
  /** Önceki ayete dön; ayetin başında değilsek o ayetin başına döner */
  prev() {
    const q = state.queue
    const key = q[state.index]?.key
    let start = state.index
    while (start > 0 && q[start - 1].key === key) start--
    if (start < state.index) return load(start)
    if (start === 0) return load(0)
    const prevKey = q[start - 1].key
    let p = start - 1
    while (p > 0 && q[p - 1].key === prevKey) p--
    load(p)
  },
  stop() {
    stopSpeaking()
    if (audio) {
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
    }
    set({ owner: null, queue: [], index: 0, playing: false, loading: false, error: null })
  },
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function usePlayer() {
  return useSyncExternalStore(subscribe, () => state)
}

/** Şu an çalan parçanın anahtarı (ör. "2:255"); bu sahibe ait değilse null. */
export function currentKey(s: PlayerState, owner: string) {
  return s.owner === owner ? s.queue[s.index]?.key ?? null : null
}

/* ---------- Kuyruk oluşturma ---------- */

export interface QueueOptions {
  mode: ListenMode
  reciter: string
  trSource: TrSource
  /** Cihaz sesiyle okunacak meal (ör. tr.diyanet) */
  meal: string
  /** Başa besmele eklensin mi (sûre başından dinlerken, Fâtiha ve Tevbe hariç) */
  besmele: boolean
  /** Kilit ekranında görünecek başlık öneki, ör. "Bakara" */
  label: string
}

const BESMELE_TR = 'Rahmân ve Rahîm olan Allah’ın adıyla.'

export function buildQueue(ayahs: Ayah[], surah: number, o: QueueOptions): Track[] {
  const reciterName = RECITERS.find((r) => r.id === o.reciter)?.name ?? ''
  const tr = (key: string, global: number, text: string, title: string): Track | null => {
    if (o.trSource === 'vakfi' || o.trSource === 'ahmet') return { key, title, url: turkishUrl(global), tts: text || undefined, artist: 'Türkçe meal (Diyanet Vakfı)' }
    return text ? { key, title, tts: text, artist: 'Türkçe meal' } : null
  }
  const q: Track[] = []

  if (o.besmele) {
    const title = `${o.label} — Besmele`
    if (o.mode !== 'tr') q.push({ key: 'besmele', title, url: arabicUrl(o.reciter, 1), artist: reciterName })
    if (o.mode !== 'ar') {
      const t = tr('besmele', 1, BESMELE_TR, `${title} (meal)`)
      if (t) q.push(t)
    }
  }

  for (const a of ayahs) {
    const key = `${surah}:${a.numberInSurah}`
    const title = `${o.label} ${key}`
    if (o.mode !== 'tr') q.push({ key, title, url: arabicUrl(o.reciter, a.number), artist: reciterName })
    if (o.mode !== 'ar') {
      // Birkaç ayeti tek cümleyle çeviren meallerde ortak meali yalnızca grubun ilk ayetinde oku
      let text = a.meals[o.meal] ?? ''
      const span = a.mealSpan[o.meal]
      if (o.trSource === 'tts' && span && span[0] !== a.numberInSurah) text = ''
      const t = tr(key, a.number, text, `${title} (meal)`)
      if (t) q.push(t)
    }
  }
  return q
}
