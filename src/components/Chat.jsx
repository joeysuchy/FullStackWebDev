import { useEffect, useRef, useState } from 'react'
import { io } from 'socket.io-client'
import { useAuth } from '../contexts/AuthContext.jsx'

export function Chat() {
  const [token] = useAuth()
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const [status, setStatus] = useState('connecting...')
  const socketRef = useRef(null)
  const endRef = useRef(null)

  useEffect(() => {
    if (!token) return

    const socket = io(import.meta.env.VITE_BACKEND_URL || undefined, {
      auth: { token },
    })
    socketRef.current = socket

    socket.on('connect', () => setStatus('connected'))
    socket.on('disconnect', () => setStatus('disconnected'))
    socket.on('connect_error', () => setStatus('could not connect'))
    socket.on('chat.message', (message) => {
      setMessages((previous) => [...previous, message])
    })

    // Cleanup: close the connection when the component goes away
    // or the user logs out.
    return () => {
      socket.disconnect()
      socketRef.current = null
    }
  }, [token])

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'nearest' })
  }, [messages])

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return
    socketRef.current?.emit('chat.message', text)
    setText('')
  }

  if (!token) return <p>Log in to join the chat.</p>

  return (
    <div style={{ maxWidth: 500 }}>
      <h3>Chat ({status})</h3>
      <div
        style={{
          height: 200,
          overflowY: 'auto',
          border: '1px solid #999',
          padding: 8,
          marginBottom: 8,
        }}
      >
        {messages.length === 0 && <em>No messages yet.</em>}
        {messages.map((message, index) => (
          <div key={index}>
            <b>{message.username}:</b> {message.text}
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <form onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message"
          style={{ width: '70%' }}
        />{' '}
        <button type="submit">Send</button>
      </form>
    </div>
  )
}