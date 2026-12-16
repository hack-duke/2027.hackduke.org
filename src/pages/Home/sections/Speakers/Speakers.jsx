import Section from '../../Section.jsx'
import bg from './bg.svg' // stand-in: replace with the Figma export (bg.webp)
import './Speakers.css'

function Speakers() {
  return (
    <Section id="speakers" bg={bg}>
      <h2 className="section-title speakers-title">Speakers</h2>
    </Section>
  )
}

export default Speakers
