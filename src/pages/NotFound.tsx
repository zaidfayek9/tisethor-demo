import { useEffect } from 'react'
import { Link } from 'react-router-dom'
export default function NotFound() {
  useEffect(() => { document.title = 'Page not found | TISETHOR (concept)' }, [])
  return (
    <div className="container page">
      <p className="eyebrow">404</p>
      <h1>Page not found.</h1>
      <p className="muted lead">This page does not exist.</p>
      <Link to="/shop" className="btn btn-dark">EXPLORE THE COLLECTION</Link>
    </div>
  )
}
