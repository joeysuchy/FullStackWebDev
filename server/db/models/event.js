import mongoose from 'mongoose'
const { Schema } = mongoose

const eventSchema = new Schema({
  post: { type: Schema.Types.ObjectId, ref: 'post', required: true },
  action: {
    type: String,
    enum: ['startView', 'endView'],
    default: 'startView',
  },
  date: { type: Date, default: Date.now },
})

eventSchema.index({ post: 1, date: 1 })

export const Event = mongoose.model('event', eventSchema)