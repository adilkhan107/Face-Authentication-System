import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import Success from './pages/Success'
import About from './pages/About'

export default function App() {
  return (
    <Routes>
      {/* Home has its own full-screen layout */}
      <Route path="/" element={<Home />} />

      {/* Pages with sidebar */}
      <Route element={<Layout />}>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/success" element={<Success />} />
        <Route path="/about" element={<About />} />
      </Route>
    </Routes>
  )
}
