'use strict';
/* Year 6 topics */
(() => {
  const Y = 6;
  const simp = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : n > d ? mixed(Math.floor(n / d), n % d, d) : fr(n, d); };
  const frac = (n, d) => { const g = gcd(n, d); return fr(n / g, d / g); };
  const tbl = (d) => V.table(['', d.title || 'Number'], d.labels.map((l, k) => [l, d.values[k]]));
  const dp2 = x => rd(x).toFixed(2);

  topic(Y, 'Number', 'Place value to 10,000,000', '🌋', 'Seven-digit numbers have <b>millions</b>. Read them in groups: 4,306,215 is "four million, three hundred and six thousand, two hundred and fifteen".', big('4,306,215'), [
    G.digitValue(1000000, 9999999),
    G.compare(() => int(100000, 9999999)),
    G.order(() => int(100000, 9999999), 4),
    G.round(1000001, 9999999, [1000000, 100000]),
    G.round(100001, 9999999, [1000, 10000]),
    G.seq(() => int(1, 50) * 100000, () => pick([1000000, 500000, 250000])),
    () => { const n = int(1000000, 8999999), p = pick([1000, 10000, 100000, 1000000]), more = bool(); return Q.either(`What is <b>${fmt(p)} ${more ? 'more' : 'less'}</b> than ${fmt(n)}?`, more ? n + p : n - p); },
    () => { const m = int(1, 9), h = int(1, 9); return Q.fill('Type the number in digits.', `${m}.${h} million = __`, [m * 1000000 + h * 100000]); }
  ]);

  topic(Y, 'Number', 'Negative numbers in context', '🌡️', 'Use negative numbers for temperatures, money owed and depths. To find an <b>interval across zero</b>, add the distance to zero on each side.', big('−8°C → 5°C is a rise of 13°C'), [
    () => { const a = int(-15, -1), b = int(1, 15); return Q.either(`The temperature rises from ${fmt(a)}°C to ${b}°C. By how many degrees does it rise?`, b - a, { unit: '°C' }); },
    () => { const a = int(1, 12), d = int(a + 1, a + 15); return Q.either(`The temperature is ${a}°C. It falls by ${d}°C. What is the new temperature?`, a - d, { unit: '°C', min: -40 }); },
    () => { const a = int(-20, -2), b = int(a + 1, -1); return Q.either(`What is the difference between ${fmt(a)} and ${fmt(b)}?`, b - a); },
    () => { const a = int(-12, -1), b = int(2, 12); return Q.either(`${fmt(a)} − ${b} = ?`, a - b, { min: -40 }); },
    G.order(() => rd(int(-50, 50) / 10, 1), 5, x => fmt(x)),
    G.seq(() => int(8, 20), () => -pick([6, 7, 8, 9]), { min: -60 }),
    G.story((n) => { const a = int(5, 30), b = int(a + 5, a + 40); return [`${n} has £${a} in the bank and spends £${b}. What is the balance now?`, a - b, { pre: '£', min: -60 }]; }),
    () => { const v = int(-9, 9) * 5; return numline(-50, 50, 5, v, 2); }
  ]);

  topic(Y, 'Calculating', 'Long multiplication and division', '🧮', 'Multiply 4-digit numbers by 2-digit numbers with <b>long multiplication</b>. For long division, use multiples of the divisor to help. Remainders can be written as a <b>fraction or decimal</b>.', V.col(2341, 27, '×'), [
    G.col(1001, 4999, '×', { lo2: 12, hi2: 49 }),
    G.col(201, 999, '×', { lo2: 21, hi2: 89 }),
    () => { const b = int(11, 29), q = int(12, 99); return Q.ask(`${fmt(q * b)} ÷ ${b} = ?`, q, { hint: `Write out the multiples of ${b} on the scratch pad ✏️ to help.` }); },
    () => { const b = int(11, 25), q = int(12, 60), r = int(1, b - 1); return Q.fill(`Work out ${fmt(q * b + r)} ÷ ${b}.`, '__ remainder __', [q, r]); },
    () => { const b = pick([2, 4, 5]), q = int(11, 99), r = int(1, b - 1); return Q.either(`Write ${q * b + r} ÷ ${b} as a decimal.`, rd(q + r / b), { dp: 2 }); },
    () => { const a = int(21, 79), b = int(21, 79), e = Math.round(a / 10) * Math.round(b / 10) * 100; return Q.mc(`Which is the best estimate for ${a} × ${b}?`, fmt(e), [fmt(e * 10), fmt(e / 10), fmt(e + 3000)]); },
    G.story((n) => { const b = pick([12, 15, 16, 24]), q = int(11, 40), r = int(1, b - 1); return [`${fmt(q * b + r)} eggs are packed into trays of ${b}. How many <b>full</b> trays are there?`, q]; })
  ]);

  topic(Y, 'Calculating', 'Order of operations (BIDMAS)', '🧩', '<b>B</b>rackets first, then <b>I</b>ndices (powers), then <b>D</b>ivision and <b>M</b>ultiplication, then <b>A</b>ddition and <b>S</b>ubtraction.', big('3 + 4 × 5 = 3 + 20 = 23'), [
    () => { const a = int(2, 9), b = int(2, 9), c = int(2, 9); return Q.either('Work it out.', a + b * c, { visual: big(`${a} + ${b} × ${c}`), wrongs: [(a + b) * c], hint: 'Multiply before you add.' }); },
    () => { const a = int(2, 9), b = int(2, 9), c = int(2, 9); return Q.either('Work it out.', (a + b) * c, { visual: big(`(${a} + ${b}) × ${c}`), wrongs: [a + b * c], hint: 'Brackets first.' }); },
    () => { const c = int(2, 6), b = c * int(2, 6), a = int(b / c + 2, 30); return Q.either('Work it out.', a - b / c, { visual: big(`${a} − ${b} ÷ ${c}`), wrongs: [Math.round((a - b) / c)] }); },
    () => { const a = int(2, 6), b = int(2, 9), c = int(1, 9); return Q.either('Work it out.', a * a + b - c, { visual: big(`${a}² + ${b} − ${c}`), min: -5 }); },
    () => { const a = int(2, 5), b = int(2, 6), c = int(2, 5), d = int(2, 6); return Q.either('Work it out.', a * b + c * d, { visual: big(`${a} × ${b} + ${c} × ${d}`) }); },
    () => { const a = int(2, 6), b = int(2, 6), c = int(2, 5), r = (a + b) * c; return Q.slots('Drag in the brackets or leave the plain tiles to make it true.', `[] + ${b} [] × ${c} = ${r}`, [`(${a}`, `${a}`, ')', '·'], [`(${a}`, ')'], { keep: false }); },
    () => { const a = int(10, 20), b = int(2, 5), c = int(1, 4); return Q.tf(`${a} − (${b} + ${c}) = ${a} − ${b} + ${c}`, false, { hint: 'Work out each side.' }); }
  ]);

  topic(Y, 'Calculating', 'Factors, multiples and primes', '💎', 'The <b>highest common factor (HCF)</b> is the biggest number that divides into both. The <b>lowest common multiple (LCM)</b> is the smallest number in both times tables. Every number can be written as a product of <b>prime factors</b>.', big('60 = 2 × 2 × 3 × 5'), [
    () => { const g = int(2, 9), [a, b] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6]]); return Q.either(`What is the <b>highest common factor</b> of ${a * g} and ${b * g}?`, g); },
    () => { const a = pick([4, 6, 8, 9, 10, 12]), b = pick([3, 5, 6, 8, 15].filter(x => x !== a)); return Q.either(`What is the <b>lowest common multiple</b> of ${a} and ${b}?`, lcm(a, b), { hint: `List the multiples of ${Math.max(a, b)}.` }); },
    () => { const ps = [pick([2, 3]), pick([2, 3, 5]), pick([3, 5, 7])].sort((x, y) => x - y), n = ps[0] * ps[1] * ps[2]; return Q.fill(`Write ${n} as a product of prime factors, smallest first.`, `${n} = __ × __ × __`, ps); },
    () => { const p = pick(range(50, 100).filter(isPrime)); return Q.mc('Which number is prime?', p, sample(range(50, 100).filter(x => !isPrime(x) && x % 2 && x % 5), 3)); },
    () => { const a = pick([12, 18, 20, 24, 30]), b = pick([16, 27, 28, 36, 40, 45]), c = factors(a).filter(x => b % x === 0); return Q.fill(`List all the common factors of ${a} and ${b}, smallest first.`, c.map(() => '__').join(', '), c); },
    G.story(() => { const a = pick([4, 6, 8]), b = pick([5, 9, 10]); return [`One lighthouse flashes every ${a} seconds, another every ${b} seconds. They flash together now. After how many seconds will they next flash together?`, lcm(a, b), { unit: ' seconds' }]; })
  ]);

  topic(Y, 'Calculating', 'Multi-step problems', '🗺️', 'Read the problem carefully. Decide <b>which operations</b> you need and in <b>what order</b>. Estimate first, then check your answer makes sense.', '<p>🧠 Read → 📝 Plan → 🧮 Calculate → ✅ Check</p>', [
    G.story((n) => { const p = int(3, 9), k = int(3, 8), note = pick([50, 100]); return [`${n} buys ${k} tickets at £${p} each and pays with a £${note} note. How much change?`, note - p * k, { pre: '£' }]; }),
    G.story((n, m) => { const a = int(120, 480), b = int(60, a - 20); return [`${n} has ${a} stickers. ${m} has ${b} fewer. How many do they have altogether?`, 2 * a - b]; }),
    G.story((n) => { const c = int(24, 32), k = int(4, 8), g = pick([4, 6, 8]); const t = c * k; return [`A school has ${k} classes of ${c} pupils. They sit in rows of ${g}. How many <b>full</b> rows?`, Math.floor(t / g)]; }),
    G.story((n) => { const a = int(12, 35) * 10, b = int(3, 9) * 5; return [`A lorry carries ${a} boxes. Each box weighs ${b} kg. The lorry itself weighs 3,500 kg. What is the total mass?`, a * b + 3500, { unit: ' kg' }]; }),
    G.story((n) => { const k = int(3, 6), p = int(12, 45) * 5; return [`${k} friends share a bill of £${rd(k * p / 100).toFixed(2)} equally. How much does each pay?`, rd(p / 100), { pre: '£', dp: 2 }]; }),
    G.story((n) => { const a = int(3, 8), b = int(2, 6), pa = int(2, 5) * 10 + 5, pb = int(11, 19) * 10; return [`${n} buys ${a} pens at ${pa}p each and ${b} books at ${money(pb)} each. What is the total cost in pence?`, a * pa + b * pb, { unit: 'p' }]; })
  ]);

  topic(Y, 'Fractions', 'Simplifying and comparing fractions', '⚖️', 'To <b>simplify</b>, divide the top and bottom by a common factor. To <b>compare</b> fractions, change them so they have the same denominator.', `<p>${fr(12, 18)} = ${fr(2, 3)} (÷ 6)</p>`, [
    () => { const d = pick([3, 4, 5, 7, 8, 9]), n = pick(range(1, d - 1).filter(x => gcd(x, d) === 1)), k = int(2, 6); return Q.mc(`Simplify ${fr(n * k, d * k)}.`, fr(n, d), [fr(n + 1, d + 1), fr(n, d + 1), fr(n * k, d)]); },
    () => { const d = pick([3, 4, 5, 6, 8]), n = pick(range(1, d - 1).filter(x => gcd(x, d) === 1)), k = int(2, 9); return Q.ask('Find the missing numerator.', n * k, { tpl: `${fr(n, d)} = <span class="mixed">__ <small>out of ${d * k}</small></span>` }); },
    () => { const [a, b] = sample([[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [7, 10], [5, 8], [4, 9], [1, 3], [2, 5]], 2), big1 = a[0] / a[1] > b[0] / b[1] ? a : b; return Q.mc('Which fraction is <b>larger</b>?', fr(...big1), [fr(...(big1 === a ? b : a))], { hint: `Change both to a denominator of ${lcm(a[1], b[1])}.` }); },
    () => { const fs = sample([[1, 2], [2, 3], [3, 4], [1, 4], [5, 6], [1, 3], [5, 12], [7, 12], [1, 6], [11, 12]], 4).sort((x, y) => x[0] / x[1] - y[0] / y[1]); return Q.order('Order the fractions.', fs.map(f => fr(...f)), { hint: 'Change them all to twelfths.' }); },
    () => { const d = pick([4, 6, 8, 10, 12]), n = d / 2, k = bool(); const m = k ? n : pick(range(1, d - 1).filter(x => x !== n)); return Q.tf(`${fr(m, d)} is equal to ${fr(1, 2)}.`, k); },
    () => { const sets = sample([[1, 2], [1, 3], [3, 4], [2, 5], [1, 4], [2, 3]], 3); return Q.match('Match the equivalent fractions.', sets.map(([n, d]) => { const k = int(2, 5); return [fr(n * k, d * k), fr(n, d)]; })); }
  ]);

  topic(Y, 'Fractions', 'Calculating with fractions', '🍕', '<b>Add or subtract</b>: make the denominators the same first. <b>Multiply</b>: top × top and bottom × bottom. <b>Divide by a whole number</b>: multiply the denominator.', `<p>${fr(1, 2)} + ${fr(1, 3)} = ${fr(3, 6)} + ${fr(2, 6)} = ${fr(5, 6)}</p>`, [
    () => { const [b, d] = pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7]]), a = int(1, b - 1), c = int(1, d - 1), n = a * d + c * b; return Q.mc(`${fr(a, b)} + ${fr(c, d)} = ?`, simp(n, b * d), [fr(a + c, b + d), simp(n + 1, b * d), simp(a + c, b * d)]); },
    () => { const [b, d] = pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5]]), a = b - 1, c = 1, n = a * d - c * b; return Q.mc(`${fr(a, b)} − ${fr(c, d)} = ?`, simp(n, b * d), [fr(a - c || 1, Math.abs(b - d) + 7), simp(n + 1, b * d), simp(n + b, b * d + 1)]); },
    () => { const b = pick([2, 3, 4, 5]), d = pick([3, 5, 7]), a = int(1, b - 1), c = int(1, d - 1); return Q.mc(`${fr(a, b)} × ${fr(c, d)} = ?`, simp(a * c, b * d), [simp(a * d + c * b, b * d), simp(a + c, b * d), simp(a * c + 1, b * d + 1)]); },
    () => { const d = pick([2, 3, 4, 5]), n = int(1, d - 1), k = int(2, 5); return Q.mc(`${fr(n, d)} ÷ ${k} = ?`, simp(n, d * k), [simp(n * k, d), fr(n, d + k), simp(n + 1, d * k + 1)], { hint: 'Sharing makes each part smaller: multiply the denominator.' }); },
    () => { const d = pick([3, 4, 5, 8]), n = int(2, d - 1), q = int(3, 12); return Q.either(`Find ${fr(n, d)} of ${q * d}.`, n * q, { hint: `Divide by ${d}, then multiply by ${n}.` }); },
    () => { const d = pick([4, 5, 6]), a = int(1, d - 1), b = int(1, d - 1), w1 = int(1, 3), w2 = int(1, 3); return Q.mc(`${mixed(w1, a, d)} + ${mixed(w2, b, d)} = ?`, simp((w1 + w2) * d + a + b, d), [simp((w1 + w2 + 1) * d + a + b, d), simp((w1 + w2) * d + a + b + 1, d), fr(a + b, 2 * d)]); }
  ]);

  topic(Y, 'Fractions', 'Decimals', '🔹', 'Multiply and divide decimals just like whole numbers, then put the decimal point back in the right place. <b>Estimate</b> first to check.', big('0.6 × 7 = 4.2') + big('4.8 ÷ 4 = 1.2'), [
    () => { const a = int(2, 9), b = int(2, 9); return Q.either(`${rd(a / 10)} × ${b} = ?`, rd(a * b / 10), { dp: 1 }); },
    () => { const a = int(11, 99), b = int(2, 9); return Q.either(`${dp2(a / 100)} × ${b} = ?`, rd(a * b / 100), { dp: 2 }); },
    () => { const b = int(2, 9), q = int(11, 99); return Q.either(`${rd(q * b / 10)} ÷ ${b} = ?`, rd(q / 10), { dp: 1 }); },
    () => { const n = int(1001, 9999), k = pick([10, 100, 1000]); return Q.either(`${fmt(n)} ÷ ${fmt(k)} = ?`, rd(n / k, 3), { dp: 3 }); },
    G.round(1, 99, [0.01], { dp: 3 }),
    G.order(() => int(1, 2999) / 1000, 4, x => String(rd(x, 3))),
    () => { const a = int(101, 999), b = int(11, 99); return Q.either(`${rd(a / 10)} − ${dp2(b / 100)} = ?`, rd(a / 10 - b / 100), { dp: 2, hint: 'Line up the decimal points and fill gaps with zeros.' }); },
    G.story((n) => { const p = int(115, 495), k = int(3, 8); return [`One comic costs £${dp2(p / 100)}. How much do ${k} comics cost?`, rd(p * k / 100), { pre: '£', dp: 2 }]; })
  ]);

  topic(Y, 'Fractions', 'Fractions, decimals and percentages', '🔁', 'Fractions, decimals and percentages are three ways to show the <b>same amount</b>. To change a fraction to a decimal, <b>divide</b> the top by the bottom.', V.table(['Fraction', 'Decimal', 'Percentage'], [[fr(1, 2), '0.5', '50%'], [fr(1, 4), '0.25', '25%'], [fr(3, 4), '0.75', '75%'], [fr(1, 5), '0.2', '20%'], [fr(1, 8), '0.125', '12.5%']]), [
    () => Q.match('Match the fraction to its decimal.', sample([[fr(1, 2), '0.5'], [fr(1, 4), '0.25'], [fr(3, 4), '0.75'], [fr(1, 5), '0.2'], [fr(3, 5), '0.6'], [fr(1, 8), '0.125'], [fr(3, 10), '0.3'], [fr(1, 20), '0.05']], 4)),
    () => Q.match('Match the decimal to its percentage.', distinct(() => int(1, 99), 4).map(n => [dp2(n / 100), n + '%'])),
    () => { const d = pick([4, 5, 8, 20, 25, 50]), n = int(1, d - 1); return Q.either(`Write ${fr(n, d)} as a decimal.`, rd(n / d, 3), { dp: 3, hint: `Work out ${n} ÷ ${d}.` }); },
    () => { const d = pick([4, 5, 10, 20, 25, 50]), n = int(1, d - 1); return Q.either(`Write ${fr(n, d)} as a percentage.`, n * 100 / d, { unit: '%' }); },
    () => { const p = pick([5, 15, 30, 35, 45, 60, 65, 80, 85, 12, 24, 48]); return Q.mc(`Write ${p}% as a fraction in its simplest form.`, frac(p, 100), [fr(p, 10), frac(p + 10, 100), fr(1, p)]); },
    () => { const set = shuffle([[fr(2, 5), 0.4], ['0.45', 0.45], ['35%', 0.35], [fr(1, 2), 0.5], ['0.3', 0.3], ['42%', 0.42], [fr(3, 10) + ' ', 0.3001], [fr(1, 4), 0.25]]).slice(0, 4).sort((a, b) => a[1] - b[1]); return Q.order('Order from smallest to largest.', set.map(s => s[0]), { hint: 'Change them all to decimals.' }); },
    () => { const n = int(1, 99); return Q.fill('Complete the equivalents.', `${fr(n, 100)} = __ = __%`, [rd(n / 100), n]); }
  ]);

  topic(Y, 'Fractions', 'Percentages of amounts', '🏷️', 'Find <b>10%</b> by dividing by 10 and <b>1%</b> by dividing by 100. Build other percentages from these: 35% = 3 × 10% + half of 10%.', big('15% of 80 = 8 + 4 = 12'), [
    () => { const p = pick([10, 20, 30, 40, 60, 70, 90]), n = int(2, 40) * 10; return Q.either(`Find ${p}% of ${n}.`, n * p / 100, { hint: 'Find 10% first.' }); },
    () => { const p = pick([5, 15, 35, 45]), n = int(1, 20) * 20; return Q.either(`Find ${p}% of ${n}.`, n * p / 100, { hint: '5% is half of 10%.' }); },
    () => { const p = int(1, 9), n = int(2, 9) * 100; return Q.either(`Find ${p}% of ${n}.`, n * p / 100, { hint: 'Find 1% first.' }); },
    G.story(() => { const p = pick([10, 20, 25, 50]), n = int(2, 20) * 4; return [`A coat costs £${n}. It is reduced by ${p}% in a sale. What is the sale price?`, n - n * p / 100, { pre: '£', dp: 2 }]; }),
    G.story((n) => { const t = pick([20, 25, 40, 50]), s = int(1, t - 1); return [`${n} scores ${s} out of ${t} in a test. What is that as a percentage?`, s * 100 / t, { unit: '%' }]; }),
    () => { const n = int(2, 12) * 20; const a = pick([[25, 20], [50, 40], [10, 5], [75, 70]]); return Q.mc(`Which is bigger?`, `${a[0]}% of ${n}`, [`${a[1]}% of ${n}`], {}); },
    () => { const p = pick([10, 20, 25, 50]), w = int(2, 15) * (100 / p > 5 ? 10 : 2), part = w * p / 100; return Q.ask(`${p}% of a number is ${part}. What is the number?`, w); }
  ]);

  topic(Y, 'Patterns', 'Ratio and proportion', '🎨', 'A <b>ratio</b> compares parts: 2 red for every 3 blue is <b>2 : 3</b>. To share in a ratio, add the parts, divide, then multiply. A <b>scale factor</b> tells you how many times bigger a shape gets.', V.row(['🔴', '🔴', '🔵', '🔵', '🔵']) + '<p>red : blue = 2 : 3</p>', [
    () => { const a = int(1, 6), b = int(1, 6); return Q.fill('Write the ratio of apples to bananas.', '🍎 : 🍌 = __ : __', [a, b], { visual: V.row([...Array(a).fill('🍎'), ...Array(b).fill('🍌')]) }); },
    () => { const [a, b] = pick([[1, 2], [2, 3], [3, 4], [1, 4], [3, 5], [2, 5]]), k = int(2, 7); return Q.mc(`Simplify the ratio ${a * k} : ${b * k}.`, `${a} : ${b}`, [`${b} : ${a}`, `${a + 1} : ${b + 1}`, `${a} : ${b + 1}`]); },
    G.story((n) => { const a = int(2, 5), b = int(2, 5), k = int(3, 9); return [`A recipe uses ${a} cups of flour for every ${b} cups of milk. ${n} uses ${a * k} cups of flour. How many cups of milk are needed?`, b * k]; }),
    G.story((n, m) => { const a = int(1, 4), b = int(1, 5), k = int(2, 12); return [`${n} and ${m} share £${(a + b) * k} in the ratio ${a} : ${b}. How much does ${n} get?`, a * k, { pre: '£', hint: `There are ${a + b} parts altogether.` }]; }),
    () => { const w = int(2, 9), h = int(2, 9), k = int(2, 5); return Q.fill(`A ${w} cm by ${h} cm rectangle is enlarged by scale factor ${k}. What are its new sides?`, '__ cm by __ cm', [w * k, h * k]); },
    G.story(() => { const k = int(3, 6), p = int(12, 45), j = int(7, 12); return [`${k} pencils cost ${k * p}p. How much do ${j} pencils cost?`, j * p, { unit: 'p', hint: 'Find the cost of one first.' }]; }),
    () => { const s = pick([50, 100, 1000]), n = int(2, 12); return Q.either(`A map has a scale of 1 cm : ${s} m. How far is ${n} cm on the map in real life?`, n * s, { unit: ' m' }); }
  ]);

  topic(Y, 'Patterns', 'Algebra', '🔤', 'Use letters for unknown numbers. A <b>formula</b> is a rule written with letters. The <b>nth term</b> describes any term of a sequence: for 5, 8, 11, 14… it is <b>3n + 2</b>.', big('2a + 3 = 11 → a = 4'), [
    () => { const a = int(2, 9), x = int(2, 12), b = int(1, 15); return Q.either('Solve the equation.', x, { pre: 'x = ', visual: big(`${a}x + ${b} = ${a * x + b}`), hint: `Take away ${b} first, then divide by ${a}.` }); },
    () => { const a = int(2, 9), x = int(3, 12), b = int(1, a * x - 1); return Q.ask('Solve the equation.', x, { pre: 'y = ', visual: big(`${a}y − ${b} = ${a * x - b}`) }); },
    () => { const a = int(2, 6), b = int(2, 9), p = int(2, 9), q = int(2, 9); return Q.either(`If <b>a = ${p}</b> and <b>b = ${q}</b>, find ${a}a + ${b}b.`, a * p + b * q); },
    () => { const a = int(2, 9), b = int(1, 9), n = pick([10, 20, 50, 100]); return Q.either(`The nth term of a sequence is <b>${a}n + ${b}</b>. What is the ${n}th term?`, a * n + b); },
    () => { const a = int(2, 7), b = int(1, 6); return Q.mc('What is the nth term of this sequence?', `${a}n + ${b}`, [`${b}n + ${a}`, `n + ${a}`, `${a}n − ${b}`, `${a + b}n`], { visual: big(ar(a + b, a, 5).join(', ')), hint: `It goes up in ${a}s, so it starts with ${a}n.` }); },
    () => { const x = int(1, 9), y = int(1, 9); return Q.fill(`Find the two numbers.`, 'a = __ and b = __', [Math.max(x, y) + 0, Math.min(x, y)], { visual: big(`a + b = ${x + y}`) + big(`a − b = ${Math.abs(x - y)}`) }); },
    () => { const w = int(3, 12), l = int(w + 1, 20); return Q.either(`Use the formula <b>P = 2(l + w)</b> to find P when l = ${l} and w = ${w}.`, 2 * (l + w)); },
    () => { const a = int(2, 5), b = int(2, 9); return Q.mc(`Simplify ${a}n + ${b}n.`, `${a + b}n`, [`${a * b}n`, `${a + b}n²`, `${a}${b}n`]); }
  ]);

  topic(Y, 'Measures', 'Converting units', '⚖️', 'Use decimals up to 3 places to convert: 1,250 m = 1.25 km. <b>5 miles ≈ 8 km</b>, so multiply miles by 8 and divide by 5 to get kilometres.', big('5 miles ≈ 8 km'), [
    G.convert([['km', 'm', 1000, 9], ['kg', 'g', 1000, 9], ['l', 'ml', 1000, 9]], { dp: 3 }),
    G.convert([['m', 'cm', 100, 9], ['cm', 'mm', 10, 30]], { dp: 2 }),
    () => { const n = int(1, 12) * 5; return Q.either(`5 miles ≈ 8 km. About how many kilometres is ${n} miles?`, n * 8 / 5, { unit: ' km' }); },
    () => { const n = int(1, 12) * 8; return Q.either(`5 miles ≈ 8 km. About how many miles is ${n} km?`, n * 5 / 8, { unit: ' miles' }); },
    () => { const g = int(1001, 9999); return Q.ask(`Write ${fmt(g)} g in kilograms.`, rd(g / 1000, 3), { unit: ' kg' }); },
    G.convert([['hours', 'minutes', 60, 12], ['minutes', 'seconds', 60, 12], ['weeks', 'days', 7, 12], ['years', 'months', 12, 9]]),
    G.story((n) => { const k = int(3, 8), ml = int(15, 45) * 10; return [`${n} pours ${k} glasses of ${ml} ml from a 3 litre jug. How much is left, in ml?`, 3000 - k * ml, { unit: ' ml' }]; })
  ]);

  topic(Y, 'Measures', 'Area and volume', '📐', '<b>Triangle</b>: area = ½ × base × height. <b>Parallelogram</b>: area = base × height. <b>Cuboid</b>: volume = length × width × height.', V.tri(8, 5, { unit: 'cm' }) + '<p>Area = ½ × 8 × 5 = 20 cm²</p>', [
    () => { const b = int(2, 10) * 2, h = int(3, 12); return Q.either('Find the <b>area</b> of the triangle.', b * h / 2, { unit: ' cm²', visual: V.tri(b, h, { unit: 'cm' }), wrongs: [b * h], hint: '½ × base × height' }); },
    () => { const b = int(3, 12), h = int(1, 6) * 2; return Q.either('Find the <b>area</b> of the right-angled triangle.', b * h / 2, { unit: ' cm²', visual: V.tri(b, h, { right: true, unit: 'cm' }), wrongs: [b * h] }); },
    () => { const b = int(4, 14), h = int(3, 10); return Q.either('Find the <b>area</b> of the parallelogram.', b * h, { unit: ' cm²', visual: V.para(b, h), hint: 'base × height (the height is straight up, not the sloping side).' }); },
    () => { const l = int(3, 12), w = int(2, 8), h = int(2, 8); return Q.either('Find the <b>volume</b> of the cuboid.', l * w * h, { unit: ' cm³', visual: `<p>${l} cm × ${w} cm × ${h} cm</p>` + V.cuboid(Math.min(l, 5), Math.min(w, 4), Math.min(h, 4)).replace(/^/, '') }); },
    () => { const l = int(3, 10), w = int(2, 6), h = int(2, 6); return Q.ask(`A cuboid has volume ${l * w * h} cm³. It is ${l} cm long and ${w} cm wide. How tall is it?`, h, { unit: ' cm' }); },
    () => { const s = int(2, 6); return Q.either(`What is the volume of a cube with ${s} cm edges?`, s ** 3, { unit: ' cm³' }); },
    () => { const [a, p1, p2] = pick([[12, [3, 4], [2, 6]], [16, [4, 4], [2, 8]], [24, [4, 6], [3, 8]], [36, [6, 6], [4, 9]]]); return Q.tf(`A ${p1[0]} × ${p1[1]} rectangle and a ${p2[0]} × ${p2[1]} rectangle have the same area and the same perimeter.`, false, { hint: `Both have area ${a}. Now check the perimeters.` }); }
  ]);

  topic(Y, 'Shape & space', 'Angles in shapes', '🔺', 'Angles in a <b>triangle</b> add up to <b>180°</b>. Angles in a <b>quadrilateral</b> add up to <b>360°</b>. <b>Vertically opposite</b> angles (where two lines cross) are equal.', V.shape('scalene triangle', { size: 120 }) + '<p>a + b + c = 180°</p>', [
    () => { const a = int(4, 16) * 5, b = int(4, 150 / 5 - a / 5) * 5; return Q.either(`Two angles of a triangle are ${a}° and ${b}°. Find the third.`, 180 - a - b, { unit: '°' }); },
    () => { const a = int(10, 22) * 5, b = int(10, 20) * 5, c = int(10, 20) * 5; return Q.either(`Three angles of a quadrilateral are ${a}°, ${b}° and ${c}°. Find the fourth.`, 360 - a - b - c, { unit: '°' }); },
    () => { const a = int(11, 39) * 2; return Q.either(`An isosceles triangle has two equal angles of ${a}°. What is the third angle?`, 180 - 2 * a, { unit: '°', visual: V.shape('isosceles triangle', { size: 110 }) }); },
    () => { const a = int(25, 155); return Q.either(`Two straight lines cross. One angle is ${a}°. What is the angle <b>vertically opposite</b> it?`, a, { unit: '°', wrongs: [180 - a, 360 - a, 90] }); },
    () => { const a = int(25, 155); return Q.either(`Two straight lines cross. One angle is ${a}°. What is the angle <b>next to</b> it?`, 180 - a, { unit: '°', wrongs: [a, 360 - a] }); },
    () => Q.mc('What is each angle in an equilateral triangle?', '60°', ['90°', '45°', '180°']),
    () => { const d = int(4, 34) * 5; return Q.angle(`Draw an angle of <b>${d}°</b>.`, d); },
    () => { const n = pick([5, 6, 8]), nm = { 5: 'pentagon', 6: 'hexagon', 8: 'octagon' }[n]; return Q.either(`The angles inside a ${nm} add up to ${(n - 2) * 180}°. How big is each angle of a <b>regular</b> ${nm}?`, (n - 2) * 180 / n, { unit: '°', visual: V.shape(nm, { size: 110 }) }); }
  ]);

  topic(Y, 'Shape & space', 'Circles', '⭕', 'The <b>radius</b> goes from the centre to the edge. The <b>diameter</b> goes right across through the centre: <b>d = 2 × r</b>. The <b>circumference</b> is the distance all the way round.', V.circle('radius') + V.circle('diameter'), [
    () => { const p = pick(['radius', 'diameter', 'circumference', 'centre']); return Q.mc('Which part of the circle is shown in colour?', p, ['radius', 'diameter', 'circumference', 'centre'].filter(x => x !== p), { visual: V.circle(p) }); },
    () => { const r = int(2, 45); return Q.either(`A circle has a radius of ${r} cm. What is its diameter?`, 2 * r, { unit: ' cm' }); },
    () => { const r = int(3, 90) / 2; return Q.either(`A circle has a diameter of ${2 * r} cm. What is its radius?`, r, { unit: ' cm', dp: 1 }); },
    () => Q.match('Match the word to its meaning.', shuffle([['radius', 'centre to edge'], ['diameter', 'edge to edge through the centre'], ['circumference', 'distance around the circle']])),
    G.story(() => { const r = int(3, 9), k = int(2, 5); return [`${k} circles of radius ${r} cm are placed side by side in a row, touching. How long is the row?`, 2 * r * k, { unit: ' cm' }]; }),
    () => { const r = int(2, 9); return Q.tf(`A circle with radius ${r} cm fits exactly inside a square with sides of ${2 * r} cm.`, true); }
  ]);

  topic(Y, 'Shape & space', 'Coordinates in four quadrants', '🧭', 'The axes cross at the <b>origin (0, 0)</b>. Left of it, x is negative; below it, y is negative. Still read <b>along first, then up or down</b>.', V.coord([[-3, 2, 'A'], [2, -3, 'B']], -5, 5) + '<p>A is (−3, 2). B is (2, −3).</p>', [
    G.plot(-5, 5),
    G.readCoord(-5, 5),
    G.translate(-5, 5),
    () => { const x = int(1, 5) * pick([1, -1]), y = int(1, 5) * pick([1, -1]), ax = pick(['x', 'y']); return Q.plot(`Reflect the point (${fmt(x)}, ${fmt(y)}) in the <b>${ax}-axis</b>.`, -5, 5, [ax === 'x' ? [x, -y] : [-x, y]], { given: [[x, y]], hint: ax === 'x' ? 'The x-axis is the horizontal one. The point flips up or down.' : 'The y-axis is the vertical one. The point flips left or right.' }); },
    () => { const x = int(-4, 1), y = int(-4, 1), w = int(2, 4), h = int(2, 4); return Q.plot(`Three corners of a rectangle are shown. Plot the fourth.`, -5, 5, [[x + w, y + h]], { given: [[x, y], [x + w, y], [x, y + h]] }); },
    () => { const x = int(1, 5) * pick([1, -1]), y = int(1, 5) * pick([1, -1]), q = x > 0 ? (y > 0 ? 'top right' : 'bottom right') : (y > 0 ? 'top left' : 'bottom left'); return Q.mc(`In which quadrant is (${fmt(x)}, ${fmt(y)})?`, q, ['top right', 'bottom right', 'top left', 'bottom left'].filter(z => z !== q)); },
    () => { const x1 = int(-5, -1), x2 = int(1, 5), y = int(-4, 4); return Q.either(`How far apart are (${fmt(x1)}, ${fmt(y)}) and (${x2}, ${fmt(y)})?`, x2 - x1, { unit: ' units' }); }
  ]);

  topic(Y, 'Data', 'Pie charts', '🥧', 'A <b>pie chart</b> shows how a whole is shared out. Half the circle means half the total; a quarter of the circle means a quarter of the total.', V.pie(['Red', 'Blue', 'Green'], [50, 25, 25], { title: 'Favourite colour' }), [
    () => { const t = int(2, 12) * 8, L = sample(['Football', 'Rugby', 'Netball', 'Swimming', 'Cricket'], 3), v = [t / 2, t / 4, t / 4], i = int(0, 2); return Q.either(`${t} children chose a sport. How many chose <b>${L[i]}</b>?`, v[i], { visual: V.pie(L, v, { title: 'Favourite sport' }) }); },
    () => { const t = int(2, 10) * 8, L = sample(['Cat', 'Dog', 'Fish', 'Rabbit', 'Hamster'], 4), v = [t / 2, t / 4, t / 8, t / 8], i = int(0, 3); return Q.mc(`What fraction chose <b>${L[i]}</b>?`, frac(v[i], t), [fr(1, 2), fr(1, 4), fr(1, 8), fr(1, 3)], { visual: V.pie(L, v, { title: 'Favourite pet' }) }); },
    () => { const L = sample(['Walk', 'Car', 'Bus', 'Bike', 'Train'], 4), v = shuffle([40, 30, 20, 10]), i = v.indexOf(40); return Q.mc('Which is the <b>most popular</b>?', L[i], L.filter((x, k) => k !== i), { visual: V.pie(L, v, { title: 'How we travel to school' }) }); },
    () => { const p = pick([10, 20, 25, 50, 75]), t = int(2, 10) * 20; return Q.either(`A pie chart shows ${t} people. One slice is ${p}%. How many people is that?`, t * p / 100); },
    () => { const f = pick([[1, 2, 180], [1, 4, 90], [1, 3, 120], [1, 8, 45], [3, 4, 270], [1, 6, 60]]); return Q.either(`A slice of a pie chart is ${fr(f[0], f[1])} of the circle. What is its angle?`, f[2], { unit: '°', hint: 'A full circle is 360°.' }); },
    () => { const a = pick([90, 180, 45, 120, 60]), t = int(1, 6) * 360 / gcd(360, a) / (360 / a / gcd(360 / a, 1) > 0 ? 1 : 1); const tot = (360 / a) * int(2, 12); return Q.either(`A pie chart shows ${tot} pupils. One slice has an angle of ${a}°. How many pupils is that?`, tot * a / 360); }
  ]);

  topic(Y, 'Data', 'Mean, median, mode and range', '📊', '<b>Mean</b>: add them all up and divide by how many. <b>Median</b>: the middle value when in order. <b>Mode</b>: the most common. <b>Range</b>: largest − smallest.', big('3, 5, 5, 7, 10 → mean 6, median 5, mode 5, range 7'), [
    () => { const k = pick([4, 5]), m = int(4, 15), v = Array.from({ length: k - 1 }, () => int(Math.max(1, m - 4), m + 4)), last = m * k - sum(v); if (last < 1) return Q.either(`Find the <b>mean</b> of: ${[m - 1, m, m + 1].join(', ')}`, m); return Q.either(`Find the <b>mean</b> of: ${shuffle([...v, last]).join(', ')}`, m, { hint: `Add them up, then divide by ${k}.` }); },
    () => { const v = distinct(() => int(1, 30), pick([5, 7])); const s = [...v].sort((a, b) => a - b); return Q.either(`Find the <b>median</b> of: ${v.join(', ')}`, s[(s.length - 1) / 2], { hint: 'Put them in order first, then find the middle one.' }); },
    () => { const v = distinct(() => int(1, 20), 4), m = v[0]; return Q.either(`Find the <b>mode</b> of: ${shuffle([...v, m, m]).join(', ')}`, m, { wrongs: v.slice(1) }); },
    () => { const v = distinct(() => int(1, 60), 6); return Q.either(`Find the <b>range</b> of: ${v.join(', ')}`, Math.max(...v) - Math.min(...v)); },
    () => Q.match('Match each word to its meaning.', shuffle([['mean', 'total ÷ how many'], ['median', 'the middle value'], ['mode', 'the most common value'], ['range', 'largest − smallest']])),
    G.story((n) => { const k = 4, m = int(6, 14), v = [m - 2, m + 1, m + 3]; return [`${n}'s mean score over ${k} games is ${m}. The first three scores were ${v.join(', ')}. What was the fourth?`, m * k - sum(v), { hint: `The total must be ${m} × ${k}.` }]; }),
    () => { const d = dataset(5, 4, 20, 1), t = sum(d.values), r = (5 - t % 5) % 5; d.values[0] += r; return Q.either('Find the <b>mean</b> of the values in the table.', sum(d.values) / 5, { visual: tbl(d) }); }
  ]);

  topic(Y, 'Data', 'Probability', '🎲', '<b>Probability</b> is how likely something is, from <b>impossible</b> (0) to <b>certain</b> (1). With equally likely outcomes: probability = ways it can happen ÷ total outcomes.', V.row(['🔴', '🔴', '🔴', '🔵']) + `<p>P(red) = ${fr(3, 4)}</p>`, [
    () => { const r = int(1, 5), b = int(1, 5), t = r + b; return Q.mc('A counter is picked without looking. What is the probability it is <b>red</b>?', fr(r, t), [fr(b, t), fr(r, b === r ? t + 1 : b), fr(1, t), fr(1, 2)].filter(x => x !== fr(r, t)), { visual: V.row(shuffle([...Array(r).fill('🔴'), ...Array(b).fill('🔵')])) }); },
    () => { const e = pick([['an even number', 3], ['a 6', 1], ['a number less than 3', 2], ['a number greater than 1', 5], ['a prime number', 3]]); return Q.mc(`You roll a fair dice 🎲. What is the probability of rolling <b>${e[0]}</b>?`, fr(e[1], 6), [1, 2, 3, 4, 5].filter(x => x !== e[1]).map(x => fr(x, 6))); },
    () => { const items = [['Rolling a 7 on a normal dice', 0], ['The sun rising tomorrow', 2], ['Tossing a coin and getting heads', 1], ['Picking a red counter from a bag of only blue', 0], ['Rolling an odd number on a dice', 1], ['A week having 7 days', 2]]; return Q.bins('Sort the events.', ['Impossible', 'Even chance', 'Certain'], sample(items, 4)); },
    () => Q.order('Order from least likely to most likely.', ['impossible', 'unlikely', 'even chance', 'likely', 'certain'], { lo: 'least likely', hi: 'most likely' }),
    () => { const t = pick([4, 5, 8, 10]), n = int(1, t - 1); return Q.mc(`A spinner has ${t} equal sections. ${n} of them ${n === 1 ? 'is' : 'are'} green. What is the probability of <b>not</b> landing on green?`, fr(t - n, t), [fr(n, t === 2 * n ? t + 1 : t), fr(1, t), fr(t, n)].filter(x => x !== fr(t - n, t))); },
    () => { const r = int(1, 4), b = int(1, 4), g = int(1, 4), cols = [['red', r], ['blue', b], ['green', g]], mx = Math.max(r, b, g); if (cols.filter(c => c[1] === mx).length > 1) return Q.tf('If you toss a fair coin, heads and tails are equally likely.', true); const w = cols.find(c => c[1] === mx)[0]; return Q.mc('Which colour are you <b>most likely</b> to pick?', w, ['red', 'blue', 'green'].filter(x => x !== w), { visual: V.row(shuffle([...Array(r).fill('🔴'), ...Array(b).fill('🔵'), ...Array(g).fill('🟢')])) }); },
    () => { const t = pick([10, 20, 50]), n = int(1, 9) * t / 10; return Q.either(`The probability of winning a game is ${fr(n, t)}. Write this as a percentage.`, n * 100 / t, { unit: '%' }); }
  ]);
})();
