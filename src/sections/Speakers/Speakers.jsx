import Section from '../../Section.jsx'
import './Speakers.css'
import bg from './bg.webp'

// DRAFT: the Figma design for Speakers is still pending. Swap in real speakers
// here; `photo` is optional (import the image from this folder and pass it in).
const SPEAKERS = [
  { name: 'Speaker Name', role: 'Title, Company' },
  { name: 'Speaker Name', role: 'Title, Company' },
  { name: 'Speaker Name', role: 'Title, Company' },
  { name: 'Speaker Name', role: 'Title, Company' },
]

function initials(name) {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
}

function Speakers() {
  return (
    <Section id="speakers" bg={bg}>
      <h2 className="speakers-title">Speakers</h2>
      <ul className="speakers-list">
        {SPEAKERS.map((speaker, i) => (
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
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Speakers
