import React from 'react'
import {
  ArrowUpRight,
  BadgePercent,
  Bath,
  BedDouble,
  Building2,
  FileCheck2,
  Headphones,
  MapPin,
  Maximize2,
  ReceiptText,
} from 'lucide-react'
import Herosection from '../../Components/Herosection/Herosection'
import Testimonials from '../../Components/Testimonials/Testimonials'
import Faq from '../../Components/Faq/Faq'
import { PROPERTIES, SERVICES } from '../../data/propertiesData'
import './Home.css'

const SERVICE_ICONS = {
  'legally-verified': FileCheck2,
  'quality-built': Building2,
  'zero-brokerage': BadgePercent,
  'dedicated-support': Headphones,
  'transparent-pricing': ReceiptText,
}

const FEATURED_IDS = ['pr-101', 'pr-105', 'pr-103']

const Home = ({ onNavigate, onSelectProperty, onBookSiteVisit }) => {
  const featuredProperties = FEATURED_IDS.map((id) =>
    PROPERTIES.find((p) => p.id === id)
  ).filter(Boolean)

  const handleHeroSearch = () => {
    const target = document.getElementById('featured-properties')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="home-page">
      <Herosection
        onSearch={handleHeroSearch}
        onNavigate={onNavigate}
        onBookSiteVisit={onBookSiteVisit}
      />

      <section
        id="featured-properties"
        className="properties-section"
        aria-label="Featured Properties"
      >
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">Curated Portfolio</span>
            <h2 className="section-title">Featured Properties</h2>
          </div>

          <button
            type="button"
            className="featured-view-more-btn"
            onClick={() => onNavigate && onNavigate('properties')}
          >
            <span>View More Properties</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </button>
        </div>

        <div className="properties-grid">
          {featuredProperties.map((property) => (
            <article
              key={property.id}
              className="property-card"
              onClick={() => onSelectProperty && onSelectProperty(property)}
            >
              <div className="property-media">
                <img
                  src={property.image}
                  alt={property.title}
                  className="property-media-img"
                />
                <div className="property-media-scrim" aria-hidden="true" />
                <div className="property-media-top">
                  <span className="property-badge">{property.badge}</span>
                  <span className="property-category-tag">{property.category}</span>
                </div>
                <div className="property-media-price">{property.price}</div>
              </div>

              <div className="property-body">
                <h3 className="property-title">{property.title}</h3>
                <p className="property-location">
                  <MapPin size={14} aria-hidden="true" />
                  <span>{property.location}</span>
                </p>

                <div className="property-specs">
                  {property.beds !== null && (
                    <span className="spec-item">
                      <BedDouble size={15} aria-hidden="true" />
                      <span>{property.beds}</span>
                    </span>
                  )}
                  {property.baths !== null && (
                    <span className="spec-item">
                      <Bath size={15} aria-hidden="true" />
                      <span>{property.baths}</span>
                    </span>
                  )}
                  <span className="spec-item">
                    <Maximize2 size={14} aria-hidden="true" />
                    <span>{property.sqft}</span>
                  </span>
                </div>

                <button
                  type="button"
                  className="property-cta-btn"
                  onClick={(e) => {
                    e.stopPropagation()
                    if (onSelectProperty) onSelectProperty(property)
                  }}
                >
                  <span>View Property</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="services-band" aria-label="Why Choose Pioneer Realty">
        <div className="services-header">
          <span className="section-eyebrow">Why Choose Us</span>
          <h2 className="section-title">Why Choose Pioneer Realty</h2>
          <p className="services-lead">
            Every property we deliver combines verified legal clarity, enduring engineering, and transparent client care.
          </p>
        </div>

        <div className="services-strip">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id]
            return (
              <article key={service.id} className="service-feature">
                <span className="service-medallion" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </article>
            )
          })}
        </div>
      </section>

      <Testimonials onNavigate={onNavigate} />

      <Faq onNavigate={onNavigate} />
    </div>
  )
}

export default Home
