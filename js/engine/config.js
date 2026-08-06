/* ============================================================
   config.js  ─ コンフィグ
   ============================================================ */
var Config = (function () {
  'use strict';

  var DEF = {
    textSpeed: 2,      // 0=瞬間 1=速 2=標準 3=遅
    autoSpeed: 2,      // 0..4
    skipMode: 'read',  // 'read' | 'all'
    skipSpeed: 1,      // 0..2
    bgmVol: 50,
    seVol: 60,
    sound: true,
    effects: true,
    markRead: true,
    winAlpha: 78,
    fontSize: 1        // 0=小 1=中 2=大
  };

  var cfg = U.clone(DEF);

  function get(k) { return cfg[k]; }
  function set(k, v) {
    cfg[k] = v;
    apply();
    GameState.Global.config = U.clone(cfg);
    Storage.saveGlobal();
  }
  function load() {
    var c = GameState.Global.config;
    if (c) for (var k in DEF) if (c[k] !== undefined) cfg[k] = c[k];
    apply();
  }
  function apply() {
    Audio7.setVol('bgm', cfg.bgmVol / 100);
    Audio7.setVol('se', cfg.seVol / 100);
    Audio7.setEnabled(cfg.sound);
    UI.applyConfigVisuals();
  }

  /* ---------- UI ---------- */
  function row(label, ctl) {
    return U.el('div', { class: 'cfg-row' }, [U.el('label', { text: label }), U.el('div', { class: 'ctl' }, ctl)]);
  }
  function seg(key, opts) {
    var wrap = U.el('div', { class: 'seg' });
    opts.forEach(function (o) {
      var b = U.el('button', { text: o.t, class: (cfg[key] === o.v ? 'on' : '') });
      b.addEventListener('click', function () {
        set(key, o.v);
        U.$$('button', wrap).forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        Audio7.se('click');
      });
      wrap.appendChild(b);
    });
    return wrap;
  }
  function slider(key, min, max) {
    var val = U.el('span', { class: 'val', text: String(cfg[key]) });
    var inp = U.el('input', { type: 'range', min: min, max: max, value: cfg[key] });
    inp.addEventListener('input', function () {
      set(key, parseInt(inp.value, 10));
      val.textContent = inp.value;
    });
    return [inp, val];
  }

  function open() {
    var body = U.el('div');

    body.appendChild(row('文字表示速度', [seg('textSpeed', [
      { t: '瞬間', v: 0 }, { t: '速い', v: 1 }, { t: '標準', v: 2 }, { t: '遅い', v: 3 }])]));

    body.appendChild(row('オート速度', [seg('autoSpeed', [
      { t: '最速', v: 0 }, { t: '速', v: 1 }, { t: '標準', v: 2 }, { t: '遅', v: 3 }, { t: '最遅', v: 4 }])]));

    body.appendChild(row('スキップ対象', [seg('skipMode', [
      { t: '既読のみ', v: 'read' }, { t: 'すべて', v: 'all' }])]));

    body.appendChild(row('スキップ速度', [seg('skipSpeed', [
      { t: '最速', v: 0 }, { t: '標準', v: 1 }, { t: 'ゆっくり', v: 2 }])]));

    body.appendChild(row('BGM音量', slider('bgmVol', 0, 100)));
    body.appendChild(row('効果音音量', slider('seVol', 0, 100)));

    body.appendChild(row('サウンド', [seg('sound', [{ t: 'ON', v: true }, { t: 'OFF', v: false }])]));
    body.appendChild(row('画面演出（振動・閃光）', [seg('effects', [{ t: 'ON', v: true }, { t: 'OFF', v: false }])]));
    body.appendChild(row('既読テキストの色分け', [seg('markRead', [{ t: 'ON', v: true }, { t: 'OFF', v: false }])]));

    body.appendChild(row('ウィンドウ不透明度', slider('winAlpha', 20, 100)));
    body.appendChild(row('文字サイズ', [seg('fontSize', [{ t: '小', v: 0 }, { t: '中', v: 1 }, { t: '大', v: 2 }])]));

    var nameInput = U.el('input', { type: 'text', value: GameState.Global.playerName, maxlength: '8' });
    var nameBtn = U.el('button', { text: '変更', class: '' });
    nameBtn.className = 'seg';
    var nb = U.el('div', { class: 'seg' }, [U.el('button', { text: '決定', onclick: function () {
      var v = (nameInput.value || '').trim().slice(0, 8) || 'ソラ';
      GameState.Global.playerName = v;
      var S = GameState.get();
      if (S) S.playerName = v;
      Storage.saveGlobal();
      UI.toast('主人公の名前を「' + v + '」にしました');
    } })]);
    body.appendChild(row('主人公の名前', [nameInput, nb]));

    var wipe = U.el('button', { class: 'danger', text: 'すべてのデータを消去' });
    wipe.addEventListener('click', function () {
      if (wipe.dataset.armed === '1') {
        Storage.wipeAll();
        UI.closeModal();
        UI.toast('全データを消去しました');
        Title.show();
      } else {
        wipe.dataset.armed = '1';
        wipe.textContent = '本当に消去しますか？（もう一度押す）';
        setTimeout(function () { wipe.dataset.armed = '0'; wipe.textContent = 'すべてのデータを消去'; }, 5000);
      }
    });
    body.appendChild(wipe);

    if (!Storage.available) {
      body.appendChild(U.el('p', {
        class: 'doc-char',
        text: '※このブラウザではセーブデータを永続保存できません（localStorage 無効）。セッション中のみ保持されます。'
      }));
    }

    UI.openModal('コンフィグ', body);
  }

  return { get: get, set: set, load: load, apply: apply, open: open, DEF: DEF };
})();
