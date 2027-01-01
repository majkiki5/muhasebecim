/**
 * "Kur'an'a Göre Yaşamak" bölümleri.
 *
 * Ayet referansları "sure:ayet" ya da "sure:ilk-son" biçimindedir; metin ve meal
 * uygulamada doğrudan mushaf verisinden (API) gösterilir.
 * Hadisler yalnızca Buhârî ve Müslim'den seçilmiş, anlamları sade Türkçeyle verilmiştir.
 *
 * ÖNEMLİ: Bu içerik bir taslaktır; yayımlamadan önce ehil bir hocaya okutulmalıdır.
 */

import { EK_BOLUMLER } from './yasamEk'
import { EK_BOLUMLER_2 } from './yasamEk2'
import { EK_BOLUMLER_3 } from './yasamEk3'

export interface Hadis {
  text: string
  source: string
}

export interface Section {
  title: string
  paragraphs: string[]
  ayetler?: string[]
  hadisler?: Hadis[]
}

export interface Question {
  q: string
  options: string[]
  answer: number
  explain: string
}

export interface Chapter {
  id: string
  no: number
  title: string
  subtitle: string
  intro: string
  sections: Section[]
  amel: string[]
  questions: Question[]
}

const TEMEL_BOLUMLER: Chapter[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    id: 'iman',
    no: 1,
    title: 'İman ve Tevhid',
    subtitle: 'Her şeyin başı: Allah’ı tanımak',
    intro:
      'Müslümanca bir hayatın temeli, Allah’ı bir bilmek ve O’na kalpten inanmaktır. İman, sadece dille söylenen bir söz değil; insanın bakışını, kararlarını ve ahlâkını şekillendiren bir bağlılıktır.',
    sections: [
      {
        title: 'Tevhid: Allah birdir',
        paragraphs: [
          'Tevhid, Allah’ın zâtında, sıfatlarında ve fiillerinde bir ve eşsiz olduğuna inanmaktır. O doğmamış, doğurmamıştır; hiçbir şey O’na denk değildir. Kur’an’ın en kısa sûrelerinden İhlâs, bu inancı dört ayette özetler.',
          'Tevhid inancı insanı özgürleştirir: Allah’tan başkasına kul olmayan kişi, ne paraya ne makama ne de insanların beğenisine esir olur. Korkusu da ümidi de yalnızca Allah’adır.',
        ],
        ayetler: ['112:1-4', '2:255'],
      },
      {
        title: 'İmanın esasları',
        paragraphs: [
          'Kur’an ve sünnete göre iman altı esasa dayanır: Allah’a, meleklerine, kitaplarına, peygamberlerine, âhiret gününe ve kadere iman. Âmentü bu esasları kısa bir cümlede toplar.',
          'Bu esaslar birbirini tamamlar. Âhirete inanan kişi her davranışının hesabını vereceğini bilir; kadere inanan, elinden geleni yaptıktan sonra sonucu teslimiyetle karşılar.',
        ],
        ayetler: ['2:285', '4:136'],
        hadisler: [
          {
            text: 'Cebrâil (a.s.) insan suretinde gelip “İman nedir?” diye sorduğunda Peygamberimiz şöyle buyurdu: “Allah’a, meleklerine, kitaplarına, peygamberlerine ve âhiret gününe inanmandır; hayrıyla şerriyle kadere inanmandır.”',
            source: 'Müslim, İman (Cibrîl hadisi)',
          },
        ],
      },
      {
        title: 'İman hayatta görünür',
        paragraphs: [
          'Kur’an imanı çoğu zaman salih amelle birlikte anar. Kalpteki iman, dilde güzel söz, elde iyilik, işte dürüstlük olarak dışarı taşar. Asr sûresi, insanın kayıptan kurtuluşunu iman, salih amel, hakkı ve sabrı tavsiye etmeye bağlar.',
          'İmanın meyvesi huzurdur. Allah’ı anan kalp, dünyanın telaşı içinde bile dinginliğini korur.',
        ],
        ayetler: ['103:1-3', '13:28'],
        hadisler: [
          {
            text: 'İman yetmiş küsur şubedir. En üstünü “Lâ ilâhe illallah” demek, en aşağısı ise yoldan insanlara eziyet veren bir şeyi kaldırmaktır. Hayâ da imandan bir şubedir.',
            source: 'Buhârî, İman; Müslim, İman',
          },
        ],
      },
    ],
    amel: [
      'Bu hafta her sabah Kelime-i Tevhid’i anlamını düşünerek üç kez söyle.',
      'İhlâs sûresini anlamıyla birlikte ezberle (ya da ailenden birine öğret).',
      'Âmentü’deki altı esası kendi cümlelerinle bir kâğıda yaz.',
      'Yolda gördüğün bir engeli (taş, cam, çöp) kaldır; bunun imandan bir şube olduğunu hatırla.',
    ],
    questions: [
      { q: 'İhlâs sûresinin ana konusu nedir?', options: ['Namaz vakitleri', 'Allah’ın birliği (tevhid)', 'Peygamber kıssaları', 'Miras hükümleri'], answer: 1, explain: 'İhlâs sûresi (112:1-4) Allah’ın bir, eşsiz ve hiçbir şeye muhtaç olmadığını anlatır.' },
      { q: 'Âmentü’ye göre imanın esasları kaç tanedir?', options: ['Dört', 'Beş', 'Altı', 'Yedi'], answer: 2, explain: 'Allah, melekler, kitaplar, peygamberler, âhiret ve kader: altı esas.' },
      { q: 'Aşağıdakilerden hangisi iman esaslarından biri değildir?', options: ['Meleklere iman', 'Zekât vermek', 'Kadere iman', 'Âhirete iman'], answer: 1, explain: 'Zekât, İslâm’ın beş şartından biridir; iman esası değildir.' },
      { q: '“Kalpler ancak Allah’ı anmakla huzur bulur” ayeti hangi sûrededir?', options: ['Ra’d', 'Bakara', 'Yâsîn', 'Mülk'], answer: 0, explain: 'Ra’d sûresi 13:28.' },
      { q: 'Âyete’l-Kürsî hangi sûrenin içindedir?', options: ['Âl-i İmrân', 'Nisâ', 'Bakara', 'Kehf'], answer: 2, explain: 'Bakara sûresi 2:255.' },
      { q: 'Asr sûresine göre ziyanda olmayanlar kimlerdir?', options: ['Çok mal biriktirenler', 'İman edip salih amel işleyen, hakkı ve sabrı tavsiye edenler', 'Yalnızca ibadet edip insanlardan uzak duranlar', 'Bilgisi en çok olanlar'], answer: 1, explain: 'Asr 103:3 bu dört özelliği sayar.' },
      { q: 'İman esaslarını sayan meşhur hadiste soruları kim sormuştur?', options: ['Hz. Ebû Bekir', 'Hz. Ömer', 'İnsan suretinde Hz. Cebrâil', 'Bir bedevî'], answer: 2, explain: 'Bu yüzden “Cibrîl hadisi” diye bilinir (Müslim, İman).' },
      { q: 'Hadiste imanın şubelerinden biri olarak özellikle hangi ahlâk anılmıştır?', options: ['Cömertlik', 'Hayâ', 'Cesaret', 'Sabır'], answer: 1, explain: '“Hayâ da imandan bir şubedir.” (Buhârî, Müslim)' },
      { q: '“Tevhid” kelimesi ne anlama gelir?', options: ['Allah’ı bir bilmek', 'Kur’an okumak', 'Hacca gitmek', 'Tövbe etmek'], answer: 0, explain: 'Tevhid, Allah’ı zâtında, sıfatlarında ve fiillerinde bir bilmektir.' },
      { q: 'İman ile salih amel arasındaki ilişki için en doğru ifade hangisidir?', options: ['Amel olmadan da iman hayata yansır', 'İman kalpte olur; salih amel onun hayattaki meyvesidir', 'İkisi birbirinden tamamen bağımsızdır', 'Yalnızca amel önemlidir'], answer: 1, explain: 'Kur’an pek çok ayette “iman edip salih amel işleyenler” diyerek ikisini birlikte anar.' },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    id: 'ibadet',
    no: 2,
    title: 'Namaz ve İbadet',
    subtitle: 'Kulluğun günlük ritmi',
    intro:
      'İnsan, Rabbini tanımak ve O’na kulluk etmek için yaratılmıştır. İbadet bütün hayatı kuşatır; ama namaz, oruç, zekât ve hac bu kulluğun direkleridir. Namaz, mü’minin gününü beş kez Allah’a bağlar.',
    sections: [
      {
        title: 'Niçin yaratıldık?',
        paragraphs: [
          'Kur’an, cinlerin ve insanların yalnızca Allah’a kulluk etmeleri için yaratıldığını bildirir. Kulluk; emirleri yerine getirmek, yasaklardan kaçınmak ve hayatın her anını Allah’ın rızasını gözeterek yaşamaktır.',
          'Helal kazanç için çalışmak, ailesine güler yüz göstermek, birine yardım etmek de niyet doğru olunca ibadet hükmüne geçer.',
        ],
        ayetler: ['51:56'],
        hadisler: [
          { text: 'Ameller ancak niyetlere göredir. Herkese ancak niyet ettiği şey vardır.', source: 'Buhârî, Bed’ü’l-vahy 1; Müslim, İmâre' },
        ],
      },
      {
        title: 'İslâm’ın beş temeli',
        paragraphs: [
          'Peygamberimiz İslâm’ın beş temel üzerine kurulduğunu bildirmiştir. Bunlar her mükellef Müslümanın hayatının iskeletidir.',
        ],
        ayetler: ['2:43', '2:183', '3:97'],
        hadisler: [
          {
            text: 'İslâm beş esas üzerine bina edilmiştir: Allah’tan başka ilah olmadığına ve Muhammed’in Allah’ın elçisi olduğuna şahitlik etmek, namazı kılmak, zekâtı vermek, haccetmek ve Ramazan orucunu tutmak.',
            source: 'Buhârî, İman; Müslim, İman',
          },
        ],
      },
      {
        title: 'Namaz: Rabbe en yakın an',
        paragraphs: [
          'Namaz belirli vakitlere bağlanmış bir farzdır. Kur’an namazın, insanı hayasızlıktan ve kötülükten alıkoyduğunu; Allah’ı anmak için kılındığını söyler.',
          'Kurtuluşa erenlerin ilk vasfı namazlarında huşû içinde olmalarıdır. Huşû; ne okuduğunu bilmek, acele etmemek ve kalbi namaza vermektir. Bunun için namazda okunan sûre ve duaların anlamını öğrenmek büyük kazançtır.',
        ],
        ayetler: ['4:103', '29:45', '20:14', '23:1-2', '2:45'],
        hadisler: [
          {
            text: 'Birinizin kapısının önünden bir nehir aksa ve o kişi her gün beş defa orada yıkansa, üzerinde kirden bir şey kalır mı? Beş vakit namaz da böyledir; Allah onlarla günahları siler.',
            source: 'Buhârî, Mevâkît; Müslim, Mesâcid',
          },
        ],
      },
    ],
    amel: [
      'Beş vakit namazı telefon takvimine işle; bu hafta en az bir vakti ezan okunur okunmaz kıl.',
      'Fâtiha’nın anlamını öğren ve bir sonraki namazında anlamını düşünerek oku (Dualar bölümüne bak).',
      'Ezanı duyduğunda bir dakika elindeki işi bırak ve dinle.',
      'Her ibadete başlamadan önce kısaca niyetini yenile: “Allah rızası için.”',
    ],
    questions: [
      { q: 'Zâriyât 56’ya göre cinler ve insanlar niçin yaratılmıştır?', options: ['Dünyayı imar etmek için', 'Allah’a kulluk etmek için', 'Birbirleriyle yarışmak için', 'Sadece çalışmak için'], answer: 1, explain: '“Ben cinleri ve insanları ancak bana kulluk etsinler diye yarattım.” (51:56)' },
      { q: 'Ankebût 45’e göre namaz insanı neden alıkoyar?', options: ['Çalışmaktan', 'Hayasızlıktan ve kötülükten', 'Uykudan', 'Dünyadan tamamen'], answer: 1, explain: 'Namaz hayasızlıktan ve kötülükten alıkoyar (29:45).' },
      { q: 'İslâm’ın şartı kaçtır?', options: ['Üç', 'Dört', 'Beş', 'Altı'], answer: 2, explain: 'Şehadet, namaz, zekât, hac ve oruç (Buhârî, Müslim).' },
      { q: 'Hangisi İslâm’ın beş şartından biri değildir?', options: ['Oruç', 'Kurban kesmek', 'Hac', 'Zekât'], answer: 1, explain: 'Kurban önemli bir ibadettir ama hadiste sayılan beş esas arasında değildir.' },
      { q: 'Hadiste beş vakit namaz neye benzetilmiştir?', options: ['Bir ağaca', 'Kapının önünden akan ve günde beş kez yıkanılan nehre', 'Bir kaleye', 'Bir ışığa'], answer: 1, explain: 'Namaz, günahları temizleyen bir nehir gibidir (Buhârî, Müslim).' },
      { q: 'Mü’minûn sûresinin başına göre kurtuluşa erenlerin ilk vasfı nedir?', options: ['Çok konuşmaları', 'Namazlarında huşû içinde olmaları', 'Zengin olmaları', 'Çok seyahat etmeleri'], answer: 1, explain: '23:1-2.' },
      { q: 'Nisâ 103’e göre namaz nasıl bir ibadettir?', options: ['İsteğe bağlı', 'Belirli vakitlere bağlanmış bir farz', 'Yılda bir kez yapılan', 'Sadece cuma günü kılınan'], answer: 1, explain: '“Namaz mü’minlere vakitleri belirli bir farz olarak yazılmıştır.” (4:103)' },
      { q: 'Tâhâ 14’te namaz neyle ilişkilendirilir?', options: ['Allah’ı anmakla', 'Ticaretle', 'Yolculukla', 'Savaşla'], answer: 0, explain: '“Beni anmak için namaz kıl.” (20:14)' },
      { q: 'Bakara 45’e göre zorluklarda neyle yardım dilenmeli?', options: ['Mal ve servetle', 'Sabır ve namazla', 'Güç ve kuvvetle', 'İnsanların desteğiyle'], answer: 1, explain: '“Sabır ve namazla yardım dileyin.” (2:45)' },
      { q: 'Ramazan orucunun farz kılındığı ayet hangi sûrededir?', options: ['Bakara', 'Mâide', 'Tevbe', 'Kadr'], answer: 0, explain: 'Bakara 2:183.' },
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    id: 'dogruluk',
    no: 3,
    title: 'Doğruluk ve Emanet',
    subtitle: 'Güvenilir bir insan olmak',
    intro:
      'Peygamberimiz, daha peygamber olmadan önce toplumunda “el-Emîn” (güvenilir) diye anılırdı. Doğru sözlülük ve emanete riayet, Müslümanın kimliğinin ayrılmaz parçasıdır.',
    sections: [
      {
        title: 'Sıdk: söz ve özün bir olması',
        paragraphs: [
          'Kur’an mü’minlere Allah’tan korkmalarını ve doğrularla beraber olmalarını emreder. Doğruluk yalnızca yalan söylememek değil; sözün, niyetin ve davranışın birbirine uymasıdır.',
          '“Küçük” yalanlar, şaka için ya da işi kolaylaştırmak için söylenen yalanlar da insanı yavaş yavaş doğruluktan uzaklaştırır.',
        ],
        ayetler: ['9:119', '33:70-71', '2:42'],
        hadisler: [
          {
            text: 'Doğruluk iyiliğe, iyilik de cennete götürür. Kişi doğru söyleye söyleye Allah katında “sıddîk” diye yazılır. Yalan ise kötülüğe, kötülük de cehenneme götürür.',
            source: 'Buhârî, Edeb; Müslim, Birr',
          },
        ],
      },
      {
        title: 'Emanet',
        paragraphs: [
          'Emanet; ödünç verilen bir eşyadan, bize açılan bir sırra, üstlendiğimiz bir göreve, mesai saatimize kadar geniş bir kavramdır. Kur’an emanetlerin ehline verilmesini emreder ve mü’minleri emanetlerini ve ahitlerini gözeten kimseler olarak tanıtır.',
        ],
        ayetler: ['4:58', '23:8'],
        hadisler: [
          {
            text: 'Münafığın alameti üçtür: Konuştuğunda yalan söyler, söz verdiğinde sözünde durmaz, kendisine bir şey emanet edildiğinde hıyanet eder.',
            source: 'Buhârî, İman; Müslim, İman',
          },
        ],
      },
      {
        title: 'Söze ve ahde vefa',
        paragraphs: [
          'Verilen söz bir borçtur. Kur’an ahdin yerine getirilmesini emreder ve insanın ahdinden sorumlu olduğunu bildirir. Yapmayacağımız şeyi söylemek ise Allah katında büyük bir kusur olarak anılır.',
        ],
        ayetler: ['17:34', '61:2-3'],
      },
    ],
    amel: [
      'Bir gün boyunca, şaka da olsa hiç yalan söylememeye dikkat et; akşam kendini değerlendir.',
      'Verdiğin ve henüz yerine getirmediğin sözleri yaz; bu hafta en az birini yerine getir.',
      'Sende duran ödünç bir eşya varsa sahibine geri ver.',
      'İş yerinde vakti ve araçları emanet bilerek kullan.',
    ],
    questions: [
      { q: 'Tevbe 119’da mü’minlere kimlerle beraber olmaları emredilir?', options: ['Zenginlerle', 'Sadıklarla (doğrularla)', 'Güçlülerle', 'Çoğunlukla'], answer: 1, explain: '“Allah’tan korkun ve sadıklarla beraber olun.” (9:119)' },
      { q: 'Hadise göre doğruluk neye götürür?', options: ['Zenginliğe', 'İyiliğe, iyilik de cennete', 'Şöhrete', 'Yalnızlığa'], answer: 1, explain: 'Buhârî ve Müslim’de geçen hadis.' },
      { q: 'Hangisi hadiste sayılan münafık alametlerinden biri değildir?', options: ['Konuşunca yalan söylemek', 'Sözünde durmamak', 'Emanete hıyanet etmek', 'Çok soru sormak'], answer: 3, explain: 'Hadiste sayılan üç alamet: yalan, sözünde durmamak, emanete hıyanet.' },
      { q: 'Nisâ 58’de ne emredilir?', options: ['Emanetleri ehline vermek', 'Çok mal biriktirmek', 'Uzun yolculuk yapmak', 'Az konuşmak'], answer: 0, explain: '“Allah size emanetleri ehline vermenizi emreder.” (4:58)' },
      { q: 'Peygamberimizin peygamberlikten önce de bilinen lakabı nedir?', options: ['el-Fârûk', 'es-Sıddîk', 'el-Emîn', 'Seyfullah'], answer: 2, explain: 'Mekkeliler ona güvenilirliği sebebiyle “el-Emîn” derdi.' },
      { q: 'Saf sûresi 2-3. ayetlerde hangi davranış kınanır?', options: ['Yapmayacağı şeyi söylemek', 'Çok çalışmak', 'Erken kalkmak', 'Yolculuk etmek'], answer: 0, explain: '“Ey iman edenler! Yapmayacağınız şeyi niçin söylüyorsunuz?” (61:2)' },
      { q: 'İsrâ 34’e göre ahit (söz) hakkında ne söylenir?', options: ['Önemsizdir', 'Yerine getirilmelidir, çünkü ahitten sorumluyuz', 'Sadece yazılı olanlar geçerlidir', 'Sadece akrabaya verilen söz önemlidir'], answer: 1, explain: '17:34.' },
      { q: 'Emanet kavramı aşağıdakilerden hangilerini kapsar?', options: ['Sadece para', 'Sadece ödünç eşya', 'Ödünç eşya, sır, görev ve zaman dahil hepsi', 'Hiçbiri'], answer: 2, explain: 'Emanet, insana güvenilerek bırakılan her şeyi kapsar.' },
      { q: 'Ahzâb 70’te mü’minlere ne emredilir?', options: ['Az yemek', 'Doğru ve sağlam söz söylemek', 'Çok seyahat etmek', 'Sessiz kalmak'], answer: 1, explain: '“Allah’tan korkun ve doğru söz söyleyin.” (33:70)' },
      { q: 'Bakara 42’de ne yasaklanır?', options: ['Hakkı batılla karıştırmak ve bile bile hakkı gizlemek', 'Ticaret yapmak', 'Evlenmek', 'Soru sormak'], answer: 0, explain: '2:42.' },
    ],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    id: 'aile',
    no: 4,
    title: 'Aile, Anne ve Baba',
    subtitle: 'Merhametin ilk okulu',
    intro:
      'Kur’an, Allah’a kulluktan hemen sonra anne babaya iyiliği emreder. Aile; sevgi, merhamet ve sorumluluk üzerine kurulan, insanın dinini ilk öğrendiği yerdir.',
    sections: [
      {
        title: 'Anne ve babaya iyilik',
        paragraphs: [
          'Anne baba yaşlandığında onlara “öf” bile denmemesi, onlara güzel söz söylenmesi, merhametle tevazu kanadının indirilmesi emredilir. Annenin çektiği zahmet Kur’an’da özellikle hatırlatılır.',
          'Onlar hayatta değilse, onlar için dua etmek, dostlarını gözetmek ve hayırlarını sürdürmek de iyiliğin devamıdır.',
        ],
        ayetler: ['17:23-24', '31:14', '46:15'],
        hadisler: [
          {
            text: 'Bir adam “İnsanlar arasında iyi davranmama en layık kimdir?” diye sordu. Peygamberimiz “Annen” dedi. “Sonra kim?” “Annen.” “Sonra kim?” “Annen.” “Sonra kim?” “Baban.”',
            source: 'Buhârî, Edeb; Müslim, Birr',
          },
        ],
      },
      {
        title: 'Eşler arasında sevgi ve rahmet',
        paragraphs: [
          'Kur’an, eşler arasındaki sevgi ve merhameti Allah’ın âyetlerinden (işaretlerinden) biri sayar. Eşler birbirinin elbisesidir: birbirini örter, korur, güzelleştirir. Eşle güzel geçinmek açık bir emirdir.',
        ],
        ayetler: ['30:21', '2:187', '4:19'],
      },
      {
        title: 'Çocuklar ve aile sorumluluğu',
        paragraphs: [
          'Mü’min kendini ve ailesini ateşten korumakla sorumludur. Bu, çocuklara önce örnek olmakla başlar. Lokmân’ın oğluna öğütleri bir terbiye müfredatı gibidir: şirk koşmamak, namaz, iyiliği emretmek, sabır, tevazu.',
        ],
        ayetler: ['66:6', '31:13', '31:17', '25:74'],
        hadisler: [
          {
            text: 'Hepiniz çobansınız ve hepiniz güttüğünüzden sorumlusunuz. Erkek ailesinin çobanıdır, ondan sorumludur. Kadın evinin çobanıdır, ondan sorumludur.',
            source: 'Buhârî, Cuma; Müslim, İmâre',
          },
          {
            text: 'Rızkının genişlemesini ve ömrünün bereketlenmesini isteyen, akrabasını gözetsin (sıla-i rahim yapsın).',
            source: 'Buhârî, Edeb; Müslim, Birr',
          },
        ],
      },
    ],
    amel: [
      'Bu hafta anne babanı (ya da büyüklerini) ara veya ziyaret et; hayatta değillerse onlar için dua et.',
      'Eşine içten bir teşekkür et ya da onu sevindirecek küçük bir şey yap.',
      'Çocuklarınla Lokmân 31:13-19 ayetlerinin mealini birlikte oku.',
      'Uzun süredir aramadığın bir akrabanı ara.',
    ],
    questions: [
      { q: 'İsrâ 23’e göre yaşlanan anne babaya ne denmemelidir?', options: ['“Öf” bile', 'Selâm', 'Teşekkürler', 'Hoş geldiniz'], answer: 0, explain: '“Onlara öf bile deme, onları azarlama, onlara güzel söz söyle.” (17:23)' },
      { q: 'Hadiste insanın iyilik etmeye en layık olduğu kişi kimdir?', options: ['Baba', 'Komşu', 'Anne (üç kez)', 'Kardeş'], answer: 2, explain: 'Peygamberimiz üç kez “annen”, sonra “baban” dedi (Buhârî, Müslim).' },
      { q: 'Rûm 21’e göre Allah eşler arasına neyi koymuştur?', options: ['Rekabet', 'Sevgi ve rahmet', 'Korku', 'Mesafe'], answer: 1, explain: '30:21.' },
      { q: 'Bakara 187’de eşler neye benzetilmiştir?', options: ['Elbiseye', 'Ağaca', 'Yola', 'Işığa'], answer: 0, explain: '“Onlar sizin için bir elbise, siz de onlar için bir elbisesiniz.” (2:187)' },
      { q: 'Tahrîm 6’da mü’minlere ne emredilir?', options: ['Kendinizi ve ailenizi ateşten koruyun', 'Çok çalışın', 'Hicret edin', 'Mal biriktirin'], answer: 0, explain: '66:6.' },
      { q: 'Lokmân’ın oğluna ilk öğüdü nedir?', options: ['Çok çalış', 'Allah’a şirk koşma', 'Az konuş', 'Ticaret yap'], answer: 1, explain: '“Yavrum, Allah’a şirk koşma; şüphesiz şirk büyük bir zulümdür.” (31:13)' },
      { q: '“Hepiniz çobansınız” hadisinin ana fikri nedir?', options: ['Herkes hayvancılık yapmalı', 'Herkes sorumlu olduğu kişilerden hesap verecektir', 'Sadece yöneticiler sorumludur', 'Sorumluluk yalnızca kadınlarındır'], answer: 1, explain: 'Herkes kendi alanında sorumludur (Buhârî, Müslim).' },
      { q: 'Sıla-i rahim ne demektir?', options: ['Akrabayı gözetmek, ziyaret etmek', 'Yolculuk etmek', 'Sadaka vermek', 'Oruç tutmak'], answer: 0, explain: 'Akrabalık bağlarını canlı tutmaktır.' },
      { q: 'İsrâ 24’te anne baba için öğretilen dua nedir?', options: ['“Rabbim, onlar beni küçükken yetiştirdikleri gibi sen de onlara merhamet et.”', '“Rabbim, bana mal ver.”', '“Rabbim, bana sabır ver.”', '“Rabbim, beni affet.”'], answer: 0, explain: '17:24.' },
      { q: 'Furkân 74’teki duada ne istenir?', options: ['Çok mal', 'Eşlerimizden ve çocuklarımızdan göz aydınlığı', 'Uzun ömür', 'Şöhret'], answer: 1, explain: '“Rabbimiz! Bize eşlerimizden ve nesillerimizden göz aydınlığı bağışla…” (25:74)' },
    ],
  },

  /* ------------------------------------------------------------------ 5 */
  {
    id: 'toplum',
    no: 5,
    title: 'Kardeşlik, Komşu ve Toplum',
    subtitle: 'Hucurât sûresinin ahlâkı',
    intro:
      'Müslüman yalnız başına değil, bir ümmetin ve bir mahallenin parçası olarak yaşar. Hucurât sûresi, toplum içinde nasıl davranılacağını adeta madde madde öğretir.',
    sections: [
      {
        title: 'Mü’minler kardeştir',
        paragraphs: [
          'Kur’an mü’minleri kardeş ilan eder ve aralarını düzeltmeyi emreder. Alay etmek, kötü lakap takmak, kötü zan, insanların kusurlarını araştırmak ve gıybet yasaklanır. Gıybet, ölü kardeşinin etini yemeye benzetilir.',
          'Allah katında üstünlük soyda, renkte ya da servette değil, takvadadır.',
        ],
        ayetler: ['49:10', '49:11', '49:12', '49:13'],
        hadisler: [
          { text: 'Sizden biriniz kendisi için istediğini kardeşi için de istemedikçe (tam) iman etmiş olmaz.', source: 'Buhârî, İman; Müslim, İman' },
          { text: 'Müslüman Müslümanın kardeşidir; ona zulmetmez, onu (düşmanına) teslim etmez. Kim kardeşinin bir ihtiyacını giderirse Allah da onun ihtiyacını giderir.', source: 'Buhârî, Mezâlim; Müslim, Birr' },
        ],
      },
      {
        title: 'Haberi doğrulamak',
        paragraphs: [
          'Bir haber geldiğinde, onu yaymadan önce doğruluğunu araştırmak Kur’ânî bir emirdir. Bugün bir mesajı “ilet” tuşuna basmadan önce bu ayeti hatırlamak, birçok haksızlığın önüne geçer.',
        ],
        ayetler: ['49:6'],
      },
      {
        title: 'Komşu hakkı ve yardımlaşma',
        paragraphs: [
          'Kur’an, Allah’a ibadetle birlikte anne babaya, akrabaya, yetimlere, yakın ve uzak komşuya iyiliği emreder. Mü’minler iyilikte ve takvada yardımlaşır; günahta ve düşmanlıkta yardımlaşmaz.',
        ],
        ayetler: ['4:36', '5:2', '3:103'],
        hadisler: [
          { text: 'Cebrâil bana komşu hakkında o kadar tavsiyede bulundu ki, komşuyu komşuya mirasçı kılacak sandım.', source: 'Buhârî, Edeb; Müslim, Birr' },
          { text: 'Allah’a ve âhiret gününe iman eden kimse komşusuna eziyet etmesin.', source: 'Buhârî, Edeb; Müslim, İman' },
        ],
      },
    ],
    amel: [
      'Bu hafta bir komşuna küçük bir ikramda bulun ya da halini sor.',
      'Gıybet edilen bir ortamda konuyu nazikçe değiştir.',
      'Bir haberi paylaşmadan önce kaynağını kontrol et (Hucurât 6).',
      'Küs olduğun ya da arası soğuk olan biriyle barışmak için ilk adımı at.',
    ],
    questions: [
      { q: 'Hucurât 10’a göre mü’minler nedir?', options: ['Rakip', 'Kardeş', 'Yabancı', 'Ortak'], answer: 1, explain: '“Mü’minler ancak kardeştir; öyleyse kardeşlerinizin arasını düzeltin.” (49:10)' },
      { q: 'Hucurât 12’de gıybet neye benzetilir?', options: ['Ölü kardeşinin etini yemeye', 'Ateşe', 'Zehre', 'Hırsızlığa'], answer: 0, explain: '49:12.' },
      { q: 'Hucurât 13’e göre Allah katında en üstün kimdir?', options: ['En zengin olan', 'Soyu en eski olan', 'Takvada en ileri olan', 'En güçlü olan'], answer: 2, explain: '49:13.' },
      { q: 'Hucurât 6’ya göre fâsık birinin getirdiği haber karşısında ne yapılmalı?', options: ['Hemen yayılmalı', 'Doğruluğu araştırılmalı', 'Görmezden gelinmeli', 'Sadece aileye anlatılmalı'], answer: 1, explain: 'Bilmeden bir topluluğa zarar vermemek için araştırılmalıdır (49:6).' },
      { q: 'Hadise göre Cebrâil komşu hakkında öyle tavsiye etti ki Peygamberimiz ne sandı?', options: ['Komşuya selam vermek farz olacak', 'Komşu komşuya mirasçı olacak', 'Komşuyla ticaret yasaklanacak', 'Komşular aynı evde yaşayacak'], answer: 1, explain: 'Buhârî ve Müslim’de geçen hadis.' },
      { q: 'Mâide 2’ye göre mü’minler neyde yardımlaşmalıdır?', options: ['Her konuda', 'İyilikte ve takvada', 'Sadece ticarette', 'Günahta ve düşmanlıkta'], answer: 1, explain: '5:2.' },
      { q: 'Hadise göre imanın olgunluğunun bir işareti nedir?', options: ['Kendi için istediğini kardeşi için de istemek', 'Çok konuşmak', 'Zengin olmak', 'Az uyumak'], answer: 0, explain: 'Buhârî ve Müslim’de geçen hadis.' },
      { q: 'Âl-i İmrân 103’te ne emredilir?', options: ['Hep birlikte Allah’ın ipine sarılın, ayrılmayın', 'Her biriniz ayrı yol tutun', 'Sadece kendinizi düşünün', 'Tartışmaktan geri durmayın'], answer: 0, explain: '3:103.' },
      { q: 'Hucurât 11’de ne yasaklanır?', options: ['Ticaret', 'Alay etmek ve kötü lakap takmak', 'Yolculuk', 'Evlilik'], answer: 1, explain: '49:11.' },
      { q: 'Nisâ 36’da iyilik edilmesi emredilenler arasında hangisi vardır?', options: ['Sadece zenginler', 'Yakın ve uzak komşu', 'Sadece arkadaşlar', 'Sadece yöneticiler'], answer: 1, explain: '4:36 yakın komşuyu ve uzak komşuyu ayrı ayrı anar.' },
    ],
  },

  /* ------------------------------------------------------------------ 6 */
  {
    id: 'kazanc',
    no: 6,
    title: 'Helal Kazanç ve Adalet',
    subtitle: 'İş hayatında Kur’an ahlâkı',
    intro:
      'İslâm çalışmayı, kazanmayı ve ticareti över; ama kazancın helal yoldan olmasını, ölçünün tam tutulmasını ve her durumda adaletin gözetilmesini şart koşar.',
    sections: [
      {
        title: 'Helal ve temiz rızık',
        paragraphs: [
          'Kur’an yeryüzündeki helal ve temiz olanlardan yemeyi emreder; namazdan sonra yeryüzüne dağılıp Allah’ın lütfundan rızık aramayı teşvik eder. Alın teriyle kazanmak, peygamberlerin yoludur.',
        ],
        ayetler: ['2:168', '62:10'],
        hadisler: [
          { text: 'Hiç kimse elinin emeğinden daha hayırlı bir yiyecek yememiştir. Allah’ın peygamberi Dâvûd da elinin emeğinden yerdi.', source: 'Buhârî, Büyû’' },
        ],
      },
      {
        title: 'Dürüst ticaret',
        paragraphs: [
          'Ölçü ve tartıda hile yapanlar Kur’an’da ağır biçimde kınanır. Bu yalnızca terazi değil; bir hizmetin, bir ürünün, bir saatin hakkını eksik vermeyi de kapsar. Malların batıl yollarla yenmesi, faiz ve rüşvet yasaklanmıştır.',
          'Kusuru açıkça söylemek kısa vadede kâr kaybı gibi görünse de, Peygamberimiz bereketin dürüstlükte olduğunu bildirmiştir.',
        ],
        ayetler: ['83:1-3', '17:35', '2:188', '4:29', '2:275'],
        hadisler: [
          { text: 'Bizi aldatan bizden değildir.', source: 'Müslim, İman' },
          { text: 'Alışveriş yapanlar doğru söyler ve (malın kusurunu) açıklarlarsa alışverişleri bereketli olur; gizler ve yalan söylerlerse alışverişlerinin bereketi silinir.', source: 'Buhârî, Büyû’; Müslim, Büyû’' },
        ],
      },
      {
        title: 'Borç, sözleşme ve adalet',
        paragraphs: [
          'Kur’an’ın en uzun ayeti borçların yazılmasıyla ilgilidir. Akitlere vefa emredilir. Adalet ise kendimizin, anne babamızın ve yakınlarımızın aleyhine olsa bile ayakta tutulmalıdır; bir topluluğa duyulan kin bile adaletsizliğe gerekçe olamaz.',
        ],
        ayetler: ['2:282', '5:1', '4:135', '5:8'],
      },
      {
        title: 'Kazançtan pay ayırmak',
        paragraphs: [
          'Malın gerçek sahibi Allah’tır; insan ise emanetçidir. Kazancın iyisinden infak etmek, malı bereketlendirir.',
        ],
        ayetler: ['2:267', '2:261'],
      },
    ],
    amel: [
      'Gelirlerini gözden geçir: şüpheli ya da emin olmadığın bir kalem var mı? Varsa bir hocaya danış.',
      'Sattığın ürünün ya da verdiğin hizmetin bir eksiği varsa karşı tarafa açıkça söyle.',
      'Alacak ve borçlarını yazılı hale getir; vadesi gelen borcu geciktirmeden öde.',
      'Bu ay kazancından küçük de olsa düzenli bir sadaka payı ayır.',
    ],
    questions: [
      { q: 'Mutaffifîn sûresinin başında kimler kınanır?', options: ['Ölçü ve tartıda hile yapanlar', 'Çok çalışanlar', 'Yolculuk edenler', 'Ziraat yapanlar'], answer: 0, explain: '83:1-3.' },
      { q: 'Bakara 275’e göre hangisi doğrudur?', options: ['Alışveriş de faiz de helaldir', 'Allah alışverişi helal, faizi haram kılmıştır', 'Alışveriş haramdır', 'Faiz bazı durumlarda serbesttir'], answer: 1, explain: '2:275.' },
      { q: 'Bakara 282 ne emreder?', options: ['Vadeli borçların yazılmasını', 'Oruç tutmayı', 'Hacca gitmeyi', 'Az konuşmayı'], answer: 0, explain: 'Kur’an’ın en uzun ayeti olan 2:282 borçların yazılmasını emreder.' },
      { q: 'Müslim’deki hadise göre aldatan kişi için ne denmiştir?', options: ['Affedilir', 'Bizden değildir', 'Zengin olur', 'Sevilir'], answer: 1, explain: '“Bizi aldatan bizden değildir.” (Müslim)' },
      { q: 'Hadise göre alışverişin bereketi ne zaman silinir?', options: ['Ucuz satılınca', 'Kusur gizlenip yalan söylenince', 'Pazarlık yapılınca', 'Veresiye verilince'], answer: 1, explain: 'Buhârî ve Müslim’de geçen hadis.' },
      { q: 'Buhârî’deki hadise göre en hayırlı yiyecek hangisidir?', options: ['En pahalı olan', 'Kişinin kendi el emeğiyle kazandığı', 'Hediye edilen', 'Miras kalan'], answer: 1, explain: 'Dâvûd (a.s.) da elinin emeğinden yerdi (Buhârî).' },
      { q: 'Mâide 8’e göre bir topluluğa duyulan kin bizi neye sevk etmemelidir?', options: ['Adaletsizliğe', 'Ticarete', 'Yolculuğa', 'Sessizliğe'], answer: 0, explain: '“Adaletli olun; bu takvaya daha yakındır.” (5:8)' },
      { q: 'Nisâ 135’e göre adalet ne zaman da ayakta tutulmalıdır?', options: ['Sadece yabancılar söz konusuyken', 'Kendimizin, anne babamızın ve yakınlarımızın aleyhine olsa bile', 'Sadece mahkemede', 'Sadece işimize geldiğinde'], answer: 1, explain: '4:135.' },
      { q: 'Bakara 261’de Allah yolunda harcanan mal neye benzetilir?', options: ['Yedi başak veren, her başakta yüz tane olan bir tohuma', 'Bir kayaya', 'Bir nehre', 'Bir ağaca'], answer: 0, explain: '2:261.' },
      { q: 'Cuma 10’a göre namaz kılınınca ne yapılması teşvik edilir?', options: ['Hemen uyumak', 'Yeryüzüne dağılıp Allah’ın lütfundan (rızık) aramak', 'Mescitte kalmak zorunlu', 'Seyahate çıkmak'], answer: 1, explain: '62:10.' },
    ],
  },

  /* ------------------------------------------------------------------ 7 */
  {
    id: 'sabir',
    no: 7,
    title: 'Sabır, Şükür ve Tevekkül',
    subtitle: 'Her hâlin hayra dönüşmesi',
    intro:
      'Hayat sevinçlerle ve sıkıntılarla doludur. Mü’min, nimet karşısında şükrederek, musibet karşısında sabrederek ve her işinde Allah’a dayanarak bu iniş çıkışları bir kazanca çevirir.',
    sections: [
      {
        title: 'Sabır',
        paragraphs: [
          'Sabır, pasif bir bekleyiş değil; zorluk karşısında dağılmadan doğru olanı yapmaya devam etmektir. Kur’an Allah’ın sabredenlerle beraber olduğunu ve insanların korku, açlık, mal ve can kaybıyla deneneceğini bildirir.',
          'Musibet anında “İnnâ lillâhi ve innâ ileyhi râciûn” (Biz Allah’a aitiz ve O’na döneceğiz) demek, sabrın dile gelmiş hâlidir. Allah kimseye taşıyamayacağı yükü yüklemez; her zorlukla beraber bir kolaylık vardır.',
        ],
        ayetler: ['2:153', '2:155-157', '2:286', '94:5-6'],
        hadisler: [
          { text: 'Mü’minin hâli ne hoştur! Her hâli onun için hayırdır. Sevindirici bir şey olursa şükreder, bu onun için hayır olur. Başına bir sıkıntı gelirse sabreder, bu da onun için hayır olur.', source: 'Müslim, Zühd' },
        ],
      },
      {
        title: 'Şükür',
        paragraphs: [
          'Allah’ın nimetlerini saymaya kalksak sayamayız. Şükür; nimeti fark etmek, dille hamd etmek ve nimeti yerinde kullanmaktır. Şükredene Allah nimetini artırır.',
        ],
        ayetler: ['14:7', '16:18', '2:152'],
        hadisler: [
          { text: '(Dünya işlerinde) sizden aşağıda olana bakın, sizden yukarıda olana bakmayın. Bu, Allah’ın üzerinizdeki nimetini küçümsememeniz için daha uygundur.', source: 'Buhârî, Rikak; Müslim, Zühd' },
        ],
      },
      {
        title: 'Tevekkül ve ümit',
        paragraphs: [
          'Tevekkül, tedbiri bırakmak değil; elden gelen her şeyi yaptıktan sonra sonucu Allah’a bırakmaktır. Kim Allah’a dayanırsa Allah ona yeter.',
          'Mü’min hiçbir zaman Allah’ın rahmetinden ümidini kesmez; günahı ne kadar büyük olursa olsun tövbe kapısı açıktır.',
        ],
        ayetler: ['65:2-3', '3:159', '39:53'],
      },
    ],
    amel: [
      'Bu hafta her akşam o gün fark ettiğin üç nimeti yaz.',
      'Bir sıkıntı ya da kayıp yaşadığında “İnnâ lillâhi ve innâ ileyhi râciûn” de.',
      'Kaygılandığın bir iş için yapabileceğin tedbirleri yaz, uygula; sonra sonucu Allah’a havale et.',
      'Bir gün boyunca şikâyet cümlelerini fark et ve azaltmaya çalış.',
    ],
    questions: [
      { q: 'Bakara 153’e göre Allah kimlerle beraberdir?', options: ['Zenginlerle', 'Sabredenlerle', 'Güçlülerle', 'Çok konuşanlarla'], answer: 1, explain: '“Şüphesiz Allah sabredenlerle beraberdir.” (2:153)' },
      { q: 'Bakara 156’ya göre musibete uğrayanlar ne der?', options: ['“Bu benim şansım.”', '“Biz Allah’a aitiz ve O’na döneceğiz.”', '“Neden ben?”', '“Bir daha olmaz.”'], answer: 1, explain: '“İnnâ lillâhi ve innâ ileyhi râciûn.” (2:156)' },
      { q: 'İbrâhîm 7’ye göre şükredenlere ne vaat edilir?', options: ['Nimetin artırılması', 'Uzun ömür', 'Şöhret', 'Hiç sıkıntı yaşamamak'], answer: 0, explain: '“Şükrederseniz elbette size (nimetimi) artırırım.” (14:7)' },
      { q: 'İnşirâh 5-6’da ne vurgulanır?', options: ['Zorlukla beraber kolaylık vardır', 'Zorluk hiç bitmez', 'Kolaylık sadece âhirettedir', 'Zorluk ceza demektir'], answer: 0, explain: '94:5-6 aynı müjdeyi iki kez tekrarlar.' },
      { q: 'Bakara 286’ya göre Allah insana nasıl bir yük yükler?', options: ['Gücünün üstünde', 'Gücünün yeteceği kadar', 'Hiç yük yüklemez', 'Sadece mal yükü'], answer: 1, explain: '“Allah hiç kimseye gücünün yeteceğinden fazlasını yüklemez.” (2:286)' },
      { q: 'Müslim’deki hadise göre mü’minin hâli neden hoştur?', options: ['Hiç sıkıntı yaşamadığı için', 'Sevinçte şükrettiği, sıkıntıda sabrettiği için her hâli hayır olduğundan', 'Zengin olduğu için', 'Çok arkadaşı olduğu için'], answer: 1, explain: 'Müslim, Zühd.' },
      { q: 'Talâk 3’e göre Allah’a tevekkül edene ne olur?', options: ['Allah ona yeter', 'Hiç çalışması gerekmez', 'Her istediği hemen olur', 'Hiç hastalanmaz'], answer: 0, explain: '“Kim Allah’a tevekkül ederse O, ona yeter.” (65:3)' },
      { q: 'Tevekkülün doğru anlamı hangisidir?', options: ['Hiçbir şey yapmadan beklemek', 'Tedbiri alıp sonucu Allah’a bırakmak', 'Sadece dua etmek', 'Başkalarına güvenmek'], answer: 1, explain: 'Âl-i İmrân 159: “Karar verdiğin zaman Allah’a tevekkül et.”' },
      { q: 'Zümer 53’te ne bildirilir?', options: ['Allah’ın rahmetinden ümit kesmeyin; O bütün günahları bağışlar', 'Bazı günahlar asla affedilmez, tövbe faydasızdır', 'Ümit etmek yanlıştır', 'Sadece büyük ibadetler kabul edilir'], answer: 0, explain: '39:53 tövbe edenlere büyük bir müjdedir.' },
      { q: 'Hadise göre nimetleri küçümsememek için ne yapmalıyız?', options: ['Dünya işlerinde kendimizden aşağıdakine bakmak', 'Daima yukarıdakine bakmak', 'Kimseye bakmamak', 'Sadece zenginlerle oturmak'], answer: 0, explain: 'Buhârî ve Müslim’de geçen hadis.' },
    ],
  },

  /* ------------------------------------------------------------------ 8 */
  {
    id: 'ahlak',
    no: 8,
    title: 'Dil, Öfke ve Güzel Ahlâk',
    subtitle: 'Peygamber ahlâkıyla yaşamak',
    intro:
      'Kur’an, Peygamberimizi “yüce bir ahlâk üzere” olarak tanıtır ve onu bizim için en güzel örnek gösterir. Güzel ahlâk en çok dilde, öfke anında ve insanlara davranışta ortaya çıkar.',
    sections: [
      {
        title: 'En güzel örnek',
        paragraphs: [
          'Güzel ahlâk, dinin süsü değil özüdür. Peygamberimizin hayatı; merhamet, tevazu, adalet ve kolaylaştırıcılığın canlı bir örneğidir.',
        ],
        ayetler: ['68:4', '33:21'],
        hadisler: [
          { text: 'Sizin en hayırlılarınız, ahlâkı en güzel olanlarınızdır.', source: 'Buhârî, Menâkıb; Müslim, Fezâil' },
          { text: 'Kolaylaştırın, zorlaştırmayın; müjdeleyin, nefret ettirmeyin.', source: 'Buhârî, İlim; Müslim, Cihâd' },
        ],
      },
      {
        title: 'Dilin terbiyesi',
        paragraphs: [
          'İnsanlara güzel söz söylemek Kur’an’ın emridir. Söz, insanın kalbini gösterir: kırıcı bir söz yıllarca unutulmaz, güzel bir söz ise sadaka hükmündedir.',
        ],
        ayetler: ['2:83', '17:53'],
        hadisler: [
          { text: 'Allah’a ve âhiret gününe iman eden kimse ya hayır söylesin ya da sussun.', source: 'Buhârî, Edeb; Müslim, İman' },
          { text: 'Müslüman, dilinden ve elinden Müslümanların emin olduğu kimsedir.', source: 'Buhârî, İman; Müslim, İman' },
        ],
      },
      {
        title: 'Öfkeye hâkim olmak ve affetmek',
        paragraphs: [
          'Takva sahipleri öfkelerini yutan ve insanları affeden kimselerdir. Kötülüğe en güzel şekilde karşılık verildiğinde, düşmanlık bile dostluğa dönüşebilir.',
          'Peygamberimiz öfkelenen birine “Eûzü billâhi mine’ş-şeytâni’r-racîm” demesini tavsiye etmiştir.',
        ],
        ayetler: ['3:134', '41:34', '24:22'],
        hadisler: [
          { text: 'Güçlü kimse güreşte yenen değildir; asıl güçlü, öfke anında kendine hâkim olandır.', source: 'Buhârî, Edeb; Müslim, Birr' },
        ],
      },
      {
        title: 'Tevazu',
        paragraphs: [
          'Lokmân’ın öğütleri, insanlara karşı kibirlenmemeyi, yürüyüşte ölçülü olmayı ve sesi yükseltmemeyi öğütler. Rahmân’ın kulları yeryüzünde tevazu ile yürür; kendilerine kaba davranılınca “selâm” deyip geçerler.',
        ],
        ayetler: ['31:18-19', '25:63'],
      },
    ],
    amel: [
      'Bir gün boyunca “ya hayır söyle ya sus” kuralını uygula.',
      'Öfkelendiğinde önce sus, “Eûzü billâhi mine’ş-şeytâni’r-racîm” de ve cevap vermeyi ertele.',
      'Sana kırgınlık yaşatan birini Allah rızası için affet (Nûr 22).',
      'Evde ya da işte birine işini kolaylaştıracak bir iyilik yap.',
    ],
    questions: [
      { q: 'Kalem 4’te “Sen yüce bir ahlâk üzeresin” hitabı kime yöneliktir?', options: ['Hz. Mûsâ’ya', 'Peygamberimiz Hz. Muhammed’e', 'Hz. Lokmân’a', 'Bütün insanlara'], answer: 1, explain: '68:4.' },
      { q: 'Ahzâb 21’e göre bizim için en güzel örnek kimdir?', options: ['Resûlullah', 'Âlimler', 'Ataların tümü', 'Zenginler'], answer: 0, explain: '“Andolsun, Allah’ın Resûlünde sizin için güzel bir örnek vardır.” (33:21)' },
      { q: 'Hadise göre asıl güçlü kimdir?', options: ['Güreşte rakibini yenen', 'Öfke anında kendine hâkim olan', 'En çok malı olan', 'Sesi en yüksek olan'], answer: 1, explain: 'Buhârî ve Müslim’de geçen hadis.' },
      { q: '“Ya hayır söylesin ya sussun” hadisi kime yöneliktir?', options: ['Sadece yöneticilere', 'Allah’a ve âhiret gününe iman edene', 'Sadece çocuklara', 'Sadece âlimlere'], answer: 1, explain: 'Buhârî ve Müslim’de geçen hadis.' },
      { q: 'Âl-i İmrân 134’te takva sahiplerinin hangi özelliği anılır?', options: ['Öfkelerini yutmaları ve insanları affetmeleri', 'Çok uyumaları', 'Az yemeleri', 'Hiç konuşmamaları'], answer: 0, explain: '3:134.' },
      { q: 'Fussilet 34’e göre kötülüğe nasıl karşılık verilmelidir?', options: ['Daha büyük kötülükle', 'En güzel şekilde', 'Hiç karşılık vermeden kin tutarak', 'Başkalarına şikâyet ederek'], answer: 1, explain: 'Böylece aranızda düşmanlık bulunan kişi sıcak bir dost olur (41:34).' },
      { q: 'Lokmân 19’da ne öğütlenir?', options: ['Yürüyüşünde ölçülü ol, sesini alçalt', 'Hızlı yürü, yüksek sesle konuş', 'Hiç dışarı çıkma', 'Sadece gece yürü'], answer: 0, explain: '31:19.' },
      { q: 'Furkân 63’e göre Rahmân’ın kulları, cahiller kendilerine laf atınca ne yapar?', options: ['Aynı şekilde karşılık verir', '“Selâm” deyip geçerler', 'Kavga ederler', 'Şikâyet ederler'], answer: 1, explain: '25:63.' },
      { q: 'Peygamberimiz öfkelenen birine ne söylemesini tavsiye etmiştir?', options: ['“Eûzü billâhi mine’ş-şeytâni’r-racîm”', '“Elhamdülillâh”', '“Allâhu ekber”', 'Hiçbir şey'], answer: 0, explain: 'Öfke şeytandandır; Allah’a sığınmak öfkeyi söndürür (Buhârî, Müslim).' },
      { q: 'Nûr 22’de mü’minlere ne tavsiye edilir?', options: ['Affetmek ve hoş görmek', 'İntikam almak', 'Küsmek', 'Uzaklaşmak'], answer: 0, explain: '“Affetsinler, hoş görsünler. Allah’ın sizi bağışlamasını istemez misiniz?” (24:22)' },
    ],
  },
]

/** Tüm bölümler: 1–8 bu dosyada, 9–17 yasamEk.ts içinde. */
export const CHAPTERS: Chapter[] = [...TEMEL_BOLUMLER, ...EK_BOLUMLER, ...EK_BOLUMLER_2, ...EK_BOLUMLER_3]

export const getChapter = (id?: string) => CHAPTERS.find((c) => c.id === id)

/** "2:155-157" → { surah: 2, from: 155, to: 157 } */
export function parseRef(ref: string) {
  const [s, range] = ref.split(':')
  const [a, b] = range.split('-').map(Number)
  return { surah: Number(s), from: a, to: b ?? a }
}
