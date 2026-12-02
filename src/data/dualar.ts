export interface Dua {
  id: string
  title: string
  when: string
  arabic: string
  okunus: string
  anlam: string
  source?: string
}

export interface QuranDua {
  id: string
  title: string
  when: string
  surah: number
  from: number
  to: number
}

/** Namazda okunan, Kur'an dışı dualar. Okunuşlar Türkiye'deki ilmihal yazımına göredir. */
export const NAMAZ_DUALARI: Dua[] = [
  {
    id: 'subhaneke',
    title: 'Sübhâneke',
    when: 'Her namazın ilk rekâtında, iftitah tekbirinden sonra',
    arabic: 'سُبْحَانَكَ اللّٰهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالٰى جَدُّكَ وَلَا إِلٰهَ غَيْرُكَ',
    okunus: 'Sübhânekellâhümme ve bi hamdik ve tebârekesmük ve teâlâ ceddük ve lâ ilâhe ğayruk.',
    anlam:
      'Allah’ım! Seni her türlü eksiklikten uzak tutar, sana hamd ederim. Senin adın mübarektir, şanın yücedir. Senden başka ilah yoktur.',
    source: 'Cenaze namazında “ve celle senâük” eklenerek okunur.',
  },
  {
    id: 'ettehiyyatu',
    title: 'Ettehiyyâtü',
    when: 'Her oturuşta (ka’de) — Hanefî mezhebinde okunan İbn Mes’ûd rivayeti',
    arabic:
      'اَلتَّحِيَّاتُ لِلّٰهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، اَلسَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ، اَلسَّلَامُ عَلَيْنَا وَعَلٰى عِبَادِ اللّٰهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    okunus:
      'Ettehiyyâtü lillâhi vessalevâtü vettayyibât. Esselâmü aleyke eyyühen-nebiyyü ve rahmetullâhi ve berakâtüh. Esselâmü aleynâ ve alâ ibâdillâhis-sâlihîn. Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden abdühû ve rasûlüh.',
    anlam:
      'Bütün tâzimler, dualar ve güzel sözler Allah içindir. Ey Peygamber! Allah’ın selâmı, rahmeti ve bereketi senin üzerine olsun. Selâm bizim ve Allah’ın salih kullarının üzerine olsun. Şahitlik ederim ki Allah’tan başka ilah yoktur; yine şahitlik ederim ki Muhammed O’nun kulu ve elçisidir.',
  },
  {
    id: 'salli',
    title: 'Allâhümme Salli',
    when: 'Son oturuşta, Ettehiyyâtü’den sonra',
    arabic:
      'اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَعَلٰى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلٰى إِبْرَاهِيمَ وَعَلٰى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
    okunus:
      'Allâhümme salli alâ Muhammedin ve alâ âli Muhammed, kemâ salleyte alâ İbrâhîme ve alâ âli İbrâhîm, inneke hamîdün mecîd.',
    anlam:
      'Allah’ım! İbrâhim’e ve âilesine rahmet ettiğin gibi, Muhammed’e ve âilesine de rahmet et. Şüphesiz sen övülmeye lâyıksın, şanı yücesin.',
  },
  {
    id: 'barik',
    title: 'Allâhümme Bârik',
    when: 'Son oturuşta, Allâhümme Salli’den sonra',
    arabic:
      'اَللّٰهُمَّ بَارِكْ عَلٰى مُحَمَّدٍ وَعَلٰى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلٰى إِبْرَاهِيمَ وَعَلٰى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
    okunus:
      'Allâhümme bârik alâ Muhammedin ve alâ âli Muhammed, kemâ bârakte alâ İbrâhîme ve alâ âli İbrâhîm, inneke hamîdün mecîd.',
    anlam:
      'Allah’ım! İbrâhim’e ve âilesine bereket verdiğin gibi, Muhammed’e ve âilesine de bereket ver. Şüphesiz sen övülmeye lâyıksın, şanı yücesin.',
  },
  {
    id: 'rabbena',
    title: 'Rabbenâ Âtinâ ve Rabbenağfirlî',
    when: 'Son oturuşta, Salli-Bârik’ten sonra',
    arabic:
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ ۞ رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
    okunus:
      'Rabbenâ âtinâ fid-dünyâ haseneten ve fil-âhirati haseneten ve kınâ azâben-nâr. Rabbenağfirlî ve li-vâlideyye ve lil-mü’minîne yevme yekûmül-hisâb.',
    anlam:
      'Rabbimiz! Bize dünyada da iyilik ver, âhirette de iyilik ver ve bizi cehennem azabından koru. Rabbimiz! Hesap gününde beni, anamı, babamı ve bütün mü’minleri bağışla.',
    source: 'Bakara 2:201 ve İbrâhîm 14:41',
  },
  {
    id: 'kunut1',
    title: 'Kunut Duası (1)',
    when: 'Vitir namazının üçüncü rekâtında (Hanefî). Kunutu bilmeyen öğreninceye kadar “Rabbenâ âtinâ…” veya “Allâhümmağfirlî” der',
    arabic:
      'اَللّٰهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنَسْتَهْدِيكَ، وَنُؤْمِنُ بِكَ وَنَتُوبُ إِلَيْكَ، وَنَتَوَكَّلُ عَلَيْكَ، وَنُثْنِي عَلَيْكَ الْخَيْرَ كُلَّهُ، نَشْكُرُكَ وَلَا نَكْفُرُكَ، وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ',
    okunus:
      'Allâhümme innâ nesteînüke ve nestağfirüke ve nestehdîk. Ve nü’minü bike ve netûbü ileyk. Ve netevekkelü aleyke ve nüsnî aleykel-hayra küllehû neşkürüke ve lâ nekfürük. Ve nahleu ve netrükü men yefcürük.',
    anlam:
      'Allah’ım! Senden yardım isteriz, bağışlanmamızı isteriz, bizi doğru yola iletmeni isteriz. Sana inanırız, sana tövbe ederiz, sana güveniriz. Bütün hayırları sana yakıştırarak seni överiz. Sana şükrederiz, nimetlerini inkâr etmeyiz. Sana karşı geleni bırakır, ondan uzak dururuz.',
  },
  {
    id: 'kunut2',
    title: 'Kunut Duası (2)',
    when: 'Vitir namazının üçüncü rekâtında, birinci kunuttan sonra',
    arabic:
      'اَللّٰهُمَّ إِيَّاكَ نَعْبُدُ وَلَكَ نُصَلِّي وَنَسْجُدُ، وَإِلَيْكَ نَسْعٰى وَنَحْفِدُ، نَرْجُو رَحْمَتَكَ وَنَخْشٰى عَذَابَكَ، إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ',
    okunus:
      'Allâhümme iyyâke na’büdü ve leke nüsallî ve nescüdü ve ileyke nes’â ve nahfid. Nercû rahmeteke ve nahşâ azâbek. İnne azâbeke bil-küffâri mülhık.',
    anlam:
      'Allah’ım! Yalnız sana kulluk ederiz; namazı yalnız senin için kılar, yalnız sana secde ederiz. Sana koşar, sana yaklaşmaya çalışırız. Rahmetini umar, azabından korkarız. Şüphesiz senin azabın inkârcılara ulaşacaktır.',
  },
  {
    id: 'tesbihat',
    title: 'Namazdan Sonra',
    when: 'Selâm verdikten sonra; ardından 33 Sübhânallâh, 33 Elhamdülillâh, 33 Allâhu ekber',
    arabic: 'اَللّٰهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    okunus: 'Allâhümme entes-selâmü ve minkes-selâm, tebârekte yâ zel-celâli vel-ikrâm.',
    anlam: 'Allah’ım! Sen selâmsın (her türlü eksiklikten uzaksın); selâmet ancak sendendir. Ey celâl ve ikram sahibi, sen ne yücesin!',
    source: 'Müslim, Mesâcid',
  },
]

