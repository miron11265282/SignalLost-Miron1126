const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  const L = process.argv[2] || 'ru';
  await p.addInitScript(l => { if (!localStorage.getItem('x')) { localStorage.clear(); localStorage.setItem('x', 1); localStorage.setItem('signallost1', JSON.stringify({ lang: l })); } }, L);
  await p.goto('http://localhost:8811/'); await p.waitForTimeout(500);
  const sh = async n => p.screenshot({ path: `/home/user/signallost/shots/${L}_${n}.png` });
  await sh('01_title');
  await p.click('[data-a=arc]'); await p.waitForTimeout(300); await sh('02a_archive'); await p.click('.afolder'); await p.waitForTimeout(500); await sh('02c_card'); await p.click('#letter'); await p.waitForTimeout(900); await sh('02_letter');
  await p.keyboard.press('Enter'); await p.waitForTimeout(400); await sh('03_desk');
  for (let pi = 0; pi < 4; pi++) {
    await p.evaluate(i => device(PHONES[i]), pi); await p.waitForTimeout(300);
    if (pi === 0) await sh('04_lock');
    // разблокировка
    const code = await p.evaluate(i => PHONES[i].lock, pi);
    if (code.type === 'pin') { for (const c of code.code) await p.keyboard.press(c); }
    else {
      const box = await p.locator('.pat canvas').boundingBox();
      const P = i => [box.x + (40 + (i % 3) * 80) * box.width / 240, box.y + (40 + ((i / 3) | 0) * 80) * box.height / 240];
      const seq = code.code.split('').map(Number);
      await p.mouse.move(...P(seq[0])); await p.mouse.down(); for (const i of seq.slice(1)) await p.mouse.move(...P(i), { steps: 6 }); await p.mouse.up();
    }
    await p.waitForTimeout(400);
    if (pi === 0 || pi === 3) await sh(`05_home${pi}`);
    const items = await p.evaluate(i => PHONES[i].items.filter(x => !x.ok).map(x => x.id), pi);
    for (const id of items) {
      await p.evaluate(id => { const it = D.ph.items.find(x => x.id === id); work({ pz: it }); if (it.app === 'msg') { D.view = 'thread:' + id; renderOS(); } else { D.view = it.app; renderOS(); } }, id);
      await p.waitForTimeout(300);
      const pz = await p.evaluate(id => D.ph.items.find(x => x.id === id).puzzle, id);
      if (pi < 2 || pz === 'cipher') await sh(`06_${pi}_${pz}`);
      if (pz === 'hex') { // по-настоящему кликаем заголовки
        const n = await p.locator('.hex .b.hdr').count();
        for (let k = 0; k < n; k++) await p.locator('.hex .b.hdr').nth(k).click();
        await p.waitForTimeout(200); if (pi === 0) await sh('07_hex_done');
      } else if (pz === 'cipher') {
        const key = await p.evaluate(id => D.ph.items.find(x => x.id === id).key, id);
        for (let k = 0; k < key; k++) await p.keyboard.press('ArrowRight');
      } else if (pz === 'audio') {
        await p.evaluate(id => { const it = D.ph.items.find(x => x.id === id); const toV = f => Math.round(Math.log(f / 40) / Math.log(200) * 1000); const [a, b] = document.querySelectorAll('.aud input'); a.value = toV(it.band[0] * 0.97); b.value = toV(it.band[1] * 1.03); a.oninput(); }, id);
        await p.waitForTimeout(200); if (pi === 0 || pi === 1) await sh(`07_audio_done${pi}`);
      } else {
        await p.evaluate(id => solved(D.ph.items.find(x => x.id === id)), id);
      }
      await p.waitForTimeout(1500);
      const ok = await p.evaluate(id => !!C.solved[id], id);
      if (!ok) errs.push('not solved ' + id);
    }
    await sh(`08_after${pi}`);
    await p.evaluate(i => board(PHONES[i].id), pi); await p.waitForTimeout(300);
    // заполнить через поповер (первый пропуск) и остальное напрямую
    await p.locator('.blank').first().click(); await p.waitForTimeout(150); if (pi === 0) await sh('09_pop');
    await p.evaluate(i => { const ph = PHONES[i]; ph.board.parts.filter(x => x.b).forEach((x, k) => C.board[ph.id][k] = x.b); board(ph.id); }, pi);
    await p.waitForTimeout(200); if (pi === 0) await sh('10_board');
    await p.click('#board .res .btn.pri'); await p.waitForTimeout(2200);
    if (pi < 3) { await sh(`11_letter${pi}`); await p.keyboard.press('Enter'); await p.waitForTimeout(300); }
  }
  await sh('12_choice');
  await p.click('#ending .choice .btn'); await p.waitForTimeout(500); await sh('13_end');
  console.log(JSON.stringify({ errs, ach: await p.evaluate(() => Object.keys(S.ach)) }));
  await b.close();
})();
