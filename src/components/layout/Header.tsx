import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const NAV = [
  { to: '/category/thrones',      label: 'Throne Room' },
  { to: '/category/banquet-hall', label: 'Banquet Hall' },
  { to: '/category/workshop',     label: 'Workshop' },
  { to: '/category/hearth',       label: 'Hearth' },
  { to: '/about',                 label: 'About' },
] as const

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Close the drawer whenever a navigation completes (any pathname change).
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Lock body scroll while the drawer is up.
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-wood-900/10 bg-parchment-100/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-baseline justify-between gap-6 px-6 py-5 md:gap-12 md:px-8 md:py-6">
          <Link
            to="/"
            aria-label="Hearth & Hall — home"
            className="font-display text-[1.4rem] leading-none tracking-tight text-wood-900 md:text-[1.65rem]"
          >
            Hearth <span className="amp">&amp;</span> Hall
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-10 font-accent text-[11px] uppercase tracking-[0.24em] text-wood-800">
              {NAV.map(item => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      [
                        'group relative inline-block py-1 transition-colors duration-300',
                        'hover:text-candle-500',
                        isActive ? 'text-candle-500' : '',
                      ].join(' ')
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        <span
                          aria-hidden
                          className={[
                            'pointer-events-none absolute inset-x-0 -bottom-px h-px origin-center',
                            'bg-candle-500 transition-transform duration-300 ease-out',
                            'group-hover:scale-x-100',
                            isActive ? 'scale-x-100' : 'scale-x-0',
                          ].join(' ')}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile burger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="grid size-10 place-items-center md:hidden"
          >
            <Burger />
          </button>
        </div>
      </header>

      <MobileDrawer open={open} onClose={() => setOpen(false)} />
    </>
  )
}

interface DrawerProps {
  open: boolean
  onClose: () => void
}

function MobileDrawer({ open, onClose }: DrawerProps) {
  return (
    <div
      id="mobile-nav"
      role="dialog"
      aria-modal="true"
      aria-label="Primary navigation"
      className={[
        'fixed inset-0 z-50 md:hidden',
        'transition-opacity duration-500 ease-out',
        open ? 'opacity-100' : 'pointer-events-none opacity-0',
      ].join(' ')}
    >
      {/* Parchment background — same ambient texture as the rest of the site */}
      <div className="absolute inset-0 bg-parchment-100" />
      <div
        className="pointer-events-none absolute inset-0 opacity-25 mix-blend-multiply"
        aria-hidden
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.24  0 0 0 0 0.16  0 0 0 0 0.08  0 0 0 0.6 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          backgroundSize: '260px 260px',
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_40%,rgba(245,199,106,0.16),transparent_70%)]" />

      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close menu"
        className="absolute right-5 top-5 grid size-10 place-items-center text-wood-900"
      >
        <CloseIcon />
      </button>

      {/* Drawer content */}
      <div className="relative flex h-full flex-col px-8 pt-20 pb-10">
        <p className="font-display text-4xl text-wood-900">
          Hearth <span className="amp">&amp;</span> Hall
        </p>

        <nav aria-label="Primary mobile" className="mt-14 flex-1">
          <ul className="space-y-4">
            {NAV.map((item, i) => (
              <li
                key={item.to}
                className={[
                  'transition-all duration-500 ease-out',
                  open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3',
                ].join(' ')}
                style={{ transitionDelay: open ? `${0.12 + i * 0.06}s` : '0s' }}
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    [
                      'block font-display text-[2.25rem] leading-tight transition-colors duration-300',
                      isActive ? 'text-candle-500' : 'text-wood-900 hover:text-candle-500',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <p
          className={[
            'mt-12 font-accent text-[10px] uppercase tracking-[0.34em] text-wood-700',
            'transition-opacity duration-700',
            open ? 'opacity-100 delay-500' : 'opacity-0',
          ].join(' ')}
        >
          Forged · Anno MMXXVI
        </p>
      </div>
    </div>
  )
}

function Burger() {
  return (
    <svg
      width="22"
      height="14"
      viewBox="0 0 22 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className="text-wood-900"
      aria-hidden
    >
      <line x1="2" y1="3"  x2="20" y2="3" />
      <line x1="2" y1="11" x2="14" y2="11" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden
    >
      <line x1="3" y1="3" x2="15" y2="15" />
      <line x1="15" y1="3" x2="3" y2="15" />
    </svg>
  )
}
