// Signal Lost — экраны, телефоны, доска улик, сохранение.
'use strict';
const VER = '1.7.0';
const GH = 'https://github.com/miron11265282/SignalLost-Miron1126', TG = 'https://t.me/miron1126';
const KEY = 'signallost1';
const $ = s => document.querySelector(s);
const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

let S, C, CASE, PHONES;
const fresh = () => ({ v: 2, lang: (navigator.language || 'ru').startsWith('ru') ? 'ru' : 'en', vol: 0.7, amb: true, started: false, case: 'lisa', cases: {}, ach: {} });
const freshCase = cs => ({ got: 0, unlocked: {}, solved: {}, hex: {}, words: [...cs.start], board: {}, boardDone: {}, hints: 0, ending: null, after: -1 });
function setCase(id) {
  CASE = CASES.find(c => c.id === id) || CASES[0]; S.case = CASE.id; PHONES = CASE.phones;
  C = S.cases[CASE.id] = Object.assign(freshCase(CASE), S.cases[CASE.id] || {});
}
function load() {
  let raw = null; try { raw = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  S = Object.assign(fresh(), raw || {});
  if (raw && raw.solved && !raw.cases) { // сохранение 1.0 → дело Лизы
    const c = {}; ['got', 'unlocked', 'solved', 'hex', 'words', 'board', 'boardDone', 'hints', 'ending', 'after'].forEach(k => { if (k in raw) c[k] = raw[k]; delete S[k]; });
    S.cases = { lisa: Object.assign(freshCase(CASES[0]), c) }; S.v = 2;
  }
  setCase(S.case);
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} hub(); }
const t = (ru, en) => S.lang === 'ru' ? ru : en;
const L = o => o == null ? '' : typeof o === 'string' ? o : o[S.lang];

// ---------- значки ----------
const IC = {
  gal: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/></svg>',
  msg: '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>',
  rec: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>',
  note: '<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M9 10h7M9 14h7M9 18h4"/></svg>',
  back: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 5l-7 7 7 7"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/></svg>',
  files: '<svg viewBox="0 0 24 24"><path d="M3 6h7l2 2h9v11H3z"/></svg>',
  soc: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path d="M3 5h13v9H8l-5 4zM18 9h3v9l-3-2h-6"/></svg>',
  vid: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/></svg>',
  mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 6l9 7 9-7"/></svg>',
  web: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
  calls: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 6a2 2 0 012-2z"/></svg>',
};
const APPN = { gal: T('Галерея', 'Gallery'), msg: T('Сообщения', 'Messages'), rec: T('Диктофон', 'Recorder'), note: T('Заметки', 'Notes'), files: T('Файлы', 'Files'), mail: T('Почта', 'Mail'), web: T('Браузер', 'Browser'), calls: T('Звонки', 'Calls'), soc: T('Лента', 'Feed'), chat: T('Диалоги', 'Chats'), vid: T('Видео', 'Video') };
const LOCKT = { lisa: ['03:12', T('сб, 15 октября', 'Sat, October 15')], mark: ['06:48', T('15.10.2011', '15.10.2011')], viktor: ['23:59', T('03.03.2012', '03.03.2012')], anna: [null, null] };

// ---------- сцена ----------
function fit() {
  const st = $('#stage'), k = Math.min(innerWidth / 1600, innerHeight / 900);
  st.style.transform = `translate(-50%,-50%) scale(${k})`; st.style.transformOrigin = '50% 50%'; st.style.left = '50%'; st.style.top = '50%';
  st.style.marginLeft = '0'; st.style.marginTop = '0';
}
addEventListener('resize', fit);
let cur = null, cleanup = [];
function show(id) {
  cleanup.forEach(f => { try { f(); } catch (e) {} }); cleanup = [];
  document.querySelectorAll('.scr').forEach(s => s.classList.toggle('on', s.id === id)); cur = id;
}
let tt;
function toast(msg, bad) { const e = $('#toast'); e.innerHTML = msg; e.className = 'on' + (bad ? ' bad' : ''); clearTimeout(tt); tt = setTimeout(() => e.className = '', 3800); }
function modal(html, on) { const m = $('#modal'); if (html == null) { m.className = ''; m.innerHTML = ''; return; } m.innerHTML = ''; const d = h('div', 'dlg', html); m.appendChild(d); m.className = 'on'; m.onclick = e => { if (e.target === m) modal(); }; on && on(d); return d; }

function ach(id) {
  if (S.ach[id]) return; S.ach[id] = Date.now(); save();
  if (window.MIRON) try { MIRON.ach('signallost', id); } catch (e) {}
  const a = ACH.find(x => x.id === id); if (a) setTimeout(() => toast(`<b style="color:var(--amb)">${t('Достижение', 'Achievement')}</b> · ${esc(L(a.t))}`), 600);
}
function hub() {
  if (!window.mironHub || !window.mironHub.report) return;
  try { window.mironHub.report({ level: Object.keys(C.boardDone).length, money: t('Улик: ', 'Clues: ') + C.words.length,
    achievements: ACH.map(a => ({ id: a.id, icon: '◆', name: L(a.t), desc: L(a.d), got: !!S.ach[a.id] })) }); } catch (e) {}
}
function gain(ids) {
  const nw = (ids || []).filter(w => !C.words.includes(w)); if (!nw.length) return [];
  C.words.push(...nw); save();
  toast(`<b style="color:var(--amb)">${t('Новые улики', 'New clues')}:</b> ` + nw.map(w => esc(L(WORDS[w].t))).join(', '));
  return nw;
}

// ---------- титул ----------
function title() {
  const el = $('#title'); el.innerHTML = '';
  const bg = h('div', 'bg'); bg.style.backgroundImage = `url(${PHOTO.render('festival', S.lang, '', 'new').toDataURL()})`;
  el.append(bg, h('div', 'rain'), h('div', 'shade'), h('div', 'blinds'));
  const has = S.started && C.got + Object.keys(C.solved).length + Object.keys(C.unlocked).length > 0;
  const inn = h('div', 'in', `<div class="tag"><span class="bars lost"><i></i><i></i><i></i><i></i></span>${t('нет сети', 'no service')}</div>
    <h1>SIGNAL <span>LOST</span></h1><div class="sub">${t('Дело Лизы Орловой', 'The Lisa Orlova case')}</div>
    <div class="menu">${has ? `<button class="btn pri" data-a="cont">${t('Продолжить', 'Continue')} <small style="opacity:.6;font-weight:400;margin-left:6px">${esc(L(CASE.short))}</small></button>` : ''}
    <button class="btn ${has ? '' : 'pri'}" data-a="arc">${t('Архив дел', 'Case archive')}</button>
    <button class="btn" data-a="ach">${t('Достижения', 'Achievements')}</button>
    <button class="btn" data-a="set">${t('Настройки', 'Settings')}</button>
    ${window.mironHub || /Electron/.test(navigator.userAgent) ? `<button class="btn ghost" data-a="quit">${t('Выход', 'Quit')}</button>` : ''}</div>`);
  el.appendChild(inn);
  el.appendChild(h('div', 'foot', `<span>v${VER} · Miron1126</span><a href="${GH}" target="_blank">GitHub</a><a href="${TG}" target="_blank">Telegram</a><span>${t('Все люди, места и устройства вымышлены. Снимки и портреты нарисованы в игре.', 'All people, places and devices are fictional. Photos and portraits are drawn in the game.')}</span>`));
  el.appendChild(langSw(title));
  inn.onclick = e => {
    const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a; SND.init(); SND.fx.click();
    if (a === 'cont') desk();
    if (a === 'arc') archive();
    if (a === 'ach') achDlg();
    if (a === 'set') settings();
    if (a === 'quit') window.close();
  };
  show('title');
}
function langSw(re) {
  const d = h('div', 'langsw', `<button data-l="ru" class="${S.lang === 'ru' ? 'on' : ''}">RU</button><button data-l="en" class="${S.lang === 'en' ? 'on' : ''}">EN</button>`);
  d.onclick = e => { const l = e.target.dataset.l; if (l && l !== S.lang) { S.lang = l; document.documentElement.lang = l; save(); re(); } };
  return d;
}

