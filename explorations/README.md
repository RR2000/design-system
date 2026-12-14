# Explorations

Three visual directions for the design system, to pick one before writing the real tokens.

- `directions.html`: open it in a browser (works from the file, no server). Each column is one direction, with its own
  light/dark switch; the page also simulates protanopia and deuteranopia and reduced motion.
  Deep links: `directions.html#theme=dark&sim=protan&motion=reduced`.
- `tokens.mjs`: colour tokens (light and dark) per direction, the shared motion scale and what makes each direction
  itself (type, shape, depth, motion personality).
- `build.mjs`: generates `directions.html` from the tokens: `node explorations/build.mjs`.
- `check.mjs`: WCAG 2.2 contrast check of every token pair the samples use (text 4.5:1; input borders, focus ring,
  icons 3:1): `node explorations/check.mjs` exits 1 on a failure.
- `fonts/`: self-hosted latin subsets, all under the SIL Open Font License (licence files next to them).

Chart palettes were checked with a colour-vision-deficiency validator (OKLab distance under simulated protanopia and
deuteranopia, Machado et al. 2009, adjacent pairs): every palette passes in both themes.
