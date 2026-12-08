import React from 'react'
import pioneerLogo from '../../assets/pioneer-logo.png'
import { PROPERTIES } from '../../data/propertiesData'
import './Footer.css'

const CURRENT_YEAR = new Date().getFullYear()

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'properties', label: 'Properties' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Customer Review' },
  { id: 'contact', label: 'Contact Us' },
]

const FOOTER_SOCIALS = [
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
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    cls: 'linkedin',
    icon: (
      <path d="M6.5 8.5A1.75 1.75 0 1 1 6.5 5a1.75 1.75 0 0 1 0 3.5ZM5 10h3v9H5v-9Zm5 0h2.88v1.23h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.6V19h-3v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.09-1.6 2.21V19H10v-9Z" />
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

const Footer = ({ onNavigate, onProjectSelect }) => {
  const handleLinkClick = (event, pageId) => {
    event.preventDefault()
    if (onNavigate) {
      onNavigate(pageId)
    }
  }

  const handleProjectClick = (event, project) => {
    event.preventDefault()
    if (onProjectSelect) {
      onProjectSelect(project)
    } else if (onNavigate) {
      onNavigate('properties')
    }
  }

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <a
              href="/"
              className="footer-brand"
              onClick={(e) => handleLinkClick(e, 'home')}
            >
              <img
                src={pioneerLogo}
                alt="Pioneer Realty Logo"
                className="footer-logo-img"
              />
            </a>

            <p className="footer-description">
              13+ years of trusted real estate brokerage &amp; Channel Partner (CP) advisory for RERA-approved 1 RK, 1 BHK, and 2 BHK homes in Vangani &amp; Badlapur.
            </p>

            <div className="footer-socials" aria-label="Social media">
              {FOOTER_SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className={`social-pill social-pill-${social.cls}`}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="social-pill-icon">
                    {social.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              {QUICK_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.id === 'home' ? '/' : `/${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Projects</h3>
            <ul className="footer-links">
              {PROPERTIES.slice(0, 6).map((project) => (
                <li key={project.id}>
                  <a
                    href={`/properties/${project.slug}`}
                    onClick={(e) => handleProjectClick(e, project)}
                  >
                    {project.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-address-col">
            <h3 className="footer-heading">Get in Touch</h3>

            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="footer-contact-icon">
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
                </svg>
                <span>
                  <a href="tel:+918828252777">+91 88282 52777</a> /{' '}
                  <a href="tel:+917977908454">+91 79779 08454</a>
                </span>
              </div>

              <a href="mailto:pjshah1955@gmail.com" className="footer-contact-item">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="footer-contact-icon">
                  <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.51l8 5.33 8-5.33V7H4Zm16 10V9.91l-7.45 4.97a1 1 0 0 1-1.1 0L4 9.91V17h16Z" />
                </svg>
                <span>pjshah1955@gmail.com</span>
              </a>

              <div className="footer-contact-item footer-location-row">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="footer-contact-icon">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5Z" />
                </svg>
                <span>Vangani West &amp; Badlapur West, Thane, Maharashtra 421503</span>
              </div>
            </div>

            <div className="footer-map-wrap">
              <iframe
                title="Pioneer Realty Office Location Map"
                src="https://www.google.com/maps?q=Vangani+West,+Thane,+Maharashtra+421503&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="footer-map-iframe"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p className="footer-copyright">
            © {CURRENT_YEAR} Pioneer Realty. All rights reserved.
          </p>
          <div className="footer-legal">
            <span>Dream · Invest · Grow</span>
            <span aria-hidden="true">·</span>
            <span>Licensed Real Estate Advisory</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
