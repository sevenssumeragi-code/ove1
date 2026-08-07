/* ============================================================
   ui.js  ─ 画面表示（メッセージ窓・立ち絵・背景・選択肢・モーダル）
   ============================================================ */
var UI = (function () {
  'use strict';

  var msgwin, msgtext, namebox, nameboxText, nextmark, choicesEl,
      bgA, bgB, charsEl, cgLayer, flashEl, stage, ctrlbar, chapterTag, skipTag,
      modal, modalTitle, modalBody, toastEl;
  var bgFront = 'a';
  var typing = null;         // {html, len, shown, timer, done}
  var windowHidden = false;

  function init() {
    stage = U.$('#stage');
    bgA = U.$('#bg-a'); bgB = U.$('#bg-b');
    charsEl = U.$('#chars'); cgLayer = U.$('#cg-layer'); flashEl = U.$('#flash');
    msgwin = U.$('#msgwin'); msgtext = U.$('#msgtext');
    namebox = U.$('#namebox'); nameboxText = U.$('#namebox-text');
    nextmark = U.$('#nextmark'); choicesEl = U.$('#choices');
    ctrlbar = U.$('#ctrlbar'); chapterTag = U.$('#chaptertag'); skipTag = U.$('#skipping');
    modal = U.$('#modal'); modalTitle = U.$('#modal-title'); modalBody = U.$('#modal-body');
    toastEl = U.$('#toast');

    U.$('#modal-close').addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  }

  /* ---------- 背景 ---------- */
  function setBg(id, instant) {
    var front = (bgFront === 'a') ? bgA : bgB;
    var back = (bgFront === 'a') ? bgB : bgA;
    back.style.backgroundImage = Art.bg(id);
    if (instant) {
      back.style.transition = 'none';
      /* 強制リフロー */
      void back.offsetWidth;
    }
    back.classList.add('on');
    front.classList.remove('on');
    if (instant) setTimeout(function () { back.style.transition = ''; }, 30);
    bgFront = (bgFront === 'a') ? 'b' : 'a';
  }

  /* ---------- 立ち絵 ---------- */
  function renderSprites(list, speakerId) {
    var want = {}, present = {};
    (list || []).forEach(function (s) { want[s.id] = s; present[s.id] = 1; });

    /* 消す */
    U.$$('.sprite', charsEl).forEach(function (n) {
      if (!want[n.dataset.cid]) {
        n.classList.remove('on');
        setTimeout(function () { if (n.parentNode) n.parentNode.removeChild(n); }, 460);
      }
    });
    /* 追加・更新 */
    (list || []).forEach(function (s) {
      var node = charsEl.querySelector('.sprite[data-cid="' + s.id + '"]');
      if (!node) {
        node = U.el('div', { class: 'sprite pos-' + (s.pos || 'center') });
        node.dataset.cid = s.id;
        node.dataset.expr = '';
        charsEl.appendChild(node);
        setTimeout(function () { node.classList.add('on'); }, 20);
      }
      node.className = 'sprite pos-' + (s.pos || 'center') + ' on';
      if (node.dataset.expr !== (s.expr || 'normal')) {
        node.innerHTML = Art.sprite(s.id, s.expr || 'normal');
        node.dataset.expr = s.expr || 'normal';
      }
      if (speakerId && present[speakerId] && s.id !== speakerId) node.classList.add('dim');
    });
  }

  function clearSprites() {
    U.$$('.sprite', charsEl).forEach(function (n) {
      n.classList.remove('on');
      setTimeout(function () { if (n.parentNode) n.parentNode.removeChild(n); }, 460);
    });
  }

  /* ---------- CG ---------- */
  function showCg(id) {
    var s = Art.cg(id);
    if (!s) return;
    cgLayer.innerHTML = s;
    cgLayer.classList.add('on');
  }
  function hideCg() {
    cgLayer.classList.remove('on');
    setTimeout(function () { if (!cgLayer.classList.contains('on')) cgLayer.innerHTML = ''; }, 820);
  }

  /* ---------- 効果 ---------- */
  function flash(color, ms) {
    flashEl.style.background = color || '#fff';
    flashEl.style.opacity = '0.85';
    setTimeout(function () { flashEl.style.opacity = '0'; }, ms || 120);
  }
  function shake() {
    stage.classList.remove('shake');
    void stage.offsetWidth;
    stage.classList.add('shake');
    setTimeout(function () { stage.classList.remove('shake'); }, 500);
  }

  /* ---------- メッセージ ---------- */
  var SPEED = { 0: 0, 1: 8, 2: 18, 3: 34 };   // ms/文字

  function setName(name, color) {
    if (!name) { namebox.classList.add('empty'); nameboxText.textContent = ''; return; }
    namebox.classList.remove('empty');
    nameboxText.textContent = name;
    nameboxText.style.color = color || '';
  }

  function say(text, opts, onDone) {
    opts = opts || {};
    stopTyping();
    var html = U.markup(text);
    if (opts.read && Config.get('markRead')) html = '<span class="rd">' + html + '</span>';
    nextmark.classList.remove('on');
    var speed = SPEED[Config.get('textSpeed')];
    if (opts.instant || speed === 0) {
      msgtext.innerHTML = html;
      typing = null;
      nextmark.classList.add('on');
      if (onDone) onDone();
      return;
    }
    var total = U.visibleLen(html), shown = 0;
    msgtext.innerHTML = '';
    typing = {
      html: html, total: total, done: false,
      finish: function () {
        msgtext.innerHTML = html;
        typing.done = true;
        clearInterval(typing.timer);
        nextmark.classList.add('on');
        if (onDone) onDone();
      }
    };
    typing.timer = setInterval(function () {
      shown += 1;
      if (shown >= total) { typing.finish(); return; }
      msgtext.innerHTML = U.sliceHtml(html, shown);
    }, speed);
  }

  function stopTyping() {
    if (typing && typing.timer) clearInterval(typing.timer);
    typing = null;
  }
  function isTyping() { return !!(typing && !typing.done); }
  function finishTyping() { if (typing && !typing.done) typing.finish(); }

  /* ---------- 選択肢 ---------- */
  function showChoices(list, onPick) {
    U.clear(choicesEl);
    U.hide(msgwin); U.hide(ctrlbar);
    list.forEach(function (c, i) {
      var locked = c.locked;
      var node = U.el('div', { class: 'choice' + (locked ? ' locked' : '') }, [
        U.el('span', { html: U.markup(c.t) }),
        c.note ? U.el('small', { text: c.note }) : null
      ]);
      if (!locked) {
        node.addEventListener('click', function () {
          Audio7.se('click');
          U.hide(choicesEl);
          U.show(msgwin); if (!windowHidden) U.show(ctrlbar);
          Backlog.pushChoice(c.t);
          onPick(i, c);
        });
      }
      choicesEl.appendChild(node);
    });
    U.show(choicesEl);
  }

  /* ---------- 窓の表示制御 ---------- */
  function showWindow() { windowHidden = false; U.show(msgwin); U.show(ctrlbar); }
  function hideWindow() { windowHidden = true; U.hide(msgwin); U.hide(ctrlbar); }
  function toggleWindow() { windowHidden ? showWindow() : hideWindow(); }
  function isWindowHidden() { return windowHidden; }

  function setChapterTag(txt) {
    if (!txt) { U.hide(chapterTag); return; }
    chapterTag.textContent = txt;
    U.show(chapterTag);
  }
  function setSkipping(on) { on ? U.show(skipTag) : U.hide(skipTag); }
  function setCtrlActive(act, on) {
    var b = ctrlbar.querySelector('[data-act="' + act + '"]');
    if (b) b.classList.toggle('active', !!on);
  }

  /* ---------- 章タイトル演出 ---------- */
  function chapterCard(sub, main, cb) {
    var card = U.el('div', { id: 'chapcard' }, [
      U.el('div', { class: 'sub', text: sub || '' }),
      U.el('div', { class: 'main', text: main || '' })
    ]);
    U.$('#app').appendChild(card);
    setTimeout(function () {
      card.classList.add('out');
      setTimeout(function () { if (card.parentNode) card.parentNode.removeChild(card); if (cb) cb(); }, 1000);
    }, 1900);
  }

  /* ---------- エンディングカード ---------- */
  function endingCard(end, isNew, onClose) {
    var card = U.el('div', { id: 'endcard' }, [
      U.el('div', { class: 'k ' + end.kind, text: end.kind === 'GRAND' ? 'G R A N D　T R U E　E N D' : end.kind + '　E N D' }),
      U.el('div', { class: 't', text: end.name }),
      U.el('div', { class: 's', text: (isNew ? '── 新規回収 ──　' : '') + 'エンディング ' + GameState.endingCount() + ' / ' + ENDINGS.length }),
      U.el('button', { class: 'go', text: 'タイトルへ', onclick: function () {
        if (card.parentNode) card.parentNode.removeChild(card);
        if (onClose) onClose();
      } })
    ]);
    U.$('#app').appendChild(card);
  }

  /* ---------- モーダル ---------- */
  function openModal(title, bodyNode) {
    modalTitle.textContent = title;
    U.clear(modalBody);
    modalBody.appendChild(bodyNode);
    U.show(modal);
  }
  function closeModal() { U.hide(modal); U.clear(modalBody); }
  function modalOpen() { return !modal.classList.contains('hidden'); }

  /* ---------- トースト ---------- */
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    U.show(toastEl);
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { U.hide(toastEl); }, 2600);
  }

  function applyConfigVisuals() {
    /* 文字サイズはクラスで指定する（インラインだとメディアクエリを潰すため） */
    var fs = Config.get('fontSize');
    document.body.classList.remove('fs-0', 'fs-1', 'fs-2');
    document.body.classList.add('fs-' + (fs === 0 || fs === 2 ? fs : 1));
    var a = Config.get('winAlpha') / 100;
    document.documentElement.style.setProperty('--win-bg', 'rgba(6,16,28,' + a.toFixed(2) + ')');
  }

  return {
    init: init,
    setBg: setBg, renderSprites: renderSprites, clearSprites: clearSprites,
    showCg: showCg, hideCg: hideCg,
    flash: flash, shake: shake,
    setName: setName, say: say, isTyping: isTyping, finishTyping: finishTyping, stopTyping: stopTyping,
    showChoices: showChoices,
    showWindow: showWindow, hideWindow: hideWindow, toggleWindow: toggleWindow, isWindowHidden: isWindowHidden,
    setChapterTag: setChapterTag, setSkipping: setSkipping, setCtrlActive: setCtrlActive,
    chapterCard: chapterCard, endingCard: endingCard,
    openModal: openModal, closeModal: closeModal, modalOpen: modalOpen,
    toast: toast, applyConfigVisuals: applyConfigVisuals
  };
})();
