import smallTreeLeft from './art/tree-small-left.svg'
import smallTreeRight from './art/tree-small-right.svg'
import treePair from './art/tree-pair.svg'
import bigTreeBack from './art/tree-big-back.svg'
import bigTreeFront from './art/tree-big-front.svg'

export function SmallTreeLeft() {
  return <img className="faq-layer faq-tree-small-left" src={smallTreeLeft} alt="" />
}

export function SmallTreeRight() {
  return <img className="faq-layer faq-tree-small-right" src={smallTreeRight} alt="" />
}

export function TreePair() {
  return <img className="faq-layer faq-tree-pair" src={treePair} alt="" />
}

export function BigTreeBack() {
  return <img className="faq-layer faq-tree-big-back" src={bigTreeBack} alt="" />
}

export function BigTreeFront() {
  return <img className="faq-layer faq-tree-big-front" src={bigTreeFront} alt="" />
}
