import { useEffect, useRef } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { getPost } from '../api/posts.js'
import { trackView, getTotalViews, getDailyViews } from '../api/events.js'
import { DailyViewsChart } from '../components/DailyViewsChart.jsx'

export function PostPage() {
  const { id } = useParams()
  const queryClient = useQueryClient()
  const trackedPostId = useRef(null)

  const postQuery = useQuery({
    queryKey: ['post', id],
    queryFn: () => getPost(id),
  })
  const post = postQuery.data

  const totalViewsQuery = useQuery({
    queryKey: ['totalViews', id],
    queryFn: () => getTotalViews(id),
  })
  const dailyViewsQuery = useQuery({
    queryKey: ['dailyViews', id],
    queryFn: () => getDailyViews(id),
  })

  const trackViewMutation = useMutation({
    mutationFn: () => trackView(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['totalViews', id] })
      queryClient.invalidateQueries({ queryKey: ['dailyViews', id] })
    },
  })

  useEffect(() => {
    if (trackedPostId.current === id) return
    trackedPostId.current = id
    trackViewMutation.mutate()
  }, [id])

  return (
    <div style={{ padding: 16 }}>
      <Link to="/">Back to main page</Link>
      <hr />
      {postQuery.isLoading && <p>Loading...</p>}
      {postQuery.isError && <p>Could not load this post.</p>}
      {post && (
        <article>
          <h2>{post.title}</h2>
          <div>{post.contents}</div>
          {post.author && (
            <p>
              <em>
                Written by <strong>{post.author.username}</strong>
              </em>
            </p>
          )}
        </article>
      )}
      <hr />
      <h3>Statistics</h3>
      <p>
        <b>Total views:</b> {totalViewsQuery.data?.views ?? '...'}
      </p>
      <h4>Daily views</h4>
      {dailyViewsQuery.isError && <p>Could not load the chart.</p>}
      {dailyViewsQuery.data && <DailyViewsChart data={dailyViewsQuery.data} />}
    </div>
  )
}