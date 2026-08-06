/* ============================================================
   characters.js  ─ キャラクター定義
   ★ 名前・一人称・語尾・髪色・瞳色を変えたい場合はこのファイルだけを編集する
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

  /* --- 以下2名は、ご提示の設定が途中で途切れていたため仮設定です --- */

  gel: {
    name: 'ゲル',
    age: '18歳',
    role: 'サルベージ屋／アーカイヴ外部協力者',
    color: '#A87FD6',
    hair: '#D8D4DE',
    hairDark: '#A8A2B4',
    eye: '#A87FD6',
    skin: '#f4dcc8',
    clothA: '#3a4450',
    clothB: '#A87FD6',
    hairStyle: 'ponytail',
    kind: 'teen',
    firstPerson: 'あたし',
    profile: '一人称は「あたし」。攻略対象で唯一の女性。港の艇庫でサルベージ屋をしている。'
      + '毒舌の姉御肌で面倒見がいいが、自分のことだけは徹底して後回しにする。',
    secret: '十二年前、四歳の妹ミオの手を自分から離して逃げた。ミオは死んでおらず、'
      + '残響の中に四歳のまま囚われている。引き上げるには等量の記憶を機構に渡す必要がある。',
    growth: '罪を消さず、赦されないまま、憶えたまま前を向く。'
  },

  shiki: {
    name: 'シキ',
    age: '24歳',
    role: '灯屋の管理人／アーカイヴ潮見出張所所員',
    color: '#C9B37E',
    hair: '#E8E6E1',
    hairDark: '#4A4640',
    eye: '#C9B37E',
    skin: '#f0dccb',
    clothA: '#2b3038',
    clothB: '#C9B37E',
    hairStyle: 'silver_short',
    kind: 'coat',
    firstPerson: '俺',
    profile: '一人称は「俺」。低く静かな声で、常体と敬体が混ざる。全部知っている顔をしている。'
      + '毎朝、誰も起きていない時間に味噌汁を作る。',
    secret: '大潮の責任者・柊木彰の息子。レニィの成り立ち、ムニの正体、ゲルの妹、'
      + 'ジンパチの父、ヒュウの余命、そして主人公の記憶を消したことまで、十二年間ひとりで隠してきた。',
    growth: '一人で背負うのをやめ、真実を渡して赦しを乞う。'
  }
};

/* 主人公（立ち絵は出さない） */
CHARS.hero = { name: '主人公', color: '#eef3f8', noSprite: true };

/* モブ */
CHARS.oomori = { name: '大森さん', color: '#b8a898', noSprite: true };
CHARS.hiiragi = { name: '柊木', color: '#8fa8c4', noSprite: true };
CHARS.mio = { name: 'ミオ', color: '#d8c0f0', noSprite: true };
CHARS.voice = { name: '声', color: '#6fd0ff', noSprite: true };
