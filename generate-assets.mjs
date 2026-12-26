import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'assets');
const DIRS = [
  'svg/light-slides',
  'svg/dark-slides',
  'svg/print-outline',
  'svg/print-mono',
  'svg/icons-dark-tile',
  'svg/icons-color-tile',
  'svg/icons-print-tile',
  'svg/orbit',
  'svg/social',
  'png/light-slides',
  'png/dark-slides',
  'png/print-outline',
  'png/print-mono',
  'png/icons-dark-tile',
  'png/icons-color-tile',
  'png/icons-print-tile',
  'png/orbit',
  'png/social',
  'video'
];
for (const d of DIRS) fs.mkdirSync(path.join(ROOT, d), { recursive: true });

// 8-Hue Projector-Separated Palette (Zero Garnet)
const ITEMS = [
  { id: 'core',     icon: 'lattice',  name: 'Core Lab',    light: '#2563EB', dark: '#3B82F6', tile: '#2563EB' },
  { id: 'maritime', icon: 'maritime', name: 'Maritime',    light: '#0891B2', dark: '#22D3EE', tile: '#0891B2' },
  { id: 'robotics', icon: 'robotics', name: 'Robotics',    light: '#EA580C', dark: '#FB923C', tile: '#EA580C' },
  { id: 'vision',   icon: 'camera',   name: 'Vision',      light: '#DB2777', dark: '#F472B6', tile: '#DB2777' },
  { id: 'radar',    icon: 'radar',    name: 'Radar',       light: '#16A34A', dark: '#4ADE80', tile: '#16A34A' },
  { id: 'cfd',      icon: 'cfd',      name: 'CFD',         light: '#78889D', dark: '#A3B3C6', tile: '#64748B' },
  { id: 'neural',   icon: 'neural',   name: 'Neural Nets', light: '#7C3AED', dark: '#A78BFA', tile: '#7C3AED' },
  { id: 'aerial',   icon: 'drone',    name: 'Aerial UAV',  light: '#CA8A04', dark: '#FACC15', tile: '#CA8A04' }
];
const TRACKS = ITEMS.slice(1); // 7 sub-groups
const COBALT = { light: '#2563EB', dark: '#3B82F6' };

function sinePath(x0, x1, y0, amp, periods, phase = 0, steps = 48) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = x0 + (x1 - x0) * u;
    const y = y0 - amp * Math.sin(2 * Math.PI * periods * u + phase);
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return pts.join(' ');
}

function wordmarkPaths(fg, accent) {
  return `
    <rect x="2" y="3" width="4.6" height="26" fill="${fg}"/>
    <path d="M13.4,29 L13.4,3 L18.4,3 L25.3,16.8 L32.2,3 L37.2,3 L37.2,29 L32.8,29 L32.8,11.8 L26.9,23.2 L23.7,23.2 L17.8,11.8 L17.8,29 Z" fill="${fg}"/>
    <path d="M64.2,5.25 L46.25,5.25 L46.25,15.95 L61.95,15.95 L61.95,26.75 L44,26.75"
          fill="none" stroke="${fg}" stroke-width="4.45" stroke-linejoin="miter" stroke-linecap="butt"/>
    <rect x="70.8" y="3" width="19" height="4.45" fill="${fg}"/>
    <rect x="70.8" y="13.78" width="15.4" height="4.45" fill="${accent}"/>
    <rect x="70.8" y="24.55" width="19" height="4.45" fill="${fg}"/>
    <path d="M96.8,3 L101.4,3 L101.4,24.55 L114.8,24.55 L114.8,29 L96.8,29 Z" fill="${fg}"/>
  `;
}

