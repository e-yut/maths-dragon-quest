'use strict';
/* Maths Dragon Quest – background music and read-aloud voice */
const Sound = (() => {
  /* ---------- background music (generated, no audio files) ---------- */
  const STEP = 60 / 96 / 2, LEVEL = 0.5, DUCKED = 0.12;
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  const BARS = [
    { bass: 48, chord: [60, 64, 67], tune: [72, 0, 76, 0, 79, 0, 76, 0] },
    { bass: 45, chord: [57, 60, 64], tune: [81, 0, 79, 0, 76, 0, 72, 0] },
    { bass: 41, chord: [53, 57, 60], tune: [77, 0, 76, 0, 72, 0, 69, 0] },
    { bass: 43, chord: [55, 59, 62], tune: [74, 0, 71, 0, 74, 79, 0, 0] },
    { bass: 48, chord: [60, 64, 67], tune: [76, 0, 79, 0, 84, 0, 79, 0] },
    { bass: 45, chord: [57, 60, 64], tune: [81, 0, 84, 0, 81, 0, 76, 0] },
    { bass: 41, chord: [53, 57, 60], tune: [77, 0, 81, 0, 79, 77, 76, 0] },
    { bass: 43, chord: [55, 59, 62], tune: [74, 0, 79, 0, 74, 0, 0, 0] }
  ];
  const ARP = [0, 1, 2, 1, 0, 1, 2, 1];
  let ctx = null, master = null, timer = null, nextT = 0, step = 0;
  let want = false, unlocked = false, playing = false, ducked = false;

  const note = (midi, t, d, type, v) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = hz(midi);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.05);
  };
  const schedule = () => {
    if (!ctx || ctx.state !== 'running') return;
    if (nextT < ctx.currentTime) nextT = ctx.currentTime + 0.05;
    while (nextT < ctx.currentTime + 0.4) {
      const bar = BARS[Math.floor(step / 8) % BARS.length], k = step % 8;
      if (bar.tune[k]) note(bar.tune[k], nextT, STEP * 1.9, 'triangle', 0.16);
      note(bar.chord[ARP[k]], nextT, STEP * 1.2, 'sine', 0.07);
      if (k % 4 === 0) note(bar.bass, nextT, STEP * 3.6, 'sine', 0.2);
      nextT += STEP; step = (step + 1) % (BARS.length * 8);
    }
  };
  const level = () => { if (master) master.gain.setTargetAtTime(playing ? (ducked ? DUCKED : LEVEL) : 0, ctx.currentTime, 0.15); };
  const start = () => {
    if (playing || !want || !unlocked || document.hidden) return;
    try {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain(); master.gain.value = 0;
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400;
        master.connect(lp); lp.connect(ctx.destination);
      }
      if (ctx.state !== 'running') ctx.resume();
      playing = true; nextT = ctx.currentTime + 0.1; level();
      timer = setInterval(schedule, 100); schedule();
    } catch (e) { playing = false; }
  };
  const stop = () => {
    if (!playing) return;
    playing = false; clearInterval(timer); timer = null; level();
  };
  const music = on => { want = !!on; if (want) start(); else stop(); };
  const unlock = () => { unlocked = true; start(); };
  ['pointerdown', 'keydown', 'touchend'].forEach(n => window.addEventListener(n, unlock, { capture: true, passive: true }));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { stop(); hush(); if (ctx) ctx.suspend(); } else start();
  });

  /* ---------- turning what is on screen into words ---------- */
  const FRAC = { 2: ['half', 'halves'], 3: 'third', 4: 'quarter', 5: 'fifth', 6: 'sixth', 7: 'seventh', 8: 'eighth', 9: 'ninth', 10: 'tenth', 12: 'twelfth', 20: 'twentieth', 100: 'hundredth', 1000: 'thousandth' };
  const UNIT = { mm: 'millimetre', cm: 'centimetre', km: 'kilometre', kg: 'kilogram', ml: 'millilitre', m: 'metre', g: 'gram', l: 'litre' };
  const HALVES = { '½': 'one half', '¼': 'one quarter', '¾': 'three quarters', '⅓': 'one third', '⅔': 'two thirds' };
  const fracWords = (n, d) => {
    n = n.trim(); d = d.trim();
    const f = FRAC[d];
    if (!/^\d+$/.test(n) || !f) return ` ${n} over ${d} `;
    const one = Array.isArray(f) ? f[0] : f, many = Array.isArray(f) ? f[1] : f + 's';
    return +n === 1 ? ` one ${one} ` : ` ${n} ${many} `;
  };
  const BLOCK = /^(P|DIV|BR|LI|UL|OL|TR|TABLE|H[1-6]|SECTION)$/;
  const walk = n => {
    if (n.nodeType === 3) return n.nodeValue;
    if (n.nodeType !== 1) return '';
    const tag = n.tagName.toUpperCase();
    if (tag === 'SVG' || tag === 'SCRIPT' || tag === 'STYLE' || tag === 'BUTTON' || n.hidden) return '';
    if (n.classList.contains('objs') || n.classList.contains('nosay')) return '';
    if (tag === 'INPUT') return ' blank ';
    if (n.classList.contains('fr') && n.children.length === 2) return fracWords(walk(n.children[0]), walk(n.children[1]));
    if (n.classList.contains('mixed')) {
      return ' ' + [...n.childNodes].map(c => (c.nodeType === 1 && c.classList.contains('fr') ? ' and ' : '') + walk(c)).join('') + ' ';
    }
    const sep = BLOCK.test(tag) ? '\n' : (tag === 'TD' || tag === 'TH') ? ' ' : '';
    return sep + [...n.childNodes].map(walk).join('') + sep;
  };
  const clean = s => {
    s = String(s || '')
      .replace(/❓/g, '?')
      .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{20E3}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\u{E0020}-\u{E007F}\u2605\u2606]/gu, ' ')
      .replace(/[\u2190-\u21FF\u2794-\u27BF]/g, ', ')
      .replace(/…|\.{3,}/g, ', ')
      .replace(/_{2,}|□/g, ' blank ')
      .replace(/\u00A0\s*\u00A0[\s\u00A0]*/g, ', ')
      .replace(/£\s+blank/g, ' blank pounds ')
      .replace(/blank\s+(mm|cm|km|kg|ml|m|g|l)\b/g, (m, u) => `blank ${UNIT[u]}s`)
      .replace(/blank\s+p\b/g, 'blank pence')
      .replace(/blank\s*:\s*blank/g, 'blank to blank')
      .replace(/[½¼¾⅓⅔]/g, m => ' ' + HALVES[m] + ' ')
      .replace(/([=+×÷−<>-])\s*\?/g, '$1 what ')
      .replace(/\?\s*([=+×÷−])/g, ' what $1')
      .replace(/²/g, ' squared').replace(/³/g, ' cubed')
      .replace(/°\s?C\b/g, ' degrees Celsius').replace(/°/g, ' degrees').replace(/(^|[^\d.,])1\s+degrees/g, (m, a) => a + '1 degree')
      .replace(/(\d[\d,.]*)\s?(mm|cm|km|kg|ml|m|g|l)\b(?!\.\w)/g, (m, num, u) => `${num} ${UNIT[u]}${+num === 1 ? '' : 's'}`)
      .replace(/(\d)p\b(?!\.m)/g, '$1 pence')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ')
      .replace(/([\d)])\s*[−–-]\s*(?=[\d(])/g, '$1 minus ')
      .replace(/\s[−–-]\s/g, ' minus ')
      .replace(/−\s*(\d)/g, ' negative $1')
      .replace(/(^|[\s(=])-(\d)/g, '$1negative $2')
      .replace(/−/g, ' minus ').replace(/\s*—\s*/g, ', ').replace(/𝍸/gu, ' ')
      .replace(/\+/g, ' plus ').replace(/=/g, ' equals ')
      .replace(/≤/g, ' is less than or equal to ').replace(/≥/g, ' is greater than or equal to ')
      .replace(/</g, ' is less than ').replace(/>/g, ' is greater than ')
      .replace(/≠/g, ' is not equal to ').replace(/≈/g, ' is about ')
      .replace(/%/g, ' percent ')
      .replace(/[ \t\u00A0]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim()
      .replace(/([.!?:,;])?\n/g, (m, p) => p ? p + ' ' : '. ')
      .replace(/\s+([.,!?;:])/g, '$1')
      .replace(/([.,;:]\s*){2,}/g, m => (m.includes('.') ? '. ' : ', '))
      .replace(/\s+/g, ' ').trim();
    return s.replace(/^[.,;:\s]+/, '');
  };
  const textOf = node => node ? clean(walk(node)) : '';
  const join = parts => parts.filter(p => p && p !== 'blank').map(p => /[.!?]$/.test(p) ? p : p + '.').join(' ');

  /* ---------- read aloud ---------- */
  const synth = window.speechSynthesis || null;
  let voice = null, token = 0, pending = null, gender = 'female', matched = false;
  const FEMALE = /\bfemale\b|\bwoman\b|sonia|libby|maisie|hazel|susan|serena|kate|martha|stephanie|zira|jenny|aria|michelle|emma|ava|samantha|karen|moira|tessa|fiona|catherine|natasha|clara|heather|linda|amy|olivia|mia|bella|abbi|hollie|molly|elli|sara\b/i;
  const MALE = /(^|[^a-z])male\b|\bman\b|ryan|thomas|george|daniel|oliver|arthur|david|mark\b|guy\b|james|william|noah|elliot|ethan|alfie|liam|connor|christopher|eric|brian|andrew|davis|roger|steffan|tony|jacob|jason|fred|ralph|aaron|gordon|rishi|alex\b|lee\b|tom\b/i;
  const sex = name => MALE.test(name) ? 'male' : FEMALE.test(name) ? 'female' : '';
  const score = v => {
    const lang = (v.lang || '').replace('_', '-').toLowerCase(), name = v.name || '';
    if (!lang.startsWith('en')) return -1;
    let s = lang === 'en-gb' ? 4 : 0;
    if (/natural/i.test(name)) s += 10;
    if (/neural|premium|enhanced|siri/i.test(name)) s += 6;
    if (/online/i.test(name)) s += 3;
    if (/google uk english/i.test(name)) s += 5; else if (/google/i.test(name)) s += 2;
    const g = sex(name);
    if (g === gender) s += 30; else if (g) s -= 30;
    return Math.max(0, s);
  };
  const chooseVoice = () => {
    if (!synth) return;
    let best = null, top = -1;
    synth.getVoices().forEach(v => { const s = score(v); if (s > top) { top = s; best = v; } });
    voice = best; matched = !!best && sex(best.name) === gender;
  };
  const setVoice = g => { gender = g === 'male' ? 'male' : 'female'; chooseVoice(); };
  if (synth) {
    chooseVoice();
    if (synth.addEventListener) synth.addEventListener('voiceschanged', chooseVoice);
  }
  const duck = on => { ducked = on; level(); };
  function hush() {
    token++; clearTimeout(pending);
    if (synth) { try { synth.cancel(); } catch (e) { /* ignore */ } }
    duck(false);
  }
  const speak = text => {
    hush();
    if (!synth || !text) return;
    const my = token;
    const bits = text.replace(/([.!?])\s+/g, '$1\u0001').split('\u0001').map(b => b.trim()).filter(b => /[a-z0-9]/i.test(b));
    if (!bits.length) return;
    pending = setTimeout(() => {
      if (my !== token) return;
      if (!voice) chooseVoice();
      bits.forEach((b, i) => {
        const u = new SpeechSynthesisUtterance(b);
        if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-GB';
        u.rate = 0.92; u.pitch = matched ? (gender === 'male' ? 0.95 : 1.05) : (gender === 'male' ? 0.55 : 1.3);
        if (i === 0) u.onstart = () => { if (my === token) duck(true); };
        if (i === bits.length - 1) u.onend = u.onerror = () => { if (my === token) duck(false); };
        try { synth.speak(u); } catch (e) { /* ignore */ }
      });
    }, 70);
  };

  return { music, speak, hush, textOf, clean, join, canSpeak: !!synth, setVoice, voiceGender: () => gender, voiceMatched: () => matched, voiceName: () => voice ? voice.name : '' };
})();
