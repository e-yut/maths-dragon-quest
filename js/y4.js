'use strict';
/* Year 4 topics */
(() => {
  const Y = 4;
  topic(Y, 'Number', 'Counting in 6s, 7s, 9s, 25s and 1,000s', '🦘', 'Spot the <b>step</b> and keep adding it. Counting in <b>25s</b> goes 25, 50, 75, 100 — just like quarters of 100.', big('7, 14, 21, 28, 35…'), [
    G.seq(() => int(0, 5) * 6, 6),
    G.seq(() => int(0, 5) * 7, 7),
    G.seq(() => int(0, 5) * 9, 9),
    G.seq(() => int(0, 12) * 25, 25),
    G.seq(() => int(100, 4000), 1000),
    G.seq(() => int(8, 12) * pick([6, 7, 9]), () => -pick([6, 7, 9]), { min: 0 }),
    G.rule(() => int(0, 6) * 3, () => pick([6, 7, 9, 25, 1000])),
    () => { const n = int(1000, 8999), more = bool(); return Q.either(`What is <b>1,000 ${more ? 'more' : 'less'}</b> than ${fmt(n)}?`, more ? n + 1000 : n - 1000); }
  ]);

  topic(Y, 'Number', 'Negative numbers', '🥶', 'Numbers <b>below zero</b> are negative. Count back through zero: 2, 1, 0, −1, −2… On a thermometer, −5°C is colder than −2°C.', big('3, 2, 1, 0, −1, −2, −3'), [
    G.seq(() => int(2, 5), -1, { min: -20 }),
    G.seq(() => int(4, 9), -2, { min: -30 }),
    () => numline(-10, 10, 1, int(-9, -1), 5),
    () => { const a = int(1, 6), b = int(a + 1, a + 8); return Q.either(`The temperature is ${a}°C. It falls by ${b} degrees. What is the new temperature?`, a - b, { unit: '°C', min: -30, hint: 'Count back through zero.' }); },
    G.compare(() => int(-10, 10)),
    G.order(() => int(-10, 10), 4),
    () => { const a = int(-9, -2), b = int(2, 8); return Q.either(`Start at ${fmt(a)} and count on ${b}. Where do you land?`, a + b, { min: -30 }); }
  ]);

  topic(Y, 'Number', 'Place value to 10,000', '🏛️', 'A 4-digit number has <b>thousands, hundreds, tens and ones</b>. 5,274 = 5,000 + 200 + 70 + 4.', big('5,274 = 5,000 + 200 + 70 + 4'), [
    G.partition(1001, 9999),
    G.digitValue(1000, 9999),
    G.compare(() => int(1000, 9999)),
    G.order(() => int(1000, 9999), 4),
    G.base10(1001, 3999),
    () => { const n = int(1001, 9999); return Q.fill('Type the number in digits.', `${words(n)} = __`, [n]); },
    () => numline(0, 10000, 500, int(1, 19) * 500, 4)
  ]);

  topic(Y, 'Number', 'Rounding', '🎯', 'To round, look at the digit to the <b>right</b>. If it is <b>5 or more, round up</b>. If it is 4 or less, round down.', big('3,470 → 3,500 (nearest 100)'), [
    G.round(11, 999, [10]),
    G.round(101, 9999, [100]),
    G.round(1001, 9999, [1000]),
    G.round(101, 9999, [10, 100, 1000]),
    () => { const t = int(2, 9) * 10, ns = [t - 6, t - 3, t + 2, t + 4, t + 7, t - 8]; return Q.bins(`Which numbers round to <b>${t}</b> to the nearest 10?`, [`Rounds to ${t}`, 'Does not'], ns.map(n => [n, Math.round(n / 10) * 10 === t ? 0 : 1])); },
    () => { const a = int(11, 48) * 100 + int(11, 89), b = int(11, 48) * 100 + int(11, 89), e = Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000; return Q.mc(`Estimate ${fmt(a)} + ${fmt(b)} by rounding to the nearest thousand.`, fmt(e), [fmt(e + 1000), fmt(e + 2000), fmt(Math.max(1000, e - 1000))]); }
  ]);

  topic(Y, 'Number', 'Roman numerals to 100', '🏺', 'The Romans used letters: <b>I = 1, V = 5, X = 10, L = 50, C = 100</b>. A smaller letter <b>before</b> a bigger one means subtract: IV = 4, IX = 9, XL = 40.', big('XXVII = 10 + 10 + 5 + 1 + 1 = 27'), [
    () => { const n = int(1, 39); return Q.either(`What number is <b>${roman(n)}</b>?`, n); },
    () => { const n = int(40, 100); return Q.either(`What number is <b>${roman(n)}</b>?`, n); },
    () => { const n = int(4, 100); return Q.mc(`Which is <b>${n}</b> in Roman numerals?`, roman(n), [roman(n + 1), roman(n - 1), roman(n + 10), roman(Math.max(1, n - 10))]); },
    () => Q.match('Match the Roman numerals.', sample([1, 5, 10, 50, 100, 4, 9, 40, 90], 4).map(n => [roman(n), n])),
    () => { const ns = distinct(() => int(1, 100), 4).sort((a, b) => a - b); return Q.order('Put the Roman numerals in order.', ns.map(roman)); },
    () => { const n = int(11, 99); return Q.fill('Write the number in Roman numerals.', `${n} = __`, [roman(n)], { hint: 'Tens first (X, L, C), then ones (I, V).' }); }
  ]);

  topic(Y, 'Calculating', 'Column addition and subtraction', '🧮', 'Line up the digits in columns. <b>Estimate</b> first and use the <b>inverse</b> to check. Carry when a column makes 10 or more; exchange when you cannot subtract.', V.col(3468, 2375, '+'), [
    G.col(1000, 5999, '+', { lo2: 1000, hi2: 3999 }),
    G.col(1000, 5999, '+', { lo2: 100, hi2: 999 }),
    G.col(4000, 9999, '−', { lo2: 1000, hi2: 3999 }),
    G.col(2000, 9999, '−', { lo2: 100, hi2: 999 }),
    G.story((n, m) => { const a = int(1200, 4800), b = int(1050, 3900); return bool() ? [`${n} walks ${fmt(a)} steps in the morning and ${fmt(b)} in the afternoon. How many steps altogether?`, a + b] : [`A stadium holds ${fmt(a + b)} people. ${fmt(b)} seats are taken. How many seats are empty?`, a]; }),
    G.story((n) => { const a = int(1500, 4000), b = int(200, 900), c = int(200, 900); return [`${n} has £${fmt(a)}. They spend £${b} on a bike and £${c} on a tablet. How much is left?`, a - b - c, { pre: '£' }]; })
  ]);

  topic(Y, 'Calculating', 'Times tables to 12 × 12', '✖️', 'Know all your tables up to <b>12 × 12</b>. Anything × 0 = 0. Anything × 1 stays the same. You can multiply in any order: 7 × 8 = 8 × 7.', V.array('🟦', 3, 7) + big('3 × 7 = 21'), [
    G.times([6, 7, 9]),
    G.times([11, 12]),
    G.times(range(2, 12)),
    G.times(range(2, 12)),
    G.timesMatch([6, 7, 8, 9, 12]),
    () => { const t = int(3, 12), q = int(2, 12); return Q.either(`${t * q} ÷ ${t} = ?`, q); },
    () => { const a = int(2, 5), b = int(2, 5), c = int(2, 6); return Q.either(`${a} × ${b} × ${c} = ?`, a * b * c, { hint: 'Multiply two numbers first, then the third.' }); },
    () => { const a = int(2, 12), z = bool(); return Q.either(`${a} × ${z ? 0 : 1} = ?`, z ? 0 : a); }
  ]);

  topic(Y, 'Calculating', 'Factor pairs', '👫', '<b>Factors</b> are numbers that divide exactly into another number. They come in <b>pairs</b>: 3 × 8 = 24, so 3 and 8 are a factor pair of 24.', big('12 → 1×12, 2×6, 3×4'), [
    () => { const n = pick([12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 48]), f = pick(factors(n).filter(x => x > 1 && x < n)); return Q.ask(`Complete the factor pair of ${n}.`, n / f, { tpl: `${f} × __ = ${n}` }); },
    () => { const n = pick([12, 18, 20, 24, 30, 36]), fs = factors(n), non = range(2, n - 1).filter(x => n % x); return Q.bins(`Sort the numbers.`, [`Factor of ${n}`, 'Not a factor'], shuffle([...sample(fs, 3).map(x => [x, 0]), ...sample(non, 3).map(x => [x, 1])])); },
    () => { const n = pick([8, 10, 14, 15, 21, 22, 27, 12, 16, 18, 20]); return Q.either(`How many factors does ${n} have?`, factors(n).length, { hint: 'List the pairs. Don\'t forget 1 and the number itself.' }); },
    () => { const n = pick([24, 30, 36, 40, 42, 48]), non = range(3, 12).filter(x => n % x); return Q.mc(`Which is <b>not</b> a factor of ${n}?`, pick(non), sample(factors(n).filter(x => x > 1 && x < n), 3)); },
    () => { const a = int(2, 9), b = int(2, 9), ok = bool(); return Q.tf(`${a} and ${b} are a factor pair of ${a * b + (ok ? 0 : pick([1, 2]))}.`, ok); }
  ]);

  topic(Y, 'Calculating', 'Short multiplication and division', '🚀', 'Multiply each digit by the single number, starting with the <b>ones</b>, and carry when you need to. For division, split the number into chunks you know.', V.col(134, 6, '×'), [
    G.col(12, 99, '×', { lo2: 3, hi2: 9 }),
    G.col(101, 499, '×', { lo2: 2, hi2: 9 }),
    () => { const b = int(3, 9), q = int(12, 40); return Q.either(`${q * b} ÷ ${b} = ?`, q, { hint: `${10 * b} is 10 lots of ${b}. How many more lots?` }); },
    () => { const a = int(2, 9), b = int(2, 9), k = pick([10, 100]); return Q.either(`${a * k} × ${b} = ?`, a * b * k); },
    G.story((n) => { const a = int(24, 150), b = int(3, 9); return [`A coach holds ${a} people. How many people can ${b} coaches hold?`, a * b]; }),
    G.story((n) => { const b = int(3, 9), q = int(12, 30); return [`${n} packs ${q * b} eggs into boxes of ${b}. How many boxes are filled?`, q]; })
  ]);

  topic(Y, 'Fractions', 'Fractions', '🍕', 'Equivalent fractions are equal in value. Add or subtract fractions with the <b>same bottom number</b> by adding or subtracting the tops. To find a fraction of an amount: <b>÷ bottom, × top</b>.', big(`${fr(3, 8)} + ${fr(2, 8)} = ${fr(5, 8)}`), [
    () => { const d = pick([2, 3, 4, 5, 6]), n = int(1, d - 1), k = pick([2, 3, 4, 5]); return Q.mc(`Which fraction is equivalent to ${fr(n, d)}?`, fr(n * k, d * k), [fr(n * k + 1, d * k), fr(n + k, d + k), fr(n * k, d * k + k)]); },
    () => { const d = pick([3, 4, 5, 6, 8]), n = int(1, d - 1), k = pick([2, 3, 4, 5]); return Q.fill('Fill in the missing number.', `${fr(n, d)} = <span class="mixed">__ <small>out of ${d * k}</small></span>`, [n * k]); },
    () => { const d = int(5, 12), a = int(1, d - 2), b = int(1, d - a); return Q.fill('Add the fractions.', `${fr(a, d)} + ${fr(b, d)} = <span class="mixed">__ <small>out of ${d}</small></span>`, [a + b]); },
    () => { const d = int(5, 12), a = int(3, d), b = int(1, a - 1); return Q.fill('Subtract the fractions.', `${fr(a, d)} − ${fr(b, d)} = <span class="mixed">__ <small>out of ${d}</small></span>`, [a - b]); },
    G.fracOf([3, 4, 5, 6, 8, 10], { max: 96 }),
    G.fracOf([3, 5, 7, 9, 12], { max: 108 }),
    G.shadeFrac([4, 5, 6, 8, 10, 12], { mult: [1, 2] }),
    () => { const n = int(1, 99); return Q.mc(`Count in hundredths: what comes after ${fr(n, 100)}?`, fr(n + 1, 100), [fr(n + 10, 100), fr(n, 101), fr(n + 2, 100)]); }
  ]);

  topic(Y, 'Fractions', 'Decimals', '🔹', 'The first place after the decimal point is <b>tenths</b>, the second is <b>hundredths</b>. ' + fr(1, 2) + ' = 0.5, ' + fr(1, 4) + ' = 0.25, ' + fr(3, 4) + ' = 0.75.', big(`0.37 = ${fr(3, 10)} + ${fr(7, 100)}`), [
    () => { const n = int(1, 9); return Q.mc(`Write ${fr(n, 10)} as a decimal.`, rd(n / 10), [rd(n / 100), n, rd(n + 0.1)].map(String)); },
    () => { const n = int(11, 99); return Q.mc(`Write ${fr(n, 100)} as a decimal.`, rd(n / 100), [rd(n / 10), rd(n / 1000, 3), n].map(String)); },
    () => Q.match('Match each fraction to its decimal.', shuffle([[fr(1, 2), '0.5'], [fr(1, 4), '0.25'], [fr(3, 4), '0.75'], [fr(1, 10), '0.1'], [fr(1, 100), '0.01']]).slice(0, 4)),
    G.compare(() => int(1, 99) / 100, x => rd(x).toFixed(2)),
    G.order(() => int(1, 199) / 100, 4, x => rd(x).toFixed(2)),
    G.round(1, 19, [1], { dp: 1 }),
    () => { const n = int(1, 99), k = pick([10, 100]); return Q.either(`${n} ÷ ${k} = ?`, rd(n / k), { dp: 2, hint: `Dividing by ${k} moves each digit ${k === 10 ? 'one place' : 'two places'} to the right.` }); },
    () => numline(0, 10, 1, int(1, 9), 5, null, { labelFn: v => rd(v / 10) })
  ].map((g, i) => i === 7 ? (() => { const v = int(1, 9); return numline(0, 10, 1, v, 5, `Move the dragon to <b>${rd(v / 10)}</b>.`, { labelFn: x => String(rd(x / 10)) }); }) : g));

  topic(Y, 'Patterns', 'Patterns and formulas', '🧩', 'A <b>formula in words</b> tells you how to work something out, like <i>cost = number of tickets × £5</i>. A <b>term-to-term rule</b> tells you how to get the next number.', big('3, 7, 11, 15 … rule: add 4'), [
    G.seq(() => int(1, 30), () => pick([6, 7, 9, 11, 25])),
    G.seq(() => int(60, 120), () => -pick([6, 7, 9, 11]), { min: -20 }),
    G.rule(() => int(1, 40), () => pick([6, 7, 9, 12, 25])),
    () => { const p = int(2, 9), n = int(3, 12); return Q.either(`<i>Cost = number of tickets × £${p}</i>. What do ${n} tickets cost?`, p * n, { pre: '£' }); },
    () => { const k = int(2, 6), c = int(1, 9), n = int(2, 10); return Q.either(`<i>Points = stars × ${k} + ${c}</i>. How many points for ${n} stars?`, k * n + c); },
    () => { const s = int(1, 9), d = int(2, 9), n = pick([6, 8, 10]); return Q.ask(`A sequence starts at ${s} and the rule is <b>add ${d}</b>. What is the ${n}th number?`, s + d * (n - 1), { hint: `You add ${d} a total of ${n - 1} times.` }); },
    () => { const a = int(20, 90), b = int(3, 9), c = int(2, 9); return Q.ask('Find the missing number.', a - b * c, { tpl: `__ + ${b} × ${c} = ${a}`, hint: `Work out ${b} × ${c} first.` }); }
  ]);

  topic(Y, 'Measures', 'Converting units', '🔄', '<b>1 km = 1,000 m</b>, <b>1 m = 100 cm</b>, <b>1 kg = 1,000 g</b>, <b>1 l = 1,000 ml</b>, <b>1 hour = 60 minutes</b>. Going to a smaller unit? <b>Multiply</b>. Going to a bigger unit? <b>Divide</b>.', big('3 km = 3,000 m'), [
    G.convert([['km', 'm', 1000, 9], ['kg', 'g', 1000, 9], ['l', 'ml', 1000, 9]]),
    G.convert([['m', 'cm', 100, 20], ['cm', 'mm', 10, 50]]),
    G.convert([['km', 'm', 1000, 9], ['kg', 'g', 1000, 9]], { dp: 1 }),
    G.convert([['hours', 'minutes', 60, 5], ['minutes', 'seconds', 60, 5], ['weeks', 'days', 7, 9], ['years', 'months', 12, 6]]),
    () => { const v = int(1, 19) * 100; return Q.either('How much liquid is in the jug?', v, { unit: ' ml', visual: V.jug(v, 2000, 500, 100, 'ml') }); },
    G.compare(() => int(2, 60) * 100, g => bool() ? rd(g / 1000) + ' kg' : fmt(g) + ' g'),
    G.story((n) => { const a = int(2, 6), b = int(1, 9) * 100; return [`${n} runs ${a} km and then another ${b} m. How many metres altogether?`, a * 1000 + b, { unit: ' m' }]; })
  ]);

  topic(Y, 'Measures', 'Perimeter and area', '🟩', '<b>Perimeter</b> is the distance around a shape. <b>Area</b> is the space inside — count the squares. For a rectangle, perimeter = 2 × (length + width).', V.cells(3, 5, range(0, 14)) + '<p>Area = 15 squares. Perimeter = 16.</p>', [
    () => { const w = int(3, 15), h = int(2, 10); return Q.either('Find the perimeter of the rectangle.', 2 * (w + h), { unit: ' cm', visual: V.rect(w, h, { unit: 'cm' }) }); },
    () => { const r = int(2, 4), c = int(2, 6), on = range(0, r * c - 1); return Q.either('Each square is 1 cm². What is the area of the shaded shape?', r * c, { unit: ' cm²', visual: V.cells(5, 7, range(0, r - 1).flatMap(y => range(0, c - 1).map(x => y * 7 + x))) }); },
    () => { const n = int(5, 12), cells = [0]; let guard = 0; while (cells.length < n && guard++ < 500) { const b = pick(cells), nb = pick([b - 6, b + 6, b % 6 ? b - 1 : -1, b % 6 < 5 ? b + 1 : -1]); if (nb >= 0 && nb < 30 && !cells.includes(nb)) cells.push(nb); } return Q.either('Each square is 1 cm². Count the area of the shape.', cells.length, { unit: ' cm²', visual: V.cells(5, 6, cells) }); },
    () => { const w = int(2, 5), h = int(2, 4); return Q.shade(`Shade a rectangle with an area of <b>${w * h}</b> squares.`, 5, 6, { mode: 'rect', area: w * h, solution: range(0, h - 1).flatMap(r => range(0, w - 1).map(c => r * 6 + c)) }); },
    () => { const w = int(4, 12), h = int(2, 9); return Q.ask(`A rectangle has a perimeter of ${2 * (w + h)} cm. Its length is ${w} cm. What is its width?`, h, { unit: ' cm', hint: 'Halve the perimeter, then subtract the length.' }); },
    () => { const W = int(5, 9), H = int(4, 7), w = int(2, W - 2), h = int(1, H - 2); return Q.either('Find the perimeter of this L-shape.', 2 * (W + H), { unit: ' cm', visual: V.lshape(W, H, w, h), hint: 'Add every side. Missing sides can be found from the others.' }); }
  ]);

  topic(Y, 'Measures', '12-hour and 24-hour time', '🕓', 'The <b>24-hour clock</b> has no am or pm. After midday, add 12 to the hour: 4:30 pm = <b>16:30</b>. Before midday the hour stays the same: 7:15 am = <b>07:15</b>.', V.clock(4, 30, { cls: 'small' }) + big('4:30 pm = 16:30'), [
    () => { const h = int(1, 11), m = int(0, 11) * 5; return Q.mc(`Write <b>${dig(h, m)} pm</b> in 24-hour time.`, d24(h + 12, m), [d24(h, m), d24(h + 10, m), d24(h + 2, m)]); },
    () => { const h = int(13, 23), m = int(0, 11) * 5; return Q.mc(`Write <b>${d24(h, m)}</b> in 12-hour time.`, dig(h - 12, m) + ' pm', [dig(h - 12, m) + ' am', dig(h - 10, m) + ' pm', dig(Math.max(1, h - 14), m) + ' pm']); },
    () => { const h = int(1, 11), m = int(0, 11) * 5; return Q.clock(`Set the clock to <b>${d24(h + 12, m)}</b>.`, h, m, { hint: 'Subtract 12 from the hour.' }); },
    G.clockRead(1),
    () => Q.match('Match the times.', sample(range(1, 11), 4).map(h => [`${h}:00 pm`, d24(h + 12, 0)])),
    () => { const h = int(8, 18), m = int(1, 8) * 5, d = int(3, 11) * 5, e = h * 60 + m + d; return Q.mc(`A bus leaves at ${d24(h, m)} and the journey takes ${d} minutes. When does it arrive?`, d24(Math.floor(e / 60), e % 60), [d24(Math.floor((e + 10) / 60), (e + 10) % 60), d24(Math.floor((e + 60) / 60), e % 60), d24(Math.floor((e - 5) / 60), (e - 5) % 60)]); },
    () => { const h = int(1, 4), m = int(1, 11) * 5; return Q.ask(`How many minutes is ${h} hours ${m} minutes?`, h * 60 + m, { unit: ' minutes' }); }
  ]);

  topic(Y, 'Shape & space', 'Classifying shapes', '🔷', '<b>Quadrilaterals</b> have 4 sides: square, rectangle, rhombus, parallelogram, trapezium, kite. Triangles can be <b>equilateral</b> (all sides equal), <b>isosceles</b> (two equal) or <b>scalene</b> (none equal).', V.shape('rhombus') + V.shape('trapezium') + V.shape('kite'), [
    () => { const all = ['square', 'rectangle', 'rhombus', 'parallelogram', 'trapezium', 'kite'], s = pick(all); return Q.mc('Name this quadrilateral.', s, sample(all.filter(x => x !== s), 3), { visual: V.shape(s, { size: 130 }) }); },
    () => { const all = ['equilateral triangle', 'isosceles triangle', 'scalene triangle', 'right-angled triangle'], s = pick(all); return Q.mc('What type of triangle is this?', s, all.filter(x => x !== s), { visual: V.shape(s, { size: 130 }) }); },
    () => { const items = sample(['square', 'rectangle', 'rhombus', 'kite', 'trapezium', 'equilateral triangle', 'isosceles triangle', 'scalene triangle', 'pentagon', 'hexagon'], 5); return Q.bins('Sort the shapes.', ['Triangle', 'Quadrilateral', 'Other polygon'], items.map(s => [V.shape(s, { size: 64 }), /triangle/.test(s) ? 0 : /pentagon|hexagon/.test(s) ? 2 : 1])); },
    () => Q.match('Match each triangle to its description.', shuffle([['equilateral', '3 equal sides'], ['isosceles', '2 equal sides'], ['scalene', 'no equal sides'], ['right-angled', 'has a 90° angle']])),
    () => { const f = pick([['4 equal sides and 4 right angles', 'square'], ['4 equal sides but no right angles', 'rhombus'], ['only one pair of parallel sides', 'trapezium'], ['two pairs of equal sides next to each other', 'kite'], ['opposite sides equal and 4 right angles', 'rectangle']]); return Q.mc(`Which quadrilateral has <b>${f[0]}</b>?`, f[1], ['square', 'rhombus', 'trapezium', 'kite', 'rectangle'].filter(x => x !== f[1]).slice(0, 3)); }
  ]);

  topic(Y, 'Shape & space', 'Angles', '📐', 'An <b>acute</b> angle is less than 90°. A <b>right angle</b> is exactly 90°. An <b>obtuse</b> angle is between 90° and 180°.', V.angle(50, { label: 'acute' }) + V.angle(130, { label: 'obtuse' }), [
    G.angleType(['acute', 'right angle', 'obtuse']),
    G.angleType(['acute', 'right angle', 'obtuse']),
    G.angleBins(['acute', 'right angle', 'obtuse']),
    () => { const ds = distinct(() => int(2, 16) * 10, 4).sort((a, b) => a - b); return Q.order('Order the angles by size.', ds.map(d => V.angle(d, { size: 70 })), { lo: 'smallest', hi: 'largest' }); },
    () => { const ds = distinct(() => int(10, 175), 6); return Q.bins('Sort the angle sizes.', ['Acute', 'Obtuse'], ds.filter(d => d !== 90).map(d => [d + '°', d < 90 ? 0 : 1])); },
    () => { const d = int(10, 170), ok = bool(), t = d < 90 ? 'acute' : d === 90 ? 'a right angle' : 'obtuse', f = d < 90 ? 'obtuse' : 'acute'; return Q.tf(`An angle of ${d}° is ${ok ? t : f}.`, ok); }
  ]);

  topic(Y, 'Shape & space', 'Symmetry', '🦋', 'A <b>line of symmetry</b> is a mirror line. Each side is a mirror image of the other. Each point is the <b>same distance</b> from the mirror line on the other side.', V.shape('kite') + '<p>A kite has 1 line of symmetry.</p>', [
    () => { const L = { square: 4, rectangle: 2, 'equilateral triangle': 3, 'isosceles triangle': 1, kite: 1, rhombus: 2, parallelogram: 0, circle: 'lots' }, s = pick(Object.keys(L).filter(k => k !== 'circle')); return Q.mc(`How many lines of symmetry does this ${s} have?`, L[s], [0, 1, 2, 3, 4], { visual: V.shape(s, { size: 130 }), fixed: [0, 1, 2, 3, 4] }); },
    () => { const rows = 4, half = 3, cols = 6, pre = sample(range(0, rows * half - 1), int(4, 6)).map(i => Math.floor(i / half) * cols + (i % half)); return Q.shade('Complete the picture so it is symmetrical in the mirror line.', rows, cols, { mode: 'exact', axis: 'v', pre, solution: pre.map(i => Math.floor(i / cols) * cols + (cols - 1 - (i % cols))) }); },
    () => { const rows = 6, cols = 5, pre = sample(range(0, 14), int(4, 6)); return Q.shade('Reflect the pattern in the horizontal mirror line.', rows, cols, { mode: 'exact', axis: 'h', pre, solution: pre.map(i => (rows - 1 - Math.floor(i / cols)) * cols + (i % cols)) }); },
    () => { const items = [['square', 0], ['rectangle', 0], ['kite', 0], ['isosceles triangle', 0], ['parallelogram', 1], ['scalene triangle', 1], ['hexagon', 0]]; return Q.bins('Do these shapes have a line of symmetry?', ['Symmetrical', 'Not symmetrical'], sample(items, 5).map(([s, b]) => [V.shape(s, { size: 64 }), b])); }
  ]);

  topic(Y, 'Shape & space', 'Coordinates and translations', '🗺️', 'Coordinates are written <b>(x, y)</b>. Go <b>along the corridor</b> (x) and then <b>up the stairs</b> (y). A <b>translation</b> slides a shape left/right and up/down.', V.coord([[3, 2, 'A']], 0, 6) + '<p>A is at (3, 2).</p>', [
    G.readCoord(0, 8),
    G.readCoord(0, 10),
    G.plot(0, 8),
    G.plot(0, 10),
    G.translate(0, 8),
    () => { const x = int(1, 4), y = int(1, 4), w = int(2, 4), h = int(2, 4); return Q.plot(`Three corners of a rectangle are (${x}, ${y}), (${x + w}, ${y}) and (${x + w}, ${y + h}). Plot the <b>fourth</b> corner.`, 0, 8, [[x, y + h]], { given: [[x, y], [x + w, y], [x + w, y + h]], poly: true }); }
  ]);

  topic(Y, 'Data', 'Statistics', '📈', '<b>Bar charts</b> show things you count (discrete data). <b>Time graphs</b> (line graphs) show how something changes over time — read up from the time, then across to the scale.', V.line(['9am', '10am', '11am', '12pm'], [4, 8, 14, 10], 16, 4, { title: 'Temperature (°C)' }), [
    G.chartRead('bar', 5, { n: 5, top: 50 }),
    G.chartRead('bar', 10, { n: 5, top: 100 }),
    G.chartRead('line', 2, { n: 5, top: 20, unit: '°C', labels: ['9am', '10am', '11am', '12pm', '1pm'] }),
    G.chartRead('line', 5, { n: 6, top: 40, unit: ' cm', labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] }),
    G.barDraw(5, { n: 4, top: 50 }),
    G.picto(10, { max: 80, half: true }),
    () => { const d = dataset(4, 5, 40, 1), i = int(0, 3), j = (i + int(1, 3)) % 4; return Q.either(`How many more chose <b>${d.labels[i]}</b> or <b>${d.labels[j]}</b> — what is their total?`, d.values[i] + d.values[j], { visual: V.table(['', 'Votes'], d.labels.map((l, k) => [l, d.values[k]])) }); }
  ]);
})();
