---
name: Campfire Presentation
description: A dark, fire-lit slide deck introducing Campfire — warm, credible, effortless.
colors:
  ember-orange: "#FF6B35"
  firefly-teal: "#4ECDC4"
  signal-yellow: "#FFE66D"
  signal-red: "#FF4757"
  night-sky: "#0D0D1A"
  midnight: "#1A1A2E"
  embers-surface: "#131929"
  moonlight: "#E8E8F0"
  ash-violet: "#8888A8"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "clamp(2.375rem, 5.2vw, 4.625rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "clamp(1.5rem, 3.2vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "clamp(0.875rem, 1.4vw, 1.0625rem)"
    fontWeight: 600
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "clamp(0.75rem, 1.1vw, 0.875rem)"
    lineHeight: 1.75
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 700
    letterSpacing: "0.36em"
  mono:
    fontFamily: "'SF Mono', 'Fira Code', 'Courier New', monospace"
    fontSize: "clamp(0.875rem, 1.7vw, 1.1875rem)"
rounded:
  pill: "50px"
  xl: "20px"
  lg: "14px"
  md: "10px"
  sm: "4px"
spacing:
  gap-sm: "14px"
  gap-md: "16px"
  gap-lg: "22px"
  card-pad: "22px 24px"
components:
  button-cta:
    backgroundColor: "{colors.ember-orange}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "14px 34px"
  card:
    backgroundColor: "{colors.embers-surface}"
    textColor: "{colors.moonlight}"
    rounded: "{rounded.xl}"
    padding: "{spacing.card-pad}"
  badge:
    backgroundColor: "#FF6B3517"
    textColor: "{colors.ember-orange}"
    rounded: "{rounded.pill}"
    padding: "5px 16px"
  icon-tile:
    backgroundColor: "#FF6B351A"
    textColor: "{colors.ember-orange}"
    rounded: "{rounded.md}"
    size: "38px"
  code-block:
    backgroundColor: "#080C14"
    textColor: "{colors.firefly-teal}"
    rounded: "{rounded.lg}"
    padding: "20px 28px"
---

# Design System: Campfire Presentation

## 1. Overview

**Creative North Star: "The Night Campfire"**

The screen is a dark night sky; the content glows like people gathered around a
fire. Every slide tells one story to a circle of listeners — warm where it
matters (the ember-orange focal point), calm everywhere else (deep
blue-violet darks that recede). The deck is presented live on projectors and
screen shares, so the system is built for the back row: huge type, high
contrast, one idea per fold.

This system explicitly rejects boring corporate slide templates (white
backgrounds, long bullet lists, dense paragraphs) and cookie-cutter SaaS
landing aesthetics (loud gradients, glassmorphism, inflated hero metrics).
Credibility comes from real artifacts — terminal commands, real prices, a
scannable QR to a live server — never from decoration.

**Key Characteristics:**
- Dark-drenched ground with a single warm focal flame per slide
- Projector-first legibility: large fluid type, ≥4.5:1 body contrast
- Evidence over ornament: code blocks, tables, QR codes are first-class citizens
- Soft, confident shapes — big radii, hairline borders, gentle lift on hover
- Plain HTML/CSS/JS; no build step, no framework

## 2. Colors: The Night Campfire Palette

A dark drench carries the scene; fire and fireflies provide the only light.

### Primary
- **Ember Orange** (#FF6B35): the fire itself. Carries the brand on every
  slide — the slide label, the hero flame icon, key highlighted words in
  headings, icon tiles, the CTA. Used at full strength sparingly; most often
  as a 9–18% alpha tint for icon-tile fills and borders.

### Secondary
- **Firefly Teal** (#4ECDC4): the color of proof. Marks wins in comparison
  tables, terminal/code text, checkmarks, and the demo URL. It says "this is
  real and verifiable" — never decoration.

### Tertiary
- **Signal Yellow** (#FFE66D): caveats and warnings (e.g. "Self-managed" in
  comparisons). Rare by design.
- **Signal Red** (#FF4757): costs, problems, and "no" marks. Appears mainly
  on the Problem slide and the losing column of tables.

### Neutral
- **Night Sky** (#0D0D1A): the body background — the darkness around the fire.
- **Midnight** (#1A1A2E): a step up from Night Sky for dark-on-dark accents.
- **Embers Surface** (#131929): card and container fill, usually as a subtle
  gradient toward near-black with a 7%-white hairline border.
- **Moonlight** (#E8E8F0): primary text. Headings and emphasized values.
- **Ash Violet** (#8888A8): supporting text — descriptions, table cells,
  subtitles. Never used for text smaller than 12px on tinted surfaces.

### Named Rules
**The Single Flame Rule.** One Ember Orange focal point per slide. Orange
covers at most ~10% of any slide; its rarity is what makes it read as fire.

**The Firefly Rule.** Firefly Teal appears only on evidence: code, terminal
output, verified wins, live links. If it isn't proof, it isn't teal.

## 3. Typography

**Display Font:** System sans (-apple-system, BlinkMacSystemFont, Segoe UI)
**Body Font:** Same family, lighter weights
**Label/Mono Font:** SF Mono (with Fira Code, Courier New fallbacks)

**Character:** The native system stack at heavy weights — fast, unpretentious,
and invisible as a choice, which suits a deck that argues for boring,
dependable technology. Contrast comes entirely from scale and weight
(800-weight display vs 400-weight body), not from a second family. Mono is
reserved for things you could actually type into a terminal.

### Hierarchy
All type is set in rem (em for tracking) so it scales with the user's browser
font-size preference; px equivalents below assume the 16px default root.
- **Display** (800, clamp(2.375rem → 4.625rem) ≈ 38–74px, 1.08): slide-opening
  statements on Hero / CTA / Thank You slides. Tight -0.02em tracking.
- **Headline** (700, clamp(1.5rem → 3rem) ≈ 24–48px, 1.15): the one-line claim
  of every content slide, with a single Ember Orange highlighted phrase.
- **Title** (600, clamp(0.875rem → 1.0625rem) ≈ 14–17px): card and list-item
  headings.
- **Body** (400, clamp(0.75rem → 0.875rem) ≈ 12–14px, 1.75): supporting copy in
  Ash Violet; short blocks only — this is a deck, not an article.
- **Label** (700, 0.6875rem ≈ 11px, 0.36em tracking, UPPERCASE): the slide
  label in Ember Orange that opens each slide ("THE PROBLEM", "LIVE DEMO").
- **Mono** (clamp(0.875rem → 1.1875rem) ≈ 14–19px): install commands, URLs,
  inline `code`.

### Named Rules
**The Back Row Rule.** If the back row can't read it on a projector, it
doesn't ship. No body text below 12px; key numbers get Display or Headline
scale.

**The Slide Label System.** Every slide opens with exactly one uppercase
tracked label in Ember Orange. It is the deck's table of contents spoken
aloud — a deliberate, named cadence, used once per slide and never elsewhere.

## 4. Elevation

Light, not height, conveys depth. The system is mostly flat: cards separate
from the background with a near-black gradient fill and a 7%-white hairline
border, plus a soft ambient shadow (0 2px 20px rgba(0,0,0,0.3)). Glow is the
true elevation axis: the closer an element is to the fire — hero icon, QR
card, CTA button — the more it glows.

### Shadow Vocabulary
- **Ambient rest** (`box-shadow: 0 2px 20px rgba(0,0,0,0.3)`): default card
  separation from the night ground.
- **Hover lift** (`translateY(-2px..-3px)` + stronger glow): reserved for
  genuinely interactive elements (CTA button, demo URL, nav controls).
  Static cards never react to the cursor — a lift on something unclickable
  is a false affordance, especially on screen shares.
- **Ember glow** (`0 0 80px rgba(255,107,53,0.18)` and stronger variants):
  the focal-point treatment. Hero flame icon, CTA button, QR card.
- **Firefly glow** (`0 0 44px rgba(78,205,196,0.1)`): the winning column /
  winning card in comparisons.

### Named Rules
**The Glow Is the Fire Rule.** Glow marks the single most important element
on a slide and nothing else. Two glowing elements on one slide means neither
is the point.

## 5. Components

### Buttons
- **Shape:** Full pill (50px radius)
- **Primary (CTA):** Ember Orange → lighter orange gradient fill, white 700
  text, 14px 34px padding, ember glow shadow. Exactly one per deck — the
  closing CTA.
- **Hover / Focus:** -3px lift with stronger glow, 0.2s ease.
- **Utility (nav / copy):** quiet ghost buttons — transparent fill, Ash
  Violet icon, orange tint on hover.

### Chips (Badges)
- **Style:** Ember Orange text on a 9% orange tint, 1px 22%-orange border,
  full pill, 12px 600 text with a leading icon.
- **State:** Static. Used for facts (version, license, savings); never
  interactive.

### Cards / Containers
- **Corner Style:** Generously curved (20px)
- **Background:** Embers Surface as a 145° gradient toward near-black
- **Shadow Strategy:** Ambient rest, always; cards are static and never
  lift or restyle on hover (see Elevation)
- **Border:** 1px rgba(255,255,255,0.07) hairline; teal-tinted when the
  card is "the winner"
- **Internal Padding:** 22–28px

### Inputs / Fields
None. The deck has no form inputs; the only text-entry affordance is the
copy-to-clipboard button on code blocks.

### Navigation
- Fixed bottom-center pill with backdrop blur (one of only two blur uses;
  functional, not decorative), holding ghost arrow buttons, progress dots
  (active dot stretches into a 20px orange bar), and a tabular-nums counter.
- Keyboard-first: ←/→/space/Home/End. A 2px orange progress bar runs along
  the top viewport edge.

### Code Block (signature component)
The deck's credibility anchor. Near-black (#080C14) field, 14px radius,
Firefly Teal mono text with a dimmed orange `$` prompt, hairline top
shine, and a ghost copy button that confirms with a teal "Copied!" state.
URLs reuse this treatment as a pill (the demo-url component).

### QR Card (signature component)
Pure white rounded card (the brightest object in the deck — deliberately, so
it reads as scannable) with an ember glow, holding an inline SVG QR code and
a one-line hint. White is reserved for this component alone.

## 6. Do's and Don'ts

### Do:
- **Do** keep one Ember Orange focal point per slide (The Single Flame Rule);
  highlight exactly one phrase per headline.
- **Do** pair color with icons in tables (check/cross/warning) so meaning
  survives color blindness and washed-out projectors.
- **Do** use real artifacts as visuals: code blocks, tables with cited
  prices, QR codes. Evidence is the imagery of this deck.
- **Do** keep body text at ≥4.5:1 contrast against Night Sky; bump Ash Violet
  toward Moonlight whenever copy runs longer than two lines.
- **Do** respect `prefers-reduced-motion`: float/pulse loops and slide
  transitions need a reduced alternative.

### Don't:
- **Don't** drift toward boring corporate slide templates — white
  backgrounds, long bullet lists, paragraph walls (PRODUCT.md
  anti-reference, verbatim).
- **Don't** import cookie-cutter SaaS landing aesthetics: loud gradients,
  glassmorphism cards, inflated hero metrics, startup-pitch urgency
  (PRODUCT.md anti-reference, verbatim).
- **Don't** use gradient text (`background-clip: text`), colored side-stripe
  borders, or decorative blur. The nav pill's functional backdrop blur is
  the only sanctioned blur.
- **Don't** add a second glowing element to a slide that already has one.
- **Don't** use white fills anywhere except the QR card.
- **Don't** hard-sell. The single CTA is an invitation; everything before it
  informs. If a slide pressures instead of demonstrates, rewrite it.