export const IMAN_ESASLARI: Dua[] = [
  {
    id: 'tevhid',
    title: 'Kelime-i Tevhîd',
    when: 'İmanın özü',
    arabic: 'لَا إِلٰهَ إِلَّا اللّٰهُ مُحَمَّدٌ رَسُولُ اللّٰهِ',
    okunus: 'Lâ ilâhe illallâh Muhammedün rasûlullâh.',
    anlam: 'Allah’tan başka ilah yoktur; Muhammed Allah’ın elçisidir.',
  },
  {
    id: 'sehadet',
    title: 'Kelime-i Şehâdet',
    when: 'İmanın dille ikrarı',
    arabic: 'أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    okunus: 'Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden abdühû ve rasûlüh.',
    anlam: 'Şahitlik ederim ki Allah’tan başka ilah yoktur; yine şahitlik ederim ki Muhammed O’nun kulu ve elçisidir.',
  },
  {
    id: 'amentu',
    title: 'Âmentü',
    when: 'İman esaslarının özeti',
    arabic:
      'آمَنْتُ بِاللّٰهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الْآخِرِ وَبِالْقَدَرِ خَيْرِهِ وَشَرِّهِ مِنَ اللّٰهِ تَعَالٰى وَالْبَعْثُ بَعْدَ الْمَوْتِ حَقٌّ، أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    okunus:
      'Âmentü billâhi ve melâiketihî ve kütübihî ve rusülihî vel-yevmil-âhiri ve bil-kaderi hayrihî ve şerrihî minallâhi teâlâ vel-ba’sü ba’del-mevti hakkun. Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden abdühû ve rasûlüh.',
    anlam:
      'Allah’a, meleklerine, kitaplarına, peygamberlerine, âhiret gününe, hayrın ve şerrin Allah’ın takdiriyle olduğuna inandım. Öldükten sonra dirilmek haktır. Şahitlik ederim ki Allah’tan başka ilah yoktur ve Muhammed O’nun kulu ve elçisidir.',
  },
]

