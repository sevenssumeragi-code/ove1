/* ============================================================
   game.js  ─ 起動と全体制御
   ============================================================ */
var Game = (function () {
  'use strict';

  var inGame = false;

  function boot() {
    UI.init();
    Storage.loadGlobal();
    Config.load();
    bindInput();
    Title.show();
    /* 起動直後にAudioContextを用意（最初のクリックで解禁される） */
    document.addEventListener('click', function once() {
      Audio7.resume();
      document.removeEventListener('click', once);
    });
    console.log('潮鳴りのアーカイヴ ─ シーン数:', SCN.count());
  }

  function enterGame() {
    inGame = true;
    Title.hide();
    UI.showWindow();
  }

  function toTitle() {
    inGame = false;
    VM.halt();
    Title.show();
  }

  /* ---------- エンディング処理 ---------- */
  function doEnding(id) {
    var end = null;
    ENDINGS.forEach(function (e) { if (e.id === id) end = e; });
    if (!end) { toTitle(); return; }

    var S = GameState.get();
    if (S && S.recall) {                       /* 回想中は記録せずタイトルへ */
      UI.hideWindow();
      U.hide(U.$('#choices'));
      UI.toast('回想を終了しました');
      toTitle();
      return;
    }
    var isNew = GameState.unlockEnding(id);
    var grandJustUnlocked = GameState.Global.grandUnlocked && id !== 'E19';
    if (id === 'E19') { GameState.Global.grandCleared = true; Storage.saveGlobal(); }

    Audio7.playBgm(end.kind === 'BAD' ? 'badbgm' : (end.kind === 'GRAND' ? 'truebgm' : 'hope'));
    UI.hideWindow();
    U.hide(U.$('#choices'));

    UI.endingCard(end, isNew, function () {
      if (grandJustUnlocked && isNew) {
        var need = ['E01', 'E04', 'E07', 'E10', 'E13', 'E16'];
        var all = need.every(function (n) { return !!GameState.Global.endings[n]; });
        if (all) UI.toast('── GRAND ROUTE が解放されました ──');
      }
      toTitle();
    });
  }

  /* ---------- 入力 ---------- */
  function bindInput() {
    var stage = U.$('#stage');
    var msgwin = U.$('#msgwin');

    function clickAdvance(e) {
      if (!inGame) return;
      if (UI.modalOpen()) return;
      if (UI.isWindowHidden()) { UI.showWindow(); return; }
      VM.advance();
    }
    stage.addEventListener('click', clickAdvance);
    msgwin.addEventListener('click', clickAdvance);

    /* 右クリックでウィンドウ非表示 */
    U.$('#app').addEventListener('contextmenu', function (e) {
      if (!inGame || UI.modalOpen()) return;
      e.preventDefault();
      UI.toggleWindow();
    });

    /* ホイール上でバックログ */
    U.$('#app').addEventListener('wheel', function (e) {
      if (!inGame || UI.modalOpen()) return;
      if (e.deltaY < -20) Backlog.open();
    }, { passive: true });

    /* コントロールバー */
    U.$('#ctrlbar').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button') : null;
      if (!b) return;
      e.stopPropagation();
      Audio7.se('click');
      act(b.dataset.act);
    });

    document.addEventListener('keydown', function (e) {
      if (UI.modalOpen()) {
        if (e.key === 'Escape') UI.closeModal();
        return;
      }
      if (!inGame) return;
      switch (e.key) {
        case 'Enter': case ' ': e.preventDefault(); VM.advance(); break;
        case 'Control': VM.startSkip(); break;
        case 'a': case 'A': VM.toggleAuto(); break;
        case 'l': case 'L': Backlog.open(); break;
        case 's': case 'S': Title.openSlots('save'); break;
        case 'Escape': UI.toggleWindow(); break;
      }
    });
    document.addEventListener('keyup', function (e) {
      if (e.key === 'Control') VM.stopSkip();
    });
  }

  function act(a) {
    switch (a) {
      case 'auto': VM.toggleAuto(); break;
      case 'skip': VM.toggleSkip(); break;
      case 'log': Backlog.open(); break;
      case 'save': Title.openSlots('save'); break;
      case 'load': Title.openSlots('load'); break;
      case 'config': Config.open(); break;
      case 'hide': UI.hideWindow(); break;
      case 'title':
        if (confirm('タイトル画面に戻りますか？\n（進行状況はオートセーブされています）')) {
          Storage.autoSave();
          toTitle();
        }
        break;
    }
  }

  return { boot: boot, enterGame: enterGame, toTitle: toTitle, doEnding: doEnding, act: act };
})();

document.addEventListener('DOMContentLoaded', function () { Game.boot(); });
