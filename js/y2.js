'use strict';
/* Year 2 topics */
(() => {
  const Y = 2;
  topic(Y, 'Number', 'Counting in steps', '🦘', 'We can count in steps of <b>2, 3, 5 and 10</b>, forwards or backwards. Each jump is the same size.', big('3, 6, 9, 12, 15…') + '<p>Counting in 3s: add 3 each time.</p>', [
    G.seq(() => pick([0, 3, 6]), 3),
    G.seq(() => int(0, 6) * 2, 2),
    G.seq(() => int(0, 8) * 5, 5),
    G.seq(() => int(1, 9), 10),
    G.seq(() => int(8, 12) * 5, -5, { min: 0 }),
    G.seqSlots(() => int(0, 4) * 3, 3),
    G.rule(() => int(0, 10), () => pick([2, 3, 5, 10]))
  ]);

  topic(Y, 'Number', 'Tens and ones', '🧱', 'A 2-digit number is made of <b>tens</b> and <b>ones</b>. In <b>47</b> the 4 means 4 tens (40) and the 7 means 7 ones.', V.base10(34) + big('34 = 30 + 4'), [
    G.base10(11, 99),
    G.partition(11, 99),
    G.digitValue(10, 99),
    () => { const t = int(1, 9), o = int(0, 9); return Q.either(`What number has <b>${t} tens</b> and <b>${o} ones</b>?`, t * 10 + o, { hint: `${t} tens are worth ${t * 10}.` }); },
    () => { const n = int(11, 99); return Q.fill('How many tens and ones?', `${n} = __ tens and __ ones`, [Math.floor(n / 10), n % 10], { visual: V.base10(n) }); },
    () => { const v = int(1, 9) * 10 + pick([0, 5]); return numline(0, 100, 5, v, 2); }
  ]);

  topic(Y, 'Number', 'Number words to 100', '🔤', 'Numbers bigger than 20 are written with a <b>tens word</b> and a <b>ones word</b>, joined by a hyphen: 46 is <b>forty-six</b>.', big('58 = fifty-eight'), [
    () => { const ns = distinct(() => int(21, 99), 4); return Q.match('Match the word to the number.', ns.map(n => [words(n), n])); },
    () => { const n = int(21, 99), rev = (n % 10) * 10 + Math.floor(n / 10); return Q.mc(`Which word says <b>${n}</b>?`, words(n), [words(rev === n ? n + 1 : rev), words(n + 10 > 99 ? n - 10 : n + 10), words(n - 1)]); },
    () => { const n = int(21, 100); return Q.ask(`Write <b>${words(n)}</b> using digits.`, n, { hint: 'The first word tells you the tens.' }); },
    () => { const n = int(21, 99); return Q.fill('Type the number word.', `${n} is __`, [[words(n), words(n).replace('-', ' ')]], { hint: 'Tens word, hyphen, ones word.' }); }
  ]);

  topic(Y, 'Number', 'Comparing and ordering to 100', '🐊', 'Look at the <b>tens</b> first. More tens means a bigger number. If the tens are the same, look at the <b>ones</b>.', big('63 &gt; 36') + '<p>6 tens is more than 3 tens.</p>', [
    G.compare(() => int(10, 100)),
    G.order(() => int(10, 100), 4),
    G.order(() => int(10, 100), 5),
    G.biggest(() => int(10, 100)),
    () => { const t = int(2, 9), a = int(0, 9), b = int(0, 9), x = t * 10 + a, y = a * 10 + t; return Q.tf(`${x} is bigger than ${y}.`, x > y, { hint: 'Compare the tens digits first.' }); }
  ]);

  topic(Y, 'Calculating', 'Adding and subtracting in your head', '🧠', 'To add or subtract <b>ones</b>, only the ones change. To add or subtract <b>tens</b>, only the tens change. You can split numbers to make it easy.', big('34 + 20 = 54') + big('34 + 5 = 39'), [
    () => { const a = int(11, 88), b = int(1, 9 - a % 10 || 3); return Q.either(`${a} + ${b} = ?`, a + b, { hint: 'Add the ones.' }); },
    () => { const a = int(11, 69), b = int(1, 3) * 10; return Q.either(`${a} + ${b} = ?`, a + b, { hint: 'Only the tens digit changes.' }); },
    () => { const a = int(31, 99), b = int(1, 3) * 10; return Q.either(`${a} − ${b} = ?`, a - b, { hint: 'Only the tens digit changes.' }); },
    () => { const a = int(11, 60), b = int(11, 38); return Q.ask('Add the two numbers.', a + b, { tpl: `${a} + ${b} = __`, hint: `Add the tens (${Math.floor(a / 10) * 10} + ${Math.floor(b / 10) * 10}), then the ones.` }); },
    () => { const a = int(3, 9), b = int(3, 9), c = 10 - a; return Q.ask('Add three numbers. Look for a pair that makes 10!', a + b + c, { tpl: `${a} + ${b} + ${c} = __`, hint: `${a} + ${c} = 10` }); },
    G.story((n, m) => { const a = int(25, 60), b = int(11, 30); return bool() ? [`${n} has ${a} stickers. ${m} gives ${n} ${b} more. How many now?`, a + b] : [`${n} has ${a + b} marbles and loses ${b}. How many are left?`, a]; }),
    () => { const a = int(2, 9) * 10; return Q.ask('Make 100.', 100 - a, { tpl: `${a} + __ = 100`, hint: 'Think of bonds to 10.' }); }
  ]);

  topic(Y, 'Calculating', 'Fact families', '👨‍👩‍👧', 'Adding and subtracting are <b>opposites</b>. Three numbers make a family of four facts. You can use one to check another!', big('6 + 9 = 15') + big('9 + 6 = 15') + big('15 − 6 = 9') + big('15 − 9 = 6'), [
    () => { const a = int(3, 12), b = int(3, 12); return Q.fill(`You know that ${a} + ${b} = ${a + b}. Finish the facts.`, `${a + b} − ${a} = __ &nbsp;&nbsp; ${a + b} − ${b} = __`, [b, a]); },
    () => { const a = int(3, 12), b = int(3, 12), c = a + b; return Q.slots('Use the tiles to make a true sum.', '[] + [] = []', [a, b, c], [a, b, c], { check: v => +v[0] + +v[1] === +v[2], hint: 'The biggest number is the total.' }); },
    () => { const a = int(11, 40), b = int(4, 20); return Q.ask('Use the opposite to find the missing number.', a + b, { tpl: `__ − ${b} = ${a}`, hint: `Add: ${a} + ${b}` }); },
    () => { const a = int(3, 15), b = int(3, 15); return Q.tf(`${a} + ${b} gives the same answer as ${b} + ${a}.`, true, { hint: 'You can add in any order.' }); },
    () => { const a = int(8, 20), b = int(2, 7); return Q.tf(`${a} − ${b} gives the same answer as ${b} − ${a}.`, false, { hint: 'Subtraction can\'t be done in any order.' }); }
  ]);

  topic(Y, 'Calculating', '2, 5 and 10 times tables', '✖️', '<b>×</b> means "groups of". 3 × 5 is 3 groups of 5. <b>÷</b> means sharing or grouping. 15 ÷ 5 asks "how many 5s make 15?"', V.array('🟡', 3, 5) + big('3 × 5 = 15'), [
    G.times([2, 5, 10]),
    G.times([2, 5, 10]),
    G.timesMatch([2, 5, 10]),
    () => { const t = pick([2, 5, 10]), q = int(1, 12); return Q.either(`${t * q} ÷ ${t} = ?`, q, { hint: `How many ${t}s make ${t * q}?` }); },
    () => { const r = int(2, 5), c = pick([2, 5]); return Q.fill('Write the multiplication for this array.', '__ × __ = __', [r, c, r * c], { visual: V.array('🔵', r, c), check: v => +v[0] * +v[1] === r * c && +v[2] === r * c && (+v[0] === r || +v[0] === c), answerText: `${r} × ${c} = ${r * c}` }); },
    G.story((n) => { const t = pick([2, 5, 10]), k = int(2, 9), o = pick(['bags', 'boxes', 'packs']); return [`${n} has ${k} ${o} with ${t} sweets in each. How many sweets altogether?`, t * k]; }),
    () => { const n = int(1, 20); return Q.either(pick([`Double ${n}`, `What is twice ${n}?`]), n * 2); },
    () => { const n = int(1, 20) * 2; return Q.either(`Halve ${n}`, n / 2); }
  ]);

  topic(Y, 'Number', 'Odd and even', '🧦', '<b>Even</b> numbers can be put into pairs with none left over. They end in <b>0, 2, 4, 6, 8</b>. <b>Odd</b> numbers have one left over. They end in <b>1, 3, 5, 7, 9</b>.', V.groups('🧦', 3, 2) + '<p>6 is even: every sock has a partner.</p>', [
    () => { const ns = distinct(() => int(1, 99), 6); return Q.bins('Sort the numbers.', ['Odd', 'Even'], ns.map(n => [n, n % 2 ? 0 : 1]), { hint: 'Look at the last digit.' }); },
    () => { const n = int(10, 99); return Q.mc(`Is <b>${n}</b> odd or even?`, n % 2 ? 'odd' : 'even', [n % 2 ? 'even' : 'odd'], { fixed: ['odd', 'even'] }); },
    () => { const odd = bool(), a = int(5, 44) * 2 + (odd ? 1 : 0), w = distinct(() => int(5, 44) * 2 + (odd ? 0 : 1), 3); return Q.mc(`Which number is <b>${odd ? 'odd' : 'even'}</b>?`, a, w); },
    () => { const n = int(5, 45) * 2 + int(0, 1); return Q.ask(`What is the next <b>${n % 2 ? 'odd' : 'even'}</b> number after ${n}?`, n + 2); },
    () => { const n = int(3, 13); return Q.tf(`${n} is an even number.`, n % 2 === 0, { visual: V.groups('🔴', Math.floor(n / 2), 2) + (n % 2 ? V.objs('🔴', 1) : '') }); }
  ]);

  topic(Y, 'Fractions', 'Fractions', '🍕', 'A fraction is a part of a whole. The <b>bottom number</b> says how many equal parts. The <b>top number</b> says how many we have. ' + fr(2, 4) + ' is the same as ' + fr(1, 2) + '.', V.fracPie(1, 3) + ' ' + V.fracPie(3, 4) + `<p>${fr(1, 3)} &nbsp;&nbsp;&nbsp; ${fr(3, 4)}</p>`, [
    G.nameFrac([2, 3, 4]),
    G.shadeFrac([2, 3, 4], { mult: [1, 2] }),
    G.fracOf([2, 3, 4], { unit: true, max: 24, pics: true }),
    () => { const q = int(1, 5); return Q.either(`What is ${fr(3, 4)} of ${q * 4}?`, q * 3, { visual: V.groups('🟠', 4, q), hint: 'Find one quarter, then take three of them.' }); },
    () => { const [a, b, ok] = pick([[2, 4, true], [2, 4, true], [1, 4, false], [3, 4, false], [1, 3, false]]); return Q.tf(`${fr(a, b)} is the same as ${fr(1, 2)}.`, ok, { visual: V.fracBar(a, b) + V.fracBar(1, 2) }); },
    () => { const d = pick([2, 3, 4]); return Q.bins('Are the parts equal?', ['Equal parts ✅', 'Not equal ❌'], [[V.fracPie(1, d, { size: 64 }), 0], [V.fracBar(1, d), 0], [svg(70, 70, `<circle cx="35" cy="35" r="30" fill="#fff" stroke="#333" stroke-width="2"/><path d="M35 35 L35 5 A30 30 0 0 1 61 20 Z" fill="${PAL[0]}" stroke="#333"/><line x1="35" y1="35" x2="35" y2="65" stroke="#333"/>`, 'small'), 1], [svg(110, 40, `<rect x="2" y="4" width="106" height="32" fill="#fff" stroke="#333" stroke-width="2"/><rect x="2" y="4" width="20" height="32" fill="${PAL[1]}" stroke="#333"/><line x1="80" y1="4" x2="80" y2="36" stroke="#333"/>`, 'small'), 1]], { answerText: 'Fractions need parts that are all the same size.' }); }
  ]);

  topic(Y, 'Patterns', 'Sequences and balance', '⚖️', 'A <b>sequence</b> follows a rule, like "add 3 each time". The <b>=</b> sign is like a balance: both sides must be worth the same.', big('7 + 5 = 10 + 2') + '<p>Both sides make 12.</p>', [
    G.seq(() => int(1, 20), () => pick([2, 3, 4, 5, 10])),
    G.seq(() => int(40, 70), () => -pick([2, 3, 5, 10]), { min: 0 }),
    G.rule(() => int(1, 30), () => pick([2, 3, 4, 5, 10])),
    () => { const a = int(4, 12), b = int(3, 9), c = int(1, a + b - 1); return Q.ask('Make both sides balance.', a + b - c, { tpl: `${a} + ${b} = ${c} + __`, hint: `The left side is worth ${a + b}.` }); },
    () => { const a = int(3, 12), b = int(3, 12), ok = bool(), r = ok ? a + b : a + b + pick([-2, -1, 1, 2]); return Q.tf(`${a} + ${b} = ${r}`, ok); },
    () => { const u = sample(['🔺', '🟦', '⭐', '🟢'], 3), n = int(7, 11); return Q.mc(`The pattern keeps repeating. What will shape number <b>${n + 1}</b> be?`, u[n % 3], u.filter(x => x !== u[n % 3]), { visual: V.row(range(0, 5).map(i => u[i % 3]).concat('…')), cls: 'big', hint: 'Keep saying the pattern and count as you go.' }); }
  ]);

  topic(Y, 'Measures', 'Measuring with units', '📏', 'We measure <b>length</b> in centimetres (cm) and metres (m), <b>mass</b> in grams (g) and kilograms (kg), <b>capacity</b> in millilitres (ml) and litres (l), and <b>temperature</b> in °C.', V.jug(300, 500, 100, 50, 'ml') + '<p>The jug holds <b>300 ml</b>.</p>', [
    () => { const n = int(3, 14); return Q.either('How long is the ribbon?', n, { unit: ' cm', visual: V.ruler(n, 15) }); },
    () => { const v = int(1, 9) * 100; return Q.either('How much water is in the jug?', v, { unit: ' ml', visual: V.jug(v, 1000, 200, 100, 'ml'), hint: 'Each small mark is 100 ml.' }); },
    () => Q.match('Match what we measure to the best unit.', sample([['The length of a pencil', 'centimetres'], ['The length of a playground', 'metres'], ['The mass of a dog', 'kilograms'], ['The mass of a grape', 'grams'], ['Water in a bath', 'litres'], ['Medicine on a spoon', 'millilitres'], ['How hot it is', '°C']], 4)),
    () => { const q = pick([['a door', '2 m', ['2 cm', '20 m']], ['a pencil', '15 cm', ['15 m', '1 cm']], ['a bag of sugar', '1 kg', ['1 g', '100 kg']], ['a can of pop', '330 ml', ['330 l', '3 ml']], ['an apple', '100 g', ['100 kg', '1 g']]]); return Q.mc(`Which is the best estimate for <b>${q[0]}</b>?`, q[1], q[2]); },
    G.compare(() => int(10, 99), x => x + ' cm'),
    () => { const t = sample(range(0, 30), 4).sort((a, b) => a - b); return Q.order('Put the temperatures in order, coldest first.', t.map(x => x + '°C'), { lo: 'Coldest', hi: 'Hottest' }); },
    G.story((n) => { const a = int(20, 60), b = int(10, 30); return [`${n}'s ribbon is ${a + b} cm long. ${n} cuts off ${b} cm. How long is it now?`, a, { unit: ' cm' }]; })
  ]);

  topic(Y, 'Measures', 'Money', '💰', '<b>£1 = 100p</b>. To pay, pick coins that add up to the price. To find <b>change</b>, count up from the price to the money you paid.', V.coins([50, 20, 5]) + '<p>50p + 20p + 5p = <b>75p</b></p>', [
    () => { const cs = range(1, int(3, 5)).map(() => pick([50, 20, 20, 10, 5, 2, 1])).sort((a, b) => b - a); return Q.either('How much money is here?', sum(cs), { unit: 'p', visual: V.coins(cs), hint: 'Start with the biggest coin.' }); },
    () => { const price = pick([27, 35, 42, 48, 56, 63, 71, 85, 90]), all = [50, 20, 20, 10, 5, 5, 2, 2, 1]; return Q.bins(`Drag coins into the purse to pay exactly <b>${price}p</b>.`, ['👛 Purse'], all.map(c => [V.coin(c), -1, c]), { check: g => sum(g[0]) === price, answerText: `Any coins that add up to ${price}p.`, hint: 'Start with the biggest coin that fits.' }); },
    () => { const paid = pick([20, 50, 100]), price = int(3, paid - 2); return Q.either(`A toy costs ${money(price)}. You pay with ${money(paid)}. How much change?`, paid - price, { unit: 'p', visual: V.coins([paid]), hint: `Count up from ${price} to ${paid}.` }); },
    () => { const a = int(12, 45), b = int(12, 45); return Q.ask(`An apple costs ${a}p and a banana costs ${b}p. How much for both?`, a + b, { unit: 'p' }); },
    () => { const p = int(1, 4), q = int(1, 19) * 5; return Q.ask(`How many pence is ${money(p * 100 + q)}?`, p * 100 + q, { unit: 'p', hint: '£1 is 100p.' }); },
    () => { const x = int(101, 480), y = int(101, 480); return Q.mc('Which is <b>more</b> money?', money(Math.max(x, y + (x === y ? 1 : 0))), [money(Math.min(x, y))]); }
  ]);

  topic(Y, 'Measures', 'Telling the time', '🕒', 'Each number on the clock is <b>5 minutes</b>. Long hand on 3 → <b>quarter past</b>. On 6 → <b>half past</b>. On 9 → <b>quarter to</b> the next hour. There are <b>60 minutes</b> in an hour.', V.clock(4, 15, { cls: 'small' }) + ' ' + V.clock(8, 45, { cls: 'small' }) + '<p>quarter past 4 &nbsp;&nbsp; quarter to 9</p>', [
    G.clockRead(15),
    G.clockRead(5),
    G.clockDraw(15),
    G.clockDraw(5),
    () => { const q = pick([['minutes in an hour', 60], ['hours in a day', 24], ['minutes in half an hour', 30], ['minutes in a quarter of an hour', 15], ['days in a week', 7]]); return Q.either(`How many ${q[0]}?`, q[1]); },
    () => { const h = int(1, 10), d = pick([1, 2]); return Q.mc(`It is half past ${h}. What time will it be in <b>${d} hour${d > 1 ? 's' : ''}</b>?`, `half past ${h + d}`, [`half past ${h}`, `${h + d} o'clock`, `half past ${h + d + 1}`], { visual: V.clock(h, 30, { cls: 'small' }) }); }
  ]);

  topic(Y, 'Shape & space', 'Shape properties and symmetry', '🔷', '2D shapes have <b>sides</b> and <b>corners</b> (vertices). 3D shapes have <b>faces</b>, <b>edges</b> and <b>vertices</b>. A shape is <b>symmetrical</b> if one half is a mirror picture of the other.', V.shape('pentagon', { size: 90 }) + '<p>A pentagon has 5 sides and 5 corners.</p>', [
    () => { const s = pick(Object.keys(SIDES)); return Q.either(`How many <b>${pick(['sides', 'corners'])}</b> does this ${s} have?`, SIDES[s], { visual: V.shape(s) }); },
    () => { const all = ['pentagon', 'hexagon', 'octagon', 'triangle', 'rectangle', 'circle'], s = pick(all); return Q.mc('What is this shape called?', s, sample(all.filter(x => x !== s), 3), { visual: V.shape(s) }); },
    () => { const F = { cube: [6, 12, 8], cuboid: [6, 12, 8], pyramid: [5, 8, 5], prism: [5, 9, 6] }, s = pick(Object.keys(F)), k = int(0, 2); return Q.num(`How many <b>${['faces', 'edges', 'vertices (corners)'][k]}</b> does a ${shapeName(s)} have?`, F[s][k], { visual: V.shape(s, { size: 130 }), hint: 'Remember to count the ones hidden at the back.' }); },
    () => { const c = int(1, 2), on = sample(range(0, 3), 3).flatMap(r => { const col = int(0, c); return range(col, c).map(x => r * (c + 1) * 2 + x); }); const cols = (c + 1) * 2, sol = on.map(i => { const r = Math.floor(i / cols), x = i % cols; return r * cols + (cols - 1 - x); }); return Q.shade('Shade squares to make the pattern <b>symmetrical</b> in the mirror line.', 4, cols, { pre: on, mode: 'exact', solution: sol, axis: 'v', hint: 'Each coloured square needs a partner the same distance from the mirror.' }); },
    () => { const ok = sample(['square', 'circle', 'rectangle', 'hexagon', 'isosceles triangle', 'kite'], 3), no = ['scalene triangle', 'parallelogram']; return Q.bins('Do these shapes have a line of symmetry?', ['Symmetrical', 'Not symmetrical'], ok.map(s => [V.shape(s, { size: 64 }), 0]).concat(no.map(s => [V.shape(s, { size: 64 }), 1])), { hint: 'Could you fold it so both halves match exactly?' }); },
    () => Q.match('Match the 3D shape to its faces.', [['cube', '6 square faces'], ['cylinder', '2 circles and a curved face'], ['sphere', '1 curved face only'], ['cone', '1 circle and a curved face']])
  ]);

  topic(Y, 'Shape & space', 'Turns and directions', '🧭', 'A <b>quarter turn</b> is a <b>right angle</b>. Two quarter turns make a half turn. Turning the way clock hands move is <b>clockwise</b>; the other way is <b>anticlockwise</b>.', V.angle(90, { label: 'right angle' }), [
    () => { const D = ['north ⬆️', 'east ➡️', 'south ⬇️', 'west ⬅️'], s = int(0, 3), q = int(1, 3), cw = bool(), e = (s + (cw ? q : 4 - q)) % 4; return Q.mc(`Dewi the dragon faces <b>${D[s]}</b> and makes a <b>${['quarter', 'half', 'three-quarter'][q - 1]} turn ${cw ? 'clockwise' : 'anticlockwise'}</b>. Which way does Dewi face now?`, D[e], D.filter((x, i) => i !== e), { hint: 'Clockwise goes north → east → south → west.' }); },
    () => { const q = int(1, 4); return Q.either(`How many <b>right angles</b> are in ${['a quarter turn', 'a half turn', 'a three-quarter turn', 'a whole turn'][q - 1]}?`, q, { hint: 'A quarter turn is one right angle.' }); },
    () => { const h = pick([3, 9, 6, 12]); return Q.mc(`The minute hand moves from 12 to ${h}. What turn did it make?`, { 3: 'quarter turn', 6: 'half turn', 9: 'three-quarter turn', 12: 'whole turn' }[h], ['quarter turn', 'half turn', 'three-quarter turn', 'whole turn'], { visual: V.clock(12, h === 12 ? 0 : h * 5, { cls: 'small' }) }); },
    () => { const s = pick(['square', 'rectangle', 'right-angled triangle', 'equilateral triangle', 'circle']), n = { square: 4, rectangle: 4, 'right-angled triangle': 1, 'equilateral triangle': 0, circle: 0 }[s]; return Q.num('How many <b>right angles</b> does this shape have?', n, { visual: V.shape(s), min: 0, wrongs: [0, 1, 2, 3, 4].filter(x => x !== n), hint: 'A right angle is a square corner.' }); },
    () => { const x = int(1, 4), y = int(1, 4); return Q.plot(`Start at the star. Move <b>${x} right</b> and <b>${y} up</b>. Tap where you land.`, 0, 5, [[x, y]], { given: [[0, 0, '⭐']] }); }
  ]);

  topic(Y, 'Data', 'Pictograms, tallies and block graphs', '📊', 'A <b>tally</b> counts in bundles of five: <b>𝍸</b>. A <b>pictogram</b> uses pictures. A <b>block graph</b> uses bars — read across to the number.', V.tally(7) + '<p>5 and 2 more is <b>7</b>.</p>', [
    G.tally(),
    G.picto(1, { max: 8 }),
    G.picto(2, { max: 16 }),
    G.chartRead('bar', 1, { n: 4, top: 10 }),
    G.chartRead('bar', 2, { n: 4, top: 20 }),
    G.barDraw(1, { n: 4, top: 8 }),
    () => { const ns = distinct(() => int(1, 30), 6); return Q.bins('Sort the numbers into the table.', ['Less than 15', '15 or more'], ns.map(n => [n, n < 15 ? 0 : 1])); }
  ]);
})();
