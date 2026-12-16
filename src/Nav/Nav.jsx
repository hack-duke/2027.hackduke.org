import './Nav.css'

const LINKS = ['about', 'tracks', 'schedule', 'speakers', 'sponsors', 'faq']

// Starter only: owner restyles to match Figma and adds the active pill + mobile menu.
function Nav() {
  return (
    <nav className="home-nav" aria-label="Sections">
      {LINKS.map((id) => (
        <a key={id} href={`#${id}`}>
          {id}
        </a>
      ))}
    </nav>
  )
}

export default Nav
