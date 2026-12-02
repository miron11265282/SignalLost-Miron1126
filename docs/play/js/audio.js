// Звук без файлов: дождь за окном, гул лампы, щелчки, «голос» в шуме для диктофона.
'use strict';
const SND = (() => {
  let ac = null, master, amb, vol = 0.7, ambOn = true;
  function init() {
    if (ac) return;
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.gain.value = vol; master.connect(ac.destination);
    amb = ac.createGain(); amb.gain.value = ambOn ? 0.5 : 0; amb.connect(master);
    const nb = noiseBuf(4, 'pink');
    const rain = ac.createBufferSource(); rain.buffer = nb; rain.loop = true;
    const hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 900;
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5200;
    const rg = ac.createGain(); rg.gain.value = 0.16; rain.connect(hp).connect(lp).connect(rg).connect(amb); rain.start();
    const hum = ac.createOscillator(); hum.frequency.value = 50; const hg = ac.createGain(); hg.gain.value = 0.012; hum.connect(hg).connect(amb); hum.start();
    // редкие капли по подоконнику
    setInterval(() => { if (!ambOn || Math.random() < 0.5) return; drip(); }, 900);
  }
  function noiseBuf(sec, kind) {
    const n = ac.sampleRate * sec, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1;
      if (kind === 'pink') { b0 = 0.99765 * b0 + w * 0.099; b1 = 0.963 * b1 + w * 0.2965; b2 = 0.57 * b2 + w * 1.0527; d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.2; } else d[i] = w; }
    return b;
  }
  function drip() {
    const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
    o.frequency.setValueAtTime(1800 + Math.random() * 1600, t); o.frequency.exponentialRampToValueAtTime(400, t + 0.06);
    g.gain.setValueAtTime(0.02, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08); o.connect(g).connect(amb); o.start(t); o.stop(t + 0.1);
  }
  function tone(f, d, type, v, when) {
    if (!ac) return; const t = ac.currentTime + (when || 0), o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v || 0.12, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(master); o.start(t); o.stop(t + d + 0.05);
  }
  const fx = {
    click() { tone(1400, 0.04, 'square', 0.03); },
    key() { tone(900 + Math.random() * 200, 0.05, 'triangle', 0.05); },
    bad() { tone(180, 0.18, 'sawtooth', 0.05); tone(140, 0.25, 'sawtooth', 0.04, 0.08); },
    ok() { [523, 659, 784].forEach((f, i) => tone(f, 0.5, 'sine', 0.08, i * 0.09)); },
    big() { [392, 523, 659, 784, 1046].forEach((f, i) => tone(f, 0.9, 'sine', 0.07, i * 0.12)); },
    snap() { tone(2200, 0.03, 'square', 0.025); tone(700, 0.05, 'triangle', 0.04, 0.02); },
    paper() { if (!ac) return; const s = ac.createBufferSource(); s.buffer = noiseBuf(0.25); const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 3000; const g = ac.createGain(); g.gain.value = 0.08; s.connect(f).connect(g).connect(master); s.start(); },
  };
  // Диктофон: «голос» (пила с формантами и слоговой огибающей) + шум. Игрок ставит полосовой фильтр.
  let rec = null;
  function voiceStart(band) {
    init(); voiceStop();
    const t = ac.currentTime, out = ac.createGain(); out.gain.value = 0.9;
    const hp = ac.createBiquadFilter(); hp.type = 'highpass'; const lp = ac.createBiquadFilter(); lp.type = 'lowpass';
    hp.frequency.value = 40; lp.frequency.value = 8000;
    const v = ac.createOscillator(); v.type = 'sawtooth'; v.frequency.value = 150;
    const f1 = ac.createBiquadFilter(); f1.type = 'bandpass'; f1.Q.value = 6; f1.frequency.value = 700;
    const f2 = ac.createBiquadFilter(); f2.type = 'bandpass'; f2.Q.value = 8; f2.frequency.value = 1200;
    const env = ac.createGain(); env.gain.value = 0;
    v.connect(f1).connect(env); v.connect(f2).connect(env);
    const vg = ac.createGain(); vg.gain.value = 0.9; env.connect(vg).connect(hp);
    const n = ac.createBufferSource(); n.buffer = noiseBuf(3); n.loop = true; const ng = ac.createGain(); ng.gain.value = 0.18; n.connect(ng).connect(hp);
    const hum = ac.createOscillator(); hum.frequency.value = 60; hum.type = 'square'; const hug = ac.createGain(); hug.gain.value = 0.06; hum.connect(hug).connect(hp);
    hp.connect(lp).connect(out).connect(master);
    v.start(); n.start(); hum.start();
    let k = 0;
    const iv = setInterval(() => { // слоги
      const t2 = ac.currentTime; const on = Math.random() > 0.18;
      env.gain.cancelScheduledValues(t2); env.gain.setTargetAtTime(on ? 0.35 : 0, t2, 0.03);
      v.frequency.setTargetAtTime(120 + Math.sin(k++ * 0.7) * 25 + Math.random() * 30, t2, 0.05);
      f1.frequency.setTargetAtTime(band[0] + 150 + Math.random() * 400, t2, 0.04);
      f2.frequency.setTargetAtTime(band[1] - 400 + Math.random() * 300, t2, 0.04);
    }, 140);
    rec = { hp, lp, nodes: [v, n, hum], iv, out };
  }
  function voiceSet(lo, hi) { if (rec) { rec.hp.frequency.setTargetAtTime(lo, ac.currentTime, 0.05); rec.lp.frequency.setTargetAtTime(hi, ac.currentTime, 0.05); } }
  function voiceStop() { if (!rec) return; clearInterval(rec.iv); rec.nodes.forEach(n => { try { n.stop(); } catch (e) {} }); rec.out.disconnect(); rec = null; }
  return {
    init, fx: new Proxy(fx, { get: (o, k) => () => { try { init(); o[k](); } catch (e) {} } }),
    setVol(v) { vol = v; if (master) master.gain.value = v; },
    setAmb(on) { ambOn = on; if (amb) amb.gain.value = on ? 0.5 : 0; },
    voiceStart, voiceSet, voiceStop,
    get ac() { init(); return ac; }, get out() { return master; },
  };
})();
