/* ============================================================
   assets_external.js ─ 外部アセット（立ち絵・背景・CG・音楽）の登録口

   ★ここが唯一の差し替え箇所です。エンジンには一切手を入れないでください。

   使い方
     1. assets/ 以下に素材を置く
     2. 下の HAVE を true にし、EXT の一覧に「用意できたIDだけ」書く
     3. index.html をブラウザで開いて確認する

   重要：**部分的な差し替えができます。**
   一覧に書かなかったIDは、これまでどおり手続き生成（SVG）／合成音に
   自動でフォールバックします。全部そろうまで待つ必要はありません。

   ファイル一覧・各IDが何を指すかは
   docs/STEP11_アセット引き継ぎ仕様.md を参照してください。
   ============================================================ */
(function () {
  'use strict';

  /* --- 用意できたカテゴリだけ true にする --- */
  var HAVE = {
    sprite: false,   // 立ち絵   assets/sprites/
    bg:     false,   // 背景     assets/bg/
    cg:     false,   // CG       assets/cg/
    bgm:    false,   // BGM      assets/bgm/
    se:     false    // 効果音   assets/se/
  };

  /* --- 拡張子（差し替え時に合わせて変更する） --- */
  var EXT = { sprite: 'webp', bg: 'webp', cg: 'webp', bgm: 'ogg', se: 'ogg' };

  /* --- 用意できていないIDをここに列挙すると、そのIDだけ従来描画に残せる --- */
  var SKIP = {
    sprite: [],      // 例: ['neo']
    bg: [], cg: [], bgm: [], se: []
  };

  function skipped(kind, id) { return SKIP[kind].indexOf(id) >= 0; }

  /* ============================================================
     立ち絵
     assets/sprites/<charId>_<expr>.webp
     charId : renny / hyu / jinpachi / muni / gel / neo
     expr   : normal smile sad angry surprise quiet cry ＋固有1種
     ============================================================ */
  if (HAVE.sprite) {
    Art.setSpriteProvider(function (charId, expr) {
      if (skipped('sprite', charId)) return '';
      return '<img class="sp" src="assets/sprites/' + charId + '_' + expr + '.' + EXT.sprite +
             '" alt="">';
    });
    Art.setSpriteProvisional(false);   // 「仮 / WIP」バッジが消える
  }

  /* ============================================================
     背景  assets/bg/<bgId>.webp
     CSS の background-image 値を返す（url(...) 形式）
     'title' はタイトル画面の背景（任意）
     ============================================================ */
  if (HAVE.bg) {
    Art.setBgProvider(function (id) {
      if (skipped('bg', id)) return '';
      if (id === 'black' || id === 'white') return '';   // 単色は生成のままでよい
      return 'url("assets/bg/' + id + '.' + EXT.bg + '")';
    });
  }

  /* ============================================================
     CG  assets/cg/<cgId>.webp
     HTML断片を返す
     ============================================================ */
  if (HAVE.cg) {
    Art.setCgProvider(function (id) {
      if (skipped('cg', id)) return '';
      return '<img class="cgimg" src="assets/cg/' + id + '.' + EXT.cg + '" alt="">';
    });
  }

  /* ============================================================
     BGM  assets/bgm/<bgmId>.ogg   ※シームレスループ前提
     SE   assets/se/<seId>.ogg
     ============================================================ */
  if (HAVE.bgm) {
    Audio7.setBgmProvider(function (id) {
      if (skipped('bgm', id)) return '';
      return 'assets/bgm/' + id + '.' + EXT.bgm;
    });
  }
  if (HAVE.se) {
    Audio7.setSeProvider(function (id) {
      if (skipped('se', id)) return '';
      return 'assets/se/' + id + '.' + EXT.se;
    });
  }
})();
