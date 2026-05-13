import { useEffect, useRef } from 'react'

export default function MessageList({ messages, myToken, myColor, theirColor }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  if (messages.length === 0) {
    return (
      <div style={styles.empty}>
        <p style={styles.emptyText}>Send a message to start the conversation.</p>
      </div>
    )
  }

  return (
    <div style={styles.list}>
      {messages.map((msg, i) => {
        const isOwn = msg.token === myToken
        const color = isOwn ? myColor : theirColor
        return (
          <div key={i} style={{ ...styles.row, justifyContent: isOwn ? 'flex-end' : 'flex-start' }}>
            <div style={{ ...styles.bubble, background: color, color: '#0a0a0a' }}>
              {msg.content}
            </div>
          </div>
        )
      })}
      <div ref={bottomRef} />
    </div>
  )
}

const styles = {
  list: { flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  empty: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  emptyText: { color: '#404040', fontSize: '0.85rem' },
  row: { display: 'flex' },
  bubble: { maxWidth: '70%', padding: '0.5rem 0.875rem', borderRadius: '16px', fontSize: '0.95rem', lineHeight: 1.5, wordBreak: 'break-word' },
}
