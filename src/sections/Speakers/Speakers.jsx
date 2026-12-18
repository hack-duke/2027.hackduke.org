import Section from '../../Section.jsx'
import './Speakers.css'
import bg from './bg.webp'

// Speakers haven't been announced yet, so each entry is empty and shows a
// "Coming soon" card. To announce one, fill it in:
//   { name: 'Ada Lovelace', role: 'Engineer, Company', photo }
// where `photo` is optional (import the image from this folder).
const SPEAKERS = [{}, {}]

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
