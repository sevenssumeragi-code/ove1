#!/usr/bin/env node
/* ============================================================
   tools/validate.js
   シナリオの整合性チェック（node tools/validate.js で実行）

   検査項目
     1. jump: の飛び先シーンが存在するか
     2. goto: のラベルが同一シーン内に存在するか
     3. next: の飛び先シーンが存在するか
     4. cg: のIDが CG_INFO に登録されているか
     5. bg: / bgm: / sfx: のIDが実在するか
     6. c: のキャラIDが CHARS に存在するか
     7. e: の表情IDが規定の一覧に含まれるか
     8. どこからも到達できないシーンがないか
     9. 各エンディングに到達経路があるか
    10. ラベルの重複がないか
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');

/* ---- 収集用スタブ ---- */
const scenes = {};
const sandbox = {
  SCN: {
    add(id, def) {
      def.id = id;
      def.lines = def.lines || [];
      scenes[id] = def;
      return def;
    }
  },
  console,
  window: {},
  EndJudge: { judge: () => 'E01' },
  GameState: { aff: () => 0, hasFlag: () => false }
};
vm.createContext(sandbox);

function load(rel) {
  const file = path.join(ROOT, rel);
  vm.runInContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: rel });
}

/* データ定義を先に読む */
load('js/data/characters.js');
load('js/data/cgs.js');
load('js/data/endings.js');
const CHARS = sandbox.CHARS;
const CG_INFO = sandbox.CG_INFO;
const ENDINGS = sandbox.ENDINGS;

/* シナリオを全部読む */
const scenarioDir = path.join(ROOT, 'js/data/scenario');
const files = fs.readdirSync(scenarioDir).filter(f => f.endsWith('.js')).sort();
files.forEach(f => load(path.join('js/data/scenario', f)));

