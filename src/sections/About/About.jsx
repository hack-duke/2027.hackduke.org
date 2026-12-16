import Section from '../../Section.jsx'
import './About.css'
import bg from './bg.webp'


function About() {
  return (
    <Section id="about" bg={bg}>
      <h2 className="about-title">About</h2>
      <div className="about-card">
        <p className="about-body">
          HackDuke is Duke University's student-run hackathon. One weekend to
          build something new, meet people from every corner of campus, and
          learn by doing.
        </p>
      </div>
    </Section>
  )
}


export default About
