import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './truckZoom.css'

gsap.registerPlugin(ScrollTrigger)

// The scroll from Speakers into Sponsors "drives into" the truck: Speakers
// holds still for a moment, then the camera pushes into the white front of
// the truck until it fills the screen and fades out onto the inside of the
// truck (the Sponsors section), which is the same cream color.
//
// How: once the bottom of the Speakers art reaches the bottom of the screen,
// its art and cards are moved back down as fast as the page scrolls, so
// they look pinned, and raised above Sponsors. On wide screens
// truckZoom.css makes the section taller to give this more scrolling. Only
// elements inside the section are moved, never .section itself (see
// Section.css).

// The flat white panel on the truck's front, in Figma px of the Speakers art.
const TRUCK = { x: 930, y: 690 }
const ART = { w: 1915, h: 1282 }

// How far to zoom. Phones show a taller slice of the art, so they need more.
const ZOOM = { wide: 10, narrow: 16 }

// When each part happens, as a share of the transition's scroll distance.
// Wide screens have extra room (truckZoom.css), so they start with a short hold.
const STEPS = {
  roomy: { cards: [0.02, 0.33], zoom: [0.2, 0.65], fade: [0.85, 0.15] },
  tight: { cards: [0, 0.4], zoom: [0, 0.85], fade: [0.85, 0.15] },
}

export default function useTruckZoom(anchorRef) {
  useLayoutEffect(() => {
    const section = anchorRef.current?.closest('section')
    const bg = section?.querySelector('.section-bg')
    const ui = section?.querySelector('.section-ui')
    // Faded one by one, not as the whole .section-ui: a see-through parent
    // stops the cards' frosted-glass blur from seeing the art behind it, and
    // the blur flickers.
    const fading = section?.querySelectorAll('.speakers-title, .speakers-card')
    if (!bg || !ui || !fading?.length) return
    const sponsors = document.getElementById('sponsors')
    const sponsorsBg = sponsors?.querySelector('.section-bg')
    const sponsorsUi = sponsors?.querySelector('.section-ui')

    // offset* sizes ignore transforms, so these are right mid-animation too.
    const artHeight = () => bg.offsetHeight - 1
    const pageTop = () => section.getBoundingClientRect().top + window.scrollY
    // Start once the whole art is on screen, end when Sponsors reaches the top.
    const start = () => pageTop() + Math.max(0, artHeight() - window.innerHeight)
    const end = () => pageTop() + section.offsetHeight

    // Rebuilt whenever the screen crosses the phone breakpoint, and skipped
    // entirely for people who ask for reduced motion.
    const mm = gsap.matchMedia()
    mm.add(
      {
        wide: '(width > 700px) and (prefers-reduced-motion: no-preference)',
        narrow: '(max-width: 700px) and (prefers-reduced-motion: no-preference)',
      },
      ({ conditions }) => {
        const steps = conditions.wide ? STEPS.roomy : STEPS.tight

        gsap.set(bg, {
          transformOrigin: `${(TRUCK.x / ART.w) * 100}% ${(TRUCK.y / ART.h) * 100}%`,
          willChange: 'transform, opacity',
        })

        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: section,
              start,
              end,
              scrub: true,
              invalidateOnRefresh: true,
              // Above Sponsors (and below the nav) only while it runs. The
              // cards stay above the art until they fade.
              onToggle: (self) => {
                gsap.set(bg, { zIndex: self.isActive ? 3 : '' })
                gsap.set(ui, { zIndex: self.isActive ? 4 : '' })
              },
            },
          })
          // Hold the art and cards in place while the page scrolls.
          .to([bg, ui], { y: () => end() - start(), duration: 1 }, 0)
          // Push in, slow at first and fast at the end, like accelerating.
          .to(
            bg,
            {
              scale: conditions.wide ? ZOOM.wide : ZOOM.narrow,
              ease: 'power2.in',
              duration: steps.zoom[1],
            },
            steps.zoom[0],
          )
          // Then the white fades onto the truck's inside.
          .to(bg, { autoAlpha: 0, duration: steps.fade[1] }, steps.fade[0])

        // The title and cards fade out as the zoom begins. This has its own
        // trigger so it can lag the scroll slightly (scrub: 0.6) and still
        // ease out after a fast flick of the wheel; the hold above has to
        // follow the scroll exactly, so it can't.
        gsap
          .timeline({
            scrollTrigger: { trigger: section, start, end, scrub: 0.6, invalidateOnRefresh: true },
          })
          .to(fading, { autoAlpha: 0, ease: 'power1.in', duration: steps.cards[1] }, steps.cards[0])
          // Pad the timeline to the full range so the fade's timing matches.
          .set({}, {}, 1)

        // Wide screens: once the zoom ends, Sponsors holds still for a short
        // stretch of scrolling (the extra height truckZoom.css gives it), so
        // the page doesn't rush straight on past it. Phones skip this, since
        // the Sponsors art is shorter than the screen there.
        if (conditions.wide && sponsorsBg && sponsorsUi) {
          // Sponsors' height, minus the blue added on top and the art itself.
          const pause = () =>
            sponsors.offsetHeight - sponsorsBg.offsetTop - (sponsorsBg.offsetHeight - 1)
          gsap.to([sponsorsBg, sponsorsUi], {
            y: pause,
            ease: 'none',
            scrollTrigger: {
              trigger: sponsors,
              start: 'top top',
              end: () => `+=${pause()}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
        }
      },
    )

    return () => mm.revert()
  }, [anchorRef])
}
