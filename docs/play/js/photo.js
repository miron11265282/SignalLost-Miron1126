// Процедурные «снимки» со старых камер: рисуем сцену, потом портим как дешёвая матрица.
'use strict';
const PHOTO = (() => {
  const W = 320, H = 240;
  const HAND = '"Segoe Print","Ink Free","Bradley Hand","Comic Sans MS",cursive';
  let seed = 1;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const lin = (g, y0, y1, stops) => { const gr = g.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
  function person(g, x, y, h, col) {
    g.fillStyle = col;
    const hr = h * 0.12;
    g.beginPath(); g.arc(x, y - h + hr, hr, 0, 7); g.fill();
    g.beginPath();
    g.moveTo(x - h * 0.17, y); g.lineTo(x - h * 0.2, y - h * 0.55);
    g.quadraticCurveTo(x - h * 0.2, y - h * 0.74, x, y - h * 0.75);
    g.quadraticCurveTo(x + h * 0.2, y - h * 0.74, x + h * 0.2, y - h * 0.55);
    g.lineTo(x + h * 0.17, y); g.fill();
  }
  function hand(g, txt, x, y, size, col, rot) {
    g.save(); g.translate(x, y); g.rotate(rot || 0);
    g.font = `${size}px ${HAND}`; g.fillStyle = col; g.textBaseline = 'alphabetic';
    let cx = 0;
    for (const ch of txt) { g.save(); g.translate(cx, (rnd() - 0.5) * 1.6); g.rotate((rnd() - 0.5) * 0.08); g.fillText(ch, 0, 0); g.restore(); cx += g.measureText(ch).width + 0.3; }
    g.restore();
  }
  function sea(g, y0, top, bot, glint, n) {
    g.fillStyle = lin(g, y0, H, [[0, top], [1, bot]]); g.fillRect(0, y0, W, H - y0);
    for (let i = 0; i < (n || 90); i++) {
      const y = y0 + Math.pow(rnd(), 1.6) * (H - y0), w = 4 + rnd() * 18 * (1 + (y - y0) / 60);
      g.fillStyle = glint; g.globalAlpha = 0.15 + rnd() * 0.35; g.fillRect(rnd() * W, y, w, 1); g.globalAlpha = 1;
    }
  }
  function plank(g, x, y, w, h, base) {
    g.fillStyle = base; g.fillRect(x, y, w, h);
    for (let i = 0; i < h / 3; i++) { g.fillStyle = `rgba(0,0,0,${0.05 + rnd() * 0.12})`; g.fillRect(x + rnd() * 3, y + i * 3 + rnd() * 2, w - rnd() * 6, 1); }
    g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(x + w - 1, y, 1, h);
  }
  const S = {};
  S.festival = (g, L) => {
    g.fillStyle = lin(g, 0, 150, [[0, '#060915'], [0.6, '#1a1838'], [1, '#3b2a4a']]); g.fillRect(0, 0, W, 150);
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,240,${rnd() * 0.7})`; g.fillRect(rnd() * W, rnd() * 100, 1, 1); }
    // салют
    g.save(); g.translate(92, 46);
    for (let i = 0; i < 26; i++) { const a = i / 26 * 6.28, r = 16 + rnd() * 10; g.strokeStyle = `rgba(255,${170 + rnd() * 60 | 0},120,.75)`; g.beginPath(); g.moveTo(Math.cos(a) * 4, Math.sin(a) * 4); g.lineTo(Math.cos(a) * r, Math.sin(a) * r); g.stroke(); }
    g.restore();
    g.fillStyle = '#10101c'; g.beginPath(); g.moveTo(0, 140); g.quadraticCurveTo(60, 118, 130, 136); g.quadraticCurveTo(200, 126, 320, 138); g.lineTo(320, 150); g.lineTo(0, 150); g.fill();
    // маяк и луч
    const lx = 262;
    g.save(); g.globalCompositeOperation = 'lighter';
    const beam = g.createLinearGradient(lx, 60, 60, 20); beam.addColorStop(0, 'rgba(255,240,190,.45)'); beam.addColorStop(1, 'rgba(255,240,190,0)');
    g.fillStyle = beam; g.beginPath(); g.moveTo(lx, 62); g.lineTo(0, 8); g.lineTo(0, 46); g.fill(); g.restore();
    g.fillStyle = '#d8d2c6'; g.beginPath(); g.moveTo(lx - 11, 140); g.lineTo(lx - 6, 68); g.lineTo(lx + 6, 68); g.lineTo(lx + 11, 140); g.fill();
    g.fillStyle = '#9a3b36'; [80, 100, 120].forEach(y => { const k = (y - 68) / 72; g.fillRect(lx - 6 - 5 * k, y, 12 + 10 * k, 8); });
    g.fillStyle = '#1b1b22'; g.fillRect(lx - 8, 60, 16, 8);
    const lamp = g.createRadialGradient(lx, 62, 0, lx, 62, 22); lamp.addColorStop(0, 'rgba(255,250,215,1)'); lamp.addColorStop(1, 'rgba(255,230,160,0)');
    g.fillStyle = lamp; g.fillRect(lx - 22, 40, 44, 44);
    sea(g, 140, '#0d1428', '#05070e', '#ffd99a', 140);
    // гирлянда
    for (let i = 0; i < 2; i++) {
      const y0 = 8 + i * 22; g.strokeStyle = 'rgba(30,30,30,.9)'; g.beginPath(); g.moveTo(0, y0); g.quadraticCurveTo(110, y0 + 40, 230, y0 - 4); g.stroke();
      for (let t = 0.03; t < 1; t += 0.07) { const x = 230 * t, y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + 40) + t * t * (y0 - 4);
        const c = ['#ffcf6b', '#ff7a6b', '#8fd2ff', '#b7ff9a'][(t * 100 | 0) % 4];
        const gg = g.createRadialGradient(x, y + 3, 0, x, y + 3, 6); gg.addColorStop(0, c); gg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gg; g.fillRect(x - 6, y - 3, 12, 12); }
    }
    // пирс
    g.fillStyle = '#2a1d16'; g.beginPath(); g.moveTo(0, 196); g.lineTo(178, 160); g.lineTo(184, 164); g.lineTo(0, 214); g.fill();
    for (let i = 0; i < 7; i++) { const x = 16 + i * 26, y = 196 - i * 5.3; g.fillStyle = '#1a120e'; g.fillRect(x, y, 4, 22 - i * 2); }
    // катер
    const bx = 150, by = 186;
    g.fillStyle = '#e8e4da'; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + 92, by); g.lineTo(bx + 82, by + 15); g.lineTo(bx + 8, by + 15); g.fill();
    g.fillStyle = '#2f5d8a'; g.fillRect(bx + 4, by + 9, 82, 3);
    g.fillStyle = '#cfc9bd'; g.fillRect(bx + 28, by - 13, 34, 13); g.fillStyle = '#28374a'; g.fillRect(bx + 32, by - 10, 10, 6); g.fillRect(bx + 46, by - 10, 10, 6);
    g.fillStyle = '#1d2a3a'; g.font = 'bold 8px Arial,sans-serif'; g.fillText(L === 'ru' ? 'ЧАЙКА' : 'GULL', bx + 10, by + 8);
    g.fillStyle = 'rgba(232,228,218,.18)'; g.fillRect(bx + 8, by + 17, 76, 6);
    // толпа
    for (let i = 0; i < 9; i++) person(g, 6 + i * 15 + rnd() * 6, 240, 46 + rnd() * 16, '#07070b');
  };
  S.note = (g, L) => {
    for (let x = 0; x < W; x += 54) plank(g, x, 0, 54, H, ['#6b4a30', '#5d4029', '#74513a'][x / 54 % 3 | 0]);
    g.save(); g.translate(160, 120); g.rotate(-0.06);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-92, -64, 190, 136);
    g.fillStyle = '#efe9da'; g.fillRect(-96, -70, 190, 136);
    g.strokeStyle = 'rgba(80,110,160,.35)'; for (let y = -46; y < 60; y += 16) { g.beginPath(); g.moveTo(-90, y); g.lineTo(88, y); g.stroke(); }
    g.fillStyle = '#b8372f'; g.beginPath(); g.arc(-2, -60, 5, 0, 7); g.fill();
    g.restore();
    hand(g, L === 'ru' ? 'Не опаздывай.' : "Don't be late.", 78, 92, 17, '#1f2b52', -0.06);
    hand(g, L === 'ru' ? '2:40 · старый пирс' : '2:40 · the old pier', 76, 124, 17, '#1f2b52', -0.06);
    hand(g, L === 'ru' ? '— М.' : '— M.', 196, 152, 17, '#1f2b52', -0.06);
  };
  S.sunset = (g) => {
    g.fillStyle = lin(g, 0, 140, [[0, '#2b3a66'], [0.45, '#c8607a'], [0.8, '#f1a259'], [1, '#ffd38a']]); g.fillRect(0, 0, W, 140);
    const sun = g.createRadialGradient(200, 138, 0, 200, 138, 60); sun.addColorStop(0, '#fff1c2'); sun.addColorStop(0.25, 'rgba(255,214,140,.8)'); sun.addColorStop(1, 'rgba(255,180,120,0)');
    g.fillStyle = sun; g.fillRect(120, 70, 160, 80);
    sea(g, 138, '#6b4c6a', '#241d33', '#ffd8a0', 160);
    g.fillStyle = '#16121c'; g.beginPath(); g.moveTo(0, 196); g.quadraticCurveTo(90, 176, 170, 200); g.quadraticCurveTo(220, 214, 320, 206); g.lineTo(320, 240); g.lineTo(0, 240); g.fill();
    person(g, 96, 196, 56, '#16121c'); person(g, 124, 198, 40, '#16121c');
  };
  S.notebook = (g, L) => {
    g.fillStyle = '#3a2a20'; g.fillRect(0, 0, W, H);
    g.save(); g.translate(160, 122); g.rotate(0.04);
    g.fillStyle = '#f3f1ea'; g.fillRect(-130, -104, 260, 214);
    g.strokeStyle = 'rgba(90,130,190,.28)';
    for (let x = -130; x <= 130; x += 10) { g.beginPath(); g.moveTo(x, -104); g.lineTo(x, 110); g.stroke(); }
    for (let y = -104; y <= 110; y += 10) { g.beginPath(); g.moveTo(-130, y); g.lineTo(130, y); g.stroke(); }
    const P = i => [-40 + (i % 3) * 40, -60 + (i / 3 | 0) * 40];
    g.strokeStyle = '#22305e'; g.lineWidth = 3; g.lineJoin = 'round'; g.lineCap = 'round';
    g.beginPath(); [0, 1, 2, 4, 6, 7, 8].forEach((i, k) => { const [x, y] = P(i); k ? g.lineTo(x + rnd() * 2, y + rnd() * 2) : g.moveTo(x, y); }); g.stroke();
    g.fillStyle = '#22305e'; for (let i = 0; i < 9; i++) { const [x, y] = P(i); g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
    g.restore();
    hand(g, L === 'ru' ? 'на всякий — А.' : 'just in case — A.', 120, 208, 16, '#22305e', 0.04);
    const v = g.createLinearGradient(0, 0, W, 0); v.addColorStop(0, 'rgba(0,0,0,.35)'); v.addColorStop(0.3, 'rgba(0,0,0,0)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  };
  S.boat = (g, L) => {
    g.fillStyle = lin(g, 0, 110, [[0, '#8fa3b5'], [1, '#c9d2d6']]); g.fillRect(0, 0, W, 110);
    g.fillStyle = '#7c8a8c'; g.beginPath(); g.moveTo(0, 104); g.quadraticCurveTo(160, 90, 320, 108); g.lineTo(320, 112); g.lineTo(0, 112); g.fill();
    sea(g, 110, '#5f7887', '#2e4452', '#e6eef2', 120);
    g.fillStyle = '#5d4a3a'; g.fillRect(0, 190, W, 50); for (let x = 0; x < W; x += 22) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x, 190, 1, 50); }
    const bx = 60, by = 150;
    g.fillStyle = '#f2efe8'; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + 200, by); g.lineTo(bx + 180, by + 34); g.lineTo(bx + 16, by + 34); g.fill();
    g.fillStyle = '#2f5d8a'; g.fillRect(bx + 8, by + 22, 180, 5);
    g.fillStyle = '#e4e0d6'; g.fillRect(bx + 60, by - 30, 74, 30); g.fillStyle = '#3d4f63'; g.fillRect(bx + 68, by - 24, 24, 12); g.fillRect(bx + 100, by - 24, 24, 12);
    g.fillStyle = '#1d2a3a'; g.font = 'bold 16px Arial,sans-serif'; g.fillText(L === 'ru' ? 'ЧАЙКА' : 'GULL', bx + 22, by + 18);
    g.strokeStyle = '#d9d3c4'; g.lineWidth = 2; g.beginPath(); g.moveTo(bx + 20, by + 4); g.quadraticCurveTo(bx - 10, 180, 30, 192); g.stroke();
  };
  S.postcard = (g, L) => {
    g.fillStyle = '#4a3a2e'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(0,0,0,${rnd() * 0.15})`; g.fillRect(rnd() * W, rnd() * H, 30 * rnd(), 1); }
    g.save(); g.translate(160, 120); g.rotate(0.03);
    g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(-136, -86, 276, 180);
    g.fillStyle = '#f0e8d6'; g.fillRect(-140, -92, 276, 180);
    g.strokeStyle = '#a99d86'; g.beginPath(); g.moveTo(6, -76); g.lineTo(6, 76); g.stroke();
    for (let y = 4; y < 80; y += 18) { g.beginPath(); g.moveTo(16, y); g.lineTo(124, y); g.stroke(); }
    g.fillStyle = '#5e88a8'; g.fillRect(86, -82, 40, 48); g.fillStyle = '#f0e8d6'; g.fillRect(90, -78, 32, 40); g.fillStyle = '#7aa6b8'; g.fillRect(92, -76, 28, 20); g.fillStyle = '#d4dccd'; g.fillRect(92, -56, 28, 16);
    g.strokeStyle = 'rgba(60,40,80,.75)'; g.lineWidth = 1.5; g.beginPath(); g.arc(80, -44, 22, 0, 7); g.stroke(); g.beginPath(); g.arc(80, -44, 15, 0, 7); g.stroke();
    g.fillStyle = 'rgba(60,40,80,.85)'; g.font = 'bold 6px Arial'; g.textAlign = 'center';
    g.fillText(L === 'ru' ? 'СЕВЕРНЫЙ' : 'SEVERNY', 80, -46); g.fillText('19.02.2012', 80, -38);
    g.textAlign = 'left';
    g.restore();
    const c = '#2b2a55';
    hand(g, L === 'ru' ? 'Я жива.' : "I'm alive.", 36, 74, 16, c, 0.03);
    hand(g, L === 'ru' ? 'Не ищите.' : "Don't look", 36, 100, 16, c, 0.03);
    hand(g, L === 'ru' ? 'Простите.' : 'for me. Sorry.', 36, 126, 16, c, 0.03);
    hand(g, L === 'ru' ? '— А.' : '— A.', 100, 164, 16, c, 0.03);
  };
  function facade(g, L, closed) {
    g.fillStyle = lin(g, 0, 120, [[0, '#9ab3c6'], [1, '#d7dfe2']]); g.fillRect(0, 0, W, 120);
    g.fillStyle = '#577282'; g.fillRect(0, 100, 90, 70); sea(g, 112, '#5f7f91', '#3e5867', '#eef', 30);
    g.fillStyle = '#d8cbb2'; g.fillRect(90, 20, 230, 170);
    for (let y = 20; y < 190; y += 8) { g.fillStyle = 'rgba(0,0,0,.04)'; g.fillRect(90, y, 230, 1); }
    g.fillStyle = '#26333b'; g.fillRect(104, 34, 202, 26);
    g.fillStyle = '#f2e3c0'; g.font = 'bold 15px Georgia,serif'; g.textAlign = 'center';
    g.fillText(L === 'ru' ? 'КАФЕ «МАЯК»' : 'LIGHTHOUSE CAFÉ', 205, 53); g.textAlign = 'left';
    for (let i = 0; i < 11; i++) { g.fillStyle = i % 2 ? '#f1ece0' : '#2f6a72'; g.beginPath(); g.moveTo(98 + i * 20, 68); g.lineTo(118 + i * 20, 68); g.lineTo(122 + i * 20, 84); g.lineTo(102 + i * 20, 84); g.fill(); }
    if (closed) { g.fillStyle = '#7b7d7a'; g.fillRect(104, 88, 202, 92); for (let y = 88; y < 180; y += 5) { g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(104, y, 202, 1); }
      g.fillStyle = '#efe9dc'; g.fillRect(170, 120, 70, 22); g.fillStyle = '#7a2a26'; g.font = 'bold 11px Arial'; g.textAlign = 'center'; g.fillText(L === 'ru' ? 'ЗАКРЫТО' : 'CLOSED', 205, 135); g.textAlign = 'left'; }
    else { g.fillStyle = '#3a4a52'; g.fillRect(108, 92, 76, 66); g.fillRect(236, 92, 66, 66); g.fillStyle = '#4b3527'; g.fillRect(194, 96, 34, 84);
      g.fillStyle = 'rgba(255,220,150,.35)'; g.fillRect(110, 94, 72, 62); g.fillRect(238, 94, 62, 62); }
    g.fillStyle = '#9d9a92'; g.fillRect(0, 186, W, 54);
    g.strokeStyle = '#3c3f42'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 176); g.lineTo(90, 176); g.stroke();
    for (let x = 6; x < 90; x += 14) { g.beginPath(); g.moveTo(x, 176); g.lineTo(x, 190); g.stroke(); }
  }
  S.cafe = (g, L) => { facade(g, L); person(g, 212, 186, 62, '#2a2326'); g.fillStyle = '#b44f3e'; g.fillRect(205, 148, 15, 3); };
  S.closed = (g, L) => facade(g, L, true);
  S.reunion = (g) => {
    g.fillStyle = '#1b1712'; g.fillRect(0, 0, W, H);
    const lw = g.createRadialGradient(160, 70, 10, 160, 90, 200); lw.addColorStop(0, '#f3c27a'); lw.addColorStop(1, '#3b2414');
    g.fillStyle = lw; g.fillRect(30, 20, 260, 160);
    g.fillStyle = '#1b1712'; g.fillRect(156, 20, 8, 160); g.fillRect(30, 96, 260, 6);
    g.fillStyle = '#2a1b12'; g.fillRect(70, 150, 180, 10);
    person(g, 110, 170, 74, '#21140d'); person(g, 210, 170, 70, '#21140d');
    g.fillStyle = '#f7ead2'; g.fillRect(146, 140, 8, 10); g.fillRect(168, 140, 8, 10);
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(180,200,230,${rnd() * 0.25})`; g.fillRect(rnd() * W, rnd() * H, 1, 6); }
  };
  S.kids = (g, L) => {
    g.fillStyle = '#efe7d4'; g.fillRect(0, 0, W, H);
    g.save(); g.beginPath(); g.rect(14, 12, 292, 180); g.clip();
    g.fillStyle = lin(g, 12, 90, [[0, '#a9c3cf'], [1, '#dfe4da']]); g.fillRect(0, 0, W, 90);
    sea(g, 88, '#7ea0aa', '#9db5b2', '#fff', 50);
    g.fillStyle = '#e2cf9e'; g.beginPath(); g.moveTo(0, 130); g.quadraticCurveTo(160, 116, 320, 134); g.lineTo(320, 200); g.lineTo(0, 200); g.fill();
    g.fillStyle = '#c9ae78'; g.fillRect(150, 150, 34, 22); g.fillRect(156, 138, 8, 12); g.fillRect(170, 138, 8, 12); g.fillRect(162, 130, 9, 20);
    person(g, 112, 178, 64, '#5b4636'); person(g, 214, 180, 44, '#6a4a36');
    g.fillStyle = '#c24a3c'; g.fillRect(101, 140, 22, 18); g.fillStyle = '#3b6fa0'; g.fillRect(206, 154, 16, 14);
    g.restore();
    hand(g, L === 'ru' ? 'Лиза и Тёма, 2001' : 'Lisa & Tyoma, 2001', 70, 222, 17, '#3c3a5a', 0);
  };
  S.sea = (g) => {
    g.fillStyle = lin(g, 0, 140, [[0, '#0c1a2c'], [1, '#3b5a7a']]); g.fillRect(0, 0, W, 140);
    sea(g, 138, '#24405a', '#08121e', '#a8c8e8', 120);
  };
  function degrade(g, cam) {
    const id = g.getImageData(0, 0, W, H), d = id.data;
    const [nz, warm, sat] = cam === 'old' ? [22, 10, 0.82] : cam === 'scan' ? [10, 18, 0.55] : [7, 2, 1];
    for (let i = 0; i < d.length; i += 4) {
      const p = i / 4, x = p % W, y = p / W | 0;
      let r = d[i], gg = d[i + 1], b = d[i + 2];
      const l = 0.3 * r + 0.59 * gg + 0.11 * b;
      r = l + (r - l) * sat + warm; gg = l + (gg - l) * sat + warm * 0.4; b = l + (b - l) * sat - warm * 0.3;
      const n = (rnd() - 0.5) * nz; const dx = (x - W / 2) / W, dy = (y - H / 2) / H; const v = 1 - (dx * dx + dy * dy) * (cam === 'new' ? 0.5 : 1.3);
      d[i] = (r + n) * v; d[i + 1] = (gg + n) * v; d[i + 2] = (b + n * 1.3) * v;
    }
    g.putImageData(id, 0, 0);
    if (cam === 'old') { // блоки JPEG
      const c2 = document.createElement('canvas'); c2.width = W / 2; c2.height = H / 2; const g2 = c2.getContext('2d');
      g2.drawImage(g.canvas, 0, 0, W / 2, H / 2); g.globalAlpha = 0.35; g.imageSmoothingEnabled = false; g.drawImage(c2, 0, 0, W, H); g.globalAlpha = 1; g.imageSmoothingEnabled = true;
    }
  }
  function render(scene, lang, stamp, cam) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'); seed = 7 + scene.length * 131 + (scene.charCodeAt(0) * 7);
    (S[scene] || S.sea)(g, lang);
    degrade(g, cam || 'old');
    if (stamp) { g.font = 'bold 11px Consolas,"Courier New",monospace'; g.fillStyle = 'rgba(0,0,0,.5)'; g.fillText(stamp, W - 118, H - 9); g.fillStyle = '#ff9a3c'; g.fillText(stamp, W - 119, H - 10); }
    return c;
  }
  return { render, W, H };
})();
