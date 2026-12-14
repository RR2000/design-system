# Explorations

Three visual directions for the design system, then Grafite v2: the chosen direction tried on every kind of site.

## Files

- `directions.html`: the three first directions (Quiete, Carta, Grafite) side by side. Open it in a browser (works from
  the file, no server). Each column has its own light/dark switch; the page also simulates protanopia and deuteranopia
  and reduced motion. Deep links: `directions.html#theme=dark&sim=protan&motion=reduced`.
- `grafite.html`: Grafite v2. Seven example screens of different products (dashboard, personal site, phone app, home
  heating, server status, webmail, login) built only from `tokens.css` and `base.css`, the mono rule, the four monospace
  candidates and the accent-per-app proposal. Deep links:
  `grafite.html#mono=space&accent=per-app&theme=dark&sim=deutan&motion=reduced`.
- `tokens.css`: Grafite tokens as CSS custom properties (generated, do not edit by hand).
- `base.css`: reset, type and the base components (`ds-*` classes), only `var(--...)` values.
- `tokens.mjs`: source of every token: colours per direction (light and dark), the semantic names, typography, space,
  radius, motion, and the accent layer proposal.
- `color.mjs`: WCAG contrast, OKLab distance and colour-vision simulation (Machado et al. 2009).
- `evaluate.mjs`: measurements behind the accent proposal.
- `build.mjs` / `build-grafite.mjs`: generate `directions.html` / `tokens.css` + `grafite.html`:
  `node explorations/build.mjs && node explorations/build-grafite.mjs`.
- `check.mjs`: WCAG 2.2 contrast check of every token pair the samples use (text 4.5:1; input borders, focus ring,
  icons 3:1) and of the accent layers: `node explorations/check.mjs` exits 1 on a failure.
- `fonts/`: self-hosted latin subsets, all under the SIL Open Font License (licence files next to them).

## Token names

Names are semantic and product-neutral, so any future site can use them: `color.bg.surface`, `color.text.muted`,
`color.accent`, `color.status.error.text`, `color.value.up`, `space.4`, `radius.card`, `font.family.mono`,
`motion.duration.short`. In CSS the dots become dashes: `var(--color-text-muted)`. A token never names a product
(no `money-green`, no `ha-tile`). Components are generic too (`ds-stat`, `ds-list`, `ds-media-card`, `ds-chip`,
`ds-empty`...): if a new screen needs something, it becomes a generic component, not a one-off style.

## Typography: where the mono goes

Three families: Space Grotesk for headings, Manrope for text, JetBrains Mono (`font.family.mono`) for figures and
technical values. The mono always has tabular figures and no ligatures (`ds-mono`, `ds-stat__value`).

Mono, yes:

- numbers that get compared or read digit by digit: totals, amounts, percentages, number columns in tables, chart axis
  ticks, dates and times in tables, timestamps;
- identifiers and technical values: masked IBAN, transaction ids, versions (`v1.2.0`), IP addresses, ports, hostnames,
  git hashes, file paths;
- `<code>`, `<kbd>`;
- `label-eyebrow`: small uppercase labels over a figure (SALDO, ENTRATE): mono, 12 px, letter-spacing 0.08em, muted
  colour (6.1:1 or more on every Grafite background, light and dark).

Mono, no: body text, headings, buttons, form labels, long sentences, numbers inside a sentence ("tra 3 giorni" stays in
the text font). Units after a figure (`€`, `°C`, `%`, `kWh`) use the text font (`ds-unit`): a mono space before them
looks like a gap.

Weights: 600 for big totals, 400 for tables and ids. JetBrains Mono has a dotted zero, so 0 and O never mix up.

## New site checklist

1. Copy `tokens.css`, `base.css` and `fonts/` (Manrope, Space Grotesk, JetBrains Mono and their licences).
2. In the page: `<link rel="stylesheet" href="tokens.css">` then `<link rel="stylesheet" href="base.css">`,
   `<html lang="...">`, `<meta name="viewport" content="width=device-width, initial-scale=1">`.
3. Theme: do nothing, it follows the system (`prefers-color-scheme`). Only a user switch sets `data-theme` on `<html>`.
4. Build screens from the base components (`ds-card`, `ds-stat`, `ds-btn`, `ds-chip`, `ds-badge`, `ds-table`,
   `ds-list`, `ds-media-card`, `ds-disclosure`, `ds-field`, `ds-alert`, `ds-empty`, `ds-prose`, `ds-chart`); new
   needs become new generic components here first.
5. Mono only where the rule above says; units in `ds-unit`.
6. States are always icon + word (+ tinted background), never colour alone; money up/down is arrow + sign + colour.
7. Motion only explains a change, 120-320 ms, and goes away with `prefers-reduced-motion`.
8. Check: `node explorations/check.mjs` for any new colour pair, keyboard focus visible on every control, targets of
   44 px, no horizontal scroll at 320 px.

## Proposal: an accent per site

Neutrals, type, radii and motion stay identical; only six tokens change (`color.accent`, `color.accent.hover`,
`color.accent.soft`, `color.accent.text`, `color.text.on-accent`, `color.focus`), selected with `data-accent` on
`<html>` (or on any container). Each accent must pass AA contrast and stay clear of the state colours the site shows:
OKLab distance of at least 15 with typical vision and at least 8 under simulated protanopia and deuteranopia. Three
pass: violet (family default; under protanopia/deuteranopia it reads as the blue of info and "up" values, so not on
sites where blue carries meaning), magenta and ink (neutral). Teal, amber, blue, raspberry and indigo were measured and
left out. This is a proposal to discuss, see the last section of `grafite.html`.

## Colour vision

Chart palettes were checked with a colour-vision-deficiency validator (OKLab distance under simulated protanopia and
deuteranopia, Machado et al. 2009, adjacent pairs): every palette passes in both themes. State and money colours sit on
the blue-orange axis and differ in lightness, and always come with an icon or arrow and a word.
