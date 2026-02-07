import './page.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signup as apiSignup } from '../utils/api'

export default function Signup() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    try {
      const body = await apiSignup(username, email, password)
      if (body && body.token) localStorage.setItem('token', body.token)
      navigate('/')
    } catch (err) {
      setError(err.message || String(err))
    }
  }

  return (
    <div className="page">
      <h2>Sign Up</h2>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Username
          <input name="username" value={username} onChange={e => setUsername(e.target.value)} />
        </label>
        <label>
          Email
          <input type="email" name="email" value={email} onChange={e => setEmail(e.target.value)} />
        </label>
        <label>
          Password
          <input type="password" name="password" value={password} onChange={e => setPassword(e.target.value)} />
        </label>
        <button type="submit" className="btn">Create account</button>
        {error && <div style={{ color: 'red' }}>{String(error)}</div>}
      </form>
    </div>
  )
}
