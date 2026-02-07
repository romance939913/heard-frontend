import './page.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login as apiLogin } from '../utils/api'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    try {
      const body = await apiLogin(email, password)
      if (body && body.token) localStorage.setItem('token', body.token)
      navigate('/')
    } catch (err) {
      setError(err.message || String(err))
    }
  }

  return (
    <div className="page">
      <h2>Login</h2>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Email
          <input type="email" name="email" value={email} onChange={e => setEmail(e.target.value)} />
        </label>
        <label>
          Password
          <input type="password" name="password" value={password} onChange={e => setPassword(e.target.value)} />
        </label>
        <button type="submit" className="btn">Log in</button>
        {error && <div style={{ color: 'red' }}>{String(error)}</div>}
      </form>
    </div>
  )
}