// ---------- архив дел ----------
const caseDone = id => !!(S.cases[id] && S.cases[id].ending);
function archive() {
  const el = $('#letter'); el.innerHTML = '';
  el.appendChild(topbar(t('Архив дел', 'Case archive'), t('выбери папку', 'pick a folder'), title_));
  const wrap = h('div', 'arch');
  CASES.forEach((cs, i) => {
    const open = i === 0 || caseDone(CASES[i - 1].id), st = S.cases[cs.id], done = caseDone(cs.id), going = st && (Object.keys(st.solved || {}).length || Object.keys(st.unlocked || {}).length);
    const d = h('div', 'afolder' + (open ? '' : ' locked'), `<div class="tabn">№${cs.num}</div><div class="no">${String(cs.no).padStart(2, '0')}</div>
      <h3>${esc(L(cs.title))}</h3><p>${esc(L(cs.short))}</p><div class="meta">${cs.year} · ${cs.phones.length} ${t('устр.', 'devices')}</div>
      <div class="stmp">${done ? t('РАСКРЫТО', 'SOLVED') : going ? t('В РАБОТЕ', 'IN PROGRESS') : open ? t('НОВОЕ', 'NEW') : t('ЗАКРЫТО', 'LOCKED')}</div>`);
    d.style.setProperty('--r', [-2, 1.5, -1, 2, -1.5][i % 5] + 'deg');
    if (open) d.onclick = () => {
      SND.fx.paper();
      const start = () => { S.started = true; setCase(cs.id); save(); if (!Object.keys(C.unlocked).length && !C.got) caseCard(() => letter(L(CASE.letter), L(CASE.from), desk)); else desk(); };
      if (done) modal(`<h2>${esc(L(cs.title))}</h2><p style="color:var(--dim)">${t('Дело раскрыто. Открыть заново с начала?', 'Case solved. Start it over?')}</p><div class="acts"><button class="btn" data-x>${t('Смотреть как есть', 'Open as is')}</button><button class="btn pri" data-y>${t('Заново', 'Restart')}</button></div>`,
        dd => { dd.querySelector('[data-x]').onclick = () => { modal(); start(); }; dd.querySelector('[data-y]').onclick = () => { modal(); S.cases[cs.id] = freshCase(cs); start(); }; });
      else start();
    };
    wrap.appendChild(d);
  });
  for (let i = CASES.length; i < 5; i++) wrap.appendChild(h('div', 'afolder locked soon', `<div class="no">${String(i + 1).padStart(2, '0')}</div><h3>${t('Скоро', 'Coming soon')}</h3><p>${t('Папка ещё запечатана.', 'The folder is still sealed.')}</p><div class="stmp">${t('СКОРО', 'SOON')}</div>`));
  el.appendChild(wrap); show('letter');
}

// ---------- письма ----------
// титульная карточка дела: печатается под дождём, пропуск — клик или Enter
function caseCard(next) {
  const el = $('#letter'); el.innerHTML = '';
  const bg = h('div', 'bg'); bg.style.cssText = 'position:absolute;inset:0;background-size:cover;filter:brightness(.45) blur(2px)';
  bg.style.backgroundImage = `url(${PHOTO.render(CASE.final && CASE.final.shot || 'sea', S.lang, '', 'new').toDataURL()})`;
  const c = h('div', 'ccard', `<div class="cn">${t('ДЕЛО №', 'CASE №')}${esc(CASE.num)}</div><div class="cy">${CASE.year}</div><div class="ct">${esc(L(CASE.title))}</div>`);
  el.append(bg, h('div', 'rain'), h('div', 'shade'), c); show('letter');
  let gone = false; const go = () => { if (gone) return; gone = true; el.onclick = null; c.classList.add('out'); setTimeout(next, 600); };
  el.onclick = go; setTimeout(go, 4200); SND.fx.paper();
}
function letter(text, from, next) {
  const el = $('#letter'); el.innerHTML = '';
  const p = h('div', 'paper', `<div class="from">${esc(from)}</div><div class="txt">${esc(text)}</div>`);
  const b = h('button', 'btn pri next', t('Взяться за дело', 'Take the case') + ' <span class="k">Enter</span>');
  b.onclick = () => { SND.fx.paper(); next(); };
  el.append(p, b); SND.fx.paper(); show('letter');
}

// ---------- корпус телефона ----------
const DIM = {
  slider: { w: 330, h: 640, s: [25, 66, 280, 392] },
  flip: { w: 320, h: 740, s: [28, 44, 264, 290] },
  bar: { w: 290, h: 650, s: [32, 64, 226, 236] },
  smart: { w: 340, h: 700, s: [12, 12, 316, 676] },
  laptop: { w: 600, h: 440, s: [38, 30, 524, 330] },
  usb: { w: 600, h: 520, s: [30, 28, 540, 340] },
  sd: { w: 600, h: 520, s: [30, 28, 540, 340] },
};
function phoneEl(model) {
  const d = DIM[model], p = h('div', 'ph ' + model); p.style.width = d.w + 'px'; p.style.height = d.h + 'px';
  if (model === 'slider') p.innerHTML = '<div class="body"></div><div class="spk"></div><div class="kL"></div><div class="kR"></div><div class="nav"></div>';
  if (model === 'flip') p.innerHTML = '<div class="hinge" style="top:346px;height:40px"></div><div class="lid" style="height:360px"></div><div class="base" style="top:378px;height:362px"></div><div class="navk" style="top:404px"></div>'
    + `<div class="pad" style="left:38px;right:38px;top:474px">${'1 2 3 4 5 6 7 8 9 * 0 #'.split(' ').map(k => `<i>${k}</i>`).join('')}</div>`;
  if (model === 'bar') p.innerHTML = '<div class="body"></div><div class="logo" style="top:30px">BASALT</div><div class="bez" style="left:20px;top:52px;width:250px;height:260px"></div>'
    + `<div class="pad" style="left:34px;right:34px;top:400px">${'1 2 3 4 5 6 7 8 9 * 0 #'.split(' ').map(k => `<i>${k}</i>`).join('')}</div><div class="pad" style="left:34px;right:34px;top:338px;grid-template-columns:1fr 1.4fr 1fr"><i></i><i style="border-radius:20px"></i><i></i></div>`;
  if (model === 'smart') p.innerHTML = '<div class="body"></div><div class="cam"></div>';
  if (model === 'laptop') p.innerHTML = '<div class="lid"></div><div class="kb"><div class="keys">' + '<i></i>'.repeat(48) + '</div><div class="pad"></div></div>';
  if (model === 'usb' || model === 'sd') p.innerHTML = '<div class="mon"></div><div class="neck"></div><div class="foot"></div><div class="tower"><div class="port"></div><div class="' + (model === 'usb' ? 'stick' : 'card') + '"></div><div class="led"></div></div>';
  const sc = h('div', 'scrn'); const [l, tp, w, hh] = d.s; Object.assign(sc.style, { left: l + 'px', top: tp + 'px', width: w + 'px', height: hh + 'px' });
  p.appendChild(sc);
  return { p, sc };
}

