import React, { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  ChevronDown,
  ChevronUp,
  MapPin,
  Maximize2,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from 'lucide-react'
import { PROPERTIES } from '../../data/propertiesData'
import './Properties.css'

const LOCATION_OPTIONS = ['All', 'Vangani West', 'Vangani East', 'Badlapur West']
const BHK_OPTIONS = ['All', '1 RK', '1 BHK', '2 BHK']
const STATUS_OPTIONS = [
  'All',
  ...Array.from(new Set(PROPERTIES.map((p) => p.status).filter(Boolean))),
]

const parsePriceInINR = (property) => {
  if (property.priceNumber) return Number(property.priceNumber)
  const match = (property.price || '').match(/([\d.]+)\s*(lakh|lakhs|cr|crore)/i)
  if (!match) return 0
  const val = parseFloat(match[1])
  const unit = match[2].toLowerCase()
  return unit.startsWith('cr') ? val * 10000000 : val * 100000
}

const MIN_BUDGET_OPTIONS = [
  { label: 'Min. Budget', value: '' },
  { label: '₹12 Lakhs', value: 1200000 },
  { label: '₹16 Lakhs', value: 1600000 },
  { label: '₹23 Lakhs', value: 2300000 },
  { label: '₹26 Lakhs', value: 2600000 },
  { label: '₹35 Lakhs', value: 3500000 },
]

const MAX_BUDGET_OPTIONS = [
  { label: 'Max. Budget', value: '' },
  { label: '₹15 Lakhs', value: 1500000 },
  { label: '₹20 Lakhs', value: 2000000 },
  { label: '₹25 Lakhs', value: 2500000 },
  { label: '₹35 Lakhs', value: 3500000 },
  { label: '₹50 Lakhs', value: 5000000 },
]

const parseAreaRange = (areaText = '') => {
  const nums = areaText.match(/\d+/g)?.map(Number) || []
  if (!nums.length) return { min: 0, max: 0 }
  return { min: Math.min(...nums), max: Math.max(...nums) }
}

const Properties = ({
  filterCriteria,
  onFilterChange,
  onSelectProperty,
}) => {
  const activeCategory = filterCriteria?.category || 'All'
  const searchQuery = filterCriteria?.location || ''

  const [bhk, setBhk] = useState('All')
  const [status, setStatus] = useState('All')
  const [minSqft, setMinSqft] = useState('')
  const [maxSqft, setMaxSqft] = useState('')
  const [minBudget, setMinBudget] = useState('')
  const [maxBudget, setMaxBudget] = useState('')
  const [selectedAmenities, setSelectedAmenities] = useState([])
  const [amenitiesOpen, setAmenitiesOpen] = useState(true)
  const [showAllAmenities, setShowAllAmenities] = useState(false)

  const allAmenities = useMemo(() => {
    const counts = new Map()
    PROPERTIES.forEach((p) => {
      ;(p.amenities || []).forEach((a) => {
        counts.set(a, (counts.get(a) || 0) + 1)
      })
    })
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }))
  }, [])

  const visibleAmenities = showAllAmenities ? allAmenities : allAmenities.slice(0, 6)

  const toggleAmenity = (name) => {
    setSelectedAmenities((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    )
  }

  const resetAll = () => {
    if (onFilterChange) {
      onFilterChange({ category: 'All', location: '', propertyType: 'All Types' })
    }
    setBhk('All')
    setStatus('All')
    setMinSqft('')
    setMaxSqft('')
    setMinBudget('')
    setMaxBudget('')
    setSelectedAmenities([])
  }

  const filteredProperties = useMemo(() => {
    const term = searchQuery.trim().toLowerCase()
    const list = PROPERTIES.filter((property) => {
      const matchesCategory =
        activeCategory === 'All' || property.category === activeCategory

      const matchesSearch =
        !term ||
        [property.title, property.location, property.category, property.configurations]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(term)

      const bedsText = String(property.beds || '').toLowerCase()
      const matchesBhk =
        bhk === 'All' ||
        (bhk === '1 RK' && bedsText.includes('1 rk')) ||
        (bhk === '1 BHK' && (bedsText.includes('1 bhk') || bedsText.includes('1 & 2 bhk'))) ||
        (bhk === '2 BHK' && (bedsText.includes('2 bhk') || bedsText.includes('1 & 2 bhk')))

      const matchesStatus =
        status === 'All' ||
        (property.status || '').toLowerCase() === status.toLowerCase() ||
        (property.badge || '').toLowerCase().includes(status.toLowerCase())

      const area = parseAreaRange(property.area)
      const matchesMinSqft = !minSqft || area.max >= Number(minSqft)
      const matchesMaxSqft = !maxSqft || area.min <= Number(maxSqft)

      const price = parsePriceInINR(property)
      const matchesMinBudget = !minBudget || price >= Number(minBudget)
      const matchesMaxBudget = !maxBudget || price <= Number(maxBudget)

      const matchesAmenities =
        selectedAmenities.length === 0 ||
        selectedAmenities.every((a) => (property.amenities || []).includes(a))

      return (
        matchesCategory &&
        matchesSearch &&
        matchesBhk &&
        matchesStatus &&
        matchesMinSqft &&
        matchesMaxSqft &&
        matchesMinBudget &&
        matchesMaxBudget &&
        matchesAmenities
      )
    })

    return list
  }, [
    activeCategory,
    searchQuery,
    bhk,
    status,
    minSqft,
    maxSqft,
    minBudget,
    maxBudget,
    selectedAmenities,
  ])

  const hasActiveFilters =
    activeCategory !== 'All' ||
    Boolean(searchQuery.trim()) ||
    bhk !== 'All' ||
    status !== 'All' ||
    Boolean(minSqft) ||
    Boolean(maxSqft) ||
    Boolean(minBudget) ||
    Boolean(maxBudget) ||
    selectedAmenities.length > 0

  return (
    <div className="properties-page">
      <section className="properties-main-band" aria-label="Property listings">
        <div className="properties-layout">
          {/* Left Sidebar Filter */}
          <aside className="properties-sidebar" aria-label="Filter properties">
            <div className="sidebar-head">
              <div className="sidebar-head-title">
                <SlidersHorizontal size={17} aria-hidden="true" />
                <span>Filter Projects</span>
              </div>
              {hasActiveFilters && (
                <button type="button" className="sidebar-reset-link" onClick={resetAll}>
                  <RotateCcw size={13} aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <div className="sidebar-search-box">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) =>
                  onFilterChange &&
                  onFilterChange({
                    ...filterCriteria,
                    location: e.target.value,
                  })
                }
                placeholder="Search project, location, or type"
                aria-label="Search project, location, or type"
              />
              <Search size={16} aria-hidden="true" />
            </div>

            <div className="sidebar-field">
              <select
                value={activeCategory}
                onChange={(e) =>
                  onFilterChange &&
                  onFilterChange({
                    ...filterCriteria,
                    category: e.target.value,
                  })
                }
                aria-label="Filter by location"
              >
                {LOCATION_OPTIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc === 'All' ? 'All Locations' : loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="sidebar-field">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                aria-label="Filter by status"
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === 'All' ? 'All Status' : opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="sidebar-field">
              <select
                value={bhk}
                onChange={(e) => setBhk(e.target.value)}
                aria-label="Filter by BHK"
              >
                {BHK_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === 'All' ? 'All Configurations (BHK)' : opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="sidebar-row-2">
              <input
                type="number"
                min="0"
                placeholder="Min. Sqft"
                value={minSqft}
                onChange={(e) => setMinSqft(e.target.value)}
                aria-label="Minimum square feet"
              />
              <input
                type="number"
                min="0"
                placeholder="Max. Sqft"
                value={maxSqft}
                onChange={(e) => setMaxSqft(e.target.value)}
                aria-label="Maximum square feet"
              />
            </div>

            <div className="sidebar-row-2">
              <select
                value={minBudget}
                onChange={(e) => setMinBudget(e.target.value)}
                aria-label="Minimum budget"
              >
                {MIN_BUDGET_OPTIONS.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <select
                value={maxBudget}
                onChange={(e) => setMaxBudget(e.target.value)}
                aria-label="Maximum budget"
              >
                {MAX_BUDGET_OPTIONS.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="sidebar-amenities">
              <button
                type="button"
                className="sidebar-amenities-toggle"
                onClick={() => setAmenitiesOpen((prev) => !prev)}
                aria-expanded={amenitiesOpen}
              >
                <span className="sidebar-amenities-badge">
                  {amenitiesOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </span>
                <span>Amenities &amp; Features</span>
              </button>

              {amenitiesOpen && (
                <>
                  <div className="sidebar-amenities-list">
                    {visibleAmenities.map(({ name, count }) => (
                      <label key={name} className="sidebar-checkbox">
                        <input
                          type="checkbox"
                          checked={selectedAmenities.includes(name)}
                          onChange={() => toggleAmenity(name)}
                        />
                        <span className="sidebar-checkbox-text">{name}</span>
                        <span className="sidebar-checkbox-count">({count})</span>
                      </label>
                    ))}
                  </div>
                  {allAmenities.length > 6 && (
                    <button
                      type="button"
                      className="sidebar-more-amenities"
                      onClick={() => setShowAllAmenities((prev) => !prev)}
                    >
                      {showAllAmenities
                        ? 'Show Fewer Amenities'
                        : `+ ${allAmenities.length - 6} More Amenities`}
                    </button>
                  )}
                </>
              )}
            </div>
          </aside>

          {/* Right Listings Area */}
          <div className="properties-results-col">
            {filteredProperties.length === 0 ? (
              <div className="properties-empty-box">
                <h3>No properties match your current filter.</h3>
                <p>Reset filters to view our full portfolio of Vangani &amp; Badlapur projects.</p>
                <button
                  type="button"
                  className="properties-reset-btn"
                  onClick={resetAll}
                >
                  Show All Properties
                </button>
              </div>
            ) : (
              <div className="properties-page-grid">
                {filteredProperties.map((property) => (
                  <article
                    key={property.id}
                    className="properties-page-card"
                    onClick={() => onSelectProperty && onSelectProperty(property)}
                  >
                    <div className="properties-page-media">
                      <img
                        src={property.image}
                        alt={property.title}
                        className="properties-page-img"
                      />
                      <div className="properties-page-scrim" aria-hidden="true" />
                      <div className="properties-page-media-top">
                        <span className="properties-page-badge">{property.badge}</span>
                        <span className="properties-page-cat">
                          {property.status || 'RERA Approved'}
                        </span>
                      </div>
                      <div className="properties-page-price">{property.price}</div>
                    </div>

                    <div className="properties-page-body">
                      <h2 className="properties-page-title">{property.title}</h2>
                      <p className="properties-page-location">
                        <MapPin size={14} aria-hidden="true" />
                        <span>{property.location}</span>
                      </p>

                      <div className="properties-page-specs">
                        <span>
                          <BedDouble size={14} aria-hidden="true" />
                          {property.beds}
                        </span>
                        <span>
                          <Bath size={14} aria-hidden="true" />
                          {property.baths}
                        </span>
                        {property.area && (
                          <span>
                            <Maximize2 size={14} aria-hidden="true" />
                            {property.area}
                          </span>
                        )}
                      </div>

                      <div className="properties-page-footer">
                        <span className="properties-page-cp-tag">Zero Brokerage · CP Direct</span>
                        <span className="properties-page-link">
                          View Project <ArrowUpRight size={15} aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Properties
