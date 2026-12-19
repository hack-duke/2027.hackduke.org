import { useRef } from 'react'
import Section from '../../Section.jsx'
import useTruckZoom from './useTruckZoom.js'
import './Speakers.css'
import bg from './bg.webp'
import richardHipp from './richard_hipp.jpeg'

// An empty entry shows a "Coming soon" card. To announce a speaker, fill it in:
//   { name: 'Ada Lovelace', role: 'Engineer, Company', photo, bio: '...' }
// where `photo` and `bio` are optional (import the photo from this folder).
const SPEAKERS = [
  {
    name: 'Dr. Richard Hipp',
    role: 'Creator of SQLite',
    photo: richardHipp,
    bio: 'Dr. Richard Hipp is a Duke alumni and the creator of SQLite, one of the most widely deployed database engines in the world. Since founding SQLite in 2000, his work has become integral to billions of devices and applications worldwide. He is also the founder of Hwaci and the creator of several open-source software projects, including Fossil.',
  },
  {},
]

function initials(name) {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
}

function Speakers() {
  const titleRef = useRef(null)
  useTruckZoom(titleRef)

  return (
    <Section id="speakers" bg={bg}>
      <h2 className="speakers-title" ref={titleRef}>Speakers</h2>
      <ul className="speakers-list">
        {SPEAKERS.map((speaker, i) =>
          speaker.name ? (
            <li className="speakers-card" key={i}>
              {speaker.photo ? (
                <img className="speakers-photo" src={speaker.photo} alt="" />
              ) : (
                <div className="speakers-photo" aria-hidden="true">
                  {initials(speaker.name)}
                </div>
              )}
              <p className="speakers-name">{speaker.name}</p>
              <p className="speakers-role">{speaker.role}</p>
              {speaker.bio && <p className="speakers-bio">{speaker.bio}</p>}
            </li>
          ) : (
            <li className="speakers-card speakers-tba" key={i}>
              <div className="speakers-photo" aria-hidden="true">?</div>
              <p className="speakers-name">Coming soon</p>
              <p className="speakers-role">To be announced</p>
            </li>
          ),
        )}
      </ul>
    </Section>
  )
}

export default Speakers
