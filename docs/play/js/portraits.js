// Рисованные портреты владельцев: тёмный студийный свет, лёгкое зерно. Все персонажи вымышлены.
'use strict';
const PORTRAIT = (() => {
  const W = 240, H = 300;
  const SPEC = {
    lisa:   { skin: '#d9b59b', hair: '#3a2a22', style: 'long', top: '#6b3b3b', bg: '#2d3a48' },
    mark:   { skin: '#cfa68a', hair: '#1c1612', style: 'short', top: '#2f3f52', bg: '#3c3328' },
    viktor: { skin: '#c99d82', hair: '#6d6a66', style: 'bald', top: '#4a4a40', bg: '#2a2e2a', beard: true },
    anna:   { skin: '#e0bfa6', hair: '#8a5a38', style: 'bob', top: '#3f5a52', bg: '#33303f' },
    r_usb:  { skin: '#d2ad92', hair: '#2a211b', style: 'short', top: '#3a3a42', bg: '#2a2f38', glasses: true },
    r_laptop: { skin: '#d2ad92', hair: '#2a211b', style: 'short', top: '#3a3a42', bg: '#3b2f2a', glasses: true },
    r_vera: { skin: '#e2c2aa', hair: '#a8452f', style: 'long', top: '#2e2e36', bg: '#3a2a2e' },
    r_gleb: { skin: '#c79b80', hair: '#1a1a1a', style: 'short', top: '#5a4a3a', bg: '#26332f', beard: true },
    r_sd:   { skin: '#c79b80', hair: '#1a1a1a', style: 'short', top: '#5a4a3a', bg: '#2b2f3c', beard: true },
    sus_rustam: { skin: '#c9a283', hair: '#1c1814', style: 'short', top: '#4a4638', bg: '#2e3430', beard: true },
    sus_dmitry: { skin: '#e0bfa6', hair: '#6a4a2a', style: 'side', top: '#22262e', bg: '#33303a' },
    sus_egor: { skin: '#d9b59b', hair: '#2a211b', style: 'short', top: '#3b4a5a', bg: '#2a2f38', glasses: true },
    sus_valery: { skin: '#d2ad92', hair: '#8c8a86', style: 'side', top: '#1e2128', bg: '#322b26', scarf: false },
    sus_anton: { skin: '#d4b098', hair: '#4a3a2c', style: 'short', top: '#4a525a', bg: '#2a3036', glasses: true },
    sus_alex: { skin: '#c79b80', hair: '#1a1a1a', style: 'short', top: '#3a4638', bg: '#26332f' },
    r_kalinin: { skin: '#d4ae94', hair: '#9a9a96', style: 'side', top: '#22262e', bg: '#2e2a26', scarf: true }
  };
  let seed = 5; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  function render(id) {
    const s = SPEC[id]; if (!s) return null;
    seed = 11 + id.length * 37; const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    let gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, s.bg); gr.addColorStop(1, '#0a0a0c'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // плечи
    g.fillStyle = s.top; g.beginPath(); g.moveTo(10, H); g.quadraticCurveTo(20, 215, 85, 205); g.lineTo(155, 205); g.quadraticCurveTo(220, 215, 230, H); g.fill();
    if (s.scarf) { g.fillStyle = '#8f3a30'; g.beginPath(); g.moveTo(88, 200); g.quadraticCurveTo(120, 232, 152, 200); g.lineTo(158, 222); g.quadraticCurveTo(120, 252, 82, 222); g.fill(); g.fillRect(138, 214, 14, 60); }
    // шея
    g.fillStyle = s.skin; g.fillRect(104, 168, 32, 44);
    g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(104, 190, 32, 22);
    // волосы сзади
    g.fillStyle = s.hair;
    if (s.style === 'long') { g.beginPath(); g.ellipse(120, 120, 62, 78, 0, 0, 7); g.fill(); g.fillRect(58, 120, 124, 100); }
    if (s.style === 'bob') { g.beginPath(); g.ellipse(120, 118, 60, 70, 0, 0, 7); g.fill(); g.fillRect(60, 118, 120, 52); }
    // лицо
    g.fillStyle = s.skin; g.beginPath(); g.ellipse(120, 118, 46, 58, 0, 0, 7); g.fill();
    g.fillStyle = s.skin; [74, 166].forEach(x => { g.beginPath(); g.ellipse(x, 122, 7, 12, 0, 0, 7); g.fill(); });
    // волосы спереди
    g.fillStyle = s.hair;
    if (s.style === 'short') { g.beginPath(); g.ellipse(120, 84, 50, 34, 0, Math.PI, 0); g.fill(); g.fillRect(70, 76, 100, 14); }
    if (s.style === 'side') { g.beginPath(); g.ellipse(120, 82, 50, 32, 0, Math.PI, 0); g.fill(); g.beginPath(); g.moveTo(70, 84); g.quadraticCurveTo(110, 66, 170, 92); g.lineTo(170, 80); g.lineTo(70, 70); g.fill(); }
    if (s.style === 'long' || s.style === 'bob') { g.beginPath(); g.ellipse(120, 82, 52, 34, 0, Math.PI, 0); g.fill(); g.beginPath(); g.moveTo(70, 90); g.quadraticCurveTo(110, 66, 172, 100); g.lineTo(172, 80); g.lineTo(70, 76); g.fill(); }
    if (s.style === 'bald') { g.fillStyle = s.hair; g.globalAlpha = .6; [76, 164].forEach(x => { g.beginPath(); g.ellipse(x, 110, 6, 16, 0, 0, 7); g.fill(); }); g.globalAlpha = 1; }
    // лицо: брови, глаза, нос, рот
    g.fillStyle = s.hair === '#9a9a96' || s.hair === '#6d6a66' ? '#5a5650' : s.hair; g.fillRect(94, 100, 18, 3); g.fillRect(130, 100, 18, 3);
    [103, 139].forEach(x => { g.fillStyle = '#efe6dc'; g.beginPath(); g.ellipse(x, 112, 8, 4.5, 0, 0, 7); g.fill(); g.fillStyle = '#2a2018'; g.beginPath(); g.arc(x, 112, 3.2, 0, 7); g.fill(); });
    g.strokeStyle = 'rgba(70,40,30,.55)'; g.lineWidth = 2; g.beginPath(); g.moveTo(121, 114); g.quadraticCurveTo(114, 136, 123, 140); g.stroke();
    g.strokeStyle = 'rgba(110,50,45,.8)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(108, 154); g.quadraticCurveTo(121, 158, 134, 153); g.stroke();
    if (s.beard) { g.fillStyle = s.hair; g.globalAlpha = .55; g.beginPath(); g.ellipse(120, 150, 36, 26, 0, 0.1, Math.PI - 0.1); g.fill(); g.globalAlpha = 1; g.strokeStyle = 'rgba(110,50,45,.8)'; g.lineWidth = 2; g.beginPath(); g.moveTo(110, 154); g.quadraticCurveTo(121, 157, 132, 154); g.stroke(); }
    if (s.glasses) { g.strokeStyle = '#1a1a1a'; g.lineWidth = 2; [103, 139].forEach(x => g.strokeRect(x - 12, 102, 24, 18)); g.beginPath(); g.moveTo(115, 108); g.lineTo(127, 108); g.stroke(); }
    // свет сбоку и тень
    const l = g.createLinearGradient(0, 0, W, 0); l.addColorStop(0, 'rgba(255,220,170,.22)'); l.addColorStop(0.55, 'rgba(0,0,0,0)'); l.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = l; g.fillRect(0, 0, W, H);
    const v = g.createRadialGradient(120, 130, 60, 120, 150, 190); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.65)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
    // зерно
    for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(255,255,255,${rnd() * 0.07})`; g.fillRect(rnd() * W, rnd() * H, 1, 1); g.fillStyle = `rgba(0,0,0,${rnd() * 0.12})`; g.fillRect(rnd() * W, rnd() * H, 1, 1); }
    g.strokeStyle = 'rgba(233,231,226,.25)'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, W - 3, H - 3);
    return c;
  }
  return { render, has: id => !!SPEC[id] };
})();
