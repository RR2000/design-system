// Draft colour tokens for the three directions (light and dark). Single source for directions.html and check.mjs.
export const dirs = {
 quiete: { light: {bg:'#f5f6f8',surface:'#ffffff',surface2:'#eef0f3',line:'#e1e4e9',control:'#7a8291',fg:'#12161d',muted:'#545d6b',
   accent:'#1f5bd6',accentHover:'#1a4cb5',onAccent:'#ffffff',accentSoft:'#e7eefc',accentText:'#1f5bd6',focus:'#1f5bd6',
   pos:'#1f5bd6',neg:'#a8480a',
   infoText:'#1f5bd6',infoBg:'#e7eefc',infoIcon:'#1f5bd6', okText:'#0b6b63',okBg:'#e1f3f0',okIcon:'#128a7d',
   warnText:'#7a5200',warnBg:'#fcf1d6',warnIcon:'#e3a008', errText:'#a12f0b',errBg:'#fbe8e1',errIcon:'#a12f0b',
   disabledFg:'#8f96a3',disabledBg:'#eef0f3',
   chart:['#2f6fe4','#f07a2a','#10a99a','#e8a300','#7a56e0','#e0679d']},
  dark: {bg:'#0d1015',surface:'#151a21',surface2:'#1c222b',line:'#29303b',control:'#737c8d',fg:'#e7eaf0',muted:'#9aa3b1',
   accent:'#5b8cf6',accentHover:'#7aa2fa',onAccent:'#0a0d12',accentSoft:'#17233b',accentText:'#86a9ff',focus:'#86a9ff',
   pos:'#86a9ff',neg:'#f29a58',
   infoText:'#8fb2ff',infoBg:'#17233b',infoIcon:'#6f99fb', okText:'#5fd3c4',okBg:'#0f2a28',okIcon:'#2cc0ae',
   warnText:'#f2c35b',warnBg:'#2d2510',warnIcon:'#f2b632', errText:'#ffa587',errBg:'#35170e',errIcon:'#e0643a',
   disabledFg:'#5f6776',disabledBg:'#1c222b',
   chart:['#4d86f0','#e66d22','#14a898','#c08805','#9277ec','#e05a92']}},
 carta: { light: {bg:'#f6f3ee',surface:'#fffdf8',surface2:'#efebe3',line:'#e2dcd0',control:'#7e7669',fg:'#1d1b17',muted:'#5c564c',
   accent:'#0b6e69',accentHover:'#085a56',onAccent:'#ffffff',accentSoft:'#e0efec',accentText:'#0b6e69',focus:'#0b6e69',
   pos:'#2558c4',neg:'#a8480a',
   infoText:'#2558c4',infoBg:'#e6edfa',infoIcon:'#2558c4', okText:'#0b6e69',okBg:'#e0efec',okIcon:'#118a7e',
   warnText:'#7a5200',warnBg:'#faefd4',warnIcon:'#dc9b0b', errText:'#9e300d',errBg:'#f8e6df',errIcon:'#9e300d',
   disabledFg:'#9a9286',disabledBg:'#efebe3',
   chart:['#13998e','#e0782d','#3d72d9','#d99a07','#8a5fd1','#d4668f']},
  dark: {bg:'#12110f',surface:'#1b1916',surface2:'#24211d',line:'#34302a',control:'#7e7669',fg:'#ede8de',muted:'#a8a093',
   accent:'#45b5aa',accentHover:'#62c6bc',onAccent:'#0a1110',accentSoft:'#11292a',accentText:'#5fc6bb',focus:'#5fc6bb',
   pos:'#8fb2ff',neg:'#f29a58',
   infoText:'#8fb2ff',infoBg:'#1a2336',infoIcon:'#6f99fb', okText:'#5fc6bb',okBg:'#11292a',okIcon:'#2fb3a6',
   warnText:'#f0c25e',warnBg:'#2c2410',warnIcon:'#efb436', errText:'#ffa587',errBg:'#34170f',errIcon:'#dd6440',
   disabledFg:'#6a6359',disabledBg:'#24211d',
   chart:['#1aa497','#de7230','#4f83e8','#c08a0e','#9a76e2','#dc5f92']}},
 grafite: { light: {bg:'#f3f3f6',surface:'#ffffff',surface2:'#ececf1',line:'#dfdfe6',control:'#7a7987',fg:'#16151b',muted:'#57556a',
   accent:'#5a3fd8',accentHover:'#4a31bb',onAccent:'#ffffff',accentSoft:'#eeebfd',accentText:'#5a3fd8',focus:'#5a3fd8',
   pos:'#2559c9',neg:'#a8480a',
   infoText:'#2559c9',infoBg:'#e7edfb',infoIcon:'#2559c9', okText:'#0b6b63',okBg:'#e1f3f0',okIcon:'#128a7d',
   warnText:'#7a5200',warnBg:'#fcf1d6',warnIcon:'#e3a008', errText:'#a12f0b',errBg:'#fbe8e1',errIcon:'#a12f0b',
   disabledFg:'#8f8d9c',disabledBg:'#ececf1',
   chart:['#7357e6','#e0a106','#0fae9c','#ee7432','#2f7fe0','#e46aa6']},
  dark: {bg:'#0e0e12',surface:'#17171d',surface2:'#1f1f27',line:'#2d2d37',control:'#75747f',fg:'#ececf2',muted:'#a3a1b0',
   accent:'#9a86ff',accentHover:'#b0a1ff',onAccent:'#110d24',accentSoft:'#221d3d',accentText:'#b0a1ff',focus:'#b0a1ff',
   pos:'#8fb2ff',neg:'#f29a58',
   infoText:'#8fb2ff',infoBg:'#18213a',infoIcon:'#6f99fb', okText:'#5fd3c4',okBg:'#0f2a28',okIcon:'#2cc0ae',
   warnText:'#f2c35b',warnBg:'#2d2510',warnIcon:'#f2b632', errText:'#ffa587',errBg:'#35170e',errIcon:'#e0643a',
   disabledFg:'#62616d',disabledBg:'#1f1f27',
   chart:['#8f77f2','#c08805','#14a898','#e66d22','#3f86ea','#e05a9c']}},
};

