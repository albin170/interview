import styles from './RoleCard.module.css'

const ROLE_META = {
  frontend:     { emoji: '🎨', label: 'Frontend',      desc: 'React, CSS, JS, browser APIs', color: '#7c3aed' },
  backend:      { emoji: '⚙️', label: 'Backend',       desc: 'APIs, databases, distributed systems', color: '#2dd4bf' },
  data_science: { emoji: '📊', label: 'Data Science',  desc: 'ML, statistics, feature engineering', color: '#f59e0b' },
  system_design:{ emoji: '🏗️', label: 'System Design', desc: 'Scalability, architecture, trade-offs', color: '#10b981' },
  behavioral:   { emoji: '🤝', label: 'Behavioral',    desc: 'STAR method, leadership, teamwork', color: '#f43f5e' },
}

export default function RoleCard({ role, selected, onClick }) {
  const meta = ROLE_META[role]

  return (
    <button
      className={`${styles.card} ${selected ? styles.selected : ''}`}
      onClick={() => onClick(role)}
      style={{ '--card-color': meta.color }}
      id={`role-card-${role}`}
      aria-pressed={selected}
    >
      <span className={styles.emoji}>{meta.emoji}</span>
      <span className={styles.label}>{meta.label}</span>
      <span className={styles.desc}>{meta.desc}</span>
      {selected && <span className={styles.check}>✓</span>}
    </button>
  )
}
