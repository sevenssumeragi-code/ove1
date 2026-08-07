/* ============================================================
   グランドルート 第二話「全員に話す」
   ============================================================ */
SCN.add('grand_02', {
  title: 'グランド 第二話　全員に話す',
  chapter: 'グランドルート',
  next: 'grand_03',
  lines: [
    { bg: 'black', bgm: null },
    { chapterCard: { sub: 'GRAND ROUTE　九月十日', main: '第二話　全員に話す' } },

    { bg: 'tomoriya_room', bgm: 'tension' },
    { t: '夕方。灯屋の居間。' },
    { t: '七人が、そろった。' },

    { c: 'jinpachi', e: 'angry', t: '……で、なんだよ。' },
    { c: 'hyu', e: 'normal', t: 'あなたが全員を呼ぶのは、初めてですね。' },
    { c: 'gel', e: 'smirk', t: '……なんか、顔が怖いよ、あんた。' },
    { c: 'renny', e: 'sleepy', t: '……ふぁ。' },
    { c: 'muni', e: 'smile', t: 'みんな、いる!' },
    { c: 'neo', e: 'normal', t: '…………' },

    { t: 'ネオだけが、私を見ていた。' },
    { t: '止めようとして、止めなかった。' },

    { t: '息を、吸った。' },
    { c: 'hero', n: '{name}', t: '……全部、話します' },

    { choice: [
      { t: '全部話す', note: '引き返せない', set: { flag: 'toldEverything' }, goto: 'TELL' },
      { t: '……やめておく', note: '守るために', goto: 'STOP' }
    ] },

    { label: 'STOP' },
    { t: '口を、閉じた。' },
    { t: 'ネオが、ほっとした顔をした。' },
    { t: '――それを見て、決めた。' },
    { c: 'hero', n: '{name}', t: '……いえ' },
    { c: 'hero', n: '{name}', t: '……話します' },
    { c: 'neo', e: 'surprise', t: '……おい。' },
    { c: 'hero', n: '{name}', t: '……あなたが十二年やらなかったことを、\n今日、私がやります' },
    { flag: 'toldEverything' },

    { label: 'TELL' },
    { hide: true },

    /* ---- 開示 ---- */
    { bg: 'tomoriya_room', bgm: 'sad' },

    { t: '話した。' },
    { t: '順番に。ひとつずつ。' },

    { c: 'hero', n: '{name}', t: '……ヒュウは、共鳴過剰症です' },
    { c: 'hero', n: '{name}', t: 'あと三ヶ月です。十一月には、もういません' },
    { c: 'jinpachi', e: 'surprise', t: '……は。' },
    { c: 'hyu', e: 'angry', t: '{name}!!' },
    { c: 'hero', n: '{name}', t: '……ごめんなさい' },
    { c: 'hero', n: '{name}', t: '……でも、隠しておくのは、もうやめます' },

    { c: 'hero', n: '{name}', t: '……ジンパチのお父さんは、逃げました' },
    { c: 'jinpachi', e: 'hot', t: 'おい!!' },
    { c: 'hero', n: '{name}', t: '……でも、戻りました' },
    { c: 'hero', n: '{name}', t: '子供を一人抱えて、坂の下で沈みました' },
    { c: 'hero', n: '{name}', t: '……その子供が、私です' },

    { t: '部屋の空気が、変わった。' },
    { c: 'jinpachi', e: 'surprise', t: '……え。' },
    { c: 'gel', e: 'surprise', t: '……は?' },

    { c: 'hero', n: '{name}', t: '……ゲルの妹は、海にいます' },
    { c: 'hero', n: '{name}', t: '四歳のまま。残響の中に' },
    { c: 'gel', e: 'angry', t: 'ちょっと!!' },
    { c: 'hero', n: '{name}', t: '……ゲルは、九月十七日に、\n記憶を全部渡して、引き上げるつもりです' },
    { c: 'gel', e: 'cry', t: '……なんで、それ。' },

    { c: 'hero', n: '{name}', t: '……ムニは、街の記憶の索引です' },
    { c: 'muni', e: 'surprise', t: '……さくいん?' },
    { c: 'hero', n: '{name}', t: '……十二年前に、この図書館で死んだ子です' },
    { c: 'hero', n: '{name}', t: '本当の名前を思い出せば、消えます' },
    { c: 'muni', e: 'cry', t: '……ムニ、しんでるの?' },

    { c: 'hero', n: '{name}', t: '……レニィは、人ではありません' },
    { c: 'renny', e: 'sleepy', t: 'うん。知ってる。' },
    { c: 'hero', n: '{name}', t: '残響を継ぎ足して作られた器です' },
    { c: 'hero', n: '{name}', t: '……十七日に、真っ先に海へ還ります' },
    { c: 'hyu', e: 'surprise', t: '……なんですって。' },

    { c: 'hero', n: '{name}', t: '……そして、ネオは' },
    { c: 'neo', e: 'quiet', t: '……よせ。' },
    { c: 'hero', n: '{name}', t: '……別の世界で、都市をひとつ斬りました' },
    { c: 'hero', n: '{name}', t: '四十二万人の記憶を、消しました' },
    { c: 'hero', n: '{name}', t: '……それ以来、十二年、眠っていません' },

    { t: '言い終わった。' },
    { t: '部屋が、静かだった。' },
    { t: '嘘みたいに、静かだった。' },
    { sfx: 'heartbeat' },
    { hide: true },

    /* ---- 崩壊 ---- */
    { bg: 'tomoriya_room', bgm: 'sad' },
    { t: '最初に動いたのは、ジンパチだった。' },
    { t: '殴られた。' },
    { shake: true },

    { c: 'jinpachi', e: 'hot', t: '……なんで言うんだよ!!' },
    { c: 'jinpachi', e: 'cry', t: '……知らなきゃ、よかったんだよ!!' },
    { c: 'hero', n: '{name}', t: '……はい' },
    { c: 'jinpachi', e: 'cry', t: '謝んな!!' },

    { c: 'hyu', e: 'angry', t: '……{name}。' },
    { c: 'hyu', e: 'angry', t: '私は、誰にも言わないでほしいと申し上げました。' },
    { c: 'hero', n: '{name}', t: '……はい' },
    { c: 'hyu', e: 'cry', t: '……なぜ、破るのです。' },
    { c: 'hero', n: '{name}', t: '……ヒュウが、一人で消えるのが、いやだからです' },
    { c: 'hyu', e: 'cry', t: '……勝手なことを。' },

    { c: 'gel', e: 'cry', t: '……あたし、あんたのこと、信用してたのに。' },
    { c: 'hero', n: '{name}', t: '……はい' },
    { c: 'gel', e: 'cry', t: '……最低。' },

    { c: 'muni', e: 'cry', t: '……ムニ、きえるの?' },
    { c: 'muni', e: 'cry', t: 'みんな、いなくなるの?' },
    { t: '五歳が、いちばん正確に理解していた。' },

    { c: 'renny', e: 'sad', t: '……{name}。' },
    { c: 'renny', e: 'normal', t: 'みんな、こわがってるよ。' },
    { c: 'hero', n: '{name}', t: '……うん' },
    { c: 'renny', e: 'sleepy', t: '……でもね。' },
    { c: 'renny', e: 'smile', t: '……{{誰も、出ていかないね}}。' },

    { t: '部屋を見た。' },
    { t: '六人が、いた。' },
    { t: '怒っている。泣いている。震えている。' },
    { t: '――一人も、出ていっていない。' },
    { flag: 'nobodyLeft' },
    { hide: true },

    /* ---- 夜 ---- */
    { bg: 'tomoriya_room', bgm: 'sad' },
    { t: '深夜。' },
    { t: '誰も、部屋に戻らなかった。' },
    { t: '居間に、七人がいた。' },

    { c: 'jinpachi', e: 'quiet', t: '……なあ。' },
    { c: 'jinpachi', e: 'sad', t: '……{name}。' },
    { c: 'hero', n: '{name}', t: 'はい' },
    { c: 'jinpachi', e: 'cry', t: '……おまえ、それ、いつから一人で持ってたんだよ。' },

    { t: '答えを、考えた。' },
    { c: 'hero', n: '{name}', t: '……八月からです' },
    { c: 'jinpachi', e: 'cry', t: '……一ヶ月半か。' },
    { c: 'jinpachi', e: 'cry', t: '……重かったろ。' },

    { t: '喉のあたりが、動かなくなった。' },

    { c: 'hyu', e: 'quiet', t: '……そうですね。' },
    { c: 'hyu', e: 'normal', t: 'ネオは、十二年。あなたは、一ヶ月半。' },
    { c: 'hyu', e: 'sad', t: '……この家は、一人で抱える人ばかりだ。' },

    { c: 'gel', e: 'cry', t: '……あたしも、十二年、一人だった。' },
    { c: 'gel', e: 'cry', t: '……人のこと、言えないや。' },

    { c: 'muni', e: 'cry', t: '……ムニも。' },
    { c: 'muni', e: 'cry', t: 'ムニも、ずっと、ひとりだった。' },

    { t: 'そして――' },
    { t: '全員が、同じことに気づいた。' },

    { c: 'hyu', e: 'surprise', t: '……あ。' },
    { c: 'jinpachi', e: 'surprise', t: '……おい。' },
    { c: 'gel', e: 'surprise', t: '……全員じゃん。' },

    { t: 'この家の七人は、全員、一人で何かを抱えていた。' },
    { t: '――それが、この街の病だった。' },
    { flag: 'everyoneAlone' },

    { c: 'neo', e: 'cry', t: '…………' },
    { t: 'ネオが、壁にもたれたまま、目を覆っていた。' },

    { choice: [
      { t: 'ネオの隣に行く', set: { aff: { neo: 6 } }, goto: 'A1' },
      { t: '全員に頭を下げる', set: { aff: { jinpachi: 4, hyu: 4, gel: 4 } }, goto: 'A2' }
    ] },

    { label: 'A1' },
    { t: '隣に、座った。' },
    { c: 'neo', e: 'cry', t: '……来るな。' },
    { c: 'hero', n: '{name}', t: 'いやです' },
    { c: 'neo', e: 'cry', t: '……私は、貴様に、なんと言えばいい。' },
    { c: 'neo', e: 'cry', t: '……十二年、隠していた男が。' },
    { c: 'hero', n: '{name}', t: '……何も言わなくていいです' },
    { c: 'hero', n: '{name}', t: '……もう、一人じゃないので' },
    { c: 'neo', e: 'cry', t: '……っ' },
    { goto: 'A_END' },

    { label: 'A2' },
    { t: '床に、手をついた。' },
    { c: 'hero', n: '{name}', t: '……すみませんでした' },
    { c: 'jinpachi', e: 'angry', t: 'やめろ。' },
    { c: 'hyu', e: 'angry', t: '……頭を上げなさい。' },
    { c: 'gel', e: 'cry', t: '……あんたが謝ることじゃないでしょ。' },
    { c: 'gel', e: 'cry', t: '……悪いのは、この街だよ。' },
    { label: 'A_END' },

    { t: '窓の外が、白み始めていた。' },
    { t: '誰も、眠っていなかった。' },
    { t: '――七人とも。' },

    { c: 'hero', n: '{name}', t: '……ひとつ、提案があります' },
    { c: 'jinpachi', e: 'normal', t: '……なんだよ。' },
    { c: 'hero', n: '{name}', t: '……{{一人で持つのを、やめませんか}}' },

    { t: '九月十一日。' },
    { t: '大潮まで、六日。' },
    { bg: 'black', bgm: null }
  ]
});
