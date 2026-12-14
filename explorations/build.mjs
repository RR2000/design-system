// Builds explorations/directions.html from tokens.mjs. Run: node explorations/build.mjs
import { writeFileSync } from 'node:fs';
import { dirs, motion, meta } from './tokens.mjs';

const ids = Object.keys(dirs);
const kebab = (s) => s.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
const vars = (t) => Object.entries(t)
  .map(([k, v]) => (k === 'chart' ? v.map((c, i) => `--chart-${i + 1}:${c};`).join('') : `--${kebab(k)}:${v};`)).join('');

// Machado, Oliveira, Fernandes (2009), severity 1.0, applied in linear RGB (feColorMatrix default)
const M = {
  protan: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  deutan: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.011820, 0.042940, 0.968881],
};
const fm = (m) => `${m[0]} ${m[1]} ${m[2]} 0 0  ${m[3]} ${m[4]} ${m[5]} 0 0  ${m[6]} ${m[7]} ${m[8]} 0 0  0 0 0 1 0`;

const fontFaces = [
  ['Inter', 'inter.woff2', '100 900'], ['IBM Plex Mono', 'ibm-plex-mono-400.woff2', '400'], ['IBM Plex Mono', 'ibm-plex-mono-500.woff2', '500'],
  ['Newsreader', 'newsreader.woff2', '200 800'], ['Source Sans 3', 'source-sans-3.woff2', '200 900'],
  ['Manrope', 'manrope.woff2', '200 800'], ['Space Grotesk', 'space-grotesk.woff2', '300 700'],
].map(([f, file, w]) => `@font-face{font-family:'${f}';src:url('fonts/${file}') format('woff2');font-weight:${w};font-display:swap}`).join('\n');

const dirCss = ids.map((id) => {
  const m = meta[id];
  const common = `--font-display:${m.display};--font-text:${m.text};--font-figures:${m.figures};--radius-card:${m.radiusCard};--radius-ctl:${m.radiusCtl};--radius-badge:${m.radiusBadge};--head-weight:${m.headWeight};--head-tracking:${m.letterHead};--ease-press:${motion[m.press]};`;
  const light = `${vars(dirs[id].light)}--shadow:${m.shadowLight};--card-border:${m.borderLight};color-scheme:light;`;
  const dark = `${vars(dirs[id].dark)}--shadow:${m.shadowDark};--card-border:${m.borderDark};color-scheme:dark;`;
  return `.dir-${id}{${common}${light}}
@media (prefers-color-scheme: dark){.dir-${id}:where(:not([data-theme="light"])){${dark}}}
.dir-${id}[data-theme="dark"]{${dark}}`;
}).join('\n');

const icon = {
  ok: '<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="var(--ok-icon)"/><path d="M6 10.2l2.6 2.6L14.2 7" fill="none" stroke="var(--surface)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  warn: '<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.8l8.6 15.4H1.4z" fill="var(--warn-icon)" stroke="var(--warn-text)" stroke-width="1.4" stroke-linejoin="round"/><path d="M10 7.2v4.6" stroke="var(--warn-text)" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="14.6" r="1.1" fill="var(--warn-text)"/></svg>',
  err: '<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><rect x="1" y="1" width="18" height="18" rx="5" fill="var(--err-icon)"/><path d="M6.6 6.6l6.8 6.8M13.4 6.6l-6.8 6.8" stroke="var(--surface)" stroke-width="2.2" stroke-linecap="round"/></svg>',
  info: '<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="none" stroke="var(--info-icon)" stroke-width="2"/><path d="M10 9v5" stroke="var(--info-icon)" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="6" r="1.2" fill="var(--info-icon)"/></svg>',
};

// sample data
const spark = [41.2, 41.9, 42.4, 42.1, 43.0, 43.8, 44.1, 45.0, 45.6, 46.3, 47.4, 48.3];
const spend = [['Casa', 820], ['Spesa', 410], ['Trasporti', 160], ['Svago', 140], ['Altro', 95]];
const total = spend.reduce((a, [, v]) => a + v, 0);
const eur = (v) => v.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: 'always' });

