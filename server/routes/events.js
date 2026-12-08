import {
  createEvent,
  getTotalViews,
  getDailyViews,
} from '../services/events.js'
import { getPostById } from '../services/posts.js'

export function eventRoutes(app) {
  app.post('/api/v1/events', async (req, res) => {
    try {
      const { postId, action } = req.body
      const post = await getPostById(postId)
      if (post === null) return res.status(404).end()
      const event = await createEvent({ postId, action })
      return res.status(201).json({ id: event._id })
    } catch (err) {
      return res.status(400).json({ error: err.message })
    }
  })

  app.get('/api/v1/events/totalViews/:postId', async (req, res) => {
    try {
      return res.json(await getTotalViews(req.params.postId))
    } catch (err) {
      return res.status(400).json({ error: err.message })
    }
  })

  app.get('/api/v1/events/dailyViews/:postId', async (req, res) => {
    try {
      const { timezone } = req.query
      return res.json(await getDailyViews(req.params.postId, timezone))
    } catch (err) {
      return res.status(400).json({ error: err.message })
    }
  })
}