import React, { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, MapPin, Maximize2, X } from 'lucide-react'
import imgEstate from '../../assets/hero-estate.jpg'
import imgSkyline from '../../assets/hero-skyline.jpg'
import imgProperties from '../../assets/breadcrumb-properties.jpg'
import imgGallery from '../../assets/breadcrumb-gallery.jpg'
import imgAbout from '../../assets/breadcrumb-about.jpg'
import imgReviews from '../../assets/breadcrumb-reviews.jpg'
import imgContact from '../../assets/breadcrumb-contact.jpg'
import imgFounder from '../../assets/founder-showcase.jpg'
import './Gallery.css'

const GALLERY_CATEGORIES = ['All', 'Vangani West', 'Vangani East', 'Badlapur West']

const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Dhruv Residency',
    location: 'Vangani West, Thane',
    category: 'Vangani West',
    image: imgEstate,
    span: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Shashwat Group Residences',
    location: 'Badlapur West, Thane',
    category: 'Badlapur West',
    image: imgFounder,
    span: 'tall',
  },
  {
    id: 'gal-3',
    title: 'Raj Tulsi Aangan',
    location: 'Vangani East, Thane',
    category: 'Vangani East',
    image: imgAbout,
    span: 'normal',
  },
  {
    id: 'gal-4',
    title: 'Deep Jyoti Apartments',
    location: 'Vangani West, Thane',
    category: 'Vangani West',
    image: imgReviews,
    span: 'normal',
  },
  {
    id: 'gal-5',
    title: 'Green Wood Enclave',
    location: 'Vangani West, Thane',
    category: 'Vangani West',
    image: imgContact,
    span: 'normal',
  },
  {
    id: 'gal-6',
    title: 'Tulsi Viraj Township',
    location: 'Vangani East, Thane',
    category: 'Vangani East',
    image: imgGallery,
    span: 'wide',
  },
  {
    id: 'gal-7',
    title: 'Ganesh Villa',
    location: 'Badlapur West, Thane',
    category: 'Badlapur West',
    image: imgProperties,
    span: 'normal',
  },
  {
    id: 'gal-8',
    title: 'Visawa Group Homes',
    location: 'Badlapur West, Thane',
    category: 'Badlapur West',
    image: imgSkyline,
    span: 'normal',
  },
]

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const visibleItems = GALLERY_ITEMS.filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory
  )

  useEffect(() => {
    if (lightboxIndex === null) {
      return undefined
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null)
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % visibleItems.length)
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === 0 ? visibleItems.length - 1 : prev - 1
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxIndex, visibleItems.length])

  const activeLightboxItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null

  return (
    <div className="gallery-page">
      <section className="gallery-main-band" aria-label="Property image gallery">
        <div className="gallery-filter-bar" role="tablist" aria-label="Gallery categories">
          {GALLERY_CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? GALLERY_ITEMS.length
                : GALLERY_ITEMS.filter((i) => i.category === category).length
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`gallery-filter-btn ${selectedCategory === category ? 'is-active' : ''}`}
                onClick={() => {
                  setSelectedCategory(category)
                  setLightboxIndex(null)
                }}
              >
                <span>{category}</span>
                <span className="filter-count">{count}</span>
              </button>
            )
          })}
        </div>

        <div className="gallery-bento-grid">
          {visibleItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`gallery-photo-tile tile-${item.span}`}
              onClick={() => setLightboxIndex(index)}
              aria-label={`View ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="gallery-tile-img"
              />
              <div className="gallery-tile-scrim" aria-hidden="true" />

              <span className="gallery-expand-btn" aria-hidden="true">
                <Maximize2 size={15} />
              </span>

              <div className="gallery-tile-overlay">
                <span className="gallery-tile-cat">{item.category}</span>
                <h3>{item.title}</h3>
                <p>
                  <MapPin size={13} aria-hidden="true" />
                  <span>{item.location}</span>
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {activeLightboxItem && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="lightbox-stage"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close image preview"
              onClick={() => setLightboxIndex(null)}
            >
              <X size={20} />
            </button>

            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              aria-label="Previous image"
              onClick={() =>
                setLightboxIndex((prev) =>
                  prev === 0 ? visibleItems.length - 1 : prev - 1
                )
              }
            >
              <ChevronLeft size={22} />
            </button>

            <img
              src={activeLightboxItem.image}
              alt={activeLightboxItem.title}
              className="lightbox-img"
            />

            <button
              type="button"
              className="lightbox-nav lightbox-next"
              aria-label="Next image"
              onClick={() =>
                setLightboxIndex((prev) => (prev + 1) % visibleItems.length)
              }
            >
              <ChevronRight size={22} />
            </button>

            <div className="lightbox-caption-bar">
              <div>
                <span className="lightbox-cat">{activeLightboxItem.category}</span>
                <h3>{activeLightboxItem.title}</h3>
                <p>{activeLightboxItem.location}</p>
              </div>
              <span className="lightbox-counter">
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Gallery
