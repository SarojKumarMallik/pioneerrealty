import React, { useState } from 'react'
import './Contact.css'

const OFFICES = [
  {
    id: 'vangani-west',
    tag: 'Vangani West',
    city: 'Vangani West Advisory Desk',
    address: 'Near Vangani Railway Station, Vangani West, Thane, MH 421503',
    hours: 'Mon – Sun · 9:30 AM – 7:30 PM',
    phone: '+91 88282 52777 / +91 79779 08454',
    email: 'pjshah1955@gmail.com',
    mapQuery: 'Vangani+West,+Thane,+Maharashtra+421503',
  },
  {
    id: 'vangani-east',
    tag: 'Vangani East',
    city: 'Vangani East Project Desk',
    address: 'Raj Tulsi Aangan & Tulsi Viraj Corridor, Vangani East, MH 421503',
    hours: 'Mon – Sun · 9:30 AM – 7:30 PM',
    phone: '+91 88282 52777 / +91 79779 08454',
    email: 'pjshah1955@gmail.com',
    mapQuery: 'Vangani+East,+Thane,+Maharashtra+421503',
  },
  {
    id: 'badlapur-west',
    tag: 'Badlapur West',
    city: 'Badlapur West CP Desk',
    address: 'Station Road, Badlapur West, Thane, Maharashtra 421503',
    hours: 'Mon – Sun · 10:00 AM – 7:30 PM',
    phone: '+91 88282 52777 / +91 79779 08454',
    email: 'pjshah1955@gmail.com',
    mapQuery: 'Badlapur+West,+Thane,+Maharashtra+421503',
  },
]

const INTEREST_OPTIONS = [
  '1 RK (₹12.50L+)',
  '1 BHK (₹16.50L+ / ₹26L+)',
  '2 BHK (₹23.50L+ / ₹35L+)',
  'Channel Partner Inquiry',
]

const VISIT_MODES = ['In-Person Site Visit', 'Private Video Tour']
const TIME_SLOTS = ['10:00 AM – 12:00 PM', '2:00 PM – 4:00 PM', '4:30 PM – 7:00 PM']

const getInitialFormData = (selectedProperty) => {
  if (!selectedProperty) {
    return {
      fullName: '',
      email: '',
      phone: '',
      interest: '1 BHK (₹16.50L+ / ₹26L+)',
      visitMode: 'In-Person Site Visit',
      preferredDate: '',
      timeSlot: '10:00 AM – 12:00 PM',
      message: '',
    }
  }

  return {
    fullName: '',
    email: '',
    phone: '',
    interest: '1 BHK (₹16.50L+ / ₹26L+)',
    visitMode: 'In-Person Site Visit',
    preferredDate: '',
    timeSlot: '10:00 AM – 12:00 PM',
    message: `I would like to schedule a site visit and receive floor plans & pricing details for "${selectedProperty.title}" (${selectedProperty.location}, ${selectedProperty.price}).`,
  }
}

