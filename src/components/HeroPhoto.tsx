import d1280w from '../assets/hero/hero-1280.webp'
import d640w from '../assets/hero/hero-640.webp'
import d1280j from '../assets/hero/hero-1280.jpg'
import d640j from '../assets/hero/hero-640.jpg'

/* Static hero photograph. No animation. Full frame at every width. */
export default function HeroPhoto() {
  return (
    <picture>
      <source type="image/webp" srcSet={`${d640w} 640w, ${d1280w} 1280w`} sizes="(max-width: 900px) 100vw, 810px" />
      <source type="image/jpeg" srcSet={`${d640j} 640w, ${d1280j} 1280w`} sizes="(max-width: 900px) 100vw, 810px" />
      <img className="hero-photo" src={d1280j} width={1280} height={720} alt="Concept image: three women in black dresses on a cool grey studio backdrop, each raising one beauty product, a mascara wand, a lipstick and an eyeliner pencil." fetchPriority="high" decoding="async" />
    </picture>
  )
}
