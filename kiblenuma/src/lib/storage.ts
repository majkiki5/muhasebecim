import { useCallback, useEffect, useState } from 'react'

const PREFIX = 'nur:'

export function readStore<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw == null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

export function writeStore<T>(key: string, value: T) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
    window.dispatchEvent(new CustomEvent('nur-store', { detail: key }))
  } catch {
    /* depolama kapalıysa sessizce geç */
  }
}

/** localStorage ile senkron React state'i. Aynı anahtarı kullanan bileşenler birbirini günceller. */
export function useStored<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => readStore(key, fallback))

  useEffect(() => {
    const onChange = (e: Event) => {
      if ((e as CustomEvent).detail === key) setValue(readStore(key, fallback))
    }
    window.addEventListener('nur-store', onChange)
    return () => window.removeEventListener('nur-store', onChange)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const v = typeof next === 'function' ? (next as (p: T) => T)(prev) : next
        writeStore(key, v)
        return v
      })
    },
    [key],
  )

  return [value, set] as const
}

export interface Settings {
  meals: string[]
  showTransliteration: boolean
  arabicSize: number
  theme: 'light' | 'dark' | 'auto'
  reciter: string
  autoScroll: boolean
  /** Dinleme: ar | tr | artr */
  listenMode: 'ar' | 'tr' | 'artr'
  /** Türkçe meal sesi: vakfi (seslendirilmiş kayıt) | tts (cihaz sesi, seçili meal) */
  trSource: 'vakfi' | 'tts' | 'ahmet'
}

export const DEFAULT_SETTINGS: Settings = {
  meals: ['tr.diyanet', 'tr.yazir'],
  showTransliteration: false,
  arabicSize: 30,
  theme: 'auto',
  reciter: 'ar.alafasy',
  autoScroll: true,
  listenMode: 'ar',
  trSource: 'vakfi',
}

export function useSettings() {
  const [s, set] = useStored<Settings>('settings', DEFAULT_SETTINGS)
  return [{ ...DEFAULT_SETTINGS, ...s }, set] as const
}
