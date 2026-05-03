import { useState, useRef, useEffect } from 'react'
import styles from './VoiceInput.module.css'

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

export default function VoiceInput({ onTranscript, disabled }) {
  const [listening, setListening] = useState(false)
  const [supported] = useState(!!SpeechRecognition)
  const [bars, setBars] = useState(Array(12).fill(3))
  const recogRef = useRef(null)
  const animRef  = useRef(null)

  // Animate waveform bars while listening
  useEffect(() => {
    if (listening) {
      animRef.current = setInterval(() => {
        setBars(prev => prev.map(() => Math.random() * 32 + 4))
      }, 120)
    } else {
      clearInterval(animRef.current)
      setBars(Array(12).fill(3))
    }
    return () => clearInterval(animRef.current)
  }, [listening])

  const toggle = () => {
    if (!supported || disabled) return

    if (listening) {
      recogRef.current?.stop()
      return
    }

    const recog = new SpeechRecognition()
    recog.continuous      = true
    recog.interimResults  = true
    recog.lang            = 'en-US'

    recog.onresult = (e) => {
      const transcript = Array.from(e.results)
        .map(r => r[0].transcript)
        .join(' ')
      onTranscript(transcript)
    }

    recog.onend  = () => setListening(false)
    recog.onerror = () => setListening(false)

    recog.start()
    recogRef.current = recog
    setListening(true)
  }

  if (!supported) {
    return (
      <div className={styles.unsupported}>
        <span>🎤 Voice input requires Chrome or Edge</span>
      </div>
    )
  }

  return (
    <div className={styles.wrapper}>
      <button
        id="voice-input-btn"
        className={`${styles.micBtn} ${listening ? styles.active : ''}`}
        onClick={toggle}
        disabled={disabled}
        aria-label={listening ? 'Stop recording' : 'Start voice input'}
        title={listening ? 'Click to stop' : 'Click to speak your answer'}
      >
        {listening ? (
          <div className={styles.waveform}>
            {bars.map((h, i) => (
              <span key={i} className={styles.bar} style={{ height: `${h}px` }} />
            ))}
          </div>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
            <line x1="12" y1="19" x2="12" y2="23"/>
            <line x1="8" y1="23" x2="16" y2="23"/>
          </svg>
        )}
      </button>

      <div className={styles.label}>
        {listening ? (
          <span className={styles.recLabel}>
            <span className="pulse-dot" />
            Listening…
          </span>
        ) : (
          <span>Voice input</span>
        )}
      </div>
    </div>
  )
}
