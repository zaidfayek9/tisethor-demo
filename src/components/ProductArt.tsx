import type { Product } from '../data/products'

// Placeholder silhouettes. Not final product renders.
export default function ProductArt({ slug, view = 'full' }: { slug: Product['slug']; view?: 'full' | 'detail' | 'scale' }) {
  const body = '#101114', silver = '#C9C9D2', tip = '#8B6468'
  const shape = {
    'eyeliner-pencil': (
      <g>
        <path d="M95 40 L105 40 L108 70 L92 70 Z" fill={body} />
        <rect x="92" y="70" width="16" height="190" fill={body} />
        <rect x="92" y="215" width="16" height="6" fill={silver} />
      </g>
    ),
    'lip-crayon': (
      <g>
        <path d="M82 52 Q100 32 118 52 L118 84 L82 84 Z" fill={tip} />
        <rect x="82" y="84" width="36" height="176" fill={body} />
        <rect x="82" y="215" width="36" height="6" fill={silver} />
      </g>
    ),
    'lash-mascara': (
      <g>
        <rect x="88" y="52" width="24" height="52" fill={silver} />
        <rect x="80" y="104" width="40" height="156" fill={body} />
        <rect x="80" y="215" width="40" height="6" fill={silver} />
      </g>
    ),
  }[slug]
  const vb = view === 'detail' ? '55 30 90 130' : view === 'scale' ? '10 20 180 260' : '0 0 200 300'
  const extra = view === 'scale' ? (
    <g opacity=".55" transform="translate(-60 0)">
      <rect x="92" y="90" width="16" height="170" fill="#101114" />
    </g>
  ) : null
  return (
    <svg viewBox={vb} className="product-art" aria-hidden="true" focusable="false">
      <line x1="30" y1="260" x2="170" y2="260" stroke="#92918F" strokeWidth=".6" />
      {extra}
      {shape}
    </svg>
  )
}
