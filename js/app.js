'use strict';
/* Maths Dragon Quest – screens, sessions, scoring */
const App = (() => {
  const LANDS = [null,
    { name: 'Seedling Meadow', icon: '🌱', c: '#3fae5a' },
    { name: 'Honeycomb Hills', icon: '🐝', c: '#e39a12' },
    { name: 'Crystal Caves', icon: '💎', c: '#2b9fc4' },
    { name: 'Pirate Bay', icon: '🏴‍☠️', c: '#3466c9' },
    { name: 'Sky Castle', icon: '🏰', c: '#8a55d0' },
    { name: 'Dragon Peak', icon: '🌋', c: '#d2413a' }];
  const KIND = { pick: '👆 Choose', type: '⌨️ Fill in', drag: '✋ Drag', draw: '✏️ Draw' };
  const PRAISE = ['Da iawn! Well done!', 'Roar-some!', 'Brilliant!', 'Spot on!', 'Fantastic!', 'You\'re on fire!', 'Dragon power!', 'Super work!'];
  const OOPS = ['Not quite – have another go!', 'Nearly! Try once more.', 'Hmm, try again!'];
  const app = document.getElementById('app');
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const slug = s => s.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
  const byYear = y => T.filter(t => t.year === y);
  const strip = h => String(h == null ? '' : h).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

  /* ---------- saved progress ---------- */
  let S = { stars: {}, medals: {}, mute: false, music: true, read: true, coins: 0, keys: 0, avatar: null, unlocked: {}, owned: {}, worn: {}, voice: 'female', pos: null, order: {}, seenHelp: false };
  try { S = Object.assign(S, JSON.parse(localStorage.getItem('mdq') || '{}')); } catch (e) { /* ignore */ }
  ['stars', 'medals', 'unlocked', 'owned', 'worn', 'order'].forEach(k => { if (!S[k] || typeof S[k] !== 'object') S[k] = {}; });
  S.coins = Math.max(0, Math.floor(+S.coins || 0)); S.keys = Math.max(0, Math.floor(+S.keys || 0));
  if (S.voice !== 'male') S.voice = 'female';
  const save = () => { try { localStorage.setItem('mdq', JSON.stringify(S)); } catch (e) { /* ignore */ } };
  const starsOf = id => S.stars[id] || 0;
  const yearStars = y => sum(byYear(y).map(t => starsOf(t.id)));
  const totalStars = () => sum(range(1, 6).map(yearStars));
  const starStr = n => '★'.repeat(n) + '☆'.repeat(3 - n);
  const medalOf = p => p >= 90 ? '🥇' : p >= 70 ? '🥈' : p >= 50 ? '🥉' : '';
  const starsFor = p => p >= 90 ? 3 : p >= 70 ? 2 : p >= 40 ? 1 : 0;

  /* ---------- sound ---------- */
  let ac = null;
  const tone = (f, t, d, type = 'sine', v = 0.12) => {
    if (S.mute) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t;
      o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(0.001, s + d);
      o.connect(g); g.connect(ac.destination); o.start(s); o.stop(s + d);
    } catch (e) { /* no audio */ }
  };
  const sfx = {
    good: () => { tone(660, 0, 0.12); tone(880, 0.1, 0.18); },
    bad: () => { tone(220, 0, 0.2, 'triangle'); tone(180, 0.12, 0.25, 'triangle'); },
    tap: () => tone(520, 0, 0.05, 'sine', 0.06),
    win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.25))
  };

  const confetti = (n = 40) => {
    const box = el('div', 'confetti');
    for (let i = 0; i < n; i++) {
      const s = el('span', '', pick(['⭐', '🎉', '✨', DRAGON_SVG, '🌟', '🎈']));
      s.style.left = int(0, 96) + '%'; s.style.animationDelay = int(0, 600) + 'ms'; s.style.fontSize = int(18, 34) + 'px';
      box.appendChild(s);
    }
    document.body.appendChild(box); setTimeout(() => box.remove(), 3200);
  };

  /* ---------- building sessions ---------- */
  const safe = (t, g) => { for (let i = 0; i < 12; i++) { try { const q = g(); if (q && q.type) { q.topic = t; return q; } } catch (e) { console.error(t.id, e); } } return null; };
  const keyOf = q => strip(q.prompt) + '|' + (q.visual || '').length + '|' + strip(q.answerText);
  const topicSession = (t, n) => {
    const out = [], seen = new Set(); let order = [];
    for (let guard = 0; out.length < n && guard < n * 8; guard++) {
      if (!order.length) order = shuffle(t.gens);
      const q = safe(t, order.pop()); if (!q) continue;
      const k = keyOf(q); if (seen.has(k) && guard < n * 5) continue;
      seen.add(k); out.push(q);
    }
    return out;
  };
  const yearSession = (y, n) => {
    const ts = byYear(y), out = []; let bag = [];
    for (let guard = 0; out.length < n && guard < n * 8; guard++) {
      if (!bag.length) bag = shuffle(ts);
      const t = bag.pop(), q = safe(t, pick(t.gens)); if (q) out.push(q);
    }
    Object.keys(KIND).forEach(k => {
      if (out.some(q => q.kind === k)) return;
      for (let i = 0; i < 80; i++) {
        const t = pick(ts), q = safe(t, pick(t.gens));
        if (q && q.kind === k) {
          const cnt = {}; out.forEach(o => { cnt[o.kind] = (cnt[o.kind] || 0) + 1; });
          const worst = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
          out[out.findIndex(o => o.kind === worst)] = q; break;
        }
      }
    });
    return shuffle(out);
  };

  /* ---------- screens ---------- */
  /* reader = reads the current screen's question or introduction aloud (never the header) */
  let reader = null;
  const show = (node, cls) => { World.hide(); numpad.hide(); Sound.hush(); reader = null; app.className = cls || ''; app.innerHTML = ''; app.appendChild(node); window.scrollTo(0, 0); };
  const say = text => { if (S.read && text) Sound.speak(Sound.clean(text)); };
  const setReader = fn => { reader = fn; if (S.read) fn(); };
  const againBtn = () => {
    const b = el('button', 'btn ghost sm sayagain', '🔈 Read to me'); b.type = 'button'; b.hidden = !Sound.canSpeak;
    b.onclick = () => { if (reader) reader(); };
    return b;
  };
  const toggle = (icon, label, key, onVal, change) => {
    const b = el('button', 'btn ghost icon tog', icon);
    const paint = () => { const on = S[key] === onVal; b.classList.toggle('off', !on); b.title = `${label}: ${on ? 'on' : 'off'}`; b.setAttribute('aria-label', b.title); b.setAttribute('aria-pressed', on); };
    b.onclick = () => { S[key] = !S[key]; save(); paint(); sfx.tap(); if (change) change(S[key] === onVal); };
    paint(); return b;
  };
  const tools = () => {
    const t = el('span', 'tools');
    t.appendChild(toggle('🎵', 'Background music', 'music', true, on => Sound.music(on)));
    if (Sound.canSpeak) t.appendChild(toggle('🗣️', 'Read questions aloud', 'read', true, on => { if (on && reader) reader(); else Sound.hush(); }));
    if (Sound.canSpeak) {
      const v = el('button', 'btn ghost icon voice');
      const paint = () => { const m = S.voice === 'male'; v.textContent = m ? '👨' : '👩'; v.title = `Reading voice: ${m ? 'male' : 'female'} (tap to change)`; v.setAttribute('aria-label', v.title); };
      v.onclick = () => { S.voice = S.voice === 'male' ? 'female' : 'male'; save(); Sound.setVoice(S.voice); paint(); sfx.tap(); Sound.speak('Hello! I will read to you in this voice.'); };
      paint(); t.appendChild(v);
    }
    t.appendChild(toggle('🔔', 'Sound effects', 'mute', false));
    return t;
  };
  Sound.setVoice(S.voice);
  Sound.music(S.music);
  const goWorld = () => { if (location.hash === '#/') route(); else location.hash = '#/'; };
  const topbar = (title, back, sub, label) => {
    const b = el('header', 'bar');
    if (back) { const a = el('button', 'btn ghost back', label || '⬅ Back'); a.dataset.cancel = '1'; a.onclick = () => { sfx.tap(); location.hash = back; }; b.appendChild(a); }
    b.appendChild(el('h1', '', title));
    if (sub) b.appendChild(el('span', 'barsub', sub));
    b.appendChild(tools()); return b;
  };

  /* home is the school you walk around */
  const home = () => { live = null; numpad.hide(); Sound.hush(); reader = null; app.className = ''; app.innerHTML = ''; World.show(); };
  const STAND = '🧍 Stand up';

  /* the teacher's desk in each classroom: mixed practice and the big test for the year */
  const year = y => {
    const L = LANDS[y]; if (!L) return home();
    const w = el('div', 'screen year'); w.style.setProperty('--c', L.c);
    w.appendChild(topbar(`${L.icon} Year ${y} · Teacher's desk`, '#/', `⭐ ${yearStars(y)}`, STAND));
    const card = el('div', 'card learn');
    card.appendChild(el('div', 'hero small', `<div class="dewi">${DRAGON_SVG}</div><div class="bubble"><b>Welcome to Year ${y}, ${L.name}!</b><br>Sit at any desk in this room to learn a topic. Or try a mix of everything here. Practice wins keys. Tests win dragon coins.</div>`));
    const acts = el('div', 'acts');
    const mix = el('button', 'btn bigbtn mix', '🎲 Mystery Mix<small>10 mixed practice questions · win 🗝️</small>'); mix.dataset.primary = '1';
    mix.onclick = () => play({ mode: 'practice', title: `Year ${y} Mystery Mix`, back: '#/y/' + y, qs: yearSession(y, 10), again: () => yearSession(y, 10) });
    const test = el('button', 'btn bigbtn test', `🏆 Dragon Test ${S.medals['y' + y] || ''}<small>12 questions from across the year · win 🪙</small>`);
    test.onclick = () => play({ mode: 'test', title: `Year ${y} Dragon Test`, back: '#/y/' + y, medalKey: 'y' + y, qs: yearSession(y, 12), again: () => yearSession(y, 12) });
    acts.append(mix, test); card.appendChild(acts); w.appendChild(card);
    card.querySelector('.bubble').appendChild(againBtn());
    show(w);
    setReader(() => Sound.speak(Sound.textOf(card.querySelector('.bubble'))));
  };

  const topicScreen = id => {
    const t = T.find(x => x.id === id); if (!t) return home();
    const w = el('div', 'screen topic'); w.style.setProperty('--c', LANDS[t.year].c);
    w.appendChild(topbar(`${t.icon} ${t.name}`, '#/', starStr(starsOf(t.id)), STAND));
    const card = el('div', 'card learn');
    card.appendChild(el('div', 'tag s-' + slug(t.strand), `Year ${t.year} · ${t.strand}`));
    card.appendChild(el('div', 'hero small', `<div class="dewi">${DRAGON_SVG}</div><div class="bubble">${t.intro}</div>`));
    if (t.eg) card.appendChild(el('div', 'eg', `<div class="eglab">Example</div>${t.eg}`));
    const acts = el('div', 'acts');
    const p = el('button', 'btn bigbtn mix', '🎮 Practise<small>8 questions, hints and two tries · win 🗝️</small>'); p.dataset.primary = '1';
    p.onclick = () => play({ mode: 'practice', title: t.name, back: '#/t/' + t.id, starKey: t.id, qs: topicSession(t, 8), again: () => topicSession(t, 8) });
    const q = el('button', 'btn bigbtn test', `🏆 Test ${S.medals[t.id] || ''}<small>8 questions, one try each · win 🪙</small>`);
    q.onclick = () => play({ mode: 'test', title: t.name + ' test', back: '#/t/' + t.id, starKey: t.id, medalKey: t.id, qs: topicSession(t, 8), again: () => topicSession(t, 8) });
    acts.append(p, q); card.appendChild(acts); w.appendChild(card);
    card.querySelector('.bubble').appendChild(againBtn());
    show(w);
    setReader(() => {
      const eg = card.querySelector('.eg'); let egText = '';
      if (eg) { const c = eg.cloneNode(true); c.querySelector('.eglab').remove(); egText = Sound.textOf(c); }
      Sound.speak(Sound.join([Sound.textOf(card.querySelector('.bubble')), egText && 'For example: ' + egText]));
    });
  };

  /* ---------- scratch pad ---------- */
  const pad = (() => {
    let box = null, ctx = null;
    const build = () => {
      box = el('div', 'pad', '<div class="padbar"><b>✏️ Scratch pad</b><span><button class="btn ghost sm" data-a="clear">Clear</button> <button class="btn ghost sm" data-a="close">✖</button></span></div><canvas width="640" height="420"></canvas>');
      document.body.appendChild(box);
      const cv = box.querySelector('canvas'); ctx = cv.getContext('2d'); ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.strokeStyle = '#27324a';
      let on = false;
      const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
      cv.addEventListener('pointerdown', e => { on = true; cv.setPointerCapture(e.pointerId); ctx.beginPath(); ctx.moveTo(...pos(e)); e.preventDefault(); });
      cv.addEventListener('pointermove', e => { if (!on) return; ctx.lineTo(...pos(e)); ctx.stroke(); });
      ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, () => { on = false; }));
      box.querySelector('[data-a=clear]').onclick = clear;
      box.querySelector('[data-a=close]').onclick = () => box.classList.remove('open');
    };
    const clear = () => { if (ctx) ctx.clearRect(0, 0, 640, 420); };
    return { toggle: () => { if (!box) build(); box.classList.toggle('open'); }, clear, hide: () => { if (box) box.classList.remove('open'); } };
  })();

  /* ---------- number pad: pops up whenever an answer needs a number ---------- */
  const numpad = (() => {
    let box = null, target = null;
    const KEYS = ['1', '2', '3', '⌫', '4', '5', '6', '−', '7', '8', '9', '.', '0', '✔'];
    const press = k => {
      const inp = target; if (!inp || inp.disabled) return;
      if (k === '✔') { inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); return; }
      let v = inp.value, a = inp.selectionStart, b = inp.selectionEnd;
      if (a == null || b == null) { a = b = v.length; }
      if (k === '⌫') { if (a === b) a = Math.max(0, a - 1); v = v.slice(0, a) + v.slice(b); }
      else { const ch = k === '−' ? '-' : k; if (v.length - (b - a) >= 12) return; v = v.slice(0, a) + ch + v.slice(b); a += 1; }
      inp.value = v; try { inp.setSelectionRange(a, a); } catch (e) { /* ignore */ }
      inp.dispatchEvent(new Event('input', { bubbles: true })); sfx.tap();
    };
    const build = () => {
      box = el('div', 'numpad'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Number pad');
      KEYS.forEach(k => {
        const b = el('button', 'nk' + (k === '✔' ? ' ok' : k === '0' ? ' zero' : /\d/.test(k) ? '' : ' fn'), k); b.type = 'button'; b.tabIndex = -1;
        b.setAttribute('aria-label', k === '⌫' ? 'Rub out' : k === '✔' ? 'Done' : k === '−' ? 'Minus' : k === '.' ? 'Decimal point' : k);
        b.addEventListener('pointerdown', e => { e.preventDefault(); press(k); });
        b.addEventListener('click', e => { if (e.detail === 0) press(k); });
        box.appendChild(b);
      });
      box.addEventListener('pointerdown', e => e.preventDefault());
      document.body.appendChild(box);
    };
    const open = inp => {
      if (!box) build();
      target = inp; box.classList.add('open'); document.body.classList.add('padopen');
      setTimeout(() => { if (target !== inp) return; const r = inp.getBoundingClientRect(), top = box.getBoundingClientRect().top; if (r.bottom > top - 8) window.scrollBy(0, r.bottom - top + 24); }, 60);
    };
    const hide = () => { target = null; if (box) box.classList.remove('open'); document.body.classList.remove('padopen'); };
    const wants = n => n && n.matches && n.matches('input.blank[data-num]') && !n.disabled;
    document.addEventListener('focusin', e => { if (wants(e.target)) open(e.target); else if (!(box && box.contains(e.target))) hide(); });
    document.addEventListener('focusout', () => setTimeout(() => { if (!wants(document.activeElement)) hide(); }, 0));
    document.addEventListener('click', e => { if (wants(e.target)) open(e.target); });
    return { hide, show: inp => { if (wants(inp)) open(inp); }, get open() { return !!(box && box.classList.contains('open')); } };
  })();

  /* ---------- play ---------- */
  let live = null;
  const play = cfg => {
    sfx.tap();
    const qs = cfg.qs; if (!qs.length) return;
    const st = { i: 0, score: 0, streak: 0, best: 0, tries: 0, done: false, canNext: false, log: [], w: null };
    live = st;
    const w = el('div', 'screen play ' + cfg.mode);
    const bar = el('header', 'bar');
    const quit = el('button', 'btn ghost back', STAND); quit.dataset.cancel = '1'; quit.title = 'Stand up and leave';
    quit.onclick = () => { live = null; pad.hide(); goWorld(); };
    const info = el('span', 'barsub');
    const padb = el('button', 'btn ghost icon', '✏️'); padb.title = 'Scratch pad'; padb.onclick = () => pad.toggle();
    bar.append(quit, el('h1', '', (cfg.mode === 'test' ? '🏆 ' : '🎮 ') + cfg.title), info, padb, tools());
    const track = el('div', 'track', '<div class="trail"><i></i></div><span class="runner">' + DRAGON_SVG + '</span><span class="goal">🏰</span>');
    const card = el('div', 'card qcard');
    const meta = el('div', 'qmeta'), host = el('div', 'qhost'), fb = el('div', 'fb'), btns = el('div', 'qbtns');
    const hintB = el('button', 'btn ghost', '💡 Hint'), checkB = el('button', 'btn go', 'Check ✔'), nextB = el('button', 'btn go next', 'Next ➜');
    btns.append(hintB, checkB, nextB); card.append(meta, host, fb, btns);
    w.append(bar, track, card); show(w, 'playing');

    const hud = () => {
      info.innerHTML = `⭐ ${st.score % 1 ? st.score.toFixed(1) : st.score} &nbsp; ${st.streak > 1 ? '🔥 ' + st.streak : ''}`;
      const p = st.i / qs.length * 100;
      track.querySelector('i').style.width = p + '%'; track.querySelector('.runner').style.left = `calc(${p}% * 0.9)`;
    };
    const say = (cls, html) => { fb.className = 'fb ' + cls; fb.innerHTML = html; };
    const load = () => {
      const q = qs[st.i]; st.tries = 0; st.done = false; st.canNext = false;
      meta.innerHTML = `<span class="qno">Question ${st.i + 1} of ${qs.length}</span><span class="tag s-${slug(q.topic.strand)}">${q.topic.icon} ${q.topic.name}</span><span class="kind">${KIND[q.kind] || ''}</span>`;
      meta.appendChild(againBtn());
      host.innerHTML = ''; say('', '');
      st.w = Engine.render(q, host, ev => { if (ev === 'enter') check(); });
      setReader(() => Sound.speak(Sound.join(['.qprompt', '.qvisual .bigsum', '.qwidget .fillrow', '.qhow'].map(s => Sound.textOf(host.querySelector(s))))));
      hintB.hidden = cfg.mode === 'test' || !q.hint; checkB.hidden = false; nextB.hidden = true;
      card.classList.remove('good', 'bad'); hud();
      const first = host.querySelector('input.blank');
      if (first && first.hasAttribute('data-num')) { try { first.focus({ preventScroll: true }); } catch (e) { /* ignore */ } numpad.show(first); }
      else if (window.matchMedia && matchMedia('(pointer:fine)').matches) { try { st.w.focus(); } catch (e) { /* ignore */ } }
    };
    const finish = (ok, pts) => {
      const q = qs[st.i]; st.done = true; st.score += pts;
      st.streak = ok && pts === 1 ? st.streak + 1 : 0; st.best = Math.max(st.best, st.streak);
      st.log.push({ q, ok, pts });
      try { st.w.lock(); } catch (e) { /* ignore */ }
      numpad.hide(); Sound.hush();
      checkB.hidden = true; hintB.hidden = true; nextB.hidden = false;
      nextB.textContent = st.i === qs.length - 1 ? 'Finish 🏁' : 'Next ➜';
      card.classList.add(ok ? 'good' : 'bad'); st.i++; hud(); st.i--;
      setTimeout(() => { if (live === st) { st.canNext = true; nextB.focus(); } }, 350);
    };
    const check = () => {
      if (st.done) return;
      const q = qs[st.i]; let r;
      try { r = st.w.check(); } catch (e) { console.error(e); r = false; }
      if (r == null) { say('warn', '🤔 Have a go first!'); card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake'); return; }
      if (r) {
        sfx.good(); const first = st.tries === 0;
        say('good', `✅ ${pick(PRAISE)}${st.streak >= 2 && first ? ` 🔥 ${st.streak + 1} in a row!` : ''}`);
        if (first && (st.streak + 1) % 5 === 0) confetti(18);
        return finish(true, first ? 1 : 0.5);
      }
      sfx.bad(); st.tries++;
      if (cfg.mode === 'practice' && st.tries < 2) {
        say('bad', `❌ ${pick(OOPS)}${q.hint ? `<div class="hint">💡 ${q.hint}</div>` : ''}`); hintB.hidden = true; return;
      }
      try { st.w.reveal(); } catch (e) { console.error(e); }
      say('bad', `❌ The answer is <b class="ans">${q.answerText}</b>`);
      finish(false, 0);
    };
    const next = () => {
      if (!st.done) return;
      st.i++; if (st.i >= qs.length) return results(cfg, st);
      load(); window.scrollTo(0, 0);
    };
    hintB.onclick = () => { const q = qs[st.i]; say('hintbox', `<div class="hint">💡 ${q.hint}</div>`); hintB.hidden = true; };
    checkB.onclick = check; nextB.onclick = next;
    st.key = e => { if (e.key === 'Enter' && st.done && st.canNext) { e.preventDefault(); next(); } };
    st.act = () => { if (st.done) { if (st.canNext) next(); } else check(); };
    load();
  };
  /* keys away from the school map: [,] is action, [.] and Escape are cancel (stand up) */
  document.addEventListener('keydown', e => {
    if (World.active) return;
    if (live && live.key) live.key(e);
    if (e.defaultPrevented || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '');
    if (e.key === 'Escape' || (e.key === '.' && !typing)) {
      const c = app.querySelector('[data-cancel]'); if (!c) return;
      e.preventDefault(); c.click();
    } else if (e.key === ',' && !typing) {
      e.preventDefault();
      if (live && live.act) return live.act();
      const p = app.querySelector('[data-primary]:not([disabled])'); if (p) p.click();
    }
  });

  const results = (cfg, st) => {
    live = null; pad.hide();
    const n = cfg.qs.length, pct = Math.round(st.score / n * 100), stars = starsFor(pct), medal = cfg.mode === 'test' ? medalOf(pct) : '';
    if (cfg.starKey && stars > starsOf(cfg.starKey)) S.stars[cfg.starKey] = stars;
    if (cfg.medalKey && medal) { const rank = m => ['', '🥉', '🥈', '🥇'].indexOf(m || ''); if (rank(medal) > rank(S.medals[cfg.medalKey])) S.medals[cfg.medalKey] = medal; }
    /* tests pay one dragon coin for each right answer; a finished practice pays a key (two if every answer was right first time) */
    const right = st.log.filter(l => l.ok).length;
    const coins = cfg.mode === 'test' ? right : 0, keys = cfg.mode === 'practice' ? (st.score === n ? 2 : 1) : 0;
    S.coins += coins; S.keys += keys;
    save();
    if (pct >= 70) { sfx.win(); confetti(); }
    const w = el('div', 'screen results');
    w.appendChild(topbar(cfg.title, '#/', `🪙 ${S.coins} &nbsp; 🗝️ ${S.keys}`, STAND));
    const won = cfg.mode === 'test'
      ? `<p class="won">You won <b>🪙 ${coins} dragon coin${coins === 1 ? '' : 's'}</b>${coins ? ' to spend in the Dragon Shop!' : '. Every right answer in a test wins a coin.'}</p>`
      : `<p class="won">You won <b>🗝️ ${keys} key${keys === 1 ? '' : 's'}</b> to unlock things in the Dragon Shop!${keys === 2 ? ' A bonus key for getting everything right!' : ''}</p>`;
    const msg = pct >= 90 ? 'Legendary! Dewi is breathing happy fire!' : pct >= 70 ? 'Great work, dragon rider!' : pct >= 40 ? 'Good try! A little more practice and you\'ll fly.' : 'Keep going – every dragon starts as an egg!';
    const card = el('div', 'card res', `<div class="resdragon">${pct >= 70 ? DRAGON_SVG + '🔥' : DRAGON_SVG}</div><div class="resstars">${starStr(stars)}</div>${medal ? `<div class="medal">${medal}</div>` : ''}<h2>${st.score % 1 ? st.score.toFixed(1) : st.score} out of ${n} <small>(${pct}%)</small></h2>    <p>${msg}</p>${won}<p class="resinfo">Best streak: 🔥 ${st.best}</p>`);
    const acts = el('div', 'acts');
        const again = el('button', 'btn bigbtn mix', '🔁 Play again<small>with brand new questions</small>'); again.dataset.primary = '1';
    again.onclick = () => play(Object.assign({}, cfg, { qs: cfg.again() }));
        const lesson = el('button', 'btn bigbtn test', cfg.starKey ? '📖 Back to the lesson<small>read it again, practise or test</small>' : '🧑‍🏫 Back to the teacher\'s desk<small>try the mix or the test</small>');
        lesson.onclick = () => { sfx.tap(); if (location.hash === cfg.back) route(); else location.hash = cfg.back; };
        const stand = el('button', 'btn bigbtn stand', STAND + '<small>walk around the school</small>');
        stand.onclick = () => { sfx.tap(); goWorld(); };
        acts.append(again, lesson, stand); card.appendChild(acts); w.appendChild(card);
    const wrong = st.log.filter(l => !l.ok || l.pts < 1);
    if (wrong.length) {
      const rv = el('div', 'card review', '<h3>🔎 Let\'s look again</h3>');
      wrong.forEach(l => rv.appendChild(el('div', 'rvitem', `<div class="rvq">${l.ok ? '🟡' : '❌'} ${l.q.prompt}</div>${l.q.visual ? `<div class="rvv">${l.q.visual}</div>` : ''}<div class="rva">Answer: <b>${l.q.answerText}</b></div>`)));
      w.appendChild(rv);
    }
    show(w);
  };

  /* ---------- routing ---------- */
  const route = () => {
    live = null; pad.hide();
    if (!S.avatar || !Avatar.LOOKS.some(l => l.id === S.avatar)) return Shop.choose(false);
    const h = location.hash.replace(/^#\/?/, '').split('/');
    if (h[0] === 'y') return year(+h[1]);
    if (h[0] === 't') return topicScreen(h.slice(1).join('/'));
    if (h[0] === 'shop') return Shop.screen('shop');
    if (h[0] === 'me') return Shop.screen('me');
    home();
  };
  const api = { S, save, sfx, el, tools, LANDS, topics: byYear, starsOf, yearStars, totalStars, say, hush: () => Sound.hush(), topbar, show, route: () => route() };
  World.init(api); Shop.init(api);
  try {
    const ico = document.querySelector('link[rel=icon]');
    if (ico) ico.href = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${DRAGON_BODY}</svg>`);
  } catch (e) { /* ignore */ }
  window.addEventListener('hashchange', route);
  route();
  return { route, topicSession, yearSession, state: S };
})();
