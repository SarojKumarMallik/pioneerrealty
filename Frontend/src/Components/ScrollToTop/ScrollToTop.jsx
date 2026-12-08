import React, { useEffect, useState } from 'react'
import './ScrollToTop.css'

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 320)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleJumpTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      type="button"
      className={`scroll-top-btn ${visible ? 'is-visible' : ''}`}
      aria-label="Jump to top"
      title="Jump to top"
      onClick={handleJumpTop}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="scroll-top-icon">
        <path d="M12 5.41 5.7 11.7a1 1 0 1 1-1.4-1.4l7-7a1 1 0 0 1 1.4 0l7 7a1 1 0 0 1-1.4 1.4L13 6.41V20a1 1 0 1 1-2 0V5.41Z" />
      </svg>
    </button>
  )
}

export default ScrollToTop
