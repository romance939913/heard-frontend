import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './page.css'

export default function Logout() {
  const navigate = useNavigate()
  useEffect(() => {
      ;(async () => {
        try {
          await apiLogout()
        } catch (err) {
          // ignore
        }
        navigate('/')
      })()
  }, [navigate])
  return (
    <div className="page">
      <p>Logging out...</p>
    </div>
  )
}
