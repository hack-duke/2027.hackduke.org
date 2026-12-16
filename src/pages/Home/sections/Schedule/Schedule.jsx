import Section from '../../Section.jsx'
import bg from './bg.svg' // stand-in: replace with the Figma export (bg.webp)
import fg from './fg.svg' // stand-in: replace with the Figma export (fg.webp)
import './Schedule.css'

function Schedule() {
  return (
    <Section id="schedule" bg={bg} fg={fg}>
      <h2 className="section-title schedule-title">Schedule</h2>
    </Section>
  )
}

export default Schedule
