import Nav from './Nav/Nav.jsx'
import Hero from './sections/Hero/Hero.jsx'
import About from './sections/About/About.jsx'
import Tracks from './sections/Tracks/Tracks.jsx'
import Schedule from './sections/Schedule/Schedule.jsx'
import Speakers from './sections/Speakers/Speakers.jsx'
import Sponsors from './sections/Sponsors/Sponsors.jsx'
import Faq from './sections/Faq/Faq.jsx'
import SmoothScroll from '../../components/SmoothScroll.jsx'
import './Home.css'

// All sections are already wired up, so section owners never need to edit this file.
function Home() {
  return (
    <SmoothScroll>
      <div className="home">
        <Nav />
        <main>
          <Hero />
          <About />
          <Tracks />
          <Schedule />
          <Speakers />
          <Sponsors />
          <Faq />
        </main>
      </div>
    </SmoothScroll>
  )
}

export default Home
