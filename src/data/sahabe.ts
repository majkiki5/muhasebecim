import { ASERE } from './sahabe1'
import { DIGER_SAHABE } from './sahabe2'
import { HAYAT_1 } from './sahabeHayat1'
import { HAYAT_2 } from './sahabeHayat2'

/**
 * Sahâbe hayatları. Bilgiler siyer kaynaklarındaki yaygın anlatımlara, hadisler Buhârî ve Müslim'e dayanır.
 * Hoca kontrolü önerilir.
 */
export type SahabeGrup = 'asere' | 'ehlibeyt' | 'oncu' | 'ilim'

/** Hayatın üç aşaması: İslâm öncesi, dönüm noktası, İslâm sonrası */
export interface HayatAkisi {
  /** Listede gösterilen tek satırlık değişim: "önce → sonra" */
  degisim: string
  once: string[]
  donum: string
  sonra: string[]
}

export interface SahabiTemel {
  id: string
  ad: string
  lakap?: string
  grup: SahabeGrup
  vefat: string
  ozet: string
  ozellikler: string[]
  ayetler?: string[]
  hadisler?: { text: string; source: string }[]
  ders: string
}

export type Sahabi = SahabiTemel & HayatAkisi

export const GRUPLAR: { id: SahabeGrup; ad: string; aciklama: string }[] = [
  { id: 'asere', ad: 'Aşere-i Mübeşşere', aciklama: 'Hayattayken cennetle müjdelenen on sahâbî' },
  { id: 'ehlibeyt', ad: 'Ehl-i Beyt ve Peygamber Hanımları', aciklama: 'Peygamberimizin ailesinden' },
  { id: 'oncu', ad: 'Öncüler ve Fedakârlar', aciklama: 'İmanları uğruna her şeyi göze alanlar' },
  { id: 'ilim', ad: 'İlim ve Kur’an Ehli', aciklama: 'Kur’an’ı ve sünneti bize taşıyanlar' },
]

const HAYAT = { ...HAYAT_1, ...HAYAT_2 }

export const SAHABE: Sahabi[] = [...ASERE, ...DIGER_SAHABE].map((s) => {
  const h = HAYAT[s.id]
  if (!h) throw new Error(`Sahâbe hayat akışı eksik: ${s.id}`)
  return { ...s, ...h }
})
export const getSahabi = (id?: string) => SAHABE.find((s) => s.id === id)
