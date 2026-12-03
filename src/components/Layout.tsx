import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import { useBag } from '../state/bag'

export default function Layout() {
  const { pathname } = useLocation()
  const { message } = useBag()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <div className="sr-only" role="status" aria-live="polite">{message}</div>
    </>
  )
}
