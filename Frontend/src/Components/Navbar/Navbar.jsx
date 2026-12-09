import React, { useEffect, useState } from 'react'
import pioneerEmblem from '../../assets/pioneer-emblem.png'
import './Navbar.css'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'properties', label: 'Properties' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Customer Review' },
  { id: 'contact', label: 'Contact Us' },
]

const DRAWER_SOCIALS = [
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    cls: 'facebook',
    icon: (
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.5-1.46h1.6V4.45c-.28-.04-1.23-.12-2.34-.12-2.32 0-3.9 1.42-3.9 4.02v2.15H8v3h2.36V21h3.14Z" />
    ),
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    cls: 'instagram',
    icon: (
      <path d="M7.8 3h8.4A4.8 4.8 0 0 1 21 7.8v8.4a4.8 4.8 0 0 1-4.8 4.8H7.8A4.8 4.8 0 0 1 3 16.2V7.8A4.8 4.8 0 0 1 7.8 3Zm0 1.8A3 3 0 0 0 4.8 7.8v8.4a3 3 0 0 0 3 3h8.4a3 3 0 0 0 3-3V7.8a3 3 0 0 0-3-3H7.8Zm8.95 1.35a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM12 7.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 1.8A2.7 2.7 0 1 0 14.7 12 2.7 2.7 0 0 0 12 9.3Z" />
    ),
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/918828252777',
    cls: 'whatsapp',
    icon: (
      <path d="M12.04 2a9.9 9.9 0 0 0-8.52 14.95L2 22l5.2-1.36A9.9 9.9 0 1 0 12.04 2Zm5.78 13.97c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.13.1-1.82-.12-.42-.14-.96-.32-1.66-.62-2.92-1.26-4.82-4.2-4.96-4.4-.14-.2-1.18-1.57-1.18-3 0-1.42.74-2.12 1-2.41.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .9 2.15.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.14.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    cls: 'youtube',
    icon: (
      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81ZM10 15.2V8.8L15.6 12 10 15.2Z" />
    ),
  },
]

