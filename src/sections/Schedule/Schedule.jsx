import Section from '../../Section.jsx'
import bg from './bg.webp'
import fg from './fg.webp'
import './Schedule.css'

const saturday = [
  ['9:30–10:30 AM', 'Participant check-in & breakfast'],
  ['10:30–11:15 AM', 'Opening ceremony, sponsor introductions & challenge announcements'],
  ['11:15 AM–12:00 PM', 'Team formation & networking'],
  ['12:00 PM', 'Hacking officially begins', true],
  ['12:00–1:00 PM', 'Lunch'],
  ['1:00–2:00 PM', 'Workshop — Ideation & Product Development'],
  ['2:00–3:00 PM', 'Workshop — Technical Tools & APIs'],
  ['3:00–4:00 PM', 'Sponsor-led technical workshop'],
  ['4:00–6:00 PM', 'Open hacking & mentorship'],
  ['6:00–7:00 PM', 'Dinner'],
  ['7:00–8:00 PM', 'Workshop — UI/UX Design & Prototyping'],
  ['8:00–10:00 PM', 'Open hacking & mentorship'],
  ['10:00–10:30 PM', 'Mini-event — Games & team challenges'],
  ['10:30 PM–12:00 AM', 'Open hacking'],
]

function Schedule() {
  return (
    <Section id="schedule" bg={bg} fg={fg}>
      <h2 className="schedule-title">
        Schedule <span aria-hidden="true">→</span>
      </h2>
      <div className="schedule-card">
        sample schedule
        <h3>Day 1 — Saturday</h3>
        <ul>
          {saturday.map(([time, event, highlight]) => (
            <li key={time}>
              <strong>{time}:</strong> {highlight ? <strong>{event}</strong> : event}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export default Schedule
