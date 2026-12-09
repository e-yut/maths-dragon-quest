'use strict';
/* Renders a question into the page and returns { check(), reveal(), lock() }.
   check() gives true / false, or null when the pupil has not answered yet. */
const Engine = (() => {
  const norm = s => String(s).trim().toLowerCase().replace(/[,\s£°%]/g, '').replace(/\u2212/g, '-');
  const isNum = s => /^-?(\d+\.?\d*|\.\d+)$/.test(s);
  const same = (a, b) => { a = norm(a); b = norm(b); return isNum(a) && isNum(b) ? Math.abs(parseFloat(a) - parseFloat(b)) < 1e-9 : a === b; };
  const el = (html) => { const d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; };
  const pt = (s, e) => { const r = s.getBoundingClientRect(), vb = s.viewBox.baseVal; return [(e.clientX - r.left) / r.width * vb.width, (e.clientY - r.top) / r.height * vb.height]; };
  const SVGNS = 'http://www.w3.org/2000/svg';
  const mk = (html, cls) => `<svg class="viz touch ${cls || ''}" xmlns="${SVGNS}" ${html}</svg>`;

  /* pointer helper for drawing widgets: fn(event, isFirst) */
  function track(node, st, fn) {
    node.addEventListener('pointerdown', e => {
      if (st.locked) return;
      e.preventDefault();
      try { node.setPointerCapture(e.pointerId); } catch (x) { /* synthetic events */ }
      fn(e, true);
      const mv = ev => { if (!st.locked) fn(ev, false); };
      const up = () => { node.removeEventListener('pointermove', mv); node.removeEventListener('pointerup', up); node.removeEventListener('pointercancel', up); };
      node.addEventListener('pointermove', mv); node.addEventListener('pointerup', up); node.addEventListener('pointercancel', up);
    });
  }

  /* drag and drop for tiles */
  function dragify(root, st, changed) {
    const pool = root.querySelector('.pool');
    let sel = null;
    const unsel = () => { if (sel) sel.classList.remove('sel'); sel = null; };
    const place = (tile, zone) => {
      if (zone === tile.parentElement) return;
      const from = tile.parentElement, old = zone.dataset.cap === '1' ? zone.querySelector('.tile') : null;
      if (old) (from.dataset.cap === '1' ? from : pool).appendChild(old);
      zone.appendChild(tile); changed();
    };
    root.addEventListener('pointerdown', e => {
      const tile = e.target.closest('.tile');
      if (!tile || st.locked || (e.button !== undefined && e.button > 0)) return;
      e.preventDefault();
      const sx = e.clientX, sy = e.clientY; let moving = false, ox = 0, oy = 0;
      try { tile.setPointerCapture(e.pointerId); } catch (x) { /* synthetic events */ }
      const mv = ev => {
        if (!moving && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6) {
          const r = tile.getBoundingClientRect(); ox = sx - r.left; oy = sy - r.top; moving = true; unsel();
          tile.style.width = r.width + 'px'; tile.style.height = r.height + 'px'; tile.classList.add('dragging');
        }
        if (moving) {
          tile.style.left = (ev.clientX - ox) + 'px'; tile.style.top = (ev.clientY - oy) + 'px';
          root.querySelectorAll('.zone.over').forEach(z => z.classList.remove('over'));
          const t = document.elementFromPoint(ev.clientX, ev.clientY), z = t && t.closest('.zone');
          if (z && root.contains(z)) z.classList.add('over');
        }
      };
      const up = ev => {
        tile.removeEventListener('pointermove', mv); tile.removeEventListener('pointerup', up); tile.removeEventListener('pointercancel', up);
        root.querySelectorAll('.zone.over').forEach(z => z.classList.remove('over'));
        if (moving) {
          tile.classList.remove('dragging'); tile.style.left = tile.style.top = tile.style.width = tile.style.height = '';
          if (ev.type === 'pointerup') { const t = document.elementFromPoint(ev.clientX, ev.clientY), z = t && t.closest('.zone'); if (z && root.contains(z)) place(tile, z); }
        } else if (ev.type === 'pointerup') {
          if (sel && sel !== tile && tile.parentElement.dataset.cap === '1') { const s = sel; unsel(); place(s, tile.parentElement); }
          else if (sel === tile) unsel();
          else { unsel(); sel = tile; tile.classList.add('sel'); }
        }
      };
      tile.addEventListener('pointermove', mv); tile.addEventListener('pointerup', up); tile.addEventListener('pointercancel', up);
    });
    root.addEventListener('click', e => {
      if (st.locked || e.target.closest('.tile')) return;
      const z = e.target.closest('.zone');
      if (z && sel) { const s = sel; unsel(); place(s, z); }
    });
    return { place, pool };
  }

  const W = {
    mc(q, box, st, changed) {
      box.innerHTML = `<div class="choices ${q.cls || ''}">${q.choices.map((c, i) => `<button type="button" class="choice" data-i="${i}">${c}</button>`).join('')}</div>`;
      const bs = [...box.querySelectorAll('.choice')]; let chosen = -1;
      const set = i => { chosen = i; bs.forEach((b, k) => b.classList.toggle('sel', k === i)); };
      box.addEventListener('click', e => { const b = e.target.closest('.choice'); if (!b || st.locked) return; set(+b.dataset.i); changed(); });
      return { check: () => chosen < 0 ? null : chosen === q.answer, reveal: () => { set(q.answer); bs[q.answer].classList.add('right'); } };
    },
    fill(q, box, st, changed) {
      let i = 0;
      box.innerHTML = `<div class="fillrow">${q.template.replace(/__/g, () => {
        const a = String([].concat(q.answers[i++])[0]), numeric = isNum(norm(a));
        return `<input class="blank" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="${numeric ? 'none' : 'text'}"${numeric ? ' data-num' : ''} style="width:${Math.max(2.4, a.length * 0.75 + 1.4)}em" aria-label="answer">`;
      })}</div>`;
      const ins = [...box.querySelectorAll('.blank')];
      ins.forEach((inp, k) => {
        inp.addEventListener('input', () => changed());
        inp.addEventListener('keydown', e => { if (e.key !== 'Enter') return; e.preventDefault(); const nx = ins.slice(k + 1).find(x => !x.value.trim()); if (nx) nx.focus(); else changed('enter'); });
      });
      return {
        focus: () => { if (ins[0] && !('ontouchstart' in window)) ins[0].focus(); },
        check() {
          const v = ins.map(x => x.value);
          if (v.some(x => !x.trim())) return null;
          if (q.check) return !!q.check(v.map(norm));
          return v.every((x, k) => [].concat(q.answers[k]).some(a => same(x, a)));
        },
        reveal: () => ins.forEach((x, k) => { x.value = String([].concat(q.answers[k])[0]); }),
        lock: () => ins.forEach(x => { x.readOnly = true; })
      };
    },
    slots(q, box, st, changed) {
      let i = 0;
      box.innerHTML = `<div class="dragq"><div class="slotrow">${q.template.replace(/\[\]/g, () => `<span class="zone slot" data-cap="1" data-i="${i++}"></span>`)}</div><div class="pool zone">${q.tiles.map((t, k) => `<span class="tile" data-k="${k}">${t}</span>`).join('')}</div></div>`;
      const d = dragify(box.firstElementChild, st, changed), zs = [...box.querySelectorAll('.slot')], tiles = [...box.querySelectorAll('.tile')];
      const vals = () => zs.map(z => { const t = z.querySelector('.tile'); return t ? q.tiles[+t.dataset.k] : null; });
      return {
        check() { const v = vals(); if (v.includes(null)) return null; return q.check ? !!q.check(v) : v.every((x, k) => x === q.answers[k]); },
        reveal() {
          tiles.forEach(t => d.pool.appendChild(t));
          q.answers.forEach((a, k) => { const t = [...d.pool.querySelectorAll('.tile')].find(x => q.tiles[+x.dataset.k] === a); if (t) zs[k].appendChild(t); });
        }
      };
    },
    bins(q, box, st, changed) {
      box.innerHTML = `<div class="dragq"><div class="pool zone">${q.items.map((t, k) => `<span class="tile" data-k="${k}">${t[0]}</span>`).join('')}</div><div class="bins n${q.bins.length}">${q.bins.map((b, k) => `<div class="bin"><div class="binh">${b}</div><div class="zone binz" data-i="${k}"></div></div>`).join('')}</div></div>`;
      const d = dragify(box.firstElementChild, st, changed), zs = [...box.querySelectorAll('.binz')], tiles = [...box.querySelectorAll('.tile')];
      const item = t => q.items[+t.dataset.k], v = t => item(t)[2] !== undefined ? item(t)[2] : item(t)[0];
      return {
        check() {
          const inPool = [...d.pool.querySelectorAll('.tile')];
          if (inPool.length === tiles.length) return null;
          if (q.check) return !!q.check(zs.map(z => [...z.querySelectorAll('.tile')].map(v)), inPool.map(v));
          if (inPool.some(t => item(t)[1] >= 0)) return q.items.some(t => t[1] < 0) ? false : null;
          return zs.every((z, k) => [...z.querySelectorAll('.tile')].every(t => item(t)[1] === k));
        },
        reveal: () => tiles.forEach(t => (item(t)[1] >= 0 ? zs[item(t)[1]] : d.pool).appendChild(t))
      };
    },
    clock(q, box, st, changed) {
      let h = q.h % 12 === 0 && q.m === 0 ? 6 : 12, m = 0, touched = false, hand = 'm';
      box.innerHTML = V.clock(h, m, { roman: q.roman, cls: 'touch big' });
      const s = box.querySelector('svg'), hh = s.querySelector('.hh'), mh = s.querySelector('.mh');
      const paint = () => { hh.setAttribute('transform', `rotate(${(h % 12) * 30 + m * 0.5} 100 100)`); mh.setAttribute('transform', `rotate(${m * 6} 100 100)`); };
      track(s, st, (e, first) => {
        const [x, y] = pt(s, e), dx = x - 100, dy = y - 100, a = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360;
        if (first) hand = Math.hypot(dx, dy) < 52 ? 'h' : 'm';
        if (hand === 'm') m = Math.round(a / 6 / q.step) * q.step % 60;
        else h = ((Math.round((a - m * 0.5) / 30) % 12) + 12) % 12 || 12;
        touched = true; paint(); changed();
      });
      return { check: () => !touched ? null : h % 12 === q.h % 12 && m === q.m, reveal: () => { h = q.h; m = q.m; touched = true; paint(); } };
    },
    shade(q, box, st, changed) {
      const c = Math.max(22, Math.min(46, Math.floor(330 / q.cols), Math.floor(300 / q.rows))), Wd = q.cols * c + 4, Hd = q.rows * c + 4, pre = new Set(q.pre);
      let on = new Set(), paintTo = true, s = '';
      for (let i = 0; i < q.rows * q.cols; i++) s += `<rect data-i="${i}" x="${2 + (i % q.cols) * c}" y="${2 + Math.floor(i / q.cols) * c}" width="${c}" height="${c}" class="cell${pre.has(i) ? ' pre' : ''}"/>`;
      if (q.axis === 'v') s += `<line x1="${Wd / 2}" x2="${Wd / 2}" y1="0" y2="${Hd}" class="mirror"/>`;
      if (q.axis === 'h') s += `<line y1="${Hd / 2}" y2="${Hd / 2}" x1="0" x2="${Wd}" class="mirror"/>`;
      box.innerHTML = mk(`viewBox="0 0 ${Wd} ${Hd}" width="${Wd}" height="${Hd}">${s}`, 'shade');
      const sv = box.querySelector('svg'), rects = [...sv.querySelectorAll('rect')];
      const paint = () => rects.forEach((r, i) => r.classList.toggle('on', on.has(i)));
      track(sv, st, (e, first) => {
        const [x, y] = pt(sv, e), cx = Math.floor((x - 2) / c), cy = Math.floor((y - 2) / c);
        if (cx < 0 || cy < 0 || cx >= q.cols || cy >= q.rows) return;
        const i = cy * q.cols + cx; if (pre.has(i)) return;
        if (first) paintTo = !on.has(i);
        if (on.has(i) === paintTo) return;
        if (paintTo) on.add(i); else on.delete(i);
        paint(); changed();
      });
      const isRect = () => {
        const xs = [...on].map(i => i % q.cols), ys = [...on].map(i => Math.floor(i / q.cols));
        const w = Math.max(...xs) - Math.min(...xs) + 1, hgt = Math.max(...ys) - Math.min(...ys) + 1;
        return w * hgt === on.size && (q.area === undefined || on.size === q.area) && (q.perim === undefined || 2 * (w + hgt) === q.perim);
      };
      return {
        check() {
          if (!on.size) return null;
          if (q.mode === 'rect') return isRect();
          if (q.mode === 'exact') return on.size === q.solution.length && q.solution.every(i => on.has(i));
          return on.size === q.target;
        },
        reveal: () => { on = new Set(q.solution); paint(); }
      };
    },
    plot(q, box, st, changed) {
      const f = V.coordFrame(q.min, q.max); let s = f.s, pts = [];
      if (q.poly && q.given.length > 1) s += `<polyline points="${q.given.map(p => f.px(p[0]) + ',' + f.py(p[1])).join(' ')}" fill="none" stroke="#457b9d" stroke-width="2.5"/>`;
      q.given.forEach(p => { s += `<circle cx="${f.px(p[0])}" cy="${f.py(p[1])}" r="6" fill="#457b9d"/>` + (p[2] ? `<text x="${f.px(p[0]) + 8}" y="${f.py(p[1]) - 8}" class="ct">${p[2]}</text>` : ''); });
      box.innerHTML = mk(`viewBox="0 0 ${f.size} ${f.size}" width="${f.size}" height="${f.size}">${s}<g class="mine"></g>`, 'plot');
      const sv = box.querySelector('svg'), g = sv.querySelector('.mine');
      const paint = () => { g.innerHTML = pts.map(p => `<circle cx="${f.px(p[0])}" cy="${f.py(p[1])}" r="8" fill="#e63946" stroke="#fff" stroke-width="2"/>`).join(''); };
      sv.addEventListener('pointerdown', e => {
        if (st.locked) return;
        const [x, y] = pt(sv, e), gx = Math.round((x - f.pad) / f.cell) + q.min, gy = q.max - Math.round((y - f.pad) / f.cell);
        if (gx < q.min || gx > q.max || gy < q.min || gy > q.max) return;
        const k = pts.findIndex(p => p[0] === gx && p[1] === gy);
        if (k >= 0) pts.splice(k, 1); else { pts.push([gx, gy]); if (pts.length > q.points.length) pts.shift(); }
        paint(); changed();
      });
      return {
        check: () => !pts.length ? null : pts.length === q.points.length && q.points.every(a => pts.some(p => p[0] === a[0] && p[1] === a[1])),
        reveal: () => { pts = q.points.map(p => [p[0], p[1]]); paint(); }
      };
    },
    bars(q, box, st, changed) {
      const f = V.chartFrame(q.labels, q.max, q.step, { title: q.title }), base = f.T + f.ph; let vals = q.labels.map(() => 0);
      box.innerHTML = mk(`viewBox="0 0 ${f.W} ${f.H}" width="${f.W}" height="${f.H}">${f.s}${q.labels.map((l, i) => `<rect class="ubar" x="${rd(f.L + f.bw * i + f.bw * 0.18, 1)}" width="${rd(f.bw * 0.64, 1)}" y="${base}" height="0" fill="${PAL[i % PAL.length]}" rx="3"/>`).join('')}`, 'bars');
      const sv = box.querySelector('svg'), rs = [...sv.querySelectorAll('.ubar')];
      const paint = () => rs.forEach((r, i) => { r.setAttribute('y', f.y(vals[i])); r.setAttribute('height', rd(base - f.y(vals[i]), 1)); });
      track(sv, st, e => {
        const [x, y] = pt(sv, e), i = Math.floor((x - f.L) / f.bw);
        if (i < 0 || i >= vals.length) return;
        const v = Math.max(0, Math.min(q.max, rd(Math.round((base - y) / f.ph * q.max / q.snap) * q.snap, 4)));
        if (v !== vals[i]) { vals[i] = v; paint(); changed(); }
      });
      return { check: () => vals.every(v => v === 0) ? null : vals.every((v, i) => v === q.values[i]), reveal: () => { vals = q.values.slice(); paint(); } };
    },
    angle(q, box, st, changed) {
      const cx = 170, cy = 170, Rr = 130, P = (t, r) => [rd(cx + r * Math.cos(t * Math.PI / 180), 1), rd(cy - r * Math.sin(t * Math.PI / 180), 1)];
      let a = Math.abs(q.deg - 30) <= q.tol + 15 ? 120 : 30, touched = false;
      let s = `<circle cx="${cx}" cy="${cy}" r="${Rr}" class="pro"/>`;
      for (let t = 0; t < 360; t += 5) { const k = t % 10 ? 6 : t % 30 ? 10 : 16, p1 = P(t, Rr), p2 = P(t, Rr - k); s += `<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" class="ptick"/>`; }
      for (let t = 0; t < 360; t += 30) { const p = P(t, Rr + 16); s += `<text x="${p[0]}" y="${p[1] + 4}" text-anchor="middle" class="ax">${t}°</text>`; }
      s += `<path class="arc"/><line x1="${cx}" y1="${cy}" x2="${cx + Rr - 18}" y2="${cy}" class="arm0"/><line class="arm" x1="${cx}" y1="${cy}"/><circle class="knob" r="11"/><circle cx="${cx}" cy="${cy}" r="5" fill="#333"/>`;
      box.innerHTML = mk(`viewBox="0 0 340 340" width="340" height="340">${s}`, 'angle');
      const sv = box.querySelector('svg'), arm = sv.querySelector('.arm'), knob = sv.querySelector('.knob'), arc = sv.querySelector('.arc');
      const paint = () => {
        const p = P(a, Rr - 18), b = P(a, 34);
        arm.setAttribute('x2', p[0]); arm.setAttribute('y2', p[1]); knob.setAttribute('cx', p[0]); knob.setAttribute('cy', p[1]);
        arc.setAttribute('d', `M${cx + 34} ${cy} A34 34 0 ${a > 180 ? 1 : 0} 0 ${b[0]} ${b[1]}`);
      };
      track(sv, st, e => { const [x, y] = pt(sv, e); a = Math.round((Math.atan2(cy - y, x - cx) * 180 / Math.PI + 360) % 360); if (a === 0) a = 360; touched = true; paint(); changed(); });
      paint();
      return { check: () => !touched ? null : Math.abs(a - q.deg) <= q.tol, reveal: () => { a = q.deg; touched = true; paint(); } };
    },
    numline(q, box, st, changed) {
      const n = Math.round((q.max - q.min) / q.step), Wd = 600, L = 34, w = Wd - 2 * L, X = i => rd(L + i / n * w, 1); let idx = null;
      let s = `<line x1="${L - 14}" x2="${Wd - L + 14}" y1="70" y2="70" class="nl"/>`;
      for (let i = 0; i <= n; i++) {
        const lab = i % q.labelEvery === 0, v = rd(q.min + i * q.step, 6);
        s += `<line x1="${X(i)}" x2="${X(i)}" y1="${lab ? 56 : 62}" y2="${lab ? 84 : 78}" class="nl${lab ? ' big' : ''}"/>` + (lab ? `<text x="${X(i)}" y="104" text-anchor="middle" class="ax big">${q.labelFn ? q.labelFn(v) : fmt(v)}</text>` : '');
      }
      box.innerHTML = mk(`viewBox="0 0 ${Wd} 116" width="${Wd}" height="116">${s}<svg class="mark" y="18" width="38" height="38" viewBox="0 0 64 64" visibility="hidden">${DRAGON_BODY}</svg>`, 'numline');
      const sv = box.querySelector('svg'), mark = sv.querySelector('.mark');
      const paint = () => { mark.setAttribute('visibility', idx === null ? 'hidden' : 'visible'); if (idx !== null) mark.setAttribute('x', X(idx) - 19); };
      track(sv, st, e => { const [x] = pt(sv, e), i = Math.max(0, Math.min(n, Math.round((x - L) / w * n))); if (i !== idx) { idx = i; paint(); changed(); } });
      return { check: () => idx === null ? null : Math.abs(q.min + idx * q.step - q.value) < 1e-9, reveal: () => { idx = Math.round((q.value - q.min) / q.step); paint(); } };
    }
  };

  function render(q, host, onChange) {
    host.innerHTML = `<div class="qprompt">${q.prompt}</div>${q.visual ? `<div class="qvisual">${q.visual}</div>` : ''}<div class="qhow">${q.how || HOW[q.kind]}</div><div class="qwidget t-${q.type}"></div>`;
    const box = host.querySelector('.qwidget'), st = { locked: false };
    const w = W[q.type](q, box, st, a => { if (onChange) onChange(a); });
    return {
      check: () => w.check(),
      reveal: () => w.reveal(),
      focus: () => { if (w.focus) w.focus(); },
      lock() { st.locked = true; box.classList.add('locked'); if (w.lock) w.lock(); }
    };
  }
  return { render, norm, same, types: Object.keys(W) };
})();
