export interface Product {
  slug: string
  name: string
  descriptor: string
  description: string
  demoPrice: number
  details: string[]
  howToUse: string
  care: string
  images: { alt: string; stage: 'full' | 'detail' | 'scale' }[]
}

export const products: Product[] = [
  {
    slug: 'eyeliner-pencil',
    name: 'Eyeliner Pencil',
    descriptor: 'Precision in its simplest form.',
    description:
      'A slim pencil concept made for a precise, composed line. Shown as a placeholder silhouette while final product design is pending.',
    demoPrice: 18,
    details: ['Slim cosmetic pencil format', 'Matte obsidian body with a cool silver band', 'Concept product: shades and specifications are not defined'],
    howToUse: 'Usage guidance will be written once the product is defined. This is a concept entry.',
    care: 'Concept notes only. No formula, ingredient or performance claims are made on this site.',
    images: [
      { alt: 'Placeholder silhouette of a slim black eyeliner pencil on a stone stage', stage: 'full' },
      { alt: 'Placeholder close view of the pencil tip and silver band', stage: 'detail' },
      { alt: 'Placeholder pencil beside the lip crayon to show relative width', stage: 'scale' },
    ],
  },
  {
    slug: 'lip-crayon',
    name: 'Lip Crayon',
    descriptor: 'A measured touch of colour.',
    description:
      'A wider lip colour pencil concept with a clearly different silhouette from the eyeliner. Shown as a placeholder while final design is pending.',
    demoPrice: 22,
    details: ['Wider lip colour pencil format', 'Matte obsidian body with a muted tip shown as product content only', 'Concept product: shades and specifications are not defined'],
    howToUse: 'Usage guidance will be written once the product is defined. This is a concept entry.',
    care: 'Concept notes only. No formula, ingredient or performance claims are made on this site.',
    images: [
      { alt: 'Placeholder silhouette of a wide black lip crayon with a muted tip', stage: 'full' },
      { alt: 'Placeholder close view of the crayon tip and silver band', stage: 'detail' },
      { alt: 'Placeholder crayon beside the eyeliner pencil to show relative width', stage: 'scale' },
    ],
  },
  {
    slug: 'lash-mascara',
    name: 'Lash Mascara',
    descriptor: 'A quiet finishing gesture.',
    description:
      'A tube-and-wand mascara concept, visibly different from both pencils. Shown as a placeholder while final design is pending.',
    demoPrice: 20,
    details: ['Tube and wand format', 'Matte obsidian tube with a cool silver cap', 'Concept product: shades and specifications are not defined'],
    howToUse: 'Usage guidance will be written once the product is defined. This is a concept entry.',
    care: 'Concept notes only. No formula, ingredient or performance claims are made on this site.',
    images: [
      { alt: 'Placeholder silhouette of a black mascara tube with a silver cap', stage: 'full' },
      { alt: 'Placeholder close view of the mascara cap and wand', stage: 'detail' },
      { alt: 'Placeholder mascara beside the two pencils to show the different format', stage: 'scale' },
    ],
  },
]

export const bySlug = (slug?: string) => products.find((p) => p.slug === slug)
export const money = (n: number) => `$${n.toFixed(2)}`
