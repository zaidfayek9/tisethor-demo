import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export interface BagLine { slug: string; qty: number }
export interface Order { ref: string; lines: BagLine[] }

interface BagCtx {
  lines: BagLine[]
  count: number
  add: (slug: string, qty: number) => void
  setQty: (slug: string, qty: number) => void
  remove: (slug: string) => void
  clear: () => void
  message: string
  order: Order | null
  placeOrder: () => void
}

const Ctx = createContext<BagCtx | null>(null)
const KEY = 'tisethor-demo-bag'

function load(): BagLine[] {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) || '[]')
    return Array.isArray(v) ? v.filter((l) => l && typeof l.slug === 'string' && l.qty >= 1) : []
  } catch {
    return []
  }
}

export function BagProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<BagLine[]>(load)
  const [message, setMessage] = useState('')
  const [order, setOrder] = useState<Order | null>(() => { try { return JSON.parse(sessionStorage.getItem(KEY + '-order') || 'null') } catch { return null } })

  // Persistence choice: sessionStorage, so a refresh keeps the demo bag and closing the tab clears it.
  useEffect(() => { try { sessionStorage.setItem(KEY, JSON.stringify(lines)) } catch { /* storage unavailable */ } }, [lines])

  const add = useCallback((slug: string, qty: number) => {
    setLines((ls) => {
      const f = ls.find((l) => l.slug === slug)
      return f ? ls.map((l) => (l.slug === slug ? { ...l, qty: Math.min(99, l.qty + qty) } : l)) : [...ls, { slug, qty }]
    })
  }, [])
  const setQty = useCallback((slug: string, qty: number) => {
    setLines((ls) => ls.map((l) => (l.slug === slug ? { ...l, qty: Math.max(1, Math.min(99, qty)) } : l)))
  }, [])
  const remove = useCallback((slug: string) => setLines((ls) => ls.filter((l) => l.slug !== slug)), [])
  const clear = useCallback(() => setLines([]), [])
  const placeOrder = useCallback(() => {
    const o = { ref: 'TS-DEMO-001', lines }
    setOrder(o)
    try { sessionStorage.setItem(KEY + '-order', JSON.stringify(o)) } catch { /* ignore */ }
    setLines([])
  }, [lines])

  const value = useMemo<BagCtx>(
    () => ({ lines, count: lines.reduce((n, l) => n + l.qty, 0), add, setQty, remove, clear, message, order, placeOrder }),
    [lines, add, setQty, remove, clear, message, order, placeOrder],
  )
  // announce helper exposed through window event to keep the context API small
  useEffect(() => {
    const h = (e: Event) => setMessage((e as CustomEvent<string>).detail)
    window.addEventListener('bag-message', h)
    return () => window.removeEventListener('bag-message', h)
  }, [])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useBag() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useBag must be used inside BagProvider')
  return c
}
export const announce = (m: string) => window.dispatchEvent(new CustomEvent('bag-message', { detail: m }))
