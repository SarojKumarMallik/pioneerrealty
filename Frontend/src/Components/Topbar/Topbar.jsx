import React from 'react'
import './Topbar.css'

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    icon: (
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.5-1.46h1.6V4.45c-.28-.04-1.23-.12-2.34-.12-2.32 0-3.9 1.42-3.9 4.02v2.15H8v3h2.36V21h3.14Z" />
    ),
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <path d="M7.8 3h8.4A4.8 4.8 0 0 1 21 7.8v8.4a4.8 4.8 0 0 1-4.8 4.8H7.8A4.8 4.8 0 0 1 3 16.2V7.8A4.8 4.8 0 0 1 7.8 3Zm0 1.8A3 3 0 0 0 4.8 7.8v8.4a3 3 0 0 0 3 3h8.4a3 3 0 0 0 3-3V7.8a3 3 0 0 0-3-3H7.8Zm8.95 1.35a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM12 7.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 1.8A2.7 2.7 0 1 0 14.7 12 2.7 2.7 0 0 0 12 9.3Z" />
    ),
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/918828252777',
    icon: (
      <path d="M12.04 2a9.9 9.9 0 0 0-8.52 14.95L2 22l5.2-1.36A9.9 9.9 0 1 0 12.04 2Zm5.78 13.97c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.13.1-1.82-.12-.42-.14-.96-.32-1.66-.62-2.92-1.26-4.82-4.2-4.96-4.4-.14-.2-1.18-1.57-1.18-3 0-1.42.74-2.12 1-2.41.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .9 2.15.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.14.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    icon: (
      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81ZM10 15.2V8.8L15.6 12 10 15.2Z" />
    ),
  },
]

const Topbar = ({ onNavigate }) => {
  const handleLocationClick = (event) => {
    event.preventDefault()
    if (onNavigate) {
      onNavigate('contact')
    }
  }

  return (
    <div className="topbar" role="region" aria-label="Company contact and social bar">
      <div className="topbar-inner">
        <div className="topbar-left">
          <a href="mailto:pjshah1955@gmail.com" className="topbar-item">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="topbar-icon">
              <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.51l8 5.33 8-5.33V7H4Zm16 10V9.91l-7.45 4.97a1 1 0 0 1-1.1 0L4 9.91V17h16Z" />
            </svg>
            <span>pjshah1955@gmail.com</span>
          </a>

          <span className="topbar-divider" aria-hidden="true" />

          <span className="topbar-item">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="topbar-icon">
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
            </svg>
            <a href="tel:+918828252777" className="topbar-item">+91 88282 52777</a>
            <span aria-hidden="true">/</span>
            <a href="tel:+917977908454" className="topbar-item">+91 79779 08454</a>
          </span>

          <span className="topbar-divider topbar-hide-sm" aria-hidden="true" />

          <a
            href="/contact"
            className="topbar-item topbar-hide-sm"
            onClick={handleLocationClick}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="topbar-icon">
              <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5Z" />
            </svg>
            <span>Vangani &amp; Badlapur, Maharashtra</span>
          </a>
        </div>

        <div className="topbar-right">
          <div className="topbar-socials" aria-label="Social Media Links">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                title={social.name}
                className={`topbar-social-btn topbar-social-${social.name.toLowerCase()}`}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="topbar-social-icon">
                  {social.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Topbar
