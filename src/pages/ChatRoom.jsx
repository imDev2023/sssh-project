import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import RulesPanel from '../components/RulesPanel'
import WaitingScreen from '../components/WaitingScreen'
import FullRoomScreen from '../components/FullRoomScreen'
import ExpiredScreen from '../components/ExpiredScreen'
import MessageList from '../components/MessageList'
import MessageInput from '../components/MessageInput'

const COLOR_A = '#4ade80'
const COLOR_B = '#60a5fa'

function getSessionToken() {
  let token = sessionStorage.getItem('ssshhh_token')
  if (!token) {
    token = crypto.randomUUID()
    sessionStorage.setItem('ssshhh_token', token)
  }
  return token
}

export default function ChatRoom() {
  const { userId } = useParams()
  const sessionToken = useRef(getSessionToken()).current

  const [roomState, setRoomState] = useState('loading')
  const [messages, setMessages] = useState([])
  const [myColor, setMyColor] = useState(COLOR_A)
  const [theirColor, setTheirColor] = useState(COLOR_B)

  const channelRef = useRef(null)
  const dbChannelRef = useRef(null)
  const expiryTimer = useRef(null)

  const resetExpiry = useCallback(() => {
    clearTimeout(expiryTimer.current)
    expiryTimer.current = setTimeout(async () => {
      await supabase.from('rooms').update({ is_expired: true }).eq('id', userId)
    }, 5 * 60 * 1000)
  }, [userId])

  useEffect(() => {
    let cancelled = false

    async function init() {
      const { data, error } = await supabase
        .from('rooms')
        .select('is_expired')
        .eq('id', userId)
        .single()

      if (cancelled) return

      if (error || !data) {
        setRoomState('not_found')
        return
      }

      if (data.is_expired) {
        setRoomState('expired')
        return
      }

      const channel = supabase.channel(`room-presence:${userId}`, {
        config: { presence: { key: sessionToken } },
      })

      channelRef.current = channel

      function handlePresenceSync() {
        const state = channel.presenceState()
        const all = Object.values(state).flat()
        const others = all.filter(p => p.token !== sessionToken)

        if (others.length >= 2) {
          setRoomState('full')
          return
        }

        setRoomState(others.length === 0 ? 'waiting' : 'chatting')

        const sorted = [...all].sort((a, b) =>
          a.joinedAt !== b.joinedAt
            ? a.joinedAt - b.joinedAt
            : a.token.localeCompare(b.token)
        )
        const myIndex = sorted.findIndex(p => p.token === sessionToken)
        setMyColor(myIndex === 0 ? COLOR_A : COLOR_B)
        setTheirColor(myIndex === 0 ? COLOR_B : COLOR_A)
      }

      channel
        .on('presence', { event: 'sync' }, handlePresenceSync)
        .on('broadcast', { event: 'message' }, ({ payload }) => {
          setMessages(prev => [...prev, payload])
          resetExpiry()
        })
        .subscribe(async status => {
          if (status === 'SUBSCRIBED') {
            await channel.track({ token: sessionToken, joinedAt: Date.now() })
          }
        })

      const dbChannel = supabase
        .channel(`room-db:${userId}`)
        .on(
          'postgres_changes',
          { event: 'UPDATE', schema: 'public', table: 'rooms', filter: `id=eq.${userId}` },
          payload => {
            if (payload.new.is_expired) setRoomState('expired')
          }
        )
        .subscribe()

      dbChannelRef.current = dbChannel
    }

    init()

    return () => {
      cancelled = true
      if (channelRef.current) supabase.removeChannel(channelRef.current)
      if (dbChannelRef.current) supabase.removeChannel(dbChannelRef.current)
      clearTimeout(expiryTimer.current)
    }
  }, [userId, sessionToken, resetExpiry])

  // Start expiry timer when chat begins
  useEffect(() => {
    if (roomState === 'chatting') {
      resetExpiry()
    }
  }, [roomState, resetExpiry])

  // Rolling 1-minute message purge
  useEffect(() => {
    const interval = setInterval(() => {
      setMessages(prev => prev.filter(m => Date.now() - m.sentAt < 60_000))
    }, 10_000)
    return () => clearInterval(interval)
  }, [])

  function sendMessage(content) {
    if (!channelRef.current) return
    const msg = { token: sessionToken, content, sentAt: Date.now() }
    channelRef.current.send({ type: 'broadcast', event: 'message', payload: msg })
    setMessages(prev => [...prev, msg])
    resetExpiry()
  }

  return (
    <div style={styles.page}>
      {roomState === 'loading' && (
        <div style={styles.center}><p style={styles.muted}>loading…</p></div>
      )}
      {roomState === 'not_found' && (
        <div style={styles.center}>
          <p style={styles.muted}>This room doesn't exist.</p>
          <Link to="/" style={styles.link}>Generate a new ID →</Link>
        </div>
      )}
      {roomState === 'full' && <FullRoomScreen />}
      {roomState === 'expired' && <ExpiredScreen />}
      {roomState === 'waiting' && (
        <div style={styles.column}>
          <RulesPanel />
          <WaitingScreen userId={userId} />
        </div>
      )}
      {roomState === 'chatting' && (
        <div style={styles.chatLayout}>
          <div style={styles.rulesWrapper}><RulesPanel /></div>
          <MessageList
            messages={messages}
            myToken={sessionToken}
            myColor={myColor}
            theirColor={theirColor}
          />
          <MessageInput onSend={sendMessage} disabled={false} />
        </div>
      )}
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#0a0a0a',
    color: '#e5e5e5',
    fontFamily: "'Courier New', monospace",
    display: 'flex',
    flexDirection: 'column',
  },
  center: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
  },
  column: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    padding: '1.5rem',
    maxWidth: '640px',
    margin: '0 auto',
    width: '100%',
  },
  chatLayout: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    padding: '1rem',
    maxWidth: '800px',
    margin: '0 auto',
    width: '100%',
    height: '100vh',
  },
  rulesWrapper: {
    flexShrink: 0,
  },
  muted: { color: '#525252', fontSize: '0.9rem' },
  link: { color: '#a78bfa', fontSize: '0.9rem' },
}
