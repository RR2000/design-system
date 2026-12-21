# design-system

One design language for a family of personal sites and apps: a personal site, a finance dashboard, a wardrobe phone
app, a webmail, the login pages, a homelab status page and Home Assistant.

The direction is **Grafite**: graphite neutrals, geometric and soft shapes (18 px cards, pill controls), Space Grotesk
for large titles, Manrope for text, JetBrains Mono for figures. The colours are **one plum accent** for every site; the
state colours (info, success, warning, error) and the money colours (up, down) sit apart from it, also for people with
colour-vision deficiencies. A site is recognised by its app icon and the monogram, not by its colour.

Open [`demo/index.html`](demo/index.html) in a browser (from the file, no server) to see seven screens of different
kinds of site built only from these tokens and components, in light and dark, with a protanopia / deuteranopia
simulation.

## What is here

```
src/tokens.mjs     the single source: every token, light and dark, plus the rules the checks apply
src/color.mjs      colour maths: WCAG contrast, OKLab / OKLCH, colour-vision simulation (Machado et al. 2009)
build.mjs          generates css/tokens.css, assets/mark.svg and demo/index.html from src/tokens.mjs
check.mjs          measures the tokens, exits 1 on any failure (CI runs it)
css/tokens.css     the tokens as CSS custom properties (generated, do not edit)
css/base.css       reset, type and the base components (ds-* classes), only var(--...) values
fonts/             Manrope, Space Grotesk, JetBrains Mono (latin subsets, SIL Open Font License next to each)
assets/mark.svg    the monogram, for favicons (follows light / dark)
demo/              the demo page and its generator
```

## How a site uses it

1. Pin a version: copy `css/`, `fonts/` and `assets/mark.svg` from a tagged commit (or add the repo as a git submodule
   at a tag). Update through a pull request, so no site changes look by surprise.
2. In the page, tokens first, then the components:

   ```html
   <html lang="it">
   <meta name="viewport" content="width=device-width, initial-scale=1">
   <link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
   <link rel="stylesheet" href="/css/tokens.css">
   <link rel="stylesheet" href="/css/base.css">
   ```

   `base.css` loads the fonts from `../fonts/`, so keep `css/` and `fonts/` side by side.
3. Theme: nothing to do, it follows the system (`prefers-color-scheme`). Only a user switch sets
   `data-theme="light"` or `data-theme="dark"` on `<html>`.
4. Build screens from the components (`ds-card`, `ds-stat`, `ds-btn`, `ds-chip`, `ds-badge`, `ds-table`, `ds-list`,
   `ds-media-card`, `ds-disclosure`, `ds-field`, `ds-alert`, `ds-empty`, `ds-prose`, `ds-chart`, `ds-mark`,
   `ds-appicon`, `ds-spinner`). For anything the site styles itself, use the token names, never a raw value:

   ```css
   .my-panel {
     background: var(--color-bg-surface);
     color: var(--color-text);
     border-radius: var(--radius-card);
     padding: var(--space-4);
   }
   .my-panel a { color: var(--color-accent-text); }
   ```

   A need the components do not cover becomes a generic component here first, never a one-off style in the site.
5. Sites that cannot load CSS (a native app, a theme file for a third-party app) take the values from
   `src/tokens.mjs`; a build target for them is added here when the first one needs it.

## Tokens

Names are semantic and product-neutral: they say what a value is for, never which site uses it. A dotted name becomes a
custom property with dashes: `color.text.muted` is `--color-text-muted`.

| Group | Tokens |
|---|---|
| Surfaces | `color.bg`, `color.bg.surface`, `color.bg.surface-2`, `color.bg.media` (behind photos) |
| Borders | `color.border` (hairlines), `color.border.control` (inputs, 3:1) |
| Text | `color.text`, `color.text.muted`, `color.text.on-accent` |
| Accent | `color.accent`, `color.accent.hover`, `color.accent.soft`, `color.accent.text`, `color.focus` |
| Money | `color.value.up`, `color.value.down` |
| States | `color.status.{info,success,warning,error}.{text,bg,icon}` |
| Disabled | `color.disabled.text`, `color.disabled.bg` |
| Charts | `color.chart.1` ... `color.chart.6` |
| Depth | `shadow.card`, `border.card` |
| Type | `font.family.{display,text,mono}`, `font.weight.mono.{strong,regular}`, `font.size.{body,reading,small,eyebrow}` |
| Space | `space.1` ... `space.8` (0.25rem to 4rem) |
| Radius | `radius.card`, `radius.control`, `radius.media`, `radius.small` |
| Motion | `motion.duration.{short,medium,long}`, `motion.easing.{standard,emphasized,spring,spring-gentle}` |

| | Light | Dark |
|---|---|---|
| `color.accent` | `#7e0681` | `#c168c1` |
| `color.accent.text`, `color.focus` | `#7e0681` | `#dc9bdc` |
| `color.status.info.icon` / `color.value.up` | `#2559c9` / `#2559c9` | `#6f99fb` / `#8fb2ff` |
| `color.status.success.icon` | `#128a7d` | `#2cc0ae` |
| `color.status.warning.icon` | `#b07a00` | `#f2b632` |
| `color.status.error.icon` / `color.value.down` | `#a12f0b` / `#a8480a` | `#e0643a` / `#f29a58` |

## Rules

**States** are always icon + word (+ tinted background), never colour alone. Money up / down is arrow + sign + colour.

