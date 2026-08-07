/* ============================================================
   title.js  ─ タイトル画面 / セーブ・ロード画面
   ============================================================ */
var Title = (function () {
  'use strict';

  function show() {
    VM.halt();
    Audio7.playBgm('sea');
    UI.hideCg();
    UI.clearSprites();
    UI.setChapterTag(null);
    U.hide(U.$('#msgwin')); U.hide(U.$('#ctrlbar')); U.hide(U.$('#choices'));
    U.$('#title-bg').innerHTML = Art.titleBg();
    build();
    U.show(U.$('#title-screen'));
  }
  function hide() { U.hide(U.$('#title-screen')); }

  function build() {
    var menu = U.$('#title-menu');
    U.clear(menu);

    function item(label, fn, cls, disabled) {
      var b = U.el('button', { text: label, class: cls || '' });
      if (disabled) b.disabled = true;
      else b.addEventListener('click', function () { Audio7.se('click'); fn(); });
      menu.appendChild(b);
      return b;
    }

    item('NEW  GAME', newGame);
    if (Storage.hasContinue()) item('CONTINUE', continueGame);
    item('LOAD', function () { openSlots('load'); });
    item('GALLERY', Gallery.openCg);
    item('SCENE  REPLAY', Gallery.openRecall, '', GameState.endingCount() < 6);
    item('ENDINGS', Gallery.openEndings);
    item('CHARACTERS', Gallery.openDocs);
    item('CONFIG', Config.open);
    if (GameState.Global.grandUnlocked) item('GRAND  ROUTE', startGrand, 'grand');

    var st = U.$('#title-stat');
    st.innerHTML =
      '既読率 ' + GameState.readRate() + '%　／　END ' + GameState.endingCount() + ' / ' + ENDINGS.length +
      '　／　CG ' + GameState.cgCount() + ' / ' + Object.keys(CG_INFO).length +
      (GameState.Global.grandUnlocked ? '<br><span style="color:#ffd9a0">── GRAND ROUTE 解放済 ──</span>' : '');
  }

  function newGame() {
    Audio7.resume();
    var body = U.el('div');
    body.appendChild(U.el('p', {
      style: 'font-size:15px;line-height:2;margin-bottom:18px;',
      html: '主人公の名前を決めてください。<br><span style="font-size:12px;color:#9fb0c2">' +
            '（未入力なら「ソラ」になります。あとからコンフィグで変更できます）</span>'
    }));
    var inp = U.el('input', { type: 'text', value: GameState.Global.playerName || 'ソラ', maxlength: '8' });
    inp.style.cssText = 'font-family:inherit;font-size:19px;padding:10px 14px;width:240px;' +
      'background:rgba(0,0,0,.45);color:#eef3f8;border:1px solid rgba(111,208,255,.45);border-radius:6px;';
    var go = U.el('button', { class: 'go', text: 'はじめる', style: 'margin-left:14px;' });
    go.style.cssText = 'font-family:inherit;font-size:14px;letter-spacing:.22em;padding:11px 26px;margin-left:14px;' +
      'cursor:pointer;color:#eef3f8;background:none;border:1px solid rgba(111,208,255,.45);border-radius:6px;';
    go.addEventListener('click', function () {
      var nm = (inp.value || '').trim().slice(0, 8) || 'ソラ';
      GameState.Global.playerName = nm;
      Storage.saveGlobal();
      UI.closeModal();
      hide();
      Backlog.clear();
      GameState.begin(nm);
      Game.enterGame();
      VM.start('common_01', 0);
    });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') go.click(); });
    body.appendChild(U.el('div', { style: 'display:flex;align-items:center;flex-wrap:wrap;' }, [inp, go]));
    UI.openModal('NEW GAME', body);
    setTimeout(function () { inp.focus(); inp.select(); }, 60);
  }

  function continueGame() {
    var snap = Storage.latestAuto();
    if (!snap) return;
    applySnapshot(snap);
  }

  function startGrand() {
    Audio7.resume();
    hide();
    Backlog.clear();
    var S = GameState.begin(GameState.Global.playerName);
    S.route = 'grand';
    /* グランドルートは全真相フラグと十分な好感度を持った状態から始まる */
    ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].forEach(function (f) { GameState.setFlag(f); });
    GameState.CHAR_IDS.forEach(function (c) { S.aff[c] = 85; });
    Game.enterGame();
    VM.start('grand_01', 0);
  }

  function applySnapshot(snap) {
    hide();
    Backlog.clear();
    GameState.set(U.clone(snap.state));
    Game.enterGame();
    VM.restoreVisual(snap.state.scene, snap.state.pc);
    VM.setRunning(true);
    VM.start(snap.state.scene, snap.state.pc);
  }

  /* ---------- セーブ/ロード画面 ---------- */
  function openSlots(mode) {
    var body = U.el('div');
    body.appendChild(U.el('p', {
      style: 'font-size:12px;color:#9fb0c2;letter-spacing:.12em;margin-bottom:14px;',
      text: mode === 'save' ? 'スロットを選ぶと、その位置に上書き保存します。' :
                              'スロットを選ぶと、その地点から再開します。'
    }));
    var grid = U.el('div', { class: 'slot-grid' });

    function cell(key, data, labelText, cls) {
      var thumb = U.el('div', { class: 'thumb' });
      if (data) thumb.style.backgroundImage = Art.bg(data.bg || 'black');
      var c = U.el('div', { class: 'slot ' + (data ? '' : 'empty') + ' ' + (cls || '') }, [
        thumb,
        U.el('div', { class: 'meta' }, [
          U.el('div', { class: 'no', text: labelText }),
          U.el('div', { class: 'ti', text: data ? (data.chapter ? data.chapter + '　' + data.title : data.title) : '- NO DATA -' }),
          U.el('div', { class: 'dt', text: data ? U.stamp(data.time) : '' })
        ])
      ]);
      c.addEventListener('click', function () {
        Audio7.se('click');
        if (mode === 'save') {
          if (key === 'auto' || key === 'autoChoice') { UI.toast('オートセーブ枠には保存できません'); return; }
          Storage.save(key);
          UI.toast('SAVE：' + labelText);
          UI.closeModal();
        } else {
          if (!data) { UI.toast('データがありません'); return; }
          UI.closeModal();
          applySnapshot(data);
        }
      });
      return c;
    }

    if (mode === 'load') {
      var a = Storage.load('auto');
      var b = Storage.load('autoChoice');
      grid.appendChild(cell('auto', a, 'AUTO SAVE', 'auto'));
      grid.appendChild(cell('autoChoice', b, 'AUTO（選択肢前）', 'auto'));
    }
    Storage.list().forEach(function (s) {
      grid.appendChild(cell(s.id, s.data, 'SLOT ' + (s.id + 1 < 10 ? '0' : '') + (s.id + 1)));
    });
    body.appendChild(grid);
    UI.openModal(mode === 'save' ? 'セーブ' : 'ロード', body);
  }

  return { show: show, hide: hide, openSlots: openSlots, build: build, applySnapshot: applySnapshot };
})();