function iconPaths(id, pri, sec) {
  switch (id) {
    case 'lattice':
      return `
        <rect x="7.5" y="7.5" width="13" height="13" fill="none" stroke="${pri}" stroke-width="3.2"/>
        <rect x="27.5" y="7.5" width="13" height="13" fill="none" stroke="${pri}" stroke-width="3.2"/>
        <rect x="7.5" y="27.5" width="13" height="13" fill="none" stroke="${pri}" stroke-width="3.2"/>
        <rect x="26" y="26" width="16" height="16" fill="${sec}"/>
      `;
    case 'maritime':
      return `
        <polygon points="19.5,14.5 16.5,8.5 20.5,8.5 23.5,14.5" fill="${pri}"/>
        <polygon points="12.5,22 16.5,14.5 29.5,14.5 33.5,20.2" fill="${sec}"/>
        <path d="M5.5,25.2 L43,21.5 C39.5,28.8 35.5,32.6 29.5,33.2 L9.2,33.2 L6.5,28 Z" fill="${pri}"/>
        <path d="${sinePath(5.5, 42.5, 38.8, 2.2, 1.5, 0)}" fill="none" stroke="${sec}" stroke-width="3.0" stroke-linecap="butt"/>
      `;
    case 'robotics':
      return `
        <rect x="6.5" y="36.5" width="20" height="5" fill="${pri}"/>
        <polygon points="13,36.5 19,36.5 15.8,22 10,23.5" fill="${pri}"/>
        <polygon points="12.2,19.8 15.5,24.8 29.2,16.8 26.6,11.8" fill="${pri}"/>
        <circle cx="13" cy="22.5" r="4.8" fill="${sec}"/>
        <circle cx="28.2" cy="14.2" r="3.4" fill="${pri}"/>
        <polyline points="29.5,11.6 34.8,6.8 41.2,9.2" fill="none" stroke="${sec}" stroke-width="3.3" stroke-linejoin="miter" stroke-linecap="butt"/>
        <polyline points="30.6,16.2 37.2,18.2 41.6,13.6" fill="none" stroke="${sec}" stroke-width="3.3" stroke-linejoin="miter" stroke-linecap="butt"/>
      `;
    case 'camera':
      return `
        <path d="M6,15 L15,15 L18,10.5 L30,10.5 L33,15 L42,15 L42,38.5 L6,38.5 Z"
              fill="none" stroke="${pri}" stroke-width="3.2" stroke-linejoin="miter"/>
        <circle cx="24" cy="26.8" r="7.2" fill="none" stroke="${sec}" stroke-width="3.2"/>
      `;
    case 'radar': {
      const cx = 24, cy = 24, R = 16.5;
      const angles = [-60, -82, -104];
      const ops = [0.68, 0.42, 0.22];
      const trails = angles.map((deg, i) => {
        const r = deg * Math.PI / 180;
        return `<line x1="${cx}" y1="${cy}" x2="${(cx + R*Math.cos(r)).toFixed(2)}" y2="${(cy + R*Math.sin(r)).toFixed(2)}" stroke="${sec}" stroke-width="2.8" opacity="${ops[i]}" stroke-linecap="butt"/>`;
      }).join('');
      const lr = -38 * Math.PI / 180;
      return `
        <circle cx="24" cy="24" r="17.8" fill="none" stroke="${pri}" stroke-width="3.2"/>
        <circle cx="24" cy="24" r="9.4" fill="none" stroke="${pri}" stroke-width="2.1" opacity="0.45"/>
        ${trails}
        <line x1="24" y1="24" x2="${(cx + R*Math.cos(lr)).toFixed(2)}" y2="${(cy + R*Math.sin(lr)).toFixed(2)}" stroke="${sec}" stroke-width="3.6" stroke-linecap="butt"/>
        <circle cx="24" cy="24" r="3.4" fill="${pri}"/>
      `;
    }
    case 'cfd':
      return `
        <path d="${sinePath(5, 43, 12.2, 4.9, 1.5, 0)}" fill="none" stroke="${sec}" stroke-width="3.4" stroke-linecap="butt"/>
        <path d="${sinePath(5, 43, 25.6, 2.9, 1.5, 0)}" fill="none" stroke="${pri}" stroke-width="3.1" stroke-linecap="butt"/>
        <path d="${sinePath(5, 43, 37.6, 1.2, 1.5, 0)}" fill="none" stroke="${pri}" stroke-width="2.9" stroke-linecap="butt"/>
      `;
    case 'neural':
      return `
        <path d="M12.5,15 C17,15 18.5,9.5 21,9.5" fill="none" stroke="${pri}" stroke-width="2.6"/>
        <path d="M12.5,15 C17,15 18.5,24 21,24" fill="none" stroke="${pri}" stroke-width="2.6"/>
        <path d="M12.5,33 C17,33 18.5,24 21,24" fill="none" stroke="${pri}" stroke-width="2.6"/>
        <path d="M12.5,33 C17,33 18.5,38.5 21,38.5" fill="none" stroke="${pri}" stroke-width="2.6"/>
        <path d="M27,9.5 C29.5,9.5 31,15 35.5,15" fill="none" stroke="${sec}" stroke-width="2.8"/>
        <path d="M27,24 C29.5,24 31,15 35.5,15" fill="none" stroke="${pri}" stroke-width="2.6"/>
        <path d="M27,24 C29.5,24 31,33 35.5,33" fill="none" stroke="${sec}" stroke-width="2.8"/>
        <path d="M27,38.5 C29.5,38.5 31,33 35.5,33" fill="none" stroke="${pri}" stroke-width="2.6"/>
        <circle cx="9.2" cy="15" r="4.1" fill="${pri}"/>
        <circle cx="9.2" cy="33" r="4.1" fill="${pri}"/>
        <circle cx="24" cy="9.5" r="4.0" fill="${pri}"/>
        <circle cx="24" cy="24" r="4.5" fill="${sec}"/>
        <circle cx="24" cy="38.5" r="4.0" fill="${pri}"/>
        <circle cx="38.8" cy="15" r="4.1" fill="${sec}"/>
        <circle cx="38.8" cy="33" r="4.1" fill="${sec}"/>
      `;
    case 'drone':
      return `
        <line x1="12" y1="12" x2="36" y2="36" stroke="${pri}" stroke-width="3.4"/>
        <line x1="36" y1="12" x2="12" y2="36" stroke="${pri}" stroke-width="3.4"/>
        <circle cx="10.8" cy="10.8" r="7.2" fill="none" stroke="${sec}" stroke-width="3.0" stroke-dasharray="33 12"/>
        <circle cx="37.2" cy="10.8" r="7.2" fill="none" stroke="${sec}" stroke-width="3.0" stroke-dasharray="33 12"/>
        <circle cx="10.8" cy="37.2" r="7.2" fill="none" stroke="${pri}" stroke-width="3.0" stroke-dasharray="33 12"/>
        <circle cx="37.2" cy="37.2" r="7.2" fill="none" stroke="${pri}" stroke-width="3.0" stroke-dasharray="33 12"/>
        <circle cx="10.8" cy="10.8" r="2.6" fill="${sec}"/>
        <circle cx="37.2" cy="10.8" r="2.6" fill="${sec}"/>
        <circle cx="10.8" cy="37.2" r="2.6" fill="${pri}"/>
        <circle cx="37.2" cy="37.2" r="2.6" fill="${pri}"/>
        <polygon points="24,14.5 29.8,23.5 28,32.5 20,32.5 18.2,23.5" fill="${pri}"/>
      `;
  }
}

