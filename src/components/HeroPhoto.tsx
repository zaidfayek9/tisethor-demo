import d940w from '../assets/hero/hero-940.webp'
import d640w from '../assets/hero/hero-640.webp'
import d940j from '../assets/hero/hero-940.jpg'
import d640j from '../assets/hero/hero-640.jpg'
import m840w from '../assets/hero/m-840.webp'
import m600w from '../assets/hero/m-600.webp'
import m840j from '../assets/hero/m-840.jpg'
import m600j from '../assets/hero/m-600.jpg'

/* Static hero photograph. No animation. On phones a tighter crop keeps the three props readable. */
export default function HeroPhoto() {
  return (
    <picture>
      <source media="(max-width: 900px)" type="image/webp" srcSet={`${m600w} 600w, ${m840w} 840w`} sizes="100vw" />
      <source media="(max-width: 900px)" type="image/jpeg" srcSet={`${m600j} 600w, ${m840j} 840w`} sizes="100vw" />
      <source type="image/webp" srcSet={`${d640w} 640w, ${d940w} 940w`} sizes="560px" />
      <source type="image/jpeg" srcSet={`${d640j} 640w, ${d940j} 940w`} sizes="560px" />
      <img className="hero-photo" src={d940j} width={940} height={550} alt="Concept image: three women in black dresses on a beige backdrop, each raising one beauty product, a mascara wand, a lipstick and an eyeliner pencil." fetchPriority="high" decoding="async" />
    </picture>
  )
}
