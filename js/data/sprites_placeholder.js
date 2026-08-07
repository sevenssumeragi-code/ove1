/* ============================================================
   sprites_placeholder.js
   ─────────────────────────────────────────────────────────────
   ★★★ 立ち絵は「仮絵」です。確定していません。★★★

   ここは差し替え専用の隔離モジュールです。
   エンジン側（js/engine/*）は立ち絵の中身を一切知りません。
   本番の立ち絵を用意したら、このファイルだけを差し替えてください。

   ── 差し替え方法 ──────────────────────────────────────────
   Art.setSpriteProvider(function (charId, expr) {
       // charId : 'renny' | 'hyu' | 'jinpachi' | 'muni' | 'gel' | 'neo'
       // expr   : 'normal' | 'smile' | 'sad' | 'angry' | 'surprise'
       //          ＋ キャラ固有表情（下表）
       // 戻り値 : SVG文字列 または <img> を含むHTML文字列
       return '<img src="assets/' + charId + '_' + expr + '.png">';
   });

   ── 共通表情（全キャラ必須）──────────────────────────────
   normal / smile / sad / angry / surprise / quiet / cry

   ── キャラ固有表情 ────────────────────────────────────────
   renny    : sleepy   （眠そう。デフォルト表情として最頻出）
   hyu      : proud    （得意げ。ナルシシズム）
   jinpachi : hot      （熱血。叫んでいる）
   muni     : pout     （むくれ・ふくれっ面）
   gel      : smirk    （にやり。皮肉）
   neo      : haughty  （高飛車。見下ろす）

   ── 呼び出し規約 ──────────────────────────────────────────
   ・戻り値はそのまま div.sprite の innerHTML に差し込まれます
   ・高さは CSS 側（.sprite{height:88%}）で決まります。
     SVGなら viewBox、画像なら height:100% が効くようにしてください
   ・立ち位置（left / center / right）はエンジンが CSS クラスで制御します
   ・表情差分は都度呼ばれますが、Art 側でキャッシュされます
   ============================================================ */

