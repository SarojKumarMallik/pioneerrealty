import React, { useState } from 'react'
import './Faq.css'

const FAQ_CATEGORIES = ['All', 'Vangani', 'Badlapur', 'Pricing', 'Site Visits']

const FAQ_ITEMS = [
  {
    id: 'faq-1',
    category: 'Pricing',
    question: 'What are the starting prices for Vangani West projects?',
    answer:
      'In Vangani West (Dhruv Residency, Deep Jyoti, Ashtvinayak, and Green Wood), 1 RK homes start at ₹12.50 Lakhs, 1 BHK homes start at ₹16.50 Lakhs, and spacious 2 BHK homes start at ₹23.50 Lakhs with zero brokerage.',
  },
  {
    id: 'faq-2',
    category: 'Badlapur',
    question: 'Which projects are available in Badlapur West and at what price?',
    answer:
      'We represent Shashwat Group, Ganesh Villa, and Visawa Group in Badlapur West, with 1 BHK apartments starting from ₹26 Lakhs and 2 BHK apartments starting from ₹35 Lakhs.',
  },
  {
    id: 'faq-3',
    category: 'Vangani',
    question: 'Which projects do you offer in Vangani East?',
    answer:
      'In Vangani East, Pioneer Realty is an authorized Channel Partner (CP) for Raj Tulsi Aangan and Tulsi Viraj, offering well-connected 1 RK, 1 BHK, and 2 BHK residences near the railway station.',
  },
  {
    id: 'faq-4',
    category: 'Site Visits',
    question: 'Do you charge brokerage as a Channel Partner (CP)?',
    answer:
      'No. With 13+ years of real estate brokerage experience and now working directly as a Channel Partner (CP), we offer direct developer pricing with zero middleman brokerage.',
  },
  {
    id: 'faq-5',
    category: 'Site Visits',
    question: 'How do I book a site visit or get home loan assistance?',
    answer:
      'Click "Book Site Visit" in the top bar or contact us at pjshah1955@gmail.com / +91 88282 52777 / +91 79779 08454. We assist you from site visit and flat selection through bank loan sanction and registry.',
  },
]

const Faq = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id)

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory =
      activeCategory === 'All' || item.category === activeCategory
    const matchesQuery =
      !normalizedQuery ||
      item.question.toLowerCase().includes(normalizedQuery) ||
      item.answer.toLowerCase().includes(normalizedQuery)
    return matchesCategory && matchesQuery
  })

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section className="faq-section" aria-label="Frequently Asked Questions">
      <div className="faq-grid">
        <div className="faq-sidebar">
          <span className="section-eyebrow">Frequently Asked</span>
          <h2 className="faq-heading">
            Clarity at Every Step of Your Property Journey
          </h2>
          <p className="faq-lead">
            Explore answers on private site visits, legal due diligence, commercial yields, and NRI advisory.
          </p>

          <div className="faq-search-box">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="faq-search-icon">
              <path d="M10.5 3a7.5 7.5 0 0 1 5.96 12.04l4.25 4.25a1 1 0 1 1-1.42 1.42l-4.25-4.25A7.5 7.5 0 1 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g. RERA, GIFT City, visit)..."
              aria-label="Search frequently asked questions"
              className="faq-search-input"
            />
          </div>

          <div className="faq-category-tabs" role="tablist" aria-label="FAQ categories">
            {FAQ_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`faq-cat-pill ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveCategory(category)
                  setOpenId(null)
                }}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="faq-help-card">
            <div>
              <span className="faq-help-eyebrow">Direct Support</span>
              <h3>Need Specific Portfolio Guidance?</h3>
            </div>
            <button
              type="button"
              className="faq-help-btn"
              onClick={() => onNavigate && onNavigate('contact')}
            >
              Ask an Advisor →
            </button>
          </div>
        </div>

        <div className="faq-list-col">
          {filteredFaqs.length === 0 ? (
            <div className="faq-empty-state">
              <h3>No matching questions found.</h3>
              <p>Try clearing your search or switching back to all categories.</p>
              <button
                type="button"
                className="faq-reset-btn"
                onClick={() => {
                  setActiveCategory('All')
                  setSearchQuery('')
                  setOpenId(FAQ_ITEMS[0].id)
                }}
              >
                Show All FAQs
              </button>
            </div>
          ) : (
            <div className="faq-accordion">
              {filteredFaqs.map((item, index) => {
                const isOpen = openId === item.id
                const numLabel = String(index + 1).padStart(2, '0')
                return (
                  <div
                    key={item.id}
                    className={`faq-item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => handleToggle(item.id)}
                    >
                      <span className="faq-trigger-left">
                        <span className="faq-number">{numLabel}</span>
                        <span className="faq-title-wrap">
                          <span className="faq-item-tag">{item.category}</span>
                          <span className="faq-question-text">{item.question}</span>
                        </span>
                      </span>

                      <span className="faq-toggle-circle" aria-hidden="true">
                        <span className="faq-plus-bar faq-plus-h" />
                        <span className="faq-plus-bar faq-plus-v" />
                      </span>
                    </button>

                    <div
                      id={`faq-panel-${item.id}`}
                      className="faq-collapse"
                    >
                      <div className="faq-collapse-inner">
                        <p className="faq-answer">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Faq
