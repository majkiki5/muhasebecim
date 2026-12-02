import type { Chapter } from './yasam'

/** 18–22. bölümler. Yapı yasam.ts ile aynıdır. */
export const EK_BOLUMLER_2: Chapter[] = [
  /* ------------------------------------------------------------------ 18 */
  {
    id: 'oruc',
    no: 18,
    title: 'Oruç ve Ramazan',
    subtitle: 'Nefsi terbiye eden ibadet',
    intro:
      'Oruç, İslâm’ın beş şartından biridir. Kur’an orucun amacını tek kelimeyle özetler: takva. Aç kalmak, insana sahip olduklarının kıymetini, nefsine hâkim olmayı ve muhtacın hâlini anlamayı öğretir.',
    sections: [
      {
        title: 'Orucun farz kılınması ve amacı',
        paragraphs: [
          'Oruç, bizden önceki ümmetlere de farz kılınmıştır. Amaç, “umulur ki sakınırsınız” ifadesiyle bildirilen takvadır. Ramazan, Kur’an’ın indirildiği aydır; bu yüzden Ramazan aynı zamanda Kur’an ayıdır.',
          'Hasta ve yolcu olanlar tutamadıkları günleri daha sonra kaza ederler. Allah kolaylık diler, zorluk dilemez.',
        ],
        ayetler: ['2:183-185'],
      },
      {
        title: 'Sadece aç kalmak değil',
        paragraphs: [
          'Oruç, yemekten ve içmekten olduğu kadar kötü sözden ve kötü davranıştan da uzak durmaktır. Peygamberimiz orucu bir kalkana benzetmiştir: Kişiyi hem günahtan hem de âhirette ateşten korur. Oruçlu birisi kendisine sataşana “Ben oruçluyum” demelidir.',
        ],
        hadisler: [
          {
            text: 'Kim yalan sözü ve yalanla iş yapmayı bırakmazsa, Allah’ın onun yemesini ve içmesini bırakmasına ihtiyacı yoktur.',
            source: 'Buhârî, Savm 8',
          },
          {
            text: 'Oruç bir kalkandır. Oruçlu kötü söz söylemesin, cahillik etmesin. Biri onunla kavga eder ya da ona söverse, “Ben oruçluyum” desin.',
            source: 'Buhârî, Savm 2, 9; Müslim, Sıyâm',
          },
        ],
      },
      {
        title: 'Ramazan’ın bereketi ve Kadir gecesi',
        paragraphs: [
          'Ramazan, bağışlanma mevsimidir. İnanarak ve sevabını yalnız Allah’tan umarak oruç tutanın geçmiş günahları bağışlanır. Bu ayın içinde bin aydan hayırlı olan Kadir gecesi vardır.',
          'Sahur yemek de bir sünnettir ve bereket vesilesidir. Unutarak yiyip içen orucunu bozmuş olmaz; orucunu tamamlar.',
        ],
        ayetler: ['97:1-5'],
        hadisler: [
          {
            text: 'Kim inanarak ve sevabını Allah’tan umarak Ramazan orucunu tutarsa geçmiş günahları bağışlanır.',
            source: 'Buhârî, İman 28, Savm 6; Müslim, Müsâfirîn',
          },
          { text: 'Sahur yiyiniz; çünkü sahurda bereket vardır.', source: 'Buhârî, Savm 20; Müslim, Sıyâm' },
          {
            text: 'Kim oruçlu iken unutarak yer ya da içerse orucunu tamamlasın; çünkü onu Allah yedirmiş ve içirmiştir.',
            source: 'Buhârî, Savm 26; Müslim, Sıyâm',
          },
        ],
      },
      {
        title: 'Reyyân kapısı',
        paragraphs: [
          'Cennette yalnızca oruç tutanların gireceği “Reyyân” (suya kanmış) adlı bir kapı vardır. Dünyada Allah için susuzluğa katlananlar, âhirette bu kapıdan ağırlanır.',
        ],
        hadisler: [
          {
            text: 'Cennette Reyyân denilen bir kapı vardır. Kıyamet günü oradan yalnız oruçlular girer; onlar girince kapı kapanır.',
            source: 'Buhârî, Savm 4; Müslim, Sıyâm',
          },
        ],
      },
    ],
    amel: [
      'Ramazan dışında da haftada bir gün (ör. pazartesi ya da perşembe) nafile oruç tutmayı dene.',
      'Oruçluyken dilini koru: bir gün boyunca hiç kimse hakkında olumsuz konuşmamaya çalış.',
      'Bir oruçluyu iftara davet et ya da bir ihtiyaç sahibine iftarlık gönder.',
      'Ramazan’da her gün en az bir sayfa meal oku; Kur’an ayıyla bağ kur.',
    ],
    questions: [
      { q: 'Bakara 183’e göre orucun amacı nedir?', options: ['Kilo vermek', 'Takvaya ulaşmak', 'Para biriktirmek', 'Uyumak'], answer: 1, explain: '“…umulur ki sakınırsınız (takvaya erersiniz).” (2:183)' },
      { q: 'Bakara 185’e göre Ramazan ayının özelliği nedir?', options: ['Kur’an’ın indirildiği aydır', 'Hac ayıdır', 'Savaş ayıdır', 'Yılbaşıdır'], answer: 0, explain: '2:185.' },
      { q: 'Hasta ya da yolcu olan, tutamadığı oruç günlerini ne yapar?', options: ['Hiç tutmaz', 'Başka günlerde kaza eder', 'Para öder ve biter', 'Ertesi yıl iki katını tutar'], answer: 1, explain: '2:184-185.' },
      { q: 'Kadir gecesi kaç aydan hayırlıdır?', options: ['On', 'Yüz', 'Bin', 'On bin'], answer: 2, explain: '97:3.' },
      { q: 'Peygamberimiz orucu neye benzetmiştir?', options: ['Kalkana', 'Kılıca', 'Ateşe', 'Ağaca'], answer: 0, explain: '“Oruç bir kalkandır.” (Buhârî, Müslim)' },
      { q: 'Oruçlu biri kendisine sataşana ne demelidir?', options: ['Sen de öylesin', '“Ben oruçluyum”', 'Hiçbir şey demez, karşılık verir', 'Oruç bozulur'], answer: 1, explain: 'Buhârî ve Müslim’deki hadis.' },
      { q: 'Yalan sözü bırakmayan oruçlu hakkında hadiste ne buyrulur?', options: ['Orucu kat kat sevaptır', 'Allah’ın onun aç kalmasına ihtiyacı yoktur', 'Orucu tamdır', 'Kefaret öder'], answer: 1, explain: 'Buhârî, Savm 8.' },
      { q: 'Unutarak yiyip içen oruçlu ne yapar?', options: ['Orucu bozulmuştur, kaza eder', 'Orucunu tamamlar', 'Kefaret orucu tutar', 'Sadaka verir, orucu biter'], answer: 1, explain: '“Onu Allah yedirmiş ve içirmiştir.” (Buhârî, Müslim)' },
      { q: 'Sahur hakkında hadiste ne buyrulur?', options: ['Sahurda bereket vardır', 'Sahur mekruhtur', 'Sahur sadece Ramazan’da yapılır', 'Sahur farzdır'], answer: 0, explain: 'Buhârî ve Müslim.' },
      { q: 'Cennette yalnız oruçluların gireceği kapının adı nedir?', options: ['Firdevs', 'Reyyân', 'Adn', 'Kevser'], answer: 1, explain: 'Buhârî ve Müslim.' },
    ],
  },

  /* ------------------------------------------------------------------ 19 */
  {
    id: 'hac',
    no: 19,
    title: 'Hac, Umre ve Kurban',
    subtitle: 'Hz. İbrâhim’in izinde teslimiyet',
    intro:
      'Hac, gücü yetene ömründe bir kez farzdır. Kurban ise Hz. İbrâhim’in teslimiyetinin hatırasıdır. Her ikisi de bize aynı şeyi öğretir: Allah’a yaklaşmak, sahip olduklarımızı O’nun yolunda feda edebilmektir.',
    sections: [
      {
        title: 'Haccın farz oluşu',
        paragraphs: [
          'İnsanlar için kurulan ilk ibadet evi Mekke’deki Kâbe’dir. Oraya gitmeye gücü yetenlerin haccetmesi, Allah’ın insanlar üzerindeki bir hakkıdır. Hz. İbrâhim’e de insanlar arasında haccı ilan etmesi emredilmiştir.',
        ],
        ayetler: ['3:96-97', '22:27'],
      },
      {
        title: 'Haccın ahlâkı',
        paragraphs: [
          'Hac yalnızca belirli yerlerde belirli ibadetleri yapmak değildir; aynı zamanda büyük bir ahlâk eğitimidir. Hac boyunca kötü söz, günah ve kavga yasaktır. En hayırlı azık takvadır.',
        ],
        ayetler: ['2:197'],
        hadisler: [
          {
            text: 'Kim Allah için hacceder de kötü söz söylemez ve günaha dalmazsa, annesinden doğduğu günkü gibi (günahlarından arınmış olarak) döner.',
            source: 'Buhârî, Hac 4; Müslim, Hac',
          },
          {
            text: 'Bir umre, diğer umreye kadar aradaki günahlara kefarettir. Mebrûr (kabul olmuş) haccın karşılığı ise ancak cennettir.',
            source: 'Buhârî, Umre 1; Müslim, Hac',
          },
        ],
      },
      {
        title: 'Kurban: İbrâhim ve İsmâil’in teslimiyeti',
        paragraphs: [
          'Hz. İbrâhim rüyasında oğlunu kurban ettiğini gördü ve bunu oğluna açtı. Oğlu “Babacığım, sana emredileni yap; inşallah beni sabredenlerden bulacaksın” dedi. İkisi de teslim olunca Allah, fidye olarak büyük bir kurbanlık gönderdi.',
          'Kurbanın eti ve kanı Allah’a ulaşmaz; Allah’a ulaşan, kurban kesenin takvasıdır. Kurban hem bir şükür hem de etini ihtiyaç sahipleriyle paylaşmaktır.',
        ],
        ayetler: ['37:102-107', '22:36-37', '108:1-2'],
        hadisler: [
          {
            text: 'Peygamberimiz alacalı, boynuzlu iki koç kurban etti. Onları kendi eliyle kesti; besmele çekti, tekbir getirdi.',
            source: 'Buhârî, Edâhî; Müslim, Edâhî',
          },
          {
            text: 'Kim bayram namazından önce keserse, kendisi için (et olarak) kesmiştir. Kim namazdan sonra keserse kurbanını tamamlamış ve Müslümanların sünnetine uymuş olur.',
            source: 'Buhârî, Edâhî; Müslim, Edâhî',
          },
        ],
      },
      {
        title: 'Zilhicce’nin ilk on günü',
        paragraphs: [
          'Haccın yapıldığı Zilhicce ayının ilk on günü, salih amellerin en değerli olduğu günlerdendir. Hacca gidemeyen de bu günleri ibadet, oruç, sadaka ve zikirle değerlendirebilir.',
        ],
        ayetler: ['89:1-2'],
        hadisler: [
          { text: 'Bu günlerde (Zilhicce’nin ilk on gününde) yapılan amelden daha üstün bir amel yoktur.', source: 'Buhârî, Iydeyn 11' },
        ],
      },
    ],
    amel: [
      'Hz. İbrâhim ve İsmâil kıssasını (Sâffât 100-111) ailenle birlikte meal olarak oku.',
      'Kurban bayramında kurban etinden bir payı tanımadığın bir ihtiyaç sahibine ulaştır.',
      'Zilhicce’nin ilk on gününde her gün fazladan bir iyilik planla.',
      'Hac ya da umreye gitmiş bir büyüğünle konuş; en çok neyin kendisini etkilediğini sor.',
    ],
    questions: [
      { q: 'Âl-i İmrân 96’ya göre insanlar için kurulan ilk ibadet evi neresidir?', options: ['Mescid-i Aksâ', 'Kâbe', 'Mescid-i Nebevî', 'Kubâ Mescidi'], answer: 1, explain: '3:96.' },
      { q: 'Hac kimlere farzdır?', options: ['Herkese her yıl', 'Gücü yetenlere ömürde bir kez', 'Sadece erkeklere', 'Sadece Mekkelilere'], answer: 1, explain: '3:97.' },
      { q: 'Bakara 197’ye göre en hayırlı azık nedir?', options: ['Para', 'Takva', 'Yiyecek', 'Elbise'], answer: 1, explain: '2:197.' },
      { q: 'Hac sırasında yasak olanlardan biri hangisidir?', options: ['Dua etmek', 'Kötü söz ve kavga', 'Tavaf etmek', 'Zemzem içmek'], answer: 1, explain: '2:197.' },
      { q: 'Kötü söz söylemeden ve günaha dalmadan hacceden nasıl döner?', options: ['Zengin olarak', 'Annesinden doğduğu günkü gibi', 'Unvan alarak', 'Hiçbir değişiklik olmadan'], answer: 1, explain: 'Buhârî ve Müslim.' },
      { q: 'Mebrûr haccın karşılığı nedir?', options: ['Cennet', 'Şöhret', 'Uzun ömür', 'Mal'], answer: 0, explain: 'Buhârî ve Müslim.' },
      { q: 'Hz. İsmâil babasına ne cevap verdi?', options: ['“Beni bırak”', '“Sana emredileni yap; beni sabredenlerden bulacaksın”', '“Başka bir yol bul”', '“Annemle konuş”'], answer: 1, explain: '37:102.' },
      { q: 'Hac 37’ye göre Allah’a ulaşan nedir?', options: ['Kurbanın eti', 'Kurbanın kanı', 'Kurban kesenin takvası', 'Kurbanın derisi'], answer: 2, explain: '22:37.' },
      { q: 'Bayram namazından önce kesilen kurban için hadiste ne buyrulur?', options: ['En faziletlisidir', 'Kendisi için (et olarak) kesmiştir', 'İki kat sevaptır', 'Hiçbir fark yoktur'], answer: 1, explain: 'Buhârî ve Müslim.' },
      { q: 'Hangi günlerde yapılan amelin daha üstün olduğu bildirilmiştir?', options: ['Zilhicce’nin ilk on günü', 'Şevval’in son günleri', 'Her ayın son günü', 'Yılın ilk haftası'], answer: 0, explain: 'Buhârî, Iydeyn 11.' },
    ],
  },

  /* ------------------------------------------------------------------ 20 */
  {
    id: 'kuran',
    no: 20,
    title: 'Kur’an ile Bağ Kurmak',
    subtitle: 'Okumak, anlamak, yaşamak',
    intro:
      'Kur’an, Allah’ın kullarına mektubudur. Onu güzel okumak bir ibadet, anlamak bir sorumluluk, hayata geçirmek ise asıl hedeftir. Bu bölüm, Kur’an’la her gün bağ kurmanın yollarını ele alır.',
    sections: [
      {
        title: 'Okumak: tertil ve edep',
        paragraphs: [
          'Kur’an’ı ağır ağır, tane tane okumak (tertil) emredilmiştir. Okumaya başlamadan önce kovulmuş şeytandan Allah’a sığınmak (eûzü), Kur’an okunurken susup dinlemek de onun edebindendir.',
          'Kur’an’ı akıcı okuyamayan kişi üzülmemelidir: zorlanarak okuyana iki kat sevap vardır.',
        ],
        ayetler: ['73:4', '16:98', '7:204'],
        hadisler: [
          {
            text: 'Kur’an’ı güzel okuyan mâhir kişi, değerli ve itaatkâr meleklerle beraberdir. Kur’an’ı kekeleyerek, zorlanarak okuyana ise iki ecir vardır.',
            source: 'Buhârî, Tefsîr (Abese); Müslim, Müsâfirîn',
          },
        ],
      },
      {
        title: 'Öğrenmek ve öğretmek',
        paragraphs: [
          'İnsanların en hayırlısı, Kur’an’ı öğrenen ve öğretendir. Kur’an, kıyamet gününde onu okuyanlara şefaatçi olarak gelecektir. Evlerimizi Kur’an’sız bırakmamamız da öğütlenmiştir.',
        ],
        hadisler: [
          { text: 'Sizin en hayırlınız Kur’an’ı öğrenen ve öğretendir.', source: 'Buhârî, Fezâilü’l-Kur’ân 21' },
          { text: 'Kur’an okuyun; çünkü o kıyamet günü okuyanlarına şefaatçi olarak gelecektir.', source: 'Müslim, Müsâfirîn' },
          { text: 'Evlerinizi kabirlere çevirmeyin. Şeytan, içinde Bakara sûresi okunan evden kaçar.', source: 'Müslim, Müsâfirîn' },
        ],
      },
      {
        title: 'Anlamak ve düşünmek (tedebbür)',
        paragraphs: [
          'Kur’an, ayetleri üzerinde düşünülsün ve akıl sahipleri öğüt alsın diye indirilmiş mübarek bir kitaptır. Kur’an’ı düşünmeyenler, kalplerine kilit vurulmuş olarak tasvir edilir. Kur’an öğüt almak için kolaylaştırılmıştır.',
        ],
        ayetler: ['38:29', '47:24', '54:17'],
      },
      {
        title: 'Yaşamak: Kur’an ahlâkı',
        paragraphs: [
          'Kur’an insanı en doğru yola iletir. Peygamberimizin ahlâkını soranlara Hz. Âişe “Onun ahlâkı Kur’an’dı” diye cevap vermiştir. Kur’an’ı okumanın en güzel meyvesi, onu hayata taşımaktır.',
          'Kur’an okuyan mümin, tadı da kokusu da güzel olan portakal gibidir; okumayan mümin tadı güzel ama kokusu olmayan hurma gibidir.',
        ],
        ayetler: ['17:9'],
        hadisler: [
          { text: 'Peygamberin ahlâkı Kur’an idi.', source: 'Müslim, Müsâfirîn 139 (Hz. Âişe’nin sözü)' },
          {
            text: 'Kur’an okuyan mümin, kokusu da tadı da güzel olan turunç gibidir. Kur’an okumayan mümin, tadı güzel fakat kokusu olmayan hurma gibidir.',
            source: 'Buhârî, Fezâilü’l-Kur’ân 17; Müslim, Müsâfirîn',
          },
        ],
      },
    ],
    amel: [
      'Her gün sabit bir vakitte (ör. sabah namazından sonra) en az bir sayfa Kur’an oku.',
      'Okuduğun sayfanın mealini de oku ve seni en çok etkileyen ayeti not al.',
      'Kur’an’ı yüzünden okuyamıyorsan bu ay bir Kur’an kursuna ya da bir hocaya başla.',
      'Evde haftada bir kez aile olarak birlikte Kur’an okuyun.',
    ],
    questions: [
      { q: 'Müzzemmil 4’te Kur’an nasıl okunmalıdır?', options: ['Hızlıca', 'Tertil ile, tane tane', 'Sadece içinden', 'Sadece bayramlarda'], answer: 1, explain: '73:4.' },
      { q: 'Nahl 98’e göre Kur’an okumaya başlarken ne yapılır?', options: ['Kovulmuş şeytandan Allah’a sığınılır', 'Tekbir getirilir', 'Ayağa kalkılır', 'Hiçbir şey yapılmaz'], answer: 0, explain: '16:98.' },
      { q: 'A’râf 204’e göre Kur’an okunurken ne yapılmalıdır?', options: ['Konuşmaya devam edilir', 'Susup dinlenir', 'Oda terk edilir', 'Müzik açılır'], answer: 1, explain: '7:204.' },
      { q: 'Kur’an’ı zorlanarak okuyana kaç ecir vardır?', options: ['Hiç', 'Bir', 'İki', 'On'], answer: 2, explain: 'Buhârî ve Müslim.' },
      { q: 'Buhârî’deki hadise göre en hayırlınız kimdir?', options: ['En zengininiz', 'Kur’an’ı öğrenen ve öğretendir', 'En yaşlınız', 'En güçlünüz'], answer: 1, explain: 'Buhârî, Fezâilü’l-Kur’ân 21.' },
      { q: 'Kur’an kıyamet günü okuyanlarına ne olarak gelir?', options: ['Şefaatçi', 'Şahit aleyhine', 'Yük', 'Hiçbir şey'], answer: 0, explain: 'Müslim.' },
      { q: 'Şeytan hangi sûrenin okunduğu evden kaçar?', options: ['Kevser', 'Bakara', 'Fil', 'Asr'], answer: 1, explain: 'Müslim.' },
      { q: 'Sâd 29’a göre Kur’an niçin indirilmiştir?', options: ['Sadece duvara asılsın diye', 'Ayetleri düşünülsün ve öğüt alınsın diye', 'Sadece ölülere okunsun diye', 'Sadece ezberlensin diye'], answer: 1, explain: '38:29.' },
      { q: 'Hz. Âişe Peygamberimizin ahlâkını nasıl tarif etmiştir?', options: ['“Onun ahlâkı Kur’an’dı”', '“Çok sertti”', '“Hiç konuşmazdı”', '“Sadece savaşçıydı”'], answer: 0, explain: 'Müslim, Müsâfirîn 139.' },
      { q: 'Kur’an okuyan mümin hadiste neye benzetilir?', options: ['Kokusu ve tadı güzel turunca', 'Tadı acı bitkiye', 'Kokusuz çiçeğe', 'Kuru ağaca'], answer: 0, explain: 'Buhârî ve Müslim.' },
    ],
  },

  /* ------------------------------------------------------------------ 21 */
  {
    id: 'adab',
    no: 21,
    title: 'Selâm, Misafir ve Sofra Âdâbı',
    subtitle: 'Günlük hayatın güzel edepleri',
    intro:
      'İslâm, inancı ve ibadeti olduğu kadar gündelik davranışları da güzelleştirir. Selâmlaşmak, misafiri ağırlamak, sofrada edebe uymak, bir eve izin alarak girmek; bunların her biri sevginin ve saygının küçük ama güçlü işaretleridir.',
    sections: [
      {
        title: 'Selâmı yaymak',
        paragraphs: [
          'Selâm, Müslümanların birbirine esenlik dileğidir. Bize bir selâm verildiğinde ondan daha güzeliyle ya da en azından aynısıyla karşılık vermemiz emredilmiştir. Selâm, sevginin kapısıdır.',
          'Küçük büyüğe, yürüyen oturana, az olan çok olana selâm verir. Selâmlaşmak tanıdık-tanımadık herkese yayılmalıdır.',
        ],
        ayetler: ['4:86'],
        hadisler: [
          {
            text: 'İman etmedikçe cennete giremezsiniz; birbirinizi sevmedikçe de iman etmiş olmazsınız. Yaptığınızda birbirinizi seveceğiniz bir şeyi size söyleyeyim mi? Aranızda selâmı yayın.',
            source: 'Müslim, İman 93',
          },
          { text: 'Küçük büyüğe, yürüyen oturana, az olan çok olana selâm verir.', source: 'Buhârî, İsti’zân 5-7' },
        ],
      },
      {
        title: 'Müslümanın Müslüman üzerindeki hakları',
        paragraphs: [
          'Peygamberimiz, Müslümanların birbirine karşı yerine getirmesi gereken bazı hakları saymıştır. Bunlar toplumu birbirine bağlayan küçük ama sürekli iyiliklerdir.',
        ],
        hadisler: [
          {
            text: 'Müslümanın Müslüman üzerindeki hakkı beştir: Selâmını almak, hastayı ziyaret etmek, cenazesine katılmak, davetine icabet etmek ve aksırdığında (elhamdülillah derse) “yerhamükellah” demek.',
            source: 'Buhârî, Cenâiz 2; Müslim, Selâm',
          },
        ],
      },
      {
        title: 'İzin istemek ve misafirlik',
        paragraphs: [
          'Başkasının evine izin almadan ve ev halkına selâm vermeden girilmez. Hz. İbrâhim, kapısına gelen misafirlere hemen besili bir buzağı hazırlayıp ikram etmiş; misafirperverliğin örneği olmuştur.',
        ],
        ayetler: ['24:27-28', '51:24-27'],
        hadisler: [
          { text: 'Allah’a ve âhiret gününe iman eden, misafirine ikram etsin.', source: 'Buhârî, Edeb 31, 85; Müslim, İman' },
          {
            text: '“İslâm’ın hangi ameli daha hayırlıdır?” diye soruldu. “Yemek yedirmen, tanıdığın ve tanımadığın herkese selâm vermendir” buyurdu.',
            source: 'Buhârî, İman 6; Müslim, İman',
          },
        ],
      },
      {
        title: 'Sofra âdâbı',
        paragraphs: [
          'Peygamberimiz yemeğe besmele ile başlamayı, sağ elle ve önümüzden yemeyi öğretmiştir. Yemek hiçbir zaman ayıplanmaz: Canı isterse yer, istemezse bırakırdı. Yiyip içerken israf etmemek de Kur’an’ın emridir.',
        ],
        ayetler: ['7:31'],
        hadisler: [
          { text: 'Yavrum! Besmele çek, sağ elinle ye ve önünden ye.', source: 'Buhârî, Et’ime 2; Müslim, Eşribe' },
          { text: 'Peygamberimiz hiçbir yemeği ayıplamazdı; canı çekerse yer, çekmezse bırakırdı.', source: 'Buhârî, Et’ime 21; Müslim, Eşribe' },
        ],
      },
    ],
    amel: [
      'Bu hafta tanımadığın en az üç kişiye (komşu, kapıcı, mahalleli) selâm ver.',
      'Hasta olan bir tanıdığını ziyaret et ya da arayıp hâlini sor.',
      'Yemeklere besmele ile başla, sonunda “elhamdülillah” de; çocuklara da öğret.',
      'Bir aileyi ya da yalnız yaşayan birini yemeğe davet et.',
    ],
    questions: [
      { q: 'Nisâ 86’ya göre bize verilen selâma nasıl karşılık verilir?', options: ['Karşılık verilmez', 'Daha güzeliyle ya da aynısıyla', 'Sadece başla', 'Sadece büyüklere verilir'], answer: 1, explain: '4:86.' },
      { q: 'Müslim’deki hadise göre birbirimizi sevmenin yolu nedir?', options: ['Selâmı yaymak', 'Hediye istemek', 'Az konuşmak', 'Yalnız kalmak'], answer: 0, explain: 'Müslim, İman 93.' },
      { q: 'Hangisi selâm vermede doğru sıralamadır?', options: ['Büyük küçüğe selâm verir', 'Küçük büyüğe, yürüyen oturana selâm verir', 'Oturan yürüyene selâm verir', 'Çok olan aza selâm verir'], answer: 1, explain: 'Buhârî, İsti’zân.' },
      { q: 'Hangisi Müslümanın Müslüman üzerindeki beş hakkından biri değildir?', options: ['Hastayı ziyaret', 'Cenazeye katılmak', 'Davete icabet', 'Ona borç vermek zorunda olmak'], answer: 3, explain: 'Beş hak: selâmı almak, hasta ziyareti, cenaze, davet, aksırana dua.' },
      { q: 'Nûr 27’ye göre başkasının evine nasıl girilir?', options: ['Doğrudan', 'İzin alıp selâm vererek', 'Pencereden bakarak', 'Kapıyı zorlayarak'], answer: 1, explain: '24:27.' },
      { q: 'Zâriyât 24-27’de misafirlerine ikram eden peygamber kimdir?', options: ['Hz. Nûh', 'Hz. İbrâhim', 'Hz. Mûsâ', 'Hz. Yûnus'], answer: 1, explain: '51:24-27.' },
      { q: 'Allah’a ve âhiret gününe iman eden misafirine ne yapmalıdır?', options: ['İkram etmeli', 'Ücret almalı', 'Kapıda bekletmeli', 'Görmezden gelmeli'], answer: 0, explain: 'Buhârî ve Müslim.' },
      { q: 'Peygamberimiz çocuğa yemek âdâbı olarak ne öğretti?', options: ['Besmele çekmek, sağ elle ve önünden yemek', 'Hızlı yemek', 'Ayakta yemek', 'Konuşmadan yemek'], answer: 0, explain: 'Buhârî ve Müslim.' },
      { q: 'Peygamberimiz beğenmediği bir yemeğe ne yapardı?', options: ['Ayıplardı', 'Yemez, bırakırdı; ayıplamazdı', 'Atardı', 'Başkasına şikâyet ederdi'], answer: 1, explain: 'Buhârî ve Müslim.' },
      { q: 'A’râf 31’e göre yerken ve içerken neden kaçınılır?', options: ['İsraftan', 'Konuşmaktan', 'Su içmekten', 'Misafirden'], answer: 0, explain: '7:31.' },
    ],
  },

  /* ------------------------------------------------------------------ 22 */
  {
    id: 'cocuk',
    no: 22,
    title: 'Çocuk Terbiyesi ve Gençlik',
    subtitle: 'Emanet olarak evlat',
    intro:
      'Çocuk, anne-babaya Allah’ın bir emanetidir. Kur’an, Lokmân’ın oğluna öğütlerini bize örnek olarak sunar. Gençlik ise ömrün en verimli dönemi olarak değerlidir: Allah’a ibadet içinde yetişen genç, kıyamette Arş’ın gölgesinde olacaktır.',
    sections: [
      {
        title: 'Fıtrat ve sorumluluk',
        paragraphs: [
          'Her çocuk, Allah’ı tanımaya yatkın tertemiz bir yaratılışla (fıtrat) doğar. Onu yetiştiren aile, bu fıtratı koruyan ya da bozan ilk okuldur. Kur’an müminlere kendilerini ve ailelerini ateşten korumalarını emreder.',
        ],
        ayetler: ['30:30', '66:6'],
        hadisler: [
          { text: 'Her çocuk fıtrat üzere doğar; sonra anne-babası onu Yahudi, Hristiyan ya da Mecûsî yapar.', source: 'Buhârî, Cenâiz 80; Müslim, Kader' },
          { text: 'Hepiniz çobansınız ve hepiniz güttüğünüzden sorumlusunuz.', source: 'Buhârî, Cum’a 11; Müslim, İmâre' },
        ],
      },
      {
        title: 'Lokmân’ın öğütleri',
        paragraphs: [
          'Lokmân, oğluna önce şirk koşmamayı öğütledi; sonra anne-babaya iyiliği, her şeyi bilen Allah’ın gözetimini, namazı, iyiliği emretmeyi, sabrı, kibirden ve böbürlenmekten uzak durmayı, sesini alçaltmayı. Bu öğütler, sevgi diliyle (“yavrucuğum”) verilmiştir.',
        ],
        ayetler: ['31:13-19'],
      },
      {
        title: 'Sevgi, merhamet ve adalet',
        paragraphs: [
          'Peygamberimiz torunlarını öper, sevgisini açıkça gösterirdi. Çocuklar arasında adaletli olmak da emredilmiştir; birine verilip diğerinden esirgenen hediye kalpleri kırar.',
        ],
        hadisler: [
          {
            text: 'Allah’tan korkun ve çocuklarınız arasında adaletli olun.',
            source: 'Buhârî, Hibe 12; Müslim, Hibât',
          },
        ],
      },
      {
        title: 'Gençliğin değeri ve salih evlat',
        paragraphs: [
          'Kıyamet gününde Allah’ın gölgesinden başka gölgenin olmadığı günde gölgelendirilecek yedi sınıftan biri, Allah’a ibadet içinde yetişen gençtir. Ashâb-ı Kehf de Rablerine iman eden gençlerdi.',
          'İnsan ölünce ameli kesilir; ancak arkasından dua eden salih bir evlat, onun için sevap kazanmaya devam eder. Salih evlat yetiştirmek, en kalıcı yatırımdır.',
        ],
        ayetler: ['18:13', '25:74'],
        hadisler: [
          {
            text: 'Allah’ın gölgesinden başka gölgenin olmadığı günde yedi kişiyi gölgelendirir: … Rabbine ibadet ederek yetişen genç …',
            source: 'Buhârî, Ezân 36; Müslim, Zekât',
          },
          {
            text: 'İnsan ölünce ameli kesilir; ancak üç şey müstesna: sadaka-i câriye, faydalanılan ilim ya da kendisine dua eden salih evlat.',
            source: 'Müslim, Vasiyyet 14',
          },
        ],
      },
    ],
    amel: [
      'Çocuğunla (ya da bir yeğeninle) Lokmân’ın öğütlerini (Lokmân 13-19) birlikte oku ve konuş.',
      'Bu hafta çocuklarına sevgini sözle ve dokunarak açıkça göster.',
      'Çocuklar arasında bir haksızlık hissi varsa düzelt; hediyelerde ve ilgide adaleti gözet.',
      'Furkân 74’teki duayı ezberle ve her gün aile için oku.',
    ],
    questions: [
      { q: 'Hadise göre her çocuk ne üzere doğar?', options: ['Günah üzere', 'Fıtrat üzere', 'Cahillik üzere', 'Kötülük üzere'], answer: 1, explain: 'Buhârî ve Müslim.' },
      { q: 'Tahrîm 6’ya göre müminler kendilerini ve kimleri ateşten korumalıdır?', options: ['Komşularını', 'Ailelerini', 'Arkadaşlarını', 'Hiç kimseyi'], answer: 1, explain: '66:6.' },
      { q: 'Lokmân oğluna ilk olarak ne öğütledi?', options: ['Zengin olmayı', 'Allah’a şirk koşmamayı', 'Spor yapmayı', 'Uzun yaşamayı'], answer: 1, explain: '31:13.' },
      { q: 'Lokmân 19’a göre konuşurken ne öğütlenir?', options: ['Sesini yükseltmek', 'Sesini alçaltmak', 'Hiç konuşmamak', 'Bağırarak konuşmak'], answer: 1, explain: '31:19.' },
      { q: 'Lokmân 18’de hangi davranış yasaklanır?', options: ['Yürümek', 'İnsanlardan kibirle yüz çevirmek ve böbürlenmek', 'Selâm vermek', 'Gülümsemek'], answer: 1, explain: '31:18.' },
      { q: 'Peygamberimiz çocuklar arasında nasıl davranılmasını emretti?', options: ['Büyüğü kayırmayı', 'Adaletli olmayı', 'En başarılıya fazla vermeyi', 'Fark etmez'], answer: 1, explain: 'Buhârî ve Müslim.' },
      { q: 'Arş’ın gölgesinde olacak yedi sınıftan biri hangisidir?', options: ['Allah’a ibadet içinde yetişen genç', 'En zengin kişi', 'En güçlü kişi', 'En çok seyahat eden'], answer: 0, explain: 'Buhârî ve Müslim.' },
      { q: 'Kehf 13’te anlatılan Ashâb-ı Kehf nasıl tanımlanır?', options: ['Yaşlı bilginler', 'Rablerine iman eden gençler', 'Tüccarlar', 'Krallar'], answer: 1, explain: '18:13.' },
      { q: 'İnsan ölünce ameli kesilmeyen üç şeyden biri hangisidir?', options: ['Ev', 'Araba', 'Kendisine dua eden salih evlat', 'Banka hesabı'], answer: 2, explain: 'Müslim, Vasiyyet 14.' },
      { q: 'Furkân 74’teki dua ne ister?', options: ['Eşlerimizden ve çocuklarımızdan göz aydınlığı', 'Çok mal', 'Uzun ömür', 'Şöhret'], answer: 0, explain: '25:74.' },
    ],
  },
]
