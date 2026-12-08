'use strict';
/* Year 3 topics */
(() => {
  const Y = 3;
  topic(Y, 'Number', 'Counting in 4s, 8s, 50s and 100s', '🦘', 'Counting in <b>4s</b> is double counting in 2s. Counting in <b>8s</b> is double counting in 4s. Counting in <b>50s</b> and <b>100s</b> helps with big numbers.', big('8, 16, 24, 32, 40…'), [
    G.seq(() => int(0, 5) * 4, 4),
    G.seq(() => int(0, 4) * 8, 8),
    G.seq(() => int(0, 8) * 50, 50),
    G.seq(() => int(0, 400), 100),
    G.seq(() => int(6, 12) * 4, -4, { min: 0 }),
    G.seqSlots(() => int(0, 3) * 8, 8),
    G.rule(() => int(0, 5) * 4, () => pick([4, 8, 50, 100]))
  ]);

  topic(Y, 'Number', 'Place value to 1,000', '🧱', 'A 3-digit number has <b>hundreds, tens and ones</b>. In <b>472</b> the 4 is worth 400, the 7 is worth 70 and the 2 is worth 2.', V.base10(235) + big('235 = 200 + 30 + 5'), [
    G.base10(101, 499),
    G.partition(101, 999),
    G.digitValue(100, 999),
    G.compare(() => int(100, 999)),
    G.order(() => int(100, 999), 4),
    () => { const n = int(100, 999); return Q.fill('Type the number in digits.', `${words(n)} = __`, [n]); },
    () => { const n = int(100, 989), d = pick([10, 100].filter(x => n + x < 1000 && n - x > 0)), more = bool(); return Q.either(`What is <b>${d} ${more ? 'more' : 'less'}</b> than ${n}?`, more ? n + d : n - d, { hint: `Only the ${d === 10 ? 'tens' : 'hundreds'} digit changes (unless you cross a boundary!).` }); },
    () => numline(0, 1000, 50, int(1, 19) * 50, 2)
  ]);

  topic(Y, 'Calculating', 'Mental addition and subtraction', '🧠', 'Add or subtract <b>ones, tens or hundreds</b> by changing just that digit. <b>Estimate</b> first by rounding, so you know if your answer makes sense.', big('346 + 200 = 546') + big('346 + 30 = 376'), [
    () => { const a = int(101, 890), b = int(1, 9); return Q.either(`${a} + ${b} = ?`, a + b); },
    () => { const a = int(101, 890), b = int(1, 9) * 10; return Q.either(`${a} + ${b} = ?`, a + b, { hint: 'Count on in tens.' }); },
    () => { const a = int(101, 700), b = int(1, 2) * 100; return Q.either(`${a} + ${b} = ?`, a + b, { hint: 'Only the hundreds change.' }); },
    () => { const a = int(301, 999), b = pick([int(1, 9), int(1, 9) * 10, int(1, 2) * 100]); return Q.either(`${a} − ${b} = ?`, a - b); },
    () => { const a = int(11, 89) * 10 + int(1, 9), b = int(11, 89) * 10 + int(1, 9), e = Math.round(a / 100) * 100 + Math.round(b / 100) * 100; return Q.mc(`Which is the best <b>estimate</b> for ${a} + ${b}?`, e, [e + 200, e - 200, e + 500].filter(x => x > 0), { sort: true, hint: 'Round each number to the nearest hundred, then add.' }); },
    () => { const a = int(120, 480), b = int(110, 400); return Q.ask(`Check with the inverse: if ${a} + ${b} = ${a + b}, what is ${a + b} − ${b}?`, a); }
  ]);

  topic(Y, 'Calculating', 'Column addition and subtraction', '🧮', 'Line up the <b>ones, tens and hundreds</b> in columns. Start with the ones. If a column makes 10 or more, <b>carry</b>. If you can\'t subtract, <b>exchange</b> from the next column.', V.col(247, 135, '+') + '<p>7 + 5 = 12, so write 2 and carry 1 ten.</p>', [
    G.col(100, 599, '+', { lo2: 100, hi2: 399 }),
    G.col(100, 599, '+', { lo2: 11, hi2: 99 }),
    G.col(300, 999, '−', { lo2: 100, hi2: 299 }),
    G.col(200, 999, '−', { lo2: 11, hi2: 99 }),
    G.story((n, m) => { const a = int(120, 480), b = int(105, 390); return bool() ? [`${n} scores ${a} points and ${m} scores ${b}. How many points altogether?`, a + b] : [`A book has ${a + b} pages. ${n} has read ${b}. How many pages are left?`, a]; })
  ]);

  topic(Y, 'Calculating', '3, 4 and 8 times tables', '✖️', 'The <b>4</b> times table is double the 2s. The <b>8</b> times table is double the 4s. Multiplying and dividing are <b>inverses</b>: 6 × 4 = 24, so 24 ÷ 4 = 6.', V.array('⭐', 3, 4) + big('3 × 4 = 12'), [
    G.times([3, 4, 8]),
    G.times([3, 4, 8]),
    G.times([2, 3, 4, 5, 8, 10]),
    G.timesMatch([3, 4, 8]),
    () => { const t = pick([3, 4, 8]), q = int(2, 12); return Q.either(`${t * q} ÷ ${t} = ?`, q, { hint: `Think: what × ${t} = ${t * q}?` }); },
    () => { const t = pick([3, 4, 8]), q = int(2, 12); return Q.ask('Find the missing number.', q, { tpl: `__ × ${t} = ${t * q}` }); },
    G.story((n) => { const t = pick([3, 4, 8]), k = int(3, 9); return bool() ? [`A spider has 8 legs. How many legs do ${k} spiders have?`, 8 * k] : [`${n} shares ${t * k} cards equally between ${t} friends. How many cards each?`, k]; })
  ]);

  topic(Y, 'Calculating', 'Multiplying bigger numbers', '🚀', 'To multiply a 2-digit number, <b>split it</b> into tens and ones. Multiply each part, then add the answers together.', big('23 × 4') + '<p>20 × 4 = 80 and 3 × 4 = 12, so 80 + 12 = <b>92</b>.</p>', [
    () => { const a = int(11, 29), b = pick([2, 3, 4, 5]); return Q.fill(`Split ${a} to work out ${a} × ${b}.`, `${Math.floor(a / 10) * 10} × ${b} = __ &nbsp; ${a % 10} × ${b} = __ &nbsp; total = __`, [Math.floor(a / 10) * 10 * b, (a % 10) * b, a * b]); },
    G.col(12, 49, '×', { lo2: 2, hi2: 5 }),
    () => { const a = int(2, 9), b = pick([2, 3, 4, 5, 8]); return Q.either(`${a * 10} × ${b} = ?`, a * 10 * b, { hint: `Work out ${a} × ${b}, then make it 10 times bigger.` }); },
    () => { const b = pick([2, 3, 4, 5]), q = int(11, 24); return Q.either(`${q * b} ÷ ${b} = ?`, q, { hint: `Split ${q * b} into ${10 * b} and ${q * b - 10 * b}.` }); },
    G.story((n) => { const a = int(12, 35), b = pick([3, 4, 5, 8]); return [`There are ${a} pencils in a box. How many pencils are in ${b} boxes?`, a * b]; })
  ]);

  topic(Y, 'Fractions', 'Tenths', '🔟', 'When a whole is split into <b>10 equal parts</b>, each part is one <b>tenth</b>: ' + fr(1, 10) + '. Dividing a number by 10 finds one tenth of it.', V.fracBar(3, 10) + `<p>${fr(3, 10)} is shaded.</p>`, [
    () => { const n = int(1, 9); return Q.mc('What fraction is shaded?', fr(n, 10), [fr(10 - n === n ? n + 1 : 10 - n, 10), fr(n, 100), fr(1, n === 1 ? 2 : n)], { visual: V.fracBar(n, 10) }); },
    () => { const n = int(1, 9); return Q.shade(`Shade ${fr(n, 10)} of the bar.`, 1, 10, { target: n }); },
    () => { const s = int(0, 5); return Q.fill('Count on in tenths.', `${fr(s + 1, 10)}, ${fr(s + 2, 10)}, ${fr(s + 3, 10)}, __ tenths, __ tenths`, [s + 4, s + 5]); },
    () => { const n = int(1, 9) * 10; return Q.either(`What is ${fr(1, 10)} of ${n}?`, n / 10, { hint: 'Divide by 10.' }); },
    () => { const n = int(1, 9); return numline(0, 10, 1, n, 5, `The line goes from 0 to 1 in tenths. Move the dragon to ${fr(n, 10)}.`, { labelFn: v => v === 0 ? '0' : v === 10 ? '1' : v === 5 ? '½' : '' }); }
  ]);

  topic(Y, 'Fractions', 'Fractions of amounts', '🍰', 'To find a <b>unit fraction</b> (like ' + fr(1, 5) + '), divide by the bottom number. For other fractions, divide by the bottom then multiply by the top.', V.groups('🍬', 4, 3) + `<p>${fr(1, 4)} of 12 = 3, so ${fr(3, 4)} of 12 = 9.</p>`, [
    G.fracOf([2, 3, 4, 5, 8], { unit: true, max: 40, pics: true }),
    G.fracOf([2, 3, 4, 5, 8, 10], { unit: true, max: 80 }),
    G.fracOf([3, 4, 5, 8], { max: 48 }),
    G.fracOf([3, 4, 5, 10], { max: 60 }),
    G.shadeFrac([3, 4, 5, 6, 8], { mult: [1, 2] }),
    G.story((n) => { const d = pick([3, 4, 5]), q = int(2, 8); return [`${n} has ${d * q} sweets and eats ${fr(1, d)} of them. How many does ${n} eat?`, q]; })
  ]);

  topic(Y, 'Fractions', 'Equivalent fractions', '🟰', '<b>Equivalent fractions</b> look different but are worth the same. ' + fr(1, 2) + ' = ' + fr(2, 4) + ' = ' + fr(4, 8) + '. Multiply the top and bottom by the same number.', V.fracBar(1, 2) + V.fracBar(2, 4) + V.fracBar(4, 8), [
    () => { const d = pick([2, 3, 4, 5]), n = int(1, d - 1), k = pick([2, 3]); return Q.mc(`Which fraction is equal to ${fr(n, d)}?`, fr(n * k, d * k), [fr(n + k, d + k), fr(n * k, d), fr(n, d * k)], { visual: V.fracBar(n, d) + V.fracBar(n * k, d * k) }); },
    () => { const d = pick([2, 3, 4, 5]), n = int(1, d - 1), k = pick([2, 3, 4]); return Q.fill('Find the missing top number.', `${fr(n, d)} = <span class="mixed">__ <small>out of ${d * k}</small></span>`, [n * k], { hint: `The bottom was multiplied by ${k}. Do the same to the top.` }); },
    () => { const d = pick([2, 3, 4]), n = int(1, d - 1), k = pick([2, 3]); return Q.shade(`Shade the grid to show a fraction equal to ${fr(n, d)}.`, k, d, { target: n * k, hint: `There are ${k * d} squares. ${fr(n, d)} of ${k * d} is…` }); },
    () => { const eq = [[1, 2, 2, 4], [1, 3, 2, 6], [3, 4, 6, 8], [1, 4, 2, 8], [2, 3, 4, 6], [1, 5, 2, 10]], p = sample(eq, 3); return Q.match('Match the equivalent fractions.', p.map(e => [fr(e[0], e[1]), fr(e[2], e[3])])); },
    () => { const d = pick([2, 3, 4, 5]), n = int(1, d - 1), k = pick([2, 3]), ok = bool(); return Q.tf(`${fr(n, d)} = ${fr(n * k + (ok ? 0 : 1), d * k)}`, ok); }
  ]);

  topic(Y, 'Fractions', 'Comparing, adding and subtracting fractions', '➕', 'When the <b>bottom numbers are the same</b>, just add or subtract the top numbers. The bottom number stays the same! With unit fractions, a <b>bigger bottom</b> means <b>smaller pieces</b>.', big(`${fr(2, 7)} + ${fr(3, 7)} = ${fr(5, 7)}`), [
    () => { const d = int(5, 10), a = int(1, d - 2), b = int(1, d - a - 1); return Q.fill('Add the fractions.', `${fr(a, d)} + ${fr(b, d)} = <span class="mixed">__ <small>out of ${d}</small></span>`, [a + b], { visual: V.fracBar(a, d) }); },
    () => { const d = int(5, 10), a = int(3, d - 1), b = int(1, a - 1); return Q.mc(`${fr(a, d)} − ${fr(b, d)} = ?`, fr(a - b, d), [fr(a + b, d), fr(a - b, 1), fr(a - b + 1, d)].filter(x => x !== fr(a - b, d))); },
    G.compare(() => int(1, 9), n => fr(n, 10), x => x),
    G.compare(() => pick([2, 3, 4, 5, 6, 8, 10]), d => fr(1, d), d => 1 / d),
    G.order(() => pick([2, 3, 4, 5, 6, 8, 10]), 4, d => fr(1, d), d => 1 / d),
    () => { const d = pick([5, 6, 7, 8, 9]), ns = sample(range(1, d - 1), 4).sort((a, b) => a - b); return Q.order('Put the fractions in order.', ns.map(n => fr(n, d))); }
  ]);

  topic(Y, 'Patterns', 'Sequences and inverses', '🔁', 'Find the <b>rule</b> by seeing how much each number changes. To find a missing number in a sum, use the <b>inverse</b> (opposite) operation.', big('__ + 25 = 60') + '<p>Use the inverse: 60 − 25 = <b>35</b></p>', [
    G.seq(() => int(1, 50), () => pick([3, 4, 6, 8, 20, 50])),
    G.seq(() => int(100, 300), () => -pick([3, 4, 5, 10, 20]), { min: 0 }),
    G.rule(() => int(1, 60), () => pick([3, 4, 6, 8, 25, 50])),
    () => { const a = int(15, 80), b = int(12, 60); return Q.ask('Find the missing number.', a, { tpl: `__ + ${b} = ${a + b}`, hint: `Use the inverse: ${a + b} − ${b}` }); },
    () => { const a = int(15, 80), b = int(12, 60); return Q.ask('Find the missing number.', a + b, { tpl: `__ − ${b} = ${a}`, hint: `Use the inverse: ${a} + ${b}` }); },
    () => { const a = pick([3, 4, 5, 8]), b = int(3, 12); return Q.ask('Find the missing number.', b, { tpl: `${a} × __ = ${a * b}`, hint: `Use the inverse: ${a * b} ÷ ${a}` }); },
    () => { const a = pick([3, 4, 5, 8]), b = int(3, 12); return Q.ask('Find the missing number.', a * b, { tpl: `__ ÷ ${a} = ${b}`, hint: `Use the inverse: ${b} × ${a}` }); }
  ]);

  topic(Y, 'Measures', 'Length, mass and capacity', '⚖️', '<b>10 mm = 1 cm</b>, <b>100 cm = 1 m</b>, <b>1,000 g = 1 kg</b>, <b>1,000 ml = 1 l</b>. Always look at the scale to see what each mark is worth.', V.jug(750, 1000, 250, 50, 'ml') + '<p>750 ml</p>', [
    () => { const v = int(1, 19) * 50; return Q.either('How much water is in the jug?', v, { unit: ' ml', visual: V.jug(v, 1000, 200, 50, 'ml'), hint: 'Each small mark is 50 ml.' }); },
    G.convert([['m', 'cm', 100, 9], ['cm', 'mm', 10, 30]]),
    () => { const m = int(1, 5), c = int(1, 9) * 10; return Q.ask(`How many centimetres is ${m} m ${c} cm?`, m * 100 + c, { unit: ' cm' }); },
    G.compare(() => int(1, 9) * 100 + int(0, 9) * 10, g => bool() && g % 1000 === 0 ? g / 1000 + ' kg' : g + ' g'),
    G.story((n) => { const a = int(120, 450), b = int(110, 400), u = pick(['g', 'ml', 'cm']); return [`${n} mixes ${a} ${u} and ${b} ${u}. What is the total?`, a + b, { unit: ' ' + u }]; }),
    () => { const n = int(3, 14); return Q.ask('How long is the ribbon in <b>millimetres</b>?', n * 10, { unit: ' mm', visual: V.ruler(n, 15), hint: '1 cm = 10 mm' }); },
    () => Q.match('Match the equal amounts.', sample([['1 kg', '1,000 g'], ['1 litre', '1,000 ml'], ['1 m', '100 cm'], ['1 cm', '10 mm'], ['half a litre', '500 ml'], ['half a metre', '50 cm']], 4))
  ]);

  topic(Y, 'Measures', 'Perimeter', '🔲', 'The <b>perimeter</b> is the distance all the way round the outside of a shape. Add up the lengths of <b>all</b> the sides.', V.rect(5, 3, { unit: 'cm' }) + '<p>5 + 3 + 5 + 3 = <b>16 cm</b></p>', [
    () => { const w = int(3, 12), h = int(2, 9); return Q.either('Find the perimeter of the rectangle.', 2 * (w + h), { unit: ' cm', visual: V.rect(w, h, { unit: 'cm' }), hint: 'There are 4 sides. Opposite sides are equal.' }); },
    () => { const s = int(2, 12); return Q.either(`A square has sides of ${s} cm. What is its perimeter?`, 4 * s, { unit: ' cm', visual: V.rect(s, s, { unit: 'cm' }) }); },
    () => { const s = int(3, 9), n = pick(['triangle', 'pentagon', 'hexagon']); return Q.either(`Every side of this ${n} is ${s} cm. What is the perimeter?`, SIDES[n] * s, { unit: ' cm', visual: V.shape(n) }); },
    () => { const w = int(2, 4), h = int(1, 3); return Q.shade(`Draw a rectangle with a perimeter of <b>${2 * (w + h)}</b> squares' edges by shading squares.`, 5, 6, { mode: 'rect', perim: 2 * (w + h), solution: range(0, h - 1).flatMap(r => range(0, w - 1).map(c => r * 6 + c)), hint: 'Count the edges round the outside of your rectangle.' }); },
    () => { const s = int(3, 11); return Q.ask(`A square has a perimeter of ${4 * s} cm. How long is each side?`, s, { unit: ' cm', hint: 'All 4 sides are the same.' }); }
  ]);

  topic(Y, 'Measures', 'Money and change', '💷', 'Write money with a <b>£</b> and a decimal point: <b>£2.35</b> is 2 pounds and 35 pence. To find change, <b>count up</b> from the price.', V.coins([200, 20, 10, 5]) + '<p>£2.35</p>', [
    () => { const p = int(105, 495); return Q.ask(`How many pence is ${money(p)}?`, p, { unit: 'p' }); },
    () => { const price = int(11, 95) * 5 + pick([0, 1, 2, 3, 4]), paid = price < 100 ? 100 : 500; return Q.mc(`You buy a toy for ${money(price)} and pay with ${money(paid)}. How much change?`, money(paid - price), [money(paid - price + 10), money(Math.abs(paid - price - 10) || 5), money(paid - price + 100)], { hint: 'Count up to the next 10p, then to the next pound.' }); },
    () => { const a = int(11, 29) * 10, b = int(11, 25) * 10; return Q.mc(`A sandwich costs ${money(a)} and a drink costs ${money(b)}. What is the total?`, money(a + b), [money(a + b + 100), money(a + b - 10), money(a + b + 10)]); },
    () => { const price = pick([135, 170, 245, 260, 315, 380]), all = [200, 100, 100, 50, 20, 20, 10, 5, 5]; return Q.bins(`Drag money into the purse to pay exactly <b>${money(price)}</b>.`, ['👛 Purse'], all.map(c => [V.coin(c), -1, c]), { check: g => sum(g[0]) === price, answerText: `Any coins that add up to ${money(price)}.` }); },
    G.order(() => int(11, 99) * 5, 4, money)
  ]);

  topic(Y, 'Measures', 'Time', '⏰', 'Clocks can use <b>Roman numerals</b> (I, II, III…). The <b>24-hour clock</b> keeps counting after midday: 3 pm is <b>15:00</b>. 60 seconds = 1 minute; 365 days = 1 year (366 in a leap year).', V.clock(2, 40, { cls: 'small', roman: true }) + '<p>20 minutes to 3 → 2:40</p>', [
    G.clockRead(1),
    G.clockRead(5, { roman: true }),
    G.clockDraw(1),
    G.clockDraw(5, { digital: true }),
    () => { const h = int(1, 11), m = pick([0, 15, 30, 45]); return Q.mc(`What is <b>${dig(h, m)} pm</b> on a 24-hour clock?`, d24(h + 12, m), [d24(h, m), d24(h + 10, m), d24((h + 13) % 24, m)]); },
    () => { const q = pick([['seconds in a minute', 60], ['days in a year (not a leap year)', 365], ['days in a leap year', 366], ['minutes in 2 hours', 120], ['seconds in 2 minutes', 120], ['months in a year', 12]]); return Q.either(`How many ${q[0]}?`, q[1]); },
    () => { const M = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], i = pick([0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]); return Q.mc(`How many days are in <b>${MONTHS[i]}</b>?`, M[i], [30, 31, 28], { fixed: [28, 30, 31], hint: '30 days has September, April, June and November…' }); },
    () => { const h = int(1, 10), m = int(1, 5) * 5, d = int(2, 6) * 5; return Q.ask(`A film starts at ${dig(h, m)} and ends at ${dig(h, m + d)}. How many minutes long is it?`, d, { unit: ' minutes' }); }
  ]);

  topic(Y, 'Shape & space', 'Angles and lines', '📐', 'An <b>angle</b> measures a turn. A <b>right angle</b> is a quarter turn (a square corner). <b>Parallel</b> lines never meet. <b>Perpendicular</b> lines cross at a right angle.', V.angle(90, { label: 'right angle' }) + V.lines('parallel'), [
    () => { const d = pick([30, 45, 60, 90, 90, 120, 150]); return Q.mc('Is this angle a right angle?', d === 90 ? 'right angle' : d < 90 ? 'less than a right angle' : 'greater than a right angle', ['right angle', 'less than a right angle', 'greater than a right angle'], { visual: V.angle(d, { rot: pick([0, 20, 90]) }), fixed: ['less than a right angle', 'right angle', 'greater than a right angle'] }); },
    () => { const k = pick(['parallel', 'perpendicular', 'neither']); return Q.mc('What kind of lines are these?', k, ['parallel', 'perpendicular', 'neither'], { visual: V.lines(k), fixed: ['parallel', 'perpendicular', 'neither'] }); },
    () => { const k = pick(['horizontal', 'vertical']); return Q.mc('Which word describes this line?', k, ['horizontal', 'vertical'], { visual: V.lines(k), fixed: ['horizontal', 'vertical'], hint: 'Horizontal lines are flat like the horizon.' }); },
    () => { const q = int(1, 4); return Q.either(`How many right angles make ${['a quarter turn', 'a half turn', 'three-quarters of a turn', 'a full turn'][q - 1]}?`, q); },
    () => { const ds = [[35, 0], [60, 0], [90, 1], [120, 2], [155, 2]]; return Q.bins('Sort the angles.', ['Less than a right angle', 'Right angle', 'Greater than a right angle'], sample(ds, 4).map(([d, b]) => [V.angle(d, { size: 70 }), b])); },
    () => { const all = ['cube', 'cylinder', 'cone', 'pyramid', 'prism', 'sphere'], s = pick(all); return Q.mc('Name the 3D shape.', shapeName(s), sample(all.filter(x => x !== s), 3).map(shapeName), { visual: V.shape(s, { size: 130 }) }); }
  ]);

  topic(Y, 'Data', 'Charts, tables and sorting', '📊', 'A <b>bar chart</b> shows amounts with bars — read across to the scale. A <b>Venn diagram</b> and a <b>Carroll diagram</b> sort things by their properties.', V.bar(['Mon', 'Tue', 'Wed'], [4, 10, 6], 10, 2, { title: 'Books read' }), [
    G.chartRead('bar', 2, { n: 4, top: 20 }),
    G.chartRead('bar', 5, { n: 5, top: 50 }),
    G.barDraw(2, { n: 4, top: 20 }),
    G.picto(2, { max: 20, half: true }),
    G.picto(5, { max: 40 }),
    G.tally(),
    () => { const ns = distinct(() => int(1, 40), 6); return Q.bins('Sort the numbers (Carroll diagram).', ['Odd', 'Even'], ns.map(n => [n, n % 2 ? 0 : 1])); },
    () => { const pool = shuffle([4, 8, 12, 16, 5, 15, 25, 35, 10, 20, 30, 40, 3, 7, 9]), ns = sample(pool, 6), bin = n => n % 10 === 0 ? 1 : n % 2 === 0 ? 0 : n % 5 === 0 ? 2 : 3; return Q.bins('Sort the numbers into the Venn diagram.', ['Even only', 'Even AND multiple of 5', 'Multiple of 5 only', 'Neither'], ns.map(n => [n, bin(n)]), { hint: 'Numbers that are even AND in the 5 times table end in 0.' }); }
  ]);
})();
