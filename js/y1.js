'use strict';
/* Topic registry + Year 1 topics */
const T = [];
function topic(year, strand, name, icon, intro, eg, gens) {
  T.push({ id: 'y' + year + '-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), year, strand, name, icon, intro, eg, gens });
}
const emo = () => pick(EMO);
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SIDES = { triangle: 3, square: 4, rectangle: 4, pentagon: 5, hexagon: 6, heptagon: 7, octagon: 8 };
const numline = (min, max, step, value, every, prompt, o) => Q.numline(prompt || `Move the dragon to <b>${fmt(value)}</b>.`, Object.assign({ min, max, step, value, labelEvery: every }, o));

(() => {
  const Y = 1;
  topic(Y, 'Number', 'Counting to 20', '🔢', 'We count things one at a time. The last number we say tells us <b>how many</b> there are. Touch each thing once as you count!', V.objs('🍎', 5) + '<p>1, 2, 3, 4, 5 → there are <b>5</b> apples.</p>', [
    () => { const n = int(3, 20); return Q.either('How many can you count?', n, { visual: V.objs(emo(), n), hint: 'Point to each one and count out loud.' }); },
    () => { const n = int(4, 20); return Q.num('How many counters are in the frames?', n, { visual: V.tenFrame(n), hint: 'A full frame holds 10. Count on from 10.' }); },
    () => numline(0, 20, 1, int(1, 19), 5),
    () => { const a = int(1, 14), s = ar(a, 1, 6), h = sample(range(1, 5), 2).sort((x, y) => x - y); return Q.fill('Fill in the missing numbers.', s.map((v, i) => h.includes(i) ? '__' : v).join(', '), h.map(i => s[i]), { hint: 'Count on one at a time.' }); },
    () => { const a = int(8, 20), s = ar(a, -1, 5), k = int(2, 4); return Q.ask('Count <b>backwards</b>. What is the missing number?', s[k], { tpl: s.map((v, i) => i === k ? '__' : v).join(', '), hint: 'Counting back means the numbers get one smaller each time.' }); }
  ]);

  topic(Y, 'Number', 'Number words', '🔤', 'Every number has a word. <b>7</b> is written <b>seven</b>. Teen numbers end in <b>-teen</b>: 14 is four<b>teen</b>.', big('12 = twelve') + big('17 = seventeen'), [
    () => { const ns = sample(range(0, 20), 4); return Q.match('Match the word to the number.', ns.map(n => [words(n), n])); },
    () => { const n = int(0, 20); return Q.mc(`Which word says <b>${n}</b>?`, words(n), sample(range(0, 20).filter(x => x !== n), 3).map(words)); },
    () => { const n = int(1, 20); return Q.ask(`Write <b>${words(n)}</b> using digits.`, n, { hint: 'Say the word slowly. Is it a teen number?' }); },
    () => { const n = int(1, 20); return Q.fill('Type the number word.', `${n} is __`, [words(n)], { hint: 'Spell it carefully, with small letters.' }); }
  ]);

  topic(Y, 'Number', 'One more, one less', '➕', '<b>One more</b> is the next number when you count on. <b>One less</b> is the number just before.', V.objs('⭐', 6) + '<p>One more than 6 is <b>7</b>. One less than 6 is <b>5</b>.</p>', [
    () => { const n = int(1, 19); return Q.either(`What is <b>one more</b> than ${n}?`, n + 1, { hint: 'Count on one.' }); },
    () => { const n = int(1, 20); return Q.either(`What is <b>one less</b> than ${n}?`, n - 1, { hint: 'Count back one.' }); },
    () => { const n = int(2, 18), m = bool(); return numline(0, 20, 1, m ? n + 1 : n - 1, 5, `Move the dragon to <b>one ${m ? 'more' : 'less'}</b> than ${n}.`, { hint: m ? 'One jump to the right.' : 'One jump to the left.' }); },
    () => { const n = int(2, 18); return Q.fill('Fill in both boxes.', `one less: __ &nbsp; ← ${chip(n)} → &nbsp; one more: __`, [n - 1, n + 1]); }
  ]);

  topic(Y, 'Number', 'Counting in 2s, 5s and 10s', '🦘', 'We can count faster by jumping! In <b>2s</b>: 2, 4, 6, 8… In <b>5s</b>: 5, 10, 15, 20… In <b>10s</b>: 10, 20, 30, 40…', V.groups('🧦', 4, 2) + '<p>4 pairs of socks: 2, 4, 6, <b>8</b> socks.</p>', [
    G.seq(() => pick([0, 2, 4]), 2),
    G.seq(() => pick([0, 5, 10]), 5),
    G.seq(() => pick([0, 10, 20]), 10),
    G.seqSlots(0, () => pick([2, 5, 10])),
    () => { const [s, e] = pick([[2, '🧦'], [5, '🖐️'], [10, '🔟']]), g = int(2, s === 10 ? 6 : 8); return Q.either(`Count in ${s}s. How many altogether?`, g * s, { visual: s === 2 ? V.groups(e, g, 2) : V.objs(e, g) + `<p>Each ${e} is worth ${s}.</p>`, hint: `Say the ${s}s pattern, one number for each group.` }); }
  ]);

  topic(Y, 'Number', 'Comparing numbers to 20', '🐊', 'The crocodile always eats the <b>bigger</b> number! <b>&gt;</b> means "is more than". <b>&lt;</b> means "is less than". <b>=</b> means "is the same as".', big('9 &gt; 4') + big('3 &lt; 8') + big('5 = 5'), [
    G.compare(() => int(0, 20)),
    G.order(() => int(0, 20), 4),
    G.biggest(() => int(0, 20)),
    () => { const a = int(2, 10), b = a + pick([-2, -1, 1, 2, 3]), e1 = '🍎', e2 = '🍐'; return Q.mc('Which row has <b>more</b>?', a > b ? 'Apples' : 'Pears', [a > b ? 'Pears' : 'Apples'], { visual: V.objs(e1, a) + V.objs(e2, Math.max(1, b)), fixed: ['Apples', 'Pears'], hint: 'Count each row.' }); }
  ]);

  topic(Y, 'Calculating', 'Number bonds', '🤝', 'Number bonds are pairs of numbers that make a total. Bonds to 10 are best friends: <b>1+9, 2+8, 3+7, 4+6, 5+5</b>.', V.tenFrame(7) + '<p>7 counters and 3 gaps: <b>7 + 3 = 10</b></p>', [
    () => { const a = int(0, 10); return Q.ask('Make 10.', 10 - a, { tpl: `${a} + __ = 10`, visual: V.tenFrame(a), hint: 'Count the empty spaces in the ten frame.' }); },
    () => { const a = int(1, 19); return Q.ask('Make 20.', 20 - a, { tpl: `${a} + __ = 20`, hint: 'Use what you know about bonds to 10.' }); },
    () => { const ns = sample(range(0, 10), 4); return Q.match('Match each number to its friend that makes 10.', ns.map(n => [n, 10 - n])); },
    () => { const t = int(5, 9), a = int(1, t - 1); return Q.either(`${a} and what make ${t}?`, t - a, { visual: V.objs('🔵', a) + V.objs('⚪', t - a), hint: 'Count the white counters.' }); },
    () => { const pairs = range(0, 10).map(a => `${a} + ${10 - a}`), bad = () => { const a = int(1, 8), b = int(1, 9); return a + b === 10 ? `${a} + ${b + 1}` : `${a} + ${b}`; }; const ok = sample(pairs, 3); return Q.bins('Which sums make 10?', ['Makes 10 ✅', 'Does not ❌'], ok.map(s => [s, 0]).concat(distinct(bad, 2).map(s => [s, 1]))); }
  ]);

  topic(Y, 'Calculating', 'Adding to 20', '➕', 'Adding means putting groups <b>together</b>. Start with the bigger number and count on. The sign is <b>+</b> and <b>=</b> means "is equal to".', V.objs('🍓', 4) + V.objs('🍓', 3) + big('4 + 3 = 7'), [
    () => { const a = int(1, 9), b = int(1, 9), e = emo(); return Q.either(`${a} + ${b} = ?`, a + b, { visual: V.objs(e, a) + V.objs(e, b), hint: `Start at ${Math.max(a, b)} and count on ${Math.min(a, b)}.` }); },
    () => { const a = int(5, 14), b = int(1, 20 - a); return Q.ask('Add the numbers.', a + b, { tpl: `${a} + ${b} = __`, hint: `Start at ${a} and count on ${b}.` }); },
    () => { const a = int(1, 9), b = int(1, 9); return Q.ask('Find the missing number.', b, { tpl: `${a} + __ = ${a + b}`, hint: `Count on from ${a} until you reach ${a + b}.` }); },
    G.story((n) => { const a = int(3, 12), b = int(2, 8), o = pick(['sweets', 'stickers', 'shells', 'marbles']); return [`${n} has ${a} ${o} and finds ${b} more. How many ${o} now?`, a + b]; }),
    () => { const a = int(2, 9), b = int(2, 9); return numline(0, 20, 1, a + b, 5, `Start at ${a} and jump on ${b}. Where do you land?`); }
  ]);

  topic(Y, 'Calculating', 'Taking away within 20', '➖', 'Subtracting means <b>taking away</b>. We count back, or find the <b>difference</b> between two numbers. The sign is <b>−</b>.', V.row(['🎈', '🎈', '🎈', '🎈', '💥', '💥']) + big('6 − 2 = 4'), [
    () => { const a = int(3, 10), b = int(1, a - 1); return Q.either(`${a} − ${b} = ?`, a - b, { visual: V.row(range(1, a).map(i => i > a - b ? '❌' : '🎈')), hint: 'Count the balloons that are left.' }); },
    () => { const a = int(8, 20), b = int(1, 9); return Q.ask('Take away.', a - b, { tpl: `${a} − ${b} = __`, hint: `Start at ${a} and count back ${b}.` }); },
    () => { const a = int(6, 18), b = int(1, a - 2); return Q.ask('Find the missing number.', b, { tpl: `${a} − __ = ${a - b}`, hint: `How many jumps back from ${a} to ${a - b}?` }); },
    G.story((n) => { const a = int(8, 20), b = int(2, 7), o = pick(['grapes', 'cards', 'crayons', 'biscuits']); return [`${n} has ${a} ${o} and gives away ${b}. How many are left?`, a - b]; }),
    () => { const a = int(8, 19), b = int(2, 7); return numline(0, 20, 1, a - b, 5, `Start at ${a} and jump back ${b}. Where do you land?`); }
  ]);

  topic(Y, 'Calculating', 'Groups and sharing', '🍪', '<b>Equal groups</b> all have the same number in them. <b>Sharing</b> means giving everyone the same amount. <b>Doubling</b> is adding a number to itself.', V.groups('🍪', 3, 2) + '<p>3 groups of 2 make <b>6</b>.</p>', [
    () => { const g = int(2, 5), p = pick([2, 5, 10].filter(x => x * g <= 30)), e = emo(); return Q.either(`There are ${g} groups of ${p}. How many altogether?`, g * p, { visual: p <= 5 ? V.groups(e, g, p) : undefined, hint: `Count in ${p}s.` }); },
    () => { const k = pick([2, 2, 5]), q = int(1, k === 2 ? 6 : 4), e = emo(); return Q.either(`Share ${k * q} ${e} equally between ${k} friends. How many does each friend get?`, q, { visual: V.objs(e, k * q), hint: 'Give out one at a time until they have all gone.' }); },
    () => { const n = int(1, 10); return Q.either(`What is <b>double</b> ${n}?`, n * 2, { hint: `${n} + ${n}` }); },
    () => { const r = int(2, 4), c = int(2, 5); return Q.fill('Look at the array.', '__ rows of __ = __', [r, c, r * c], { visual: V.array('🟡', r, c), hint: 'Rows go across. Count how many rows, then how many in each row.' }); },
    () => { const ok = [[2, 3], [3, 3], [4, 2]], items = sample(ok, 2).map(([g, p]) => [V.groups('🔴', g, p), 0]).concat([[`<div class="groups"><div class="grp"><span>🔴</span><span>🔴</span><span>🔴</span></div><div class="grp"><span>🔴</span></div></div>`, 1], [`<div class="groups"><div class="grp"><span>🔴</span><span>🔴</span></div><div class="grp"><span>🔴</span><span>🔴</span><span>🔴</span><span>🔴</span></div></div>`, 1]]); return Q.bins('Are the groups equal?', ['Equal groups', 'Not equal'], items, { answerText: 'Equal groups have the same number in every group.' }); }
  ]);

  topic(Y, 'Fractions', 'Halves and quarters', '🍕', 'A <b>half</b> is one of <b>2 equal</b> parts. A <b>quarter</b> is one of <b>4 equal</b> parts. The parts must be the same size!', V.fracPie(1, 2) + ' ' + V.fracPie(1, 4) + '<p>one half &nbsp;&nbsp; one quarter</p>', [
    () => { const d = pick([2, 4]); return Q.mc('How much of the shape is coloured?', d === 2 ? 'a half' : 'a quarter', [d === 2 ? 'a quarter' : 'a half', 'all of it'], { visual: bool() ? V.fracPie(1, d, { size: 130 }) : V.fracBar(1, d), hint: 'How many equal parts are there?' }); },
    G.shadeFrac([2, 4], { unit: true, mult: [1, 2] }),
    () => { const n = int(1, 10) * 2, e = emo(); return Q.either(`What is <b>half</b> of ${n}?`, n / 2, { visual: V.objs(e, n), hint: 'Share them into 2 equal groups.' }); },
    () => { const q = int(1, 5), e = emo(); return Q.either(`What is a <b>quarter</b> of ${q * 4}?`, q, { visual: V.groups(e, 4, q), hint: 'Share into 4 equal groups. How many in one group?' }); },
    () => Q.bins('Sort the pictures.', ['Half', 'Quarter'], [[V.fracPie(1, 2, { size: 64 }), 0], [V.cells(1, 2, [0], { cell: 26 }), 0], [V.fracPie(1, 4, { size: 64 }), 1], [V.cells(2, 2, [0], { cell: 26 }), 1], [V.cells(1, 4, [0], { cell: 22 }), 1]], { answerText: 'A half is 1 of 2 equal parts. A quarter is 1 of 4 equal parts.' })
  ]);

  topic(Y, 'Patterns', 'Patterns', '🔁', 'A <b>repeating pattern</b> has a part that comes again and again. Find the part that repeats, then you know what comes next!', V.row(['🔴', '🔵', '🔴', '🔵', '🔴', '❓']) + '<p>Red, blue, red, blue… next is <b>blue</b>.</p>', [
    () => { const u = sample(['🔴', '🔵', '🟡', '🟢', '⭐', '🔺'], pick([2, 3])), unit = pick([u, [u[0], u[0], u[1]], [u[0], u[1], u[1]]]), n = unit.length * 2 + int(1, unit.length), seq = range(0, n - 1).map(i => unit[i % unit.length]); return Q.mc('What comes next?', unit[n % unit.length], u.filter(x => x !== unit[n % unit.length]), { visual: V.row(seq.concat('❓')), cls: 'big', hint: 'Say the pattern out loud and listen for the part that repeats.' }); },
    () => { const u = sample(['🐶', '🐱', '🐭', '🐸'], 2), unit = pick([[u[0], u[1]], [u[0], u[0], u[1]], [u[0], u[1], u[1]]]), n = unit.length * 3, seq = range(0, n - 1).map(i => unit[i % unit.length]), h = sample(range(2, n - 1), 2).sort((a, b) => a - b); return Q.slots('Drag the animals to fill the gaps in the pattern.', `<div class="seq">${seq.map((e, i) => h.includes(i) ? '[]' : `<span class="pe">${e}</span>`).join(' ')}</div>`, [seq[h[0]], seq[h[1]], u[0], u[1]], h.map(i => seq[i]), { hint: 'Find the part that repeats.' }); },
    G.seq(() => int(1, 9), () => pick([1, 2]), { len: 5 }),
    () => { const a = int(1, 6), b = int(1, 6); return Q.ask('Both sides must be the same. Find the missing number.', a + b, { tpl: `${a} + ${b} = __ + 0`, hint: 'The = sign means both sides are worth the same.' }); }
  ]);

  topic(Y, 'Measures', 'Measuring', '📏', 'We compare things with words like <b>longer / shorter</b>, <b>heavier / lighter</b>, <b>full / empty</b>. We can measure length with a ruler in <b>centimetres (cm)</b>.', V.ruler(4, 8) + '<p>The ribbon is <b>4 cm</b> long.</p>', [
    () => { const l = sample(range(3, 12), 3), big2 = bool(), t = big2 ? Math.max(...l) : Math.min(...l); return Q.mc(`Which ribbon is the <b>${big2 ? 'longest' : 'shortest'}</b>?`, 'ABC'[l.indexOf(t)], ['A', 'B', 'C'], { visual: V.ribbons(l), fixed: ['A', 'B', 'C'] }); },
    () => { const n = int(2, 9); return Q.either('How long is the ribbon?', n, { unit: ' cm', visual: V.ruler(n, 10), hint: 'Start at 0. Read the number at the end of the ribbon.' }); },
    () => { const p = pick([['🐘 an elephant', '🐭 a mouse'], ['🚗 a car', '⚽ a ball'], ['🍉 a melon', '🍓 a strawberry'], ['📚 a pile of books', '🪶 a feather']]), heavy = bool(); return Q.mc(`Which is <b>${heavy ? 'heavier' : 'lighter'}</b>?`, p[heavy ? 0 : 1], [p[heavy ? 1 : 0]]); },
    () => Q.match('What would you use to measure each thing?', sample([['How long a pencil is', '📏 ruler'], ['How heavy an apple is', '⚖️ scales'], ['How much juice is in a bottle', '🥛 measuring jug'], ['How long playtime lasts', '⏱️ clock']], 3)),
    () => { const v = int(1, 9); return Q.either('How many litres of water are in the jug?', v, { visual: V.jug(v, 10, 1, 1, 'litres'), hint: 'Read the number next to the top of the water.' }); }
  ]);

  topic(Y, 'Measures', 'Days and months', '📅', 'There are <b>7 days</b> in a week and <b>12 months</b> in a year. They always come in the same order.', `<p>${DAYS.join(' → ')}</p>`, [
    () => { const i = int(0, 6), aft = bool(); return Q.mc(`Which day comes <b>${aft ? 'after' : 'before'}</b> ${DAYS[i]}?`, DAYS[(i + (aft ? 1 : 6)) % 7], sample(DAYS.filter((d, k) => k !== i && k !== (i + (aft ? 1 : 6)) % 7), 3)); },
    () => { const i = int(0, 3), d = DAYS.slice(i, i + 4); return Q.order('Put the days in order.', d, { lo: 'First', hi: 'Last' }); },
    () => { const i = int(0, 11), aft = bool(); return Q.mc(`Which month comes <b>${aft ? 'after' : 'before'}</b> ${MONTHS[i]}?`, MONTHS[(i + (aft ? 1 : 11)) % 12], sample(MONTHS.filter((d, k) => k !== i && k !== (i + (aft ? 1 : 11)) % 12), 3)); },
    () => { const q = pick([['How many days are in a week?', 7], ['How many months are in a year?', 12], ['How many days are in a weekend?', 2], ['How many school days are in a week?', 5]]); return Q.either(q[0], q[1]); },
    () => { const i = int(0, 8), d = MONTHS.slice(i, i + 4); return Q.order('Put the months in order.', d, { lo: 'First', hi: 'Last' }); }
  ]);

  topic(Y, 'Measures', "O'clock and half past", '🕐', 'The <b>short hand</b> shows the hour. The <b>long hand</b> shows the minutes. Long hand on 12 → <b>o\'clock</b>. Long hand on 6 → <b>half past</b>.', V.clock(3, 0, { cls: 'small' }) + ' ' + V.clock(7, 30, { cls: 'small' }) + "<p>3 o'clock &nbsp;&nbsp; half past 7</p>", [
    G.clockRead(30),
    G.clockDraw(30),
    G.clockDraw(30),
    () => { const h = int(1, 11); return Q.either(`It is ${h} o'clock. What time will it be in <b>one hour</b>?`, h + 1, { unit: " o'clock", visual: V.clock(h, 0, { cls: 'small' }), hint: 'The short hand moves on to the next number.' }); }
  ]);

  topic(Y, 'Measures', 'Coins', '🪙', 'We use coins to pay for things. <b>p</b> means pence. There are 100 pence in <b>£1</b>. Add coins by starting with the biggest.', V.coins([1, 2, 5, 10, 20, 50, 100, 200]), [
    () => { const c = pick([1, 2, 5, 10, 20, 50, 100, 200]); return Q.mc('How much is this coin worth?', money(c), [1, 2, 5, 10, 20, 50, 100, 200].filter(x => x !== c).map(money), { visual: V.coins([c]) }); },
    () => { const cs = range(1, int(2, 4)).map(() => pick([1, 2, 5, 10])).sort((a, b) => b - a); return Q.either('How much money is here?', sum(cs), { unit: 'p', visual: V.coins(cs), hint: 'Start with the biggest coin and count on.' }); },
    () => { const price = pick([3, 4, 6, 7, 8, 11, 12, 15, 16, 17, 20]), all = [10, 5, 5, 2, 2, 1, 1, 10]; return Q.bins(`Drag coins into the purse to make exactly <b>${price}p</b>.`, ['👛 Purse'], all.map(c => [V.coin(c), -1, c]), { check: g => sum(g[0]) === price, answerText: `Any coins that add up to ${price}p.`, hint: 'Start with the biggest coin that fits.' }); },
    () => { const cs = sample([1, 2, 5, 10, 20, 50], 4).sort((a, b) => a - b); return Q.order('Put the coins in order of value.', cs.map(V.coin)); },
    () => { const p = int(2, 9), q = int(2, 9); return Q.ask(`A pencil costs ${p}p and a rubber costs ${q}p. How much for both?`, p + q, { unit: 'p' }); }
  ]);

  topic(Y, 'Shape & space', 'Shapes', '🔷', '<b>2D shapes</b> are flat: circle, triangle, square, rectangle. <b>3D shapes</b> are solid: cube, cuboid, sphere, cylinder, cone, pyramid.', V.shape('triangle', { size: 80 }) + V.shape('square', { size: 80 }) + V.shape('cube', { size: 80 }) + V.shape('sphere', { size: 80 }), [
    () => { const all = ['circle', 'triangle', 'square', 'rectangle'], s = pick(all); return Q.mc('What is this shape called?', s, all.filter(x => x !== s), { visual: V.shape(s) }); },
    () => { const all = ['cube', 'cuboid', 'sphere', 'cylinder', 'cone', 'pyramid'], s = pick(all); return Q.mc('What is this 3D shape called?', s, sample(all.filter(x => x !== s), 3), { visual: V.shape(s, { size: 130 }) }); },
    () => { const s = pick(['triangle', 'square', 'rectangle', 'pentagon', 'hexagon']); return Q.either('How many <b>sides</b> does this shape have?', SIDES[s], { visual: V.shape(s), hint: 'Put a finger on one side and count round.' }); },
    () => { const a = sample(['circle', 'triangle', 'square', 'rectangle'], 3), b = sample(['cube', 'sphere', 'cylinder', 'cone', 'pyramid'], 2); return Q.bins('Sort the shapes: flat or solid?', ['2D (flat)', '3D (solid)'], a.map(s => [V.shape(s, { size: 64 }), 0]).concat(b.map(s => [V.shape(s, { size: 64 }), 1])), { answerText: '2D shapes are flat. 3D shapes are solid — you can pick them up.' }); },
    () => Q.match('Match the object to its shape.', sample([['⚽ a football', 'sphere'], ['🎲 a dice', 'cube'], ['🥫 a tin of beans', 'cylinder'], ['🎉 a party hat', 'cone'], ['📦 a cereal box', 'cuboid']], 3))
  ]);

  topic(Y, 'Shape & space', 'Position and turns', '🧭', 'Position words tell us where things are: <b>left, right, above, below, between</b>. Things can turn a <b>whole</b>, <b>half</b> or <b>quarter</b> turn.', V.row(['🐶', '🐱', '🐭']) + '<p>The cat is <b>between</b> the dog and the mouse. The dog is on the <b>left</b>.</p>', [
    () => { const a = sample(['🐶', '🐱', '🐭', '🐸', '🐰'], 3), t = int(0, 2); return Q.mc(['Which animal is on the <b>left</b>?', 'Which animal is in the <b>middle</b>?', 'Which animal is on the <b>right</b>?'][t], a[t], a.filter((x, i) => i !== t), { visual: V.row(a), cls: 'big' }); },
    () => { const a = sample(['🍎', '🍌', '🍇', '🍓'], 2), up = bool(); return Q.mc(`Which fruit is <b>${up ? 'above' : 'below'}</b> the line?`, a[up ? 0 : 1], [a[up ? 1 : 0]], { visual: `<div class="stack"><span>${a[0]}</span><hr><span>${a[1]}</span></div>`, cls: 'big' }); },
    () => { const t = pick([['quarter', 90], ['half', 180], ['three-quarter', 270], ['whole', 360]]); return Q.mc('The arrow started pointing up ⬆️ and turned <b>clockwise</b>. How far did it turn?', t[0] + ' turn', ['quarter', 'half', 'three-quarter', 'whole'].filter(x => x !== t[0]).map(x => x + ' turn'), { visual: `<div class="turn"><span>⬆️</span> ➜ <span style="display:inline-block;rotate:${t[1]}deg">⬆️</span></div>`, hint: 'A quarter turn points right. A half turn points the opposite way.' }); },
    () => { const s = sample(['🐶', '🐱', '🐭', '🐸'], 3); return Q.slots(`Put the animals in a line: ${s[1]} on the left, ${s[0]} on the right, ${s[2]} in between.`, '<span class="olab">Left</span> [] [] [] <span class="olab">Right</span>', s, [s[1], s[2], s[0]]); }
  ]);

  topic(Y, 'Data', 'Sorting and counting', '🧺', 'We can <b>sort</b> things into groups that are alike, then <b>count</b> each group to find out which has the most.', V.objs('🍎', 3) + V.objs('🍌', 5) + '<p>There are more bananas than apples.</p>', [
    () => { const a = sample(['🐶', '🐱', '🐮', '🐷', '🐴'], 3), b = sample(['🍎', '🍌', '🍇', '🍓', '🍐'], 2); return Q.bins('Sort into animals and fruit.', ['Animals', 'Fruit'], a.map(e => [e, 0]).concat(b.map(e => [e, 1]))); },
    () => { const es = sample(EMO, 3), ns = distinct(() => int(2, 7), 3), i = int(0, 2); return Q.either(`How many ${es[i]} are there?`, ns[i], { visual: V.row(shuffle(es.flatMap((e, k) => range(1, ns[k]).map(() => e)))), hint: 'Count only that picture.' }); },
    () => { const es = sample(EMO, 3), ns = distinct(() => int(2, 8), 3), mx = Math.max(...ns); return Q.mc('Which group has the <b>most</b>?', es[ns.indexOf(mx)], es.filter((e, k) => ns[k] !== mx), { visual: es.map((e, k) => V.objs(e, ns[k])).join(''), cls: 'big' }); },
    () => { const ns = sample(range(1, 12), 5); return Q.bins('Sort the numbers.', ['Less than 6', '6 or more'], ns.map(n => [n, n < 6 ? 0 : 1])); },
    G.picto(1, { max: 6 })
  ]);
})();
