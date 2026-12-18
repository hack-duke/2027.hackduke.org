import { useEffect, useRef, useState } from 'react'
import logo from './logo.svg'
import './Nav.css'

const LINKS = ['About', 'Tracks', 'Schedule', 'Speakers', 'Sponsors', 'FAQs']

function Nav() {
  const [active, setActive] = useState('about')
  const [open, setOpen] = useState(false)
  const [scrolledAway, setScrolledAway] = useState(false)
  const toggle = useRef(null)
  const nav = useRef(null)

  useEffect(() => {
    const sections = LINKS.map(label => document.getElementById(label.toLowerCase()))
    function updateActive() {
      const marker = nav.current.getBoundingClientRect().bottom
      const current = sections.findLast(section => section.getBoundingClientRect().top <= marker)
      // The last section may be too short to reach the sticky bar.
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      setActive(atEnd ? 'faqs' : current?.id ?? 'about')
    }
    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  // Hide the nav while scrolling down, show it again on any scroll up.
  // Small movements are ignored so it doesn't flicker, and it always shows near the top.
  useEffect(() => {
    let lastY = window.scrollY
    function onScroll() {
      const y = window.scrollY
      if (y < 80) {
        setScrolledAway(false)
      } else if (Math.abs(y - lastY) > 8) {
        setScrolledAway(y > lastY)
      } else {
        return
      }
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    function dismiss(event) {
      if (!nav.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [open])

  return (
    // Never hide while the phone menu is open. Keyboard focus brings it back too.
    <nav className={scrolledAway && !open ? 'home-nav nav-away' : 'home-nav'}
      aria-label="Sections" ref={nav}
      onFocus={() => setScrolledAway(false)}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          setOpen(false)
          toggle.current.focus()
        }
      }}
    >
      <a className="nav-logo" href="#hero" aria-label="HackDuke, back to top" onClick={() => setOpen(false)}>
        <img src={logo} alt="" />
      </a>
      <button type="button" ref={toggle} aria-label="Section menu"
        aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
        <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d={open ? 'M5 5L19 19M5 19L19 5' : 'M2 5H22M2 12H22M2 19H22'} />
        </svg>
      </button>
      <div id="nav-links" className="nav-links">
        {LINKS.map(label => {
          const id = label.toLowerCase()
          return (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}>
              {label}
            </a>
          )
        })}
      </div>
    </nav>
  )
}

export default Nav
