import Sky from './Sky.jsx'
import { CloudLeft, CloudRight, CloudSmall } from './Clouds.jsx'
import { FarHill, TealHill, GreenHill, DarkHill } from './Hills.jsx'
import Cliff from './Cliff.jsx'
import Road from './Road.jsx'
import {
  SmallTreeLeft,
  SmallTreeRight,
  TreePair,
  BigTreeBack,
  BigTreeFront,
} from './Trees.jsx'
import { LightBush, DarkBush } from './Bushes.jsx'
import Truck from './Truck.jsx'
import './Scenery.css'

// Each piece of art is its own component. Their order here is the stacking
// order, back to front.
function Scenery() {
  return (
    <div className="faq-scenery" aria-hidden="true">
      <Sky />
      <div className="faq-artboard">
        <CloudRight />
        <CloudLeft />
        <CloudSmall />
        <FarHill />
        <TealHill />
        <Cliff />
        <GreenHill />
        <DarkHill />
        <Road />
        <SmallTreeRight />
        <SmallTreeLeft />
        <TreePair />
        <BigTreeBack />
        <BigTreeFront />
        <LightBush />
        <DarkBush />
        <Truck />
      </div>
    </div>
  )
}

export default Scenery
