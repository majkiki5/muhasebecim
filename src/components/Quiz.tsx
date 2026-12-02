import { useMemo, useState } from 'react'
import type { Question } from '../data/yasam'

export const PASS = 7

interface Props {
  questions: Question[]
  onFinish: (score: number) => void
}

/** Şıkları soru metnine göre sabit (her açılışta aynı) ama karışık sırada gösterir. */
function shuffleQuestion(q: Question): Question {
  let seed = 0
  for (const ch of q.q) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0
  const idx = q.options.map((_, i) => i)
  for (let i = idx.length - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) >>> 0
    const j = seed % (i + 1)
    ;[idx[i], idx[j]] = [idx[j], idx[i]]
  }
  return { ...q, options: idx.map((i) => q.options[i]), answer: idx.indexOf(q.answer) }
}

export default function Quiz({ questions: raw, onFinish }: Props) {
  const questions = useMemo(() => raw.map(shuffleQuestion), [raw])
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null))
  const [checked, setChecked] = useState(false)

  const score = answers.reduce<number>((acc, a, i) => acc + (a === questions[i].answer ? 1 : 0), 0)
  const answered = answers.filter((a) => a != null).length

  const submit = () => {
    setChecked(true)
    onFinish(score)
    requestAnimationFrame(() => document.getElementById('quiz-result')?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
  }

  const reset = () => {
    setAnswers(questions.map(() => null))
    setChecked(false)
    document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="quiz" id="quiz">
      {questions.map((q, i) => {
        const a = answers[i]
        return (
          <fieldset key={i} className={`card q ${checked ? (a === q.answer ? 'right' : 'wrong') : ''}`}>
            <legend>
              <span className="q-no">{i + 1}</span> {q.q}
            </legend>
            <div className="options">
              {q.options.map((opt, j) => {
                const cls = checked ? (j === q.answer ? 'opt correct' : j === a ? 'opt incorrect' : 'opt') : a === j ? 'opt selected' : 'opt'
                return (
                  <label key={j} className={cls}>
                    <input
                      type="radio"
                      name={`q${i}`}
                      checked={a === j}
                      disabled={checked}
                      onChange={() => setAnswers((prev) => prev.map((x, k) => (k === i ? j : x)))}
                    />
                    <span>{opt}</span>
                  </label>
                )
              })}
            </div>
            {checked && <p className="explain">{a === q.answer ? '✓ Doğru. ' : '✗ '}{q.explain}</p>}
          </fieldset>
        )
      })}

      {!checked ? (
        <button className="btn btn-primary wide" onClick={submit} disabled={answered < questions.length}>
          {answered < questions.length ? `${questions.length - answered} soru kaldı` : 'Cevapları kontrol et'}
        </button>
      ) : (
        <div id="quiz-result" className={`card result ${score >= PASS ? 'pass' : 'fail'}`}>
          <div className="score">{score}/{questions.length}</div>
          <p>
            {score >= PASS
              ? score === questions.length
                ? 'Mâşâallah, hepsi doğru! Bir sonraki bölüm açıldı.'
                : 'Tebrikler, bölümü tamamladın. Bir sonraki bölüm açıldı.'
              : `Bölümü geçmek için en az ${PASS} doğru gerekiyor. Metni bir kez daha okuyup tekrar dene.`}
          </p>
          <button className="btn btn-ghost" onClick={reset}>Tekrar çöz</button>
        </div>
      )}
    </div>
  )
}
