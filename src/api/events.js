const BASE_URL = import.meta.env.VITE_BACKEND_URL ?? ''

export async function trackView(postId) {
  const res = await fetch(`${BASE_URL}/api/v1/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ postId, action: 'startView' }),
  })
  if (!res.ok) throw new Error('Failed to record view')
  return await res.json()
}

export async function getTotalViews(postId) {
  const res = await fetch(`${BASE_URL}/api/v1/events/totalViews/${postId}`)
  if (!res.ok) throw new Error('Failed to load total views')
  return await res.json()
}

export async function getDailyViews(postId) {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const res = await fetch(
    `${BASE_URL}/api/v1/events/dailyViews/${postId}?` +
      new URLSearchParams({ timezone }),
  )
  if (!res.ok) throw new Error('Failed to load daily views')
  return await res.json()
}