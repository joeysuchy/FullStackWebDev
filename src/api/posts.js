export async function getPosts(queryParams = {}) {
  const res = await fetch('/api/v1/posts?' + new URLSearchParams(queryParams))
  if (!res.ok) throw new Error('Failed to load posts')
  return await res.json()
}

export async function createPost(token, post) {
  const res = await fetch('/api/v1/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(post),
  })
  if (!res.ok) throw new Error('Failed to create post')
  return await res.json()
}