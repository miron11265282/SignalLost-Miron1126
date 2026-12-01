const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const L of ['ru', 'en']) {
    const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
    await p.addInitScript(l => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('signallost1', JSON.stringify({ lang: l, started: true, got: 3, unlocked: { lisa: 1, mark: 1, viktor: 1, anna: 1 }, boardDone: { lisa: 1 } })); } }, L);
    await p.goto('http://localhost:8811/'); await p.waitForTimeout(400);
    const s = async n => p.screenshot({ path: `site_shots/${L}_${n}.jpg`, type: 'jpeg', quality: 86 });
    await s('title');
    await p.evaluate(() => desk()); await p.waitForTimeout(300); await s('desk');
    const open = async (pi, id, view) => { await p.evaluate(([pi, id, view]) => { device(PHONES[pi]); const it = D.ph.items.find(x => x.id === id); D.view = view; renderOS(); work({ pz: it }); }, [pi, id, view]); await p.waitForTimeout(500); };
    await open(0, 'l_msg', 'thread:l_msg'); await p.locator('.hex .b.hdr').nth(0).click(); await p.locator('.hex .b.hdr').nth(2).click(); await p.locator('.hex .b.hdr').nth(4).hover(); await s('hex');
    await open(0, 'l_fest', 'gal'); await s('strips');
    await open(1, 'm_voice', 'rec'); await p.evaluate(() => { const [a, b] = document.querySelectorAll('.aud input'); a.value = 560; b.value = 820; a.oninput(); }); await p.waitForTimeout(200); await s('audio');
    await open(3, 'a_kids', 'gal'); await s('tiles');
    await open(2, 'v_note', 'note'); for (let k = 0; k < 2; k++) await p.keyboard.press('ArrowRight'); await s('cipher');
    await p.evaluate(() => { S.board.mark = { 0: 'severny', 1: 'goose' }; board('mark'); }); await p.waitForTimeout(300); await s('board');
    await p.close();
  }
  await b.close();
})();
