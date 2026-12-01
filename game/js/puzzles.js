// Головоломки восстановления. Каждая рисуется в el и вызывает ctx.done() при решении.
'use strict';
const PZ = (() => {
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  let rs = 1; const rnd = () => { rs = (rs * 16807) % 2147483647; return (rs - 1) / 2147483646; };
  const seedOf = s => { let x = 7; for (const c of s) x = (x * 31 + c.charCodeAt(0)) % 2147483647; return x || 1; };
  function shell(el, how, ctx) {
    el.innerHTML = '';
    const p = h('div', 'pz'); p.appendChild(h('div', 'how', how)); const a = h('div', 'area'); p.appendChild(a); el.appendChild(p);
    return a;
  }
  // перевод координат мыши с учётом масштаба сцены
  const pos = (e, c) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height]; };

  // ===== Фото: перепутанные и сдвинутые сектора =====
  function strips(el, it, ctx) {
    const { t } = ctx;
    const a = shell(el, t('<b>Сектора файла перепутаны.</b> Перетаскивай полосы мышью по порядку. Сдвиг вбок — колесо мыши или ←/→ над полосой, ↑/↓ — переставить. Зелёная метка — полоса стоит верно. Не выходит — жми «Подсказка» (H).',
      '<b>The file\'s sectors are scrambled.</b> Drag strips into order. Shift sideways with the mouse wheel or ←/→ over a strip, ↑/↓ to move it. A green mark means the strip is right. Stuck? Press Hint (H).'), ctx);
    const src = PHOTO.render(it.scene, ctx.lang, it.stamp, ctx.cam);
    const N = 8, SH = PHOTO.H / N, STEP = 20, NS = PHOTO.W / STEP, SC = 2.2;
    const c = h('canvas', 'main'); c.width = PHOTO.W * SC; c.height = PHOTO.H * SC; a.appendChild(c);
    const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
    rs = seedOf(it.id);
    let order, off;
    do {
      order = [0, ...[1, 2, 3, 4, 5, 6, 7].sort(() => rnd() - 0.5)];
      off = order.map((_, i) => i === 0 ? 0 : (1 + (rnd() * (NS - 1) | 0)));
    } while (order.every((v, i) => v === i));
    let drag = null, hov = -1, done = false;
    function draw() {
      g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height);
      order.forEach((s, i) => {
        const y = i * SH * SC; let dy = y;
        if (drag && drag.i === i) return;
        const o = off[s] * STEP;
        g.drawImage(src, 0, s * SH, PHOTO.W, SH, o * SC, dy, PHOTO.W * SC, SH * SC);
        g.drawImage(src, 0, s * SH, PHOTO.W, SH, (o - PHOTO.W) * SC, dy, PHOTO.W * SC, SH * SC);
        if (!done) { g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, dy, c.width, 2); }
        if (!done && i === hov && i > 0) { g.strokeStyle = '#e3a64a'; g.lineWidth = 2; g.strokeRect(1, dy + 1, c.width - 2, SH * SC - 2); }
        if (!done && (i === 0 || (s === i && off[s] === 0))) { g.fillStyle = 'rgba(134,194,143,.9)'; g.fillRect(0, dy, 6, SH * SC); }
      });
      if (drag) {
        const s = order[drag.i], o = off[s] * STEP, y = drag.y - SH * SC / 2;
        g.globalAlpha = 0.92; g.drawImage(src, 0, s * SH, PHOTO.W, SH, o * SC, y, PHOTO.W * SC, SH * SC);
        g.drawImage(src, 0, s * SH, PHOTO.W, SH, (o - PHOTO.W) * SC, y, PHOTO.W * SC, SH * SC); g.globalAlpha = 1;
        g.strokeStyle = '#e3a64a'; g.lineWidth = 3; g.strokeRect(0, y, c.width, SH * SC);
        const ti = Math.max(1, Math.min(N - 1, Math.round(y / (SH * SC)))); g.fillStyle = '#e3a64a'; g.fillRect(0, ti * SH * SC - 2, c.width, 4);
      }
    }
    function check() {
      if (order.every((v, i) => v === i) && off.every(v => v === 0)) { done = true; draw(); ctx.done(); }
    }
    const rowAt = y => Math.max(0, Math.min(N - 1, y / (SH * SC) | 0));
    c.onmousedown = e => { if (done) return; const [, y] = pos(e, c); const i = rowAt(y); if (i === 0) { ctx.toast(t('Этот сектор цел — он на месте.', 'This sector is intact and in place.')); return; } drag = { i, y }; SND.fx.snap(); draw(); };
    c.onmousemove = e => { const [, y] = pos(e, c); if (drag) { drag.y = y; } hov = rowAt(y); draw(); };
    c.onmouseleave = () => { hov = -1; if (!drag) draw(); };
    window.addEventListener('mouseup', up);
    function up() { if (!drag) return; const ti = Math.max(1, Math.min(N - 1, Math.round((drag.y - SH * SC / 2) / (SH * SC)))); const v = order.splice(drag.i, 1)[0]; order.splice(ti, 0, v); drag = null; SND.fx.snap(); draw(); check(); }
    c.onwheel = e => { e.preventDefault(); if (done) return; const [, y] = pos(e, c); const i = rowAt(y); if (i === 0) return; const s = order[i]; off[s] = (off[s] + (e.deltaY > 0 ? 1 : -1) + NS) % NS; SND.fx.key(); draw(); check(); };
    const kd = e => { if (done || hov < 1) return; const s2 = order[hov];
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { off[s2] = (off[s2] + (e.key === 'ArrowRight' ? 1 : -1) + NS) % NS; SND.fx.key(); }
      else if ((e.key === 'ArrowUp' && hov > 1) || (e.key === 'ArrowDown' && hov < N - 1)) { const j = hov + (e.key === 'ArrowUp' ? -1 : 1); [order[hov], order[j]] = [order[j], order[hov]]; hov = j; SND.fx.snap(); }
      else return; e.preventDefault(); draw(); check(); };
    window.addEventListener('keydown', kd);
    draw();
    const hint = () => { if (done) return; const i = order.findIndex((v, k) => v !== k || off[v] !== 0); if (i < 0) return; const j = order.indexOf(i); order.splice(j, 1); order.splice(i, 0, i); off[i] = 0; SND.fx.snap(); draw(); check();
      ctx.toast(t('Полоса №' + (i + 1) + ' встала на место. Зелёная метка слева — полоса стоит верно.', 'Strip #' + (i + 1) + ' is in place. A green mark on the left means a strip is right.')); };
    return { stop: () => { window.removeEventListener('mouseup', up); window.removeEventListener('keydown', kd); }, hint };
  }

  // ===== Фото: порванный снимок — плитки перемешаны и повёрнуты =====
  function tiles(el, it, ctx) {
    const { t } = ctx;
    const a = shell(el, t('<b>Снимок порван на куски.</b> Клик — повернуть кусок. Перетащи кусок на другой — поменять местами.',
      '<b>The picture is torn to pieces.</b> Click a piece to rotate it. Drag a piece onto another to swap them.'), ctx);
    const src = PHOTO.render(it.scene, ctx.lang, it.stamp, it.scene === 'kids' ? 'scan' : ctx.cam);
    const CX = 4, CY = 3, TW = PHOTO.W / CX, TH = PHOTO.H / CY, SC = 2.2, GAP = 6;
    const c = h('canvas', 'main'); c.width = PHOTO.W * SC + GAP * (CX - 1); c.height = PHOTO.H * SC + GAP * (CY - 1); a.appendChild(c); c.style.background = 'transparent'; c.style.boxShadow = 'none';
    const g = c.getContext('2d');
    rs = seedOf(it.id);
    const n = CX * CY; let perm, rot;
    do { perm = [...Array(n).keys()].sort(() => rnd() - 0.5); rot = perm.map(() => rnd() * 4 | 0); } while (perm.every((v, i) => v === i) && rot.every(r => !r));
    let drag = null, done = false, hov = -1;
    const cell = i => [(i % CX) * (TW * SC + GAP), (i / CX | 0) * (TH * SC + GAP)];
    // квадратные куски нельзя: 80x80 — ок, PHOTO 320x240 / 4x3 = 80x80
    function drawTile(i, x, y, alpha) {
      const s = perm[i], sx = (s % CX) * TW, sy = (s / CX | 0) * TH, w = TW * SC, hh = TH * SC;
      g.save(); g.globalAlpha = alpha || 1; g.translate(x + w / 2, y + hh / 2); g.rotate(rot[i] * Math.PI / 2);
      g.drawImage(src, sx, sy, TW, TH, -w / 2, -hh / 2, w, hh); g.restore();
    }
    function draw() {
      g.clearRect(0, 0, c.width, c.height);
      for (let i = 0; i < n; i++) {
        const [x, y] = cell(i);
        if (drag && drag.i === i) { g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(x, y, TW * SC, TH * SC); continue; }
        g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(x + 3, y + 4, TW * SC, TH * SC);
        drawTile(i, x, y);
        if (!done && perm[i] === i && rot[i] === 0) { g.fillStyle = 'rgba(134,194,143,.95)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 18, y); g.lineTo(x, y + 18); g.fill(); }
        if (!done && hov === i) { g.strokeStyle = '#e3a64a'; g.lineWidth = 2; g.strokeRect(x + 1, y + 1, TW * SC - 2, TH * SC - 2); }
      }
      if (drag && drag.moved) drawTile(drag.i, drag.x - TW * SC / 2, drag.y - TH * SC / 2, 0.9);
    }
    const at = (x, y) => { for (let i = 0; i < n; i++) { const [cx, cy] = cell(i); if (x >= cx && x < cx + TW * SC && y >= cy && y < cy + TH * SC) return i; } return -1; };
    function check() { if (perm.every((v, i) => v === i) && rot.every(r => r === 0)) { done = true; hov = -1; draw(); ctx.done(); } }
    c.onmousedown = e => { if (done) return; const [x, y] = pos(e, c); const i = at(x, y); if (i < 0) return; drag = { i, x, y, x0: x, y0: y, moved: false }; };
    c.onmousemove = e => { const [x, y] = pos(e, c); hov = at(x, y); if (drag) { drag.x = x; drag.y = y; if (Math.hypot(x - drag.x0, y - drag.y0) > 8) drag.moved = true; } draw(); };
    function up(e) {
      if (!drag) return; const d = drag; drag = null;
      if (!d.moved) { rot[d.i] = (rot[d.i] + 1) % 4; SND.fx.key(); }
      else { const j = at(d.x, d.y); if (j >= 0 && j !== d.i) { [perm[d.i], perm[j]] = [perm[j], perm[d.i]]; [rot[d.i], rot[j]] = [rot[j], rot[d.i]]; SND.fx.snap(); } }
      draw(); check();
    }
    window.addEventListener('mouseup', up);
    draw();
    const hint = () => { if (done) return; const i = perm.findIndex((v, k) => v !== k || rot[k] !== 0); if (i < 0) return; const j = perm.indexOf(i);
      [perm[i], perm[j]] = [perm[j], perm[i]]; [rot[i], rot[j]] = [rot[j], rot[i]]; rot[i] = 0; SND.fx.snap(); draw(); check();
      ctx.toast(t('Один кусок встал на место. Зелёный уголок — кусок лежит верно.', 'One piece is in place. A green corner means a piece is right.')); };
    return { stop: () => window.removeEventListener('mouseup', up), hint };
  }

  // ===== Память: вырезание удалённых SMS из дампа флеш-памяти =====
  function hexdump(el, it, ctx) {
    const { t } = ctx;
    el.innerHTML = '';
    const p = h('div', 'pz');
    p.appendChild(h('div', 'how', t('<b>Дамп памяти.</b> Удалённые SMS начинаются с заголовка <b>4D 53 47</b> («MSG»). Наведи на заголовок — увидишь запись, клик — извлечь. Если запись битая, у флеш-памяти часто есть вторая копия.',
      '<b>Memory dump.</b> Deleted texts start with the header <b>4D 53 47</b> ("MSG"). Hover a header to preview the record, click to carve it. If a record is corrupt, flash memory often keeps a second copy.')));
    const wrap = h('div', 'hex'); p.appendChild(wrap); el.appendChild(p);
    const dump = h('div', 'dump'); const dec = h('div', 'dec'); wrap.append(dump, dec);
    // собрать буфер
    rs = seedOf(it.id + ctx.lang);
    const enc = new TextEncoder();
    const recs = [];
    it.msgs.forEach(m => {
      const body = enc.encode(m.t[ctx.lang]); const sum = body.reduce((s, b) => (s + b) & 255, 0);
      const mk = corrupt => { const b = Uint8Array.from(body); if (corrupt) for (let k = 0; k < Math.max(4, b.length / 5 | 0); k++) b[rnd() * b.length | 0] = rnd() * 256 | 0; return [0x4D, 0x53, 0x47, m.s, b.length, ...b, sum]; };
      if (m.bad) { recs.push({ m, bytes: mk(true), bad: true }); recs.push({ m, bytes: mk(false) }); }
      else recs.push({ m, bytes: mk(false) });
    });
    // перемешать, но вторые копии ставим дальше первых
    const firsts = recs.filter(r => !r.bad && !it.msgs.find(m => m === r.m && m.bad)), bads = recs.filter(r => r.bad), seconds = recs.filter(r => !r.bad && r.m.bad);
    const a1 = [...firsts, ...bads].sort(() => rnd() - 0.5), a2 = seconds.sort(() => rnd() - 0.5);
    const order = [...a1, ...a2];
    const buf = [];
    const junk = n => { for (let i = 0; i < n; i++) { const r = rnd(); buf.push(r < 0.45 ? 0xFF : r < 0.6 ? 0x00 : (rnd() * 256 | 0)); } };
    junk(48 + (rnd() * 40 | 0));
    order.forEach(r => { r.at = buf.length; buf.push(...r.bytes); junk(40 + (rnd() * 90 | 0)); });
    while (buf.length % 16) buf.push(0xFF);
    // ложные «MSG» в мусоре не появятся случайно (вероятность ничтожна), но убедимся
    const recAt = {}; order.forEach(r => { for (let k = 0; k < r.bytes.length; k++) recAt[r.at + k] = r; });
    const found = new Set(ctx.state.found || []);
    const spans = [];
    const lines = buf.length / 16;
    const frag = document.createDocumentFragment();
    for (let l = 0; l < lines; l++) {
      const ln = h('div', 'ln'); ln.appendChild(h('span', 'off', (l * 16).toString(16).toUpperCase().padStart(6, '0')));
      const bs = h('span', 'bs'); let asc = '';
      for (let k = 0; k < 16; k++) {
        const i = l * 16 + k, v = buf[i], s = h('span', 'b', v.toString(16).toUpperCase().padStart(2, '0'));
        s.dataset.i = i;
        const r = recAt[i]; if (r) s.classList.add(i === r.at ? 'hdr' : 'rec'); else if (v === 0xFF || v === 0) s.classList.add('ff');
        spans[i] = s; bs.appendChild(s); asc += v >= 32 && v < 127 ? String.fromCharCode(v) : '·';
      }
      ln.appendChild(bs); ln.appendChild(h('span', 'asc', asc.replace(/&/g, '&amp;').replace(/</g, '&lt;'))); frag.appendChild(ln);
    }
    dump.appendChild(frag);
    dec.innerHTML = `<div><h3>${t('ПОИСК', 'SEARCH')}</h3><input id="hxq" placeholder="${t('4D 53 47 или текст, Enter — дальше', '4D 53 47 or text, Enter for next')}"></div>
      <div><h3>${t('ДЕКОДЕР', 'DECODER')}</h3><div class="box" id="hxd"><span class="k2">${t('Наведи на байт…', 'Hover a byte…')}</span></div></div>
      <div><h3>${t('ИЗВЛЕЧЕНО', 'CARVED')} <span id="hxc"></span></h3><div class="found" id="hxf"></div></div>`;
    const box = dec.querySelector('#hxd'), fl = dec.querySelector('#hxf'), cnt = dec.querySelector('#hxc');
    const dtx = new TextDecoder('utf-8', { fatal: false });
    const isOk = r => r.bytes[r.bytes.length - 1] === r.bytes.slice(5, -1).reduce((s, b) => (s + b) & 255, 0);
    function mark(r, cls, on) { for (let k = 0; k < r.bytes.length; k++) spans[r.at + k].classList.toggle(cls, on); }
    order.forEach(r => { if (found.has(r.m.s) && !r.bad) mark(r, 'got', true); });
    function list() {
      fl.innerHTML = it.msgs.map(m => `<div><i>#${m.s}</i><span style="color:${found.has(m.s) ? 'var(--ink)' : 'var(--mut)'}">${found.has(m.s) ? m.t[ctx.lang].replace(/</g, '&lt;') : '— — —'}</span></div>`).join('');
      cnt.textContent = `${found.size}/${it.msgs.length}`;
    }
    list();
    let cur = null;
    dump.onmouseover = e => {
      const i = +e.target.dataset.i; if (isNaN(i)) return; const r = recAt[i];
      if (cur) mark(cur, 'hov', false); cur = r || null;
      if (r) {
        mark(r, 'hov', true);
        const txt = dtx.decode(Uint8Array.from(r.bytes.slice(5, -1)));
        box.innerHTML = `<span class="k2">${t('смещение', 'offset')}</span> 0x${r.at.toString(16).toUpperCase()}<br><span class="k2">${t('номер', 'seq')}</span> #${r.m.s} · <span class="k2">${t('длина', 'len')}</span> ${r.bytes[4]}<br><span class="k2">CRC</span> ${isOk(r) ? '<span style="color:var(--grn)">OK</span>' : '<span style="color:var(--red)">' + t('ОШИБКА', 'FAIL') + '</span>'}<br><br>${txt.replace(/</g, '&lt;')}`;
      } else box.innerHTML = `<span class="k2">0x${i.toString(16).toUpperCase()}</span> = ${buf[i].toString(16).toUpperCase().padStart(2, '0')} <span class="k2">(${buf[i]})</span><br><br><span class="k2">${t('Не часть записи.', 'Not part of a record.')}</span>`;
    };
    dump.onclick = e => {
      const i = +e.target.dataset.i; if (isNaN(i)) return; const r = recAt[i]; if (!r) return;
      if (found.has(r.m.s) && !r.bad) { ctx.toast(t('Эта запись уже извлечена.', 'Already carved.')); return; }
      if (!isOk(r)) { mark(r, 'bad', true); SND.fx.bad(); ctx.toast(t('Контрольная сумма не сходится — запись повреждена. Поищи её копию дальше в дампе.', 'Checksum mismatch: the record is corrupt. Look for a copy further into the dump.'), 1); return; }
      found.add(r.m.s); ctx.state.found = [...found]; mark(r, 'got', true); SND.fx.ok(); list(); ctx.progress(r.m.s);
      if (found.size === it.msgs.length) ctx.done();
    };
    // поиск
    const q = dec.querySelector('#hxq'); let hits = [], hp = 0;
    q.oninput = () => {
      spans.forEach(s => s.classList.remove('find')); hits = []; hp = 0;
      const v = q.value.trim(); if (!v) return;
      let pat;
      if (/^([0-9a-f]{2}\s*)+$/i.test(v)) pat = v.match(/[0-9a-f]{2}/ig).map(x => parseInt(x, 16)); else pat = [...enc.encode(v)];
      for (let i = 0; i + pat.length <= buf.length; i++) if (pat.every((b, k) => buf[i + k] === b)) { hits.push(i); for (let k = 0; k < pat.length; k++) spans[i + k].classList.add('find'); }
    };
    q.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter' && hits.length) { const s = spans[hits[hp++ % hits.length]]; s.scrollIntoView({ block: 'center' }); } };
    const hint = () => { const r = order.find(r => isOk(r) && !found.has(r.m.s)); if (!r) return; const sp = spans[r.at]; sp.scrollIntoView({ block: 'center' }); mark(r, 'hov', true); setTimeout(() => mark(r, 'hov', false), 2500);
      ctx.toast(t('Подсвечена целая запись. Нажми на её заголовок <b>4D</b>.', 'An intact record is highlighted. Click its <b>4D</b> header.')); };
    return { stop: () => {}, hint };
  }

  // ===== Диктофон: полосовой фильтр по спектрограмме =====
  function audio(el, it, ctx) {
    const { t } = ctx;
    const a = shell(el, t('<b>Запись утонула в шуме.</b> Сдвигай срезы частот, пока голос на спектрограмме не останется один. Слова проявятся сами. Включи звук — будет слышно.',
      '<b>The recording is drowned in noise.</b> Move the frequency cuts until only the voice is left on the spectrogram. Words will surface by themselves. Turn the sound on to hear it.'), ctx);
    const box = h('div', 'aud'); a.appendChild(box); a.style.alignItems = 'flex-start';
    const c = h('canvas', 'main'); c.width = 720; c.height = 250; box.appendChild(c);
    const g = c.getContext('2d');
    const ctl = h('div', 'ctl'); box.appendChild(ctl);
    const F0 = 40, F1 = 8000, fy = f => c.height - Math.log(f / F0) / Math.log(F1 / F0) * c.height;
    const sl = (lbl, v) => { const l = h('label', '', lbl + ' <b></b><input type="range" min="0" max="1000" value="' + v + '">'); ctl.appendChild(l); return l; };
    const lo = sl(t('Срез снизу', 'Low cut'), 0), hi = sl(t('Срез сверху', 'High cut'), 1000);
    const play = h('button', 'btn', t('Слушать', 'Listen')); ctl.appendChild(play);
    const tr = h('div', 'tr'); box.appendChild(tr);
    const meter = h('div', '', `<div style="display:flex;justify-content:space-between;width:720px;color:var(--dim);font-size:13px"><span>${t('Разборчивость', 'Clarity')}</span><span id="aq">0%</span></div><div class="meter" style="width:720px"><i id="am"></i></div>`); box.insertBefore(meter, tr);
    const toF = v => F0 * Math.pow(F1 / F0, v / 1000);
    rs = seedOf(it.id);
    const words = []; it.lines.forEach((ln, li) => { ln[ctx.lang].split(' ').forEach(w => words.push({ w, th: 0.2 + rnd() * 0.7, li })); });
    words[words.length - 1].th = 0.92;
    tr.innerHTML = it.lines.map((_, li) => '<div>' + words.filter(w => w.li === li).map(w => `<span class="w blur">${w.w.replace(/</g, '&lt;')}</span>`).join(' ') + '</div>').join('');
    const ws = [...tr.querySelectorAll('.w')];
    // спектрограмма: заранее посчитанная картинка
    const spec = document.createElement('canvas'); spec.width = 720; spec.height = 250; const sg = spec.getContext('2d');
    const img = sg.createImageData(720, 250);
    const [vl, vh] = it.band;
    for (let x = 0; x < 720; x++) {
      // слоговая огибающая: плавные «волны» с паузами между словами
      const ph1 = Math.sin(x * 0.085) * 0.5 + 0.5, gapW = Math.sin(x * 0.019 + 0.6) > -0.55 ? 1 : 0;
      const syl = Math.pow(ph1, 0.7) * gapW;
      const f0 = 125 + Math.sin(x * 0.023) * 22 + Math.sin(x * 0.11) * 8;
      const f1 = vl * 1.25 + (Math.sin(x * 0.05) * 0.5 + 0.5) * (vl * 0.6), f2 = vh * 0.62 + Math.sin(x * 0.07 + 2) * vh * 0.12;
      for (let y = 0; y < 250; y++) {
        const f = F0 * Math.pow(F1 / F0, (250 - y) / 250);
        let e = Math.random() * 0.1;
        for (const hz of [50, 100, 150, 200]) e += 0.7 * Math.exp(-Math.pow((f - hz) / 3.5, 2)) * (hz === 50 ? 1 : 0.55); // гул сети
        if (f > 2600) e += (0.12 + Math.random() * 0.35) * Math.min(1, (f - 2600) / 2500);         // шипение
        if (syl > 0.05 && f > vl * 0.9 && f < vh * 1.1) {
          const n = f / f0, harm = Math.exp(-Math.pow((n - Math.round(n)) * f0 / 9, 2));
          const env = Math.exp(-Math.pow(Math.log(f / f1), 2) * 9) + 0.75 * Math.exp(-Math.pow(Math.log(f / f2), 2) * 14) + 0.12;
          const edge = Math.min(1, (f - vl * 0.9) / (vl * 0.2), (vh * 1.1 - f) / (vh * 0.2));
          e += harm * env * syl * edge * 0.95;
        }
        const i = (y * 720 + x) * 4, v = Math.min(1, e);
        img.data[i] = 10 + 245 * Math.min(1, v * 1.5); img.data[i + 1] = 12 + 243 * Math.pow(v, 1.7); img.data[i + 2] = 24 + 150 * Math.pow(v, 0.6) * (1 - v) + 120 * Math.pow(v, 4); img.data[i + 3] = 255;
      }
    }
    sg.putImageData(img, 0, 0);
    let done = false, ph = 0, raf, playing = false;
    function q() {
      const L = toF(+lo.querySelector('input').value), H = toF(+hi.querySelector('input').value);
      if (H <= L) return 0;
      const lg = Math.log, keep = Math.max(0, lg(Math.min(H, vh)) - lg(Math.max(L, vl))) / (lg(vh) - lg(vl));
      const excess = Math.max(0, lg(vl) - lg(L)) + Math.max(0, lg(H) - lg(vh));
      return Math.max(0, keep * (1 - Math.min(1, excess / 1.4)));
    }
    function draw() {
      const L = toF(+lo.querySelector('input').value), H = toF(+hi.querySelector('input').value);
      g.drawImage(spec, 0, 0);
      g.fillStyle = 'rgba(8,9,12,.82)'; g.fillRect(0, fy(L), 720, 250 - fy(L)); g.fillRect(0, 0, 720, fy(H));
      g.strokeStyle = '#e3a64a'; g.lineWidth = 2; [L, H].forEach(f => { g.beginPath(); g.moveTo(0, fy(f)); g.lineTo(720, fy(f)); g.stroke(); });
      g.fillStyle = '#e3a64a'; g.font = '11px Consolas,monospace'; g.fillText(Math.round(L) + ' Hz', 6, fy(L) - 5); g.fillText(Math.round(H) + ' Hz', 6, fy(H) + 13);
      g.fillStyle = 'rgba(255,255,255,.65)'; g.fillRect(ph, 0, 1, 250);
      lo.querySelector('b').textContent = Math.round(L) + ' Hz'; hi.querySelector('b').textContent = Math.round(H) + ' Hz';
    }
    function upd() {
      const v = done ? 1 : q();
      el.querySelector('#aq').textContent = Math.round(v * 100) + '%'; el.querySelector('#am').style.width = v * 100 + '%';
      ws.forEach((w, i) => w.classList.toggle('blur', v < words[i].th));
      SND.voiceSet(toF(+lo.querySelector('input').value), toF(+hi.querySelector('input').value));
      draw();
      if (!done && v >= 0.93) { done = true; ws.forEach(w => w.classList.remove('blur')); ctx.done(); }
    }
    ctl.querySelectorAll('input').forEach(i => i.oninput = upd);
    play.onclick = () => { playing = !playing; if (playing) { SND.voiceStart(it.band); upd(); play.textContent = t('Стоп', 'Stop'); } else { SND.voiceStop(); play.textContent = t('Слушать', 'Listen'); } };
    const loop = () => { ph = (ph + 1.2) % 720; draw(); raf = requestAnimationFrame(loop); }; loop();
    upd();
    let hn = 0;
    const hint = () => { if (done) return; const toV = f => Math.round(Math.log(f / F0) / Math.log(F1 / F0) * 1000);
      if (hn++ % 2 === 0) { lo.querySelector('input').value = toV(vl * 0.98); ctx.toast(t('Нижний срез поставлен. Теперь опусти верхний к верхнему краю голоса.', 'Low cut is set. Now lower the high cut to the top edge of the voice.')); }
      else { hi.querySelector('input').value = toV(vh * 1.02); ctx.toast(t('Верхний срез поставлен.', 'High cut is set.')); } upd(); };
    return { stop: () => { cancelAnimationFrame(raf); SND.voiceStop(); }, hint };
  }

  // ===== Заметка: шифр сдвига =====
  const ALPH = { ru: 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ', en: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' };
  function shiftText(s, k, L) {
    const A = ALPH[L], n = A.length;
    return [...s].map(ch => { const up = ch.toUpperCase(), i = A.indexOf(up); if (i < 0) return ch; const r = A[((i + k) % n + n) % n]; return ch === up ? r : r.toLowerCase(); }).join('');
  }
  function cipher(el, it, ctx) {
    const { t } = ctx, L = ctx.lang, A = ALPH[L];
    const a = shell(el, t('<b>Заметка зашифрована простым сдвигом букв.</b> Крути диск (кнопки, колесо или ←/→), пока текст не станет читаемым.',
      '<b>The note is encrypted with a simple letter shift.</b> Turn the dial (buttons, wheel or ←/→) until the text reads.'), ctx);
    const box = h('div', 'ciph'); a.appendChild(box);
    const secret = shiftText(it.text[L], it.key, L);
    let k = 0, done = false;
    box.innerHTML = `<div class="rings"><div class="r1">${[...A].map(x => `<span>${x}</span>`).join('')}</div><div class="r2"></div></div>
      <div class="dial"><button class="btn" id="cl">◀</button><div class="v" id="cv">0</div><button class="btn" id="cr">▶</button></div><div class="txt" id="ct"></div>`;
    const r2 = box.querySelector('.r2'), v = box.querySelector('#cv'), tx = box.querySelector('#ct');
    function upd() {
      r2.innerHTML = [...A].map((_, i) => `<span>${A[((i + k) % A.length + A.length) % A.length]}</span>`).join('');
      v.textContent = (k > 0 ? '+' : '') + k; tx.textContent = shiftText(secret, -k, L);
      if (!done && ((k % A.length) + A.length) % A.length === it.key) { done = true; ctx.done(); }
    }
    const step = d => { if (done) return; k += d; SND.fx.key(); upd(); };
    box.querySelector('#cl').onclick = () => step(-1); box.querySelector('#cr').onclick = () => step(1);
    box.onwheel = e => { e.preventDefault(); step(e.deltaY > 0 ? 1 : -1); };
    const kd = e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); };
    window.addEventListener('keydown', kd);
    upd();
    const hint = () => { if (done) return; const ch = [...secret].find(c => A.includes(c.toUpperCase())).toUpperCase(); const real = A[(A.indexOf(ch) - it.key + A.length) % A.length];
      ctx.toast(t(`Первая буква «${ch}» на самом деле «${real}». Сдвинь диск так, чтобы под «${real}» в верхнем ряду стояла «${ch}».`, `The first letter "${ch}" is really "${real}". Turn the dial until "${ch}" sits under "${real}".`)); };
    return { stop: () => window.removeEventListener('keydown', kd), hint };
  }
  return { strips, tiles, hex: hexdump, audio, cipher, shiftText };
})();
