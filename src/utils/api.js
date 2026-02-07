const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8080'

async function handleResponse(res) {
  const contentType = res.headers.get('content-type') || ''
  const body = contentType.includes('application/json') ? await res.json() : null
  if (!res.ok) {
    const msg = (body && (body.message || body.error)) || JSON.stringify(body) || res.statusText
    const err = new Error(msg)
    err.status = res.status
    err.body = body
    throw err
  }
  return body
}

export async function login(email, password) {
  const res = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  return handleResponse(res)
}

export async function signup(username, email, password) {
  const res = await fetch(`${API_BASE}/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password }),
  })
  return handleResponse(res)
}

export async function logout() {
  const token = localStorage.getItem('token')
  try {
    await fetch(`${API_BASE}/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    })
  } catch (err) {
    // ignore network errors for logout convenience
  }
  localStorage.removeItem('token')
}

export function authFetch(path, opts = {}) {
  const token = localStorage.getItem('token')
  const headers = { ...(opts.headers || {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) }
  return fetch(`${API_BASE}${path}`, { ...opts, headers })
}

export default { login, signup, logout, authFetch }
