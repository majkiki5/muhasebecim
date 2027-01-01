import { useCallback, useEffect, useRef, useState } from 'react'
import { CITIES, compassLabel, distanceToKaaba, qiblaBearing } from '../lib/qibla'
import { useStored } from '../lib/storage'

interface Place {
  lat: number
  lng: number
  label: string
}

type SensorState = 'idle' | 'active' | 'denied' | 'unsupported'

interface IOSOrientationEvent extends DeviceOrientationEvent {
  webkitCompassHeading?: number
}

/** Açılar arasında en kısa farkı verir (-180..180) */
const angleDiff = (a: number, b: number) => ((a - b + 540) % 360) - 180

export default function Kible() {
  const [place, setPlace] = useStored<Place | null>('qiblaPlace', null)
  const [locErr, setLocErr] = useState<string | null>(null)
  const [locating, setLocating] = useState(false)
  const [heading, setHeading] = useState<number | null>(null)
  const [sensor, setSensor] = useState<SensorState>('idle')
  const smooth = useRef<number | null>(null)
  const aligned = useRef(false)

  const bearing = place ? qiblaBearing(place.lat, place.lng) : null

  const locate = () => {
    if (!('geolocation' in navigator)) {
      setLocErr('Tarayıcın konum özelliğini desteklemiyor. Aşağıdan şehir seç.')
      return
    }
    setLocating(true)
    setLocErr(null)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPlace({ lat: pos.coords.latitude, lng: pos.coords.longitude, label: 'Bulunduğun konum' })
        setLocating(false)
      },
      (err) => {
        setLocating(false)
        setLocErr(
          err.code === err.PERMISSION_DENIED
            ? 'Konum izni verilmedi. Tarayıcı ayarlarından izin verebilir ya da aşağıdan şehir seçebilirsin.'
            : 'Konum alınamadı. Aşağıdan şehir seçebilirsin.',
        )
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 600000 },
    )
  }

  const onOrientation = useCallback((e: Event) => {
    const ev = e as IOSOrientationEvent
    let h: number | null = null
    if (typeof ev.webkitCompassHeading === 'number') h = ev.webkitCompassHeading
    else if (ev.absolute && ev.alpha != null) h = (360 - ev.alpha) % 360
    if (h == null) return
    // Ekran döndürülmüşse düzelt
    const screenAngle = (screen.orientation?.angle ?? 0) as number
    h = (h + screenAngle) % 360
    // Yumuşatma (açısal low-pass)
    const prev = smooth.current
    const next = prev == null ? h : (prev + angleDiff(h, prev) * 0.25 + 360) % 360
    smooth.current = next
    setHeading(next)
    setSensor('active')
  }, [])

  const startCompass = async () => {
    const DOE = window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<'granted' | 'denied'> } | undefined
    if (!DOE) {
      setSensor('unsupported')
      return
    }
    try {
      if (typeof DOE.requestPermission === 'function') {
        const r = await DOE.requestPermission()
        if (r !== 'granted') {
          setSensor('denied')
          return
        }
      }
    } catch {
      setSensor('denied')
      return
    }
    const evName = 'ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation'
    window.addEventListener(evName, onOrientation, true)
    // Sensör hiç veri göndermezse (masaüstü) bildir
    setTimeout(() => setSensor((s) => (s === 'active' ? s : 'unsupported')), 2500)
  }

  useEffect(
    () => () => {
      window.removeEventListener('deviceorientationabsolute', onOrientation, true)
      window.removeEventListener('deviceorientation', onOrientation, true)
    },
    [onOrientation],
  )

  const diff = bearing != null && heading != null ? angleDiff(bearing, heading) : null
  const isAligned = diff != null && Math.abs(diff) < 5

  useEffect(() => {
    if (isAligned && !aligned.current) navigator.vibrate?.([40, 60, 40])
    aligned.current = isAligned
  }, [isAligned])

  const dialRotation = heading != null ? -heading : 0

  return (
    <div className="page qibla">
      <header className="page-head">
        <h1>Kıble Pusulası</h1>
        <p className="muted">Bulunduğun yerden Kâbe-i Muazzama’nın yönü</p>
      </header>

      {!place && (
        <section className="card center">
          <p>Kıble yönünü hesaplamak için konumuna ihtiyaç var. Konum yalnızca telefonunda kullanılır, hiçbir yere gönderilmez.</p>
          <button className="btn btn-primary" onClick={locate} disabled={locating}>
            {locating ? 'Konum alınıyor…' : 'Konumumu kullan'}
          </button>
        </section>
      )}

      {locErr && <p className="note">{locErr}</p>}

      {place && bearing != null && (
        <>
          <div className={`compass ${isAligned ? 'aligned' : ''}`}>
            <div className="compass-pointer" aria-hidden />
            <div className="compass-dial" style={{ transform: `rotate(${dialRotation}deg)` }}>
              {Array.from({ length: 72 }).map((_, i) => (
                <span key={i} className={`tick ${i % 18 === 0 ? 'major' : i % 2 === 0 ? 'mid' : ''}`} style={{ transform: `rotate(${i * 5}deg)` }} />
              ))}
              {['K', 'D', 'G', 'B'].map((l, i) => (
                <span key={l} className={`cardinal ${l === 'K' ? 'north' : ''}`} style={{ transform: `rotate(${i * 90}deg) translateY(-118px) rotate(${-i * 90 - dialRotation}deg)` }}>
                  {l}
                </span>
              ))}
              <div className="qibla-needle" style={{ transform: `rotate(${bearing}deg)` }}>
                <span className="kaaba" style={{ transform: `rotate(${-bearing - dialRotation}deg)` }}>🕋</span>
              </div>
            </div>
            <div className="compass-center">
              <strong>{Math.round(bearing)}°</strong>
              <small>{compassLabel(bearing)}</small>
            </div>
          </div>

          <div className="qibla-status">
            {sensor === 'active' && diff != null ? (
              isAligned ? (
                <p className="ok">Kıbleye dönüksün ✓</p>
              ) : (
                <p>
                  {Math.abs(Math.round(diff))}° {diff > 0 ? 'sağa' : 'sola'} dön
                </p>
              )
            ) : (
              <p className="muted">
                Pusula kapalı: Telefonunun üst kenarını <strong>kuzeye</strong> çevirirsen, 🕋 işareti kıbleyi gösterir.
                Kıble, kuzeyden saat yönünde <strong>{Math.round(bearing)}°</strong>.
              </p>
            )}
          </div>

          <div className="row center gap">
            {sensor !== 'active' && (
              <button className="btn btn-primary" onClick={startCompass}>Pusulayı başlat</button>
            )}
            <button className="btn btn-ghost" onClick={locate} disabled={locating}>{locating ? 'Alınıyor…' : 'Konumu yenile'}</button>
          </div>

          {sensor === 'denied' && <p className="note">Hareket ve yön sensörüne izin verilmedi. iPhone’da Ayarlar → Safari → Hareket ve Yönelim erişimini açabilirsin.</p>}
          {sensor === 'unsupported' && <p className="note">Bu cihazda pusula sensörü bulunamadı (bilgisayarlarda genellikle yoktur). Telefonundan açmayı dene.</p>}

          <dl className="facts">
            <div><dt>Konum</dt><dd>{place.label}</dd></div>
            <div><dt>Kıble açısı</dt><dd>{bearing.toFixed(1)}° ({compassLabel(bearing)})</dd></div>
            <div><dt>Kâbe’ye uzaklık</dt><dd>{Math.round(distanceToKaaba(place.lat, place.lng)).toLocaleString('tr-TR')} km</dd></div>
          </dl>
        </>
      )}

      <section className="card">
        <label className="field">
          <span>Ya da şehir seç</span>
          <select
            value={CITIES.find((c) => c.name === place?.label)?.name ?? ''}
            onChange={(e) => {
              const c = CITIES.find((x) => x.name === e.target.value)
              if (c) setPlace({ lat: c.lat, lng: c.lng, label: c.name })
            }}
          >
            <option value="" disabled>Şehir seç…</option>
            {CITIES.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
          </select>
        </label>
      </section>

      <p className="note">
        Doğru sonuç için telefonu yere paralel tut, metal eşyalardan ve elektronik cihazlardan uzaklaş. Gerekirse
        telefonu havada “8” çizerek pusulayı kalibre et. Pusulalar manyetik kuzeyi gösterir; Türkiye’de bu fark
        birkaç derecedir.
      </p>
    </div>
  )
}
