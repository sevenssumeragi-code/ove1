/* ============================================================
   state.js  ─ ゲーム状態（周回内 State / 周回をまたぐ Global）
   ============================================================ */
var State = null;

var GameState = (function () {
  'use strict';

  var CHAR_IDS = ['renny', 'hyu', 'jinpachi', 'muni', 'gel', 'shiki'];

  function fresh(name) {
    return {
      playerName: name || 'ソラ',
      aff: { renny: 0, hyu: 0, jinpachi: 0, muni: 0, gel: 0, shiki: 0 },
      flags: {},
      counters: { muniCalls: 0 },
      route: 'common',
      scene: 'common_01',
      pc: 0,
      bg: 'black',
      bgm: null,
      sprites: [],       // [{id, expr, pos}]
      cg: null,
      lastEnding: null
    };
  }

  function begin(name) { State = fresh(name); return State; }

  function addAff(map) {
    if (!State || !map) return;
    for (var k in map) {
      if (!Object.prototype.hasOwnProperty.call(map, k)) continue;
      if (State.aff[k] === undefined) State.aff[k] = 0;
      State.aff[k] = U.clamp(State.aff[k] + map[k], 0, 100);
    }
  }
  function setFlag(f, v) { if (State) State.flags[f] = (v === undefined ? true : v); }
  function hasFlag(f) { return !!(State && State.flags[f]); }
  function aff(id) { return (State && State.aff[id]) || 0; }

  /* 最も好感度の高いキャラ */
  function topChar() {
    var best = null, bv = -1;
    CHAR_IDS.forEach(function (c) { if (aff(c) > bv) { bv = aff(c); best = c; } });
    return best;
  }

  /* --------- 周回をまたぐデータ --------- */
  var Global = {
    read: {},            // 'sceneId#idx' -> 1
    cgs: {},             // cgId -> 1
    endings: {},         // endId -> 1
    grandUnlocked: false,
    grandCleared: false,
    playerName: 'ソラ',
    config: null
  };

  function markRead(scene, idx) { Global.read[scene + '#' + idx] = 1; }
  function isRead(scene, idx) { return !!Global.read[scene + '#' + idx]; }

  function unlockCg(id) {
    if (!Global.cgs[id]) { Global.cgs[id] = 1; Storage.saveGlobal(); return true; }
    return false;
  }
  function hasCg(id) { return !!Global.cgs[id]; }

  function unlockEnding(id) {
    var isNew = !Global.endings[id];
    Global.endings[id] = 1;
    checkGrand();
    Storage.saveGlobal();
    return isNew;
  }

  function checkGrand() {
    var need = ['E01', 'E04', 'E07', 'E10', 'E13', 'E16'];
    var ok = need.every(function (e) { return !!Global.endings[e]; });
    if (ok && !Global.grandUnlocked) { Global.grandUnlocked = true; return true; }
    return false;
  }

  function endingCount() {
    var n = 0;
    for (var k in Global.endings) if (Global.endings[k]) n++;
    return n;
  }
  function cgCount() {
    var n = 0;
    for (var k in Global.cgs) if (Global.cgs[k]) n++;
    return n;
  }
  function readCount() {
    var n = 0;
    for (var k in Global.read) if (Global.read[k]) n++;
    return n;
  }
  function totalLines() {
    var n = 0;
    SCN.each(function (id, sc) { n += sc.lines.length; });
    return n;
  }
  function readRate() {
    var t = totalLines();
    return t ? Math.min(100, Math.round(readCount() / t * 100)) : 0;
  }

  return {
    CHAR_IDS: CHAR_IDS,
    fresh: fresh, begin: begin,
    addAff: addAff, setFlag: setFlag, hasFlag: hasFlag, aff: aff, topChar: topChar,
    Global: Global,
    markRead: markRead, isRead: isRead,
    unlockCg: unlockCg, hasCg: hasCg,
    unlockEnding: unlockEnding, checkGrand: checkGrand,
    endingCount: endingCount, cgCount: cgCount, readRate: readRate,
    get: function () { return State; },
    set: function (s) { State = s; }
  };
})();
