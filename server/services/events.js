import mongoose from 'mongoose'
import { Event } from '../db/models/event.js'

export async function createEvent({ postId, action = 'startView', date }) {
  const event = new Event({ post: postId, action, date })
  return await event.save()
}

export async function getTotalViews(postId) {
  const views = await Event.countDocuments({
    post: postId,
    action: 'startView',
  })
  return { views }
}

export async function getDailyViews(postId, timezone = 'UTC') {
  return await Event.aggregate([
    {
      $match: {
        post: new mongoose.Types.ObjectId(postId),
        action: 'startView',
      },
    },
    {
      $group: {
        _id: {
          $dateToString: { format: '%Y-%m-%d', date: '$date', timezone },
        },
        views: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
    { $project: { _id: 0, day: '$_id', views: 1 } },
  ])
}