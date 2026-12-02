import type { SahabiTemel } from './sahabe'

/** Ehl-i beyt ve Peygamber hanımları; öncüler; ilim ehli */
export const DIGER_SAHABE: SahabiTemel[] = [
  /* ---------------- Ehl-i beyt ---------------- */
  {
    id: 'hatice',
    ad: 'Hz. Hatice',
    lakap: 'Ümmü’l-mü’minîn, el-Kübrâ',
    grup: 'ehlibeyt',
    vefat: 'Nübüvvetin 10. yılı / Miladi 619, Mekke',
    ozet: 'Peygamberimizin ilk eşi ve ona ilk iman eden insan.',
    ozellikler: ['İlk iman eden', 'Zor zamanda destek ve teselli', 'Servetini İslâm’a adaması'],
    hadisler: [
      {
        text: '(Zamanındaki) kadınların en hayırlısı Meryem’dir; (bu ümmetin) kadınlarının en hayırlısı Hatice’dir.',
        source: 'Buhârî, Enbiyâ 45; Müslim, Fezâilü’s-sahâbe 69',
      },
      {
        text: 'Cebrâil geldi ve dedi ki: Hatice’ye Rabbinden ve benden selâm söyle; onu cennette, içinde gürültü ve yorgunluk olmayan inciden bir köşkle müjdele.',
        source: 'Buhârî, Menâkıbü’l-ensâr 20; Müslim, Fezâilü’s-sahâbe 71',
      },
    ],
    ders: 'Sevdiğini zor anında sözle ve imkânla desteklemek; iyiliği hatırlatarak moral vermek.',
  },
  {
    id: 'aise',
    ad: 'Hz. Âişe',
    lakap: 'Ümmü’l-mü’minîn, es-Sıddîka',
    grup: 'ehlibeyt',
    vefat: 'Hicrî 58 / Miladi 678, Medine',
    ozet: 'Hz. Ebû Bekir’in kızı, Peygamberimizin eşi; ashâbın başvurduğu büyük âlime.',
    ozellikler: ['İlim ve fıkıh', 'Peygamberimizin evdeki sünnetini aktarması', 'İftiraya karşı sabır'],
    ayetler: ['24:11-20'],
    hadisler: [
      {
        text: 'Âişe’nin diğer kadınlara üstünlüğü, tirit yemeğinin diğer yemeklere üstünlüğü gibidir.',
        source: 'Buhârî, Fezâilü’l-ashâb 30; Müslim, Fezâilü’s-sahâbe 89',
      },
      { text: 'Peygamberin ahlâkı Kur’an idi.', source: 'Müslim, Müsâfirîn 139 (Hz. Âişe’nin sözü)' },
    ],
    ders: 'İlmin kadın-erkek herkes için bir şeref olduğu; öğrendiğini başkalarına aktarmanın değeri.',
  },
  {
    id: 'fatima',
    ad: 'Hz. Fâtıma',
    lakap: 'ez-Zehrâ',
    grup: 'ehlibeyt',
    vefat: 'Hicrî 11 / Miladi 632, Medine',
    ozet: 'Peygamberimizin en küçük kızı, Hz. Ali’nin eşi, Hasan ile Hüseyin’in annesi.',
    ozellikler: ['Peygamberimizin soyunun devamı', 'Sabır ve kanaat', 'Babasına vefası'],
    hadisler: [
      { text: 'Fâtıma benden bir parçadır; onu kızdıran beni kızdırmış olur.', source: 'Buhârî, Fezâilü’l-ashâb 12; Müslim, Fezâilü’s-sahâbe 93-94' },
      {
        text: 'Size istediğinizden daha hayırlısını öğreteyim mi? Yatağınıza girdiğinizde otuz üç kez Sübhânallâh, otuz üç kez Elhamdülillâh, otuz dört kez Allâhu ekber deyin. Bu sizin için bir hizmetçiden daha hayırlıdır.',
        source: 'Buhârî, Nafakât 6; Müslim, Zikir 80',
      },
    ],
    ders: 'Dünya sıkıntısına karşı zikir ve kanaatle güç bulmak.',
  },

  /* ---------------- Öncüler ve fedakârlar ---------------- */
  {
    id: 'hamza',
    ad: 'Hz. Hamza',
    lakap: 'Esedullah (Allah’ın arslanı)',
    grup: 'oncu',
    vefat: 'Hicrî 3 / Miladi 625, Uhud (şehit)',
    ozet: 'Peygamberimizin amcası ve süt kardeşi; Uhud’da şehit düşen kahraman.',
    ozellikler: ['Cesaret', 'Hakka sahip çıkmak', 'Uhud şehidi'],
    hadisler: [
      { text: 'Vahşî, Hz. Hamza’yı Uhud’da nasıl şehit ettiğini ve yıllar sonra Peygamberimize gelip Müslüman olduğunu anlatır. Peygamberimiz onun Müslümanlığını kabul etti, yalnızca acısı tazelenmesin diye yüzünü kendisinden uzak tutmasını istedi.', source: 'Buhârî, Megâzî 23 (özet)' },
    ],
    ders: 'Haksızlığa uğrayanın yanında durmak; ve tövbe kapısının, en ağır acıya sebep olan kişiye bile açık olduğu.',
  },
  {
    id: 'bilal',
    ad: 'Hz. Bilâl-i Habeşî',
    lakap: 'Müezzinü’r-Resûl',
    grup: 'oncu',
    vefat: 'Hicrî 20 / Miladi 640, Şam',
    ozet: 'İşkenceler altında “Ehad, Ehad!” diyen ve İslâm’ın ilk ezanını okuyan sahâbî.',
    ozellikler: ['İman uğruna sabır', 'İlk müezzin', 'İslâm’da renk ve soy üstünlüğünün olmadığının sembolü'],
    hadisler: [
      {
        text: 'Ey Bilâl! İslâm’da işlediğin ve en çok umduğun ameli bana söyle; çünkü cennette önümde senin ayak seslerini işittim. (Bilâl: Her abdest aldığımda o abdestle Allah’ın nasip ettiği kadar namaz kılarım, dedi.)',
        source: 'Buhârî, Teheccüd 17; Müslim, Fezâilü’s-sahâbe 108',
      },
    ],
    ders: 'İnsanın değerinin rengine, soyuna, makamına değil; imanına ve takvasına göre olduğu.',
  },
  {
    id: 'yasir',
    ad: 'Yâsir Ailesi: Sümeyye, Yâsir ve Ammâr',
    grup: 'oncu',
    vefat: 'Sümeyye ve Yâsir Mekke’de (ilk şehitler); Ammâr hicrî 37 / miladi 657, Sıffîn',
    ozet: 'İslâm’ın ilk şehidi Sümeyye ve imanı uğruna işkence gören ailesi.',
    ozellikler: ['İslâm’ın ilk şehidi (Sümeyye)', 'Aile olarak iman ve sabır', 'Zorlama altında kalbin imanı'],
    ayetler: ['16:106'],
    hadisler: [{ text: 'Yazık Ammâr’a! Onu azgın (haksız) bir topluluk öldürecek.', source: 'Buhârî, Salât 63; Müslim, Fiten' }],
    ders: 'Zayıf görünenlerin imanının en güçlü olabileceği; aile olarak hakta birlikte sebat etmek.',
  },
  {
    id: 'musab',
    ad: 'Hz. Mus‘ab b. Umeyr',
    lakap: 'Mus‘abü’l-hayr',
    grup: 'oncu',
    vefat: 'Hicrî 3 / Miladi 625, Uhud (şehit)',
    ozet: 'Mekke’nin en varlıklı gencinden Medine’nin ilk Kur’an öğretmenine.',
    ozellikler: ['İslâm’ın ilk öğretmeni (Medine)', 'Dünya imkânlarını iman için bırakmak', 'Uhud’un sancaktarı'],
    hadisler: [
      {
        text: 'Mus‘ab b. Umeyr Uhud’da şehit oldu. Kefen olarak bir örtüden başka bir şey bulunamadı; başını örtsek ayakları, ayaklarını örtsek başı açıkta kalıyordu. Peygamberimiz başını örtmemizi, ayaklarına da izhir otu koymamızı emretti.',
        source: 'Buhârî, Cenâiz 27; Müslim, Cenâiz',
      },
    ],
    ders: 'Gerçek zenginliğin iman olduğu; güzel ahlâkla yapılan davetin kalpleri açtığı.',
  },
  {
    id: 'ebuzer',
    ad: 'Hz. Ebû Zer el-Gıfârî',
    grup: 'oncu',
    vefat: 'Hicrî 32 / Miladi 652, Rebeze',
    ozet: 'Hakkı açıkça söyleyen, dünyaya önem vermeyen zâhid sahâbî.',
    ozellikler: ['Hakkı açıkça söylemek', 'Zühd ve sadelik', 'Kabilesine İslâm’ı taşıması'],
    hadisler: [
      {
        text: 'Ey Ebû Zer! Sen zayıfsın; yöneticilik bir emanettir. Hakkını verip üzerindeki görevi yerine getiren hariç, kıyamet günü rezillik ve pişmanlıktır.',
        source: 'Müslim, İmâre 16',
      },
    ],
    ders: 'Doğruyu söylemekte cesaret, makam ve servet karşısında ise ihtiyat.',
  },
  {
    id: 'selman',
    ad: 'Hz. Selmân-ı Fârisî',
    grup: 'oncu',
    vefat: 'Hz. Osman döneminde, Medâin',
    ozet: 'Hakikati aramak için İran’dan Medine’ye uzanan bir yolculuğun sahibi.',
    ozellikler: ['Hakikat arayışı', 'Hendek fikri', 'Valiyken bile el emeğiyle geçinmesi'],
    hadisler: [
      {
        text: '(Peygamberimiz elini Selmân’ın üzerine koyarak:) İman Süreyya yıldızında olsaydı bile, bunların (Fârisîlerin) içinden bazı adamlar ona ulaşırdı.',
        source: 'Buhârî, Tefsîr (Cuma 1); Müslim, Fezâilü’s-sahâbe 230-231',
      },
    ],
    ders: 'Hakkı aramak için sabırla yol almak; doğruya ulaşınca ona bütün varlığıyla sarılmak.',
  },
  {
    id: 'halid',
    ad: 'Hz. Hâlid b. Velîd',
    lakap: 'Seyfullah (Allah’ın kılıcı)',
    grup: 'oncu',
    vefat: 'Hicrî 21 / Miladi 642, Humus',
    ozet: 'Uhud’da Müslümanlara karşı savaşan, sonra İslâm’ın en büyük komutanlarından olan sahâbî.',
    ozellikler: ['Askerî deha', 'Geçmişi ne olursa olsun İslâm’ın yeni bir başlangıç olması', 'Makam değişince de ihlasla hizmet'],
    hadisler: [
      {
        text: '(Mûte haberini verirken:) Sancağı Zeyd aldı, şehit edildi; sonra Ca‘fer aldı, şehit edildi; sonra İbn Revâha aldı, şehit edildi… Sonunda sancağı Allah’ın kılıçlarından bir kılıç aldı ve Allah onlara fethi nasip etti.',
        source: 'Buhârî, Megâzî 44',
      },
    ],
    ders: 'Geçmiş hatalar insanın geleceğini belirlemez; makam için değil Allah için çalışan, görevden alınınca da hizmetten vazgeçmez.',
  },

  /* ---------------- İlim ve Kur’an ehli ---------------- */
  {
    id: 'ibnmesud',
    ad: 'Hz. Abdullah b. Mes‘ûd',
    grup: 'ilim',
    vefat: 'Hicrî 32 / Miladi 652-653, Medine',
    ozet: 'Kâbe’de Kur’an’ı açıktan okuyan ilk sahâbî; Kûfe’nin büyük hocası.',
    ozellikler: ['Kur’an’ı açıktan okuyan ilk sahâbî', 'Kur’an ve fıkıh ilmi', 'Kûfe ilim geleneğinin kurucusu'],
    hadisler: [
      {
        text: 'Kur’an’ı dört kişiden alın: Abdullah b. Mes‘ûd, Sâlim, Muâz b. Cebel ve Übey b. Kâ‘b.',
        source: 'Buhârî, Fezâilü’l-ashâb 26; Müslim, Fezâilü’s-sahâbe 116',
      },
    ],
    ders: 'Değeri belirleyenin soy ve servet değil ilim ve takva olduğu; hakkı duyurmak için cesaret.',
  },
  {
    id: 'muaz',
    ad: 'Hz. Muâz b. Cebel',
    grup: 'ilim',
    vefat: 'Hicrî 18 / Miladi 639, Şam (Amvâs vebası)',
    ozet: 'Genç yaşında Yemen’e öğretmen ve kadı olarak gönderilen Ensâr’dan âlim.',
    ozellikler: ['Genç yaşta âlim', 'Yemen’e öğretmen ve kadı', 'Peygamberimizin öğütlerine muhatap olmak'],
    hadisler: [
      {
        text: '(Muâz ile Ebû Mûsâ’yı Yemen’e gönderirken:) Kolaylaştırın, zorlaştırmayın; müjdeleyin, nefret ettirmeyin; uyumlu olun, ayrılığa düşmeyin.',
        source: 'Buhârî, Megâzî 60; Müslim, Cihâd 7',
      },
      {
        text: 'Ey Muâz! Allah’ın kulları üzerindeki hakkı nedir bilir misin? O’na ibadet etmeleri ve O’na hiçbir şeyi ortak koşmamalarıdır.',
        source: 'Buhârî, Cihâd 46; Müslim, İman 48',
      },
    ],
    ders: 'İlmi öğretirken kolaylaştırmak ve müjdelemek; gençliğin ilimle değerlenmesi.',
  },
  {
    id: 'ebuhureyre',
    ad: 'Hz. Ebû Hüreyre',
    grup: 'ilim',
    vefat: 'Hicrî 57-59 / Miladi 677-679, Medine',
    ozet: 'En çok hadis rivayet eden sahâbî; Ashâb-ı Suffe’den.',
    ozellikler: ['En çok hadis rivayet eden sahâbî', 'Ashâb-ı Suffe', 'İlim için açlığa sabır'],
    hadisler: [
      {
        text: 'Peygamberimiz, “Ridânı (örtünü) yay” dedi; yaydım. Sonra onu bana toplamamı söyledi. Ondan sonra (ondan duyduğum) hiçbir şeyi unutmadım.',
        source: 'Buhârî, İlim 42; Müslim, Fezâilü’s-sahâbe 159',
      },
      { text: 'Ebû Hüreyre annesinin hidayeti için dua istedi; döndüğünde annesini Müslüman olmuş buldu.', source: 'Müslim, Fezâilü’s-sahâbe 158 (özet)' },
    ],
    ders: 'İlim için fedakârlık; geç başlamak az kazanmak demek değildir.',
  },
  {
    id: 'enes',
    ad: 'Hz. Enes b. Mâlik',
    grup: 'ilim',
    vefat: 'Hicrî 93 / Miladi 712, Basra',
    ozet: 'On yaşından itibaren on yıl Peygamberimize hizmet eden ve ondan çok hadis aktaran sahâbî.',
    ozellikler: ['On yıl Peygamberimize hizmet', 'Peygamberimizin duasının bereketi', 'Çok hadis rivayeti'],
    hadisler: [
      {
        text: 'Peygamberimize on yıl hizmet ettim; bana bir kez bile “öf” demedi. Yaptığım bir şey için “Niçin yaptın?”, yapmadığım bir şey için “Niçin yapmadın?” demedi.',
        source: 'Buhârî, Edeb 39; Müslim, Fezâil',
      },
      { text: 'Allah’ım! Onun malını ve evladını çoğalt ve verdiklerini ona mübarek kıl.', source: 'Buhârî, Deavât 19; Müslim, Fezâilü’s-sahâbe 141-143' },
    ],
    ders: 'Çocuklara ve yanımızda çalışanlara sabır ve şefkatle davranmak.',
  },
  {
    id: 'ibnabbas',
    ad: 'Hz. Abdullah b. Abbâs',
    lakap: 'Tercümânü’l-Kur’ân, Hibrü’l-ümme',
    grup: 'ilim',
    vefat: 'Hicrî 68 / Miladi 687-688, Tâif',
    ozet: 'Peygamberimizin amcasının oğlu; “Kur’an’ın tercümanı” diye anılan tefsir âlimi.',
    ozellikler: ['Tefsirin öncüsü', 'Genç yaşta ilim', 'Peygamberimizin duasına mazhar olmak'],
    hadisler: [
      { text: 'Allah’ım! Onu dinde derin anlayış (fıkıh) sahibi kıl.', source: 'Buhârî, Vudû 10; Müslim, Fezâilü’s-sahâbe 138' },
      { text: 'Allah’ım! Ona Kitab’ı öğret.', source: 'Buhârî, İlim 17' },
    ],
    ders: 'İlim için tevazu ile hocaların kapısında beklemek; gençlikte öğrenmenin bereketi.',
  },
]
