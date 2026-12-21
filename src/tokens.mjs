// The single source of every design token. `node build.mjs` turns it into css/tokens.css, json/light.json,
// json/dark.json and assets/mark.svg; `node check.mjs` measures it. Edit only this file, then rebuild.
//
// Names are semantic and product-neutral: they say what a value is for (text, surface, accent, a state), never which
// site uses it. A dotted name becomes a CSS custom property with dashes: color.text.muted -> --color-text-muted.

// Themed tokens: a value for the light theme and one for the dark theme. Both themes are designed, not inverted.
// Accent: one plum for every site (palette B, chosen 21/12/2026); a site is recognised by its app icon and the
// monogram, not by its colour. State and money colours sit on the blue-orange axis and differ in lightness.
export const themed = {
  // surfaces
  'color.bg': { light: '#f3f3f6', dark: '#0e0e12', description: 'Page background' },
  'color.bg.surface': { light: '#ffffff', dark: '#17171d', description: 'Cards, tables, inputs' },
  'color.bg.surface-2': { light: '#ececf1', dark: '#1f1f27', description: 'Hover rows, code, secondary panels' },
  'color.bg.media': { light: '#ebe8e3', dark: '#26252d', description: 'Behind photos; darker in the dark theme so photos are not the brightest thing' },
  'color.border': { light: '#dfdfe6', dark: '#2d2d37', description: 'Hairlines between rows and cards (decorative, no contrast duty)' },
  'color.border.control': { light: '#7a7987', dark: '#75747f', description: 'Input and secondary button borders, 3:1 on every surface' },
  // text
  'color.text': { light: '#16151b', dark: '#ececf2', description: 'Body text and headings' },
  'color.text.muted': { light: '#57556a', dark: '#a3a1b0', description: 'Secondary text, eyebrows, meta lines' },
  'color.text.on-accent': { light: '#ffffff', dark: '#1a0716', description: 'Text and icons on an accent fill' },
  // accent (plum)
  'color.accent': { light: '#7e0681', dark: '#c168c1', description: 'Primary buttons, selected controls, the monogram' },
  'color.accent.hover': { light: '#66046a', dark: '#d083d0', description: 'Accent fill on hover' },
  'color.accent.soft': { light: '#f7e6f6', dark: '#2f1530', description: 'Tinted background of selected chips, avatars, app icons' },
  'color.accent.text': { light: '#7e0681', dark: '#dc9bdc', description: 'Links and accent text on any surface' },
  'color.focus': { light: '#7e0681', dark: '#dc9bdc', description: 'Keyboard focus ring' },
  // money: up / down always come with an arrow and a sign
  'color.value.up': { light: '#2559c9', dark: '#8fb2ff', description: 'Incoming money, a rising figure (with arrow and +)' },
  'color.value.down': { light: '#a8480a', dark: '#f29a58', description: 'Outgoing money, a falling figure (with arrow and -)' },
  // states: always icon + word (+ tinted background), never colour alone
  'color.status.info.text': { light: '#2559c9', dark: '#8fb2ff' },
  'color.status.info.bg': { light: '#e7edfb', dark: '#18213a' },
  'color.status.info.icon': { light: '#2559c9', dark: '#6f99fb' },
  'color.status.success.text': { light: '#0b6b63', dark: '#5fd3c4' },
  'color.status.success.bg': { light: '#e1f3f0', dark: '#0f2a28' },
  'color.status.success.icon': { light: '#128a7d', dark: '#2cc0ae' },
  'color.status.warning.text': { light: '#7a5200', dark: '#f2c35b' },
  'color.status.warning.bg': { light: '#fcf1d6', dark: '#2d2510' },
  'color.status.warning.icon': { light: '#b07a00', dark: '#f2b632' },
  'color.status.error.text': { light: '#a12f0b', dark: '#ffa587' },
  'color.status.error.bg': { light: '#fbe8e1', dark: '#35170e' },
  'color.status.error.icon': { light: '#a12f0b', dark: '#e0643a' },
  'color.disabled.text': { light: '#8f8d9c', dark: '#62616d', description: 'Disabled controls (exempt from contrast, never the only cue)' },
  'color.disabled.bg': { light: '#ececf1', dark: '#1f1f27' },
  // charts: categorical slots in a fixed order, assigned 1, 2, 3... and never cycled (see README, "Charts")
  'color.chart.1': { light: '#757cf3', dark: '#7690f7' },
  'color.chart.2': { light: '#814802', dark: '#925f19' },
  'color.chart.3': { light: '#1a9978', dark: '#14b288' },
  'color.chart.4': { light: '#f24522', dark: '#e3770e' },
  'color.chart.5': { light: '#1a31d6', dark: '#065cf9' },
  'color.chart.6': { light: '#b63ea7', dark: '#d10772' },
  // depth
  'shadow.card': { light: '0 2px 4px rgba(20,18,40,.05), 0 12px 32px rgba(20,18,40,.08)', dark: 'inset 0 1px 0 rgba(255,255,255,.06)', type: 'shadow' },
  'border.card': { light: '1px solid transparent', dark: '1px solid var(--color-border)', type: 'border' },
};

