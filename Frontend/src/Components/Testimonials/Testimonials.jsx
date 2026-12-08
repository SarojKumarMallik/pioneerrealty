import React, { useEffect, useState } from 'react'
import { Quote, Star } from 'lucide-react'
import { REVIEWS } from '../../data/reviewsData'
import './Testimonials.css'

const VISIBLE_COUNT = 3

const Testimonials = ({ onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) {
      return undefined
    }

    const timerId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % REVIEWS.length)
    }, 5000)

    return () => window.clearInterval(timerId)
  }, [isPaused])

  const visibleReviews = Array.from({ length: VISIBLE_COUNT }).map(
    (_, offset) => REVIEWS[(activeIndex + offset) % REVIEWS.length]
  )

  return (
    <section
      className="testimonials-section"
      aria-label="Client Testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="testimonials-header-row">
        <div className="testimonials-heading-group">
          <span className="testimonials-eyebrow">Client Testimonials</span>
          <h2 className="testimonials-title">
            Trusted by Homeowners &amp; Investors
          </h2>
          <p className="testimonials-subtitle">
            Verified experiences from families and corporate investors across our residential and commercial developments.
          </p>
        </div>

        <button
          type="button"
          className="testimonials-all-btn"
          onClick={() => onNavigate && onNavigate('reviews')}
        >
          View All Reviews →
        </button>
      </div>

      <div key={activeIndex} className="testimonials-grid">
        {visibleReviews.map((review) => (
          <article key={review.id} className="testimonial-card">
            <div className="testimonial-card-top">
              <div className="testimonial-stars" aria-label={`${review.rating} out of 5 stars`}>
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star
                    key={`${review.id}-star-${idx}`}
                    size={15}
                    fill="currentColor"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <Quote size={26} strokeWidth={1.6} aria-hidden="true" className="testimonial-quote-mark" />
            </div>

            <p className="testimonial-quote">“{review.quote}”</p>

            <div className="testimonial-author-row">
              <span className="testimonial-avatar" aria-hidden="true">
                {review.initials}
              </span>
              <div className="testimonial-author-meta">
                <h3>{review.client}</h3>
                <span>{review.property}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="testimonials-dots" aria-label="Testimonial pagination">
        {REVIEWS.map((review, idx) => (
          <button
            key={review.id}
            type="button"
            aria-label={`Show testimonial ${idx + 1}`}
            aria-pressed={activeIndex === idx}
            className={`testimonial-dot ${activeIndex === idx ? 'is-active' : ''}`}
            onClick={() => setActiveIndex(idx)}
          />
        ))}
      </div>
    </section>
  )
}

export default Testimonials
