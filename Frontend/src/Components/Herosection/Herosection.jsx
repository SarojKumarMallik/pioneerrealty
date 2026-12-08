import React, { useEffect, useState } from 'react'
import { ArrowRight, Award, Building2, CalendarCheck2, MapPin, ShieldCheck, Sparkles } from 'lucide-react'
import heroEstateImg from '../../assets/hero-estate.jpg'
import heroSkylineImg from '../../assets/hero-skyline.jpg'
import './Herosection.css'

const HERO_SLIDES = [
  {
    id: 'slide-villa',
    image: heroEstateImg,
    title: 'Quality Homes in Vangani & Badlapur Starting ₹12.50 Lakhs',
    subtitle:
      '13+ years of trusted real estate brokerage & Channel Partner (CP) expertise for 1 RK, 1 BHK, and 2 BHK residences.',
  },
  {
    id: 'slide-skyline',
    image: heroSkylineImg,
    title: 'Direct Developer CP Projects With Zero Brokerage',
    subtitle:
      'Explore RERA-approved gated communities across Vangani West, Vangani East, and Badlapur West with transparent pricing.',
  },
]

const Herosection = ({ onSearch, onNavigate, onBookSiteVisit }) => {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) {
      return undefined
    }

    const timerId = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5000)

    return () => window.clearInterval(timerId)
  }, [isPaused])

  const handleExploreClick = () => {
    if (onSearch) {
      onSearch({
        category: 'All',
        location: '',
        propertyType: 'All Types',
      })
    } else if (onNavigate) {
      onNavigate('properties')
    }
  }

  const currentSlide = HERO_SLIDES[activeSlide]

  return (
    <section
      className="hero-section"
      aria-label="Featured real estate showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="hero-media-layer" aria-hidden="true">
        <div
          className="hero-slides-track"
          style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {HERO_SLIDES.map((slide) => (
            <div key={slide.id} className="hero-slide-item">
              <img
                src={slide.image}
                alt=""
                className="hero-bg-img"
              />
            </div>
          ))}
        </div>
        <div className="hero-overlay-gradient" />
      </div>

      <div className="hero-inner">
        <div className="hero-top-row">
          <div key={currentSlide.id} className="hero-content">
            <span className="hero-eyebrow">
              <Sparkles size={13} aria-hidden="true" />
              RERA-Approved CP Projects · Vangani &amp; Badlapur
            </span>

            <h1 className="hero-title">{currentSlide.title}</h1>

            <p className="hero-subtitle">{currentSlide.subtitle}</p>

            <div className="hero-actions">
              <button
                type="button"
                className="hero-btn-primary"
                onClick={handleExploreClick}
              >
                <span>Explore Portfolio</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="hero-btn-outline"
                onClick={() => (onBookSiteVisit ? onBookSiteVisit() : onNavigate && onNavigate('contact'))}
              >
                <CalendarCheck2 size={16} aria-hidden="true" />
                <span>Book Site Visit</span>
              </button>
            </div>

            <div className="hero-quick-links" aria-label="Quick location filters">
              {[
                { label: 'Vangani West · ₹12.50L+', category: 'Vangani West' },
                { label: 'Vangani East', category: 'Vangani East' },
                { label: 'Badlapur West · ₹26L+', category: 'Badlapur West' },
              ].map((item) => (
                <button
                  key={item.category}
                  type="button"
                  className="hero-quick-pill"
                  onClick={() =>
                    onSearch
                      ? onSearch({ category: item.category, location: '', propertyType: 'All Types' })
                      : onNavigate && onNavigate('properties')
                  }
                >
                  <MapPin size={13} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="hero-right-stack">
            <div className="hero-metrics-card" aria-label="Brokerage highlights">
              <div className="metric-item">
                <Award size={18} className="metric-icon" aria-hidden="true" />
                <span className="metric-value">13+ Yrs</span>
                <span className="metric-label">CP Experience</span>
              </div>
              <div className="metric-divider" aria-hidden="true" />
              <div className="metric-item">
                <Building2 size={18} className="metric-icon" aria-hidden="true" />
                <span className="metric-value">9+ Projects</span>
                <span className="metric-label">Vangani &amp; Badlapur</span>
              </div>
              <div className="metric-divider" aria-hidden="true" />
              <div className="metric-item">
                <ShieldCheck size={18} className="metric-icon" aria-hidden="true" />
                <span className="metric-value">0%</span>
                <span className="metric-label">Zero Brokerage</span>
              </div>
            </div>

            <div className="hero-slide-controls" aria-label="Hero slide controls">
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Show slide ${index + 1}`}
                  aria-pressed={activeSlide === index}
                  className={`hero-slide-dot ${activeSlide === index ? 'is-active' : ''}`}
                  onClick={() => setActiveSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Herosection
