import express from 'express'
import { postsRoutes } from './routes/posts.js'

const app = express()
app.use(express.json())
postsRoutes(app)

app.get('/', (req, res) => {
  res.send('Hello from Express!')
})

export { app }