import styles from './FeedbackPanel.module.css'

function ScoreRing({ score }) {
  const color = score >= 8 ? '#10b981' : score >= 5 ? '#f59e0b' : '#f43f5e'
  const pct   = (score / 10) * 100
  const circ  = 2 * Math.PI * 38
  const dash  = (pct / 100) * circ

  return (
    <div className={styles.ringWrapper}>
      <svg width="96" height="96" viewBox="0 0 96 96">
        <circle cx="48" cy="48" r="38" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8"/>
        <circle
          cx="48" cy="48" r="38" fill="none"
          stroke={color} strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          strokeDashoffset={circ / 4}
          style={{ transition: 'stroke-dasharray 1s cubic-bezier(0.16,1,0.3,1)' }}
        />
      </svg>
      <span className={styles.ringScore} style={{ color }}>{score}<span className={styles.ringOf}>/10</span></span>
    </div>
  )
}

export default function FeedbackPanel({ evaluation, onNext, isLastQuestion }) {
  const { score, correctness, confidence_tip, ideal_answer_hint, keywords_hit, keywords_missed } = evaluation

  return (
    <div className={`${styles.panel} slide-in-right`} id="feedback-panel">
      <div className={styles.header}>
        <ScoreRing score={score} />
        <div>
          <h3 className={styles.title}>Evaluation</h3>
          <p className={styles.subtitle}>
            {score >= 8 ? '🟢 Excellent answer!' : score >= 5 ? '🟡 Good, with room to grow' : '🔴 Needs improvement'}
          </p>
        </div>
      </div>

      <div className={styles.section}>
        <span className={styles.sectionLabel}>📝 Correctness</span>
        <p className={styles.sectionText}>{correctness}</p>
      </div>

      <div className={styles.section}>
        <span className={styles.sectionLabel}>💡 Confidence Tip</span>
        <p className={styles.sectionText}>{confidence_tip}</p>
      </div>

      <div className={styles.section}>
        <span className={styles.sectionLabel}>⭐ Ideal Answer Hint</span>
        <p className={styles.sectionText}>{ideal_answer_hint}</p>
      </div>

      {(keywords_hit?.length > 0 || keywords_missed?.length > 0) && (
        <div className={styles.section}>
          <span className={styles.sectionLabel}>🔑 Keywords</span>
          <div className={styles.keywords}>
            {keywords_hit?.map(kw => (
              <span key={kw} className="chip chip-hit">✓ {kw}</span>
            ))}
            {keywords_missed?.map(kw => (
              <span key={kw} className="chip chip-missed">✗ {kw}</span>
            ))}
          </div>
        </div>
      )}

      <button
        id="next-question-btn"
        className="btn btn-primary btn-lg w-full mt-4"
        onClick={onNext}
        style={{ justifyContent: 'center' }}
      >
        {isLastQuestion ? '🏁 View Results' : 'Next Question →'}
      </button>
    </div>
  )
}