/* ---------- 1. STATIC LOGO SVGs & HIGH-RES PNGs ---------- */
function baseMonolithSvg(isDarkSlide) {
  // Light slide = obsidian block; Dark slide = white block
  const bg = isDarkSlide ? '#F8FAFC' : '#111315';
  const fg = isDarkSlide ? '#0E1318' : '#FFFFFF';
  const acc = isDarkSlide ? COBALT.light : COBALT.dark;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 184 56" width="1840" height="560">
  <polygon points="10,2 182,2 182,46 174,54 2,54 2,10" fill="${bg}"/>
  <g transform="translate(31.2, 10.6) scale(1.09)">${wordmarkPaths(fg, acc)}</g>
</svg>`;
}

function expandedMonolithSvg(item, isDarkSlide) {
  const bg = isDarkSlide ? '#F8FAFC' : '#111315';
  const fg = isDarkSlide ? '#0E1318' : '#FFFFFF';
  const acc = isDarkSlide ? item.light : item.dark;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 248 56" width="2480" height="560">
  <polygon points="10,2 246,2 246,46 238,54 2,54 2,10" fill="${bg}"/>
  <g transform="translate(26.5, 10.6) scale(1.09)">${wordmarkPaths(fg, acc)}</g>
  <rect x="179" y="12" width="2.4" height="32" fill="${acc}"/>
  <g transform="translate(195, 9.2) scale(0.79)">${iconPaths(item.icon, fg, acc)}</g>
</svg>`;
}

function printBaseSvg(mono = false) {
  const fg = '#111315';
  const acc = mono ? '#111315' : COBALT.light;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 184 56" width="1840" height="560">
  <polygon points="10,2 182,2 182,46 174,54 2,54 2,10" fill="#FFFFFF" stroke="${fg}" stroke-width="2.4" stroke-linejoin="miter"/>
  <g transform="translate(31.2, 10.6) scale(1.09)">${wordmarkPaths(fg, acc)}</g>
</svg>`;
}

function printExpandedSvg(item, mono = false) {
  const fg = '#111315';
  const acc = mono ? '#111315' : item.light;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 248 56" width="2480" height="560">
  <polygon points="10,2 246,2 246,46 238,54 2,54 2,10" fill="#FFFFFF" stroke="${fg}" stroke-width="2.4" stroke-linejoin="miter"/>
  <g transform="translate(26.5, 10.6) scale(1.09)">${wordmarkPaths(fg, acc)}</g>
  <rect x="179" y="12" width="2.4" height="32" fill="${acc}"/>
  <g transform="translate(195, 9.2) scale(0.79)">${iconPaths(item.icon, fg, acc)}</g>
</svg>`;
}

function darkTileIconSvg(item) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="512" height="512">
  <polygon points="6,0 48,0 48,42 42,48 0,48 0,6" fill="#111315"/>
  <g transform="translate(5.5, 5.5) scale(0.77)">${iconPaths(item.icon, '#FFFFFF', item.dark)}</g>