// Shared motion scale. Durations stay short (max ~400 ms) and motion only explains a change.
export const motion = {
  durFast: '120ms', durBase: '200ms', durSlow: '320ms',
  easeOut: 'cubic-bezier(0.2, 0, 0, 1)',
  easeEmph: 'cubic-bezier(0.3, 0, 0, 1.0)',
  // spring-like curves (CSS linear()), gentle = ~2% overshoot, lively = ~9% overshoot
  springGentle: 'linear(0, 0.034 1.2%, 0.131 2.5%, 0.286 4%, 0.484 5.8%, 0.683 7.9%, 0.841 10.1%, 0.944 12.4%, 1 14.9%, 1.021 17.5%, 1.02 20.6%, 1.007 26.3%, 1 33.6%, 0.999 46.9%, 1)',
  springLively: 'linear(0, 0.009, 0.035 2.1%, 0.141 4.4%, 0.281 6.7%, 0.723 12.9%, 0.938 16.7%, 1.017 19.4%, 1.077 23.1%, 1.089 26.3%, 1.071 30.4%, 1.019 38.5%, 0.996 45.9%, 0.991 54.4%, 1.001 79.4%, 1)',
};

// What makes each direction itself: type, shape, depth, motion personality.
export const meta = {
  quiete: {
    name: 'Quiete', mood: 'Fredda e silenziosa: grigi azzurrati, un solo blu deciso, tanta aria. Fa pensare a una buona app di banca.',
    display: "'Inter', system-ui, sans-serif", text: "'Inter', system-ui, sans-serif", figures: "'IBM Plex Mono', ui-monospace, monospace",
    pairing: 'Inter per tutto il testo, IBM Plex Mono per cifre e dettagli tecnici',
    radiusCard: '12px', radiusCtl: '10px', radiusBadge: '999px',
    shadowLight: '0 1px 2px rgba(16,24,40,.06), 0 4px 14px rgba(16,24,40,.06)', shadowDark: 'none', borderDark: '1px solid var(--line)', borderLight: '1px solid var(--line)',
    shape: 'Angoli morbidi ma non tondi (12 px), ombre leggerissime in chiaro, solo superfici a gradini in scuro.',
    press: 'springGentle', motionNote: 'Movimento a molla appena accennata: le cose si assestano, non rimbalzano.',
    headWeight: 620, letterHead: '-0.02em',
  },
  carta: {
    name: 'Carta', mood: 'Calda e editoriale: carta avorio, inchiostro, un verde petrolio. Sembra un bel libro più che un\u2019app.',
    display: "'Newsreader', Georgia, serif", text: "'Source Sans 3', system-ui, sans-serif", figures: "'Newsreader', Georgia, serif",
    pairing: 'Newsreader (serif) per titoli e cifre grandi, Source Sans 3 per il testo',
    radiusCard: '4px', radiusCtl: '4px', radiusBadge: '4px',
    shadowLight: 'none', shadowDark: 'none', borderDark: '1px solid var(--line)', borderLight: '1px solid var(--line)',
    shape: 'Angoli quasi vivi (4 px), nessuna ombra: separano solo linee sottili, come su una pagina stampata.',
    press: 'easeOut', motionNote: 'Movimento sobrio: dissolvenze e scorrimenti brevi, niente molle.',
    headWeight: 560, letterHead: '-0.01em',
  },
  grafite: {
    name: 'Grafite', mood: 'Geometrica e morbida: grafite, viola elettrico, forme a pillola. Più carattere, sempre ordinata.',
    display: "'Space Grotesk', system-ui, sans-serif", text: "'Manrope', system-ui, sans-serif", figures: "'Space Grotesk', system-ui, sans-serif",
    pairing: 'Space Grotesk per titoli e cifre, Manrope per il testo',
    radiusCard: '18px', radiusCtl: '999px', radiusBadge: '999px',
    shadowLight: '0 2px 4px rgba(20,18,40,.05), 0 12px 32px rgba(20,18,40,.08)', shadowDark: 'inset 0 1px 0 rgba(255,255,255,.06)', borderDark: '1px solid var(--line)', borderLight: '1px solid transparent',
    shape: 'Card molto arrotondate (18 px), bottoni a pillola, ombre ampie e morbide in chiaro.',
    press: 'springLively', motionNote: 'Movimento più vivo: molla con un piccolo rimbalzo, sempre sotto i 400 ms.',
    headWeight: 600, letterHead: '-0.02em',
  },
};

