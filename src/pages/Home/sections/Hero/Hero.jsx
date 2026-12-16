import Section from '../../Section.jsx'
import bg from './bg.svg' // stand-in: replace with the Figma export (bg.webp)
import './Hero.css'

function Hero() {
  return (
    <Section id="hero" bg={bg}>
      <h1 className="hero-wordmark">HACKDUKE</h1>
    </Section>
  )
}

export default Hero
