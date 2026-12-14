// Measurements behind the colour proposal: WCAG contrast of each palette and accent, and how far an accent sits from
// the state and data colours (OKLab x100, typical vision and simulated protanopia / deuteranopia).
import { dirs, palettes, accents, rejectedAccents, stateKeys, apps } from './tokens.mjs';
import { contrast, distance, visions } from './color.mjs';

export const thresholds = { typical: 15, protan: 8, deutan: 8 };
const g = dirs.grafite;
export const tokensOf = (palette, theme, accent) => ({ ...g[theme], ...palettes[palette][theme], ...(accent ? accents[accent][theme] : {}) });

// [foreground, background, minimum]
const pairs = [
  ['onAccent', 'accent', 4.5], ['onAccent', 'accentHover', 4.5],
  ['accentText', 'bg', 4.5], ['accentText', 'surface', 4.5], ['accentText', 'surface2', 4.5], ['accentText', 'accentSoft', 4.5],
  ['fg', 'accentSoft', 4.5], ['accent', 'surface', 3], ['accent', 'bg', 3],
  ['focus', 'bg', 3], ['focus', 'surface', 3], ['focus', 'surface2', 3],
  ['infoText', 'infoBg', 4.5], ['infoText', 'surface', 4.5], ['pos', 'surface', 4.5], ['pos', 'bg', 4.5],
  ['infoIcon', 'infoBg', 3], ['infoIcon', 'surface', 3],
];
export function contrastOf(palette, accent) {
  const out = [];
  for (const theme of ['light', 'dark']) {
    const t = tokensOf(palette, theme, accent);
    for (const [a, b, min] of pairs) { const v = contrast(t[a], t[b]); out.push({ theme, pair: `${a}/${b}`, value: v, min, pass: v >= min }); }
  }
  return out;
}
const ratio = (d) => Math.min(...visions.map((v) => d[v] / thresholds[v]));
const worstOf = (d) => visions.map((v) => ({ vision: v, value: d[v], r: d[v] / thresholds[v] })).sort((a, b) => a.r - b.r)[0];
const dist = (a, b) => Object.fromEntries(visions.map((v) => [v, distance(a, b, v)]));

// Accent fill against each state colour of the same palette, per theme.
export function accentVsStates(palette, accent) {
  const res = {};
  for (const theme of ['light', 'dark']) {
    const t = tokensOf(palette, theme, accent);
    res[theme] = Object.fromEntries(Object.entries(stateKeys).map(([s, k]) => [s, dist(t.accent, t[k])]));
  }
  return res;
}
// Info / up colour against the other state colours (moving info must not make it look like ok or error).
export function infoPairs(palette) {
  const res = {};
  for (const theme of ['light', 'dark']) {
    const t = tokensOf(palette, theme);
    res[theme] = ['okIcon', 'warnIcon', 'errIcon', 'neg'].map((k) => ({ pair: `info/${Object.keys(stateKeys).find((s) => stateKeys[s] === k)}`, ...worstOf(dist(t.infoIcon, t[k])) }))
      .sort((a, b) => a.r - b.r)[0];
  }
  return res;
}
export function evaluatePalette(palette, accent) {
  const c = contrastOf(palette, accent);
  const av = accentVsStates(palette, accent);
  const worstAccent = Object.fromEntries(['light', 'dark'].map((t) => [t,
    Object.entries(av[t]).map(([s, d]) => ({ state: s, ...worstOf(d) })).sort((a, b) => a.r - b.r)[0]]));
  const sp = infoPairs(palette);
  const collides = Object.keys(stateKeys).filter((s) => !(ratio(av.light[s]) >= 1 && ratio(av.dark[s]) >= 1));
  const okFor = apps.filter((a) => a.states.every((s) => !collides.includes(s))).map((a) => a.id);
  const score = Math.min(worstAccent.light.r, worstAccent.dark.r, sp.light.r, sp.dark.r);
  return { palette, accent, contrast: c, contrastPass: c.every((x) => x.pass), minContrast: Math.min(...c.map((x) => x.value / x.min)),
    worstAccent, infoPairs: sp, collides, okFor, score };
}
export function evaluateRejected(id) {
  const r = rejectedAccents[id];
  const t = { light: tokensOf('current', 'light'), dark: tokensOf('current', 'dark') };
  const collides = Object.entries(stateKeys).filter(([, k]) => ['light', 'dark'].some((th) => ratio(dist(r[th], t[th][k])) < 1)).map(([s]) => s);
  const minCvd = Math.min(...['light', 'dark'].flatMap((th) => Object.values(stateKeys).flatMap((k) => { const d = dist(r[th], t[th][k]); return [d.protan, d.deutan]; })));
  return { id, ...r, collides, minCvd };
}
// Chart palette: every pair (not only neighbours) and 3:1 against the surfaces.
export function chartCheck(theme) {
  const t = g[theme]; const c = t.chart; const pairsOut = [];
  for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) pairsOut.push({ i: i + 1, j: j + 1, ...worstOf(dist(c[i], c[j])) });
  const worst = pairsOut.sort((a, b) => a.r - b.r)[0];
  const minContrast = Math.min(...c.flatMap((x) => [contrast(x, t.surface), contrast(x, t.bg)]));
  return { worst, minContrast, pass: worst.r >= 1 && minContrast >= 3 };
}
