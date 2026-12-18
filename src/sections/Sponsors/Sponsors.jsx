import Section from '../../Section.jsx'
import HangingSign from './HangingSign.jsx'
import './Sponsors.css'
import bg from './bg-sponsors.png'

// One hanging sign per truck door panel, left to right. Each sign is a list of
// boards, top to bottom; each board lists its sponsors (usually one).
// Add real sponsors as { name, logo, href }; entries without a logo show the name.
const SIGNS = [
  [[{ name: 'Your logo here' }], [{ name: 'Your logo here' }], [{ name: 'Your logo here' }]],
  [[{ name: 'Your logo here' }], [{ name: 'Your logo here' }], [{ name: 'Your logo here' }]],
  [[{ name: 'Your logo here' }], [{ name: 'Your logo here' }], [{ name: 'Your logo here' }]],
]

function Sponsors() {
  return (
    <Section id="sponsors" bg={bg}>
      <HangingSign signs={SIGNS} />
    </Section>
  )
}

export default Sponsors
