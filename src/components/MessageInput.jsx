import { useState } from 'react'

export default function MessageInput({ onSend, disabled }) {
  const [text, setText] = useState('')

  function handleSend() {
    const content = text.trim()
    if (!content || disabled) return
    onSend(content)
    setText('')
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div style={styles.row}>
      <input
        style={styles.input}
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={handleKey}
        placeholder={disabled ? 'Waiting for second participant…' : 'Type a message…'}
        disabled={disabled}
      />
      <button style={{ ...styles.button, opacity: disabled ? 0.4 : 1 }} onClick={handleSend} disabled={disabled}>
        Send
      </button>
    </div>
  )
}

const styles = {
  row: { display: 'flex', gap: '0.5rem', padding: '1rem', borderTop: '1px solid #1a1a1a' },
  input: {
    flex: 1,
    background: '#141414',
    border: '1px solid #262626',
    borderRadius: '6px',
    padding: '0.625rem 0.875rem',
    color: '#e5e5e5',
    fontSize: '0.95rem',
    fontFamily: "'Courier New', monospace",
    outline: 'none',
  },
  button: {
    background: '#a78bfa',
    color: '#0a0a0a',
    border: 'none',
    borderRadius: '6px',
    padding: '0.625rem 1.25rem',
    fontWeight: 700,
    cursor: 'pointer',
    fontFamily: "'Courier New', monospace",
  },
}
