import lightBush from './art/bush-light.svg'
import darkBush from './art/bush-dark.svg'

export function LightBush() {
  return <img className="faq-layer faq-bush-light" src={lightBush} alt="" />
}

export function DarkBush() {
  return <img className="faq-layer faq-bush-dark" src={darkBush} alt="" />
}
