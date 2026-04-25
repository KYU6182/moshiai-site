export const idols = [
  {
    id: 1,
    name: 'ゆいな',
    handle: '@yuina_idol',
    age: 19,
    area: '東京',
    style: '王道',
    points: 1234567,
    fans: '12.34K',
    rank: 1,
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    bio: '普通だった私を、表紙まで連れていってください。応援してくれるみんなと一緒に夢を叶えたいです。',
    live: true
  },
  {
    id: 2,
    name: 'みう',
    handle: '@miu_muse',
    age: 20,
    area: '大阪',
    style: 'ガーリー',
    points: 967842,
    fans: '9.87K',
    rank: 2,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80',
    bio: 'あと少しで夢に届く。最後まで一緒に走ってくれたら嬉しいです。',
    live: false
  },
  {
    id: 3,
    name: 'さくら',
    handle: '@sakura_stage',
    age: 18,
    area: '福岡',
    style: 'KPOP',
    points: 703452,
    fans: '7.03K',
    rank: 3,
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=900&q=80',
    bio: '地元から全国へ。応援が私のステージになります。',
    live: false
  },
  {
    id: 4,
    name: 'あかり',
    handle: '@akari_pop',
    age: 21,
    area: '愛知',
    style: 'ポップ',
    points: 542190,
    fans: '5.42K',
    rank: 4,
    image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&q=80',
    bio: '歌もダンスもまだまだだけど、誰よりも本気です。',
    live: false
  }
]

export const gifts = [
  { name: 'ハート', price: '100pt', emoji: '💗' },
  { name: '花束', price: '500pt', emoji: '💐' },
  { name: 'リボン', price: '1,000pt', emoji: '🎀' },
  { name: 'クラウン', price: '5,000pt', emoji: '👑' }
]

export const posts = [
  {
    idol: 'ゆいな',
    text: '今日も投票してくれてありがとう！あと少しで表紙。絶対にみんなと1位を取りたいです。',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    likes: 1254,
    comments: 256,
    gifts: 789
  },
  {
    idol: 'みう',
    text: '衣装リクエストが届きました♡ 着画でありがとうを届けるね。',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80',
    likes: 987,
    comments: 121,
    gifts: 304
  }
]
