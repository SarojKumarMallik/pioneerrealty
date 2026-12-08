import React, { useEffect, useState } from 'react'
import Topbar from './Components/Topbar/Topbar'
import Navbar from './Components/Navbar/Navbar'
import Breadcrumb from './Components/Breadcrumb/Breadcrumb'
import SocialDock from './Components/SocialDock/SocialDock'
import ScrollToTop from './Components/ScrollToTop/ScrollToTop'
import CtaBanner from './Components/CtaBanner/CtaBanner'
import Footer from './Components/Footer/Footer'
import Home from './Pages/Home/Home'
import About from './Pages/About/About'
import Properties from './Pages/Properties/Properties'
import PropertyDetail from './Pages/PropertyDetail/PropertyDetail'
import Gallery from './Pages/Gallery/Gallery'
import Reviews from './Pages/Reviews/Reviews'
import Contact from './Pages/Contact/Contact'
import SiteVisitModal from './Components/SiteVisitModal/SiteVisitModal'
import { PROPERTIES } from './data/propertiesData'
import './App.css'

const VALID_PAGES = new Set([
  'home',
  'about',
  'properties',
  'gallery',
  'reviews',
  'contact',
])

const getRouteStateFromPath = () => {
  const cleanPath = window.location.pathname
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase()

  if (!cleanPath) {
    return { page: 'home', property: null }
  }

  if (cleanPath.startsWith('properties/')) {
    const slug = cleanPath.slice('properties/'.length)
    const matched = PROPERTIES.find((item) => item.slug === slug)
    if (matched) {
      return { page: 'property-detail', property: matched }
    }
    return { page: 'properties', property: null }
  }

  return {
    page: VALID_PAGES.has(cleanPath) ? cleanPath : 'home',
    property: null,
  }
}

const getPathForPage = (pageId) => (pageId === 'home' ? '/' : `/${pageId}`)

const App = () => {
  const initialRoute = getRouteStateFromPath()
  const [activePage, setActivePage] = useState(initialRoute.page)
  const [filterCriteria, setFilterCriteria] = useState({
    category: 'All',
    location: '',
    propertyType: 'All Types',
  })
  const [selectedProperty, setSelectedProperty] = useState(initialRoute.property)
  const [siteVisitOpen, setSiteVisitOpen] = useState(false)

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = getRouteStateFromPath()
      setActivePage(nextRoute.page)
      if (nextRoute.property) {
        setSelectedProperty(nextRoute.property)
      }
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const handleNavigate = (pageId) => {
    const nextPage = VALID_PAGES.has(pageId) ? pageId : 'home'
    const nextPath = getPathForPage(nextPage)
    setSelectedProperty(null)
    setActivePage(nextPage)

    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath)
    }

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectProperty = (property) => {
    setSelectedProperty(property)
    setActivePage('property-detail')
    const nextPath = `/properties/${property.slug}`
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleInquireProperty = (property) => {
    setSelectedProperty(property)
    handleNavigate('contact')
  }

  const renderPage = () => {
    if (activePage === 'about') {
      return <About onNavigate={handleNavigate} />
    }

    if (activePage === 'properties') {
      return (
        <Properties
          filterCriteria={filterCriteria}
          onFilterChange={setFilterCriteria}
          onSelectProperty={handleSelectProperty}
        />
      )
    }

    if (activePage === 'property-detail') {
      return (
        <PropertyDetail
          property={selectedProperty}
          onInquireProperty={handleInquireProperty}
          onBookSiteVisit={() => setSiteVisitOpen(true)}
          onNavigate={handleNavigate}
        />
      )
    }

    if (activePage === 'gallery') {
      return <Gallery />
    }

    if (activePage === 'reviews') {
      return <Reviews />
    }

    if (activePage === 'contact') {
      return (
        <Contact
          key={selectedProperty?.id || 'default'}
          selectedProperty={selectedProperty}
        />
      )
    }

    return (
      <Home
        filterCriteria={filterCriteria}
        onFilterChange={setFilterCriteria}
        onNavigate={handleNavigate}
        onSelectProperty={handleSelectProperty}
        onBookSiteVisit={() => setSiteVisitOpen(true)}
      />
    )
  }

  const navActivePage =
    activePage === 'property-detail' ? 'properties' : activePage

  return (
    <div className="app-shell">
      <Topbar onNavigate={handleNavigate} />
      <Navbar
        activePage={navActivePage}
        onNavigate={handleNavigate}
        onBookSiteVisit={() => setSiteVisitOpen(true)}
      />
      <Breadcrumb
        activePage={activePage}
        selectedProperty={selectedProperty}
        onNavigate={handleNavigate}
      />
      <main className="app-main">
        {renderPage()}
        {activePage !== 'contact' && (
          <CtaBanner
            activePage={activePage}
            onNavigate={handleNavigate}
            onBookSiteVisit={() => setSiteVisitOpen(true)}
          />
        )}
      </main>
      <SocialDock />
      <ScrollToTop />
      <Footer
        onNavigate={handleNavigate}
        onProjectSelect={handleSelectProperty}
      />
      <SiteVisitModal
        isOpen={siteVisitOpen}
        onClose={() => setSiteVisitOpen(false)}
      />
    </div>
  )
}

export default App
