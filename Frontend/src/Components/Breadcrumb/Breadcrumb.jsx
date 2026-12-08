import React from 'react'
import aboutBannerImg from '../../assets/breadcrumb-about.jpg'
import propertiesBannerImg from '../../assets/breadcrumb-properties.jpg'
import galleryBannerImg from '../../assets/breadcrumb-gallery.jpg'
import reviewsBannerImg from '../../assets/breadcrumb-reviews.jpg'
import contactBannerImg from '../../assets/breadcrumb-contact.jpg'
import './Breadcrumb.css'

const PAGE_CONFIG = {
  about: {
    label: 'About Us',
    image: aboutBannerImg,
  },
  properties: {
    label: 'Properties',
    image: propertiesBannerImg,
  },
  gallery: {
    label: 'Gallery',
    image: galleryBannerImg,
  },
  reviews: {
    label: 'Customer Review',
    image: reviewsBannerImg,
  },
  contact: {
    label: 'Contact Us',
    image: contactBannerImg,
  },
}

const Breadcrumb = ({ activePage, selectedProperty, onNavigate }) => {
  const isPropertyDetail = activePage === 'property-detail' && selectedProperty
  const config = isPropertyDetail
    ? { label: selectedProperty.title, image: selectedProperty.image }
    : PAGE_CONFIG[activePage]

  if (!config) {
    return null
  }

  const handleLinkClick = (event, pageId) => {
    event.preventDefault()
    if (onNavigate) {
      onNavigate(pageId)
    }
  }

  return (
    <section
      className="page-banner"
      aria-label={`${config.label} header`}
      style={{ backgroundImage: `url(${config.image})` }}
    >
      <div className="page-banner-media" aria-hidden="true">
        <img src={config.image} alt="" className="page-banner-img" />
        <div className="page-banner-overlay" />
      </div>

      <div className="page-banner-content">
        <h1 className="page-banner-title">{config.label}</h1>

        <nav className="banner-breadcrumb-pill" aria-label="Breadcrumb">
          <ol className="banner-breadcrumb-list">
            <li className="banner-breadcrumb-item">
              <a
                href="/"
                className="banner-breadcrumb-link"
                onClick={(e) => handleLinkClick(e, 'home')}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="banner-home-icon"
                >
                  <path d="M12 3.3 3 10.6V21h6.2v-6.2h5.6V21H21V10.6L12 3.3Z" />
                </svg>
                <span>Home</span>
              </a>
            </li>

            <li className="banner-breadcrumb-sep" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="banner-chevron">
                <path d="m9.3 6.3 5.7 5.7-5.7 5.7-1.4-1.4 4.3-4.3-4.3-4.3 1.4-1.4Z" />
              </svg>
            </li>

            {isPropertyDetail ? (
              <>
                <li className="banner-breadcrumb-item">
                  <a
                    href="/properties"
                    className="banner-breadcrumb-link"
                    onClick={(e) => handleLinkClick(e, 'properties')}
                  >
                    Properties
                  </a>
                </li>

                <li className="banner-breadcrumb-sep" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="banner-chevron">
                    <path d="m9.3 6.3 5.7 5.7-5.7 5.7-1.4-1.4 4.3-4.3-4.3-4.3 1.4-1.4Z" />
                  </svg>
                </li>

                <li className="banner-breadcrumb-item">
                  <span className="banner-breadcrumb-current" aria-current="page">
                    {selectedProperty.title}
                  </span>
                </li>
              </>
            ) : activePage === 'contact' && selectedProperty ? (
              <>
                <li className="banner-breadcrumb-item">
                  <a
                    href="/properties"
                    className="banner-breadcrumb-link"
                    onClick={(e) => handleLinkClick(e, 'properties')}
                  >
                    Properties
                  </a>
                </li>

                <li className="banner-breadcrumb-sep" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="banner-chevron">
                    <path d="m9.3 6.3 5.7 5.7-5.7 5.7-1.4-1.4 4.3-4.3-4.3-4.3 1.4-1.4Z" />
                  </svg>
                </li>

                <li className="banner-breadcrumb-item">
                  <a
                    href="/contact"
                    className="banner-breadcrumb-link"
                    onClick={(e) => handleLinkClick(e, 'contact')}
                  >
                    {config.label}
                  </a>
                </li>

                <li className="banner-breadcrumb-sep" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="banner-chevron">
                    <path d="m9.3 6.3 5.7 5.7-5.7 5.7-1.4-1.4 4.3-4.3-4.3-4.3 1.4-1.4Z" />
                  </svg>
                </li>

                <li className="banner-breadcrumb-item">
                  <span className="banner-breadcrumb-current" aria-current="page">
                    {selectedProperty.title}
                  </span>
                </li>
              </>
            ) : (
              <li className="banner-breadcrumb-item">
                <span className="banner-breadcrumb-current" aria-current="page">
                  {config.label}
                </span>
              </li>
            )}
          </ol>
        </nav>
      </div>

      <svg
        className="page-banner-wave"
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,36 C280,86 640,-8 1020,44 C1220,72 1345,58 1440,34 L1440,84 L0,84 Z"
          fill="var(--bg-page)"
        />
      </svg>
    </section>
  )
}

export default Breadcrumb
