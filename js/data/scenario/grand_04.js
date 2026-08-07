/* ============================================================
   グランドルート 第四話「九月十六日」
   ── 全員が一言ずつ話す夜
   ============================================================ */
SCN.add('grand_04', {
  title: 'グランド 第四話　九月十六日',
  chapter: 'グランドルート',
  next: 'grand_05',
  lines: [
    { bg: 'black', bgm: null },
    { chapterCard: { sub: 'GRAND ROUTE　九月十六日　夜', main: '第四話　九月十六日' } },

    { bg: 'tomoriya_room', bgm: 'hope' },
    { t: '九月十六日。夜。' },
    { t: '灯屋の居間。' },
    { t: '七人が、そろっていた。' },

    { t: '誰も、寝る気がなかった。' },
    { t: '明日の午前四時十二分に、大潮が来る。' },

    { c: 'neo', e: 'haughty', t: '……飯だ。食え。' },
    { t: '七つの椀が、並んだ。' },
    { t: '味噌汁。豆腐と、わかめと、青ねぎ。' },
    { t: '――八月から、ずっと同じだった。' },

    { c: 'jinpachi', e: 'hot', t: 'うめえ!!' },
    { c: 'neo', e: 'haughty', t: '……当然だ。' },
    { c: 'hyu', e: 'normal', t: '……少し、薄い。' },
    { c: 'neo', e: 'angry', t: '……薄くない。' },
    { c: 'hyu', e: 'smile', t: '薄いです。' },
    { c: 'gel', e: 'smirk', t: 'あたしは、これくらいが好き。' },
    { c: 'neo', e: 'normal', t: '……ふん。' },

    { t: '普通の夜だった。' },
    { t: 'それが、いちばん、こわかった。' },
    { hide: true },

    /* ---- 一言ずつ ---- */
    { bg: 'tomoriya_engawa', bgm: 'sad', sfx: 'wave' },
    { t: '深夜一時。縁側。' },
    { t: '七人が、並んで座った。' },
    { t: '海には、光がなかった。' },
    { t: '全部、深いところに集まっていた。' },

    { c: 'jinpachi', e: 'quiet', t: '……なあ。' },
    { c: 'jinpachi', e: 'normal', t: '一人ずつ、なんか言おうぜ。' },
    { c: 'hyu', e: 'surprise', t: '……なぜです。' },
    { c: 'jinpachi', e: 'sad', t: '……知らねえうちに、いなくなられんのが、\n俺は、いちばんきらいだからだよ。' },

    { t: '誰も、反対しなかった。' },
    { hide: true },

    /* --- ジンパチ --- */
    { bg: 'tomoriya_engawa', bgm: 'sad' },
    { c: 'jinpachi', e: 'quiet', t: '……じゃあ、俺から。' },

    { c: 'jinpachi', e: 'sad', t: '……俺、親父のこと、十二年きらいだった。' },
    { c: 'jinpachi', e: 'quiet', t: '逃げたやつだと思ってた。' },
    { c: 'jinpachi', e: 'sad', t: '……で、戻ってたって知って。' },
    { c: 'jinpachi', e: 'cry', t: '……それでも、誰も助けらんなかったって知って。' },

    { c: 'jinpachi', e: 'cry', t: '……いま、思ってる。' },
    { c: 'jinpachi', e: 'cry', t: '……弱くていいんだな、って。' },
    { c: 'jinpachi', e: 'cry', t: '……{name}。' },
    { c: 'jinpachi', e: 'cry', t: '……おまえ、助けてもらってたんだな、あいつに。' },
    { c: 'hero', n: '{name}', t: '……はい' },
    { c: 'jinpachi', e: 'cry', t: '……よかった。' },
    { c: 'jinpachi', e: 'cry', t: '……一人でも、助かってて、よかった。' },
    { aff: { jinpachi: 5 } },
    { hide: true },

    /* --- ヒュウ --- */
    { bg: 'tomoriya_engawa', bgm: 'sad' },
    { c: 'hyu', e: 'normal', t: '……では、私を。' },

    { c: 'hyu', e: 'proud', t: '私は、美しいまま終わりたいと思っていました。' },
    { c: 'hyu', e: 'quiet', t: '三年、そればかり考えていた。' },
    { c: 'hyu', e: 'sad', t: '……ですが。' },

    { t: '彼は、透けた左腕を、袖から出した。' },
    { t: '隠さずに。' },

    { c: 'hyu', e: 'smile', t: '……これを、皆さんに見せております。' },
    { c: 'hyu', e: 'quiet', t: '見苦しいでしょう。' },
    { c: 'hyu', e: 'smile', t: '……ええ。見苦しい。' },
    { c: 'hyu', e: 'cry', t: '……それでも、私です。' },
    { c: 'hyu', e: 'cry', t: '……ご覧なさい。' },
    { flag: 'hyuShowedArm' },
    { aff: { hyu: 5 } },
    { hide: true },

    /* --- ゲル --- */
    { bg: 'tomoriya_engawa', bgm: 'sad' },
    { c: 'gel', e: 'smirk', t: '……じゃあ、あたし。' },

    { c: 'gel', e: 'sad', t: '……あたし、妹の手、離した。' },
    { c: 'gel', e: 'quiet', t: '滑ったんじゃない。自分で、指、開いた。' },
    { c: 'gel', e: 'cry', t: '……十二年、誰にも言わなかった。' },

    { c: 'gel', e: 'cry', t: '……明日、潜って、交換しようと思ってた。' },
    { c: 'gel', e: 'cry', t: '記憶ぜんぶ渡して、あの子、引き上げようって。' },
    { c: 'gel', e: 'cry', t: '……やめた。' },

    { c: 'jinpachi', e: 'surprise', t: '……なんでだよ。' },
    { c: 'gel', e: 'cry', t: '……忘れたら、あたし、\nあの子に「ごめん」って言えないから。' },
    { c: 'gel', e: 'cry', t: '……罪を消したら、罪を認められないんだよ。' },
    { c: 'gel', e: 'cry', t: '……あたし、憶えたまま、生きる。' },
    { flag: 'gelChoseRemember' },
    { aff: { gel: 5 } },
    { hide: true },

    /* --- レニィ --- */
    { bg: 'tomoriya_engawa', bgm: 'sad' },
    { c: 'renny', e: 'sleepy', t: '……じゃあ、僕。' },

    { t: 'レニィは、いつもより白かった。' },
    { t: '指先が、少し透けていた。' },

    { c: 'renny', e: 'smile', t: '僕ね。' },
    { c: 'renny', e: 'normal', t: '中身、全部、借り物なんだ。' },
    { c: 'renny', e: 'sleepy', t: '記憶も、癖も、しゃべり方も。' },
    { c: 'renny', e: 'sad', t: '……ずっと、それが、いやだった。' },

    { c: 'renny', e: 'smile', t: 'でもね。' },
    { c: 'renny', e: 'smile', t: '……この夏のは、借り物じゃないよ。' },

    { c: 'renny', e: 'smile', t: '坂が百六十七段なのも。' },
    { c: 'renny', e: 'smile', t: 'ヒュウの紅茶がおいしいのも。' },
    { c: 'renny', e: 'smile', t: 'ジンパチに踏まれたのも。' },
    { c: 'renny', e: 'smile', t: 'ムニくんに貝もらったのも。' },
    { c: 'renny', e: 'smile', t: 'ゲルさんに拾ってもらったのも。' },
    { c: 'renny', e: 'smile', t: 'ネオさんに怒られたのも。' },
    { c: 'renny', e: 'cry', t: '……{name}に、起こしてもらったのも。' },

    { c: 'renny', e: 'cry', t: '……全部、僕のだよ。' },
    { c: 'renny', e: 'cry', t: 'はじめて、僕のだ。' },
    { flag: 'rennyOwn' },
    { aff: { renny: 5 } },
    { hide: true },

    /* --- ムニ --- */
    { bg: 'tomoriya_engawa', bgm: 'sad' },
    { c: 'muni', e: 'normal', t: '……ムニも、いっていい?' },
    { c: 'jinpachi', e: 'hot', t: 'おう!!' },

    { t: 'ムニは、膝を抱えていた。' },
    { t: '足は、まだあった。' },

    { c: 'muni', e: 'sad', t: 'ムニね。' },
    { c: 'muni', e: 'sad', t: 'ずっと、ひとりだったの。' },
    { c: 'muni', e: 'sad', t: 'くらいところで、ずっと。' },
    { c: 'muni', e: 'cry', t: '……こわかったの。' },

    { c: 'muni', e: 'normal', t: 'でもね。' },
    { c: 'muni', e: 'smile', t: 'いまはね。' },

    { t: 'ムニは、少し考えた。' },
    { t: 'ちゃんとした言葉を探している顔だった。' },

    { c: 'muni', e: 'smile', t: '……ムニ、{{ひとりでも、へいきになったの}}。' },

    { t: '全員が、動きを止めた。' },

    { c: 'muni', e: 'smile', t: 'だってね。' },
    { c: 'muni', e: 'smile', t: 'ひとりでいても、みんな、おぼえてるでしょ。' },
    { c: 'muni', e: 'smile', t: 'だから、ひとりじゃないの。' },

    { t: '五歳が、この夏の答えを、いちばん短く言った。' },
    { flag: 'muniGrew' },
    { aff: { muni: 6 } },
    { hide: true },

    /* --- ネオ --- */
    { bg: 'tomoriya_engawa', bgm: 'sad' },
    { t: '最後は、ネオだった。' },
    { t: '長いこと、口を開かなかった。' },

    { c: 'neo', e: 'quiet', t: '…………' },
    { c: 'neo', e: 'normal', t: '……私は。' },

    { t: '言葉を、探していた。' },
    { t: 'この人が、言葉に詰まるのは、珍しかった。' },

    { c: 'neo', e: 'sad', t: '……私は、都市をひとつ斬った。' },
    { c: 'neo', e: 'quiet', t: '四十二万人だ。' },
    { c: 'neo', e: 'sad', t: '……英雄と呼ばれ、追放された。' },

    { c: 'neo', e: 'cry', t: '……十二年、眠っていない。' },
    { c: 'neo', e: 'cry', t: '目を閉じると、名前が出てくる。' },
    { c: 'neo', e: 'cry', t: '……一人残らず、憶えている。' },

    { c: 'neo', e: 'cry', t: '……ずっと、思っていた。' },
    { c: 'neo', e: 'cry', t: 'これは罰だ、と。' },
    { c: 'neo', e: 'cry', t: '……憶えていることが、私の罰なのだ、と。' },

    { t: '彼は、顔を上げた。' },

    { c: 'neo', e: 'cry', t: '……違った。' },
    { c: 'neo', e: 'cry', t: '罰ではない。' },
    { c: 'neo', e: 'cry', t: '……{{あれは、私が四十二万人を弔う唯一の方法}}だった。' },

    { c: 'neo', e: 'cry', t: '……気づくのに、十二年かかった。' },
    { c: 'neo', e: 'cry', t: '……貴様らに、五日で教えられた。' },
    { flag: 'neoRealized' },
    { aff: { neo: 6 } },

    { t: 'ネオが、頭を下げた。' },
    { t: '深く。' },
    { t: '――この人が、頭を下げるのを、初めて見た。' },

    { c: 'neo', e: 'cry', t: '……すまなかった。' },
    { c: 'neo', e: 'cry', t: '……十二年、隠していた。' },
    { c: 'neo', e: 'cry', t: '……赦さなくていい。' },
    { c: 'neo', e: 'cry', t: '……だが、{{忘れないでくれ}}。' },

    { c: 'jinpachi', e: 'cry', t: '……ばか。' },
    { c: 'jinpachi', e: 'cry', t: '……忘れるわけ、ねえだろ。' },
    { hide: true },

    /* ---- 主人公 ---- */
    { bg: 'tomoriya_engawa', bgm: 'hope', sfx: 'wave' },
    { t: '最後に、私の番になった。' },

    { c: 'hyu', e: 'normal', t: '……{name}。' },
    { c: 'hyu', e: 'smile', t: 'あなたが、まだです。' },

    { t: '何を言えばいいのか、考えた。' },
    { t: 'この夏に起きたことを、全部思い返した。' },

    { choice: [
      { t: '「憶えます」と言う', set: { flag: 'saidRemember' }, goto: 'A1' },
      { t: '「ありがとう」と言う', goto: 'A2' },
      { t: '「明日、全員で帰りましょう」と言う', set: { flag: 'saidComeHome' }, goto: 'A3' }
    ] },

    { label: 'A1' },
    { c: 'hero', n: '{name}', t: '……私は、記録係です' },
    { c: 'hero', n: '{name}', t: '……ずっと、書くのが仕事だと思っていました' },
    { c: 'hero', n: '{name}', t: '違いました' },
    { c: 'hero', n: '{name}', t: '{{憶えるのが、仕事です}}' },
    { c: 'hero', n: '{name}', t: '……だから、憶えます。全員のこと' },
    { c: 'hero', n: '{name}', t: '一人ずつ。全部' },
    { goto: 'A_END' },

    { label: 'A2' },
    { c: 'hero', n: '{name}', t: '……ありがとうございました' },
    { c: 'jinpachi', e: 'surprise', t: '……なんだよ、急に。' },
    { c: 'hero', n: '{name}', t: '……六月に来たとき、私は空っぽでした' },
    { c: 'hero', n: '{name}', t: '……憶えていたいものが、ひとつもなかった' },
    { c: 'hero', n: '{name}', t: 'いまは、多すぎて困ってます' },
    { c: 'gel', e: 'cry', t: '……ばか。' },
    { goto: 'A_END' },

    { label: 'A3' },
    { c: 'hero', n: '{name}', t: '……明日、全員で帰りましょう' },
    { c: 'jinpachi', e: 'surprise', t: '……帰る?' },
    { c: 'hero', n: '{name}', t: '……ここへ。灯屋へ' },
    { c: 'hero', n: '{name}', t: '七人で行って、七人で帰ります' },
    { c: 'muni', e: 'smile', t: '……「ただいま」、いえる?' },
    { c: 'hero', n: '{name}', t: '……言えます' },
    { c: 'muni', e: 'cry', t: '……やくそく。' },
    { label: 'A_END' },

    { t: '空が、白み始めた。' },
    { t: '午前三時。' },

    { c: 'neo', e: 'normal', t: '……時間だ。' },
    { c: 'neo', e: 'haughty', t: '……行くぞ。' },

    { t: '七人が、立ち上がった。' },
    { t: '誰も、震えていなかった。' },
    { bg: 'black', bgm: null }
  ]
});
