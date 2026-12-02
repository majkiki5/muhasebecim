import type { Chapter } from './yasam'

/** 23–26. bölümler. Yapı yasam.ts ile aynıdır. */
export const EK_BOLUMLER_3: Chapter[] = [
  /* ------------------------------------------------------------------ 23 */
  {
    id: 'merhamet',
    no: 23,
    title: 'Merhamet ve Affetmek',
    subtitle: 'Rahmetin yeryüzündeki yansıması',
    intro:
      'Kur’an’daki sûrelerin neredeyse hepsi “Rahmân ve Rahîm olan Allah’ın adıyla” başlar. Peygamberimiz âlemlere rahmet olarak gönderilmiştir. Mümin de çevresine merhamet eden, kırgınlıklarını affedebilen insandır.',
    sections: [
      {
        title: 'Allah’ın rahmeti her şeyi kuşatır',
        paragraphs: [
          'Allah’ın rahmeti her şeyi kuşatmıştır. Peygamberimiz bu rahmetin büyüklüğünü şöyle anlatır: Allah rahmeti yüz parçaya ayırmış, birini yeryüzüne indirmiştir. Bir annenin yavrusuna şefkati bile bu tek parçadandır.',
        ],
        ayetler: ['7:156', '21:107'],
        hadisler: [
          {
            text: 'Allah rahmeti yüz cüz yaptı; doksan dokuzunu katında tuttu, bir cüzünü yeryüzüne indirdi. Yaratılmışların birbirine merhamet etmesi, hatta bir hayvanın yavrusuna basmamak için ayağını kaldırması bu bir cüzdendir.',
            source: 'Buhârî, Edeb 19; Müslim, Tevbe',
          },
        ],
      },
      {
        title: 'Merhamet etmeyene merhamet olunmaz',
        paragraphs: [
          'Peygamberimiz torunu Hasan’ı öperken yanındaki biri “Benim on çocuğum var, hiçbirini öpmedim” dedi. Peygamberimiz ona baktı ve merhametin ne kadar önemli olduğunu tek cümleyle hatırlattı.',
          'Peygamberimizin yumuşak huyu da Allah’ın rahmetinin bir eseridir; eğer kaba ve katı kalpli olsaydı insanlar etrafından dağılırdı.',
        ],
        ayetler: ['3:159', '90:17'],
        hadisler: [
          { text: 'Merhamet etmeyene merhamet olunmaz.', source: 'Buhârî, Edeb 18; Müslim, Fezâil' },
        ],
      },
      {
        title: 'Affetmek ve öfkeyi yutmak',
        paragraphs: [
          'Takva sahiplerinin vasıfları arasında öfkesini yutmak ve insanları affetmek sayılır. Kötülüğe misliyle karşılık vermek hak olsa da, affedip barışı sağlayanın mükâfatı Allah’a aittir.',
          'Hz. Ebû Bekir, kızına iftira atanlar arasında yer alan bir akrabasına yardımı kesmeye yemin etmişti. Bunun üzerine “Allah’ın sizi bağışlamasını istemez misiniz?” ayeti indi ve o, yardımına devam etti.',
        ],
        ayetler: ['3:134', '42:40', '24:22', '7:199'],
        hadisler: [
          {
            text: 'Sadaka malı eksiltmez. Allah, affeden kulun ancak izzetini artırır. Allah için alçakgönüllü olanı Allah yükseltir.',
            source: 'Müslim, Birr 69',
          },
        ],
      },
      {
        title: 'Taif’teki merhamet',
        paragraphs: [
          'Peygamberimiz Taif’e İslâm’ı anlatmaya gitti; taşlandı ve kovuldu. Dağlar meleği gelip izin verirse o kavmi iki dağın arasında ezebileceğini söyledi. Peygamberimiz bunu istemedi ve onların soyundan Allah’a ibadet edenlerin çıkmasını umduğunu söyledi.',
        ],
        hadisler: [
          {
            text: 'Hayır, ben Allah’ın onların soyundan, yalnız Allah’a ibadet eden ve O’na hiçbir şeyi ortak koşmayan kimseler çıkarmasını umarım.',
            source: 'Buhârî, Bed’ü’l-halk 7; Müslim, Cihâd',
          },
        ],
      },
    ],
    amel: [
      'Sana kırgın olduğun birini düşün ve bu hafta onu içinden affet; mümkünse bir adım at.',
      'Öfkelendiğin bir anda karşılık vermeden önce sus ve “Eûzü billâhi mine’ş-şeytâni’r-racîm” de.',
      'Çocuklarına, anne-babana ya da eşine sevgini bugün açıkça göster.',
      'Yaşlı, hasta ya da yalnız birine merhamet eli uzat (ziyaret, alışveriş, telefon).',
    ],
    questions: [
      { q: 'A’râf 156’ya göre Allah’ın rahmeti neyi kuşatmıştır?', options: ['Sadece müminleri', 'Her şeyi', 'Sadece melekleri', 'Sadece cenneti'], answer: 1, explain: '7:156.' },
      { q: 'Enbiyâ 107’ye göre Peygamberimiz ne olarak gönderilmiştir?', options: ['Âlemlere rahmet', 'Sadece Araplara uyarıcı', 'Hükümdar', 'Şair'], answer: 0, explain: '21:107.' },
      { q: 'Hadise göre Allah rahmetinin kaçta kaçını yeryüzüne indirmiştir?', options: ['Yarısını', 'Yüzde birini', 'Tamamını', 'Onda birini'], answer: 1, explain: 'Buhârî ve Müslim.' },
      { q: 'Hiç çocuğunu öpmediğini söyleyen kişiye Peygamberimiz ne buyurdu?', options: ['“Merhamet etmeyene merhamet olunmaz.”', '“Doğru yapıyorsun.”', '“Çocuk öpülmez.”', 'Hiçbir şey demedi'], answer: 0, explain: 'Buhârî ve Müslim.' },
      { q: 'Âl-i İmrân 159’a göre Peygamber kaba ve katı kalpli olsaydı ne olurdu?', options: ['İnsanlar etrafından dağılırdı', 'Daha çok sevilirdi', 'Hiçbir şey değişmezdi', 'Zengin olurdu'], answer: 0, explain: '3:159.' },
      { q: 'Âl-i İmrân 134’te takva sahiplerinin özelliği olarak hangisi sayılır?', options: ['Öfkesini yutmak ve insanları affetmek', 'İntikam almak', 'Çok konuşmak', 'Yalnız yaşamak'], answer: 0, explain: '3:134.' },
      { q: 'Nûr 22 hangi sahâbînin durumu üzerine inmiştir?', options: ['Hz. Ömer', 'Hz. Ebû Bekir', 'Hz. Osman', 'Hz. Ali'], answer: 1, explain: 'Akrabasına yardımı kesmeye yemin eden Hz. Ebû Bekir hakkında.' },
      { q: 'Müslim’deki hadise göre affeden kulun neyi artar?', options: ['Malı', 'İzzeti', 'Düşmanları', 'Borcu'], answer: 1, explain: 'Müslim, Birr 69.' },
      { q: 'Taif’te taşlanan Peygamberimiz o kavim için ne diledi?', options: ['Helak olmalarını', 'Soylarından Allah’a ibadet edenlerin çıkmasını', 'Sürgün edilmelerini', 'Hiçbir şey' ], answer: 1, explain: 'Buhârî ve Müslim.' },
      { q: 'Şûrâ 40’a göre affedip barışı sağlayanın mükâfatı kime aittir?', options: ['Allah’a', 'Mahkemeye', 'Akrabalara', 'Hiç kimseye'], answer: 0, explain: '42:40.' },
    ],
  },

  /* ------------------------------------------------------------------ 24 */
  {
    id: 'kanaat',
    no: 24,
    title: 'Kanaat, İsraf ve Dünya Sevgisi',
    subtitle: 'Gönül zenginliği',
    intro:
      'Kur’an dünyayı yasaklamaz; ama onu bir oyun ve geçici bir süs olarak tanıtır. Mümin dünyadan nasibini unutmaz, israf etmez, cimrilik de etmez. Asıl zenginliğin mal çokluğu değil, gönül zenginliği olduğunu bilir.',
    sections: [
      {
        title: 'Dünyanın gerçek yüzü',
        paragraphs: [
          'Dünya hayatı bir oyun, eğlence, süs, övünme ve mal-evlat yarışıdır. Yağmurla yeşerip sonra kuruyan bir ekine benzer. Mal ve evlat dünya hayatının süsüdür; kalıcı olan ise salih amellerdir.',
          'Çoğalma yarışı insanı kabre girinceye kadar oyalar; o gün nimetlerden mutlaka sorulacaktır.',
        ],
        ayetler: ['57:20', '18:46', '102:1-8'],
        hadisler: [
          { text: 'Dünya müminin zindanı, kâfirin cennetidir.', source: 'Müslim, Zühd 1' },
        ],
      },
      {
        title: 'Ne israf ne cimrilik',
        paragraphs: [
          'Rahmân’ın kulları harcarken ne israf eder ne de cimrilik yapar; ikisinin arası dengeli bir yol tutarlar. Saçıp savuranlar şeytanın kardeşleri olarak anılır. Yiyip içmek serbesttir; israf ise yasaktır.',
          'İsraf yalnızca para değildir: Yemek, su, zaman ve enerji de israf edilebilir.',
        ],
        ayetler: ['25:67', '17:26-27', '17:29', '7:31'],
      },
      {
        title: 'Kanaat: gönül zenginliği',
        paragraphs: [
          'İnsanın mal hırsı doymak bilmez; iki vadi dolusu malı olsa üçüncüsünü ister. Bu hırsı dindiren kanaattir. Kanaat, tembellik değil; çalışıp kazandıktan sonra elindekine razı olmak ve başkasının malına göz dikmemektir.',
        ],
        hadisler: [
          { text: 'Zenginlik mal çokluğu değildir; asıl zenginlik gönül zenginliğidir.', source: 'Buhârî, Rikâk 15; Müslim, Zekât' },
          {
            text: 'Âdemoğlunun iki vadi dolusu malı olsa üçüncüsünü ister. Âdemoğlunun karnını ancak toprak doyurur. Allah tövbe edenin tövbesini kabul eder.',
            source: 'Buhârî, Rikâk 10; Müslim, Zekât',
          },
          {
            text: 'Müslüman olan, kendisine yetecek kadar rızık verilen ve Allah’ın verdiğine kanaat ettirdiği kişi kurtuluşa ermiştir.',
            source: 'Müslim, Zekât 125',
          },
        ],
      },
      {
        title: 'Dünyadan nasibini unutma',
        paragraphs: [
          'Kur’an, dünyayı terk etmeyi değil, âhireti gözeterek dünyadan nasibini almayı öğütler. Allah’ın verdiğiyle âhiret yurdunu aramak, dünyadan da payını unutmamak ve Allah’ın iyilik ettiği gibi iyilik etmek; Kârûn’a yapılan bu öğüt hepimiz içindir.',
        ],
        ayetler: ['28:77', '28:79-83'],
      },
    ],
    amel: [
      'Bir hafta boyunca evdeki yemek ve su israfını gözlemle, bir azaltma hedefi koy.',
      'Gerçekten ihtiyacın olmayan bir alışverişten vazgeç ve o parayı sadaka olarak ver.',
      'Her akşam o gün sahip olduğun üç nimeti yaz ve şükret.',
      'Sosyal medyada başkalarının hayatına özenmeyi azaltmak için bir sınır belirle.',
    ],
    questions: [
      { q: 'Hadîd 20’ye göre dünya hayatı nedir?', options: ['Oyun, eğlence, süs ve övünme', 'Ebedî bir yurt', 'Değersiz hiçbir şey', 'Sadece çalışma yeri'], answer: 0, explain: '57:20.' },
      { q: 'Kehf 46’ya göre kalıcı olan nedir?', options: ['Mal', 'Evlat', 'Salih ameller', 'Şöhret'], answer: 2, explain: '18:46.' },
      { q: 'Tekâsür sûresine göre insanları ne oyalar?', options: ['Çoğalma (mal ve sayı) yarışı', 'İbadet', 'Uyku', 'Yolculuk'], answer: 0, explain: '102:1-2.' },
      { q: 'Furkân 67’ye göre Rahmân’ın kulları harcarken nasıl davranır?', options: ['Saçıp savurur', 'Cimrilik eder', 'İkisinin arasında dengeli olur', 'Hiç harcamaz'], answer: 2, explain: '25:67.' },
      { q: 'İsrâ 27’de saçıp savuranlar kimin kardeşleri olarak anılır?', options: ['Meleklerin', 'Şeytanların', 'Peygamberlerin', 'Zenginlerin'], answer: 1, explain: '17:27.' },
      { q: 'Hadise göre asıl zenginlik nedir?', options: ['Mal çokluğu', 'Gönül zenginliği', 'Ev sahibi olmak', 'Çok çocuk'], answer: 1, explain: 'Buhârî ve Müslim.' },
      { q: 'Hadise göre âdemoğlunun karnını ne doyurur?', options: ['İki vadi altın', 'Ancak toprak', 'Bir hazine', 'Hiçbir şey'], answer: 1, explain: 'Buhârî ve Müslim.' },
      { q: 'Müslim’deki hadise göre kurtuluşa eren kimdir?', options: ['En çok kazanan', 'Kendisine yetecek rızık verilen ve kanaat eden Müslüman', 'Hiç çalışmayan', 'Borç alan'], answer: 1, explain: 'Müslim, Zekât 125.' },
      { q: 'Kasas 77’de Kârûn’a ne öğütlenmiştir?', options: ['Dünyayı tamamen terk etmesi', 'Âhireti araması ve dünyadan nasibini unutmaması', 'Daha çok biriktirmesi', 'Kimseye bir şey vermemesi'], answer: 1, explain: '28:77.' },
      { q: 'Hangisi israf örneği değildir?', options: ['Yemeği çöpe atmak', 'Musluğu açık bırakmak', 'İhtiyaç kadar harcamak', 'Gereksiz yere borçlanıp eşya almak'], answer: 2, explain: 'İhtiyaç kadar harcamak dengedir.' },
    ],
  },

  /* ------------------------------------------------------------------ 25 */
  {
    id: 'kalp',
    no: 25,
    title: 'Kalbin Arınması: Kibir, Haset ve Riya',
    subtitle: 'Selim bir kalple gelebilmek',
    intro:
      'Kıyamet gününde ne malın ne de evladın fayda vereceği bildirilir; fayda veren yalnızca Allah’a “selim (temiz) bir kalple” gelmektir. Bu bölüm, kalbi hasta eden kibir, haset ve riya gibi gizli hastalıkları ve tedavilerini ele alır.',
    sections: [
      {
        title: 'Kalp: bedenin merkezi',
        paragraphs: [
          'Allah insanların dış görünüşüne ve mallarına değil, kalplerine ve amellerine bakar. Kalp düzelirse bütün beden düzelir; kalp bozulursa bütün beden bozulur. Nefsini arındıran kurtuluşa ermiştir.',
        ],
        ayetler: ['26:88-89', '91:9-10'],
        hadisler: [
          {
            text: 'Bedende bir et parçası vardır; o düzelirse bütün beden düzelir, o bozulursa bütün beden bozulur. Dikkat edin, o kalptir.',
            source: 'Buhârî, İman 39; Müslim, Müsâkât',
          },
          { text: 'Allah sizin suretlerinize ve mallarınıza bakmaz; kalplerinize ve amellerinize bakar.', source: 'Müslim, Birr 34' },
        ],
      },
      {
        title: 'Kibir',
        paragraphs: [
          'İblisi secdeden alıkoyan şey kibirdi: “Ben ondan hayırlıyım” dedi. Peygamberimiz kibri iki kelimeyle tanımladı: hakkı kabul etmemek ve insanları küçük görmek. Güzel giyinmek kibir değildir; Allah güzeldir, güzeli sever.',
        ],
        ayetler: ['7:12', '31:18'],
        hadisler: [
          {
            text: 'Kalbinde zerre kadar kibir bulunan cennete girmez. Allah güzeldir, güzelliği sever. Kibir, hakkı kabul etmemek ve insanları küçük görmektir.',
            source: 'Müslim, İman 147',
          },
        ],
      },
      {
        title: 'Haset ve gıpta',
        paragraphs: [
          'Haset, başkasındaki nimetin ondan gitmesini istemektir; kardeşliği yıkar. Kur’an hasetçinin şerrinden Allah’a sığınmayı öğretir. Gıpta ise başkasındaki iyiliğin kendisinde de olmasını istemektir ve iki konuda övülmüştür.',
          'Kalpteki kini temizlemenin yolu, kardeşlerimiz için dua etmektir: “Rabbimiz, kalplerimizde iman edenlere karşı bir kin bırakma.”',
        ],
        ayetler: ['113:5', '4:54', '59:10'],
        hadisler: [
          {
            text: 'Birbirinize haset etmeyin, birbirinize buğzetmeyin, birbirinize sırt çevirmeyin. Ey Allah’ın kulları, kardeş olun.',
            source: 'Buhârî, Edeb 57; Müslim, Birr',
          },
          {
            text: 'Ancak iki kişiye gıpta edilir: Allah’ın kendisine mal verip onu hak yolda harcamaya muvaffak kıldığı kişi ve Allah’ın kendisine ilim ve hikmet verip onunla hükmeden ve onu öğreten kişi.',
            source: 'Buhârî, İlim 15; Müslim, Müsâfirîn',
          },
        ],
      },
      {
        title: 'Riya ve ihlas',
        paragraphs: [
          'Riya, ibadeti ya da iyiliği insanlara gösteriş için yapmaktır. Kur’an, gösteriş için namaz kılanları kınar. İhlas ise yapılan her işi yalnız Allah rızası için yapmaktır. Ameller niyetlere göredir.',
        ],
        ayetler: ['107:4-6', '98:5'],
        hadisler: [
          {
            text: 'Allah şöyle buyurur: Ben ortakların ortaklıktan en uzak olanıyım. Kim bir amel işler de o amelde bana başkasını ortak koşarsa, onu ortak koştuğuyla baş başa bırakırım.',
            source: 'Müslim, Zühd 46',
          },
          { text: 'Ameller ancak niyetlere göredir.', source: 'Buhârî, Bed’ü’l-vahy 1; Müslim, İmâre' },
        ],
      },
    ],
    amel: [
      'Kıskandığın biri varsa, bu hafta onun için gıyabında hayır dua et.',
      'Yaptığın bir iyiliği bu hafta kimseye söylemeden, gizlice yap.',
      'Haklı çıkmak yerine “Haklısın” demeyi bir tartışmada dene.',
      'Haşr 10’daki duayı ezberle ve her gün oku.',
    ],
    questions: [
      { q: 'Şuarâ 88-89’a göre kıyamette fayda verecek olan nedir?', options: ['Mal', 'Evlat', 'Selim bir kalp', 'Şöhret'], answer: 2, explain: '26:88-89.' },
      { q: 'Allah neye bakar?', options: ['Suretlere ve mallara', 'Kalplere ve amellere', 'Elbiselere', 'Soy sopa'], answer: 1, explain: 'Müslim, Birr 34.' },
      { q: 'Hadise göre bedende düzelince bütün bedeni düzelten organ hangisidir?', options: ['Beyin', 'Kalp', 'Dil', 'Göz'], answer: 1, explain: 'Buhârî ve Müslim.' },
      { q: 'İblisin secdeden kaçınma sebebi neydi?', options: ['Kibir: “Ben ondan hayırlıyım”', 'Unutkanlık', 'Uyku', 'Korku'], answer: 0, explain: '7:12.' },
      { q: 'Peygamberimiz kibri nasıl tanımladı?', options: ['Güzel giyinmek', 'Hakkı kabul etmemek ve insanları küçük görmek', 'Çok çalışmak', 'Temiz olmak'], answer: 1, explain: 'Müslim, İman 147.' },
      { q: 'Felak 5’te kimin şerrinden Allah’a sığınılır?', options: ['Hasetçinin', 'Misafirin', 'Komşunun', 'Hocanın'], answer: 0, explain: '113:5.' },
      { q: 'Gıpta ile haset arasındaki fark nedir?', options: ['Fark yoktur', 'Gıptada nimetin ondan gitmesi istenmez; haset ise bunu ister', 'Haset övülür', 'Gıpta günahtır'], answer: 1, explain: 'Buhârî ve Müslim’deki hadis gıptayı över.' },
      { q: 'Haşr 10’daki duada ne istenir?', options: ['Düşmanların helaki', 'Kalplerimizde müminlere karşı kin bırakılmaması', 'Çok mal', 'Uzun ömür'], answer: 1, explain: '59:10.' },
      { q: 'Mâûn sûresinde kınanan namaz kılanlar nasıl kimselerdir?', options: ['Gösteriş yapanlar', 'Cemaatle kılanlar', 'Erken kalkanlar', 'Uzun okuyanlar'], answer: 0, explain: '107:4-6.' },
      { q: 'Müslim’deki kudsî hadise göre riyalı amelin akıbeti nedir?', options: ['Kat kat sevap', 'Allah onu ortak koşulanla baş başa bırakır', 'Yarı sevap', 'Hiçbir şey olmaz'], answer: 1, explain: 'Müslim, Zühd 46.' },
    ],
  },

  /* ------------------------------------------------------------------ 26 */
  {
    id: 'peygamberimiz',
    no: 26,
    title: 'Peygamberimizi Tanımak ve Sevmek',
    subtitle: 'Üsve-i hasene: en güzel örnek',
    intro:
      'Kur’an’ı en iyi anlayan ve en güzel yaşayan, onu bize tebliğ eden Hz. Muhammed’dir. Onu tanımak, Kur’an’ın hayata nasıl geçtiğini görmektir. Onu sevmek imanın gereği, ona uymak ise Allah’ın sevgisine ulaşmanın yoludur.',
    sections: [
      {
        title: 'Kısa hayatı',
        paragraphs: [
          'Peygamberimiz Mekke’de, Fil Vakası’nın yaşandığı yılda (571) dünyaya geldi. Babası Abdullah o doğmadan vefat etti; annesi Âmine’yi altı yaşında kaybetti. Önce dedesi Abdülmuttalib, sonra amcası Ebû Tâlib’in himayesinde büyüdü. Gençliğinde dürüstlüğüyle “el-Emîn” (güvenilir) diye tanındı.',
          'Yirmi beş yaşında Hz. Hatice ile evlendi. Kırk yaşında Hira mağarasında ilk vahiy geldi. On üç yıl Mekke’de tebliğ etti, ağır baskılar gördü. 622’de Medine’ye hicret etti; orada on yıl yaşadı. 632’de altmış üç yaşında vefat etti.',
        ],
        ayetler: ['96:1-5', '93:6-8'],
      },
      {
        title: 'En güzel örnek',
        paragraphs: [
          'Allah’ı ve âhiret gününü umanlar için Resûlullah’ta güzel bir örnek vardır. O yüce bir ahlâk üzereydi. Ümmetinin sıkıntıya düşmesi ona ağır gelir, müminlere çok şefkatli ve merhametli davranırdı.',
          'Ona on yıl hizmet eden Enes b. Mâlik, Peygamberimizin kendisine bir kez bile “öf” demediğini, “Bunu niçin yaptın?” diye azarlamadığını anlatır.',
        ],
        ayetler: ['33:21', '68:4', '9:128'],
        hadisler: [
          {
            text: 'Peygamberimize on yıl hizmet ettim; bana bir kez bile “öf” demedi. Yaptığım bir şey için “Niçin yaptın?”, yapmadığım bir şey için “Niçin yapmadın?” demedi.',
            source: 'Buhârî, Edeb 39; Müslim, Fezâil',
          },
          {
            text: 'Resûlullah iki şey arasında serbest bırakıldığında, günah olmadıkça daima kolay olanı seçerdi. Kendisi için asla intikam almazdı.',
            source: 'Buhârî, Menâkıb 23; Müslim, Fezâil',
          },
        ],
      },
      {
        title: 'Onu sevmek ve ona uymak',
        paragraphs: [
          'Allah’ı seviyorsak Peygamberine uymamız istenir; o zaman Allah da bizi sever. Peygamberimizi anne-babamızdan, çocuklarımızdan ve bütün insanlardan daha çok sevmek imanın kemalindendir. Bu sevgi, sünnetine uymakla ve onun ahlâkını yaşamakla gösterilir.',
        ],
        ayetler: ['3:31', '4:80'],
        hadisler: [
          {
            text: 'Sizden biriniz beni babasından, çocuğundan ve bütün insanlardan daha çok sevmedikçe (gerçek anlamda) iman etmiş olmaz.',
            source: 'Buhârî, İman 8; Müslim, İman 70',
          },
        ],
      },
      {
        title: 'Salavat',
        paragraphs: [
          'Allah ve melekleri Peygambere salât eder; müminlere de ona salavat getirmeleri ve selâm vermeleri emredilmiştir. Bir salavata karşılık Allah’ın on rahmeti vardır.',
        ],
        ayetler: ['33:56'],
        hadisler: [
          { text: 'Kim bana bir salavat getirirse Allah ona on rahmet eder.', source: 'Müslim, Salât 70' },
        ],
      },
    ],
    amel: [
      'Bu ay kısa bir siyer kitabı okumaya başla (ör. haftada bir bölüm).',
      'Her gün en az on salavat getir; Cuma günü sayısını artır.',
      'Peygamberimizin bir sünnetini (ör. gülümsemek, sağdan başlamak, selâmı yaymak) seç ve bu hafta bilinçli olarak uygula.',
      'Ailene ya da çocuklarına Peygamberimizin hayatından bir hatırayı anlat.',
    ],
    questions: [
      { q: 'Peygamberimiz hangi yıl dünyaya geldi?', options: ['Fil yılı (571)', 'Hicret yılı (622)', '610', '632'], answer: 0, explain: 'Fil Vakası’nın yaşandığı yıl.' },
      { q: 'Gençliğinde dürüstlüğü sebebiyle ona verilen lakap nedir?', options: ['el-Emîn', 'el-Fârûk', 'es-Sıddîk', 'Seyfullah'], answer: 0, explain: '“Güvenilir” anlamında el-Emîn.' },
      { q: 'İlk vahiy nerede geldi?', options: ['Kâbe’de', 'Hira mağarasında', 'Medine’de', 'Taif’te'], answer: 1, explain: 'Kırk yaşında Hira’da; Alak 1-5.' },
      { q: 'Peygamberimiz Medine’ye hangi yıl hicret etti?', options: ['571', '610', '622', '632'], answer: 2, explain: '622 hicret yılıdır.' },
      { q: 'Ahzâb 21’e göre Resûlullah bizim için nedir?', options: ['Güzel bir örnek', 'Sadece bir tarih kişisi', 'Bir hükümdar', 'Bir şair'], answer: 0, explain: '33:21.' },
      { q: 'Kalem 4’te Peygamberimizin ahlâkı nasıl nitelenir?', options: ['Sert', 'Yüce bir ahlâk', 'Sıradan', 'Bilinmeyen'], answer: 1, explain: '68:4.' },
      { q: 'Enes b. Mâlik on yıllık hizmeti boyunca Peygamberimiz hakkında ne anlatır?', options: ['Ona bir kez bile “öf” demediğini', 'Sık sık azarladığını', 'Hiç konuşmadığını', 'Onu gönderdiğini'], answer: 0, explain: 'Buhârî ve Müslim.' },
      { q: 'Âl-i İmrân 31’e göre Allah’ın sevgisine ulaşmanın yolu nedir?', options: ['Peygambere uymak', 'Çok mal sahibi olmak', 'Yalnız yaşamak', 'Sadece dua etmek'], answer: 0, explain: '3:31.' },
      { q: 'Hadise göre gerçek iman için Peygamberimizi kimden daha çok sevmek gerekir?', options: ['Sadece komşulardan', 'Babamızdan, çocuğumuzdan ve bütün insanlardan', 'Sadece düşmanlardan', 'Hiç kimseden'], answer: 1, explain: 'Buhârî ve Müslim.' },
      { q: 'Bir salavat getirene Allah kaç rahmet eder?', options: ['Bir', 'Üç', 'On', 'Yüz'], answer: 2, explain: 'Müslim, Salât 70.' },
    ],
  },
]
