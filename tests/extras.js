const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.stack.split('\n').slice(0, 3).join(' | '))); p.on('console', m => { if (m.type() === 'error' && !/fonts|ERR_TUNNEL|net::|Failed to load/.test(m.text())) errs.push(m.text()); });
  await p.addInitScript(() => { if (!localStorage.getItem('x')) { localStorage.clear(); localStorage.setItem('x', 1); localStorage.setItem('signallost1', JSON.stringify({ v: 2, lang: 'ru', started: true, case: 'lisa', cases: {}, ach: {}, eco: { money: 500, xp: 60 } })); } });
  await p.goto('http://localhost:8811/'); await p.waitForTimeout(500);
  const sh = n => p.screenshot({ path: `/home/user/signallost/shots/x_${n}.png` });
  await p.click('[data-a=arc]'); await p.waitForTimeout(300); await p.locator('.afolder').first().click(); await p.waitForTimeout(600);
  if (await p.locator('#letter.on').count()) { await p.click('#letter'); await p.waitForTimeout(900); await p.keyboard.press('Enter'); await p.waitForTimeout(500); }
  await sh('1_desk');
  await p.keyboard.press('r'); await p.waitForTimeout(300); await p.click('[data-t="1"]'); await p.waitForTimeout(500); await sh('2_radio');
  const on = await p.evaluate(() => MUSIC.on); await p.keyboard.press('Escape'); await p.evaluate(() => modal());
  await p.keyboard.press('m'); await p.waitForTimeout(300); await p.click('[data-th="green"]'); await p.waitForTimeout(300); await sh('3_shop');
  await p.click('[data-lb]'); await p.waitForTimeout(800); await sh('4_lb'); await p.evaluate(() => modal());
  await p.keyboard.press('a'); await p.waitForTimeout(300); await sh('5_assist'); await p.evaluate(() => modal());
  await p.keyboard.press('m'); await p.click('[data-ed]'); await p.fill('#ed1', 'Мой тест'); await p.fill('#ed4', 'Привет\n> Привет, где ты?\nУ маяка'); await p.fill('#ed5', 'маяк'); await sh('6_editor'); await p.click('[data-ok]'); await p.waitForTimeout(300);
  const n = await p.evaluate(() => CASES.length); const th = await p.evaluate(() => S.eco.theme);
  console.log(JSON.stringify({ errs, musicOn: on, cases: n, theme: th }));
  await b.close();
})();
