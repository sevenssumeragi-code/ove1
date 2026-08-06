# STEP8 ゲームシステム設計

## 技術構成

| 項目 | 選択 |
|---|---|
| 実行形態 | 単一ページWebアプリ |
| 言語 | HTML5 / CSS3 / Vanilla JavaScript（ES5+互換の古典スクリプト） |
| ビルド | **不要**。`index.html` を開くだけで起動（`file://` 動作） |
| 外部依存 | **ゼロ**。CDN・フォント・画像の外部読み込みなし |
| 保存先 | `localStorage`（キー接頭辞 `shiomi.`） |
| グラフィック | **手続き的生成**。背景＝CSSグラデーション＋SVGレイヤー／立ち絵＝SVG／CG＝SVG合成 |
| 音 | WebAudio APIによる**合成音**（BGM＝簡易アルペジオ、SE＝ノイズ／サイン波）。音源ファイル不要 |

> ES Modules を使うと `file://` でCORSに阻まれるため、
> **すべて古典 `<script>` タグ＋グローバル名前空間**で構成する。

## ファイル構成

```
index.html
css/style.css
js/
  engine/
    util.js          小さなヘルパ
    audio.js         WebAudio合成BGM/SE
    art.js           背景・立ち絵・CGの手続き生成
    state.js         ゲーム状態（好感度・フラグ・既読・回収）
    storage.js       localStorage / セーブスロット / オートセーブ
    scenario.js      シナリオ登録＆解決
    vm.js            シナリオ実行VM（PC / label / choice / cond）
    ui.js            メッセージ窓・選択肢・トランジション
    backlog.js       バックログ
    config.js        コンフィグ
    gallery.js       CG・回想・エンディング回収率
    title.js         タイトル画面
    game.js          起動と全体制御
  data/
    characters.js    キャラ定義（★差し替え箇所）
    endings.js       エンディング定義
    cgs.js           CG定義
    scenario/
      common_01.js 〜 common_08.js
      renny_01.js 〜 renny_05.js
      hyu_01.js 〜 hyu_05.js
      jinpachi_01.js 〜 jinpachi_05.js
      muni_01.js 〜 muni_05.js
      gel_01.js 〜 gel_05.js
      shiki_01.js 〜 shiki_05.js
      grand_01.js 〜 grand_05.js
      endings.js     エンディングシーン
```

## シナリオ記述フォーマット（STEP9はこの形式で書く）

```js
SCN.add('common_01', {
  title: '第一話　潮鳴りの街',
  chapter: '共通ルート',
  next: 'common_02',        // 終端で自動遷移する先
  lines: [
    {bg:'slope_day', bgm:'daily'},
    {t:'汐見坂は、百六十七段あるらしい。'},                    // 地の文
    {c:'renny', e:'sleepy', t:'……あ、おはよう。'},            // 台詞
    {cg:'cg_common_01'},                                       // CG表示（回収登録）
    {sfx:'wave'},
    {aff:{renny:2, hyu:1}},                                    // 好感度加算
    {flag:'T1'},                                               // フラグ立て
    {choice:[
      {t:'起こす',       set:{aff:{renny:3}}, goto:'A'},
      {t:'そっとしておく', set:{aff:{renny:1}}, goto:'B'}
    ]},
    {label:'A'},
      {c:'renny', t:'……ん。'},
      {goto:'END_OF_CHOICE'},
    {label:'B'},
      {t:'私は黙って通り過ぎた。'},
    {label:'END_OF_CHOICE'},
    {if:(S)=> S.aff.renny >= 10, goto:'HIGH'},                 // 条件分岐
    {t:'（通常の流れ）'},
    {goto:'FIN'},
    {label:'HIGH'},
    {t:'（好感度が高い場合の追加描写）'},
    {label:'FIN'}
  ]
});
```

### 命令一覧

