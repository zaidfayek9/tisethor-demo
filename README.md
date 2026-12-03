# TISETHOR frontend (concept)

Fictional cosmetics brand. Frontend-only e-commerce simulation: no backend, no payment, no real orders. English-only UI.

Stack: React + TypeScript + Vite, React Router (added in step 2), plain CSS with design tokens.

## Run
    npm install
    npm run dev      # dev server
    npm run build    # type-check and production build
    npm run preview  # serve the build

## Layout
- docs/brief: the supplied brief (strategy, UX spec, design system), reference only
- docs/design-reference: supplied SVG wireframes and hi-fi screens, reference only
- src/assets/explorations-not-final: logo explorations, NOT approved artwork
- src/{components,pages,data,state,styles}: implementation, filled step by step

## Route map
| Route | Page | Notes |
|---|---|---|
| / | Home | Temple intro (once per session, skippable) |
| /shop | The Collection | 3 product cards |
| /products/:slug | Product detail | One shared template, data-driven. Unknown slug shows 404 |
| /our-story | Our Story | |
| /bag | Bag | Empty and populated states |
| /checkout | Demo checkout | Empty bag redirects to /bag |
| /order-confirmation | Demo confirmation | Direct visit with no order shows a "no demo order" state |

## State and data
- src/data/products.ts: typed demo products (name, descriptor, demo price, copy). No variants, so no option selector.
- src/state/bag.tsx: React context. Lines {slug, qty}, add / setQty (1 to 99) / remove / clear / placeOrder. Persisted in sessionStorage (refresh keeps the bag, closing the tab clears it). The order reference is the fixed string TS-DEMO-001.
- No data leaves the browser. Checkout form values are held in component state only and are never stored or sent.

## Tests
    npm run build
    node qa/serve.mjs &        # local check only: serves dist at / (build with base "/" for this)
    node qa/qa.mjs             # Playwright flow, keyboard, axe (WCAG 2.2 A/AA), responsive checks
Results and screenshots: docs/QA_REPORT.md.
