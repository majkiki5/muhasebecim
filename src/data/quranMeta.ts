/** 114 surenin Türkçe adları (Diyanet yazımına yakın). Ayet sayısı ve Arapça ad API'den gelir. */
export const SURAH_TR: string[] = [
  'Fâtiha', 'Bakara', 'Âl-i İmrân', 'Nisâ', 'Mâide', "En'âm", "A'râf", 'Enfâl', 'Tevbe', 'Yûnus',
  'Hûd', 'Yûsuf', "Ra'd", 'İbrâhîm', 'Hicr', 'Nahl', 'İsrâ', 'Kehf', 'Meryem', 'Tâhâ',
  'Enbiyâ', 'Hac', "Mü'minûn", 'Nûr', 'Furkân', 'Şuarâ', 'Neml', 'Kasas', 'Ankebût', 'Rûm',
  'Lokmân', 'Secde', 'Ahzâb', "Sebe'", 'Fâtır', 'Yâsîn', 'Sâffât', 'Sâd', 'Zümer', "Mü'min",
  'Fussilet', 'Şûrâ', 'Zuhruf', 'Duhân', 'Câsiye', 'Ahkâf', 'Muhammed', 'Fetih', 'Hucurât', 'Kâf',
  'Zâriyât', 'Tûr', 'Necm', 'Kamer', 'Rahmân', 'Vâkıa', 'Hadîd', 'Mücâdele', 'Haşr', 'Mümtehine',
  'Saf', 'Cuma', 'Münâfikûn', 'Teğâbün', 'Talâk', 'Tahrîm', 'Mülk', 'Kalem', 'Hâkka', 'Meâric',
  'Nûh', 'Cin', 'Müzzemmil', 'Müddessir', 'Kıyâme', 'İnsân', 'Mürselât', "Nebe'", 'Nâziât', 'Abese',
  'Tekvîr', 'İnfitâr', 'Mutaffifîn', 'İnşikâk', 'Bürûc', 'Târık', "A'lâ", 'Ğâşiye', 'Fecr', 'Beled',
  'Şems', 'Leyl', 'Duhâ', 'İnşirâh', 'Tîn', 'Alak', 'Kadr', 'Beyyine', 'Zilzâl', 'Âdiyât',
  'Kâria', 'Tekâsür', 'Asr', 'Hümeze', 'Fîl', 'Kureyş', 'Mâûn', 'Kevser', 'Kâfirûn', 'Nasr',
  'Tebbet', 'İhlâs', 'Felak', 'Nâs',
]

export interface MealOption {
  id: string
  name: string
  note?: string
}

/**
 * alquran.cloud üzerindeki Türkçe mealler.
 * Listeyi buradan düzenleyebilirsin. (Edip Yüksel meali, ana akım âlimlerce
 * benimsenmediği için varsayılan listeye eklenmedi; istersen 'tr.yuksel' ekleyebilirsin.)
 */
export const MEALS: MealOption[] = [
  { id: 'tr.diyanet', name: 'Diyanet İşleri' },
  { id: 'tr.vakfi', name: 'Diyanet Vakfı' },
  { id: 'tr.yazir', name: 'Elmalılı Hamdi Yazır' },
  { id: 'tr.ates', name: 'Süleyman Ateş' },
  { id: 'tr.yildirim', name: 'Suat Yıldırım' },
  { id: 'tr.golpinarli', name: 'Abdülbâki Gölpınarlı' },
  { id: 'tr.bulac', name: 'Ali Bulaç' },
  { id: 'tr.ozturk', name: 'Yaşar Nuri Öztürk' },
]

export const mealName = (id: string) => MEALS.find((m) => m.id === id)?.name ?? id

