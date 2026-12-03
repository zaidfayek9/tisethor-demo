import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ProductArt from '../components/ProductArt'
import { money, products } from '../data/products'

export default function Shop() {
  useEffect(() => { document.title = 'The Collection | TISETHOR (concept)' }, [])
  return (
    <div className="container page">
      <p className="eyebrow">THE COLLECTION</p>
      <h1>Three considered essentials.</h1>
      <p className="muted lead">A small concept collection for a personal beauty ritual. All products and prices are demonstration content.</p>
      <ul className="cards">
        {products.map((p) => (
          <li key={p.slug} className="card">
            <Link to={`/products/${p.slug}`} className="card-stage" aria-label={`${p.name}, view product`}><ProductArt slug={p.slug} /></Link>
            <h2 className="card-h">{p.name.toUpperCase()}</h2>
            <p className="muted">{p.descriptor}</p>
            <p className="price">{money(p.demoPrice)} <span>demo price</span></p>
            <Link to={`/products/${p.slug}`} className="text-link">VIEW PRODUCT →</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
