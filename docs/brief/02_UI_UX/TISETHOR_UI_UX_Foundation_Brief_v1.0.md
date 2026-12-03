# TISETHOR — Strategy Closure & UI/UX Blueprint

**Project type:** Conceptual beauty brand + complete frontend e-commerce experience  
**Document:** Brand Strategy Closure + UI/UX Foundation  
**Version:** 1.0  
**Status:** Brand Strategy closed; UI/UX definition started  
**Customer-facing language:** English only

---

## 1. Project Scope — Locked

TISETHOR is a fictional cosmetics brand created as a portfolio and frontend-learning project. The deliverable is a complete, responsive **frontend e-commerce website** that feels like a real beauty brand experience.

This is not a real company launch, a business plan, a market-entry exercise, or a backend commerce system.

### Included
- Brand identity as needed to support the website experience.
- Responsive website UI for desktop, tablet, and mobile.
- Product discovery and product-detail experiences.
- Interactive bag/cart and simulated checkout.
- Frontend interactions, motion, and interface states.
- Portfolio-ready documentation and presentation.

### Excluded
- Backend, database, APIs, and server-side order processing.
- Real customer accounts or authentication.
- Real payment processing or payment credentials.
- Real inventory, shipping, fulfillment, or order management.
- Real product manufacturing, formulas, suppliers, or regulatory claims.
- A commercial market-entry or pricing strategy.

All shopping and checkout data is demonstrative. No real purchase is made.

## 2. Brand Strategy — Closed for the Portfolio Scope

### Brand idea
A calm, refined beauty experience for a woman who prefers quiet confidence and understated elegance over loud, excessive, or attention-seeking presentation.

The brand should feel composed, intentional, feminine without clichés, and premium without relying on obvious luxury decoration.

### Brand character
- Calm
- Refined
- Self-assured
- Understated
- Intentional

### Brand promise — working direction
Beauty as a personal ritual: considered products that help a woman express her own presence without excess.

### Working tagline
**OWN YOUR PRESENCE** — retained as a working line, not yet copy-approved.

### Historical inspiration
The name TISETHOR is inspired by a historical woman associated with Egypt's Fifth Dynasty. The website's brand story must avoid presenting uncertain titles or biographical details as established fact. Egyptian heritage is an inspiration, not a costume or a requirement to decorate every item with ancient symbols.

### Audience archetype for design decisions
A fictional customer who likes beauty and personal care but prefers subtle, composed, thoughtful design. She values clarity, ease, quality cues, and products that feel personal rather than showy.

This archetype is a design tool for the portfolio project, not a claim about a researched market segment.

### Visual direction
**Working territory: Monumental Monochrome / Quiet Architectural Luxury**

- Obsidian black: `#101114`
- Stone ivory: `#F4F3EF`
- Architectural grey: `#92918F`
- Cool silver: `#C9C9D2` (metallic application; not a flat replacement for readable text)

Use black and ivory as the main structural colors, grey for secondary surfaces and architectural depth, and cool silver sparingly for brand details and product finishes.

Architecture should appear through proportion, negative space, vertical rhythm, arches, recesses, and restrained carved-line details. Do not turn the brand into a catalogue of pharaonic motifs.

### Product concept — initial trio
1. **Eyeliner Pencil** — a precise eye product in a slim, clearly cosmetic format.
2. **Lip Crayon** — a wider lip-colour pencil with a distinct silhouette from the eyeliner.
3. **Lash Mascara** — a tube-and-wand format, visibly different from both pencils.

The trio is a concept collection. Exact product mechanisms, shades, dimensions, formulations, ingredients, performance, and claims are not established. Do not invent claims such as waterproof, long-wear, hydrating, or smudge-resistant.

### Packaging direction
- Reusable jewellery-inspired presentation box for a curated set.
- Brand card / insert.
- Fabric dress handkerchief with lace or embroidery as a keepsake or special presentation element.
- Packaging should express the same quiet architectural identity without being visually overloaded.

