import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Accordion from '../components/Accordion'
import Gallery from '../components/Gallery'
import Qty from '../components/Qty'
import { bySlug, money } from '../data/products'
import { announce, useBag } from '../state/bag'
import NotFound from './NotFound'

export default function Product() {
  const { slug } = useParams()
  const p = bySlug(slug)
  const { add } = useBag()
  const [qty, setQty] = useState(1)
  const [busy, setBusy] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => { if (p) document.title = `${p.name} | TISETHOR (concept)`; setQty(1) }, [p])
  useEffect(() => () => window.clearTimeout(timer.current), [])
  if (!p) return <NotFound />

  const onAdd = () => {
    if (busy) return
    setBusy(true)
    add(p.slug, qty)
    announce(`${qty} × ${p.name} added to your bag.`)
    timer.current = window.setTimeout(() => setBusy(false), 1200)
  }
  return (
    <div className="container page">
      <nav aria-label="Breadcrumb" className="crumbs"><Link to="/shop">THE COLLECTION</Link> / <span aria-current="page">{p.name.toUpperCase()}</span></nav>
      <div className="pdp">
        <Gallery product={p} key={p.slug} />
        <div className="pdp-info">
          <h1>{p.name}</h1>
          <p className="price big">{money(p.demoPrice)} <span>demo price, no payment is taken</span></p>
          <p>{p.description}</p>
          <div className="buy">
            <Qty value={qty} onChange={(n) => setQty(Math.max(1, Math.min(99, n)))} label={`Quantity for ${p.name}`} />
            <button type="button" className="btn btn-dark" onClick={onAdd} aria-disabled={busy}>{busy ? 'ADDED' : 'ADD TO BAG'}</button>
          </div>
          <Link to="/bag" className="text-link">VIEW BAG →</Link>
          <div className="accs">
            <Accordion title="PRODUCT DETAILS" defaultOpen><ul>{p.details.map((d) => <li key={d}>{d}</li>)}</ul></Accordion>
            <Accordion title="HOW TO USE"><p>{p.howToUse}</p></Accordion>
            <Accordion title="CARE & NOTES"><p>{p.care}</p></Accordion>
          </div>
        </div>
      </div>
    </div>
  )
}