(function () {
  'use strict';

  var IS_PROVISIONAL = true;   // 仮絵フラグ。本番絵に差し替えたら false に

  /* ---- 仮絵：意図的に「これは仮です」と分かる図案にしている ---- */
  function placeholder(charId, expr) {
    var c = (window.CHARS || {})[charId];
    if (!c) return '';
    var W = 200, H = (c.kind === 'child' ? 300 : 340);
    var hair = c.hair || '#888';
    var dark = c.hairDark || hair;
    var accent = c.color || hair;
    var skin = '#e9e2d8';

    /* 体のシルエット（性別・体格差を最小限で表現） */
    var bodyTop = (c.kind === 'child') ? 150 : 156;
    var shoulder = (c.kind === 'child') ? 56 : 74;
    var headR = (c.kind === 'child') ? 54 : 50;
    var headY = (c.kind === 'child') ? 96 : 92;

    var s = '';
    s += '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '">';

    /* 後ろ髪（シルエットの外形差を作る唯一の要素） */
    s += hairBack(c.hairStyle, hair, dark, H);

    /* 胴 */
    s += '<path d="M100,' + bodyTop + ' L' + (100 - shoulder * 0.55) + ',' + (bodyTop + 26) +
         ' C' + (100 - shoulder) + ',' + (bodyTop + 46) + ' ' + (100 - shoulder - 4) + ',' + (bodyTop + 96) +
         ' ' + (100 - shoulder - 4) + ',' + H +
         ' L' + (100 + shoulder + 4) + ',' + H +
         ' C' + (100 + shoulder + 4) + ',' + (bodyTop + 96) + ' ' + (100 + shoulder) + ',' + (bodyTop + 46) +
         ' ' + (100 + shoulder * 0.55) + ',' + (bodyTop + 26) + ' Z" fill="' + (c.clothA || '#444') + '"/>';
    s += '<path d="M100,' + bodyTop + ' L' + (100 - 20) + ',' + (bodyTop + 18) +
         ' L100,' + (bodyTop + 86) + ' L' + (100 + 20) + ',' + (bodyTop + 18) + ' Z" fill="' + (c.clothB || accent) + '"/>';

    /* 首と頭 */
    s += '<rect x="88" y="' + (headY + headR - 18) + '" width="24" height="30" rx="10" fill="' + skin + '"/>';
    s += '<ellipse cx="100" cy="' + headY + '" rx="' + (headR + 2) + '" ry="' + (headR + 8) + '" fill="' + skin + '"/>';

    /* 表情：仮絵なので記号的に */
    s += faceMark(expr, c.eye || '#333', headY);

    /* 前髪 */
    s += hairFront(c.hairStyle, hair, dark);

    /* 「仮」バッジ */
    if (IS_PROVISIONAL) {
      s += '<g opacity="0.9">' +
           '<rect x="6" y="6" width="52" height="20" rx="4" fill="#000" opacity="0.55"/>' +
           '<text x="32" y="21" font-size="12" fill="#ffd9a0" text-anchor="middle" ' +
           'font-family="sans-serif" letter-spacing="1">仮 / WIP</text></g>';
      s += '<text x="100" y="' + (H - 8) + '" font-size="11" fill="#ffffff" opacity="0.55" ' +
           'text-anchor="middle" font-family="sans-serif">' + (c.name || charId) + ' : ' + expr + '</text>';
    }
    s += '</svg>';
    return s;
  }

  /* 後ろ髪：キャラごとのシルエット差 */
  function hairBack(style, c1, c2, H) {
    switch (style) {
      case 'long_soft':   /* レニィ：やわらかい長め */
        return '<path d="M100,26 C52,26 38,68 40,112 L40,206 L60,206 L58,116 C62,96 76,86 100,86 ' +
               'C124,86 138,96 142,116 L140,206 L160,206 L160,112 C162,68 148,26 100,26 Z" fill="' + c2 + '"/>';
      case 'straight':    /* ヒュウ：肩まで直毛 */
        return '<path d="M100,24 C52,24 38,64 38,108 L38,230 L58,230 L56,114 C60,92 76,82 100,82 ' +
               'C124,82 140,92 144,114 L142,230 L162,230 L162,108 C162,64 148,24 100,24 Z" fill="' + c2 + '"/>';
      case 'spiky':       /* ジンパチ：短くツンツン */
        return '<path d="M100,28 C58,28 40,62 40,104 L44,130 L60,112 C60,92 76,82 100,82 ' +
               'C124,82 140,92 140,112 L156,130 L160,104 C160,62 142,28 100,28 Z" fill="' + c2 + '"/>';
      case 'fluffy':      /* ムニ：ふわふわ */
        return '<circle cx="66" cy="62" r="30" fill="' + c2 + '"/><circle cx="134" cy="62" r="30" fill="' + c2 + '"/>' +
               '<circle cx="100" cy="46" r="34" fill="' + c2 + '"/>' +
               '<circle cx="50" cy="94" r="24" fill="' + c2 + '"/><circle cx="150" cy="94" r="24" fill="' + c2 + '"/>';
      case 'ponytail':    /* ゲル：うなじで結ぶ */
        return '<path d="M100,26 C54,26 38,66 40,110 L42,144 L58,122 C58,98 74,86 100,86 ' +
               'C126,86 142,98 142,122 L158,144 L160,110 C162,66 146,26 100,26 Z" fill="' + c2 + '"/>' +
               '<path d="M150,126 C188,150 192,214 172,262 C188,206 172,158 146,142 Z" fill="' + c2 + '"/>';
      case 'gold_long':   /* ネオ：腰までのロング */
        return '<path d="M100,20 C48,20 32,64 34,112 L30,300 L56,300 L52,120 ' +
               'C56,96 74,84 100,84 C126,84 144,96 148,120 L144,300 L170,300 L166,112 ' +
               'C168,64 152,20 100,20 Z" fill="' + c2 + '"/>' +
               '<path d="M34,150 L30,300 L44,300 L46,152 Z M166,150 L170,300 L156,300 L154,152 Z" ' +
               'fill="' + c1 + '" opacity="0.55"/>';
      default:
        return '<circle cx="100" cy="80" r="64" fill="' + c2 + '"/>';
    }
  }

  /* 前髪 */
  function hairFront(style, c1, c2) {
    switch (style) {
      case 'long_soft':
        return '<path d="M44,74 C46,38 68,20 100,20 C132,20 154,38 156,74 ' +
               'C148,54 132,60 116,68 C102,76 84,76 68,66 C58,60 50,62 44,74 Z" fill="' + c1 + '"/>';
      case 'straight':
        return '<path d="M42,72 C42,36 66,18 100,18 C134,18 158,36 158,72 ' +
               'C150,46 128,42 100,42 C72,42 50,46 42,72 Z" fill="' + c1 + '"/>' +
               '<path d="M100,22 L74,76 L100,64 L126,76 Z" fill="' + c1 + '"/>';
      case 'spiky':
        return '<path d="M42,74 C46,42 68,24 100,24 C132,24 154,42 158,74 ' +
               'C146,52 124,46 100,46 C76,46 54,52 42,74 Z" fill="' + c1 + '"/>' +
               '<path d="M54,46 L60,20 L74,42 L86,14 L98,40 L110,16 L122,42 L136,22 L144,48 ' +
               'C126,34 74,34 54,46 Z" fill="' + c1 + '"/>';
      case 'fluffy':
        return '<path d="M40,76 C42,40 66,22 100,22 C134,22 158,40 160,76 ' +
               'C148,52 126,48 100,48 C74,48 52,52 40,76 Z" fill="' + c1 + '"/>' +
               '<circle cx="64" cy="48" r="20" fill="' + c1 + '"/><circle cx="100" cy="36" r="24" fill="' + c1 + '"/>' +
               '<circle cx="136" cy="48" r="20" fill="' + c1 + '"/>';
      case 'ponytail':
        return '<path d="M42,72 C44,38 66,20 100,20 C134,20 156,38 158,72 ' +
               'C146,48 124,44 100,44 C76,44 54,48 42,72 Z" fill="' + c1 + '"/>' +
               '<path d="M100,24 C118,32 130,50 134,74 C120,54 108,46 96,44 Z" fill="' + c1 + '"/>';
      case 'gold_long':
        return '<path d="M38,74 C40,34 64,16 100,16 C136,16 160,34 162,74 ' +
               'C150,46 128,40 100,40 C72,40 50,46 38,74 Z" fill="' + c1 + '"/>' +
               '<path d="M100,18 C72,26 58,48 54,80 L70,54 C80,42 90,36 100,34 Z" fill="' + c1 + '"/>' +
               '<path d="M100,18 C128,26 142,48 146,80 L130,54 C120,42 110,36 100,34 Z" fill="' + c1 + '"/>';
      default:
        return '<path d="M42,74 C44,40 66,22 100,22 C134,22 156,40 158,74 ' +
               'C146,50 124,44 100,44 C76,44 54,50 42,74 Z" fill="' + c1 + '"/>';
    }
  }

  /* 表情：仮絵のため記号的に描く */
  function faceMark(expr, eyeCol, cy) {
    var L = 74, R = 126, y = cy + 4;
    function open(x, sc) {
      sc = sc || 1;
      return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (10 * sc).toFixed(1) +
             '" ry="' + (13 * sc).toFixed(1) + '" fill="#fff"/>' +
             '<circle cx="' + x + '" cy="' + y + '" r="' + (6.4 * sc).toFixed(1) + '" fill="' + eyeCol + '"/>' +
             '<circle cx="' + x + '" cy="' + y + '" r="' + (2.8 * sc).toFixed(1) + '" fill="#1a1a20"/>';
    }
    function closed(x, up) {
      return '<path d="M' + (x - 12) + ',' + y + ' q12,' + (up ? -11 : 11) + ' 24,0" ' +
             'fill="none" stroke="#2a2a32" stroke-width="4" stroke-linecap="round"/>';
    }
    function brow(x, a, b) {
      return '<path d="M' + (x - 14) + ',' + (y - 24 + a) + ' L' + (x + 14) + ',' + (y - 24 + b) +
             '" stroke="#3a3a44" stroke-width="3.4" stroke-linecap="round"/>';
    }
    var m;
    switch (expr) {
      case 'smile':   return closed(L, true) + closed(R, true) +
                             '<path d="M90,' + (y + 32) + ' q10,9 20,0" fill="none" stroke="#8a4a4a" stroke-width="3" stroke-linecap="round"/>';
      case 'sad':     return brow(L, -4, 4) + brow(R, 4, -4) + open(L, .9) + open(R, .9) +
                             '<path d="M92,' + (y + 34) + ' q8,-7 16,0" fill="none" stroke="#8a4a4a" stroke-width="3" stroke-linecap="round"/>';
      case 'angry':   return brow(L, -8, 8) + brow(R, 8, -8) + open(L) + open(R) +
                             '<path d="M88,' + (y + 33) + ' L112,' + (y + 30) + '" stroke="#8a4a4a" stroke-width="3.4" stroke-linecap="round"/>';
      case 'surprise':return open(L, 1.25) + open(R, 1.25) +
                             '<ellipse cx="100" cy="' + (y + 33) + '" rx="7" ry="9" fill="#7a3f3f"/>';
      case 'sleepy':  return closed(L, false) + closed(R, false) +
                             '<path d="M93,' + (y + 33) + ' q7,6 14,-1" fill="none" stroke="#8a4a4a" stroke-width="2.8" stroke-linecap="round"/>';
      case 'proud':   return closed(L, true) + open(R, .95) + brow(L, -6, 2) +
                             '<path d="M88,' + (y + 32) + ' q13,9 24,-3" fill="none" stroke="#8a4a4a" stroke-width="3" stroke-linecap="round"/>';
      case 'hot':     return brow(L, -9, 7) + brow(R, 7, -9) + open(L, 1.1) + open(R, 1.1) +
                             '<path d="M84,' + (y + 28) + ' q16,18 32,0 Z" fill="#7a3f3f"/>';
      case 'cry':     return closed(L, true) + closed(R, true) +
                             '<path d="M' + L + ',' + (y + 10) + ' q-3,20 2,28" stroke="#8fd4f0" stroke-width="4" fill="none" stroke-linecap="round"/>' +
                             '<path d="M' + R + ',' + (y + 10) + ' q3,20 -2,28" stroke="#8fd4f0" stroke-width="4" fill="none" stroke-linecap="round"/>' +
                             '<path d="M86,' + (y + 28) + ' q14,16 28,0 Z" fill="#8a4a4a"/>';
      case 'smirk':   return open(L, .9) + closed(R, true) + brow(R, 2, -6) +
                             '<path d="M86,' + (y + 32) + ' q16,11 26,-4" fill="none" stroke="#8a4a4a" stroke-width="3" stroke-linecap="round"/>';
      case 'pout':    /* ムニ固有：むくれ */
        return brow(L, 3, -3) + brow(R, -3, 3) + open(L, .95) + open(R, .95) +
               '<path d="M90,' + (y + 34) + ' q10,-8 20,0" fill="none" stroke="#8a4a4a" stroke-width="3.4" stroke-linecap="round"/>' +
               '<ellipse cx="66" cy="' + (y + 22) + '" rx="11" ry="8" fill="#f0a0a0" opacity="0.45"/>' +
               '<ellipse cx="134" cy="' + (y + 22) + '" rx="11" ry="8" fill="#f0a0a0" opacity="0.45"/>';
      case 'haughty': /* ネオ固有：見下ろす */
        m = '<path d="M' + (L - 14) + ',' + (y - 3) + ' q14,-9 28,-1" fill="none" stroke="#2a2a32" stroke-width="4" stroke-linecap="round"/>' +
            '<path d="M' + (R - 14) + ',' + (y - 4) + ' q14,-9 28,-1" fill="none" stroke="#2a2a32" stroke-width="4" stroke-linecap="round"/>';
        return brow(L, -7, 1) + brow(R, 1, -7) + m +
               '<path d="M88,' + (y + 32) + ' L112,' + (y + 34) + '" stroke="#8a4a4a" stroke-width="3" stroke-linecap="round"/>';
      case 'quiet':   return open(L, .78) + open(R, .78) + brow(L, -1, 0) + brow(R, 0, -1) +
                             '<path d="M90,' + (y + 32) + ' L110,' + (y + 32) + '" stroke="#8a4a4a" stroke-width="2.8" stroke-linecap="round"/>';
      default:        return brow(L, -4, 1) + brow(R, 1, -4) + open(L) + open(R) +
                             '<path d="M90,' + (y + 32) + ' q10,7 20,0" fill="none" stroke="#8a4a4a" stroke-width="2.8" stroke-linecap="round"/>';
    }
  }

  /* エンジンへ登録 */
  if (window.Art && Art.setSpriteProvider) {
    Art.setSpriteProvider(placeholder);
    Art.setSpriteProvisional(IS_PROVISIONAL);
  }
})();
