export interface HadithBookSection {
  n: number
  tr: string
  first: number
  last: number
}

export interface HadithBook {
  slug: 'buhari' | 'muslim'
  api: 'bukhari' | 'muslim'
  name: string
  author: string
  total: number
  sections: HadithBookSection[]
}

// [bölüm no, Türkçe kitap adı, ilk hadis no, son hadis no] — numaralar hadith-api veri setine göredir.
const B: [number, string, number, number][] = [
  [1, 'Vahyin Başlangıcı', 1, 7], [2, 'İman', 8, 58], [3, 'İlim', 59, 134], [4, 'Abdest', 135, 247],
  [5, 'Gusül', 248, 293], [6, 'Hayız', 294, 333], [7, 'Teyemmüm', 334, 348], [8, 'Namaz', 349, 520],
  [9, 'Namaz Vakitleri', 522, 602], [10, 'Ezan', 603, 875], [11, 'Cuma', 876, 941], [12, 'Korku Namazı', 942, 947],
  [13, 'İki Bayram', 948, 989], [14, 'Vitir', 990, 1004], [15, 'Yağmur Duası (İstiskâ)', 1005, 1039],
  [16, 'Güneş ve Ay Tutulması', 1040, 1066], [17, 'Tilâvet Secdesi', 1067, 1079], [18, 'Namazı Kısaltma', 1080, 1119],
  [19, 'Gece Namazı (Teheccüd)', 1120, 1187], [20, 'Mekke ve Medine Mescidlerinde Namaz', 1188, 1197],
  [21, 'Namaz İçindeki Hareketler', 1198, 1223], [22, 'Namazda Yanılma (Sehiv)', 1224, 1236],
  [23, 'Cenazeler', 1237, 1394], [24, 'Zekât', 1395, 1512], [25, 'Hac', 1513, 1772], [26, 'Umre', 1773, 1805],
  [27, 'Hacdan Alıkonulanlar (İhsâr)', 1806, 1820], [28, 'İhramlıyken Av Cezası', 1821, 1866],
  [29, 'Medine’nin Faziletleri', 1867, 1890], [30, 'Oruç', 1891, 2007], [31, 'Teravih Namazı', 2008, 2013],
  [32, 'Kadir Gecesinin Fazileti', 2014, 2024], [33, 'İtikâf', 2025, 2046], [34, 'Alışveriş', 2047, 2238],
  [35, 'Selem', 2239, 2256], [36, 'Şuf’a', 2257, 2259], [37, 'Kiralama (İcâre)', 2260, 2286], [38, 'Havâle', 2287, 2289],
  [39, 'Kefâlet', 2290, 2298], [40, 'Vekâlet', 2299, 2319], [41, 'Ziraat', 2320, 2350], [42, 'Su Paylaşımı', 2351, 2383],
  [43, 'Borç Alma ve Ödeme', 2385, 2409], [44, 'Davalar', 2410, 2425], [45, 'Buluntu Mal (Lukata)', 2426, 2439],
  [46, 'Zulümler (Mezâlim)', 2440, 2482], [47, 'Ortaklık', 2483, 2507], [48, 'Rehin', 2508, 2515],
  [49, 'Köle Azadı', 2517, 2559], [50, 'Mükâteb', 2560, 2565], [51, 'Hibe ve Hediyeler', 2566, 2636],
  [52, 'Şahitlikler', 2637, 2689], [53, 'Barıştırma (Sulh)', 2690, 2710], [54, 'Şartlar', 2712, 2737],
  [55, 'Vasiyetler', 2738, 2781], [56, 'Cihad ve Siyer', 2782, 3090], [57, 'Humus', 3091, 3155],
  [58, 'Cizye ve Antlaşmalar', 3157, 3189], [59, 'Yaratılışın Başlangıcı', 3190, 3325], [60, 'Peygamberler', 3326, 3488],
  [61, 'Menâkıb (Faziletler)', 3489, 3648], [62, 'Sahâbenin Faziletleri', 3649, 3775], [63, 'Ensâr’ın Faziletleri', 3776, 3948],
  [64, 'Gazveler (Meğâzî)', 3949, 4473], [65, 'Tefsir', 4474, 4977], [66, 'Kur’an’ın Faziletleri', 4979, 5062],
  [67, 'Nikâh', 5063, 5250], [68, 'Talâk', 5251, 5350], [69, 'Nafakalar', 5351, 5372], [70, 'Yiyecekler', 5373, 5466],
  [71, 'Akîka', 5467, 5474], [72, 'Av ve Kesim', 5475, 5544], [73, 'Kurbanlar', 5545, 5574], [74, 'İçecekler', 5575, 5639],
  [75, 'Hastalar', 5640, 5677], [76, 'Tıp', 5678, 5782], [77, 'Giyim', 5783, 5969], [78, 'Edep', 5970, 6226],
  [79, 'İzin İsteme', 6227, 6303], [80, 'Dualar', 6304, 6411], [81, 'Rikak (Kalbi Yumuşatanlar)', 6412, 6593],
  [82, 'Kader', 6594, 6620], [83, 'Yeminler ve Adaklar', 6621, 6707], [84, 'Yemin Keffâretleri', 6708, 6722],
  [85, 'Ferâiz (Miras)', 6723, 6771], [86, 'Hadler', 6772, 6860], [87, 'Diyetler', 6861, 6917], [88, 'Mürtedler', 6918, 6939],
  [89, 'Zorlama (İkrah)', 6940, 6952], [90, 'Hileler', 6953, 6981], [91, 'Rüya Tabiri', 6982, 7047], [92, 'Fitneler', 7048, 7136],
  [93, 'Hükümler (Ahkâm)', 7137, 7225], [94, 'Temenniler', 7226, 7245], [95, 'Haber-i Vâhid', 7246, 7267],
  [96, 'Kitap ve Sünnete Sarılma', 7268, 7370], [97, 'Tevhid', 7371, 7563],
]

