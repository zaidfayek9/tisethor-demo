import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { bySlug, money } from '../data/products'
import { useBag } from '../state/bag'

export default function Confirmation() {
  const { order } = useBag()
  useEffect(() => { document.title = 'Demo order confirmation | TISETHOR (concept)' }, [])
  if (!order) {
    return (
      <div className="container page">
        <p className="eyebrow">ORDER CONFIRMATION</p>
        <h1>No demo order to show.</h1>
        <p className="muted lead">Add a product to the bag and complete the demo checkout to see a simulated confirmation.</p>
        <Link to="/shop" className="btn btn-dark">EXPLORE THE COLLECTION</Link>
      </div>
    )
  }
  const items = order.lines.flatMap((l) => { const p = bySlug(l.slug); return p ? [{ ...l, p }] : [] })
  const total = items.reduce((n, i) => n + i.p.demoPrice * i.qty, 0)
  return (
    <div className="container page confirm">
      <p className="eyebrow">ORDER CONFIRMATION</p>
      <h1 tabIndex={-1} ref={(el) => el?.focus()}>Thank you. Your demo order is complete.</h1>
      <p className="demo-banner" role="note"><strong>This is a frontend simulation. No real order was placed.</strong> No payment was taken and nothing was sent or stored.</p>
      <p>Demo reference: <strong>{order.ref}</strong></p>
      <ul className="sum-list">{items.map(({ p, qty }) => <li key={p.slug}><span>{p.name} × {qty}</span><span>{money(p.demoPrice * qty)}</span></li>)}</ul>
      <p className="total-line"><span>Total (demo)</span><span>{money(total)}</span></p>
      <Link to="/shop" className="btn btn-dark">RETURN TO THE COLLECTION</Link>
    </div>
  )
}