function sparkSvg(id) {
  const w = 280, h = 64, min = 40.5, max = 48.8;
  const pts = spark.map((v, i) => [Math.round((i / (spark.length - 1)) * (w - 8)) + 4, Math.round(h - 6 - ((v - min) / (max - min)) * (h - 14))]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join(' ');
  const area = `${d} L${pts.at(-1)[0]} ${h} L${pts[0][0]} ${h} Z`;
  const [lx, ly] = pts.at(-1);
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="${id}-spark-t"><title id="${id}-spark-t">Patrimonio negli ultimi 12 mesi: da 41,2 a 48,3 migliaia di euro, in crescita</title>
<line x1="0" x2="${w}" y1="${h - 1}" y2="${h - 1}" stroke="var(--line)" stroke-width="1"/>
<path d="${area}" fill="var(--chart-1)" opacity=".10"/><path d="${d}" fill="none" stroke="var(--chart-1)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="${lx}" cy="${ly}" r="4.5" fill="var(--chart-1)" stroke="var(--surface)" stroke-width="2"/></svg>`;
}

function stackSvg(id) {
  const w = 300, h = 16; let x = 0; const gap = 2; const usable = w - gap * (spend.length - 1);
  const segs = spend.map(([n, v], i) => {
    const sw = Math.max(4, Math.round((v / total) * usable));
    const r = `<rect x="${x}" y="0" width="${sw}" height="${h}" fill="var(--chart-${i + 1})" ${i === 0 ? 'rx="3"' : ''}${i === spend.length - 1 ? ' rx="3"' : ''}><title>${n}: ${eur(v)} €</title></rect>`;
    x += sw + gap; return r;
  }).join('');
  return `<svg class="stack" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="${id}-stack-t"><title id="${id}-stack-t">Spese di dicembre per categoria, totale ${eur(total)} euro: dettaglio nella legenda</title>${segs}</svg>`;
}

const legend = spend.map(([n, v], i) => `<li><span class="key" style="background:var(--chart-${i + 1})" aria-hidden="true"></span><span class="lname">${n}</span><span class="lval">${eur(v)} €</span></li>`).join('');

function swatches(id) {
  const t = dirs[id].light; // names only, colours come from variables so they follow the theme
  const neutrals = ['bg', 'surface', 'surface2', 'line', 'control', 'muted', 'fg'];
  const nlabel = { bg: 'Sfondo', surface: 'Superficie', surface2: 'Superficie 2', line: 'Linea', control: 'Bordo campi', muted: 'Testo secondario', fg: 'Testo' };
  return `<ul class="ramp" aria-label="Neutri">${neutrals.map((k) => `<li><span class="sw" style="background:var(--${kebab(k)})"></span><span class="swl">${nlabel[k]}</span></li>`).join('')}</ul>
<ul class="ramp" aria-label="Accento e valori">
<li><span class="sw" style="background:var(--accent)"></span><span class="swl">Accento</span></li>
<li><span class="sw" style="background:var(--pos)"></span><span class="swl">Entrate (+ ▲)</span></li>
<li><span class="sw" style="background:var(--neg)"></span><span class="swl">Uscite (− ▼)</span></li>
</ul>
<ul class="ramp" aria-label="Grafici">${[1, 2, 3, 4, 5, 6].map((i) => `<li><span class="sw" style="background:var(--chart-${i})"></span><span class="swl">Serie ${i}</span></li>`).join('')}</ul>`;
}

function simStrip(id) {
  const row = (label, filter) => `<div class="simrow"><span class="simlabel">${label}</span><div class="simsw"${filter ? ` style="filter:url(#f-${filter})"` : ''} aria-hidden="true">
<span style="background:var(--accent)"></span><span style="background:var(--pos)"></span><span style="background:var(--neg)"></span>
<i>${icon.ok}</i><i>${icon.warn}</i><i>${icon.err}</i>
${[1, 2, 3, 4, 5, 6].map((i) => `<span style="background:var(--chart-${i})"></span>`).join('')}</div></div>`;
  return `<div class="sim">${row('Visione tipica', '')}${row('Protanopia', 'protan')}${row('Deuteranopia', 'deutan')}</div>
<p class="note">Stessi colori simulati per chi distingue poco il rosso (protanopia) o il verde (deuteranopia). Ordine: accento, entrate, uscite, ok, attenzione, errore, 6 serie dei grafici. Lo stato non dipende mai dal solo colore: c’è sempre forma e parola.</p>`;
}

function article(id, idx) {
  const m = meta[id];
  const n = idx + 1;
  return `<article class="dir dir-${id}" id="dir-${id}" aria-labelledby="${id}-h">
<div class="dir-in">
<header class="dir-head">
  <p class="eyebrow">Direzione ${n}</p>
  <h2 id="${id}-h">${m.name}</h2>
  <p class="mood">${m.mood}</p>
  <fieldset class="seg" data-scope="${id}">
    <legend>Tema di questa colonna</legend>
    <label><input type="radio" name="theme-${id}" value="system" checked> Sistema</label>
    <label><input type="radio" name="theme-${id}" value="light"> Chiaro</label>
    <label><input type="radio" name="theme-${id}" value="dark"> Scuro</label>
  </fieldset>
</header>

<section aria-labelledby="${id}-type-h"><h3 id="${id}-type-h">Caratteri</h3>
  <p class="specimen"><span class="spec-display">Aa</span><span class="spec-fig">1.234,56</span></p>
  <p class="small">${m.pairing}.</p>
</section>

<section aria-labelledby="${id}-col-h"><h3 id="${id}-col-h">Colori</h3>
  ${swatches(id)}
  <h4>Come appaiono con il daltonismo</h4>
  ${simStrip(id)}
</section>

<section aria-labelledby="${id}-shape-h"><h3 id="${id}-shape-h">Forma e movimento</h3>
  <p class="small">${m.shape} ${m.motionNote}</p>
</section>

<section aria-labelledby="${id}-dash-h"><h3 id="${id}-dash-h">Esempio: cruscotto di money</h3>
  <div class="card dash" data-view="overview">
    <div class="dash-top">
      <div>
        <p class="label">Patrimonio</p>
        <p class="hero"><span class="count" aria-hidden="true" data-value="48320.15">48.320,15</span><span class="cur" aria-hidden="true"> €</span><span class="sr-only" aria-live="polite">48.320,15 euro</span></p>
        <p class="delta pos"><span aria-hidden="true">▲</span> +1,8% <span class="muted">questo mese</span></p>
      </div>
      <button type="button" class="btn btn-ghost btn-sm" data-action="refresh">Aggiorna</button>
    </div>
    ${sparkSvg(id)}
    <div class="switch" role="group" aria-label="Vista del cruscotto">
      <button type="button" class="tab" aria-pressed="true" data-view-to="overview">Panoramica</button>
      <button type="button" class="tab" aria-pressed="false" data-view-to="moves">Movimenti</button>
    </div>
    <div class="views">
      <div class="view view-overview">
        <p class="label">Spese di dicembre · ${eur(total)} €</p>
        ${stackSvg(id)}
        <ul class="legend">${legend}</ul>
        <button type="button" class="btn btn-ghost btn-sm expander" aria-expanded="false" aria-controls="${id}-more">Mostra dettagli</button>
        <div class="expand" id="${id}-more"><div class="expand-in" inert>
          <p class="small">La casa pesa il ${Math.round((820 / total) * 100)}% delle spese del mese. Rispetto a novembre la spesa è scesa di 38,20 €, i trasporti sono saliti di 12,00 €.</p>
        </div></div>
      </div>
      <div class="view view-moves" hidden>
        <table>
          <caption class="sr-only">Ultimi movimenti</caption>
          <thead><tr><th scope="col">Data</th><th scope="col">Descrizione</th><th scope="col" class="num">Importo</th></tr></thead>
          <tbody>
            <tr><td>12 dic</td><td>Stipendio <span class="badge">Entrate</span></td><td class="num pos"><span aria-hidden="true">▲ </span>+1.950,00 €</td></tr>
            <tr><td>13 dic</td><td>Supermercato <span class="badge">Spesa</span></td><td class="num neg"><span aria-hidden="true">▼ </span>−42,90 €</td></tr>
            <tr><td>14 dic</td><td>Abbonamento GTT <span class="badge">Trasporti</span></td><td class="num neg"><span aria-hidden="true">▼ </span>−38,00 €</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</section>

<section aria-labelledby="${id}-cv-h"><h3 id="${id}-cv-h">Esempio: intestazione del CV</h3>
  <div class="card cv">
    <div class="avatar" aria-hidden="true">RR</div>
    <div>
      <p class="cv-name">Raoul Rondinella</p>
      <p class="cv-role">Software engineer · Torino</p>
      <p class="cv-links"><a href="https://raoulrondinella.dev">raoulrondinella.dev</a><a href="https://github.com/RR2000">github.com/RR2000</a></p>
    </div>
  </div>
</section>

<section aria-labelledby="${id}-ctl-h"><h3 id="${id}-ctl-h">Bottoni e campi</h3>
  <div class="row">
    <button type="button" class="btn btn-primary">Salva</button>
    <button type="button" class="btn btn-secondary">Annulla</button>
    <button type="button" class="btn btn-ghost">Altro</button>
    <button type="button" class="btn btn-primary" disabled>Disattivo</button>
  </div>
  <div class="row"><span class="btn btn-primary focus-demo" aria-hidden="true">Così appare il focus</span></div>
  <div class="field">
    <label for="${id}-amount">Importo</label>
    <input id="${id}-amount" type="text" inputmode="decimal" value="42,90" autocomplete="off">
  </div>
  <div class="field">
    <label for="${id}-cat">Categoria</label>
    <select id="${id}-cat"><option>Spesa</option><option>Casa</option><option>Trasporti</option></select>
  </div>
  <div class="field">
    <label for="${id}-iban">IBAN</label>
    <input id="${id}-iban" type="text" value="IT60 X054" aria-invalid="true" aria-describedby="${id}-iban-err" autocomplete="off">
    <p class="err-msg" id="${id}-iban-err">${icon.err}<span><strong>Errore:</strong> l’IBAN è troppo corto.</span></p>
  </div>
  <div class="field">
    <label for="${id}-dis">Conto (non modificabile)</label>
    <input id="${id}-dis" type="text" value="Conto principale" disabled>
  </div>
  <div class="field check"><input id="${id}-chk" type="checkbox" checked><label for="${id}-chk">Ricordami i pagamenti in scadenza</label></div>
</section>

<section aria-labelledby="${id}-badge-h"><h3 id="${id}-badge-h">Etichette</h3>
  <p class="row">
    <span class="badge">Spesa</span><span class="badge">Casa</span>
    <span class="badge st st-ok">${icon.ok}Pagato</span>
    <span class="badge st st-warn">${icon.warn}In scadenza</span>
    <span class="badge st st-err">${icon.err}Errore</span>
    <span class="badge st st-info">${icon.info}Novità</span>
  </p>
</section>

<section aria-labelledby="${id}-alert-h"><h3 id="${id}-alert-h">Avvisi</h3>
  <div class="alert al-ok">${icon.ok}<p><strong>Fatto:</strong> estratto conto importato, 124 movimenti.</p></div>
  <div class="alert al-warn">${icon.warn}<p><strong>Attenzione:</strong> la rata del condominio scade venerdì.</p></div>
  <div class="alert al-err">${icon.err}<p><strong>Errore:</strong> la banca non risponde. Riprovo tra 10 minuti.</p></div>
</section>

<section aria-labelledby="${id}-list-h"><h3 id="${id}-list-h">Movimento: elementi che entrano</h3>
  <button type="button" class="btn btn-secondary btn-sm" data-action="add">Aggiungi un movimento</button>
  <ul class="moves" aria-live="polite">
    <li><span>Caffè</span><span class="num neg"><span aria-hidden="true">▼ </span>−1,30 €</span></li>
    <li><span>Rimborso</span><span class="num pos"><span aria-hidden="true">▲ </span>+25,00 €</span></li>
  </ul>
</section>
</div>
</article>`;
}

const css = `
${fontFaces}
:root{--dur-fast:${motion.durFast};--dur-base:${motion.durBase};--dur-slow:${motion.durSlow};--ease-out:${motion.easeOut};--ease-emph:${motion.easeEmph};--spring-gentle:${motion.springGentle};--spring-lively:${motion.springLively};
  --page-bg:#eef0f3;--page-fg:#14171c;--page-muted:#4f5663;--page-line:#d5d9e0;--page-focus:#1f5bd6;color-scheme:light dark}
@media (prefers-color-scheme: dark){:root:where(:not([data-page="light"])){--page-bg:#0b0c0f;--page-fg:#e9ebef;--page-muted:#a2a8b3;--page-line:#2a2e36;--page-focus:#86a9ff}}
:root[data-page="dark"]{--page-bg:#0b0c0f;--page-fg:#e9ebef;--page-muted:#a2a8b3;--page-line:#2a2e36;--page-focus:#86a9ff}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--page-bg);color:var(--page-fg);font:16px/1.55 system-ui,-apple-system,'Segoe UI',sans-serif}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.skip{position:absolute;left:1rem;top:-4rem;background:var(--page-fg);color:var(--page-bg);padding:.6rem 1rem;border-radius:8px;z-index:10}
.skip:focus{top:1rem;outline:2px solid var(--page-focus);outline-offset:2px}
:focus-visible{outline:2px solid var(--page-focus);outline-offset:2px}
.page-head{max-width:72rem;margin:0 auto;padding:2.5rem 1.25rem 1rem}
.page-head h1{font-size:clamp(1.6rem,1.2rem + 1.6vw,2.3rem);line-height:1.15;margin:0 0 .6rem;letter-spacing:-.02em}
.page-head p{max-width:46rem;color:var(--page-muted);margin:.4rem 0}
.page-head ul{color:var(--page-muted);max-width:46rem;padding-left:1.2rem}
.controls{display:flex;flex-wrap:wrap;gap:1rem 2rem;margin-top:1.2rem}
.controls fieldset{border:0;padding:0;margin:0}
.controls legend{font-weight:600;font-size:.9rem;margin-bottom:.3rem}
.pill-group{display:flex;flex-wrap:wrap;gap:.4rem}
.pill-group label{display:inline-flex;align-items:center;gap:.4rem;min-height:44px;padding:0 .9rem;border:1px solid var(--page-line);border-radius:999px;cursor:pointer;background:transparent}
.pill-group label:has(input:checked){border-color:var(--page-fg);font-weight:600}
.pill-group input{accent-color:var(--page-focus);width:1.1rem;height:1.1rem;margin:0}
.pill-group input:focus-visible{outline:none}
.pill-group label:has(input:focus-visible){outline:2px solid var(--page-focus);outline-offset:2px}
main{max-width:120rem;margin:0 auto;padding:1rem 1.25rem 4rem;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr));gap:1.25rem;align-items:start}

/* ---------- a direction ---------- */
.dir{background:var(--bg);color:var(--fg);font-family:var(--font-text);border-radius:calc(var(--radius-card) + 6px);border:1px solid var(--line);min-width:0;
  transition:background-color var(--dur-slow) var(--ease-out),color var(--dur-slow) var(--ease-out)}
.dir-in{padding:1.5rem 1.25rem 2rem}
.dir h2,.dir h3,.dir h4,.dir .hero,.dir .cv-name,.spec-display{font-family:var(--font-display);font-weight:var(--head-weight);letter-spacing:var(--head-tracking)}
.dir h2{font-size:2rem;line-height:1.1;margin:.1rem 0 .5rem}
.dir h3{font-size:1.15rem;margin:2rem 0 .75rem}
.dir h4{font-size:.95rem;margin:1rem 0 .5rem}
.eyebrow{margin:0;color:var(--muted);font-size:.85rem;text-transform:uppercase;letter-spacing:.08em}
.mood{margin:.2rem 0 1rem;color:var(--muted)}
.small,.note{font-size:.92rem;color:var(--muted)}
.muted{color:var(--muted)}
.dir a{color:var(--accent-text);text-underline-offset:.18em}
.dir :focus-visible{outline:2px solid var(--focus);outline-offset:2px}
.seg{border:0;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:.35rem}
.seg legend{font-size:.85rem;color:var(--muted);margin-bottom:.3rem;padding:0}
.seg label{display:inline-flex;align-items:center;gap:.4rem;min-height:44px;padding:0 .8rem;border:1px solid var(--line);border-radius:var(--radius-ctl);cursor:pointer;background:var(--surface)}
.seg label:has(input:checked){border-color:var(--accent);color:var(--accent-text);font-weight:600}
.seg input{accent-color:var(--accent);margin:0;width:1.05rem;height:1.05rem}
.dir .seg input:focus-visible{outline:none}
.seg label:has(input:focus-visible){outline:2px solid var(--focus);outline-offset:2px}
.specimen{display:flex;align-items:baseline;gap:1.2rem;margin:.2rem 0}
.spec-display{font-size:3.4rem;line-height:1}
.spec-fig{font-family:var(--font-figures);font-size:1.6rem;font-variant-numeric:tabular-nums}
.ramp{list-style:none;padding:0;margin:0 0 .8rem;display:grid;grid-template-columns:repeat(auto-fill,minmax(5.2rem,1fr));gap:.5rem}
.ramp li{display:flex;flex-direction:column;gap:.25rem;font-size:.78rem;color:var(--muted)}
.sw{display:block;height:2.4rem;border-radius:calc(var(--radius-ctl) / 2 + 2px);border:1px solid var(--line)}
.dir-grafite .sw{border-radius:10px}
.sim{display:grid;gap:.4rem}
.simrow{display:flex;flex-wrap:wrap;gap:.25rem .5rem;align-items:center}
.simlabel{flex:0 0 7.5rem}
.simsw{flex:1 1 14rem}
.simlabel{font-size:.82rem;color:var(--muted)}
.simsw{display:flex;flex-wrap:wrap;gap:3px;align-items:center}
.simsw span{width:1.25rem;height:1.25rem;border-radius:4px;display:inline-block}
.simsw i{display:inline-flex}
.ico{width:1.15rem;height:1.15rem;flex:none}

.card{background:var(--surface);border:var(--card-border);border-radius:var(--radius-card);box-shadow:var(--shadow);padding:1.1rem;transition:background-color var(--dur-slow) var(--ease-out)}
.label{margin:0;color:var(--muted);font-size:.88rem}
.dash-top{display:flex;justify-content:space-between;align-items:flex-start;gap:.75rem;flex-wrap:wrap}
.hero{margin:.1rem 0 0;font-size:clamp(1.7rem,1.3rem + 1.6vw,2.2rem);white-space:nowrap;line-height:1.1;font-variant-numeric:tabular-nums}
.hero .count{font-family:var(--font-figures)}
.dir-quiete .hero .count{font-family:var(--font-text);font-weight:640}
.delta{margin:.25rem 0 .6rem;font-weight:600}
.pos{color:var(--pos)}.neg{color:var(--neg)}
.spark{width:100%;height:auto;display:block;margin:.25rem 0 .75rem}
.switch{display:flex;gap:.3rem;padding:.25rem;background:var(--surface2);border-radius:calc(var(--radius-ctl) + 4px);margin-bottom:.9rem;width:max-content;max-width:100%;flex-wrap:wrap}
.tab{font:inherit;min-height:44px;padding:0 1rem;border:0;border-radius:var(--radius-ctl);background:transparent;color:var(--muted);cursor:pointer}
.tab[aria-pressed="true"]{background:var(--surface);color:var(--fg);font-weight:600;box-shadow:0 0 0 1px var(--control)}
.dir-carta .switch{background:transparent;border-bottom:1px solid var(--line);border-radius:0;padding:0;gap:1rem}
.dir-carta .tab{border-radius:0;padding:0 .2rem;border-bottom:2px solid transparent}
.dir-carta .tab[aria-pressed="true"]{box-shadow:none;background:transparent;border-bottom-color:var(--accent)}
.views{view-transition-name:none}
.stack{width:100%;height:16px;display:block;margin:.5rem 0}
.legend{list-style:none;padding:0;margin:.25rem 0 .6rem;display:grid;gap:.2rem}
.legend li{display:grid;grid-template-columns:.9rem 1fr auto;gap:.5rem;align-items:center;font-size:.92rem}
.key{width:.75rem;height:.75rem;border-radius:3px}
.lval{font-variant-numeric:tabular-nums}
.expand{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--dur-slow) var(--ease-emph)}
.expand.open{grid-template-rows:1fr}
.expand-in{overflow:hidden;min-height:0}
.expand-in p{margin:.5rem 0 0}
table{width:100%;border-collapse:collapse;font-size:.92rem}
th{text-align:left;font-weight:600;color:var(--muted);font-size:.82rem;padding:.4rem .3rem;border-bottom:1px solid var(--line)}
td{padding:.55rem .3rem;border-bottom:1px solid var(--line);vertical-align:top}
.num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap;font-family:var(--font-text)}
.dir-quiete .num{font-family:var(--font-figures);font-size:.88rem}
.cv{display:flex;gap:1rem;align-items:center;flex-wrap:wrap}
.avatar{width:3.5rem;height:3.5rem;border-radius:50%;display:grid;place-items:center;background:var(--accent-soft);color:var(--accent-text);font-family:var(--font-display);font-weight:700;font-size:1.2rem}
.dir-carta .avatar{border-radius:4px}
.cv-name{margin:0;font-size:1.45rem;line-height:1.2}
.cv-role{margin:.1rem 0;color:var(--muted)}
.cv-links{margin:.2rem 0 0;display:flex;flex-wrap:wrap;gap:.25rem 1rem}
.row{display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;margin:0 0 .9rem}
.btn{font:inherit;font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:.4rem;min-height:44px;padding:0 1.1rem;border-radius:var(--radius-ctl);border:1px solid transparent;cursor:pointer;
  transition:background-color var(--dur-fast) var(--ease-out),transform var(--dur-base) var(--ease-press),box-shadow var(--dur-fast) var(--ease-out)}
.btn-sm{min-height:44px;padding:0 .85rem;font-size:.92rem}
.btn-primary{background:var(--accent);color:var(--on-accent)}
.btn-primary:hover{background:var(--accent-hover)}
.btn-secondary{background:var(--surface);color:var(--fg);border-color:var(--control)}
.btn-secondary:hover{background:var(--surface2)}
.btn-ghost{background:transparent;color:var(--accent-text)}
.btn-ghost:hover{background:var(--accent-soft)}
.btn:active:not(:disabled){transform:scale(.97)}
.btn:disabled{background:var(--disabled-bg);color:var(--disabled-fg);border-color:transparent;cursor:not-allowed}
.focus-demo{outline:2px solid var(--focus);outline-offset:2px;cursor:default}
.field{display:grid;gap:.3rem;margin:0 0 .9rem}
.field label{font-weight:600;font-size:.92rem}
.field input[type=text],.field select{font:inherit;color:var(--fg);background:var(--surface);min-height:44px;padding:0 .8rem;border:1px solid var(--control);border-radius:var(--radius-ctl);width:100%;max-width:22rem}
.dir-grafite .field input[type=text],.dir-grafite .field select{border-radius:12px}
.field input:focus-visible,.field select:focus-visible{outline:2px solid var(--focus);outline-offset:2px;border-color:var(--focus)}
.field input[aria-invalid=true]{border-color:var(--err-text);border-width:2px}
.field input:disabled{background:var(--disabled-bg);color:var(--disabled-fg);border-style:dashed}
.err-msg{display:flex;gap:.4rem;align-items:flex-start;color:var(--err-text);margin:0;font-size:.92rem}
.check{grid-template-columns:auto 1fr;align-items:center;gap:.6rem}
.check input{width:1.5rem;height:1.5rem;accent-color:var(--accent);margin:0}
.check label{font-weight:400}
.badge{display:inline-flex;align-items:center;gap:.3rem;padding:.15rem .6rem;border-radius:var(--radius-badge);background:var(--surface2);color:var(--fg);font-size:.82rem;font-weight:600;border:1px solid var(--line);white-space:nowrap}
td .badge{margin-left:.3rem}
.badge .ico{width:.95rem;height:.95rem}
.st-ok{background:var(--ok-bg);color:var(--ok-text)}
.st-warn{background:var(--warn-bg);color:var(--warn-text)}
.st-err{background:var(--err-bg);color:var(--err-text)}
.st-info{background:var(--info-bg);color:var(--info-text)}
.alert{display:flex;gap:.6rem;align-items:flex-start;padding:.75rem .9rem;border-radius:var(--radius-ctl);margin:0 0 .5rem;border:1px solid var(--line)}
.dir-grafite .alert{border-radius:14px}
.alert p{margin:0}
.al-ok{background:var(--ok-bg);color:var(--ok-text)}
.al-warn{background:var(--warn-bg);color:var(--warn-text)}
.al-err{background:var(--err-bg);color:var(--err-text)}
.moves{list-style:none;padding:0;margin:.75rem 0 0}
.moves li{display:flex;justify-content:space-between;gap:1rem;padding:.55rem .1rem;border-bottom:1px solid var(--line)}
.moves li.enter{animation:enter var(--dur-slow) var(--ease-press) both}
@keyframes enter{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
@keyframes fade{from{opacity:0}to{opacity:1}}
::view-transition-old(root),::view-transition-new(root){animation-duration:var(--dur-slow)}
.dash .views{view-transition-name:var(--vt-name, none)}

/* reduced motion: system setting or the page toggle. Movement becomes a short fade or nothing. */
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{transition-duration:1ms !important;animation-duration:1ms !important;scroll-behavior:auto !important}
  .moves li.enter{animation:fade var(--dur-fast) linear both !important}
  .btn:active:not(:disabled){transform:none}
}
html.reduce-motion *,html.reduce-motion *::before,html.reduce-motion *::after{transition-duration:1ms !important;animation-duration:1ms !important}
html.reduce-motion .moves li.enter{animation:fade 120ms linear both !important}
html.reduce-motion .btn:active:not(:disabled){transform:none}
@media (forced-colors: active){.sw,.simsw span,.key{forced-color-adjust:none}.btn{border:1px solid ButtonText}}
`;

const js = `
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('reduce-motion');
const vt=(fn)=>{if(document.startViewTransition&&!reduce())document.startViewTransition(fn);else fn();};
// per-column theme
document.querySelectorAll('.seg').forEach(fs=>fs.addEventListener('change',e=>{const art=document.getElementById('dir-'+fs.dataset.scope);vt(()=>{e.target.value==='system'?art.removeAttribute('data-theme'):art.setAttribute('data-theme',e.target.value)});}));
// global controls
document.querySelectorAll('input[name=all-theme]').forEach(r=>r.addEventListener('change',()=>{const v=r.value;vt(()=>{
  document.documentElement.toggleAttribute('data-page',v!=='system');if(v!=='system')document.documentElement.dataset.page=v;
  document.querySelectorAll('.dir').forEach(a=>{v==='system'?a.removeAttribute('data-theme'):a.setAttribute('data-theme',v);const id=a.id.slice(4);const x=a.querySelector('input[name=theme-'+id+'][value='+v+']');if(x)x.checked=true;});});}));
document.querySelectorAll('input[name=sim]').forEach(r=>r.addEventListener('change',()=>{document.querySelector('main').style.filter=r.value==='none'?'':'url(#f-'+r.value+')';}));
document.getElementById('rm').addEventListener('change',e=>document.documentElement.classList.toggle('reduce-motion',e.target.checked));
const fmt=v=>v.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2,useGrouping:'always'});
// deep links: #theme=dark&sim=protan&motion=reduced (handy to share a view)
const q=new URLSearchParams(location.hash.slice(1));
if(q.get('theme')){const r=document.querySelector('input[name=all-theme][value='+q.get('theme')+']');if(r){r.checked=true;r.dispatchEvent(new Event('change'));}}
if(q.get('sim')){const r=document.querySelector('input[name=sim][value='+q.get('sim')+']');if(r){r.checked=true;r.dispatchEvent(new Event('change'));}}
if(q.get('motion')==='reduced'){const r=document.getElementById('rm');r.checked=true;r.dispatchEvent(new Event('change'));}
document.querySelectorAll('.dir').forEach(art=>{
  // count to the new value (max 400 ms, instant with reduced motion)
  const c=art.querySelector('.count'),live=art.querySelector('.hero .sr-only');let up=true;
  art.querySelector('[data-action=refresh]').addEventListener('click',()=>{const from=+c.dataset.value;const to=up?from+590.25:from-590.25;up=!up;c.dataset.value=to;live.textContent=fmt(to)+' euro';
    if(reduce()){c.textContent=fmt(to);return;}const t0=performance.now(),D=400;const step=t=>{const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);c.textContent=fmt(from+(to-from)*e);if(k<1)requestAnimationFrame(step);};requestAnimationFrame(step);});
  // overview / movements: same-document view transition where supported
  const views=art.querySelector('.views');
  art.querySelectorAll('[data-view-to]').forEach(b=>b.addEventListener('click',()=>{const to=b.dataset.viewTo;views.style.setProperty('--vt-name','views-'+art.id);
    vt(()=>{art.querySelectorAll('[data-view-to]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));art.querySelector('.view-overview').hidden=to!=='overview';art.querySelector('.view-moves').hidden=to!=='moves';});}));
  // card that expands to its detail
  const ex=art.querySelector('.expander'),panel=art.querySelector('.expand'),inner=panel.firstElementChild;
  ex.addEventListener('click',()=>{const open=ex.getAttribute('aria-expanded')!=='true';ex.setAttribute('aria-expanded',String(open));ex.textContent=open?'Nascondi dettagli':'Mostra dettagli';panel.classList.toggle('open',open);inner.inert=!open;});
  // list items entering
  const items=[['Pizza','neg','−18,50'],['Bonifico da Marco','pos','+40,00'],['Benzina','neg','−55,00'],['Cashback','pos','+3,20']];let i=0;
  art.querySelector('[data-action=add]').addEventListener('click',()=>{const [n,k,v]=items[i++%items.length];const li=document.createElement('li');li.className='enter';
    li.innerHTML='<span>'+n+'</span><span class="num '+k+'"><span aria-hidden="true">'+(k==='pos'?'▲ ':'▼ ')+'</span>'+v+' €</span>';const ul=art.querySelector('.moves');ul.prepend(li);while(ul.children.length>5)ul.lastElementChild.remove();});
});
`;

const html = `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Design system: tre direzioni</title>
<style>${css}</style>
</head>
<body>
<a class="skip" href="#main">Salta alle direzioni</a>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
<filter id="f-protan"><feColorMatrix type="matrix" values="${fm(M.protan)}"/></filter>
<filter id="f-deutan"><feColorMatrix type="matrix" values="${fm(M.deutan)}"/></filter>
</svg>
<header class="page-head">
<h1>Tre direzioni per il design system</h1>
<p>Tutte e tre sono calme e pulite; cambiano carattere, colore, forma e movimento. Scegli guardando gli esempi veri: cruscotto, CV, bottoni, campi, avvisi.</p>
<p>Regole comuni a tutte e tre (non si scelgono, valgono sempre):</p>
<ul>
<li>Contrasti WCAG 2.2 AA in chiaro e in scuro: testo almeno 4,5:1, bordi dei campi e focus almeno 3:1.</li>
<li>Mai un significato affidato al solo colore: stati con icona e parola, importi con segno e freccia (▲ entrate, ▼ uscite).</li>
<li>Palette pensate per chi ha un daltonismo: niente coppie rosso/verde, le differenze passano su blu/giallo e sulla luminosità.</li>
<li>Focus sempre visibile, bersagli tattili da 44 px, testo che regge lo zoom al 200% e schermi stretti fino a 320 px.</li>
<li>Movimento breve (sotto i 400 ms) e solo per spiegare un cambiamento; con il movimento ridotto diventa una dissolvenza o niente.</li>
</ul>
<div class="controls">
<fieldset><legend>Tema di tutte le colonne</legend><div class="pill-group">
<label><input type="radio" name="all-theme" value="system" checked> Sistema</label>
<label><input type="radio" name="all-theme" value="light"> Chiaro</label>
<label><input type="radio" name="all-theme" value="dark"> Scuro</label></div></fieldset>
<fieldset><legend>Simula la visione dei colori</legend><div class="pill-group">
<label><input type="radio" name="sim" value="none" checked> Tipica</label>
<label><input type="radio" name="sim" value="protan"> Protanopia</label>
<label><input type="radio" name="sim" value="deutan"> Deuteranopia</label></div></fieldset>
<fieldset><legend>Movimento</legend><div class="pill-group">
<label><input type="checkbox" id="rm"> Simula movimento ridotto</label></div></fieldset>
</div>
</header>
<main id="main" tabindex="-1">
${ids.map(article).join('\n')}
</main>
<style>${dirCss}</style>
<script>${js}</script>
</body>
</html>
`;

writeFileSync(new URL('./directions.html', import.meta.url), html);
console.log('wrote explorations/directions.html', html.length, 'bytes');
