export default function RulesPanel() {
  return (
    <div style={styles.panel}>
      <span style={styles.label}>Rules</span>
      <ul style={styles.list}>
        <li>Max 2 participants</li>
        <li>Last 1 min of chat visible</li>
        <li>Expires after 5 min silence</li>
        <li>All messages cleared on expiry</li>
      </ul>
    </div>
  )
}

const styles = {
  panel: {
    background: '#141414',
    border: '1px solid #262626',
    borderRadius: '6px',
    padding: '0.625rem 1rem',
    marginBottom: '1rem',
  },
  label: {
    fontSize: '0.65rem',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: '#525252',
  },
  list: {
    margin: '0.375rem 0 0',
    padding: '0 0 0 1rem',
    color: '#525252',
    fontSize: '0.8rem',
    lineHeight: 1.8,
  },
}
