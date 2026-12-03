# TISETHOR — UI/UX Execution Specification

**Version:** 1.1  
**Project:** Conceptual cosmetics brand + responsive frontend e-commerce website  
**Current phase:** UX definition / low-fidelity wireframes  
**Customer-facing language:** English only  
**Date:** 03 December 2026

---

## 1. Scope (locked)

TISETHOR is a fictional cosmetics brand created to support a portfolio project and frontend practice. The deliverable is a complete, responsive frontend website. The brand exists to make the interface feel coherent and believable; it is not a real business launch.

**Included:** brand expression needed by the site, responsive pages, navigation, product discovery, product details, client-side bag, simulated checkout and confirmation, motion, accessible states, and portfolio documentation.

**Excluded:** backend, API, database, authentication, real payments, real orders, real inventory, shipping fulfilment, manufacturing, formula/ingredient claims, real customer reviews, and commercial market-entry planning.

All prices, product options, and order details used in the prototype must be clearly marked as demonstration data. Do not collect real payment-card information.

## 2. Strategy closure (locked for this project)

- **Brand idea:** a calm, refined beauty experience for a woman who prefers quiet confidence and understated elegance over loud or excessive presentation.
- **Brand character:** calm, refined, self-assured, understated, intentional.
- **Audience archetype:** a fictional woman who values considered design, clarity, ease, and subtle personal expression. This is a design persona, not a researched market segment.
- **Working promise:** beauty as a personal ritual; considered products that help express presence without excess.
- **Working tagline:** `OWN YOUR PRESENCE` (not final copy-approved).
- **Visual territory:** `Monumental Monochrome / Quiet Architectural Luxury`.
- **Palette direction:** Obsidian `#101114`, Stone Ivory `#F4F3EF`, Architectural Grey `#92918F`, Cool Silver `#C9C9D2`. Silver is a restrained material accent, not the default for small text.
- **Historical reference:** the name is inspired by Tisethor and selected Egyptian architectural language. Avoid unsupported titles or claims about her life. Use history carefully and selectively.
- **Initial product trio:** Eyeliner Pencil, Lip Crayon, Lash Mascara. Their exact formats, shades, ingredients, formulas, dimensions and performance are not defined. No unsupported product claims.
- **Packaging concepts:** reusable jewellery-inspired keepsake box for a curated set, brand card, fabric dress handkerchief with lace/embroidery as a keepsake. These are supporting concepts, not required site-commerce products.
- **Language:** all visible website content is English.

No commercial strategy decisions are required for the frontend portfolio scope. Changes to these foundations must be deliberate and documented.

## 3. Experience concept: The Temple / The Awakening

The site should feel as though the visitor is entering a contemporary architectural space. The temple is part of the digital experience and visual structure, not a decorative photograph placed behind a normal store.

**Proposed first-entry sequence:**
1. The main architectural silhouette is already legible; it is not a pile of ruins.
2. Fine outlines, recesses and selected carved details are gradually revealed, as though the structure is being restored or awakened.
3. The central entrance opens calmly.
4. The experience resolves into the homepage hero / collection entry.

**Non-negotiable behavior:**
- Visible `SKIP INTRO` control.
- No long intro replay on every route change.
- Respect `prefers-reduced-motion` with a static completed state or short dissolve.
- If animation fails, navigation and shopping remain usable.
- The sequence must not behave like a blocking loading screen.
- Do not copy a specific archaeological temple façade. Build an original, simplified architectural composition using abstracted proportions, vertical rhythm, recesses and arch geometry.

## 4. Information architecture and routes

```text
/                         Home
/shop                     The Collection
/products/eyeliner-pencil Eyeliner Pencil detail
/products/lip-crayon      Lip Crayon detail
/products/lash-mascara    Lash Mascara detail
/our-story                Our Story
/bag                      The Bag
/checkout                 Simulated Checkout
/order-confirmation       Simulated Order Confirmation
```

Do not add login, account, wishlist, blog, search, mega-menu or filters to the first release. Three products do not justify complex discovery controls. The primary navigation is `SHOP`, `OUR STORY`, and `BAG`.

## 5. Primary user flows

### Flow A — Discover
Home → skip or complete temple intro → Explore the Collection → Shop → Product Detail.

