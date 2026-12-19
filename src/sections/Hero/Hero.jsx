import Section from '../../Section.jsx'
import { LINKS } from '../../config/links.js'
import './Hero.css'
import Countdown from './Countdown.jsx'

import bg from './bg.webp'          
import wordmark from './wordmark.svg'
import sign from './sign.svg'


function Hero() {
  return (
    <Section id="hero" bg={bg} >
      <div className="hero-content">
        <h1 className="hero-title">
          <img className="hero-wordmark" src={wordmark} alt="HackDuke 2027" /> 
          
        </h1>

        <a className="hero-apply" href={LINKS.portal} target="_blank" rel="noreferrer">
          Apply Now
        </a>

        <Countdown />
      </div>

      <img className="hero-sign" src={sign} alt="February 6 - 7" draggable="false" />
    </Section>
  )
}

export default Hero
