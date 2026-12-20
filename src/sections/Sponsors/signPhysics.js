import Matter from 'matter-js'

const { Engine, Bodies, Body, Composite, Constraint } = Matter

// Everything here is in Figma px (the section is 1915 x 1085), so numbers can be
// copied straight from the design. The component scales the whole scene to fit.

const LINK_RADIUS = 3
const LINKS_PER_CHAIN = 4
const NO_COLLIDE = { group: -1, category: 0x0002, mask: 0 }

// One chain: a row of small point masses joined by short rods, so it can go
// slack when a board is pushed up, unlike a single rigid constraint.
function makeChain(world, a, b, length) {
  const n = LINKS_PER_CHAIN
  const seg = length / (n + 1)
  const start = a.world
  const end = b.world
  const links = []
  for (let i = 1; i <= n; i++) {
    const t = i / (n + 1)
    const link = Bodies.circle(
      start.x + (end.x - start.x) * t,
      start.y + (end.y - start.y) * t,
      LINK_RADIUS,
      { collisionFilter: NO_COLLIDE, frictionAir: 0.03, density: 0.08 },
    )
    links.push(link)
  }

  const rod = (opts) =>
    Constraint.create({ length: seg, stiffness: 1, damping: 0.02, ...opts })

  const rods = [rod({ bodyA: a.body, pointA: a.point, bodyB: links[0] })]
  for (let i = 0; i < n - 1; i++) rods.push(rod({ bodyA: links[i], bodyB: links[i + 1] }))
  rods.push(rod({ bodyA: links[n - 1], bodyB: b.body, pointB: b.point }))

  Composite.add(world, [...links, ...rods])
  return { links, rods }
}

// A world-space attachment: either a fixed point (body null) or a point on a
// board given relative to its centre.
function attach(body, point) {
  if (!body) return { body: null, point, world: point }
  return { body, point, world: { x: body.position.x + point.x, y: body.position.y + point.y } }
}

// Half the distance between a board's two top chains. They attach a little in
// from the edges of the narrower of it and the board above, so the chains
// hang straight down at rest. The component uses this too, to draw eyelets.
export function chainDx(tier, above) {
  return Math.min(tier.width, above ? above.width : tier.width) / 2 - tier.width * 0.12
}

/**
 * stacks: [{ centerX, tiers: [{ width, height, chainLength }] }]
 *   centerX      horizontal centre of that hanging stack
 *   chainLength  length of the chains above each board
 * anchorY: where the top chains hook onto the ceiling rail
 *
 * Returns boards and chains flattened in stack order, top to bottom.
 */
export function createSigns({ stacks, anchorY }) {
  const engine = Engine.create({
    gravity: { x: 0, y: 1, scale: 0.001 },
    positionIterations: 10,
    velocityIterations: 8,
    constraintIterations: 30,
  })
  const boards = []
  const chains = []
  for (const stack of stacks) addStack(engine.world, stack, anchorY, boards, chains)
  return { engine, boards, chains }
}

function addStack(world, { centerX, tiers }, anchorY, boards, chains) {
  let y = anchorY
  let prev = null

  tiers.forEach((tier, i) => {
    const { width: w, height: h, chainLength } = tier
    y += chainLength
    const board = Bodies.rectangle(centerX, y + h / 2, w, h, {
      frictionAir: 0.012,
      friction: 0.3,
      restitution: 0.15,
      density: 0.0003,
      // Boards bump each other but never the chains.
      collisionFilter: { group: 0, category: 0x0001, mask: 0x0001 },
      label: `tier-${i}`,
    })
    Composite.add(world, board)

    const dx = chainDx(tier, prev)
    for (const side of [-1, 1]) {
      const top = prev
        ? attach(prev.body, { x: side * dx, y: prev.height / 2 })
        : attach(null, { x: centerX + side * dx, y: anchorY })
      const bottom = attach(board, { x: side * dx, y: -h / 2 })
      chains.push({ ...makeChain(world, top, bottom, chainLength), top, bottom })
    }

    y += h
    prev = { body: board, width: w, height: h }
    boards.push(board)
  })
}

// Endpoints and links of a chain in world space, for drawing.
export function chainPoints(chain) {
  const pts = []
  const first = chain.rods[0]
  const last = chain.rods[chain.rods.length - 1]
  pts.push(Constraint.pointAWorld(first))
  for (const l of chain.links) pts.push(l.position)
  pts.push(Constraint.pointBWorld(last))
  return pts
}

// Spring that pulls a point on a board toward the pointer.
export function grab(engine, body, at) {
  const c = Constraint.create({
    pointA: { x: at.x, y: at.y },
    bodyB: body,
    pointB: { x: at.x - body.position.x, y: at.y - body.position.y },
    length: 0,
    stiffness: 0.01,
    damping: 0.1,
  })
  Composite.add(engine.world, c)
  return c
}

export function release(engine, c) {
  Composite.remove(engine.world, c)
}

export function nudge(body, strength = 1) {
  Body.setAngularVelocity(body, body.angularVelocity + 0.012 * strength)
  Body.setVelocity(body, { x: body.velocity.x + 2.5 * strength, y: body.velocity.y })
}

// Move a grab toward the pointer, but on a leash: past `reach` from where it
// was grabbed the pull stops growing, so a wild drag can't tear the chains.
export function moveGrab(c, origin, target, reach = 140) {
  const dx = target.x - origin.x
  const dy = target.y - origin.y
  const d = Math.hypot(dx, dy)
  const k = d > reach ? reach / d : 1
  c.pointA = { x: origin.x + dx * k, y: origin.y + dy * k }
}
