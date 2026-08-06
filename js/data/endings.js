/* ============================================================
   endings.js  ─ エンディング定義（全21種）
   ============================================================ */
var ENDINGS = [
  { id: 'E01', kind: 'TRUE',   who: 'レニィ',   name: 'まばたきの果て',           theme: '希望・成長' },
  { id: 'E02', kind: 'NORMAL', who: 'レニィ',   name: 'よく眠れる夜',             theme: '優しさ' },
  { id: 'E03', kind: 'BAD',    who: 'レニィ',   name: '借り物の朝',               theme: '絶望' },

  { id: 'E04', kind: 'TRUE',   who: 'ヒュウ',   name: '不細工な生',               theme: '自己犠牲の反転' },
  { id: 'E05', kind: 'NORMAL', who: 'ヒュウ',   name: '鏡のむこう',               theme: '別離' },
  { id: 'E06', kind: 'BAD',    who: 'ヒュウ',   name: '完璧な退場',               theme: '絶望' },

  { id: 'E07', kind: 'TRUE',   who: 'ジンパチ', name: '英雄の墓を建てない',       theme: '和解' },
  { id: 'E08', kind: 'NORMAL', who: 'ジンパチ', name: '二番目の拳',               theme: '沈黙' },
  { id: 'E09', kind: 'BAD',    who: 'ジンパチ', name: '偶像と沈む',               theme: '裏切り' },

  { id: 'E10', kind: 'TRUE',   who: 'ムニ',     name: 'おかえりの練習',           theme: '優しさ・成長' },
  { id: 'E11', kind: 'NORMAL', who: 'ムニ',     name: 'ちいさな灯',               theme: '停止した時間' },
  { id: 'E12', kind: 'BAD',    who: 'ムニ',     name: 'なまえを呼ばない',         theme: '絶望' },

  { id: 'E13', kind: 'TRUE',   who: 'ゲル',     name: '妹の分まで不器用に',       theme: '和解' },
  { id: 'E14', kind: 'NORMAL', who: 'ゲル',     name: '引き上げられなかったもの', theme: '継続' },
  { id: 'E15', kind: 'BAD',    who: 'ゲル',     name: '潜りっぱなし',             theme: '自己犠牲の代償' },

  { id: 'E16', kind: 'TRUE',   who: 'ネオ',     name: '剣を置く場所',             theme: '和解・優しさ' },
  { id: 'E17', kind: 'NORMAL', who: 'ネオ',     name: '異邦人のままで',           theme: '沈黙' },
  { id: 'E18', kind: 'BAD',    who: 'ネオ',     name: 'きれいな忘却',             theme: '裏切り' },

  { id: 'E19', kind: 'GRAND',  who: '灯屋の全員', name: '灯屋の全員へ',           theme: '全テーマ' },

  { id: 'E20', kind: 'BAD',    who: '共通',     name: '記録係の空白',             theme: '無関心の代償' },
  { id: 'E21', kind: 'BAD',    who: '共通',     name: '二度目の大潮',             theme: '絶望' }
];

/* ============================================================
   個別ルート最終判定
   ============================================================ */
var EndJudge = (function () {
  'use strict';

  var TABLE = {
    renny:    { flag: 'T1', trueEnd: 'E01', normal: 'E02', bad: 'E03', correct: 2 },
    hyu:      { flag: 'T2', trueEnd: 'E04', normal: 'E05', bad: 'E06', correct: 1 },
    jinpachi: { flag: 'T4', trueEnd: 'E07', normal: 'E08', bad: 'E09', correct: 1 },
    muni:     { flag: 'T3', trueEnd: 'E10', normal: 'E11', bad: 'E12', correct: 1 },
    gel:      { flag: 'T5', trueEnd: 'E13', normal: 'E14', bad: 'E15', correct: 2 },
    neo:      { flag: 'T6', trueEnd: 'E16', normal: 'E17', bad: 'E18', correct: 1 }
  };

  /* choiceIdx: 個別5話の最終選択インデックス（0/1/2）
     戻り値：エンディングID                                     */
  function judge(charId, choiceIdx) {
    var d = TABLE[charId];
    if (!d) return 'E20';
    var aff = GameState.aff(charId);
    var hasFlag = GameState.hasFlag(d.flag);
    var t7 = GameState.hasFlag('T7');

    if (choiceIdx !== d.correct && aff < 55) return d.bad;
    if (choiceIdx === d.correct && aff >= 80 && hasFlag && t7) return d.trueEnd;
    if (aff >= 55) return d.normal;
    return d.bad;
  }

  return { judge: judge, TABLE: TABLE };
})();