### Brand strategy closure
For this portfolio build, the project purpose, scope, audience archetype, brand character, product trio, visual territory, language, and historical guardrails are sufficiently defined to begin UI/UX. Commercial questions are intentionally outside scope. Any change to these foundations later should be treated as a deliberate revision, not an accidental design drift.

---

## 3. UX Principles

1. **Atmosphere without obstruction:** the temple introduction creates emotion but never blocks access to shopping.
2. **Quiet visual hierarchy:** large images, restrained typography, clear whitespace, and few competing elements.
3. **Product clarity before decoration:** users should quickly understand what each product is, what it looks like, what options exist, and how to add it to the bag.
4. **Minimal friction:** because the concept collection has only three products, avoid unnecessary filters, mega-menus, account gates, and complicated shopping tools.
5. **Consistent reassurance:** every add-to-bag action gives clear feedback; cart contents and totals remain easy to inspect.
6. **Mobile-first behavior:** navigation, galleries, product options, and checkout must work comfortably on a narrow screen.
7. **Motion with control:** all meaningful content remains available without animation; provide skip/close controls and respect reduced-motion preferences.
8. **Accessible interaction:** keyboard operation, visible focus, adequate contrast, descriptive labels, useful image alternatives, and clear form errors are baseline requirements.

## 4. Sitemap / Information Architecture

```text
Home  /
├── The Collection  /shop
│   ├── Eyeliner Pencil  /products/eyeliner-pencil
│   ├── Lip Crayon      /products/lip-crayon
│   └── Lash Mascara    /products/lash-mascara
├── Our Story           /our-story
├── The Bag             /bag
├── Checkout            /checkout
└── Order Confirmation  /order-confirmation  (simulated)
```

No separate login, account, wishlist, blog, or search experience is required for the first version. Add only if a later UX decision demonstrates a real need.

## 5. Core User Journey

### Journey A — Discover and browse
1. Visitor lands on the temple-inspired opening scene.
2. Visitor can enter the experience or skip the intro immediately.
3. Home page reveals the brand and presents a clear **Explore the Collection** action.
4. Visitor browses the three-product collection.
5. Visitor opens a product detail page.

### Journey B — Select and add a product
1. Visitor reviews the product gallery and description.
2. Visitor selects an available shade/variant only when that product actually has variants.
3. Visitor selects quantity.
4. Visitor selects **Add to Bag**.
5. A clear confirmation appears, and the bag count updates.
6. Visitor can continue shopping or open the bag.

### Journey C — Simulated checkout
1. Visitor reviews items and quantities in the bag.
2. Visitor proceeds to checkout without being forced to create an account.
3. Visitor completes clearly labelled demo contact and delivery fields.
4. Visitor sees a clearly identified demo payment step; no real card data is collected.
5. Visitor reviews the summary and submits the demo order.
6. A confirmation screen displays a simulated order-success state.

## 6. Page-by-Page UI Structure

### A. Home — `/`

**Purpose:** Establish the atmosphere, explain the brand in a few seconds, and guide the visitor toward the collection.

Recommended section order:
1. **Header:** wordmark, Shop, Our Story, Bag. Keep it restrained and easy to scan.
2. **Temple opening / hero:** monumental architectural composition; concise English headline; one primary CTA.
3. **Brand introduction:** a short, calm statement about beauty as a personal ritual.
4. **The Collection:** three product cards only.
5. **Design / ritual feature:** a focused editorial section showing the product design language and tactile details.
6. **Keepsake packaging:** show the reusable box, card, and fabric handkerchief as part of the concept experience.
7. **Our Story teaser:** a short invitation to learn about the name and inspiration.
8. **Footer:** Shop, Our Story, contact placeholder, social placeholder, and demo/policy links as appropriate.

Working hero copy for layout exploration (not approved final copy):
- Eyebrow: `THE ART OF PRESENCE`
- Heading: `A quieter kind of beauty.`
- Supporting line: `Considered essentials for a personal beauty ritual.`
- CTA: `EXPLORE THE COLLECTION`

