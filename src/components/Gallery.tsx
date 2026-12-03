import { useRef, useState } from 'react'
import type { Product } from '../data/products'
import ProductArt from './ProductArt'

export default function Gallery({ product }: { product: Product }) {
  const [i, setI] = useState(0)
  const n = product.images.length
  const startX = useRef<number | null>(null)
  const go = (d: number) => setI((x) => (x + d + n) % n)
  const labels = ['Full view', 'Detail view', 'Size comparison']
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
        <div role="img" aria-label={product.images[i].alt} className="gallery-img">
          <ProductArt slug={product.slug} view={product.images[i].stage} />
        </div>
        {n > 1 && (
          <>
            <button type="button" className="g-btn g-prev" onClick={() => go(-1)} aria-label="Previous image">←</button>
            <button type="button" className="g-btn g-next" onClick={() => go(1)} aria-label="Next image">→</button>
            <p className="g-count" aria-live="polite">{i + 1} / {n} · {labels[i]}</p>
          </>
        )}
      </div>
      {n > 1 && <div className="thumbs">
        {product.images.map((im, k) => (
          <button key={k} type="button" className="thumb" aria-label={`Show image ${k + 1}: ${labels[k]}`} aria-pressed={k === i} onClick={() => setI(k)}>
            <ProductArt slug={product.slug} view={im.stage} />
          </button>
        ))}
      </div>}
      <p className="placeholder-note">Placeholder imagery. Final product visuals are not approved.</p>
    </div>
  )
}
