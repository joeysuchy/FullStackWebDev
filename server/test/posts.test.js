import { describe, test, before, beforeEach, after } from 'node:test'
import assert from 'node:assert/strict'
import mongoose from 'mongoose'
import { Post } from '../db/models/post.js'
import { createPost, listAllPosts } from '../services/posts.js'

before(async () => {
  await mongoose.connect('mongodb://localhost:27017/blog-test')
})

beforeEach(async () => {
  await Post.deleteMany({})
})

after(async () => {
  await mongoose.disconnect()
})

describe('creating posts', () => {
  test('with all parameters should succeed', async () => {
    const post = await createPost({
      title: 'Hello Mongoose',
      author: 'Joey',
      contents: 'This post is stored in MongoDB.',
      tags: ['mongoose'],
    })
    assert.ok(post._id)
    const saved = await Post.findById(post._id)
    assert.equal(saved.title, 'Hello Mongoose')
  })

  test('without a title should fail', async () => {
    await assert.rejects(createPost({ author: 'Joey' }), {
      name: 'ValidationError',
    })
  })
})

describe('listing posts', () => {
  test('should return newest first by default', async () => {
    await createPost({ title: 'First' })
    await createPost({ title: 'Second' })
    const posts = await listAllPosts()
    assert.equal(posts.length, 2)
    assert.equal(posts[0].title, 'Second')
  })
})