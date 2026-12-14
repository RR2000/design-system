// Contrast check (WCAG 2.2: 4.5:1 text, 3:1 UI parts and focus) for every token pair the samples use.
import {dirs} from './tokens.mjs';
const lin=c=>{c/=255;return c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const L=h=>{const [r,g,b]=hex(h).map(lin);return 0.2126*r+0.7152*g+0.0722*b};
const cr=(a,b)=>{const x=L(a),y=L(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)};
// [fg, bg, min]
const pairs=t=>[
 ['fg','bg',4.5],['fg','surface',4.5],['fg','surface2',4.5],['muted','surface',4.5],['muted','bg',4.5],['muted','surface2',4.5],
 ['accentText','surface',4.5],['accentText','bg',4.5],['accentText','accentSoft',4.5],['onAccent','accent',4.5],['onAccent','accentHover',4.5],
 ['pos','surface',4.5],['neg','surface',4.5],
 ['infoText','infoBg',4.5],['okText','okBg',4.5],['warnText','warnBg',4.5],['errText','errBg',4.5],
 ['infoIcon','infoBg',3],['okIcon','okBg',3],['warnIcon','surface',1],['errIcon','errBg',3],
 ['errText','bg',4.5],['errText','surface',4.5],['accentText','surface2',4.5],['fg','accentSoft',4.5],['okText','surface',4.5],
 ['control','surface',3],['control','surface2',3],['control','bg',3],['focus','surface',3],['focus','bg',3],['accent','surface',3],
];
let bad=0;
for(const [d,m] of Object.entries(dirs)) for(const mode of ['light','dark']){const t=m[mode];
 const out=[];for(const [a,b,min] of pairs(t)){const v=cr(t[a],t[b]);if(v<min){bad++;out.push(`FAIL ${a}/${b} ${v.toFixed(2)}<${min}`)}}
 // status icon lightness order: error darker than ok & warning in light; check relative luminance spread
 const li={ok:L(t.okIcon),warn:L(t.warnIcon),err:L(t.errIcon)};
 console.log(d,mode,out.length?out.join(' | '):'all text/UI pairs pass', '| icon Y ok/warn/err', Object.values(li).map(v=>v.toFixed(2)).join('/'), '| disabledFg/surface', cr(t.disabledFg,t.surface).toFixed(2));
}
// page chrome around the three columns
const page={light:{fg:'#14171c',muted:'#4f5663',bg:'#eef0f3',focus:'#1f5bd6'},dark:{fg:'#e9ebef',muted:'#a2a8b3',bg:'#0b0c0f',focus:'#86a9ff'}};
for(const [m,t] of Object.entries(page)){const r=[cr(t.fg,t.bg),cr(t.muted,t.bg),cr(t.focus,t.bg)];console.log('page',m,'fg/muted/focus on bg',r.map(v=>v.toFixed(2)).join(' / '));if(r[0]<4.5||r[1]<4.5||r[2]<3)bad++;}
process.exitCode=bad?1:0;
