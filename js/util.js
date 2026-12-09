'use strict';
/* Helpers, picture builders (V) and question builders (Q). */
/* Dewi the red dragon, drawn as a picture so he is red on every device */
const DRAGON_BODY = '<path d="M24 32 6 8l5 20-9-1 12 14z" fill="#a3140f"/><path d="M12 54Q0 52 3 41l-3-2 6-5 2 8q1 5 9 4z" fill="#d81f17"/><ellipse cx="26" cy="45" rx="15" ry="14" fill="#e0261c"/><ellipse cx="29" cy="48" rx="8.5" ry="10" fill="#ffd98a"/><path d="M22 44h14M22 49h14M24 54h10" stroke="#e9b85c" stroke-width="1.2" fill="none"/><ellipse cx="18" cy="59" rx="6" ry="3.5" fill="#b8170f"/><ellipse cx="35" cy="59" rx="6" ry="3.5" fill="#b8170f"/><path d="M35 12 31 1l9 8zM46 10l4-9 3 11z" fill="#ffe7a8"/><circle cx="42" cy="22" r="14" fill="#e0261c"/><ellipse cx="53" cy="27" rx="9" ry="7.5" fill="#ec3a2e"/><circle cx="41" cy="19" r="4.8" fill="#fff"/><circle cx="42.4" cy="19.6" r="2.5" fill="#1d1d2b"/><circle cx="43.3" cy="18.6" r=".9" fill="#fff"/><circle cx="57" cy="24.5" r="1.1" fill="#7d0d09"/><path d="M47 30q6 4 12-1" stroke="#7d0d09" stroke-width="1.6" stroke-linecap="round" fill="none"/><circle cx="35.5" cy="27" r="2.6" fill="#ff9d8a" opacity=".85"/>';
const DRAGON_SVG = `<svg class="dragon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Dewi the red dragon">${DRAGON_BODY}</svg>`;

const R = {
  int: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  pick: a => a[Math.floor(Math.random() * a.length)],
  shuffle: a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  sample: (a, n) => R.shuffle(a).slice(0, n),
  bool: () => Math.random() < 0.5
};
const { int, pick, shuffle, sample, bool } = R;

const range = (a, b, s = 1) => { const o = []; for (let i = a; i <= b; i += s) o.push(i); return o; };
const ar = (a, d, n) => range(0, n - 1).map(i => a + i * d);
const sum = a => a.reduce((x, y) => x + y, 0);
const rd = (x, dp = 2) => { const p = 10 ** dp; const v = Math.round((x + Number.EPSILON) * p) / p; return v === 0 ? 0 : v; };
const fmt = n => {
  if (typeof n !== 'number') return String(n);
  const v = rd(n, 6);
  const s = Math.abs(v) >= 10000 ? v.toLocaleString('en-GB', { maximumFractionDigits: 6 }) : String(v);
  return s.replace('-', '\u2212');
};
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const lcm = (a, b) => a * b / gcd(a, b);
const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const factors = n => range(1, n).filter(i => n % i === 0);

const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function words(n) {
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
  if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' and ' + words(n % 100) : '');
  if (n < 1e6) return words(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? (n % 1000 < 100 ? ' and ' : ' ') + words(n % 1000) : '');
  return words(Math.floor(n / 1e6)) + ' million' + (n % 1e6 ? (n % 1e6 < 100 ? ' and ' : ' ') + words(n % 1e6) : '');
}
function roman(n) {
  const m = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let s = ''; for (const [v, r] of m) while (n >= v) { s += r; n -= v; } return s;
}
const money = p => p < 100 ? p + 'p' : '£' + (p % 100 ? (p / 100).toFixed(2) : p / 100);
const fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
const mixed = (w, n, d) => `<span class="mixed">${w}${fr(n, d)}</span>`;
const chip = v => `<span class="chip">${v}</span>`;
const big = s => `<div class="bigsum">${s}</div>`;
function timeWords(h, m) {
  const nx = h % 12 + 1;
  if (m === 0) return `${h} o'clock`;
  if (m === 15) return `quarter past ${h}`;
  if (m === 30) return `half past ${h}`;
  if (m === 45) return `quarter to ${nx}`;
  return m < 30 ? `${m} minute${m === 1 ? '' : 's'} past ${h}` : `${60 - m} minute${m === 59 ? '' : 's'} to ${nx}`;
}
const dig = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
const d24 = (h, m) => String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
const pnum = s => parseFloat(String(s).replace(/<[^>]+>/g, '').replace(/\u2212/g, '-').replace(/[^0-9.\-]/g, ''));