// ---------- стол ----------
function deskGrain() {
  const c = document.createElement('canvas'); c.width = 400; c.height = 400; const g = c.getContext('2d');
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${Math.random() < 0.5 ? '0,0,0' : '255,230,200'},${Math.random() * 0.06})`; g.fillRect(Math.random() * 400, Math.random() * 400, 1 + Math.random() * 40, 1); }
  return c.toDataURL();
}
let grainURL = null;
const doneItems = ph => ph.items.filter(i => !i.ok).every(i => C.solved[i.id]);
function desk() {
  if (C.after >= 0) { const ph = PHOTOS_AFTER(); return; }
  const el = $('#desk'); el.innerHTML = '';
  grainURL = grainURL || deskGrain();
  const gr = h('div', 'grain'); gr.style.backgroundImage = `url(${grainURL})`;
  el.append(h('div', 'wood'), gr);
  const mat = h('div', 'mat', `<div class="lbl">${t('СТАНЦИЯ ВОССТАНОВЛЕНИЯ ДАННЫХ', 'DATA RECOVERY STATION')}</div>`); el.appendChild(mat);
  const n = C.got + 1;
  PHONES.slice(0, n).forEach((ph, i) => {
    const big = DIM[ph.model].w > 400, two = n > 3, per = two ? Math.ceil(n / 2) : n;
    const { p, sc } = phoneEl(ph.model); const sx = Math.min((two ? 0.4 : 0.5) * (big ? 0.62 : 1), two ? 230 / DIM[ph.model].h : 9);
    const w = DIM[ph.model].w * sx, hh = DIM[ph.model].h * sx;
    const row = two ? (i < per ? 0 : 1) : 0, col = two ? i % per : i, cnt = two ? (row ? n - per : per) : n;
    const cx = 300 + 900 / (cnt + 1) * (col + 1), cy = two ? (row ? 590 : 300) : 450;
    const d = h('div', 'dphone'); d.style.left = cx - w / 2 + 'px'; d.style.top = cy - hh / 2 - 10 + 'px'; d.style.width = w + 'px'; d.style.height = hh + 'px';
    const r = [-6, 4, -3, 5, -4, 3][i] || 0; d.style.transform = `rotate(${r}deg)`; d.style.setProperty('--r', r + 'deg');
    p.style.transform = `scale(${sx})`; p.style.transformOrigin = '0 0';
    sc.style.background = C.unlocked[ph.id] ? 'linear-gradient(160deg,#1b2633,#05070a)' : 'linear-gradient(160deg,#111,#000)';
    sc.innerHTML = '<div style="position:absolute;inset:0;background:linear-gradient(120deg,rgba(255,255,255,.08),transparent 40%)"></div>';
    d.appendChild(p);
    const st = C.boardDone[ph.id] ? ['done', t('ДЕЛО ЗАКРЫТО', 'CLOSED')] : doneItems(ph) ? ['work', t('НА ДОСКУ', 'TO THE BOARD')] : C.unlocked[ph.id] ? ['work', t('В РАБОТЕ', 'IN PROGRESS')] : ['new', t('НОВЫЙ', 'NEW')];
    d.appendChild(h('div', 'st ' + st[0], st[1]));
    d.appendChild(h('div', 'tape', esc(L(ph.title))));
    d.onclick = () => { SND.fx.click(); device(ph); };
    el.appendChild(d);
  });
  const nb = h('div', 'dobj', `<div class="notebk"><b>${t('Блокнот', 'Notebook')}</b></div><div class="cap">${t('Блокнот', 'Notebook')} <span class="k">N</span></div>`); Object.assign(nb.style, { left: '60px', top: '250px' }); nb.onclick = notebook;
  const fo = h('div', 'dobj', `<div class="folder"><b>${t('ДЕЛО №', 'CASE #') + CASE.num}</b><i>${Object.keys(C.boardDone).length}/${PHONES.length}</i></div><div class="cap">${t('Доска улик', 'Evidence board')} <span class="k">B</span></div>`); Object.assign(fo.style, { left: '1290px', top: '210px' }); fo.onclick = () => board();
  const le = h('div', 'dobj', `<div class="letters"><div></div><div></div><div></div></div><div class="cap">${t('Письма', 'Letters')}</div>`); Object.assign(le.style, { left: '1310px', top: '560px' }); le.onclick = lettersDlg;
  const mug = h('div', 'dobj', '<div class="mug"></div>'); Object.assign(mug.style, { left: '110px', top: '650px', cursor: 'default' });
  el.append(nb, fo, le, mug, h('div', 'lamp'), h('div', 'blinds'));
  el.querySelector('.lamp').style.pointerEvents = 'none';
  el.appendChild(topbar(t('Мастерская', 'Workshop'), t('ночь, дождь', 'night, rain'), null));
  const nxt = PHONES.slice(0, n).find(p => !C.boardDone[p.id]);
  const hint = !nxt ? t('Дело раскрыто.', 'The case is solved.') : !C.unlocked[nxt.id] ? t('Возьми со стола новый телефон.', 'Pick up the new phone on the desk.') : doneItems(nxt) ? t('Всё восстановлено. Открой доску улик и сведи факты.', 'Everything is recovered. Open the evidence board and connect the facts.') : t('Продолжай восстанавливать данные.', 'Keep recovering data.');
  el.appendChild(h('div', 'deskhint', hint));
  { const ab = h('button', 'btn', t('Помощник', 'Assistant') + ' <span class="k">A</span>'); ab.style.cssText = 'position:absolute;left:60px;bottom:50px'; ab.onclick = assistant; el.appendChild(ab); const rb = h('button', 'btn', t('Радио', 'Radio') + ' <span class="k">R</span>'); rb.style.cssText = 'position:absolute;left:230px;bottom:50px'; rb.onclick = radio; el.appendChild(rb); }
  show('desk');
}
function PHOTOS_AFTER() { const ph = PHONES[C.after]; C.after = -1; save(); letter(L(ph.after), t('Новости по делу', 'Case update'), desk); }
function topbar(title, sub, back) {
  const b = h('div', 'top', `${back ? `<button class="btn" data-a="back">${IC.back} ${t('Стол', 'Desk')} <span class="k">Esc</span></button>` : `<button class="btn" data-a="menu">${t('Меню', 'Menu')}</button>`}
    <div class="ttl">${esc(title)}<small>${esc(sub || '')}</small></div><div class="sp"></div>
    <button class="btn" data-a="nb">${t('Блокнот', 'Notebook')} <span class="k">N</span></button><button class="btn" data-a="bd">${t('Доска улик', 'Board')} <span class="k">B</span></button><button class="btn" data-a="set">${t('Настройки', 'Settings')}</button>`);
  b.onclick = e => { const a = e.target.closest('[data-a]'); if (!a) return; SND.fx.click(); ({ back, menu: title_, nb: notebook, bd: () => board(), set: settings })[a.dataset.a](); };
  return b;
}
const title_ = () => title();

// ---------- устройство ----------
let D = null; // { ph, view, sel, work }
function device(ph) {
  const el = $('#device'); el.innerHTML = '';
  if (ph.lock.type === 'none' && !C.unlocked[ph.id]) { C.unlocked[ph.id] = 1; save(); }
  D = { ph, view: C.unlocked[ph.id] ? 'home' : 'lock', work: null, pin: '' };
  el.appendChild(topbar(L(ph.title), `${ph.modelName} · ${ph.year}`, desk));
  const left = h('div', 'left'); const { p, sc } = phoneEl(ph.model); left.appendChild(p); el.appendChild(left);
  if (ph.model === 'flip') p.style.transform = 'scale(.94)';
  if (DIM[ph.model].w > 500) { p.style.transform = 'scale(.92)'; left.style.paddingRight = '40px'; }
  D.sc = sc;
  const right = h('div', 'right'); el.appendChild(right); D.right = right;
  renderOS(); work(null);
  show('device');
}
function osShell() {
  const ph = D.ph, os = h('div', 'os t-' + ph.model);
  const tm = (ph.lt || LOCKT[ph.id] || [])[0] || new Date().toTimeString().slice(0, 5);
  os.innerHTML = `<div class="sb"><span>${tm}</span><span class="sp"></span><span style="opacity:.8">${t('Нет сети', 'No service')}</span><span class="bars"><i></i><i></i><i></i><i></i></span></div><div class="main"></div>`;
  D.sc.innerHTML = ''; D.sc.appendChild(os); return os.querySelector('.main');
}
function wallURL(ph) { if (!ph._wall && ph.wallpaper && ph.wallpaper !== 'lcd') ph._wall = PHOTO.render(ph.wallpaper, S.lang, '', 'new').toDataURL(); return ph._wall; }
function renderOS() {
  const ph = D.ph, m = osShell(), v = D.view;
  if (v === 'lock' && ph.lock.type === 'pass') {
    const lg = h('div', 'login', `<div class="av">${esc(L(ph.owner)).charAt(0)}</div><div style="font-weight:600">${esc(L(ph.owner)).split(',')[0]}</div><input type="password" placeholder="${t('Пароль', 'Password')}" autocomplete="off"><div class="msg" style="opacity:.6;font-size:12px">${t('Подсказка для пароля: «это я и мой год»', 'Password hint: "it\'s me and my year"')}</div>`);
    const inp = lg.querySelector('input');
    inp.onkeydown = e => { e.stopPropagation(); if (e.key !== 'Enter') { SND.fx.key(); return; }
      const v2 = inp.value.trim(); if (v2 === ph.lock.code || (ph.lock.alt || []).includes(v2)) unlock();
      else { SND.fx.bad(); inp.classList.remove('err'); void inp.offsetWidth; inp.classList.add('err'); inp.value = ''; D.fails = (D.fails || 0) + 1; if (D.fails === 3) toast(t('Не выходит? Внизу справа есть подсказка.', 'Stuck? There\'s a hint at the bottom right.')); } };
    m.appendChild(lg); setTimeout(() => inp.focus(), 50); return;
  }
  if (v === 'lock') {
    const lk = h('div', 'lock'); if (wallURL(ph)) lk.style.backgroundImage = `linear-gradient(rgba(0,0,0,.25),rgba(0,0,0,.55)),url(${wallURL(ph)})`;
    const [tm, dt] = ph.lt || LOCKT[ph.id] || [null, null];
    const now = new Date();
    lk.innerHTML = `<div class="clock">${tm || now.toTimeString().slice(0, 5)}</div><div class="date">${dt ? L(dt) : now.toLocaleDateString(S.lang === 'ru' ? 'ru-RU' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'long' })}</div>`;
    if (ph.lock.type === 'pin') {
      const n = ph.lock.code.length;
      lk.innerHTML += `<div class="msg">${t('Введите код', 'Enter code')}</div><div class="dots">${'<i></i>'.repeat(n)}</div>
        <div class="keys">${'1 2 3 4 5 6 7 8 9 C 0 OK'.split(' ').map(k => `<b class="${k.length > 1 || k === 'C' ? 's' : ''}" data-k="${k}">${k === 'C' ? t('Стер.', 'Del') : k}</b>`).join('')}</div>`;
      lk.onclick = e => { const k = e.target.dataset.k; if (k) pinKey(k); };
      if (ph.model === 'bar' || ph.model === 'flip') { lk.querySelector('.keys').style.gridTemplateColumns = 'repeat(3,52px)'; lk.querySelectorAll('.keys b').forEach(b => b.style.height = '30px'); lk.style.paddingTop = '10px'; lk.style.gap = '7px'; lk.querySelector('.clock').style.fontSize = '30px'; }
      updDots(lk);
    } else {
      lk.innerHTML += `<div class="msg">${t('Начертите ключ', 'Draw pattern')}</div><div class="pat"><canvas width="240" height="240"></canvas></div>`;
      setTimeout(() => patternLock(lk.querySelector('canvas')), 0);
    }
    m.appendChild(lk); return;
  }
  const apps = [...new Set(ph.items.map(i => i.app))];
  const bad = a => ph.items.filter(i => i.app === a && !i.ok && !C.solved[i.id]).length;
  const hd = (title, back) => { const x = h('div', 'hd', `<span class="back">${IC.back}</span>${esc(title)}`); x.querySelector('.back').onclick = () => { SND.fx.click(); D.view = back; renderOS(); }; return x; };
  const col = h('div', '', ''); col.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column'; m.appendChild(col);
  if (v === 'home') {
    if (wallURL(ph)) { m.style.backgroundImage = `linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.7)),url(${wallURL(ph)})`; m.style.backgroundSize = 'cover'; m.style.backgroundPosition = 'center'; }
    const g = h('div', 'apps'); apps.forEach(a => { const b = h('div', 'app', `<div class="ic">${IC[a]}</div>${L(APPN[a])}${bad(a) ? `<span class="badge">${bad(a)}</span>` : ''}`); b.onclick = () => { SND.fx.click(); D.view = a; renderOS(); }; g.appendChild(b); });
    col.appendChild(g); return;
  }
  if (v === 'gal') {
    col.appendChild(hd(L(APPN.gal), 'home'));
    const g = h('div', 'grid'); col.appendChild(g); g.style.overflow = 'auto';
    ph.items.filter(i => i.app === 'gal').forEach(it => {
      const th = h('div', 'thumb'); const ok = it.ok || C.solved[it.id];
      const c = ok ? PHOTO.render(it.scene || (it.photos && it.photos[0].scene) || 'sea', S.lang, it.stamp || '', camOf(ph, it)) : noise(it.id);
      th.appendChild(c); if (!ok) th.appendChild(h('span', 'warn', t('ПОВРЕЖДЁН', 'CORRUPT')));
      th.onclick = () => { SND.fx.click(); if (ok && !it.scene) work({ view: it }); else if (ok) { D.view = 'photo:' + it.id; renderOS(); work({ view: it }); } else work({ pz: it }); };
      g.appendChild(th);
    });
    return;
  }
  if (v.startsWith('photo:')) {
    const it = ph.items.find(i => i.id === v.slice(6));
    const vw = h('div', 'viewer'); const x = hd(it.name, 'gal'); vw.appendChild(x); vw.appendChild(PHOTO.render(it.scene, S.lang, it.stamp, camOf(ph, it))); vw.appendChild(h('div', 'cap', esc(L(it.cap))));
    col.appendChild(vw); return;
  }
  if (v === 'msg' || v === 'mail') {
    col.appendChild(hd(L(APPN[v]), 'home'));
    const ls = h('div', 'list'); col.appendChild(ls);
    ph.items.filter(i => i.app === v).forEach(it => {
      const fnd = (C.hex[it.id] && C.hex[it.id].found || []).length;
      const r = h('div', 'row', `<div><div>${esc(L(it.contact))}</div><div class="sub">${C.solved[it.id] ? L(it.msgs[it.msgs.length - 1].t).slice(0, 26) + '…' : t('Удалённая переписка', 'Deleted conversation') + ` · ${fnd}/${it.msgs.length}`}</div></div>${C.solved[it.id] ? '' : `<span class="warn">${t('УДАЛЕНО', 'DELETED')}</span>`}`);
      r.onclick = () => { SND.fx.click(); D.view = 'thread:' + it.id; renderOS(); if (!C.solved[it.id]) work({ pz: it }); };
      ls.appendChild(r);
    });
    return;
  }
  if (v.startsWith('thread:')) {
    const it = ph.items.find(i => i.id === v.slice(7));
    col.appendChild(hd(L(it.contact), it.app));
    const th = h('div', 'thread'); col.appendChild(th);
    const fnd = new Set(C.hex[it.id] && C.hex[it.id].found || []);
    it.msgs.forEach(mm => th.appendChild(fnd.has(mm.s) ? h('div', 'bub' + (mm.me ? ' me' : ''), `${esc(L(mm.t))}<span class="tm">${mm.tm}</span>`) : h('div', 'bub gap', t('▒▒ удалено ▒▒', '▒▒ deleted ▒▒'))));
    if (!C.solved[it.id]) { const a = h('div', 'act', t('Извлечь из памяти', 'Carve from memory')); a.onclick = () => work({ pz: it }); col.appendChild(a); }
    D.thread = th; return;
  }
  if (['files', 'web', 'calls', 'soc', 'chat', 'vid'].includes(v)) {
    col.appendChild(hd(L(APPN[v]), 'home'));
    const ls = h('div', 'list'); col.appendChild(ls);
    ph.items.filter(i => i.app === v).forEach(it => {
      const r = h('div', 'row', `<span class="ico" style="opacity:.7">${IC[it.scene ? 'gal' : it.lines ? 'rec' : v]}</span><div><div>${esc(L(it.name))}</div><div class="sub">${C.solved[it.id] ? t('восстановлено', 'recovered') : t('повреждено', 'damaged')}</div></div>${C.solved[it.id] ? '' : `<span class="warn">${t('ОШИБКА', 'ERROR')}</span>`}`);
      r.querySelector('.ico svg').style.cssText = 'width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8';
      r.onclick = () => { SND.fx.click(); work(C.solved[it.id] ? { view: it } : { pz: it }); };
      ls.appendChild(r);
    });
    return;
  }
  if (v === 'rec') {
    col.appendChild(hd(L(APPN.rec), 'home'));
    const ls = h('div', 'list'); col.appendChild(ls);
    ph.items.filter(i => i.app === 'rec').forEach(it => {
      const r = h('div', 'row', `<div><div>${esc(L(it.name))}</div><div class="sub">${it.len}</div></div>${C.solved[it.id] ? '' : `<span class="warn">${t('ШУМ', 'NOISE')}</span>`}`);
      r.onclick = () => { SND.fx.click(); work(C.solved[it.id] ? { view: it } : { pz: it }); };
      ls.appendChild(r);
    });
    return;
  }
  if (v === 'note') {
    col.appendChild(hd(L(APPN.note), 'home'));
    const ls = h('div', 'list'); col.appendChild(ls);
    ph.items.filter(i => i.app === 'note').forEach(it => {
      const r = h('div', 'row', `<div><div>${esc(L(it.name))}</div><div class="sub">${C.solved[it.id] ? esc(L(it.text).slice(0, 24)) + '…' : esc(PZ.shiftText(L(it.text), it.key, S.lang).slice(0, 18)) + '…'}</div></div>${C.solved[it.id] ? '' : `<span class="warn">${t('ШИФР', 'CIPHER')}</span>`}`);
      r.onclick = () => { SND.fx.click(); work(C.solved[it.id] ? { view: it } : { pz: it }); };
      ls.appendChild(r);
    });
  }
}
const camOf = (ph, it) => it.scene === 'kids' ? 'scan' : ph.model === 'smart' ? 'new' : 'old';
function noise(id) {
  const c = document.createElement('canvas'); c.width = 80; c.height = 60; const g = c.getContext('2d');
  for (let y = 0; y < 60; y += 3) for (let x = 0; x < 80; x += 4) { const v = Math.random() * 90 | 0; g.fillStyle = `rgb(${v},${v * 0.8 | 0},${v * 1.1 | 0})`; g.fillRect(x, y, 4, 3); }
  g.fillStyle = 'rgba(200,70,60,.5)'; g.fillRect(0, 22 + Math.random() * 20, 80, 3); return c;
}
function updDots(lk) { const ds = (lk || D.sc).querySelectorAll('.dots i'); ds.forEach((d, i) => d.classList.toggle('f', i < D.pin.length)); }
function pinKey(k) {
  const ph = D.ph; if (D.view !== 'lock' || ph.lock.type !== 'pin') return;
  SND.fx.key();
  if (k === 'C') D.pin = D.pin.slice(0, -1);
  else if (k === 'OK') tryPin();
  else if (D.pin.length < ph.lock.code.length) { D.pin += k; if (D.pin.length === ph.lock.code.length) setTimeout(tryPin, 150); }
  updDots();
}
function tryPin() {
  const ph = D.ph;
  if (D.pin === ph.lock.code) unlock();
  else { SND.fx.bad(); const d = D.sc.querySelector('.dots'); d.classList.remove('err'); void d.offsetWidth; d.classList.add('err'); D.pin = ''; updDots(); D.fails = (D.fails || 0) + 1; if (D.fails === 3) toast(t('Не выходит? Внизу справа есть подсказка.', 'Stuck? There\'s a hint at the bottom right.')); }
}
function unlock() {
  C.unlocked[D.ph.id] = 1; save(); SND.fx.ok(); D.view = 'home'; D.pin = '';
  if (D.ph.id === 'lisa') ach('open1');
  renderOS(); work(null); toast(t('Телефон разблокирован.', 'Phone unlocked.'));
}
function patternLock(c) {
  const g = c.getContext('2d'), P = i => [40 + (i % 3) * 80, 40 + (i / 3 | 0) * 80];
  let path = [], down = false, mp = null;
  function draw() {
    g.clearRect(0, 0, 240, 240);
    g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 5; g.lineCap = 'round'; g.lineJoin = 'round';
    if (path.length) { g.beginPath(); path.forEach((i, k) => { const [x, y] = P(i); k ? g.lineTo(x, y) : g.moveTo(x, y); }); if (down && mp) g.lineTo(...mp); g.stroke(); }
    for (let i = 0; i < 9; i++) { const [x, y] = P(i); g.fillStyle = path.includes(i) ? '#fff' : 'rgba(255,255,255,.45)'; g.beginPath(); g.arc(x, y, path.includes(i) ? 10 : 7, 0, 7); g.fill(); }
  }
  const pt = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * 240 / r.width, (e.clientY - r.top) * 240 / r.height]; };
  const hit = ([x, y]) => { for (let i = 0; i < 9; i++) { const [px, py] = P(i); if (Math.hypot(px - x, py - y) < 26) return i; } return -1; };
  c.onmousedown = e => { down = true; path = []; const i = hit(pt(e)); if (i >= 0) { path.push(i); SND.fx.key(); } draw(); };
  c.onmousemove = e => { if (!down) return; mp = pt(e); const i = hit(mp); if (i >= 0 && !path.includes(i)) { path.push(i); SND.fx.key(); } draw(); };
  const up = () => { if (!down) return; down = false; mp = null; if (path.join('') === D.ph.lock.code) unlock(); else if (path.length) { SND.fx.bad(); toast(t('Неверный ключ.', 'Wrong pattern.'), 1); D.fails = (D.fails || 0) + 1; path = []; } draw(); };
  window.addEventListener('mouseup', up); cleanup.push(() => window.removeEventListener('mouseup', up));
  draw();
}

// ---------- правая панель: станция ----------
let wkClean = null;
function work(mode) {
  if (wkClean) { try { (wkClean.stop || wkClean)(); } catch (e) {} wkClean = null; }
  const ph = D.ph, R = D.right; R.innerHTML = ''; D.work = mode;
  const head = h('div', 'wk-h'), body = h('div', 'wk-b'), foot = h('div', 'wk-f');
  R.append(head, body, foot);
  if (mode && mode.pz) {
    const it = mode.pz;
    head.innerHTML = `<div><div class="meta">${t('Восстановление', 'Recovery')} · ${esc(L(it.name) || L(it.contact) || '')}</div><h2>${{ strips: t('Сборка секторов', 'Sector reassembly'), tiles: t('Склейка снимка', 'Photo mending'), hex: t('Вырезание из дампа', 'Dump carving'), audio: t('Очистка записи', 'Audio cleanup'), cipher: t('Расшифровка', 'Decryption'), sig: t('Сигнатуры файлов', 'File signatures'), talk: t('Разговор', 'Interview'), video: t('Видеозапись', 'Video footage'), timeline: t('Хронология звонков', 'Call timeline'), exif: t('Метаданные снимков', 'Photo metadata') }[it.puzzle] || ''}</h2></div><div class="sp"></div>`;
    const bk = h('button', 'btn', t('Отложить', 'Set aside')); bk.onclick = () => work(null); head.appendChild(bk);
    C.hex[it.id] = C.hex[it.id] || {};
    const ctx = { lang: S.lang, t, cam: camOf(ph, it), toast, state: C.hex[it.id],
      progress: () => { save(); if (D.view === 'thread:' + it.id) renderOS(); },
      done: () => solved(it) };
    wkClean = PZ[it.puzzle](body, it, ctx);
    foot.innerHTML = `<span>${t('Застрял? Подсказка ставит одну часть на место.', 'Stuck? A hint puts one part in place.')}</span><span class="sp"></span>`;
    if (wkClean && wkClean.hint) { const hb = h('button', 'btn', t('Подсказка', 'Hint') + ' <span class="k">H</span>'); hb.onclick = () => { C.hints++; save(); wkClean.hint(); }; foot.appendChild(hb); D.hintBtn = hb; }
    return;
  }
  if (mode && mode.view) {
    const it = mode.view;
    head.innerHTML = `<div><div class="meta">${t('Восстановлено', 'Recovered')}</div><h2>${esc(L(it.name) || '')}</h2></div><div class="sp"></div>`;
    const bk = h('button', 'btn', t('К списку', 'To the list')); bk.onclick = () => work(null); head.appendChild(bk);
    const box = h('div', '', ''); box.style.cssText = 'padding:40px;display:flex;flex-direction:column;align-items:center;gap:20px;height:100%;overflow:auto';
    if (it.talk) box.appendChild(h('div', 'card', `<h3>${t('Разговор', 'Interview')} · ${esc(L(it.talk.who))}</h3>` + (C.hex[it.id].asked || []).map(i => `<div class="tlog" style="max-height:none;margin-bottom:8px"><div class="me">${esc(L(it.talk.q[i].ask))}</div><div class="they">${esc(L(it.talk.q[i].ans))}</div></div>`).join('')));
    if (it.posts) box.appendChild(h('div', 'feed', it.posts.map(p => `<div class="post"><small>${esc(L(p.who))} · ${esc(p.date)}</small>${esc(L(p.t))}<div class="lk">${esc(L(p.lk || ''))}</div></div>`).join('')));
    if (it.video) { const vc = PHOTO.render(it.video.scene, S.lang, it.video.time, 'old'); vc.style.cssText = 'width:560px;box-shadow:0 0 0 6px #e8e2d6'; box.appendChild(vc); box.appendChild(h('div', '', `<div style="font:20px var(--mono);color:var(--amb)">${esc(it.video.plate)}</div><div style="max-width:560px;text-align:center">${esc(L(it.cap || ''))}</div>`)); }
    if (it.calls) box.appendChild(h('div', 'card', `<h3>${t('Журнал звонков', 'Call log')}</h3>` + it.calls.map(c => `<div class="items"><div class="it"><b style="font-family:var(--mono);width:60px">${c.time}</b>${esc(L(c.who))}<span style="color:var(--dim);margin-left:12px">${esc(L(c.note))}</span><span class="s ok">${c.dur}</span></div></div>`).join('')));
    if (it.files) box.appendChild(h('div', 'card', `<h3>${t('Восстановленные файлы', 'Restored files')}</h3>` + it.files.map(f => `<div class="items"><div class="it"><b style="font-family:var(--mono)">${f.name}.${f.ext.toLowerCase()}</b><span class="s ok">${f.size}</span></div></div>`).join('') + (it.text ? `<div style="margin-top:16px;background:var(--paper);color:#222;padding:18px 22px;font:18px/1.5 var(--hand)">${esc(L(it.text))}</div>` : '')));
    if (it.photos) it.photos.forEach(p => { const c = PHOTO.render(p.scene, S.lang, p.date.slice(0, 16), 'old'); c.style.cssText = 'width:480px;box-shadow:0 0 0 6px #e8e2d6'; box.appendChild(c); box.appendChild(h('div', '', `<div style="color:var(--dim);font:14px var(--mono)">${p.file} · ${p.gps}</div><div style="max-width:600px;text-align:center">${esc(L(p.desc))}</div>`)); });
    if (it.scene) { const c = PHOTO.render(it.scene, S.lang, it.stamp, camOf(ph, it)); c.style.cssText = 'width:704px;box-shadow:0 0 0 8px #e8e2d6,0 20px 40px rgba(0,0,0,.5)'; box.appendChild(c); box.appendChild(h('div', '', `<div style="color:var(--dim);font-size:15px;max-width:700px;text-align:center">${esc(L(it.cap))}</div>`)); }
    if (it.lines) box.appendChild(h('div', 'card', `<h3>${t('Расшифровка записи', 'Transcript')}</h3><div style="font:19px/1.7 var(--serif);max-width:760px">${it.lines.map(l => esc(L(l))).join('<br>')}</div>`));
    if (it.lines && window.speechSynthesis) { const sb = h('button', 'btn', t('▶ Озвучить запись', '▶ Read the recording aloud')); sb.onclick = () => { try { speechSynthesis.cancel(); it.lines.forEach(l => { const u = new SpeechSynthesisUtterance(String(L(l)).replace(/^\(.*\)$/, '')); u.lang = S.lang === 'ru' ? 'ru-RU' : 'en-US'; u.rate = 0.88; u.pitch = 0.7; speechSynthesis.speak(u); }); } catch (e) {} }; box.appendChild(sb); }
    if (it.app === 'note' || (it.key && it.text)) box.appendChild(h('div', '', `<div style="width:760px;background:var(--paper);color:#2a241c;padding:26px 30px;font:21px/1.6 var(--hand)">${esc(L(it.text))}</div>`));
    body.appendChild(box); return;
  }
  // обзор
  head.innerHTML = `<div><div class="meta">${t('Станция восстановления', 'Recovery station')}</div><h2>${esc(L(ph.title))}</h2></div><div class="sp"></div>`;
  const locked = !C.unlocked[ph.id];
  const its = ph.items.filter(i => !i.ok);
  const info = h('div', 'info');
  info.innerHTML = `<div class="card"><h3>${t('Устройство', 'Device')}</h3><div class="spec">
      <span>${t('Модель', 'Model')}</span><span>${ph.modelName}</span><span>${t('Год', 'Year')}</span><span>${ph.year}</span>
      <span>${t('Владелец', 'Owner')}</span><span>${esc(L(ph.owner))}</span><span>${t('Состояние', 'Condition')}</span><span>${esc(L(ph.note))}</span></div></div>
    <div class="card items"><h3>${t('Найдено в памяти', 'Found in memory')}</h3>${locked ? `<div class="it"><span class="ico">${IC.lock}</span>${t('Сначала разблокируй телефон', 'Unlock the phone first')}</div>` :
      its.map(i => `<div class="it go" data-i="${i.id}"><span class="ico">${IC[i.app]}</span>${esc(L(APPN[i.app]))}: ${esc(L(i.name) || L(i.contact))}<span class="s ${C.solved[i.id] ? 'ok' : 'bad'}">${C.solved[i.id] ? t('ВОССТАНОВЛЕНО', 'RECOVERED') : t('ПОВРЕЖДЕНО', 'DAMAGED')}</span></div>`).join('')}</div>`;
  const g = h('div', 'guide', `${IC.info}<div>${locked ? (ph.lock.type === 'pass' ? t('Вход по паролю. Введи пароль в поле на экране и нажми Enter. Ответ спрятан в письме клиента.', 'Password login. Type the password on screen and press Enter. The answer hides in the client\'s letter.') : ph.lock.type === 'pin' ? t('Телефон заблокирован. Введи код на экране мышью или цифрами на клавиатуре.', 'The phone is locked. Enter the code on screen with the mouse or with the number keys.') : t('Графический ключ. Зажми мышь на точке и веди через нужные точки.', 'Pattern lock. Hold the mouse on a dot and drag through the right dots.'))
    : doneItems(ph) ? (C.boardDone[ph.id] ? t('Этот телефон рассказал всё, что знал.', 'This phone has told everything it knew.') : t('Всё восстановлено. Открой доску улик <span class="k">B</span> и сведи факты.', 'Everything is recovered. Open the evidence board <span class="k">B</span> and connect the facts.'))
    : t('Выбери повреждённый файл в телефоне или в списке справа. Каждая находка добавляет улики в блокнот.', 'Pick a damaged file on the phone or in the list. Every find adds clues to your notebook.')}</div>`);
  info.appendChild(g);
  const wc = h('div', 'card', `<h3>${t('Улики в блокноте', 'Clues in notebook')}</h3><div class="words">${C.words.map(w => `<span class="chip ${WORDS[w].cat}">${esc(L(WORDS[w].t))}</span>`).join('')}</div>`); wc.style.gridColumn = '1/3';
  info.appendChild(wc);
  { const pc = PORTRAIT.render(ph.id); const dv = info.querySelector('.spec'); if (pc && dv) { pc.className = 'ptr'; dv.parentNode.insertBefore(pc, dv); } }
  info.onclick = e => { const r = e.target.closest('[data-i]'); if (!r) return; const it = ph.items.find(i => i.id === r.dataset.i); SND.fx.click(); work(C.solved[it.id] ? { view: it } : { pz: it }); if (it.msgs) { D.view = 'thread:' + it.id; renderOS(); } };
  body.appendChild(info);
  foot.innerHTML = '<span class="sp"></span>';
  if (doneItems(ph) && !locked && !C.boardDone[ph.id]) { const b = h('button', 'btn pri', t('К доске улик', 'To the evidence board')); b.onclick = () => board(ph.id); foot.appendChild(b); }
  if (locked) { const hb = h('button', 'btn', t('Подсказка', 'Hint')); hb.onclick = () => { C.hints++; save(); toast(L(ph.lock.hint)); }; foot.appendChild(hb); }
}
function solved(it) {
  if (C.solved[it.id]) return;
  C.solved[it.id] = 1; save(); SND.fx.big();
  const fx = h('div', 'solvedfx', `<b>${t('ВОССТАНОВЛЕНО', 'RECOVERED')}</b>`); D.right.querySelector('.wk-b').appendChild(fx);
  if (it.scene) ach('photo'); if (it.puzzle === 'hex') ach('hex'); if (it.puzzle === 'audio') ach('voice'); if (it.puzzle === 'cipher') ach('cipher'); if (ACH.find(x => x.id === it.puzzle)) ach(it.puzzle);
  setTimeout(() => {
    gain(it.gain);
    if (cur !== 'device' || !D || D.work?.pz !== it) return;
    if (it.app === 'gal' && it.scene) D.view = 'photo:' + it.id;
    if (it.msgs) D.view = 'thread:' + it.id;
    renderOS(); work(it.msgs ? null : { view: it });
    if (doneItems(D.ph)) setTimeout(() => cur === 'device' && toast(t('Все файлы этого телефона восстановлены. Пора к доске улик (B).', 'All files on this phone are recovered. Time for the evidence board (B).')), 2600);
  }, 1300);
}

// ---------- доска улик ----------
let BD = null;
function board(id) {
  const avail = PHONES.slice(0, C.got + 1);
  const sel = id || (BD && avail.find(p => p.id === BD) ? BD : (avail.find(p => !C.boardDone[p.id]) || avail[avail.length - 1]).id);
  BD = sel;
  const back = D && cur === 'device' ? (() => { const ph = D.ph; return () => device(ph); })() : desk;
  const el = $('#board'); el.innerHTML = '';
  el.appendChild(h('div', 'lamp'));
  el.appendChild(topbar(t('Доска улик', 'Evidence board'), L(CASE.board), back));
  const tabs = h('div', 'tabs'); avail.forEach((p, i) => { const b = h('button', (p.id === sel ? 'on ' : '') + (C.boardDone[p.id] ? 'done' : ''), `${i + 1}. ${esc(L(p.title))}`); b.onclick = () => { SND.fx.paper(); board(p.id); }; tabs.appendChild(b); });
  el.appendChild(tabs);
  const ph = PHONES.find(p => p.id === sel), bd = ph.board, ans = C.board[sel] = C.board[sel] || {}, done = C.boardDone[sel];
  const sh = h('div', 'sheet'); el.appendChild(sh);
  sh.innerHTML = `<h2>${t('ЛИСТ', 'SHEET')} ${PHONES.indexOf(ph) + 1} · ${esc(L(ph.title)).toUpperCase()}</h2>`;
  const sent = h('div', 'sent'); let bi = 0;
  bd.parts.forEach(pt => {
    if (pt.b) { const k = bi++, w = ans[k]; const s = h('span', 'blank ' + pt.c + (w ? ' f' : ''), w ? esc(L(WORDS[w].t)) : { who: t('кто?', 'who?'), where: t('где?', 'where?'), when: t('когда?', 'when?'), what: t('что?', 'what?') }[pt.c]);
      if (!done) s.onclick = e => pick(e, s, pt.c, k); sent.appendChild(s); }
    else sent.appendChild(document.createTextNode(L(pt)));
  });
  sh.appendChild(sent);
  const res = h('div', 'res'); sh.appendChild(res);
  const nb = bd.parts.filter(p => p.b).length;
  if (done) sh.appendChild(h('div', 'stamp', t('СХОДИТСЯ', 'CONFIRMED')));
  else {
    const chk = h('button', 'btn pri', t('Проверить', 'Check')); const hint = h('button', 'btn', t('Подсказка', 'Hint')); const msg = h('span', 'msg', '');
    res.append(chk, hint, msg);
    chk.onclick = () => {
      if (Object.keys(ans).length < nb) { msg.className = 'msg no'; msg.textContent = t('Заполни все пропуски.', 'Fill in every blank.'); return; }
      const okN = bd.parts.filter(p => p.b).filter((p, k) => ans[k] === p.b).length;
      if (okN === nb) {
        SND.fx.big(); C.boardDone[sel] = 1;
        const idx = PHONES.indexOf(ph);
        if (Object.keys(C.boardDone).length === PHONES.length) ach('board');
        if (idx < PHONES.length - 1 && C.got < idx + 1) { C.got = idx + 1; C.after = idx; }
        save(); board(sel);
        setTimeout(() => { if (idx === PHONES.length - 1) accuse(); else if (C.after >= 0) desk(); }, 1700);
      } else { SND.fx.bad(); msg.className = 'msg no'; msg.textContent = t(`Не сходится. Верно ${okN} из ${nb}.`, `Doesn't fit. ${okN} of ${nb} right.`); }
    };
    hint.onclick = () => { C.hints++; save(); msg.className = 'msg'; msg.textContent = L(bd.hint); };
  }
  // справа — что восстановлено по этому телефону
  const side = h('div', 'side'); side.innerHTML = `<h3>${t('ВОССТАНОВЛЕНО', 'RECOVERED')}</h3>` + ph.items.map(it => {
    const ok = it.ok || C.solved[it.id];
    let txt = !ok ? `<span style="color:#9a8">${t('ещё не восстановлено', 'not recovered yet')}</span>` : it.msgs ? it.msgs.map(m => `<div>${m.me ? '→' : '←'} ${esc(L(m.t))}</div>`).join('') : it.lines ? it.lines.map(l => esc(L(l))).join(' ') : it.calls ? it.calls.map(c => esc(L(c.t || c.n || ''))).join(' · ') : it.text ? esc(L(it.text)) : it.cap ? esc(L(it.cap)) : esc(L(it.name || ''));
    return `<div class="clue"><b>${esc(L(APPN[it.app]))}${it.contact ? ' · ' + esc(L(it.contact)) : ''}</b><div style="margin-top:3px">${txt}</div></div>`;
  }).join('');
  el.appendChild(side);
  show('board');
}
function pick(e, s, cat, k) {
  e.stopPropagation(); document.querySelectorAll('.pop').forEach(p => p.remove());
  const words = C.words.filter(w => WORDS[w].cat === cat);
  const p = h('div', 'pop', `<div class="h">${{ who: t('ЛЮДИ', 'PEOPLE'), where: t('МЕСТА', 'PLACES'), when: t('ВРЕМЯ', 'TIME'), what: t('ПРЕДМЕТЫ И СОБЫТИЯ', 'THINGS & EVENTS') }[cat]}</div>` + words.map(w => `<button data-w="${w}">${esc(L(WORDS[w].t))}</button>`).join(''));
  const st = $('#stage').getBoundingClientRect(), r = s.getBoundingClientRect(), k2 = st.width / 1600;
  p.style.left = (r.left - st.left) / k2 + 'px'; p.style.top = (r.bottom - st.top) / k2 + 6 + 'px';
  $('#board').appendChild(p);
  p.onclick = ev => { const w = ev.target.dataset.w; if (!w) return; C.board[BD][k] = w; save(); SND.fx.key(); board(BD); };
  setTimeout(() => document.addEventListener('click', function cl() { p.remove(); document.removeEventListener('click', cl); }), 0);
}

