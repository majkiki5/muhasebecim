/**
 * Ahmet Deniz'in seslendirdiği Prof. Dr. Hamdi Döndüren meali (Hasenat kanalı, YouTube).
 * Tek parça video; sûrelerin başlangıç zamanları video açıklamasından alınmıştır.
 * Kanal açıklaması: "Hiçbir hakkı mahfuz değildir" — video YouTube'un kendi oynatıcısıyla gömülür, ses indirilmez.
 */
export const SESLI_MEAL = {
  videoId: 'yNyp4FKyF28',
  okuyan: 'Ahmet Deniz',
  meal: 'Prof. Dr. Hamdi Döndüren',
  kanal: 'Hasenat',
  url: 'https://www.youtube.com/watch?v=yNyp4FKyF28',
}

const T = `00:00 00:45 01:40:31 02:39:22 03:41:02 04:27:23 05:17:22 06:11:02 06:31:00 07:11:57
07:41:25 08:14:09 08:44:13 08:58:35 09:11:55 09:23:39 09:51:54 10:15:41 10:40:18 10:56:15
11:17:55 11:37:05 11:56:03 12:12:25 12:32:09 12:46:02 13:07:29 13:25:22 13:46:04 14:01:32
14:14:04 14:23:00 14:28:57 14:48:44 15:02:25 15:14:31 15:26:32 15:41:58 15:54:52 16:13:00
16:32:04 16:44:48 16:57:58 17:11:57 17:17:48 17:25:27 17:35:09 17:44:06 17:52:56 17:58:31
18:04:51 18:11:13 18:16:20 18:21:51 18:28:46 18:35:31 18:42:13 18:51:31 18:59:04 19:06:28
19:12:13 19:15:36 19:18:21 19:21:26 19:26:04 19:30:26 19:34:42 19:40:17 19:45:41 19:50:09
19:53:53 19:57:37 20:02:13 20:05:37 20:09:53 20:12:53 20:17:05 20:20:44 20:23:53 20:27:22
20:29:52 20:31:44 20:33:08 20:36:05 20:38:02 20:39:57 20:41:16 20:42:37 20:44:18 20:46:48
20:48:13 20:49:30 20:51:12 20:52:09 20:52:51 20:53:32 20:55:06 20:55:46 20:57:24 20:58:16
20:59:03 20:59:48 21:00:32 21:00:59 21:01:52 21:02:20 21:02:49 21:03:23 21:03:49 21:04:26
21:04:54 21:05:24 21:05:48 21:06:19`

const toSec = (t: string) => t.split(':').map(Number).reduce((a, b) => a * 60 + b, 0)

/** Her sûrenin videodaki başlangıç saniyesi (indeks 0 = Fâtiha) */
export const SURE_BASLANGIC: number[] = T.split(/\s+/).map(toSec)

/** Sûrenin [başlangıç, bitiş] saniyesi; Nâs için bitiş videonun sonudur (undefined) */
export function sureAraligi(surah: number): [number, number | undefined] {
  return [SURE_BASLANGIC[surah - 1], SURE_BASLANGIC[surah]]
}
