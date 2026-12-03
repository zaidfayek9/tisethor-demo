import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Arch from '../components/Arch'

export default function Story() {
  useEffect(() => { document.title = 'Our Story | TISETHOR (concept)' }, [])
  const principles = [
    ['Architecture', 'Proportion, vertical rhythm and quiet recesses shape every surface.'],
    ['Restraint', 'Fewer elements, placed with intent. Nothing is added for show.'],
    ['Material', 'Matte obsidian and cool silver, kept calm and tactile.'],
    ['Proportion', 'Each object is drawn to feel balanced in the hand and on the shelf.'],
  ]
  return (
    <>
      <section className="story-hero"><div className="container story-grid">
        <div>
          <p className="eyebrow on-dark">OUR STORY</p>
          <h1>Presence, in proportion.</h1>
          <p>TISETHOR is a concept for a calm beauty ritual: considered objects for a woman who prefers quiet confidence to excess.</p>
        </div>
        <Arch className="story-arch" />
      </div></section>
      <section className="container story-block">
        <p className="eyebrow">THE IDEA</p>
        <h2>Quiet confidence.</h2>
        <p className="lead muted">Beauty as a personal ritual. Products that help express presence without excess, designed to feel composed and intentional.</p>
      </section>
      <section className="container story-block">
        <p className="eyebrow">DESIGN PRINCIPLES</p>
        <ul className="principles">{principles.map(([t, d]) => <li key={t}><h3>{t.toUpperCase()}</h3><p className="muted">{d}</p></li>)}</ul>
      </section>
      <section className="story-note"><div className="container">
        <p className="eyebrow on-dark">ABOUT THE NAME</p>
        <p>The name is inspired by Tisethor, a woman associated with Egypt's Fifth Dynasty, and by selected Egyptian architectural language. We take the name and a sense of proportion as inspiration only. We make no claim about her title or life, and no claim of historical continuity.</p>
        <p className="small">TISETHOR is a fictional brand. This site is a frontend simulation.</p>
      </div></section>
      <section className="container story-block center-block">
        <h2>Begin with the collection.</h2>
        <Link to="/shop" className="btn btn-dark">EXPLORE THE COLLECTION</Link>
      </section>
    </>
  )
}