| 命令 | 意味 |
|---|---|
| `{t}` | 地の文を表示（`c` 無し） |
| `{c, t}` | 指定キャラの台詞。`c` はキャラID |
| `{c, e, t}` | 表情つき台詞。`e` は表情ID |
| `{n, t}` | 名前を任意文字列で表示（モブ用） |
| `{bg}` | 背景変更（クロスフェード） |
| `{bgm}` | BGM変更。`{bgm:null}` で停止 |
| `{sfx}` | 効果音 |
| `{cg}` | CG表示＋ギャラリー登録 |
| `{hide:true}` | 立ち絵を全部隠す |
| `{aff:{id:n}}` | 好感度加算 |
| `{flag:'T1'}` | フラグを立てる |
| `{choice:[...]}` | 選択肢。各項目 `{t, set, goto, jump}` |
| `{label:'x'}` | ジャンプ先 |
| `{goto:'x'}` | 同シーン内ジャンプ |
| `{jump:'sceneId'}` | 別シーンへ遷移 |
| `{if:fn, goto, else}` | 条件ジャンプ。`fn(State)` が真なら `goto` |
| `{call:fn}` | 任意処理（分岐計算など） |
| `{end:'E01'}` | エンディング確定。エンディングシーンへ |
| `{wait:ms}` | 演出待ち |
| `{shake:true}` / `{flash:'#fff'}` | 画面効果 |

## 状態（State）

```js
State = {
  playerName: 'ソラ',
  aff:   {renny:0, hyu:0, jinpachi:0, muni:0, gel:0, shiki:0},
  flags: {},              // T1..T7 と任意フラグ
  route: 'common',        // 現在ルート
  scene: 'common_01',
  pc: 0,                  // プログラムカウンタ
  muniCalls: 0            // 第7話専用カウンタ など
}
```

**グローバル進行データ（周回をまたいで保持）**

```js
Global = {
  read:     {'common_01#12': true, ...},   // 既読管理（シーンID#行番号）
  cgs:      {'cg_renny_01': true, ...},    // CG回収
  endings:  {'E02': true, ...},            // エンディング回収
  grandUnlocked: false,
  config:   {...}
}
```

## 必須機能の実装仕様

### 1. セーブ / ロード
- **手動スロット 20個**（0〜19）＋ **クイックセーブ 1個**
- 各スロットに保存：State全体・シーンタイトル・章名・保存日時・その時点の画面サムネイル情報（背景ID＋立ち絵ID）
- ロード画面はグリッド表示。空スロットは「- NO DATA -」

### 2. オートセーブ
- **シーン遷移のたび**に自動保存（スロット `auto`）
- **選択肢の直前**にも自動保存（スロット `autoChoice`）→ 選択やり直しが容易
- タイトル画面の「CONTINUE」は最新のオートセーブをロード

### 3. バックログ
- 直近 **300件** の発言を保持（話者名＋本文）
- `L` キー / ホイール上 / ボタンで開く
- ログ項目クリックで**その行から再生**（ジャンプバック）
- 選択肢も履歴に残す（`▷ 選択：起こす` の形式）

### 4. スキップ
- **既読スキップ**（既読行のみ高速送り）と **全スキップ** をコンフィグで切替
- `Ctrl` 押下中は連続スキップ
- 選択肢に到達したら**必ず停止**
- スキップ速度はコンフィグで3段階

### 5. 既読管理
- 行単位で `read['sceneId#index'] = true`
- 既読行は本文の色をわずかに変える（コンフィグでON/OFF）
- 既読率をタイトル画面に表示

### 6. CG管理（ギャラリー）
- 全 **24枚**（共通6／各キャラ2×6＝12／エンディング6）
- 未回収はシルエット表示
- クリックで全画面表示。左右キーで送り

### 7. エンディング回収率
- 21種のリスト表示。未回収は `???`
- 回収率 `n/21 (xx%)` をタイトルとギャラリーに表示
- **6TRUE回収でグランドルート解放**、タイトルに項目が追加される演出

### 8. タイトル画面
```
        潮鳴りのアーカイヴ
        Blue Reverb

        ▸ NEW GAME
        ▸ CONTINUE          （オートセーブがある場合のみ）
        ▸ LOAD
        ▸ GALLERY
        ▸ ENDINGS
        ▸ CONFIG
        ▸ GRAND ROUTE       （解放時のみ・光る）

        既読率 34%   END 5/21
```
背景は海没区の残響がゆっくり漂うSVGアニメーション。

