import { useRef, useState } from 'react'
import type { Product } from '../data/products'
import LipCrayonMotion from './LipCrayonMotion'

export default function Gallery({ product }: { product: Product }) {
  const [i, setI] = useState(0)
  const n = product.images.length
  const startX = useRef<number | null>(null)
  const go = (d: number) => setI((x) => (x + d + n) % n)
  return (
    <div className="gallery">
      <div
        className="gallery-stage"
        role="group"
        aria-roledescription="carousel"
        aria-label={`${product.name} images`}
        onTouchStart={(e) => { startX.current = e.touches[0].clientX }}
        onTouchEnd={(e) => {
          if (startX.current === null) return
          const dx = e.changedTouches[0].clientX - startX.current
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
          startX.current = null
        }}
      >
        <div className="gallery-img">
          <img className="gallery-photo" src={product.images[i].src} alt={product.images[i].alt} decoding="async" />
        </div>
        {product.slug === 'lip-crayon' && <LipCrayonMotion />}
        {n > 1 && (
          <>
            <button type="button" className="g-btn g-prev" onClick={() => go(-1)} aria-label="Previous image">←</button>
            <button type="button" className="g-btn g-next" onClick={() => go(1)} aria-label="Next image">→</button>
            <p className="g-count" aria-live="polite">{i + 1} / {n} · {product.images[i].label}</p>
          </>
        )}
      </div>
      {n > 1 && <div className="thumbs">
        {product.images.map((im, k) => (
          <button key={k} type="button" className="thumb" aria-label={`Show image ${k + 1}: ${im.label}`} aria-pressed={k === i} onClick={() => setI(k)}>
            <img src={im.src} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>}
      <p className="placeholder-note">Concept imagery. Product designs are illustrative and not manufactured products.</p>
    </div>
  )
}
