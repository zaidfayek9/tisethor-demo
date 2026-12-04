# TISETHOR QA report

Automated run: 117 checks, 117 pass, 0 page or console errors (Playwright + axe-core, Chromium).

## Responsive (1440 / 768 / 390)
- Every route rendered at all three widths with no horizontal overflow (/, /shop, 3 product pages, /our-story, /bag, /checkout, /order-confirmation, 404).
- 768 is a designed tablet layout: home cards stay in one row, two-column pages stack, story principles go 2 by 2.
- Mobile: menu button, full-width primary actions, 44 px minimum touch targets (menu button, quantity buttons checked).

## Functional flows
- Add to Bag updates the count, shows a status toast, and blocks rapid repeat clicks for 1.2 s.
- Quantity never drops below 1 (decrement disabled at 1); Remove is separate; totals recalculate (checked 2 x $22 + $20 = $64, then $86).
- Bag persists across routes and refresh (sessionStorage); empty and populated states are exclusive.
- Checkout: empty bag redirects to /bag; submit with empty fields shows an error summary (focused) and 5 inline errors; bad email message checked; no card fields exist; valid sample data goes to confirmation; bag is cleared after the demo order.
- Confirmation states "This is a frontend simulation. No real order was placed." and shows TS-DEMO-001 as a demo reference.
- Product galleries: eyeliner 3 photos, lip crayon 2, mascara 3. Arrows, counter and thumbnails select images (checked on lip crayon; thumb count checked on eyeliner). The gallery stage uses the page surface colour, with one image area per page.
- Lip crayon motion plays inside the gallery stage and returns to the front photo. The two keepsake tiles on home (full keepsake set and handkerchief) are static, side by side (a box reveal was tried and dropped because the two photographs do not match). With prefers-reduced-motion the lip crayon overlay is absent (checked). Lip crayon motion frames were checked by screenshot, not by a person watching it live.

## Accessibility
- axe-core WCAG 2.0/2.1/2.2 A and AA rules: 0 violations on all routes at 1440 and 390, including populated bag and checkout with errors. First run found grey eyebrow and price captions below 4.5:1; fixed by darkening to #5F5E5C.
- Keyboard: skip link is first Tab stop and moves focus to main; ADD TO BAG reachable by Tab and Enter works; accordions toggle by keyboard; focus ring is a visible 2 px outline; mobile menu closes on Escape and returns focus to the button.
- Landmarks, one h1 per page, labelled form fields with persistent labels, aria-invalid and described-by errors, status messages via a polite live region.
- Not done by a person: screen reader pass (VoiceOver / NVDA), real-device touch test, and checking other browsers (only Chromium was run).

## Reduced motion
- With prefers-reduced-motion the temple intro shows the finished temple statically, then a short fade after 1.8 s; skip works. Animation name is none (checked).

## Temple intro
- Skip button (focused on load), Escape, auto-end at 6 s, once per session, only mounts on Home.

## Review v1.1 follow-up
See docs/REVIEW_V1_1_CHECK.md.
