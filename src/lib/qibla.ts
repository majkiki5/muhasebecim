/** Kâbe'nin koordinatları */
export const KAABA = { lat: 21.422487, lng: 39.826206 }

const rad = (d: number) => (d * Math.PI) / 180
const deg = (r: number) => (r * 180) / Math.PI

/** Bulunulan noktadan Kâbe'ye büyük daire yönü (gerçek kuzeye göre, saat yönünde derece). */
export function qiblaBearing(lat: number, lng: number) {
  const φ1 = rad(lat)
  const φ2 = rad(KAABA.lat)
  const Δλ = rad(KAABA.lng - lng)
  const y = Math.sin(Δλ)
  const x = Math.cos(φ1) * Math.tan(φ2) - Math.sin(φ1) * Math.cos(Δλ)
  return (deg(Math.atan2(y, x)) + 360) % 360
}

/** Kâbe'ye kuş uçuşu mesafe (km) */
export function distanceToKaaba(lat: number, lng: number) {
  const R = 6371
  const dφ = rad(KAABA.lat - lat)
  const dλ = rad(KAABA.lng - lng)
  const a = Math.sin(dφ / 2) ** 2 + Math.cos(rad(lat)) * Math.cos(rad(KAABA.lat)) * Math.sin(dλ / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(a))
}

export const CITIES: { name: string; lat: number; lng: number }[] = [
  { name: 'İstanbul', lat: 41.0082, lng: 28.9784 },
  { name: 'Ankara', lat: 39.9334, lng: 32.8597 },
  { name: 'İzmir', lat: 38.4237, lng: 27.1428 },
  { name: 'Bursa', lat: 40.1885, lng: 29.061 },
  { name: 'Antalya', lat: 36.8969, lng: 30.7133 },
  { name: 'Konya', lat: 37.8746, lng: 32.4932 },
  { name: 'Adana', lat: 37.0, lng: 35.3213 },
  { name: 'Gaziantep', lat: 37.0662, lng: 37.3833 },
  { name: 'Kayseri', lat: 38.7312, lng: 35.4787 },
  { name: 'Samsun', lat: 41.2867, lng: 36.33 },
  { name: 'Trabzon', lat: 41.0027, lng: 39.7168 },
  { name: 'Erzurum', lat: 39.9043, lng: 41.2679 },
  { name: 'Diyarbakır', lat: 37.9144, lng: 40.2306 },
  { name: 'Van', lat: 38.5012, lng: 43.373 },
  { name: 'Eskişehir', lat: 39.7767, lng: 30.5206 },
  { name: 'Kocaeli', lat: 40.7654, lng: 29.9408 },
  { name: 'Sakarya', lat: 40.7569, lng: 30.3781 },
  { name: 'Denizli', lat: 37.7765, lng: 29.0864 },
  { name: 'Malatya', lat: 38.3552, lng: 38.3095 },
  { name: 'Şanlıurfa', lat: 37.1591, lng: 38.7969 },
]

export const compassLabel = (d: number) => {
  const names = ['Kuzey', 'Kuzeydoğu', 'Doğu', 'Güneydoğu', 'Güney', 'Güneybatı', 'Batı', 'Kuzeybatı']
  return names[Math.round(d / 45) % 8]
}
