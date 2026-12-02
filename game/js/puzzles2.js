// Головоломки второго поколения: сигнатуры файлов, хронология звонков, карта по метаданным.
'use strict';
Object.assign(PZ, (() => {
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  function shell(el, how) { el.innerHTML = ''; const p = h('div', 'pz'); p.appendChild(h('div', 'how', how)); const a = h('div', 'area'); p.appendChild(a); el.appendChild(p); return a; }

  // ===== Флешка: у удалённых файлов потеряны расширения. Тип узнаётся по первым байтам. =====
  const SIGS = [
    { ext: 'JPG', hex: 'FF D8 FF E0', t: ['фото', 'photo'] },
    { ext: 'PDF', hex: '25 50 44 46', t: ['документ', 'document'] },
    { ext: 'MP3', hex: '49 44 33 03', t: ['звук', 'audio'] },
    { ext: 'ZIP', hex: '50 4B 03 04', t: ['архив', 'archive'] },
    { ext: 'TXT', hex: 'D0 9A D0 BD', t: ['текст', 'text'] },
  ];
  function sig(el, it, ctx) {
    const { t } = ctx, L = ctx.lang === 'ru' ? 0 : 1;
    const a = shell(el, t('<b>Файлы удалены, имена потеряны.</b> Тип файла выдают первые байты — «сигнатура». Сверься со справочником справа и выбери каждому файлу расширение.',
      '<b>The files were deleted and their names lost.</b> The first bytes give a file\'s type away: its "signature". Check the reference on the right and give each file its extension.'));
    a.style.alignItems = 'flex-start';
    const box = h('div', 'sigz'); a.appendChild(box);
    const ans = {}; let done = false;
    const list = h('div', 'sigl'), ref = h('div', 'sigr card');
    ref.innerHTML = `<h3>${t('СПРАВОЧНИК СИГНАТУР', 'SIGNATURE REFERENCE')}</h3>` + SIGS.map(s => `<div class="sr"><b>.${s.ext}</b><code>${s.hex}…</code><span>${s.t[L]}</span></div>`).join('') +
      `<p style="color:var(--dim);font-size:13px;margin-top:12px">${t('Текст в кодировке UTF-8 начинается с байтов буквы. «К» = D0 9A.', 'UTF-8 text starts with the bytes of a letter. Cyrillic "К" = D0 9A.')}</p>`;
    box.append(list, ref);
    function draw() {
      list.innerHTML = it.files.map((f, i) => {
        const s = SIGS.find(x => x.ext === f.ext), rest = f.tail || '00 10 4A 46 49 46 00 01';
        return `<div class="sf ${ans[i] ? (done ? 'ok' : 'set') : ''}"><div class="fn">${esc(f.name)}<small>${f.size}</small></div><code>${s.hex} ${rest}</code>
          <div class="ex">${SIGS.map(x => `<button data-i="${i}" data-e="${x.ext}" class="${ans[i] === x.ext ? 'on' : ''}">.${x.ext}</button>`).join('')}</div></div>`;
      }).join('') + `<div class="sigb"><button class="btn pri" id="sgo">${t('Восстановить файлы', 'Restore files')}</button><span id="smsg"></span></div>`;
      list.querySelector('#sgo').onclick = check;
    }
    function check() {
      if (done) return;
      const m = list.querySelector('#smsg');
      if (Object.keys(ans).length < it.files.length) { m.textContent = t('Выбери расширение каждому файлу.', 'Pick an extension for every file.'); return; }
      const bad = it.files.filter((f, i) => ans[i] !== f.ext).length;
      if (!bad) { done = true; draw(); ctx.done(); }
      else { SND.fx.bad(); m.textContent = t(`Не открываются файлов: ${bad}.`, `Files that won't open: ${bad}.`); }
    }
    list.onclick = e => { const b = e.target.closest('[data-e]'); if (!b || done) return; ans[b.dataset.i] = b.dataset.e; SND.fx.key(); draw(); };
    draw();
    const hint = () => { if (done) return; const i = it.files.findIndex((f, k) => ans[k] !== f.ext); if (i < 0) return; ans[i] = it.files[i].ext; draw(); if (it.files.every((f, k) => ans[k] === f.ext)) check();
      ctx.toast(t(`Файл ${it.files[i].name} — это .${it.files[i].ext}: смотри на первые четыре байта.`, `File ${it.files[i].name} is .${it.files[i].ext}: look at the first four bytes.`)); };
    return { stop: () => {}, hint };
  }

  // ===== Журнал звонков: время стёрто, восстановить порядок по содержанию =====
  function timeline(el, it, ctx) {
    const { t } = ctx, LG = ctx.lang;
    const a = shell(el, t('<b>Время звонков стёрто.</b> Перетащи карточки в ячейки по порядку, от раннего к позднему. Подсказки — в самих записях: кто кому звонил и о чём.',
      '<b>The call times are wiped.</b> Drag the cards into the slots from earliest to latest. The clues are in the records themselves: who called whom and why.'));
    a.style.alignItems = 'flex-start';
    const box = h('div', 'tline'); a.appendChild(box);
    const n = it.calls.length; const slots = Array(n).fill(null);
    let pool = it.calls.map((_, i) => i).sort((x, y) => ((x * 7 + 3) % n) - ((y * 7 + 3) % n)), done = false, drag = null;
    function card(i) { const c = it.calls[i]; return `<div class="call" draggable="true" data-c="${i}"><b>${esc(c.who[LG])}</b><span class="dur">${c.dur}</span><p>${esc(c.note[LG])}</p></div>`; }
    function draw() {
      box.innerHTML = `<div class="slots">${slots.map((s, k) => `<div class="slot ${done ? 'ok' : ''}" data-s="${k}"><i>${done ? it.calls[s].time : k + 1}</i>${s == null ? `<em>${t('перетащи сюда', 'drop here')}</em>` : card(s)}</div>`).join('')}</div>
        <div class="pool" data-s="pool">${pool.map(card).join('')}</div>
        <div class="sigb"><button class="btn pri" id="tgo">${t('Сверить с журналом', 'Check against the log')}</button><span id="tmsg"></span></div>`;
      box.querySelector('#tgo').onclick = check;
    }
    function place(ci, to) {
      const from = slots.indexOf(ci); if (from >= 0) slots[from] = null; else pool = pool.filter(x => x !== ci);
      if (to === 'pool') pool.push(ci);
      else { const k = +to; if (slots[k] != null) { if (from >= 0) slots[from] = slots[k]; else pool.push(slots[k]); } slots[k] = ci; }
      SND.fx.snap(); draw();
    }
    box.addEventListener('dragstart', e => { const c = e.target.closest('[data-c]'); if (c) { drag = +c.dataset.c; e.dataTransfer.setData('text', c.dataset.c); } });
    box.addEventListener('dragover', e => { if (e.target.closest('[data-s]')) e.preventDefault(); });
    box.addEventListener('drop', e => { const s = e.target.closest('[data-s]'); if (!s || drag == null || done) return; e.preventDefault(); place(drag, s.dataset.s); drag = null; });
    // клик: выбрать карточку и затем ячейку (для тех, кому неудобно перетаскивать)
    let pick = null;
    box.addEventListener('click', e => { if (done) return; const c = e.target.closest('[data-c]'); const s = e.target.closest('[data-s]');
      if (c && pick == null) { pick = +c.dataset.c; c.classList.add('pick'); return; }
      if (pick != null && s) { const p = pick; pick = null; place(p, s.dataset.s); } });
    function check() {
      if (done) return; const m = box.querySelector('#tmsg');
      if (slots.some(s => s == null)) { m.textContent = t('Заполни все ячейки.', 'Fill every slot.'); return; }
      const ok = slots.filter((s, k) => s === k).length;
      if (ok === n) { done = true; draw(); ctx.done(); } else { SND.fx.bad(); m.textContent = t(`На своём месте: ${ok} из ${n}.`, `In place: ${ok} of ${n}.`); }
    }
    draw();
    const hint = () => { if (done) return; const k = slots.findIndex((s, i) => s !== i); if (k < 0) return; place(k, String(k)); if (slots.every((s, i) => s === i)) check(); ctx.toast(t(`Звонок «${it.calls[k].who[LG]}» стоит на месте №${k + 1}.`, `The "${it.calls[k].who[LG]}" call goes in slot ${k + 1}.`)); };
    return { stop: () => {}, hint };
  }

  // ===== Карта по метаданным фото: расставить снимки на карте города =====
  function exif(el, it, ctx) {
    const { t } = ctx, LG = ctx.lang;
    const a = shell(el, t('<b>В снимках сохранились координаты.</b> Выбери фото слева — увидишь его метаданные. Потом нажми на карте место, которое им соответствует.',
      '<b>The photos still carry coordinates.</b> Pick a photo on the left to see its metadata. Then click the matching place on the map.'));
    const box = h('div', 'exif'); a.appendChild(box);
    const placed = {}; let sel = 0, done = false;
    const W = 620, H = 470;
    const list = h('div', 'exl'), map = h('canvas', 'main'); map.width = W; map.height = H; const info = h('div', 'exi card');
    box.append(list, map, info);
    const g = map.getContext('2d');
    const P = it.places; // {id, x, y, name}
    function drawMap() {
      g.fillStyle = '#e4e0d6'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#b9c7cc'; g.beginPath(); g.moveTo(0, 340); g.bezierCurveTo(160, 300, 300, 400, 620, 330); g.lineTo(620, 470); g.lineTo(0, 470); g.fill(); // море
      g.strokeStyle = '#9fb4bb'; g.lineWidth = 16; g.beginPath(); g.moveTo(80, 0); g.bezierCurveTo(140, 120, 60, 220, 150, 330); g.stroke(); // река
      g.strokeStyle = '#fff'; g.lineWidth = 7; [[0, 120, 620, 150], [0, 250, 620, 230], [260, 0, 300, 340], [470, 0, 430, 330]].forEach(([x1, y1, x2, y2]) => { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); });
      g.strokeStyle = '#6b6b6b'; g.lineWidth = 3; g.setLineDash([10, 6]); g.beginPath(); g.moveTo(0, 60); g.lineTo(620, 90); g.stroke(); g.setLineDash([]); // ж/д
      g.fillStyle = '#cfc9bb'; for (let i = 0; i < 40; i++) { const x = (i * 97) % 600, y = (i * 53) % 300; if (Math.abs(x - 280) < 30 || Math.abs(y - 130) < 18 || Math.abs(y - 240) < 18) continue; g.fillRect(x + 10, y + 12, 34, 22); }
      g.font = '600 12px "IBM Plex Mono",monospace'; g.fillStyle = '#555';
      P.forEach(p => { g.fillStyle = '#444'; g.beginPath(); g.arc(p.x, p.y, 5, 0, 7); g.fill(); g.fillText(p.name[LG], p.x + 9, p.y + 4); });
      const route = it.photos.map(ph => placed[ph.id] && P.find(p => p.id === placed[ph.id])).filter(Boolean);
      if (done) { g.strokeStyle = '#b8483d'; g.lineWidth = 3; g.beginPath(); route.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)); g.stroke(); }
      it.photos.forEach((ph, i) => { const p = placed[ph.id] && P.find(q => q.id === placed[ph.id]); if (!p) return; g.fillStyle = '#b8483d'; g.beginPath(); g.arc(p.x, p.y - 16, 11, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '700 12px "IBM Plex Sans"'; g.textAlign = 'center'; g.fillText(i + 1, p.x, p.y - 12); g.textAlign = 'left'; });
    }
    function drawList() {
      list.innerHTML = it.photos.map((ph, i) => `<div class="exp ${i === sel ? 'on' : ''} ${placed[ph.id] ? 'set' : ''}" data-i="${i}"><b>${i + 1}</b>${esc(ph.file)}</div>`).join('');
      const ph = it.photos[sel];
      info.innerHTML = `<h3>EXIF · ${esc(ph.file)}</h3><div class="spec"><span>${t('Дата', 'Date')}</span><span>${ph.date}</span><span>GPS</span><span>${ph.gps}</span><span>${t('Камера', 'Camera')}</span><span>${ph.cam || 'Lumen DC-50'}</span></div><p style="margin-top:10px;color:var(--dim);font-size:14px">${esc(ph.desc[LG])}</p>`;
      const c = PHOTO.render(ph.scene, LG, ph.date.slice(0, 16), 'old'); c.style.cssText = 'width:100%;margin-top:10px;border-radius:3px'; info.appendChild(c);
    }
    list.onclick = e => { const r = e.target.closest('[data-i]'); if (!r) return; sel = +r.dataset.i; SND.fx.click(); drawList(); };
    map.onclick = e => {
      if (done) return; const r = map.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
      const p = P.find(q => Math.hypot(q.x - x, q.y - y) < 30); if (!p) return; put(p);
    };
    function put(p) {
      placed[it.photos[sel].id] = p.id; SND.fx.snap();
      if (it.photos.every(ph => placed[ph.id])) {
        const ok = it.photos.filter(ph => placed[ph.id] === ph.at).length;
        if (ok === it.photos.length) { done = true; ctx.done(); } else { SND.fx.bad(); ctx.toast(t(`Совпало с координатами: ${ok} из ${it.photos.length}.`, `Matches the coordinates: ${ok} of ${it.photos.length}.`), 1); }
      } else { sel = it.photos.findIndex(ph => !placed[ph.id]); }
      drawList(); drawMap();
    }
    drawMap(); drawList();
    const hint = () => { if (done) return; const ph = it.photos.find(ph => placed[ph.id] !== ph.at); const p = P.find(q => q.id === ph.at);
      sel = it.photos.indexOf(ph); put(p); if (done) return;
      ctx.toast(t(`«${ph.file}» снят у места «${p.name.ru}».`, `"${ph.file}" was taken at "${p.name.en}".`)); };
    return { stop: () => {}, hint };
  }
  return { sig, timeline, exif };
})());
