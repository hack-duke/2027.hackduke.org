import { useEffect, useState } from 'react'

// Applications close at 11:59 PM Eastern on January 4th, 2027.
const DEADLINE = new Date('2027-01-04T23:59:59-05:00').getTime()

const UNITS = [
  ['days', 86400000],
  ['hours', 3600000],
  ['minutes', 60000],
  ['seconds', 1000],
]

function split(ms) {
  return UNITS.map(([label, size]) => {
    const value = Math.floor(ms / size)
    ms -= value * size
    return [label, value]
  })
}

function Countdown() {
  const [now, setNow] = useState(() => Date.now())
  const left = DEADLINE - now
  const closed = left <= 0

  useEffect(() => {
    if (closed) return
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [closed])

  if (closed) {
    return <p className="hero-countdown-closed">Applications are closed</p>
  }

  return (
    <div className="hero-countdown" role="timer" aria-label="Time until applications close">
      <p className="hero-countdown-label">Applications close in</p>
      <ol className="hero-countdown-units">
        {split(left).map(([label, value]) => (
          <li key={label}>
            <span className="hero-countdown-value">
              {String(value).padStart(2, '0')}
            </span>
            <span className="hero-countdown-unit">{label}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default Countdown
