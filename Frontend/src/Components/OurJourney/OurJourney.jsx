import React, { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Compass,
  Home,
  MapPin,
} from 'lucide-react'
import img2007 from '../../assets/breadcrumb-contact.jpg'
import img2015 from '../../assets/breadcrumb-about.jpg'
import imgExpansion from '../../assets/breadcrumb-properties.jpg'
import imgToday from '../../assets/breadcrumb-gallery.jpg'
import './OurJourney.css'

const JOURNEY_CHAPTERS = [
  {
    id: 'chapter-2007',
    chapter: 'Chapter 01',
    year: '2007',
    shortLabel: 'The Beginning',
    title: '2007 — The Beginning',
    text: 'Our journey began in 2007, when our Founder & Managing Director, Mr. Subrat Kumar Raj, started his journey in land development. With a clear vision, strong understanding of the real estate sector, and a commitment to creating lasting value, he laid the foundation for what would become a growing real estate legacy.',
    highlights: ['Founder: Mr. Subrat Kumar Raj', 'Land Development Foundation'],
    image: img2007,
    caption: 'Laying the groundwork for lasting land & real estate value',
    Icon: Compass,
  },
  {
    id: 'chapter-2015',
    chapter: 'Chapter 02',
    year: '2015',
    shortLabel: 'SST Developers Pvt. Ltd.',
    title: '2015 — SST Developers Pvt. Ltd.',
    text: 'In 2015, this vision took a significant step forward with the establishment of SST Developers Pvt. Ltd. The company began its journey with a focus on developing quality real estate and creating opportunities for customers and investors.',
    highlights: ['Incorporated 2015', 'Customer & Investor Opportunities'],
    image: img2015,
    caption: 'Formalizing quality-driven residential & commercial development',
    Icon: Building2,
  },
  {
    id: 'chapter-expansion',
    chapter: 'Chapter 03',
    year: 'Growth',
    shortLabel: 'Gated Communities & Homes',
    title: 'Expanding Horizons — Gated Communities & Homes',
    text: 'Over the years, the company expanded its presence by developing modern residential projects, duplex communities, and plotting layouts. With each successful project, SST Developers strengthened its reputation as a trusted developer in Bhubaneswar.',
    highlights: ['Duplex Communities & Plotting', 'Trusted in Bhubaneswar'],
    image: imgExpansion,
    caption: 'Iconic gated communities and thoughtfully planned duplex homes',
    Icon: Home,
  },
  {
    id: 'chapter-today',
    chapter: 'Chapter 04',
    year: 'Today',
    shortLabel: 'Odisha & National Footprint',
    title: 'Today — Expanding Horizons Across Odisha & India',
    text: 'Today, SST Developers continues to strengthen its presence across Odisha—with iconic gated communities, luxury duplexes, and townships across Bhubaneswar, Puri, and Ganjam—while expanding its footprint into prime national corridors across India, including Navi Mumbai.',
    highlights: ['Bhubaneswar · Puri · Ganjam', 'Expanding to Navi Mumbai'],
    image: imgToday,
    caption: 'Luxury townships across Odisha and prime corridors in India',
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
