import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import ProductArt from '../components/ProductArt'
import Qty from '../components/Qty'
import { bySlug, money } from '../data/products'
import { announce, useBag } from '../state/bag'

export function useTotals() {
  const { lines } = useBag()
  const items = lines.flatMap((l) => { const p = bySlug(l.slug); return p ? [{ ...l, p }] : [] })
  return { items, total: items.reduce((n, i) => n + i.p.demoPrice * i.qty, 0) }
}

export default function Bag() {
  const { setQty, remove, count } = useBag()
  const { items, total } = useTotals()
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { document.title = 'The Bag | TISETHOR (concept)' }, [])
  return (
    <div className="container page">
      <p className="eyebrow">THE BAG</p>
      <h1 ref={heading} tabIndex={-1}>{items.length ? `Your bag (${count})` : 'Your bag is empty.'}</h1>
      {items.length === 0 ? (
        <div className="empty">
          <p className="muted lead">Nothing here yet. Explore the collection to add a demo product.</p>
          <Link to="/shop" className="btn btn-dark">EXPLORE THE COLLECTION</Link>
        </div>
      ) : (
        <div className="bag-grid">
          <ul className="bag-list">
            {items.map(({ p, qty }) => (
              <li key={p.slug} className="bag-item">
                <Link to={`/products/${p.slug}`} className="bag-thumb" aria-label={`${p.name}, view product`}><ProductArt slug={p.slug} /></Link>
                <div className="bag-main">
                  <h2 className="card-h">{p.name.toUpperCase()}</h2>
                  <p className="muted">{money(p.demoPrice)} each (demo)</p>
                  <div className="bag-actions">
                    <Qty value={qty} onChange={(n) => setQty(p.slug, n)} label={`Quantity for ${p.name}`} />
                    <button type="button" className="text-link btn-reset" onClick={() => { remove(p.slug); announce(`${p.name} removed from your bag.`); heading.current?.focus() }}>REMOVE<span className="sr-only"> {p.name}</span></button>
                  </div>
                </div>
                <p className="line-price">{money(p.demoPrice * qty)}</p>
              </li>
            ))}
          </ul>
          <aside className="summary" aria-label="Order summary">
            <h2 className="card-h">ORDER SUMMARY</h2>
            <dl>
              <div><dt>Subtotal (demo)</dt><dd>{money(total)}</dd></div>
              <div className="total"><dt>Total (demo)</dt><dd>{money(total)}</dd></div>
            </dl>
            <p className="small muted">Demo values. No payment is taken.</p>
            <Link to="/checkout" className="btn btn-dark block">PROCEED TO CHECKOUT</Link>
            <Link to="/shop" className="text-link">CONTINUE SHOPPING</Link>
          </aside>
        </div>
      )}
    </div>
  )
}
