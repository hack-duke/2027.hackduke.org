import cloudLeft from './art/cloud-left.svg'
import cloudRight from './art/cloud-right.svg'
import cloudSmall from './art/cloud-small.svg'

// Whole clouds, not cropped to the artboard, so they can be moved or animated.
export function CloudLeft() {
  return <img className="faq-layer faq-cloud-left" src={cloudLeft} alt="" />
}

export function CloudRight() {
  return <img className="faq-layer faq-cloud-right" src={cloudRight} alt="" />
}

export function CloudSmall() {
  return <img className="faq-layer faq-cloud-small" src={cloudSmall} alt="" />
}
