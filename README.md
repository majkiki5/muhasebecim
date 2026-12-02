# Kıblenümâ — Kur'an-ı Kerîm Web Uygulaması

Kur'an-ı Kerîm (Arapça metin, 8 Türkçe meal, okunuş, sûre tefsiri, sesli okuma), Sahîh-i Buhârî ve Sahîh-i Müslim hadisleri,
"Kur'an'a Göre Yaşamak" dersleri (her bölümde 10 soruluk ödev), namaz duaları, Esmâ-ül Hüsnâ, zikir sayacı ve kıble pusulası.

React + TypeScript + Vite ile yazılmıştır. Sunucu (backend) gerektirmez; statik dosya olarak her yerde yayınlanır.

## Bölümler

| Sayfa | Adres | Açıklama |
|---|---|---|
| Ana sayfa | `/` | Günün ayeti, kaldığın yer, ilerleme |
| Kur'an | `/kuran`, `/kuran/36` | 114 sûre, birden fazla meal seçimi, okunuş, yazı boyutu, kaldığın yer, ayet kopyalama |
| Sûre tefsiri | sûre sayfasındaki "Sûre tefsiri" | 114 sûrenin adının anlamı, ana konuları ve öne çıkan ayetleri (`src/data/sureTefsir*.ts`) |
| Sesli okuma | sûre sayfası, namaz sûreleri | Ayet ayet ses (Afâsî, Husarî, Abdulbâsıt, Minşâvî), okunan ayeti takip |
| Hadis | `/hadis` | Buhârî ve Müslim: kitap kitap gezinme, numarayla bulma, kelimeyle arama, Arapça metin |
| Kur'an'a Göre Yaşamak | `/yasam` | 26 bölüm; ayetler canlı olarak mushaf verisinden gelir; 7/10 doğru ile sıradaki bölüm açılır |
| Sahâbe | `/sahabe`, `/sahabe/bilal` | 25 sahâbînin hayatı, özellikleri, Buhârî/Müslim hadisleri ve dersleri (`src/data/sahabe*.ts`) |
| Dualar | `/dualar` | Namaz duaları, namaz sûreleri, iman esasları, Esmâ-ül Hüsnâ (99 isim), namaz tesbihatı ve 10 zikir sayacı |
| Kıble | `/kible` | Konumdan kıble açısı, telefonda canlı pusula, şehir listesi |
| Ayarlar | `/ayarlar` | Mealler, okunuş, yazı boyutu, açık/koyu tema |

İlerleme ve ayarlar kullanıcının tarayıcısında (localStorage) saklanır; hesap/üyelik yoktur.

## Çalıştırma

```bash
npm install
npm run dev      # geliştirme: http://localhost:5173
npm run build    # yayın dosyaları dist/ klasörüne
npm run preview  # build'i yerelde dene
```

## Kendi alan adında yayınlama

`npm run build` sonrası oluşan **dist/** klasörünü yüklemen yeterli. Sayfa adresleri (`/kuran/36` gibi)
doğrudan açılabilsin diye her platform için yönlendirme dosyası hazır:

- **Vercel**: Projeyi GitHub'a koy, Vercel'de "Import" et. `vercel.json` hazır. Alan adını Vercel → Domains'ten bağla.
- **Netlify**: dist/ klasörünü sürükle-bırak ya da GitHub'dan bağla. `_redirects` hazır.
- **cPanel / Apache hosting**: dist/ içindekileri `public_html`'e yükle. `.htaccess` hazır.
- **Nginx**: `try_files $uri /index.html;`

> Kıble pusulası telefon sensörünü ve konumu kullandığı için site **HTTPS** üzerinden yayınlanmalı
> (Vercel/Netlify bunu otomatik yapar).

## Veri kaynakları

Tüm içerik kullanıcının tarayıcısından şu açık API'lerden çekilir:

- Kur'an metni (Hafs, Osmanlı hattı), mealler, okunuş: [alquran.cloud](https://alquran.cloud)
- Ses kayıtları: [Islamic Network CDN](https://alquran.cloud/cdn)
- Buhârî ve Müslim (Türkçe + Arapça): [hadith-api](https://github.com/fawazahmed0/hadith-api) (jsDelivr CDN)

## İçeriği düzenleme

- **Meal listesi**: `src/data/quranMeta.ts` → `MEALS`
- **Sûre tefsirleri**: `src/data/sureTefsir1.ts`, `sureTefsir2.ts`, `sureTefsir3.ts`
- **Esmâ-ül Hüsnâ**: `src/data/esma.ts`; **zikirler**: `src/data/zikirler.ts`
- **Kur'an'a Göre Yaşamak bölümleri ve soruları**: `src/data/yasam.ts` (1–8), `yasamEk.ts` (9–17), `yasamEk2.ts` (18–22), `yasamEk3.ts` (23–26)
  Yeni bölüm eklemek için `CHAPTERS` dizisine aynı yapıda bir nesne ekle. Ayetleri `"2:255"` ya da
  `"2:285-286"` biçiminde yaz; metin ve meal otomatik gelir. Şıklar ekranda otomatik karıştırılır.
- **Dualar**: `src/data/dualar.ts`
- **Hadis kitap adları**: `src/data/hadithBooks.ts`

## Yayından önce dikkat

1. **İçerik kontrolü**: "Kur'an'a Göre Yaşamak" metinleri, soruları ve dua okunuşları bir taslaktır;
   herkese açık yayından önce ehil bir hocaya okutulmalıdır.
2. **Telif**: Diyanet, Süleyman Ateş vb. mealler ve hadislerin Türkçe tercümeleri telifli eserlerdir.
   Uygulama bunları kopyalamaz, açık API'lerden canlı gösterir; yine de geniş kitleye/ticari yayında
   ilgili yayınevlerinden izin almak doğru olur. Elmalılı Hamdi Yazır meali telif süresi dolmuş bir eserdir.
3. Müslim'in Türkçe metni taranmış (OCR) bir tercümeden geldiği için yer yer yazım hataları içerebilir.