**Where the mono goes.** Mono (`--font-family-mono`) for what is compared digit by digit or copied exactly: totals and
amounts, columns of numbers and percentages, chart axes, dates and times in tables, masked IBANs and transaction ids,
versions and hashes, IPs, ports, hostnames and paths, code and keys, and the small `ds-eyebrow` label over a figure
(mono caps, 12 px, letter-spacing 0.08em, muted). Not mono: body text, headings, buttons, form labels, long sentences,
numbers inside a sentence. Always tabular figures, ligatures off (the `ds-mono` class does it). Weights: 600 for big
totals, 400 for tables and ids.

**Units** after a figure (`€`, `°C`, `%`, `kWh`) use the text font (`ds-unit`) and start with a non-breaking space
inside the unit span, so `1.950,00 €` never wraps alone. Same size as the figure, never under 0.75rem; 0.8em only next
to big figures. In big mono figures the comma and the dots go in `ds-sep`, which pulls them in, so "21,2" does not read
"21, 2".

**Type.** Space Grotesk (`--font-family-display`) only from 20 px up (`h1`, `h2`, `.ds-display`); smaller titles are
Manrope 700.

**Motion** only explains a change, 120-320 ms, and goes away with `prefers-reduced-motion` (`base.css` does it).

**Images** sit on `color.bg.media`, which darkens in the dark theme so photos are not the brightest thing on the page.

**Layout.** Controls 44 px high (24 px minimum target), keyboard focus visible on every control, no horizontal scroll
at 320 px.

## Colour and colour vision

Every number below is measured by `check.mjs`; it fails the build if one drops under its threshold.

- **Contrast (WCAG 2.2 AA)**, light and dark: text 4.5:1 on every background it sits on; control borders, the focus
  ring, the accent and state icons 3:1 (icons on their badge, on the surface and on the page).
- **Accent vs states**: the accent is at least 15 apart (OKLab x100) from every state and money colour with typical
  vision, and at least 8 under simulated protanopia and deuteranopia. Today: 20.5 from error in light, 8.8 from info
  under deuteranopia in dark (the closest, x1.10 the threshold).
- **Info vs the other states**: same thresholds, so info never reads as success or error.
- Known and accepted: error and "down" are close in light (both dark orange-red). They always come with different
  icons, words and arrows.

## Charts

The chart rules follow a data-visualisation method whose colour checks are computed, never judged by eye:

- **Six categorical slots** (`--color-chart-1` ... `-6`), assigned in order 1, 2, 3... and never cycled. Colour follows
  the entity, not its rank: a filter that hides a series does not repaint the others. A seventh series is not a new
  colour: fold the rest into "Other" or use small multiples.
- The slots are checked on **every pair**, not only neighbours: at least 15 apart with typical vision and 8 under
  protanopia and deuteranopia, every slot 3:1 on the page and the surface, inside the lightness band (OKLCH L 0.43-0.78
  light, 0.48-0.70 dark), chroma at least 0.10, and clear of the accent. So any two slots can sit side by side, in a
  scatter plot too.
- **Identity is never colour alone**: with two series or more there is a legend; with up to four, lines are also named
  at their ends; a table view carries the values. One series needs no legend.
- **Text wears text tokens** (`--color-text`, `--color-text-muted`), never a series colour. Axis ticks in mono.
- **Status colours are reserved**: a series that means good / bad (errors, pass / fail) uses the state tokens, a series
  that is just "series 4" uses the chart slots, never both in one chart.
- **Sequential** data (how much): one hue, light to dark. **Diverging** (which side of a baseline): two hues with a
  neutral grey midpoint. Never a rainbow.
- **One y axis**. Two measures of different scale are two charts.
- Marks: 2 px lines, markers 8 px or more, a 2 px surface ring on marks that overlap. Interactive charts get a hover
  tooltip; a static image needs its labels instead.

## New site checklist

1. Copy `css/`, `fonts/` and `assets/mark.svg` from a tagged version; link `tokens.css` then `base.css`; set
   `<html lang>` and the viewport meta.
2. Theme: leave it to the system; only a user switch sets `data-theme`.
3. Logo and favicon: the monogram (`assets/mark.svg`, `ds-mark`); the site's own glyph goes in `ds-appicon`. Never a
   site colour: the accent is the same everywhere.
4. Screens from the `ds-*` components; own styles only with `var(--token)` values, no raw colours.
5. Mono only where the rule above says; units in `ds-unit` with the non-breaking space; separators of big figures in
   `ds-sep`.
6. States: icon + word, never colour alone; money: arrow + sign + colour.
7. Charts: slots in order, legend and direct labels, table view, as in "Charts" above.
8. Motion under 400 ms, and gone with reduced motion.
9. Check: keyboard focus visible on every control, targets 44 px (24 px minimum), no horizontal scroll at 320 px,
   light and dark both looked at. A new colour pair is added to `src/tokens.mjs` and measured by `check.mjs`.

## Changing a token

Edit `src/tokens.mjs`, then:

```
node build.mjs    # regenerates css/tokens.css, assets/mark.svg, demo/index.html
node check.mjs    # contrast, colour-vision distances, chart slots, base.css uses only tokens
```

Commit the generated files with the source. CI (`.github/workflows/ci.yml`) runs both and fails if the generated files
differ from the commit or if a check fails. Node 20 or later, no dependencies.

## History

Three directions (Quiete, Carta, Grafite) and two colour variants for Grafite were explored first (pull request #1);
Grafite with variant B was chosen on 21/12/2026. The explorations are kept in the history:
[explorations at 2fa4cff](https://github.com/RR2000/design-system/tree/2fa4cffb62f8e1bf769f33f88af3ef43167cf3af/explorations).
The four monospace candidates were compared there too; JetBrains Mono stayed.
