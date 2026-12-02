import { Link, Navigate, useParams } from 'react-router-dom'
import { CHAPTERS, getChapter } from '../data/yasam'
import { useStored } from '../lib/storage'
import AyetCard from '../components/AyetCard'
import Quiz, { PASS } from '../components/Quiz'
import { IconBack, IconNext } from '../components/Icons'
import type { QuizProgress } from './Home'
import { isUnlocked } from './YasamHome'

export default function YasamChapter() {
  const { id } = useParams()
  const chapter = getChapter(id)
  const [progress, setProgress] = useStored<QuizProgress>('quiz', {})
  const [amel, setAmel] = useStored<Record<string, boolean>>('amel', {})

  if (!chapter) return <Navigate to="/yasam" replace />
  const index = CHAPTERS.indexOf(chapter)
  if (!isUnlocked(progress, index)) return <Navigate to="/yasam" replace />

  const next = CHAPTERS[index + 1]
  const p = progress[chapter.id]

  const finish = (score: number) =>
    setProgress((prev) => {
      const old = prev[chapter.id]
      return { ...prev, [chapter.id]: { best: Math.max(score, old?.best ?? 0), done: !!old?.done || score >= PASS } }
    })

  return (
    <article className="page lesson">
      <Link to="/yasam" className="back-link"><IconBack size={18} /> Tüm bölümler</Link>
      <header className="page-head">
        <div className="eyebrow">{chapter.no}. Bölüm</div>
        <h1>{chapter.title}</h1>
        <p className="muted">{chapter.subtitle}</p>
      </header>

      <p className="lead">{chapter.intro}</p>

      {chapter.sections.map((s, i) => (
        <section key={i} className="lesson-section">
          <h2>{s.title}</h2>
          {s.paragraphs.map((t, j) => <p key={j}>{t}</p>)}
          {s.ayetler?.map((r) => <AyetCard key={r} refStr={r} />)}
          {s.hadisler?.map((h, j) => (
            <figure key={j} className="hadis-quote">
              <blockquote>“{h.text}”</blockquote>
              <figcaption>{h.source}</figcaption>
            </figure>
          ))}
        </section>
      ))}

      <section className="card amel">
        <h2>Bu hafta uygula</h2>
        <ul>
          {chapter.amel.map((t, i) => {
            const key = `${chapter.id}:${i}`
            return (
              <li key={key}>
                <label>
                  <input type="checkbox" checked={!!amel[key]} onChange={(e) => setAmel((a) => ({ ...a, [key]: e.target.checked }))} />
                  <span>{t}</span>
                </label>
              </li>
            )
          })}
        </ul>
      </section>

      <section>
        <h2 className="section-title">Ödev: 10 soru</h2>
        {p && <p className="muted small">Önceki en iyi sonucun: {p.best}/10 {p.done ? '· Tamamlandı ✓' : ''}</p>}
        <Quiz key={chapter.id} questions={chapter.questions} onFinish={finish} />
      </section>

      {next && progress[chapter.id]?.done && (
        <Link to={`/yasam/${next.id}`} className="card continue">
          <div>
            <div className="eyebrow">Sıradaki bölüm</div>
            <strong>{next.no}. {next.title}</strong>
          </div>
          <IconNext />
        </Link>
      )}
    </article>
  )
}
