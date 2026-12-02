import { useEffect } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { player, usePlayer } from '../lib/audio'
import YouTubeMealPanel from './YouTubeMeal'
import { useSettings } from '../lib/storage'
import { IconBook, IconClose, IconCompass, IconHands, IconHome, IconNextTrack, IconPath, IconPause, IconPeople, IconPlay, IconPrev, IconScroll, IconSettings } from './Icons'

const NAV = [
  { to: '/', label: 'Ana Sayfa', icon: IconHome, end: true },
  { to: '/kuran', label: 'Kur’an', icon: IconBook },
  { to: '/hadis', label: 'Hadis', icon: IconScroll },
  { to: '/yasam', label: 'Yaşam', icon: IconPath },
  { to: '/sahabe', label: 'Sahâbe', icon: IconPeople },
  { to: '/dualar', label: 'Dualar', icon: IconHands },
  { to: '/kible', label: 'Kıble', icon: IconCompass },
]

export default function Layout() {
  const [settings] = useSettings()
  const { pathname } = useLocation()

  useEffect(() => {
    const root = document.documentElement
    if (settings.theme === 'auto') root.removeAttribute('data-theme')
    else root.setAttribute('data-theme', settings.theme)
  }, [settings.theme])

  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="shell">
      <header className="topbar">
        <NavLink to="/" className="brand" aria-label="Ana sayfa">
          <img src="/favicon.svg" alt="" width={30} height={30} />
          <span>Kıblenümâ</span>
        </NavLink>
        <nav className="topnav" aria-label="Ana menü">
          {NAV.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end}>
              {label}
            </NavLink>
          ))}
        </nav>
        <NavLink to="/ayarlar" className="icon-btn" aria-label="Ayarlar">
          <IconSettings />
        </NavLink>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <MiniPlayer />
      <YouTubeMealPanel />
      <nav className="bottomnav" aria-label="Alt menü">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end}>
            <Icon size={22} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

/** Okuma sürerken her sayfada altta sabit duran çalar; sayfayı kaydırınca da yanında kalır. */
function MiniPlayer() {
  const ps = usePlayer()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  useEffect(() => {
    document.body.classList.toggle('has-player', !!ps.owner)
  }, [ps.owner])
  if (!ps.owner) return null
  const t = ps.queue[ps.index]
  const ayah = t?.key.includes(':') ? t.key.split(':')[1] : null

  // Başlığa dokununca okunan ayete git
  const goto = () => {
    if (!ps.owner?.startsWith('surah:')) return
    const surahPath = `/kuran/${ps.owner.slice(6)}`
    if (pathname === surahPath) {
      if (ayah) document.getElementById(`a${ayah}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
    } else navigate(`${surahPath}${ayah ? `#a${ayah}` : ''}`)
  }

  return (
    <div className="mini-player" role="region" aria-label="Sesli okuma">
      <button className="mp-title" onClick={goto} title="Okunan ayete git">
        <span className="mp-now">{ps.loading ? 'Yükleniyor…' : ps.playing ? 'Okunuyor' : 'Duraklatıldı'}</span>
        <span className="mp-name">{t?.title}</span>
      </button>
      <div className="mp-ctl">
        <button onClick={player.prev} aria-label="Önceki ayet"><IconPrev size={20} /></button>
        <button className="mp-main" onClick={() => (ps.playing ? player.pause() : player.resume())} aria-label={ps.playing ? 'Duraklat' : 'Devam'}>
          {ps.playing ? <IconPause size={22} /> : <IconPlay size={22} />}
        </button>
        <button onClick={player.next} aria-label="Sonraki ayet"><IconNextTrack size={20} /></button>
        <button onClick={player.stop} aria-label="Okumayı kapat"><IconClose size={18} /></button>
      </div>
      {ps.error && <span className="mp-err">{ps.error}</span>}
    </div>
  )
}
