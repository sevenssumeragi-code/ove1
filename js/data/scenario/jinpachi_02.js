/* ============================================================
   ジンパチルート 第二話「静かなジンパチ」
   ============================================================ */
SCN.add('jinpachi_02', {
  title: 'ジンパチ 第二話　静かなジンパチ',
  chapter: 'ジンパチルート',
  next: 'jinpachi_03',
  lines: [
    { bg: 'black', bgm: null },
    { chapterCard: { sub: 'ジンパチルート　八月二十四日', main: '第二話　静かなジンパチ' } },

    { bg: 'tomoriya_room', bgm: 'daily' },
    { t: '灯屋の朝は、まだ、うるさかった。' },
    { c: 'jinpachi', e: 'hot', t: '食え!! 全部食え!! 残すな!!' },
    { c: 'hyu', e: 'normal', t: 'ジンパチくん。あなたの分を人によそわないでください。' },
    { c: 'jinpachi', e: 'angry', t: 'おまえが痩せてんのが悪い!!' },
    { c: 'hyu', e: 'angry', t: '私は元来、細身なのです。' },
    { c: 'renny', e: 'sleepy', t: '……ふぁ。' },
    { c: 'jinpachi', e: 'hot', t: 'レニィ!! 起きろ!!' },
    { c: 'renny', e: 'smile', t: '起きてるよぉ。' },
    { c: 'jinpachi', e: 'angry', t: '目、閉じてんだろ!!' },

    { t: 'いつもどおりだった。' },
    { t: '――いつもどおり、すぎた。' },
    { t: '昨夜、この人が泣いていたことを、\n知っているのは私だけだった。' },
    { hide: true },

    /* ---- 二人きり ---- */
    { bg: 'harbor', bgm: 'sea', sfx: 'wave' },
    { t: '昼。港の倉庫で、録貝の整理をした。' },
    { t: 'ジンパチと、二人で。' },

    { t: '静かだった。' },
    { t: '彼は、一言も喋らなかった。' },
    { t: '一時間。' },

    { c: 'hero', n: '{name}', t: 'ジンパチ' },
    { c: 'jinpachi', e: 'normal', t: '……ん。' },
    { c: 'hero', n: '{name}', t: '静かですね' },
    { c: 'jinpachi', e: 'quiet', t: '……悪ぃかよ。' },
    { c: 'hero', n: '{name}', t: 'いえ' },

    { t: '彼は、貝を一枚ずつ、棚に並べていた。' },
    { t: '丁寧に。ラベルの向きを揃えて。' },
    { t: '――この人は、二人きりだと、こういう人だった。' },

    { c: 'jinpachi', e: 'quiet', t: '……おまえの前だと、うるさくしなくていいんだよな。' },
    { c: 'hero', n: '{name}', t: 'どうしてですか' },
    { c: 'jinpachi', e: 'sad', t: '……知ってるだろ、もう。中身。' },
    { c: 'jinpachi', e: 'normal', t: '知られてるやつの前で、演技しても意味ねえ。' },

    { choice: [
      { t: '「演技だったんですか」と訊く', set: { aff: { jinpachi: 5 } }, goto: 'A1' },
      { t: '「どっちのジンパチも、ジンパチです」と言う', set: { aff: { jinpachi: 8 } }, note: '肯定', goto: 'A2' }
    ] },

    { label: 'A1' },
    { c: 'hero', n: '{name}', t: '……あの熱血は、演技だったんですか' },
    { c: 'jinpachi', e: 'quiet', t: '……半分な。' },
    { c: 'jinpachi', e: 'sad', t: '親父が、そういうやつだったんだよ。' },
    { c: 'jinpachi', e: 'normal', t: '声がでかくて、飯食わせたがりで、\n人の心配ばっかりしてて。' },
    { c: 'jinpachi', e: 'sad', t: '……で、逃げた。' },
    { c: 'jinpachi', e: 'cry', t: '……真似してんだよ、俺。' },
    { c: 'jinpachi', e: 'cry', t: '逃げたやつの、真似を。' },
    { flag: 'jinpachiImitates' },
    { goto: 'A_END' },

    { label: 'A2' },
    { c: 'hero', n: '{name}', t: 'どっちのジンパチも、ジンパチです' },
    { c: 'jinpachi', e: 'surprise', t: '……あ?' },
    { c: 'hero', n: '{name}', t: 'うるさいジンパチも、静かなジンパチも、\n私は両方知っています' },
    { c: 'hero', n: '{name}', t: '……どっちも、同じ人です' },
    { t: '貝を持つ手が、止まった。' },
    { c: 'jinpachi', e: 'quiet', t: '…………' },
    { c: 'jinpachi', e: 'cry', t: '……そういうこと、さらっと言うなよ。' },
    { c: 'jinpachi', e: 'cry', t: '……こっちが、困るだろ。' },
    { aff: { jinpachi: 4 } },
    { label: 'A_END' },
    { hide: true },

    /* ---- 他の四人 ---- */
    { bg: 'tomoriya_room', bgm: 'daily' },
    { t: '夕方。灯屋に戻ると、騒ぎになっていた。' },
    { c: 'gel', e: 'angry', t: 'だから、それは無理だって言ってんの!!' },
    { c: 'hyu', e: 'angry', t: '可能性の話をしています。' },
    { c: 'gel', e: 'angry', t: '可能性じゃ人は助かんないの!!' },

    { t: '床に、図面が広がっていた。' },
    { t: 'ゲルが描いたらしい。海没区の地図。' },
    { c: 'hyu', e: 'normal', t: 'ああ、{name}。ちょうどよかった。' },
    { c: 'hyu', e: 'quiet', t: '……九月十七日に、街から逃げる算段をしています。' },
    { c: 'gel', e: 'normal', t: 'あたしの艇で、何人運べるかって話。' },
    { c: 'gel', e: 'sad', t: '……二万三千人は、無理だけどね。' },

    { c: 'jinpachi', e: 'hot', t: '全員だ。' },
    { t: '声が、部屋を割った。' },
    { c: 'jinpachi', e: 'hot', t: '全員助ける。二万三千人、全員だ。' },
    { c: 'gel', e: 'angry', t: '無理だって!!' },
    { c: 'jinpachi', e: 'hot', t: '無理でもやんだよ!!' },
    { c: 'jinpachi', e: 'angry', t: '……無理だから諦めるって、\nそれ、{{逃げる}}のと同じだろうが。' },

    { t: '部屋が、静かになった。' },
    { t: 'この人が「逃げる」という言葉を使うとき、\nいつも、別の意味が乗っている。' },

    { c: 'gel', e: 'sad', t: '……あんた。' },
    { c: 'gel', e: 'smirk', t: '……ま、そうだよね。' },
    { c: 'gel', e: 'normal', t: '無理でも、数だけは出す。' },
    { c: 'hyu', e: 'proud', t: 'ええ。それでこそ、ジンパチくんです。' },
    { c: 'jinpachi', e: 'angry', t: 'うるせえ。' },
    { aff: { jinpachi: 4, gel: 2, hyu: 2 } },
    { flag: 'evacPlan' },

    { c: 'renny', e: 'sleepy', t: '……ジンパチ。' },
    { c: 'jinpachi', e: 'normal', t: 'あ?' },
    { c: 'renny', e: 'normal', t: '前より、声、大きくなったね。' },
    { c: 'jinpachi', e: 'surprise', t: '……そうか?' },
    { c: 'renny', e: 'smile', t: 'うん。無理してるときの声だよ、それ。' },
    { t: 'この人は、いつも、いちばん見えている。' },
    { c: 'jinpachi', e: 'angry', t: '……うるせえ。' },
    { hide: true },

    /* ---- 夜 ---- */
    { bg: 'tomoriya_engawa', bgm: 'sea', sfx: 'wave' },
    { t: '夜。縁側。' },
    { t: 'ジンパチが、包帯を巻いていた。' },
    { t: '右手。指の関節が、割れていた。' },

    { c: 'hero', n: '{name}', t: 'それ' },
    { c: 'jinpachi', e: 'normal', t: '……壁だよ。' },
    { c: 'hero', n: '{name}', t: '嘘です' },
    { c: 'jinpachi', e: 'surprise', t: '……あ?' },
    { c: 'hero', n: '{name}', t: '……壁なら、指の甲が割れます。\nそれ、掌側です' },

    { t: '彼は、手を隠した。' },
    { c: 'jinpachi', e: 'quiet', t: '……よく見てんな、おまえ。' },
    { c: 'hero', n: '{name}', t: '記録係なので' },
    { c: 'jinpachi', e: 'sad', t: '……握りしめただけだよ。' },
    { c: 'jinpachi', e: 'quiet', t: '……爪が、刺さっただけだ。' },

    { choice: [
      { t: '手当てをする', set: { aff: { jinpachi: 8 } }, goto: 'B1' },
      { t: '「やめてください」と言う', set: { aff: { jinpachi: 5 } }, goto: 'B2' }
    ] },

    { label: 'B1' },
    { t: '救急箱を持ってきた。' },
    { t: '包帯を、巻き直した。' },
    { c: 'jinpachi', e: 'angry', t: '……いいって。自分でやる。' },
    { c: 'hero', n: '{name}', t: '下手です。血が止まってません' },
    { c: 'jinpachi', e: 'quiet', t: '……。' },
    { t: 'されるがままだった。' },
    { t: '手が、大きかった。' },
    { t: 'そして、震えていた。' },
    { c: 'hero', n: '{name}', t: '……ジンパチ' },
    { c: 'jinpachi', e: 'normal', t: 'なんだよ。' },
    { c: 'hero', n: '{name}', t: '……握りしめるとき、私を呼んでください' },
    { c: 'jinpachi', e: 'surprise', t: '……は?' },
    { c: 'hero', n: '{name}', t: '一人だと、握りしめるでしょう。\n二人なら、しないかもしれない' },
    { t: '包帯の端を、結んだ。' },
    { c: 'jinpachi', e: 'cry', t: '……っ' },
    { c: 'jinpachi', e: 'cry', t: '……おまえ、ほんと。' },
    { c: 'jinpachi', e: 'cry', t: '……卑怯だぞ。' },
    { aff: { jinpachi: 4 } },
    { flag: 'callMeInstead' },
    { goto: 'B_END' },

    { label: 'B2' },
    { c: 'hero', n: '{name}', t: '……やめてください' },
    { c: 'jinpachi', e: 'angry', t: '俺の手だろ。' },
    { c: 'hero', n: '{name}', t: 'そうですけど' },
    { c: 'jinpachi', e: 'quiet', t: '……悪ぃ。' },
    { c: 'jinpachi', e: 'sad', t: '……気ぃつける。' },
    { t: '気をつける、で済む人ではなかった。' },
    { label: 'B_END' },

    { t: '海には、光がなかった。' },
    { c: 'jinpachi', e: 'quiet', t: '……なあ。' },
    { c: 'jinpachi', e: 'normal', t: '明日、大森さんとこ行くぞ。' },
    { c: 'hero', n: '{name}', t: '返還ですか' },
    { c: 'jinpachi', e: 'sad', t: '……二回目の再生だ。' },
    { c: 'jinpachi', e: 'quiet', t: '……あと二回で、あの人の旦那は、完全に消える。' },
    { c: 'jinpachi', e: 'normal', t: '……街が沈む前に、返しとかねえと。' },
    { flag: 'oomoriSecondVisit' },
    { bg: 'black', bgm: null }
  ]
});
