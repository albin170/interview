import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import ScoreChart from '../components/ScoreChart'
import { getResults } from '../services/api'
import styles from './Results.module.css'

const ROLE_LABELS = {
  frontend:      '🎨 Frontend',
  backend:       '⚙️ Backend',
  data_science:  '📊 Data Science',
  system_design: '🏗️ System Design',
  behavioral:    '🤝 Behavioral',
}
const DIFF_LABELS = { easy: '🟢 Easy', medium: '🟡 Medium', hard: '🔴 Hard' }

function ScoreMeter({ score }) {
  const color = score >= 8 ? '#10b981' : score >= 5 ? '#f59e0b' : '#f43f5e'
  const label = score >= 8 ? 'Excellent' : score >= 6 ? 'Good' : score >= 4 ? 'Fair' : 'Needs Work'
  return (
    <div className={styles.meter}>
      <div className={styles.meterScore} style={{ color }}>{score.toFixed(1)}</div>
      <div className={styles.meterLabel} style={{ color }}>{label}</div>
      <div className={styles.meterBar}>
        <div className={styles.meterFill} style={{ width: `${(score/10)*100}%`, background: color }} />
      </div>
    </div>
  )
}

export default function Results() {
  const { state } = useLocation()
  const navigate  = useNavigate()
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    if (!state?.sessionId) { navigate('/'); return }
    getResults(state.sessionId)
      .then(setResults)
      .catch(err => setError(err.response?.data?.detail || 'Failed to load results.'))
      .finally(() => setLoading(false))
  }, [state, navigate])

  if (loading) return (
    <div className={styles.centerState}>
      <div className="spinner" style={{width:40,height:40}} />
      <p>Loading your results…</p>
    </div>
  )
  if (error) return (
    <div className={styles.centerState}>
      <p style={{color:'#f43f5e'}}>⚠️ {error}</p>
      <button className="btn btn-primary" onClick={() => navigate('/')}>Back Home</button>
    </div>
  )
  if (!results) return null

  return (
    <div className={styles.page}>
      {/* ── Header ── */}
      <header className={`${styles.hero} fade-in-up`}>
        <div className={styles.heroBadges}>
          <span className="badge badge-purple">{ROLE_LABELS[results.role]}</span>
          <span className="badge badge-teal">{DIFF_LABELS[results.difficulty]}</span>
        </div>
        <h1>Interview Complete 🎉</h1>
        <p>Here's your detailed performance breakdown</p>
      </header>

      <main className={styles.main}>
        {/* ── Overall score + radar ── */}
        <section className={`${styles.overallSection} fade-in-up`}>
          <div className={`glass-card ${styles.overallCard}`}>
            <h3>Overall Score</h3>
            <ScoreMeter score={results.overall_score} />
            <p className={styles.overallSub}>
              Based on {results.results.length} question{results.results.length > 1 ? 's' : ''} answered
            </p>
          </div>

          <div className={`glass-card ${styles.radarCard}`} id="performance-radar">
            <h3>Performance Radar</h3>
            <div className={styles.radarWrap}>
              <ScoreChart results={results.results} />
            </div>
          </div>
        </section>

        {/* ── Per-question breakdown ── */}
        <section className={`${styles.breakdownSection} fade-in-up`} style={{animationDelay:'0.15s'}}>
          <h2>Question Breakdown</h2>
          {results.results.map((r, i) => {
            const color = r.score >= 8 ? '#10b981' : r.score >= 5 ? '#f59e0b' : '#f43f5e'
            const isOpen = expanded === i
            return (
              <div
                key={i}
                className={`${styles.resultCard} ${isOpen ? styles.open : ''}`}
                id={`result-card-${i+1}`}
              >
                <button
                  className={styles.resultHeader}
                  onClick={() => setExpanded(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <div className={styles.resultLeft}>
                    <span className={styles.resultNum}>Q{i+1}</span>
                    <span className={styles.resultQ}>{r.question}</span>
                  </div>
                  <div className={styles.resultRight}>
                    <span className={styles.resultScore} style={{ color }}>{r.score}/10</span>
                    <span className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}>›</span>
                  </div>
                </button>

                {isOpen && (
                  <div className={styles.resultBody}>
                    <div className={styles.answerBox}>
                      <span className={styles.label}>Your Answer</span>
                      <p className={styles.answerText}>{r.answer}</p>
                    </div>

                    <div className={styles.feedbackGrid}>
                      <div className={styles.fbBlock}>
                        <span className={styles.label}>📝 Correctness</span>
                        <p>{r.correctness}</p>
                      </div>
                      <div className={styles.fbBlock}>
                        <span className={styles.label}>💡 Confidence Tip</span>
                        <p>{r.confidence_tip}</p>
                      </div>
                      <div className={styles.fbBlock} style={{ gridColumn: '1/-1' }}>
                        <span className={styles.label}>⭐ Ideal Answer Hint</span>
                        <p>{r.ideal_answer_hint}</p>
                      </div>
                    </div>

                    {(r.keywords_hit?.length > 0 || r.keywords_missed?.length > 0) && (
                      <div className={styles.kwSection}>
                        <span className={styles.label}>🔑 Keywords</span>
                        <div className={styles.kwChips}>
                          {r.keywords_hit?.map(kw => (
                            <span key={kw} className="chip chip-hit">✓ {kw}</span>
                          ))}
                          {r.keywords_missed?.map(kw => (
                            <span key={kw} className="chip chip-missed">✗ {kw}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </section>

        {/* ── CTA ── */}
        <section className={`${styles.ctaSection} fade-in-up`} style={{animationDelay:'0.25s'}}>
          <button id="try-again-btn" className="btn btn-primary btn-lg" onClick={() => navigate('/')}>
            🔄 Try Another Interview
          </button>
          <button id="change-role-btn" className="btn btn-secondary btn-lg" onClick={() => navigate('/')}>
            ↩ Change Role
          </button>
        </section>
      </main>
    </div>
  )
}
