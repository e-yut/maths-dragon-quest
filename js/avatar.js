'use strict';
/* Maths Dragon Quest – avatars, outfits and equipment (all drawn in code, no image files) */
const Avatar = (() => {
  const LOOKS = [
    { id: 'b1', g: 'boy', name: 'Tomos', skin: '#f6c9a0', hair: '#5a3a1e', style: 'short' },
    { id: 'b2', g: 'boy', name: 'Idris', skin: '#8d5a3b', hair: '#1d1512', style: 'curly' },
    { id: 'b3', g: 'boy', name: 'Arjun', skin: '#c98d5e', hair: '#15131a', style: 'spiky' },
    { id: 'b4', g: 'boy', name: 'Rhys', skin: '#fbdcc0', hair: '#d9762b', style: 'flop' },
    { id: 'g1', g: 'girl', name: 'Seren', skin: '#f6c9a0', hair: '#e2b33c', style: 'ponytail' },
    { id: 'g2', g: 'girl', name: 'Amara', skin: '#7a4b2f', hair: '#1d1512', style: 'puffs' },
    { id: 'g3', g: 'girl', name: 'Mei', skin: '#f3d2b0', hair: '#15131a', style: 'bob' },
    { id: 'g4', g: 'girl', name: 'Carys', skin: '#fbdcc0', hair: '#a8431f', style: 'pigtails' }
  ];
  const SLOTS = [['hat', '🧢 Hats'], ['top', '👕 Tops'], ['bottom', '👖 Bottoms'], ['shoes', '👟 Shoes'], ['back', '🎒 Backpacks and wings'], ['hand', '⚽ Equipment']];
  const BOTTLE = '#00674a';
  /* starter uniform: always owned */
  const STARTER = [
    { id: 's-polo', slot: 'top', name: 'School polo shirt', kind: 'polo', c: BOTTLE, c2: '#0b8561' },
    { id: 's-shorts', slot: 'bottom', name: 'Black school shorts', kind: 'shorts', c: '#1c1c22' },
    { id: 's-skirt', slot: 'bottom', name: 'Black school skirt', kind: 'skirt', c: '#1c1c22' },
    { id: 's-shoes', slot: 'shoes', name: 'Black school shoes', c: '#1c1c22', c2: '#3a3a44' }
  ];
  /* the 50 things to unlock (keys) and buy (dragon coins) */
  const I = (id, slot, name, coins, o) => Object.assign({ id, slot, name, coins, keys: 1 }, o);
  const SHOP = [
    I('h-capr', 'hat', 'Red cap', 4, { kind: 'cap', c: '#d92b22', c2: '#a81a13' }),
    I('h-capb', 'hat', 'Blue cap', 4, { kind: 'cap', c: '#2f6fd6', c2: '#1f4fa3' }),
    I('h-bobble', 'hat', 'Bobble hat', 6, { kind: 'bobble', c: '#f0a31a', c2: '#fff' }),
    I('h-sun', 'hat', 'Sun hat', 6, { kind: 'sun', c: '#f6e3a1', c2: '#e2534a' }),
    I('h-bow', 'hat', 'Hair bow', 5, { kind: 'bow', c: '#ff5fa2', c2: '#d93a80' }),
    I('h-horns', 'hat', 'Dragon horns', 12, { kind: 'horns', c: '#d92b22', c2: '#ffe7a8' }),
    I('h-wizard', 'hat', 'Wizard hat', 16, { kind: 'wizard', c: '#5b3fc4', c2: '#ffd23f' }),
    I('h-crown', 'hat', 'Gold crown', 30, { kind: 'crown', c: '#ffcc33', c2: '#e2534a' }),

    I('t-redpolo', 'top', 'Red polo shirt', 4, { kind: 'polo', c: '#d92b22', c2: '#f0564c' }),
    I('t-jumper', 'top', 'Bottle green jumper', 5, { kind: 'jumper', c: BOTTLE, c2: '#004d37', long: true }),
    I('t-bluejumper', 'top', 'Blue jumper', 6, { kind: 'jumper', c: '#2f6fd6', c2: '#1f4fa3', long: true }),
    I('t-yellow', 'top', 'Sunny T-shirt', 5, { kind: 'tee', c: '#ffd23f', c2: '#f08a1a', motif: 'sun' }),
    I('t-stripes', 'top', 'Stripy T-shirt', 7, { kind: 'tee', c: '#ffffff', c2: '#2f6fd6', motif: 'stripes' }),
    I('t-star', 'top', 'Star T-shirt', 8, { kind: 'tee', c: '#2aa66a', c2: '#ffd23f', motif: 'star' }),
    I('t-hoodgrey', 'top', 'Grey hoodie', 9, { kind: 'hoodie', c: '#9aa3b5', c2: '#7a8498', long: true }),
    I('t-hoodpurple', 'top', 'Purple hoodie', 10, { kind: 'hoodie', c: '#8a55d0', c2: '#6a3bb0', long: true }),
    I('t-hoodspace', 'top', 'Space hoodie', 14, { kind: 'hoodie', c: '#1f2a5c', c2: '#141c40', long: true, motif: 'star' }),
    I('t-cardi', 'top', 'Pink cardigan', 9, { kind: 'cardi', c: '#ff8fb8', c2: '#fff', long: true }),
    I('t-rainbow', 'top', 'Rainbow jumper', 15, { kind: 'jumper', c: '#ffffff', c2: '#d8dbe6', long: true, motif: 'rainbow' }),
    I('t-wales', 'top', 'Wales football shirt', 18, { kind: 'kit', c: '#d92b22', c2: '#ffd23f', num: '10' }),

    I('b-grey', 'bottom', 'Grey trousers', 4, { kind: 'trousers', c: '#6c7486' }),
    I('b-jeans', 'bottom', 'Blue jeans', 6, { kind: 'trousers', c: '#3d63a8' }),
    I('b-joggers', 'bottom', 'Navy joggers', 7, { kind: 'trousers', c: '#1f2a5c', c2: '#fff' }),
    I('b-leggings', 'bottom', 'Purple leggings', 7, { kind: 'trousers', c: '#7a3fb8' }),
    I('b-redshorts', 'bottom', 'Red football shorts', 6, { kind: 'shorts', c: '#d92b22', c2: '#fff' }),
    I('b-khaki', 'bottom', 'Khaki shorts', 5, { kind: 'shorts', c: '#b59a62' }),
    I('b-denim', 'bottom', 'Denim skirt', 6, { kind: 'skirt', c: '#4f7fc9' }),
    I('b-tartan', 'bottom', 'Tartan skirt', 9, { kind: 'skirt', c: '#b8242b', c2: '#1f6f3f' }),

    I('s-white', 'shoes', 'White trainers', 4, { c: '#f4f6fb', c2: '#9aa3b5' }),
    I('s-red', 'shoes', 'Red trainers', 6, { c: '#e0261c', c2: '#fff' }),
    I('s-wellies', 'shoes', 'Yellow wellies', 7, { c: '#ffd23f', c2: '#d9a800', tall: true }),
    I('s-boots', 'shoes', 'Football boots', 9, { c: '#1c1c22', c2: '#37e06f' }),
    I('s-purple', 'shoes', 'Purple boots', 8, { c: '#8a55d0', c2: '#5b3fc4', tall: true }),
    I('s-gold', 'shoes', 'Golden trainers', 20, { c: '#ffcc33', c2: '#fff' }),

    I('k-bagred', 'back', 'Red school bag', 5, { kind: 'bag', c: '#d92b22', c2: '#8f1610' }),
    I('k-bagblue', 'back', 'Blue backpack', 6, { kind: 'bag', c: '#2f6fd6', c2: '#1b4796' }),
    I('k-cape', 'back', 'Hero cape', 14, { kind: 'cape', c: '#e0261c', c2: '#ffd23f' }),
    I('k-fairy', 'back', 'Butterfly wings', 18, { kind: 'wings', c: '#7fd4ff', c2: '#ff8fd0' }),
    I('k-dragon', 'back', 'Dragon wings', 25, { kind: 'wings', c: '#d92b22', c2: '#8f1610', bat: true }),

    I('e-football', 'hand', 'Football', 5, { kind: 'ball', c: '#ffffff', c2: '#1c1c22', pat: 'spots' }),
    I('e-basket', 'hand', 'Basketball', 6, { kind: 'ball', c: '#ef7d1a', c2: '#5a2a05', pat: 'lines' }),
    I('e-racket', 'hand', 'Tennis racket', 8, { kind: 'racket', c: '#2f6fd6', c2: '#d8ff3f' }),
    I('e-rugby', 'hand', 'Rugby ball', 6, { kind: 'rugby', c: '#f4f1e6', c2: '#d92b22' }),
    I('e-bat', 'hand', 'Cricket bat', 8, { kind: 'bat', c: '#e0b877', c2: '#2f6fd6' }),
    I('e-hockey', 'hand', 'Hockey stick', 8, { kind: 'hockey', c: '#f08a1a', c2: '#fff' }),
    I('e-book', 'hand', 'Story book', 4, { kind: 'book', c: '#2aa66a', c2: '#fff' }),
    I('e-teddy', 'hand', 'Teddy bear', 10, { kind: 'teddy', c: '#b07a45', c2: '#e6c196' }),
    I('e-balloon', 'hand', 'Red balloon', 7, { kind: 'balloon', c: '#e0261c', c2: '#ff7b70' }),
    I('e-flag', 'hand', 'Welsh flag', 12, { kind: 'flag', c: '#ffffff', c2: '#1f9a4c' }),
    I('e-wand', 'hand', 'Magic wand', 22, { kind: 'wand', c: '#5b3fc4', c2: '#ffd23f' })
  ];
  const ALL = STARTER.concat(SHOP), BY = {};
  ALL.forEach(i => { BY[i.id] = i; });
  const look = id => LOOKS.find(l => l.id === id) || LOOKS[0];
  const starterFor = (slot, lk) => slot === 'top' ? 's-polo' : slot === 'shoes' ? 's-shoes' : slot === 'bottom' ? (lk.g === 'girl' ? 's-skirt' : 's-shorts') : null;
  const outfit = (lk, worn) => {
    const o = {};
    SLOTS.forEach(([s]) => { o[s] = BY[(worn && worn[s]) || starterFor(s, lk)] || BY[starterFor(s, lk)] || null; });
    return o;
  };

  /* ---------- drawing helpers ---------- */
  const rr = (c, x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  const box = (c, x, y, w, h, r, f) => { rr(c, x, y, w, h, r); c.fillStyle = f; c.fill(); };
  const dot = (c, x, y, r, f) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = f; c.fill(); };
  const oval = (c, x, y, rx, ry, f, rot) => { c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, 7); c.fillStyle = f; c.fill(); };
  const line = (c, pts, col, w) => { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); };
  const poly = (c, pts, f) => { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fillStyle = f; c.fill(); };
  const star = (c, x, y, r, f) => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
  const shade = (hex, k) => {
    const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
    return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`;
  };
  const HX = 0, HY = -18.4, HR = 5.7;

  /* ---------- parts ---------- */
  const handItem = (c, it, x, y) => {
    if (!it) return;
    c.save(); c.translate(x, y);
    switch (it.kind) {
      case 'ball':
        dot(c, 1.4, 1.6, 2.9, shade(it.c, -0.25)); dot(c, 1.3, 1.4, 2.7, it.c);
        if (it.pat === 'spots') { dot(c, 1.3, 1.4, 0.9, it.c2); [[-0.6, 0], [3.1, 0.2], [0.4, 3.4], [2.6, 3.2], [1.3, -0.9]].forEach(p => dot(c, p[0], p[1], 0.45, it.c2)); }
        else { line(c, [-1.4, 1.4, 4, 1.4], it.c2, 0.35); line(c, [1.3, -1.3, 1.3, 4.1], it.c2, 0.35); c.beginPath(); c.arc(-1.6, 1.4, 2.2, -0.9, 0.9); c.strokeStyle = it.c2; c.lineWidth = 0.35; c.stroke(); c.beginPath(); c.arc(4.2, 1.4, 2.2, 2.24, 4.04); c.stroke(); }
        break;
      case 'rugby': oval(c, 1.4, 1.4, 3.3, 2.1, it.c, -0.5); line(c, [0.2, 2.1, 2.6, 0.7], it.c2, 0.5); break;
      case 'racket':
        line(c, [0, 0.6, 2.2, -3.6], '#3a3a44', 0.9); c.beginPath(); c.ellipse(3.6, -6.4, 2.6, 3.3, 0.45, 0, 7); c.fillStyle = 'rgba(255,255,255,.75)'; c.fill(); c.strokeStyle = it.c; c.lineWidth = 0.8; c.stroke();
        line(c, [2.2, -7.6, 5, -5.2], '#c9d2e3', 0.2); line(c, [2.4, -5, 4.8, -7.8], '#c9d2e3', 0.2); dot(c, 6.4, -1.2, 1, it.c2);
        break;
      case 'bat': line(c, [0.3, 0.8, 1, -2.4], it.c2, 0.9); c.save(); c.translate(1, -2.4); c.rotate(0.2); box(c, -1.1, -7.4, 2.2, 7.6, 0.8, it.c); line(c, [0, -6.6, 0, -0.6], shade(it.c, -0.15), 0.3); c.restore(); break;
      case 'hockey': line(c, [0.2, -3.2, 1.4, 7.6, 3.6, 7.6, 4, 6.6], it.c, 0.9); line(c, [0.3, -3.2, 0.7, 0.4], it.c2, 0.95); break;
      case 'book': c.save(); c.rotate(-0.15); box(c, -0.4, -1.6, 4.4, 5.4, 0.5, it.c); box(c, 0.4, -0.8, 2.8, 1.4, 0.3, it.c2); line(c, [0, -1.4, 0, 3.6], shade(it.c, -0.3), 0.4); c.restore(); break;
      case 'teddy':
        dot(c, 0.2, -2.9, 0.8, it.c); dot(c, 3, -2.9, 0.8, it.c); oval(c, 1.6, 1.8, 2, 2.3, it.c); dot(c, 1.6, -1.6, 1.9, it.c); oval(c, 1.6, 2.1, 1.1, 1.4, it.c2); oval(c, 1.6, -1.1, 0.9, 0.7, it.c2);
        dot(c, 0.9, -1.9, 0.28, '#1c1c22'); dot(c, 2.3, -1.9, 0.28, '#1c1c22'); dot(c, 1.6, -1.2, 0.25, '#1c1c22');
        break;
      case 'balloon': line(c, [0.2, 0, 1.4, -6, 2.2, -11.6], '#8e97ab', 0.25); oval(c, 2.6, -15, 3.1, 3.7, it.c); oval(c, 1.6, -16.4, 0.9, 1.3, it.c2, 0.5); poly(c, [2.1, -11.5, 3.1, -11.5, 2.6, -10.6], it.c); break;
      case 'flag':
        line(c, [0.4, 1.6, 0.4, -12], '#8a6a3a', 0.5); box(c, 0.6, -12, 7.2, 2.5, 0.2, it.c); box(c, 0.6, -9.5, 7.2, 2.5, 0.2, it.c2);
        oval(c, 4.2, -9.5, 2, 1.3, '#d92b22'); dot(c, 5.9, -10.2, 0.8, '#d92b22'); poly(c, [3, -10.4, 4, -11.6, 4.8, -10.2], '#d92b22'); line(c, [2.4, -9.2, 1.6, -8.9], '#d92b22', 0.4);
        break;
      case 'wand': line(c, [0, 1, 3.4, -5.4], it.c, 0.7); star(c, 3.8, -6.2, 2.1, it.c2); dot(c, 6, -3.2, 0.35, it.c2); dot(c, 1.2, -7, 0.3, it.c2); break;
      default: break;
    }
    c.restore();
  };

  const backItem = (c, it, dir, front) => {
    /* front = drawn over the body (only when we see the avatar's back) */
    if (!it) return;
    const d2 = shade(it.c, -0.22);
    if (it.kind === 'bag') {
      if (dir === 3 && front) { box(c, -3.9, -14.2, 7.8, 7.4, 2, it.c); box(c, -2.7, -10.6, 5.4, 3, 1, it.c2); box(c, -1.2, -15, 2.4, 1.4, 0.6, it.c2); }
      else if (dir === 2 && !front) { box(c, -6.4, -14, 4.4, 7, 1.8, it.c); box(c, -6.4, -10.4, 2.2, 2.6, 0.7, it.c2); }
      else if (dir === 0 && front) { line(c, [-2.7, -14, -2.9, -9.6], it.c2, 0.9); line(c, [2.7, -14, 2.9, -9.6], it.c2, 0.9); }
      else if (dir === 0 && !front) { box(c, -4.9, -14.4, 9.8, 6.4, 2, d2); }
    } else if (it.kind === 'cape') {
      if (dir === 3 && front) { poly(c, [-4, -14.4, 4, -14.4, 5.8, -4.4, 2, -5.4, 0, -4.2, -2, -5.4, -5.8, -4.4], it.c); line(c, [-3.6, -14.3, 3.6, -14.3], it.c2, 0.8); }
      else if (dir === 2 && !front) poly(c, [-2.2, -14.4, 0, -14.4, -6.6, -4.6, -4.6, -9], it.c);
      else if (dir === 0 && !front) poly(c, [-4.4, -14.4, 4.4, -14.4, 6.4, -4.4, -6.4, -4.4], d2);
      else if (dir === 0 && front) { line(c, [-3.2, -14.2, 0, -13.2, 3.2, -14.2], it.c, 0.9); dot(c, 0, -13.2, 0.7, it.c2); }
    } else if (it.kind === 'wings') {
      const wing = s => {
        c.save(); c.scale(s, 1);
        if (it.bat) { poly(c, [2, -12.6, 11.4, -19.4, 10.6, -13.6, 12, -9.6, 8.6, -10.4, 7.2, -7.4, 5, -9.6, 2, -9], it.c); line(c, [2, -12.4, 11.2, -19.2], it.c2, 0.5); line(c, [3, -12, 8.6, -10.6], it.c2, 0.35); }
        else { oval(c, 7, -14.6, 4.8, 3.4, it.c, -0.5); oval(c, 6.2, -9.4, 3.4, 2.5, it.c2, 0.4); dot(c, 7.6, -14.9, 1, '#fff'); }
        c.restore();
      };
      if (dir === 2) { if (!front) { c.save(); c.translate(-1.5, 0); wing(-1); c.restore(); } }
      else if ((dir === 0 && !front) || (dir === 3 && front)) { wing(1); wing(-1); }
    }
  };

  const hairBack = (c, lk, dir) => {
    const h = lk.hair, s = lk.style;
    if (dir === 0) {
      if (s === 'bob') box(c, -6.6, HY - 4, 13.2, 9.8, 4, h);
      if (s === 'pigtails') { oval(c, -6.9, HY + 3.6, 1.7, 3.6, h, 0.25); oval(c, 6.9, HY + 3.6, 1.7, 3.6, h, -0.25); }
      if (s === 'ponytail') oval(c, 5.2, HY - 5, 2.2, 3, h, 0.7);
      if (s === 'puffs') { dot(c, -5.4, HY - 4.6, 3, h); dot(c, 5.4, HY - 4.6, 3, h); }
      if (s === 'curly') dot(c, 0, HY - 0.8, HR + 1.5, h);
    } else if (dir === 2) {
      if (s === 'ponytail') oval(c, -6.4, HY + 0.4, 1.8, 4, h, 0.5);
      if (s === 'pigtails') oval(c, -3.2, HY + 4.2, 1.7, 3.6, h, 0.2);
      if (s === 'puffs') dot(c, -3.4, HY - 5, 3, h);
      if (s === 'curly') dot(c, -0.6, HY - 0.8, HR + 1.5, h);
      if (s === 'bob') box(c, -6.6, HY - 4, 9.5, 9.8, 4, h);
    }
  };
  const hairFront = (c, lk, dir, hat) => {
    const h = lk.hair, s = lk.style, hi = shade(h, 0.22);
    if (dir === 3) {
      if (s === 'curly') dot(c, 0, HY - 0.6, HR + 1.5, h); else dot(c, 0, HY, HR + 0.45, h);
      if (s === 'bob') box(c, -6.4, HY - 3, 12.8, 9, 3.6, h);
      if (s === 'ponytail') { oval(c, 0, HY + 3.4, 2, 4.4, h); dot(c, 0, HY - 0.6, 1, hi); }
      if (s === 'pigtails') { oval(c, -6.4, HY + 3.6, 1.7, 3.6, h, 0.25); oval(c, 6.4, HY + 3.6, 1.7, 3.6, h, -0.25); }
      if (s === 'puffs') { dot(c, -5.4, HY - 4.6, 3, h); dot(c, 5.4, HY - 4.6, 3, h); }
      if (s === 'spiky' && !hat) poly(c, [-4.6, HY - 3.6, -3.4, HY - 8.4, -1.6, HY - 5.6, 0, HY - 9, 1.6, HY - 5.6, 3.4, HY - 8.4, 4.6, HY - 3.6], h);
      return;
    }
    c.beginPath();
    if (dir === 0) {
      c.arc(HX, HY, HR + 0.45, Math.PI * 1.02, Math.PI * 1.98);
      if (s === 'flop') c.bezierCurveTo(4.6, HY - 1.2, 1, HY + 1.4, -3.2, HY - 0.6);
      else if (s === 'bob' || s === 'pigtails') { c.quadraticCurveTo(3.4, HY - 3.6, 0, HY - 3); c.quadraticCurveTo(-3.4, HY - 3.6, -6, HY - 0.4); }
      else c.quadraticCurveTo(0, HY - 4.6, -6, HY - 0.6);
    } else {
      c.arc(0.4, HY, HR + 0.45, Math.PI * 0.72, Math.PI * 1.86);
      c.quadraticCurveTo(2.6, HY - 3.2, -0.6, HY - 1.2); c.quadraticCurveTo(-1.8, HY + 2.2, -3.2, HY + 4.4);
    }
    c.closePath(); c.fillStyle = h; c.fill();
    if (hat) return;
    if (s === 'spiky') poly(c, dir === 0 ? [-4.6, HY - 3.6, -3.6, HY - 8.4, -1.7, HY - 5.6, 0, HY - 9.2, 1.7, HY - 5.6, 3.6, HY - 8.4, 4.6, HY - 3.6] : [-3.6, HY - 4, -2.4, HY - 8.6, -0.4, HY - 5.6, 1.4, HY - 9, 3, HY - 5.4, 5, HY - 7.4, 4.6, HY - 3.4], h);
    if (s === 'curly') { for (let i = 0; i < 6; i++) { const a = Math.PI * (1.08 + i * 0.168); dot(c, (dir ? 0.2 : 0) + Math.cos(a) * (HR + 0.6), HY - 0.6 + Math.sin(a) * (HR + 0.6), 2, h); } }
    line(c, dir === 0 ? [-2.6, HY - 4.6, -0.6, HY - 5.2] : [-1.4, HY - 4.8, 0.6, HY - 5.2], hi, 0.5);
  };

  const hatDraw = (c, it, dir) => {
    if (!it) return;
    const top = HY - HR, ox = dir === 2 ? 0.4 : 0, d = shade(it.c, -0.2);
    c.save(); c.translate(ox, 0);
    switch (it.kind) {
      case 'cap':
        c.beginPath(); c.arc(0, HY - 1.2, HR + 0.5, Math.PI, 0); c.closePath(); c.fillStyle = it.c; c.fill();
        if (dir === 0) { c.beginPath(); c.ellipse(0, HY - 1.2, HR + 0.7, 1.8, 0, 0, Math.PI); c.fillStyle = it.c2; c.fill(); }
        else if (dir === 2) box(c, 1.6, HY - 2.2, 7.4, 1.6, 0.8, it.c2);
        else box(c, -2, HY - 1.8, 4, 1, 0.4, it.c2);
        dot(c, 0, top - 0.4, 0.6, it.c2);
        break;
      case 'bobble':
        c.beginPath(); c.arc(0, HY - 1, HR + 0.7, Math.PI, 0); c.closePath(); c.fillStyle = it.c; c.fill();
        box(c, -HR - 0.9, HY - 2.6, HR * 2 + 1.8, 2.2, 1, it.c2); dot(c, 0, top - 1.6, 1.8, it.c2);
        break;
      case 'sun':
        oval(c, 0, HY - 2.4, HR + 3.6, 1.9, it.c); c.beginPath(); c.arc(0, HY - 2.6, HR - 0.2, Math.PI, 0); c.closePath(); c.fillStyle = it.c; c.fill();
        box(c, -HR + 0.2, HY - 4, HR * 2 - 0.4, 1.3, 0.5, it.c2);
        break;
      case 'bow':
        if (dir === 2) { poly(c, [-2, top + 0.2, -5, top - 2, -5, top + 2.4], it.c); dot(c, -2, top + 0.4, 0.9, it.c2); }
        else { poly(c, [0, top + 0.6, -4.4, top - 2, -4.4, top + 2.6], it.c); poly(c, [0, top + 0.6, 4.4, top - 2, 4.4, top + 2.6], it.c); dot(c, 0, top + 0.6, 1.1, it.c2); }
        break;
      case 'horns':
        if (dir === 2) poly(c, [-1, top + 1.4, 0.4, top - 3.6, 2.2, top + 1], it.c2);
        else { poly(c, [-4.6, top + 2.6, -4.2, top - 2.8, -1.8, top + 0.8], it.c2); poly(c, [4.6, top + 2.6, 4.2, top - 2.8, 1.8, top + 0.8], it.c2); }
        line(c, dir === 2 ? [-3, top + 1.6, 3.6, top + 1.2] : [-4.8, top + 2.4, 0, top + 0.4, 4.8, top + 2.4], it.c, 1);
        break;
      case 'wizard':
        poly(c, [-5.4, HY - 3, 0.6, top - 9, 5.4, HY - 3], it.c); oval(c, 0, HY - 3, HR + 2.6, 1.6, d); star(c, 0.2, top - 2.4, 1.5, it.c2);
        break;
      case 'crown':
        poly(c, [-4.8, HY - 3.2, -4.8, top - 2.6, -2.4, top - 0.2, 0, top - 3.4, 2.4, top - 0.2, 4.8, top - 2.6, 4.8, HY - 3.2], it.c);
        box(c, -4.8, HY - 4.4, 9.6, 1.5, 0.4, shade(it.c, -0.15)); dot(c, 0, HY - 3.7, 0.7, it.c2); dot(c, -3, HY - 3.7, 0.5, '#4fb0ff'); dot(c, 3, HY - 3.7, 0.5, '#4fb0ff');
        break;
      default: break;
    }
    c.restore();
  };

  const topDetail = (c, it, dir) => {
    const lo = shade(it.c, -0.2);
    if (dir === 2) {
      if (it.kind === 'jumper' || it.kind === 'hoodie') box(c, -3.2, -9.2, 6.4, 1.2, 0.5, it.c2);
      if (it.kind === 'hoodie') oval(c, -2.4, -14, 2, 1.5, lo);
      return;
    }
    if (it.motif === 'stripes') { [-12.4, -10.6].forEach(y => box(c, -4.2, y, 8.4, 0.9, 0, it.c2)); }
    if (it.motif === 'rainbow') { ['#e0261c', '#f0a31a', '#ffd23f', '#2aa66a', '#2f6fd6', '#8a55d0'].forEach((k, i) => box(c, -4.2, -13.2 + i * 0.75, 8.4, 0.75, 0, k)); }
    if (it.kind === 'jumper' || it.kind === 'hoodie') box(c, -4.2, -9.2, 8.4, 1.2, 0.5, it.c2);
    if (dir === 3) {
      if (it.kind === 'hoodie') { c.beginPath(); c.arc(0, -14.2, 3.4, 0, Math.PI); c.fillStyle = lo; c.fill(); }
      if (it.kind === 'kit') { c.fillStyle = it.c2; c.font = 'bold 4px Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(it.num, 0, -10.8); }
      return;
    }
    if (it.kind === 'polo') { poly(c, [-2.3, -14.3, 0, -12.2, -0.2, -14.3], it.c2); poly(c, [2.3, -14.3, 0, -12.2, 0.2, -14.3], it.c2); line(c, [0, -12.2, 0, -10.6], lo, 0.35); dot(c, 0, -11.4, 0.25, '#fff'); }
    if (it.kind === 'jumper') line(c, [-1.8, -14.2, 0, -12.6, 1.8, -14.2], it.c2, 0.6);
    if (it.kind === 'hoodie') { c.beginPath(); c.arc(0, -14.3, 2.6, 0, Math.PI); c.fillStyle = lo; c.fill(); line(c, [-0.9, -12.4, -0.9, -10.9], '#fff', 0.3); line(c, [0.9, -12.4, 0.9, -10.9], '#fff', 0.3); if (!it.motif) box(c, -2.2, -10.6, 4.4, 1.3, 0.5, lo); }
    if (it.kind === 'cardi') { line(c, [0, -14.2, 0, -8.2], it.c2, 0.5); [-12.6, -11, -9.4].forEach(y => dot(c, 0.9, y, 0.3, '#fff')); }
    if (it.kind === 'kit') { line(c, [-1.8, -14.2, 0, -13, 1.8, -14.2], it.c2, 0.6); dot(c, 2.2, -12, 0.7, it.c2); line(c, [-4, -8.4, 4, -8.4], it.c2, 0.4); }
    if (it.motif === 'star') star(c, 0, -11.2, 1.7, it.kind === 'hoodie' ? '#ffd23f' : it.c2);
    if (it.motif === 'sun') { dot(c, 0, -11.2, 1.3, it.c2); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(c, [Math.cos(a) * 1.8, -11.2 + Math.sin(a) * 1.8, Math.cos(a) * 2.3, -11.2 + Math.sin(a) * 2.3], it.c2, 0.3); } }
  };

  /* ---------- the whole avatar ----------
     (x, y) = middle of the feet, s = pixels per design unit (the avatar is about 14 wide and 26 tall)
     o = { look, worn, dir: 0 down 1 left 2 right 3 up, walk: -1..1, sit: bool } */
  const draw = (ctx, x, y, s, o) => {
    const lk = o.look, fit = outfit(lk, o.worn), dirIn = o.dir || 0, dir = dirIn === 1 ? 2 : dirIn, w = o.walk || 0, sit = !!o.sit;
    const c = ctx; c.save(); c.translate(x, y); c.scale(s, s);
    if (!o.noShadow) oval(c, 0, 0.2, 5.6, 1.9, 'rgba(30,40,70,.22)');
    if (dirIn === 1) c.scale(-1, 1);
    if (sit) c.translate(0, 1.6);
    const skin = lk.skin, skinLo = shade(skin, -0.12), top = fit.top, bot = fit.bottom, sh = fit.shoes;
    const long = bot.kind === 'trousers', legC = long ? bot.c : skin, legEnd = sit ? -3.4 : -1.2;

    backItem(c, fit.back, dir, false);
    if (dir !== 3) hairBack(c, lk, dir);

    /* legs and shoes */
    const leg = (lx, lw, lift, fwd) => {
      const b = legEnd - lift;
      box(c, lx, -7.6, lw, b + 7.6, 1, legC);
      if (long && bot.c2) box(c, lx + (dir === 2 ? lw / 2 - 0.2 : lx < 0 ? 0 : lw - 0.45), -7.6, 0.45, b + 7.6, 0, bot.c2);
      if (sh.tall) box(c, lx - 0.2, b - 2.4, lw + 0.4, 2.6, 0.6, sh.c);
      box(c, lx - 0.35, b - 0.5, lw + 0.7 + fwd, 1.9, 0.9, sh.c);
      box(c, lx - 0.35, b + 0.85, lw + 0.7 + fwd, 0.55, 0.25, sh.c2);
    };
    if (dir === 2) { leg(-1.5 - w * 1.9, 2.8, Math.max(0, -w) * 0.9, 1); leg(-1.3 + w * 1.9, 2.8, Math.max(0, w) * 0.9, 1); }
    else { leg(-3.3, 2.9, Math.max(0, w) * 1.5, 0); leg(0.4, 2.9, Math.max(0, -w) * 1.5, 0); }

    /* shorts, trousers or skirt */
    const hw = dir === 2 ? 3.3 : 4.2;
    if (bot.kind === 'skirt') {
      poly(c, [-hw + 0.3, -9.6, hw - 0.3, -9.6, hw + 1.3, -4.4, -hw - 1.3, -4.4], bot.c);
      if (bot.c2) { [-2.4, 0, 2.4].forEach(px => line(c, [px * 0.8, -9.4, px, -4.6], bot.c2, 0.5)); line(c, [-hw - 0.6, -6.6, hw + 0.6, -6.6], bot.c2, 0.5); line(c, [-hw - 0.9, -5.4, hw + 0.9, -5.4], '#ffd23f', 0.2); }
      else line(c, [-hw - 1.1, -4.8, hw + 1.1, -4.8], shade(bot.c, 0.18), 0.4);
    } else {
      box(c, -hw + 0.3, -9.6, hw * 2 - 0.6, bot.kind === 'shorts' ? 4.6 : 3, 1.2, bot.c);
      if (bot.kind === 'shorts' && dir !== 2) line(c, [0, -6.8, 0, -5], shade(bot.c, bot.c === '#1c1c22' ? 0.25 : -0.25), 0.4);
      if (bot.kind === 'shorts' && bot.c2) { line(c, [-hw + 0.7, -9.2, -hw + 0.7, -5.2], bot.c2, 0.4); if (dir !== 2) line(c, [hw - 0.7, -9.2, hw - 0.7, -5.2], bot.c2, 0.4); }
    }

    /* arms (behind the body from the front, swinging) */
    const arm = (ax, swing, rot) => {
      c.save(); c.translate(ax, -13.4); if (rot) c.rotate(rot);
      const len = 5.4 + swing;
      box(c, -1.25, 0, 2.5, len, 1.2, top.long ? top.c : skin);
      if (!top.long) box(c, -1.35, -0.2, 2.7, 2.6, 1.1, top.c);
      else box(c, -1.25, len - 1.5, 2.5, 0.8, 0, top.c2 || shade(top.c, -0.2));
      dot(c, 0, len, 1.25, skin);
      c.restore();
    };
    if (dir !== 2) { arm(-5.1, w * 0.7, 0.06); arm(5.1, -w * 0.7, -0.06); }

    /* body */
    box(c, -hw, -14.4, hw * 2, 6.4, 2.2, top.c);
    topDetail(c, top, dir);
    if (dir === 0) backItem(c, fit.back, 0, true);

    /* neck and head */
    const hx = dir === 2 ? 0.4 : 0;
    box(c, hx - 1.3, -14.9, 2.6, 1.6, 0.6, skinLo);
    if (dir === 2) dot(c, -4.6 + 5, HY + 0.6, 0, skin);
    dot(c, hx, HY, HR, skin);
    if (dir === 0) {
      dot(c, -HR + 0.2, HY + 0.6, 1, skin); dot(c, HR - 0.2, HY + 0.6, 1, skin);
      oval(c, -2.3, HY + 0.8, 0.85, 1.25, '#232333'); oval(c, 2.3, HY + 0.8, 0.85, 1.25, '#232333');
      dot(c, -2, HY + 0.4, 0.35, '#fff'); dot(c, 2.6, HY + 0.4, 0.35, '#fff');
      oval(c, -3.8, HY + 2.6, 1.1, 0.7, 'rgba(255,110,110,.45)'); oval(c, 3.8, HY + 2.6, 1.1, 0.7, 'rgba(255,110,110,.45)');
      c.beginPath(); c.arc(0, HY + 2.5, 1.2, 0.25, Math.PI - 0.25); c.strokeStyle = '#8a3b2e'; c.lineWidth = 0.4; c.lineCap = 'round'; c.stroke();
    } else if (dir === 2) {
      dot(c, -1.2, HY + 0.8, 1, skinLo);
      oval(c, 3.5, HY + 0.8, 0.75, 1.25, '#232333'); dot(c, 3.8, HY + 0.4, 0.3, '#fff');
      oval(c, 2.6, HY + 2.7, 1, 0.65, 'rgba(255,110,110,.45)');
      line(c, [4.2, HY + 2.9, 5.2, HY + 2.6], '#8a3b2e', 0.4);
    }
    hairFront(c, lk, dir, fit.hat && fit.hat.kind !== 'bow' && fit.hat.kind !== 'horns');
    if (dir === 3) { dot(c, -HR + 0.2, HY + 0.6, 1, skin); dot(c, HR - 0.2, HY + 0.6, 1, skin); }
    hatDraw(c, fit.hat, dir);
    if (dir === 3) backItem(c, fit.back, 3, true);

    /* side-on arm and whatever is being carried */
    if (dir === 2) { handItem(c, fit.hand, 0.4 + w * 2, -8.2); arm(0.2, 0, -w * 0.55); }
    else handItem(c, fit.hand, 5.3, -7.6 - w * 0.7);
    c.restore();
  };

  /* a small picture of an avatar for menus */
  const thumb = (lk, worn, dir, px) => {
    const k = Math.min(2, window.devicePixelRatio || 1), cv = document.createElement('canvas');
    cv.width = Math.round(px * k); cv.height = Math.round(px * 1.3 * k); cv.style.width = px + 'px'; cv.style.height = Math.round(px * 1.3) + 'px';
    const s = cv.width / 26;
    draw(cv.getContext('2d'), cv.width * 0.46, cv.height * 0.93, s * 0.86, { look: lk, worn, dir });
    return cv;
  };

  return { LOOKS, SLOTS, SHOP, STARTER, BY, look, starterFor, outfit, draw, thumb, rr, shade };
})();
