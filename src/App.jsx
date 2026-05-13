import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import ChatRoom from './pages/ChatRoom'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/:userId" element={<ChatRoom />} />
    </Routes>
  )
}