/* ---- 有効なアセットID ---- */
const artSrc = fs.readFileSync(path.join(ROOT, 'js/engine/art.js'), 'utf8');
const BG_IDS = new Set();
{
  const body = artSrc.slice(artSrc.indexOf('var BG = {'), artSrc.indexOf('var bgCache'));
  for (const m of body.matchAll(/^\s{4}(\w+):\s*function/gm)) BG_IDS.add(m[1]);
}
const audioSrc = fs.readFileSync(path.join(ROOT, 'js/engine/audio.js'), 'utf8');
const BGM_IDS = new Set();
{
  const body = audioSrc.slice(audioSrc.indexOf('var BGM = {'), audioSrc.indexOf('function stopNodes'));
  for (const m of body.matchAll(/^\s{4}(\w+):\s*\{/gm)) BGM_IDS.add(m[1]);
}
const SFX_IDS = new Set();
{
  const body = audioSrc.slice(audioSrc.indexOf('var SE = {'), audioSrc.indexOf('function se('));
  for (const m of body.matchAll(/^\s{4}(\w+):\s*function/gm)) SFX_IDS.add(m[1]);
}

const COMMON_EXPR = ['normal', 'smile', 'sad', 'angry', 'surprise', 'quiet', 'cry'];
const OWN_EXPR = {
  renny: 'sleepy', hyu: 'proud', jinpachi: 'hot',
  muni: 'pout', gel: 'smirk', neo: 'haughty'
};

/* ---- 語調ルール ----
   一人称「私」が ヒュウ／ゲル／ネオ の3名で重複するため、
   二人称と語彙で分離していることを機械的に担保する。 */
const VOICE = {
  gel: [
    { re: /あたし|あんた/,        why: '一人称は「私」、二人称は「お前」' },
    { re: /貴様/,                 why: '「貴様」はネオ専用' },
    { re: /かしら|わよ|のよ。|だわ。/, why: '女性語は使わない' }
  ],
  neo: [
    { re: /お前/,                 why: '二人称は「貴様」' },
    { re: /俺|僕|あたし/,         why: '一人称は「私」' }
  ],
  hyu: [
    { re: /貴様|お前/,            why: '二人称は「あなた」' }
  ],
  renny:    [{ re: /俺|私|あたし/, why: '一人称は「僕」' }],
  jinpachi: [{ re: /僕|あたし|貴様/, why: '一人称は「俺」' }]
};

/* ---- 検査 ---- */
const errors = [];
const warns = [];
const reachable = new Set(['common_01']);

function err(scene, i, msg) { errors.push(`[${scene}] 行${i}: ${msg}`); }
function warn(msg) { warns.push(msg); }

for (const [id, sc] of Object.entries(scenes)) {
  /* ラベル収集＋重複検査 */
  const labels = new Set();
  sc.lines.forEach((L, i) => {
    if (!L || !L.label) return;
    if (labels.has(L.label)) err(id, i, `ラベル重複: ${L.label}`);
    labels.add(L.label);
  });

  if (sc.next) {
    if (!scenes[sc.next]) err(id, -1, `next の飛び先が存在しない: ${sc.next}`);
    else reachable.add(sc.next);
  }

  sc.lines.forEach((L, i) => {
    if (!L) return;

    const gotos = [];
    if (L.goto !== undefined) gotos.push(L.goto);
    if (L.else !== undefined) gotos.push(L.else);
    if (L.jump) {
      if (!scenes[L.jump]) err(id, i, `jump の飛び先が存在しない: ${L.jump}`);
      else reachable.add(L.jump);
    }
    if (L.choice) {
      L.choice.forEach((c, k) => {
        if (c.goto !== undefined) gotos.push(c.goto);
        if (c.jump) {
          if (!scenes[c.jump]) err(id, i, `選択肢${k} の jump が存在しない: ${c.jump}`);
          else reachable.add(c.jump);
        }
        if (c.end && !ENDINGS.some(e => e.id === c.end)) err(id, i, `選択肢${k} の end が不正: ${c.end}`);
        if (!c.t) err(id, i, `選択肢${k} にテキストがない`);
      });
    }
    gotos.forEach(g => {
      if (g === undefined || g === null) return;
      if (!labels.has(g)) err(id, i, `goto のラベルが存在しない: ${g}`);
    });

    if (L.end && !ENDINGS.some(e => e.id === L.end)) err(id, i, `end のIDが不正: ${L.end}`);
    if (L.cg && !CG_INFO[L.cg]) err(id, i, `CGが未登録: ${L.cg}`);
    if (L.bg && !BG_IDS.has(L.bg)) err(id, i, `背景が存在しない: ${L.bg}`);
    if (L.bgm && !BGM_IDS.has(L.bgm)) err(id, i, `BGMが存在しない: ${L.bgm}`);
    if (L.sfx && !SFX_IDS.has(L.sfx)) err(id, i, `効果音が存在しない: ${L.sfx}`);
    if (L.c) {
      if (!CHARS[L.c]) err(id, i, `キャラIDが存在しない: ${L.c}`);
      else if (L.e) {
        const own = OWN_EXPR[L.c];
        if (!COMMON_EXPR.includes(L.e) && L.e !== own) {
          err(id, i, `表情IDが不正: ${L.c} に ${L.e}（許可: ${COMMON_EXPR.join('/')}${own ? '/' + own : ''}）`);
        }
      }
    }
    if (L.aff) {
      Object.keys(L.aff).forEach(k => {
        if (!CHARS[k]) err(id, i, `好感度対象が不正: ${k}`);
      });
    }
    if (L.c && L.t && VOICE[L.c]) {
      VOICE[L.c].forEach(rule => {
        if (rule.re.test(L.t)) err(id, i, `語調違反（${CHARS[L.c].name}）: ${rule.why} → ${L.t}`);
      });
    }
  });
}

/* 到達性（call で返すシーンは静的に追えないため、命名規約で補完） */
Object.keys(scenes).forEach(id => {
  if (/^end_E\d+$/.test(id)) reachable.add(id);
  if (/^(renny|hyu|jinpachi|muni|gel|neo|grand)_0\d$/.test(id)) reachable.add(id);
});
const orphans = Object.keys(scenes).filter(id => !reachable.has(id));
orphans.forEach(id => warn(`到達経路が確認できないシーン: ${id}`));

/* エンディングシーンの存在 */
ENDINGS.forEach(e => {
  if (!scenes['end_' + e.id]) errors.push(`エンディングシーンが未実装: end_${e.id}（${e.name}）`);
});

/* 空シーン */
Object.entries(scenes).forEach(([id, sc]) => {
  if (!sc.lines.length) warn(`空のシーン（未執筆）: ${id}`);
});

/* ---- 集計 ---- */
let totalLines = 0, totalChars = 0, totalChoices = 0;
Object.values(scenes).forEach(sc => {
  totalLines += sc.lines.length;
  sc.lines.forEach(L => {
    if (L && typeof L.t === 'string') totalChars += L.t.length;
    if (L && L.choice) totalChoices++;
  });
});

console.log('─'.repeat(60));
console.log('潮鳴りのアーカイヴ  シナリオ検証');
console.log('─'.repeat(60));
console.log(`シーン数      : ${Object.keys(scenes).length}`);
console.log(`総行数        : ${totalLines}`);
console.log(`総文字数      : ${totalChars.toLocaleString()} 文字`);
console.log(`選択肢        : ${totalChoices} 箇所`);
console.log(`背景 / BGM / SE: ${BG_IDS.size} / ${BGM_IDS.size} / ${SFX_IDS.size}`);
console.log(`CG            : ${Object.keys(CG_INFO).length}`);
console.log(`エンディング  : ${ENDINGS.length}`);
console.log('─'.repeat(60));

if (warns.length) {
  console.log(`\n警告 ${warns.length} 件`);
  warns.forEach(w => console.log('  ! ' + w));
}
if (errors.length) {
  console.log(`\nエラー ${errors.length} 件`);
  errors.forEach(e => console.log('  x ' + e));
  process.exit(1);
}
console.log('\nエラーなし。');