function near(n, o = {}) {
  const dp = o.dp || 0, u = 10 ** -dp, min = o.min !== undefined ? o.min : (n >= 0 ? 0 : -Infinity);
  const mag = Math.abs(n) / u;
  let ds = [1, 2, 3, -1, -2, -3, 10, -10, 5, -5];
  if (mag >= 200) ds.push(100, -100, 20, -20);
  if (mag >= 2000) ds.push(1000, -1000, 200, -200);
  if (mag >= 50000) ds.push(10000, -10000);
  const out = [];
  for (const d of shuffle(ds)) {
    const v = rd(n + d * u, dp);
    if (v >= min && v !== n && !out.includes(v)) out.push(v);
    if (out.length === 3) break;
  }
  return out;
}

/* ---------- Pictures ---------- */
const PAL = ['#e63946', '#2a9d8f', '#f4a261', '#457b9d', '#9b5de5', '#06d6a0', '#ef476f', '#ffb703'];
const svg = (w, h, inner, cls = '') => `<svg class="viz ${cls}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${inner}</svg>`;
const poly = (n, r = 40, cx = 50, cy = 50, rot = -90) => range(0, n - 1).map(i => { const a = (rot + i * 360 / n) * Math.PI / 180; return rd(cx + r * Math.cos(a), 1) + ',' + rd(cy + r * Math.sin(a), 1); }).join(' ');
const pg = (pts, c, extra = '') => `<polygon points="${pts}" fill="${c}" stroke="#333" stroke-width="2" stroke-linejoin="round" ${extra}/>`;
const SHAPES = {
  circle: c => `<circle cx="50" cy="50" r="40" fill="${c}" stroke="#333" stroke-width="2"/>`,
  semicircle: c => `<path d="M10 62 A40 40 0 0 1 90 62 Z" fill="${c}" stroke="#333" stroke-width="2"/>`,
  triangle: c => pg(poly(3, 44, 50, 56), c),
  square: c => pg('14,14 86,14 86,86 14,86', c),
  rectangle: c => pg('6,28 94,28 94,72 6,72', c),
  pentagon: c => pg(poly(5, 42, 50, 52), c),
  hexagon: c => pg(poly(6, 42, 50, 50, 0), c),
  heptagon: c => pg(poly(7, 42, 50, 51), c),
  octagon: c => pg(poly(8, 43, 50, 50, 22.5), c),
  rhombus: c => pg('50,8 82,50 50,92 18,50', c),
  parallelogram: c => pg('28,26 96,26 72,74 4,74', c),
  trapezium: c => pg('32,26 68,26 94,74 6,74', c),
  kite: c => pg('50,6 80,36 50,94 20,36', c),
  'equilateral triangle': c => pg(poly(3, 44, 50, 56), c),
  'isosceles triangle': c => pg('50,6 74,92 26,92', c),
  'scalene triangle': c => pg('8,84 94,84 30,24', c),
  'right-angled triangle': c => pg('18,14 18,86 90,86', c) + '<path d="M18 74 H30 V86" fill="none" stroke="#333" stroke-width="2"/>',
  cube: c => pg('16,34 66,34 66,84 16,84', c) + pg('16,34 34,16 84,16 66,34', c, 'fill-opacity=".7"') + pg('66,34 84,16 84,66 66,84', c, 'fill-opacity=".45"'),
  cuboid: c => pg('6,42 68,42 68,82 6,82', c) + pg('6,42 28,22 90,22 68,42', c, 'fill-opacity=".7"') + pg('68,42 90,22 90,62 68,82', c, 'fill-opacity=".45"'),
  sphere: c => `<circle cx="50" cy="50" r="40" fill="${c}" stroke="#333" stroke-width="2"/><ellipse cx="50" cy="50" rx="40" ry="12" fill="none" stroke="#333" stroke-dasharray="4 3"/><ellipse cx="36" cy="34" rx="9" ry="6" fill="#fff" opacity=".5"/>`,
  cylinder: c => `<path d="M20 22 V78 A30 10 0 0 0 80 78 V22" fill="${c}" stroke="#333" stroke-width="2"/><ellipse cx="50" cy="22" rx="30" ry="10" fill="${c}" fill-opacity=".7" stroke="#333" stroke-width="2"/>`,
  cone: c => `<path d="M50 8 L20 78 A30 10 0 0 0 80 78 Z" fill="${c}" stroke="#333" stroke-width="2" stroke-linejoin="round"/><path d="M20 78 A30 10 0 0 1 80 78" fill="none" stroke="#333" stroke-dasharray="4 3"/>`,
  pyramid: c => pg('50,8 12,74 58,92', c) + pg('50,8 58,92 92,70', c, 'fill-opacity=".55"') + '<path d="M12 74 L46 56 L92 70 M46 56 L50 8" fill="none" stroke="#333" stroke-dasharray="4 3"/>',
  prism: c => pg('8,82 44,82 26,48', c) + pg('26,48 72,26 90,60 44,82', c, 'fill-opacity=".6"') + '<path d="M8 82 L54 60 L90 60 M54 60 L72 26" fill="none" stroke="#333" stroke-dasharray="4 3"/>'
};
const SHAPE3D = ['cube', 'cuboid', 'sphere', 'cylinder', 'cone', 'pyramid', 'prism'];
const NAME3D = { pyramid: 'square-based pyramid', prism: 'triangular prism' };
const shapeName = n => NAME3D[n] || n;

