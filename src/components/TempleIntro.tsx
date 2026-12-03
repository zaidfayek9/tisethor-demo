import { useEffect, useRef, useState } from 'react'

const KEY = 'tisethor-intro-seen'
type Phase = 'play' | 'leaving' | 'done'

export function introAlreadySeen() {
  try { return sessionStorage.getItem(KEY) === '1' } catch { return false }
}

export default function TempleIntro({ onFinish }: { onFinish: () => void }) {
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [phase, setPhase] = useState<Phase>('play')
  const btn = useRef<HTMLButtonElement>(null)

  const finish = () => {
    try { sessionStorage.setItem(KEY, '1') } catch { /* ignore */ }
    setPhase('leaving')
    window.setTimeout(() => { setPhase('done'); onFinish() }, reduced ? 200 : 600)
  }

  useEffect(() => {
    btn.current?.focus()
    const t = window.setTimeout(finish, reduced ? 1800 : 6000)
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') finish() }
    document.addEventListener('keydown', onKey)
    return () => { window.clearTimeout(t); document.removeEventListener('keydown', onKey) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (phase === 'done') return null
  return (
    <div className={`intro ${phase === 'leaving' ? 'is-leaving' : ''} ${reduced ? 'is-static' : ''}`} role="region" aria-label="Introduction">
      <button ref={btn} type="button" className="intro-skip" onClick={finish}>SKIP INTRO</button>
      <svg className="temple" viewBox="0 0 400 300" aria-hidden="true" focusable="false">
        {/* Original simplified composition: stepped base, four piers, lintel, central arched entrance. */}
        <g className="t-mass" fill="#1b1c21" stroke="#4a4b52" strokeWidth="1">
          <rect x="40" y="262" width="320" height="10" />
          <rect x="56" y="252" width="288" height="10" />
          <rect x="72" y="86" width="40" height="166" />
          <rect x="140" y="86" width="28" height="166" />
          <rect x="232" y="86" width="28" height="166" />
          <rect x="288" y="86" width="40" height="166" />
          <rect x="64" y="64" width="272" height="22" />
          <rect x="80" y="52" width="240" height="12" />
          <rect x="168" y="120" width="64" height="132" />
        </g>
        <g className="t-lines" fill="none" stroke="#C9C9D2" strokeWidth=".8" pathLength="1">
          {[92, 104, 146, 154, 238, 246, 294, 306, 318].map((x) => (
            <line key={x} x1={x} y1="92" x2={x} y2="248" pathLength={1} />
          ))}
          <line x1="64" y1="75" x2="336" y2="75" pathLength={1} />
          <line x1="80" y1="58" x2="320" y2="58" pathLength={1} />
          <path d="M176 252 V150 A24 24 0 0 1 224 150 V252" pathLength={1} />
          <path d="M184 252 V152 A16 16 0 0 1 216 152 V252" pathLength={1} />
        </g>
        <defs>
          <linearGradient id="door-light" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#F4F3EF" stopOpacity="0" />
            <stop offset=".5" stopColor="#F4F3EF" stopOpacity="1" />
            <stop offset="1" stopColor="#F4F3EF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect className="door-glow" x="193" y="152" width="14" height="100" fill="url(#door-light)" />
        <g className="t-door">
          <rect className="door-l" x="176" y="150" width="24" height="102" fill="#0b0b0e" />
          <rect className="door-r" x="200" y="150" width="24" height="102" fill="#0b0b0e" />
        </g>
      </svg>
      <p className="intro-word">TISETHOR</p>
    </div>
  )
}
