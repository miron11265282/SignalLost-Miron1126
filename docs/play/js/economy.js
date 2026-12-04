// 1.6: деньги, опыт и уровни, магазин оформления, рейтинг (Supabase, по желанию), редактор своих дел.
'use strict';
(() => {
  const SB = 'https://rkoezslxozormipeyutc.supabase.co', KEY = 'sb_publishable_uo17vCXdPHkBC8g2pm2ocg_XQwHXVcn';
  if (window.MIRON) MIRON.init({ game: 'signallost' });
  const eco = () => { const e = S.eco || (S.eco = {}); if (e.money == null) e.money = 0; if (e.xp == null) e.xp = 0; if (!e.themes) e.themes = ['wood']; if (!e.theme) e.theme = 'wood'; if (!e.id) e.id = 'p' + Math.random().toString(36).slice(2, 10); return e; };
  const TITLES = [T('Стажёр', 'Intern'), T('Техник', 'Technician'), T('Мастер', 'Repairman'), T('Эксперт', 'Expert'), T('Детектив', 'Detective'), T('Легенда', 'Legend')];
  const level = () => Math.min(TITLES.length - 1, Math.floor(Math.sqrt(eco().xp / 25)));
  const THEMES = { wood: { n: T('Орех (по умолчанию)', 'Walnut (default)'), p: 0 }, cool: { n: T('Холодная лампа', 'Cold lamp'), p: 150 }, green: { n: T('Зелёное сукно', 'Green baize'), p: 180 }, red: { n: T('Красный свет', 'Red light'), p: 220 } };
  function earn(m, x) { const e = eco(); const lv = level(); e.money += m; e.xp += x; if (level() > lv) setTimeout(() => toast(`<b style="color:var(--amb)">${t('Новый уровень', 'Level up')}</b> · ${L(TITLES[level()])}`), 900); save(); }
  function applyTheme() { const d = document.getElementById('desk'); if (d) d.dataset.th = eco().theme; }
  // награды: оборачиваем глобальные функции игры
  const _solved = window.solved; window.solved = function (it) { const first = !C.solved[it.id]; _solved(it); if (first) earn(20, 10); };
  const _ending = window.ending; window.ending = function (k) { const first = !C.ending; _ending(k); if (first) { earn(200 + (C.hints ? 0 : 100), 120); } };
  const _desk = window.desk; window.desk = function () {
    _desk(); applyTheme(); const el = document.getElementById('desk'); if (!el) return;
    const b = document.createElement('button'); b.className = 'btn'; b.style.cssText = 'position:absolute;right:60px;bottom:50px';
    b.innerHTML = `₽ ${eco().money} · ${L(TITLES[level()])} <span class="k">M</span>`; b.onclick = shop; el.appendChild(b);
  };
  function shop() {
    const e = eco();
    const body = () => `<h2>${t('Магазин и профиль', 'Shop and profile')}</h2>
      <div class="row"><label>${t('Деньги', 'Money')}: <b>₽ ${e.money}</b> · ${t('Уровень', 'Level')} ${level() + 1} ${L(TITLES[level()])} · XP ${e.xp}</label></div>
      <div class="items">${Object.entries(THEMES).map(([k, v]) => `<div class="it go" data-th="${k}"><span class="ico">${IC.files}</span>${esc(L(v.n))}<span class="s ${e.theme === k ? 'ok' : ''}">${e.theme === k ? t('выбрано', 'selected') : e.themes.includes(k) ? t('выбрать', 'select') : '₽ ' + v.p}</span></div>`).join('')}
      <div class="it go" data-forgive><span class="ico">${IC.info}</span>${t('Простить одну подсказку в этом деле', 'Forgive one hint in this case')}<span class="s">₽ 80</span></div></div>
      <div class="acts"><button class="btn" data-lb>${t('Рейтинг', 'Leaderboard')}</button><button class="btn" data-ed>${t('Редактор дел', 'Case editor')}</button><button class="btn pri" data-x>${t('Закрыть', 'Close')}</button></div>`;
    const bind = d => d.onclick = ev => {
      if (ev.target.closest('[data-x]')) return modal();
      if (ev.target.closest('[data-lb]')) return board_();
      if (ev.target.closest('[data-ed]')) return editor();
      const th = ev.target.closest('[data-th]'); if (th) { const k = th.dataset.th, v = THEMES[k]; if (!e.themes.includes(k)) { if (e.money < v.p) return toast(t('Не хватает денег.', 'Not enough money.')); e.money -= v.p; e.themes.push(k); } e.theme = k; save(); applyTheme(); SND.fx.click(); modal(body(), bind); }
      if (ev.target.closest('[data-forgive]')) { if (e.money < 80 || !C.hints) return toast(C.hints ? t('Не хватает денег.', 'Not enough money.') : t('В этом деле нет подсказок.', 'No hints used in this case.')); e.money -= 80; C.hints--; save(); modal(body(), bind); toast(t('Одна подсказка прощена.', 'One hint forgiven.')); }
    };
    modal(body(), bind);
  }
  // рейтинг: если сервер недоступен, игра работает как обычно
  function score() { let s = eco().xp; Object.entries(S.cases || {}).forEach(([id, c]) => { if (c.ending) s += 1000 - 40 * (c.hints || 0) - 100 * (c.miss || 0); }); return Math.max(0, s); }
  async function board_() {
    const e = eco(); const nick = (S.set && S.set.nick) || '';
    modal(`<h2>${t('Рейтинг мастеров', 'Leaderboard')}</h2><div class="row"><label>${t('Ваш счёт', 'Your score')}: <b>${score()}</b></label></div><div class="row"><label>${t('Имя', 'Name')}</label><input id="nk" maxlength="16" value="${esc(nick)}" style="background:#0e0e10;border:1px solid #333;color:var(--ink);padding:6px 10px;border-radius:5px"><button class="btn" id="snd">${t('Отправить счёт', 'Submit score')}</button></div><div class="row"><button class="btn" id="acc">${t('Аккаунт Miron: один на все игры', 'Miron account: one for all games')}</button></div><div class="items" id="lbl"><div class="it">${t('Загрузка…', 'Loading…')}</div></div><div class="acts"><button class="btn pri" data-x>${t('Закрыть', 'Close')}</button></div>`, d => {
      d.querySelector('[data-x]').onclick = () => modal();
      const load = async () => { const box = d.querySelector('#lbl'); try { const r = await fetch(`${SB}/rest/v1/signallost_scores?select=name,score&order=score.desc&limit=10`, { headers: { apikey: KEY, Authorization: 'Bearer ' + KEY } }); if (!r.ok) throw 0; const j = await r.json(); box.innerHTML = j.length ? j.map((x, i) => `<div class="it"><b style="width:28px">${i + 1}</b>${esc(x.name)}<span class="s ok">${x.score}</span></div>`).join('') : `<div class="it">${t('Пока пусто. Будь первым.', 'Empty so far. Be the first.')}</div>`; } catch (er) { box.innerHTML = `<div class="it">${t('Нет связи с рейтингом. Игра работает и без него.', 'The leaderboard is unreachable. The game works without it.')}</div>`; } };
      d.querySelector('#snd').onclick = async () => { const nm = d.querySelector('#nk').value.trim().slice(0, 16); if (!nm) return toast(t('Введи имя.', 'Enter a name.')); S.set = S.set || {}; S.set.nick = nm; save();
        // общий аккаунт всех игр Мирона (js/miron.js): счёт пишет только его владелец
        try { const ses = await MIRON.session(); if (!ses) throw 0; await MIRON.rest('signallost_scores?on_conflict=pid', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: { pid: e.id, name: nm, score: score(), user_id: ses.user.id, updated_at: new Date().toISOString() } }); Object.keys(S.ach || {}).forEach(id => MIRON.ach('signallost', id)); toast(t('Счёт отправлен.', 'Score submitted.')); load(); } catch (er) { toast(t('Не удалось отправить.', 'Could not submit.')); } };
      d.querySelector('#acc').onclick = () => MIRON.panel(S.lang);
      load();
    });
  }
  // простой редактор: одно дело из одного телефона с перепиской
  function editor() {
    modal(`<h2>${t('Редактор дел', 'Case editor')}</h2><div class="tnote">${t('Создай короткое дело: письмо клиента, телефон с PIN и переписка (строка с «>» в начале — исходящее). Улика — слово, которое попадёт в блокнот.', 'Make a short case: a client letter, a PIN-locked phone and a chat (a line starting with ">" is outgoing). The clue is a word that lands in the notebook.')}</div>
      <div class="row"><label>${t('Название', 'Title')}</label><input id="ed1" maxlength="30" style="width:300px"></div>
      <div class="row"><label>${t('Письмо', 'Letter')}</label><textarea id="ed2" rows="3" style="width:300px"></textarea></div>
      <div class="row"><label>PIN</label><input id="ed3" maxlength="4" value="1234" style="width:80px"></div>
      <div class="row"><label>${t('Переписка', 'Chat')}</label><textarea id="ed4" rows="4" style="width:300px" placeholder="Привет&#10;> Привет, ты где?"></textarea></div>
      <div class="row"><label>${t('Улика', 'Clue')}</label><input id="ed5" maxlength="20" style="width:200px"></div>
      <div class="acts"><button class="btn" data-x>${t('Отмена', 'Cancel')}</button><button class="btn pri" data-ok>${t('Создать дело', 'Create case')}</button></div>`, d => {
      d.querySelector('[data-x]').onclick = () => modal();
      d.querySelector('[data-ok]').onclick = () => {
        const v = i => d.querySelector('#ed' + i).value.trim(); const ttl = v(1), pin = v(3).replace(/\D/g, '').padEnd(4, '0').slice(0, 4), clue = v(5) || 'улика';
        const lines = v(4).split('\n').filter(Boolean); if (!ttl || !lines.length) return toast(t('Нужны название и переписка.', 'A title and a chat are needed.'));
        const c = { id: 'u' + Date.now().toString(36), title: ttl, letter: v(2) || ttl, pin, clue, lines };
        const all = JSON.parse(localStorage.getItem('slCustom') || '[]'); all.push(c); localStorage.setItem('slCustom', JSON.stringify(all)); addCustom(c); modal(); toast(t('Дело добавлено в архив.', 'The case was added to the archive.'));
      };
    });
  }
  function addCustom(c) {
    const wid = 'u_' + c.id; WORDS[wid] = { cat: 'what', t: { ru: c.clue, en: c.clue } };
    CASES.push({ id: c.id, no: CASES.length + 1, year: new Date().getFullYear(), title: { ru: c.title, en: c.title }, short: { ru: 'Своё дело', en: 'Custom case' }, from: { ru: 'Своё дело', en: 'Custom case' }, letter: { ru: c.letter, en: c.letter }, start: [],
      num: String(CASES.length + 1).padStart(4, '0'), board: { ru: 'Дело · ' + c.title, en: 'Case · ' + c.title }, endings: { end: { btn: { ru: 'Закрыть дело', en: 'Close the case' }, title: { ru: 'Дело закрыто', en: 'Case closed' }, text: { ru: 'Ты разобрался. Это дело — твоё.', en: 'You figured it out. This case is yours.' }, shot: 'sea' } },
      final: { title: { ru: 'Готово', en: 'Done' }, text: { ru: 'Все улики собраны.', en: 'All clues collected.' }, shot: 'sea' },
      phones: [{ id: c.id + '_p', model: 'bar', modelName: 'Custom', year: 2010, title: { ru: 'Телефон из дела', en: 'Phone from the case' }, owner: { ru: 'Неизвестный', en: 'Unknown' }, note: { ru: 'Свой телефон.', en: 'A custom phone.' },
        lock: { type: 'pin', code: c.pin, hint: { ru: 'Код ' + c.pin, en: 'Code ' + c.pin } }, wallpaper: 'lcd',
        items: [{ id: c.id + '_m', app: 'msg', puzzle: 'hex', contact: { ru: 'Переписка', en: 'Chat' }, gain: [wid], msgs: c.lines.map((l, i) => ({ s: i + 1, me: l.startsWith('>') ? 1 : 0, tm: '12:0' + (i % 10), t: { ru: l.replace(/^>\s*/, ''), en: l.replace(/^>\s*/, '') }, bad: i % 2 })) }],
        board: { parts: [{ ru: 'Главное в деле: ', en: 'The key to the case: ' }, { b: wid, c: 'what' }, { ru: '.', en: '.' }], hint: { ru: 'Прочти переписку.', en: 'Read the chat.' } }, after: { ru: 'Готово.', en: 'Done.' } }] });
  }
  try { JSON.parse(localStorage.getItem('slCustom') || '[]').forEach(addCustom); } catch (e) {}
  addEventListener('keydown', e => { if ((e.key === 'm' || e.key === 'M' || e.key === 'ь' || e.key === 'Ь') && document.getElementById('desk').classList.contains('on')) shop(); });
  window.SLECO = { shop, score, earn };
})();
