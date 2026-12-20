import Section from '../../Section.jsx'
import HangingSign from './HangingSign.jsx'
import './Sponsors.css'
import bg from './bg-sponsors.png'
import citadel from './logos/citadel.png'
import colab from './logos/duke-colab.svg'
import figma from './logos/figma.svg'
import iid from './logos/rhodes-iid.png'
import mongodb from './logos/mongodb.svg'
import pcbway from './logos/pcbway.svg'
import photon from './logos/photon.svg'

// One hanging sign per truck door panel, left to right. Each sign is a list of
// boards, top to bottom; each board lists its sponsors (usually one).
// Add real sponsors as { name, logo, href }; entries without a logo show the name.
// Logos need a transparent background: they are drawn as a brown silhouette.
const SIGNS = [
  [[{ name: 'Citadel', logo: citadel }], [{ name: 'MongoDB', logo: mongodb }]],
  [[{ name: 'Figma', logo: figma }], [{ name: 'Photon', logo: photon }], [{ name: 'PCBWay', logo: pcbway }]],
  [[{ name: 'Rhodes iiD', logo: iid }], [{ name: 'Duke Innovation Co-Lab', logo: colab }]],
]

function Sponsors() {
  return (
    <Section id="sponsors" bg={bg}>
      <HangingSign signs={SIGNS} />
    </Section>
  )
}

export default Sponsors
