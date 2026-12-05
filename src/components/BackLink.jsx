import { Link } from 'react-router-dom'
import './BackLink.css'

export function BackLink({ to, label }) {
  return (
    <Link to={to} className="back-link" aria-label={label}>
      ← {label}
    </Link>
  )
}
