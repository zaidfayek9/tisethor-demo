import { useEffect, useRef, useState } from 'react'
import bodyImg from '../assets/tisethor/motion/lipcrayon-body.png'
import capImg from '../assets/tisethor/motion/lipcrayon-cap.png'

/*
 * Lip Crayon concept motion. Plays once, on first view, as an overlay
 * inside the gallery stage. The overlay slowly fades in over the front
 * photo, the cap lifts off the body and settles beside it, the colour tip
 * rises, then the overlay fades back out to the same front photo. With
 * prefers-reduced-motion nothing renders and the gallery is untouched.
 * AI-generated concept visuals.
 */
export default function LipCrayonMotion() {
  const ref = useRef<HTMLDivElement>(null)
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (reduced) return
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add('play')
          io.disconnect()
        }
      },
      { threshold: 0.45 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduced])

  if (reduced) return null

  return (
    <div ref={ref} className="lc-overlay" aria-hidden="true">
      <div className="lc-frame">
        <img className="lc-layer lc-tip" src={bodyImg} alt="" decoding="async" />
        <img className="lc-layer lc-base" src={bodyImg} alt="" decoding="async" />
        <img className="lc-layer lc-cap" src={capImg} alt="" decoding="async" />
      </div>
    </div>
  )
}
