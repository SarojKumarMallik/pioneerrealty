import React, { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Compass,
  Home,
  MapPin,
} from 'lucide-react'
import imgBrokerage from '../../assets/dhruv-residency/dhruv-7.jpg'
import imgVanganiWest from '../../assets/deep-jyoti/deep-jyoti-1.jpg'
import imgExpansion from '../../assets/tulsi-viraj/tulsi-viraj-1.jpg'
import imgToday from '../../assets/raj-tulsi-aangan/raj-tulsi-1.jpg'
import './OurJourney.css'

const JOURNEY_CHAPTERS = [
  {
    id: 'chapter-2013',
    chapter: 'Chapter 01',
    year: '13+ Yrs',
    shortLabel: 'Brokerage Foundation',
    title: '13+ Years of Real Estate Brokerage',
    text: 'Pioneer Realty began over 13 years ago with a clear commitment to honest real estate brokerage. By guiding first-time homebuyers and families through clear-title residential deals, we built lasting trust across the Thane–Karjat suburban corridor.',
    highlights: ['13+ Years Brokerage Experience', 'Transparent Buyer Guidance'],
    image: imgBrokerage,
    caption: 'Dhruv Residency, Vangani West — 450+ flats sold by our team',
    Icon: Compass,
  },
  {
    id: 'chapter-vangani-west',
    chapter: 'Chapter 02',
    year: 'CP',
    shortLabel: 'Vangani West Projects',
    title: 'Channel Partner (CP) — Vangani West',
    text: 'Transitioning into a dedicated Channel Partner (CP), we partnered directly with leading developers in Vangani West including Dhruv Residency, Deep Jyoti City, Ashtavinayak Complex, and Green Wood—offering 1 RK (₹12.50L+), 1 BHK (₹16.50L+), and 2 BHK (₹23.50L+) homes.',
    highlights: ['Dhruv Residency · Deep Jyoti City', 'Ashtavinayak Complex · Green Wood'],
    image: imgVanganiWest,
    caption: 'Deep Jyoti City — 11-tower township in Pashane, Vangani',
    Icon: Building2,
  },
  {
    id: 'chapter-expansion',
    chapter: 'Chapter 03',
    year: 'Growth',
    shortLabel: 'Vangani East & Badlapur',
    title: 'Expanding Across Vangani East & Badlapur',
    text: 'We expanded our CP network into Vangani East (Tulsi Viraj) and Badlapur (Raj Tulsi Aangan, Shashwat Group, Ganesh Villa, Visawa Group), connecting buyers with RERA-approved 1 BHK (starting ₹26L) and 2 BHK (starting ₹35L) residences.',
    highlights: ['Tulsi Viraj · Raj Tulsi Aangan', 'Shashwat · Ganesh Villa · Visawa Group'],
    image: imgExpansion,
    caption: 'Tulsi Viraj — G+7 residential & commercial tower in Vangani East',
    Icon: Home,
  },
  {
    id: 'chapter-today',
    chapter: 'Chapter 04',
    year: 'Today',
    shortLabel: 'Zero-Brokerage Advisory',
    title: 'Today — Your Trusted CP in Vangani & Badlapur',
    text: 'Today, Pioneer Realty delivers end-to-end Channel Partner support—from site visits and flat selection to nationalized bank loan sanction and registration—with zero brokerage and direct developer pricing.',
    highlights: ['Vangani West · Vangani East · Badlapur', 'Direct Developer Pricing · 0% Brokerage'],
    image: imgToday,
    caption: 'Raj Tulsi Aangan — 8-wing completed residential community',
    Icon: MapPin,
  },
]

const OurJourney = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  const current = JOURNEY_CHAPTERS[activeIndex]
  const CurrentIcon = current.Icon

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? JOURNEY_CHAPTERS.length - 1 : prev - 1
    )
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % JOURNEY_CHAPTERS.length)
  }

  return (
    <section className="journey-section" aria-label="Our Journey">
      <div className="journey-top-header">
        <div>
          <span className="journey-eyebrow">Our Journey</span>
          <h2 className="journey-heading">From a Vision to a Growing Legacy</h2>
        </div>

        <div className="journey-controls" aria-label="Journey controls">
          <span className="journey-counter">
            0{activeIndex + 1} / 0{JOURNEY_CHAPTERS.length}
          </span>
          <button
            type="button"
            className="journey-ctrl-btn"
            aria-label="Previous milestone"
            onClick={handlePrev}
          >
            <ArrowLeft size={17} />
          </button>
          <button
            type="button"
            className="journey-ctrl-btn"
            aria-label="Next milestone"
            onClick={handleNext}
          >
            <ArrowRight size={17} />
          </button>
        </div>
      </div>

      <div className="journey-tabs-bar" role="tablist" aria-label="Milestone chapters">
        {JOURNEY_CHAPTERS.map((item, index) => {
          const isActive = index === activeIndex
          const TabIcon = item.Icon
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`journey-tab-item ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(index)}
            >
              <div className="tab-top-row">
                <span className="tab-chapter">{item.chapter}</span>
                <span className="tab-icon-wrap" aria-hidden="true">
                  <TabIcon size={16} strokeWidth={1.9} />
                </span>
              </div>
              <span className="tab-year">{item.year}</span>
              <span className="tab-short-label">{item.shortLabel}</span>
              <span className="tab-active-bar" aria-hidden="true" />
            </button>
          )
        })}
      </div>

      <article key={current.id} className="journey-stage-card" role="tabpanel">
        <div className="stage-content-col">
          <div className="stage-badge-row">
            <span className="stage-icon-orb" aria-hidden="true">
              <CurrentIcon size={20} strokeWidth={1.9} />
            </span>
            <span className="stage-chapter-pill">
              {current.chapter} · {current.year}
            </span>
          </div>

          <h3 className="stage-title">{current.title}</h3>
          <p className="stage-description">{current.text}</p>

          <div className="stage-highlights">
            {current.highlights.map((tag) => (
              <span key={tag} className="stage-highlight-chip">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="stage-visual-col">
          <img
            src={current.image}
            alt={current.title}
            className="stage-visual-img"
          />
          <div className="stage-visual-overlay" aria-hidden="true" />
          <span className="stage-visual-watermark" aria-hidden="true">
            {current.year}
          </span>
          <div className="stage-visual-caption">
            <span className="caption-dot" aria-hidden="true" />
            <span>{current.caption}</span>
          </div>
        </div>
      </article>
    </section>
  )
}

export default OurJourney