const V = {
  objs: (e, n) => `<div class="objs">${range(1, n).map(() => `<span>${e}</span>`).join('')}</div>`,
  row: list => `<div class="objs">${list.map(e => `<span>${e}</span>`).join('')}</div>`,
  groups: (e, g, per) => `<div class="groups">${range(1, g).map(() => `<div class="grp">${range(1, per).map(() => `<span>${e}</span>`).join('')}</div>`).join('')}</div>`,
  array: (e, r, c) => `<div class="arr" style="grid-template-columns:repeat(${c},auto)">${range(1, r * c).map(() => `<span>${e}</span>`).join('')}</div>`,
  tenFrame(n) {
    const f = k => `<div class="tenf">${range(1, 10).map(i => `<span class="${i <= k ? 'on' : ''}"></span>`).join('')}</div>`;
    return `<div class="tenfs">${f(Math.min(n, 10))}${n > 10 ? f(n - 10) : ''}</div>`;
  },
  coin(p) { const cls = p <= 2 ? 'copper' : p <= 50 ? 'silver' : p <= 200 ? 'gold' : 'note'; return `<span class="coin ${cls} c${p}">${money(p)}</span>`; },
  coins: list => `<div class="coins">${list.map(V.coin).join('')}</div>`,
  base10(n) {
    const h = Math.floor(n / 100), t = Math.floor(n % 100 / 10), o = n % 10;
    return `<div class="b10">${range(1, h).map(() => '<span class="bh"></span>').join('')}${range(1, t).map(() => '<span class="bt"></span>').join('')}<span class="bos">${range(1, o).map(() => '<span class="bo"></span>').join('')}</span></div>`;
  },
  tally(n) {
    let s = '', x = 8;
    for (let g = 0; g < Math.ceil(n / 5); g++) {
      const k = Math.min(5, n - g * 5);
      for (let i = 0; i < Math.min(k, 4); i++) s += `<line x1="${x + i * 9}" y1="6" x2="${x + i * 9}" y2="34"/>`;
      if (k === 5) s += `<line x1="${x - 5}" y1="30" x2="${x + 32}" y2="10"/>`;
      x += 50;
    }
    return svg(Math.max(x, 30), 40, `<g stroke="#333" stroke-width="3" stroke-linecap="round">${s}</g>`, 'tally');
  },
  table: (head, rows, cls = '') => `<table class="dt ${cls}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`,
  clock(h, m, o = {}) {
    const RN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    let s = '<circle cx="100" cy="100" r="94" class="cface"/>';
    for (let i = 0; i < 60; i++) {
      const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 87 : 82;
      s += `<line x1="${rd(100 + r1 * Math.sin(a), 1)}" y1="${rd(100 - r1 * Math.cos(a), 1)}" x2="${rd(100 + 91 * Math.sin(a), 1)}" y2="${rd(100 - 91 * Math.cos(a), 1)}" class="ctick${i % 5 ? '' : ' big'}"/>`;
    }
    for (let i = 1; i <= 12; i++) {
      const a = i * 30 * Math.PI / 180;
      s += `<text x="${rd(100 + 68 * Math.sin(a), 1)}" y="${rd(100 - 68 * Math.cos(a) + 6, 1)}" text-anchor="middle" class="cnum${o.roman ? ' rom' : ''}">${o.roman ? RN[i % 12] : i}</text>`;
    }
    s += `<line class="hh" x1="100" y1="100" x2="100" y2="54" transform="rotate(${(h % 12) * 30 + m * 0.5} 100 100)"/><line class="mh" x1="100" y1="100" x2="100" y2="24" transform="rotate(${m * 6} 100 100)"/><circle cx="100" cy="100" r="5" fill="#333"/>`;
    return svg(200, 200, s, 'clock ' + (o.cls || ''));
  },
  shape(name, o = {}) {
    const c = o.color || pick(PAL), sz = o.size || 110;
    return `<svg class="viz shp" viewBox="0 0 100 100" width="${sz}" height="${sz}"><g transform="rotate(${o.rot || 0} 50 50)">${SHAPES[name](c)}</g></svg>`;
  },
  chartFrame(labels, max, step, o = {}) {
    const W = o.w || 400, H = 250, L = 46, B = 34, T = o.title ? 30 : 12, Rm = 10;
    const pw = W - L - Rm, ph = H - T - B, y = v => rd(T + ph - (v / max) * ph, 1), bw = pw / labels.length;
    let s = `<rect width="${W}" height="${H}" fill="#fff" rx="8"/>`;
    if (o.title) s += `<text x="${W / 2}" y="20" text-anchor="middle" class="ct">${o.title}</text>`;
    for (let k = 0; k <= Math.round(max / step); k++) { const v = k * step; s += `<line x1="${L}" x2="${W - Rm}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end" class="ax">${rd(v, 2)}</text>`; }
    s += `<line x1="${L}" x2="${L}" y1="${T}" y2="${T + ph}" class="axis"/><line x1="${L}" x2="${W - Rm}" y1="${T + ph}" y2="${T + ph}" class="axis"/>`;
    labels.forEach((l, i) => { s += `<text x="${rd(L + bw * (i + 0.5), 1)}" y="${H - B + 16}" text-anchor="middle" class="ax">${l}</text>`; });
    return { W, H, L, T, ph, pw, bw, y, s };
  },
  bar(labels, values, max, step, o = {}) {
    const f = V.chartFrame(labels, max, step, o); let s = f.s;
    values.forEach((v, i) => { s += `<rect x="${rd(f.L + f.bw * i + f.bw * 0.18, 1)}" y="${f.y(v)}" width="${rd(f.bw * 0.64, 1)}" height="${rd(f.T + f.ph - f.y(v), 1)}" fill="${PAL[i % PAL.length]}" rx="3"/>`; });
    return svg(f.W, f.H, s);
  },
  line(labels, values, max, step, o = {}) {
    const f = V.chartFrame(labels, max, step, o); let s = f.s;
    const pts = values.map((v, i) => [rd(f.L + f.bw * (i + 0.5), 1), f.y(v)]);
    labels.forEach((l, i) => { s += `<line x1="${pts[i][0]}" x2="${pts[i][0]}" y1="${f.T}" y2="${f.T + f.ph}" class="grid"/>`; });
    s += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#e63946" stroke-width="3"/>` + pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="#e63946"/>`).join('');
    return svg(f.W, f.H, s);
  },
  pie(labels, values, o = {}) {
    const tot = sum(values); let a = -90, s = '';
    values.forEach((v, i) => {
      const b = a + v / tot * 360, r = 90, p = t => `${rd(100 + r * Math.cos(t * Math.PI / 180), 1)} ${rd(100 + r * Math.sin(t * Math.PI / 180), 1)}`;
      s += `<path d="M100 100 L${p(a)} A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${p(b)} Z" fill="${PAL[i % PAL.length]}" stroke="#fff" stroke-width="2"/>`;
      a = b;
    });
    labels.forEach((l, i) => { s += `<rect x="208" y="${22 + i * 26}" width="16" height="16" rx="3" fill="${PAL[i % PAL.length]}"/><text x="230" y="${35 + i * 26}" class="ax big">${l}</text>`; });
    if (o.title) s += `<text x="100" y="212" text-anchor="middle" class="ct">${o.title}</text>`;
    return svg(360, 220, s);
  },
  picto(labels, values, key, e) {
    const cell = v => range(1, Math.floor(v / key)).map(() => `<span>${e}</span>`).join('') + (v % key ? `<span class="half"><span>${e}</span></span>` : '');
    return `<div class="picto"><table class="dt">${labels.map((l, i) => `<tr><th>${l}</th><td class="pic">${cell(values[i])}</td></tr>`).join('')}</table><div class="key">Key: ${e} = ${key}</div></div>`;
  },
  fracBar(n, d, o = {}) {
    const w = 300 / d; let s = '';
    for (let i = 0; i < d; i++) s += `<rect x="${rd(2 + i * w, 1)}" y="2" width="${rd(w, 1)}" height="40" fill="${i < n ? (o.color || '#f4a261') : '#fff'}" stroke="#333" stroke-width="2"/>`;
    return svg(304, 44, s, 'fbar');
  },
  fracPie(n, d, o = {}) {
    let s = ''; const r = 46, p = t => `${rd(50 + r * Math.cos(t * Math.PI / 180), 1)} ${rd(50 + r * Math.sin(t * Math.PI / 180), 1)}`;
    if (d === 1) s = `<circle cx="50" cy="50" r="46" fill="${n ? '#f4a261' : '#fff'}" stroke="#333" stroke-width="2"/>`;
    else for (let i = 0; i < d; i++) { const a = -90 + i * 360 / d, b = a + 360 / d; s += `<path d="M50 50 L${p(a)} A${r} ${r} 0 ${360 / d > 180 ? 1 : 0} 1 ${p(b)} Z" fill="${i < n ? (o.color || '#f4a261') : '#fff'}" stroke="#333" stroke-width="2"/>`; }
    return `<svg class="viz" viewBox="0 0 100 100" width="${o.size || 100}" height="${o.size || 100}">${s}</svg>`;
  },
  cells(rows, cols, on, o = {}) {
    const set = new Set(on), c = o.cell || 30; let s = '';
    for (let i = 0; i < rows * cols; i++) s += `<rect x="${1 + (i % cols) * c}" y="${1 + Math.floor(i / cols) * c}" width="${c}" height="${c}" fill="${set.has(i) ? (o.color || '#2a9d8f') : '#fff'}" stroke="#99a" stroke-width="1"/>`;
    return svg(cols * c + 2, rows * c + 2, s);
  },
  coordFrame(min, max, size = 340) {
    const pad = 28, n = max - min, cell = (size - 2 * pad) / n, px = x => rd(pad + (x - min) * cell, 1), py = y => rd(pad + (max - y) * cell, 1);
    let s = `<rect width="${size}" height="${size}" fill="#fff" rx="8"/>`; const ev = n > 12 ? 2 : 1, ax = min < 0 ? 0 : min;
    for (let v = min; v <= max; v++) s += `<line x1="${px(v)}" y1="${py(min)}" x2="${px(v)}" y2="${py(max)}" class="grid"/><line x1="${px(min)}" y1="${py(v)}" x2="${px(max)}" y2="${py(v)}" class="grid"/>`;
    s += `<line x1="${px(ax)}" y1="${py(min)}" x2="${px(ax)}" y2="${py(max)}" class="axis"/><line x1="${px(min)}" y1="${py(ax)}" x2="${px(max)}" y2="${py(ax)}" class="axis"/>`;
    for (let v = min; v <= max; v++) {
      if (Math.abs(v) % ev) continue;
      s += `<text x="${px(v)}" y="${py(ax) + 14}" text-anchor="middle" class="ax">${fmt(v)}</text>`;
      if (v !== ax) s += `<text x="${px(ax) - 6}" y="${py(v) + 4}" text-anchor="end" class="ax">${fmt(v)}</text>`;
    }
    s += `<text x="${size - 10}" y="${py(ax) - 6}" class="ax big">x</text><text x="${px(ax) + 6}" y="14" class="ax big">y</text>`;
    return { s, px, py, size, cell, pad };
  },
  coord(pts, min, max, o = {}) {
    const f = V.coordFrame(min, max); let s = f.s;
    if (o.poly) s += `<polygon points="${pts.map(p => f.px(p[0]) + ',' + f.py(p[1])).join(' ')}" fill="rgba(42,157,143,.25)" stroke="#2a9d8f" stroke-width="2"/>`;
    pts.forEach(p => { s += `<circle cx="${f.px(p[0])}" cy="${f.py(p[1])}" r="6" fill="#e63946"/>` + (p[2] ? `<text x="${f.px(p[0]) + 8}" y="${f.py(p[1]) - 8}" class="ct">${p[2]}</text>` : ''); });
    return svg(f.size, f.size, s);
  },
  angle(deg, o = {}) {
    const cx = 100, cy = 100, Rr = 76, rot = o.rot === undefined ? 0 : o.rot, sz = o.size || 170;
    const P = (t, r) => `${rd(cx + r * Math.cos(t * Math.PI / 180), 1)} ${rd(cy - r * Math.sin(t * Math.PI / 180), 1)}`;
    let s = '';
    if (deg === 90) s += `<path d="M${P(rot, 20)} L${P(rot + 45, 28.3)} L${P(rot + 90, 20)}" fill="none" stroke="#e63946" stroke-width="2.5"/>`;
    else s += `<path d="M${P(rot, 24)} A24 24 0 ${deg > 180 ? 1 : 0} 0 ${P(rot + deg, 24)}" fill="rgba(230,57,70,.15)" stroke="#e63946" stroke-width="2.5"/>`;
    s += `<path d="M${P(rot, Rr)} L${cx} ${cy} L${P(rot + deg, Rr)}" fill="none" stroke="#333" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (o.label) { const [x, y] = P(rot + deg / 2, 46).split(' '); s += `<text x="${x}" y="${+y + 5}" text-anchor="middle" class="ct">${o.label}</text>`; }
    return `<svg class="viz ang" viewBox="0 0 200 200" width="${sz}" height="${sz}">${s}</svg>`;
  },
  rect(w, h, o = {}) {
    const k = 160 / Math.max(w, h), pw = Math.max(w * k, 60), ph = Math.max(h * k, 40), u = o.unit === undefined ? ' cm' : o.unit;
    const s = `<rect x="20" y="10" width="${pw}" height="${ph}" fill="${o.color || '#bde0fe'}" stroke="#333" stroke-width="2.5"/><text x="${20 + pw / 2}" y="${ph + 30}" text-anchor="middle" class="ct">${o.lw || fmt(w) + u}</text><text x="${pw + 28}" y="${10 + ph / 2 + 5}" class="ct">${o.lh || fmt(h) + u}</text>`;
    return svg(pw + 100, ph + 40, s);
  },
  tri(b, h, o = {}) {
    const u = o.unit || ' cm', ax = o.right ? 30 : 30 + int(40, 120);
    const s = `<polygon points="30,130 210,130 ${ax},20" fill="#ffd6a5" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/><line x1="${ax}" y1="20" x2="${ax}" y2="130" stroke="#e63946" stroke-width="2" stroke-dasharray="5 4"/><path d="M${ax} 120 h10 v10" fill="none" stroke="#e63946" stroke-width="1.5"/><text x="120" y="150" text-anchor="middle" class="ct">${fmt(b)}${u}</text><text x="${ax + 8}" y="80" class="ct" fill="#e63946">${fmt(h)}${u}</text>`;
    return svg(260, 158, s);
  },
  para(b, h, o = {}) {
    const u = o.unit || ' cm';
    const s = `<polygon points="60,20 240,20 190,120 10,120" fill="#caffbf" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/><line x1="60" y1="20" x2="60" y2="120" stroke="#e63946" stroke-width="2" stroke-dasharray="5 4"/><path d="M60 110 h10 v10" fill="none" stroke="#e63946" stroke-width="1.5"/><text x="100" y="140" text-anchor="middle" class="ct">${fmt(b)}${u}</text><text x="68" y="75" class="ct" fill="#e63946">${fmt(h)}${u}</text>`;
    return svg(260, 148, s);
  },
  lshape(W, H, w, h, o = {}) {
    const u = o.unit || ' cm', k = 150 / Math.max(W, H), X = v => rd(50 + v * k, 1), Y = v => rd(24 + v * k, 1), q = o.hide ? '?' : null;
    const s = `<polygon points="${X(0)},${Y(0)} ${X(W - w)},${Y(0)} ${X(W - w)},${Y(h)} ${X(W)},${Y(h)} ${X(W)},${Y(H)} ${X(0)},${Y(H)}" fill="#ffc8dd" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>` +
      `<text x="${X(W / 2)}" y="${Y(H) + 18}" text-anchor="middle" class="ct">${W}${u}</text><text x="${X(0) - 6}" y="${Y(H / 2) + 4}" text-anchor="end" class="ct">${H}${u}</text>` +
      `<text x="${X((W - w) / 2)}" y="${Y(0) - 6}" text-anchor="middle" class="ct">${q || (W - w) + u}</text><text x="${X(W) + 6}" y="${Y((H + h) / 2) + 4}" class="ct">${q || (H - h) + u}</text>` +
      `<text x="${X(W - w / 2)}" y="${Y(h) - 6}" text-anchor="middle" class="ct">${w}${u}</text><text x="${X(W - w) + 5}" y="${Y(h / 2) + 4}" class="ct">${h}${u}</text>`;
    return svg(290, 150 * H / Math.max(W, H) + 52, s);
  },
  cuboid(l, w, h, o = {}) {
    const u = o.unit || ' cm';
    const s = pg('20,60 150,60 150,130 20,130', '#a0c4ff') + pg('20,60 60,25 190,25 150,60', '#a0c4ff', 'fill-opacity=".7"') + pg('150,60 190,25 190,95 150,130', '#a0c4ff', 'fill-opacity=".45"') +
      `<text x="85" y="148" text-anchor="middle" class="ct">${l}${u}</text><text x="178" y="126" class="ct">${w}${u}</text><text x="196" y="66" class="ct">${h}${u}</text>`;
    return svg(260, 156, s);
  },
  lines(kind) {
    const m = {
      parallel: '<line x1="20" y1="40" x2="180" y2="20"/><line x1="20" y1="90" x2="180" y2="70"/>',
      perpendicular: '<line x1="20" y1="80" x2="180" y2="80"/><line x1="100" y1="10" x2="100" y2="80"/><path d="M100 68 h12 v12" fill="none" stroke-width="2"/>',
      neither: '<line x1="20" y1="30" x2="180" y2="80"/><line x1="30" y1="95" x2="170" y2="15"/>',
      horizontal: '<line x1="20" y1="55" x2="180" y2="55"/>',
      vertical: '<line x1="100" y1="8" x2="100" y2="102"/>'
    };
    return svg(200, 110, `<g stroke="#333" stroke-width="4" stroke-linecap="round">${m[kind]}</g>`);
  },
  circle(part) {
    let s = `<circle cx="100" cy="100" r="80" fill="#e9f5ff" stroke="${part === 'circumference' ? '#e63946' : '#333'}" stroke-width="${part === 'circumference' ? 5 : 2.5}"/><circle cx="100" cy="100" r="4" fill="${part === 'centre' ? '#e63946' : '#333'}"/>`;
    if (part === 'radius') s += '<line x1="100" y1="100" x2="169" y2="60" stroke="#e63946" stroke-width="5"/>';
    if (part === 'diameter') s += '<line x1="31" y1="140" x2="169" y2="60" stroke="#e63946" stroke-width="5"/>';
    if (part === 'centre') s += '<circle cx="100" cy="100" r="9" fill="none" stroke="#e63946" stroke-width="3"/>';
    return svg(200, 200, s, 'small');
  },
  jug(val, max, major, minor, unit) {
    const y = v => rd(200 - v / max * 170, 1); let s = `<rect x="40" y="20" width="80" height="185" rx="6" fill="#fff" stroke="#333" stroke-width="2.5"/><rect x="42" y="${y(val)}" width="76" height="${rd(203 - y(val), 1)}" fill="#8ecae6"/>`;
    for (let k = 0; k <= Math.round(max / minor); k++) { const v = k * minor, M = Math.abs(v / major - Math.round(v / major)) < 1e-9; s += `<line x1="40" x2="${M ? 66 : 54}" y1="${y(v)}" y2="${y(v)}" stroke="#333" stroke-width="${M ? 2 : 1}"/>` + (M ? `<text x="34" y="${y(v) + 4}" text-anchor="end" class="ax">${fmt(v)}</text>` : ''); }
    s += `<text x="80" y="14" text-anchor="middle" class="ax big">${unit}</text>`;
    return svg(140, 212, s);
  },
  ruler(len, max, o = {}) {
    const c = 32, W = max * c + 40; let s = `<rect x="20" y="6" width="${len * c}" height="18" rx="6" fill="${o.color || '#ef476f'}" stroke="#333"/><rect x="8" y="30" width="${W - 16}" height="40" rx="4" fill="#ffe8a3" stroke="#333"/>`;
    for (let i = 0; i <= max; i++) s += `<line x1="${20 + i * c}" x2="${20 + i * c}" y1="30" y2="44" stroke="#333" stroke-width="1.5"/><text x="${20 + i * c}" y="60" text-anchor="middle" class="ax">${i}</text>`;
    for (let i = 0; i < max; i++) s += `<line x1="${20 + i * c + c / 2}" x2="${20 + i * c + c / 2}" y1="30" y2="38" stroke="#333"/>`;
    return svg(W, 76, s + `<text x="${W - 12}" y="44" text-anchor="end" class="ax">cm</text>`);
  },
  ribbons: lens => `<div class="ribbons">${lens.map((l, i) => `<div><b>${'ABCD'[i]}</b><span style="width:${l * 22}px;background:${PAL[i]}"></span></div>`).join('')}</div>`,
  net(name) {
    const sq = (x, y, w = 30, h = 30) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`;
    const m = {
      cube: sq(45, 5) + sq(15, 35) + sq(45, 35) + sq(75, 35) + sq(45, 65) + sq(45, 95),
      cuboid: sq(40, 5, 44, 20) + sq(20, 25, 20, 36) + sq(40, 25, 44, 36) + sq(84, 25, 20, 36) + sq(40, 61, 44, 20) + sq(40, 81, 44, 36),
      pyramid: sq(45, 45) + '<polygon points="45,45 75,45 60,12"/><polygon points="45,75 75,75 60,108"/><polygon points="45,45 45,75 12,60"/><polygon points="75,45 75,75 108,60"/>',
      prism: sq(22, 40, 26, 44) + sq(48, 40, 26, 44) + sq(74, 40, 26, 44) + '<polygon points="48,40 74,40 61,17"/><polygon points="48,84 74,84 61,107"/>',
      cylinder: sq(20, 42, 80, 40) + '<circle cx="60" cy="24" r="16"/><circle cx="60" cy="100" r="16"/>',
      cone: '<path d="M60 10 L18 70 A52 52 0 0 0 102 70 Z"/><circle cx="60" cy="100" r="16"/>'
    };
    return `<svg class="viz" viewBox="0 0 120 126" width="130" height="136"><g fill="#fdffb6" stroke="#333" stroke-width="2" stroke-linejoin="round">${m[name]}</g></svg>`;
  },
  col(a, b, op) {
    const w = Math.max(String(a).length, String(b).length) + 2;
    return `<div class="colsum" style="width:${w * 0.72}em"><div>${a}</div><div><span class="op">${op}</span>${b}</div></div>`;
  }
};

