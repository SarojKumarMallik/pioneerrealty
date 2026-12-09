import React, { useEffect, useState } from 'react'
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Images, MapPin, Maximize2, X } from 'lucide-react'
import dhruv1 from '../../assets/dhruv-residency/dhruv-1.jpg'
import dhruv2 from '../../assets/dhruv-residency/dhruv-2.jpg'
import dhruv3 from '../../assets/dhruv-residency/dhruv-3.jpg'
import dhruv4 from '../../assets/dhruv-residency/dhruv-4.jpg'
import dhruv5 from '../../assets/dhruv-residency/dhruv-5.jpg'
import dhruv6 from '../../assets/dhruv-residency/dhruv-6.jpg'
import dhruv7 from '../../assets/dhruv-residency/dhruv-7.jpg'
import dhruv8 from '../../assets/dhruv-residency/dhruv-8.jpg'
import dhruv9 from '../../assets/dhruv-residency/dhruv-9.jpg'
import deepJyoti1 from '../../assets/deep-jyoti/deep-jyoti-1.jpg'
import deepJyoti2 from '../../assets/deep-jyoti/deep-jyoti-2.jpg'
import deepJyoti3 from '../../assets/deep-jyoti/deep-jyoti-3.jpg'
import deepJyoti4 from '../../assets/deep-jyoti/deep-jyoti-4.jpg'
import deepJyoti5 from '../../assets/deep-jyoti/deep-jyoti-5.jpg'
import deepJyoti6 from '../../assets/deep-jyoti/deep-jyoti-6.jpg'
import deepJyoti7 from '../../assets/deep-jyoti/deep-jyoti-7.jpg'
import ashtavinayak1 from '../../assets/ashtavinayak-complex/ashtavinayak-1.jpg'
import tulsiViraj1 from '../../assets/tulsi-viraj/tulsi-viraj-1.jpg'
import tulsiViraj2 from '../../assets/tulsi-viraj/tulsi-viraj-2.jpg'
import tulsiViraj3 from '../../assets/tulsi-viraj/tulsi-viraj-3.jpg'
import rajTulsi1 from '../../assets/raj-tulsi-aangan/raj-tulsi-1.jpg'
import rajTulsi2 from '../../assets/raj-tulsi-aangan/raj-tulsi-2.jpg'
import './Gallery.css'

const PROJECT_ALBUMS = [
  {
    id: 'dhruv-residency',
    title: 'Dhruv Residency',
    location: 'Pashane Road, Vangani West, Thane',
    cover: dhruv7,
    photos: [
      { id: 'dhruv-1', title: 'Exterior Wing View', image: dhruv1, span: 'wide' },
      { id: 'dhruv-2', title: 'Garden & Play Lawn', image: dhruv2, span: 'normal' },
      { id: 'dhruv-3', title: 'Designer Entrance Lobby', image: dhruv3, span: 'normal' },
      { id: 'dhruv-4', title: 'Resident Lounge & Sit-Out', image: dhruv4, span: 'normal' },
      { id: 'dhruv-5', title: 'Fitness Center', image: dhruv5, span: 'normal' },
      { id: 'dhruv-6', title: 'Equipped Gymnasium', image: dhruv6, span: 'normal' },
      { id: 'dhruv-7', title: 'Street Elevation', image: dhruv7, span: 'wide' },
      { id: 'dhruv-8', title: 'Architectural Facade', image: dhruv8, span: 'normal' },
      { id: 'dhruv-9', title: 'Aerial Township View', image: dhruv9, span: 'normal' },
    ],
  },
  {
    id: 'deep-jyoti-city',
    title: 'Deep Jyoti City',
    location: 'Pashane, Vangani, Thane',
    cover: deepJyoti1,
    photos: [
      { id: 'dj-1', title: 'Evening Illumination', image: deepJyoti1, span: 'wide' },
      { id: 'dj-2', title: "Courtyard & Kids' Play Park", image: deepJyoti2, span: 'normal' },
      { id: 'dj-3', title: 'Children Play & Lawn', image: deepJyoti3, span: 'normal' },
      { id: 'dj-4', title: 'Residential Wings', image: deepJyoti4, span: 'normal' },
      { id: 'dj-5', title: 'Building Elevation', image: deepJyoti5, span: 'normal' },
      { id: 'dj-6', title: 'Landscaped Podium Plaza', image: deepJyoti6, span: 'normal' },
      { id: 'dj-7', title: 'Aerial 11-Tower Master Plan', image: deepJyoti7, span: 'wide' },
    ],
  },
  {
    id: 'ashtavinayak-complex',
    title: 'Ashtavinayak Complex',
    location: 'Pashane Road, Vangani West, Thane',
    cover: ashtavinayak1,
    photos: [
      { id: 'ashta-1', title: 'Elevation & Retail Front', image: ashtavinayak1, span: 'wide' },
    ],
  },
  {
    id: 'tulsi-viraj',
    title: 'Tulsi Viraj',
    location: 'Vangani Naka, Vangani East, Thane',
    cover: tulsiViraj1,
    photos: [
      { id: 'tulsi-1', title: 'Perspective Elevation', image: tulsiViraj1, span: 'wide' },
      { id: 'tulsi-2', title: 'Main Road Elevation', image: tulsiViraj2, span: 'normal' },
      { id: 'tulsi-3', title: 'Aerial Courtyard Overview', image: tulsiViraj3, span: 'normal' },
    ],
  },
  {
    id: 'raj-tulsi-aangan',
    title: 'Raj Tulsi Aangan',
    location: 'Badlapur East, Thane',
    cover: rajTulsi1,
    photos: [
      { id: 'raj-1', title: 'Building Elevation', image: rajTulsi1, span: 'wide' },
      { id: 'raj-2', title: 'Township Promenade', image: rajTulsi2, span: 'normal' },
    ],
  },
]

