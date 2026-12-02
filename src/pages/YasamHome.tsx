import { Link } from 'react-router-dom'
import { CHAPTERS } from '../data/yasam'
import { useStored } from '../lib/storage'
import type { QuizProgress } from './Home'
import { IconCheck } from '../components/Icons'

export function isUnlocked(progress: QuizProgress, index: number) {
  return index === 0 || !!progress[CHAPTERS[index - 1].id]?.done
}

export default function YasamHome() {
  const [progress] = useStored<QuizProgress>('quiz', {})
  const done = CHAPTERS.filter((c) => progress[c.id]?.done).length

  return (
    <div className="page">
      <header className="page-head">
        <h1>Kur’an’a Göre Yaşamak</h1>
        <p className="lead">
          İslâm ile doğru yaşamanın ne demek olduğunu bölüm bölüm, ayet ve sahih hadislerle öğren. Her bölümün sonunda
          10 soruluk bir ödev var; en az 7 doğru yapınca sıradaki bölüm açılır.
        </p>
        <div className="progress lg" aria-label={`${done} / ${CHAPTERS.length} bölüm tamamlandı`}>
          <div style={{ width: `${(done / CHAPTERS.length) * 100}%` }} />
        </div>
        <p className="muted small">{done} / {CHAPTERS.length} bölüm tamamlandı</p>
      </header>

      <ol className="chapter-list">
        {CHAPTERS.map((c, i) => {
          const p = progress[c.id]
          const open = isUnlocked(progress, i)
          const body = (
            <>
              <span className={`chapter-no ${p?.done ? 'done' : ''}`}>{p?.done ? <IconCheck size={18} /> : c.no}</span>
              <span className="grow">
                <strong>{c.title}</strong>
                <small className="muted">{c.subtitle}</small>
              </span>
              <span className="muted small">{open ? (p ? `En iyi: ${p.best}/10` : 'Başla →') : '🔒'}</span>
            </>
          )
          return (
            <li key={c.id}>
              {open ? (
                <Link to={`/yasam/${c.id}`} className="chapter-item">{body}</Link>
              ) : (
                <div className="chapter-item locked" aria-disabled>{body}</div>
              )}
            </li>
          )
        })}
      </ol>

      <p className="note">
        Bu bölümlerdeki açıklamalar Kur’an ayetlerine ve Buhârî ile Müslim’deki hadislere dayanılarak hazırlanmıştır.
        Fıkhî bir konuda tereddüt ettiğinde güvendiğin bir hocaya ya da Diyanet’in Alo 190 hattına danışabilirsin.
      </p>
    </div>
  )
}