const M: [number, string, number, number][] = [
  [0, 'Mukaddime', 1, 92], [1, 'İman', 93, 533], [2, 'Taharet', 534, 678], [3, 'Hayız', 679, 836], [4, 'Namaz', 837, 1160],
  [5, 'Mescidler ve Namaz Yerleri', 1161, 1569], [6, 'Yolcu Namazı', 1570, 1950], [7, 'Cuma', 1951, 2043],
  [8, 'İki Bayram Namazı', 2044, 2069], [9, 'Yağmur Duası', 2070, 2088], [10, 'Güneş ve Ay Tutulması', 2089, 2122],
  [11, 'Cenazeler', 2123, 2262], [12, 'Zekât', 2263, 2494], [13, 'Oruç', 2495, 2779], [14, 'İtikâf', 2780, 2790],
  [15, 'Hac', 2791, 3397], [16, 'Nikâh', 3388, 3567], [17, 'Süt Emzirme', 3568, 3651], [18, 'Talâk', 3652, 3742],
  [19, 'Liân', 3743, 3769], [20, 'Köle Azadı', 3770, 3800], [21, 'Alışveriş', 3801, 3961], [22, 'Müsâkât', 3962, 4139],
  [23, 'Ferâiz (Miras)', 4140, 4162], [24, 'Hibeler', 4163, 4203], [25, 'Vasiyet', 4204, 4234], [26, 'Adak', 4235, 4253],
  [27, 'Yeminler', 4254, 4341], [28, 'Kasâme, Kısas ve Diyetler', 4342, 4397], [29, 'Hadler', 4398, 4469],
  [30, 'Hükümler', 4470, 4497], [31, 'Buluntu Mal', 4498, 4518], [32, 'Cihad ve Siyer', 4519, 4700],
  [33, 'İmâret (Yönetim)', 4701, 4967], [34, 'Av, Kesim ve Yenilenler', 4972, 5063], [35, 'Kurbanlar', 5064, 5126],
  [36, 'İçecekler', 5114, 5383], [37, 'Giyim ve Süs', 5385, 5585], [38, 'Âdâb', 5586, 5645], [39, 'Selâm', 5646, 5861],
  [40, 'Güzel Söz', 5862, 5884], [41, 'Şiir', 5887, 5896], [42, 'Rüya', 5897, 5937], [43, 'Faziletler', 5938, 6168],
  [44, 'Sahâbenin Faziletleri', 6169, 6499], [45, 'İyilik, Akrabalık ve Âdâb', 6500, 6722], [46, 'Kader', 6723, 6774],
  [47, 'İlim', 6775, 6804], [48, 'Zikir, Dua, Tövbe ve İstiğfar', 6805, 6936], [49, 'Rikak', 6937, 6951],
  [50, 'Tövbe', 6952, 7023], [51, 'Münafıkların Sıfatları', 7024, 7044], [52, 'Kıyamet, Cennet ve Cehennem', 7045, 7129],
  [53, 'Cennet ve Nimetleri', 7130, 7234], [54, 'Fitneler ve Kıyamet Alametleri', 7235, 7416],
  [55, 'Zühd ve Rekâik', 7417, 7522], [56, 'Tefsir', 7523, 7563],
]

const toSections = (rows: [number, string, number, number][]) =>
  rows.map(([n, tr, first, last]) => ({ n, tr, first, last }))

export const HADITH_BOOKS: HadithBook[] = [
  { slug: 'buhari', api: 'bukhari', name: 'Sahîh-i Buhârî', author: 'İmam Buhârî (ö. 256/870)', total: 7563, sections: toSections(B) },
  { slug: 'muslim', api: 'muslim', name: 'Sahîh-i Müslim', author: 'İmam Müslim (ö. 261/875)', total: 7563, sections: toSections(M) },
]

export const getBook = (slug?: string) => HADITH_BOOKS.find((b) => b.slug === slug)
