import { Routes, Route } from 'react-router-dom'
import { Blog } from './pages/Blog.jsx'
import { PostPage } from './pages/PostPage.jsx'
import { Signup } from './pages/Signup.jsx'
import { Login } from './pages/Login.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Blog />} />
      <Route path="/posts/:id" element={<PostPage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  )
}