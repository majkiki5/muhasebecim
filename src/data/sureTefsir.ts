import { SURE_TEFSIR_1 } from './sureTefsir1'
import { SURE_TEFSIR_2 } from './sureTefsir2'
import { SURE_TEFSIR_3 } from './sureTefsir3'

/** Sûre tanıtımı ve kısa tefsir özeti. Uygulama için yazılmıştır; bir hocanın kontrolünden geçirilmesi önerilir. */
export interface SureTefsir {
  n: number
  /** Sûre adının anlamı */
  anlam: string
  ozet: string
  konular: string[]
  ayetler: { ref: string; not: string }[]
}

export const SURE_TEFSIR: SureTefsir[] = [...SURE_TEFSIR_1, ...SURE_TEFSIR_2, ...SURE_TEFSIR_3]

export const getSureTefsir = (n: number) => SURE_TEFSIR.find((s) => s.n === n)
