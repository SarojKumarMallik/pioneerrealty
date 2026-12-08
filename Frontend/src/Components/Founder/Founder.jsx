import React from 'react'
import { Award, Building2, Quote, ShieldCheck } from 'lucide-react'
import pioneerEmblem from '../../assets/pioneer-emblem.png'
import founderVisual from '../../assets/founder-showcase.jpg'
import './Founder.css'

const FOUNDER_PRINCIPLES = [
  {
    label: 'Ethical Land & Title Clarity',
    Icon: ShieldCheck,
  },
  {
    label: 'Architectural Craftsmanship',
    Icon: Building2,
  },
  {
    label: 'Enduring Client Value',
    Icon: Award,
  },
]

const Founder = () => {
  return (
    <section className="founder-section" aria-label="Founder and Managing Director">
      <div className="founder-grid">
        <div className="founder-image-stage">
          <div className="founder-frame-offset" aria-hidden="true" />
          <div className="founder-image-card">
            <img
              src={founderVisual}
              alt="Pioneer Realty & SST Developers executive pavilion"
              className="founder-photo"
            />
            <div className="founder-photo-scrim" aria-hidden="true" />

            <span className="founder-top-pill">Leadership · Since 2007</span>

            <div className="founder-nameplate">
              <img
                src={pioneerEmblem}
                alt=""
                aria-hidden="true"
                className="founder-nameplate-emblem"
              />
              <div className="founder-nameplate-text">
                <h3>Mr. Subrat Kumar Raj</h3>
                <span>Founder &amp; Managing Director</span>
              </div>
            </div>
          </div>
        </div>

        <div className="founder-content-col">
          <span className="founder-eyebrow">Founder&apos;s Vision &amp; Leadership</span>
          <h2 className="founder-heading">
            Shaping Lasting Real Estate Legacies Across Odisha &amp; India
          </h2>

          <blockquote className="founder-quote-box">
            <Quote size={24} strokeWidth={1.8} aria-hidden="true" className="founder-quote-icon" />
            <p>
              Real estate is not merely about land and concrete—it is about building transparent, sustainable communities where families thrive and every investment grows with certainty.
            </p>
          </blockquote>

          <p className="founder-bio">
            Starting his journey in land development in 2007 and establishing SST Developers Pvt. Ltd. in 2015, Mr. Subrat Kumar Raj has guided the group from foundational plotting layouts in Bhubaneswar into flagship gated duplex communities and townships across Puri, Ganjam, and Navi Mumbai.
          </p>

          <div className="founder-principles">
            {FOUNDER_PRINCIPLES.map(({ label, Icon }) => (
              <div key={label} className="founder-principle-chip">
                <Icon size={16} strokeWidth={2} aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Founder
