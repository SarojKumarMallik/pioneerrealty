import React from 'react'
import pioneerEmblem from '../../assets/pioneer-emblem.png'
import ctaShowcaseImg from '../../assets/ashtavinayak-complex/ashtavinayak-1.jpg'
import './CtaBanner.css'

const HIGHLIGHTS = [
  'Verified Title & Valuation',
  'Guided Private Site Tours',
  'Zero-Pressure Advisory',
]

const CtaBanner = ({ activePage, onNavigate, onBookSiteVisit }) => {
  const isPropertiesPage = activePage === 'properties'
  const secondaryTarget = isPropertiesPage ? 'gallery' : 'properties'
  const secondaryLabel = isPropertiesPage ? 'View Gallery' : 'Explore Properties'

  return (
    <section className="cta-banner" aria-label="Schedule a site visit">
      <div className="cta-showcase-card">
        <div className="cta-left-col">
          <span className="cta-eyebrow">Pioneer Realty Advisory</span>
          <h2 className="cta-title">
            Planning to Buy, Sell, or Lease a Signature Property?
          </h2>
          <p className="cta-copy">
            Connect directly with our senior property advisors for a personalized walkthrough, transparent valuation, and curated investment options.
          </p>

          <ul className="cta-highlights" aria-label="Advisory guarantees">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="cta-highlight-item">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="cta-check-icon">
                  <path d="M9.55 17.6 4.8 12.85l1.4-1.4 3.35 3.35 8.25-8.25 1.4 1.4-9.65 9.65Z" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="cta-banner-actions">
            <button
              type="button"
              className="cta-primary-btn"
              onClick={() => (onBookSiteVisit ? onBookSiteVisit() : onNavigate && onNavigate('contact'))}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="cta-btn-icon">
                <path d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1.5A2.5 2.5 0 0 1 22 6.5v13A2.5 2.5 0 0 1 19.5 22h-15A2.5 2.5 0 0 1 2 19.5v-13A2.5 2.5 0 0 1 4.5 4H6V3a1 1 0 0 1 1-1Zm12.5 8h-15v9.5c0 .28.22.5.5.5h14a.5.5 0 0 0 .5-.5V10ZM12 12.2a2.5 2.5 0 0 1 2.5 2.5c0 1.75-2.5 4.3-2.5 4.3s-2.5-2.55-2.5-4.3a2.5 2.5 0 0 1 2.5-2.5Z" />
              </svg>
              <span>Book Site Visit</span>
            </button>
            <button
              type="button"
              className="cta-secondary-btn"
              onClick={() => onNavigate && onNavigate(secondaryTarget)}
            >
              {secondaryLabel}
            </button>
          </div>
        </div>

        <div className="cta-right-visual">
          <img
            src={ctaShowcaseImg}
            alt="Pioneer Realty architectural terrace showcase"
            className="cta-visual-img"
          />
          <div className="cta-visual-scrim" aria-hidden="true" />
          <div className="cta-floating-badge">
            <img
              src={pioneerEmblem}
              alt=""
              aria-hidden="true"
              className="cta-badge-emblem"
            />
            <div className="cta-badge-text">
              <span className="cta-badge-label">Direct Advisory Line</span>
              <span className="cta-badge-phone">
                <a href="tel:+918828252777">+91 88282 52777</a>
                <span className="cta-phone-sep" aria-hidden="true">/</span>
                <a href="tel:+917977908454">+91 79779 08454</a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CtaBanner
