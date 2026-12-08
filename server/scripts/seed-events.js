import mongoose from 'mongoose'
import { initDatabase } from '../db/init.js'
import { Post } from '../db/models/post.js'
import { Event } from '../db/models/event.js'

await initDatabase()

const postId = process.argv[2]
const post = postId
  ? await Post.findById(postId)
  : await Post.findOne().sort({ createdAt: -1 })

if (!post) {
  console.error('No post found. Create a post first.')
  process.exit(1)
}

const DAYS = 14
const startOfToday = new Date()
startOfToday.setHours(0, 0, 0, 0)

// Remove earlier fake data for this post so the script can be re-run safely.
// Today's real views are not touched.
await Event.deleteMany({ post: post._id, date: { $lt: startOfToday } })

const events = []
for (let daysAgo = 1; daysAgo <= DAYS; daysAgo++) {
  const views = 5 + Math.floor(Math.random() * 36)
  for (let i = 0; i < views; i++) {
    const date = new Date(startOfToday)
    date.setDate(date.getDate() - daysAgo)
    date.setHours(
      Math.floor(Math.random() * 24),
      Math.floor(Math.random() * 60),
      Math.floor(Math.random() * 60),
    )
    events.push({ post: post._id, action: 'startView', date })
  }
}

await Event.insertMany(events)
console.log(
  `Added ${events.length} fake views for "${post.title}" over the past ${DAYS} days`,
)
await mongoose.disconnect()