### Flow B — Add to bag
Product Detail → inspect gallery and information → choose a variant only if configured → choose quantity → Add to Bag → accessible confirmation message and updated bag count → continue shopping or open Bag.

### Flow C — Simulated order
Bag → Checkout → enter clearly labelled sample contact/delivery data → review demo order summary → `PLACE DEMO ORDER` → Order Confirmation.

The frontend does not transmit or store an actual order. Never ask for card number, CVV, bank details or real payment credentials.

## 6. Page specifications

### 6.1 Home `/`
**Goal:** establish atmosphere and brand point of view quickly, then lead to the collection.

Order:
1. Header: wordmark, Shop, Our Story, Bag count.
2. Temple opening / hero with concise copy and a primary collection CTA.
3. Short brand-introduction statement.
4. The Collection with three product cards only.
5. Editorial feature showing product design language / personal ritual.
6. Keepsake packaging feature: box, card and fabric handkerchief as a concept presentation detail.
7. Our Story teaser.
8. Footer with navigation and clearly identified demonstration/policy placeholders where needed.

Working copy for layout only:
- Eyebrow: `THE ART OF PRESENCE`
- Heading: `A quieter kind of beauty.`
- Support: `Considered essentials for a personal beauty ritual.`
- CTA: `EXPLORE THE COLLECTION`

### 6.2 Shop `/shop`
**Goal:** compare three products without unnecessary controls.

- Title `THE COLLECTION` plus one short introduction.
- Three consistent cards: product image, product name, concise factual descriptor, demo price field, and `VIEW PRODUCT` link.
- No filters, sorting or category taxonomy.
- Do not use quick-add while variants/specifications remain undefined.

### 6.3 Product detail `/products/:slug`
**Desktop:** image gallery on the left; product name, concise description, clearly identified demo price, applicable options, quantity, Add to Bag and information groups on the right.

**Mobile:** swipeable gallery first; product name and demo price; short description; applicable options; quantity and prominent Add to Bag; details below. A sticky bottom action is optional but must not obscure content or keyboard focus.

Information groups:
- `PRODUCT DETAILS`
- `HOW TO USE`
- `CARE & NOTES`

Only add an ingredients section when credible concept content is deliberately written. Do not invent formulas, ingredients, efficacy, wear time, ratings, reviews or stock status. Do not show a variant selector for products without variants.

### 6.4 Our Story `/our-story`
**Goal:** communicate brand philosophy and inspiration without unsupported historical storytelling.

Sections:
1. Opening line about presence, proportion and personal ritual.
2. Brand idea / quiet confidence.
3. Design principles: architecture, restraint, material, proportion.
4. Carefully worded inspiration note about the name Tisethor and Egyptian architectural language.
5. CTA to the collection.

Do not state she was a queen or princess unless the exact claim is verified from a reliable historical source. Do not claim direct historical continuity.

### 6.5 Bag `/bag`
**Populated state:** product thumbnail, name, configured option if relevant, quantity control, remove action, demo price, subtotal, demo shipping note only if shown, total, `CONTINUE SHOPPING`, `PROCEED TO CHECKOUT`.

**Empty state:** clear message and `EXPLORE THE COLLECTION` action. The empty and populated states are mutually exclusive.

Use a dedicated Bag page as the primary review location. Do not create both a complex bag drawer and a duplicate bag page.

### 6.6 Checkout `/checkout`
**Goal:** demonstrate a simple and transparent frontend-only checkout.

- Contact information (email).
- Delivery details (name, address, city and postal code as sample fields).
- Order summary.
- A clearly labelled demo-payment explanation, e.g. `DEMO CHECKOUT — NO PAYMENT WILL BE COLLECTED`.
- `PLACE DEMO ORDER`.

No account creation and no card details. Inputs have persistent labels, clear required/optional status, inline validation and a visible error summary when useful. Do not imply real fulfilment.

### 6.7 Order Confirmation `/order-confirmation`
- Clear success state.
- Illustrative reference such as `TS-DEMO-001` clearly labelled as a demo reference.
- Summary of the demonstration items and amount.
- Explicit statement: `This is a frontend simulation. No real order was placed.`
- Return-to-collection action.

