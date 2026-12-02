import { MEALS } from '../data/quranMeta'
import { LISTEN_MODES, RECITERS, ttsAvailable } from '../lib/audio'
import { DEFAULT_SETTINGS, useSettings, writeStore } from '../lib/storage'

export default function Ayarlar() {
  const [s, set] = useSettings()

  const toggle = (id: string) =>
    set((p) => {
      const next = p.meals.includes(id) ? p.meals.filter((m) => m !== id) : [...p.meals, id]
      return { ...p, meals: next.length ? next : p.meals }
    })

  return (
    <div className="page">
      <header className="page-head">
        <h1>Ayarlar</h1>
      </header>

      <section className="card stack-sm">
        <h2>Gösterilecek mealler</h2>
        <p className="muted small">İlk seçtiğin meal, “Kur’an’a Göre Yaşamak” bölümlerindeki ayetlerde de kullanılır.</p>
        <div className="chips">
          {MEALS.map((m) => (
            <button key={m.id} className={`chip ${s.meals.includes(m.id) ? 'on' : ''}`} onClick={() => toggle(m.id)} aria-pressed={s.meals.includes(m.id)}>
              {m.name}
            </button>
          ))}
        </div>
      </section>

      <section className="card stack-sm">
        <h2>Okuma</h2>
        <label className="toggle">
          <input type="checkbox" checked={s.showTransliteration} onChange={(e) => set((p) => ({ ...p, showTransliteration: e.target.checked }))} />
          Ayetlerin Türkçe okunuşunu göster
        </label>
        <label className="field">
          <span>Arapça yazı boyutu: {s.arabicSize}px</span>
          <input type="range" min={20} max={52} step={2} value={s.arabicSize} onChange={(e) => set((p) => ({ ...p, arabicSize: Number(e.target.value) }))} />
        </label>
        <p className="arabic" lang="ar" dir="rtl" style={{ fontSize: s.arabicSize }}>ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ</p>
      </section>

      <section className="card stack-sm">
        <h2>Sesli okuma</h2>
        <label className="field">
          <span>Kâri (okuyan hâfız)</span>
          <select value={s.reciter} onChange={(e) => set((p) => ({ ...p, reciter: e.target.value }))}>
            {RECITERS.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </label>
        <label className="field">
          <span>Ne dinlensin?</span>
          <select value={s.listenMode} onChange={(e) => set((p) => ({ ...p, listenMode: e.target.value as typeof p.listenMode }))}>
            {LISTEN_MODES.map((m) => <option key={m.id} value={m.id}>{m.id === 'artr' ? 'Arapça + Türkçe (her ayette önce Arapça, sonra meal)' : m.id === 'tr' ? 'Yalnız Türkçe meal' : 'Yalnız Arapça'}</option>)}
          </select>
        </label>
        <label className="field">
          <span>Türkçe meal sesi</span>
          <select value={s.trSource} onChange={(e) => set((p) => ({ ...p, trSource: e.target.value as typeof p.trSource }))}>
            <option value="ahmet">Ahmet Deniz’in sesi — Hamdi Döndüren meali (YouTube, sûre sûre)</option>
            <option value="vakfi">Seslendirilmiş kayıt — Diyanet Vakfı meali (ayet ayet)</option>
            <option value="tts" disabled={!ttsAvailable()}>Telefonun Türkçe sesi — okuduğun ilk meal</option>
          </select>
        </label>
        <p className="muted small">
          Seslendirilmiş kayıt gerçek bir insan sesidir ama yalnızca Diyanet Vakfı meali için vardır. Başka bir meali
          dinlemek istersen “Telefonun Türkçe sesi”ni seç; sûre sayfasında ilk sıradaki meal, telefonun Türkçe sesiyle okunur.
          Kayıt yüklenemezse uygulama otomatik olarak telefonun sesine geçer. Ahmet Deniz’in kaydı YouTube’daki tek parça
          videodan sûre sûre çalınır; yalnız “Türkçe” modunda kullanılır, ayet takibi yapılamaz. “Arapça + Türkçe” modunda
          ayet ayet ilerlemek için Diyanet Vakfı kaydı kullanılır.
        </p>
        <label className="toggle">
          <input type="checkbox" checked={s.autoScroll} onChange={(e) => set((p) => ({ ...p, autoScroll: e.target.checked }))} />
          Dinlerken okunan ayeti takip et (sayfayı kaydır)
        </label>
      </section>

      <section className="card stack-sm">
        <h2>Görünüm</h2>
        <div className="segmented sm">
          {(['auto', 'light', 'dark'] as const).map((t) => (
            <button key={t} className={s.theme === t ? 'on' : ''} onClick={() => set((p) => ({ ...p, theme: t }))}>
              {t === 'auto' ? 'Otomatik' : t === 'light' ? 'Açık' : 'Koyu'}
            </button>
          ))}
        </div>
      </section>

      <section className="card stack-sm">
        <h2>Veriler</h2>
        <p className="muted small">İlerlemen ve ayarların yalnızca bu cihazda saklanır.</p>
        <button
          className="btn btn-ghost"
          onClick={() => {
            if (!window.confirm('Ayarlar, kaldığın yer ve bölüm ilerlemen silinsin mi?')) return
            writeStore('settings', DEFAULT_SETTINGS)
            writeStore('quiz', {})
            writeStore('amel', {})
            writeStore('lastRead', null)
          }}
        >
          İlerlemeyi sıfırla
        </button>
      </section>

      <section className="card stack-sm">
        <h2>Kaynaklar</h2>
        <ul className="sources">
          <li>Kur’an metni, mealler ve okunuş: <a href="https://alquran.cloud" target="_blank" rel="noreferrer">alquran.cloud</a></li>
          <li>Ses kayıtları: <a href="https://alquran.cloud/cdn" target="_blank" rel="noreferrer">Islamic Network CDN</a></li>
          <li>Sûre tefsir özetleri: Kıblenümâ için hazırlanmıştır (hoca kontrolü önerilir)</li>
          <li>Buhârî ve Müslim: <a href="https://github.com/fawazahmed0/hadith-api" target="_blank" rel="noreferrer">hadith-api</a></li>
        </ul>
      </section>
    </div>
  )
}
