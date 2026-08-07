/* ============================================================
   ムニルート 第一話「割れた貝」
   ※ 本ルートは家族・庇護の絆ルート。恋愛描写は一切発生しない
   ============================================================ */
SCN.add('muni_01', {
  title: 'ムニ 第一話　割れた貝',
  chapter: 'ムニルート',
  next: 'muni_02',
  lines: [
    { bg: 'black', bgm: null },
    { chapterCard: { sub: 'ムニルート　八月十九日', main: '第一話　割れた貝' } },

    { bg: 'tomoriya_room', bgm: 'sea' },
    { t: '深夜。ムニの部屋。' },
    { t: '襖を、そっと開けた。' },

    { t: '布団の上で、丸くなっていた。' },
    { t: '泣き疲れて眠ったらしい。' },
    { t: '枕が、濡れていた。' },

    { t: '座った。' },
    { t: 'そのまま、しばらく寝顔を見ていた。' },
    { t: '五歳の寝顔は、五歳の寝顔だった。' },
    { t: '――五年間、ずっと。' },

    { c: 'muni', e: 'quiet', t: '……ん。' },
    { c: 'muni', e: 'surprise', t: '……{name}?' },
    { c: 'hero', n: '{name}', t: 'ごめん。起こした' },
    { c: 'muni', e: 'sad', t: '……ううん。' },
    { c: 'muni', e: 'cry', t: '……おきててよかった。' },
    { c: 'hero', n: '{name}', t: 'どうして' },
    { c: 'muni', e: 'cry', t: '……ねたら、みんな、いなくなるかもだから。' },

    { choice: [
      { t: '「朝までいる」と約束する', set: { aff: { muni: 8 }, flag: 'stayTillMorning' }, note: '約束', goto: 'A1' },
      { t: '一緒に横になる', set: { aff: { muni: 7 } }, goto: 'A2' },
      { t: '「大丈夫だよ」と言う', set: { aff: { muni: 4 } }, goto: 'A3' }
    ] },

    { label: 'A1' },
    { c: 'hero', n: '{name}', t: '朝まで、ここにいる' },
    { c: 'muni', e: 'surprise', t: 'ほんと?' },
    { c: 'hero', n: '{name}', t: 'ほんと' },
    { c: 'muni', e: 'normal', t: '……ゆびきり。' },
    { t: '小指を、出された。' },
    { t: '小さかった。私の指の半分もない。' },
    { t: '結んだ。' },
    { c: 'muni', e: 'smile', t: 'ゆーびきーりげんまん。' },
    { c: 'muni', e: 'smile', t: '……ゆびきった。' },
    { t: '彼は、そのまま眠った。' },
    { t: '小指を、離さなかった。' },
    { goto: 'A_END' },

    { label: 'A2' },
    { t: '隣に、横になった。' },
    { c: 'muni', e: 'surprise', t: '……えっ。' },
    { c: 'muni', e: 'smile', t: 'いいの?' },
    { c: 'hero', n: '{name}', t: 'いいよ' },
    { t: 'ムニが、くっついてきた。' },
    { t: '体温が、低かった。' },
    { t: '――レニィと、同じくらい。' },
    { goto: 'A_END' },

    { label: 'A3' },
    { c: 'hero', n: '{name}', t: '大丈夫だよ' },
    { c: 'muni', e: 'sad', t: '……なにが?' },
    { t: '答えられなかった。' },
    { t: '「大丈夫」は、たぶん、いちばん軽い言葉だった。' },
    { label: 'A_END' },
    { hide: true },

    /* ---- 貝殻 ---- */
    { bg: 'tomoriya_room', bgm: 'daily' },
    { t: '翌朝。' },
    { t: 'ムニは、貝殻を並べていた。' },
    { t: '畳いっぱいに。百二十枚以上。' },

    { c: 'muni', e: 'normal', t: 'かぞえてるの。' },
    { c: 'hero', n: '{name}', t: '何枚あるの?' },
    { c: 'muni', e: 'smile', t: 'いっぱい。' },
    { t: '十二より先を数えられない子の「いっぱい」だった。' },

    { t: '手伝った。' },
    { t: '一枚ずつ、拾って、渡す。' },
    { t: '貝は、どれも白くて、少しずつ形が違った。' },

    { c: 'muni', e: 'smile', t: 'これはね、パンやさんの。' },
    { c: 'muni', e: 'normal', t: 'これはね、じてんしゃのおじさん。' },
    { c: 'muni', e: 'smile', t: 'これはね、いつも おこってるおばあちゃん。' },
    { c: 'hero', n: '{name}', t: '……全部、憶えてるの' },
    { c: 'muni', e: 'smile', t: 'うん!' },

    { t: 'そして――' },
    { t: '手が、滑った。' },
    { sfx: 'glass' },
    { flash: '#ffffff' },
    { t: '一枚、落ちた。' },
    { t: '畳の上で、割れた。' },
    { shake: true },

    { t: '音が、しなかった。' },
    { t: '割れる音がしなかった。' },
    { t: '――{{解ける}}ように、消えた。' },
    { sfx: 'resonance' },

    { c: 'muni', e: 'surprise', t: '……あ。' },
    { c: 'hero', n: '{name}', t: 'ごめん!! ごめん、ムニ、私が' },
    { c: 'muni', e: 'sad', t: '……いいの。' },
    { c: 'muni', e: 'sad', t: '……ときどき、われるの。' },
    { flag: 'brokeShell' },

    { c: 'hero', n: '{name}', t: '……何の貝だった?' },
    { c: 'muni', e: 'normal', t: 'えっとね。' },
    { c: 'muni', e: 'surprise', t: '……あれ。' },
    { c: 'muni', e: 'cry', t: '……わかんない。' },
    { c: 'muni', e: 'cry', t: 'さっきまで、わかったのに。' },

    { t: '喉のあたりが、動かなかった。' },
    { hide: true },

    /* ---- 翌日 ---- */
    { bg: 'slope_day', bgm: 'tension' },
    { t: '翌日。' },
    { t: '大森さんの家の前を通った。' },
    { t: '庭に、犬小屋があった。' },
    { t: '――空だった。' },

    { c: 'oomori', t: 'あら、アーカイヴさん。' },
    { c: 'hero', n: '{name}', t: 'こんにちは。……あの、犬は' },
    { c: 'oomori', t: '犬?' },
    { t: '大森さんが、首をかしげた。' },
    { c: 'oomori', t: 'うち、犬なんて飼ってないわよ。' },
    { c: 'hero', n: '{name}', t: '……でも、小屋が' },
    { c: 'oomori', t: 'ああ、あれ。' },
    { c: 'oomori', t: '……なんで、あるのかしらねえ。' },
    { c: 'oomori', t: 'ずっと、あるのよ。' },
    { sfx: 'heartbeat' },
    { shake: true },
    { flag: 'dogGone' },

    { t: '走って、帰った。' },
    { hide: true },

    /* ---- ネオに問う ---- */
    { bg: 'tomoriya_kitchen', bgm: 'tension' },
    { c: 'hero', n: '{name}', t: 'ネオ' },
    { c: 'neo', e: 'normal', t: '……騒がしい。' },
    { c: 'hero', n: '{name}', t: 'ムニの貝が、割れました' },
    { t: '包丁が、止まった。' },
    { c: 'neo', e: 'surprise', t: '……何枚だ。' },
    { c: 'hero', n: '{name}', t: '一枚' },
    { c: 'neo', e: 'quiet', t: '……そうか。' },

    { c: 'hero', n: '{name}', t: '大森さんの家から、犬が消えました' },
    { c: 'hero', n: '{name}', t: '……犬小屋だけ残って、犬がいなかったことになってました' },

    { t: 'ネオは、しばらく黙っていた。' },
    { c: 'neo', e: 'haughty', t: '……{name}。' },
    { c: 'neo', e: 'normal', t: 'あの貝は、{{街の記憶}}だ。' },
    { c: 'neo', e: 'haughty', t: '一枚が、一人ぶん。あるいは、一匹ぶん。' },
    { c: 'neo', e: 'sad', t: '……割れれば、その記憶は世界から消える。' },
    { flag: 'T3' },
    { flag: 'shellIsMemory' },

    { c: 'hero', n: '{name}', t: '……なぜ、ムニが持ってるんですか' },
    { c: 'neo', e: 'normal', t: '……。' },
    { c: 'neo', e: 'haughty', t: 'それは、まだ言わん。' },
    { c: 'hero', n: '{name}', t: 'ネオ' },
    { c: 'neo', e: 'angry', t: '{{まだ言わん}}。' },
    { c: 'neo', e: 'sad', t: '……知れば、貴様は、あれに優しくできなくなる。' },

    { choice: [
      { t: '食い下がる', set: { aff: { neo: 3, muni: 2 } }, goto: 'B1' },
      { t: '引き下がる', set: { aff: { muni: 5 } }, goto: 'B2' }
    ] },

    { label: 'B1' },
    { c: 'hero', n: '{name}', t: '……教えてください' },
    { c: 'neo', e: 'angry', t: 'しつこい男だ、貴様は。' },
    { c: 'hero', n: '{name}', t: '……知らないままだと、また落とします' },
    { t: 'ネオの手が、止まった。' },
    { c: 'neo', e: 'sad', t: '……それは、そうだな。' },
    { c: 'neo', e: 'normal', t: 'ひとつだけ言う。' },
    { c: 'neo', e: 'haughty', t: '{{あの貝を、あれから取り上げるな}}。' },
    { c: 'neo', e: 'sad', t: '……あれは、貝を持っていないと、薄くなる。' },
    { flag: 'dontTakeShells' },
    { goto: 'B_END' },

    { label: 'B2' },
    { c: 'hero', n: '{name}', t: '……分かりました' },
    { c: 'neo', e: 'surprise', t: '……引き下がるのか。' },
    { c: 'hero', n: '{name}', t: 'はい' },
    { c: 'hero', n: '{name}', t: '……いま知ったら、ムニの顔を、\n見られなくなる気がするので' },
    { c: 'neo', e: 'quiet', t: '…………' },
    { c: 'neo', e: 'sad', t: '……賢明だ。' },
    { c: 'neo', e: 'haughty', t: '……いや。' },
    { c: 'neo', e: 'normal', t: '……優しい、と言うべきか。' },
    { label: 'B_END' },
    { hide: true },

    /* ---- 夜 ---- */
    { bg: 'tomoriya_room', bgm: 'sea' },
    { t: '夜。' },
    { t: 'ムニは、貝を数え直していた。' },
    { t: '同じ数に、ならなかった。' },

    { c: 'muni', e: 'sad', t: '……あわない。' },
    { c: 'hero', n: '{name}', t: 'ムニ' },
    { c: 'muni', e: 'cry', t: 'ムニが、いっこ、なくしたから。' },
    { c: 'hero', n: '{name}', t: '……私が落としたんだよ' },
    { c: 'muni', e: 'sad', t: 'ううん。' },
    { c: 'muni', e: 'sad', t: 'ムニが、わたしたから。' },

    { t: 'この子は、いつも、自分のせいにする。' },
    { t: '五歳が、それを憶えている。' },

    { c: 'hero', n: '{name}', t: '……ムニ' },
    { c: 'hero', n: '{name}', t: 'その貝、私にも持たせて' },
    { c: 'muni', e: 'surprise', t: 'えっ。' },
    { c: 'hero', n: '{name}', t: '半分。私が持つ' },
    { c: 'hero', n: '{name}', t: '……そしたら、二人で憶えられるでしょう' },

    { t: 'ムニが、動かなくなった。' },
    { t: 'それから、貝を一枚、両手で差し出した。' },
    { c: 'muni', e: 'cry', t: '……いちばん、きれいなの。' },
    { c: 'hero', n: '{name}', t: 'それは、最初にもらったよ' },
    { c: 'muni', e: 'cry', t: '……にばんめに、きれいなの。' },

    { t: '受け取った。' },
    { t: '冷たかった。' },
    { t: '手のひらで、小さく音がした。' },
    { sfx: 'bell' },
    { t: '女の人の笑い声だった。' },
    { t: 'とても、短い。' },
    { aff: { muni: 6 } },
    { flag: 'sharedShells' },
    { bg: 'black', bgm: null }
  ]
});
