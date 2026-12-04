import eyelinerFront from '../assets/tisethor/products/eyeliner-front.jpg'
import eyelinerAngle from '../assets/tisethor/products/eyeliner-angle.jpg'
import eyelinerMacro from '../assets/tisethor/products/eyeliner-macro.jpg'
import lipcrayonFront from '../assets/tisethor/products/lipcrayon-front.jpg'
import lipcrayonMacro from '../assets/tisethor/products/lipcrayon-macro.jpg'
import mascaraFront from '../assets/tisethor/products/mascara-front.jpg'
import mascaraAngle from '../assets/tisethor/products/mascara-angle.jpg'
import mascaraMacro from '../assets/tisethor/products/mascara-macro.jpg'

export interface ProductImage {
  src: string
  alt: string
  label: string
}

export interface Product {
  slug: string
  name: string
  descriptor: string
  description: string
  demoPrice: number
  details: string[]
  howToUse: string
  care: string
  images: ProductImage[]
}

export const products: Product[] = [
  {
    slug: 'eyeliner-pencil',
    name: 'Eyeliner Pencil',
    descriptor: 'Precision in its simplest form.',
    description:
      'A slim cosmetic pencil concept with a matte black body and a subtle metallic band. This is an AI-generated concept visual, not a manufactured product.',
    demoPrice: 18,
    details: ['Slim cosmetic pencil format', 'Matte obsidian body with a cool silver band', 'Concept product: shades and specifications are not defined'],
    howToUse: 'Usage guidance will be written once the product is defined. This is a concept entry.',
    care: 'Concept notes only. No formula, ingredient or performance claims are made on this site.',
    images: [
      { src: eyelinerFront, label: 'Front', alt: 'Concept image of a slim black eyeliner pencil standing upright on a stone block, a cool silver band around its middle.' },
      { src: eyelinerAngle, label: 'Angle', alt: 'Concept image of a black eyeliner pencil resting diagonally on a stone surface, tip and silver band in view.' },
      { src: eyelinerMacro, label: 'Detail', alt: 'Close-up concept image of the eyeliner pencil tip and silver band on stone.' },
    ],
  },
  {
    slug: 'lip-crayon',
    name: 'Lip Crayon',
    descriptor: 'A measured touch of colour.',
    description:
      'A wider lip-colour crayon concept with a muted rose tip and a matte black body. This is an AI-generated concept visual, not a manufactured product.',
    demoPrice: 22,
    details: ['Wider lip colour pencil format', 'Matte obsidian body with a muted tip shown as product content only', 'Concept product: shades and specifications are not defined'],
    howToUse: 'Usage guidance will be written once the product is defined. This is a concept entry.',
    care: 'Concept notes only. No formula, ingredient or performance claims are made on this site.',
    images: [
      { src: lipcrayonFront, label: 'Front', alt: 'Concept image of the lip colour crayon: a muted rose tip raised from a black and silver body, its black cap resting beside it on stone.' },
      { src: lipcrayonMacro, label: 'Detail', alt: 'Close-up concept image of the muted rose tip emerging from its silver collar.' },
    ],
  },
  {
    slug: 'lash-mascara',
    name: 'Lash Mascara',
    descriptor: 'A quiet finishing gesture.',
    description:
      'A tube-and-wand mascara concept with a matte black body and a metallic detail. This is an AI-generated concept visual, not a manufactured product.',
    demoPrice: 20,
    details: ['Tube and wand format', 'Matte obsidian tube with a cool silver cap', 'Concept product: shades and specifications are not defined'],
    howToUse: 'Usage guidance will be written once the product is defined. This is a concept entry.',
    care: 'Concept notes only. No formula, ingredient or performance claims are made on this site.',
    images: [
      { src: mascaraFront, label: 'Front', alt: 'Concept image of a black mascara tube standing beside its wand, a silver band on the tube, on a stone block.' },
      { src: mascaraAngle, label: 'Angle', alt: 'Concept image of the mascara tube and wand from a lower angle on a stone surface.' },
      { src: mascaraMacro, label: 'Detail', alt: 'Close-up concept image of the mascara wand bristles beside the open tube.' },
    ],
  },
]

export const bySlug = (slug?: string) => products.find((p) => p.slug === slug)
export const money = (n: number) => `$${n.toFixed(2)}`