const Contact = ({ selectedProperty }) => {
  const [selectedOfficeId, setSelectedOfficeId] = useState(OFFICES[0].id)
  const [formData, setFormData] = useState(() => getInitialFormData(selectedProperty))
  const [submitted, setSubmitted] = useState(false)

  const activeOffice =
    OFFICES.find((office) => office.id === selectedOfficeId) || OFFICES[0]

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (submitted) setSubmitted(false)
  }

  const handleFieldSelect = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="contact-page">
      <section className="contact-main-band">
        <div className="contact-grid">
          <aside className="contact-offices-col" aria-label="Advisory Desks">
            <div className="offices-heading-wrap">
              <span className="section-eyebrow">Regional Offices</span>
              <h2 className="contact-offices-title">Visit Our Advisory Desks</h2>
              <p className="offices-subtitle">
                Select an office below to preview its location and connect with our local property partners.
              </p>
            </div>

            <div className="office-cards">
              {OFFICES.map((office) => {
                const isSelected = office.id === selectedOfficeId
                return (
                  <div
                    key={office.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    className={`office-card ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => setSelectedOfficeId(office.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setSelectedOfficeId(office.id)
                      }
                    }}
                  >
                    <div className="office-card-top">
                      <span className="office-pin-badge" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5Z" />
                        </svg>
                      </span>
                      <span className="office-tag">{office.tag}</span>
                    </div>

                    <h3>{office.city}</h3>
                    <p className="office-address">{office.address}</p>
                    <p className="office-hours">{office.hours}</p>

                    <div className="office-actions-row">
                      {office.phone.split('/').map((rawNum) => {
                        const num = rawNum.trim()
                        return (
                          <a
                            key={num}
                            href={`tel:${num.replace(/\s+/g, '')}`}
                            className="office-chip-link"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
                            </svg>
                            <span>{num}</span>
                          </a>
                        )
                      })}

                      <a
                        href={`mailto:${office.email}`}
                        className="office-chip-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.51l8 5.33 8-5.33V7H4Zm16 10V9.91l-7.45 4.97a1 1 0 0 1-1.1 0L4 9.91V17h16Z" />
                        </svg>
                        <span>{office.email}</span>
                      </a>
                    </div>
                  </div>
                )
              })}
            </div>
          </aside>

          <div className="contact-form-card">
            <div className="contact-form-header">
              <span className="section-eyebrow">Private Appointment</span>
              <h2 className="contact-form-title">Book Site Visit &amp; Consultation</h2>
              <p className="contact-form-lead">
                Tailor your appointment at our <strong>{activeOffice.city}</strong> or request a guided property tour.
              </p>
            </div>

            {submitted ? (
              <div className="contact-success-box" role="status">
                <span className="success-check" aria-hidden="true">✓</span>
                <h3>Site Visit Request Confirmed</h3>
                <p>
                  Thank you, <strong>{formData.fullName || 'valued client'}</strong>. Our <strong>{activeOffice.city}</strong> team has logged your <strong>{formData.visitMode}</strong> request ({formData.timeSlot}) and will reach out to <strong>{formData.email}</strong> shortly.
                </p>
                <button
                  type="button"
                  className="contact-reset-btn"
                  onClick={() => {
                    setSubmitted(false)
                    setFormData(getInitialFormData(null))
                  }}
                >
                  Book Another Site Visit
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="selector-block">
                  <span className="selector-label">1. What are you looking for?</span>
                  <div className="selector-pills" role="group" aria-label="Advisory interest">
                    {INTEREST_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={formData.interest === option}
                        className={`selector-pill ${formData.interest === option ? 'is-active' : ''}`}
                        onClick={() => handleFieldSelect('interest', option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="selector-row-split">
                  <div className="selector-block">
                    <span className="selector-label">2. Visit Format</span>
                    <div className="selector-pills" role="group" aria-label="Visit format">
                      {VISIT_MODES.map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          aria-pressed={formData.visitMode === mode}
                          className={`selector-pill ${formData.visitMode === mode ? 'is-active' : ''}`}
                          onClick={() => handleFieldSelect('visitMode', mode)}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-date">Preferred Date</label>
                    <input
                      id="contact-date"
                      name="preferredDate"
                      type="date"
                      value={formData.preferredDate}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="selector-block">
                  <span className="selector-label">3. Preferred Time Slot</span>
                  <div className="selector-pills" role="group" aria-label="Time slot">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        aria-pressed={formData.timeSlot === slot}
                        className={`selector-pill ${formData.timeSlot === slot ? 'is-active' : ''}`}
                        onClick={() => handleFieldSelect('timeSlot', slot)}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-divider" />

                <div className="form-row-two">
                  <div className="form-group">
                    <label htmlFor="contact-name">Full Name</label>
                    <input
                      id="contact-name"
                      name="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Rajesh Patel"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-phone">Mobile Number</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 88282 52777"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">Property or Site Visit Details</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share preferred neighborhood, property type, or specific project..."
                  />
                </div>

                <div className="contact-submit-row">
                  <button type="submit" className="contact-submit-btn">
                    Confirm Site Visit Request →
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="contact-map-card">
          <div className="contact-map-header">
            <div className="contact-map-title-group">
              <span className="contact-map-eyebrow">Live Location</span>
              <span className="contact-map-title">
                {activeOffice.city} — {activeOffice.address}
              </span>
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${activeOffice.mapQuery}`}
              target="_blank"
              rel="noreferrer"
              className="contact-map-directions"
            >
              Open Directions ↗
            </a>
          </div>
          <iframe
            title={`Map of ${activeOffice.city}`}
            src={`https://www.google.com/maps?q=${activeOffice.mapQuery}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="contact-map-iframe"
          />
        </div>
      </section>
    </div>
  )
}

export default Contact
