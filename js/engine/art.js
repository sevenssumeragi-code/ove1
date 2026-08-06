/* ============================================================
   art.js  ─ 背景・立ち絵・CG の手続き的生成（外部画像ファイル不要）
   ============================================================ */
var Art = (function () {
  'use strict';

  var W = 1600, H = 900;

  function svg(inner, w, h) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (w || W) + ' ' + (h || H) +
           '" preserveAspectRatio="xMidYMid slice">' + inner + '</svg>';
  }
  function dataUri(s) {
    return 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s) + '")';
  }
  function grad(id, stops, x1, y1, x2, y2) {
    var s = '<linearGradient id="' + id + '" x1="' + (x1 || 0) + '" y1="' + (y1 || 0) +
            '" x2="' + (x2 || 0) + '" y2="' + (y2 === undefined ? 1 : y2) + '">';
    stops.forEach(function (st) {
      s += '<stop offset="' + st[0] + '" stop-color="' + st[1] + '"' +
           (st[2] !== undefined ? ' stop-opacity="' + st[2] + '"' : '') + '/>';
    });
    return s + '</linearGradient>';
  }
  function rnd(seed) {
    var x = Math.sin(seed) * 43758.5453;
    return x - Math.floor(x);
  }

  /* ---- 部品 ---- */
  function seaBand(y, cols, rough) {
    var s = '';
    for (var i = 0; i < cols.length; i++) {
      s += '<rect x="0" y="' + (y + i * rough) + '" width="' + W + '" height="' +
           (H - y - i * rough) + '" fill="' + cols[i] + '"/>';
    }
    return s;
  }
  function waves(y, n, col, op, seed) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var yy = y + i * ((H - y) / n) + rnd(seed + i) * 8;
      var w = 60 + rnd(seed + i * 3) * 180;
      var x = rnd(seed + i * 7) * W;
      s += '<rect x="' + x + '" y="' + yy + '" width="' + w + '" height="2" rx="1" fill="' + col +
           '" opacity="' + (op * (0.3 + rnd(seed + i * 11) * 0.7)).toFixed(2) + '"/>';
      s += '<rect x="' + ((x + w * 1.6) % W) + '" y="' + (yy + 5) + '" width="' + (w * 0.5) +
           '" height="2" rx="1" fill="' + col + '" opacity="' + (op * 0.5).toFixed(2) + '"/>';
    }
    return s;
  }
  function stars(n, seed) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var x = rnd(seed + i) * W, y = rnd(seed + i * 5) * H * 0.55;
      var r = 0.6 + rnd(seed + i * 9) * 1.5;
      s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) +
           '" fill="#fff" opacity="' + (0.25 + rnd(seed + i * 13) * 0.7).toFixed(2) + '"/>';
    }
    return s;
  }
  /* 残響の粒子（アニメーション付き） */
  function reso(n, seed, y0, y1, col) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var x = rnd(seed + i) * W;
      var y = y0 + rnd(seed + i * 3) * (y1 - y0);
      var r = 1.5 + rnd(seed + i * 7) * 4.5;
      var dur = (4 + rnd(seed + i * 11) * 7).toFixed(1);
      s += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + r.toFixed(1) +
           '" fill="' + (col || '#8fe0ff') + '" opacity="0.75">' +
           '<animate attributeName="opacity" values="0;0.85;0" dur="' + dur +
           's" repeatCount="indefinite" begin="' + (rnd(seed + i * 17) * 6).toFixed(1) + 's"/>' +
           '<animate attributeName="cy" values="' + y.toFixed(0) + ';' + (y - 40 - rnd(seed + i) * 60).toFixed(0) +
           '" dur="' + dur + 's" repeatCount="indefinite" begin="' + (rnd(seed + i * 17) * 6).toFixed(1) + 's"/>' +
           '</circle>';
    }
    return s;
  }
  /* 街のシルエット */
  function town(baseY, col, seed, scale) {
    var s = '<path d="M0,' + H + ' L0,' + baseY;
    var x = 0;
    var sc = scale || 1;
    while (x < W) {
      var w = (40 + rnd(seed + x) * 110) * sc;
      var h = (30 + rnd(seed + x * 3) * 120) * sc;
      s += ' L' + x + ',' + (baseY - h) + ' L' + (x + w) + ',' + (baseY - h);
      x += w;
    }
    s += ' L' + W + ',' + H + ' Z" fill="' + col + '"/>';
    return s;
  }
  function stairs(col) {
    var s = '';
    for (var i = 0; i < 26; i++) {
      var y = H - i * 30, x = 480 + i * 12, w = W - 960 - i * 24;
      s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="18" fill="' + col +
           '" opacity="' + (1 - i * 0.028).toFixed(2) + '"/>';
    }
    return s;
  }
  function lamps(y, xs, col) {
    var s = '';
    xs.forEach(function (x) {
      s += '<circle cx="' + x + '" cy="' + y + '" r="26" fill="' + col + '" opacity="0.16"/>';
      s += '<circle cx="' + x + '" cy="' + y + '" r="10" fill="' + col + '" opacity="0.4"/>';
      s += '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#fff7e2"/>';
    });
    return s;
  }
  function room(wallTop, wallBot, floor, extra) {
    return '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
      '<rect y="' + (H * 0.68) + '" width="' + W + '" height="' + (H * 0.32) + '" fill="' + floor + '"/>' +
      (extra || '');
  }

  /* ============================================================
     背景定義
     ============================================================ */
  var BG = {
    slope_day: function () {
      return svg('<defs>' + grad('g1', [[0, '#a8d8f0'], [0.55, '#dceef8'], [1, '#f2e6d0']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        '<circle cx="1290" cy="180" r="70" fill="#fff6dc" opacity="0.9"/>' +
        town(560, '#9fbdd0', 3, 1) +
        seaBand(600, ['#7fb6d6'], 0) +
        waves(600, 26, '#eaf6ff', 0.5, 11) +
        town(700, '#6d8ea6', 9, 0.8) +
        stairs('#c7c2b4') +
        '<rect x="0" y="' + (H - 30) + '" width="' + W + '" height="30" fill="#b8b3a4"/>', W, H);
    },
    slope_evening: function () {
      return svg('<defs>' + grad('g1', [[0, '#2a3f6b'], [0.42, '#c8628a'], [0.72, '#f0995e'], [1, '#ffd7a0']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        '<circle cx="240" cy="470" r="96" fill="#fff1c8" opacity="0.85"/>' +
        seaBand(520, ['#8a5f7e'], 0) +
        waves(520, 30, '#ffd9a0', 0.55, 21) +
        town(600, '#4a3a58', 5, 1) +
        stairs('#6b5a5e') +
        lamps(H - 200, [430, 1180], '#ffcf88'), W, H);
    },
    slope_night: function () {
      return svg('<defs>' + grad('g1', [[0, '#050d1c'], [0.6, '#0d2340'], [1, '#16324f']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' + stars(150, 4) +
        '<circle cx="1300" cy="150" r="46" fill="#eef4ff" opacity="0.92"/>' +
        '<circle cx="1300" cy="150" r="86" fill="#cfe4ff" opacity="0.1"/>' +
        seaBand(540, ['#071a2e'], 0) +
        reso(28, 33, 560, 860) +
        town(620, '#040e1c', 7, 1) +
        stairs('#1b2733') +
        lamps(H - 240, [420, 1170], '#ffbe70'), W, H);
    },
    tomoriya_out: function () {
      return svg('<defs>' + grad('g1', [[0, '#1a2c46'], [0.7, '#2e4560'], [1, '#4a5a68']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' + stars(80, 12) +
        '<path d="M180,760 L180,380 L800,230 L1420,380 L1420,760 Z" fill="#2a2119"/>' +
        '<path d="M140,400 L800,190 L1460,400 L1400,430 L800,240 L200,430 Z" fill="#1a140f"/>' +
        '<rect x="330" y="470" width="150" height="150" fill="#ffcd82" opacity="0.86"/>' +
        '<rect x="720" y="470" width="150" height="150" fill="#ffcd82" opacity="0.86"/>' +
        '<rect x="1110" y="470" width="150" height="150" fill="#3a2f24"/>' +
        '<rect x="600" y="620" width="180" height="140" fill="#160f0a"/>' +
        lamps(430, [800], '#ffcf88') +
        '<rect y="' + (H - 60) + '" width="' + W + '" height="60" fill="#141b22"/>', W, H);
    },
    tomoriya_room: function () {
      return svg('<defs>' + grad('g1', [[0, '#3a3226'], [1, '#221d16']]) + '</defs>' +
        room(0, 0, '#4a3d2c',
          '<rect x="120" y="120" width="380" height="330" fill="#1b2836"/>' +
          '<rect x="140" y="140" width="150" height="290" fill="#4d6b86" opacity="0.55"/>' +
          '<rect x="320" y="140" width="150" height="290" fill="#4d6b86" opacity="0.55"/>' +
          '<rect x="900" y="200" width="440" height="300" fill="#2e2418"/>' +
          '<rect x="920" y="230" width="400" height="14" fill="#4a3a26"/>' +
          '<rect x="920" y="330" width="400" height="14" fill="#4a3a26"/>' +
          '<circle cx="800" cy="80" r="46" fill="#ffd89a" opacity="0.5"/>' +
          '<circle cx="800" cy="80" r="20" fill="#fff3d4"/>'), W, H);
    },
    tomoriya_kitchen: function () {
      return svg('<defs>' + grad('g1', [[0, '#2e2b26'], [1, '#1a1814']]) + '</defs>' +
        room(0, 0, '#3a352c',
          '<rect x="180" y="380" width="1240" height="40" fill="#5a5348"/>' +
          '<rect x="180" y="420" width="1240" height="240" fill="#2a251e"/>' +
          '<rect x="1000" y="120" width="340" height="240" fill="#1e2a36"/>' +
          '<rect x="1020" y="140" width="300" height="200" fill="#3f5f7c" opacity="0.5"/>' +
          '<ellipse cx="500" cy="378" rx="70" ry="18" fill="#6b6156"/>' +
          '<path d="M470,378 q30,-70 60,0" fill="none" stroke="#c8bda8" stroke-width="3" opacity="0.35"/>' +
          '<circle cx="700" cy="70" r="40" fill="#ffd89a" opacity="0.45"/>'), W, H);
    },
    tomoriya_engawa: function () {
      return svg('<defs>' + grad('g1', [[0, '#08182c'], [0.55, '#123454'], [1, '#1d4a63']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' + stars(110, 22) +
        seaBand(420, ['#04121f'], 0) +
        reso(34, 55, 440, 680) +
        town(500, '#020a14', 15, 0.7) +
        '<rect y="700" width="' + W + '" height="200" fill="#31241a"/>' +
        '<rect y="694" width="' + W + '" height="10" fill="#4a382a"/>' +
        '<rect x="0" y="0" width="70" height="700" fill="#1c140e"/>' +
        '<rect x="' + (W - 70) + '" y="0" width="70" height="700" fill="#1c140e"/>' +
        '<rect x="0" y="0" width="' + W + '" height="60" fill="#1c140e"/>' +
        lamps(120, [140], '#ffcf88'), W, H);
    },
    sea_day: function () {
      return svg('<defs>' + grad('g1', [[0, '#8ec7e8'], [0.5, '#cfe9f5'], [1, '#eef6fb']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        '<circle cx="1180" cy="140" r="60" fill="#fffbe8" opacity="0.9"/>' +
        seaBand(430, ['#4d92bd', '#3f83ae'], 90) +
        waves(430, 44, '#ffffff', 0.42, 31), W, H);
    },
    sea_night: function () {
      return svg('<defs>' + grad('g1', [[0, '#030a16'], [0.6, '#0a2138'], [1, '#0f2f47']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' + stars(160, 41) +
        seaBand(430, ['#04121f'], 0) +
        reso(40, 63, 450, 880) +
        waves(430, 30, '#7fc8ee', 0.3, 51), W, H);
    },
    sea_calm: function () {
      return svg('<defs>' + grad('g1', [[0, '#1a2438'], [0.5, '#33405a'], [1, '#5b5f6e']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        seaBand(460, ['#2b3448'], 0) +
        '<rect y="460" width="' + W + '" height="3" fill="#7a8598" opacity="0.5"/>' +
        reso(14, 71, 470, 860, '#6a90b0'), W, H);
    },
    harbor: function () {
      return svg('<defs>' + grad('g1', [[0, '#9ccbe4'], [0.6, '#dceef7'], [1, '#f5ead4']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        seaBand(500, ['#5b9dc4'], 0) + waves(500, 30, '#fff', 0.4, 61) +
        '<rect x="0" y="640" width="' + W + '" height="260" fill="#8a8172"/>' +
        '<rect x="0" y="630" width="' + W + '" height="14" fill="#6f665a"/>' +
        '<rect x="200" y="520" width="26" height="120" fill="#4a4038"/>' +
        '<rect x="1250" y="520" width="26" height="120" fill="#4a4038"/>' +
        '<path d="M900,640 L900,520 L1160,540 L1160,640 Z" fill="#3c5566"/>' +
        '<path d="M880,640 q140,60 300,0 Z" fill="#54707f"/>', W, H);
    },
    boathouse: function () {
      return svg('<defs>' + grad('g1', [[0, '#1e1a16'], [1, '#0e0c0a']]) + '</defs>' +
        room(0, 0, '#2a251e',
          '<rect x="60" y="180" width="240" height="380" fill="#0b1622"/>' +
          '<rect x="80" y="200" width="200" height="340" fill="#2c4f6b" opacity="0.6"/>' +
          '<rect x="900" y="300" width="500" height="260" fill="#241d16"/>' +
          '<path d="M860,700 q280,-120 540,0 Z" fill="#3d4f5c"/>' +
          '<rect x="420" y="250" width="14" height="300" fill="#4a4038"/>' +
          '<rect x="380" y="250" width="100" height="12" fill="#4a4038"/>' +
          '<circle cx="700" cy="90" r="34" fill="#ffd08a" opacity="0.4"/>' +
          '<circle cx="700" cy="90" r="13" fill="#ffe9c0"/>'), W, H);
    },
    sunken_street: function () {
      return svg('<defs>' + grad('g1', [[0, '#4e6a80'], [0.5, '#3d5a72'], [1, '#25384a']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        town(560, '#22323f', 17, 1) +
        '<rect x="140" y="430" width="220" height="200" fill="#1a2733"/>' +
        '<rect x="160" y="450" width="180" height="42" fill="#3f5f70" opacity="0.7"/>' +
        '<rect x="1180" y="400" width="180" height="240" fill="#1a2733"/>' +
        '<rect x="1200" y="420" width="140" height="36" fill="#5a4a3a" opacity="0.7"/>' +
        '<rect y="640" width="' + W + '" height="260" fill="#1a2733"/>' +
        '<rect y="636" width="' + W + '" height="6" fill="#39505f"/>' +
        reso(30, 83, 200, 700) +
        '<rect width="' + W + '" height="' + H + '" fill="#2f7fa8" opacity="0.12"/>', W, H);
    },
    sunken_deep: function () {
      return svg('<defs>' + grad('g1', [[0, '#12384f'], [0.6, '#0a2438'], [1, '#04121f']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        town(520, '#061520', 19, 1.3) +
        reso(60, 91, 100, 860) +
        '<rect width="' + W + '" height="' + H + '" fill="#0a4f78" opacity="0.2"/>', W, H);
    },
    library: function () {
      return svg('<defs>' + grad('g1', [[0, '#0d2b3e'], [0.6, '#08202f'], [1, '#040f18']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        '<rect x="60" y="180" width="300" height="520" fill="#0a1a26"/>' +
        '<rect x="1240" y="180" width="300" height="520" fill="#0a1a26"/>' +
        '<rect x="440" y="240" width="240" height="460" fill="#0a1a26"/>' +
        '<rect x="920" y="240" width="240" height="460" fill="#0a1a26"/>' +
        '<rect x="80" y="240" width="260" height="12" fill="#153046"/>' +
        '<rect x="80" y="380" width="260" height="12" fill="#153046"/>' +
        '<rect x="80" y="520" width="260" height="12" fill="#153046"/>' +
        '<rect x="1260" y="240" width="260" height="12" fill="#153046"/>' +
        '<rect x="1260" y="380" width="260" height="12" fill="#153046"/>' +
        '<rect y="700" width="' + W + '" height="200" fill="#071620"/>' +
        '<ellipse cx="800" cy="420" rx="230" ry="230" fill="#57d4ff" opacity="0.07"/>' +
        '<ellipse cx="800" cy="420" rx="110" ry="110" fill="#8ae4ff" opacity="0.12"/>' +
        reso(46, 101, 120, 780), W, H);
    },
    shrine_night: function () {
      return svg('<defs>' + grad('g1', [[0, '#0a0f22'], [0.6, '#1c1836'], [1, '#2e2038']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' + stars(120, 111) +
        '<rect x="330" y="240" width="34" height="470" fill="#7a2222"/>' +
        '<rect x="1230" y="240" width="34" height="470" fill="#7a2222"/>' +
        '<rect x="270" y="230" width="1060" height="30" rx="8" fill="#8c2828"/>' +
        '<rect x="300" y="300" width="1000" height="20" fill="#8c2828"/>' +
        '<rect y="700" width="' + W + '" height="200" fill="#1c1a20"/>' +
        lamps(340, [200, 480, 800, 1120, 1400], '#ff9d55'), W, H);
    },
    festival: function () {
      return svg('<defs>' + grad('g1', [[0, '#08122a'], [0.55, '#1a2044'], [1, '#2c2438']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' + stars(90, 121) +
        '<circle cx="440" cy="200" r="120" fill="#ff8fb0" opacity="0.28"/>' +
        '<circle cx="1150" cy="150" r="150" fill="#8fd4ff" opacity="0.22"/>' +
        '<circle cx="800" cy="290" r="90" fill="#ffe08a" opacity="0.25"/>' +
        town(640, '#131226', 23, 0.7) +
        '<rect y="700" width="' + W + '" height="200" fill="#1e1a24"/>' +
        lamps(500, [120, 340, 560, 1040, 1260, 1480], '#ff9d55') +
        reso(20, 131, 120, 400, '#ffd6a0'), W, H);
    },
    monument: function () {
      return svg('<defs>' + grad('g1', [[0, '#1a2438'], [0.6, '#38455c'], [1, '#6b6a66']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        town(560, '#2a3140', 27, 0.6) +
        '<rect y="660" width="' + W + '" height="240" fill="#2e2c28"/>' +
        '<rect x="700" y="300" width="200" height="380" fill="#8a8880"/>' +
        '<rect x="660" y="660" width="280" height="34" fill="#6e6c66"/>' +
        '<rect x="740" y="360" width="120" height="4" fill="#5a584f"/>' +
        '<rect x="740" y="400" width="120" height="4" fill="#5a584f"/>' +
        '<rect x="740" y="440" width="90" height="4" fill="#5a584f"/>' +
        lamps(200, [300, 1300], '#7fa8c8'), W, H);
    },
    lighthouse: function () {
      return svg('<defs>' + grad('g1', [[0, '#07142a'], [0.55, '#12304c'], [1, '#274a5e']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' + stars(130, 141) +
        seaBand(560, ['#04121f'], 0) + reso(18, 151, 580, 800) +
        '<path d="M1080,760 L1120,240 L1220,240 L1260,760 Z" fill="#3a3f46"/>' +
        '<rect x="1100" y="200" width="140" height="46" rx="6" fill="#2a2f36"/>' +
        '<circle cx="1170" cy="222" r="16" fill="#ffe3a8" opacity="0.55"/>' +
        '<path d="M0,780 q400,-80 1600,-20 L1600,900 L0,900 Z" fill="#1b2530"/>', W, H);
    },
    rain_window: function () {
      var drops = '';
      for (var i = 0; i < 90; i++) {
        var x = rnd(i + 7) * W, y = rnd(i * 3 + 1) * H, l = 20 + rnd(i * 5) * 60;
        drops += '<line x1="' + x.toFixed(0) + '" y1="' + y.toFixed(0) + '" x2="' + (x - 12).toFixed(0) +
                 '" y2="' + (y + l).toFixed(0) + '" stroke="#bcd8ea" stroke-width="1.6" opacity="' +
                 (0.15 + rnd(i * 11) * 0.35).toFixed(2) + '"/>';
      }
      return svg('<defs>' + grad('g1', [[0, '#2e3a46'], [0.6, '#465460'], [1, '#5b6670']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        town(600, '#3b4650', 31, 0.8) + drops +
        '<rect width="' + W + '" height="' + H + '" fill="#8ab0c8" opacity="0.06"/>', W, H);
    },
    white: function () { return svg('<rect width="' + W + '" height="' + H + '" fill="#f2f6fa"/>', W, H); },
    black: function () { return svg('<rect width="' + W + '" height="' + H + '" fill="#03060b"/>', W, H); },
    memory: function () {
      return svg('<defs>' + grad('g1', [[0, '#0a2030'], [0.5, '#123a52'], [1, '#0a2030']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        reso(80, 161, 0, H) +
        '<rect width="' + W + '" height="' + H + '" fill="#2f9fd8" opacity="0.1"/>', W, H);
    }
  };

  var bgCache = {};
  function bg(id) {
    if (!BG[id]) id = 'black';
    if (!bgCache[id]) bgCache[id] = dataUri(BG[id]());
    return bgCache[id];
  }

  /* ============================================================
     立ち絵
     ============================================================ */
  /* 表情：目と口のパス */
  function face(e, eye, seed) {
    var L = 66, R = 134, EY = 96;      // 目の位置
    var s = '';
    var browL = '', browR = '', mouth = '';
    switch (e) {
      case 'smile':
        s += '<path d="M' + (L - 13) + ',' + EY + ' q13,-13 26,0" fill="none" stroke="#2b2b33" stroke-width="4" stroke-linecap="round"/>';
        s += '<path d="M' + (R - 13) + ',' + EY + ' q13,-13 26,0" fill="none" stroke="#2b2b33" stroke-width="4" stroke-linecap="round"/>';
        mouth = '<path d="M88,126 q12,10 24,0" fill="none" stroke="#8a4a4a" stroke-width="3.2" stroke-linecap="round"/>';
        break;
      case 'sad':
        s += eyeShape(L, EY, eye, 0.85) + eyeShape(R, EY, eye, 0.85);
        browL = '<path d="M' + (L - 16) + ',' + (EY - 22) + ' q16,7 30,-2" fill="none" stroke="#3a3a44" stroke-width="3.4" stroke-linecap="round"/>';
        browR = '<path d="M' + (R - 14) + ',' + (EY - 24) + ' q14,9 30,2" fill="none" stroke="#3a3a44" stroke-width="3.4" stroke-linecap="round"/>';
        mouth = '<path d="M90,130 q10,-7 20,0" fill="none" stroke="#8a4a4a" stroke-width="3" stroke-linecap="round"/>';
        break;
      case 'angry':
        s += eyeShape(L, EY, eye, 1.0) + eyeShape(R, EY, eye, 1.0);
        browL = '<path d="M' + (L - 17) + ',' + (EY - 26) + ' L' + (L + 15) + ',' + (EY - 16) + '" stroke="#3a3a44" stroke-width="4.4" stroke-linecap="round"/>';
        browR = '<path d="M' + (R + 17) + ',' + (EY - 26) + ' L' + (R - 15) + ',' + (EY - 16) + '" stroke="#3a3a44" stroke-width="4.4" stroke-linecap="round"/>';
        mouth = '<path d="M86,130 L114,126" stroke="#8a4a4a" stroke-width="3.4" stroke-linecap="round"/>';
        break;
      case 'surprise':
        s += eyeShape(L, EY, eye, 1.25) + eyeShape(R, EY, eye, 1.25);
        browL = '<path d="M' + (L - 15) + ',' + (EY - 30) + ' q15,-5 29,0" fill="none" stroke="#3a3a44" stroke-width="3.2" stroke-linecap="round"/>';
        browR = '<path d="M' + (R - 14) + ',' + (EY - 30) + ' q15,-5 29,0" fill="none" stroke="#3a3a44" stroke-width="3.2" stroke-linecap="round"/>';
        mouth = '<ellipse cx="100" cy="128" rx="8" ry="10" fill="#7a3f3f"/>';
        break;
      case 'sleepy':
        s += '<path d="M' + (L - 14) + ',' + (EY - 2) + ' q14,9 28,0" fill="none" stroke="#2b2b33" stroke-width="4.2" stroke-linecap="round"/>';
        s += '<path d="M' + (R - 14) + ',' + (EY - 2) + ' q14,9 28,0" fill="none" stroke="#2b2b33" stroke-width="4.2" stroke-linecap="round"/>';
        mouth = '<path d="M92,128 q8,6 16,-1" fill="none" stroke="#8a4a4a" stroke-width="2.8" stroke-linecap="round"/>';
        break;
      case 'proud':
        s += '<path d="M' + (L - 14) + ',' + (EY + 2) + ' q14,-11 28,-2" fill="none" stroke="#2b2b33" stroke-width="4"/>';
        s += eyeShape(R, EY, eye, 0.95);
        browL = '<path d="M' + (L - 15) + ',' + (EY - 26) + ' q15,-8 29,-1" fill="none" stroke="#3a3a44" stroke-width="3.2" stroke-linecap="round"/>';
        mouth = '<path d="M88,127 q13,9 24,-3" fill="none" stroke="#8a4a4a" stroke-width="3" stroke-linecap="round"/>';
        break;
      case 'hot':
        s += eyeShape(L, EY, eye, 1.1) + eyeShape(R, EY, eye, 1.1);
        browL = '<path d="M' + (L - 17) + ',' + (EY - 28) + ' L' + (L + 14) + ',' + (EY - 19) + '" stroke="#3a3a44" stroke-width="4.6" stroke-linecap="round"/>';
        browR = '<path d="M' + (R + 17) + ',' + (EY - 28) + ' L' + (R - 14) + ',' + (EY - 19) + '" stroke="#3a3a44" stroke-width="4.6" stroke-linecap="round"/>';
        mouth = '<path d="M84,124 q16,18 32,0 Z" fill="#7a3f3f"/>';
        break;
      case 'cry':
        s += '<path d="M' + (L - 14) + ',' + (EY + 3) + ' q14,-14 28,0" fill="none" stroke="#2b2b33" stroke-width="4.2" stroke-linecap="round"/>';
        s += '<path d="M' + (R - 14) + ',' + (EY + 3) + ' q14,-14 28,0" fill="none" stroke="#2b2b33" stroke-width="4.2" stroke-linecap="round"/>';
        s += '<path d="M' + L + ',' + (EY + 8) + ' q-3,22 2,30" stroke="#8fd4f0" stroke-width="4" fill="none" stroke-linecap="round"/>';
        s += '<path d="M' + R + ',' + (EY + 8) + ' q3,22 -2,30" stroke="#8fd4f0" stroke-width="4" fill="none" stroke-linecap="round"/>';
        mouth = '<path d="M86,124 q14,16 28,0 Z" fill="#8a4a4a"/>';
        break;
      case 'smirk':
        s += eyeShape(L, EY, eye, 0.9) + '<path d="M' + (R - 13) + ',' + (EY + 1) + ' q13,-11 26,-1" fill="none" stroke="#2b2b33" stroke-width="4"/>';
        browR = '<path d="M' + (R - 13) + ',' + (EY - 27) + ' q15,-4 28,3" fill="none" stroke="#3a3a44" stroke-width="3.2" stroke-linecap="round"/>';
        mouth = '<path d="M86,127 q16,11 26,-4" fill="none" stroke="#8a4a4a" stroke-width="3" stroke-linecap="round"/>';
        break;
      case 'quiet':
        s += eyeShape(L, EY, eye, 0.78) + eyeShape(R, EY, eye, 0.78);
        browL = '<path d="M' + (L - 15) + ',' + (EY - 25) + ' L' + (L + 15) + ',' + (EY - 24) + '" stroke="#3a3a44" stroke-width="3" stroke-linecap="round"/>';
        browR = '<path d="M' + (R - 15) + ',' + (EY - 24) + ' L' + (R + 15) + ',' + (EY - 25) + '" stroke="#3a3a44" stroke-width="3" stroke-linecap="round"/>';
        mouth = '<path d="M90,128 L110,128" stroke="#8a4a4a" stroke-width="2.8" stroke-linecap="round"/>';
        break;
      default:
        s += eyeShape(L, EY, eye, 1) + eyeShape(R, EY, eye, 1);
        browL = '<path d="M' + (L - 15) + ',' + (EY - 25) + ' q15,-6 29,-1" fill="none" stroke="#3a3a44" stroke-width="3.2" stroke-linecap="round"/>';
        browR = '<path d="M' + (R - 14) + ',' + (EY - 26) + ' q15,5 29,1" fill="none" stroke="#3a3a44" stroke-width="3.2" stroke-linecap="round"/>';
        mouth = '<path d="M90,127 q10,7 20,0" fill="none" stroke="#8a4a4a" stroke-width="2.8" stroke-linecap="round"/>';
    }
    return browL + browR + s + mouth;
  }

  function eyeShape(cx, cy, col, sc) {
    var rx = 11 * sc, ry = 14 * sc;
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx.toFixed(1) + '" ry="' + ry.toFixed(1) + '" fill="#fbfcff"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (rx * 0.72).toFixed(1) + '" ry="' + (ry * 0.86).toFixed(1) + '" fill="' + col + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (rx * 0.34).toFixed(1) + '" fill="#141820"/>' +
      '<circle cx="' + (cx - rx * 0.3).toFixed(1) + '" cy="' + (cy - ry * 0.32).toFixed(1) + '" r="' + (rx * 0.24).toFixed(1) + '" fill="#fff" opacity="0.9"/>' +
      '<path d="M' + (cx - rx - 1) + ',' + (cy - ry * 0.62) + ' q' + rx + ',' + (-ry * 0.55) + ' ' + (rx * 2 + 2) + ',0" fill="none" stroke="#23232c" stroke-width="3.4" stroke-linecap="round"/>';
  }

  /* 髪型（キャラごと） */
  function hair(styleId, c1, c2) {
    switch (styleId) {
      case 'long_soft':   // レニィ：やわらかい長め＋寝癖
        return '<path d="M100,20 C48,20 34,66 38,110 C40,140 44,150 44,176 L58,150 C56,120 60,96 72,84 C90,96 118,96 140,80 C152,96 150,126 148,152 L162,178 C164,148 166,136 164,104 C166,62 150,20 100,20 Z" fill="' + c1 + '"/>' +
               '<path d="M62,36 q18,-16 40,-14 q-30,10 -34,26 Z" fill="' + c2 + '" opacity="0.7"/>' +
               '<path d="M128,18 q22,4 26,22 q-14,-16 -30,-14 Z" fill="' + c1 + '"/>';
      case 'straight':    // ヒュウ：整った肩まで
        return '<path d="M100,18 C50,18 34,58 36,104 L36,196 L56,196 L54,110 C60,88 74,78 100,78 C126,78 140,88 146,110 L144,196 L164,196 L164,104 C166,58 150,18 100,18 Z" fill="' + c1 + '"/>' +
               '<path d="M56,44 C74,26 126,26 144,44 C126,64 74,64 56,44 Z" fill="' + c2 + '" opacity="0.55"/>' +
               '<path d="M100,20 L74,84 L100,74 L126,84 Z" fill="' + c1 + '"/>';
      case 'spiky':       // ジンパチ：ツンツン
        return '<path d="M36,96 L44,44 L60,74 L68,22 L88,62 L100,14 L114,62 L132,24 L140,74 L156,46 L164,98 C150,66 122,54 100,54 C78,54 50,66 36,96 Z" fill="' + c1 + '"/>' +
               '<path d="M40,104 C44,72 68,58 100,58 C132,58 156,72 160,104 C150,80 128,70 100,70 C72,70 50,80 40,104 Z" fill="' + c2 + '"/>';
      case 'fluffy':      // ムニ：ふわふわ癖毛
        return '<circle cx="70" cy="52" r="30" fill="' + c1 + '"/><circle cx="130" cy="52" r="30" fill="' + c1 + '"/>' +
               '<circle cx="100" cy="38" r="34" fill="' + c1 + '"/><circle cx="52" cy="82" r="24" fill="' + c1 + '"/>' +
               '<circle cx="148" cy="82" r="24" fill="' + c1 + '"/>' +
               '<path d="M40,96 C42,58 66,42 100,42 C134,42 158,58 160,96 C148,74 126,64 100,64 C74,64 52,74 40,96 Z" fill="' + c2 + '"/>' +
               '<path d="M96,10 q14,-10 20,4 q-14,-2 -16,10 Z" fill="' + c1 + '"/>';
      case 'ponytail':    // ゲル：うなじで雑に結ぶ
        return '<path d="M100,18 C52,18 36,58 38,104 L40,140 L56,116 C56,92 68,76 100,76 C132,76 144,92 144,116 L160,140 L162,104 C164,58 148,18 100,18 Z" fill="' + c1 + '"/>' +
               '<path d="M150,120 C186,140 190,196 172,240 C186,190 172,148 146,134 Z" fill="' + c1 + '"/>' +
               '<path d="M148,126 q30,26 26,66 q-4,-40 -32,-58 Z" fill="' + c2 + '" opacity="0.6"/>' +
               '<path d="M60,34 q26,-16 56,-8 q-38,4 -50,24 Z" fill="' + c2 + '" opacity="0.5"/>';
      case 'silver_short':// シキ：短め・毛先だけ暗い
        return '<path d="M100,18 C54,18 36,56 38,102 L42,132 L56,110 C56,84 70,72 100,72 C130,72 144,84 144,110 L158,132 L162,102 C164,56 146,18 100,18 Z" fill="' + c1 + '"/>' +
               '<path d="M42,118 L56,110 L56,132 Z M158,118 L144,110 L144,132 Z" fill="' + c2 + '"/>' +
               '<path d="M66,40 q34,-18 68,-2 q-38,-4 -68,14 Z" fill="#fff" opacity="0.25"/>';
      default:
        return '<circle cx="100" cy="70" r="66" fill="' + c1 + '"/>';
    }
  }

  /* 服 */
  function body(clothA, clothB, kind) {
    if (kind === 'child') {
      return '<path d="M100,152 L64,178 C44,190 36,214 34,250 L34,300 L166,300 L166,250 C164,214 156,190 136,178 Z" fill="' + clothA + '"/>' +
             '<path d="M100,152 L86,186 L100,206 L114,186 Z" fill="' + clothB + '"/>' +
             '<rect x="34" y="286" width="132" height="14" fill="' + clothB + '" opacity="0.7"/>';
    }
    if (kind === 'coat') {
      return '<path d="M100,150 L58,176 C34,190 24,222 22,268 L20,340 L180,340 L178,268 C176,222 166,190 142,176 Z" fill="' + clothA + '"/>' +
             '<path d="M100,150 L78,168 L100,262 L122,168 Z" fill="' + clothB + '"/>' +
             '<path d="M58,176 L46,340 L60,340 L70,180 Z M142,176 L154,340 L140,340 L130,180 Z" fill="#ffffff" opacity="0.12"/>';
    }
    return '<path d="M100,150 L62,176 C40,190 30,220 28,264 L26,330 L174,330 L172,264 C170,220 160,190 138,176 Z" fill="' + clothA + '"/>' +
           '<path d="M100,150 L80,170 L100,236 L120,170 Z" fill="' + clothB + '"/>' +
           '<path d="M62,176 L54,330 L66,330 L74,180 Z" fill="#000" opacity="0.12"/>';
  }

  /* 前髪（顔の上に重ねる薄い層） */
  function fringe(styleId, c1, c2) {
    switch (styleId) {
      case 'long_soft':
        return '<path d="M42,72 C44,36 66,18 100,18 C134,18 156,36 158,72 ' +
               'C150,52 134,58 118,66 C104,74 84,74 68,64 C56,58 48,60 42,72 Z" fill="' + c1 + '"/>' +
               '<path d="M118,20 q26,10 30,40 q-16,-26 -36,-30 Z" fill="' + c2 + '" opacity="0.6"/>';
      case 'straight':
        return '<path d="M40,70 C40,34 64,16 100,16 C136,16 160,34 160,70 ' +
               'C152,44 130,40 100,40 C70,40 48,44 40,70 Z" fill="' + c1 + '"/>' +
               '<path d="M100,20 L72,74 L100,62 L128,74 Z" fill="' + c1 + '"/>' +
               '<path d="M62,30 C80,20 120,20 138,30 C118,38 82,38 62,30 Z" fill="' + c2 + '" opacity="0.45"/>';
      case 'spiky':
        return '<path d="M40,72 C44,40 66,22 100,22 C134,22 156,40 160,72 ' +
               'C148,50 126,44 100,44 C74,44 52,50 40,72 Z" fill="' + c1 + '"/>' +
               '<path d="M52,44 L58,18 L72,40 L84,12 L96,38 L108,14 L120,40 L134,20 L142,46 ' +
               'C126,32 74,32 52,44 Z" fill="' + c1 + '"/>' +
               '<path d="M56,62 L68,44 L78,64 Z M120,64 L130,44 L142,62 Z" fill="' + c2 + '" opacity="0.5"/>';
      case 'fluffy':
        return '<path d="M38,74 C40,38 64,20 100,20 C136,20 160,38 162,74 ' +
               'C150,50 128,46 100,46 C72,46 50,50 38,74 Z" fill="' + c1 + '"/>' +
               '<circle cx="60" cy="46" r="22" fill="' + c1 + '"/>' +
               '<circle cx="100" cy="34" r="26" fill="' + c1 + '"/>' +
               '<circle cx="140" cy="46" r="22" fill="' + c1 + '"/>' +
               '<path d="M96,10 q16,-10 22,6 q-16,-2 -18,10 Z" fill="' + c1 + '"/>';
      case 'ponytail':
        return '<path d="M40,70 C42,36 64,18 100,18 C136,18 158,36 160,70 ' +
               'C148,46 126,42 100,42 C74,42 52,46 40,70 Z" fill="' + c1 + '"/>' +
               '<path d="M100,22 C118,30 130,48 134,72 C120,52 108,44 96,42 Z" fill="' + c1 + '"/>' +
               '<path d="M62,32 q28,-14 60,-4 q-38,4 -54,22 Z" fill="' + c2 + '" opacity="0.45"/>';
      case 'silver_short':
        return '<path d="M40,68 C42,34 64,18 100,18 C136,18 158,34 160,68 ' +
               'C146,46 124,40 100,40 C76,40 54,46 40,68 Z" fill="' + c1 + '"/>' +
               '<path d="M104,22 C126,30 138,46 142,68 C130,48 116,42 100,40 Z" fill="' + c1 + '"/>' +
               '<path d="M66,34 q34,-16 66,-2 q-36,-2 -66,14 Z" fill="#fff" opacity="0.22"/>';
      default:
        return '<path d="M40,72 C42,38 64,20 100,20 C136,20 158,38 160,72 ' +
               'C146,48 124,42 100,42 C76,42 54,48 40,72 Z" fill="' + c1 + '"/>';
    }
  }

  /* 立ち絵SVG生成 */
  function sprite(charId, expr) {
    var c = (window.CHARS && CHARS[charId]) || null;
    if (!c) return '';
    var vw = 200, vh = (c.kind === 'child' ? 320 : 350);
    var skin = c.skin || '#f6e0d0';
    var inner = '';

    /* 後ろ髪 */
    inner += '<g opacity="0.98">' + hair(c.hairStyle, c.hairDark || c.hair, c.hairDark || c.hair) + '</g>';
    /* 体 */
    inner += body(c.clothA, c.clothB, c.kind);
    /* 首 */
    inner += '<rect x="88" y="128" width="24" height="34" rx="10" fill="' + skin + '"/>';
    inner += '<path d="M88,140 q12,12 24,0 L112,128 L88,128 Z" fill="#000" opacity="0.12"/>';
    /* 顔 */
    inner += '<ellipse cx="100" cy="92" rx="52" ry="58" fill="' + skin + '"/>';
    inner += '<ellipse cx="62" cy="102" rx="9" ry="7" fill="#f0a0a0" opacity="0.35"/>';
    inner += '<ellipse cx="138" cy="102" rx="9" ry="7" fill="#f0a0a0" opacity="0.35"/>';
    inner += face(expr || 'normal', c.eye, 1);
    /* 前髪 */
    inner += fringe(c.hairStyle, c.hair, c.hairDark || c.hair);
    /* 透過表現（ヒュウ） */
    if (c.translucentHand) {
      inner += '<ellipse cx="34" cy="300" rx="16" ry="26" fill="' + skin + '" opacity="0.28"/>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + vw + ' ' + vh + '">' +
           '<g transform="translate(0,10)">' + inner + '</g></svg>';
  }

  var spCache = {};
  function spriteCached(charId, expr) {
    var k = charId + '|' + (expr || 'normal');
    if (!spCache[k]) spCache[k] = sprite(charId, expr);
    return spCache[k];
  }

  /* ============================================================
     CG（構図つきSVG）
     ============================================================ */
  function silhouette(x, y, sc, col, kind) {
    var s = '<g transform="translate(' + x + ',' + y + ') scale(' + sc + ')" fill="' + col + '">';
    if (kind === 'child') {
      s += '<circle cx="0" cy="-96" r="42"/><path d="M0,-58 L-34,-32 C-52,-18 -58,10 -58,50 L58,50 C58,10 52,-18 34,-32 Z"/>';
    } else {
      s += '<circle cx="0" cy="-118" r="46"/><path d="M0,-76 L-42,-46 C-64,-28 -72,10 -72,74 L72,74 C72,10 64,-28 42,-46 Z"/>';
    }
    return s + '</g>';
  }

  var CGART = {
    /* 共通 */
    cg_c01: function () { /* 汐見坂を上る */
      return svg('<defs>' + grad('g1', [[0, '#a8d8f0'], [0.6, '#e6f2fa'], [1, '#f6e8cf']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        seaBand(520, ['#7fb6d6'], 0) + waves(520, 20, '#fff', 0.4, 3) +
        town(620, '#7a99ad', 5, 0.8) + stairs('#cfcabb') +
        silhouette(800, 800, 1.5, '#2c3a48') +
        '<text x="800" y="130" font-size="34" fill="#3a4a58" text-anchor="middle" letter-spacing="14" opacity="0.5">167</text>', W, H);
    },
    cg_c02: function () { /* 残響に触れる */
      return svg('<defs>' + grad('g1', [[0, '#0f3448'], [1, '#04121f']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' + reso(70, 5, 60, 880) +
        '<ellipse cx="820" cy="420" rx="200" ry="200" fill="#7fe0ff" opacity="0.13"/>' +
        '<ellipse cx="820" cy="420" rx="80" ry="80" fill="#c8f2ff" opacity="0.28"/>' +
        silhouette(560, 820, 1.7, '#04121f') +
        '<path d="M640,600 Q740,470 800,430" stroke="#8fe4ff" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.75"/>', W, H);
    },
    cg_c03: function () { /* 沈んだ商店街 */
      return svg('<defs>' + grad('g1', [[0, '#5a7a90'], [1, '#22333f']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        town(520, '#1e2e3a', 17, 1.2) +
        '<rect x="120" y="380" width="300" height="260" fill="#16252f"/>' +
        '<rect x="150" y="410" width="240" height="50" fill="#4f7186" opacity="0.7"/>' +
        '<rect y="660" width="' + W + '" height="240" fill="#16252f"/>' + reso(40, 19, 150, 640) +
        silhouette(400, 720, 1.2, '#0b1720') + silhouette(560, 730, 1.15, '#0b1720') +
        silhouette(1080, 725, 1.18, '#0b1720') + silhouette(1240, 715, 1.1, '#0b1720') +
        silhouette(870, 735, 0.7, '#0b1720', 'child') +
        '<rect width="' + W + '" height="' + H + '" fill="#3f97c0" opacity="0.12"/>', W, H);
    },
    cg_c04: function () { /* 祭りの花火 */
      var fw = '';
      [[420, 200, '#ff9fbd'], [1120, 160, '#9fd8ff'], [790, 300, '#ffe6a0']].forEach(function (f, k) {
        for (var i = 0; i < 26; i++) {
          var a = (Math.PI * 2 / 26) * i, r = 110 + rnd(k * 20 + i) * 90;
          fw += '<circle cx="' + (f[0] + Math.cos(a) * r).toFixed(0) + '" cy="' + (f[1] + Math.sin(a) * r).toFixed(0) +
                '" r="' + (2 + rnd(i + k) * 4).toFixed(1) + '" fill="' + f[2] + '" opacity="0.85"/>';
        }
        fw += '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="34" fill="' + f[2] + '" opacity="0.28"/>';
      });
      return svg('<defs>' + grad('g1', [[0, '#050b22'], [0.6, '#141c3c'], [1, '#2a2438']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' + stars(80, 21) + fw +
        town(660, '#0d0f22', 23, 0.6) +
        '<rect y="720" width="' + W + '" height="180" fill="#171420"/>' +
        silhouette(560, 880, 1.5, '#0a0810') + silhouette(720, 885, 1.45, '#0a0810') +
        silhouette(880, 882, 1.48, '#0a0810') + silhouette(1030, 880, 1.42, '#0a0810') +
        silhouette(1170, 890, 0.85, '#0a0810', 'child'), W, H);
    },
    cg_c05: function () { /* ヒュウの透けた手 */
      return svg('<defs>' + grad('g1', [[0, '#39434c'], [1, '#1b2229']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        '<rect y="640" width="' + W + '" height="260" fill="#2b3138"/>' +
        '<g transform="translate(760,430)">' +
        '<path d="M0,180 L-30,60 C-40,10 -20,-40 20,-60 L60,-70" stroke="#f6e0d0" stroke-width="46" fill="none" stroke-linecap="round" opacity="0.95"/>' +
        '<path d="M60,-70 L150,-110" stroke="#f6e0d0" stroke-width="42" fill="none" stroke-linecap="round" opacity="0.28"/>' +
        '<path d="M150,-110 L230,-140" stroke="#bfe8f8" stroke-width="36" fill="none" stroke-linecap="round" opacity="0.16"/>' +
        '</g>' +
        '<g opacity="0.9">' +
        '<path d="M540,690 L580,650 L610,700 Z" fill="#cfe6f2" opacity="0.7"/>' +
        '<path d="M660,700 L700,660 L740,706 Z" fill="#cfe6f2" opacity="0.7"/>' +
        '<path d="M470,706 L500,676 L520,708 Z" fill="#cfe6f2" opacity="0.6"/>' +
        '</g>' + reso(16, 29, 300, 700), W, H);
    },
    cg_c06: function () { /* 図書館のムニ */
      return svg('<defs>' + grad('g1', [[0, '#0d2b3e'], [1, '#04121f']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        '<rect x="60" y="180" width="300" height="520" fill="#0a1a26"/>' +
        '<rect x="1240" y="180" width="300" height="520" fill="#0a1a26"/>' +
        '<rect y="700" width="' + W + '" height="200" fill="#071620"/>' + reso(50, 31, 100, 800) +
        '<ellipse cx="800" cy="560" rx="260" ry="120" fill="#6fd0ff" opacity="0.1"/>' +
        '<g opacity="0.5">' + silhouette(800, 760, 1.1, '#9fdcf4', 'child') + '</g>' +
        '<circle cx="800" cy="640" r="14" fill="#fff" opacity="0.5"/>', W, H);
    },
    /* キャラ別 */
    cg_renny_01: function () {
      return svg('<defs>' + grad('g1', [[0, '#08182c'], [1, '#1d4a63']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' + stars(90, 41) +
        '<rect y="700" width="' + W + '" height="200" fill="#31241a"/>' + reso(24, 43, 380, 680) +
        silhouette(660, 830, 1.5, '#0c1a26') +
        '<g transform="translate(940,830)"><ellipse cx="0" cy="-40" rx="70" ry="46" fill="#0c1a26"/>' +
        '<circle cx="0" cy="-110" r="44" fill="#0c1a26"/></g>' +
        '<ellipse cx="940" cy="-100" rx="0" ry="0"/>' +
        '<circle cx="800" cy="360" r="120" fill="#6fd0ff" opacity="0.08"/>', W, H);
    },
    cg_renny_02: function () {
      return svg('<defs>' + grad('g1', [[0, '#0a2438'], [1, '#020a12']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' + reso(80, 47, 0, H) +
        '<ellipse cx="800" cy="450" rx="330" ry="330" fill="#8fe4ff" opacity="0.09"/>' +
        silhouette(800, 820, 1.9, '#5B8DEF') +
        '<path d="M800,760 q-140,-120 -160,-300" stroke="#8fe4ff" stroke-width="6" fill="none" opacity="0.5"/>' +
        '<path d="M800,760 q160,-100 200,-280" stroke="#8fe4ff" stroke-width="6" fill="none" opacity="0.5"/>', W, H);
    },
    cg_hyu_01: function () {
      return svg('<defs>' + grad('g1', [[0, '#2a3038'], [1, '#14181e']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        '<rect x="520" y="120" width="560" height="640" rx="14" fill="#0e1418"/>' +
        '<rect x="540" y="140" width="520" height="600" rx="10" fill="#2c3a44"/>' +
        '<g opacity="0.55">' + silhouette(800, 700, 1.5, '#3FBF7F') + '</g>' +
        silhouette(300, 820, 1.6, '#0b0f14') +
        '<circle cx="1300" cy="300" r="90" fill="#E2453C" opacity="0.08"/>', W, H);
    },
    cg_hyu_02: function () {
      return svg('<defs>' + grad('g1', [[0, '#123044'], [1, '#04121f']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' + reso(46, 53, 100, 800) +
        '<ellipse cx="800" cy="500" rx="300" ry="300" fill="#3FBF7F" opacity="0.07"/>' +
        silhouette(700, 830, 1.7, '#0a1a22') +
        '<g opacity="0.35">' + silhouette(920, 830, 1.7, '#8fe4ff') + '</g>', W, H);
    },
    cg_jinpachi_01: function () {
      return svg('<defs>' + grad('g1', [[0, '#101a2c'], [1, '#3a3d44']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' + stars(70, 61) +
        '<rect y="660" width="' + W + '" height="240" fill="#25231f"/>' +
        '<rect x="700" y="260" width="200" height="400" fill="#8a8880"/>' +
        '<rect x="660" y="640" width="280" height="30" fill="#6e6c66"/>' +
        silhouette(480, 830, 1.65, '#12100e') +
        lamps(180, [260, 1340], '#7fa8c8'), W, H);
    },
    cg_jinpachi_02: function () {
      return svg('<defs>' + grad('g1', [[0, '#301a12'], [0.5, '#6b2f1c'], [1, '#0a1420']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        seaBand(500, ['#0d1c2a'], 0) + reso(30, 67, 520, 860, '#ffb070') +
        silhouette(800, 840, 1.9, '#0a0d12') +
        '<circle cx="800" cy="300" r="150" fill="#E08A2E" opacity="0.1"/>', W, H);
    },
    cg_muni_01: function () {
      return svg('<defs>' + grad('g1', [[0, '#1a2c46'], [1, '#4a5a68']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' + stars(60, 71) +
        '<rect y="700" width="' + W + '" height="200" fill="#31241a"/>' +
        silhouette(800, 840, 1.6, '#12181e') +
        '<g transform="translate(800,600)"><circle cx="0" cy="-30" r="40" fill="#12181e"/>' +
        '<path d="M0,0 L-30,20 C-46,32 -50,56 -50,84 L50,84 C50,56 46,32 30,20 Z" fill="#12181e"/></g>' +
        lamps(140, [200], '#ffcf88') + reso(12, 73, 200, 500, '#7FC7E8'), W, H);
    },
    cg_muni_02: function () {
      return svg('<defs>' + grad('g1', [[0, '#2e2a24'], [1, '#171410']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        '<rect y="620" width="' + W + '" height="280" fill="#3a3128"/>' +
        '<ellipse cx="800" cy="380" rx="240" ry="200" fill="#ffcf88" opacity="0.12"/>' +
        '<rect x="640" y="520" width="320" height="110" rx="10" fill="#f4e2c8"/>' +
        '<rect x="700" y="470" width="12" height="54" fill="#ffd8a0"/>' +
        '<rect x="794" y="470" width="12" height="54" fill="#ffd8a0"/>' +
        '<rect x="888" y="470" width="12" height="54" fill="#ffd8a0"/>' +
        '<circle cx="706" cy="462" r="9" fill="#fff0c0"/><circle cx="800" cy="462" r="9" fill="#fff0c0"/>' +
        '<circle cx="894" cy="462" r="9" fill="#fff0c0"/>' +
        silhouette(420, 800, 1.5, '#1a1712') + silhouette(1180, 800, 1.5, '#1a1712') +
        silhouette(800, 790, 0.9, '#1a1712', 'child'), W, H);
    },
    cg_gel_01: function () {
      return svg('<defs>' + grad('g1', [[0, '#030a16'], [1, '#0f2f47']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' + stars(120, 81) +
        seaBand(440, ['#04121f'], 0) + reso(34, 83, 460, 860, '#A87FD6') +
        '<path d="M900,520 q160,-70 320,0 L1220,600 q-160,60 -320,0 Z" fill="#2a3a48"/>' +
        silhouette(1060, 520, 1.3, '#0a1018') +
        '<ellipse cx="1060" cy="640" rx="130" ry="26" fill="#A87FD6" opacity="0.14"/>', W, H);
    },
    cg_gel_02: function () {
      return svg('<defs>' + grad('g1', [[0, '#12384f'], [1, '#04121f']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' + reso(70, 91, 0, H, '#c8a8f0') +
        '<ellipse cx="1000" cy="430" rx="180" ry="180" fill="#c8a8f0" opacity="0.12"/>' +
        '<g opacity="0.6">' + silhouette(1000, 620, 0.9, '#e0d0ff', 'child') + '</g>' +
        silhouette(560, 830, 1.8, '#050d16') +
        '<path d="M640,560 Q820,470 940,450" stroke="#c8a8f0" stroke-width="8" fill="none" opacity="0.55" stroke-linecap="round"/>', W, H);
    },
    cg_shiki_01: function () {
      return svg('<defs>' + grad('g1', [[0, '#26231e'], [1, '#100e0b']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        '<rect x="140" y="360" width="1320" height="30" fill="#544c40"/>' +
        '<rect x="140" y="390" width="1320" height="300" fill="#241f18"/>' +
        '<ellipse cx="500" cy="356" rx="72" ry="20" fill="#6b6156"/>' +
        '<path d="M468,356 q32,-76 64,0" fill="none" stroke="#d8ccb4" stroke-width="3" opacity="0.4"/>' +
        silhouette(1080, 700, 1.5, '#0e0c0a') +
        '<circle cx="700" cy="90" r="46" fill="#ffd89a" opacity="0.35"/>' +
        '<circle cx="700" cy="90" r="18" fill="#fff3d4"/>', W, H);
    },
    cg_shiki_02: function () {
      return svg('<defs>' + grad('g1', [[0, '#0d2b3e'], [1, '#020a12']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' + reso(50, 101, 60, 860) +
        '<ellipse cx="800" cy="440" rx="280" ry="260" fill="#C9B37E" opacity="0.08"/>' +
        silhouette(640, 830, 1.75, '#060c14') +
        '<g opacity="0.45">' + silhouette(980, 830, 1.75, '#C9B37E') + '</g>' +
        '<rect x="740" y="420" width="120" height="70" rx="8" fill="#3a4450"/>' +
        '<circle cx="800" cy="455" r="16" fill="#8fe4ff" opacity="0.8"/>', W, H);
    },
    /* エンディングCG */
    cg_end_true: function () {
      return svg('<defs>' + grad('g1', [[0, '#f7d8a8'], [0.45, '#f0b478'], [1, '#8fc8e0']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        '<circle cx="1150" cy="230" r="90" fill="#fff8e0" opacity="0.9"/>' +
        seaBand(560, ['#5b9dc4'], 0) + waves(560, 22, '#fff', 0.45, 111) +
        '<rect y="720" width="' + W + '" height="180" fill="#4a3a28"/>' +
        silhouette(360, 830, 1.35, '#2a1e14') + silhouette(500, 835, 1.32, '#2a1e14') +
        silhouette(640, 828, 1.34, '#2a1e14') + silhouette(920, 830, 1.33, '#2a1e14') +
        silhouette(1060, 834, 1.31, '#2a1e14') + silhouette(1200, 830, 1.35, '#2a1e14') +
        silhouette(780, 840, 0.86, '#2a1e14', 'child'), W, H);
    },
    cg_end_bad: function () {
      return svg('<defs>' + grad('g1', [[0, '#0a0d14'], [1, '#1a2028']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        '<rect y="700" width="' + W + '" height="200" fill="#12161c"/>' +
        '<ellipse cx="800" cy="700" rx="60" ry="14" fill="#2a323c"/>' +
        '<path d="M770,700 q30,-40 60,0 Z" fill="#5a6470"/>', W, H);
    },
    cg_twelve: function () {
      return svg('<defs>' + grad('g1', [[0, '#f0e2c8'], [0.5, '#e0c8a8'], [1, '#a8b8c0']]) + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' +
        town(560, '#b0a894', 5, 1) + town(660, '#8c8474', 9, 0.8) +
        '<rect y="760" width="' + W + '" height="140" fill="#7a7264"/>' +
        '<g opacity="0.55">' + silhouette(400, 820, 1.2, '#5a5244') + silhouette(700, 826, 0.8, '#5a5244', 'child') +
        silhouette(1000, 822, 1.2, '#5a5244') + silhouette(1250, 828, 0.78, '#5a5244', 'child') + '</g>' +
        '<rect width="' + W + '" height="' + H + '" fill="#d8c8a8" opacity="0.22"/>', W, H);
    }
  };

  var cgCache = {};
  function cg(id) {
    if (!CGART[id]) return null;
    if (!cgCache[id]) cgCache[id] = CGART[id]();
    return cgCache[id];
  }

  function titleBg() {
    return svg('<defs>' + grad('g1', [[0, '#02060e'], [0.55, '#061a2e'], [1, '#0b2b40']]) + '</defs>' +
      '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>' + stars(180, 201) +
      seaBand(600, ['#03101c'], 0) + reso(46, 211, 610, 890) +
      town(660, '#010810', 27, 0.9) +
      '<rect width="' + W + '" height="' + H + '" fill="#000" opacity="0.28"/>', W, H);
  }

  return {
    bg: bg, bgRaw: function (id) { return (BG[id] || BG.black)(); },
    sprite: spriteCached, cg: cg, cgIds: function () { return Object.keys(CGART); },
    titleBg: titleBg
  };
})();