// ---------------------------------------------------------------------------------------------------------------
// Grafite v2: semantic, product-neutral names. Sites use only these names (CSS custom properties in tokens.css).
// Colour keys above map to `--color-*` names; no product names ever appear in a token.
export const semantic = {
  bg: 'color.bg', surface: 'color.bg.surface', surface2: 'color.bg.surface-2',
  line: 'color.border', control: 'color.border.control',
  fg: 'color.text', muted: 'color.text.muted', onAccent: 'color.text.on-accent',
  accent: 'color.accent', accentHover: 'color.accent.hover', accentSoft: 'color.accent.soft', accentText: 'color.accent.text',
  focus: 'color.focus',
  pos: 'color.value.up', neg: 'color.value.down',
  infoText: 'color.status.info.text', infoBg: 'color.status.info.bg', infoIcon: 'color.status.info.icon',
  okText: 'color.status.success.text', okBg: 'color.status.success.bg', okIcon: 'color.status.success.icon',
  warnText: 'color.status.warning.text', warnBg: 'color.status.warning.bg', warnIcon: 'color.status.warning.icon',
  errText: 'color.status.error.text', errBg: 'color.status.error.bg', errIcon: 'color.status.error.icon',
  disabledFg: 'color.disabled.text', disabledBg: 'color.disabled.bg',
  chart: 'color.chart', // color.chart.1 ... color.chart.6
};

export const typography = {
  'font.family.display': "'Space Grotesk', system-ui, sans-serif",
  'font.family.text': "'Manrope', system-ui, sans-serif",
  // Figures and technical values: see "Where the mono goes" in README.md.
  'font.family.mono': "'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace",
  'font.weight.mono.strong': '600', // big totals and key figures
  'font.weight.mono.regular': '400', // tables, ids, axis ticks
  'font.size.body': '1rem', 'font.size.reading': '1.0625rem', 'font.size.small': '0.875rem', 'font.size.eyebrow': '0.75rem',
  // Text style label-eyebrow: small mono caps over a figure (SALDO, ENTRATE). Muted colour, AA at 12 px.
  'text.label-eyebrow': { family: 'font.family.mono', size: '0.75rem', weight: '500', letterSpacing: '0.08em', transform: 'uppercase', color: 'color.text.muted' },
};

export const space = { 'space.1': '0.25rem', 'space.2': '0.5rem', 'space.3': '0.75rem', 'space.4': '1rem', 'space.5': '1.5rem', 'space.6': '2rem', 'space.7': '3rem', 'space.8': '4rem' };
export const radius = { 'radius.card': '18px', 'radius.control': '999px', 'radius.media': '12px', 'radius.small': '6px' };
export const motionTokens = {
  'motion.duration.short': motion.durFast, 'motion.duration.medium': motion.durBase, 'motion.duration.long': motion.durSlow,
  'motion.easing.standard': motion.easeOut, 'motion.easing.emphasized': motion.easeEmph,
  'motion.easing.spring': motion.springLively, 'motion.easing.spring-gentle': motion.springGentle,
};

