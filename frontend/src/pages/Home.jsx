import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import RoleCard from '../components/RoleCard'
import { startSession } from '../services/api'
import styles from './Home.module.css'

const ROLES = ['frontend', 'backend', 'data_science', 'system_design', 'behavioral']
const DIFFICULTIES = [
  { value: 'easy',   label: '🟢 Easy',   desc: 'Core concepts' },
  { value: 'medium', label: '🟡 Medium', desc: 'Applied knowledge' },
  { value: 'hard',   label: '🔴 Hard',   desc: 'Deep expertise' },
]
const QUESTION_COUNTS = [3, 5, 7]

export default function Home() {
  const navigate = useNavigate()
  const [role, setRole]           = useState(null)
  const [difficulty, setDifficulty] = useState('medium')
  const [count, setCount]         = useState(5)
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState(null)

  const handleStart = async () => {
    if (!role) { setError('Please select a role first.'); return }
    setError(null)
    setLoading(true)
    try {
      const session = await startSession({ role, difficulty, num_questions: count })
      navigate('/interview', { state: { session } })
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to connect to the backend. Is the server running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      {/* ── Hero ── */}
      <header className={`${styles.hero} fade-in-up`}>
        <div className={styles.heroBadge}>
          <span>✨</span>
          <span>AI-Powered Mock Interviews</span>
        </div>
        <h1>
          Ace Your Next<br />
          <span className="gradient-text">Technical Interview</span>
        </h1>
        <p className={styles.heroSub}>
          Practice role-specific questions, get instant AI feedback on correctness &amp; confidence,
          and track your growth with detailed analytics.
        </p>
      </header>

      <main className={styles.main}>
        {/* ── Role selector ── */}
        <section className={`${styles.section} fade-in-up`} style={{ animationDelay: '0.1s' }}>
          <h2 className={styles.sectionTitle}>1 · Choose Your Role</h2>
          <div className={styles.roleGrid} id="role-grid">
            {ROLES.map(r => (
              <RoleCard key={r} role={r} selected={role === r} onClick={setRole} />
            ))}
          </div>
        </section>

        {/* ── Difficulty + count ── */}
        <section className={`${styles.section} fade-in-up`} style={{ animationDelay: '0.2s' }}>
          <h2 className={styles.sectionTitle}>2 · Configure Your Session</h2>
          <div className={styles.configRow}>
            <div className={styles.configGroup}>
              <label className={styles.configLabel}>Difficulty</label>
              <div className={styles.pills} id="difficulty-selector">
                {DIFFICULTIES.map(d => (
                  <button
                    key={d.value}
                    id={`difficulty-${d.value}`}
                    className={`${styles.pill} ${difficulty === d.value ? styles.pillActive : ''}`}
                    onClick={() => setDifficulty(d.value)}
                  >
                    <span>{d.label}</span>
                    <span className={styles.pillDesc}>{d.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.configGroup}>
              <label className={styles.configLabel}>Questions</label>
              <div className={styles.countPills} id="question-count-selector">
                {QUESTION_COUNTS.map(n => (
                  <button
                    key={n}
                    id={`count-${n}`}
                    className={`${styles.countPill} ${count === n ? styles.countActive : ''}`}
                    onClick={() => setCount(n)}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className={`${styles.cta} fade-in-up`} style={{ animationDelay: '0.3s' }}>
          {error && (
            <div className={styles.errorBox} role="alert">
              ⚠️ {error}
            </div>
          )}
          <button
            id="start-interview-btn"
            className="btn btn-primary btn-lg"
            onClick={handleStart}
            disabled={loading || !role}
          >
            {loading ? (
              <><span className="spinner" style={{ width:18,height:18 }}/>Starting…</>
            ) : (
              <>🚀 Start Interview</>
            )}
          </button>
          {!role && (
            <p className={styles.ctaHint}>Select a role above to get started</p>
          )}
        </section>

        {/* ── Feature cards ── */}
        <section className={`${styles.features} fade-in-up`} style={{ animationDelay: '0.4s' }}>
          {[
            { icon: '🧠', title: 'AI Evaluation', desc: 'GPT-4o scores your answers on correctness, completeness, and confidence' },
            { icon: '🎤', title: 'Voice Input', desc: 'Speak your answers naturally using your microphone — just like a real interview' },
            { icon: '📈', title: 'Performance Radar', desc: 'Multi-dimensional analysis after each session to track your strengths and gaps' },
          ].map(f => (
            <div key={f.title} className={`glass-card ${styles.featureCard}`}>
              <span className={styles.featureIcon}>{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  )
}
