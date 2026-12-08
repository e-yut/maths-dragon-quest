'use strict';
/* Year 5 topics */
(() => {
  const Y = 5;
  const pow10 = () => pick([10, 100, 1000]);
  const ofN = (n, d) => `<span class="mixed">__ <small>out of ${d}</small></span>`;

  topic(Y, 'Number', 'Place value to 1,000,000', '🏰', 'Big numbers are grouped in threes: <b>hundred thousands, ten thousands, thousands</b>, then hundreds, tens and ones. 1,000,000 is <b>one million</b>.', big('472,315 = 400,000 + 70,000 + 2,000 + 300 + 10 + 5'), [
    G.digitValue(10000, 999999),
    G.partition(10000, 99999),
    G.compare(() => int(10000, 999999)),
    G.order(() => int(10000, 999999), 4),
    G.seq(() => int(1, 80) * 1000, () => pick([10000, 100000, 1000])),
    () => { const n = int(20000, 899999), p = pick([10, 100, 1000, 10000, 100000]), more = bool(); return Q.either(`What is <b>${fmt(p)} ${more ? 'more' : 'less'}</b> than ${fmt(n)}?`, more ? n + p : n - p); },
    () => { const n = int(11, 999) * 1000; return Q.fill('Type the number in digits.', `${words(n)} = __`, [n]); },
    () => numline(0, 1000000, 50000, int(1, 19) * 50000, 4, null, { labelFn: v => v === 0 ? '0' : v === 1000000 ? '1 million' : v / 1000 + 'k' })
  ].map((g, i) => i === 7 ? (() => { const v = int(1, 19) * 50000; return numline(0, 1000000, 50000, v, 4, `Move the dragon to <b>${fmt(v)}</b>.`, { labelFn: x => x === 0 ? '0' : x === 1000000 ? '1M' : x / 1000 + 'k' }); }) : g));

  topic(Y, 'Number', 'Negative numbers', '🧊', 'Negative numbers are <b>below zero</b>. To find the difference between a positive and a negative number, count through zero: from −3 to 4 is 3 + 4 = <b>7</b>.', big('−3 … 0 … 4 → difference 7'), [
    G.seq(() => int(5, 12), () => -pick([2, 3, 4, 5]), { min: -40 }),
    G.seq(() => int(-20, -10), () => pick([2, 3, 4, 5])),
    G.order(() => int(-20, 20), 5),
    () => { const a = int(-12, -1), b = int(1, 12); return Q.either(`What is the difference between ${fmt(a)}°C and ${b}°C?`, b - a, { unit: ' degrees', hint: 'Count from the negative number up to zero, then on to the positive number.' }); },
    () => { const a = int(1, 9), b = int(a + 1, a + 12); return Q.either(`${a} − ${b} = ?`, a - b, { min: -40 }); },
    () => { const a = int(-15, -3), b = int(4, 20); return Q.either(`${fmt(a)} + ${b} = ?`, a + b, { min: -40 }); },
    () => numline(-20, 20, 2, int(-9, 9) * 2, 5)
  ]);

  topic(Y, 'Number', 'Rounding', '🎯', 'Round to the nearest <b>10, 100, 1,000, 10,000 or 100,000</b>. Find the digit for that place, then look at the digit to its right: 5 or more rounds <b>up</b>.', big('246,810 → 250,000 (nearest 10,000)'), [
    G.round(1001, 99999, [10, 100, 1000]),
    G.round(10001, 999999, [10000]),
    G.round(100001, 999999, [100000]),
    G.round(1001, 999999, [100, 1000, 10000, 100000]),
    G.round(1, 99, [1], { dp: 1 }),
    G.round(1, 99, [0.1], { dp: 2 }),
    () => { const a = int(21, 89) * 1000 + int(100, 899), b = int(11, 79) * 1000 + int(100, 899), e = Math.round(a / 10000) * 10000 + Math.round(b / 10000) * 10000; return Q.mc(`Estimate ${fmt(a)} + ${fmt(b)} by rounding each to the nearest 10,000.`, fmt(e), [fmt(e + 10000), fmt(e - 10000), fmt(e + 20000)]); }
  ]);

  topic(Y, 'Number', 'Roman numerals to 1,000', '🏛️', '<b>I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1,000</b>. Years are often written in Roman numerals: MMXXIV = 2024.', big('MCMXCIX = 1999'), [
    () => { const n = int(100, 1000); return Q.either(`What number is <b>${roman(n)}</b>?`, n); },
    () => { const n = int(1900, 2030); return Q.either(`Which year is <b>${roman(n)}</b>?`, n, { hint: 'M = 1,000. CM = 900.' }); },
    () => { const n = int(101, 1000); return Q.mc(`Which is <b>${fmt(n)}</b> in Roman numerals?`, roman(n), [roman(n + 100), roman(n - 100), roman(n + 10), roman(n - 1)]); },
    () => Q.match('Match the Roman numerals.', sample([50, 100, 500, 1000, 400, 900, 90, 40], 4).map(n => [roman(n), fmt(n)])),
    () => { const ns = distinct(() => int(100, 2000), 4).sort((a, b) => a - b); return Q.order('Put the Roman numerals in order.', ns.map(roman)); },
    () => { const n = int(1950, 2030); return Q.fill('Write the year in Roman numerals.', `${n} = __`, [roman(n)]); }
  ]);

  topic(Y, 'Calculating', 'Adding and subtracting large numbers', '🧮', 'Use the <b>column method</b> for big numbers and decimals. Keep the digits (and the decimal points!) lined up. For mental sums, look for easy steps.', V.col(45678, 23456, '+'), [
    G.col(10000, 59999, '+', { lo2: 10000, hi2: 39999 }),
    G.col(40000, 99999, '−', { lo2: 10000, hi2: 39999 }),
    G.col(10000, 99999, '−', { lo2: 1000, hi2: 9999 }),
    () => { const a = int(12, 88) * 1000, b = int(2, 9) * 1000 + pick([0, 500]); return Q.either(`${fmt(a)} + ${fmt(b)} = ?`, a + b); },
    () => { const a = int(12, 88) * 1000, b = int(1, 9) * 100; return Q.either(`${fmt(a)} − ${b} = ?`, a - b); },
    () => { const a = int(101, 899), b = int(101, 899); return Q.either(`${rd(a / 100).toFixed(2)} + ${rd(b / 100).toFixed(2)} = ?`, rd((a + b) / 100), { dp: 2 }); },
    G.story((n) => { const a = int(12000, 30000), b = int(1500, 8000), c = int(1500, 8000); return [`A football club had ${fmt(a)} fans on Saturday, ${fmt(b)} fewer on Sunday. How many fans came on Sunday?`, a - b]; }),
    G.story((n) => { const a = int(250, 950), b = int(120, 450), c = int(110, 300); return [`${n} saves £${a}, spends £${b} on a console and then gets £${c} for a birthday. How much does ${n} have now?`, a - b + c, { pre: '£' }]; })
  ]);

  topic(Y, 'Calculating', 'Multiples and factors', '🔢', '<b>Multiples</b> are the answers in a times table (multiples of 6: 6, 12, 18…). <b>Factors</b> divide exactly into a number. A <b>common factor</b> is a factor of two numbers.', big('Factors of 18: 1, 2, 3, 6, 9, 18'), [
    () => { const t = int(3, 12), ms = sample(range(2, 12), 3).map(k => k * t), non = distinct(() => int(t + 1, 12 * t), 6).filter(x => x % t).slice(0, 3); return Q.bins(`Sort the numbers.`, [`Multiple of ${t}`, 'Not a multiple'], shuffle([...ms.map(x => [x, 0]), ...non.map(x => [x, 1])])); },
    () => { const n = pick([24, 30, 36, 40, 42, 48, 54, 56, 60, 72]), f = pick(factors(n).filter(x => x > 1 && x < n)); return Q.ask(`Complete the factor pair of ${n}.`, n / f, { tpl: `${f} × __ = ${n}` }); },
    () => { const [a, b] = pick([[12, 18], [20, 30], [16, 24], [15, 25], [18, 27], [24, 36], [14, 21]]), c = factors(a).filter(x => b % x === 0), non = factors(a).concat(factors(b)).filter(x => !(a % x === 0 && b % x === 0)); return Q.mc(`Which is a <b>common factor</b> of ${a} and ${b}?`, pick(c.filter(x => x > 1)), sample([...new Set(non)], 3)); },
    () => { const a = pick([2, 3, 4, 5, 6]), b = pick([3, 4, 5, 6, 8, 9].filter(x => x !== a)); return Q.either(`What is the smallest number that is a multiple of both ${a} and ${b}?`, lcm(a, b), { hint: `List the multiples of ${Math.max(a, b)} and check each one.` }); },
    () => { const n = pick([16, 20, 28, 32, 36, 45, 50, 64]); return Q.either(`How many factors does ${n} have?`, factors(n).length); },
    () => { const t = int(6, 12), s = int(2, 8) * t; return Q.fill(`Continue the multiples of ${t}.`, `${s}, ${s + t}, __, __`, [s + 2 * t, s + 3 * t]); }
  ]);

  topic(Y, 'Calculating', 'Prime numbers', '💎', 'A <b>prime number</b> has exactly <b>two</b> factors: 1 and itself. 2, 3, 5, 7, 11, 13… A <b>composite</b> number has more than two factors. 1 is <b>not</b> prime.', big('2, 3, 5, 7, 11, 13, 17, 19'), [
    () => { const ps = sample(range(2, 50).filter(isPrime), 3), cs = sample(range(4, 50).filter(x => !isPrime(x)), 3); return Q.bins('Sort the numbers.', ['Prime', 'Composite'], shuffle([...ps.map(x => [x, 0]), ...cs.map(x => [x, 1])])); },
    () => { const p = pick(range(11, 60).filter(isPrime)); return Q.mc('Which number is prime?', p, sample(range(9, 60).filter(x => !isPrime(x) && x % 2), 3), { hint: 'Check if it divides by 3, 5 or 7.' }); },
    () => { const n = int(2, 60), ok = bool(); return Q.tf(`${n} is ${isPrime(n) === ok ? 'a prime' : 'a composite'} number.`, ok); },
    () => { const n = int(10, 40), p = range(n + 1, 60).find(isPrime); return Q.either(`What is the next prime number after ${n}?`, p); },
    () => { const n = int(2, 30); return Q.either(`How many factors does ${n} have?`, factors(n).length, { hint: 'List the pairs of numbers that multiply to make it. A prime has exactly 2.' }); },
    () => { const a = int(1, 4) * 10, ps = range(a, a + 9).filter(isPrime); return Q.fill(`Type all the prime numbers between ${a} and ${a + 10}, smallest first.`, ps.map(() => '__').join(', '), ps); }
  ]);

  topic(Y, 'Calculating', 'Multiplication and division', '🚀', '<b>Long multiplication</b>: multiply by the ones, then by the tens (remember the zero!), then add. In division, anything left over is the <b>remainder</b>.', V.col(243, 36, '×'), [
    G.col(1001, 4999, '×', { lo2: 3, hi2: 9 }),
    G.col(21, 99, '×', { lo2: 12, hi2: 49 }),
    G.col(101, 499, '×', { lo2: 12, hi2: 39 }),
    () => { const b = int(3, 9), q = int(101, 999); return Q.ask(`${fmt(q * b)} ÷ ${b} = ?`, q, { hint: 'Use short division (the bus stop method) on the scratch pad ✏️.' }); },
    () => { const b = int(3, 9), q = int(12, 99), r = int(1, b - 1); return Q.fill(`Work out ${q * b + r} ÷ ${b}.`, `__ remainder __`, [q, r]); },
    G.story((n) => { const b = pick([4, 5, 6, 8]), q = int(8, 30), r = int(1, b - 1); return [`${q * b + r} children go camping. Each tent holds ${b}. How many tents are needed?`, q + 1, { hint: 'The children left over still need a tent!' }]; }),
    G.story((n) => { const a = int(13, 48), b = int(12, 36); return [`A box holds ${a} apples. How many apples are in ${b} boxes?`, a * b]; })
  ]);

  topic(Y, 'Calculating', 'Multiplying and dividing by 10, 100 and 1,000', '↔️', 'Multiplying by 10 moves every digit <b>one place left</b>; by 100, two places; by 1,000, three. Dividing moves digits to the <b>right</b>.', big('3.47 × 100 = 347') + big('58 ÷ 10 = 5.8'), [
    () => { const n = int(12, 999), k = pow10(); return Q.either(`${n} × ${fmt(k)} = ?`, n * k); },
    () => { const n = int(11, 999), k = pow10(); return Q.either(`${rd(n / 100)} × ${fmt(k)} = ?`, rd(n / 100 * k), { dp: 2 }); },
    () => { const n = int(12, 999), k = pick([10, 100]); return Q.either(`${n} ÷ ${k} = ?`, rd(n / k), { dp: 2 }); },
    () => { const n = int(2, 99) * 1000, k = pow10(); return Q.either(`${fmt(n)} ÷ ${fmt(k)} = ?`, n / k); },
    () => { const n = int(12, 999), k = pow10(); return Q.mc('Find the missing number.', fmt(k), [10, 100, 1000, 10000].filter(x => x !== k).map(fmt), { visual: big(`${rd(n / 10)} × ? = ${fmt(rd(n / 10 * k))}`) }); },
    () => { const n = int(101, 9999); return Q.ask(`${fmt(n)} ÷ 1,000 = ?`, rd(n / 1000, 3)); }
  ]);

  topic(Y, 'Calculating', 'Square and cube numbers', '🧊', 'A <b>square number</b> is a number times itself: 5² = 5 × 5 = 25. A <b>cube number</b> is a number times itself, times itself again: 2³ = 2 × 2 × 2 = 8.', V.array('🟧', 4, 4) + big('4² = 16'), [
    () => { const n = int(2, 12); return Q.either(`${n}² = ?`, n * n); },
    () => { const n = int(1, 5); return Q.either(`${n}³ = ?`, n ** 3, { hint: `${n} × ${n} × ${n}` }); },
    () => { const n = int(2, 12); return Q.ask(`Which number squared makes ${n * n}?`, n, { tpl: `__² = ${n * n}` }); },
    () => { const sq = range(1, 12).map(x => x * x), ns = distinct(() => int(2, 110), 3).filter(x => !sq.includes(x)); return Q.bins('Sort the numbers.', ['Square number', 'Not square'], shuffle([...sample(sq, 3).map(x => [x, 0]), ...ns.map(x => [x, 1])])); },
    () => Q.match('Match each power to its value.', sample([[2, 3], [3, 3], [4, 3], [5, 3], [6, 2], [7, 2], [9, 2], [11, 2]], 4).map(([b, e]) => [`${b}${e === 2 ? '²' : '³'}`, b ** e])),
    G.seq(1, 0, { len: 5 })
  ].map((g, i) => i === 5 ? (() => { const s = int(1, 6); return Q.fill('Continue the square numbers.', `${s * s}, ${(s + 1) ** 2}, ${(s + 2) ** 2}, __, __`, [(s + 3) ** 2, (s + 4) ** 2]); }) : g));

  topic(Y, 'Fractions', 'Mixed numbers and improper fractions', '🥧', 'An <b>improper fraction</b> has a top bigger than its bottom: ' + fr(7, 4) + '. A <b>mixed number</b> has a whole and a fraction: ' + mixed(1, 3, 4) + '. They can mean the same amount!', V.fracPie(4, 4, { size: 80 }) + V.fracPie(3, 4, { size: 80 }) + `<p>${fr(7, 4)} = ${mixed(1, 3, 4)}</p>`, [
    () => { const d = pick([2, 3, 4, 5, 6]), w = int(1, 4), n = int(1, d - 1); return Q.mc(`Write ${fr(w * d + n, d)} as a mixed number.`, mixed(w, n, d), [mixed(w + 1, n, d), mixed(n, w, d), mixed(w, d - n === n ? n + 1 : d - n, d + (d - n === n ? 1 : 0))]); },
    () => { const d = pick([2, 3, 4, 5, 6, 8]), w = int(1, 5), n = int(1, d - 1); return Q.fill(`Write ${mixed(w, n, d)} as an improper fraction.`, ofN(0, d), [w * d + n], { hint: `${w} wholes = ${w * d} parts. Then add ${n} more.` }); },
    () => { const d = pick([5, 6, 7, 8, 9]), a = int(3, d - 1), b = int(d - a + 1, d - 1), s = a + b; return Q.mc(`${fr(a, d)} + ${fr(b, d)} = ?`, mixed(1, s - d, d), [fr(s, 2 * d), mixed(1, s - d + 1, d), fr(s - d, d)]); },
    G.compare(() => int(5, 30), n => fr(n, 4), x => x),
    () => { const d = pick([3, 4, 5, 6]), n = int(1, d - 1), k = int(2, 5); return Q.mc(`${fr(n, d)} × ${k} = ?`, n * k > d ? ((n * k) % d ? mixed(Math.floor(n * k / d), (n * k) % d, d) : String(n * k / d)) : n * k === d ? '1' : fr(n * k, d), [fr(n * k, d * k), fr(n, d * k), mixed(k, n, d)], { hint: 'Multiply only the top number.' }); },
    () => { const d = pick([2, 3, 4, 5]), k = pick([2, 3]), a = int(1, d * k - 2), b = int(1, d - 1); return Q.fill(`Add the fractions (change ${fr(b, d)} first).`, `${fr(a, d * k)} + ${fr(b, d)} = ${ofN(0, d * k)}`, [a + b * k], { hint: `${fr(b, d)} = ${fr(b * k, d * k)}` }); },
    () => { const d = pick([4, 5, 6, 8]), ws = distinct(() => int(d + 1, 4 * d), 4).sort((a, b) => a - b); return Q.order('Order the fractions.', ws.map(n => n % d ? mixed(Math.floor(n / d), n % d, d) : String(n / d))); }
  ]);

  topic(Y, 'Fractions', 'Decimals', '🔹', 'Decimals have <b>tenths, hundredths and thousandths</b>. 0.71 = ' + fr(71, 100) + '. To compare decimals, look at the tenths first, then hundredths, then thousandths.', big('0.305 < 0.35'), [
    () => { const n = int(1, 99); return Q.mc(`Write ${rd(n / 100).toFixed(2)} as a fraction.`, fr(n, 100), [fr(n, 10), fr(n, 1000), fr(100, n)]); },
    () => { const n = int(1, 999); return Q.mc(`Write ${fr(n, 1000)} as a decimal.`, rd(n / 1000, 3).toFixed(3), [rd(n / 100, 2).toFixed(2), rd(n / 10000, 4).toFixed(4), rd(n / 10, 1).toFixed(1)]); },
    G.compare(() => int(1, 999) / 1000, x => String(rd(x, 3))),
    G.order(() => int(1, 999) / 1000, 4, x => String(rd(x, 3))),
    G.round(1, 99, [1], { dp: 2 }),
    G.round(1, 99, [0.1], { dp: 2 }),
    () => { const a = int(11, 99), b = int(11, 99); return Q.either(`${rd(a / 10)} + ${rd(b / 100)} = ?`, rd(a / 10 + b / 100), { dp: 2, hint: 'Line up the decimal points.' }); },
    () => { const a = int(1, 9); return Q.ask('Find the missing number.', rd(1 - a / 10), { tpl: `${rd(a / 10)} + __ = 1` }); }
  ]);

  topic(Y, 'Fractions', 'Percentages', '💯', '<b>Per cent</b> means "out of 100". 50% = ' + fr(1, 2) + ' = 0.5, 25% = ' + fr(1, 4) + ' = 0.25, 10% = ' + fr(1, 10) + ' = 0.1, 20% = ' + fr(1, 5) + '.', V.cells(10, 10, range(0, 34), { cell: 16 }) + '<p>35 out of 100 = 35%</p>', [
    () => { const n = int(1, 99); return Q.either('What percentage of the grid is shaded?', n, { unit: '%', visual: V.cells(10, 10, range(0, n - 1), { cell: 16 }) }); },
    () => { const n = int(1, 19) * 5; return Q.shade(`Shade <b>${n}%</b> of the grid.`, 10, 10, { target: n, hint: 'There are 100 squares, so each square is 1%.' }); },
    () => Q.match('Match the equivalents.', sample([['50%', fr(1, 2)], ['25%', fr(1, 4)], ['75%', fr(3, 4)], ['10%', fr(1, 10)], ['20%', fr(1, 5)], ['40%', fr(2, 5)], ['1%', fr(1, 100)]], 4)),
    () => { const n = int(1, 99); return Q.mc(`Write ${n}% as a decimal.`, rd(n / 100).toFixed(2), [rd(n / 10).toFixed(1), String(n), rd(n / 1000, 3).toFixed(3)]); },
    () => { const n = int(1, 99); return Q.ask(`Write ${rd(n / 100).toFixed(2)} as a percentage.`, n, { unit: '%' }); },
    () => { const p = pick([50, 25, 10, 20]), n = int(2, 20) * (100 / p > 5 ? 10 : 100 / p); return Q.either(`What is ${p}% of ${n}?`, n * p / 100, { hint: `${p}% is the same as ${{ 50: 'a half', 25: 'a quarter', 10: 'a tenth', 20: 'a fifth' }[p]}.` }); },
    () => { const d = pick([2, 4, 5, 10, 20, 25]), n = int(1, d - 1); return Q.ask(`Write ${fr(n, d)} as a percentage.`, n * 100 / d, { unit: '%', hint: `Change it to a fraction out of 100: multiply top and bottom by ${100 / d}.` }); }
  ]);

  topic(Y, 'Patterns', 'Algebra', '🔤', 'A <b>letter</b> can stand for a number we don\'t know yet. In <b>n + 5 = 12</b>, n must be 7. <b>3n</b> means 3 × n.', big('n + 5 = 12 → n = 7'), [
    () => { const n = int(3, 20), a = int(2, 15); return Q.ask('Find the value of n.', n, { pre: 'n = ', visual: big(`n + ${a} = ${n + a}`) }); },
    () => { const n = int(10, 30), a = int(2, 9); return Q.ask('Find the value of y.', n, { pre: 'y = ', visual: big(`y − ${a} = ${n - a}`) }); },
    () => { const n = int(2, 12), a = int(2, 9); return Q.either('Find the value of a.', n, { pre: 'a = ', visual: big(`${a}a = ${a * n}`), hint: `${a}a means ${a} × a.` }); },
    () => { const n = int(2, 10), a = int(2, 6), b = int(1, 9); return Q.either(`If <b>n = ${n}</b>, what is ${a}n + ${b}?`, a * n + b); },
    () => { const s = int(2, 9), d = int(2, 9); return Q.mc('What is the rule for this sequence?', `add ${d}`, [`add ${d + 1}`, `multiply by ${d}`, `subtract ${d}`], { visual: big(ar(s, d, 5).join(', ')) }); },
    () => { const s = int(1, 5), m = pick([2, 3]); return Q.fill(`The rule is <b>multiply by ${m}</b>. Continue the sequence.`, `${s}, ${s * m}, ${s * m * m}, __, __`, [s * m ** 3, s * m ** 4]); },
    G.story((n) => { const a = int(3, 9), b = int(2, 8); return [`${n} thinks of a number, multiplies it by ${a} and gets ${a * b}. What was the number?`, b]; })
  ]);

  topic(Y, 'Measures', 'Metric and imperial units', '📏', 'Convert metric units by multiplying or dividing by 10, 100 or 1,000. Some older <b>imperial</b> units are still used: 1 inch ≈ 2.5 cm, 1 kg ≈ 2.2 pounds, 1 pint ≈ 570 ml (just over half a litre).', big('2.5 km = 2,500 m'), [
    G.convert([['km', 'm', 1000, 9], ['kg', 'g', 1000, 9], ['l', 'ml', 1000, 9]], { dp: 2 }),
    G.convert([['m', 'cm', 100, 9], ['cm', 'mm', 10, 20]], { dp: 1 }),
    G.convert([['m', 'mm', 1000, 9]]),
    () => { const n = pick([2, 4, 6, 8, 10, 12, 20]); return Q.either(`1 inch ≈ 2.5 cm. About how many centimetres is ${n} inches?`, n * 2.5); },
    () => { const n = int(2, 10); return Q.either(`1 kg ≈ 2.2 pounds. About how many pounds is ${n} kg?`, rd(n * 2.2, 1), { dp: 1 }); },
    () => Q.match('Match each imperial unit to what it measures.', shuffle([['inch', 'length'], ['pound', 'mass'], ['pint', 'capacity']])),
    G.order(() => int(2, 90) * 50, 4, g => g % 1000 === 0 || bool() ? rd(g / 1000, 2) + ' kg' : fmt(g) + ' g')
  ]);

  topic(Y, 'Measures', 'Perimeter, area and volume', '📦', '<b>Area of a rectangle = length × width</b> (in cm² or m²). For an L-shape, split it into rectangles. <b>Volume</b> is the space inside a 3D shape, measured in cubes (cm³).', V.rect(6, 4, { unit: 'cm' }) + '<p>Area = 6 × 4 = 24 cm²</p>', [
    () => { const w = int(3, 15), h = int(2, 12); return Q.either('Find the <b>area</b> of the rectangle.', w * h, { unit: ' cm²', visual: V.rect(w, h, { unit: 'cm' }) }); },
    () => { const s = int(2, 12); return Q.either(`A square has sides of ${s} m. What is its area?`, s * s, { unit: ' m²' }); },
    () => { const W = int(5, 10), H = int(4, 8), w = int(2, W - 2), h = int(1, H - 2); return Q.either('Find the <b>area</b> of this L-shape.', W * H - w * h, { unit: ' cm²', visual: V.lshape(W, H, w, h), hint: 'Split it into two rectangles, or take the missing corner away from the big rectangle.' }); },
    () => { const W = int(5, 10), H = int(4, 8), w = int(2, W - 2), h = int(1, H - 2); return Q.either('Find the <b>perimeter</b> of this L-shape.', 2 * (W + H), { unit: ' cm', visual: V.lshape(W, H, w, h) }); },
    () => { const l = int(2, 5), w = int(2, 4), h = int(2, 4); return Q.either('How many 1 cm³ cubes make this cuboid?', l * w * h, { unit: ' cm³', visual: V.cuboid(l, w, h), hint: 'Count the cubes in one layer, then multiply by the number of layers.' }); },
    () => { const w = int(3, 12), h = int(2, 9); return Q.ask(`A rectangle has an area of ${w * h} cm² and a length of ${w} cm. What is its width?`, h, { unit: ' cm' }); },
    () => { const w = int(2, 5), h = int(2, 4); return Q.shade(`Shade a rectangle with area <b>${w * h}</b> and perimeter <b>${2 * (w + h)}</b>.`, 5, 6, { mode: 'rect', area: w * h, perim: 2 * (w + h), solution: range(0, h - 1).flatMap(r => range(0, w - 1).map(c => r * 6 + c)) }); }
  ]);

  topic(Y, 'Measures', 'Timetables and time problems', '🚌', 'Timetables use the <b>24-hour clock</b>. To find how long a journey takes, count up from the start time to the next hour, then on to the end time.', V.table(['Stop', 'Bus A'], [['Cardiff', '09:15'], ['Newport', '09:50']]) + '<p>Journey = 35 minutes</p>', [
    () => { const stops = sample(['Cardiff', 'Swansea', 'Newport', 'Bangor', 'Wrexham', 'Aberystwyth', 'Tenby'], 4), t = [], s0 = int(7, 15) * 60 + int(0, 11) * 5; let c = s0; stops.forEach(() => { t.push(c); c += int(3, 11) * 5; }); const i = int(0, 2), j = int(i + 1, 3), f = x => d24(Math.floor(x / 60), x % 60); return Q.either(`How many minutes does the train take from <b>${stops[i]}</b> to <b>${stops[j]}</b>?`, t[j] - t[i], { unit: ' minutes', visual: V.table(['Station', 'Time'], stops.map((s, k) => [s, f(t[k])])) }); },
    () => { const h = int(6, 20), m = int(1, 11) * 5, d = int(13, 35) * 5, e = h * 60 + m + d, f = x => d24(Math.floor(x / 60) % 24, x % 60); return Q.mc(`A film starts at ${d24(h, m)} and lasts ${Math.floor(d / 60)} h ${d % 60} min. When does it finish?`, f(e), [f(e + 60), f(e - 10), f(e + 15)]); },
    () => { const m = int(61, 300); return Q.fill(`Change ${m} minutes into hours and minutes.`, '__ h __ min', [Math.floor(m / 60), m % 60]); },
    G.convert([['hours', 'minutes', 60, 8], ['days', 'hours', 24, 5], ['minutes', 'seconds', 60, 10]]),
    () => { const h = int(13, 23), m = int(0, 11) * 5; return Q.clock(`Set the clock to <b>${d24(h, m)}</b>.`, h - 12, m); },
    G.story((n) => { const a = int(2, 5), b = int(4, 9) * 5; return [`${n} practises piano for ${b} minutes every day. How many minutes is that in ${a} weeks?`, a * 7 * b, { unit: ' minutes' }]; })
  ]);

  topic(Y, 'Shape & space', 'Angles', '📐', 'Angles are measured in <b>degrees (°)</b> with a protractor. Angles on a <b>straight line</b> add up to 180°. Angles <b>around a point</b> add up to 360°. A <b>reflex</b> angle is more than 180°.', V.angle(220, { label: 'reflex' }), [
    G.angleType(['acute', 'right angle', 'obtuse', 'reflex']),
    G.angleBins(['acute', 'obtuse', 'reflex']),
    () => Q.angle(`Draw an angle of <b>${int(2, 17) * 10}°</b>.`, 0, {}),
    () => { const a = int(3, 16) * 5 + int(0, 4); return Q.either(`Two angles sit on a straight line. One is ${a}°. What is the other?`, 180 - a, { unit: '°', hint: 'Angles on a straight line add up to 180°.' }); },
    () => { const a = int(8, 30) * 5, b = int(6, 20) * 5; return Q.either(`Three angles meet at a point. Two of them are ${a}° and ${b}°. What is the third?`, 360 - a - b, { unit: '°', hint: 'Angles around a point add up to 360°.' }); },
    () => { const d = pick([30, 45, 60, 120, 135, 150]); return Q.mc('Estimate the size of this angle.', d + '°', [d < 90 ? d + 60 : d - 70, d < 90 ? d + 110 : d + 100, d < 90 ? 90 : 90].map(x => x + '°'), { visual: V.angle(d) }); },
    () => { const q = pick([['a quarter turn', 90], ['a half turn', 180], ['three-quarters of a turn', 270], ['a full turn', 360]]); return Q.either(`How many degrees are in ${q[0]}?`, q[1], { unit: '°' }); }
  ].map((g, i) => i === 2 ? (() => { const d = int(2, 17) * 10; return Q.angle(`Draw an angle of <b>${d}°</b>.`, d); }) : g));

  topic(Y, 'Shape & space', 'Nets and regular polygons', '🎁', 'A <b>net</b> is a flat shape that folds up to make a 3D shape. A <b>regular polygon</b> has all sides equal and all angles equal.', V.net('cube') + '<p>The net of a cube has 6 squares.</p>', [
    () => { const all = ['cube', 'cuboid', 'pyramid', 'prism', 'cylinder', 'cone'], s = pick(all); return Q.mc('Which 3D shape does this net make?', shapeName(s), sample(all.filter(x => x !== s), 3).map(shapeName), { visual: V.net(s) }); },
    () => { const F = { cube: [6, 12, 8], cuboid: [6, 12, 8], pyramid: [5, 8, 5], prism: [5, 9, 6] }, s = pick(Object.keys(F)), k = int(0, 2); return Q.either(`How many <b>${['faces', 'edges', 'vertices'][k]}</b> does a ${shapeName(s)} have?`, F[s][k], { visual: V.shape(s, { size: 120 }) }); },
    () => { const items = [['square', 0], ['equilateral triangle', 0], ['rectangle', 1], ['isosceles triangle', 1], ['hexagon', 0], ['kite', 1], ['pentagon', 0], ['trapezium', 1]]; return Q.bins('Sort the polygons.', ['Regular', 'Irregular'], sample(items, 5).map(([s, b]) => [V.shape(s, { size: 64 }), b])); },
    () => { const n = pick(['pentagon', 'hexagon', 'octagon', 'square']), s = int(3, 12); return Q.either(`A regular ${n} has sides of ${s} cm. What is its perimeter?`, SIDES[n] * s, { unit: ' cm' }); },
    () => Q.match('Match the shape to its faces.', shuffle([['cube', '6 squares'], ['square-based pyramid', '1 square and 4 triangles'], ['triangular prism', '2 triangles and 3 rectangles'], ['cylinder', '2 circles and a curved face']]))
  ]);

  topic(Y, 'Shape & space', 'Reflection and translation', '🪞', 'A <b>reflection</b> flips a shape in a mirror line. A <b>translation</b> slides it. The shape stays the <b>same size and shape</b> — only its position changes.', V.coord([[1, 1, 'A'], [5, 1, "A'"]], 0, 6) + '<p>A has moved 4 right.</p>', [
    G.translate(0, 10),
    G.translate(0, 10),
    G.plot(0, 10),
    () => { const rows = 5, cols = 8, half = 4, pre = sample(range(0, rows * half - 1), int(5, 7)).map(i => Math.floor(i / half) * cols + (i % half)); return Q.shade('Reflect the shape in the mirror line.', rows, cols, { mode: 'exact', axis: 'v', pre, solution: pre.map(i => Math.floor(i / cols) * cols + (cols - 1 - (i % cols))) }); },
    () => { const x = int(1, 4), y = int(1, 9); return Q.plot(`Reflect the point (${x}, ${y}) in the mirror line <b>x = 5</b>. Plot its image.`, 0, 10, [[10 - x, y]], { given: [[x, y]], hint: 'The image is the same distance from the mirror line, on the other side.' }); },
    () => { const x = int(1, 5), y = int(1, 5), dx = int(1, 4), dy = int(1, 4); return Q.fill(`A point moves from (${x}, ${y}) to (${x + dx}, ${y + dy}). Describe the translation.`, '__ right and __ up', [dx, dy]); }
  ]);

  topic(Y, 'Data', 'Line graphs and tables', '📈', 'A <b>line graph</b> shows how something changes over time. To compare two points, read both values and find the <b>difference</b>.', V.line(['Mon', 'Tue', 'Wed', 'Thu'], [12, 18, 15, 21], 25, 5, { title: 'Temperature (°C)' }), [
    G.chartRead('line', 5, { n: 6, top: 50, unit: '°C', labels: ['6am', '9am', '12pm', '3pm', '6pm', '9pm'] }),
    G.chartRead('line', 10, { n: 6, top: 100, unit: ' cm', labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'] }),
    G.chartRead('line', 2, { n: 5, top: 20, unit: ' km', labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] }),
    G.chartRead('bar', 20, { n: 5, top: 200 }),
    G.barDraw(10, { n: 4, top: 100 }),
    () => { const d = dataset(5, 12, 95, 1); return Q.either('What is the <b>total</b> of all the values in the table?', sum(d.values), { visual: V.table(['', d.title || 'Number'], d.labels.map((l, k) => [l, d.values[k]])) }); },
    () => { const d = dataset(5, 12, 95, 1), mx = Math.max(...d.values), mn = Math.min(...d.values); return Q.either('What is the difference between the <b>largest</b> and <b>smallest</b> values?', mx - mn, { visual: V.table(['', d.title || 'Number'], d.labels.map((l, k) => [l, d.values[k]])) }); }
  ]);
})();
