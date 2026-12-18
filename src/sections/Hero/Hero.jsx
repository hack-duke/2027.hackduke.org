import Section from '../../Section.jsx'
import { LINKS } from '../../config/links.js'
import './Hero.css'
import Countdown from './Countdown.jsx'

import bg from './bg.webp'          
import wordmark from './wordmark.svg'
import dates from './dates.png'


function Hero() {
  return (
    <Section id="hero" bg={bg} >
      <div className="hero-content">
        <h1 className="hero-title">
          <img className="hero-wordmark" src={wordmark} alt="HackDuke 2027" /> 
          
        </h1>

        <img className="hero-dates" src={dates} alt="February 6 - 7" />

        <a className="hero-apply" href={LINKS.portal} target="_blank" rel="noreferrer">
          Apply Now
        </a>

        <Countdown />
      </div>
    </Section>
  )
}

export default Hero