const Gallery = () => {
  const [selectedAlbumId, setSelectedAlbumId] = useState(null)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const activeAlbum = PROJECT_ALBUMS.find((a) => a.id === selectedAlbumId) || null
  const visiblePhotos = activeAlbum ? activeAlbum.photos : []

  useEffect(() => {
    if (lightboxIndex === null || !visiblePhotos.length) {
      return undefined
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null)
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % visiblePhotos.length)
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === 0 ? visiblePhotos.length - 1 : prev - 1
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxIndex, visiblePhotos.length])

  const activeLightboxItem =
    lightboxIndex !== null && visiblePhotos[lightboxIndex]
      ? visiblePhotos[lightboxIndex]
      : null

  return (
    <div className="gallery-page">
      <section className="gallery-main-band" aria-label="Property image gallery">
        {!activeAlbum ? (
          <div className="gallery-projects-grid">
              {PROJECT_ALBUMS.map((album) => (
                <button
                  key={album.id}
                  type="button"
                  className="gallery-project-card"
                  onClick={() => {
                    setSelectedAlbumId(album.id)
                    setLightboxIndex(null)
                  }}
                >
                  <div className="gallery-project-media">
                    <img
                      src={album.cover}
                      alt={album.title}
                      className="gallery-project-img"
                      loading="lazy"
                    />
                    <div className="gallery-project-scrim" aria-hidden="true" />
                    <span className="gallery-photo-count-pill">
                      <Images size={13} aria-hidden="true" />
                      <span>
                        {album.photos.length} {album.photos.length === 1 ? 'Photo' : 'Photos'}
                      </span>
                    </span>
                  </div>

                  <div className="gallery-project-body">
                    <h3>{album.title}</h3>
                    <p>
                      <MapPin size={13} aria-hidden="true" />
                      <span>{album.location}</span>
                    </p>
                    <span className="gallery-project-cta">
                      <span>View Project Photos</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
        ) : (
          <>
            <div className="gallery-album-header">
              <button
                type="button"
                className="gallery-back-btn"
                onClick={() => {
                  setSelectedAlbumId(null)
                  setLightboxIndex(null)
                }}
              >
                <ArrowLeft size={15} aria-hidden="true" />
                <span>All Projects</span>
              </button>

              <div className="gallery-album-meta">
                <h2>{activeAlbum.title}</h2>
                <p>
                  <MapPin size={14} aria-hidden="true" />
                  <span>{activeAlbum.location}</span>
                </p>
              </div>

              <span className="gallery-album-badge">
                <Images size={14} aria-hidden="true" />
                <span>
                  {activeAlbum.photos.length}{' '}
                  {activeAlbum.photos.length === 1 ? 'Photo' : 'Photos'}
                </span>
              </span>
            </div>

            <div className="gallery-filter-bar" role="tablist" aria-label="Switch project">
              {PROJECT_ALBUMS.map((album) => (
                <button
                  key={album.id}
                  type="button"
                  role="tab"
                  aria-selected={album.id === activeAlbum.id}
                  className={`gallery-filter-btn ${album.id === activeAlbum.id ? 'is-active' : ''}`}
                  onClick={() => {
                    setSelectedAlbumId(album.id)
                    setLightboxIndex(null)
                  }}
                >
                  <span>{album.title}</span>
                  <span className="filter-count">{album.photos.length}</span>
                </button>
              ))}
            </div>

            <div className="gallery-bento-grid">
              {visiblePhotos.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`gallery-photo-tile tile-${item.span}`}
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`View ${activeAlbum.title} - ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={`${activeAlbum.title} - ${item.title}`}
                    className="gallery-tile-img"
                    loading="lazy"
                  />
                  <div className="gallery-tile-scrim" aria-hidden="true" />

                  <span className="gallery-expand-btn" aria-hidden="true">
                    <Maximize2 size={15} />
                  </span>

                  <div className="gallery-tile-overlay">
                    <span className="gallery-tile-cat">{activeAlbum.title}</span>
                    <h3>{item.title}</h3>
                    <p>
                      <MapPin size={13} aria-hidden="true" />
                      <span>{activeAlbum.location}</span>
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </section>

      {activeLightboxItem && activeAlbum && (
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

            {visiblePhotos.length > 1 && (
              <button
                type="button"
                className="lightbox-nav lightbox-prev"
                aria-label="Previous image"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === 0 ? visiblePhotos.length - 1 : prev - 1
                  )
                }
              >
                <ChevronLeft size={22} />
              </button>
            )}

            <img
              src={activeLightboxItem.image}
              alt={`${activeAlbum.title} - ${activeLightboxItem.title}`}
              className="lightbox-img"
            />

            {visiblePhotos.length > 1 && (
              <button
                type="button"
                className="lightbox-nav lightbox-next"
                aria-label="Next image"
                onClick={() =>
                  setLightboxIndex((prev) => (prev + 1) % visiblePhotos.length)
                }
              >
                <ChevronRight size={22} />
              </button>
            )}

            <div className="lightbox-caption-bar">
              <div>
                <span className="lightbox-cat">{activeAlbum.title}</span>
                <h3>{activeLightboxItem.title}</h3>
                <p>{activeAlbum.location}</p>
              </div>
              <span className="lightbox-counter">
                {lightboxIndex + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Gallery