// ---------- финал ----------
function choice() {
  const el = $('#ending'); el.innerHTML = '';
  const c = PHOTO.render(CASE.final.shot, S.lang, '', 'new');
  const inn = h('div', 'in'); inn.appendChild(c);
  const r = h('div', '', `<h2>${esc(L(CASE.final.title))}</h2><div class="txt">${esc(L(CASE.final.text))}</div>`);
  const ch = h('div', 'choice'); Object.entries(CASE.endings).forEach(([k, e]) => { const b = h('button', 'btn', esc(L(e.btn))); b.onclick = () => ending(k); ch.appendChild(b); });
  r.appendChild(ch); inn.appendChild(r); el.appendChild(inn); show('ending');
}
function ending(k) {
  const e = CASE.endings[k]; C.ending = k; save(); ach((CASE.id === 'lisa' ? 'end_' : CASE.id + '_end_') + k); if (!C.hints) ach('nohint'); SND.fx.big();
  const el = $('#ending'); el.innerHTML = '';
  const inn = h('div', 'in'); inn.appendChild(PHOTO.render(e.shot, S.lang, '', 'new'));
  const r = h('div', '', `<h2>${esc(L(e.title))}</h2><div class="txt">${esc(L(e.text))}</div>
    <div style="margin-top:28px;color:var(--dim);font-size:14px">Signal Lost · Miron1126 · <a style="color:var(--amb)" href="${GH}" target="_blank">GitHub</a> · <a style="color:var(--amb)" href="${TG}" target="_blank">Telegram</a></div>`);
  const acts = h('div', 'choice'); acts.style.flexDirection = 'row';
  const b1 = h('button', 'btn pri', t('Главное меню', 'Main menu')); b1.onclick = title_;
  const b2 = h('button', 'btn', t('Другой выбор', 'Choose again')); b2.onclick = choice;
  const b3 = h('button', 'btn', t('Достижения', 'Achievements')); b3.onclick = achDlg;
  acts.append(b1, b2, b3); r.appendChild(acts); inn.appendChild(r); el.appendChild(inn); show('ending');
}

