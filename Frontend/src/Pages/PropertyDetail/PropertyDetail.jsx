import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpDown,
  Baby,
  BadgeCheck,
  Building2,
  CalendarCheck2,
  Car,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CloudRain,
  DoorOpen,
  Droplets,
  FileText,
  Flame,
  Images,
  Landmark,
  Mail,
  MapPin,
  Maximize2,
  MessageCircle,
  PawPrint,
  Phone,
  PlayCircle,
  Recycle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sun,
  Train,
  Trees,
  User,
  Video,
  Waves,
  X,
  ZoomIn,
} from 'lucide-react'
import './PropertyDetail.css'

const PHONE_RAW = '918828252777'
const EMAIL = 'pjshah1955@gmail.com'

/* Used when no `property` prop is passed. Add image and PDF paths where blank. */
const ACRERISE_ASPIRE = {
  id: 'acrerise-aspire',
  title: 'AcreRise Aspire',
  location: 'Padmalava nagar, Cuttack',
  price: '₹ 10,00,000',
  pricePerSqft: '₹ 667 / Sqft (Super Built-up Area)',
  type: 'Apartment',
  category: 'Residential',
  status: 'Active',
  reraId: 'RP/07/2023/00855',
  superArea: '1500 Sq. Ft.',
  builtUpArea: '200 Sq. Ft.',
  carpetArea: '100 Sq. Ft.',
  configuration: '3 BHK',
  beds: 1,
  baths: 1,
  balconies: 1,
  facing: 'North-East',
  contactPerson: 'Prasanta Kumar Khuntia',
  image: '',
  gallery: [],
  brochureUrl: '',
  rooms: [
    { name: 'Bedroom 1', size: '11 × 8 ft', area: '88 sq ft' },
    { name: 'Bathroom 1', size: '11 × 8 ft', area: '88 sq ft' },
    { name: 'Balcony 1', size: '12 × 10 ft', area: '120 sq ft' },
  ],
  description:
    'AcreRise is a significant brand that has spent more than ten years striving for excellence in the Real Estate sector. The business has established itself as a reputable brand in the market, with a strong foundation based on optimism, forward-looking vision, and dependability.',
  amenities: [
    'Swimming Pool',
    'Children Play Area',
    'Video Door Phones',
    'Reserved Parking',
    'Intercom',
    'Pet Friendly',
    'Grand Entrance',
    'Rainwater Harvesting',
    'Sewage Treatment Plant',
    'Gated Community',
    'Fire Safety',
    'Parking',
  ],
  highlights: [
    'Swimming Pool',
    'Children Play Area',
    'Video Door Phones',
    'Reserved Parking',
    'Intercom',
    'Pet Friendly',
    'Grand Entrance',
    'Rainwater Harvesting',
    'Sewage Treatment Plant',
    'Gated Community',
  ],
  floorPlans: [{ label: 'Plan 1', image: '' }],
  nearby: [
    { name: 'Hospital', distance: '2 km' },
    { name: 'School', distance: '3 km' },
    { name: 'Market', distance: '3 km' },
  ],
}

const AMENITY_ICONS = {
  'Swimming Pool': Waves,
  'Children Play Area': Baby,
  'Video Door Phones': Video,
  'Reserved Parking': Car,
  Intercom: Phone,
  'Pet Friendly': PawPrint,
  'Grand Entrance': DoorOpen,
  'Rainwater Harvesting': CloudRain,
  'Sewage Treatment Plant': Recycle,
  'Gated Community': ShieldCheck,
  'Fire Safety': Flame,
  Parking: Car,
}

/* Label for each optional field shown in the "Property Overview" table */
const OVERVIEW_FIELDS = [
  ['superArea', 'Super Built-up Area'],
  ['sqft', 'Total Area'],
  ['builtUpArea', 'Built-up Area'],
  ['carpetArea', 'Carpet Area'],
  ['configuration', 'Configuration / Units'],
  ['beds', 'Bedrooms'],
  ['baths', 'Bathrooms'],
  ['balconies', 'Balconies'],
  ['facing', 'Facing'],
  ['category', 'Category'],
  ['type', 'Property Type'],
  ['status', 'Status'],
  ['possession', 'Possession'],
  ['floor', 'Floor'],
  ['furnishing', 'Furnishing'],
  ['contactPerson', 'Contact Person'],
  ['reraId', 'RERA No.'],
]

const hasValue = (v) => v !== undefined && v !== null && v !== ''

