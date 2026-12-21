// Colour maths shared by the checks and the builds: WCAG 2 contrast, OKLab distance, colour-vision simulation.
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

export const luminance = (h) => { const [r, g, b] = hex(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a, b) => { const x = luminance(a), y = luminance(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

// Machado, Oliveira and Fernandes 2009, severity 1.0, applied in linear RGB (same matrices as the page filters).
export const cvd = {
  protan: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  deutan: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.011820, 0.042940, 0.968881],
};
const oklab = ([r, g, b]) => {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s, 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s];
};
// OKLCH of a colour, for the lightness band and chroma floor of the chart slots.
export const oklch = (h) => { const [L, a, b] = oklab(hex(h).map(lin)); return { L, C: Math.hypot(a, b), h: (Math.atan2(b, a) * 180 / Math.PI + 360) % 360 }; };
const seen = (h, vision) => {
  let v = hex(h).map(lin); const x = cvd[vision];
  if (x) v = [0, 1, 2].map((i) => Math.min(1, Math.max(0, x[i * 3] * v[0] + x[i * 3 + 1] * v[1] + x[i * 3 + 2] * v[2])));
  return oklab(v);
};
// OKLab distance x100 as seen with typical vision, protanopia or deuteranopia.
export const distance = (a, b, vision = 'typical') => {
  const x = seen(a, vision === 'typical' ? null : vision), y = seen(b, vision === 'typical' ? null : vision);
  return 100 * Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
};
export const visions = ['typical', 'protan', 'deutan'];
