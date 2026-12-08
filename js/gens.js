'use strict';
/* Reusable question factories (G). Each returns a function that makes one fresh question. */
const EMO = ['🍎', '⭐', '🐸', '🐞', '🍓', '🐟', '🌼', '🚗', '🍪', '🎈', '🦋', '🐑'];
const NAMES = ['Seren', 'Dylan', 'Carys', 'Rhys', 'Megan', 'Owen', 'Ffion', 'Gethin', 'Amira', 'Tomos', 'Priya', 'Jac'];
const DATASETS = [
  ['Favourite fruit', ['Apple', 'Banana', 'Grapes', 'Orange', 'Pear'], '🍎'],
  ['Pets in our class', ['Dog', 'Cat', 'Fish', 'Rabbit', 'Hamster'], '🐾'],
  ['How we travel to school', ['Walk', 'Car', 'Bus', 'Bike', 'Scooter'], '🚌'],
  ['Favourite sport', ['Rugby', 'Football', 'Netball', 'Swimming', 'Tennis'], '⚽'],
  ['Birds seen in the garden', ['Robin', 'Blackbird', 'Sparrow', 'Magpie', 'Wren'], '🐦'],
  ['Favourite colour', ['Red', 'Blue', 'Green', 'Yellow', 'Purple'], '🎨']
];
const val = f => typeof f === 'function' ? f() : f;
const distinct = (f, n) => { const s = new Set(); let g = 0; while (s.size < n && g++ < 500) s.add(f()); return [...s]; };
const dataset = (n, lo, hi, mult = 1) => {
  const d = pick(DATASETS), labels = sample(d[1], n);
  return { title: d[0], labels, icon: d[2], values: distinct(() => int(lo, hi) * mult, n) };
};