</svg>`;
}

function colorTileIconSvg(item) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="512" height="512">
  <polygon points="6,0 48,0 48,42 42,48 0,48 0,6" fill="${item.tile}"/>
  <g transform="translate(5.5, 5.5) scale(0.77)">${iconPaths(item.icon, '#FFFFFF', '#FFFFFF')}</g>
</svg>`;
}

function printTileIconSvg(item) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="512" height="512">
  <polygon points="7,1.5 46.5,1.5 46.5,41 41,46.5 1.5,46.5 1.5,7" fill="#FFFFFF" stroke="#111315" stroke-width="2.4" stroke-linejoin="miter"/>
  <g transform="translate(6.5, 6.5) scale(0.73)">${iconPaths(item.icon, '#111315', item.light)}</g>
</svg>`;
}

/* Transparent-background Orbital Hero Emblem (Base IMSEL surrounded symmetrically by all 7 tracks) */
function orbitEmblemSvg(isDarkSlide) {
  const plateBg = isDarkSlide ? '#F8FAFC' : '#111315';
  const plateFg = isDarkSlide ? '#0E1318' : '#FFFFFF';
  const cobaltAcc = isDarkSlide ? COBALT.light : COBALT.dark;
  const ringCol = isDarkSlide ? '#94A3B8' : '#475569';
  const ringOp = isDarkSlide ? '0.28' : '0.25';

  // Canvas 600 x 300 (wide 2:1, ideal for bottom half of a 16:9 title slide, transparent bg)
  const cx = 300, cy = 150, rx = 216, ry = 104;
  const plateScale = 1.18;
  const pw = 180, ph = 52, ch = 8;
  const leftX = cx - (pw * plateScale) / 2;
  const topY  = cy - (ph * plateScale) / 2;

  let tiles = '';
  TRACKS.forEach((tr, i) => {
    // Bilaterally symmetric: i=0 dead top-center (-90 deg), pairs left & right!
    const deg = -90 + i * (360 / TRACKS.length);
    const rad = deg * Math.PI / 180;
    const x = cx + rx * Math.cos(rad);
    const y = cy + ry * Math.sin(rad);
    tiles += `
      <g transform="translate(${x.toFixed(2)}, ${y.toFixed(2)})">
        <polygon points="-18,-24 24,-24 24,18 18,24 -24,24 -24,-18" fill="${tr.tile}"/>
        <g transform="translate(-18, -18) scale(0.75)">
          ${iconPaths(tr.icon, '#FFFFFF', '#FFFFFF')}
        </g>
      </g>
    `;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" width="2400" height="1200">
  <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${ringCol}" stroke-width="1.35" stroke-dasharray="5 6" opacity="${ringOp}"/>
  <g transform="translate(${leftX.toFixed(2)}, ${topY.toFixed(2)}) scale(${plateScale})">
    <polygon points="${ch},0 ${pw},0 ${pw},${ph - ch} ${pw - ch},${ph} 0,${ph} 0,${ch}" fill="${plateBg}"/>
    <g transform="translate(29.2, 8.6) scale(1.09)">${wordmarkPaths(plateFg, cobaltAcc)}</g>
  </g>
  ${tiles}
</svg>`;
}