## 7. Responsive behavior

Review at:
- Desktop: 1440 px reference.
- Tablet: 768 px reference.
- Mobile: 390 px reference.

Desktop may use split editorial layouts and spacious galleries. Tablet reduces decorative columns before reducing type size. Mobile uses a compact header, simple menu, stacked content, swipeable galleries, full-width primary actions and large touch targets. No important function may depend on hover.

## 8. Component inventory and states

| Component | Required states / behavior |
|---|---|
| Header | default, scrolled, mobile menu closed/open; bag count updates |
| Mobile menu | closed/open; close with button and Escape; links navigate |
| Temple intro | playing, skipped, completed, reduced-motion/static |
| Product card | default, hover/focus; full card or explicit link opens product |
| Product gallery | selected image, previous/next, mobile swipe, accessible image descriptions |
| Option selector | absent when no variants; selected/unselected only when variants exist |
| Quantity control | decrement, increment, minimum one, disabled decrement at one |
| Add to Bag | idle, success confirmation, error; bag count updates |
| Bag item | quantity changed, removed; totals recalculate |
| Bag page | populated / empty |
| Form field | default, focus, invalid, valid, disabled; persistent label |
| Checkout | incomplete, validation error, ready, simulated completion |
| Accordion | collapsed/expanded; keyboard operable |
| Toast/status message | announced to assistive technology; dismisses without hiding necessary info |
| Footer | internal navigation and clearly marked placeholder destinations |

**Decision:** use a confirmation toast after Add to Bag and keep `/bag` as the primary detailed review page. No separate mini-cart drawer in the first version.

## 9. Interaction rules

- Every visible control must have a defined action.
- Primary CTA: high contrast and one clear meaning per screen.
- Add to Bag: prevent duplicate rapid submissions while feedback is displayed; show success and update bag count.
- Quantity decrement cannot take the count below one; removal is a separate action.
- Checkout errors identify the field and explain how to fix it.
- Demo checkout must never imply successful real payment.
- Use client-side state only; refresh persistence is an implementation choice to be documented when coding.

## 10. Accessibility baseline

Target WCAG 2.2 AA during design and implementation:
- Full keyboard access and visible focus.
- Sufficient text/control contrast; metallic silver is not used for small low-contrast body text.
- Semantic headings, landmarks, buttons, links and form labels.
- Useful alt text for informative product imagery; decorative architecture is hidden from assistive technology.
- Accessible status messages for bag updates and form results.
- Reduced-motion support and skippable intro.
- Touch targets and spacing suitable for mobile.
- Focus must not be hidden behind sticky actions or menus.

## 11. Low-fidelity wireframe deliverables

- `TISETHOR_UI_UX_Desktop_Wireframes_v0.2.svg/png`
- `TISETHOR_UI_UX_Mobile_Wireframes_v0.2.svg/png`

The screens cover Home, Shop, Product Detail, Our Story, populated Bag, Empty Bag, Checkout and Order Confirmation. Product photos, content, final copy, exact pricing and final identity assets are intentionally not approved by these wireframes.

## 12. Phase gates and next work

### UI/UX definition gate — ready when
- Sitemap and primary journeys are stable.
- All seven page wireframes exist for desktop and mobile.
- Empty/populated bag and checkout success/error states are documented.
- Temple intro skip and reduced-motion paths are defined.
- Every visible control has a defined behavior.

### Next: Visual identity application / high-fidelity UI
1. Finalize the logo and identity assets as separate vector artwork; do not use generated mockup text as the logo source.
2. Define a type scale, spacing scale, grid, buttons, fields, cards, borders, icon rules and image treatment.
3. Apply the visual identity to Home and Product Detail first, then Shop, Story, Bag, Checkout and Confirmation.
4. Review 1440, 768 and 390 px layouts.
5. Prototype the temple intro, navigation, gallery, add-to-bag, bag editing and demo checkout.
6. Run accessibility and responsive checks before frontend handoff.

**Current status:** Strategy closed for the portfolio/frontend scope. Sitemap and flows defined. Low-fidelity desktop/mobile wireframes completed as v0.2. High-fidelity UI has not started and no page design should yet be described as final.
