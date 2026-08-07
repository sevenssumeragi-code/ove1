/* ============================================================
   ジンパチルート 第一話「碑の前で」
   ============================================================ */
SCN.add('jinpachi_01', {
  title: 'ジンパチ 第一話　碑の前で',
  chapter: 'ジンパチルート',
  next: 'jinpachi_02',
  lines: [
    { bg: 'black', bgm: null },
    { chapterCard: { sub: 'ジンパチルート　八月十九日', main: '第一話　碑の前で' } },

    { bg: 'slope_night', bgm: 'sea' },
    { t: '坂の下。' },
    { t: '街灯の切れた石段に、ジンパチが座っていた。' },
    { t: '膝を抱えていた。' },
    { t: '――あの人が、小さく見えた。' },

    { c: 'jinpachi', e: 'surprise', t: '……なんだよ。' },
    { c: 'hero', n: '{name}', t: '眠れなくて' },
    { c: 'jinpachi', e: 'normal', t: '……ふん。' },
    { t: '隣を、少し空けた。' },
    { t: 'それが、この人の「座れ」だった。' },

    { t: '座った。' },
    { t: '長いこと、二人とも黙っていた。' },
    { t: '――ジンパチが、黙っていた。' },
    { t: 'それが、いちばん不自然なことだった。' },

    { c: 'jinpachi', e: 'quiet', t: '……なあ。' },
    { c: 'jinpachi', e: 'normal', t: '俺、うるせえだろ。' },
    { c: 'hero', n: '{name}', t: 'うるさいです' },
    { c: 'jinpachi', e: 'surprise', t: '……即答かよ。' },
    { c: 'jinpachi', e: 'quiet', t: '……いや。いいんだ。' },
    { c: 'jinpachi', e: 'sad', t: '……うるせえほうが、楽なんだよ。' },

    { choice: [
      { t: '「どうして?」と訊く', set: { aff: { jinpachi: 5 } }, goto: 'A1' },
      { t: '「今は、うるさくない」と言う', set: { aff: { jinpachi: 7 } }, goto: 'A2' },
      { t: '黙って隣にいる', set: { aff: { jinpachi: 6 } }, goto: 'A3' }
    ] },

    { label: 'A1' },
    { c: 'hero', n: '{name}', t: 'どうして、楽なんですか' },
    { c: 'jinpachi', e: 'quiet', t: '……考えなくて済むから。' },
    { c: 'jinpachi', e: 'normal', t: '声出してると、頭ん中、静かになるんだよ。' },
    { c: 'jinpachi', e: 'sad', t: '……黙ってると、うるせえんだ。中が。' },
    { goto: 'A_END' },

    { label: 'A2' },
    { c: 'hero', n: '{name}', t: '……今は、うるさくないです' },
    { c: 'jinpachi', e: 'surprise', t: '……。' },
    { c: 'jinpachi', e: 'quiet', t: '……そうだな。' },
    { c: 'jinpachi', e: 'sad', t: '……こっちが、ほんとの俺かもな。' },
    { t: '自分で言って、自分で嫌そうな顔をした。' },
    { goto: 'A_END' },

    { label: 'A3' },
    { t: '何も言わなかった。' },
    { t: '海の音がした。虫が鳴いていた。' },
    { t: '十分くらい。' },
    { c: 'jinpachi', e: 'normal', t: '……おまえ、しゃべんねえのな。' },
    { c: 'hero', n: '{name}', t: 'はい' },
    { c: 'jinpachi', e: 'quiet', t: '……いいよ、それで。' },
    { c: 'jinpachi', e: 'sad', t: '……うるせえのが二人いると、疲れる。' },
    { label: 'A_END' },
    { hide: true },

    /* ---- 碑へ ---- */
    { bg: 'monument', bgm: 'sad' },
    { t: '深夜。' },
    { t: 'ジンパチが、立ち上がった。' },
    { c: 'jinpachi', e: 'normal', t: '……ちょっと、付き合え。' },
    { t: '坂を上った。' },
    { t: '潮見神社の脇。顕彰碑の前。' },

    { cg: 'cg_jinpachi_01' },
    { t: 'ジンパチは、碑の正面に立った。' },
    { t: '見上げていた。' },
    { t: '――{{初めて}}だった。私が見た限りでは。' },

    { c: 'jinpachi', e: 'quiet', t: '……八年ぶりだ。' },
    { c: 'hero', n: '{name}', t: '見るのが?' },
    { c: 'jinpachi', e: 'normal', t: 'ああ。' },
    { c: 'jinpachi', e: 'quiet', t: '十歳のときに一回見て、それきりだ。' },

    { t: '碑文を、彼は指でなぞった。' },
    { n: '碑文', t: '　最後まで避難誘導にあたり\n　多くの命を救いてここに没す' },

    { c: 'jinpachi', e: 'quiet', t: '……なあ。' },
    { c: 'jinpachi', e: 'normal', t: 'ここ、人数書いてねえんだよ。' },
    { c: 'hero', n: '{name}', t: '……はい' },
    { c: 'jinpachi', e: 'surprise', t: '気づいてたのか。' },
    { c: 'hero', n: '{name}', t: '前に、読みました' },
    { c: 'jinpachi', e: 'sad', t: '……そうか。' },

    { c: 'jinpachi', e: 'quiet', t: '普通は書くんだ。「三名を救い」とか。' },
    { c: 'jinpachi', e: 'sad', t: '……書けなかったんだよ。' },
    { c: 'jinpachi', e: 'sad', t: '{{ゼロ}}だから。' },
    { sfx: 'heartbeat' },
    { flag: 'T4' },
    { flag: 'jinpachiZero' },

    { t: '風が、鳴った。' },

    { choice: [
      { t: '「ゼロって、どういう意味ですか」', set: { aff: { jinpachi: 4 } }, goto: 'B1' },
      { t: '「知ってたんですね」と言う', set: { aff: { jinpachi: 6 } }, goto: 'B2' },
      { t: '何も訊かず、碑を一緒に見る', set: { aff: { jinpachi: 8 } }, note: '同調', goto: 'B3' }
    ] },

    { label: 'B1' },
    { c: 'hero', n: '{name}', t: '……ゼロって、どういう意味ですか' },
    { c: 'jinpachi', e: 'quiet', t: '言葉のままだよ。' },
    { c: 'jinpachi', e: 'sad', t: '親父は、誰も助けてねえ。' },
    { c: 'jinpachi', e: 'angry', t: '……一人もだ。' },
    { c: 'hero', n: '{name}', t: 'それは、噂では' },
    { c: 'jinpachi', e: 'hot', t: '{{見たんだよ}}!!' },
    { t: '声が、境内に響いた。' },
    { c: 'jinpachi', e: 'cry', t: '……俺が、見たんだ。' },
    { goto: 'B_END' },

    { label: 'B2' },
    { c: 'hero', n: '{name}', t: '……知ってたんですね' },
    { c: 'jinpachi', e: 'surprise', t: '……。' },
    { c: 'jinpachi', e: 'quiet', t: 'ああ。' },
    { c: 'jinpachi', e: 'sad', t: '……ずっと、知ってた。' },
    { c: 'jinpachi', e: 'sad', t: '十二年、誰にも言ってねえけどな。' },
    { c: 'hero', n: '{name}', t: '……なぜ、今' },
    { c: 'jinpachi', e: 'quiet', t: '……時間が、ねえからだろ。' },
    { c: 'jinpachi', e: 'normal', t: 'あと一ヶ月で、街が沈む。' },
    { c: 'jinpachi', e: 'sad', t: '……そしたら、碑も沈む。' },
    { c: 'jinpachi', e: 'cry', t: '嘘ごと、沈んじまう。' },
    { goto: 'B_END' },

    { label: 'B3' },
    { t: '何も訊かなかった。' },
    { t: '隣に立って、同じ碑を見た。' },
    { t: '石は冷たそうだった。文字が、少し欠けていた。' },
    { t: '五分くらい、二人でそうしていた。' },
    { c: 'jinpachi', e: 'surprise', t: '……訊かねえのかよ。' },
    { c: 'hero', n: '{name}', t: 'はい' },
    { c: 'jinpachi', e: 'angry', t: '……訊けよ。' },
    { c: 'hero', n: '{name}', t: 'いやです' },
    { c: 'jinpachi', e: 'angry', t: 'なんでだよ!!' },
    { c: 'hero', n: '{name}', t: '……ジンパチが、言いたくなるまで待ちます' },
    { t: '彼は、私を見た。' },
    { t: 'それから、碑を見た。' },
    { c: 'jinpachi', e: 'cry', t: '……ずりぃな、おまえ。' },
    { c: 'jinpachi', e: 'cry', t: 'そういうこと言われたら、俺、しゃべっちまうだろ。' },
    { aff: { jinpachi: 3 } },
    { label: 'B_END' },
    { hide: true },

    /* ---- 六歳の記憶 ---- */
    { bg: 'monument', bgm: 'sad' },
    { t: 'ジンパチは、碑の台座に腰を下ろした。' },
    { t: '背を、碑に預けた。' },

    { c: 'jinpachi', e: 'quiet', t: '……六歳だった。' },
    { c: 'jinpachi', e: 'normal', t: '十二年前の、九月十七日。' },
    { c: 'jinpachi', e: 'quiet', t: '夜中に、親父に叩き起こされた。' },

    { c: 'jinpachi', e: 'normal', t: '「走れ」って言われた。' },
    { c: 'jinpachi', e: 'quiet', t: '走れなかったから、抱えられた。' },
    { c: 'jinpachi', e: 'sad', t: '……肩に、担がれてな。' },
    { c: 'jinpachi', e: 'sad', t: '後ろが、見えるんだよ。担がれると。' },

    { t: '彼は、そこで止まった。' },
    { t: '拳を握って、開いて、また握った。' },

    { c: 'jinpachi', e: 'cry', t: '……人が、いたんだ。' },
    { c: 'jinpachi', e: 'cry', t: 'いっぱい。坂の下に。' },
    { c: 'jinpachi', e: 'cry', t: '手ぇ、伸ばしてた。' },
    { c: 'jinpachi', e: 'cry', t: '……「消防団さん」って、呼んでた。' },

    { c: 'jinpachi', e: 'cry', t: '親父は、振り返らなかった。' },
    { c: 'jinpachi', e: 'cry', t: '一回も。' },
    { c: 'jinpachi', e: 'cry', t: '……坂の上まで、走りきった。' },
    { flag: 'jinpachiSaw' },
    { shake: true },

    { t: '喉が、うまく動かなかった。' },

    { c: 'jinpachi', e: 'sad', t: '……で、俺を置いて、戻ってった。' },
    { c: 'jinpachi', e: 'quiet', t: '「すぐ戻る」って言って。' },
    { c: 'jinpachi', e: 'sad', t: '……戻ってこなかった。' },

    { c: 'jinpachi', e: 'angry', t: '……街のやつらは、「立派だ」って言うんだよ。' },
    { c: 'jinpachi', e: 'angry', t: '「子供を助けてから、人を助けに戻った」ってな。' },
    { c: 'jinpachi', e: 'hot', t: '{{違うんだよ}}!!' },
    { c: 'jinpachi', e: 'cry', t: '……逃げたんだよ、あいつは。' },
    { c: 'jinpachi', e: 'cry', t: '俺を言い訳にして、逃げたんだ。' },

    { choice: [
      { t: '「それでも、戻った」と言う', set: { aff: { jinpachi: 7 } }, goto: 'C1' },
      { t: '「ジンパチのせいじゃない」と言う', set: { aff: { jinpachi: 5 } }, goto: 'C2' },
      { t: '何も言わず、隣に座る', set: { aff: { jinpachi: 8 } }, note: '沈黙', goto: 'C3' }
    ] },

    { label: 'C1' },
    { c: 'hero', n: '{name}', t: '……それでも、戻ったんですよね' },
    { c: 'jinpachi', e: 'angry', t: '戻ったって、誰も助けてねえ。' },
    { c: 'hero', n: '{name}', t: '助けられなかっただけかもしれません' },
    { c: 'jinpachi', e: 'hot', t: '同じことだろうが!!' },
    { c: 'hero', n: '{name}', t: '……違います' },
    { c: 'jinpachi', e: 'surprise', t: '…………' },
    { t: '彼は、それ以上言い返さなかった。' },
    { t: '――言い返せなかったのだと思う。' },
    { goto: 'C_END' },

    { label: 'C2' },
    { c: 'hero', n: '{name}', t: 'ジンパチのせいじゃないです' },
    { c: 'jinpachi', e: 'angry', t: '知ってるよ、そんなの!!' },
    { c: 'jinpachi', e: 'cry', t: '……知ってんだよ。' },
    { c: 'jinpachi', e: 'cry', t: '……でも、俺が担がれてなかったら、\nあいつは逃げなかったかもしれねえだろ。' },
    { t: 'それは、六歳が背負う理屈ではなかった。' },
    { t: 'この人は、十二年、それを背負っていた。' },
    { goto: 'C_END' },

    { label: 'C3' },
    { t: '何も言わずに、隣に座った。' },
    { t: '台座の石は、冷たかった。' },
    { t: '肩が、触れた。' },
    { t: '離さなかった。' },
    { c: 'jinpachi', e: 'cry', t: '……おい。' },
    { c: 'jinpachi', e: 'cry', t: '……なんか、言えよ。' },
    { c: 'hero', n: '{name}', t: '……言うことがないです' },
    { c: 'jinpachi', e: 'cry', t: '……ふざけんな。' },
    { t: '彼は、私の肩に頭を預けた。' },
    { t: '重かった。' },
    { t: '人ひとりぶん、ちゃんと重かった。' },
    { aff: { jinpachi: 4 } },
    { label: 'C_END' },

    { t: '空が、白み始めていた。' },
    { c: 'jinpachi', e: 'quiet', t: '……朝か。' },
    { c: 'jinpachi', e: 'normal', t: '……おい、{name}。' },
    { c: 'hero', n: '{name}', t: 'はい' },
    { c: 'jinpachi', e: 'angry', t: '今の話、{{誰にも言うな}}。' },
    { c: 'jinpachi', e: 'sad', t: '……街のやつらから、英雄取ったら、なんも残んねえんだよ。' },
    { flag: 'jinpachiSecretKept' },
    { bg: 'black', bgm: null }
  ]
});
