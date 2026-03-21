'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LINKS = [
  { label: 'Home',     href: '/'         },
  { label: 'About Us', href: '/about'    },
  { label: 'Services', href: '/services' },
]

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [isLight,   setIsLight]   = useState(false)
  const [bgVisible, setBgVisible] = useState(true)  // bg hides on scroll down
  const [open,      setOpen]      = useState(false)
  const lastY = useRef(0)
  const path  = usePathname()

  useEffect(() => {
    const handle = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setIsLight(y > 650)
      // Hide background when scrolling DOWN, show when scrolling UP or at top
      if (y < 80) {
        setBgVisible(true)
      } else if (y > lastY.current + 8) {
        setBgVisible(false)   // scrolling down → hide bg
      } else if (y < lastY.current - 8) {
        setBgVisible(true)    // scrolling up → show bg
      }
      lastY.current = y
    }
    window.addEventListener('scroll', handle, { passive: true })
    return () => window.removeEventListener('scroll', handle)
  }, [])

  useEffect(() => setOpen(false), [path])

  const navClass = 'nav-root'
    + (scrolled  ? ' nav-scrolled' : ' nav-top')
    + (isLight   ? ' nav-light'    : '')
    + (bgVisible ? ''              : ' nav-no-bg')

  return (
    <nav className={navClass} suppressHydrationWarning>
      <div className="nav-inner">

        <Link href="/" className="nav-logo">
          <div className="nav-logo-row">
            <span className="nav-logo-inno">Inno</span>
            <span className="nav-logo-vix">vix</span>
          </div>
          <span className="nav-logo-sub">Branding Studio</span>
        </Link>

        <div className="nav-pills-wrap">
          <div className="nav-pills">
            {LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className={'nav-pill' + (path === href ? ' active' : '')}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div className="nav-cta-wrap">
          <Link href="mailto:hello@innovixstudio.com" className="nav-cta">
            Start Project
          </Link>
        </div>

        <button
          className={'ham-btn' + (open ? ' ham-open' : '')}
          onClick={() => setOpen(o => !o)}
          aria-label="Menu"
        >
          <span className="ham-line" />
          <span className="ham-line" />
          <span className="ham-line" />
        </button>
      </div>

      {open && (
        <div className="mob-menu">
          {LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className={'mob-link' + (path === href ? ' mob-active' : '')}
            >
              {label}
            </Link>
          ))}
          <Link href="mailto:hello@innovixstudio.com" className="mob-cta">
            Start Project
          </Link>
        </div>
      )}
    </nav>
  )
}