### B. Temple introduction / restoration moment

**Purpose:** Make the website itself feel like entering an architectural space, not like viewing a normal store with a temple background image.

Sequence:
1. Start with the silhouette and main structure of the temple already legible.
2. Fine architectural lines, recesses, and selected surface details are gradually revealed, as if the structure is being restored or awakened.
3. The entrance opens calmly.
4. The visitor transitions into the home experience.

Rules:
- This is restoration/awakening, not destruction, collapse, or flying rubble.
- Do not copy a specific archaeological temple façade. Use an original, simplified architectural composition informed by selected Egyptian architectural principles.
- The visitor can skip the sequence at any time.
- Do not replay a long intro on every page navigation.
- Respect `prefers-reduced-motion`; show the completed architectural state or a short dissolve instead.
- The collection and navigation remain accessible if motion fails or is disabled.
- The opening should feel deliberate and calm, not like a game loading screen.

### C. Shop / Collection — `/shop`

**Purpose:** Let visitors compare the three products quickly.

Structure:
- Page title: `THE COLLECTION`
- Short introductory sentence.
- Three consistent product cards, each with clear product image, product name, concise descriptor, and a product-page link.
- Optional quick-add only if product options are simple and fully understood.
- No filters or sorting controls for a three-product collection.

### D. Product detail — `/products/:slug`

**Purpose:** Answer product questions and support a confident add-to-bag decision.

Desktop layout:
- Left: image gallery with primary image, supporting angles, and detail close-ups.
- Right: product name, concise description, demo price, variant controls (only when applicable), quantity selector, Add to Bag, and a small set of information accordions.

Mobile layout:
- Swipeable gallery first.
- Product identity and options below.
- A visible Add to Bag control; a sticky bottom action may be used only if it does not obscure content or keyboard focus.

Suggested information groups:
- `PRODUCT DETAILS`
- `HOW TO USE`
- `INGREDIENTS` (placeholder until credible concept content is written; never invent a real formula)
- `CARE & NOTES`

Do not fabricate ratings, reviews, stock status, ingredients, or efficacy claims. Demo pricing and demo product data must be clearly treated as prototype content.

### E. Bag — `/bag`

**Purpose:** Give the visitor a transparent review before checkout.

Include:
- Product thumbnail and name.
- Selected variant if applicable.
- Quantity controls.
- Remove action.
- Subtotal and clearly labelled demo shipping/tax notes if shown.
- Continue Shopping and Proceed to Checkout actions.
- Empty-bag state with a return-to-shop action.

### F. Checkout — `/checkout`

**Purpose:** Demonstrate a complete, low-friction frontend checkout without pretending to process a real transaction.

Recommended structure:
- Order summary visible throughout the flow on desktop; collapsible on mobile.
- Contact information.
- Delivery information.
- Demo payment selection / explanation.
- Final order review.
- Clearly labelled button such as `PLACE DEMO ORDER`.

No account creation is required. Do not ask for real payment-card details. Form errors should explain exactly what needs attention and appear beside the relevant field.

### G. Order confirmation — `/order-confirmation`

**Purpose:** Complete the simulated journey.

Show a clear success state, a mock reference number, the purchased demo items, and a return-to-shop action. State that this is a frontend demonstration and no real order was placed.

### H. Our Story — `/our-story`

**Purpose:** Explain the brand's idea and carefully introduce the historical inspiration.

Structure:
- Opening statement about quiet presence and personal ritual.
- The design philosophy: restraint, architecture, material, and proportion.
- A concise, historically cautious explanation of the Tisethor inspiration.
- Visual details connecting the architecture to the identity.
- CTA back to the collection.

Do not call Tisethor a queen or princess unless a reliable historical source supports the exact title. The story is inspiration, not a claim of direct historical continuity.

## 7. Key Components and States

