// Contrast check (WCAG 2.2: 4.5:1 text, 3:1 UI parts, icons and focus) for every token pair the samples use,
// plus the Grafite v2 colour proposal and chart palette. Exits 1 on a failure.
import { dirs, palettes, apps } from './tokens.mjs';
import { luminance as L, contrast as cr } from './color.mjs';
import { evaluatePalette, chartCheck, thresholds } from './evaluate.mjs';

// [fg, bg, min]
const pairs = [
  ['fg', 'bg', 4.5], ['fg', 'surface', 4.5], ['fg', 'surface2', 4.5], ['muted', 'surface', 4.5], ['muted', 'bg', 4.5], ['muted', 'surface2', 4.5],
  ['accentText', 'surface', 4.5], ['accentText', 'bg', 4.5], ['accentText', 'accentSoft', 4.5], ['onAccent', 'accent', 4.5], ['onAccent', 'accentHover', 4.5],
  ['pos', 'surface', 4.5], ['neg', 'surface', 4.5],
  ['infoText', 'infoBg', 4.5], ['okText', 'okBg', 4.5], ['warnText', 'warnBg', 4.5], ['errText', 'errBg', 4.5],
  ['errText', 'bg', 4.5], ['errText', 'surface', 4.5], ['accentText', 'surface2', 4.5], ['fg', 'accentSoft', 4.5], ['okText', 'surface', 4.5],
  // icons: 3:1 on the surfaces and on their own tinted background
  ...[['infoIcon', 'infoBg'], ['okIcon', 'okBg'], ['warnIcon', 'warnBg'], ['errIcon', 'errBg']].flatMap(([i, b]) => [[i, b, 3], [i, 'surface', 3], [i, 'bg', 3]]),
  ['control', 'surface', 3], ['control', 'surface2', 3], ['control', 'bg', 3], ['focus', 'surface', 3], ['focus', 'bg', 3], ['accent', 'surface', 3],
];
let bad = 0;
for (const [d, m] of Object.entries(dirs)) for (const mode of ['light', 'dark']) {
  const t = m[mode]; const out = [];
  for (const [a, b, min] of pairs) { const v = cr(t[a], t[b]); if (v < min) { bad++; out.push(`FAIL ${a}/${b} ${v.toFixed(2)}<${min}`); } }
  const li = { ok: L(t.okIcon), warn: L(t.warnIcon), err: L(t.errIcon) };
  console.log(d, mode, out.length ? out.join(' | ') : 'all text/UI/icon pairs pass', '| icon Y ok/warn/err', Object.values(li).map((v) => v.toFixed(2)).join('/'));
}
// page chrome of directions.html
const page = { light: { fg: '#14171c', muted: '#4f5663', bg: '#eef0f3', focus: '#1f5bd6' }, dark: { fg: '#e9ebef', muted: '#a2a8b3', bg: '#0b0c0f', focus: '#86a9ff' } };
for (const [m, t] of Object.entries(page)) { const r = [cr(t.fg, t.bg), cr(t.muted, t.bg), cr(t.focus, t.bg)]; console.log('page', m, 'fg/muted/focus on bg', r.map((v) => v.toFixed(2)).join(' / ')); if (r[0] < 4.5 || r[1] < 4.5 || r[2] < 3) bad++; }

// Grafite chart palette: all pairs, typical >= 15, protan/deutan >= 8, every colour 3:1 on surface and bg.
for (const th of ['light', 'dark']) {
  const c = chartCheck(th); if (!c.pass) bad++;
  console.log('chart', th, c.pass ? 'pass' : 'FAIL', `| closest pair ${c.worst.i}-${c.worst.j} ${c.worst.value.toFixed(1)} (${c.worst.vision}, min ${thresholds[c.worst.vision]}) | lowest contrast ${c.minContrast.toFixed(2)}`);
}

// Colour proposal: A and B must pass contrast and keep the accent clear of every state/data colour;
// "current" is reported for comparison (it is the problem the proposal solves).
const fmt = (w) => `${w.value.toFixed(1)} from ${w.state ?? w.pair} (${w.vision})`;
for (const p of Object.keys(palettes)) {
  const e = evaluatePalette(p);
  const ok = e.contrastPass && e.score >= 1;
  if (p !== 'current' && !ok) bad++;
  console.log('palette', p, e.contrastPass ? 'contrast pass' : 'contrast FAIL', `| margin x${e.minContrast.toFixed(2)} | accent light ${fmt(e.worstAccent.light)}, dark ${fmt(e.worstAccent.dark)} | info light ${fmt(e.infoPairs.light)}, dark ${fmt(e.infoPairs.dark)} | score x${e.score.toFixed(2)}`, p === 'current' ? '(known: fails, see proposal)' : (ok ? 'PASS' : 'FAIL'));
}
for (const a of apps) {
  const acc = a.perSite === 'violet' ? undefined : a.perSite; const e = evaluatePalette('a', acc);
  const ok = e.contrastPass && e.okFor.includes(a.id); if (!ok) bad++;
  console.log('A per site', a.id, '->', a.perSite, ok ? 'pass' : 'FAIL');
}
process.exitCode = bad ? 1 : 0;
