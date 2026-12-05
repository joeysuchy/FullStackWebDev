import { Post } from '../db/models/post.js'

export async function createPost({ title, author, contents, tags }) {
  const post = new Post({ title, author, contents, tags })
  return await post.save()
}

async function listPosts(
  query = {},
  { sortBy = 'createdAt', sortOrder = 'descending' } = {},
) {
  return await Post.find(query).sort({ [sortBy]: sortOrder })
}

export const listAllPosts = (options) => listPosts({}, options)
export const listPostsByAuthor = (author, options) => listPosts({ author }, options)
export const listPostsByTag = (tags, options) => listPosts({ tags }, options)

export const getPostById = (postId) => Post.findById(postId)

export async function updatePost(postId, { title, author, contents, tags }) {
  return await Post.findOneAndUpdate(
    { _id: postId },
    { $set: { title, author, contents, tags } },
    { new: true },
  )
}

export const deletePost = (postId) => Post.deleteOne({ _id: postId })