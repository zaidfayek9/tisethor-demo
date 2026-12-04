import { useEffect, useRef, useState } from 'react'
import closedImg from '../assets/tisethor/packaging/keepsake-box-closed.jpg'
import openImg from '../assets/tisethor/packaging/keepsake-box-open.jpg'

/*
 * Keepsake box reveal. On first view the closed presentation box slowly
 * dissolves into the open box with the three concept products inside.
 * Runs once while on screen. With prefers-reduced-motion the open box is
 * shown as a static image. AI-generated concept visuals.
 */
export default function KeepsakeBoxMotion() {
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

  if (reduced) {
    return (
      <img
        src={openImg}
        alt="Concept image of the open keepsake presentation box with the three cosmetic objects inside."
        loading="lazy"
        decoding="async"
      />
    )
  }

  return (
    <div
      ref={ref}
      className="kb-motion"
      role="img"
      aria-label="Slow concept reveal: the closed keepsake presentation box opens to show the three cosmetic objects inside."
    >
      <img className="kb-open" src={openImg} alt="" loading="lazy" decoding="async" aria-hidden="true" />
      <img className="kb-closed" src={closedImg} alt="" loading="lazy" decoding="async" aria-hidden="true" />
    </div>
  )
}
