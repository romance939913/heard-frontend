import { Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Splash from './pages/Splash'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Logout from './pages/Logout'

export default function App() {
  return (
    <div>
      <header style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
        <nav style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
          <Link to="/logout">Logout</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/logout" element={<Logout />} />
        </Routes>
      </main>
    </div>
  )
}
