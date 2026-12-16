import Section from '../../Section.jsx'
import bg from './bg.svg' // stand-in: replace with the Figma export (bg.webp)
import fg from './fg.svg' // stand-in: replace with the Figma export (fg.webp)
import './Tracks.css'

function Tracks() {
  return (
    <Section id="tracks" bg={bg} fg={fg}>
      <h2 className="section-title tracks-title">Tracks</h2>
    </Section>
  )
}

export default Tracks
