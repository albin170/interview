import { useState, useEffect, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import VoiceInput from '../components/VoiceInput'
import FeedbackPanel from '../components/FeedbackPanel'
import { getQuestion, submitAnswer } from '../services/api'
import styles from './Interview.module.css'

const ROLE_LABELS = {
  frontend:      '🎨 Frontend',
  backend:       '⚙️ Backend',
  data_science:  '📊 Data Science',
  system_design: '🏗️ System Design',
  behavioral:    '🤝 Behavioral',
}

const DIFF_LABELS = { easy: '🟢 Easy', medium: '🟡 Medium', hard: '🔴 Hard' }

export default function Interview() {
  const { state } = useLocation()
  const navigate  = useNavigate()
  const session   = state?.session

  const [question,    setQuestion]    = useState(null)
  const [answer,      setAnswer]      = useState('')
  const [evaluation,  setEvaluation]  = useState(null)
  const [loading,     setLoading]     = useState(false)
  const [submitting,  setSubmitting]  = useState(false)
  const [error,       setError]       = useState(null)

  const fetchQuestion = useCallback(async () => {
    setLoading(true)
    setError(null)
    setEvaluation(null)
    setAnswer('')
    try {
      const q = await getQuestion(session.session_id)
      setQuestion(q)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to load question.')
    } finally {
      setLoading(false)
    }
  }, [session?.session_id])

  useEffect(() => {
    if (!session) { navigate('/'); return }
    fetchQuestion()
  }, [session, navigate, fetchQuestion])

  const handleSubmit = async () => {
    if (!answer.trim()) return
    setSubmitting(true)
    setError(null)
    try {
      const result = await submitAnswer({
        session_id:  session.session_id,
        question_id: question.question_id,
        answer,
      })
      setEvaluation(result)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to evaluate answer.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleNext = () => {
    if (evaluation?.is_complete) {
      navigate('/results', { state: { sessionId: session.session_id } })
    } else {
      fetchQuestion()
    }
  }

  if (!session) return null

  const progress = question
    ? ((question.question_number - 1) / session.total_questions) * 100
    : 0

  return (
    <div className={styles.page}>
      {/* ── Top bar ── */}
      <header className={styles.topBar}>
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/')} id="back-home-btn">
          ← Home
        </button>
        <div className={styles.meta}>
          <span className="badge badge-purple">{ROLE_LABELS[session.role]}</span>
          <span className="badge badge-teal">{DIFF_LABELS[session.difficulty]}</span>
        </div>
        <div className={styles.questionCounter}>
          {question ? `Q${question.question_number} / ${session.total_questions}` : '—'}
        </div>
      </header>

      {/* ── Progress bar ── */}
      <div className={styles.progressWrapper}>
        <div className="progress-track" style={{ flex: 1 }}>
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* ── Main split layout ── */}
      <main className={styles.main}>

        {/* ── Left: Question panel ── */}
        <div className={styles.leftPanel}>
          {loading && (
            <div className={styles.loadingState}>
              <div className="spinner" />
              <span>Loading question…</span>
            </div>
          )}

          {!loading && question && (
            <div className={`${styles.questionCard} fade-in-up`}>
              <div className={styles.questionMeta}>
                <span className="badge badge-purple">Question {question.question_number}</span>
                <span className="badge badge-teal">{question.category}</span>
              </div>
              <h2 className={styles.questionText}>{question.question}</h2>

              <div className={styles.answerSection}>
                <div className={styles.answerHeader}>
                  <label htmlFor="answer-input" className={styles.answerLabel}>Your Answer</label>
                  <VoiceInput
                    onTranscript={t => setAnswer(prev => prev ? prev + ' ' + t : t)}
                    disabled={!!evaluation || submitting}
                  />
                </div>
                <textarea
                  id="answer-input"
                  className="answer-textarea"
                  placeholder="Type your answer here, or use the microphone to speak…"
                  value={answer}
                  onChange={e => setAnswer(e.target.value)}
                  disabled={!!evaluation || submitting}
                  rows={7}
                />

                {error && (
                  <div className={styles.errorBox} role="alert">⚠️ {error}</div>
                )}

                {!evaluation && (
                  <div className={styles.submitRow}>
                    <span className={styles.wordCount}>
                      {answer.split(/\s+/).filter(Boolean).length} words
                    </span>
                    <button
                      id="submit-answer-btn"
                      className="btn btn-primary"
                      onClick={handleSubmit}
                      disabled={submitting || !answer.trim()}
                    >
                      {submitting
                        ? <><span className="spinner" style={{width:18,height:18}}/>Evaluating…</>
                        : '⚡ Submit Answer'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ── Right: Feedback panel ── */}
        <div className={styles.rightPanel}>
          {evaluation ? (
            <FeedbackPanel
              evaluation={evaluation}
              onNext={handleNext}
              isLastQuestion={evaluation.is_complete}
            />
          ) : (
            <div className={styles.feedbackPlaceholder}>
              <div className={styles.placeholderIcon}>💬</div>
              <p>Your AI evaluation<br />will appear here</p>
              <p className={styles.placeholderHint}>Answer the question on the left and click Submit</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
