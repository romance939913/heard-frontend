import { Link } from 'react-router-dom'
import './page.css'

export default function Splash() {
  return (
    <div className="splash">
      <h1>Welcome to Heard</h1>
      <p>Share and discover company news and discussions.</p>
      <div className="splash-links">
        <Link to="/login" className="btn">Login</Link>
        <Link to="/signup" className="btn">Sign Up</Link>
        <Link to="/logout" className="btn">Logout</Link>
      </div>
    </div>
  )
}
