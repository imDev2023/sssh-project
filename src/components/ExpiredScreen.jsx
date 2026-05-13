import { Link } from 'react-router-dom'

export default function ExpiredScreen() {
  return (
    <div style={styles.container}>
      <p style={styles.emoji}>💨</p>
      <h2 style={styles.heading}>Link expired</h2>
      <p style={styles.sub}>No messages for 5 minutes. All chats have been cleared.</p>
      <Link to="/" style={styles.link}>Generate a new ID →</Link>
    </div>
  )
}

const styles = {
  container: { textAlign: 'center', padding: '3rem 1rem' },
  emoji: { fontSize: '2.5rem', margin: '0 0 1rem' },
  heading: { color: '#e5e5e5', fontSize: '1.5rem', margin: '0 0 0.5rem' },
  sub: { color: '#737373', fontSize: '0.9rem', margin: '0 0 1.5rem' },
  link: { color: '#a78bfa', fontSize: '0.9rem' },
}
