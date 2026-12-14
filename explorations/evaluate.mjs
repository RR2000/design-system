// Measurements behind the accent-layer proposal: WCAG contrast of each ramp and its distance from the state colours.
import { dirs, accents, rejectedAccents, stateKeys, apps } from './tokens.mjs';
import { contrast, distance, visions } from './color.mjs';

export const thresholds = { typical: 15, protan: 8, deutan: 8 };
const g = dirs.grafite;

// [foreground, background, minimum]; keys from the accent ramp first, then from the Grafite neutrals.
const pairs = [
  ['onAccent', 'accent', 4.5], ['onAccent', 'accentHover', 4.5],
  ['accentText', 'bg', 4.5], ['accentText', 'surface', 4.5], ['accentText', 'surface2', 4.5], ['accentText', 'accentSoft', 4.5],
  ['fg', 'accentSoft', 4.5], ['accent', 'surface', 3], ['accent', 'bg', 3],
  ['focus', 'bg', 3], ['focus', 'surface', 3], ['focus', 'surface2', 3],
];

export function contrastOf(ramp) {
  const out = [];
  for (const theme of ['light', 'dark']) {
    const t = { ...g[theme], ...ramp[theme] };
    for (const [a, b, min] of pairs) { const v = contrast(t[a], t[b]); out.push({ theme, pair: `${a}/${b}`, value: v, min, pass: v >= min }); }
  }
  return out;
}

// Smallest distance between a colour and each state colour, per vision, in one theme.
export function stateDistances(color, theme) {
  const res = {};
  for (const [state, key] of Object.entries(stateKeys)) {
    res[state] = Object.fromEntries(visions.map((v) => [v, distance(color, g[theme][key], v)]));
  }
  return res;
}
const clear = (d) => visions.every((v) => d[v] >= thresholds[v]);

export function evaluate(id) {
  const ramp = accents[id];
  const c = contrastOf(ramp);
  const dist = { light: stateDistances(ramp.light.accent, 'light'), dark: stateDistances(ramp.dark.accent, 'dark') };
  const worst = (theme) => Object.entries(dist[theme]).flatMap(([s, d]) => visions.map((v) => ({ state: s, vision: v, value: d[v] })))
    .sort((a, b) => a.value / thresholds[a.vision] - b.value / thresholds[b.vision])[0];
  const collides = Object.keys(stateKeys).filter((s) => !(clear(dist.light[s]) && clear(dist.dark[s])));
  const okFor = apps.filter((a) => a.states.every((s) => !collides.includes(s))).map((a) => a.id);
  return { id, ramp, contrast: c, contrastPass: c.every((x) => x.pass), minContrast: Math.min(...c.map((x) => x.value / x.min)),
    dist, worst: { light: worst('light'), dark: worst('dark') }, collides, okFor };
}

export function evaluateRejected(id) {
  const r = rejectedAccents[id];
  const dl = stateDistances(r.light, 'light'), dd = stateDistances(r.dark, 'dark');
  const collides = Object.keys(stateKeys).filter((s) => !(clear(dl[s]) && clear(dd[s])));
  const min = (d) => Math.min(...Object.values(d).flatMap((x) => [x.protan, x.deutan]));
  return { id, ...r, collides, minCvd: Math.min(min(dl), min(dd)) };
}

export const assignmentOk = () => apps.map((a) => ({ ...a, ok: evaluate(a.accent).okFor.includes(a.id) }));
