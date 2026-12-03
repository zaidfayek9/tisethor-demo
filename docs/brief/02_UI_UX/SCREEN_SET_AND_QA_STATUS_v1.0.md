# TISETHOR — UI/UX Screen Set & Handoff Status v1.0

## Desktop and mobile high-fidelity concept screens

| Route / State | Desktop | Mobile |
|---|---|---|
| Home | Existing pilot v0.1 | Existing pilot v0.1 |
| Shop / Collection | v0.1 | v0.1 |
| Product Detail (Eyeliner template) | Existing pilot v0.1 | Existing pilot v0.1 |
| Our Story | v0.1 | v0.1 |
| Bag — Populated | v0.1 | v0.1 |
| Bag — Empty | v0.1 | v0.1 |
| Checkout — Demo | v0.1 | v0.1 |
| Order Confirmation — Demo | v0.1 | v0.1 |

The three product detail routes share the same page template. Product-specific imagery and product facts must be supplied as data. Do not invent claims or options. Only show variant controls when a configured product actually has variants.

## UX interactions required for implementation

- Header navigation: `SHOP`, `OUR STORY`, `BAG` with dynamic count.
- Mobile menu: open/closed; close button and Escape support.
- Temple intro: playing, skipped, completed, and reduced-motion/static states; do not replay on every route.
- Product gallery: selected image; previous/next; mobile swipe; meaningful alt text.
- Add to Bag: update count and announce confirmation; prevent repeated rapid activation.
- Quantity: increment/decrement, minimum one; removal is separate.
- Bag page: populated and empty states; totals recalculate after quantity or removal changes.
- Checkout: persistent labels, inline errors, demo-only payment explanation, no card details.
- Order confirmation: simulated reference and explicit notice that no real order was placed.
- Accordions: keyboard accessible and announce expanded/collapsed state.

## Responsive reference sizes

- Desktop: 1440 px
- Tablet: 768 px
- Mobile: 390 px

The provided screen set covers desktop and mobile. Tablet is an implementation requirement and should be validated between these breakpoints; do not simply scale desktop down.

## Design QA before implementation sign-off

1. Confirm consistent header/footer/navigation across routes.
2. Check that bag counts, quantities and totals are coherent.
3. Confirm empty/populated bag paths and demo checkout success/error paths.
4. Confirm no unsupported product claims or invented ingredient lists.
5. Confirm all customer-facing words are English.
6. Ensure the temple animation has a clear skip and reduced-motion path.
7. Check keyboard focus, contrast, form labels, focus visibility and status announcements (target WCAG 2.2 AA).
8. Keep final identity artwork separate from generated mockup typography. Use source SVG for explorations only until the logo is approved.

## Current gate

High-fidelity concepts now cover the main page types and states in desktop and mobile. This is a complete first design pass, not a fully validated prototype. Remaining before UI/UX closure: final identity approval, tablet QA, interaction prototype, content QA, accessibility and responsive review.
