import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { initSmoothScroll, getLenis } from '@/lib/scroll'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  useEffect(() => initSmoothScroll(), [])

  return (
    <div className="flex min-h-svh flex-col">
      <ScrollToTopOnNavigate />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

/**
 * Reset the scroll position on every route change. Uses Lenis when it's
 * active (smooth mode) so the jump stays consistent with the rest of the
 * scrolling, otherwise falls back to the platform.
 */
function ScrollToTopOnNavigate() {
  const { pathname } = useLocation()
  useEffect(() => {
    const lenis = getLenis()
    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
  }, [pathname])
  return null
}