/** Kur'an'dan okunanlar: metin doğrudan mushaf verisinden (API) çekilir. */
export const KURAN_DUALARI: QuranDua[] = [
  { id: 'fatiha', title: 'Fâtiha Sûresi', when: 'Her rekâtta', surah: 1, from: 1, to: 7 },
  { id: 'kursi', title: 'Âyete’l-Kürsî', when: 'Namazdan sonra tesbihattan önce', surah: 2, from: 255, to: 255 },
  { id: 'amenerrasulu', title: 'Âmene’r-Rasûlü', when: 'Yatsıdan sonra okunması tavsiye edilir', surah: 2, from: 285, to: 286 },
  { id: 'fil', title: 'Fîl Sûresi', when: 'Zamm-ı sûre', surah: 105, from: 1, to: 5 },
  { id: 'kureys', title: 'Kureyş Sûresi', when: 'Zamm-ı sûre', surah: 106, from: 1, to: 4 },
  { id: 'maun', title: 'Mâûn Sûresi', when: 'Zamm-ı sûre', surah: 107, from: 1, to: 7 },
  { id: 'kevser', title: 'Kevser Sûresi', when: 'Zamm-ı sûre', surah: 108, from: 1, to: 3 },
  { id: 'kafirun', title: 'Kâfirûn Sûresi', when: 'Zamm-ı sûre', surah: 109, from: 1, to: 6 },
  { id: 'nasr', title: 'Nasr Sûresi', when: 'Zamm-ı sûre', surah: 110, from: 1, to: 3 },
  { id: 'tebbet', title: 'Tebbet Sûresi', when: 'Zamm-ı sûre', surah: 111, from: 1, to: 5 },
  { id: 'ihlas', title: 'İhlâs Sûresi', when: 'Zamm-ı sûre', surah: 112, from: 1, to: 4 },
  { id: 'felak', title: 'Felak Sûresi', when: 'Zamm-ı sûre', surah: 113, from: 1, to: 5 },
  { id: 'nas', title: 'Nâs Sûresi', when: 'Zamm-ı sûre', surah: 114, from: 1, to: 6 },
]

/** İmanın ve İslâm'ın şartları (ilmihal sırası) */
export interface Sart {
  ad: string
  aciklama: string
}

export const IMANIN_SARTLARI: Sart[] = [
  { ad: 'Allah’a iman', aciklama: 'Allah’ın varlığına, birliğine, eşi ve benzeri olmadığına inanmak.' },
  { ad: 'Meleklere iman', aciklama: 'Allah’ın nurdan yarattığı, emirlerine karşı gelmeyen meleklerin varlığına inanmak.' },
  { ad: 'Kitaplara iman', aciklama: 'Tevrat, Zebur, İncil, suhuflar ve son kitap Kur’an’ın Allah tarafından indirildiğine inanmak.' },
  { ad: 'Peygamberlere iman', aciklama: 'Hz. Âdem’den Hz. Muhammed’e kadar bütün peygamberlerin Allah’ın elçileri olduğuna inanmak.' },
  { ad: 'Âhiret gününe iman', aciklama: 'Ölümden sonra dirilişe, hesaba, cennet ve cehenneme inanmak.' },
  { ad: 'Kadere iman', aciklama: 'Hayrın ve şerrin Allah’ın ilmi ve takdiriyle olduğuna inanmak.' },
]

export const ISLAMIN_SARTLARI: Sart[] = [
  { ad: 'Kelime-i şehâdet getirmek', aciklama: 'Allah’tan başka ilah olmadığına ve Hz. Muhammed’in O’nun kulu ve elçisi olduğuna şahitlik etmek.' },
  { ad: 'Namaz kılmak', aciklama: 'Günde beş vakit namazı vaktinde kılmak.' },
  { ad: 'Ramazan orucunu tutmak', aciklama: 'Ramazan ayı boyunca imsaktan iftara kadar oruç tutmak.' },
  { ad: 'Zekât vermek', aciklama: 'Nisap miktarı mala sahip olan, malının belirli bir kısmını hak sahiplerine vermek.' },
  { ad: 'Hacca gitmek', aciklama: 'Gücü yeten, ömründe bir kez Kâbe’yi ziyaret ederek haccını yapmak.' },
]

export const SARTLAR_KAYNAK = {
  iman: { ayetler: ['2:285', '4:136'], hadis: 'Cibrîl hadisi: “İman; Allah’a, meleklerine, kitaplarına, peygamberlerine, âhiret gününe ve hayrıyla şerriyle kadere inanmandır.” (Müslim, İman 1)' },
  islam: { hadis: '“İslâm beş temel üzerine kurulmuştur…” (Buhârî, İman 1; Müslim, İman 19-22)' },
}
