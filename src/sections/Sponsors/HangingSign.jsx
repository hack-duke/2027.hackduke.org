import { useLayoutEffect, useRef, useSyncExternalStore } from 'react'
import Matter from 'matter-js'
import { createSigns, chainDx, chainPoints, grab, moveGrab, release, nudge } from './signPhysics.js'
import './HangingSign.css'

// Size of the Figma frame. The signs are laid out in these units and scaled.
const ART_W = 1915
const ART_H = 1085
const ANCHOR_Y = 64 // bottom of the ceiling rail in the truck art

// Where the signs hang and how big the boards are, in Figma px. Every board is
// the same size; chainLengths are the chains above the 1st, 2nd, 3rd... board
// (boards past the end reuse the last length).
// Desktop: centred in the three door panels.
// Phones only show the middle 900px of the art, so the signs move in and shrink.
const LAYOUTS = {
  wide: {
    centers: [456, 957, 1456],
    board: { width: 360, height: 130 },
    chainLengths: [60, 40],
  },
  narrow: {
    centers: [657, 957, 1257],
    board: { width: 235, height: 104 },
    chainLengths: [60, 34],
  },
}

const PHONE = '(max-width: 700px)'
const subscribe = (cb) => {
  const mq = window.matchMedia(PHONE)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const useLayoutKey = () =>
  useSyncExternalStore(subscribe, () => (window.matchMedia(PHONE).matches ? 'narrow' : 'wide'), () => 'wide')

// Flatten signs + layout into what the physics needs, plus per-board info for drawing.
function buildScene(signs, layout) {
  const stacks = signs.map((boards, s) => ({
    centerX: layout.centers[s],
    tiers: boards.map((_, i) => ({
      ...layout.board,
      chainLength: layout.chainLengths[Math.min(i, layout.chainLengths.length - 1)],
    })),
  }))
  const boards = []
  const mounts = []
  stacks.forEach((stack, s) => {
    const { tiers, centerX } = stack
    const topDx = chainDx(tiers[0], null)
    mounts.push(centerX - topDx, centerX + topDx)
    tiers.forEach((t, i) => {
      const above = tiers[i - 1]
      const below = tiers[i + 1]
      const eyelets = []
      const up = chainDx(t, above)
      eyelets.push({ x: t.width / 2 - up, y: 0 }, { x: t.width / 2 + up, y: 0 })
      if (below) {
        const down = chainDx(below, t)
        eyelets.push({ x: t.width / 2 - down, y: t.height }, { x: t.width / 2 + down, y: t.height })
      }
      boards.push({ key: `${s}-${i}`, ...t, eyelets, sponsors: signs[s][i] })
    })
  })
  return { stacks, boards, mounts }
}

const STEP = 1000 / 60

function Sponsor({ name, logo, href }) {
  // The logo is used as a stencil, so only its transparency matters, not its colors.
  const inner = logo ? (
    <span className="sign-logo" role="img" aria-label={name} style={{ maskImage: `url("${logo}")` }} />
  ) : (
    <span className="sign-name">{name}</span>
  )
  return href ? (
    <a className="sign-sponsor" href={href} target="_blank" rel="noreferrer" draggable={false}>
      {inner}
    </a>
  ) : (
    <div className="sign-sponsor">{inner}</div>
  )
}

// signs: one per truck door panel, left to right. Each sign is a list of boards,
// top to bottom; each board is a list of sponsors { name, logo, href } (usually
// one). Sponsors without a logo show their name. Keep the array's identity
// stable (define it outside the parent component) or the physics restarts.
export default function HangingSign({ signs }) {
  const layoutKey = useLayoutKey()
  const scene = buildScene(signs, LAYOUTS[layoutKey])

  const outerRef = useRef(null)
  const stageRef = useRef(null)
  const boardRefs = useRef([])
  const chainRefs = useRef([])

  useLayoutEffect(() => {
    const outer = outerRef.current
    const stage = stageRef.current
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const { stacks, boards: boardInfo } = buildScene(signs, LAYOUTS[layoutKey])
    const { engine, boards, chains } = createSigns({ stacks, anchorY: ANCHOR_Y })

    // Scale the 1915-wide stage to the section's width.
    let scale = 1
    const resize = () => {
      scale = outer.clientWidth / ART_W
      stage.style.transform = `scale(${scale})`
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(outer)

    const draw = () => {
      boards.forEach((b, i) => {
        const { width, height } = boardInfo[i]
        boardRefs.current[i].style.transform =
          `translate(${b.position.x - width / 2}px, ${b.position.y - height / 2}px) rotate(${b.angle}rad)`
      })
      chains.forEach((c, i) => {
        const pts = chainPoints(c).map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
        for (const line of chainRefs.current[i].children) line.setAttribute('points', pts)
      })
    }

    // Fixed-step loop, paused while the section is off screen.
    let raf = 0
    let last = 0
    let acc = 0
    let running = false
    const frame = (now) => {
      acc += Math.min(now - last, 100)
      last = now
      while (acc >= STEP) {
        Matter.Engine.update(engine, STEP)
        acc -= STEP
      }
      draw()
      raf = requestAnimationFrame(frame)
    }
    const start = () => {
      if (running) return
      running = true
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    let greeted = false
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return stop()
      start()
      // A little sway the first time it scrolls into view: nudge the bottom
      // board of each sign, alternating direction.
      if (!greeted && !reduceMotion) {
        greeted = true
        let end = 0
        stacks.forEach((st, s) => {
          end += st.tiers.length
          nudge(boards[end - 1], s % 2 ? -0.7 : 0.8)
        })
      }
    })
    io.observe(outer)
    draw()

    // Pointer: drag a board, or brush past it to set it swinging.
    const toWorld = (e) => {
      const r = outer.getBoundingClientRect()
      return { x: (e.clientX - r.left) / scale, y: (e.clientY - r.top) / scale }
    }
    const cleanups = boards.map((body, i) => {
      const el = boardRefs.current[i]
      let drag = null

      const down = (e) => {
        if (e.button !== 0) return
        const at = toWorld(e)
        drag = { c: grab(engine, body, at), origin: at, moved: false, startX: e.clientX, startY: e.clientY }
        el.setPointerCapture(e.pointerId)
        el.classList.add('is-dragging')
      }
      const move = (e) => {
        if (drag) {
          if (Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > 4) drag.moved = true
          moveGrab(drag.c, drag.origin, toWorld(e))
        } else if (!reduceMotion && e.pointerType === 'mouse') {
          const f = (e.movementX / scale) * body.mass * 0.00002
          Matter.Body.applyForce(body, toWorld(e), { x: Math.max(-0.02, Math.min(0.02, f)), y: 0 })
        }
      }
      const up = (e) => {
        if (!drag) return
        release(engine, drag.c)
        el.classList.remove('is-dragging')
        if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId)
        // A drag shouldn't also follow a sponsor link.
        if (drag.moved) el.addEventListener('click', (ev) => ev.preventDefault(), { capture: true, once: true })
        drag = null
      }

      el.addEventListener('pointerdown', down)
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerup', up)
      el.addEventListener('pointercancel', up)
      return () => {
        el.removeEventListener('pointerdown', down)
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerup', up)
        el.removeEventListener('pointercancel', up)
      }
    })

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      cleanups.forEach((fn) => fn())
      Matter.Engine.clear(engine)
    }
  }, [signs, layoutKey])

  return (
    <div className="sign-scene" ref={outerRef}>
      <div className="sign-stage" ref={stageRef} style={{ width: ART_W, height: ART_H }}>
        <svg className="sign-chains" width={ART_W} height={ART_H} aria-hidden="true">
          {scene.boards.flatMap((b, i) =>
            [0, 1].map((side) => (
              <g key={`${layoutKey}-${b.key}-${side}`} ref={(el) => (chainRefs.current[i * 2 + side] = el)}>
                <polyline className="sign-chain-link" />
                <polyline className="sign-chain-shine" />
              </g>
            )),
          )}
        </svg>

        {/* Plates the top chains hook onto. */}
        {scene.mounts.map((x, i) => (
          <span key={`${layoutKey}-${i}`} className="sign-mount" style={{ left: x, top: ANCHOR_Y }} aria-hidden="true" />
        ))}

        {scene.boards.map((b, i) => (
          <div
            key={`${layoutKey}-${b.key}`}
            ref={(el) => (boardRefs.current[i] = el)}
            className="sign-board"
            style={{
              width: b.width,
              height: b.height,
              fontSize: b.height * 0.15,
            }}
          >
            {b.eyelets.map((p, k) => (
              <span key={k} className="sign-eyelet" style={{ left: p.x, top: p.y }} aria-hidden="true" />
            ))}
            {b.sponsors.map((s, k) => (
              <Sponsor key={k} {...s} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
