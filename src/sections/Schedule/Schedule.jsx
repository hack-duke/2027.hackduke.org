import Section from '../../Section.jsx'
import bg from './bg.webp'
import fg from './fg.webp'
import './Schedule.css'

function Schedule() {
  return (
    <Section id="schedule" bg={bg} fg={fg}>
      <h2 className="schedule-title">Schedule</h2>
    </Section>
  )
}

export default Schedule
