export default function WaitingScreen({ userId }) {
  const url = `${window.location.origin}/${userId}`

  function copyUrl() {
    navigator.clipboard.writeText(url)
  }

  return (
    <div style={styles.container}>
      <p style={styles.emoji}>⏳</p>
      <h2 style={styles.heading}>Waiting for someone…</h2>
      <p style={styles.sub}>Share this link to start chatting:</p>
      <div style={styles.urlRow}>
        <code style={styles.url}>{url}</code>
        <button style={styles.copy} onClick={copyUrl}>Copy</button>
      </div>
    </div>
  )
}

const styles = {
  container: { textAlign: 'center', padding: '3rem 1rem' },
  emoji: { fontSize: '2.5rem', margin: '0 0 1rem' },
  heading: { color: '#e5e5e5', fontSize: '1.5rem', margin: '0 0 0.5rem' },
  sub: { color: '#737373', fontSize: '0.9rem', margin: '0 0 1.25rem' },
  urlRow: { display: 'flex', gap: '0.5rem', justifyContent: 'center', alignItems: 'center' },
  url: { background: '#1a1a1a', padding: '0.5rem 0.75rem', borderRadius: '4px', color: '#a78bfa', fontSize: '0.9rem' },
  copy: { background: '#262626', color: '#e5e5e5', border: 'none', borderRadius: '4px', padding: '0.5rem 0.75rem', cursor: 'pointer', fontSize: '0.85rem' },
}
