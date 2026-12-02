const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('signallost1', JSON.stringify({ lang: 'ru', started: true, got: 3, unlocked: { lisa: 1, mark: 1, viktor: 1, anna: 1 } })); } });
  await p.goto('http://localhost:8811/'); await p.waitForTimeout(300);
  for (const [pi, id] of [[0, 'l_fest'], [0, 'l_note'], [0, 'l_msg'], [1, 'm_voice'], [2, 'v_note']]) {
    await p.evaluate(([pi, id]) => { device(PHONES[pi]); work({ pz: D.ph.items.find(x => x.id === id) }); }, [pi, id]); await p.waitForTimeout(300);
    for (let k = 0; k < 14 && !(await p.evaluate(id => !!C.solved[id], id)); k++) { await p.keyboard.press('h'); await p.waitForTimeout(120); if (id === 'l_msg') await p.locator('.hex .b.hdr.hov').first().click().catch(() => {}); if (id === 'v_note' && k === 0) { const key = await p.evaluate(() => D.ph.items[0].key); for (let j = 0; j < key; j++) await p.keyboard.press('ArrowRight'); } }
    if (id === 'l_fest') await p.screenshot({ path: '../shots/hint_strips.png' });
    console.log(id, await p.evaluate(id => !!C.solved[id], id));
  }
  console.log(errs); await b.close(); })();
