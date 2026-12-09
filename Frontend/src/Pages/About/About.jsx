import React from 'react'
import { Award, Compass, ShieldCheck, Sparkles, Users } from 'lucide-react'
import HomeAbout from '../../Components/HomeAbout/HomeAbout'
import OurJourney from '../../Components/OurJourney/OurJourney'
import Founder from '../../Components/Founder/Founder'
import VisionMission from '../../Components/VisionMission/VisionMission'
import './About.css'

const CORE_VALUES = [
  {
    id: 'integrity',
    title: 'Integrity',
    text: 'Upholding transparency and ethical practices in every deal.',
    Icon: ShieldCheck,
  },
  {
    id: 'expertise',
    title: 'Expertise',
    text: 'Providing in-depth market knowledge and professional guidance.',
    Icon: Compass,
  },
  {
    id: 'innovation',
    title: 'Innovation',
    text: 'Adapting to market trends and using modern strategies.',
    Icon: Sparkles,
  },
  {
    id: 'excellence',
    title: 'Excellence',
    text: 'Striving for the highest quality in service and execution.',
    Icon: Award,
  },
  {
    id: 'community',
    title: 'Community',
    text: 'Contributing to the growth of Vangani and Badlapur’s residential real estate.',
    Icon: Users,
  },
]

const About = ({ onNavigate }) => {
  return (
    <div className="about-page">
      <HomeAbout onNavigate={onNavigate} />

      <OurJourney />

      <Founder />

      <VisionMission />

      <section className="about-pillars-band" aria-label="Our Core Values">
        <div className="about-pillars-header">
          <span className="section-eyebrow">Core Standards</span>
          <h2 className="about-heading">Our Core Values</h2>
          <p className="about-values-lead">
            Guiding Principles That Define Us: Committed to Integrity, Innovation, Excellence, and Community-Centric Growth in Vangani &amp; Badlapur’s Real Estate Sector.
          </p>
        </div>

        <div className="about-pillars-strip">
          {CORE_VALUES.map(({ id, title, text, Icon }) => (
            <article key={id} className="pillar-column">
              <span className="pillar-top-accent" aria-hidden="true" />
              <span className="pillar-orb" aria-hidden="true">
                <Icon size={22} strokeWidth={1.8} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About
