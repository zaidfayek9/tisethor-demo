# TISETHOR — UI Design System Draft 0.1

**State:** exploratory high-fidelity direction, not approved final visual identity.

## Design intent
A quiet, architectural beauty experience. The interface should feel composed, editorial and tactile. Architecture is expressed through proportion, vertical rhythm, arches, recesses and negative space; avoid generic luxury effects, excess ornament, gold, and pharaonic decoration on every element.

## Core colour tokens
| Token | Hex | Usage |
|---|---|---|
| Obsidian | `#101114` | Main dark surfaces, header, footer, primary CTA |
| Stone Ivory | `#F4F3EF` | Main page surface and light type on dark |
| Architectural Grey | `#92918F` | Secondary copy, captions, muted details |
| Cool Silver | `#C9C9D2` | Restrained metallic accents, icon strokes, product details; not small body text |
| Warm Stone | `#E8E5DE` | Product image stage and neutral blocks |
| Paper | `#FAF9F6` | Fields and elevated light surfaces |

Do not add gold, copper, bright pink or purple to the core identity without a deliberate revision. A muted lip-product shade may appear only as product content, not as a new brand colour.

## Typography
- Display / editorial headings: **EB Garamond**, fallback Georgia/serif.
- Interface / body / controls: **Inter**, fallback system sans-serif.
- Wordmark in UI mockups: text-only provisional wordmark in EB Garamond with generous tracking. The symbol is not approved; do not reuse generated logo symbols as final artwork.
- Desktop type scale: Display 64/72, H2 42/50, H3 27/34, body 15/25, label 11/16, micro-label 10/14.
- Mobile: Display 42/48, H2 32/39, H3 24/30, body 14/23, label 10/15.

## Layout and spacing
- Base spacing unit: 4 px.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 88, 112 px.
- Desktop content max width: 1280 px; 12-column grid; 24 px gutters.
- Tablet: 8-column grid; reduce decorative side-by-side elements before reducing text size.
- Mobile: 4-column grid; 16–20 px page gutters; stack content vertically.
- Reference frames: 1440 px desktop, 768 px tablet, 390 px mobile.

## Shape and surface language
- Corners: square or 2 px; avoid rounded, app-like cards.
- Borders: 1 px warm grey.
- Shadows: minimal; hierarchy mainly through contrast and spacing.
- Product imagery: clean studio / editorial, neutral stone stages, controlled highlights, matte black product surfaces and cool silver accents. The current silhouettes are placeholders, not product renders.
- Iconography: minimal line icons; no ornamental icon set.

## Components
### Buttons
- Primary: Obsidian fill, Ivory text; 48 px desktop / 50–52 px mobile.
- Secondary: ivory or transparent surface with 1 px border.
- Focus: visible 2 px focus ring, offset from the component.
- Button labels: short action verbs, uppercase micro-label styling.

### Inputs
- Minimum height: 48 px.
- Persistent visible label above the field.
- Border: 1 px grey; focus: darker border + visible focus ring.
- Error message directly associated with the relevant input; do not rely on colour alone.

### Product cards
- Consistent image stage ratio and product alignment.
- Product name, concise descriptor, demo price, explicit `VIEW PRODUCT` link.
- No quick-add until options/specifications are confirmed.

### Product detail
- Desktop split: gallery 55–58%, details 42–45%.
- Mobile: gallery first, all purchase controls below, optional sticky action only after usability review.
- No variant selector when a product has no configured variants.

### Bag and checkout
- Bag uses a dedicated page; no duplicate mini-cart drawer in the first version.
- Empty and populated bag states are separate.
- Checkout is clearly a simulation; no card data or real payment fields.

## Motion language
- Calm, slow architectural reveal; 4–6 seconds maximum for the first-entry concept, with a clear skip control.
- General interface transitions: 180–280 ms; use restrained easing.
- Respect `prefers-reduced-motion`; never delay access to navigation or product content.

## Accessibility gates
- Target WCAG 2.2 AA.
- Maintain readable text contrast; cool silver is an accent, not body copy.
- Visible keyboard focus and full keyboard operation.
- Persistent labels, inline errors, semantic hierarchy and accessible status announcements.
- Touch-friendly mobile controls; no hover-only interactions.

## Current high-fidelity pilot screens
- Home desktop: `TISETHOR_HiFi_Home_Concept_v0.1.svg/png`
- Product detail desktop: `TISETHOR_HiFi_Product_Concept_v0.1.svg/png`
- Home mobile: `TISETHOR_HiFi_Home_Concept_Mobile_v0.1.svg/png`
- Product detail mobile: `TISETHOR_HiFi_Product_Concept_Mobile_v0.1.svg/png`

The screens are visual-direction pilots. Final logo, product photography, prices, product copy and product options are not yet approved. Continue the high-fidelity treatment across Shop, Our Story, Bag, Checkout and Order Confirmation after the visual direction is reviewed; other page types and tablet behavior remain to be designed.