const G = {
  /* missing number in a sequence */
  seq: (start, step, o = {}) => () => {
    const d = val(step), a = val(start), n = o.len || 6, s = ar(a, d, n), k = int(o.first ? 0 : 2, n - 1);
    const shown = s.map((v, i) => i === k ? '<span class="chip q">?</span>' : chip(fmt(v))).join(' ');
    const hint = `The numbers go ${d > 0 ? 'up' : 'down'} by ${fmt(Math.abs(d))} each time.`;
    return Q.either('What is the missing number?', s[k], { visual: `<div class="seq">${shown}</div>`, hint, wrongs: [s[k] + d, s[k] - d], min: o.min });
  },
  seqSlots: (start, step, o = {}) => () => {
    const d = val(step), a = val(start), n = o.len || 6, s = ar(a, d, n), holes = sample(range(1, n - 1), 2).sort((x, y) => x - y);
    const tpl = s.map((v, i) => holes.includes(i) ? '[]' : chip(fmt(v))).join(' ');
    const ans = holes.map(i => fmt(s[i]));
    const extra = [s[n - 1] + d, s[holes[0]] + (Math.abs(d) > 1 ? 1 : d * 3)].map(fmt).filter(t => !ans.includes(t));
    return Q.slots(`Drag the numbers to finish the pattern. (${d > 0 ? 'Counting up' : 'Counting back'} in ${fmt(Math.abs(d))}s)`, `<div class="seq">${tpl}</div>`, [...new Set(ans.concat(extra))], ans, { hint: 'Find the jump between two numbers that are next to each other.' });
  },
  rule: (start, step) => () => {
    const d = val(step), a = val(start), s = ar(a, d, 5);
    const f = v => (v > 0 ? 'add ' : 'subtract ') + fmt(Math.abs(v));
    return Q.mc('What is the rule for this pattern?', f(d), [f(-d), f(d + 1), f(d * 2), f(d - 1)].filter(t => !/ 0$/.test(t)), { visual: `<div class="seq">${s.map(v => chip(fmt(v))).join(' ')}</div>`, hint: 'Take one number away from the next one.' });
  },
  /* compare two values with < > = */
  compare: (gen, show = fmt, num = x => x) => () => {
    let a = gen(), b = int(0, 5) ? gen() : a, g = 0;
    while (g++ < 20 && num(a) === num(b) && show(a) !== show(b)) b = gen();
    const A = num(a), B = num(b), ans = A < B ? '&lt;' : A > B ? '&gt;' : '=';
    return Q.slots('Drag the right sign into the box.', `<span class="cmp">${show(a)}</span> [] <span class="cmp">${show(b)}</span>`, ['&lt;', '&gt;', '='], [ans], { keep: true, hint: 'The open mouth of the crocodile always eats the bigger number! &lt; means "is less than", &gt; means "is greater than".' });
  },
  order: (gen, n = 4, show = fmt, num = x => x) => () => {
    const seen = new Set(), items = [];
    let g = 0;
    while (items.length < n && g++ < 400) { const v = gen(); if (!seen.has(num(v))) { seen.add(num(v)); items.push(v); } }
    const desc = !int(0, 3); items.sort((x, y) => (num(x) - num(y)) * (desc ? -1 : 1));
    return Q.order(`Put these in order, ${desc ? 'biggest first' : 'smallest first'}.`, items.map(show), desc ? { lo: 'Biggest', hi: 'Smallest' } : {});
  },
  biggest: (gen, show = fmt, num = x => x) => () => {
    const vals = distinct(() => { const v = gen(); return num(v) + '|' + show(v); }, 4).map(s => s.split('|')), bigQ = bool();
    const byNum = {}; vals.forEach(v => { byNum[v[0]] = v[1]; });
    const ks = Object.keys(byNum).map(Number).sort((x, y) => x - y), ans = byNum[bigQ ? ks[ks.length - 1] : ks[0]];
    return Q.mc(`Which is the ${bigQ ? 'greatest' : 'smallest'}?`, ans, ks.map(k => byNum[k]).filter(t => t !== ans));
  },
  /* place value */
  digitValue: (lo, hi) => () => {
    let n = int(lo, hi), ds = String(n).split(''), i = int(0, ds.length - 1), g = 0;
    while (g++ < 20 && ds[i] === '0') i = int(0, ds.length - 1);
    if (ds[i] === '0') { n += 1; ds = String(n).split(''); i = ds.length - 1; }
    const v = +ds[i] * 10 ** (ds.length - 1 - i), wr = range(0, ds.length).map(k => +ds[i] * 10 ** k).filter(x => x !== v);
    const shown = ds.map((d, k) => k === i ? `<u class="hl">${d}</u>` : d).join('');
    return Q.num(`What is the value of the underlined digit in ${big(shown)}`, v, { wrongs: wr, hint: 'Think about which column the digit is in: ones, tens, hundreds, thousands…' });
  },
  partition: (lo, hi) => () => {
    let n = int(lo, hi); if (n % 10 === 0) n += int(1, 9);
    const parts = String(n).split('').map((d, i, a) => +d * 10 ** (a.length - 1 - i)).filter(Boolean);
    if (bool()) return Q.fill('Split the number into its parts.', `${fmt(n)} = ` + parts.map(() => '__').join(' + '), parts, { hint: 'How many thousands, hundreds, tens and ones?' });
    return Q.ask('Which number is made from these parts?', n, { tpl: parts.map(fmt).join(' + ') + ' = __', hint: 'Add the parts together, biggest first.' });
  },
  base10: (lo, hi) => () => {
    const n = int(lo, hi);
    return Q.either('What number do these blocks show?', n, { visual: V.base10(n), hint: 'Big squares are hundreds, sticks are tens, little cubes are ones.', wrongs: [+String(n).split('').reverse().join('')] });
  },
  round: (lo, hi, tos, o = {}) => () => {
    const to = pick(tos), dp = o.dp || 0; let n = dp ? rd(int(lo * 10 ** dp, hi * 10 ** dp) / 10 ** dp, dp) : int(lo, hi);
    if (rd(n / to, 6) % 1 === 0) n = rd(n + to * 0.3, Math.max(dp, 2));
    const a = rd(Math.round(n / to + 1e-9) * to, 4), lower = rd(Math.floor(n / to) * to, 4), upper = rd(lower + to, 4);
    const name = to >= 1 ? 'the nearest ' + (to === 1 ? 'whole number' : fmt(to)) : (to === 0.1 ? '1 decimal place' : '2 decimal places');
    return Q.mc(`Round ${fmt(n)} to ${name}.`, fmt(a), [lower, upper, rd(lower - to, 4), rd(upper + to, 4)].filter(v => v !== a && v >= 0).map(fmt), { sort: true, hint: `${fmt(n)} is between ${fmt(lower)} and ${fmt(upper)}. Which is it closer to? (Halfway or more rounds up.)` });
  },
  /* times tables */
  times: (tables, o = {}) => () => {
    const a = pick(tables), b = int(o.min === undefined ? 1 : o.min, o.max || 12), p = a * b, t = int(0, 3);
    const [x, y] = bool() ? [a, b] : [b, a];
    if (t === 0) return Q.ask('Fill in the answer.', p, { tpl: `${x} × ${y} = __`, hint: `Count up in ${a}s, ${b} times.` });
    if (t === 1) return Q.num(`What is ${x} × ${y}?`, p, { wrongs: [p + a, p - a, a * (b + 2)].filter(v => v > 0), hint: `Count up in ${a}s, ${b} times.` });
    if (t === 2) return Q.ask('Find the missing number.', b, { tpl: `${a} × __ = ${p}`, hint: `How many ${a}s make ${p}?` });
    return Q.ask('Fill in the answer.', b, { tpl: `${p} ÷ ${a} = __`, hint: `Dividing undoes multiplying. ${a} × ? = ${p}` });
  },
  timesMatch: (tables, o = {}) => () => {
    const used = new Set(), pairs = [];
    let g = 0;
    while (pairs.length < 4 && g++ < 200) { const a = pick(tables), b = int(2, o.max || 12); if (!used.has(a * b)) { used.add(a * b); pairs.push([`${a} × ${b}`, a * b]); } }
    return Q.match('Match each sum to its answer.', pairs, { extra: [pairs[0][1] + 1].filter(v => !used.has(v)) });
  },
  /* time */
  clockRead: (step, o = {}) => () => {
    const h = int(1, 12), m = pick(range(0, 59, step)), f = o.words === false ? dig : timeWords;
    const wr = [f(h % 12 + 1, m), f(h, (m + 30) % 60), f(m / 5 || 12, (h % 12) * 5), f((h + 10) % 12 + 1, (m + step) % 60)];
    return Q.mc('What time does the clock show?', f(h, m), wr, { visual: V.clock(h, m, { roman: o.roman }), hint: 'The short hand shows the hour. The long hand shows the minutes.' });
  },
  clockDraw: (step, o = {}) => () => {
    const h = int(1, 12), m = pick(range(0, 59, step));
    const label = o.digital ? dig(h, m) : timeWords(h, m);
    return Q.clock(`Move the hands to show <b>${label}</b>.`, h, m, { step: step >= 15 ? 5 : step, roman: o.roman });
  },
  /* fractions */
  shadeFrac: (dens, o = {}) => () => {
    const d = pick(dens), n = o.unit ? 1 : int(1, d - 1), k = pick(o.mult || [1, 2]), cols = d <= 6 ? d : d / 2, rows = (d <= 6 ? 1 : 2) * k;
    return Q.shade(`Colour ${fr(n, d)} of the shape.`, rows, cols, { target: n * rows * cols / d, hint: `There are ${rows * cols} squares. Split them into ${d} equal groups, then colour ${n} of the groups.` });
  },
  fracOf: (dens, o = {}) => () => {
    const d = pick(dens), n = o.unit ? 1 : int(1, d - 1), q = int(2, o.max || 10), tot = d * q, e = pick(EMO);
    return Q.either(`What is ${fr(n, d)} of ${tot}?`, n * q, { visual: tot <= 24 && o.pics !== false ? V.groups(e, d, q) : undefined, hint: `Divide ${tot} by ${d}${n > 1 ? `, then multiply by ${n}` : ''}.`, wrongs: [q, tot - n * q, n * q + d].filter(v => v > 0) });
  },
  nameFrac: dens => () => {
    const d = pick(dens), n = int(1, d - 1), useBar = bool();
    return Q.mc('What fraction is coloured?', fr(n, d), [fr(d - n, d), fr(n, d + 1), fr(1, d), fr(n + 1, d + 1), fr(d, n)], { visual: useBar ? V.fracBar(n, d) : V.fracPie(n, d, { size: 130 }), hint: 'Bottom number: how many equal parts altogether. Top number: how many are coloured.' });
  },
  /* data handling */
  picto: (key, o = {}) => () => {
    const ds = dataset(4, 1, Math.round((o.max || 6) / (o.half ? key / 2 : key)), o.half ? key / 2 : key), i = int(0, 3), j = (i + int(1, 3)) % 4, t = int(0, 2);
    const vis = `<div class="ctitle">${ds.title}</div>` + V.picto(ds.labels, ds.values, key, ds.icon);
    const hint = `Check the key! Each ${ds.icon} stands for ${key}.`;
    if (t === 0) return Q.either(`How many chose <b>${ds.labels[i]}</b>?`, ds.values[i], { visual: vis, hint });
    if (t === 1) return Q.either(`How many more chose <b>${ds.labels[ds.values[i] > ds.values[j] ? i : j]}</b> than <b>${ds.labels[ds.values[i] > ds.values[j] ? j : i]}</b>?`, Math.abs(ds.values[i] - ds.values[j]), { visual: vis, hint });
    return Q.either('How many altogether?', sum(ds.values), { visual: vis, hint });
  },
  tally: () => () => {
    const ds = dataset(4, 3, 14), i = int(0, 3);
    const vis = V.table(['', 'Tally'], ds.labels.map((l, k) => [l, V.tally(ds.values[k])]));
    if (bool()) return Q.either(`How many for <b>${ds.labels[i]}</b>?`, ds.values[i], { visual: vis, hint: 'Each gate (four lines with a line across) is 5.' });
    const mx = Math.max(...ds.values), ans = ds.labels[ds.values.indexOf(mx)];
    return Q.mc('Which has the most?', ans, ds.labels.filter(l => l !== ans), { visual: vis, hint: 'Count in 5s for each gate, then add the extra lines.' });
  },
  chartRead: (kind, step, o = {}) => () => {
    const n = o.n || 4, top = o.top || 10, t = int(0, 3);
    const ds = kind === 'line'
      ? { title: ({ '°C': 'Temperature in Cardiff (°C)', ' cm': 'Height of a sunflower (cm)', ' km': 'Distance walked (km)' })[o.unit] || 'Visitors to the castle', labels: (o.labels || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']).slice(0, n), values: range(1, n).map(() => int(1, Math.round(top / step)) * step) }
      : dataset(n, 1, Math.round(top / step), step);
    const max = Math.ceil(Math.max(...ds.values) / step) * step, vis = V[kind](ds.labels, ds.values, max, step, { title: ds.title });
    const m = ds.labels.length, i = int(0, m - 1), j = (i + int(1, m - 1)) % m, hint = `Look across from the top of the ${kind === 'line' ? 'point' : 'bar'} to the scale. The scale goes up in ${step}s.`;
    if (t === 0) return Q.either(`What is the value for <b>${ds.labels[i]}</b>?`, ds.values[i], { visual: vis, hint, unit: o.unit, wrongs: [ds.values[i] + step, ds.values[i] - step].filter(v => v >= 0) });
    if (t === 1 && ds.values[i] !== ds.values[j]) return Q.either(`What is the difference between <b>${ds.labels[i]}</b> and <b>${ds.labels[j]}</b>?`, Math.abs(ds.values[i] - ds.values[j]), { visual: vis, hint, unit: o.unit });
    if (t === 2 && kind !== 'line') return Q.either('What is the total of all the values?', sum(ds.values), { visual: vis, hint });
    const mx = Math.max(...ds.values);
    if (ds.values.filter(v => v === mx).length > 1) return Q.either(`What is the value for <b>${ds.labels[i]}</b>?`, ds.values[i], { visual: vis, hint, unit: o.unit });
    return Q.mc('Which has the highest value?', ds.labels[ds.values.indexOf(mx)], ds.labels.filter((l, k) => ds.values[k] !== mx), { visual: vis, hint });
  },
  barDraw: (step, o = {}) => () => {
    const ds = dataset(o.n || 4, 1, Math.round((o.top || 8) / step), step), max = Math.ceil(Math.max(...ds.values) / step) * step + step;
    return Q.bars('Finish the bar chart using the table.', ds.labels, ds.values, max, step, { snap: step, title: ds.title, visual: V.table(['', 'Number'], ds.labels.map((l, k) => [l, ds.values[k]])) });
  },
  /* coordinates */
  plot: (min, max) => () => {
    const x = int(min, max), y = int(min, max);
    return Q.plot(`Plot the point <b>(${fmt(x)}, ${fmt(y)})</b>.`, min, max, [[x, y]]);
  },
  readCoord: (min, max) => () => {
    let x = int(min, max), y = int(min, max); if (x === y) x = x === max ? x - 1 : x + 1;
    const f = (a, b) => `(${fmt(a)}, ${fmt(b)})`;
    return Q.mc('What are the coordinates of point A?', f(x, y), [f(y, x), f(x, y + (y === max ? -1 : 1)), f(-x, y), f(x + (x === max ? -1 : 1), y), f(y, -x)], { visual: V.coord([[x, y, 'A']], min, max), hint: 'Along the corridor, then up the stairs: x first, then y.' });
  },
  translate: (min, max) => () => {
    const dx = pick([-3, -2, -1, 1, 2, 3]), dy = pick([-3, -2, -1, 0, 1, 2, 3]);
    const x = int(Math.max(min, min - dx), Math.min(max, max - dx)), y = int(Math.max(min, min - dy), Math.min(max, max - dy));
    const how = `${Math.abs(dx)} ${dx > 0 ? 'right' : 'left'}` + (dy ? ` and ${Math.abs(dy)} ${dy > 0 ? 'up' : 'down'}` : '');
    return Q.plot(`Point A is at (${fmt(x)}, ${fmt(y)}). Translate it <b>${how}</b>. Plot where it lands.`, min, max, [[x + dx, y + dy]], { given: [[x, y, 'A']], hint: 'Left and right change the first number (x). Up and down change the second number (y).' });
  },
  /* angles */
  angleBins: (bins) => () => {
    const kinds = { acute: () => int(2, 17) * 5, 'right angle': () => 90, obtuse: () => int(19, 35) * 5, reflex: () => int(38, 68) * 5 };
    const items = [], used = new Set();
    let g = 0;
    while (items.length < 5 && g++ < 100) { const b = int(0, bins.length - 1), d = kinds[bins[b]](); if (!used.has(d)) { used.add(d); items.push([V.angle(d, { rot: int(0, 7) * 45, size: 74 }), b]); } }
    return Q.bins('Sort the angles into the right boxes.', bins.map(b => b[0].toUpperCase() + b.slice(1)), items, { answerText: 'Acute is less than 90°, a right angle is exactly 90°, obtuse is between 90° and 180°, reflex is more than 180°.', hint: 'Compare each one with the square corner of a piece of paper (a right angle).' });
  },
  angleType: (list) => () => {
    const m = { acute: int(2, 17) * 5, 'right angle': 90, obtuse: int(19, 35) * 5, 'straight line': 180, reflex: int(38, 68) * 5 }, k = pick(list);
    return Q.mc('What type of angle is this?', k, list.filter(x => x !== k), { visual: V.angle(m[k], { rot: k === 'straight line' ? 0 : int(0, 7) * 45 }), hint: 'Acute is smaller than a right angle. Obtuse is bigger than a right angle but less than a straight line.' });
  },
  /* written methods */
  col: (lo, hi, op, o = {}) => () => {
    let a = int(lo, hi), b = int(o.lo2 || lo, o.hi2 || hi);
    if (op === '−' && b > a) [a, b] = [b, a];
    if (op === '−' && a === b) a += int(1, 9);
    const ans = op === '+' ? a + b : op === '−' ? a - b : a * b;
    const hint = op === '×' ? 'Multiply the ones first, then the tens, then add the parts.' : `Start with the ones column. ${op === '+' ? 'If a column makes 10 or more, carry into the next column.' : 'If the top digit is too small, exchange from the next column.'}`;
    return Q.ask('Work out the answer. You can use the scratch pad ✏️.', ans, { visual: V.col(fmt(a), fmt(b), op), hint });
  },
  /* unit conversion: list of [bigUnit, smallUnit, factor, maxBig] */
  convert: (list, o = {}) => () => {
    const [bu, su, f, mx] = pick(list), dp = o.dp || 0, toSmall = bool();
    const b = dp ? rd(int(1, (mx || 9) * 10 ** dp) / 10 ** dp, dp) : int(1, mx || 9), s = rd(b * f, 4);
    const hint = `1 ${bu} = ${fmt(f)} ${su}. ${toSmall ? 'Multiply' : 'Divide'} by ${fmt(f)}.`;
    return toSmall ? Q.ask('Convert the measurement.', s, { tpl: `${fmt(b)} ${bu} = __ ${su}`, hint }) : Q.ask('Convert the measurement.', b, { tpl: `${fmt(s)} ${su} = __ ${bu}`, hint });
  },
  /* word problem helper */
  story: (make) => () => { const s = make(pick(NAMES), pick(NAMES)); return Q.either(s[0], s[1], Object.assign({ hint: 'Read it twice. Which numbers do you need, and do you add, subtract, multiply or divide?' }, s[2] || {})); }
};