/* Circle-Safe 1024x1024 Social Avatars (YouTube, LinkedIn, GitHub) */
function socialAvatarSvg(kind) {
  let inner = '';
  if (kind === 'stacked') {
    inner = `
      <rect width="100" height="100" fill="#111315"/>
      <g transform="translate(31, 16) scale(0.79)">${iconPaths('lattice', '#FFFFFF', '#3B82F6')}</g>
      <g transform="translate(21.2, 61.5) scale(0.515)">${wordmarkPaths('#FFFFFF', '#3B82F6')}</g>
    `;
  } else if (kind === 'wordmark') {
    inner = `
      <rect width="100" height="100" fill="#111315"/>
      <g transform="translate(15, 40) scale(0.625)">${wordmarkPaths('#FFFFFF', '#3B82F6')}</g>
    `;
  } else {
    inner = `
      <rect width="100" height="100" fill="#111315"/>
      <g transform="translate(21, 21) scale(1.21)">${iconPaths('lattice', '#FFFFFF', '#3B82F6')}</g>
    `;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="1024" height="1024">${inner}</svg>`;
}

async function svgToPng(svgPath, pngPath, widthPx) {
  const args = ['-f', 'png', '-o', pngPath];
  if (widthPx) args.push('-w', String(widthPx));
  args.push(svgPath);
  await execFileAsync('rsvg-convert', args);
}

/* ---------- 2. MOTION FRAME GENERATOR (EXACT v3 CHOREOGRAPHY) ---------- */
const CYCLE_STOPS = [
  { id: 'maritime', t0: 1.15, t1: 1.77, idx: 0 },
  { id: 'robotics', t0: 1.77, t1: 2.27, idx: 1 },
  { id: 'vision',   t0: 2.27, t1: 2.67, idx: 2 },
  { id: 'radar',    t0: 2.67, t1: 3.00, idx: 3 },
  { id: 'cfd',      t0: 3.00, t1: 3.28, idx: 4 },
  { id: 'neural',   t0: 3.28, t1: 3.52, idx: 5 },
  { id: 'aerial',   t0: 3.52, t1: 3.74, idx: 6 }
];
const DURATION = 8.5;

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function easeOutCubic(x) { return 1 - Math.pow(1 - clamp(x, 0, 1), 3); }
function easeInOutCubic(x) {
  const t = clamp(x, 0, 1);
  return t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2;
}
function lerp(a, b, t) { return a + (b - a) * t; }
function hexToRgb(h) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function lerpHex(h1, h2, u) {
  const a = hexToRgb(h1), b = hexToRgb(h2);
  const c = [0,1,2].map(i => Math.round(lerp(a[i], b[i], clamp(u,0,1))));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

function renderAnimFrameSvg(t, isDarkBg) {
  const bgFill = isDarkBg ? '#0B1016' : '#FFFFFF';
  const gridCol = isDarkBg ? 'rgba(148,163,184,0.07)' : 'rgba(15,23,42,0.045)';
  const plateBg = isDarkBg ? '#F8FAFC' : '#111315';
  const plateFg = isDarkBg ? '#0E1318' : '#FFFFFF';
  const cobaltAcc = isDarkBg ? COBALT.light : COBALT.dark;
  const getTrackAcc = (tr) => isDarkBg ? tr.light : tr.dark;

  let expand = 0;
  if (t >= 0.65 && t < 1.15) expand = easeInOutCubic((t - 0.65) / 0.50);
  else if (t >= 1.15 && t < 3.74) expand = 1;
  else if (t >= 3.74 && t < 4.22) expand = 1 - easeInOutCubic((t - 3.74) / 0.48);
  else if (t >= 4.22 && t < 5.52) expand = 0;
  else if (t >= 5.52 && t < 6.08) expand = easeInOutCubic((t - 5.52) / 0.56);
  else if (t >= 6.08) expand = 1;

  let plateScale = 1.28;
  if (t >= 3.74 && t < 4.28) plateScale = lerp(1.28, 1.12, easeInOutCubic((t - 3.74) / 0.54));
  else if (t >= 4.28 && t < 5.48) plateScale = 1.12;
  else if (t >= 5.48 && t < 6.08) plateScale = lerp(1.12, 1.28, easeInOutCubic((t - 5.48) / 0.60));

  const cx = 330, cy = 142;
  const baseW = 180, fullW = 246;
  const curW = lerp(baseW, fullW, expand);
  const plateH = 52, ch = 8;
  const leftX = cx - (curW * plateScale) / 2;
  const topY  = cy - (plateH * plateScale) / 2;
  const wmTx  = lerp(29.2, 24.5, expand);
  const divOp = clamp((expand - 0.35) / 0.45, 0, 1);

  let activeAccent = cobaltAcc;
  let baySvg = '';

  if (t < 0.65) {
    activeAccent = cobaltAcc;
  } else if (t < 1.15) {
    const tr = TRACKS[0];
    activeAccent = getTrackAcc(tr);
    const op = easeOutCubic((t - 0.85) / 0.28);
    const sc = lerp(0.82, 1.0, op);
    baySvg = `
      <g transform="translate(212, 26) scale(${(0.79 * sc).toFixed(3)}) translate(-24, -24)" opacity="${op.toFixed(3)}">
        ${iconPaths('maritime', plateFg, activeAccent)}
      </g>
    `;
  } else if (t < 3.74) {
    const seg = CYCLE_STOPS.find(s => t >= s.t0 && t < s.t1) || CYCLE_STOPS[CYCLE_STOPS.length - 1];
    const tr = TRACKS[seg.idx];
    activeAccent = getTrackAcc(tr);
    const dt = t - seg.t0;

    if (seg.idx === 0) {
      baySvg = `
        <g transform="translate(212, 26) scale(0.79) translate(-24, -24)">
          ${iconPaths('maritime', plateFg, activeAccent)}
        </g>
      `;
    } else {
      const transDur = 0.085;
      const u = clamp(dt / transDur, 0, 1);
      const e = easeOutCubic(u);
      const prevTr = TRACKS[seg.idx - 1];
      const prevAcc = getTrackAcc(prevTr);

      if (u < 1) {
        const outY = lerp(26, 17, e);
        baySvg += `
          <g transform="translate(212, ${outY.toFixed(2)}) scale(0.79) translate(-24, -24)" opacity="${(1 - e).toFixed(3)}">
            ${iconPaths(prevTr.icon, plateFg, prevAcc)}
          </g>
        `;
      }
      const inY = lerp(35, 26, e);
      baySvg += `
        <g transform="translate(212, ${inY.toFixed(2)}) scale(0.79) translate(-24, -24)" opacity="${e.toFixed(3)}">
          ${iconPaths(tr.icon, plateFg, activeAccent)}
        </g>
      `;
    }
  } else if (t >= 6.18) {
    activeAccent = cobaltAcc;
    const rev = easeOutCubic((t - 6.18) / 0.28);
    baySvg = `
      <g transform="translate(212, 26) scale(0.79) translate(-24, -24)" opacity="${rev.toFixed(3)}">
        ${iconPaths('lattice', plateFg, cobaltAcc)}
      </g>
    `;
  }

  let orbitOnTopSvg = '';
  let orbitGuideSvg = '';

  if (t >= 3.74 && t < 6.46) {
    const outT = easeOutCubic((t - 3.74) / 0.60);
    const mergeT = t >= 5.45 ? easeInOutCubic((t - 5.45) / 0.78) : 0;
    const resolveT = t >= 6.18 ? easeOutCubic((t - 6.18) / 0.28) : 0;
    const driftDeg = (t - 3.74) * 14 + (mergeT * 34);

    const ringOp = (outT * (1 - mergeT)) * (isDarkBg ? 0.16 : 0.12);
    orbitGuideSvg = `<ellipse cx="${cx}" cy="${cy}" rx="${(206 * outT * (1 - mergeT * 0.65)).toFixed(1)}" ry="${(102 * outT * (1 - mergeT * 0.65)).toFixed(1)}" fill="none" stroke="${isDarkBg ? '#94A3B8' : '#334155'}" stroke-width="1" stroke-dasharray="4 5" opacity="${ringOp.toFixed(3)}"/>`;

    const finalPlateLeft = cx - (fullW * 1.28) / 2;
    const bayTargetX = finalPlateLeft + 212 * 1.28;
    const bayTargetY = cy;

    const qOff = 9.6;
    const quadTargets = [
      { dx: -qOff, dy: -qOff },
      { dx:  qOff, dy: -qOff },
      { dx: -qOff, dy:  qOff },
      { dx:  qOff, dy:  qOff },
      { dx: -qOff, dy: -qOff },
      { dx:  qOff, dy: -qOff },
      { dx:  qOff, dy:  qOff }
    ];

    TRACKS.forEach((tr, i) => {
      const baseAngle = -90 + i * (360 / TRACKS.length);
      const rad = (baseAngle + driftDeg) * Math.PI / 180;
      const rx = 206, ry = 102;
      const orbX = cx + rx * Math.cos(rad);
      const orbY = cy + ry * Math.sin(rad);

      let ix = lerp(bayTargetX, orbX, outT);
      let iy = lerp(bayTargetY, orbY, outT);
      let sc = lerp(0.55, 1.0, outT);
      let tileOp = clamp(outT * 1.6, 0, 1);
      let iconOp = 1;
      let fillCol = tr.tile;

      if (t >= 5.45) {
        const q = quadTargets[i];
        const destX = bayTargetX + q.dx;
        const destY = bayTargetY + q.dy;
        const arcLift = Math.sin(mergeT * Math.PI) * 18;
        ix = lerp(orbX, destX, mergeT);
        iy = lerp(orbY, destY, mergeT) - arcLift * (orbY < cy ? 0.5 : -0.5);
        sc = lerp(1.0, 0.365, mergeT);
        iconOp = clamp(1 - (mergeT - 0.55) / 0.35, 0, 1);
        const isCobaltQuad = (q.dx > 0 && q.dy > 0);
        const targetCol = isCobaltQuad ? cobaltAcc : plateFg;
        fillCol = lerpHex(tr.tile, targetCol, clamp((mergeT - 0.55) / 0.42, 0, 1));
        tileOp = 1 - resolveT;
      }

      const c = lerp(6, 0, mergeT);
      orbitOnTopSvg += `
        <g transform="translate(${ix.toFixed(1)}, ${iy.toFixed(1)}) scale(${sc.toFixed(3)})" opacity="${tileOp.toFixed(3)}">
          <polygon points="${(-23+c).toFixed(1)},-23 23,-23 23,${(23-c).toFixed(1)} ${(23-c).toFixed(1)},23 -23,23 -23,${(-23+c).toFixed(1)}" fill="${fillCol}"/>
          ${iconOp > 0.01 ? `
            <g transform="translate(-17.5, -17.5) scale(0.73)" opacity="${iconOp.toFixed(3)}">
              ${iconPaths(tr.icon, '#FFFFFF', '#FFFFFF')}
            </g>
          ` : ''}
        </g>
      `;
    });
  }

  const plateGroup = `
    <g transform="translate(${leftX.toFixed(2)}, ${topY.toFixed(2)}) scale(${plateScale.toFixed(3)})">
      <polygon points="${ch},0 ${curW.toFixed(2)},0 ${curW.toFixed(2)},${(plateH - ch).toFixed(2)} ${(curW - ch).toFixed(2)},${plateH} 0,${plateH} 0,${ch}" fill="${plateBg}"/>
      <g transform="translate(${wmTx.toFixed(2)}, 8.6) scale(1.09)">
        ${wordmarkPaths(plateFg, activeAccent)}
      </g>
      <rect x="177" y="10" width="2.4" height="32" fill="${activeAccent}" opacity="${divOp.toFixed(3)}"/>
      ${baySvg}
    </g>
  `;

  // Subtle geometric grid pattern
  let gridLines = '';
  for (let gx = 24; gx < 660; gx += 24) gridLines += `<line x1="${gx}" y1="0" x2="${gx}" y2="284" stroke="${gridCol}" stroke-width="1"/>`;
  for (let gy = 24; gy < 284; gy += 24) gridLines += `<line x1="0" y1="${gy}" x2="660" y2="${gy}" stroke="${gridCol}" stroke-width="1"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 284" width="1320" height="568">
  <rect width="660" height="284" fill="${bgFill}"/>
  ${gridLines}
  ${orbitGuideSvg}
  ${plateGroup}
  ${orbitOnTopSvg}
</svg>`;
}

async function runPool(tasks, concurrency = 8) {
  let idx = 0;
  async function worker() {
    while (idx < tasks.length) {
      const cur = idx++;
      await tasks[cur]();
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
}

async function renderVideoVariant(modeName, isDarkBg) {
  const fps = 30;
  const totalFrames = Math.round(DURATION * fps); // 255 frames
  const tmpDir = path.join(ROOT, `.tmp-${modeName}`);
  fs.mkdirSync(tmpDir, { recursive: true });

  const tasks = [];
  for (let i = 0; i < totalFrames; i++) {
    const t = (i / fps);
    const frameStr = String(i).padStart(4, '0');
    const svgPath = path.join(tmpDir, `f_${frameStr}.svg`);
    const pngPath = path.join(tmpDir, `f_${frameStr}.png`);
    tasks.push(async () => {
      fs.writeFileSync(svgPath, renderAnimFrameSvg(t, isDarkBg));
      await execFileAsync('rsvg-convert', ['-w', '1320', '-h', '568', '-f', 'png', '-o', pngPath, svgPath]);
    });
  }
  await runPool(tasks, 8);

  const mp4Out = path.join(ROOT, 'video', `imsel-intro-${modeName}.mp4`);
  const gifOut = path.join(ROOT, 'video', `imsel-intro-${modeName}.gif`);
  const paletteOut = path.join(tmpDir, 'palette.png');

  // Crisp H.264 MP4 (works everywhere: PowerPoint, Keynote, iMessage, Slack, Chrome/Safari)
  await execFileAsync('ffmpeg', [
    '-y', '-framerate', String(fps),
    '-i', path.join(tmpDir, 'f_%04d.png'),
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart',
    mp4Out
  ]);

  // Small, sharp 2-pass GIF (~720px wide, 20fps, easy to text/Slack/email!)
  await execFileAsync('ffmpeg', [
    '-y', '-framerate', String(fps),
    '-i', path.join(tmpDir, 'f_%04d.png'),
    '-vf', 'fps=20,scale=720:-1:flags=lanczos,palettegen=max_colors=128:stats_mode=diff',
    paletteOut
  ]);
  await execFileAsync('ffmpeg', [
    '-y', '-framerate', String(fps),
    '-i', path.join(tmpDir, 'f_%04d.png'),
    '-i', paletteOut,
    '-lavfi', 'fps=20,scale=720:-1:flags=lanczos[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=3',
    gifOut
  ]);

  fs.rmSync(tmpDir, { recursive: true, force: true });
}

async function main() {
  const staticTasks = [];

  // 1. Base IMSEL (light slide, dark slide, print-outline color, print-mono)
  for (const [isDark, sub, suffix] of [[false, 'light-slides', 'light'], [true, 'dark-slides', 'dark']]) {
    const svgPath = path.join(ROOT, 'svg', sub, `imsel-base-${suffix}.svg`);
    const pngPath = path.join(ROOT, 'png', sub, `imsel-base-${suffix}.png`);
    fs.writeFileSync(svgPath, baseMonolithSvg(isDark));
    staticTasks.push(() => svgToPng(svgPath, pngPath, 1840));
  }
  {
    const svgPath = path.join(ROOT, 'svg', 'print-outline', 'imsel-base-print.svg');
    const pngPath = path.join(ROOT, 'png', 'print-outline', 'imsel-base-print.png');
    fs.writeFileSync(svgPath, printBaseSvg(false));
    staticTasks.push(() => svgToPng(svgPath, pngPath, 1840));
  }
  {
    const svgPath = path.join(ROOT, 'svg', 'print-mono', 'imsel-base-mono.svg');
    const pngPath = path.join(ROOT, 'png', 'print-mono', 'imsel-base-mono.png');
    fs.writeFileSync(svgPath, printBaseSvg(true));
    staticTasks.push(() => svgToPng(svgPath, pngPath, 1840));
  }

  // 2. All 8 expanded variants (light, dark, print-outline, print-mono) + 3 standalone icon tile sets
  for (const item of ITEMS) {
    for (const [isDark, sub, suffix] of [[false, 'light-slides', 'light'], [true, 'dark-slides', 'dark']]) {
      const svgPath = path.join(ROOT, 'svg', sub, `imsel-${item.id}-${suffix}.svg`);
      const pngPath = path.join(ROOT, 'png', sub, `imsel-${item.id}-${suffix}.png`);
      fs.writeFileSync(svgPath, expandedMonolithSvg(item, isDark));
      staticTasks.push(() => svgToPng(svgPath, pngPath, 2480));
    }
    const prSvg = path.join(ROOT, 'svg', 'print-outline', `imsel-${item.id}-print.svg`);
    const prPng = path.join(ROOT, 'png', 'print-outline', `imsel-${item.id}-print.png`);
    fs.writeFileSync(prSvg, printExpandedSvg(item, false));
    staticTasks.push(() => svgToPng(prSvg, prPng, 2480));

    const pmSvg = path.join(ROOT, 'svg', 'print-mono', `imsel-${item.id}-mono.svg`);
    const pmPng = path.join(ROOT, 'png', 'print-mono', `imsel-${item.id}-mono.png`);
    fs.writeFileSync(pmSvg, printExpandedSvg(item, true));
    staticTasks.push(() => svgToPng(pmSvg, pmPng, 2480));

    const dkSvg = path.join(ROOT, 'svg', 'icons-dark-tile', `imsel-icon-${item.id}-dark.svg`);
    const dkPng = path.join(ROOT, 'png', 'icons-dark-tile', `imsel-icon-${item.id}-dark.png`);
    fs.writeFileSync(dkSvg, darkTileIconSvg(item));
    staticTasks.push(() => svgToPng(dkSvg, dkPng, 512));

    const clSvg = path.join(ROOT, 'svg', 'icons-color-tile', `imsel-icon-${item.id}-color.svg`);
    const clPng = path.join(ROOT, 'png', 'icons-color-tile', `imsel-icon-${item.id}-color.png`);
    fs.writeFileSync(clSvg, colorTileIconSvg(item));
    staticTasks.push(() => svgToPng(clSvg, clPng, 512));

    const ptSvg = path.join(ROOT, 'svg', 'icons-print-tile', `imsel-icon-${item.id}-print.svg`);
    const ptPng = path.join(ROOT, 'png', 'icons-print-tile', `imsel-icon-${item.id}-print.png`);
    fs.writeFileSync(ptSvg, printTileIconSvg(item));
    staticTasks.push(() => svgToPng(ptSvg, ptPng, 512));
  }

  // 3. Orbital Hero Emblem (transparent bg, for title slides & website heroes)
  for (const [isDark, suffix] of [[false, 'light'], [true, 'dark']]) {
    const svgPath = path.join(ROOT, 'svg', 'orbit', `imsel-orbit-${suffix}.svg`);
    const pngPath = path.join(ROOT, 'png', 'orbit', `imsel-orbit-${suffix}.png`);
    fs.writeFileSync(svgPath, orbitEmblemSvg(isDark));
    staticTasks.push(() => svgToPng(svgPath, pngPath, 2400));
  }

  // 4. Social Avatars (1024x1024 circle-safe for YouTube, LinkedIn, GitHub)
  for (const kind of ['stacked', 'wordmark', 'icon']) {
    const svgPath = path.join(ROOT, 'svg', 'social', `imsel-avatar-${kind}.svg`);
    const pngPath = path.join(ROOT, 'png', 'social', `imsel-avatar-${kind}.png`);
    fs.writeFileSync(svgPath, socialAvatarSvg(kind));
    staticTasks.push(() => svgToPng(svgPath, pngPath, 1024));
  }

  console.log(`Rendering ${staticTasks.length} static PNGs...`);
  await runPool(staticTasks, 8);

  console.log('Rendering Dark Video MP4 & GIF...');
  await renderVideoVariant('dark', true);

  console.log('Rendering Light Slide MP4 & GIF...');
  await renderVideoVariant('light', false);

  console.log('ALL DONE!');
}

main().catch(err => { console.error(err); process.exit(1); });