/* ---------- Main view ---------- */
const DetailView = ({
  property,
  allProperties = [],
  onInquireProperty,
  onBookSiteVisit,
  onNavigate,
  onViewProperty,
}) => {
  const images = [...new Set([property.image, ...(property.gallery || [])])].filter(Boolean)
  const rooms = property.rooms || []
  const amenities = property.amenities || []
  const highlights = property.highlights || []
  const floorPlans = property.floorPlans || []
  const nearby = property.nearby || []
  const documents = property.documents || []
  const overview = OVERVIEW_FIELDS.filter(([key]) => hasValue(property[key]))
  const mapQuery = encodeURIComponent(property.mapQuery || property.location || '')
  const area = property.superArea || property.sqft

  const similar = allProperties
    .filter((p) => p.id !== property.id && p.category === property.category)
    .slice(0, 3)

  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState(null) // { list, index }
  const [planIndex, setPlanIndex] = useState(0)
  const closeRef = useRef(null)

  const step = (dir) => setActive((i) => (i + dir + images.length) % images.length)
  const stepZoom = (dir) =>
    setLightbox((box) => ({
      ...box,
      index: (box.index + dir + box.list.length) % box.list.length,
    }))
  const isZoomOpen = Boolean(lightbox)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (!isZoomOpen) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') stepZoom(1)
      if (e.key === 'ArrowLeft') stepZoom(-1)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [isZoomOpen])

  const scrollToSection = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const inquire = () => {
    if (onBookSiteVisit) {
      onBookSiteVisit(property)
    } else if (onInquireProperty) {
      onInquireProperty(property)
    }
  }

  const whatsappLink = `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(
    `Hello, I am interested in "${property.title}" (${property.location}). Please share more details.`
  )}`

  const sections = [
    ['detail-about', 'Overview', true],
    ['detail-plans', 'Floor Plans', floorPlans.length > 0],
    ['detail-rooms', 'Room Sizes', rooms.length > 0],
    ['detail-amenities', 'Amenities', amenities.length > 0],
    ['detail-location', 'Location', Boolean(mapQuery)],
  ].filter(([, , show]) => show)

  return (
    <div className="property-detail-page">
      <section className="detail-main-band" aria-label={property.title}>
        <div className="detail-top-nav">
          <button
            type="button"
            className="detail-back-btn"
            onClick={() => onNavigate && onNavigate('properties')}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Properties</span>
          </button>

          <div className="detail-top-actions">
            {property.reraId && (
              <span className="detail-verified-tag">
                <BadgeCheck size={15} aria-hidden="true" />
                <span>RERA NO: {property.reraId}</span>
              </span>
            )}
          </div>
        </div>

        <div className="detail-split">
          <div className="detail-gallery">
            <div className="detail-hero-frame">
              {images.length > 0 ? (
                <button
                  type="button"
                  className="detail-hero-open"
                  onClick={() => setLightbox({ list: images, index: active })}
                  aria-label="View photo full screen"
                >
                  <img src={images[active]} alt={property.title} className="detail-hero-img" />
                </button>
              ) : (
                <div className="detail-placeholder">
                  <Building2 size={54} aria-hidden="true" />
                  <span>Photos coming soon</span>
                </div>
              )}
              <div className="detail-hero-scrim" aria-hidden="true" />
              <div className="detail-hero-badges">
                {property.badge && <span className="detail-badge-gold">{property.badge}</span>}
                {property.category && <span className="detail-badge-cat">{property.category}</span>}
              </div>
              {images.length > 1 && (
                <>
                  <button type="button" className="detail-arrow is-left" onClick={() => step(-1)} aria-label="Previous photo">
                    <ChevronLeft size={20} />
                  </button>
                  <button type="button" className="detail-arrow is-right" onClick={() => step(1)} aria-label="Next photo">
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
              {images.length > 0 && (
                <span className="detail-photo-count">
                  <Images size={14} aria-hidden="true" />
                  {active + 1} / {images.length}
                </span>
              )}
            </div>

            {images.length > 1 && (
              <div className="detail-thumbs">
                {images.map((src, i) => (
                  <button
                    type="button"
                    key={src}
                    className={`detail-thumb ${i === active ? 'is-active' : ''}`}
                    onClick={() => setActive(i)}
                    aria-label={`Show photo ${i + 1}`}
                  >
                    <img src={src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div id="detail-about" className="detail-card detail-summary">
            <header className="detail-title-row">
              <div>
                <h1 className="detail-heading">{property.title}</h1>
                <p className="detail-location-line">
                  <MapPin size={16} aria-hidden="true" />
                  <span>{property.location}</span>
                </p>
              </div>
              <div className="detail-price-block">
                <span className="detail-price">{property.price}</span>
                {property.pricePerSqft && (
                  <span className="detail-rate">{property.pricePerSqft}</span>
                )}
              </div>
            </header>
            <div className="detail-specs-bar">
              {[
                [Building2, property.type, 'Type'],
                [Maximize2, area, property.superArea ? 'Super Built-up Area' : 'Total Area'],
                [CheckCircle2, property.status, 'Status'],
                [DoorOpen, property.configuration, 'Configuration'],
              ]
                .filter(([, value]) => hasValue(value))
                .map(([Icon, value, label]) => (
                  <div key={label} className="detail-spec-box">
                    <Icon size={20} aria-hidden="true" />
                    <div>
                      <span className="spec-val">{value}</span>
                      <span className="spec-lbl">{label}</span>
                    </div>
                  </div>
                ))}
            </div>
            <h2>Project Overview</h2>
            <dl className="detail-overview">
              {overview.map(([key, label]) => (
                <div key={key}>
                  <dt>{label}</dt>
                  <dd>{property[key]}</dd>
                </div>
              ))}
            </dl>
            <div className="detail-actions">
              <button type="button" className="detail-primary-btn" onClick={inquire}>
                <CalendarCheck2 size={17} aria-hidden="true" />
                <span>Book Site Visit</span>
              </button>
            </div>
          </div>
        </div>

        <nav className="detail-section-nav" aria-label="Property sections">
          {sections.map(([id, label]) => (
            <button type="button" key={id} onClick={() => scrollToSection(id)}>
              {label}
            </button>
          ))}
        </nav>

        <div className="detail-row">
          <section className="detail-card">
            <h2>Description</h2>
            <p className="detail-description">{property.description}</p>
            {property.videoUrl && (
              <a className="detail-text-link" href={property.videoUrl} target="_blank" rel="noreferrer">
                <PlayCircle size={17} aria-hidden="true" /> Watch video tour
              </a>
            )}
          </section>
          <aside className="detail-contact">
            {property.contactPerson ? (
              <div className="detail-agent">
                <span className="detail-agent-avatar">
                  <User size={22} aria-hidden="true" />
                </span>
                <div>
                  <span className="spec-lbl">Contact Person</span>
                  <strong>{property.contactPerson}</strong>
                </div>
              </div>
            ) : (
              <span className="spec-lbl">Interested in this property?</span>
            )}
            <p className="detail-description">
              Talk to us about {property.title} or schedule a site visit.
            </p>
            <div className="detail-aside-actions">
              <button type="button" className="detail-primary-btn" onClick={inquire}>
                <CalendarCheck2 size={17} aria-hidden="true" />
                <span>Book Site Visit</span>
              </button>
              <a href={`tel:+${PHONE_RAW}`} className="detail-call-btn">
                <Phone size={16} aria-hidden="true" />
                <span className="detail-call-stack">
                  <span>+91 88282 52777</span>
                  <span>+91 79779 08454</span>
                </span>
              </a>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="detail-whatsapp-btn">
                <MessageCircle size={16} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Inquiry: ${property.title}`)}`}
                className="detail-text-link"
              >
                <Mail size={15} aria-hidden="true" />
                <span>{EMAIL}</span>
              </a>
            </div>
          </aside>
        </div>

        <div className="detail-row">
          {floorPlans.length > 0 && (
            <section id="detail-plans" className="detail-card">
              <h2>Floor Plans &amp; Documents</h2>
              <div className="detail-tabs">
                {floorPlans.map((plan, i) => (
                  <button
                    type="button"
                    key={plan.label}
                    className={i === planIndex ? 'is-active' : ''}
                    onClick={() => setPlanIndex(i)}
                  >
                    {plan.label}
                  </button>
                ))}
              </div>
              <figure className="detail-plan">
                {floorPlans[planIndex].image ? (
                  <button
                    type="button"
                    onClick={() => setLightbox({ list: [floorPlans[planIndex].image], index: 0 })}
                  >
                    <img src={floorPlans[planIndex].image} alt={`${floorPlans[planIndex].label} floor plan`} />
                    <span>
                      <ZoomIn size={15} aria-hidden="true" /> Click to zoom blueprint
                    </span>
                  </button>
                ) : (
                  <div className="detail-plan-empty">
                    <FileText size={34} aria-hidden="true" />
                    <span>Floor plan available on request</span>
                  </div>
                )}
                {floorPlans[planIndex].size && <figcaption>{floorPlans[planIndex].size}</figcaption>}
              </figure>
            </section>
          )}
          {rooms.length > 0 && (
            <section id="detail-rooms" className="detail-card">
              <h2>Room Dimensions</h2>
              <div className="detail-rooms">
                {rooms.map((room) => (
                  <div key={room.name} className="detail-room">
                    <span className="spec-lbl">{room.name}</span>
                    <strong>{room.size}</strong>
                    <span>{room.area}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="detail-row">
          {amenities.length > 0 && (
            <section id="detail-amenities" className="detail-card">
              <h2>Amenities at {property.title}</h2>
              <ul className="detail-amenities-grid">
                {amenities.map((amenity) => {
                  const lower = amenity.toLowerCase()
                  const Icon =
                    AMENITY_ICONS[amenity] ||
                    (lower.includes('security') || lower.includes('cctv') || lower.includes('guard')
                      ? ShieldCheck
                      : lower.includes('parking') || lower.includes('car')
                        ? Car
                        : lower.includes('station') || lower.includes('railway')
                          ? Train
                          : lower.includes('market') || lower.includes('shop')
                            ? ShoppingBag
                            : lower.includes('bank') || lower.includes('loan')
                              ? Landmark
                              : lower.includes('rera') || lower.includes('approved')
                                ? BadgeCheck
                                : lower.includes('cp') || lower.includes('assistance')
                                  ? Sparkles
                                  : lower.includes('garden') || lower.includes('park') || lower.includes('green')
                                    ? Trees
                                    : lower.includes('play') || lower.includes('kid') || lower.includes('child')
                                      ? Baby
                                      : lower.includes('water')
                                        ? Droplets
                                        : lower.includes('lift') || lower.includes('elevator')
                                          ? ArrowUpDown
                                          : lower.includes('solar') || lower.includes('ventilation') || lower.includes('light')
                                            ? Sun
                                            : lower.includes('township') || lower.includes('tower') || lower.includes('complex')
                                              ? Building2
                                              : CheckCircle2)
                  return (
                    <li key={amenity} className="detail-amenity-item">
                      <span className="detail-amenity-icon" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      <span>{amenity}</span>
                    </li>
                  )
                })}
              </ul>
            </section>
          )}
          {highlights.length > 0 && (
            <section className="detail-card">
              <h2>Key Features</h2>
              <ul className="detail-chips">
                {highlights.map((item) => (
                  <li key={item}>
                    <Sparkles size={14} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {mapQuery && (
          <div id="detail-location" className="detail-row">
            <div className="detail-card detail-map-card">
              <iframe
                className="detail-map"
                title={`Map of ${property.location}`}
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                loading="lazy"
              />
            </div>
            <section className="detail-card">
              <h2>Explore Neighbourhood</h2>
              <p className="detail-location-line">
                <MapPin size={16} aria-hidden="true" />
                <span>Location: {property.location}</span>
              </p>
              {nearby.length > 0 && (
                <ul className="detail-nearby">
                  {nearby.map((place) => {
                    const label = place.label || place.name
                    return (
                      <li key={label}>
                        <span>{label}</span>
                        {place.distance && <strong>{place.distance}</strong>}
                      </li>
                    )
                  })}
                </ul>
              )}
            </section>
          </div>
        )}

        <div className="detail-row">
          {documents.length > 0 && (
            <section className="detail-card">
              <h2>Documents Available</h2>
              <ul className="detail-amenities-grid">
                {documents.map((doc) => (
                  <li key={doc} className="detail-amenity-item">
                    <FileText size={16} aria-hidden="true" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {similar.length > 0 && (
          <section className="detail-similar">
            <h2>Similar Properties</h2>
            <div className="detail-similar-grid">
              {similar.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className="detail-similar-card"
                  onClick={() => onViewProperty && onViewProperty(item)}
                >
                  <img src={item.image} alt="" loading="lazy" />
                  <span className="detail-similar-body">
                    <strong>{item.price}</strong>
                    <span>{item.title}</span>
                    <small>{item.location}</small>
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}
      </section>

      <div className="detail-mobile-bar">
        <a href={`tel:+${PHONE_RAW}`} className="detail-call-btn">
          <Phone size={16} aria-hidden="true" />
          <span>Call</span>
        </a>
        <button type="button" className="detail-primary-btn" onClick={inquire}>
          Book Site Visit
        </button>
      </div>

      {lightbox && (
        <div className="detail-lightbox" role="dialog" aria-modal="true" aria-label="Image viewer">
          <button ref={closeRef} type="button" className="detail-lightbox-close" onClick={() => setLightbox(null)} aria-label="Close">
            <X size={22} />
          </button>
          <img src={lightbox.list[lightbox.index]} alt={property.title} />
          {lightbox.list.length > 1 && (
            <>
              <button type="button" className="detail-arrow is-left" onClick={() => stepZoom(-1)} aria-label="Previous image">
                <ChevronLeft size={22} />
              </button>
              <button type="button" className="detail-arrow is-right" onClick={() => stepZoom(1)} aria-label="Next image">
                <ChevronRight size={22} />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}

/* The key resets gallery, tabs and scroll when a different property opens */
const PropertyDetail = ({ property, ...rest }) => {
  const data = property || ACRERISE_ASPIRE
  return <DetailView key={data.id ?? data.title} property={data} {...rest} />
}

export default PropertyDetail