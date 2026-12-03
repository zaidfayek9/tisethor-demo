import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import { announce, useBag } from '../state/bag'

export default function Layout() {
  const { pathname } = useLocation()
  const { message } = useBag()
  useEffect(() => { window.scrollTo(0, 0); announce('') }, [pathname])
  useEffect(() => {
    if (!message) return
    const t = window.setTimeout(() => announce(''), 5000)
    return () => window.clearTimeout(t)
  }, [message])
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <div className={`toast ${message ? 'is-on' : ''}`} role="status" aria-live="polite">{message}</div>
    </>
  )
}
