/* ============================================================
   audio.js  ─ WebAudioによる合成BGM / SE（音源ファイル不要）
   ============================================================ */
var Audio7 = (function () {
  'use strict';

  var ctx = null, master = null, bgmGain = null, seGain = null;
  var current = null;      // 現在のBGM ID
  var nodes = [];          // 現在鳴っているBGMノード
  var timer = null;
  var enabled = true;

  var VOL = { bgm: 0.5, se: 0.6 };

  /* --- 音階（周波数） --- */
  function nt(name) {
    var base = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
    var m = /^([A-G])(b|#)?(-?\d)$/.exec(name);
    if (!m) return 440;
    var semi = base[m[1]] + (m[2] === '#' ? 1 : (m[2] === 'b' ? -1 : 0));
    var oct = parseInt(m[3], 10);
    return 440 * Math.pow(2, (semi - 9) / 12 + (oct - 4));
  }

  function init() {
    if (ctx) return true;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { enabled = false; return false; }
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 1; master.connect(ctx.destination);
      bgmGain = ctx.createGain(); bgmGain.gain.value = VOL.bgm; bgmGain.connect(master);
      seGain = ctx.createGain(); seGain.gain.value = VOL.se; seGain.connect(master);
      return true;
    } catch (e) { enabled = false; return false; }
  }

  function resume() { if (ctx && ctx.state === 'suspended') ctx.resume(); }

  function setVol(which, v) {
    VOL[which] = v;
    if (which === 'bgm' && extBgmEl) extBgmEl.volume = v;
    if (!ctx) return;
    if (which === 'bgm' && bgmGain) bgmGain.gain.value = v;
    if (which === 'se' && seGain) seGain.gain.value = v;
  }

  /* ============================================================
     音源ファイルへの差し替えフック
     provider(id) が URL を返せばその音源を再生し、
     空/未定義を返した ID だけ合成音にフォールバックする。
     ============================================================ */
  var bgmProvider = null, seProvider = null;
  var extBgmEl = null;          // 外部BGM（ループ再生中の <audio>）
  var seCache = {};

  function setBgmProvider(fn) { bgmProvider = fn; }
  function setSeProvider(fn) { seProvider = fn; seCache = {}; }

  function stopExtBgm() {
    if (!extBgmEl) return;
    try { extBgmEl.pause(); } catch (e) {}
    extBgmEl = null;
  }

  function playExtBgm(url) {
    stopExtBgm();
    var a = new Audio(url);
    a.loop = true;
    a.volume = VOL.bgm;
    extBgmEl = a;
    /* 自動再生がブロックされた場合は次のユーザー操作で resume() から再試行する */
    var p = a.play();
    if (p && p.catch) p.catch(function () {});
    return true;
  }

  function playExtSe(url) {
    var a = seCache[url];
    if (!a) { a = seCache[url] = new Audio(url); }
    try { a.currentTime = 0; } catch (e) {}
    a.volume = VOL.se;
    var p = a.play();
    if (p && p.catch) p.catch(function () {});
  }

  /* --- 単音を鳴らす --- */
  function tone(freq, t0, dur, type, peak, dest) {
    if (!ctx) return null;
    var o = ctx.createOscillator();
    var g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t0 + Math.min(0.06, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(dest || bgmGain);
    o.start(t0); o.stop(t0 + dur + 0.05);
    nodes.push(o);
    return o;
  }

  function noise(t0, dur, peak, filterFreq, dest) {
    if (!ctx) return;
    var len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var s = ctx.createBufferSource(); s.buffer = buf;
    var f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = filterFreq || 900;
    var g = ctx.createGain(); g.gain.value = peak;
    s.connect(f); f.connect(g); g.connect(dest || seGain);
    s.start(t0);
  }

  /* ============ BGM 定義 ============
     各BGMは「1小節ぶんを生成する関数」と小節長を持つ。 */
  var BGM = {
    daily: {
      bar: 3.2,
      make: function (t) {
        var ch = [['C4', 'E4', 'G4', 'B4'], ['A3', 'C4', 'E4', 'G4'],
                  ['F3', 'A3', 'C4', 'E4'], ['G3', 'B3', 'D4', 'F4']];
        var c = ch[Math.floor(Math.random() * 4)];
        for (var i = 0; i < 8; i++) {
          var n = c[i % 4];
          if (i >= 4) n = n.replace(/(\d)$/, function (_, d) { return (+d + 1); });
          tone(nt(n), t + i * 0.4, 0.85, 'triangle', 0.055);
        }
        tone(nt(c[0].replace(/(\d)$/, function (_, d) { return (+d - 1); })), t, 3.0, 'sine', 0.05);
      }
    },
    sea: {
      bar: 5.0,
      make: function (t) {
        tone(nt('D2'), t, 5.2, 'sine', 0.07);
        tone(nt('A2'), t, 5.2, 'sine', 0.045);
        var bells = ['D5', 'F5', 'A5', 'C6'];
        for (var i = 0; i < 3; i++) {
          tone(nt(bells[Math.floor(Math.random() * 4)]),
               t + Math.random() * 4.4, 1.6, 'sine', 0.035);
        }
      }
    },
    tension: {
      bar: 3.6,
      make: function (t) {
        tone(nt('C2'), t, 3.8, 'sawtooth', 0.028);
        tone(nt('C#2'), t, 3.8, 'sawtooth', 0.024);
        tone(nt('G3'), t + 1.8, 1.4, 'sine', 0.03);
      }
    },
    sad: {
      bar: 4.4,
      make: function (t) {
        var mel = ['A4', 'C5', 'B4', 'E4', 'G4', 'F4'];
        for (var i = 0; i < 4; i++) {
          tone(nt(mel[Math.floor(Math.random() * mel.length)]), t + i * 1.05, 1.5, 'sine', 0.055);
        }
        tone(nt('A2'), t, 4.4, 'sine', 0.05);
        tone(nt('E3'), t, 4.4, 'sine', 0.035);
      }
    },
    festival: {
      bar: 2.4,
      make: function (t) {
        for (var i = 0; i < 4; i++) noise(t + i * 0.6, 0.22, 0.11, 240, bgmGain);
        var mel = ['D4', 'E4', 'G4', 'A4', 'B4', 'D5'];
        for (var j = 0; j < 6; j++) {
          tone(nt(mel[Math.floor(Math.random() * 6)]), t + j * 0.4, 0.3, 'square', 0.028);
        }
      }
    },
    hope: {
      bar: 4.0,
      make: function (t) {
        var ch = [['F3', 'A3', 'C4'], ['C3', 'E3', 'G3'], ['G3', 'B3', 'D4'], ['A3', 'C4', 'E4']];
        var c = ch[Math.floor(Math.random() * 4)];
        c.forEach(function (n) { tone(nt(n), t, 4.2, 'triangle', 0.05); });
        tone(nt(c[0].replace(/(\d)$/, function (_, d) { return (+d + 2); })), t + 0.4, 2.4, 'sine', 0.045);
      }
    },
    truebgm: {
      bar: 4.8,
      make: function (t) {
        var ch = [['C3', 'G3', 'C4', 'E4'], ['A2', 'E3', 'A3', 'C4'],
                  ['F2', 'C3', 'F3', 'A3'], ['G2', 'D3', 'G3', 'B3']];
        var c = ch[Math.floor(Math.random() * 4)];
        c.forEach(function (n, i) { tone(nt(n), t + i * 0.1, 5.0, 'triangle', 0.05); });
        var top = ['E5', 'G5', 'C6', 'A5'];
        for (var i = 0; i < 4; i++) tone(nt(top[i]), t + 0.6 + i * 1.0, 1.4, 'sine', 0.04);
      }
    },
    badbgm: {
      bar: 6.0,
      make: function (t) {
        tone(nt('A1'), t, 6.2, 'sine', 0.075);
        tone(nt('Bb1'), t + 2.0, 4.2, 'sine', 0.04);
        tone(nt('D3'), t + 3.4, 2.2, 'sine', 0.028);
      }
    }
  };

  function stopNodes() {
    nodes.forEach(function (n) { try { n.stop(); } catch (e) {} });
    nodes = [];
  }

  function playBgm(id) {
    if (!enabled) return;
    if (current === id) return;

    /* 外部音源が用意されていればそちらを優先する */
    var url = (id && bgmProvider) ? bgmProvider(id) : '';
    if (url) { stopBgm(); current = id; playExtBgm(url); return; }

    if (!init()) return;
    resume();
    stopBgm();
    current = id;
    if (!id || !BGM[id]) return;
    var def = BGM[id];
    var t = ctx.currentTime + 0.05;
    def.make(t);
    var next = t + def.bar;
    timer = setInterval(function () {
      if (!ctx) return;
      while (next < ctx.currentTime + def.bar) {
        def.make(next);
        next += def.bar;
      }
      if (nodes.length > 220) nodes = nodes.slice(-80);
    }, Math.max(400, def.bar * 400));
  }

  function stopBgm() {
    if (timer) { clearInterval(timer); timer = null; }
    stopExtBgm();
    stopNodes();
    current = null;
  }

  /* ============ SE ============ */
  var SE = {
    click: function (t) { tone(nt('C6'), t, 0.07, 'sine', 0.13, seGain); },
    wave: function (t) { noise(t, 1.5, 0.14, 620); },
    splash: function (t) { noise(t, 0.5, 0.24, 2200); },
    bell: function (t) {
      tone(nt('E6'), t, 1.3, 'sine', 0.14, seGain);
      tone(nt('B6'), t, 0.9, 'sine', 0.07, seGain);
    },
    glass: function (t) {
      noise(t, 0.16, 0.2, 6000);
      tone(nt('B6'), t, 0.4, 'square', 0.06, seGain);
      tone(nt('F6'), t + 0.04, 0.35, 'square', 0.05, seGain);
    },
    heartbeat: function (t) {
      tone(60, t, 0.16, 'sine', 0.3, seGain);
      tone(56, t + 0.28, 0.19, 'sine', 0.24, seGain);
    },
    door: function (t) { noise(t, 0.4, 0.18, 320); },
    thunder: function (t) { noise(t, 1.9, 0.3, 200); },
    resonance: function (t) {
      tone(nt('D5'), t, 1.8, 'sine', 0.09, seGain);
      tone(nt('A5'), t + 0.12, 1.6, 'sine', 0.06, seGain);
      tone(nt('D6'), t + 0.24, 1.4, 'sine', 0.04, seGain);
    },
    tick: function (t) { tone(nt('A5'), t, 0.04, 'square', 0.06, seGain); }
  };

  function se(id) {
    if (!enabled) return;
    var url = (id && seProvider) ? seProvider(id) : '';
    if (url) { playExtSe(url); return; }
    if (!SE[id]) return;
    if (!init()) return;
    resume();
    SE[id](ctx.currentTime + 0.01);
  }

  function setEnabled(v) { enabled = v; if (!v) stopBgm(); }

  return {
    playBgm: playBgm, stopBgm: stopBgm, se: se,
    setVol: setVol, setEnabled: setEnabled,
    resume: function () {
      init(); resume();
      /* 自動再生がブロックされていた外部BGMをここで拾い直す */
      if (extBgmEl && extBgmEl.paused) { var p = extBgmEl.play(); if (p && p.catch) p.catch(function () {}); }
    },
    setBgmProvider: setBgmProvider, setSeProvider: setSeProvider,
    bgmIds: function () { return Object.keys(BGM); },
    seIds: function () { return Object.keys(SE); },
    currentBgm: function () { return current; }
  };
})();
