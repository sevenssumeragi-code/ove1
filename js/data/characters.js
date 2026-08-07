/* ============================================================
   characters.js  ─ キャラクター定義
   ★ 名前・一人称・語尾・髪色・瞳色を変えたい場合はこのファイルだけを編集する
   ★ 立ち絵は全キャラ「仮絵」。差し替えは js/data/sprites_placeholder.js を参照
   ============================================================ */
var CHARS = {

  renny: {
    name: 'レニィ',
    age: '17歳',
    role: '記録係見習い（二年目）',
    color: '#5B8DEF',
    hair: '#5B8DEF',
    hairDark: '#3E63AE',
    eye: '#4FA8F0',
    skin: '#f7e3d4',
    clothA: '#dfe6ee',
    clothB: '#8fa8c4',
    hairStyle: 'long_soft',
    kind: 'teen',
    firstPerson: '僕',
    profile: '一人称は「僕」。天然で、いつも眠そうにしている。語尾は「〜だよ」「〜だね」、'
      + 'とろけると「〜だよぉ」になる。灯屋には二年前から住んでいる。'
      + '汐見坂の段数を毎回数えるが、毎回ちがう数になるらしい。',
    secret: '十二年前に旧市民図書館で死んだ少年の残響を核に、柊木彰が周囲の残響を継ぎ足して'
      + '再構成した「器」。彼自身の記憶はすべて借り物であり、二度目の大潮では真っ先に海へ還る。',
    growth: '借り物の過去しかない自分を認めたうえで、「これからの分は僕のだ」と言えるようになる。'
  },

  hyu: {
    name: 'ヒュウ',
    age: '18歳',
    role: '記録係見習い（三年目）',
    color: '#3FBF7F',
    hair: '#3FBF7F',
    hairDark: '#2A8A5C',
    eye: '#E2453C',
    skin: '#f8e6da',
    clothA: '#f2f4f0',
    clothB: '#3FBF7F',
    hairStyle: 'straight',
    kind: 'teen',
    firstPerson: '私',
    translucentHand: true,
    profile: '一人称は「私」。徹底した敬語とナルシシズム。レニィは呼び捨て、ジンパチは「ジンパチくん」。'
      + '灯屋随一の採取技術を持ち、所作は常に完璧。手袋を外さない。',
    secret: '残響との共鳴過剰症。左手と右耳がすでに半透明で、進行すれば身体ごと残響になる。'
      + '三年前、消えかけたレニィを自分の記憶と引き換えに引き上げたことが発症の原因。',
    growth: '「美しいまま終わる」ことをやめ、みっともなく生きることを選ぶ。'
  },

  jinpachi: {
    name: 'ジンパチ',
    age: '18歳',
    role: '記録係見習い（一年目）',
    color: '#E08A2E',
    hair: '#9A6234',
    hairDark: '#70441F',
    eye: '#C98A3E',
    skin: '#f2d8bf',
    clothA: '#2f4a5c',
    clothB: '#E08A2E',
    hairStyle: 'spiky',
    kind: 'teen',
    firstPerson: '俺',
    profile: '一人称は「俺」。熱血漢で俺様気質。潮見生まれ潮見育ち。声が大きく、'
      + '短い文でしゃべる。ただし一人になると、極端に静かになる。',
    secret: '英雄として顕彰されている父・仁八郎は、避難誘導を放棄して逃げた。ジンパチは六歳の'
      + '記憶としてそれを憶えている。父が引き返したのは、もう一人の子供を抱えていたからだった。',
    growth: '偶像ではなく、弱かった父を弱いまま赦し、好きでいることを選ぶ。'
  },

  muni: {
    name: 'ムニ',
    age: '五歳',
    role: '灯屋の住人',
    color: '#7FC7E8',
    hair: '#7FC7E8',
    hairDark: '#579EC4',
    eye: '#8FB6CC',
    skin: '#fbe8dc',
    clothA: '#ffe0b0',
    clothB: '#7FC7E8',
    hairStyle: 'fluffy',
    kind: 'child',
    firstPerson: 'ムニ',
    profile: '五歳。自分を「ムニ」と呼ぶ。甘えん坊で寂しがり屋。語尾は「〜なの」「〜だもん」。'
      + '貝殻を集めている。五年前から灯屋にいるが、ひとつも歳を取っていない。',
    secret: '十二年前、旧市民図書館の児童室に最後まで残っていた子供。保存機構は彼を'
      + '「街の記憶の索引」として使った。忘れられれば薄くなり、本当の名前を思い出せば消える。',
    growth: '索引であることをやめ、ただの子供として「ひとりでいられる」ようになる。'
  },

  gel: {
    name: 'ゲル',
    age: '18歳',
    role: 'サルベージ屋／アーカイヴ外部協力者',
    color: '#A87FD6',
    hair: '#A87FD6',
    hairDark: '#7A55A8',
    eye: '#C9A24A',
    skin: '#f4dcc8',
    clothA: '#3a4450',
    clothB: '#A87FD6',
    hairStyle: 'semi_bob',
    kind: 'teen',
    firstPerson: '私',
    secondPerson: 'お前',
    profile: '一人称は「私」。攻略対象で唯一の女性だが、女性らしい話し方をまったくしない。'
      + '語尾は「〜だ」「〜だな」の断定で、二人称は「お前」。'
      + '紫の髪をセミロングのボブにしている。港の艇庫でサルベージ屋をしている。'
      + 'ぶっきらぼうな姉御肌で面倒見がいいが、自分のことだけは徹底して後回しにする。',
    secret: '十二年前、四歳の妹ミオの手を自分から離して逃げた。ミオは死んでおらず、'
      + '残響の中に四歳のまま囚われている。引き上げるには等量の記憶を機構に渡す必要がある。',
    growth: '罪を消さず、赦されないまま、憶えたまま前を向く。'
  },

  neo: {
    name: 'ネオ',
    age: '不詳',
    role: '灯屋の家主／アーカイヴ潮見出張所 名目上の所員',
    color: '#E8C86A',
    hair: '#E8C86A',
    hairDark: '#B99332',
    eye: '#C8CEDA',
    skin: '#f2dcc6',
    clothA: '#1f2530',
    clothB: '#E8C86A',
    hairStyle: 'gold_long',
    kind: 'coat',
    firstPerson: '私',
    secondPerson: '貴様',
    profile: '一人称は「私」、二人称は「貴様」。高飛車で高圧的、語尾は「〜だ」「〜だな」と'
      + '断定を好む。腰まである金髪を無造作に垂らし、常に一振りの剣を携えている。'
      + '十二年前から灯屋に住み着いており、なぜか毎朝、誰よりも早く飯を作っている。',
    secret: '異空間から来た魔法剣士。彼の世界にも同じ「機構」が現れ、ネオはそれを止めるために'
      + '都市をひとつ、住人ごと剣で斬り捨てた過去を持つ。彼の剣技「断章」は物ではなく記憶を斬る。'
      + 'レニィを繋ぎ止めているのも、ムニを海没区から連れ帰ったのも、'
      + '十二年前に主人公の記憶を斬ったのも彼である。',
    growth: '剣を置き、一人で背負うのをやめ、真実を渡して赦しを乞う。'
  }
};

/* 主人公（立ち絵は出さない） */
CHARS.hero = { name: '主人公', color: '#eef3f8', noSprite: true };

/* モブ */
CHARS.oomori = { name: '大森さん', color: '#b8a898', noSprite: true };
CHARS.hiiragi = { name: '柊木', color: '#8fa8c4', noSprite: true };
CHARS.mio = { name: 'ミオ', color: '#d8c0f0', noSprite: true };
CHARS.voice = { name: '声', color: '#6fd0ff', noSprite: true };
