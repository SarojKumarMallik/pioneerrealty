import React from 'react'
import pioneerEmblem from '../../assets/pioneer-emblem.png'
import mainEstateImg from '../../assets/breadcrumb-about.jpg'
import detailVillaImg from '../../assets/breadcrumb-reviews.jpg'
import './HomeAbout.css'

const CAPABILITIES = [
  {
    title: '13+ Years Expertise',
    detail: 'Trusted real estate broker & Channel Partner (CP)',
    icon: (
      <path d="M12 3.3 3 10.6V21h6.2v-6.2h5.6V21H21V10.6L12 3.3Z" />
    ),
  },
  {
    title: 'Vangani West & East',
    detail: '1 RK ₹12.50L · 1 BHK ₹16.50L · 2 BHK ₹23.50L',
    icon: (
      <path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v4h5a1 1 0 0 1 1 1v11h-2v-2h-4v2H4Zm4-13v2h2V8H8Zm0 4v2h2v-2H8Zm6 0v2h4v-2h-4Zm0 4v2h4v-2h-4Z" />
    ),
  },
  {
    title: 'Badlapur West Homes',
    detail: '1 BHK from ₹26 Lakhs · 2 BHK from ₹35 Lakhs',
    icon: (
      <path d="M12 2 4 5.5v6.2c0 5.05 3.41 9.74 8 10.95 4.59-1.21 8-5.9 8-10.95V5.5L12 2Zm-1.2 13.6-3.4-3.4 1.4-1.4 2 2 4.6-4.6 1.4 1.4-6 6Z" />
    ),
  },
  {
    title: 'Zero Brokerage CP',
    detail: 'Direct developer pricing & loan support',
    icon: (
      <path d="M4 19h16v2H2V3h2v16Zm3-4 4-4 3 3 5-6 1.5 1.3-6.4 7.7-3-3-2.6 2.6L7 15Z" />
    ),
  },
]

const HomeAbout = ({ onNavigate, onBookSiteVisit }) => {
  return (
    <section className="home-about-section" aria-label="About Pioneer Realty">
      <div className="home-about-grid">
        <div className="home-about-bento">
          <div className="bento-main-card">
            <img
              src={mainEstateImg}
              alt="Pioneer Realty architectural skyline tower"
              className="bento-main-img"
            />
            <div className="bento-main-scrim" aria-hidden="true" />
            <div className="bento-glass-overlay">
              <img
                src={pioneerEmblem}
                alt=""
                aria-hidden="true"
                className="bento-emblem"
              />
              <div>
                <span className="bento-badge-title">Pioneer Realty · Channel Partner</span>
                <span className="bento-badge-sub">Dream | Invest | Grow</span>
              </div>
            </div>
          </div>

          <div className="bento-bottom-row">
            <div className="bento-thumb-card">
              <img
                src={detailVillaImg}
                alt="Illuminated luxury residential pavilion"
                className="bento-thumb-img"
              />
            </div>

            <div className="bento-metric-card">
              <span className="bento-metric-num">13+</span>
              <span className="bento-metric-label">Years of Real Estate &amp; CP Experience</span>
              <span className="bento-metric-cities">Vangani West · Vangani East · Badlapur</span>
            </div>
          </div>
        </div>

        <div className="home-about-content">
          <span className="about-pill-eyebrow">About Pioneer Realty</span>

          <h2 className="home-about-title">
            Modern Real Estate Advisory Built for{' '}
            <span className="home-about-highlight">Lasting Value</span>
          </h2>

          <p className="home-about-lead">
            With over 13 years of real estate brokerage experience and now operating as a dedicated Channel Partner (CP), Pioneer Realty connects homebuyers with trusted RERA-approved 1 RK, 1 BHK, and 2 BHK projects across Vangani (West &amp; East) and Badlapur West.
          </p>

          <div className="capabilities-grid">
            {CAPABILITIES.map((item) => (
              <div key={item.title} className="capability-card">
                <span className="capability-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">{item.icon}</svg>
                </span>
                <div className="capability-text">
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="home-about-actions">
            <button
              type="button"
              className="about-cta-primary"
              onClick={() => onNavigate && onNavigate('properties')}
            >
              Explore Properties →
            </button>
            <button
              type="button"
              className="about-cta-secondary"
              onClick={() => (onBookSiteVisit ? onBookSiteVisit() : onNavigate && onNavigate('contact'))}
            >
              Book Site Visit
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeAbout
