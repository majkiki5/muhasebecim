import { SURAH_TR } from '../data/quranMeta'

const ALQURAN = 'https://api.alquran.cloud/v1'
const HADITH = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions'

const memCache = new Map<string, Promise<unknown>>()

/** Basit önbellekli fetch. Başarılı yanıtlar oturum boyunca tutulur; hata olursa önbellekten silinir. */
export function getJSON<T>(url: string): Promise<T> {
  if (!memCache.has(url)) {
    const p = fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`Sunucu yanıtı: ${r.status}`)
        return r.json()
      })
      .catch((e) => {
        memCache.delete(url)
        throw e
      })
    memCache.set(url, p)
  }
  return memCache.get(url) as Promise<T>
}

/* ---------------- Kur'an ---------------- */

export interface SurahInfo {
  number: number
  name: string // Arapça
  tr: string
  englishName: string
  numberOfAyahs: number
  revelationType: 'Meccan' | 'Medinan'
}

export async function fetchSurahList(): Promise<SurahInfo[]> {
  const res = await getJSON<{ data: Omit<SurahInfo, 'tr'>[] }>(`${ALQURAN}/surah`)
  return res.data.map((s) => ({ ...s, tr: SURAH_TR[s.number - 1] }))
}

export interface Ayah {
  number: number // mushaftaki genel sıra (1–6236)
  numberInSurah: number
  juz: number
  page: number
  sajda: boolean | object
  arabic: string
  translit?: string
  meals: Record<string, string>
  /** Meal, komşu ayetlerle birlikte tek cümle hâlinde çevrildiyse grubun ilk ve son ayet numarası */
  mealSpan: Record<string, [number, number]>
}

interface EditionPayload {
  edition: { identifier: string }
  ayahs: { number: number; numberInSurah: number; text: string; juz: number; page: number; sajda: boolean | object }[]
}

const BISMILLAH_WORDS = 4

/** quran-uthmani metninde her surenin 1. ayetinin başına besmele eklenmiştir; okurken ayrı gösteriyoruz. */
function cleanArabic(text: string, surah: number, ayah: number) {
  let t = text.replace(/^﻿/, '')
  if (surah !== 1 && surah !== 9 && ayah === 1 && t.startsWith('بِسْمِ')) {
    t = t.split(' ').slice(BISMILLAH_WORDS).join(' ')
  }
  return t
}

export async function fetchSurah(surah: number, meals: string[]) {
  const editions = ['quran-uthmani', 'tr.transliteration', ...meals]
  const res = await getJSON<{ data: EditionPayload[] }>(`${ALQURAN}/surah/${surah}/editions/${editions.join(',')}`)
  const [ar, tl, ...rest] = res.data
  const ayahs: Ayah[] = ar.ayahs.map((a, i) => ({
    number: a.number,
    numberInSurah: a.numberInSurah,
    juz: a.juz,
    page: a.page,
    sajda: a.sajda,
    arabic: cleanArabic(a.text, surah, a.numberInSurah),
    translit: tl?.ayahs[i]?.text,
    meals: Object.fromEntries(rest.map((ed) => [ed.edition.identifier, (ed.ayahs[i]?.text ?? '').trim()])),
    mealSpan: {},
  }))
  for (const ed of rest) groupMeal(ayahs, ed.edition.identifier)
  return ayahs
}

/**
 * Bazı mealler (Diyanet İşleri, Suat Yıldırım, Elmalılı, Diyanet Vakfı) birkaç ayeti tek cümleyle çevirir.
 * Kaynak veride bu ortak çeviri gruptaki her ayete aynen kopyalanmış durumda; burada grupları işaretliyoruz.
 */
function groupMeal(ayahs: Ayah[], meal: string) {
  let start = 0
  for (let i = 1; i <= ayahs.length; i++) {
    if (i < ayahs.length && ayahs[i].meals[meal] && ayahs[i].meals[meal] === ayahs[i - 1].meals[meal]) continue
    const span: [number, number] = [ayahs[start].numberInSurah, ayahs[i - 1].numberInSurah]
    for (let j = start; j < i; j++) ayahs[j].mealSpan[meal] = span
    start = i
  }
}