// Shared tokens: the same in both themes.
const springGentle = 'linear(0, 0.034 1.2%, 0.131 2.5%, 0.286 4%, 0.484 5.8%, 0.683 7.9%, 0.841 10.1%, 0.944 12.4%, 1 14.9%, 1.021 17.5%, 1.02 20.6%, 1.007 26.3%, 1 33.6%, 0.999 46.9%, 1)';
const springLively = 'linear(0, 0.009, 0.035 2.1%, 0.141 4.4%, 0.281 6.7%, 0.723 12.9%, 0.938 16.7%, 1.017 19.4%, 1.077 23.1%, 1.089 26.3%, 1.071 30.4%, 1.019 38.5%, 0.996 45.9%, 0.991 54.4%, 1.001 79.4%, 1)';
export const shared = {
  // Space Grotesk only from 20 px up (h1, h2, .ds-display); smaller titles and all text in Manrope.
  'font.family.display': { value: "'Space Grotesk', system-ui, sans-serif", type: 'fontFamily' },
  'font.family.text': { value: "'Manrope', system-ui, sans-serif", type: 'fontFamily' },
  // Figures that get compared, identifiers, technical values: see "Where the mono goes" in README.md.
  'font.family.mono': { value: "'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace", type: 'fontFamily' },
  'font.weight.mono.strong': { value: '600', type: 'fontWeight', description: 'Big totals and key figures' },
  'font.weight.mono.regular': { value: '400', type: 'fontWeight', description: 'Tables, ids, axis ticks' },
  'font.size.body': { value: '1rem', type: 'dimension' },
  'font.size.reading': { value: '1.0625rem', type: 'dimension', description: 'Long reading text (ds-prose)' },
  'font.size.small': { value: '0.875rem', type: 'dimension' },
  'font.size.eyebrow': { value: '0.75rem', type: 'dimension', description: 'label-eyebrow: mono caps over a figure' },
  'space.1': { value: '0.25rem', type: 'dimension' },
  'space.2': { value: '0.5rem', type: 'dimension' },
  'space.3': { value: '0.75rem', type: 'dimension' },
  'space.4': { value: '1rem', type: 'dimension' },
  'space.5': { value: '1.5rem', type: 'dimension' },
  'space.6': { value: '2rem', type: 'dimension' },
  'space.7': { value: '3rem', type: 'dimension' },
  'space.8': { value: '4rem', type: 'dimension' },
  'radius.card': { value: '18px', type: 'dimension' },
  'radius.control': { value: '999px', type: 'dimension', description: 'Pill buttons, chips, badges' },
  'radius.media': { value: '12px', type: 'dimension' },
  'radius.small': { value: '6px', type: 'dimension' },
  // Motion only explains a change, stays under 400 ms and goes away with prefers-reduced-motion.
  'motion.duration.short': { value: '120ms', type: 'duration' },
  'motion.duration.medium': { value: '200ms', type: 'duration' },
  'motion.duration.long': { value: '320ms', type: 'duration' },
  'motion.easing.standard': { value: 'cubic-bezier(0.2, 0, 0, 1)', type: 'cubicBezier' },
  'motion.easing.emphasized': { value: 'cubic-bezier(0.3, 0, 0, 1)', type: 'cubicBezier' },
  'motion.easing.spring': { value: springLively, type: 'easing', description: 'About 9% overshoot' },
  'motion.easing.spring-gentle': { value: springGentle, type: 'easing', description: 'About 2% overshoot' },
};

// What the checks hold the colours to (check.mjs). Distances are OKLab x100; CVD = Machado et al. 2009, severity 1.
export const rules = {
  distance: { typical: 15, protan: 8, deutan: 8 },
  // dataviz gates for the categorical chart slots: OKLCH lightness band per theme and chroma floor
  chartBand: { light: [0.43, 0.78], dark: [0.48, 0.70] },
  chartChromaFloor: 0.10,
  // the colours the accent must stay clear of, and that info must stay clear of
  states: {
    info: 'color.status.info.icon', success: 'color.status.success.icon', warning: 'color.status.warning.icon',
    error: 'color.status.error.icon', up: 'color.value.up', down: 'color.value.down',
  },
};

// [foreground, background, minimum WCAG 2.2 ratio]: text 4.5:1; borders of controls, focus, icons and the accent 3:1.
const icons = [['info', 'info'], ['success', 'success'], ['warning', 'warning'], ['error', 'error']];
export const contrastPairs = [
  ['color.text', 'color.bg', 4.5], ['color.text', 'color.bg.surface', 4.5], ['color.text', 'color.bg.surface-2', 4.5],
  ['color.text', 'color.accent.soft', 4.5],
  ['color.text.muted', 'color.bg', 4.5], ['color.text.muted', 'color.bg.surface', 4.5], ['color.text.muted', 'color.bg.surface-2', 4.5],
  ['color.text.on-accent', 'color.accent', 4.5], ['color.text.on-accent', 'color.accent.hover', 4.5],
  ['color.accent.text', 'color.bg', 4.5], ['color.accent.text', 'color.bg.surface', 4.5], ['color.accent.text', 'color.bg.surface-2', 4.5],
  ['color.accent.text', 'color.accent.soft', 4.5],
  ['color.value.up', 'color.bg', 4.5], ['color.value.up', 'color.bg.surface', 4.5],
  ['color.value.down', 'color.bg', 4.5], ['color.value.down', 'color.bg.surface', 4.5],
  ...['info', 'success', 'warning', 'error'].flatMap((s) => [
    [`color.status.${s}.text`, `color.status.${s}.bg`, 4.5], [`color.status.${s}.text`, 'color.bg.surface', 4.5],
  ]),
  ['color.status.error.text', 'color.bg', 4.5],
  ...icons.flatMap(([s]) => [[`color.status.${s}.icon`, `color.status.${s}.bg`, 3], [`color.status.${s}.icon`, 'color.bg.surface', 3], [`color.status.${s}.icon`, 'color.bg', 3]]),
  ['color.border.control', 'color.bg', 3], ['color.border.control', 'color.bg.surface', 3], ['color.border.control', 'color.bg.surface-2', 3],
  ['color.focus', 'color.bg', 3], ['color.focus', 'color.bg.surface', 3], ['color.focus', 'color.bg.surface-2', 3],
  ['color.accent', 'color.bg', 3], ['color.accent', 'color.bg.surface', 3],
];
