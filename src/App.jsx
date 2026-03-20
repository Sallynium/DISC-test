import { useState, useRef } from 'react'
import { questions } from './data/questions'
import { isAllValid, calcScores } from './utils/scoring'
import Header from './components/Header'
import QuestionCard from './components/QuestionCard'
import SubmitButton from './components/SubmitButton'
import ResultsPage from './components/ResultsPage'

export default function App() {
  const [answers, setAnswers] = useState({})
  const [view, setView] = useState('assessment') // 'assessment' | 'results'
  const resultsRef = useRef(null)

  function handleChange(groupId, key, value) {
    setAnswers(prev => ({
      ...prev,
      [groupId]: { ...(prev[groupId] ?? {}), [key]: value },
    }))
  }

  function handleSubmit() {
    setView('results')
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  function handleReset() {
    setAnswers({})
    setView('assessment')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const allValid = isAllValid(answers, questions)
  const scores = view === 'results' ? calcScores(answers) : null

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F9F7F2' }}>
      <Header />
      <main className="max-w-2xl mx-auto px-4 pb-16">
        {questions.map(q => (
          <QuestionCard
            key={q.id}
            question={q}
            groupAnswers={answers[q.id] ?? {}}
            onChange={(key, value) => handleChange(q.id, key, value)}
          />
        ))}
        <SubmitButton disabled={!allValid} onClick={handleSubmit} />
        {view === 'results' && scores && (
          <div ref={resultsRef}>
            <ResultsPage scores={scores} onReset={handleReset} />
          </div>
        )}
      </main>
    </div>
  )
}
