# design-system

One design language for all my sites and apps: [raoulrondinella.dev](https://raoulrondinella.dev), money, outfit,
the webmail, the login pages and Home Assistant.

## Idea

The sites use different stacks (Angular, Expo / React Native, third-party apps that only take a theme), so the
source of truth is not a component library but a set of **design tokens**: colours, type, spacing, radii, shadows,
motion. A build turns the tokens into what each consumer understands.

```
tokens/*.json  (W3C design tokens format, light + dark)
      |
      +--> css/tokens.css        CSS custom properties, for Angular and plain HTML
      +--> css/base.css          type, buttons, inputs, cards, tables, badges, chart palette
      +--> tailwind/preset.js    for NativeWind (outfit)
      +--> themes/home-assistant.yaml, webmail.css, zitadel.json
```

## Principles

- **Calm and clean**: lots of space, few colours, clear hierarchy.
- **Light and dark** follow the system setting; both are designed, not inverted.
- **Accessible by default**: WCAG 2.2 AA contrast for text and controls, never meaning carried by colour alone
  (state always has a word or an icon too), chart palettes checked for colour-vision deficiencies. CI fails if a
  token pair drops below the threshold.
- **Versioned**: consumers pin a version (`v1.2.0`) and update through a pull request, so no site changes look by
  surprise.

## New site checklist

1. Import `tokens.css`, then `base.css` (today in `explorations/`, later in `css/`), with the fonts in `fonts/`.
2. Light/dark: nothing to do, it follows the system; only a user switch sets `data-theme` on `<html>`.
3. Use the base components (`ds-card`, `ds-stat`, `ds-btn`, `ds-chip`, `ds-badge`, `ds-table`, `ds-list`,
   `ds-media-card`, `ds-disclosure`, `ds-field`, `ds-alert`, `ds-empty`, `ds-prose`, `ds-chart`). Something missing
   becomes a generic component here, never a one-off style in the site. Token names stay semantic and product-neutral.
4. Mono (`font.family.mono`, JetBrains Mono) only for figures that get compared, identifiers and technical values,
   code and the small `label-eyebrow` over a figure; text, headings, buttons and numbers inside sentences stay in
   Manrope. Full rule in `explorations/README.md`.
5. Accent and logo: the monogram `explorations/mark.svg`; the accent colours are still a proposal (variants A and B in
   `explorations/README.md`).

## Status

Exploring the visual identity (`explorations/`): Grafite v2 is the base (`explorations/grafite.html`); the accent
colour (variant A or B) is still to choose. Tokens in the
W3C format and the build come next.
