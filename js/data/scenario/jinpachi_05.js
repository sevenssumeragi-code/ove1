/* ============================================================
   ジンパチルート 第五話「英雄の墓を建てない」── 最終選択
   ============================================================ */
SCN.add('jinpachi_05', {
  title: 'ジンパチ 第五話　英雄の墓を建てない',
  chapter: 'ジンパチルート',
  lines: [
    { bg: 'black', bgm: null },
    { chapterCard: { sub: 'ジンパチルート　九月十三日〜十七日', main: '第五話　英雄の墓を建てない' } },

    /* ---- 準備の四日間 ---- */
    { bg: 'slope_day', bgm: 'tension' },
    { t: '九月十三日から、十六日まで。' },
    { t: 'ジンパチは、坂を走り回っていた。' },
    { t: '避難の呼びかけだった。' },

    { c: 'jinpachi', e: 'hot', t: '十七日の朝、坂の上に集まってくれ!!' },
    { t: '誰も、本気にしなかった。' },
    { t: '「消防団さんの息子さんが、また騒いでる」' },
    { t: 'そう言われていた。' },

    { c: 'gel', e: 'sad', t: '……信じてもらえないね。' },
    { c: 'jinpachi', e: 'angry', t: '知ってる。' },
    { c: 'jinpachi', e: 'hot', t: '……でも、百回言えば、十人は来る。' },
    { c: 'jinpachi', e: 'normal', t: '十人来たら、十人助かる。' },
    { t: 'この人の計算は、いつもそういう形をしていた。' },

    { t: '十五日。ヒュウが、片腕で名簿を作った。' },
    { c: 'hyu', e: 'proud', t: '……高齢者から順に。効率の問題です。' },
    { t: '十六日。ネオが、無言で坂を下りていった。' },
    { t: '夕方、二百人ぶんの署名を持って帰ってきた。' },
    { c: 'neo', e: 'haughty', t: '……口が達者な男が一人いれば、集まるものだ。' },
    { c: 'jinpachi', e: 'surprise', t: '……なんで。' },
    { c: 'neo', e: 'normal', t: '……私は、貴様の計画に賛成していない。' },
    { c: 'neo', e: 'haughty', t: 'ただ、無駄だとも思わん。それだけだ。' },
    { aff: { jinpachi: 5, neo: 2, hyu: 2, gel: 2 } },
    { hide: true },

    /* ---- 前夜 ---- */
    { bg: 'monument', bgm: 'sad' },
    { t: '九月十六日、深夜。' },
    { t: '顕彰碑の前。' },
    { t: 'ジンパチは、原稿を持っていた。' },
    { t: '書き直した跡が、十回分あった。' },

    { c: 'jinpachi', e: 'quiet', t: '……なあ。' },
    { c: 'jinpachi', e: 'sad', t: '……これ、正しいのかな。' },
    { c: 'hero', n: '{name}', t: '分かりません' },
    { c: 'jinpachi', e: 'surprise', t: '……そこは嘘でも「正しい」って言えよ。' },
    { c: 'hero', n: '{name}', t: '嘘は、ジンパチが嫌いなものです' },
    { c: 'jinpachi', e: 'cry', t: '……ちくしょう。' },

    { t: '彼は、原稿を丸めて、また広げた。' },

    { c: 'jinpachi', e: 'quiet', t: '……街のやつら、怒るよな。' },
    { c: 'jinpachi', e: 'sad', t: '大森さんも、他の遺族も。' },
    { c: 'jinpachi', e: 'quiet', t: '十二年信じてたもんを、\n俺が壊すんだから。' },

    { choice: [
      { t: '「私も一緒に立ちます」と言う', set: { aff: { jinpachi: 9 }, flag: 'standTogether' }, note: '共に背負う', goto: 'A1' },
      { t: '「それでも言うべきです」と言う', set: { aff: { jinpachi: 6 } }, goto: 'A2' },
      { t: '「やめてもいい」と言う', set: { aff: { jinpachi: 3 } }, goto: 'A3' }
    ] },

    { label: 'A1' },
    { c: 'hero', n: '{name}', t: '……私も、隣に立ちます' },
    { c: 'jinpachi', e: 'surprise', t: '……は?' },
    { c: 'hero', n: '{name}', t: '一人で言わせません' },
    { c: 'jinpachi', e: 'angry', t: 'おまえ、関係ねえだろ!!' },
    { c: 'hero', n: '{name}', t: '関係あります' },
    { c: 'hero', n: '{name}', t: '……私は、記録係です' },
    { c: 'hero', n: '{name}', t: '本当のことを残すのが、仕事です' },

    { t: '彼は、原稿を握った。' },
    { t: 'くしゃくしゃになった。' },
    { c: 'jinpachi', e: 'cry', t: '……っ、……ずりぃ。' },
    { c: 'jinpachi', e: 'cry', t: 'おまえ、ほんとに、ずりぃよ。' },
    { aff: { jinpachi: 4 } },
    { goto: 'A_END' },

    { label: 'A2' },
    { c: 'hero', n: '{name}', t: 'それでも、言うべきです' },
    { c: 'jinpachi', e: 'quiet', t: '……だよな。' },
    { c: 'jinpachi', e: 'sad', t: '……分かってんだよ、そんなの。' },
    { goto: 'A_END' },

    { label: 'A3' },
    { c: 'hero', n: '{name}', t: '……やめても、いいんですよ' },
    { c: 'jinpachi', e: 'surprise', t: '……。' },
    { c: 'jinpachi', e: 'sad', t: '……そう言われると、逆に、やめらんねえな。' },
    { label: 'A_END' },

    { t: '空が、白み始めていた。' },
    { t: '九月十七日。' },
    { t: '午前四時十二分まで、あと三十分。' },
    { hide: true },

    /* ---- 当日 ---- */
    { bg: 'monument', bgm: 'tension' },
    { t: '坂の上。顕彰碑の前。' },
    { t: '人が、集まっていた。' },
    { t: '三十人ほど。ジンパチが百回言った結果だった。' },
    { t: '大森さんも、いた。' },

    { t: '海は、凪いでいた。' },
    { t: '波が、一本もなかった。' },

    { c: 'jinpachi', e: 'quiet', t: '……{name}。' },
    { c: 'hero', n: '{name}', t: 'はい' },
    { c: 'jinpachi', e: 'sad', t: '……手、震えてる。' },
    { c: 'hero', n: '{name}', t: '知ってます' },
    { c: 'jinpachi', e: 'cry', t: '……ちくしょう。' },

    { t: '彼は、碑の台座に上がった。' },
    { t: '原稿は、持っていなかった。' },
    { t: '――途中で、捨てていた。' },

    /* ---- 最終選択 ---- */
    { t: 'ジンパチが、口を開こうとしている。' },
    { t: '――ここで、選ばなければならない。' },
    { sfx: 'heartbeat' },

    { choice: [
      { t: '「嘘のままでいい」と止める', note: '街の希望を守る', set: { count: { finalPick: 0 } }, goto: 'PICK' },
      { t: '隣に立ち、一緒に背負う', note: '真実を共に', set: { count: { finalPick: 1 } }, goto: 'PICK' },
      { t: '突き放す', note: '一人で決めろ', set: { count: { finalPick: 2 } }, goto: 'PICK' }
    ] },

    { label: 'PICK' },
    { if: function (S) { return S.counters.finalPick === 0; }, goto: 'LIE' },
    { if: function (S) { return S.counters.finalPick === 1; }, goto: 'TRUTH' },
    { goto: 'PUSH' },

    /* --- 嘘を守る --- */
    { label: 'LIE' },
    { c: 'hero', n: '{name}', t: 'ジンパチ' },
    { c: 'hero', n: '{name}', t: '……言わなくていいです' },
    { c: 'jinpachi', e: 'surprise', t: '……え。' },
    { c: 'hero', n: '{name}', t: 'いま言っても、誰も助かりません' },
    { c: 'hero', n: '{name}', t: '……街には、希望が要ります' },

    { t: '彼は、しばらく私を見ていた。' },
    { c: 'jinpachi', e: 'sad', t: '……そう、だよな。' },
    { t: '台座から、降りた。' },
    { c: 'jinpachi', e: 'hot', t: '……みんな!! 高いとこへ行ってくれ!!' },
    { c: 'jinpachi', e: 'hot', t: '水が来る!! 早く!!' },
    { t: '避難の指示だけを、彼は叫んだ。' },
    { t: '真実は、一言も言わなかった。' },
    { t: '――英雄の息子として。' },
    { goto: 'JUDGE' },

    /* --- 一緒に背負う --- */
    { label: 'TRUTH' },
    { t: '台座に、上がった。' },
    { t: '彼の隣に。' },
    { c: 'jinpachi', e: 'surprise', t: '……おい。' },
    { c: 'hero', n: '{name}', t: '記録係です' },
    { c: 'hero', n: '{name}', t: '……本当のことを、書きに来ました' },

    { t: 'ジンパチが、笑った。' },
    { t: '泣きながら。' },

    { c: 'jinpachi', e: 'hot', t: '聞いてくれ!!' },
    { t: '声が、坂の下まで届いた。' },
    { c: 'jinpachi', e: 'hot', t: '{{俺の親父は、逃げた}}!!' },
    { t: 'ざわめきが、起きた。' },
    { c: 'jinpachi', e: 'hot', t: '避難誘導なんか、してねえ!!' },
    { c: 'jinpachi', e: 'hot', t: '俺を担いで、真っ先に坂を上った!!' },
    { c: 'jinpachi', e: 'hot', t: '誰も助けてねえ!! 一人もだ!!' },

    { t: '誰かが、何か叫んだ。' },
    { t: '罵声だった。' },
    { t: 'ジンパチは、下がらなかった。' },

    { c: 'jinpachi', e: 'cry', t: '……でも!!' },
    { c: 'jinpachi', e: 'cry', t: '……戻ったんだ!!' },
    { c: 'jinpachi', e: 'cry', t: '俺を置いて、水ん中、戻ったんだよ!!' },
    { c: 'jinpachi', e: 'cry', t: '間に合わなくて、子供一人抱えて、\nそれで、二人とも沈んだ!!' },

    { c: 'jinpachi', e: 'cry', t: '英雄じゃねえ!!' },
    { c: 'jinpachi', e: 'cry', t: '……卑怯もんだ!!' },
    { c: 'jinpachi', e: 'cry', t: '{{でも、俺の親父だ}}!!!' },

    { t: '静かになった。' },
    { t: '風の音だけが、していた。' },

    { t: '大森さんが、一歩前に出た。' },
    { c: 'oomori', t: '……本当よ。' },
    { t: '老婦人の声は、小さかった。' },
    { t: 'それでも、届いた。' },
    { c: 'oomori', t: '私、見てたの。' },
    { c: 'oomori', t: '……あの人、戻ってきたわ。' },
    { flag: 'oomoriTestified' },
    { goto: 'JUDGE' },

    /* --- 突き放す --- */
    { label: 'PUSH' },
    { t: '私は、台座に上がらなかった。' },
    { c: 'hero', n: '{name}', t: '……ジンパチが、決めてください' },
    { c: 'jinpachi', e: 'surprise', t: '……そうか。' },
    { c: 'jinpachi', e: 'sad', t: '……そうだよな。' },

    { t: '彼は、一人で立った。' },
    { t: '口を開いた。' },
    { t: '――声が、出なかった。' },
    { c: 'jinpachi', e: 'cry', t: '……っ' },
    { t: '三十秒、そのままだった。' },
    { t: '結局、彼は避難の指示だけを叫んだ。' },
    { t: '一人では、届かなかった。' },
    { goto: 'JUDGE' },

    /* ---- 大潮 ---- */
    { label: 'JUDGE' },
    { bg: 'sea_calm', bgm: 'tension', sfx: 'wave' },
    { t: '午前四時十二分。' },
    { t: '海が、動いた。' },
    { sfx: 'splash' },
    { shake: true },
    { t: '水位が、上がっていく。' },
    { t: '坂の下から、静かに。' },

    { t: 'ジンパチは、坂の下を見ていた。' },
    { t: '十二年前、父が立っていた場所を。' },

    { c: 'jinpachi', e: 'quiet', t: '……親父。' },
    { c: 'jinpachi', e: 'normal', t: '……俺、逃げねえからな。' },

    { t: '彼は、走り出した。' },
    { t: '――坂の、下へ。' },
    { c: 'hero', n: '{name}', t: 'ジンパチ!!' },
    { c: 'jinpachi', e: 'hot', t: 'まだ人がいる!!' },

    { call: function (S) {
        return 'end_' + EndJudge.judge('jinpachi', S.counters.finalPick);
      } },
    { jump: 'end_E09' }
  ]
});
