import React from 'react'
import { CheckCircle2, Eye, Target } from 'lucide-react'
import './VisionMission.css'

const MISSION_POINTS = [
  'Deliver high-quality residential duplexes & villas',
  'Maintain 100% legal transparency and trust',
  'Provide affordable and premium luxury housing',
  'Ensure on-time project completion and handover',
  'Build sustainable and well-planned communities',
]

const VisionMission = () => {
  return (
    <section className="vision-mission-band" aria-label="Our Vision and Mission">
      <div className="vision-mission-grid">
        <div className="vision-panel">
          <div className="vm-header-row">
            <span className="vm-icon-orb vm-orb-dark" aria-hidden="true">
              <Eye size={22} strokeWidth={1.8} />
            </span>
            <span className="vm-eyebrow-dark">Future Direction</span>
          </div>
          <h2 className="vision-title">Our Vision</h2>
          <p className="vision-copy">
            To become a leading and most trusted real estate developer known for delivering quality homes, architectural finesse, and modern sustainable communities throughout Odisha and Eastern India.
          </p>
          <div className="vision-footer-tag">
            Odisha &amp; Eastern India · Sustainable Communities
          </div>
        </div>

        <div className="mission-panel">
          <div className="vm-header-row">
            <span className="vm-icon-orb vm-orb-light" aria-hidden="true">
              <Target size={22} strokeWidth={1.8} />
            </span>
            <span className="vm-eyebrow-light">Our Commitment</span>
          </div>
          <h2 className="mission-title">Our Mission</h2>
          <ul className="mission-list">
            {MISSION_POINTS.map((point) => (
              <li key={point} className="mission-list-item">
                <CheckCircle2
                  size={19}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="mission-check-icon"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default VisionMission