### 9. コンフィグ
| 項目 | 範囲 |
|---|---|
| 文字表示速度 | 瞬間 / 速 / 標準 / 遅 |
| オートモード速度 | 5段階 |
| スキップ対象 | 既読のみ / すべて |
| BGM音量 | 0〜100 |
| SE音量 | 0〜100 |
| 効果音ON/OFF | ON/OFF |
| 画面演出（振動・フラッシュ） | ON/OFF |
| 既読テキストの色分け | ON/OFF |
| ウィンドウ透過度 | 0〜100 |
| フォントサイズ | 小 / 中 / 大 |
| プレイヤー名変更 | テキスト入力 |
| **データ全消去** | 確認ダイアログ付き |

### 10. その他 UI
- **オートモード**（`A` キー）
- **ウィンドウ非表示**（`Space` 長押し / 右クリック）
- キーボード操作：`Enter`/`Space`=進む、`Ctrl`=スキップ、`L`=ログ、`S`=セーブ、`Esc`=メニュー
- タッチ操作対応（スマートフォンでも遊べる）

## グラフィック生成仕様

### 背景（20種）
CSSの多層グラデーション ＋ SVGのシルエットレイヤーで生成。
| ID | 内容 |
|---|---|
| `slope_day` `slope_evening` `slope_night` | 汐見坂 |
| `tomoriya_out` `tomoriya_room` `tomoriya_engawa` `tomoriya_kitchen` | 灯屋 |
| `sea_day` `sea_night` `sea_calm` | 海 |
| `sunken_street` `sunken_deep` `library` | 海没区 |
| `harbor` `boathouse` | 港 |
| `shrine_night` `festival` | 祭り |
| `monument` | 顕彰碑 |
| `lighthouse` | 灯台跡 |
| `white` `black` | 演出用 |

### 立ち絵
各キャラを **SVGパス**で生成。
髪色・瞳色・服の色は `characters.js` の値をそのまま使用。
表情は **6種**：`normal` `smile` `sad` `angry` `surprise` ＋ キャラ固有1種
（レニィ＝`sleepy` / ヒュウ＝`proud` / ジンパチ＝`hot` / ムニ＝`cry` / ゲル＝`smirk` / ネオ＝`quiet`）

表示位置：`left` `center` `right`。話者以外は暗くする。

### CG
SVGで構図を組む。人物シルエット＋背景＋光。
写実性ではなく**色と構図で感情を作る**方針。

## 音響仕様（WebAudio 合成）

| ID | 内容 |
|---|---|
| `daily` | 灯屋の日常。長調のゆるいアルペジオ |
| `sea` | 海。低音のドローン＋不規則なベル |
| `tension` | 不穏。短二度の持続音 |
| `sad` | 悲しみ。単音のピアノ風 |
| `festival` | 祭り。四拍子の太鼓風ノイズ |
| `true` | TRUE END。長調・広がり |
| `bad` | BAD END。減衰する単音 |

SE：`wave`（ノイズのエンベロープ）、`bell`、`click`、`glass`（ガラス割れ）、`splash`、`heartbeat`

## パフォーマンス

- シナリオファイルは合計で数百KB。すべて `<script>` で先読み（ロード画面不要）
- 立ち絵SVGはキャッシュ。表情差分のみ再生成
- 既読データが肥大化しないよう、既読は `sceneId` ごとにビット列圧縮した文字列で保存

## 自己監査（STEP8）

| 検査項目 | 結果 |
|---|---|
| 要求された10機能がすべて設計されているか | ○ セーブ/ロード/オートセーブ/バックログ/スキップ/既読/CG/回収率/タイトル/コンフィグ |
| STEP6の分岐ロジックを表現できる命令があるか | ○ `choice` `if` `goto` `jump` `end` で全表現可能 |
| 好感度・フラグの操作命令があるか | ○ `aff` `flag` |
| 周回プレイが現実的か | ○ 既読スキップ＋オートセーブ＋グランド解放表示 |
| 外部依存ゼロで動作するか | ○ 画像・音源・フォント・ライブラリすべて不要 |
| キャラ設定の差し替えが容易か | ○ `characters.js` 一箇所に集約（ゲル・ネオの仮設定対応） |
| ムニルートに恋愛的CGが混入しないか | ○ `cgs.js` でムニのCGは「おんぶ」「誕生日」に限定 |
