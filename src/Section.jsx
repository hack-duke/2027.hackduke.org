import { LAYOUT } from './layout.js'
import './Section.css'

// Every section is three layers:
//   bg       painted art, behind everything (optional until the art is exported)
//   children live HTML (text, buttons, cards)
//   fg       optional transparent art that sits in front of the HTML
function Section({ id, bg, fg, children }) {
  const { y, h } = LAYOUT[id]
  return (
    <section id={id} className="section" style={{ '--y': y, '--h': h }}>
      {bg && <img className="section-art section-bg" src={bg} alt="" />}
      <div className="section-ui">{children}</div>
      {fg && <img className="section-art section-fg" src={fg} alt="" />}
    </section>
  )
}

export default Section
