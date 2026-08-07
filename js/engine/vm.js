/* ============================================================
   vm.js  ─ シナリオ実行VM
   ============================================================ */
var VM = (function () {
  'use strict';

  var running = false;
  var waitingInput = false;
  var autoMode = false, autoTimer = null;
  var skipping = false, skipTimer = null;
  var recentSpeakers = [];      // 立ち絵の自動配置管理

  var AUTO_MS = { 0: 900, 1: 1400, 2: 2000, 3: 2800, 4: 3800 };
  var SKIP_MS = { 0: 12, 1: 30, 2: 60 };

  /* ---------------- 起動 ---------------- */
  function start(sceneId, pc) {
    var S = GameState.get();
    S.scene = sceneId;
    S.pc = pc || 0;
    running = true;
    var sc = SCN.get(sceneId);
    if (!sc) { console.error('未定義シーン: ' + sceneId); return; }
    UI.setChapterTag((S.recall ? '回想　│　' : '') + (sc.chapter || '') + (sc.title ? '　│　' + sc.title : ''));
    if (!S.recall) Storage.autoSave();
    step();
  }

  function jumpTo(sceneId, pc) {
    stopAuto(); stopSkip();
    Game.enterGame();
    var S = GameState.get();
    S.scene = sceneId; S.pc = pc || 0;
    restoreVisual(sceneId, pc || 0);
    running = true;
    step();
  }

  /* バックログから戻ったときに、その地点までの背景/立ち絵を再現する */
  function restoreVisual(sceneId, pc) {
    var sc = SCN.get(sceneId);
    if (!sc) return;
    var bg = null, bgm = null, cast = [], cg = null;
    for (var i = 0; i < pc && i < sc.lines.length; i++) {
      var L = sc.lines[i];
      if (!L) continue;
      if (L.bg) bg = L.bg;
      if (L.bgm !== undefined) bgm = L.bgm;
      if (L.cg) cg = L.cg;
      if (L.hide) { cast = []; cg = null; }
      if (L.c) cast = castAdd(cast, L.c, L.e);
    }
    if (bg) UI.setBg(bg, true);
    if (bgm !== undefined && bgm !== null) Audio7.playBgm(bgm);
    recentSpeakers = cast.map(function (c) { return c.id; });
    UI.renderSprites(cast, null);
    if (cg) UI.showCg(cg); else UI.hideCg();
  }

  /* ---------------- 立ち絵の自動配置 ---------------- */
  function castAdd(cast, id, expr) {
    var c = (window.CHARS || {})[id];
    if (!c || c.noSprite) return cast;
    var found = null;
    cast.forEach(function (s) { if (s.id === id) found = s; });
    if (found) { if (expr) found.expr = expr; return cast; }
    var POS = ['center', 'left', 'right'];
    if (cast.length === 0) {
      cast.push({ id: id, expr: expr || 'normal', pos: 'center' });
    } else if (cast.length === 1) {
      cast[0].pos = 'left';
      cast.push({ id: id, expr: expr || 'normal', pos: 'right' });
    } else if (cast.length === 2) {
      cast.push({ id: id, expr: expr || 'normal', pos: 'center' });
      cast[0].pos = 'left'; cast[1].pos = 'right';
    } else {
      /* 最も古い話者を差し替える */
      var victim = 0;
      for (var i = 0; i < cast.length; i++) {
        if (recentSpeakers.indexOf(cast[i].id) < 0) { victim = i; break; }
      }
      cast[victim] = { id: id, expr: expr || 'normal', pos: cast[victim].pos };
    }
    return cast;
  }

  /* ---------------- 1行実行 ---------------- */
  function step() {
    if (!running) return;
    var S = GameState.get();
    var sc = SCN.get(S.scene);
    if (!sc) { running = false; return; }

    /* シーン終端 */
    if (S.pc >= sc.lines.length) {
      /* 回想モードは1シーンで終了する */
      if (S.recall) { running = false; UI.toast('回想を終了しました'); Game.toTitle(); return; }
      if (sc.next) { stopSkipIfChoiceless(); start(sc.next, 0); }
      else { running = false; Game.toTitle(); }
      return;
    }

    var L = sc.lines[S.pc];
    if (!L) { S.pc++; return step(); }

    /* --- 非表示系コマンドは連続処理 --- */
    if (L.label !== undefined && Object.keys(L).length === 1) { S.pc++; return step(); }

    if (L.bg) UI.setBg(L.bg);
    if (L.bgm !== undefined) { if (L.bgm) Audio7.playBgm(L.bgm); else Audio7.stopBgm(); S.bgm = L.bgm; }
    if (L.sfx) Audio7.se(L.sfx);
    if (L.aff) GameState.addAff(L.aff);
    if (L.flag) GameState.setFlag(L.flag);
    if (L.unflag) { delete GameState.get().flags[L.unflag]; }
    if (L.count) { for (var k in L.count) S.counters[k] = (S.counters[k] || 0) + L.count[k]; }
    if (L.shake && Config.get('effects') && !skipping) UI.shake();
    if (L.flash && Config.get('effects') && !skipping) UI.flash(L.flash);
    if (L.hide) { S.sprites = []; recentSpeakers = []; UI.clearSprites(); UI.hideCg(); S.cg = null; }
    if (L.cg) {
      var isNew = GameState.unlockCg(L.cg);
      UI.showCg(L.cg);
      S.cg = L.cg;
      if (isNew) UI.toast('CG獲得：' + (CG_INFO[L.cg] ? CG_INFO[L.cg].name : L.cg));
    }
    if (L.call) {
      var r = L.call(S, GameState);
      if (typeof r === 'string') { S.pc = 0; return start(r, 0); }
    }
    if (L.end) { running = false; return Game.doEnding(L.end); }

    if (L.jump) { stopSkipIfChoiceless(); return start(L.jump, 0); }

    if (L.goto !== undefined && L.choice === undefined && L.if === undefined) {
      var t = sc.labels[L.goto];
      S.pc = (t === undefined) ? sc.lines.length : t;
      return step();
    }

    if (L.if !== undefined) {
      var pass = false;
      try { pass = !!L.if(S, GameState); } catch (e) { pass = false; }
      var target = pass ? L.goto : L.else;
      if (target !== undefined && target !== null) {
        var ti = sc.labels[target];
        S.pc = (ti === undefined) ? S.pc + 1 : ti;
      } else {
        S.pc++;
      }
      return step();
    }

    if (L.choice) {
      stopAuto(); stopSkip();
      if (!S.recall) Storage.autoSaveChoice();
      var opts = L.choice.map(function (o) {
        var locked = false;
        if (o.cond) { try { locked = !o.cond(S, GameState); } catch (e) { locked = true; } }
        return { t: o.t, note: o.note, locked: locked };
      });
      waitingInput = false;
      UI.showChoices(opts, function (idx) {
        var pick = L.choice[idx];
        if (pick.set) {
          if (pick.set.aff) GameState.addAff(pick.set.aff);
          if (pick.set.flag) GameState.setFlag(pick.set.flag);
          if (pick.set.flags) pick.set.flags.forEach(function (f) { GameState.setFlag(f); });
          if (pick.set.count) for (var kk in pick.set.count) S.counters[kk] = (S.counters[kk] || 0) + pick.set.count[kk];
        }
        if (pick.call) pick.call(S, GameState);
        if (pick.jump) { return start(pick.jump, 0); }
        if (pick.end) { running = false; return Game.doEnding(pick.end); }
        if (pick.goto !== undefined) {
          var gi = sc.labels[pick.goto];
          S.pc = (gi === undefined) ? sc.lines.length : gi;
        } else {
          S.pc++;
        }
        step();
      });
      return;
    }

    if (L.wait) {
      S.pc++;
      running = true;
      setTimeout(function () { step(); }, skipping ? 0 : L.wait);
      return;
    }

    if (L.chapterCard) {
      S.pc++;
      /* スキップ中・オート中は章タイトル演出を待たない */
      if (skipping) return step();
      UI.hideWindow();
      UI.chapterCard(L.chapterCard.sub, L.chapterCard.main, function () {
        UI.showWindow();
        step();
      });
      return;
    }

    /* --- テキスト表示 --- */
    if (L.t !== undefined) {
      var speaker = null, dispName = '', color = '';
      if (L.c) {
        var ch = (window.CHARS || {})[L.c];
        speaker = L.c;
        dispName = ch ? ch.name : L.c;
        color = ch ? ch.color : '';
        S.sprites = castAdd(S.sprites || [], L.c, L.e);
        recentSpeakers = [L.c].concat(recentSpeakers.filter(function (x) { return x !== L.c; })).slice(0, 3);
        UI.renderSprites(S.sprites, L.c);
      } else {
        UI.renderSprites(S.sprites || [], null);
      }
      /* n が指定されていれば、表示名はそちらを優先する */
      if (L.n !== undefined) { dispName = expand(L.n); if (!L.c) color = ''; }
      UI.setName(dispName, color);

      var wasRead = GameState.isRead(S.scene, S.pc);
      GameState.markRead(S.scene, S.pc);
      var body = expand(L.t);
      Backlog.push(dispName, body, S.scene, S.pc);

      var doSkip = skipping && (Config.get('skipMode') === 'all' || wasRead);
      UI.say(body, { instant: doSkip, read: wasRead }, null);

      S.pc++;
      waitingInput = true;

      if (doSkip) {
        skipTimer = setTimeout(function () {
          if (skipping) { waitingInput = false; step(); }
        }, SKIP_MS[Config.get('skipSpeed')]);
      } else if (skipping) {
        /* 未読に到達したらスキップ解除 */
        stopSkip();
      }
      if (autoMode && !doSkip) {
        autoTimer = setTimeout(function () {
          if (autoMode && waitingInput) { advance(true); }
        }, AUTO_MS[Config.get('autoSpeed')] + body.length * 28);
      }
      return;
    }

    /* 何もない行 */
    S.pc++;
    step();
  }

  /* {name} などの置換 */
  function expand(t) {
    var S = GameState.get();
    return String(t).replace(/\{name\}/g, S.playerName);
  }

  /* ---------------- 入力 ---------------- */
  function advance(fromAuto) {
    if (!running) return;
    if (UI.modalOpen()) return;
    if (UI.isTyping() && !fromAuto) { UI.finishTyping(); return; }
    if (!waitingInput) return;
    waitingInput = false;
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
    step();
  }

  /* ---------------- オート / スキップ ---------------- */
  function toggleAuto() {
    autoMode = !autoMode;
    UI.setCtrlActive('auto', autoMode);
    if (autoMode) { stopSkip(); if (waitingInput) advance(true); }
    else if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
  }
  function stopAuto() {
    autoMode = false; UI.setCtrlActive('auto', false);
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
  }
  function startSkip() {
    if (skipping) return;
    skipping = true; stopAuto();
    UI.setSkipping(true); UI.setCtrlActive('skip', true);
    if (waitingInput) { waitingInput = false; step(); }
  }
  function stopSkip() {
    skipping = false;
    if (skipTimer) { clearTimeout(skipTimer); skipTimer = null; }
    UI.setSkipping(false); UI.setCtrlActive('skip', false);
  }
  function toggleSkip() { skipping ? stopSkip() : startSkip(); }
  function stopSkipIfChoiceless() { /* シーン跨ぎではスキップを維持する */ }

  function halt() { running = false; stopAuto(); stopSkip(); UI.stopTyping(); }
  function isRunning() { return running; }

  return {
    start: start, step: step, advance: advance, jumpTo: jumpTo,
    toggleAuto: toggleAuto, toggleSkip: toggleSkip, startSkip: startSkip, stopSkip: stopSkip,
    stopAuto: stopAuto, halt: halt, isRunning: isRunning,
    restoreVisual: restoreVisual,
    setRunning: function (v) { running = v; }
  };
})();
