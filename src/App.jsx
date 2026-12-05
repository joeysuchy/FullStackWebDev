import { CreatePost } from './components/CreatePost.jsx'
import { useQuery } from '@tanstack/react-query'
import { getPosts } from './api/posts.js'
import { PostList } from './components/PostList.jsx'

export default function App() {
  const postsQuery = useQuery({
    queryKey: ['posts'],
    queryFn: () => getPosts(),
  })
  const posts = postsQuery.data ?? []

  return (
    <div style={{ padding: 16 }}>
      <h1>My Blog</h1>
      <CreatePost />
      <hr />
      {postsQuery.isLoading && <p>Loading...</p>}
      {postsQuery.isError && <p>Could not load posts.</p>}
      <PostList posts={posts} />
    </div>
  )
}