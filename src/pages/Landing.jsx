import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { customAlphabet } from 'nanoid'
import { supabase } from '../lib/supabase'

const nanoid = customAlphabet('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', 6)

export default function Landing() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleGenerate() {
    setLoading(true)
    setError(null)
    const id = nanoid()
    const { error: dbError } = await supabase.from('rooms').insert({ id })
    if (dbError) {
      setError('Failed to create room. Please try again.')
      setLoading(false)
      return
    }
    navigate(`/${id}`)
  }

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <h1 style={styles.title}>ssshhh</h1>
        <p style={styles.tagline}>Ephemeral. Private. Gone when you leave.</p>
        <p style={styles.blurb}>
          Share a link, chat with one person, and disappear.
          No accounts, no history, no trace.
          Messages vanish after 60 seconds. The link expires after 5 minutes of silence.
        </p>
        <button
          style={{ ...styles.button, opacity: loading ? 0.6 : 1 }}
          onClick={handleGenerate}
          disabled={loading}
        >
          {loading ? 'Creating room…' : 'Generate ID & Start Chatting'}
        </button>
        {error && <p style={styles.error}>{error}</p>}
      </div>
      <div style={styles.rules}>
        <h3 style={styles.rulesTitle}>How it works</h3>
        <ul style={styles.rulesList}>
          <li>Max 2 participants per link</li>
          <li>Only the last 1 minute of chat is visible</li>
          <li>Link expires after 5 minutes of no messages</li>
          <li>All messages are cleared on expiry</li>
        </ul>
      </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#0a0a0a',
    color: '#e5e5e5',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Courier New', monospace",
    padding: '2rem',
  },
  hero: {
    maxWidth: '560px',
    textAlign: 'center',
  },
  title: {
    fontSize: '5rem',
    fontWeight: 700,
    color: '#a78bfa',
    margin: '0 0 0.5rem',
    letterSpacing: '0.1em',
  },
  tagline: {
    fontSize: '1.1rem',
    color: '#a3a3a3',
    margin: '0 0 1.5rem',
    fontStyle: 'italic',
  },
  blurb: {
    fontSize: '0.95rem',
    lineHeight: 1.7,
    color: '#737373',
    margin: '0 0 2.5rem',
  },
  button: {
    background: '#a78bfa',
    color: '#0a0a0a',
    border: 'none',
    borderRadius: '6px',
    padding: '0.875rem 2rem',
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
    fontFamily: "'Courier New', monospace",
    transition: 'opacity 0.15s',
  },
  error: {
    color: '#f87171',
    marginTop: '1rem',
    fontSize: '0.875rem',
  },
  rules: {
    marginTop: '4rem',
    maxWidth: '400px',
    textAlign: 'left',
  },
  rulesTitle: {
    color: '#525252',
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    margin: '0 0 0.75rem',
  },
  rulesList: {
    color: '#525252',
    fontSize: '0.85rem',
    lineHeight: 2,
    paddingLeft: '1.25rem',
  },
}
