'use strict';
/* Maths Dragon Quest – the Dragon Shop (unlock with keys, buy with coins), the wardrobe mirror and choosing an avatar */
const Shop = (() => {
  let api = null, S = null;
  const init = a => { api = a; S = a.S; };
  const lookNow = () => Avatar.look(S.avatar);
  const pic = (look, worn, dir, px) => { const c = Avatar.thumb(look, worn, dir || 0, px || 84); c.classList.add('avpic'); return c; };
  const wallet = () => `<span class="chip">🪙 <b>${S.coins}</b> dragon coin${S.coins === 1 ? '' : 's'}</span><span class="chip">🗝️ <b>${S.keys}</b> key${S.keys === 1 ? '' : 's'}</span>`;
  const state = it => S.owned[it.id] ? 'owned' : S.unlocked[it.id] ? 'open' : 'locked';
  const wearing = it => S.worn[it.slot] === it.id;
  const cleanWorn = () => { Object.keys(S.worn).forEach(s => { const id = S.worn[s], it = Avatar.BY[id]; if (!it || !(S.owned[id] || Avatar.STARTER.includes(it))) delete S.worn[s]; }); };

  /* a little preview of the avatar wearing just this item */
  const preview = it => { const w = Object.assign({}, S.worn); w[it.slot] = it.id; return pic(lookNow(), w, it.slot === 'back' ? 3 : 0, 76); };

  const hero = () => {
    const h = api.el('div', 'mehero');
    [0, 2, 3].forEach(d => h.appendChild(pic(lookNow(), S.worn, d, d === 0 ? 120 : 84)));
    return h;
  };

  const card = (it, mode, redraw) => {
    const st = state(it), c = api.el('div', 'item ' + st + (wearing(it) ? ' worn' : ''));
    const pv = api.el('div', 'ipic'); pv.appendChild(preview(it));
    if (st === 'locked') pv.appendChild(api.el('span', 'lock', '🔒'));
    c.appendChild(pv); c.appendChild(api.el('div', 'iname', it.name));
    const b = api.el('button', 'btn sm');
    if (st === 'locked') {
      b.innerHTML = `Unlock 🗝️ ${it.keys}`; b.classList.add('alt'); b.disabled = S.keys < it.keys;
      c.appendChild(api.el('div', 'iprice nosay', `then 🪙 ${it.coins}`));
      b.onclick = () => { if (S.keys < it.keys) return; S.keys -= it.keys; S.unlocked[it.id] = 1; api.save(); api.sfx.good(); redraw(`You unlocked the ${it.name}! Now you can buy it with dragon coins.`); };
      if (b.disabled) b.title = 'Finish a practice to win a key';
    } else if (st === 'open') {
      b.innerHTML = `Buy 🪙 ${it.coins}`; b.classList.add('go'); b.disabled = S.coins < it.coins;
      if (b.disabled) { b.title = 'Take a test to win more dragon coins'; c.appendChild(api.el('div', 'iprice nosay', `You need ${it.coins - S.coins} more 🪙`)); }
      b.onclick = () => { if (S.coins < it.coins) return; S.coins -= it.coins; S.owned[it.id] = 1; S.worn[it.slot] = it.id; api.save(); api.sfx.win(); redraw(`You bought the ${it.name}! You are wearing it now.`); };
    } else {
      const on = wearing(it);
      b.textContent = on ? 'Take off' : 'Wear'; if (!on) b.classList.add('go');
      c.appendChild(api.el('div', 'iprice nosay', on ? '✅ Wearing' : '✔ Yours'));
      b.onclick = () => { if (on) delete S.worn[it.slot]; else S.worn[it.slot] = it.id; api.save(); api.sfx.tap(); redraw(); };
    }
    c.appendChild(b);
    return c;
  };

  const screen = (mode, note) => {
    cleanWorn();
    const shop = mode === 'shop', w = api.el('div');
    w.appendChild(api.topbar(shop ? '🛍️ Dragon Shop' : '👕 My wardrobe', '#/', wallet()));
    const top = api.el('div', 'card shoptop');
    top.appendChild(hero());
    const say = api.el('div', 'shopsay');
    say.innerHTML = `<p class="sayline">${note || (shop
      ? 'Welcome to the Dragon Shop! Use a key to unlock something. Then buy it with dragon coins.'
      : 'This is your wardrobe. Choose what to wear, or pick a different avatar.')}</p><p class="small nosay">🗝️ Finish a practice to win keys. 🪙 Every right answer in a test wins a dragon coin.</p>`;
    const row = api.el('div', 'row');
    const leave = api.el('button', 'btn ghost', shop ? '🚪 Leave the shop' : '🚪 Step away from the mirror'); leave.dataset.cancel = '1'; leave.onclick = () => { location.hash = '#/'; };
    const other = api.el('button', 'btn alt', shop ? '👕 My wardrobe' : '🙂 Change avatar'); other.onclick = () => { api.sfx.tap(); if (shop) location.hash = '#/me'; else choose(true); };
    row.append(other, leave); say.appendChild(row); top.appendChild(say); w.appendChild(top);

    const redraw = msg => { const y = window.scrollY; screen(mode, msg); window.scrollTo(0, y); };
    let any = false;
    Avatar.SLOTS.forEach(([slot, label]) => {
      let items = Avatar.SHOP.filter(i => i.slot === slot);
      if (!shop) items = items.filter(i => S.owned[i.id]);
      const starter = !shop ? Avatar.starterFor(slot, lookNow()) : null;
      if (!items.length && !starter) return;
      any = true;
      w.appendChild(api.el('h2', 'slot', label + (shop ? ` <span class="small nosay">${items.filter(i => S.owned[i.id]).length}/${items.length}</span>` : '')));
      const grid = api.el('div', 'items');
      if (starter) {
        const it = Avatar.BY[starter], on = !S.worn[slot], c = api.el('div', 'item owned' + (on ? ' worn' : ''));
        const pv = api.el('div', 'ipic'), ww = Object.assign({}, S.worn); delete ww[slot]; pv.appendChild(pic(lookNow(), ww, 0, 76));
        c.append(pv, api.el('div', 'iname', it.name), api.el('div', 'iprice nosay', on ? '✅ Wearing' : 'School uniform'));
        const b = api.el('button', 'btn sm' + (on ? '' : ' go'), on ? 'Wearing' : 'Wear'); b.disabled = on;
        b.onclick = () => { delete S.worn[slot]; api.save(); api.sfx.tap(); redraw(); };
        c.appendChild(b); grid.appendChild(c);
      }
      items.forEach(it => grid.appendChild(card(it, mode, redraw)));
      w.appendChild(grid);
    });
    if (!shop && !Avatar.SHOP.some(i => S.owned[i.id])) w.appendChild(api.el('p', 'card small', 'You only have your school uniform so far. Visit the shop counter to unlock and buy new outfits and equipment!'));
    api.show(w, 'shop');
    if (note) api.say(note);
  };

  /* choosing who to be: four boys and four girls, all in school uniform to begin with */
  const choose = canCancel => {
    const w = api.el('div');
    w.appendChild(api.el('div', 'hero', `<h1 class="title">${DRAGON_SVG} Maths Dragon Quest</h1><p class="lead">Who would you like to be? Tap a pupil to choose.</p>`));
    const grid = api.el('div', 'looks');
    let picked = S.avatar || null;
    const go = api.el('button', 'btn go big', '✅ Start school!'); go.dataset.primary = '1'; go.disabled = !picked;
    Avatar.LOOKS.forEach(l => {
      const b = api.el('button', 'look' + (l.id === picked ? ' sel' : ''));
      b.appendChild(pic(l, canCancel ? S.worn : {}, 0, 96)); b.appendChild(api.el('span', 'lname', l.name));
      b.setAttribute('aria-label', `${l.name}, ${l.g}`);
      b.onclick = () => { picked = l.id; grid.querySelectorAll('.look').forEach(x => x.classList.toggle('sel', x === b)); go.disabled = false; api.sfx.tap(); };
      grid.appendChild(b);
    });
    w.appendChild(grid);
    const row = api.el('div', 'row center');
    go.onclick = () => {
      if (!picked) return;
      const before = S.avatar && Avatar.look(S.avatar).g; S.avatar = picked;
      if (before && before !== Avatar.look(picked).g && !S.worn.bottom) delete S.worn.bottom;
      api.save(); api.sfx.win();
      if (canCancel) screen('me', `Hello, ${Avatar.look(picked).name}!`); else if (location.hash && location.hash !== '#/') location.hash = '#/'; else api.route();
    };
    row.appendChild(go);
    if (canCancel) { const c = api.el('button', 'btn ghost', '⬅ Back'); c.dataset.cancel = '1'; c.onclick = () => screen('me'); row.appendChild(c); }
    w.appendChild(row);
    w.appendChild(api.el('p', 'small center nosay', 'Everyone starts in school uniform: a bottle green polo shirt with black shorts or a black skirt.'));
    api.show(w, 'choose');
  };

  return { init, screen, choose };
})();
