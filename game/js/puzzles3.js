// Головоломки 1.3: допрос по переписке (talk), видео-улика (video). Помощник — в app.js.
'use strict';
Object.assign(PZ, (() => {
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  function shell(el, how) { el.innerHTML = ''; const p = h('div', 'pz'); p.appendChild(h('div', 'how', how)); const a = h('div', 'area'); p.appendChild(a); el.appendChild(p); return a; }

  // ===== Допрос: у свидетеля ограниченное терпение; нужные вопросы — ключевые, ложные следы уводят в сторону =====
  function talk(el, it, ctx) {
    const { t } = ctx, LG = ctx.lang, T = it.talk;
    const a = shell(el, t(`<b>Разговор: ${esc(T.who.ru)}.</b> Выбирай вопросы. Терпения хватит на ${T.patience}. Ложные следы тратят его впустую: слушай, что именно тебе отвечают.`,
      `<b>Talk: ${esc(T.who.en)}.</b> Pick your questions. Their patience lasts for ${T.patience}. False leads waste it, so listen to what you are told.`));
    a.style.alignItems = 'flex-start';
    const st = ctx.state; st.asked = st.asked || []; st.left = st.left == null ? T.patience : st.left;
    const box = h('div', 'talk'); a.appendChild(box);
    let done = false;
    const keys = T.q.map((q, i) => q.key ? i : -1).filter(i => i >= 0);
    function draw() {
      box.innerHTML = `<div class="tlog">${st.asked.map(i => `<div class="me">${esc(T.q[i].ask[LG])}</div><div class="they">${esc(T.q[i].ans[LG])}</div>`).join('') || `<div class="tnote">${esc(T.open[LG])}</div>`}</div>
        <div class="tleft">${t('Терпение', 'Patience')}: ${'●'.repeat(st.left)}${'○'.repeat(Math.max(0, T.patience - st.left))}</div>
        <div class="tq">${T.q.map((q, i) => st.asked.includes(i) ? '' : `<button class="btn" data-q="${i}">${esc(q.ask[LG])}</button>`).join('')}</div>
        <div id="tmsg" class="tnote"></div>`;
      const lg = box.querySelector('.tlog'); lg.scrollTop = lg.scrollHeight;
    }
    function ask(i) {
      if (done || st.asked.includes(i)) return; const q = T.q[i];
      st.asked.push(i); st.left--; SND.fx.click(); ctx.progress();
      if (keys.every(k => st.asked.includes(k))) { done = true; draw(); ctx.done(); return; }
      if (st.left <= 0) { st.asked = st.asked.filter(k => T.q[k].key); st.left = T.patience - st.asked.length; draw(); box.querySelector('#tmsg').textContent = t('Свидетель устал и ушёл, но вернулся позже. Важное осталось в записях, остальные вопросы можно задать заново.', 'The witness got tired and left, then came back. What mattered stays on record, the other questions can be asked again.'); SND.fx.bad(); return; }
      draw();
    }
    box.addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (b) ask(+b.dataset.q); });
    draw();
    const hint = () => { if (done) return; const k = keys.find(k => !st.asked.includes(k)); if (k == null) return; ctx.toast(t('Попробуй спросить: «', 'Try asking: "') + T.q[k].ask[LG] + t('».', '".')); };
    return { stop: () => {}, hint };
  }

  // ===== Видео с камеры: найти кадр, где виден номер, и сделать стоп-кадр =====
  function video(el, it, ctx) {
    const { t } = ctx, LG = ctx.lang, V = it.video;
    const a = shell(el, t('<b>Запись с камеры без звука.</b> Прокрути плёнку ползунком (стрелки ←/→ — по кадру). Найди кадр, где виден номер машины, и нажми «Стоп-кадр».',
      '<b>Camera footage without sound.</b> Scrub with the slider (← / → step a frame). Find the frame where the plate is readable and press "Freeze frame".'));
    a.style.cssText = 'flex-direction:column;align-items:center;gap:12px;padding:16px';
    const N = V.frames, base = PHOTO.render(V.scene, LG, '', 'old');
    const cv = h('canvas', 'vid'); cv.width = 640; cv.height = 480; a.appendChild(cv);
    const bar = h('div', 'vbar', `<input type="range" min="0" max="${N - 1}" value="0" id="vs"><span id="vt"></span><button class="btn pri" id="vf">${t('Стоп-кадр', 'Freeze frame')}</button>`); a.appendChild(bar);
    const msg = h('div', 'tnote', ''); a.appendChild(msg);
    const g = cv.getContext('2d'), sl = bar.querySelector('#vs'); let done = false;
    function frame(k) {
      g.drawImage(base, 0, 0, 640, 480);
      const p = k / (N - 1), x = -120 + p * 880, sharp = Math.abs(k - V.at) <= 1;
      // машина проезжает слева направо; на нужном кадре номер читаем, в остальных смазан
      g.save(); g.translate(x, 330); g.fillStyle = '#16181c'; g.fillRect(0, 0, 200, 64); g.fillStyle = '#23272d'; g.fillRect(24, -26, 124, 30);
      g.fillStyle = '#3a4350'; g.fillRect(34, -20, 48, 20); g.fillRect(92, -20, 48, 20);
      g.fillStyle = '#ffe6a0'; g.globalAlpha = .85; g.fillRect(186, 14, 12, 8); g.globalAlpha = 1;
      g.fillStyle = '#0a0a0a'; [34, 156].forEach(wx => { g.beginPath(); g.arc(wx, 64, 17, 0, 7); g.fill(); });
      g.fillStyle = '#d9d3c0'; g.fillRect(70, 34, 60, 18);
      g.fillStyle = '#222'; g.font = 'bold 11px "IBM Plex Mono",monospace';
      if (sharp) g.fillText(V.plate, 73, 47); else { g.globalAlpha = .35; g.fillText(V.plate.replace(/[A-Za-zА-Яа-я0-9]/g, '▒'), 74, 48); g.globalAlpha = 1; }
      g.restore();
      g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(0, 0, 640, 26); g.fillStyle = '#ff9a3c'; g.font = '13px "IBM Plex Mono",monospace';
      g.fillText(`CAM 02  ${V.time}  ${String(Math.floor(k / 2)).padStart(2, '0')}:${String(k % 2 * 30).padStart(2, '0')}`, 12, 18);
      if (k % 6 < 3) { g.fillStyle = '#d33'; g.beginPath(); g.arc(620, 13, 5, 0, 7); g.fill(); }
      bar.querySelector('#vt').textContent = `${k + 1}/${N}`;
      for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * 0.05})`; g.fillRect(Math.random() * 640, Math.random() * 480, 2, 1); }
    }
    sl.oninput = () => frame(+sl.value); frame(0);
    const key = e => { if (done) return; if (e.key === 'ArrowRight') { sl.value = Math.min(N - 1, +sl.value + 1); frame(+sl.value); } if (e.key === 'ArrowLeft') { sl.value = Math.max(0, +sl.value - 1); frame(+sl.value); } };
    addEventListener('keydown', key);
    bar.querySelector('#vf').onclick = () => {
      if (done) return; const k = +sl.value;
      if (Math.abs(k - V.at) <= 1) { done = true; frame(V.at); SND.fx.big(); ctx.done(); }
      else { SND.fx.bad(); msg.textContent = k < V.at ? t('Машина ещё не въехала в кадр полностью.', 'The car has not fully entered the frame yet.') : t('Машина уже уехала дальше, номер смазан.', 'The car has moved on, the plate is blurred.'); }
    };
    const hint = () => { if (done) return; sl.value = V.at - 4; frame(+sl.value); msg.textContent = t('Нужный кадр где-то рядом, подвигай ползунок на пару кадров.', 'The right frame is close, nudge the slider a few frames.'); };
    return { stop: () => removeEventListener('keydown', key), hint };
  }
  return { talk, video };
})());
