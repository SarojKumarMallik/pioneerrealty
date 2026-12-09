import React, { useEffect, useState } from 'react'
import { ArrowRight, Award, BadgeCheck, Building2, ChevronLeft, ChevronRight, MapPin, Search, ShieldCheck, Sparkles } from 'lucide-react'
import { REVIEWS } from '../../data/reviewsData'
import './Reviews.css'

const SUMMARY_COPY =
  'Hear directly from families and homebuyers across Vangani West, Vangani East, and Badlapur—guided with 13+ years of honest Channel Partner (CP) advice and zero brokerage.'
const PAGE_SIZE = 6
const PROJECT_FILTERS = [
  'All Projects',
  'Dhruv Residency',
  'Deep Jyoti City',
  'Ashtavinayak Complex',
  'Tulsi Viraj',
  'Raj Tulsi Aangan',
  'Badlapur',
]

const toStars = (rating) => Math.min(5, Math.max(0, Math.round(Number(rating) || 0)))

const getInitials = (name = '') =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')

const Stars = ({ rating }) => {
  const filled = toStars(rating)
  return (
    <span className="review-stars" role="img" aria-label={`${filled} out of 5 stars`}>
      {'★'.repeat(filled)}
      <span className="review-stars-empty">{'★'.repeat(5 - filled)}</span>
    </span>
  )
}

const Author = ({ review }) => (
  <div className="review-author">
    {review.photo ? (
      <img className="review-avatar" src={review.photo} alt="" loading="lazy" />
    ) : (
      <span className="review-avatar" aria-hidden="true">
        {getInitials(review.client)}
      </span>
    )}
    <div>
      <h3>
        {review.client}
        {review.verified && (
          <BadgeCheck size={16} className="review-verified" aria-label="Verified client" />
        )}
      </h3>
      <span className="review-property">{review.property}</span>
      {(review.location || review.date) && (
        <span className="review-meta">
          {review.location && <MapPin size={12} aria-hidden="true" />}
          {[
            review.location,
            review.date &&
              new Date(review.date).toLocaleDateString('en-IN', {
                month: 'short',
                year: 'numeric',
              }),
          ]
            .filter(Boolean)
            .join(' · ')}
        </span>
      )}
    </div>
  </div>
)