// ---------------------------------------------------------------------------------------------------------------
// PROPOSAL: accent layer. Neutrals, type, radii and motion stay identical; only these six tokens change,
// selected with data-accent on <html> (or on any container). Violet is the family default.
export const accents = {
  violet: { name: 'Viola', default: true,
    light: { accent: '#5a3fd8', accentHover: '#4a31bb', onAccent: '#ffffff', accentSoft: '#eeebfd', accentText: '#5a3fd8', focus: '#5a3fd8' },
    dark: { accent: '#9a86ff', accentHover: '#b0a1ff', onAccent: '#110d24', accentSoft: '#221d3d', accentText: '#b0a1ff', focus: '#b0a1ff' } },
  magenta: { name: 'Magenta',
    light: { accent: '#a01690', accentHover: '#85107a', onAccent: '#ffffff', accentSoft: '#fbe8f6', accentText: '#a01690', focus: '#a01690' },
    dark: { accent: '#d24fba', accentHover: '#e06ccb', onAccent: '#1a0716', accentSoft: '#341429', accentText: '#f29bdc', focus: '#f29bdc' } },
  ink: { name: 'Inchiostro',
    light: { accent: '#2b2a33', accentHover: '#44434f', onAccent: '#ffffff', accentSoft: '#e9e9ef', accentText: '#2b2a33', focus: '#2b2a33' },
    dark: { accent: '#e6e6ee', accentHover: '#ffffff', onAccent: '#16151b', accentSoft: '#2a2a34', accentText: '#f2f2f7', focus: '#e6e6ee' } },
};
// Candidates measured and left out (same checks; see the proposal section of grafite.html).
export const rejectedAccents = {
  teal: { name: 'Verde acqua', light: '#0b6e6a', dark: '#4fd1c0', why: 'è il colore di "ok": un bottone sembrerebbe uno stato riuscito' },
  amber: { name: 'Ambra', light: '#8a5a00', dark: '#f0b43c', why: 'è il colore di "attenzione" e, in chiaro, delle uscite' },
  blue: { name: 'Blu', light: '#2456c7', dark: '#86a9ff', why: 'è il colore di "info" e delle entrate' },
  raspberry: { name: 'Lampone', light: '#b4234f', dark: '#ff8fae', why: 'troppo vicino al rosso di "errore", e l\u2019accento non deve essere rosso' },
  indigo: { name: 'Indaco', light: '#3d46c2', dark: '#8e97ff', why: 'quasi uguale al viola, e ancora più vicino al blu di info/entrate' },
};
// Which state colours each kind of screen shows: an accent must stay clear of those (typical vision >= 15,
// protanopia and deuteranopia >= 8, OKLab x100, same thresholds as the chart validator).
export const stateKeys = { info: 'infoIcon', success: 'okIcon', warning: 'warnIcon', error: 'errIcon', up: 'pos', down: 'neg' };
export const apps = [
  { id: 'money', name: 'money', states: ['up', 'down', 'success', 'warning', 'error'], accent: 'ink', why: 'il blu vuol dire "entrata": un accento viola, che con protanopia e deuteranopia diventa blu, si confonderebbe con le entrate' },
  { id: 'site', name: 'CV / raoulrondinella.dev', states: [], accent: 'violet', why: 'è la faccia della famiglia' },
  { id: 'outfit', name: 'outfit', states: [], accent: 'ink', why: 'neutro: non litiga con i colori delle foto dei vestiti' },
  { id: 'home', name: 'casa (Home Assistant)', states: ['warning'], accent: 'magenta', why: 'caldo e domestico, lontano da tutti gli stati' },
  { id: 'homelab', name: 'homelab (ferraglia)', states: ['success', 'warning', 'error'], accent: 'violet', why: 'niente blu con significato: il viola resta lontano da ok, attenzione ed errore' },
  { id: 'mail', name: 'webmail', states: ['error'], accent: 'violet', why: 'strumento di tutti i giorni, accento di famiglia' },
  { id: 'login', name: 'login', states: ['error'], accent: 'violet', why: 'il login è condiviso da tutte le app: resta col colore di famiglia' },
];
