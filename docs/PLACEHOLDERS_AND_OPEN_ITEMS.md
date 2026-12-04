# Placeholders, deviations and unfinished work

## Placeholders
- Product visuals: AI-generated concept photographs (3 eyeliner, 2 lip crayon, 3 mascara images), labelled on each product page as concept imagery, not manufactured products. Not approved product design or photography; replace with real photography before any launch.
- Keepsake imagery on home (open and closed presentation box, embroidered handkerchief): AI-generated concept imagery, labelled in copy as a concept not available to order.
- Lip crayon and keepsake box motion: short, slow, once per page view, built from the generated images; both are hidden or static with prefers-reduced-motion. Need design approval. The lip crayon image shows a lipstick bullet, which does not match the name "Lip Crayon"; confirm with the owner.
- Home hero photograph: AI-generated concept imagery, produced by the project owner in ChatGPT. The women and products are not real; the products shown are not the final designs. Labelled on the page as "Concept imagery. Not real people or products." Replace with a real shoot before any real launch.
- Demo prices: $18 / $22 / $20, labelled "demo price". Chosen here, not from the brief.
- Logo: text wordmark in EB Garamond. Logo explorations are in src/assets/explorations-not-final and are not used.
- Copy: home, shop, story and product wording is working copy. Tagline OWN YOUR PRESENCE is not copy-approved.
- Product details / how to use / care: concept notes only. No formulas, ingredients, shades, reviews, ratings or stock.
- Footer links are internal only; there are no policy pages.

## Deviations and decisions the brief left open
- No variant selector (no variants are defined).
- Bag persistence: sessionStorage. Order reference fixed as TS-DEMO-001.
- Checkout with empty bag redirects to /bag; confirmation with no order shows an explanation.
- Temple intro is an original abstract composition (stepped base, piers, lintel, arched entrance), not a named temple.
- Hi-fi concepts were used as layout references, not pixel-matched.

## Unfinished / not verified
- Final logo, product imagery and motion design need review and approval.
- No screen-reader or real-device testing; Chromium only.
- Swipe on the gallery is implemented but not exercised by automated tests.
- Source images are about 1280 px wide and are not upscaled; they may look soft on large high-density screens.
- Not published anywhere. No repo remote, no hosting.