// ---------- окна ----------
function notebook() {
  SND.fx.paper();
  const cats = [['who', t('Люди', 'People')], ['where', t('Места', 'Places')], ['when', t('Время', 'Time')], ['what', t('Предметы и события', 'Things & events')]];
  modal(`<h2>${t('Блокнот', 'Notebook')}</h2><p style="color:var(--dim);margin-bottom:10px">${t('Улики, которые можно ставить на доску. Новые появляются, когда восстанавливаешь файлы.', 'Clues you can place on the board. New ones appear as you recover files.')}</p>`
    + cats.map(([c, n]) => `<div class="row" style="align-items:flex-start"><label style="flex:none;width:150px;color:var(--dim)">${n}</label><div class="words">${C.words.filter(w => WORDS[w].cat === c).map(w => `<span class="chip ${c}">${esc(L(WORDS[w].t))}</span>`).join('')}</div></div>`).join('')
    + `<div class="acts"><button class="btn pri" data-x>${t('Закрыть', 'Close')}</button></div>`, d => d.querySelector('[data-x]').onclick = () => modal());
}
// помощник мастерской: сценарные подсказки по состоянию дела (живого ИИ в игре нет — ключ в клиенте не спрячешь)
function assistant() {
  const nxt = PHONES.slice(0, C.got + 1).find(p => !C.boardDone[p.id]);
  const open = nxt && C.unlocked[nxt.id] ? nxt.items.find(i => !i.ok && !C.solved[i.id]) : null;
  const how = { hex: ['Найди заголовки записей (подсвечены) и кликни по каждому.', 'Find the record headers (highlighted) and click each.'], strips: ['Выровняй полосы так, чтобы линии совпали.', 'Line the strips up until the lines match.'], tiles: ['Повороти кусочки и обменяй их местами, пока снимок не сойдётся.', 'Rotate and swap the tiles until the picture fits.'], audio: ['Сузь полосу частот ползунками, пока шум не уйдёт.', 'Narrow the frequency band with the sliders until the noise drops.'], cipher: ['Сдвигай буквы стрелками: рядом пишут слова, которые уже есть в блокноте.', 'Shift the letters with the arrows; look for words from your notebook.'], sig: ['Сверь первые байты со справочником.', 'Match the first bytes with the reference.'], timeline: ['Разложи звонки по смыслу: кто кому и о чём.', 'Order the calls by meaning: who called whom and why.'], exif: ['Координаты в метаданных совпадают с точками на карте.', 'The coordinates in the metadata match the points on the map.'], talk: ['Задавай вопросы про время и людей; ложные следы тратят терпение.', 'Ask about times and people; false leads burn patience.'], video: ['Ищи кадр, где машина целиком в кадре. Стрелки ←/→ двигают по кадру.', 'Find the frame where the car is fully in view. ← / → step a frame.'] };
  const lines = [];
  if (!nxt) lines.push(t('Все устройства разобраны. Осталось сделать выбор.', 'All devices are done. Only the choice is left.'));
  else if (!C.unlocked[nxt.id]) lines.push(t(`Следующее: «${L(nxt.title)}». Он заблокирован. Нажми подсказку в самом устройстве или поищи код в письмах и блокноте.`, `Next: "${L(nxt.title)}". It is locked. Use the hint in the device or look for the code in the letters and notebook.`));
  else if (open) lines.push(t(`Займись «${L(open.name) || L(open.contact)}». `, `Work on "${L(open.name) || L(open.contact)}". `) + (how[open.puzzle] ? L({ ru: how[open.puzzle][0], en: how[open.puzzle][1] }) : ''));
  else lines.push(t('Всё восстановлено. Открой доску улик (B) и сведи факты.', 'Everything is recovered. Open the evidence board (B) and connect the facts.'));
  lines.push(t(`В блокноте улик: ${C.words.length}. Подсказок использовано: ${C.hints}.`, `Clues in the notebook: ${C.words.length}. Hints used: ${C.hints}.`));
  modal(`<h2>${t('Помощник Лео', 'Assistant Leo')}</h2><div class="tlog" style="max-height:none">${lines.map(l => `<div class="they">${esc(l)}</div>`).join('')}</div><div class="acts"><button class="btn pri" data-x>${t('Спасибо', 'Thanks')}</button></div>`, d => d.querySelector('[data-x]').onclick = () => modal());
}
// радио: свои песни; ключ R на столе
function radio() {
  const body = () => `<h2>${t('Радио «Сольск 102,7»', 'Radio "Solsk 102.7"')}</h2><div class="items">${MUSIC.TRACKS.map((tr, i) => `<div class="it go" data-t="${i}"><span class="ico">${IC.rec}</span>${esc(L(tr.t))}<span class="s ${MUSIC.on && MUSIC.cur === i ? 'ok' : ''}">${MUSIC.on && MUSIC.cur === i ? t('играет', 'playing') : tr.bpm + ' bpm'}</span></div>`).join('')}</div>
    <div class="acts"><button class="btn" data-n>${t('Дальше', 'Next')}</button><button class="btn" data-s>${t('Выключить', 'Stop')}</button><button class="btn pri" data-x>${t('Закрыть', 'Close')}</button></div>`;
  const bind = d => { d.onclick = e => { const r = e.target.closest('[data-t]'); if (r) { SND.init(); MUSIC.start(+r.dataset.t); save(); modal(body(), bind); }
    if (e.target.closest('[data-n]')) { SND.init(); MUSIC.next(); save(); modal(body(), bind); } if (e.target.closest('[data-s]')) { MUSIC.stop(); save(); modal(body(), bind); } if (e.target.closest('[data-x]')) modal(); }; };
  modal(body(), bind);
}
function lettersDlg() {
  const ls = [[t('Письмо Артёма', "Artyom's letter"), L(CASE.letter)], ...PHONES.slice(0, C.got).map((p, i) => [t('Новости по делу', 'Case update') + ' ' + (i + 1), L(p.after)])];
  modal(`<h2>${t('Письма', 'Letters')}</h2>` + ls.map(([a, b]) => `<div class="card" style="margin-bottom:12px"><h3>${esc(a)}</h3><div style="white-space:pre-wrap;font:15px/1.6 var(--serif)">${esc(b)}</div></div>`).join('') + `<div class="acts"><button class="btn pri" data-x>${t('Закрыть', 'Close')}</button></div>`, d => d.querySelector('[data-x]').onclick = () => modal());
}
function achDlg() {
  const n = ACH.filter(a => S.ach[a.id]).length;
  modal(`<h2>${t('Достижения', 'Achievements')} <span style="color:var(--dim);font-size:15px">${n}/${ACH.length}</span></h2>` + ACH.map(a => `<div class="ach ${S.ach[a.id] ? 'on' : ''}"><div class="m">${S.ach[a.id] ? IC.check : IC.lock}</div><div>${esc(L(a.t))}<small>${esc(L(a.d))}</small></div></div>`).join('') + `<div class="acts"><button class="btn pri" data-x>${t('Закрыть', 'Close')}</button></div>`, d => d.querySelector('[data-x]').onclick = () => modal());
}
function settings() {
  modal(`<h2>${t('Настройки', 'Settings')}</h2>
    <div class="row"><label>${t('Язык', 'Language')}</label><div class="langsw" style="position:static"><button data-l="ru" class="${S.lang === 'ru' ? 'on' : ''}">RU</button><button data-l="en" class="${S.lang === 'en' ? 'on' : ''}">EN</button></div></div>
    <div class="row"><label>${t('Громкость', 'Volume')}</label><input type="range" min="0" max="100" value="${S.vol * 100}" id="sv"></div>
    <div class="row"><label>${t('Дождь и гул лампы', 'Rain and lamp hum')}</label><input type="checkbox" id="sa" ${S.amb ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--amb)"></div>
    <div class="row"><label>${t('Во весь экран', 'Fullscreen')} <span class="k">F11</span></label><button class="btn" id="sf">${t('Переключить', 'Toggle')}</button></div>
    <div class="row"><label style="color:var(--dim)">Signal Lost v${VER} · <a style="color:var(--amb)" href="${GH}" target="_blank">GitHub</a> · <a style="color:var(--amb)" href="${TG}" target="_blank">Telegram</a></label></div>
    <div class="acts"><button class="btn pri" data-x>${t('Готово', 'Done')}</button></div>`, d => {
    d.querySelector('[data-x]').onclick = () => modal();
    d.querySelector('#sv').oninput = e => { S.vol = e.target.value / 100; SND.setVol(S.vol); save(); };
    d.querySelector('#sa').onchange = e => { S.amb = e.target.checked; SND.setAmb(S.amb); save(); };
    d.querySelector('#sf').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); };
    d.querySelector('.langsw').onclick = e => { const l = e.target.dataset.l; if (!l || l === S.lang) return; S.lang = l; save(); modal(); rerender(); settings(); };
  });
}
function rerender() {
  PHONES.forEach(p => delete p._wall);
  if (cur === 'title') title(); else if (cur === 'desk') desk(); else if (cur === 'device') device(D.ph); else if (cur === 'board') board(BD); else if (cur === 'ending') C.ending ? ending(C.ending) : accuse(); else title();
}