const ReviewCard = ({ review }) => {
  const [open, setOpen] = useState(false)
  const isLong = (review.quote || '').length > 220

  return (
    <article className="review-card">
      <span className="review-mark" aria-hidden="true">
        “
      </span>
      <Stars rating={review.rating} />
      <div className="review-body">
        <p className={`review-quote ${isLong && !open ? 'is-clamped' : ''}`}>{review.quote}</p>
        {isLong && (
          <button type="button" className="review-more" onClick={() => setOpen(!open)}>
            {open ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>
      <Author review={review} />
    </article>
  )
}

const Reviews = ({ onNavigate, onWriteReview }) => {
  const [query, setQuery] = useState('')
  const [projectFilter, setProjectFilter] = useState('All Projects')
  const [starFilter, setStarFilter] = useState(0)
  const [sort, setSort] = useState('default')
  const [visible, setVisible] = useState(PAGE_SIZE)
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  const total = REVIEWS.length
  const average = total
    ? REVIEWS.reduce((sum, r) => sum + Number(r.rating || 0), 0) / total
    : 0
  const breakdown = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: REVIEWS.filter((r) => toStars(r.rating) === star).length,
  }))

  const marked = REVIEWS.filter((r) => r.featured)
  const featured = marked.length ? marked : REVIEWS.slice(0, 3)
  const spotlight = featured[slide]
  const moveSlide = (dir) => setSlide((i) => (i + dir + featured.length) % featured.length)

  useEffect(() => {
    if (paused || featured.length <= 1) return undefined
    const id = window.setInterval(() => {
      setSlide((i) => (i + 1) % featured.length)
    }, 6000)
    return () => window.clearInterval(id)
  }, [paused, featured.length])

  const term = query.trim().toLowerCase()
  const results = REVIEWS.filter(
    (r) =>
      (projectFilter === 'All Projects' || r.projectTag === projectFilter) &&
      (!starFilter || toStars(r.rating) === starFilter) &&
      (!term ||
        [r.client, r.property, r.location, r.quote].join(' ').toLowerCase().includes(term))
  )
  if (sort === 'high') results.sort((a, b) => b.rating - a.rating)
  if (sort === 'low') results.sort((a, b) => a.rating - b.rating)

  const applyStar = (star) => {
    setStarFilter(star)
    setVisible(PAGE_SIZE)
  }

  const reset = () => {
    setQuery('')
    setProjectFilter('All Projects')
    applyStar(0)
  }

  return (
    <div className="reviews-page">
      <section className="reviews-hero">
        <div className="reviews-hero-intro">
          <span className="reviews-eyebrow">
            <Sparkles size={13} aria-hidden="true" />
            Client Testimonials
          </span>
          <h1>
            Real Stories from <em>Families</em> Who Found Their Home
          </h1>
          <p>{SUMMARY_COPY}</p>

          <div className="reviews-trust-strip">
            <div className="reviews-trust-item">
              <Award size={16} aria-hidden="true" />
              <span>13+ Years Experience</span>
            </div>
            <div className="reviews-trust-item">
              <Building2 size={16} aria-hidden="true" />
              <span>Direct CP Projects</span>
            </div>
            <div className="reviews-trust-item">
              <ShieldCheck size={16} aria-hidden="true" />
              <span>Verified Homebuyers</span>
            </div>
          </div>

          <div className="reviews-hero-actions">
            {onWriteReview && (
              <button type="button" className="reviews-gold-btn" onClick={onWriteReview}>
                Write a Review
              </button>
            )}
            <button
              type="button"
              className="reviews-ghost-btn"
              onClick={() => onNavigate && onNavigate('properties')}
            >
              <span>Explore Properties</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        {total > 0 && (
          <div className="reviews-score-card">
            <div className="reviews-score-block">
              <span className="reviews-score-num">{average.toFixed(1)}</span>
              <Stars rating={average} />
              <span className="reviews-score-count">
                {total} {total === 1 ? 'review' : 'reviews'}
              </span>
            </div>
            <div className="reviews-bars">
              {breakdown.map(({ star, count }) => (
                <button
                  type="button"
                  key={star}
                  className={`reviews-bar ${starFilter === star ? 'is-active' : ''}`}
                  onClick={() => applyStar(starFilter === star ? 0 : star)}
                  aria-pressed={starFilter === star}
                  aria-label={`${star} star reviews: ${count}`}
                >
                  <span>{star} ★</span>
                  <span className="reviews-bar-track">
                    <span style={{ width: `${(count / total) * 100}%` }} />
                  </span>
                  <span>{count}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="reviews-main-band">
        {spotlight && (
          <div
            className="reviews-spotlight"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="reviews-spotlight-top">
              <span className="reviews-spotlight-badge">Featured Homebuyer Story</span>
              <Stars rating={spotlight.rating} />
            </div>
            <div className="reviews-spotlight-content" aria-live="polite">
              <blockquote>“{spotlight.quote}”</blockquote>
            </div>
            <div className="reviews-spotlight-footer">
              <Author review={spotlight} />
              {featured.length > 1 && (
                <div className="reviews-spotlight-nav">
                  <button type="button" onClick={() => moveSlide(-1)} aria-label="Previous story">
                    <ChevronLeft size={18} />
                  </button>
                  <span>
                    {slide + 1} / {featured.length}
                  </span>
                  <button type="button" onClick={() => moveSlide(1)} aria-label="Next story">
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="reviews-project-pills" role="tablist" aria-label="Filter reviews by project">
          {PROJECT_FILTERS.map((proj) => (
            <button
              key={proj}
              type="button"
              role="tab"
              aria-selected={projectFilter === proj}
              className={`reviews-project-pill ${projectFilter === proj ? 'is-active' : ''}`}
              onClick={() => {
                setProjectFilter(proj)
                setVisible(PAGE_SIZE)
              }}
            >
              {proj}
            </button>
          ))}
        </div>

        <div className="reviews-toolbar">
          <label className="reviews-search">
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setVisible(PAGE_SIZE)
              }}
              placeholder="Search by name, property or keyword"
              aria-label="Search reviews"
            />
          </label>

          <div className="reviews-chips">
            {[0, 5, 4, 3].map((star) => (
              <button
                type="button"
                key={star}
                className={starFilter === star ? 'is-active' : ''}
                aria-pressed={starFilter === star}
                onClick={() => applyStar(star)}
              >
                {star ? `${star} ★` : 'All'}
              </button>
            ))}
          </div>

          <select
            className="reviews-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort reviews"
          >
            <option value="default">Recommended</option>
            <option value="high">Highest rated</option>
            <option value="low">Lowest rated</option>
          </select>
        </div>

        {results.length > 0 ? (
          <div className="reviews-grid">
            {results.slice(0, visible).map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        ) : (
          <div className="reviews-empty">
            <p>No reviews match your search.</p>
            <button type="button" className="reviews-gold-btn" onClick={reset}>
              Clear filters
            </button>
          </div>
        )}

        {results.length > visible && (
          <button type="button" className="reviews-load-btn" onClick={() => setVisible(visible + PAGE_SIZE)}>
            Show more reviews ({results.length - visible})
          </button>
        )}
      </section>
    </div>
  )
}

export default Reviews