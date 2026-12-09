import { Server } from 'socket.io'
import jwt from 'jsonwebtoken'

export function initSocket(httpServer) {
  const io = new Server(httpServer, {
    cors: { origin: '*' },
  })

  // Runs once for every new connection: only logged-in users get in.
  io.use((socket, next) => {
    try {
      const payload = jwt.verify(
        socket.handshake.auth?.token,
        process.env.JWT_SECRET,
        { algorithms: ['HS256'] },
      )
      socket.data.username = payload.username
      next()
    } catch {
      next(new Error('Authentication failed'))
    }
  })

  io.on('connection', (socket) => {
    const { username } = socket.data
    console.log('chat: connected', username)

    socket.on('chat.message', (text) => {
      if (typeof text !== 'string' || text.trim() === '') return
      // io.emit sends to EVERY connected client, including the sender.
      io.emit('chat.message', {
        username,
        text: text.trim().slice(0, 500),
        sentAt: new Date().toISOString(),
      })
    })

    socket.on('disconnect', () => {
      console.log('chat: disconnected', username)
    })
  })

  return io
}