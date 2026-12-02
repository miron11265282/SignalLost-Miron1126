const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = [], natural = []; p.on('pageerror', e => errs.push(e.stack.split('\n').slice(0, 3).join(' | '))); p.on('console', m => { if (m.type() === 'error' && !/fonts|ERR_TUNNEL|net::/.test(m.text())) errs.push(m.text()); });
  const L = process.argv[2] || 'ru', CI = +(process.argv[3] || 1), CP = process.argv[4] || 'c2';
  await p.addInitScript(([l, ci]) => { if (!localStorage.getItem('x')) { localStorage.clear(); localStorage.setItem('x', 1); localStorage.setItem('signallost1', JSON.stringify({ v: 2, lang: l, started: true, case: 'lisa', cases: Object.fromEntries(['lisa', 'radio', 'hit', 'fund'].slice(0, ci).map(id => [id, { got: 3, ending: 'x' }])), ach: {} })); } }, [L, CI]);
  await p.goto('http://localhost:8811/'); await p.waitForTimeout(500);
  const sh = async n => p.screenshot({ path: `/home/user/signallost/shots/${CP}_${L}_${n}.png` });
  await p.click('[data-a=arc]'); await p.waitForTimeout(300); await sh('01_archive');
  await p.locator('.afolder').nth(CI).click(); await p.waitForTimeout(400);
  if (await p.locator('#modal .btn.pri').count()) await p.locator('#modal .btn.pri').click();
  await p.waitForTimeout(300); await sh('02_letter');
  await p.waitForTimeout(500); await sh('02c_card'); await p.click('#letter'); await p.waitForTimeout(900); await sh('02_letter'); await p.keyboard.press('Enter'); await p.waitForTimeout(400); await sh('03_desk');
  const n = await p.evaluate(() => PHONES.length);
  for (let pi = 0; pi < n; pi++) {
    await p.evaluate(i => device(PHONES[i]), pi); await p.waitForTimeout(400);
    const lock = await p.evaluate(i => PHONES[i].lock, pi);
    await sh(`04_${pi}_lock`);
    if (lock.type === 'pin') { for (const c of lock.code) await p.keyboard.press(c); }
    else if (lock.type === 'pattern') {
      const box = await p.locator('.pat canvas').boundingBox();
      const P = i => [box.x + (40 + (i % 3) * 80) * box.width / 240, box.y + (40 + ((i / 3) | 0) * 80) * box.height / 240];
      const seq = lock.code.split('').map(Number);
      await p.mouse.move(...P(seq[0])); await p.mouse.down(); for (const i of seq.slice(1)) await p.mouse.move(...P(i), { steps: 6 }); await p.mouse.up();
    }
    else if (lock.type === 'pass') { await p.fill('.login input', 'wrong'); await p.keyboard.press('Enter'); await p.waitForTimeout(200); await p.fill('.login input', lock.code); await p.keyboard.press('Enter'); }
    await p.waitForTimeout(500); await sh(`05_${pi}_home`);
    if (!await p.evaluate(i => !!C.unlocked[PHONES[i].id], pi)) errs.push('locked ' + pi);
    const items = await p.evaluate(i => PHONES[i].items.filter(x => !x.ok).map(x => x.id), pi);
    for (const id of items) {
      await p.evaluate(id => { const it = D.ph.items.find(x => x.id === id); work({ pz: it }); if (it.msgs) { D.view = 'thread:' + id; } else { D.view = it.app; } renderOS(); }, id);
      await p.waitForTimeout(400);
      const pz = await p.evaluate(id => D.ph.items.find(x => x.id === id).puzzle, id);
      await sh(`06_${pi}_${pz}_${id}`);
      if (pz === 'talk') {
        const ks = await p.evaluate(id => D.ph.items.find(x => x.id === id).talk.q.map((q, i) => q.key ? i : -1).filter(i => i >= 0), id);
        await p.locator('[data-q]').first().click(); await p.waitForTimeout(150); await sh(`07_${pi}_talk_mid`);
        for (const k of ks) { const b = p.locator(`[data-q="${k}"]`); if (await b.count()) await b.click(); await p.waitForTimeout(150); }
        await sh(`07_${pi}_talk_done`);
      } else if (pz === 'video') {
        await p.evaluate(id => { const sl = document.querySelector('#vs'); sl.value = D.ph.items.find(x => x.id === id).video.at - 3; sl.oninput(); }, id);
        await p.click('#vf'); await p.waitForTimeout(200); await sh(`07_${pi}_video_miss`);
        await p.evaluate(id => { const sl = document.querySelector('#vs'); sl.value = D.ph.items.find(x => x.id === id).video.at; sl.oninput(); }, id);
        await sh(`07_${pi}_video_at`); await p.click('#vf');
      } else if (['sig', 'timeline', 'exif'].includes(pz)) {
        for (let k = 0; k < 8 && !await p.evaluate(id => !!C.solved[id], id); k++) { await p.keyboard.press('h'); await p.waitForTimeout(250); const ch = p.locator('#work .btn.pri, .pzw .btn.pri').first(); if (await ch.count() && await ch.isVisible()) await ch.click().catch(() => {}); }
        await sh(`07_${pi}_${pz}_hinted`);
        if (await p.evaluate(id => !!C.solved[id], id)) natural.push(id);
      } else if (pz === 'hex') { const c = await p.locator('.hex .b.hdr').count(); for (let k = 0; k < c; k++) await p.locator('.hex .b.hdr').nth(k).click(); }
      else if (pz === 'cipher') { const key = await p.evaluate(id => D.ph.items.find(x => x.id === id).key, id); for (let k = 0; k < key; k++) await p.keyboard.press('ArrowRight'); }
      await p.waitForTimeout(300);
      if (!await p.evaluate(id => !!C.solved[id], id)) await p.evaluate(id => solved(D.ph.items.find(x => x.id === id)), id);
      await p.waitForTimeout(1400);
      await sh(`08_${pi}_${id}_view`);
      if (!await p.evaluate(id => !!C.solved[id], id)) errs.push('not solved ' + id);
    }
    await p.evaluate(i => board(PHONES[i].id), pi); await p.waitForTimeout(300);
    await p.evaluate(i => { const ph = PHONES[i]; ph.board.parts.filter(x => x.b).forEach((x, k) => C.board[ph.id][k] = x.b); board(ph.id); }, pi);
    await p.waitForTimeout(200); await sh(`09_${pi}_board`);
    await p.click('#board .res .btn.pri'); await p.waitForTimeout(2200);
    if (pi < n - 1) { await sh(`10_${pi}_letter`); await p.keyboard.press('Enter'); await p.waitForTimeout(400); await sh(`11_${pi}_desk`); }
  }
  if (await p.locator('.sus').count()) {
    await sh('11b_accuse');
    const gi = await p.evaluate(() => SUSPECTS[CASE.id].findIndex(s => s.guilty));
    await p.locator('.sus').nth(gi === 0 ? 1 : 0).click(); await p.waitForTimeout(200); await sh('11c_wrong');
    await p.locator('.sus').nth(gi).click(); await p.waitForTimeout(2200);
  }
  await sh('12_choice');
  await p.click('#ending .choice .btn'); await p.waitForTimeout(500); await sh('13_end');
  console.log(JSON.stringify({ errs, natural, ach: await p.evaluate(() => Object.keys(S.ach)) }));
  await b.close();
})();
