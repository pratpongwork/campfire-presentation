# Product

## Register

brand

## Users

External audiences — clients and people outside the company — watching the deck
presented live (projected on a screen or shared over video call) by Pratpong
(Banana Coding). They are not necessarily developers; some are decision-makers.
They experience the deck as a guided talk with a live demo (SSH into a real
server, audience joins the chat room via QR code), not as a self-serve page.

## Product Purpose

An educational presentation introducing Campfire by 37signals — a self-hosted,
MIT-licensed team chat. The goal is to inform, not to close a sale: the
audience should leave understanding what Campfire is, what it can do (chat,
bots, webhooks, integrations), and how trivially it runs — with cost framed
lightly, never as a hard-sell price war. Success is the audience scanning the
QR, joining the demo room, and remembering the capabilities.

## Brand Personality

Warm but professional. Campfire-warm (fire orange on a dark night sky),
developer-credible (real terminal commands, real server, real numbers), and
calm — it informs and demonstrates rather than pitches. Three words:
**warm, credible, effortless**.

## Anti-references

- **Boring corporate slide decks**: white-background PowerPoint templates,
  long bullet lists, logo in every corner, dense paragraphs read aloud.
- **Cookie-cutter SaaS landing aesthetics**: loud gradients, glassmorphism
  cards, inflated hero metrics, startup-pitch urgency.
- **Hard-sell tone**: pushy CTAs and pressure tactics conflict with the
  educational goal. The single CTA at the end is an invitation, not a close.

## Design Principles

1. **Back-row legible.** The deck lives on projectors and screen shares.
   Large type, high contrast against the dark ground, one idea per slide.
   If the back row can't read it, it doesn't ship.
2. **Show, don't sell.** Real commands, real prices with sources, a real
   server the audience can join. Claims are demonstrated (live demo, QR,
   `docker ps`) rather than asserted.
3. **Practice what you preach.** Campfire's pitch is radical simplicity —
   the deck must embody it. Plain HTML/CSS/JS, no build step, opens from a
   file. Every slide earns its place.
4. **Warmth carried by accent, not noise.** The campfire identity lives in
   the orange accent, the fire icon, and the copy's tone — not in decorative
   effects. The dark ground stays quiet so content glows.

## Accessibility & Inclusion

Primary requirement is projector/screen-share legibility: high contrast
(body text ≥ 4.5:1 against the dark background), generous type sizes, and
information never carried by color alone (comparison tables pair color with
icons). Keyboard navigation is first-class (arrows, space, Home/End). Full
WCAG AA conformance is not a stated requirement, but reduced-motion
alternatives should be respected where animation exists.
