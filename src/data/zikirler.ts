/**
 * Tesbih bölümündeki zikirler. Fazilet bilgileri Buhârî ve Müslim'den (ya da doğrudan ayetten) alınmıştır.
 * Hoca kontrolü önerilir.
 */
export interface Zikir {
  id: string
  title: string
  ar: string
  okunus: string
  anlam: string
  /** Önerilen sayı (rivayette geçen ya da yaygın uygulama) */
  hedef: number
  fazilet: string
  kaynak: string
}

export const ZIKIRLER: Zikir[] = [
  {
    id: 'subhanallahi-ve-bihamdihi',
    title: 'Sübhânallâhi ve bihamdihî',
    ar: 'سُبْحَانَ اللّٰهِ وَبِحَمْدِهِ',
    okunus: 'Sübhânallâhi ve bihamdihî',
    anlam: 'Allah’ı hamd ile tesbih ederim.',
    hedef: 100,
    fazilet: 'Günde yüz defa söyleyenin günahları deniz köpüğü kadar olsa bile bağışlanır.',
    kaynak: 'Buhârî, Deavât 65; Müslim, Zikir 28',
  },
  {
    id: 'iki-kelime',
    title: 'Mîzanda ağır iki kelime',
    ar: 'سُبْحَانَ اللّٰهِ وَبِحَمْدِهِ سُبْحَانَ اللّٰهِ الْعَظِيمِ',
    okunus: 'Sübhânallâhi ve bihamdihî, sübhânallâhi’l-azîm',
    anlam: 'Allah’ı hamd ile tesbih ederim; yüce Allah’ı tesbih ederim.',
    hedef: 33,
    fazilet: 'Dile hafif, mîzanda ağır, Rahmân’a sevimli iki kelimedir.',
    kaynak: 'Buhârî, Deavât 65, Tevhîd 58; Müslim, Zikir 31',
  },
  {
    id: 'tevhid-100',
    title: 'Lâ ilâhe illallâhu vahdehû',
    ar: 'لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلٰى كُلِّ شَيْءٍ قَدِيرٌ',
    okunus: 'Lâ ilâhe illallâhu vahdehû lâ şerîke leh, lehü’l-mülkü ve lehü’l-hamdü ve hüve alâ külli şey’in kadîr',
    anlam: 'Allah’tan başka ilah yoktur; O tektir, ortağı yoktur. Mülk O’nundur, hamd O’na aittir. O her şeye gücü yetendir.',
    hedef: 100,
    fazilet: 'Günde yüz defa söyleyene on köle azat etmiş gibi sevap yazılır, yüz iyilik yazılır, yüz kötülüğü silinir ve o gün akşama kadar şeytandan korunur.',
    kaynak: 'Buhârî, Bed’ü’l-halk 11; Müslim, Zikir 28',
  },
  {
    id: 'dort-kelime',
    title: 'Dört güzel söz',
    ar: 'سُبْحَانَ اللّٰهِ وَالْحَمْدُ لِلّٰهِ وَلَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ',
    okunus: 'Sübhânallâhi ve’l-hamdü lillâhi ve lâ ilâhe illallâhu va’llâhu ekber',
    anlam: 'Allah’ı tesbih ederim; hamd Allah’adır; Allah’tan başka ilah yoktur; Allah en büyüktür.',
    hedef: 33,
    fazilet: 'Peygamberimiz bu sözleri söylemenin kendisine, üzerine güneşin doğduğu her şeyden daha sevimli olduğunu bildirmiştir.',
    kaynak: 'Müslim, Zikir 32',
  },
  {
    id: 'estagfirullah',
    title: 'Estağfirullah',
    ar: 'أَسْتَغْفِرُ اللّٰهَ',
    okunus: 'Estağfirullâh',
    anlam: 'Allah’tan bağışlanma dilerim.',
    hedef: 100,
    fazilet: 'Peygamberimiz, “Ey insanlar! Allah’a tövbe edin; ben günde yüz defa O’na tövbe ederim” buyurmuştur.',
    kaynak: 'Müslim, Zikir 42',
  },
  {
    id: 'havle',
    title: 'Lâ havle ve lâ kuvvete illâ billâh',
    ar: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ',
    okunus: 'Lâ havle ve lâ kuvvete illâ billâh',
    anlam: 'Güç ve kuvvet ancak Allah’ın yardımıyladır.',
    hedef: 33,
    fazilet: 'Cennet hazinelerinden bir hazinedir.',
    kaynak: 'Buhârî, Deavât 50; Müslim, Zikir 44',
  },
  {
    id: 'salavat',
    title: 'Salavat',
    ar: 'اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَعَلٰى آلِ مُحَمَّدٍ',
    okunus: 'Allâhümme salli alâ Muhammedin ve alâ âli Muhammed',
    anlam: 'Allah’ım! Muhammed’e ve Muhammed’in ailesine rahmet eyle.',
    hedef: 10,
    fazilet: 'Kim Peygamberimize bir salavat getirirse Allah ona on rahmet eder.',
    kaynak: 'Müslim, Salât 70; Ahzâb 33:56',
  },
  {
    id: 'yunus',
    title: 'Hz. Yûnus’un duası',
    ar: 'لَا إِلٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    okunus: 'Lâ ilâhe illâ ente sübhâneke innî küntü mine’z-zâlimîn',
    anlam: 'Senden başka ilah yoktur. Seni tenzih ederim. Gerçekten ben zalimlerden oldum.',
    hedef: 33,
    fazilet: 'Hz. Yûnus balığın karnında bu duayı etmiş, Allah da onu kurtarmış ve müminleri de böyle kurtaracağını bildirmiştir.',
    kaynak: 'Enbiyâ 21:87-88',
  },
  {
    id: 'hasbunallah',
    title: 'Hasbünallâh',
    ar: 'حَسْبُنَا اللّٰهُ وَنِعْمَ الْوَكِيلُ',
    okunus: 'Hasbünallâhu ve ni’me’l-vekîl',
    anlam: 'Allah bize yeter; O ne güzel vekildir.',
    hedef: 7,
    fazilet: 'Hz. İbrâhim ateşe atılırken, Peygamberimiz ve ashâbı da düşman toplanıyor denildiğinde bu sözü söylemiştir.',
    kaynak: 'Âl-i İmrân 3:173; Buhârî, Tefsîr (Âl-i İmrân 13)',
  },
  {
    id: 'seyyidul-istigfar',
    title: 'Seyyidü’l-istiğfâr',
    ar: 'اَللّٰهُمَّ أَنْتَ رَبِّي لَا إِلٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلٰى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    okunus:
      'Allâhümme ente rabbî lâ ilâhe illâ ente, halaktenî ve ene abdüke, ve ene alâ ahdike ve va’dike me’steta’tü, eûzü bike min şerri mâ sana’tü, ebûü leke bi-ni’metike aleyye, ve ebûü bi-zenbî fağfir lî, fe-innehû lâ yağfiru’z-zünûbe illâ ente.',
    anlam:
      'Allah’ım! Sen benim Rabbimsin; senden başka ilah yoktur. Beni sen yarattın, ben senin kulunum. Gücüm yettiğince sana verdiğim söz ve ahid üzereyim. Yaptıklarımın kötülüğünden sana sığınırım. Bana verdiğin nimetleri ikrar eder, günahımı itiraf ederim. Beni bağışla; çünkü günahları ancak sen bağışlarsın.',
    hedef: 1,
    fazilet: 'İstiğfarın efendisidir. Kim inanarak gündüz söyler de akşam olmadan ölürse cennetliktir; gece söyler de sabah olmadan ölürse cennetliktir.',
    kaynak: 'Buhârî, Deavât 2',
  },
]
