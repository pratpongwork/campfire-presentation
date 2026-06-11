# Campfire Presentation

A dark-themed presentation slide deck introducing [Campfire by 37signals](https://once.com/campfire) — a self-hosted team chat you install once and own forever. Includes a live-demo section backed by a real instance at [demo-campfire.onbananacoding.com](https://demo-campfire.onbananacoding.com).

## Slides

1. **Hero** — Introducing Campfire
2. **The Problem** — A team-chat invoice that repeats every month, forever
3. **Solution** — What is Campfire?
4. **Comparison** — Campfire vs Microsoft Teams (wins and honest limitations)
5. **TCO** — 50 people × 3 years: Teams $10,800–22,500 vs Campfire < $450
6. **Use Cases** — Primary Chat as the lead case + five more fits
7. **System Requirements** — Scaling specs
8. **Tech Stack** — Rails + SQLite + Redis/Resque, drawn as the single Docker container it ships in
9. **Installation** — One command setup, with copy-to-clipboard
10. **Live Demo** — QR code to join the live instance from the audience's phones
11. **Open Source** — Timeline: $299 (ONCE, Jan 2024) → MIT (Aug 2025) → free today
12. **Get Started** — CTA
13. **Thank You / Q&A** — Contact + demo QR again

## Structure

```
campfire/
├── index.html   # Slide markup + inline SVG icon sprite (no CDN dependency)
├── style.css    # All styles (design tokens, layouts, staged reveals)
├── script.js    # Navigation, hash persistence, swipe, clipboard
└── README.md
```

The deck is fully self-contained: system fonts, inline SVG icons, and an inline SVG favicon. It works offline / air-gapped — just like the product it presents.

## Usage

Open `index.html` in any browser. Navigate with:

- `←` / `→` arrow keys or spacebar
- Swipe left/right on touch devices
- Click the dots or arrows in the nav bar
- `Home` / `End` to jump to first/last slide
- `F` to toggle fullscreen

The current slide is kept in the URL hash (`#5`), so a refresh — or sharing a link — lands on the same slide.

## Accessibility

- High-contrast, projector-first typography (no body text below 12px)
- `prefers-reduced-motion` respected throughout
- Inactive slides are `aria-hidden` + `inert`; nav controls are labeled; the slide counter is a live region

## Author

Pratpong Muaengwong · pratpong@bananacoding.com
