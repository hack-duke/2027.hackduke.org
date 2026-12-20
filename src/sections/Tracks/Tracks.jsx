import Section from '../../Section.jsx'
import bg from './bg.webp'
import fg from './fg.webp'
import health from './rock-health.svg'
import finance from './rock-finance.svg'
import education from './rock-education.svg'
import sustainability from './rock-sustainability.svg'
import hardware from './rock-hardware.svg'
import interactiveMedia from './rock-interactive-media.svg'
import './Tracks.css'

// One rock per track, in reading order (top to bottom). All numbers are Figma px.
//   x, y    top-left of the rock's SVG, measured from the top-left of the section
//   w, h    size of the SVG (the rock is already rotated inside it)
//   cx, by  where the name label hangs: the rock's horizontal center and visible
//           bottom, inside the SVG (Interactive Media's is pulled left so its
//           long label stays off the right edge of the screen)
//   mx, my  top-left on phones, inside the 900px-wide middle of the art
const TRACKS = [
  { name: 'Health', icon: health, x: 313.7, y: 94, w: 324, h: 327, cx: 154.5, by: 316.1, mx: 70, my: 260 },
  { name: 'Finance', icon: finance, x: 1366.8, y: 293.1, w: 281, h: 285, cx: 136.6, by: 277.5, mx: 560, my: 300 },
  { name: 'Education', icon: education, x: 564.6, y: 443.7, w: 290, h: 293, cx: 146.5, by: 289.6, mx: 90, my: 620 },
  { name: 'Sustainability', icon: sustainability, x: 1305.8, y: 579.6, w: 329, h: 331, cx: 172.7, by: 319.2, mx: 520, my: 660 },
  { name: 'Hardware', icon: hardware, x: 294.6, y: 755.7, w: 290, h: 293, cx: 146.5, by: 289.6, mx: 70, my: 980 },
  { name: 'Interactive Media', icon: interactiveMedia, x: 1630, y: 838.8, w: 278, h: 282, cx: 105, by: 280.2, mx: 560, my: 1020 },
]

function Tracks() {
  return (
    // fg is drawn here instead of passed to <Section>: Section's fg layer sits
    // above everything in children, which would hide the track names under the
    // leaves. This way the leaves cover the rocks but not the names.
    <Section id="tracks" bg={bg}>
      <h2 className="tracks-title">Tracks</h2>
      <ul className="tracks-list">
        {TRACKS.map(({ name, icon, x, y, w, h, cx, by, mx, my }) => (
          <li
            key={name}
            className="tracks-rock"
            // Focusable so keyboard users can reveal the name too.
            tabIndex={0}
            style={{
              '--x': x,
              '--y': y,
              '--w': w,
              '--h': h,
              '--cx': cx,
              '--by': by,
              '--mx': mx,
              '--my': my,
            }}
          >
            <img className="tracks-rock-art" src={icon} alt="" />
            <span className="tracks-rock-name">{name}</span>
          </li>
        ))}
      </ul>
      <img className="tracks-fg" src={fg} alt="" />
    </Section>
  )
}

export default Tracks