/** Bir ayet listesinin mealini, ortak çevrilen grupları tek sefer yazarak birleştirir. */
export function joinMeal(ayahs: Ayah[], meal: string): { label: string; text: string }[] {
  const out: { label: string; text: string }[] = []
  let lastSpan = ''
  for (const a of ayahs) {
    const span = a.mealSpan[meal] ?? [a.numberInSurah, a.numberInSurah]
    const key = span.join('-')
    if (key === lastSpan) continue
    lastSpan = key
    out.push({ label: span[0] === span[1] ? String(span[0]) : `${span[0]}–${span[1]}`, text: a.meals[meal] ?? '' })
  }
  return out
}

export interface SingleAyah {
  surah: number
  surahTr: string
  numberInSurah: number
  arabic: string
  meal: string
}

/** Genel ayet numarası (1–6236) ya da "sure:ayet" ile tek ayet getirir. */
export async function fetchAyah(ref: number | string, meal = 'tr.diyanet'): Promise<SingleAyah> {
  const res = await getJSON<{
    data: { text: string; numberInSurah: number; surah: { number: number } }[]
  }>(`${ALQURAN}/ayah/${ref}/editions/quran-uthmani,${meal}`)
  const [ar, tr] = res.data
  return {
    surah: ar.surah.number,
    surahTr: SURAH_TR[ar.surah.number - 1],
    numberInSurah: ar.numberInSurah,
    arabic: ar.text.replace(/^﻿/, ''),
    meal: tr.text,
  }
}

/** Bir ayet aralığını (ör. 2:255 ya da 2:285-286) Arapça + çeviriyazı + meal olarak getirir. */
export async function fetchAyahRange(surah: number, from: number, to: number, meal = 'tr.diyanet') {
  const all = await fetchSurah(surah, [meal])
  return all.filter((a) => a.numberInSurah >= from && a.numberInSurah <= to)
}

/* ---------------- Hadis ---------------- */

export interface Hadith {
  hadithnumber: number
  arabicnumber: number
  text: string
  arabic?: string
  grades: { name: string; grade: string }[]
  reference: { book: number; hadith: number }
}

interface HadithPayload {
  metadata: { name: string }
  hadiths: Omit<Hadith, 'arabic'>[]
}

function mergeArabic(tr: HadithPayload, ar: HadithPayload | null): Hadith[] {
  const map = new Map(ar?.hadiths.map((h) => [h.hadithnumber, h.text]) ?? [])
  return tr.hadiths.map((h) => ({ ...h, arabic: map.get(h.hadithnumber) }))
}

export async function fetchHadithSection(book: string, section: number): Promise<Hadith[]> {
  const [tr, ar] = await Promise.all([
    getJSON<HadithPayload>(`${HADITH}/tur-${book}/sections/${section}.min.json`),
    getJSON<HadithPayload>(`${HADITH}/ara-${book}/sections/${section}.min.json`).catch(() => null),
  ])
  return mergeArabic(tr, ar)
}

export async function fetchHadith(book: string, n: number): Promise<Hadith | null> {
  const [tr, ar] = await Promise.all([
    getJSON<HadithPayload>(`${HADITH}/tur-${book}/${n}.min.json`),
    getJSON<HadithPayload>(`${HADITH}/ara-${book}/${n}.min.json`).catch(() => null),
  ])
  return mergeArabic(tr, ar)[0] ?? null
}

/** Tüm kitabı indirip (≈7–10 MB) Türkçe metinde arar. */
export async function searchHadith(book: string, query: string, limit = 60): Promise<Hadith[]> {
  const all = await getJSON<HadithPayload>(`${HADITH}/tur-${book}.min.json`)
  const q = normalizeTr(query)
  const out: Hadith[] = []
  for (const h of all.hadiths) {
    if (h.text && normalizeTr(h.text).includes(q)) {
      out.push({ ...h })
      if (out.length >= limit) break
    }
  }
  return out
}

/** Türkçe arama için harfleri sadeleştirir (â→a, İ→i ...). */
export function normalizeTr(s: string) {
  return s
    .toLocaleLowerCase('tr')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ı/g, 'i')
    .replace(/[’'`]/g, "'")
}
