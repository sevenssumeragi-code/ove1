/* ============================================================
   ジンパチルート 第四話「もう一人の子供」── 絶望の底
   ============================================================ */
SCN.add('jinpachi_04', {
  title: 'ジンパチ 第四話　もう一人の子供',
  chapter: 'ジンパチルート',
  next: 'jinpachi_05',
  lines: [
    { bg: 'black', bgm: null },
    { chapterCard: { sub: 'ジンパチルート　九月十二日', main: '第四話　もう一人の子供' } },

    { bg: 'boathouse', bgm: 'tension' },
    { t: '九月十二日。' },
    { t: 'ゲルの艇庫に、四人が集まっていた。' },
    { t: 'ジンパチ、ゲル、ヒュウ、私。' },

    { c: 'gel', e: 'normal', t: 'できた。' },
    { t: '机の上に、改造された採音器が置かれていた。' },
    { t: 'もとの三倍の大きさがある。' },
    { c: 'gel', e: 'smirk', t: '出力、上げた。深いとこの残響、採れる。' },
    { c: 'hyu', e: 'normal', t: '……危険ではありませんか。' },
    { c: 'gel', e: 'angry', t: '危険に決まってんでしょ。' },

    { c: 'jinpachi', e: 'normal', t: '……使う。' },
    { c: 'gel', e: 'surprise', t: 'は?' },
    { c: 'jinpachi', e: 'quiet', t: '十二年前の、坂の下の残響を採る。' },
    { c: 'jinpachi', e: 'sad', t: '……親父の、最期を見る。' },

    { c: 'hyu', e: 'angry', t: '正気ですか。' },
    { c: 'jinpachi', e: 'hot', t: '正気だよ!!' },
    { c: 'jinpachi', e: 'sad', t: '……あと五日で、街が沈む。' },
    { c: 'jinpachi', e: 'quiet', t: '沈んだら、もう誰も採れねえ。' },
    { c: 'jinpachi', e: 'sad', t: '……最後の機会なんだよ。' },

    { choice: [
      { t: '一緒に行くと言う', set: { aff: { jinpachi: 8 } }, goto: 'A1' },
      { t: '止める', set: { aff: { jinpachi: 4, hyu: 3 } }, goto: 'A2' }
    ] },

    { label: 'A1' },
    { c: 'hero', n: '{name}', t: '……行きます。一緒に' },
    { c: 'jinpachi', e: 'surprise', t: 'おまえは来なくていい。' },
    { c: 'hero', n: '{name}', t: '行きます' },
    { c: 'jinpachi', e: 'angry', t: '危ねえって言ってんだろ!!' },
    { c: 'hero', n: '{name}', t: '……一人で見たら、ジンパチは、\nまた手を握りしめます' },
    { t: '彼は、包帯を巻いた右手を見た。' },
    { c: 'jinpachi', e: 'quiet', t: '…………' },
    { c: 'jinpachi', e: 'sad', t: '……勝手にしろ。' },
    { goto: 'A_END' },

    { label: 'A2' },
    { c: 'hero', n: '{name}', t: 'やめてください' },
    { c: 'jinpachi', e: 'angry', t: 'なんでだよ!!' },
    { c: 'hero', n: '{name}', t: '……見て、耐えられますか' },
    { c: 'jinpachi', e: 'quiet', t: '……耐えるさ。' },
    { c: 'jinpachi', e: 'sad', t: '……十二年、耐えてきたんだ。' },
    { t: '止められなかった。' },
    { t: 'だから、ついていくことにした。' },
    { label: 'A_END' },
    { hide: true },

    /* ---- 潜行 ---- */
    { bg: 'sunken_deep', bgm: 'sea', sfx: 'wave' },
    { t: '九月十二日、夜。' },
    { t: '坂の下。かつて、人が集まっていた場所。' },
    { t: 'いまは、水の底にある。' },

    { c: 'gel', e: 'normal', t: '深さ、六メートル。' },
    { c: 'gel', e: 'smirk', t: 'あたしが潜る。あんたたちは船。' },
    { c: 'jinpachi', e: 'hot', t: '俺が潜る。' },
    { c: 'gel', e: 'angry', t: '素人が潜って何になんの。' },
    { c: 'jinpachi', e: 'quiet', t: '……頼む。' },
    { t: '「頼む」という言葉に、ゲルが折れた。' },
    { c: 'gel', e: 'sad', t: '……あんた、それ、ずるいよ。' },

    { t: 'ゲルが潜った。' },
    { t: '十五分。' },
    { t: '上がってきた手に、光があった。' },
    { t: '大きい。今までのどれより。' },
    { sfx: 'resonance' },

    { c: 'gel', e: 'quiet', t: '……坂の下の、いちばん濃いとこ。' },
    { c: 'gel', e: 'sad', t: '……重かった。' },
    { hide: true },

    /* ---- 追体験 ---- */
    { bg: 'boathouse', bgm: null },
    { t: '艇庫に戻った。' },
    { t: '光を、床に置いた。' },
    { t: '触れれば、追体験できる。' },

    { c: 'hyu', e: 'quiet', t: '……ジンパチくん。' },
    { c: 'hyu', e: 'normal', t: '一度しか、見られません。' },
    { c: 'hyu', e: 'sad', t: '触れれば、この残響は消えます。' },
    { c: 'jinpachi', e: 'normal', t: '……ああ。' },

    { t: '彼は、手を伸ばした。' },
    { t: '止まった。' },
    { t: '五秒。十秒。' },

    { c: 'jinpachi', e: 'cry', t: '……こえぇ。' },
    { t: 'この人が、初めて、それを言った。' },

    { choice: [
      { t: '手を重ねる', set: { aff: { jinpachi: 10 } }, note: '一緒に見る', goto: 'B1' },
      { t: '「無理しないで」と言う', set: { aff: { jinpachi: 4 } }, goto: 'B2' }
    ] },

    { label: 'B1' },
    { t: '彼の手に、自分の手を重ねた。' },
    { c: 'jinpachi', e: 'surprise', t: '……おい。' },
    { c: 'hero', n: '{name}', t: '一緒に見ます' },
    { c: 'jinpachi', e: 'cry', t: '……ばか。持ってかれるぞ。' },
    { c: 'hero', n: '{name}', t: '半分ずつなら、半分で済みます' },
    { c: 'jinpachi', e: 'cry', t: '……そんな理屈、あるかよ。' },
    { t: 'それでも、手を振り払わなかった。' },
    { goto: 'B_END' },

    { label: 'B2' },
    { c: 'hero', n: '{name}', t: '……無理しないでください' },
    { c: 'jinpachi', e: 'quiet', t: '……無理してえんだよ。' },
    { c: 'jinpachi', e: 'sad', t: '……十二年、無理しなかったからな。' },
    { label: 'B_END' },

    { t: '手が、光に触れた。' },
    { sfx: 'resonance' },
    { flash: '#ffffff' },
    { shake: true },
    { hide: true },

    /* ---- 十二年前 ---- */
    { bg: 'memory', bgm: 'sad' },
    { cg: 'cg_jinpachi_02' },
    { t: '――水の音。' },
    { t: '悲鳴。誰かが誰かの名前を呼んでいる。' },
    { t: '視界が、低い。膝の高さ。' },
    { t: '水が、腰まで来ている。' },

    { t: '見えているのは、仁八郎の視界だった。' },

    { c: 'voice', t: '[[……ちくしょう]]' },
    { c: 'voice', t: '[[ちくしょう、ちくしょう]]' },
    { t: '荒い息。' },
    { t: '走っている。水の中を。上流ではなく――{{下流}}へ。' },

    { c: 'voice', t: '[[誰かいるか!!]]' },
    { c: 'voice', t: '[[返事しろ!! おい!!]]' },
    { t: '返事は、なかった。' },
    { t: '水面には、屋根しか出ていなかった。' },

    { c: 'voice', t: '[[……遅かった]]' },
    { c: 'voice', t: '[[遅かった、遅かった、遅かった]]' },

    { t: 'それから――' },
    { t: '泣き声が、聞こえた。' },
    { t: '子供の。' },

    { c: 'voice', t: '[[!!]]' },
    { t: '水しぶき。' },
    { t: '腕が伸びる。掴む。抱える。' },
    { t: '小さい。軽い。' },
    { t: '――五、六歳くらいの子供。' },

    { c: 'voice', t: '[[大丈夫だ!! 大丈夫だからな!!]]' },
    { c: 'voice', t: '[[名前は!? 名前言えるか!!]]' },
    { t: '子供は、答えなかった。' },
    { t: 'ただ、しがみついていた。' },

    { t: '走る。坂へ。' },
    { t: '水が、胸まで来る。' },
    { t: '重い。' },
    { t: '足が、つかない。' },

    { c: 'voice', t: '[[……あと、少しだ]]' },
    { c: 'voice', t: '[[あと少し、あと少し、あと――]]' },

    { t: '水が、顔を越えた。' },
    { t: '子供を、上に押し上げる。' },
    { t: '両手で。' },
    { t: '自分は、沈みながら。' },

    { c: 'voice', t: '[[……たのむ]]' },
    { c: 'voice', t: '[[……誰か、この子を]]' },

    { t: '青。' },
    { t: '静かになった。' },
    { flash: '#bfe8ff' },
    { sfx: 'splash' },
    { hide: true },

    /* ---- 戻る ---- */
    { bg: 'boathouse', bgm: 'sad' },
    { t: '艇庫の床に、二人で倒れていた。' },
    { t: '光は、消えていた。' },

    { c: 'jinpachi', e: 'cry', t: '……っ、……っ' },
    { t: '声が、出ていなかった。' },
    { t: '口が開いているのに、音がしていなかった。' },

    { c: 'gel', e: 'cry', t: '……ジンパチ。' },
    { c: 'hyu', e: 'quiet', t: '……そっとしておきなさい。' },

    { t: '十分ほどして、彼はやっと声を出した。' },
    { c: 'jinpachi', e: 'cry', t: '……戻ってた。' },
    { c: 'jinpachi', e: 'cry', t: 'ほんとに、戻ってた。' },
    { c: 'jinpachi', e: 'cry', t: '……間に合わなかっただけだった。' },

    { c: 'jinpachi', e: 'cry', t: '……なんで、言ってくんなかったんだよ。' },
    { c: 'jinpachi', e: 'cry', t: '「すぐ戻る」じゃねえだろ。' },
    { c: 'jinpachi', e: 'cry', t: '「助けに行く」って言えよ!!' },
    { c: 'jinpachi', e: 'cry', t: '……そしたら、俺、十二年、\nあんたのこと、嫌いにならずに済んだんだよ!!' },

    { t: '床を、拳で叩いた。' },
    { t: '包帯が、また赤くなった。' },

    { choice: [
      { t: '手を握る', set: { aff: { jinpachi: 9 } }, goto: 'C1' },
      { t: '「あの子供は、誰ですか」と考える', set: { aff: { jinpachi: 5 }, flag: 'whoWasChild' }, note: '疑問', goto: 'C2' }
    ] },

    { label: 'C1' },
    { t: '拳を、握った。' },
    { t: '開かせて、握った。' },
    { c: 'jinpachi', e: 'cry', t: '……離せよ。' },
    { c: 'hero', n: '{name}', t: 'いやです' },
    { c: 'jinpachi', e: 'cry', t: '……{name}。' },
    { c: 'jinpachi', e: 'cry', t: '……呼んでいいって、言ったよな。' },
    { c: 'hero', n: '{name}', t: '……はい' },
    { c: 'jinpachi', e: 'cry', t: '……{name}。' },
    { c: 'jinpachi', e: 'cry', t: '{name}、{name}、{name}。' },
    { t: '名前を、何度も呼んだ。' },
    { t: '握りしめる代わりに。' },
    { aff: { jinpachi: 4 } },
    { goto: 'C_END' },

    { label: 'C2' },
    { c: 'hero', n: '{name}', t: '……あの子供は、誰なんでしょう' },
    { c: 'hyu', e: 'quiet', t: '……押し上げられた、ということは。' },
    { c: 'hyu', e: 'normal', t: '……助かった可能性が、あります。' },
    { c: 'gel', e: 'surprise', t: '生きてるってこと?' },
    { c: 'jinpachi', e: 'surprise', t: '……。' },
    { t: '誰も、答えを持っていなかった。' },
    { t: 'ただ――' },
    { t: 'そのとき、私の背中を、冷たいものが走った。' },
    { t: '十二年前、五歳。' },
    { t: '記憶が、ひとつもない。' },
    { t: '私は、なぜ、この街の潮の匂いを懐かしいと思ったのか。' },
    { flag: 'T7' },
    { shake: true },
    { label: 'C_END' },
    { hide: true },

    /* ---- 決意 ---- */
    { bg: 'monument', bgm: 'sad' },
    { t: '深夜。顕彰碑の前。' },
    { t: 'ジンパチが、立っていた。' },

    { c: 'jinpachi', e: 'normal', t: '……{name}。' },
    { c: 'jinpachi', e: 'quiet', t: '俺、決めた。' },
    { c: 'hero', n: '{name}', t: '何を' },

    { c: 'jinpachi', e: 'sad', t: '……十七日。' },
    { c: 'jinpachi', e: 'quiet', t: '街のやつら全員に、話す。' },
    { c: 'jinpachi', e: 'sad', t: '親父が逃げたことも、戻ったことも、\n誰も助けらんなかったことも。' },
    { c: 'jinpachi', e: 'quiet', t: '……全部だ。' },

    { c: 'hero', n: '{name}', t: '……街から、希望がなくなります' },
    { c: 'jinpachi', e: 'normal', t: 'ああ。' },
    { c: 'jinpachi', e: 'sad', t: '……でもな。' },
    { c: 'jinpachi', e: 'quiet', t: '{{嘘の希望}}で沈むのは、もういやなんだよ。' },

    { t: '彼は、碑を見上げた。' },
    { c: 'jinpachi', e: 'cry', t: '……親父。' },
    { c: 'jinpachi', e: 'cry', t: '……あんた、弱かったな。' },
    { c: 'jinpachi', e: 'cry', t: '……俺も、弱いよ。' },

    { t: '手は、まだ合わせなかった。' },
    { t: '――九月十七日。あと五日。' },
    { flag: 'jinpachiWillTell' },
    { bg: 'black', bgm: null }
  ]
});
