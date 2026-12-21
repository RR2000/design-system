// Measures the tokens in src/tokens.mjs and exits 1 on any failure. Run: node check.mjs
//  1. WCAG 2.2 AA contrast of every token pair the components use, light and dark (text 4.5:1; control borders,
//     focus ring, the accent and state icons 3:1, icons on their badge, on the surface and on the page).
//  2. Colour-vision distances: the accent against every state and money colour, and info against the other states:
//     OKLab x100 >= 15 with typical vision and >= 8 under simulated protanopia and deuteranopia.
//  3. Chart slots: every pair (not only neighbours) at the same distances, every slot 3:1 on the surface and the page,
//     inside the lightness band and over the chroma floor of the dataviz method, and clear of the accent.
//  4. css/base.css uses only tokens that exist and no raw colours.
import { readFileSync } from 'node:fs';
import { themed, shared, rules, contrastPairs } from './src/tokens.mjs';
import { contrast, distance, oklch, visions } from './src/color.mjs';

const themes = ['light', 'dark'];
const col = (name, theme) => themed[name][theme];
const fails = [];
const fail = (msg) => { fails.push(msg); console.log(`  FAIL ${msg}`); };
const f1 = (v) => v.toFixed(1), f2 = (v) => v.toFixed(2);
const T = rules.distance;
// worst of the three visions, as a ratio to its threshold (1 = exactly on the threshold)
const worst = (a, b) => visions.map((v) => ({ vision: v, value: distance(a, b, v), r: distance(a, b, v) / T[v] })).sort((x, y) => x.r - y.r)[0];
let score = Infinity;

console.log('1. Contrast (WCAG 2.2 AA)');
for (const theme of themes) {
  let min = Infinity, at = '';
  for (const [fg, bg, need] of contrastPairs) {
    const v = contrast(col(fg, theme), col(bg, theme));
    if (v < need) fail(`${theme} ${fg} on ${bg}: ${f2(v)} < ${need}`);
    if (v / need < min) { min = v / need; at = `${fg} on ${bg} ${f2(v)}:1`; }
  }
  console.log(`  ${theme}: ${contrastPairs.length} pairs, closest to the limit ${at} (x${f2(min)})`);
}

console.log('2. Colour vision: accent vs states, info vs the other states');
for (const theme of themes) {
  const s = Object.fromEntries(Object.entries(rules.states).map(([k, n]) => [k, col(n, theme)]));
  const acc = Object.entries(s).map(([k, v]) => ({ k, ...worst(col('color.accent', theme), v) })).sort((x, y) => x.r - y.r)[0];
  const info = ['success', 'warning', 'error', 'down'].map((k) => ({ k, ...worst(s.info, s[k]) })).sort((x, y) => x.r - y.r)[0];
  for (const [what, w] of [['accent', acc], ['info', info]]) {
    score = Math.min(score, w.r);
    if (w.r < 1) fail(`${theme} ${what} vs ${w.k}: ${f1(w.value)} (${w.vision}) < ${T[w.vision]}`);
    console.log(`  ${theme}: ${what} nearest ${w.k}, ${f1(w.value)} (${w.vision}, min ${T[w.vision]})`);
  }
  // known, not gated: error and "down" are both dark orange-red; icon, word and arrow tell them apart
  const ed = worst(s.error, s.down);
  console.log(`  ${theme}: note, error vs down ${f1(ed.value)} (${ed.vision}); they never meet without icon/word/arrow`);
}

console.log('3. Chart slots');
const chartNames = Object.keys(themed).filter((n) => n.startsWith('color.chart.'));
for (const theme of themes) {
  const c = chartNames.map((n) => col(n, theme));
  let w = null;
  for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) {
    const d = { pair: `${i + 1}-${j + 1}`, ...worst(c[i], c[j]) };
    if (d.r < 1) fail(`${theme} chart ${d.pair}: ${f1(d.value)} (${d.vision}) < ${T[d.vision]}`);
    if (!w || d.r < w.r) w = d;
  }
  const [lo, hi] = rules.chartBand[theme];
  let minC = Infinity;
  c.forEach((x, i) => {
    const { L, C } = oklch(x);
    if (L < lo || L > hi) fail(`${theme} chart ${i + 1} ${x}: OKLCH L ${f2(L)} outside ${lo}-${hi}`);
    if (C < rules.chartChromaFloor) fail(`${theme} chart ${i + 1} ${x}: OKLCH C ${f2(C)} < ${rules.chartChromaFloor}`);
    for (const bg of ['color.bg', 'color.bg.surface']) { const v = contrast(x, col(bg, theme)); minC = Math.min(minC, v); if (v < 3) fail(`${theme} chart ${i + 1} on ${bg}: ${f2(v)} < 3`); }
    const a = distance(x, col('color.accent', theme));
    if (a < T.typical) fail(`${theme} chart ${i + 1} vs accent: ${f1(a)} < ${T.typical}`);
  });
  score = Math.min(score, w.r);
  console.log(`  ${theme}: ${c.length} slots, closest pair ${w.pair} ${f1(w.value)} (${w.vision}, min ${T[w.vision]}), lowest contrast ${f2(minC)}:1`);
}

console.log('4. base.css uses only tokens');
{
  const css = readFileSync(new URL('./css/base.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const defined = new Set([...Object.keys(themed), ...Object.keys(shared)].map((n) => '--' + n.replace(/\./g, '-')));
  const used = new Set([...css.matchAll(/var\((--[a-z0-9-]+)/g)].map((m) => m[1]));
  const missing = [...used].filter((u) => !defined.has(u));
  if (missing.length) fail(`base.css uses unknown tokens: ${missing.join(', ')}`);
  const raw = css.match(/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|oklch\(/g);
  if (raw) fail(`base.css has raw colours: ${[...new Set(raw)].join(', ')}`);
  console.log(`  ${used.size} tokens used, all defined; no raw colours`);
}

console.log(`\nWorst colour-vision score x${f2(score)} (1 = on the threshold).`);
console.log(fails.length ? `${fails.length} failure(s).` : 'All checks pass.');
process.exitCode = fails.length ? 1 : 0;
