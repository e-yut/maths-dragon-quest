'use strict';
/* Maths Dragon Quest – the school you can walk around: corridor, six classrooms and the shop */
const World = (() => {
  let api = null, S = null;
  let root, cv, ctx, hudEl, promptEl, dlgEl, padEl, btnA, btnB;
  let tile = 48, dpr = 1, ts = 48, vw = 0, vh = 0;
  let room = null, mapCv = null, active = false, raf = 0, last = 0;
  const P = { x: 11.5, y: 4.6, dir: 0, phase: 0, moving: false, seated: false };
  let busy = false, path = null, pathObj = null, marker = null, stuck = 0, fade = 0, promptObj = null, dlgOpen = false, clock = 0;
  const keys = {}; let padVec = [0, 0];
  const DOORS = ['y1', 'y2', 'y3', 'y4', 'y5', 'y6', 'shop'], doorX = i => 2 + i * 3;
  const SPEED = 4.6, HALFW = 0.28, UP = 0.25, DOWN = 0.1;
  const shade = Avatar.shade;
  const dragonImg = new Image();
  dragonImg.src = 'data:image/svg+xml,' + encodeURIComponent(DRAGON_SVG);

  const TEACHERS = [null,
    { look: { g: 'girl', skin: '#f6c9a0', hair: '#a8431f', style: 'bob' }, worn: { top: 't-cardi', bottom: 'b-grey' } },
    { look: { g: 'boy', skin: '#8d5a3b', hair: '#1d1512', style: 'short' }, worn: { top: 't-bluejumper', bottom: 'b-grey' } },
    { look: { g: 'girl', skin: '#c98d5e', hair: '#15131a', style: 'ponytail' }, worn: { top: 't-hoodpurple', bottom: 'b-jeans' } },
    { look: { g: 'boy', skin: '#fbdcc0', hair: '#8e8e99', style: 'flop' }, worn: { top: 't-jumper', bottom: 'b-grey' } },
    { look: { g: 'girl', skin: '#7a4b2f', hair: '#1d1512', style: 'puffs' }, worn: { top: 't-yellow', bottom: 'b-tartan' } },
    { look: { g: 'boy', skin: '#f3d2b0', hair: '#5a3a1e', style: 'curly' }, worn: { top: 't-redpolo', bottom: 'b-jeans' } }];
  const KEEPER = { look: { g: 'girl', skin: '#f3d2b0', hair: '#e2b33c', style: 'pigtails' }, worn: { top: 't-rainbow', bottom: 'b-denim', hat: 'h-bow' } };

  /* ---------- building the rooms ---------- */
  const blank = (w, h) => { const t = []; for (let y = 0; y < h; y++) t.push(new Array(w).fill('.')); return t; };
  const put = (r, x, y, ch, obj) => { r.t[y][x] = ch; if (obj) r.objs[x + ',' + y] = obj; };

  const buildHall = () => {
    const r = { id: 'hall', name: '🏫 School corridor', c: '#f0a31a', w: 23, h: 8, t: blank(23, 8), objs: {}, props: [], warps: {} };
    for (let x = 0; x < r.w; x++) { r.t[0][x] = '#'; r.t[1][x] = 'W'; r.t[7][x] = '#'; }
    DOORS.forEach((id, i) => { r.t[1][doorX(i)] = 'D'; r.warps[doorX(i) + ',1'] = id; });
    const dewi = { type: 'dewi', stand: [13, 5], face: 3, label: '💬 Talk to Dewi the dragon' };
    put(r, 13, 4, 'o', dewi); r.props.push({ kind: 'dewi', x: 13, y: 4 });
    [[0, 2], [22, 2], [0, 6], [22, 6]].forEach(p => { put(r, p[0], p[1], 'o'); r.props.push({ kind: 'plant', x: p[0], y: p[1] }); });
    return r;
  };

  const deskOrder = (y, fresh) => {
    const ts2 = api.topics(y), ids = ts2.map(t => t.id); let o = S.order[y];
    const ok = !fresh && Array.isArray(o) && o.length === ids.length && ids.every(i => o.includes(i));
    if (!ok) { o = shuffle(ids); S.order[y] = o; api.save(); }
    return o.map(id => ts2.find(t => t.id === id));
  };
  const buildClass = (y, fresh) => {
    const L = api.LANDS[y], list = deskOrder(y, fresh), cols = [2, 4, 6, 8, 10, 12], rows = Math.max(1, Math.ceil(list.length / cols.length)), h = 6 + 3 * rows;
    const r = { id: 'y' + y, year: y, name: `${L.icon} Year ${y} · ${L.name}`, c: L.c, w: 15, h, t: blank(15, h), objs: {}, props: [], warps: {} };
    for (let x = 0; x < r.w; x++) { r.t[0][x] = '#'; r.t[1][x] = 'W'; r.t[h - 1][x] = '#'; }
    r.t[h - 1][7] = 'X'; r.warps['7,' + (h - 1)] = 'hall';
    const teach = { type: 'teacher', stand: [7, 4], face: 3, label: '🏆 Teacher\'s desk: Mystery Mix and Dragon Test', hash: '#/y/' + y };
    put(r, 7, 2, 'o', teach); r.props.push({ kind: 'npc', x: 7, y: 2, who: TEACHERS[y] });
    [6, 7, 8].forEach(x => put(r, x, 3, 'T', teach));
    [[0, 2], [14, 2]].forEach(p => { put(r, p[0], p[1], 'o'); r.props.push({ kind: 'plant', x: p[0], y: p[1] }); });
    [11, 12, 13].forEach(x => put(r, x, 2, 'o')); r.props.push({ kind: 'shelf', x: 11, y: 2 });
    list.forEach((t, i) => {
      const k = Math.floor(i / cols.length), inRow = Math.min(cols.length, list.length - k * cols.length), first = Math.floor((cols.length - inRow) / 2);
      const x = cols[first + i % cols.length], dy = 5 + 3 * k;
      const o = { type: 'desk', topic: t, stand: [x, dy + 1], face: 3, label: `🪑 Sit down: ${t.icon} ${t.name}` };
      put(r, x, dy, 'd', o); put(r, x, dy + 1, 'c', o);
    });
    return r;
  };

  const buildShop = () => {
    const r = { id: 'shop', name: '🛍️ Dragon Shop', c: '#ff5fa2', w: 13, h: 10, t: blank(13, 10), objs: {}, props: [], warps: {} };
    for (let x = 0; x < r.w; x++) { r.t[0][x] = '#'; r.t[1][x] = 'W'; r.t[9][x] = '#'; }
    r.t[9][6] = 'X'; r.warps['6,9'] = 'hall';
    for (let x = 0; x <= 7; x++) put(r, x, 3, 'K', { type: 'shop', stand: [Math.max(1, x), 4], face: 3, label: '🛍️ Shop: unlock and buy', hash: '#/shop' });
    put(r, 4, 2, 'o', { type: 'shop', stand: [4, 4], face: 3, label: '🛍️ Shop: unlock and buy', hash: '#/shop' }); r.props.push({ kind: 'npc', x: 4, y: 2, who: KEEPER });
    put(r, 8, 2, 'o'); r.props.push({ kind: 'plant', x: 8, y: 2 });
    put(r, 10, 1, 'M', { type: 'mirror', stand: [10, 2], face: 3, label: '👕 Mirror: change your outfit or avatar', hash: '#/me' });
    [[10, 5, 0], [11, 5, 1], [1, 6, 2], [2, 6, 3]].forEach(p => {
      put(r, p[0], p[1], 'o', { type: 'shop', stand: [p[0], p[1] + 1], face: 3, label: '🛍️ Look at the clothes', hash: '#/shop' });
      r.props.push({ kind: 'rack', x: p[0], y: p[1], n: p[2] });
    });
    return r;
  };
  const build = (id, fresh) => id === 'hall' ? buildHall() : id === 'shop' ? buildShop() : buildClass(+id.slice(1), fresh);

  const ch = (x, y) => (room && y >= 0 && y < room.h && x >= 0 && x < room.w) ? room.t[y][x] : '#';
  const solid = (x, y) => { const c = ch(x, y); return !(c === '.' || c === 'D' || c === 'X' || c === 'c'); };
  const objAt = (x, y) => room.objs[x + ',' + y] || null;

  /* ---------- painting the room (once, on to a hidden canvas) ---------- */
  const mk = g => ({
    R: (x, y, w, h, r, f) => { Avatar.rr(g, x, y, w, h, r); g.fillStyle = f; g.fill(); },
    C: (x, y, r, f) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = f; g.fill(); },
    L: (pts, col, w) => { g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.stroke(); },
    T: (s, x, y, size, col, bold) => {
      const m = g.getTransform(); g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
      g.font = `${bold ? '800 ' : ''}${Math.max(6, size * m.a)}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji","Trebuchet MS",Arial,sans-serif`;
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col || '#fff'; g.fillText(s, m.a * x + m.e, m.d * y + m.f); g.restore();
    }
  });

  const paintRoom = () => {
    const r = room; mapCv = document.createElement('canvas'); mapCv.width = r.w * ts; mapCv.height = r.h * ts;
    const g = mapCv.getContext('2d'), d = mk(g); g.scale(ts, ts);
    const wallF = shade(r.c, 0.62), wallF2 = shade(r.c, 0.42), wallT = shade(r.c, -0.3), wallT2 = shade(r.c, -0.12);
    const floor = (x, y) => {
      const alt = (x + y) % 2 === 0;
      if (r.id === 'hall') { d.R(x, y, 1.01, 1.01, 0, alt ? '#fbeccb' : '#f4dcae'); if (y === 4) d.R(x, y + 0.08, 1.01, 0.84, 0, alt ? '#3f9d74' : '#39926b'); }
      else if (r.id === 'shop') d.R(x, y, 1.01, 1.01, 0, alt ? '#fff3f8' : '#ffdcec');
      else { d.R(x, y, 1.01, 1.01, 0, y % 2 ? '#f0cf9c' : '#ebc68e'); d.L([x, y + 0.99, x + 1, y + 0.99], 'rgba(150,100,40,.18)', 0.03); const o = (y % 2) * 0.5 + 0.25; d.L([x + o, y, x + o, y + 1], 'rgba(150,100,40,.14)', 0.03); }
    };
    for (let y = 0; y < r.h; y++) for (let x = 0; x < r.w; x++) {
      const c = r.t[y][x];
      if (c === '#') { d.R(x, y, 1.01, 1.01, 0, wallT); d.R(x, y + 0.12, 1.01, 0.3, 0, wallT2); continue; }
      if (c === 'W' || c === 'M' || c === 'D') {
        const gr = g.createLinearGradient(0, y, 0, y + 1); gr.addColorStop(0, wallF); gr.addColorStop(1, wallF2);
        d.R(x, y, 1.01, 1.01, 0, gr); d.R(x, y + 0.86, 1.01, 0.15, 0, shade(r.c, -0.05)); continue;
      }
      floor(x, y);
    }
    /* soft shadow under the wall */
    const sg = g.createLinearGradient(0, 2, 0, 2.35); sg.addColorStop(0, 'rgba(40,30,60,.22)'); sg.addColorStop(1, 'rgba(40,30,60,0)');
    g.fillStyle = sg; g.fillRect(0, 2, r.w, 0.35);

    if (r.id === 'hall') {
      DOORS.forEach((id, i) => {
        const x = doorX(i), col = id === 'shop' ? '#ff5fa2' : api.LANDS[i + 1].c;
        d.R(x - 0.12, 0.72, 1.24, 1.3, 0.2, shade(col, -0.25)); d.R(x, 0.86, 1, 1.15, 0.14, '#3a2c4d');
        const dg = g.createLinearGradient(0, 1, 0, 2); dg.addColorStop(0, 'rgba(255,235,170,.05)'); dg.addColorStop(1, 'rgba(255,235,170,.75)');
        d.R(x, 0.86, 1, 1.15, 0.14, dg);
        d.R(x - 0.05, 2.1, 1.1, 0.5, 0.12, col); d.R(x + 0.05, 2.18, 0.9, 0.34, 0.08, shade(col, 0.3));
        d.R(x - 0.75, 0.1, 2.5, 0.52, 0.2, '#fff'); d.R(x - 0.69, 0.15, 2.38, 0.42, 0.16, col);
        d.T(id === 'shop' ? '🛍️ Shop' : `${api.LANDS[i + 1].icon} Year ${i + 1}`, x + 0.5, 0.37, 0.3, '#fff', true);
        if (id !== 'shop') d.T(`⭐ ${api.yearStars(i + 1)}`, x + 0.5, 2.36, 0.22, '#3a2c10', true);
      });
      for (let x = 0; x < r.w; x++) if ((x - 2) % 3 === 2 || x === 0) {
        const hue = ['#4fb0ff', '#ff8fb8', '#8ad46a', '#ffd23f'][x % 4];
        d.R(x + 0.14, 1.08, 0.72, 0.56, 0.06, '#8a5a2b'); d.R(x + 0.2, 1.14, 0.6, 0.44, 0.04, hue); d.C(x + 0.62, 1.28, 0.08, '#fff8');
        d.L([x + 0.24, 1.52, x + 0.42, 1.32, x + 0.56, 1.46, x + 0.76, 1.3], '#ffffffaa', 0.04);
      }
    } else if (r.id === 'shop') {
      for (let x = 0; x <= 8; x++) { d.R(x + 0.04, 1.06, 0.93, 0.1, 0.03, '#b9783d'); d.R(x + 0.04, 1.6, 0.93, 0.1, 0.03, '#b9783d'); }
      ['👕', '🧢', '🎒', '⚽', '👟', '🏀', '🎾', '👗', '🧥'].forEach((e, i) => { d.T(e, i + 0.5, 1.36, 0.4); });
      d.R(9.86, 0.9, 1.28, 1.02, 0.14, '#d9a441'); d.R(9.95, 0.98, 1.1, 0.86, 0.1, '#bfe9ff'); d.L([10.1, 1.7, 10.55, 1.1], '#ffffffcc', 0.07); d.L([10.4, 1.74, 10.75, 1.28], '#ffffff99', 0.04);
      d.R(11.3, 1.1, 1.4, 0.6, 0.12, '#fff'); d.T('👕 Mirror', 12, 1.4, 0.22, '#c2307a', true);
      for (let x = 0; x <= 7; x++) {
        d.R(x, 3.02, 1.01, 0.62, x === 0 || x === 7 ? 0.1 : 0, '#ffd88a'); d.R(x, 3.6, 1.01, 0.38, 0, '#e2975a'); d.R(x, 3.9, 1.01, 0.1, 0, '#b96f3a');
      }
      d.R(5.2, 2.78, 0.9, 0.6, 0.1, '#5b6480'); d.R(5.3, 2.84, 0.7, 0.26, 0.05, '#bfe9ff'); d.T('🪙', 2.4, 3.3, 0.36); d.T('🗝️', 1.4, 3.3, 0.36); d.T('🎁', 6.7, 3.26, 0.4);
    } else {
      d.R(4.85, 0.82, 5.3, 1.06, 0.1, '#8a5a2b'); d.R(4.95, 0.9, 5.1, 0.9, 0.06, '#2f6b4f');
      d.T(`Year ${r.year}`, 7.5, 1.2, 0.36, '#fff', true); d.T(api.LANDS[r.year].name, 7.5, 1.58, 0.2, '#d9f5e6', true);
      d.L([5.2, 1.7, 5.9, 1.7], '#ffffff88', 0.04);
      [1, 2.5].forEach(x => { d.R(x, 0.92, 1.3, 0.92, 0.08, '#fff'); d.R(x + 0.07, 0.99, 1.16, 0.78, 0.05, '#9bdcff'); d.C(x + 0.9, 1.22, 0.14, '#fff'); d.C(x + 1.02, 1.26, 0.1, '#fff'); d.L([x + 0.65, 0.99, x + 0.65, 1.77], '#fff', 0.06); d.L([x + 0.07, 1.38, x + 1.23, 1.38], '#fff', 0.06); });
      d.C(10.6, 1.25, 0.26, '#fff'); d.C(10.6, 1.25, 0.21, '#fdf6e3'); d.L([10.6, 1.25, 10.6, 1.1], '#333', 0.035); d.L([10.6, 1.25, 10.72, 1.3], '#333', 0.035);
      /* teacher's desk */
      d.R(6, 3.05, 3, 0.6, 0.1, '#c98b4b'); d.R(6, 3.6, 3, 0.36, 0.06, '#a36a34'); d.R(6.06, 3.1, 2.88, 0.1, 0.05, '#dba566');
      d.T('🍎', 6.4, 3.3, 0.32); d.T('🏆', 7.5, 3.28, 0.4); d.T('🎲', 8.6, 3.3, 0.32);
      /* rug by the door */
    }
    /* desks, chairs and exits */
    for (let y = 0; y < r.h; y++) for (let x = 0; x < r.w; x++) {
      const c = r.t[y][x], o = objAt(x, y);
      if (c === 'c') { d.R(x + 0.3, y + 0.3, 0.06, 0.6, 0.02, '#7a8498'); d.R(x + 0.64, y + 0.3, 0.06, 0.6, 0.02, '#7a8498'); d.R(x + 0.22, y + 0.24, 0.56, 0.46, 0.1, shade(r.c, 0.15)); d.R(x + 0.22, y + 0.6, 0.56, 0.2, 0.08, shade(r.c, -0.15)); }
      if (c === 'd' && o) {
        const st = api.starsOf(o.topic.id), md = S.medals[o.topic.id];
        d.R(x + 0.08, y + 0.7, 0.07, 0.3, 0.02, '#7a8498'); d.R(x + 0.85, y + 0.7, 0.07, 0.3, 0.02, '#7a8498');
        d.R(x + 0.02, y + 0.1, 0.96, 0.74, 0.12, '#b9783d'); d.R(x + 0.02, y + 0.06, 0.96, 0.62, 0.12, '#f6d49a'); d.R(x + 0.08, y + 0.1, 0.84, 0.08, 0.04, '#fff3');
        d.T(o.topic.icon, x + 0.5, y + 0.4, 0.4);
        for (let i = 0; i < 3; i++) d.T('★', x + 0.3 + i * 0.2, y + 0.77, 0.17, i < st ? '#ffd23f' : '#7a5126', true);
        if (md) d.T(md, x + 0.86, y + 0.16, 0.22);
      }
      if (c === 'X') {
        floor(x, y); d.R(x - 0.06, y, 0.06, 1, 0, shade(r.c, -0.45)); d.R(x + 1, y, 0.06, 1, 0, shade(r.c, -0.45));
        d.R(x + 0.06, y + 0.1, 0.88, 0.8, 0.12, '#2aa66a'); d.R(x + 0.12, y + 0.16, 0.76, 0.68, 0.09, '#43c486'); d.T('⬇', x + 0.5, y + 0.34, 0.3, '#fff', true); d.T('EXIT', x + 0.5, y + 0.68, 0.19, '#fff', true);
      }
    }
  };

  /* ---------- things that stand up (drawn in front or behind the player) ---------- */
  const drawProp = (p, d) => {
    const x = p.x, y = p.y;
    if (p.kind === 'plant') {
      d.C(x + 0.5, y + 0.9, 0.2, 'rgba(30,40,70,.18)'); d.R(x + 0.3, y + 0.55, 0.4, 0.4, 0.08, '#d9793b'); d.R(x + 0.26, y + 0.5, 0.48, 0.12, 0.05, '#ef9456');
      [[0.5, 0.2, 0.24], [0.32, 0.34, 0.2], [0.68, 0.34, 0.2], [0.5, 0.42, 0.18]].forEach((q, i) => d.C(x + q[0], y + q[1], q[2], i % 2 ? '#43b867' : '#2f9e55'));
    } else if (p.kind === 'shelf') {
      d.R(x + 0.05, y - 0.55, 2.9, 1.5, 0.08, '#a36a34'); [0, 1, 2].forEach(k => d.R(x + 0.12, y - 0.46 + k * 0.46, 2.76, 0.38, 0.04, '#6d431d'));
      const cols = ['#e0261c', '#2f6fd6', '#ffd23f', '#2aa66a', '#8a55d0', '#ff8fb8', '#f08a1a'];
      for (let k = 0; k < 3; k++) for (let i = 0; i < 12; i++) { if ((i * 7 + k * 3) % 5 === 0) continue; const hgt = 0.24 + ((i * 3 + k) % 3) * 0.04; d.R(x + 0.18 + i * 0.22, y - 0.08 + k * 0.46 - hgt, 0.17, hgt, 0.02, cols[(i + k * 2) % cols.length]); }
    } else if (p.kind === 'rack') {
      d.L([x + 0.1, y + 0.95, x + 0.1, y - 0.1], '#7a8498', 0.07); d.L([x + 0.9, y + 0.95, x + 0.9, y - 0.1], '#7a8498', 0.07); d.L([x + 0.1, y - 0.08, x + 0.9, y - 0.08], '#9aa3b5', 0.07);
      const cs = [['#e0261c', '#2f6fd6', '#ffd23f'], ['#8a55d0', '#2aa66a', '#ff8fb8'], ['#00674a', '#f08a1a', '#4fb0ff'], ['#ff5fa2', '#1f2a5c', '#8ad46a']][p.n % 4];
      cs.forEach((c, i) => { d.R(x + 0.16 + i * 0.24, y - 0.02, 0.22, 0.56 + (i % 2) * 0.08, 0.06, c); d.R(x + 0.16 + i * 0.24, y - 0.02, 0.22, 0.12, 0.05, shade(c, 0.25)); });
    } else if (p.kind === 'npc') {
      Avatar.draw(ctx, x + 0.5, y + 0.8, 1.18 / 16, { look: p.who.look, worn: p.who.worn, dir: 0, walk: 0 });
    } else if (p.kind === 'dewi') {
      const b = Math.sin(clock * 2.4) * 0.04;
      d.C(x + 0.5, y + 0.92, 0.36, 'rgba(30,40,70,.2)');
      if (dragonImg.complete && dragonImg.naturalWidth) ctx.drawImage(dragonImg, x - 0.2, y - 0.55 + b, 1.5, 1.5);
      else d.C(x + 0.5, y + 0.4, 0.4, '#e0261c');
    }
  };

  /* ---------- movement ---------- */
  const free = (x, y) => {
    const x0 = Math.floor(x - HALFW), x1 = Math.floor(x + HALFW), y0 = Math.floor(y - UP), y1 = Math.floor(y + DOWN);
    for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (solid(tx, ty)) return false;
    return true;
  };
  const toward = (v, target, step) => Math.abs(target - v) <= step ? target : v + Math.sign(target - v) * step;
  const step = (dx, dy, nudge) => {
    let moved = false;
    if (dx) {
      if (free(P.x + dx, P.y)) { P.x += dx; moved = true; }
      else if (!dy && !solid(Math.floor(P.x) + Math.sign(dx), Math.floor(P.y))) { const ny = toward(P.y, Math.floor(P.y) + 0.6, nudge); if (ny !== P.y && free(P.x, ny)) { P.y = ny; moved = true; } }
    }
    if (dy) {
      if (free(P.x, P.y + dy)) { P.y += dy; moved = true; }
      else if (!dx && !solid(Math.floor(P.x), Math.floor(P.y) + Math.sign(dy))) { const nx = toward(P.x, Math.floor(P.x) + 0.5, nudge); if (nx !== P.x && free(nx, P.y)) { P.x = nx; moved = true; } }
    }
    return moved;
  };
  const face = (dx, dy) => {
    if (!dx && !dy) return;
    const cur = [[0, 1], [-1, 0], [1, 0], [0, -1]][P.dir];
    if ((cur[0] && Math.sign(dx) === cur[0]) || (cur[1] && Math.sign(dy) === cur[1])) return;
    P.dir = dx ? (dx < 0 ? 1 : 2) : (dy < 0 ? 3 : 0);
  };

  const findPath = (tx, ty) => {
    const sx = Math.floor(P.x), sy = Math.floor(P.y), W = room.w, H = room.h, prev = new Int32Array(W * H).fill(-1), q = [sy * W + sx];
    prev[sy * W + sx] = sy * W + sx;
    let best = q[0], bestD = Math.hypot(sx - tx, sy - ty);
    for (let i = 0; i < q.length; i++) {
      const cur = q[i], cx = cur % W, cy = (cur - cx) / W, dist = Math.hypot(cx - tx, cy - ty);
      if (dist < bestD) { bestD = dist; best = cur; }
      if (cx === tx && cy === ty) break;
      for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
        if (!ox && !oy) continue;
        const nx = cx + ox, ny = cy + oy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H || solid(nx, ny) || prev[ny * W + nx] !== -1) continue;
        if (ox && oy && (solid(cx + ox, cy) || solid(cx, cy + oy))) continue;
        prev[ny * W + nx] = cur; q.push(ny * W + nx);
      }
    }
    const out = [];
    for (let c = best; prev[c] !== c; c = prev[c]) out.unshift([c % W + 0.5, Math.floor(c / W) + 0.6]);
    if (!out.length) out.push([sx + 0.5, sy + 0.6]);
    return out;
  };
  const goTo = (tx, ty) => {
    if (busy || dlgOpen) return;
    const o = objAt(tx, ty), dest = o ? o.stand : [tx, ty];
    path = findPath(dest[0], dest[1]); pathObj = null; stuck = 0;
    const end = path[path.length - 1];
    if (o && Math.floor(end[0]) === o.stand[0] && Math.floor(end[1]) === o.stand[1]) pathObj = o;
    marker = { x: end[0], y: end[1] - 0.1, t: 0 };
  };

  /* ---------- doing things ---------- */
  const savePos = () => { S.pos = { r: room.id, x: +P.x.toFixed(2), y: +P.y.toFixed(2), d: P.dir, sit: P.seated }; api.save(); };
  const enter = (id, x, y, dir, fresh) => {
    room = build(id, fresh); P.x = x; P.y = y; P.dir = dir; P.seated = false; path = null; pathObj = null; marker = null;
    paintRoom(); hud(); savePos();
  };
  const warp = id => {
    api.sfx.tap(); fade = 1;
    if (id === 'hall') { const i = DOORS.indexOf(room.id); enter('hall', doorX(Math.max(0, i)) + 0.5, 2.6, 0); }
    else { const r = build(id, false); enter(id, id === 'shop' ? 6.5 : 7.5, r.h - 2 + 0.6, 3, true); }
  };
  const TIPS = [
    'Shwmae! Walk through a door to visit a classroom. Sit at a desk to learn a maths power.',
    'Practise at a desk to win keys. Keys unlock clothes and equipment in the shop.',
    'Take a test to win dragon coins. You get one coin for every right answer!',
    'Visit the teacher\'s desk for a Mystery Mix or the big Dragon Test.',
    'Look in the shop mirror to change your clothes, or to choose a different avatar.',
    'The desks move around every time you come into a classroom. Can you find them all?'];
  let tipNo = 0;
  const talk = text => {
    dlgOpen = true; path = null; marker = null;
    dlgEl.querySelector('.dtext').textContent = text; dlgEl.hidden = false; promptEl.hidden = true;
    api.say(text);
  };
  const closeTalk = () => { dlgOpen = false; dlgEl.hidden = true; api.hush(); promptObj = undefined; };
  const helpText = () => 'Move with the arrow keys or the round pad, or just tap where you want to go. Press the comma key or the A button to sit, talk and open things. Press the full stop key or B to cancel.';
  const trigger = o => {
    if (busy || !o) return;
    path = null; marker = null;
    if (o.type === 'desk') {
      api.sfx.tap(); P.x = o.stand[0] + 0.5; P.y = o.stand[1] + 0.6; P.dir = 3; P.seated = true; busy = true; savePos();
      setTimeout(() => { busy = false; if (active) location.hash = '#/t/' + o.topic.id; }, 380);
      return;
    }
    P.dir = o.face;
    if (o.type === 'dewi') { const s = api.totalStars(); talk(tipNo === 0 ? `Shwmae! I'm Dewi the red dragon. You have ${s} star${s === 1 ? '' : 's'}, ${S.coins} dragon coin${S.coins === 1 ? '' : 's'} and ${S.keys} key${S.keys === 1 ? '' : 's'}. ${TIPS[0]}` : TIPS[tipNo % TIPS.length]); tipNo++; return; }
    api.sfx.tap(); savePos(); location.hash = o.hash;
  };
  const facing = () => {
    const tx = Math.floor(P.x), ty = Math.floor(P.y), here = objAt(tx, ty);
    if (here) return here;
    const v = [[0, 0.8], [-0.75, 0], [0.75, 0], [0, -0.65]][P.dir];
    const fx = Math.floor(P.x + v[0]), fy = Math.floor(P.y - 0.08 + v[1]);
    return (fx !== tx || fy !== ty) ? objAt(fx, fy) : null;
  };
  const action = () => { if (!active) return; if (dlgOpen) return closeTalk(); trigger(facing()); };
  const cancel = () => { if (!active) return; if (dlgOpen) return closeTalk(); path = null; marker = null; };

  /* ---------- every frame ---------- */
  const update = dt => {
    clock += dt; if (fade > 0) fade = Math.max(0, fade - dt * 3.2);
    if (marker) marker.t += dt;
    let ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0) + padVec[0], iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0) + padVec[1];
    ix = Math.sign(ix); iy = Math.sign(iy);
    P.moving = false;
    if (busy || dlgOpen || P.seated) return;
    if (ix || iy) {
      path = null; pathObj = null; marker = null;
      const n = Math.hypot(ix, iy), d = SPEED * dt;
      face(ix, iy); P.moving = step(ix / n * d, iy / n * d, d);
    } else if (path && path.length) {
      const [wx, wy] = path[0], dx = wx - P.x, dy = wy - P.y, dist = Math.hypot(dx, dy), d = SPEED * dt;
      if (dist <= d) { P.x = wx; P.y = wy; path.shift(); P.moving = true; }
      else {
        const ox = P.x, oy = P.y; face(Math.abs(dx) > 0.05 ? dx : 0, Math.abs(dy) > 0.05 ? dy : 0);
        step(dx / dist * d, dy / dist * d, d); P.moving = true;
        stuck = (Math.hypot(P.x - ox, P.y - oy) < d * 0.2) ? stuck + dt : 0;
        if (stuck > 0.5) { path = null; pathObj = null; marker = null; }
      }
      if (path && !path.length) { const o = pathObj; path = null; pathObj = null; marker = null; if (o) trigger(o); }
    }
    if (P.moving) P.phase += dt * 11; else P.phase = 0;
    const w = room.warps[Math.floor(P.x) + ',' + Math.floor(P.y)];
    if (w) warp(w);
  };

  const draw = () => {
    const W = cv.width, H = cv.height, mw = room.w * ts, mh = room.h * ts;
    const cam = (p, view, size) => size <= view ? Math.round((view - size) / 2) : Math.round(Math.min(0, Math.max(view - size, view / 2 - p * ts)));
    const padTop = Math.round(46 * dpr), ox = cam(P.x, W, mw), oy = mh <= H - padTop ? Math.round((H - padTop - mh) / 2) + padTop : Math.round(Math.min(padTop, Math.max(H - mh, H / 2 - (P.y - 0.6) * ts)));
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#232a4d'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(ox + ts * 0.12, oy + ts * 0.12, mw, mh);
    ctx.drawImage(mapCv, ox, oy);
    ctx.setTransform(ts, 0, 0, ts, ox, oy);
    const d = mk(ctx);
    if (marker) { const k = (marker.t * 2) % 1; ctx.beginPath(); ctx.ellipse(marker.x, marker.y + 0.1, 0.16 + k * 0.2, 0.09 + k * 0.1, 0, 0, 7); ctx.strokeStyle = `rgba(255,255,255,${1 - k})`; ctx.lineWidth = 0.06; ctx.stroke(); d.C(marker.x, marker.y + 0.1, 0.07, '#fff'); }
    const list = room.props.map(p => ({ y: p.y + 0.9, p }));
    list.push({ y: P.y, me: true }); list.sort((a, b) => a.y - b.y);
    list.forEach(e => {
      if (!e.me) return drawProp(e.p, d);
      Avatar.draw(ctx, P.x, P.y, 1 / 16, { look: Avatar.look(S.avatar), worn: S.worn, dir: P.dir, walk: P.moving ? Math.sin(P.phase) : 0, sit: P.seated });
    });
    if (fade > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(20,22,45,${fade})`; ctx.fillRect(0, 0, W, H); }
    const o = (busy || dlgOpen || P.seated) ? null : facing();
    if (o !== promptObj) { promptObj = o; promptEl.hidden = !o; if (o) promptEl.textContent = o.label; }
  };
  const loop = t => {
    if (!active) return;
    const dt = Math.min(0.05, (t - last) / 1000 || 0); last = t;
    update(dt); if (active) draw();
    raf = requestAnimationFrame(loop);
  };

  /* ---------- screen furniture ---------- */
  const hud = () => {
    if (!hudEl || !room) return;
    hudEl.innerHTML = `<span class="hroom">${room.name}</span><span class="hstat" title="Dragon coins">🪙 <b>${S.coins}</b></span><span class="hstat" title="Keys">🗝️ <b>${S.keys}</b></span><span class="hstat" title="Stars">⭐ <b>${api.totalStars()}</b></span>`;
    const me = api.el('button', 'btn ghost icon', '👕'); me.title = 'Change outfit or avatar'; me.setAttribute('aria-label', me.title); me.onclick = () => { api.sfx.tap(); savePos(); location.hash = '#/me'; };
    const help = api.el('button', 'btn ghost icon', '❓'); help.title = 'How to play'; help.setAttribute('aria-label', help.title); help.onclick = () => talk(helpText());
    hudEl.append(me, help, api.tools());
  };
  const resize = () => {
    if (!cv) return;
    vw = window.innerWidth; vh = window.innerHeight; dpr = Math.min(2, window.devicePixelRatio || 1);
    tile = Math.max(34, Math.min(96, Math.round(Math.min(vw / 9.5, vh / 8.5)))); ts = Math.round(tile * dpr);
    cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr);
    if (room) paintRoom();
    if (active) draw();
  };
  const showTouch = () => { if (root) root.classList.add('touch'); };

  const KEYMAP = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', a: 'left', d: 'right', w: 'up', s: 'down', A: 'left', D: 'right', W: 'up', S: 'down' };
  const buildDom = () => {
    root = api.el('div', '', '<canvas class="wcanvas"></canvas><div class="hud"></div><button class="wprompt" hidden></button><div class="wdlg" hidden><span class="dface">' + DRAGON_SVG + '</span><span class="dtext"></span><button class="btn go sm">OK</button></div><div class="dpad" aria-label="Move"><i class="knob"></i></div><div class="wbtns"><button class="wb b" aria-label="Cancel">B</button><button class="wb a" aria-label="Action">A</button></div>');
    root.id = 'world'; document.body.insertBefore(root, document.body.firstChild);
    cv = root.querySelector('canvas'); ctx = cv.getContext('2d'); hudEl = root.querySelector('.hud'); promptEl = root.querySelector('.wprompt'); dlgEl = root.querySelector('.wdlg');
    padEl = root.querySelector('.dpad'); btnA = root.querySelector('.wb.a'); btnB = root.querySelector('.wb.b');
    '↖↑↗←→↙↓↘'.split('').forEach((a, i) => { const s = api.el('span', 'ar ar' + i, a); padEl.appendChild(s); });
    if (window.matchMedia && matchMedia('(pointer:coarse)').matches) showTouch();
    window.addEventListener('touchstart', showTouch, { passive: true, once: true });

    cv.addEventListener('pointerdown', e => {
      if (!active) return; e.preventDefault();
      if (dlgOpen) return closeTalk();
      const mw = room.w * ts, mh = room.h * ts, W = cv.width, H = cv.height, padTop = Math.round(46 * dpr);
      const ox = mw <= W ? Math.round((W - mw) / 2) : Math.round(Math.min(0, Math.max(W - mw, W / 2 - P.x * ts)));
      const oy = mh <= H - padTop ? Math.round((H - padTop - mh) / 2) + padTop : Math.round(Math.min(padTop, Math.max(H - mh, H / 2 - (P.y - 0.6) * ts)));
      const r = cv.getBoundingClientRect(), tx = Math.floor(((e.clientX - r.left) * dpr - ox) / ts), ty = Math.floor(((e.clientY - r.top) * dpr - oy) / ts);
      const o = objAt(tx, ty);
      if (o && Math.floor(P.x) === o.stand[0] && Math.floor(P.y) === o.stand[1]) return trigger(o);
      goTo(Math.max(0, Math.min(room.w - 1, tx)), Math.max(0, Math.min(room.h - 1, ty)));
    });
    promptEl.addEventListener('click', action);
    dlgEl.addEventListener('click', closeTalk);

    let padId = null;
    const padMove = e => {
      const r = padEl.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), dist = Math.hypot(dx, dy), R = r.width / 2;
      const knob = padEl.querySelector('.knob'), k = Math.min(1, dist / R) * R * 0.42 / (dist || 1);
      knob.style.transform = `translate(${dx * k}px,${dy * k}px)`;
      if (dist < R * 0.2) { padVec = [0, 0]; return; }
      const a = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)), ang = a * Math.PI / 4;
      padVec = [Math.round(Math.cos(ang)), Math.round(Math.sin(ang))];
    };
    const padEnd = e => { if (e.pointerId !== padId) return; padId = null; padVec = [0, 0]; padEl.querySelector('.knob').style.transform = ''; padEl.classList.remove('on'); };
    padEl.addEventListener('pointerdown', e => { e.preventDefault(); padId = e.pointerId; try { padEl.setPointerCapture(padId); } catch (x) { /* ignore */ } padEl.classList.add('on'); if (dlgOpen) closeTalk(); padMove(e); });
    padEl.addEventListener('pointermove', e => { if (e.pointerId === padId) padMove(e); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => padEl.addEventListener(n, padEnd));
    btnA.addEventListener('pointerdown', e => { e.preventDefault(); action(); });
    btnB.addEventListener('pointerdown', e => { e.preventDefault(); cancel(); });
    root.addEventListener('contextmenu', e => e.preventDefault());

    document.addEventListener('keydown', e => {
      if (!active || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = KEYMAP[e.key];
      if (k) { keys[k] = true; e.preventDefault(); if (dlgOpen) closeTalk(); return; }
      if (e.repeat) return;
      if (e.key === ',' || e.key === ' ' || e.key === 'Enter') { if (e.target && e.target.tagName === 'BUTTON' && e.key !== ',') return; e.preventDefault(); action(); }
      else if (e.key === '.' || e.key === 'Escape') { e.preventDefault(); cancel(); }
    });
    document.addEventListener('keyup', e => { const k = KEYMAP[e.key]; if (k) keys[k] = false; });
    window.addEventListener('blur', () => { Object.keys(keys).forEach(k => { keys[k] = false; }); padVec = [0, 0]; });
    window.addEventListener('resize', resize);
    window.addEventListener('pagehide', () => { if (active && room) savePos(); });
  };

  const init = a => { api = a; S = a.S; buildDom(); };
  const show = () => {
    if (!root) return;
    const p = S.pos;
    if (!room) {
      const okRoom = p && (p.r === 'hall' || p.r === 'shop' || /^y[1-6]$/.test(p.r));
      room = build(okRoom ? p.r : 'hall', false);
      if (okRoom && !solid(Math.floor(p.x), Math.floor(p.y)) && free(p.x, p.y)) { P.x = p.x; P.y = p.y; P.dir = p.d || 0; }
      else { room = build('hall', false); P.x = 11.5; P.y = 4.6; P.dir = 0; }
    } else room = build(room.id, false);
    Object.keys(keys).forEach(k => { keys[k] = false; }); padVec = [0, 0]; path = null; marker = null; promptObj = undefined; dlgOpen = false; dlgEl.hidden = true;
    active = true; document.body.classList.add('inworld');
    resize(); hud();
    if (p && p.sit && room.t[Math.floor(P.y)][Math.floor(P.x)] === 'c') {
      P.seated = true; P.dir = 3; busy = true;
      setTimeout(() => { P.seated = false; busy = false; P.dir = 0; if (room) savePos(); }, 450);
    } else { P.seated = false; busy = false; }
    if (!S.seenHelp) { S.seenHelp = true; api.save(); setTimeout(() => { if (active) talk('Shwmae! Welcome to school. ' + helpText()); }, 500); }
    cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(loop);
  };
  const hide = () => {
    if (!root) return;
    if (active && room) savePos();
    active = false; cancelAnimationFrame(raf); document.body.classList.remove('inworld'); api.hush();
  };

  /* small hooks so the game can be checked by script */
  const debug = {
    get pos() { return { room: room && room.id, x: P.x, y: P.y, dir: P.dir, seated: P.seated, moving: P.moving, busy, dlgOpen, path: path ? path.length : 0, prompt: promptObj ? promptObj.label : '' }; },
    get room() { return room; },
    goTo, action, cancel, keys, solid, tick: (dt, n) => { for (let i = 0; i < (n || 1); i++) update(dt); draw(); },
    setPad: v => { padVec = v; }, place: (x, y, d) => { P.x = x; P.y = y; if (d != null) P.dir = d; }
  };
  return { init, show, hide, debug, get active() { return active; } };
})();