// ---------- клавиши ----------
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  if ($('#modal').className === 'on') { if (e.key === 'Escape' || e.key === 'Enter') modal(); return; }
  if (cur === 'letter' && e.key === 'Enter') { $('#letter .next').click(); return; }
  if (cur === 'device' && D.view === 'lock' && D.ph.lock.type === 'pin') { if (/^[0-9]$/.test(e.key)) pinKey(e.key); if (e.key === 'Backspace') pinKey('C'); if (e.key === 'Enter') pinKey('OK'); }
  if ((e.key === 'h' || e.key === 'H' || e.key === 'р' || e.key === 'Р') && cur === 'device' && D.work && D.work.pz && wkClean && wkClean.hint) { C.hints++; save(); wkClean.hint(); }
  if (e.key === 'Escape') { if (cur === 'device') { if (D.work) work(null); else desk(); } else if (cur === 'board') { $('#board .top [data-a=back]').click(); } else if (cur === 'desk') title(); }
  if ((e.key === 'n' || e.key === 'N' || e.key === 'т' || e.key === 'Т') && ['desk', 'device', 'board'].includes(cur)) notebook();
  if ((e.key === 'r' || e.key === 'R' || e.key === 'к' || e.key === 'К') && cur === 'desk') radio();
  if ((e.key === 'a' || e.key === 'A' || e.key === 'ф' || e.key === 'Ф') && cur === 'desk') assistant();
  if ((e.key === 'b' || e.key === 'B' || e.key === 'и' || e.key === 'И') && ['desk', 'device'].includes(cur)) board();
  if (e.key === 'F11' && !window.mironHub) { e.preventDefault(); if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); }
});
addEventListener('pointerdown', () => { SND.init(); SND.setVol(S.vol); SND.setAmb(S.amb); }, { once: true });

load(); document.documentElement.lang = S.lang; fit(); title(); hub();
