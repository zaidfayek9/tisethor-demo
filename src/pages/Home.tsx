import keepsakeSet from '../assets/tisethor/packaging/keepsake-set.jpg'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Arch from '../components/Arch'
import HeroPhoto from '../components/HeroPhoto'
import ProductArt from '../components/ProductArt'
import TempleIntro, { introAlreadySeen } from '../components/TempleIntro'
import { money, products } from '../data/products'
import dressHandkerchief from '../assets/tisethor/packaging/handkerchief.jpg'

export default function Home() {
  const [intro, setIntro] = useState(() => !introAlreadySeen())
  useEffect(() => { document.title = 'TISETHOR | Own your presence (concept)' }, [])
  return (
    <>
      {intro && <TempleIntro onFinish={() => setIntro(false)} />}
      <section className="hero" aria-labelledby="hero-h">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow on-dark">THE ART OF PRESENCE</p>
            <h1 id="hero-h">A quieter kind of beauty.</h1>
            <p className="hero-sub">Considered essentials for a personal beauty ritual.</p>
            <Link to="/shop" className="btn btn-light">EXPLORE THE COLLECTION</Link>
          </div>
          <div className="hero-art"><p className="art-label">FORM / SPACE / PRESENCE</p><HeroPhoto /><p className="concept-note">Concept imagery. Not real people or products.</p></div>
        </div>
      </section>

      <section className="statement" aria-labelledby="stmt-h">
        <div className="container">
          <p className="eyebrow center">BEAUTY, WITH INTENTION</p>
          <h2 id="stmt-h">A personal ritual, quietly your own.</h2>
          <p className="muted center">Designed around considered details, not excess.</p>
        </div>
      </section>

      <section className="collection" aria-labelledby="coll-h">
        <div className="container">
          <p className="eyebrow">THE COLLECTION</p>
          <h2 id="coll-h">Three considered essentials.</h2>
          <ul className="cards">
            {products.map((p) => (
              <li key={p.slug} className="card">
                <Link to={`/products/${p.slug}`} className="card-stage" aria-label={`${p.name}, view product`}>
                  <ProductArt slug={p.slug} />
                </Link>
                <h3>{p.name.toUpperCase()}</h3>
                <p className="muted">{p.descriptor}</p>
                <p className="price">{money(p.demoPrice)} <span>demo price</span></p>
                <Link to={`/products/${p.slug}`} className="text-link">VIEW PRODUCT →</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ritual" aria-labelledby="rit-h">
        <div className="container ritual-grid">
          <Arch className="ritual-arch" />
          <div>
            <p className="eyebrow on-dark">THE BEAUTY RITUAL</p>
            <h2 id="rit-h">Less, considered.</h2>
            <p>A restrained collection shaped by proportion, material, and the small moments that make a ritual feel personal.</p>
            <Link to="/our-story" className="text-link on-dark">DISCOVER THE STORY →</Link>
          </div>
        </div>
      </section>

      <section className="keepsake" aria-labelledby="keep-h">
        <div className="container keep-grid">
          <div>
            <p className="eyebrow">THE KEEPSAKE</p>
            <h2 id="keep-h">A thoughtful object, beyond the unboxing.</h2>
            <p className="muted">A reusable presentation box, a brand card and an embroidered fabric handkerchief are explored as part of the concept experience.</p>
            <p className="muted small">Packaging is a concept and is not available to order.</p>
          </div>
          <div className="keep-tiles">
            <div className="tile image-tile">
              <img
                src={keepsakeSet}
                alt="Concept keepsake set: an open architectural presentation box with a dark insert holding the three cosmetic objects, the closed box, a brand card and an embroidered handkerchief beside it."
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="tile image-tile">
              <img
                src={dressHandkerchief}
                alt="Ivory fabric handkerchief with delicate floral embroidery and lace edging."
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