/* ---------- Question builders ---------- */
const HOW = { pick: '👆 Tap the right answer', type: '⌨️ Type your answer in the box', drag: '✋ Drag the tiles into place (or tap a tile, then tap where it goes)', draw: '✏️ Draw your answer on the picture' };
const Q = {
  mc(prompt, answer, wrongs, o = {}) {
    let ch = [...new Set([answer, ...wrongs].map(String))].slice(0, o.max || 4);
    if (o.fixed) ch = o.fixed.map(String);
    else if (o.sort) ch.sort((a, b) => pnum(a) - pnum(b));
    else ch = shuffle(ch);
    return { type: 'mc', kind: 'pick', prompt, choices: ch, answer: ch.indexOf(String(answer)), answerText: String(answer), visual: o.visual, hint: o.hint, cls: o.cls };
  },
  tf(prompt, truth, o = {}) { return Q.mc(prompt, truth ? '✅ True' : '❌ False', [], Object.assign({}, o, { fixed: ['✅ True', '❌ False'] })); },
  num(prompt, n, o = {}) {
    const f = v => (o.pre || '') + fmt(v) + (o.unit || '');
    const wr = [...(o.wrongs || []).filter(v => v !== n), ...near(n, o)];
    return Q.mc(prompt, f(n), wr.map(f), o);
  },
  ask(prompt, n, o = {}) { return Q.fill(prompt, o.tpl || `${o.pre || ''}__${o.unit || ''}`, [n], o); },
  either(prompt, n, o = {}) { return bool() ? Q.num(prompt, n, o) : Q.ask(prompt, n, o); },
  fill(prompt, template, answers, o = {}) {
    let i = 0;
    const answerText = o.answerText || template.replace(/__/g, () => `<b class="ansb">${fmt([].concat(answers[i++])[0])}</b>`);
    return { type: 'fill', kind: 'type', prompt, template, answers, check: o.check, answerText, visual: o.visual, hint: o.hint };
  },
  slots(prompt, template, tiles, answers, o = {}) {
    let i = 0; answers = answers.map(String);
    const answerText = o.answerText || template.replace(/\[\]/g, () => `<b class="ansb">${answers[i++]}</b>`);
    return { type: 'slots', kind: 'drag', prompt, template, tiles: (o.keep ? tiles : shuffle(tiles)).map(String), answers, check: o.check, answerText, visual: o.visual, hint: o.hint };
  },
  order(prompt, items, o = {}) {
    return Q.slots(prompt, `<span class="olab">${o.lo || 'Smallest'}</span> ${items.map(() => '[]').join(' ')} <span class="olab">${o.hi || 'Biggest'}</span>`, items, items, o);
  },
  match(prompt, pairs, o = {}) {
    return Q.slots(prompt, pairs.map(p => `<div class="mrow"><span class="ml">${p[0]}</span><span class="marr">➜</span>[]</div>`).join(''), pairs.map(p => p[1]).concat(o.extra || []), pairs.map(p => p[1]), o);
  },
  bins(prompt, bins, items, o = {}) {
    const answerText = o.answerText || bins.map((b, i) => `<b>${b}:</b> ${items.filter(t => t[1] === i).map(t => t[0]).join(', ') || '—'}`).join('<br>');
    return { type: 'bins', kind: 'drag', prompt, bins, items: shuffle(items), check: o.check, answerText, visual: o.visual, hint: o.hint };
  },
  clock(prompt, h, m, o = {}) { return { type: 'clock', kind: 'draw', prompt, h, m, step: o.step || 5, roman: !!o.roman, answerText: V.clock(h, m, { roman: o.roman, cls: 'small' }), hint: o.hint || 'The short hand shows the hours. The long hand shows the minutes.', how: '🕐 Drag the hands: near the middle moves the short hand, near the edge moves the long hand' }; },
  shade(prompt, rows, cols, o = {}) {
    const pre = o.pre || [], mode = o.mode || 'count';
    const solution = o.solution || range(0, rows * cols - 1).filter(i => !pre.includes(i)).slice(0, o.target);
    return { type: 'shade', kind: 'draw', prompt, rows, cols, pre, mode, target: o.target, area: o.area, perim: o.perim, axis: o.axis, solution, answerText: o.answerText || 'One way to do it: ' + V.cells(rows, cols, solution.concat(pre), { cell: 18 }), visual: o.visual, hint: o.hint, how: '🖌️ Tap or drag across the squares to colour them' };
  },
  plot(prompt, min, max, points, o = {}) { return { type: 'plot', kind: 'draw', prompt, min, max, points, given: o.given || [], poly: !!o.poly, answerText: points.map(p => `(${fmt(p[0])}, ${fmt(p[1])})`).join(' and '), visual: o.visual, hint: o.hint || 'Along the corridor, then up the stairs: x first, then y.', how: '📍 Tap the grid to place a point (tap it again to remove it)' }; },
  bars(prompt, labels, values, max, step, o = {}) { return { type: 'bars', kind: 'draw', prompt, labels, values, max, step, snap: o.snap || step, title: o.title, answerText: labels.map((l, i) => `${l}: ${values[i]}`).join(', '), visual: o.visual, hint: o.hint || 'Read each number in the table, then pull the bar up to that height.', how: '📊 Tap or drag in each column to set the height of the bar' }; },
  angle(prompt, deg, o = {}) { return { type: 'angle', kind: 'draw', prompt, deg, tol: o.tol || 5, answerText: V.angle(deg, { label: deg + '°', size: 130 }), hint: o.hint || 'Start at 0° on the right and count round the protractor.', how: '📐 Drag the red arm round the protractor' }; },
  numline(prompt, o) { return { type: 'numline', kind: 'drag', prompt, min: o.min, max: o.max, step: o.step, value: o.value, labelEvery: o.labelEvery || 1, labelFn: o.labelFn, answerText: o.answerText || fmt(o.value), hint: o.hint || 'Count the jumps between the numbers you can see.', how: DRAGON_SVG + ' Tap or drag along the number line to move the dragon' }; }
};
