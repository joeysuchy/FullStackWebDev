import { Link } from 'react-router-dom'

export function Post({ _id, title, contents, author }) {
  return (
    <article>
      <h3>
        <Link to={`/posts/${_id}`}>{title}</Link>
      </h3>
      <div>{contents}</div>
      {author && (
        <em>
          <br />
          Written by <strong>{author.username}</strong>
        </em>
      )}
    </article>
  )
}