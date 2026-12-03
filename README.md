# Bhuvee Events & Décor: website

A one-page site for an all-in-one event planning and décor studio (weddings, birthday parties, corporate events). It also works as the proposal and portfolio. It is plain static HTML/CSS/JS with no build step, so it runs from the file system or GitHub Pages as it is.

## Structure

```
index.html                      the website (all sections)
assets/css/site.css             styles: mobile-first, desktop layout from 1100px
assets/js/site.js               portfolio filters, budget estimator, enquiry form, mobile menu
assets/brand/                   outlined logo files (SVG): ivory and plum lockups, gold and ivory monogram, favicon
assets/illustrations/           11 vector scenes (SVG): hero moongate, 3 service scenes, centrepiece, 6 portfolio styles
assets/pdf/                     the same logo files and scenes as PDF (logos fully vector; blur effects rasterised)
entry-1.html / entry-1-detail.html   contest boards (hero view and presentation board)
pages/, shots/                  rendered PNGs of each section and the device captures
```

## Sections

Hero · Services (weddings, birthdays, corporate) · 6-step planning process (concept, budget, venue, vendors, décor & florals, setup & event day) · Décor studio with floral recipe · Portfolio of 6 signature styles with filters · Packages and a live budget estimator · Planning timeline · Vendor network and communication promise · Enquiry form · Footer.

## Brand

- Colours: Plum night `#2C1729`, Champagne `#CDA766`, Blush `#E8C3B9`, Rosewood `#B4706A`, Ivory `#FBF6EF`, Eucalyptus `#90A487`
- Fonts (free, Google Fonts): **Cormorant Garamond** 500/600 and italic for display; **Jost** 300–600 for interface text, prices and figures

## Editing

- Text, prices and contact details are in `index.html`. The budget estimator's per-guest rates and category splits are at the top of `assets/js/site.js` (`RATE`, `TIER`, `SPLIT`).
- To use real event photos, replace any `<img src="assets/illustrations/...svg">` with your JPG or WebP. The cards keep the 600×440 ratio with `object-fit: cover`.
- To use your existing card logo, replace `assets/brand/bhuvee-logo-ivory.svg` (header and footer).
- The enquiry form shows a thank-you message. To receive submissions, point it at Formspree, Netlify Forms or your CRM by adding an `action` and removing the `preventDefault` in `site.js`.

## Deploy

Push the folder to a GitHub repository and enable Pages (root). No server or build is needed.
