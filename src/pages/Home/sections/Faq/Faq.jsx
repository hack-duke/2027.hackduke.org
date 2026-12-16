import Section from '../../Section.jsx'
import bg from './bg.svg' // stand-in: replace with the Figma export (bg.webp)
import './Faq.css'

function Faq() {
  return (
    <Section id="faq" bg={bg}>
      <h2 className="section-title faq-title">FAQ</h2>
    </Section>
  )
}

export default Faq
