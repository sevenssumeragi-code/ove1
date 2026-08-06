/* ============================================================
   backlog.js  ─ バックログ（最大300件・クリックで戻れる）
   ============================================================ */
var Backlog = (function () {
  'use strict';

  var MAX = 300;
  var items = [];   // {who, text, scene, pc, kind}

  function push(who, text, scene, pc, kind) {
    items.push({ who: who || '', text: text, scene: scene, pc: pc, kind: kind || 'line' });
    if (items.length > MAX) items.shift();
  }
  function pushChoice(label) {
    items.push({ who: '', text: '▷　' + label, scene: null, pc: null, kind: 'choice' });
    if (items.length > MAX) items.shift();
  }
  function clear() { items = []; }
  function all() { return items; }

  function open() {
    var body = U.el('div');
    if (!items.length) {
      body.appendChild(U.el('p', { text: 'まだ記録はありません。', class: 'doc-char' }));
    }
    items.slice().reverse().forEach(function (it) {
      var node = U.el('div', {
        class: 'log-item' + (it.kind === 'choice' ? ' choicelog' : ''),
        onclick: function () {
          if (it.scene === null || it.scene === undefined) return;
          UI.closeModal();
          VM.jumpTo(it.scene, it.pc);
        }
      }, [
        it.who ? U.el('div', { class: 'who', text: it.who }) : null,
        U.el('div', { class: 'what', html: U.markup(it.text) })
      ]);
      body.appendChild(node);
    });
    UI.openModal('バックログ', body);
  }

  return { push: push, pushChoice: pushChoice, clear: clear, all: all, open: open };
})();
