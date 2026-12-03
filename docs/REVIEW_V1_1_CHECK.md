# Check of TISETHOR_Final_Review_and_Plan_v1.1 against the build

| Point | Status | Note |
|---|---|---|
| 2.1 Contrast, split grey | Covered, tidied | Contrast numbers in the review verified. Build uses --grey-text #5F5E5C (5.15 to 6.15:1 on Ivory, Warm Stone, Paper) for text on light, and #92918F only on dark. Silver is no longer used for text. |
| 2.2 Price from data | Covered, value open | Price is data-driven and shown with the number on Shop, Home, Product and Bag. Values are $18 / $22 / $20, the review proposes $24 / $28 / $26. Owner decision. |
| 2.3 Contact removed | Not applicable | Build has no Contact link. |
| 2.4 Footer spacing and mobile Bag | Fixed | Footer has Shop, Our Story, Bag plus demo line. Desktop gap 32 px. Mobile gaps now 16 px. |
| 2.5 24 px under ADD TO BAG | Fixed | 24 px now. |
| 2.5 No fake gallery images | Fixed | Earlier build had 3 re-framed views per product. Now one image, no arrows or thumbnails. |
| 2.5 No variant selector | Covered | None. |
| 2.6 MENU glyph | Fixed | SVG icon plus visible label, aria-expanded, no text glyph. |
| 3 Keep as is | Covered | Scope, palette, fonts, 9 routes, intro behaviour. |
| 4 Stack and bag state | Covered, one difference | Same stack. Bag uses sessionStorage, review mentions localStorage. |
| 5 Tests | Covered | See QA_REPORT.md. |
| 6 Placeholders | Covered | See PLACEHOLDERS_AND_OPEN_ITEMS.md. |
| 7 Fonts licence | Checked | @fontsource packages declare OFL-1.1 in package.json. Confirm on the original pages before publishing. |
