import { useEffect, useRef, useState } from 'react'

// REMOVE with a small line-drawn bin. Hover/focus cracks the lid, press opens it fully,
// the item drops in, the lid closes, then the row is removed.
export default function RemoveButton({ name, onRemove }: { name: string; onRemove: () => void }) {
  const [state, setState] = useState<'idle' | 'busy'>('idle')
  const t = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(t.current), [])

  const click = () => {
    if (state === 'busy') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { onRemove(); return }
    setState('busy')
    t.current = window.setTimeout(onRemove, 640)
  }
  return (
    <button type="button" className={`remove-btn ${state === 'busy' ? 'is-busy' : ''}`} onClick={click} aria-disabled={state === 'busy'}>
      <svg className="bin" width="18" height="20" viewBox="0 0 18 20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="square">
        <g className="bin-lid">
          <path d="M2 5h14" />
          <path d="M7 5V3h4v2" />
        </g>
        <path className="bin-body" d="M3.5 7l.9 11h9.2l.9-11" />
        <path className="bin-item" d="M9 1.5v6" stroke="#92918F" />
        <path d="M7.2 10v5M10.8 10v5" opacity=".55" />
      </svg>
      <span>REMOVE<span className="sr-only"> {name}</span></span>
    </button>
  )
}