- Global header: default, scrolled, mobile-open.
- Mobile navigation: closed/open.
- Product card: default, hover/focus, unavailable demo state only if needed.
- Product gallery: selected image, zoom/open image, next/previous.
- Variant selector: selected, unselected, unavailable (only if variants are defined).
- Quantity selector: minimum, normal, maximum.
- Add-to-bag: idle, loading-like demo feedback, success, error.
- Bag drawer or confirmation panel: open/closed; do not use both if it creates duplicate navigation.
- Bag page: populated, empty.
- Form fields: default, focus, invalid, valid, disabled.
- Checkout: incomplete, validation error, ready to submit, simulated success.
- Motion: playing, skipped, reduced-motion/static.

## 8. Responsive Layout Rules

Design and review at these representative widths:
- Desktop: 1440 px wide.
- Tablet: 768 px wide.
- Mobile: 390 px wide.

Principles:
- Desktop may use split editorial compositions and generous side-by-side imagery.
- Tablet should reduce decorative columns before shrinking text and controls.
- Mobile should use a simple menu, stacked content, swipeable galleries, and clear full-width primary actions.
- Never rely on hover as the only way to reveal important information.

## 9. Accessibility & Interaction Requirements

Target WCAG 2.2 Level AA as the design and implementation target, then test the actual result.

Minimum project checks:
- All navigation, dialogs, galleries, and forms work by keyboard.
- Focus indicators remain visible and are not covered by sticky elements.
- Text and controls have sufficient contrast; metallic silver is not used for small body text on low-contrast surfaces.
- Images have useful alternative text; decorative architectural imagery is hidden from assistive technology where appropriate.
- Motion can be skipped and is reduced or removed when reduced-motion is requested.
- Inputs have persistent labels, and validation messages are associated with the relevant fields.
- Interactive controls have clear accessible names and visible states.

## 10. UX Decisions Supported by Research

These are usability constraints, not visual templates to copy:
- Product pages must clearly show the product, options, price/demo price, description, and add-to-bag feedback. See Baymard's updated 2026 product-page UX review: https://baymard.com/research-articles/current-state-ecommerce-product-page-ux
- Checkout should avoid forcing account creation, clearly label required/optional fields, and give specific, actionable error messages. See Baymard's checkout UX research: https://baymard.com/blog/current-state-of-checkout-ux
- Accessibility should be designed against WCAG 2.2, including perceivable content, operable controls, understandable forms, and robust interaction: https://www.w3.org/TR/WCAG22/

## 11. UI/UX Phase Deliverables and Order

The UI/UX work now proceeds in this order:

1. **Information Architecture:** approve the sitemap and page relationships.
2. **User Flows:** map browse, add-to-bag, bag, and simulated checkout journeys.
3. **Low-Fidelity Wireframes:** define page hierarchy and content placement without decoration.
4. **Visual Direction Application:** apply the approved black/ivory/grey/cool-silver system and architectural language.
5. **High-Fidelity UI:** design the desktop and mobile screens.
6. **Component & State Library:** document interaction states and reusable patterns.
7. **Prototype Review:** test the key flows and revise usability issues.
8. **Frontend Handoff:** convert approved screens and behavior into implementation requirements.

### UI/UX exit criteria
The phase is ready for frontend implementation when:
- Sitemap and main user flows are stable.
- Home, Shop, Product Detail, Bag, Checkout, and Order Confirmation wireframes are complete.
- Desktop and mobile layouts are defined.
- The temple intro has a clear skip/reduced-motion behavior.
- Every visible control has a defined action and state.
- Product copy and demo data do not contain unsupported claims.

---

## 12. Current Status

- Brand Strategy: **CLOSED for the portfolio/frontend scope.**
- UI/UX: **STARTED — information architecture and experience blueprint defined.**
- Next design artifact: low-fidelity wireframes for Home, Collection, Product Detail, Bag, and Checkout.
- Visual identity and final logo: still require a separate design-development and review step; previous generated boards are exploratory references, not approved master artwork.
