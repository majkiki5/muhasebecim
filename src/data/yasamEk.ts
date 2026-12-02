import type { Chapter } from './yasam'

/** 9–17. bölümler. Yapı yasam.ts ile aynıdır. */
export const EK_BOLUMLER: Chapter[] = [
  /* ------------------------------------------------------------------ 9 */
  {
    id: 'tovbe',
    no: 9,
    title: 'Tövbe ve İstiğfar',
    subtitle: 'Dönüş kapısı hep açık',
    intro:
      'İnsan hata yapar; mü’mini farklı kılan, hatasında ısrar etmeyip Rabbine dönmesidir. Tövbe, pişmanlıkla geri dönmek; istiğfar ise Allah’tan bağışlanma dilemektir. Kur’an bu kapının hiç kapanmadığını müjdeler.',
    sections: [
      {
        title: 'İlk tövbe: Âdem ile Havva',
        paragraphs: [
          'İnsanlığın ilk hatası ile ilk tövbesi aynı kıssada anlatılır. Âdem ile Havva hatalarını kabul ettiler, bahane üretmediler ve “Rabbimiz, biz kendimize zulmettik” diye yalvardılar. Tövbenin özü budur: suçu kabullenmek ve Allah’a sığınmak.',
        ],
        ayetler: ['7:23'],
      },
      {
        title: 'Samimi tövbe (tevbe-i nasûh)',
        paragraphs: [
          'Kur’an mü’minleri “nasûh”, yani içten ve kararlı bir tövbeye çağırır. Âlimler samimi tövbenin şartlarını şöyle sayar: günahı hemen bırakmak, yapılana pişman olmak, bir daha dönmemeye azmetmek. Kul hakkı varsa hakkı sahibine iade etmek ya da helallik almak da gerekir.',
          'Allah tövbe edenleri sever; içtenlikle tövbe edenin kötülüklerini iyiliklere çevireceğini bildirir.',
        ],
        ayetler: ['66:8', '2:222', '25:70', '4:110'],
        hadisler: [
          {
            text: 'Allah, kulunun tövbesine; ıssız bir çölde azığı üzerindeki devesini kaybedip ümidini kestikten sonra onu yanı başında bulan kimsenin sevincinden daha çok sevinir.',
            source: 'Buhârî, Deavât; Müslim, Tevbe',
          },
        ],
      },
      {
        title: 'İstiğfarı hayata katmak',
        paragraphs: [
          'Peygamberimiz günahsız olduğu hâlde günde defalarca istiğfar ederdi. İstiğfar yalnızca büyük günahlar için değil; gafletin, ihmallerin ve farkına varmadığımız kusurların temizlenmesi içindir. Kur’an istiğfarı rahmetin, bereketin ve rızkın kapısı olarak anar.',
        ],
        ayetler: ['3:135', '11:3', '71:10-12'],
        hadisler: [
          { text: 'Vallahi ben günde yetmiş defadan fazla Allah’tan bağışlanma diler ve O’na tövbe ederim.', source: 'Buhârî, Deavât' },
          {
            text: 'Allah, gündüz günah işleyen tövbe etsin diye gece elini açar; gece günah işleyen tövbe etsin diye gündüz elini açar. Bu, güneş batıdan doğuncaya kadar böyle devam eder.',
            source: 'Müslim, Tevbe',
          },
        ],
      },
    ],
    amel: [
      'Her gün en az 100 kez “Estağfirullah” de; farklı vakitlere yayabilirsin.',
      'Üzerinde bir kul hakkı varsa (borç, kırılan bir kalp, ödünç eşya) bu hafta birini helalleş.',
      'Bırakmak istediğin bir alışkanlığı yaz ve onun yerine koyacağın iyi bir alışkanlık belirle.',
      'Âdem’in duasını (A’râf 23) ezberle.',
    ],
    questions: [
      { q: 'A’râf 23’te Âdem ile Havva’nın tövbe duası nasıl başlar?', options: ['“Rabbimiz, biz kendimize zulmettik.”', '“Rabbimiz, bize mal ver.”', '“Rabbimiz, bizi cennette bırak.”', '“Rabbimiz, suç bizim değil.”'], answer: 0, explain: '7:23. Hatayı kabullenmek tövbenin ilk adımıdır.' },
      { q: 'Tahrîm 8’de nasıl bir tövbeye çağrılırız?', options: ['Geçici bir tövbeye', 'Nasûh (içten, kararlı) bir tövbeye', 'Sadece dille yapılan tövbeye', 'Yılda bir yapılan tövbeye'], answer: 1, explain: '“Ey iman edenler! Allah’a nasûh bir tövbe ile tövbe edin.” (66:8)' },
      { q: 'Bakara 222’ye göre Allah kimleri sever?', options: ['Tövbe edenleri ve temizlenenleri', 'Sadece zenginleri', 'Hiç hata yapmayanları', 'Çok konuşanları'], answer: 0, explain: '2:222.' },
      { q: 'Hangisi samimi tövbenin şartlarından biri değildir?', options: ['Günahı bırakmak', 'Pişman olmak', 'Bir daha yapmamaya azmetmek', 'Günahı herkese ilan etmek'], answer: 3, explain: 'Günahı ilan etmek gerekmez; Allah’ın örttüğünü örtmek daha uygundur.' },
      { q: 'Kul hakkı içeren bir günahta tövbeye ek olarak ne gerekir?', options: ['Hiçbir şey', 'Hakkı sahibine iade etmek ya da helallik almak', 'Sadece oruç tutmak', 'Sadece sadaka vermek'], answer: 1, explain: 'Kul hakkı, hak sahibi helal etmedikçe düşmez.' },
      { q: 'Hadise göre Allah kulunun tövbesine kimden daha çok sevinir?', options: ['Çölde kaybettiği devesini bulan adamdan', 'Hazine bulan adamdan', 'Savaşı kazanan komutandan', 'Bayramda çocuğundan'], answer: 0, explain: 'Buhârî ve Müslim’de geçen hadis.' },
      { q: 'Buhârî’deki hadise göre Peygamberimiz günde kaç defadan fazla istiğfar ederdi?', options: ['Üç', 'On', 'Yetmiş', 'Bin'], answer: 2, explain: '“Günde yetmiş defadan fazla…” (Buhârî, Deavât)' },
      { q: 'Furkân 70’e göre tövbe edip iman eden ve salih amel işleyenlere ne müjdelenir?', options: ['Kötülüklerinin iyiliklere çevrileceği', 'Hiç sınanmayacakları', 'Dünyada zengin olacakları', 'Hiç hastalanmayacakları'], answer: 0, explain: '25:70.' },
      { q: 'Nûh sûresi 10-12’ye göre istiğfarın dünyevî bereketlerinden biri hangisidir?', options: ['Bol yağmur, mal ve evlat', 'Şöhret', 'Uzun boy', 'Hiç çalışmamak'], answer: 0, explain: '71:10-12.' },
      { q: 'Müslim’deki hadise göre tövbe kapısı ne zamana kadar açıktır?', options: ['Ramazan bitene kadar', 'Güneş batıdan doğuncaya kadar', 'Kırk yaşına kadar', 'Cuma gününe kadar'], answer: 1, explain: 'Müslim, Tevbe.' },
    ],
  },

  /* ------------------------------------------------------------------ 10 */
  {
    id: 'zikir',
    no: 10,
    title: 'Zikir ve Dua',
    subtitle: 'Rabbinle konuşmak',
    intro:
      'Dua, kulun Rabbine en kısa yoldan ulaşmasıdır; zikir ise O’nu hiç unutmamaktır. Kur’an, Allah’ın kuluna çok yakın olduğunu ve dua edene karşılık verdiğini bildirir.',
    sections: [
      {
        title: 'Allah yakındır',
        paragraphs: [
          'Dua için bir aracıya, özel bir dile ya da yere gerek yoktur. Allah, dua edenin duasına karşılık verdiğini bildirir; ondan istenmesini ister. Duayı terk etmek, bir bakıma kendini Allah’tan müstağni görmektir.',
          'Duanın âdabı: içtenlikle, yalvararak ve sessizce dua etmek; helal lokma; acele etmemek; Allah’ı övüp Peygamberimize salavat getirerek başlamak.',
        ],
        ayetler: ['2:186', '40:60', '7:55', '25:77'],
        hadisler: [
          {
            text: 'Sizden birinizin duası, acele etmediği sürece kabul olunur. (Acele etmek) “Dua ettim ama kabul olunmadı” demesidir.',
            source: 'Buhârî, Deavât; Müslim, Zikir',
          },
        ],
      },
      {
        title: 'Zikir: kalbin canlılığı',
        paragraphs: [
          'Zikir, dil ile Allah’ı anmak, kalp ile O’nu hatırlamak ve davranışla O’nun huzurunda olduğunu bilmektir. Akıl sahipleri ayakta, otururken ve yatarken Allah’ı anar, göklerin ve yerin yaratılışını düşünür.',
        ],
        ayetler: ['33:41-42', '2:152', '3:191'],
        hadisler: [
          { text: 'Rabbini anan kimse ile anmayan kimsenin durumu, diri ile ölünün durumu gibidir.', source: 'Buhârî, Deavât' },
          {
            text: 'İki kelime vardır ki dile hafif, mizanda ağır, Rahmân’a sevimlidir: “Sübhânallâhi ve bi-hamdihî, Sübhânallâhi’l-azîm.”',
            source: 'Buhârî, Tevhid; Müslim, Zikir',
          },
        ],
      },
      {
        title: 'Kur’an’dan dualar',
        paragraphs: [
          'Kur’an peygamberlerin ve salihlerin dualarıyla doludur. Bu duaları anlamıyla ezberlemek, hem dua etmeyi öğretir hem de ne isteyeceğimizi gösterir.',
        ],
        ayetler: ['2:201', '20:114', '25:74', '3:8'],
      },
    ],
    amel: [
      'Her namazdan sonra 33’er tesbihi (Dualar → Tesbih) aksatmadan yap.',
      '“Sübhânallâhi ve bi-hamdihî, Sübhânallâhi’l-azîm” zikrini günde en az 10 kez söyle.',
      'Kendi ihtiyaçlarını, sevdiklerini ve ümmeti içeren kişisel bir dua listesi yaz; her gün bir kez oku.',
      'Kur’an’dan bir duayı (Âl-i İmrân 8 gibi) anlamıyla ezberle.',
    ],
    questions: [
      { q: 'Bakara 186’da Allah kendisi hakkında ne bildirir?', options: ['Kullarına çok uzak olduğunu', 'Yakın olduğunu ve dua edenin duasına karşılık verdiğini', 'Sadece peygamberlerin duasını duyduğunu', 'Duanın gereksiz olduğunu'], answer: 1, explain: '2:186.' },
      { q: 'Mü’min (Ğâfir) 60’ta ne buyrulur?', options: ['“Bana dua edin, size karşılık vereyim.”', '“Dua etmeyin.”', '“Sadece sabah dua edin.”', '“Aracı ile dua edin.”'], answer: 0, explain: '40:60.' },
      { q: 'A’râf 55’e göre dua nasıl yapılmalıdır?', options: ['Bağırarak ve gösterişle', 'Yalvararak ve gizlice', 'Sadece toplu olarak', 'Sadece Arapça kelimelerle'], answer: 1, explain: '7:55.' },
      { q: 'Hadise göre duanın kabulüne engel olan tavır nedir?', options: ['Acele edip “kabul olmadı” demek', 'Gece dua etmek', 'Kısa dua etmek', 'Ağlayarak dua etmek'], answer: 0, explain: 'Buhârî ve Müslim.' },
      { q: 'Rabbini anan ile anmayan hadiste neye benzetilmiştir?', options: ['Zengin ile fakire', 'Diri ile ölüye', 'Gece ile gündüze', 'Deniz ile çöle'], answer: 1, explain: 'Buhârî, Deavât.' },
      { q: '“Dile hafif, mizanda ağır” olan iki kelime hangisidir?', options: ['“Elhamdülillâh, Allâhu ekber”', '“Sübhânallâhi ve bi-hamdihî, Sübhânallâhi’l-azîm”', '“Bismillâh, inşallah”', '“Mâşâallah, bârekallah”'], answer: 1, explain: 'Buhârî’nin son hadisidir (Tevhid).' },
      { q: 'Ahzâb 41-42’de ne emredilir?', options: ['Allah’ı çokça anmak ve sabah akşam tesbih etmek', 'Yılda bir kez zikretmek', 'Sadece camide zikretmek', 'Zikri gizlemek'], answer: 0, explain: '33:41-42.' },
      { q: 'Âl-i İmrân 191’e göre akıl sahipleri Allah’ı ne zaman anar?', options: ['Sadece namazda', 'Ayakta, otururken ve yan yatarken', 'Sadece Ramazan’da', 'Sadece sıkıntıda'], answer: 1, explain: '3:191.' },
      { q: 'Tâhâ 114’teki dua nedir?', options: ['“Rabbim, ilmimi artır.”', '“Rabbim, malımı artır.”', '“Rabbim, beni affet.”', '“Rabbim, bana sabır ver.”'], answer: 0, explain: '20:114.' },
      { q: 'Furkân 77’ye göre insanın Allah katındaki değeri neyle ilişkilendirilir?', options: ['Servetiyle', 'Duasıyla', 'Soyuyla', 'Gücüyle'], answer: 1, explain: '“Duanız olmasaydı Rabbim size ne diye değer versin?” (25:77)' },
    ],
  },

  /* ------------------------------------------------------------------ 11 */
  {
    id: 'ilim',
    no: 11,
    title: 'İlim ve Tefekkür',
    subtitle: 'İlk emir: Oku!',
    intro:
      'Kur’an’ın ilk inen kelimesi “Oku!” emridir. İslâm’da ilim, Allah’ı tanımanın, doğru ibadet etmenin ve dünyayı imar etmenin yoludur. Kur’an sık sık düşünmeye, akletmeye ve evrene ibretle bakmaya çağırır.',
    sections: [
      {
        title: 'Bilenle bilmeyen bir olur mu?',
        paragraphs: [
          'Alak sûresinin ilk ayetleri okumayı, yaratanın adıyla ve kalemle öğretmeyi anar. Kur’an bilenlerle bilmeyenlerin bir olmadığını, Allah’ın iman edenleri ve kendilerine ilim verilenleri derecelerle yükselttiğini bildirir.',
          'Ama gerçek ilim insanı kibre değil, Allah’a karşı derin bir saygıya (haşyet) götürür.',
        ],
        ayetler: ['96:1-5', '39:9', '58:11', '35:28'],
        hadisler: [
          { text: 'Allah kimin hakkında hayır dilerse onu dinde derin anlayış sahibi kılar.', source: 'Buhârî, İlim; Müslim, Zekât' },
          { text: 'Kim ilim öğrenmek için bir yola girerse, Allah ona cennete giden bir yolu kolaylaştırır.', source: 'Müslim, Zikir' },
        ],
      },
      {
        title: 'Evrende tefekkür',
        paragraphs: [
          'Göklerin ve yerin yaratılışında, gece ile gündüzün birbiri ardınca gelişinde akıl sahipleri için işaretler vardır. Tefekkür; yağmuru, bir ağacı, kendi bedenimizi “Bunu kim, niçin yarattı?” sorusuyla düşünmektir.',
        ],
        ayetler: ['3:190-191'],
      },
      {
        title: 'Doğru bilginin ahlâkı',
        paragraphs: [
          'Kur’an, hakkında bilgimiz olmayan şeyin peşine düşmeyi yasaklar ve kulak, göz ve gönülden sorumlu olduğumuzu hatırlatır. Bilmediğimiz konularda ehline sormak hem bir emirdir hem de tevazudur.',
          'Kur’an’ı öğrenmek ve öğretmek, ilimlerin en hayırlısıdır.',
        ],
        ayetler: ['17:36', '16:43', '20:114'],
        hadisler: [{ text: 'Sizin en hayırlınız Kur’an’ı öğrenen ve öğretendir.', source: 'Buhârî, Fezâilü’l-Kur’ân' }],
      },
    ],
    amel: [
      'Her gün en az bir sayfa Kur’an meali oku ve okuduğun yerden bir cümleyi not al.',
      'Dinî bir konuda tereddüt ettiğin bir soruyu yaz ve güvendiğin bir hocaya sor.',
      'Bir akşam dışarı çıkıp gökyüzüne bak ve Âl-i İmrân 190-191’i düşün.',
      'Bildiğin bir duayı ya da sûreyi bir başkasına (çocuğuna, eşine, arkadaşına) öğret.',
    ],
    questions: [
      { q: 'Kur’an’ın ilk inen ayetleri hangi emirle başlar?', options: ['“Namaz kıl!”', '“Oku!”', '“Sabret!”', '“Hicret et!”'], answer: 1, explain: 'Alak 96:1.' },
      { q: 'Zümer 9’da hangi soru sorulur?', options: ['“Zenginle fakir bir olur mu?”', '“Bilenlerle bilmeyenler bir olur mu?”', '“Güçlüyle zayıf bir olur mu?”', '“Yaşlıyla genç bir olur mu?”'], answer: 1, explain: '39:9.' },
      { q: 'Mücâdele 11’e göre Allah kimleri derecelerle yükseltir?', options: ['İman edenleri ve kendilerine ilim verilenleri', 'Sadece yöneticileri', 'Sadece zenginleri', 'Sadece yaşlıları'], answer: 0, explain: '58:11.' },
      { q: 'Fâtır 28’e göre Allah’a karşı derin saygı (haşyet) duyanlar kimlerdir?', options: ['Âlimler', 'Tüccarlar', 'Askerler', 'Şairler'], answer: 0, explain: '35:28.' },
      { q: 'Hadise göre Allah hayır dilediği kimseyi ne kılar?', options: ['Zengin', 'Meşhur', 'Dinde derin anlayış sahibi', 'Uzun ömürlü'], answer: 2, explain: 'Buhârî ve Müslim.' },
      { q: 'Müslim’deki hadise göre ilim yoluna giren kişiye ne kolaylaştırılır?', options: ['Ticaret', 'Cennete giden bir yol', 'Yolculuk', 'Evlilik'], answer: 1, explain: 'Müslim, Zikir.' },
      { q: 'İsrâ 36’da ne yasaklanır?', options: ['Hakkında bilgin olmayan şeyin ardına düşmek', 'Kitap okumak', 'Soru sormak', 'Yolculuk etmek'], answer: 0, explain: 'Kulak, göz ve gönül bundan sorumludur (17:36).' },
      { q: 'Nahl 43’e göre bilmediğimiz konuda ne yapmalıyız?', options: ['Tahmin etmeliyiz', 'Bilenlere (ehline) sormalıyız', 'Hiç ilgilenmemeliyiz', 'Kendi fikrimizi söylemeliyiz'], answer: 1, explain: '16:43.' },
      { q: 'Buhârî’deki hadise göre en hayırlınız kimdir?', options: ['En çok namaz kılan', 'Kur’an’ı öğrenen ve öğreten', 'En çok konuşan', 'En zengin olan'], answer: 1, explain: 'Buhârî, Fezâilü’l-Kur’ân.' },
      { q: 'Âl-i İmrân 190’a göre akıl sahipleri için işaretler nerededir?', options: ['Sadece kitaplarda', 'Göklerin ve yerin yaratılışında, gece ile gündüzün değişmesinde', 'Sadece rüyalarda', 'Sadece mucizelerde'], answer: 1, explain: '3:190.' },
    ],
  },

  /* ------------------------------------------------------------------ 12 */
  {
    id: 'sadaka',
    no: 12,
    title: 'Zekât, Sadaka ve Cömertlik',
    subtitle: 'Verdikçe çoğalan',
    intro:
      'Mal, Allah’ın insana verdiği bir emanettir. Zekât, bu emanetin belirli bir kısmını hak sahiplerine ulaştırmak; sadaka ise gönülden gelen her türlü iyiliktir. Kur’an verenin malının eksilmediğini, aksine bereketlendiğini anlatır.',
    sections: [
      {
        title: 'Zekât: malın hakkı',
        paragraphs: [
          'Zekât, şartlarını taşıyan Müslümana farzdır ve namazla birlikte anılır. Kur’an zekâtın verileceği yerleri tek tek sayar: fakirler, yoksullar, zekât görevlileri, kalbi İslâm’a ısındırılacak olanlar, köleler, borçlular, Allah yolundakiler ve yolda kalmışlar.',
          'Zekâtın miktarı ve hesabı fıkıh kitaplarında ayrıntılıdır; kendi durumun için bir hocaya ya da Diyanet’e danışmak en sağlıklısıdır.',
        ],
        ayetler: ['9:60', '2:43'],
      },
      {
        title: 'Sevdiğinden vermek',
        paragraphs: [
          'Gerçek iyiliğe, sevdiğimiz şeylerden harcamadıkça erişemeyiz. Kur’an, kendileri ihtiyaç içindeyken bile başkalarını kendilerine tercih edenleri (îsâr) över; yoksula, yetime ve esire, sevdikleri yemeği yalnızca Allah rızası için yedirenleri anar.',
        ],
        ayetler: ['3:92', '59:9', '76:8-9'],
        hadisler: [
          { text: 'Sadaka malı eksiltmez.', source: 'Müslim, Birr' },
          { text: 'Üstteki el alttaki elden hayırlıdır. (Üstteki el veren, alttaki el alan eldir.)', source: 'Buhârî, Zekât; Müslim, Zekât' },
        ],
      },
      {
        title: 'Sadakanın âdabı',
        paragraphs: [
          'Verilen iyiliği başa kakmak ve gönül kırmak, sadakayı boşa çıkarır. Gizli vermek, gösterişten uzak olduğu için daha hayırlıdır. Sadaka sadece para değildir: bir tebessüm, güzel bir söz, yol göstermek de sadakadır.',
        ],
        ayetler: ['2:262', '2:264', '2:271'],
        hadisler: [
          { text: 'Her iyilik bir sadakadır.', source: 'Buhârî, Edeb; Müslim, Zekât' },
          { text: 'Yarım hurma ile de olsa kendinizi ateşten koruyun.', source: 'Buhârî, Zekât; Müslim, Zekât' },
        ],
      },
      {
        title: 'Cimrilik ve dini yalanlamak',
        paragraphs: [
          'Mâûn sûresi, yetimi itip kakan, yoksulu doyurmaya teşvik etmeyen ve en küçük yardımı bile esirgeyenleri dini yalanlayanlar olarak tanıtır. İbadet ile cömertlik birbirinden ayrılmaz.',
        ],
        ayetler: ['107:1-7'],
      },
    ],
    amel: [
      'Zekâta tabi malın varsa bu ay hesabını yap (gerekirse bir hocaya danış).',
      'Bu hafta kimsenin bilmeyeceği şekilde gizli bir sadaka ver.',
      'Sevdiğin bir eşyayı ya da yemeği ihtiyacı olan biriyle paylaş.',
      'Para dışında bir sadaka yap: bir tebessüm, bir yardım, güzel bir söz.',
    ],
    questions: [
      { q: 'Tevbe 60’ta ne sayılır?', options: ['Namaz vakitleri', 'Zekâtın verileceği yerler', 'Haccın şartları', 'Orucu bozan şeyler'], answer: 1, explain: '9:60 zekâtın sekiz harcama yerini sayar.' },
      { q: 'Âl-i İmrân 92’ye göre iyiliğe nasıl erişilir?', options: ['Sevdiğimiz şeylerden harcayarak', 'Sadece fazlalıkları vererek', 'Hiç vermeyerek', 'Sadece bayramda vererek'], answer: 0, explain: '3:92.' },
      { q: 'Haşr 9’da övülen davranış (îsâr) nedir?', options: ['Başkalarını, ihtiyaç içindeyken bile kendine tercih etmek', 'Mal biriktirmek', 'Her şeyi kendine saklamak', 'Borç vermemek'], answer: 0, explain: '59:9.' },
      { q: 'Müslim’deki hadise göre sadaka malı ne yapar?', options: ['Eksiltir', 'Eksiltmez', 'Yok eder', 'Hiçbir etkisi yoktur'], answer: 1, explain: '“Sadaka malı eksiltmez.” (Müslim)' },
      { q: 'Hadiste “üstteki el” neyi ifade eder?', options: ['Alan eli', 'Veren eli', 'Dua eden eli', 'Selam veren eli'], answer: 1, explain: 'Veren el, alan elden hayırlıdır (Buhârî, Müslim).' },
      { q: 'Bakara 264’e göre sadakayı ne boşa çıkarır?', options: ['Gizli vermek', 'Başa kakmak ve eziyet etmek', 'Az vermek', 'Akrabaya vermek'], answer: 1, explain: '2:264.' },
      { q: 'Bakara 271’e göre hangisi daha hayırlıdır?', options: ['Sadakayı gizlice fakirlere vermek', 'Sadakayı herkese duyurmak', 'Hiç vermemek', 'Sadece zenginlere vermek'], answer: 0, explain: '2:271.' },
      { q: '“Her iyilik bir sadakadır” hadisine göre hangisi de sadaka sayılır?', options: ['Sadece para', 'Güzel bir söz, bir yardım, tebessüm', 'Sadece yiyecek', 'Sadece büyük bağışlar'], answer: 1, explain: 'Buhârî ve Müslim.' },
      { q: '“Yarım hurma ile de olsa…” hadisinin mesajı nedir?', options: ['Küçük iyiliği bile küçümsememek', 'Hurma yemenin faziletini', 'Sadece hurma vermek gerektiğini', 'Az vermenin boşuna olduğunu'], answer: 0, explain: 'Buhârî ve Müslim.' },
      { q: 'Mâûn sûresinde dini yalanlayan kimsenin özelliklerinden biri nedir?', options: ['Yetimi itip kakması', 'Çok kitap okuması', 'Yolculuk etmesi', 'Erken kalkması'], answer: 0, explain: '107:2.' },
    ],
  },

  /* ------------------------------------------------------------------ 13 */
  {
    id: 'temizlik',
    no: 13,
    title: 'Temizlik, Sağlık ve Ölçülülük',
    subtitle: 'Beden de bir emanettir',
    intro:
      'İslâm’da temizlik ibadetin ön şartıdır; beden, elbise ve mekân temiz olmalıdır. Sağlığımız ve vaktimiz bize verilmiş emanetlerdir. Kur’an yemede, içmede ve harcamada israftan sakındırır ve orta yolu öğretir.',
    sections: [
      {
        title: 'Temizlik imanın yarısıdır',
        paragraphs: [
          'Abdest ve gusül, Kur’an’da açıkça emredilmiştir. Allah tövbe edenleri ve temizlenenleri sever. Peygamberimiz ağız ve diş temizliğine (misvak) özel önem verirdi.',
        ],
        ayetler: ['5:6', '2:222', '74:4'],
        hadisler: [
          { text: 'Temizlik imanın yarısıdır.', source: 'Müslim, Tahâret' },
          { text: 'Ümmetime zorluk vermeyecek olsaydım, onlara her namazda misvak kullanmalarını emrederdim.', source: 'Buhârî, Cuma; Müslim, Tahâret' },
        ],
      },
      {
        title: 'Yiyin, için; israf etmeyin',
        paragraphs: [
          'Kur’an güzel ve helal olanı yemeyi serbest bırakır ama israfı yasaklar. Rahmân’ın kulları harcarken ne savurganlık ne de cimrilik eder; ikisinin ortasında bir yol tutar. Malı saçıp savuranlar Kur’an’da “şeytanın kardeşleri” olarak anılır.',
        ],
        ayetler: ['7:31', '25:67', '17:26-27'],
      },
      {
        title: 'Sağlık ve boş vakit',
        paragraphs: [
          'Kendini tehlikeye atmak yasaklanmıştır. İçki ve kumar gibi zararlı şeyler şeytan işi pislik olarak nitelenir. Sağlık ve boş vakit, değeri çoğu zaman kaybedilince anlaşılan iki büyük nimettir.',
        ],
        ayetler: ['2:195', '5:90'],
        hadisler: [
          { text: 'İki nimet vardır ki insanların çoğu bu ikisinde aldanmıştır: sağlık ve boş vakit.', source: 'Buhârî, Rikak' },
        ],
      },
    ],
    amel: [
      'Bu hafta abdesti sünnetlerine dikkat ederek, acele etmeden al.',
      'Bir hafta boyunca tabağına yalnızca yiyebileceğin kadar yemek al; hiç yemek atma.',
      'Gereksiz bir harcamanı belirle ve bu ay o harcamayı yapma.',
      'Günde en az 20 dakikanı sağlığın için (yürüyüş, uyku düzeni) ayır.',
    ],
    questions: [
      { q: 'Müslim’deki hadise göre temizlik imanın nesidir?', options: ['Tamamı', 'Yarısı', 'Dörtte biri', 'Süsü'], answer: 1, explain: 'Müslim, Tahâret.' },
      { q: 'Abdest ayeti hangi sûrededir?', options: ['Mâide', 'Nûr', 'Yâsîn', 'Mülk'], answer: 0, explain: 'Mâide 5:6.' },
      { q: 'Müddessir 4’te ne emredilir?', options: ['Elbiseni temizle', 'Evini büyüt', 'Malını çoğalt', 'Yolculuğa çık'], answer: 0, explain: '74:4.' },
      { q: 'A’râf 31’e göre yeme içmede ölçü nedir?', options: ['Yiyin, için ama israf etmeyin', 'Hiç yemeyin', 'Dilediğiniz kadar israf edin', 'Sadece bir öğün yiyin'], answer: 0, explain: '7:31.' },
      { q: 'Furkân 67’ye göre Rahmân’ın kulları harcarken nasıl davranır?', options: ['Savurganlık ederler', 'Cimrilik ederler', 'İkisinin ortasında bir yol tutarlar', 'Hiç harcamazlar'], answer: 2, explain: '25:67.' },
      { q: 'İsrâ 27’de malı saçıp savuranlar ne olarak anılır?', options: ['Cömertler', 'Şeytanın kardeşleri', 'Salihler', 'Âlimler'], answer: 1, explain: '17:27.' },
      { q: 'Hadise göre insanların çoğunun aldandığı iki nimet nedir?', options: ['Mal ve evlat', 'Sağlık ve boş vakit', 'Güç ve şöhret', 'Ev ve araba'], answer: 1, explain: 'Buhârî, Rikak.' },
      { q: 'Bakara 195’te ne yasaklanır?', options: ['Kendini kendi elinle tehlikeye atmak', 'Spor yapmak', 'Yolculuk etmek', 'Ticaret yapmak'], answer: 0, explain: '2:195.' },
      { q: 'Mâide 90’da içki ve kumar nasıl nitelenir?', options: ['Faydalı', 'Şeytan işi birer pislik', 'Serbest', 'Mekruh'], answer: 1, explain: '5:90.' },
      { q: 'Peygamberimiz ümmetine zorluk olmasaydı her namazda neyi emredecekti?', options: ['Oruç tutmayı', 'Misvak kullanmayı', 'Sadaka vermeyi', 'Gusül almayı'], answer: 1, explain: 'Buhârî ve Müslim.' },
    ],
  },

  /* ------------------------------------------------------------------ 14 */
  {
    id: 'ahiret',
    no: 14,
    title: 'Ölüm, Âhiret ve Hesap',
    subtitle: 'Yolculuğun asıl durağı',
    intro:
      'Ölüm bir son değil, bir geçiştir. Âhirete iman, insana her davranışının bir karşılığı olduğunu hatırlatır ve dünyayı doğru konumlandırmasını sağlar: dünya bir yol, âhiret ise varılacak yurttur.',
    sections: [
      {
        title: 'Her nefis ölümü tadacaktır',
        paragraphs: [
          'Kur’an ölümü ve hayatı, hangimizin daha güzel amel yapacağını sınamak için yarattığını bildirir. Ölümü hatırlamak karamsarlık değil, hayatı anlamlı yaşamanın anahtarıdır.',
        ],
        ayetler: ['3:185', '67:2'],
        hadisler: [{ text: 'Dünyada bir garip ya da bir yolcu gibi ol.', source: 'Buhârî, Rikak' }],
      },
      {
        title: 'Hiçbir şey kaybolmaz',
        paragraphs: [
          'Allah insana şah damarından daha yakındır ve iki melek her sözümüzü yazar. Hesap gününde amel defterleri ortaya konur; küçük büyük hiçbir şeyin bırakılmadığı görülür. Zerre kadar iyilik de kötülük de karşılığını bulur.',
          'O gün dil susar; eller konuşur, ayaklar şahitlik eder. Adalet terazileri kurulur ve kimseye zerre kadar haksızlık edilmez.',
        ],
        ayetler: ['50:16-18', '18:49', '99:7-8', '36:65', '21:47'],
      },
      {
        title: 'Dünyayı doğru tartmak',
        paragraphs: [
          'Dünya hayatı oyun, eğlence, süs ve övünmeden ibarettir; geçicidir. Bu, dünyayı terk etmek değil; onu âhirete hazırlık için kullanmaktır. İnsanın yanında kalıcı olan tek şey amelidir.',
        ],
        ayetler: ['57:20', '2:281'],
        hadisler: [
          {
            text: 'Ölüyü (kabre) üç şey takip eder: ailesi, malı ve ameli. İkisi geri döner, biri kalır. Ailesi ve malı döner, ameli kendisiyle kalır.',
            source: 'Buhârî, Rikak; Müslim, Zühd',
          },
          { text: 'Kişi sevdiği ile beraberdir.', source: 'Buhârî, Edeb; Müslim, Birr' },
        ],
      },
    ],
    amel: [
      'Bir akşam kendine sor: “Bugün ölseydim defterimde ne olurdu?” Bir şeyi düzeltmek için karar al.',
      'Bir kabristan ziyareti yap ya da vefat etmiş yakınların için dua et.',
      'Sana ait olmayan bir borç, emanet ya da hak varsa bu hafta öde ya da kayda geçir (vasiyet).',
      'Her gün kalıcı bir amel (sadaka, ilim, iyi bir alışkanlık) için küçük bir adım at.',
    ],
    questions: [
      { q: 'Âl-i İmrân 185’e göre her nefis neyi tadacaktır?', options: ['Ölümü', 'Zenginliği', 'Şöhreti', 'Yolculuğu'], answer: 0, explain: '3:185.' },
      { q: 'Mülk 2’ye göre ölüm ve hayat niçin yaratılmıştır?', options: ['Hanginizin daha güzel amel yapacağını sınamak için', 'Sadece dinlenmek için', 'Mal biriktirmek için', 'Rastgele'], answer: 0, explain: '67:2.' },
      { q: 'Zilzâl 7-8’e göre zerre kadar iyilik ve kötülük ne olur?', options: ['Karşılığı görülür', 'Unutulur', 'Sadece büyükler hesaba katılır', 'Silinir'], answer: 0, explain: '99:7-8.' },
      { q: 'Kâf 16’ya göre Allah insana neyden daha yakındır?', options: ['Annesinden', 'Şah damarından', 'Gölgesinden', 'Evinden'], answer: 1, explain: '50:16.' },
      { q: 'Kehf 49’a göre amel defteri hakkında suçlular ne der?', options: ['“Bu kitap küçük büyük hiçbir şey bırakmamış!”', '“Defter boş!”', '“Bu bizim değil!”', '“Hepsi iyi!”'], answer: 0, explain: '18:49.' },
      { q: 'Yâsîn 65’e göre hesap gününde kimler konuşur?', options: ['Sadece dil', 'Eller ve ayaklar', 'Sadece melekler', 'Hiç kimse'], answer: 1, explain: '36:65.' },
      { q: 'Hadise göre Müslüman dünyada nasıl olmalıdır?', options: ['Ebedî kalacakmış gibi', 'Bir garip ya da yolcu gibi', 'Hiç çalışmadan', 'Sadece eğlenerek'], answer: 1, explain: 'Buhârî, Rikak.' },
      { q: 'Hadise göre ölüyü kabre kadar takip eden üç şeyden hangisi onunla kalır?', options: ['Ailesi', 'Malı', 'Ameli', 'Hiçbiri'], answer: 2, explain: 'Buhârî ve Müslim.' },
      { q: 'Hadîd 20’de dünya hayatı nasıl tanımlanır?', options: ['Oyun, eğlence, süs ve övünme', 'Ebedî yurt', 'Tek gerçek hayat', 'Anlamsız bir şey'], answer: 0, explain: '57:20.' },
      { q: '“Kişi sevdiği ile beraberdir” hadisinin bize öğrettiği nedir?', options: ['Kimi ve neyi sevdiğimize dikkat etmek', 'Sadece aileyi sevmek', 'Kimseyi sevmemek', 'Sadece zenginleri sevmek'], answer: 0, explain: 'Buhârî ve Müslim.' },
    ],
  },

  /* ------------------------------------------------------------------ 15 */
  {
    id: 'peygamberler',
    no: 15,
    title: 'Peygamberlerden Dersler',
    subtitle: 'Kıssalardaki ibret',
    intro:
      'Kur’an, peygamberlerin hayatlarını yalnızca tarih olsun diye değil, ibret alalım diye anlatır. Her peygamberin hayatında bugünümüze ışık tutan bir ders vardır: Yûsuf’un sabrı ve affı, İbrâhîm’in teslimiyeti, Yûnus’un tövbesi, Eyyûb’un sabrı, Mûsâ’nın duası.',
    sections: [
      {
        title: 'Yûsuf: sabır, iffet ve af',
        paragraphs: [
          'Kardeşlerinin ihanetine, kuyuya atılmaya, iftiraya ve zindana rağmen Yûsuf (a.s.) takvayı ve sabrı bırakmadı. Gücü eline geçtiğinde ise kardeşlerine “Bugün size kınama yok” diyerek affetti.',
        ],
        ayetler: ['12:111', '12:90', '12:92'],
      },
      {
        title: 'İbrâhîm: teslimiyet',
        paragraphs: [
          'Rabbi ona “Teslim ol” dediğinde İbrâhîm (a.s.) “Âlemlerin Rabbine teslim oldum” dedi. Oğlunu kurban etme imtihanında baba ve oğul birlikte teslimiyet gösterdi. Kur’an onu bizim için güzel bir örnek olarak anar.',
        ],
        ayetler: ['2:131', '37:102', '60:4'],
      },
      {
        title: 'Yûnus ve Eyyûb: darlıkta Allah’a sığınmak',
        paragraphs: [
          'Balığın karnındaki karanlıklarda Yûnus (a.s.) “Senden başka ilah yoktur, seni tenzih ederim, ben zalimlerden oldum” diye yalvardı ve kurtuldu. Ağır hastalıkla sınanan Eyyûb (a.s.) ise şikâyeti insanlara değil, yalnızca Allah’a yaptı.',
        ],
        ayetler: ['21:87-88', '21:83-84'],
      },
      {
        title: 'Mûsâ: zor görev öncesi dua',
        paragraphs: [
          'Firavun’a gitmekle görevlendirilen Mûsâ (a.s.) önce Rabbinden göğsünü genişletmesini, işini kolaylaştırmasını ve dilindeki düğümü çözmesini istedi. Yalnız ve muhtaç kaldığında ise “Rabbim, bana indireceğin her hayra muhtacım” dedi.',
          'Peygamberlerin hepsi sıradan işler yapan, çalışan, tevazu sahibi insanlardı; Kur’an bize onların yoluna uymamızı söyler.',
        ],
        ayetler: ['20:25-28', '28:24', '6:90'],
        hadisler: [{ text: 'Allah’ın gönderdiği her peygamber mutlaka koyun gütmüştür.', source: 'Buhârî, İcâre' }],
      },
    ],
    amel: [
      'Yûnus’un duasını (Enbiyâ 87) ezberle ve sıkıntılı anlarında oku.',
      'Önemli bir işe başlamadan önce Mûsâ’nın duasını (“Rabbişrah lî sadrî…”) oku.',
      'Sana haksızlık etmiş birini Yûsuf’un “Bugün size kınama yok” sözünü hatırlayarak affet.',
      'Bu hafta Yûsuf sûresinin mealini baştan sona oku.',
    ],
    questions: [
      { q: 'Yûsuf 111’e göre peygamber kıssaları niçin anlatılır?', options: ['Eğlence için', 'Akıl sahiplerine ibret olsun diye', 'Sadece tarih bilgisi için', 'Şiir için'], answer: 1, explain: '12:111.' },
      { q: 'Yûsuf (a.s.) gücü eline geçince kardeşlerine ne dedi?', options: ['“Sizi cezalandıracağım.”', '“Bugün size kınama yok.”', '“Sizi tanımıyorum.”', '“Gidin buradan.”'], answer: 1, explain: '12:92.' },
      { q: 'Yûsuf 90’a göre kim Allah’ın güzel karşılığını kaybetmez?', options: ['Takva ve sabır gösteren', 'Çok zengin olan', 'Güçlü olan', 'Şanslı olan'], answer: 0, explain: '12:90.' },
      { q: 'Rabbi “Teslim ol” deyince İbrâhîm (a.s.) ne dedi?', options: ['“Biraz düşüneyim.”', '“Âlemlerin Rabbine teslim oldum.”', '“Neden?”', '“Sonra.”'], answer: 1, explain: '2:131.' },
      { q: 'Yûnus (a.s.) balığın karnında hangi duayı etti?', options: ['“Senden başka ilah yoktur, seni tenzih ederim, ben zalimlerden oldum.”', '“Rabbim, bana mal ver.”', '“Rabbim, beni kral yap.”', '“Rabbim, düşmanımı yok et.”'], answer: 0, explain: '21:87.' },
      { q: 'Eyyûb (a.s.) hastalığında şikâyetini kime yaptı?', options: ['İnsanlara', 'Sadece Allah’a', 'Kimseye', 'Ailesine'], answer: 1, explain: '21:83.' },
      { q: '“Rabbişrah lî sadrî” (Rabbim göğsümü genişlet) duası hangi peygambere aittir?', options: ['Mûsâ', 'Nûh', 'Îsâ', 'Süleyman'], answer: 0, explain: '20:25.' },
      { q: 'Kasas 24’te Mûsâ (a.s.) ne dedi?', options: ['“Rabbim, bana indireceğin her hayra muhtacım.”', '“Rabbim, ben güçlüyüm.”', '“Rabbim, beni geri gönder.”', '“Rabbim, yoruldum.”'], answer: 0, explain: '28:24.' },
      { q: 'Buhârî’deki hadise göre bütün peygamberler hangi işi yapmıştır?', options: ['Ticaret', 'Koyun gütmek', 'Demircilik', 'Çiftçilik'], answer: 1, explain: 'Buhârî, İcâre.' },
      { q: 'En’âm 90’da peygamberler için ne buyrulur?', options: ['Onların yoluna uy', 'Onları unut', 'Sadece birine uy', 'Onlar sadece geçmiştir'], answer: 0, explain: '6:90.' },
    ],
  },

  /* ------------------------------------------------------------------ 16 */
  {
    id: 'haya',
    no: 16,
    title: 'Hayâ, İffet ve Mahremiyet',
    subtitle: 'Gözün, gönlün ve evin korunması',
    intro:
      'Hayâ, insanı çirkin olandan alıkoyan bir iç frendir. Kur’an iffeti korumayı, harama bakmamayı ve başkalarının mahremiyetine saygıyı hem erkeklere hem kadınlara ayrı ayrı emreder.',
    sections: [
      {
        title: 'Hayâ hayır getirir',
        paragraphs: [
          'Hayâ yalnızca utangaçlık değildir; Allah’ın bizi gördüğünü bilerek davranmaktır. İnsanın hem Allah’a hem insanlara hem de kendine karşı hayâsı vardır.',
        ],
        ayetler: ['7:26'],
        hadisler: [
          { text: 'Hayâ ancak hayır getirir.', source: 'Buhârî, Edeb; Müslim, İman' },
          { text: 'İnsanların önceki peygamberlerin sözlerinden bildiği şeylerden biri de şudur: Utanmıyorsan dilediğini yap!', source: 'Buhârî, Edeb' },
        ],
      },
      {
        title: 'Gözü ve iffeti korumak',
        paragraphs: [
          'Kur’an mü’min erkeklere ve mü’min kadınlara gözlerini haramdan sakınmalarını ve iffetlerini korumalarını emreder. Zinaya yaklaşmamak, ona götüren yollardan da uzak durmayı içerir. Bugün bu emir ekranlara, sosyal medyaya ve internete de uzanır.',
        ],
        ayetler: ['24:30-31', '17:32', '23:5', '33:35'],
      },
      {
        title: 'Mahremiyete saygı',
        paragraphs: [
          'Başkalarının evine izin almadan ve selam vermeden girmek yasaklanmıştır. İnsanların gizli hallerini araştırmak (tecessüs) da Kur’an’ın açıkça yasakladığı davranışlardandır. Başkalarının mesajlarını, telefonlarını ve sırlarını kurcalamamak bu ahlâkın bugünkü karşılığıdır.',
        ],
        ayetler: ['24:27', '49:12'],
      },
    ],
    amel: [
      'Telefonunda ve sosyal medyada seni harama yönelten hesapları ya da uygulamaları kaldır.',
      'Bir eve ya da odaya girerken izin isteyip selam verme alışkanlığını evde de uygula.',
      'Başkasının telefonuna, mesajına ya da sırrına izinsiz bakmamaya özen göster.',
      'Ailenle hayânın anlamını ve günlük hayattaki karşılığını konuş.',
    ],
    questions: [
      { q: 'Hadise göre hayâ ne getirir?', options: ['Sadece hayır', 'Zarar', 'Utanç', 'Fakirlik'], answer: 0, explain: '“Hayâ ancak hayır getirir.” (Buhârî, Müslim)' },
      { q: '“Utanmıyorsan dilediğini yap!” sözü neyi anlatır?', options: ['Her şeyin serbest olduğunu', 'Hayâsı olmayanın her kötülüğü yapabileceğini (bir uyarı)', 'Utanmanın kötü olduğunu', 'Hiçbir şey yapmamak gerektiğini'], answer: 1, explain: 'Bu bir izin değil, ağır bir uyarıdır (Buhârî, Edeb).' },
      { q: 'Nûr 30-31’de gözleri haramdan sakınma emri kimlere verilmiştir?', options: ['Sadece erkeklere', 'Sadece kadınlara', 'Mü’min erkeklere ve mü’min kadınlara ayrı ayrı', 'Sadece gençlere'], answer: 2, explain: '24:30 erkeklere, 24:31 kadınlara hitap eder.' },
      { q: 'İsrâ 32’de zina hakkında ne buyrulur?', options: ['Zinaya yaklaşmayın', 'Sadece zina etmeyin, yaklaşmak serbest', 'Konu hakkında bir şey yok', 'Sadece evlilere yasaktır'], answer: 0, explain: '“Zinaya yaklaşmayın; çünkü o bir hayasızlıktır ve çok kötü bir yoldur.” (17:32)' },
      { q: 'A’râf 26’da en hayırlı elbise hangisi olarak anılır?', options: ['İpek elbise', 'Takva elbisesi', 'Yeni elbise', 'Pahalı elbise'], answer: 1, explain: '7:26.' },
      { q: 'Mü’minûn 5’e göre kurtuluşa eren mü’minlerin bir özelliği nedir?', options: ['İffetlerini korumaları', 'Çok gezmeleri', 'Zengin olmaları', 'Az uyumaları'], answer: 0, explain: '23:5.' },
      { q: 'Nûr 27’ye göre başkasının evine girmenin âdabı nedir?', options: ['İzin alıp selam vermek', 'Habersiz girmek', 'Kapıyı zorlamak', 'Sadece gündüz girmek'], answer: 0, explain: '24:27.' },
      { q: 'Hucurât 12’de yasaklanan “tecessüs” ne demektir?', options: ['İnsanların gizli hallerini araştırmak', 'Ticaret yapmak', 'Soru sormak', 'Yardım etmek'], answer: 0, explain: '49:12.' },
      { q: 'Ahzâb 35’te sayılan övülmüş vasıflardan biri hangisidir?', options: ['İffetlerini koruyan erkekler ve kadınlar', 'Çok mal biriktirenler', 'Gösteriş yapanlar', 'Çok konuşanlar'], answer: 0, explain: '33:35.' },
      { q: 'Günümüzde gözü haramdan sakınmanın bir uygulaması hangisidir?', options: ['Ekranda ve sosyal medyada harama bakmamak', 'Gözlük takmak', 'Hiç dışarı çıkmamak', 'Kitap okumamak'], answer: 0, explain: 'Nûr 30-31’in emri bugün dijital ortamı da kapsar.' },
    ],
  },

  /* ------------------------------------------------------------------ 17 */
  {
    id: 'cevre',
    no: 17,
    title: 'Canlılar ve Yeryüzü',
    subtitle: 'Emanet edilen dünya',
    intro:
      'İnsan yeryüzünün sahibi değil, emanetçisidir. Kur’an hayvanları “sizin gibi topluluklar” olarak anar, yeryüzünde bozgunculuğu yasaklar ve evrendeki dengeyi (mîzân) korumayı emreder.',
    sections: [
      {
        title: 'Denge ve bozgunculuk',
        paragraphs: [
          'Allah göğü yükseltmiş ve dengeyi (mîzân) koymuştur; insana düşen bu dengeyi bozmamaktır. Düzeltilmiş olan yeryüzünde bozgunculuk yapmak yasaklanmıştır. Karada ve denizde görülen bozulmanın insanların kendi elleriyle yaptıkları yüzünden olduğu bildirilir.',
        ],
        ayetler: ['55:7-9', '7:56', '30:41'],
      },
      {
        title: 'Hayvanlara merhamet',
        paragraphs: [
          'Kur’an, yeryüzündeki her canlının ve kanatlarıyla uçan her kuşun bizim gibi birer topluluk olduğunu bildirir. Peygamberimiz, hayvanlara gösterilen merhametin cennete, zulmün ise cehenneme sebep olabileceğini anlatmıştır.',
        ],
        ayetler: ['6:38'],
        hadisler: [
          {
            text: 'Bir adam susuzluktan nemli toprağı yalayan bir köpek gördü. Kuyuya inip mestini (ayakkabısını) suyla doldurdu, ağzıyla tutarak yukarı çıktı ve köpeği suladı. Allah ona bunun karşılığını verdi ve onu bağışladı. “Ey Allah’ın Resûlü, hayvanlar için de bize ecir var mı?” dediler. “Her canlı ciğer sahibine (yapılan iyilikte) ecir vardır” buyurdu.',
            source: 'Buhârî, Müsâkât; Müslim, Selâm',
          },
          {
            text: 'Bir kadın, hapsettiği bir kedi yüzünden azaba uğradı; onu ne besledi ne de yerdeki haşerelerden yemesi için salıverdi.',
            source: 'Buhârî, Bed’ü’l-halk; Müslim, Selâm',
          },
        ],
      },
      {
        title: 'Ağaç dikmek sadakadır',
        paragraphs: [
          'Bir fidan dikmek, bir kuşa su koymak, israf etmeden kullanmak da ibadettir. Dikilen ağaçtan yararlanan her canlı, dikene sadaka sevabı kazandırır.',
        ],
        ayetler: ['7:31'],
        hadisler: [
          {
            text: 'Bir Müslüman bir ağaç diker ya da ekin ekerse, ondan bir kuş, bir insan ya da bir hayvan yediğinde bu onun için mutlaka bir sadaka olur.',
            source: 'Buhârî, Hars; Müslim, Müsâkât',
          },
        ],
      },
    ],
    amel: [
      'Balkonuna ya da bahçene kuşlar ve kediler için bir kap su koy.',
      'Bu mevsim bir fidan dik ya da bir ağaçlandırma kampanyasına destek ol.',
      'Evde su, elektrik ve yiyecek israfını azaltmak için bir değişiklik yap.',
      'Çocuklarınla birlikte bir hayvana ya da bitkiye bakım sorumluluğu üstlenin.',
    ],
    questions: [
      { q: 'Rahmân 7-9’da Allah’ın koyduğu ve korunması istenen şey nedir?', options: ['Denge (mîzân)', 'Sınırlar', 'Saraylar', 'Yollar'], answer: 0, explain: '55:7-9.' },
      { q: 'A’râf 56’da ne yasaklanır?', options: ['Düzeltilmiş yeryüzünde bozgunculuk yapmak', 'Tarım yapmak', 'Yolculuk', 'Hayvan beslemek'], answer: 0, explain: '7:56.' },
      { q: 'Rûm 41’e göre karada ve denizde bozulma niçin ortaya çıkar?', options: ['İnsanların kendi elleriyle yaptıkları yüzünden', 'Hayvanlar yüzünden', 'Tamamen rastgele', 'Hiç bozulma yoktur'], answer: 0, explain: '30:41.' },
      { q: 'En’âm 38’de hayvanlar ve kuşlar nasıl tanımlanır?', options: ['Değersiz varlıklar', 'Bizim gibi topluluklar (ümmetler)', 'Sadece yiyecek', 'Zararlı varlıklar'], answer: 1, explain: '6:38.' },
      { q: 'Susuz köpeği sulayan adama ne oldu?', options: ['Bağışlandı', 'Cezalandırıldı', 'Unutuldu', 'Zengin oldu'], answer: 0, explain: 'Buhârî ve Müslim.' },
      { q: 'Hadise göre hangi canlıya yapılan iyilikte ecir vardır?', options: ['Sadece insanlara', 'Her canlıya', 'Sadece kuşlara', 'Sadece evcil hayvanlara'], answer: 1, explain: '“Her canlı ciğer sahibine iyilikte ecir vardır.” (Buhârî, Müslim)' },
      { q: 'Hapsettiği kedi yüzünden azaba uğrayan kadının hatası neydi?', options: ['Kediyi ne beslemesi ne de salıvermesi', 'Kediyi sevmesi', 'Kediye isim vermesi', 'Kediyi yıkaması'], answer: 0, explain: 'Buhârî ve Müslim.' },
      { q: 'Hadise göre dikilen ağaçtan bir kuş yerse dikene ne yazılır?', options: ['Sadaka sevabı', 'Hiçbir şey', 'Günah', 'Borç'], answer: 0, explain: 'Buhârî ve Müslim.' },
      { q: 'A’râf 31’deki “israf etmeyin” emri çevre ile nasıl ilişkilidir?', options: ['Kaynakları ölçülü kullanmayı öğretir', 'İlgisi yoktur', 'Sadece yemekle ilgilidir', 'Sadece parayla ilgilidir'], answer: 0, explain: 'Su, enerji ve yiyecek israfı da bu kapsamdadır.' },
      { q: 'İslâm’a göre insanın yeryüzündeki konumu nedir?', options: ['Mutlak sahip', 'Emanetçi (halife)', 'Misafir değil, efendi', 'Sorumsuz bir varlık'], answer: 1, explain: 'İnsan yeryüzünü emanet olarak kullanır ve hesabını verir.' },
    ],
  },
]
