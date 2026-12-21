# Lifeplanner landing page: design contract

Skeleton: `ia-contract.json`. Brand: `~/.design-memory/Lifeplanner/chosen_style.json` (Ruby's A1 board blended with Lamplit;
a recorded exception to HARD RULE 10, marked `vibecode-ok: Ruby's A1 board (brand owner, 21 Dec 2026)` in the CSS).

## 1. Concept
A quiet morning room lit from a window up and to the left: the day's plan lies in the light, and the Bloom opens as you
read. Pacing and motion follow the Ironhill-style grunks-tavern (GMW) home; colours, type and art are Lifeplanner's own.

## 2. Signature device: the Bloom opens
The four-petal mark is drawn as four separate petals. It propagates to:
1. the hero: the petals open from a closed bud on load (staggered, 700 ms, expressive band);
2. the pinned statement: the mark turns a quarter as the words fill in;
3. the header mark and the favicon (resting state);
4. the lit lilac field (privacy), whose light comes from the same upper-left window.

Supporting: real screens on raised Lamplit surfaces at small angles with a lilac pool under the lit one; the
statement's words fill from a ghost to ink; the giant wordmark closes the page.

## 3. Colour and type
Tokens copied from the web app (`web/src/app.css`, Palette.swift): canvas F3EFE7, card FFFDF9, ink 3B2922, wine 71182F,
lilac EEE9F5 with lilac ink 5D4B80; dark: canvas 1C1517, card 272022, ink F3EDE6, rose E7B3BF. Never a large dark panel,
a pink wash or gradient text. Playfair Display (OFL, latin subset WOFF2, 31 kB) for display and headings, the system sans
for reading text at 18/1.55.

## 4. Motion
Canon tokens (Smooth preset). Scroll-driven CSS (`animation-timeline`) on transform and opacity; an IntersectionObserver
fallback reveals once; Lenis 1.3.30 eases the wheel on fine pointers outside WebKit (as on the GMW home). Reduced motion:
everything shown, words filled, nothing moves.
