import React, { useEffect, useState } from 'react'
import { CalendarCheck2, CheckCircle2, MessageSquare, Phone, User, Wallet, X } from 'lucide-react'
import './SiteVisitModal.css'

const BUDGET_OPTIONS = [
  '₹12.50 Lakhs - ₹18 Lakhs (Vangani 1 RK / 1 BHK)',
  '₹18 Lakhs - ₹25 Lakhs (Vangani 2 BHK)',
  '₹26 Lakhs - ₹35 Lakhs (Badlapur 1 BHK)',
  '₹35 Lakhs+ (Badlapur 2 BHK)',
]

const SiteVisitModal = ({ isOpen, onClose, defaultProject = '' }) => {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0])
  const [notes, setNotes] = useState(
    defaultProject ? `Interested in ${defaultProject}. ` : ''
  )
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!isOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleResetAndClose = () => {
    setSubmitted(false)
    setName('')
    setPhone('')
    setNotes('')
    onClose()
  }

  return (
    <div
      className="sv-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sv-modal-title"
      onClick={handleResetAndClose}
    >
      <div className="sv-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="sv-modal-close"
          onClick={handleResetAndClose}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div className="sv-modal-success">
            <div className="sv-success-icon">
              <CheckCircle2 size={36} />
            </div>
            <h3>Site Visit Request Received</h3>
            <p>
              Thank you{name ? `, ${name}` : ''}! Our senior property advisor will call you
              shortly on <strong>+91 {phone}</strong> to confirm your site visit.
            </p>
            <button type="button" className="sv-submit-btn" onClick={handleResetAndClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="sv-modal-header">
              <h2 id="sv-modal-title">BOOK SITE VISIT</h2>
              <p>
                Fill in your details below and our senior property advisor will reach out to
                schedule your visit.
              </p>
            </div>

            <form className="sv-modal-form" onSubmit={handleSubmit}>
              <div className="sv-form-row">
                <label className="sv-field">
                  <span className="sv-label">
                    <User size={14} aria-hidden="true" />
                    <span>Your Name</span>
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Write your name"
                  />
                </label>

                <label className="sv-field">
                  <span className="sv-label">
                    <Phone size={14} aria-hidden="true" />
                    <span>
                      Mobile Number <em className="sv-req">*</em>
                    </span>
                  </span>
                  <div className="sv-phone-group">
                    <span className="sv-phone-prefix">+91</span>
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      placeholder="10-digit number"
                    />
                  </div>
                </label>
              </div>

              <label className="sv-field">
                <span className="sv-label">
                  <Wallet size={14} aria-hidden="true" />
                  <span>Budget Range</span>
                </span>
                <select value={budget} onChange={(e) => setBudget(e.target.value)}>
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="sv-field">
                <span className="sv-label">
                  <MessageSquare size={14} aria-hidden="true" />
                  <span>Specific Requirements / Preferred Date</span>
                </span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. 1 BHK in Vangani West, site visit this Sunday, loan assistance needed..."
                />
              </label>

              <button type="submit" className="sv-submit-btn">
                <CalendarCheck2 size={17} aria-hidden="true" />
                <span>Book Site Visit</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export default SiteVisitModal
