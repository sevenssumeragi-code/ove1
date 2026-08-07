/* ============================================================
   gallery.js  ─ CGギャラリー / エンディング一覧 / 資料
   ============================================================ */
var Gallery = (function () {
  'use strict';

  /* ---------- CGギャラリー ---------- */
  function openCg() {
    var body = U.el('div');
    var ids = Object.keys(CG_INFO);
    var got = ids.filter(function (i) { return GameState.hasCg(i); }).length;

    body.appendChild(U.el('p', {
      class: 'end-cell', style: 'border:none;background:none;padding:0 0 4px;',
      text: 'CG　' + got + ' / ' + ids.length + '　（' + Math.round(got / ids.length * 100) + '%）'
    }));
    body.appendChild(U.el('div', { class: 'progress' }, [
      U.el('i', { style: 'width:' + (got / ids.length * 100) + '%' })
    ]));

    var grid = U.el('div', { class: 'gal-grid' });
    ids.forEach(function (id) {
      var has = GameState.hasCg(id);
      var cell = U.el('div', { class: 'gal-cell' + (has ? '' : ' locked') });
      cell.innerHTML = Art.cg(id) || '';
      cell.appendChild(U.el('div', { class: 'cap', text: has ? CG_INFO[id].name : '？？？' }));
      if (has) cell.addEventListener('click', function () { viewCg(ids.filter(function (x) { return GameState.hasCg(x); }), id); });
      grid.appendChild(cell);
    });
    body.appendChild(grid);
    UI.openModal('CGギャラリー', body);
  }

  function viewCg(list, id) {
    var idx = list.indexOf(id);
    var v = U.el('div', { id: 'cgview' });
    function draw() {
      v.innerHTML = Art.cg(list[idx]) || '';
      var cap = U.el('div', { class: 'cap', style: 'position:absolute;bottom:16px;left:0;right:0;text-align:center;font-size:13px;letter-spacing:.2em;color:#cfe4f4;' });
      cap.textContent = CG_INFO[list[idx]].name + '　（' + (idx + 1) + '/' + list.length + '）';
      v.appendChild(cap);
    }
    draw();
    v.addEventListener('click', function () { document.body.removeChild(v); document.removeEventListener('keydown', key); });
    function key(e) {
      if (e.key === 'ArrowRight') { idx = (idx + 1) % list.length; draw(); }
      else if (e.key === 'ArrowLeft') { idx = (idx - 1 + list.length) % list.length; draw(); }
      else if (e.key === 'Escape') { if (v.parentNode) document.body.removeChild(v); document.removeEventListener('keydown', key); }
    }
    document.addEventListener('keydown', key);
    document.body.appendChild(v);
  }

  /* ---------- エンディング一覧 ---------- */
  function openEndings() {
    var body = U.el('div');
    var got = GameState.endingCount();
    body.appendChild(U.el('p', {
      style: 'font-size:14px;letter-spacing:.16em;margin-bottom:6px;',
      text: 'エンディング回収率　' + got + ' / ' + ENDINGS.length + '　（' + Math.round(got / ENDINGS.length * 100) + '%）'
    }));
    body.appendChild(U.el('div', { class: 'progress' }, [
      U.el('i', { style: 'width:' + (got / ENDINGS.length * 100) + '%' })
    ]));

    var grid = U.el('div', { class: 'end-list' });
    ENDINGS.forEach(function (e) {
      var has = !!GameState.Global.endings[e.id];
      var cell = U.el('div', { class: 'end-cell ' + (has ? 'got' : 'locked') }, [
        U.el('div', { class: 'kind ' + e.kind, text: e.id + '　' + e.kind }),
        U.el('div', { class: 'nm', text: has ? e.name : '？？？？？？' }),
        U.el('div', { class: 'who', text: has ? (e.who + '　│　' + e.theme) : '未回収' })
      ]);
      grid.appendChild(cell);
    });
    body.appendChild(grid);

    /* グランド解放状況 */
    var need = ['E01', 'E04', 'E07', 'E10', 'E13', 'E16'];
    var done = need.filter(function (n) { return !!GameState.Global.endings[n]; }).length;
    body.appendChild(U.el('div', {
      class: 'doc-char',
      style: 'margin-top:22px;',
      html: '<h3>グランドルート解放条件</h3><p>六人すべての TRUE END を回収する。<br>' +
            '達成状況：<b style="color:#f0a850">' + done + ' / 6</b>' +
            (GameState.Global.grandUnlocked ? '<br>── 解放済み。タイトル画面から挑戦できる。' : '') + '</p>'
    }));

    if (got >= ENDINGS.length) {
      body.appendChild(U.el('div', {
        class: 'doc-char',
        html: '<h3>全エンディング回収</h3><p>ありがとうございました。<br>' +
              '灯屋の全員が、あなたのことを憶えています。</p>'
      }));
    }
    UI.openModal('エンディング', body);
  }

  /* ---------- 回想モード（既読シーンの自由再生） ---------- */
  function openRecall() {
    var body = U.el('div');
    var need = 6, got = GameState.endingCount();

    if (got < need) {
      body.appendChild(U.el('div', {
        class: 'doc-char',
        html: '<h3>回想モード</h3><p>エンディングを ' + need + ' 種類回収すると解放されます。<br>' +
              '現在 <b style="color:#f0a850">' + got + ' / ' + need + '</b></p>'
      }));
      UI.openModal('回想', body);
      return;
    }

    body.appendChild(U.el('p', {
      style: 'font-size:12px;color:#9fb0c2;letter-spacing:.1em;margin-bottom:14px;',
      text: '既読のシーンを、頭から読み直せます。好感度・フラグ・エンディングは記録されません。'
    }));

    var groups = {}, order = [];
    SCN.each(function (id, sc) {
      if (!sc.lines.length) return;
      if (/^end_/.test(id)) return;
      var read = 0;
      for (var i = 0; i < sc.lines.length; i++) if (GameState.isRead(id, i)) read++;
      if (!read) return;
      var g = sc.chapter || 'その他';
      if (!groups[g]) { groups[g] = []; order.push(g); }
      groups[g].push({ id: id, sc: sc, read: read, total: sc.lines.length });
    });

    if (!order.length) {
      body.appendChild(U.el('p', { class: 'doc-char', text: 'まだ読んだシーンがありません。' }));
      UI.openModal('回想', body);
      return;
    }

    order.forEach(function (g) {
      body.appendChild(U.el('h3', {
        text: g,
        style: 'font-size:14px;font-weight:normal;letter-spacing:.2em;color:#f0a850;margin:18px 0 8px;'
      }));
      var grid = U.el('div', { class: 'slot-grid' });
      groups[g].forEach(function (it) {
        var pct = Math.round(it.read / it.total * 100);
        var bg = null;
        for (var i = 0; i < it.sc.lines.length; i++) {
          if (it.sc.lines[i] && it.sc.lines[i].bg && it.sc.lines[i].bg !== 'black') { bg = it.sc.lines[i].bg; break; }
        }
        var thumb = U.el('div', { class: 'thumb' });
        thumb.style.backgroundImage = Art.bg(bg || 'black');
        var cell = U.el('div', { class: 'slot' }, [
          thumb,
          U.el('div', { class: 'meta' }, [
            U.el('div', { class: 'no', text: '既読 ' + pct + '%' }),
            U.el('div', { class: 'ti', text: it.sc.title || it.id }),
            U.el('div', { class: 'dt', text: it.read + ' / ' + it.total + ' 行' })
          ])
        ]);
        cell.addEventListener('click', function () {
          Audio7.se('click');
          UI.closeModal();
          startRecall(it.id);
        });
        grid.appendChild(cell);
      });
      body.appendChild(grid);
    });

    UI.openModal('回想', body);
  }

  function startRecall(sceneId) {
    Title.hide();
    Backlog.clear();
    var S = GameState.begin(GameState.Global.playerName);
    S.recall = true;
    ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].forEach(function (f) { GameState.setFlag(f); });
    GameState.CHAR_IDS.forEach(function (c) { S.aff[c] = 85; });
    Game.enterGame();
    VM.start(sceneId, 0);
    UI.toast('回想モード（進行は記録されません）');
  }

  /* ---------- キャラクター資料 ---------- */
  function openDocs() {
    var body = U.el('div');
    var got = GameState.endingCount();
    var unlocked = got >= 12;
    body.appendChild(U.el('p', {
      style: 'font-size:13px;color:#9fb0c2;letter-spacing:.1em;margin-bottom:16px;',
      text: unlocked ? '── 全項目が開示されています。' :
        'エンディングを12種類回収すると、秘密の項目が開示されます。（現在 ' + got + ' / 12）'
    }));
    GameState.CHAR_IDS.forEach(function (id) {
      var c = CHARS[id];
      body.appendChild(U.el('div', { class: 'doc-char', style: 'border-left-color:' + c.color }, [
        U.el('h3', { text: c.name + '　　' + c.age + '　' + c.role }),
        U.el('p', { html: c.profile }),
        U.el('p', {
          class: unlocked ? '' : 'lock',
          html: '<br><b>秘密</b>：' + (unlocked ? c.secret : '？？？？？？？？？？？？？？？') +
                '<br><b>成長</b>：' + (unlocked ? c.growth : '？？？？？？？？？')
        })
      ]));
    });
    UI.openModal('キャラクター資料', body);
  }

  return { openCg: openCg, openEndings: openEndings, openDocs: openDocs, openRecall: openRecall };
})();
