import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useBag } from '../state/bag'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { count } = useBag()
  const { pathname } = useLocation()
  const btn = useRef<HTMLButtonElement>(null)

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); btn.current?.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="wordmark" aria-label="TISETHOR, home">TISETHOR</Link>
        <nav aria-label="Primary" id="primary-nav" className={`nav ${open ? 'is-open' : ''}`}>
          <NavLink to="/shop">SHOP</NavLink>
          <NavLink to="/our-story">OUR STORY</NavLink>
          <NavLink to="/bag" className="bag-link">BAG <span aria-hidden="true">({count})</span><span className="sr-only"> , {count} items</span></NavLink>
        </nav>
        <button ref={btn} type="button" className="menu-btn" aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen((o) => !o)}>
          {open ? 'CLOSE' : 'MENU'}
        </button>
      </div>
    </header>
  )
}
