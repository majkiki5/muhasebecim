import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import SurahList from './pages/SurahList'
import SurahReader from './pages/SurahReader'
import HadithHome from './pages/HadithHome'
import HadithSection from './pages/HadithSection'
import YasamHome from './pages/YasamHome'
import YasamChapter from './pages/YasamChapter'
import Dualar from './pages/Dualar'
import SahabeHome from './pages/SahabeHome'
import SahabeDetay from './pages/SahabeDetay'
import Kible from './pages/Kible'
import Ayarlar from './pages/Ayarlar'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="kuran" element={<SurahList />} />
        <Route path="kuran/:sure" element={<SurahReader />} />
        <Route path="hadis" element={<HadithHome />} />
        <Route path="hadis/:kitap/:bolum" element={<HadithSection />} />
        <Route path="yasam" element={<YasamHome />} />
        <Route path="yasam/:id" element={<YasamChapter />} />
        <Route path="sahabe" element={<SahabeHome />} />
        <Route path="sahabe/:id" element={<SahabeDetay />} />
        <Route path="dualar" element={<Dualar />} />
        <Route path="kible" element={<Kible />} />
        <Route path="ayarlar" element={<Ayarlar />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}
