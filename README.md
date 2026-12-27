# Alder Coffee & Bakehouse — Editorial Local Business Landing Page

A warm, light-mode, editorial landing page for a specialty coffee roastery and artisanal bakehouse, built from scratch with **pure HTML5, CSS3, and vanilla JavaScript** (no frameworks, no external libraries).

## Highlights

- **Light Editorial Aesthetic:** Warm off-white background (`#FAF7F2`), espresso ink typography, terracotta accents, and editorial serif/sans font pairing (`Cormorant Garamond` + `DM Sans`).
- **Interactive Menu Filter:** Filter drinks, seasonal specials, pastries, and whole beans by category with a live visible-item counter.
- **Accessible Gallery Lightbox:** Full-screen modal gallery supporting mouse clicks and keyboard controls (`Escape`, `ArrowLeft`, `ArrowRight`).
- **Direct WhatsApp Preordering:** Configurable one-click WhatsApp links for quick local orders without backend complexity.
- **Live Business Hours Indicator:** Displays real-time Open / Closed status in the utility bar.
- **Validated Catering Form:** Client-side validation with date constraints and accessible error messaging, ready for Formspree or any serverless endpoint.
- **Self-Contained Vector Artwork:** Custom lightweight SVG illustrations included locally for instant loading and zero broken links.

## Project Structure

```text
alder-coffee-landing-page/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── favicon.svg
│   ├── hero-pour-over.svg
│   ├── gallery-1.svg
│   ├── gallery-2.svg
│   ├── gallery-3.svg
│   └── gallery-4.svg
└── README.md
```

## How to Run Locally

Open `index.html` directly in your browser, or run a local static server:

```bash
python3 -m http.server 8000
```

## Deploy for Free (GitHub Pages / Netlify)

1. **GitHub Pages:** Upload to a public GitHub repository, open **Settings → Pages**, and deploy from the `main` branch (`/root`).
2. **Netlify:** Drag and drop the `alder-coffee-landing-page` folder into Netlify Drop.