const Navbar = ({ activePage, onNavigate, onBookSiteVisit }) => {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = ''
      return undefined
    }

    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  const handleLinkClick = (pageId) => {
    setMenuOpen(false)
    if (onNavigate) {
      onNavigate(pageId)
    }
  }

  const handleToggleMenu = () => {
    setMenuOpen((prev) => !prev)
  }

  return (
    <>
      <header className="navbar-wrapper">
        <nav className="navbar" aria-label="Primary navigation">
          <a
            href="/"
            className="navbar-brand"
            onClick={(e) => {
              e.preventDefault()
              handleLinkClick('home')
            }}
          >
            <img
              src={pioneerEmblem}
              alt="Pioneer Realty Logo"
              className="brand-logo-img"
            />
            <span className="brand-text">
              <span className="brand-title">PIONEER REALTY</span>
              <span className="brand-subtitle">DREAM | INVEST | GROW</span>
            </span>
          </a>

          <ul className="navbar-links">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id
              return (
                <li key={item.id}>
                  <a
                    href={item.id === 'home' ? '/' : `/${item.id}`}
                    className={`nav-link ${isActive ? 'is-active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault()
                      handleLinkClick(item.id)
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="navbar-actions">
            <button
              type="button"
              className="nav-primary-btn"
              onClick={() => (onBookSiteVisit ? onBookSiteVisit() : handleLinkClick('contact'))}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="nav-btn-icon">
                <path d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1.5A2.5 2.5 0 0 1 22 6.5v13A2.5 2.5 0 0 1 19.5 22h-15A2.5 2.5 0 0 1 2 19.5v-13A2.5 2.5 0 0 1 4.5 4H6V3a1 1 0 0 1 1-1Zm12.5 8h-15v9.5c0 .28.22.5.5.5h14a.5.5 0 0 0 .5-.5V10ZM12 12.2a2.5 2.5 0 0 1 2.5 2.5c0 1.75-2.5 4.3-2.5 4.3s-2.5-2.55-2.5-4.3a2.5 2.5 0 0 1 2.5-2.5Z" />
              </svg>
              <span>Book Site Visit</span>
            </button>
          </div>

          <button
            type="button"
            className={`navbar-toggle ${menuOpen ? 'is-open' : ''}`}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={handleToggleMenu}
          >
            <span className="toggle-line" />
            <span className="toggle-line" />
            <span className="toggle-line" />
          </button>
        </nav>
      </header>

      <div
        className={`mobile-drawer-overlay ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
      />

      <aside
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation drawer"
      >
        <div className="drawer-header">
          <a
            href="/"
            className="drawer-brand"
            onClick={(e) => {
              e.preventDefault()
              handleLinkClick('home')
            }}
          >
            <img
              src={pioneerEmblem}
              alt="Pioneer Realty"
              className="drawer-logo-img"
            />
            <span className="drawer-brand-text">
              <span className="drawer-brand-title">PIONEER REALTY</span>
              <span className="drawer-brand-sub">DREAM | INVEST | GROW</span>
            </span>
          </a>

          <button
            type="button"
            className="drawer-close-btn"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4 6.4 5Z" />
            </svg>
          </button>
        </div>

        <nav className="drawer-nav" aria-label="Mobile navigation links">
          <ul className="mobile-links">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id
              return (
                <li key={item.id}>
                  <a
                    href={item.id === 'home' ? '/' : `/${item.id}`}
                    className={`mobile-link ${isActive ? 'is-active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault()
                      handleLinkClick(item.id)
                    }}
                  >
                    <span>{item.label}</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="mobile-link-arrow">
                      <path d="m9.3 6.3 5.7 5.7-5.7 5.7-1.4-1.4 4.3-4.3-4.3-4.3 1.4-1.4Z" />
                    </svg>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="drawer-footer">
          <div className="drawer-contact-box">
            <div className="drawer-contact-row">
              <span className="drawer-contact-label">Mobile</span>
              <span className="drawer-contact-val">
                <a href="tel:+918828252777">+91 88282 52777</a> /{' '}
                <a href="tel:+917977908454">+91 79779 08454</a>
              </span>
            </div>
            <a href="mailto:pjshah1955@gmail.com" className="drawer-contact-row">
              <span className="drawer-contact-label">Email</span>
              <span className="drawer-contact-val">pjshah1955@gmail.com</span>
            </a>
            <div className="drawer-contact-row">
              <span className="drawer-contact-label">Location</span>
              <span className="drawer-contact-val">Vangani &amp; Badlapur, MH</span>
            </div>
          </div>

          <div className="drawer-socials" aria-label="Social links">
            {DRAWER_SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                className={`drawer-social-btn drawer-social-${social.cls}`}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {social.icon}
                </svg>
              </a>
            ))}
          </div>

          <button
            type="button"
            className="nav-primary-btn mobile-full-btn"
            onClick={() => {
              setMenuOpen(false)
              if (onBookSiteVisit) {
                onBookSiteVisit()
              } else {
                handleLinkClick('contact')
              }
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="nav-btn-icon">
              <path d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1.5A2.5 2.5 0 0 1 22 6.5v13A2.5 2.5 0 0 1 19.5 22h-15A2.5 2.5 0 0 1 2 19.5v-13A2.5 2.5 0 0 1 4.5 4H6V3a1 1 0 0 1 1-1Zm12.5 8h-15v9.5c0 .28.22.5.5.5h14a.5.5 0 0 0 .5-.5V10ZM12 12.2a2.5 2.5 0 0 1 2.5 2.5c0 1.75-2.5 4.3-2.5 4.3s-2.5-2.55-2.5-4.3a2.5 2.5 0 0 1 2.5-2.5Z" />
            </svg>
            <span>Book Site Visit</span>
          </button>
        </div>
      </aside>
    </>
  )
}

export default Navbar
