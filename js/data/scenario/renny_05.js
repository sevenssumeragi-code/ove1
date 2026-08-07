/* ============================================================
   レニィルート 第五話「まばたきの果て」── 最終選択
   ============================================================ */
SCN.add('renny_05', {
  title: 'レニィ 第五話　まばたきの果て',
  chapter: 'レニィルート',
  lines: [
    { bg: 'black', bgm: null },
    { chapterCard: { sub: 'レニィルート　九月九日〜十七日', main: '第五話　まばたきの果て' } },

    /* ---- 九日間 ---- */
    { bg: 'slope_day', bgm: 'hope' },
    { t: '九月九日。' },
    { t: '一日目。坂を数えた。百六十七だった。' },

    { bg: 'lighthouse', bgm: 'hope' },
    { t: '二日目。灯台に上った。' },
    { t: 'ゲルが直した灯りは、夜になると回る。' },
    { c: 'renny', e: 'smile', t: 'ぐるぐるしてる。' },

    { bg: 'tomoriya_kitchen', bgm: 'hope' },
    { t: '三日目。ネオに料理を教わった。' },
    { c: 'neo', e: 'haughty', t: '違う。切り方が雑だ。貴様は不器用すぎる。' },
    { c: 'renny', e: 'sleepy', t: 'ネオさん、こわいねぇ。' },
    { c: 'neo', e: 'angry', t: '「ネオ様」だ。' },

    { bg: 'tomoriya_room', bgm: 'hope' },
    { t: '四日目。ムニが、貝殻をレニィにひとつあげた。' },
    { c: 'muni', e: 'smile', t: 'これ、いちばんきれいなの。' },
    { c: 'renny', e: 'cry', t: '……ありがとう。' },

    { t: '五日目。ジンパチが、坂を三十往復させた。' },
    { t: 'レニィは五往復で倒れた。ジンパチが背負って帰った。' },

    { t: '六日目。ヒュウが、紅茶の淹れ方を教えた。' },
    { c: 'hyu', e: 'proud', t: '……ええ。三年かけて教えるつもりでしたが。' },
    { c: 'hyu', e: 'quiet', t: '……三日で覚えなさい。' },

    { t: '七日目。写真を撮った。七人で。' },
    { t: 'ネオは「くだらん」と言いながら、真ん中に立った。' },

    { t: '八日目。何もしなかった。' },
    { t: '縁側で、二人で座っていた。ずっと。' },
    { c: 'renny', e: 'smile', t: 'これがいちばん、いい日だね。' },
    { aff: { renny: 6 } },
    { hide: true },

    /* ---- 九月十六日の夜 ---- */
    { bg: 'tomoriya_engawa', bgm: 'sea', sfx: 'wave' },
    { t: '九月十六日。夜。' },
    { t: '明日の午前四時十二分に、大潮が来る。' },
    { t: '灯屋の全員が、起きていた。' },
    { t: '誰も、そのことを口にしなかった。' },

    { c: 'renny', e: 'normal', t: 'ねえ、{name}。' },
    { c: 'renny', e: 'smile', t: '僕、九日間、ぜんぶ憶えてるよ。' },
    { c: 'hero', n: '{name}', t: '……本当?' },
    { c: 'renny', e: 'smile', t: 'うん。一日目から。' },
    { c: 'renny', e: 'normal', t: '坂は百六十七で、灯台はぐるぐるして、\nネオさんに怒られて、ムニくんに貝もらって、' },
    { c: 'renny', e: 'smile', t: 'ジンパチに背負われて、ヒュウに紅茶教わって、\n写真撮って、なんにもしない日があった。' },
    { c: 'renny', e: 'cry', t: '……全部、憶えてる。' },
    { c: 'renny', e: 'cry', t: 'はじめてだよ、こんなの。' },

    { t: '彼が「憶えている」と言った。' },
    { t: 'それは、この夏で、いちばん大きな出来事だった。' },
    { flag: 'rennyRemembers' },

    { choice: [
      { t: '「明日も憶えていて」と言う', set: { aff: { renny: 6 } }, goto: 'A1' },
      { t: '「私も、全部憶えてる」と言う', set: { aff: { renny: 8 } }, goto: 'A2' }
    ] },

    { label: 'A1' },
    { c: 'hero', n: '{name}', t: '……明日も、憶えていて' },
    { c: 'renny', e: 'cry', t: '……うん。' },
    { c: 'renny', e: 'cry', t: 'がんばる。' },
    { goto: 'A_END' },

    { label: 'A2' },
    { c: 'hero', n: '{name}', t: '私も、全部憶えてる' },
    { c: 'hero', n: '{name}', t: 'レニィが忘れても、私が言う。\n毎朝、九日ぶん、最初から' },
    { c: 'renny', e: 'cry', t: '……長いよぉ。' },
    { c: 'hero', n: '{name}', t: '短いです' },
    { c: 'renny', e: 'cry', t: '……うん。' },
    { aff: { renny: 3 } },
    { label: 'A_END' },
    { hide: true },

    /* ---- 九月十七日 ---- */
    { bg: 'sea_calm', bgm: 'tension', sfx: 'wave' },
    { t: '九月十七日、午前三時二十分。' },
    { t: '海が、凪いでいた。' },
    { t: '波が、一本もなかった。' },
    { t: '――十二年前と、同じだと、ネオが言った。' },

    { t: 'レニィは、灯屋にいなかった。' },
    { t: '布団は、畳んでいなかった。' },
    { t: 'それが、彼なりの「行ってきます」だった。' },

    { c: 'neo', e: 'normal', t: '……行くのか。' },
    { c: 'hero', n: '{name}', t: 'はい' },
    { c: 'neo', e: 'haughty', t: '止めはせん。' },
    { c: 'neo', e: 'sad', t: '……だが、憶えておけ。' },
    { c: 'neo', e: 'normal', t: 'あれを止められるのは、力ではない。' },
    { c: 'neo', e: 'haughty', t: '{{呼ぶ声}}だ。' },
    { c: 'neo', e: 'normal', t: '……ムニのときと、同じだ。' },
    { flag: 'neoAdvice' },
    { hide: true },

    /* ---- 図書館 ---- */
    { bg: 'library', bgm: null },
    { t: '午前四時。' },
    { t: '旧市民図書館。児童室。' },
    { t: 'レニィが、水の中に立っていた。' },
    { t: '腰まで。もう、下半身は光になっていた。' },
    { sfx: 'resonance' },

    { c: 'renny', e: 'smile', t: '……来たんだ。' },
    { c: 'hero', n: '{name}', t: '来ました' },
    { c: 'renny', e: 'sad', t: 'だめだよぉ。ここ、あぶないよ。' },
    { c: 'hero', n: '{name}', t: '知ってます' },

    { t: '光が、渦を巻いていた。' },
    { t: '天井まで。' },
    { t: '街の記憶が、集まってきている。' },
    { t: '収穫が、始まろうとしていた。' },

    { c: 'renny', e: 'normal', t: 'ねえ、{name}。' },
    { c: 'renny', e: 'smile', t: '僕、いま、すごく静かなんだ。' },
    { c: 'renny', e: 'smile', t: 'ずっと、頭の中がざわざわしてたの。\n知らない人の声が、いっぱいして。' },
    { c: 'renny', e: 'sad', t: '……いま、それが、ぜんぶ静かになった。' },
    { c: 'renny', e: 'smile', t: 'たぶん、みんな、帰る準備してるんだね。' },

    { c: 'renny', e: 'sad', t: '僕もね。' },
    { c: 'renny', e: 'sad', t: '……帰らなきゃ。' },

    /* ---- 最終選択 ---- */
    { t: '――ここで、選ばなければならない。' },
    { sfx: 'heartbeat' },

    { choice: [
      { t: '送り出す', note: '彼の選択を認める', set: { count: { finalPick: 0 } }, goto: 'PICK' },
      { t: '引き止める', note: '帰らせない', set: { count: { finalPick: 1 } }, goto: 'PICK' },
      { t: '一緒に行く', note: '隣に立つ', set: { count: { finalPick: 2 } }, goto: 'PICK' }
    ] },

    { label: 'PICK' },
    { if: function (S) { return S.counters.finalPick === 0; }, goto: 'SEND' },
    { if: function (S) { return S.counters.finalPick === 1; }, goto: 'STOP' },
    { goto: 'TOGETHER' },

    /* --- 送り出す --- */
    { label: 'SEND' },
    { c: 'hero', n: '{name}', t: '……うん' },
    { c: 'hero', n: '{name}', t: '気をつけて' },
    { c: 'renny', e: 'cry', t: '……ありがとう。' },
    { c: 'renny', e: 'smile', t: 'そう言ってもらえて、よかった。' },
    { t: '光が、彼を包んだ。' },
    { t: '胸まで。肩まで。' },
    { c: 'renny', e: 'smile', t: '……{name}。' },
    { c: 'renny', e: 'smile', t: 'ちゃんと、憶えてるよ。九日ぶん。' },
    { c: 'renny', e: 'smile', t: '最後まで、憶えてる。' },
    { t: 'そして、消えた。' },
    { flash: '#ffffff' },
    { goto: 'JUDGE' },

    /* --- 引き止める --- */
    { label: 'STOP' },
    { c: 'hero', n: '{name}', t: '行かないで' },
    { t: '水に入った。腕を掴んだ。' },
    { c: 'renny', e: 'sad', t: '……{name}。' },
    { c: 'renny', e: 'sad', t: '掴んでも、僕、止まらないよ。' },
    { t: '止まらなかった。' },
    { t: '腕が、手の中でほどけていく。' },
    { c: 'hero', n: '{name}', t: 'レニィ!!' },
    { c: 'renny', e: 'cry', t: '……ごめんね。' },
    { c: 'renny', e: 'cry', t: 'こういうの、いちばん、やだった。' },
    { t: '光が、閉じた。' },
    { flash: '#ffffff' },
    { goto: 'JUDGE' },

    /* --- 一緒に行く --- */
    { label: 'TOGETHER' },
    { t: '私は、水に入った。' },
    { t: '止めなかった。掴みもしなかった。' },
    { t: '隣に立った。' },
    { c: 'renny', e: 'surprise', t: '……なにしてるの。' },
    { c: 'hero', n: '{name}', t: '一緒に行く' },
    { c: 'renny', e: 'sad', t: 'だめだよ!! {name}は、人間でしょ!!' },
    { c: 'hero', n: '{name}', t: 'うん' },
    { c: 'hero', n: '{name}', t: 'だから、私が憶えてる' },
    { c: 'renny', e: 'surprise', t: '……え。' },
    { c: 'hero', n: '{name}', t: 'レニィが機構に還っても、私はここにいる' },
    { c: 'hero', n: '{name}', t: 'ここで、レニィを憶えてる' },
    { c: 'hero', n: '{name}', t: '……だから、レニィは、消えない' },

    { t: '光が、止まった。' },
    { sfx: 'resonance' },
    { t: '渦が、ほどけた。' },
    { c: 'renny', e: 'surprise', t: '……あれ。' },
    { c: 'renny', e: 'surprise', t: '……足が、ある。' },
    { goto: 'JUDGE' },

    /* ---- 判定 ---- */
    { label: 'JUDGE' },
    { call: function (S) {
        var id = EndJudge.judge('renny', S.counters.finalPick);
        return 'end_' + id;
      } },
    { jump: 'end_E03' }
  ]
});
