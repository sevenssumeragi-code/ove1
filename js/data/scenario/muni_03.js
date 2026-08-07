/* ============================================================
   ムニルート 第三話「うすくなる」
   ============================================================ */
SCN.add('muni_03', {
  title: 'ムニ 第三話　うすくなる',
  chapter: 'ムニルート',
  next: 'muni_04',
  lines: [
    { bg: 'black', bgm: null },
    { chapterCard: { sub: 'ムニルート　九月三日', main: '第三話　うすくなる' } },

    { bg: 'tomoriya_room', bgm: 'tension' },
    { t: '九月三日。' },
    { t: '大潮まで、十四日。' },

    { t: 'その日、ムニは朝から機嫌が悪かった。' },
    { c: 'muni', e: 'pout', t: '……いかない。' },
    { c: 'jinpachi', e: 'hot', t: '散歩だぞ!! 行くぞ!!' },
    { c: 'muni', e: 'pout', t: 'いかないもん。' },
    { c: 'jinpachi', e: 'surprise', t: '……なんだよ、めずらしいな。' },

    { t: '布団から、出てこなかった。' },
    { t: '五歳が、ふてくされているように見えた。' },
    { t: '――違った。' },

    { t: '布団をめくった。' },
    { sfx: 'heartbeat' },
    { shake: true },

    { t: '{{足が、なかった}}。' },
    { t: '膝から下が、畳の模様と重なっていた。' },
    { flag: 'muniFading' },

    { c: 'muni', e: 'cry', t: '……みちゃった。' },
    { c: 'muni', e: 'cry', t: 'かくしてたのに。' },
    { hide: true },

    /* ---- 全員 ---- */
    { bg: 'tomoriya_room', bgm: 'sad' },
    { t: '全員が、部屋に集まった。' },

    { c: 'gel', e: 'cry', t: '……いつから。' },
    { c: 'muni', e: 'sad', t: '……わかんない。' },
    { c: 'muni', e: 'sad', t: 'きのう、ないから。' },
    { t: '誰も、笑えなかった。' },

    { c: 'hyu', e: 'quiet', t: '……七月の潮鳴りの前は、こうではありませんでした。' },
    { c: 'hyu', e: 'normal', t: '八月十七日、図書館で一度薄くなり、\n呼ばれて戻った。' },
    { c: 'hyu', e: 'sad', t: '……あれ以来、少しずつ、進行しています。' },

    { c: 'neo', e: 'normal', t: '……近いからだ。' },
    { t: '襖のところに、ネオが立っていた。' },
    { c: 'neo', e: 'haughty', t: '収穫が近づけば、索引は本体に引かれる。' },
    { c: 'neo', e: 'sad', t: '……当然のことだ。' },

    { c: 'jinpachi', e: 'hot', t: '{{索引}}ってなんだよ!!' },
    { c: 'neo', e: 'quiet', t: '……いずれ話す。' },
    { c: 'jinpachi', e: 'hot', t: '今話せ!!' },
    { c: 'neo', e: 'angry', t: '……今話せば、あれが聞く。' },

    { t: '全員が、ムニを見た。' },
    { t: 'ムニは、布団の上で、両手で膝のあたりを触っていた。' },
    { t: '――触れなかった。' },

    { c: 'muni', e: 'cry', t: '……ないの。' },
    { c: 'muni', e: 'cry', t: 'ムニの、あし、ないの。' },

    { choice: [
      { t: '名前を呼ぶ', set: { aff: { muni: 8 }, count: { muniCalls: 1 } }, note: '効くはず', goto: 'A1' },
      { t: '足を触ろうとする', set: { aff: { muni: 5 } }, goto: 'A2' },
      { t: '抱き上げる', set: { aff: { muni: 7 } }, goto: 'A3' }
    ] },

    { label: 'A1' },
    { c: 'hero', n: '{name}', t: 'ムニ' },
    { sfx: 'bell' },
    { t: '膝が、戻った。' },
    { c: 'hero', n: '{name}', t: 'ムニ' },
    { t: 'ふくらはぎが、戻った。' },
    { c: 'jinpachi', e: 'surprise', t: '……おい、戻ってんぞ!!' },
    { c: 'hyu', e: 'surprise', t: '名前……。名前ですか。' },
    { c: 'gel', e: 'cry', t: 'ムニ!!' },
    { c: 'renny', e: 'normal', t: 'ムニくん。' },
    { c: 'hyu', e: 'normal', t: 'ムニくん。' },
    { c: 'jinpachi', e: 'hot', t: 'ムニ!!' },
    { t: '足首が戻り、かかとが戻り、つま先が戻った。' },
    { flash: '#bfe8ff' },
    { c: 'muni', e: 'cry', t: '……あった。' },
    { c: 'muni', e: 'cry', t: 'あし、あった!!' },
    { aff: { muni: 4 } },
    { goto: 'A_END' },

    { label: 'A2' },
    { t: '手を伸ばした。' },
    { t: '膝のあたりに。' },
    { t: 'すり抜けた。' },
    { t: '冷たくもなかった。何の感触もなかった。' },
    { c: 'muni', e: 'cry', t: '……さわれないよ。' },
    { c: 'hero', n: '{name}', t: '……うん' },
    { c: 'muni', e: 'cry', t: '{name}も、さわれないの?' },
    { c: 'hero', n: '{name}', t: '……ごめん' },
    { c: 'muni', e: 'cry', t: '……あやまらないで。' },
    { goto: 'A_END' },

    { label: 'A3' },
    { t: '抱き上げた。' },
    { t: '上半身は、抱けた。' },
    { t: '下半身は、腕を通り抜けた。' },
    { t: '半分だけの子供を、抱いていた。' },
    { c: 'muni', e: 'cry', t: '……{name}。' },
    { c: 'muni', e: 'cry', t: 'ムニ、きえちゃう?' },
    { c: 'hero', n: '{name}', t: '……消えない' },
    { c: 'muni', e: 'cry', t: 'ほんと?' },
    { c: 'hero', n: '{name}', t: 'ほんと' },
    { t: '嘘だった。' },
    { t: '嘘をついた。' },
    { t: 'この夏で、初めて。' },
    { label: 'A_END' },
    { hide: true },

    /* ---- 呼ぶ夜 ---- */
    { bg: 'tomoriya_room', bgm: 'sad' },
    { t: 'その夜。' },
    { t: '灯屋の全員が、ムニの部屋にいた。' },
    { t: '誰も、寝なかった。' },

    { t: '順番に、名前を呼んだ。' },
    { c: 'jinpachi', e: 'normal', t: 'ムニ。' },
    { c: 'hyu', e: 'normal', t: 'ムニくん。' },
    { c: 'gel', e: 'normal', t: 'ムニ。' },
    { c: 'renny', e: 'sleepy', t: 'ムニくん。' },
    { c: 'neo', e: 'normal', t: '……ムニ。' },
    { c: 'hero', n: '{name}', t: 'ムニ' },

    { t: '一周して、また最初から。' },
    { t: '一時間。二時間。' },
    { t: '呼ぶたびに、彼は少し濃くなった。' },
    { t: '呼ばない間に、少し薄くなった。' },

    { c: 'muni', e: 'quiet', t: '……ねむい。' },
    { c: 'gel', e: 'cry', t: '寝ちゃだめ!!' },
    { c: 'neo', e: 'haughty', t: '……寝かせろ。' },
    { c: 'gel', e: 'angry', t: 'は!?' },
    { c: 'neo', e: 'normal', t: '起きていても、薄くなる。' },
    { c: 'neo', e: 'sad', t: '……せめて、眠らせてやれ。' },

    { t: 'ムニは、眠った。' },
    { t: '全員が、それを見ていた。' },
    { t: '朝まで、誰も動かなかった。' },
    { hide: true },

    /* ---- 朝 ---- */
    { bg: 'tomoriya_room', bgm: 'hope' },
    { t: '朝。' },
    { t: 'ムニが、目を開けた。' },
    { c: 'muni', e: 'surprise', t: '……あれ。' },
    { c: 'muni', e: 'smile', t: 'みんな、いる。' },
    { t: '足は、あった。' },
    { t: '呼び続けた効果だった。' },

    { c: 'muni', e: 'smile', t: 'あのね。' },
    { c: 'muni', e: 'smile', t: 'ムニ、ゆめ、みたの。' },
    { c: 'hero', n: '{name}', t: 'どんな' },
    { c: 'muni', e: 'normal', t: 'えっとね。' },
    { c: 'muni', e: 'sad', t: '……くらいとこで、ほん、よんでたの。' },
    { c: 'muni', e: 'sad', t: 'ずっと。ひとりで。' },
    { c: 'muni', e: 'normal', t: 'そしたらね。' },
    { c: 'muni', e: 'smile', t: 'きんぱつの おにいちゃんが きたの。' },

    { t: '全員が、ネオを見た。' },
    { t: 'ネオは、窓の外を見ていた。' },

    { c: 'muni', e: 'smile', t: 'それでね。' },
    { c: 'muni', e: 'smile', t: '「いくぞ」って。' },
    { c: 'muni', e: 'normal', t: 'てを、ひっぱってくれたの。' },
    { c: 'muni', e: 'surprise', t: '……あれ。' },
    { c: 'muni', e: 'sad', t: 'ゆめじゃないの、これ?' },
    { flag: 'muniRememberedNeo' },

    { c: 'neo', e: 'quiet', t: '……夢だ。' },
    { c: 'muni', e: 'normal', t: 'そっか。' },
    { c: 'muni', e: 'smile', t: 'ゆめか。' },

    { t: 'ネオは、部屋を出ていった。' },
    { t: '足音が、いつもより速かった。' },
    { aff: { neo: 3, muni: 4 } },
    { hide: true },

    /* ---- 選択 ---- */
    { bg: 'tomoriya_engawa', bgm: 'sea', sfx: 'wave' },
    { t: '昼。縁側。' },
    { t: 'ネオが、そこにいた。' },
    { t: '珍しく、何もしていなかった。' },

    { choice: [
      { t: '「五年前、何をしたんですか」と訊く', set: { aff: { neo: 4 }, flag: 'T6' }, note: '真相', goto: 'B1' },
      { t: '「ありがとうございます」と言う', set: { aff: { neo: 6 } }, goto: 'B2' }
    ] },

    { label: 'B1' },
    { c: 'hero', n: '{name}', t: '五年前、何をしたんですか' },
    { c: 'neo', e: 'surprise', t: '……。' },
    { c: 'neo', e: 'haughty', t: '……何のことだ。' },
    { c: 'hero', n: '{name}', t: 'ムニを、図書館から連れてきましたね' },

    { t: '長い沈黙。' },
    { c: 'neo', e: 'sad', t: '……ああ。' },
    { c: 'neo', e: 'normal', t: '七年、迷った。' },
    { c: 'hero', n: '{name}', t: '七年?' },
    { c: 'neo', e: 'haughty', t: '……あれの存在には、十二年前から気づいていた。' },
    { c: 'neo', e: 'sad', t: 'だが、連れ出せば、機構が不安定になる。' },
    { c: 'neo', e: 'normal', t: '街ひとつの記憶が、暴れる可能性があった。' },
    { c: 'neo', e: 'sad', t: '……だから、七年、放っておいた。' },

    { c: 'neo', e: 'cry', t: '……七年だ。' },
    { c: 'neo', e: 'cry', t: 'あれは、七年、暗い部屋に一人でいた。' },
    { c: 'neo', e: 'cry', t: '……私が、そうさせた。' },

    { t: 'この人が、初めて、自分の罪を言葉にした。' },
    { flag: 'neoSevenYears' },
    { goto: 'B_END' },

    { label: 'B2' },
    { c: 'hero', n: '{name}', t: '……ありがとうございます' },
    { c: 'neo', e: 'surprise', t: '……何がだ。' },
    { c: 'hero', n: '{name}', t: 'ムニを、連れてきてくれて' },
    { c: 'neo', e: 'angry', t: '……礼を言われる筋合いはない。' },
    { c: 'neo', e: 'sad', t: '……七年、放っておいた男だぞ、私は。' },
    { c: 'hero', n: '{name}', t: '……それでも、連れてきました' },
    { c: 'neo', e: 'quiet', t: '…………' },
    { c: 'neo', e: 'cry', t: '……貴様は。' },
    { c: 'neo', e: 'cry', t: '……本当に、質の悪い男だ。' },
    { aff: { neo: 3 } },
    { label: 'B_END' },

    { t: '海を見た。' },
    { t: '九月三日。あと十四日。' },
    { t: '――このまま呼び続ければ、間に合うのだろうか。' },
    { t: '間に合うとは、何に間に合うことなのだろうか。' },
    { t: 'それが、分からなかった。' },
    { bg: 'black', bgm: null }
  ]
});
