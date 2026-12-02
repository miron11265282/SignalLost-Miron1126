// Собственные песни Signal Lost: пять генеративных нуар-композиций (джазовый пад, контрабас, щётки, тема на celesta-подобном тоне).
// Всё синтезируется на лету, ничего не взято у других авторов.
'use strict';
const MUSIC = (() => {
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  const TRACKS = [
    { id: 'rain', t: T('Дождь на Мостовой', 'Rain on Mostovaya'), bpm: 62, swing: 0.16, chords: [[50, 53, 57, 60], [46, 50, 53, 57], [43, 46, 50, 53], [45, 49, 52, 55]], bass: [38, 34, 31, 33], theme: [74, 0, 72, 69, 0, 70, 69, 65, 0, 67, 0, 69, 72, 0, 69, 0], brush: 1 },
    { id: 'air', t: T('Полуночный эфир', 'Midnight Broadcast'), bpm: 72, swing: 0.2, chords: [[57, 60, 64, 67], [53, 57, 60, 64], [50, 53, 57, 60], [52, 56, 59, 62]], bass: [45, 41, 38, 40], theme: [76, 0, 74, 72, 0, 71, 0, 69, 72, 0, 71, 0, 69, 0, 67, 0], brush: 1 },
    { id: 'lamp', t: T('Холодная лампа', 'Cold Lamp'), bpm: 56, swing: 0, chords: [[52, 55, 59, 62], [48, 52, 55, 59], [45, 48, 52, 55], [47, 51, 54, 57]], bass: [40, 36, 33, 35], theme: [71, 0, 0, 0, 67, 0, 0, 0, 69, 0, 0, 71, 0, 0, 67, 0], brush: 0 },
    { id: 'train', t: T('Ночной поезд', 'Night Train'), bpm: 80, swing: 0.1, chords: [[55, 58, 62, 65], [51, 55, 58, 62], [48, 51, 55, 58], [50, 54, 57, 60]], bass: [43, 39, 36, 38], theme: [79, 77, 0, 74, 0, 77, 74, 72, 0, 74, 0, 70, 72, 0, 70, 0], brush: 1, walk: 1 },
    { id: 'beacon', t: T('Маяк', 'The Beacon'), bpm: 50, swing: 0, chords: [[48, 55, 59, 64], [50, 57, 61, 66], [45, 52, 57, 60], [47, 54, 59, 62]], bass: [36, 38, 33, 35], theme: [83, 0, 0, 79, 0, 0, 81, 0, 0, 76, 0, 0, 79, 0, 0, 0], brush: 0 },
  ];
  let on = false, cur = 0, timer = null, nextT = 0, step = 0, out = null, ac = null, noise = null;
  function nbuf() { const n = ac.sampleRate * 2, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return b; }
  function note(f, t, d, type, v, att, lp) {
    const o = ac.createOscillator(), g = ac.createGain(), fl = ac.createBiquadFilter();
    o.type = type; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.value = lp || 2400;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + (att || 0.02)); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(fl).connect(g).connect(out); o.start(t); o.stop(t + d + 0.1);
  }
  function brush(t, v) {
    const s = ac.createBufferSource(); s.buffer = noise; const f = ac.createBiquadFilter(), g = ac.createGain();
    f.type = 'bandpass'; f.frequency.value = 5200; f.Q.value = 0.7; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    s.connect(f).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + 0.2);
  }
  function bar(tr, b, t0) {
    const q = 60 / tr.bpm, ch = tr.chords[b % 4];
    ch.forEach((m, i) => note(mtof(m), t0 + i * 0.03, q * 3.9, 'triangle', 0.028, 0.5, 1300)); // пад
    for (let k = 0; k < 4; k++) {
      const t = t0 + k * q + (k % 2 ? tr.swing * q : 0);
      const bm = tr.walk ? tr.bass[b % 4] + [0, 7, 12, 7][k] : (k % 2 ? 0 : tr.bass[b % 4]);
      if (bm) note(mtof(bm), t, q * 0.9, 'sine', 0.12, 0.012, 600);
      if (tr.brush && (k % 2)) brush(t, 0.05);
    }
    for (let k = 0; k < 4; k++) { // тема: 16 нот на четыре такта
      const m = tr.theme[(b % 4) * 4 + k]; if (m) note(mtof(m), t0 + k * q + 0.02, q * 1.6, 'sine', 0.05, 0.015, 3600);
    }
  }
  function tick() {
    if (!on || !ac) return; const tr = TRACKS[cur], q = 60 / tr.bpm;
    while (nextT < ac.currentTime + 1.2) { bar(tr, step, nextT); nextT += q * 4; step++; if (step >= 32) { next(); return; } }
  }
  function start(i) {
    ac = SND.ac; out = SND.out; if (!ac) return; noise = noise || nbuf();
    stop(); cur = (i == null ? cur : i) % TRACKS.length; on = true; step = 0; nextT = ac.currentTime + 0.2; timer = setInterval(tick, 300); tick(); save();
  }
  function stop() { on = false; clearInterval(timer); timer = null; }
  function next() { start((cur + 1) % TRACKS.length); }
  function save() { try { S.set = S.set || {}; S.set.music = { on, cur }; } catch (e) {} }
  return { TRACKS, start, stop, next, get on() { return on; }, get cur() { return cur; }, restore() { const m = S.set && S.set.music; if (m && m.cur != null) cur = m.cur; } };
})();
