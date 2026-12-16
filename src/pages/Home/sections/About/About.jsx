import Section from '../../Section.jsx'
import bg from './bg.svg' // stand-in: replace with the Figma export (bg.webp)
import './About.css'

function About() {
  return (
    <Section id="about" bg={bg}>
      <h2 className="section-title about-title">About</h2>
    </Section>
  )
}

export default About
