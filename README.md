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

## Status

Exploring the visual identity (`explorations/`). Tokens and the build come next.
