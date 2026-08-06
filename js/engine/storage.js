/* ============================================================
   storage.js  ─ localStorage / セーブスロット / オートセーブ
   ============================================================ */
var Storage = (function () {
  'use strict';

  var PREFIX = 'shiomi.';
  var SLOTS = 20;
  var mem = {};                // localStorageが使えない環境のフォールバック
  var useLS = (function () {
    try {
      window.localStorage.setItem(PREFIX + '__t', '1');
      window.localStorage.removeItem(PREFIX + '__t');
      return true;
    } catch (e) { return false; }
  })();

  function raw(k) {
    try { return useLS ? window.localStorage.getItem(PREFIX + k) : (mem[k] || null); }
    catch (e) { return mem[k] || null; }
  }
  function put(k, v) {
    try { if (useLS) window.localStorage.setItem(PREFIX + k, v); else mem[k] = v; }
    catch (e) { mem[k] = v; }
  }
  function del(k) {
    try { if (useLS) window.localStorage.removeItem(PREFIX + k); else delete mem[k]; }
    catch (e) { delete mem[k]; }
  }

  function readJson(k, fallback) {
    var s = raw(k);
    if (!s) return fallback;
    try { return JSON.parse(s); } catch (e) { return fallback; }
  }

  /* ---------- グローバル進行 ---------- */
  function saveGlobal() {
    var G = GameState.Global;
    put('global', JSON.stringify({
      read: G.read, cgs: G.cgs, endings: G.endings,
      grandUnlocked: G.grandUnlocked, grandCleared: G.grandCleared,
      playerName: G.playerName, config: G.config
    }));
  }
  function loadGlobal() {
    var d = readJson('global', null);
    if (!d) return false;
    var G = GameState.Global;
    G.read = d.read || {};
    G.cgs = d.cgs || {};
    G.endings = d.endings || {};
    G.grandUnlocked = !!d.grandUnlocked;
    G.grandCleared = !!d.grandCleared;
    G.playerName = d.playerName || 'ソラ';
    G.config = d.config || null;
    return true;
  }

  /* ---------- セーブスロット ---------- */
  function snapshot(label) {
    var S = GameState.get();
    if (!S) return null;
    var sc = SCN.get(S.scene);
    return {
      state: U.clone(S),
      title: (sc && sc.title) || S.scene,
      chapter: (sc && sc.chapter) || '',
      label: label || '',
      time: Date.now(),
      bg: S.bg
    };
  }

  function save(slot, label) {
    var snap = snapshot(label);
    if (!snap) return false;
    put('slot.' + slot, JSON.stringify(snap));
    return true;
  }
  function load(slot) { return readJson('slot.' + slot, null); }
  function erase(slot) { del('slot.' + slot); }

  function list() {
    var out = [];
    for (var i = 0; i < SLOTS; i++) out.push({ id: i, data: load(i) });
    return out;
  }

  function autoSave() { save('auto'); }
  function autoSaveChoice() { save('autoChoice'); }
  function hasContinue() { return !!(load('auto') || load('autoChoice')); }
  function latestAuto() {
    var a = load('auto'), b = load('autoChoice');
    if (!a) return b;
    if (!b) return a;
    return (a.time >= b.time) ? a : b;
  }

  function wipeAll() {
    for (var i = 0; i < SLOTS; i++) del('slot.' + i);
    del('slot.auto'); del('slot.autoChoice'); del('global');
    var G = GameState.Global;
    G.read = {}; G.cgs = {}; G.endings = {};
    G.grandUnlocked = false; G.grandCleared = false; G.config = null;
  }

  return {
    SLOTS: SLOTS,
    saveGlobal: saveGlobal, loadGlobal: loadGlobal,
    save: save, load: load, erase: erase, list: list,
    autoSave: autoSave, autoSaveChoice: autoSaveChoice,
    hasContinue: hasContinue, latestAuto: latestAuto,
    wipeAll: wipeAll,
    available: useLS
  };
})();
