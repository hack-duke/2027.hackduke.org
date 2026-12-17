import Section from '../../Section.jsx'
import bg from './bg.webp'
import fg from './fg.webp'
import './Schedule.css'

const saturday = [
  ['9:00 - 11:00 AM', 'Student Check-In'],
  ['10:45 - 11:30 AM', 'Opening Ceremony / Keynote'],
  ['11:30 AM', 'Hacking Starts', true],
  ['11:30 AM - 12:30 PM', 'Team Formation Mixer / Lunch'],
  ['1:00 - 2:00 PM', 'Sponsor Fair'],
  ['2:00 - 3:00 PM', 'Workshop 1'],
  ['3:00 - 4:00 PM', 'Workshop 2'],
  ['5:00 - 6:00 PM', 'Workshop 3'],
  ['6:00 - 7:00 PM', 'Dinner'],
  ['7:00 - 9:00 PM', 'Poker Tournament'],
  ['7:00 - 9:00 PM', 'Games'],
  ['11:00 PM - 12:00 AM', 'Stargazing'],
  ['12:00 - 1:30 AM', 'Midnight Breakfast'],
]

const sunday = [
  ['10:00 AM - 1:00 PM', 'Brunch'],
  ['11:30 AM', 'Hacking Ends', true],
  ['12:30 - 2:00 PM', 'Judging'],
  ['2:00 - 3:00 PM', 'Judge’s Meeting'],
  ['3:00 PM', 'Closing Ceremony'],
]

function ScheduleDay({ day, date, events }) {
  return (
    <div className="schedule-card">
      <h3>{day} <span>{date}</span></h3>
      <ul>
        {events.map(([time, event, highlight]) => (
          <li key={event} className={highlight ? 'schedule-highlight' : undefined}>
            <strong>{time}</strong>
            <span>{event}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Schedule() {
  return (
    <Section id="schedule" bg={bg} fg={fg}>
      <div className="schedule-content">
        <h2>Schedule <span aria-hidden="true">↓</span></h2>
        <ScheduleDay day="Saturday" date="February 6th" events={saturday} />
        <ScheduleDay day="Sunday" date="February 7th" events={sunday} />
      </div>
    </Section>
  )
}
