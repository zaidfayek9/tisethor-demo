import type { Product } from '../data/products'
import eyeliner from '../assets/tisethor/products/eyeliner-front.jpg'
import lipCrayon from '../assets/tisethor/products/lipcrayon-front.jpg'
import mascara from '../assets/tisethor/products/mascara-front.jpg'

const productImages: Record<string, string> = {
  'eyeliner-pencil': eyeliner,
  'lip-crayon': lipCrayon,
  'lash-mascara': mascara,
}

/* AI-generated concept product photography; not manufactured product renders. */
export default function ProductArt({
  slug,
}: {
  slug: Product['slug']
  view?: 'full' | 'detail' | 'scale'
}) {
  const src = productImages[slug]
  if (!src) return null

  return (
    <img
      className="product-art"
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
    />
  )
}
