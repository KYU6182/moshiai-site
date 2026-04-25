import React, { useMemo, useState } from 'react'
import {
  Home,
  Search,
  Crown,
  Clock3,
  User,
  Heart,
  X,
  Gift,
  Rocket,
  Users,
  Lock,
  Shirt,
  Camera,
  MessageCircle,
  ChevronRight,
  Plus
} from 'lucide-react'
import { idols, gifts, posts } from './data'

const fmt = (num) => `${num.toLocaleString()}pt`

function BottomNav({ active, setActive }) {
  const nav = [
    ['home', 'ホーム', Home],
    ['discover', '見つける', Search],
    ['ranking', 'ランキング', Crown],
    ['timeline', 'タイムライン', Clock3],
    ['mypage', 'マイページ', User]
  ]

  return (
    <nav className="bottomNav">
      {nav.map(([key, label, Icon]) => (
        <button
          key={key}
          className={`navItem ${active === key ? 'active' : ''}`}
          onClick={() => setActive(key)}
        >
          <Icon size={23} fill={active === key ? 'currentColor' : 'none'} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  )
}

function AppHeader({ title = 'もしアイ' }) {
  return (
    <header className="appHeader">
      <button className="circleBtn"><Search size={18} /></button>
      <div className="brand">
        <strong>{title}</strong>
        <small>MAKE YOUR OSHI WIN</small>
      </div>
      <button className="circleBtn notify"><Heart size={17} fill="currentColor" /></button>
    </header>
  )
}

function PhoneShell({ children, label }) {
  return (
    <div className="phoneWrap">
      {label && <div className="screenLabel">{label}</div>}
      <div className="phone">
        <div className="notch" />
        {children}
      </div>
    </div>
  )
}

function HomeScreen({ setActive }) {
  return (
    <div className="screen homeScreen">
      <AppHeader />
      <div className="screenBody">
        <section className="heroCard">
          <img src={idols[0].image} alt="" />
          <div className="heroShade" />
          <div className="heroContent">
            <span className="pill glass">競技vol.01 表紙争奪戦</span>
            <h1>あなたの推し、<br />表紙にできる？</h1>
            <p>推しの人生を、あなたの応援で変える。</p>
            <button className="primaryBtn" onClick={() => setActive('discover')}>推しを見つける</button>
          </div>
        </section>

        <section className="eventMini">
          <h3>開催中のイベント</h3>
          <div className="miniCard">
            <img src={idols[0].image} alt="" />
            <div>
              <strong>競技vol.01 表紙争奪戦</strong>
              <small>残り 02日 12:34:56</small>
            </div>
          </div>
        </section>

        <section className="statsGrid">
          <div><small>参加者</small><strong>128人</strong></div>
          <div><small>総投票</small><strong>8.2M</strong></div>
          <div><small>逆転差</small><strong>12,456pt</strong></div>
        </section>
      </div>
    </div>
  )
}

function DiscoverScreen({ openDetail }) {
  const [index, setIndex] = useState(0)
  const idol = idols[index % idols.length]

  return (
    <div className="screen">
      <AppHeader title="見つける" />
      <div className="screenBody">
        <div className="filterTabs">
          <span className="selected">おすすめ</span>
          <span>NEW</span>
          <span>急上昇</span>
          <span>フォロー中</span>
        </div>

        <section className="swipeCard">
          <img src={idol.image} alt={idol.name} />
          <div className="heroShade" />
          {idol.live && <span className="liveBadge">LIVE</span>}
          <div className="swipeContent">
            <div className="tagRow">
              <span>#{idol.style}</span>
              <span>{idol.area}</span>
            </div>
            <h2>{idol.name}</h2>
            <p>{idol.bio}</p>
            <strong>現在 {idol.rank}位 / {fmt(idol.points)}</strong>
          </div>
        </section>

        <div className="swipeActions">
          <button className="roundLarge" onClick={() => setIndex(index + 1)}><X /></button>
          <button className="loveBtn" onClick={() => openDetail(idol)}><Heart fill="white" /> 推す！</button>
        </div>
      </div>
    </div>
  )
}

function RankingScreen({ openDetail }) {
  return (
    <div className="screen">
      <AppHeader title="ランキング" />
      <div className="screenBody">
        <section className="rankingHero">
          <span>競技vol.01 表紙争奪戦</span>
          <h2>残り 02日 12:34:56</h2>
          <div className="progress"><i style={{ width: '75%' }} /></div>
        </section>

        <div className="filterTabs">
          <span className="selected">総合</span>
          <span>デイリー</span>
          <span>ギフト</span>
          <span>ルーキー</span>
        </div>

        <div className="rankingList">
          {idols.map((idol) => (
            <button className="rankRow" key={idol.id} onClick={() => openDetail(idol)}>
              <b className={`rankNo r${idol.rank}`}>{idol.rank}</b>
              <img src={idol.image} alt={idol.name} />
              <div className="rankInfo">
                <strong>{idol.name}</strong>
                <small>{idol.fans} fans</small>
                <div className="tinyProgress"><i style={{ width: `${Math.max(30, idol.points / idols[0].points * 100)}%` }} /></div>
              </div>
              <div className="rankPts">
                <strong>{fmt(idol.points)}</strong>
                <span>投票</span>
              </div>
            </button>
          ))}
        </div>

        <button className="primaryBtn full">ランキングをもっと見る</button>
      </div>
    </div>
  )
}

function TimelineScreen() {
  return (
    <div className="screen timelineScreen">
      <AppHeader title="タイムライン" />
      <div className="screenBody">
        <div className="filterTabs">
          <span className="selected">フォロー</span>
          <span>おすすめ</span>
          <span>全体</span>
        </div>

        {posts.map((post) => (
          <article className="postCard" key={post.text}>
            <div className="postHead">
              <img src={post.image} alt="" />
              <div>
                <strong>{post.idol}</strong>
                <small>今日のストーリー</small>
              </div>
            </div>
            <p>{post.text}</p>
            <img className="postImage" src={post.image} alt="" />
            <div className="postActions">
              <span>♡ {post.likes}</span>
              <span>💬 {post.comments}</span>
              <span>🎁 {post.gifts}</span>
            </div>
          </article>
        ))}
        <button className="floatPlus"><Plus /></button>
      </div>
    </div>
  )
}

function MyPageScreen() {
  return (
    <div className="screen">
      <AppHeader title="マイページ" />
      <div className="screenBody">
        <section className="profileCard">
          <div className="profileTop">
            <img src={idols[0].image} alt="" />
            <div>
              <strong>名無しプロデューサー</strong>
              <small>推し：ゆいな</small>
            </div>
          </div>
          <div className="profileStats">
            <div><small>今日の票</small><strong>3票</strong></div>
            <div><small>累計応援</small><strong>122,456pt</strong></div>
          </div>
        </section>

        <div className="menuList">
          {[
            [Crown, 'ファンランキング'],
            [Gift, 'ギフト・履歴管理'],
            [Lock, '限定コンテンツ'],
            [Shirt, '衣装リクエスト'],
            [User, '設定・ヘルプ']
          ].map(([Icon, text]) => (
            <button key={text}>
              <Icon size={20} />
              <span>{text}</span>
              <ChevronRight size={18} />
            </button>
          ))}
        </div>

        <section className="campaignBox">
          <div>
            <h3>表紙&巻頭特集<br />開催中！</h3>
            <p>1位は雑誌表紙掲載</p>
          </div>
          <span>👑</span>
        </section>
      </div>
    </div>
  )
}

function VoteScreen() {
  return (
    <div className="phoneStatic">
      <div className="staticHeader">投票・ギフト画面</div>
      <div className="voteMock">
        <h3>ゆいなを応援する</h3>
        <p>所持ポイント 5,000pt</p>
        <div className="voteOptions">
          <button><strong>1票</strong><small>100pt</small></button>
          <button><strong>10票</strong><small>1,000pt</small></button>
          <button><strong>50票</strong><small>5,000pt</small></button>
        </div>
        <button className="primaryBtn full">投票する</button>
        <h4>ギフトを贈る</h4>
        <div className="giftGrid">
          {gifts.map(g => <div key={g.name}><b>{g.emoji}</b><span>{g.name}</span><small>{g.price}</small></div>)}
        </div>
      </div>
    </div>
  )
}

function BoostScreen() {
  return (
    <div className="phoneStatic boostScreen">
      <div className="staticHeader">ブーストタイム</div>
      <div className="boostMock">
        <span>🔥 ブーストタイム開催中！</span>
        <h2>23:45</h2>
        <div className="rocket">🚀</div>
        <p>今がチャンス！<br />推しを一気に上位へ！</p>
        <button className="primaryBtn full">ブーストで投票する</button>
        <div className="progress"><i style={{ width: '62%' }} /></div>
      </div>
    </div>
  )
}

function GuildScreen() {
  return (
    <div className="phoneStatic">
      <div className="staticHeader">ギルド・チーム</div>
      <div className="guildMock">
        <h3>ゆいな神推し隊💗</h3>
        <div className="guildPanel">
          <img src={idols[0].image} alt="" />
          <div>
            <small>チームランキング</small>
            <strong>2位</strong>
          </div>
        </div>
        <p>チーム合計応援力</p>
        <h2>1,234,567pt</h2>
        <div className="progress"><i style={{ width: '72%' }} /></div>
        <h4>メンバーTOP3</h4>
        {['さとし', 'みゆ', 'たくみ'].map((n, i) => <div className="member" key={n}><b>{i+1}</b><span>{n}</span><small>{[234567,123456,96765][i].toLocaleString()}pt</small></div>)}
        <button className="primaryBtn full">チームに参加する</button>
      </div>
    </div>
  )
}

function StoryScreen() {
  return (
    <div className="phoneStatic">
      <div className="staticHeader">ストーリー記事</div>
      <div className="storyMock">
        <img src={idols[0].image} alt="" />
        <h3>普通だった私を、夢を追う女の子の物語へ。</h3>
        <p>ゆいなは、福岡県出身の19歳。小さい頃からアイドルに憧れていたけど、一歩を踏み出せずにいました。</p>
        <p>「今度こそ夢を叶えたい」。その想いに、ファンの応援が集まっています。</p>
        <button className="primaryBtn full">続きを読む</button>
      </div>
    </div>
  )
}

function ClosetScreen() {
  return (
    <div className="phoneStatic closetScreen">
      <div className="staticHeader">Closet of Dreams</div>
      <div className="closetMock">
        <h3>ファンからのプレゼントが<br />実物の衣装に♡</h3>
        <div className="dress">👗</div>
        <strong>ゴシックレースワンピース</strong>
        <small>達成 60%</small>
        <div className="progress"><i style={{ width: '60%' }} /></div>
        <button className="primaryBtn full">Closetを見る</button>
      </div>
    </div>
  )
}

function ContentScreen() {
  return (
    <div className="phoneStatic">
      <div className="staticHeader">限定コンテンツ</div>
      <div className="contentMock">
        <h3>限定コンテンツ</h3>
        {[
          ['ゆいなの限定ボイス', '500ptで解放'],
          ['オフショット動画', '1,000ptで解放'],
          ['1対1メッセージ', '3,000ptで解放']
        ].map(([t, p]) => (
          <div className="locked" key={t}>
            <MessageCircle size={22} />
            <div><strong>{t}</strong><small>{p}</small></div>
            <Lock size={18} />
          </div>
        ))}
      </div>
    </div>
  )
}

function DetailModal({ idol, onClose }) {
  if (!idol) return null

  return (
    <div className="detailModal">
      <button className="closeBtn" onClick={onClose}><X /></button>
      <img className="detailImage" src={idol.image} alt={idol.name} />
      <div className="detailBody">
        <div className="detailTop">
          <div>
            <span>RANK {idol.rank}</span>
            <h2>{idol.name}</h2>
            <p>{idol.age}歳 / {idol.area} / {idol.style}</p>
          </div>
          <button>フォロー</button>
        </div>
        <p className="bioBox">{idol.bio}</p>

        <div className="detailStats">
          <div><small>ポイント</small><strong>{fmt(idol.points)}</strong></div>
          <div><small>ファン</small><strong>{idol.fans}</strong></div>
          <div><small>順位</small><strong>{idol.rank}位</strong></div>
        </div>

        <h3>投票する</h3>
        <div className="voteOptions">
          <button><strong>1票</strong><small>無料</small></button>
          <button><strong>10票</strong><small>¥1,000</small></button>
          <button><strong>50票</strong><small>¥5,000</small></button>
        </div>
        <button className="primaryBtn full">投票する</button>

        <h3>ギフトを贈る</h3>
        <div className="giftGrid">
          {gifts.map(g => <div key={g.name}><b>{g.emoji}</b><span>{g.name}</span><small>{g.price}</small></div>)}
        </div>
      </div>
    </div>
  )
}

function LivePreview() {
  const [active, setActive] = useState('home')
  const [selected, setSelected] = useState(null)

  const screen = useMemo(() => ({
    home: <HomeScreen setActive={setActive} />,
    discover: <DiscoverScreen openDetail={setSelected} />,
    ranking: <RankingScreen openDetail={setSelected} />,
    timeline: <TimelineScreen />,
    mypage: <MyPageScreen />
  })[active], [active])

  return (
    <PhoneShell>
      {screen}
      <BottomNav active={active} setActive={setActive} />
      <DetailModal idol={selected} onClose={() => setSelected(null)} />
    </PhoneShell>
  )
}

function FullStoryboard() {
  return (
    <div className="storyboard">
      <PhoneShell label="①ホーム"><HomeScreen setActive={() => {}} /><BottomNav active="home" setActive={() => {}} /></PhoneShell>
      <PhoneShell label="②推し発見（スワイプ）"><DiscoverScreen openDetail={() => {}} /><BottomNav active="discover" setActive={() => {}} /></PhoneShell>
      <PhoneShell label="③ランキング"><RankingScreen openDetail={() => {}} /><BottomNav active="ranking" setActive={() => {}} /></PhoneShell>
      <PhoneShell label="④タイムライン"><TimelineScreen /><BottomNav active="timeline" setActive={() => {}} /></PhoneShell>
      <PhoneShell label="⑤マイページ"><MyPageScreen /><BottomNav active="mypage" setActive={() => {}} /></PhoneShell>
      <PhoneShell label="推す（応援する）"><DiscoverScreen openDetail={() => {}} /></PhoneShell>
      <PhoneShell label="投票・ギフト画面"><VoteScreen /></PhoneShell>
      <PhoneShell label="ブーストタイム"><BoostScreen /></PhoneShell>
      <PhoneShell label="ギルド（チーム）"><GuildScreen /></PhoneShell>
      <PhoneShell label="ストーリー記事"><StoryScreen /></PhoneShell>
      <PhoneShell label="成長グラフ"><GrowthScreen /></PhoneShell>
      <PhoneShell label="衣装リクエスト"><ClosetScreen /></PhoneShell>
      <PhoneShell label="着画・お礼投稿"><ThanksScreen /></PhoneShell>
      <PhoneShell label="推し一覧"><OshiListScreen /></PhoneShell>
      <PhoneShell label="ポイント履歴"><PointScreen /></PhoneShell>
      <PhoneShell label="限定コンテンツ"><ContentScreen /></PhoneShell>
      <PhoneShell label="イベント・キャンペーン"><CampaignScreen /></PhoneShell>
    </div>
  )
}

function GrowthScreen() {
  return (
    <div className="phoneStatic">
      <div className="staticHeader">成長グラフ</div>
      <div className="growthMock">
        <h3>ダッシュボード</h3>
        <h2>1,234,567pt</h2>
        <div className="chart">
          {[35, 62, 45, 72, 58, 70, 86].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
        </div>
        <div className="profileStats">
          <div><small>ファン数</small><strong>12,345</strong></div>
          <div><small>ランキング</small><strong>3位</strong></div>
        </div>
      </div>
    </div>
  )
}

function ThanksScreen() {
  return (
    <div className="phoneStatic">
      <div className="staticHeader">着画・お礼投稿</div>
      <div className="thanksMock">
        <h3>届いた衣装でお礼を投稿しよう！</h3>
        <img src={idols[1].image} alt="" />
        <button className="primaryBtn full"><Camera size={18} /> 写真を選択して投稿</button>
      </div>
    </div>
  )
}

function OshiListScreen() {
  return (
    <div className="phoneStatic">
      <div className="staticHeader">推し一覧</div>
      <div className="oshiMock">
        {idols.slice(0,3).map(idol => <div key={idol.id} className="oshiRow"><img src={idol.image} alt="" /><div><strong>{idol.name}</strong><small>{fmt(idol.points)}</small></div><span>{idol.rank}位</span></div>)}
        <button className="primaryBtn full">推しを見つける</button>
      </div>
    </div>
  )
}

function PointScreen() {
  return (
    <div className="phoneStatic">
      <div className="staticHeader">ポイント履歴</div>
      <div className="pointMock">
        <h3>保有ポイント</h3>
        <h2>5,000pt</h2>
        <button className="primaryBtn full">ポイントを購入する</button>
        {['投票（ゆいな） -100pt','ギフト（ゆいな） -500pt','デイリーボーナス +50pt'].map(x => <div className="history" key={x}>{x}</div>)}
      </div>
    </div>
  )
}

function CampaignScreen() {
  return (
    <div className="phoneStatic campaignStatic">
      <div className="staticHeader">イベント・キャンペーン</div>
      <div className="campaignMock">
        <div><h3>表紙&巻頭特集を目指そう！</h3><p>1位は表紙＆巻頭4P掲載</p><button>詳しく見る</button></div>
        <div><h3>友達招待キャンペーン</h3><p>招待すると500ptプレゼント</p><button>招待する</button></div>
        <div><h3>新規登録キャンペーン</h3><p>今なら1,000ptプレゼント</p><button>今すぐ登録</button></div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <main className="pageBg">
      <section className="heroIntro">
        <span>もしアイ UI / GitHub Ready</span>
        <h1>推しを勝たせる<br />スマホサイト</h1>
        <p>添付画像の世界観に合わせて、スマホ全体UIをReactで再構築しました。GitHubに入れてそのままVercelで公開できます。</p>
      </section>

      <section className="topLayout">
        <LivePreview />
        <div className="explainBox">
          <h2>動く確認用</h2>
          <p>左のスマホは実際にタップできます。下のナビで画面を切り替え、推しカードやランキングから詳細・投票モーダルを開けます。</p>
          <div className="featureGrid">
            {[
              [Heart, '推し発見', 'スワイプ型で直感的に推しを見つける'],
              [Crown, 'ランキング', '残り時間と順位差で熱狂を作る'],
              [Gift, '投票・ギフト', '無料票から課金応援へつなげる'],
              [Users, 'ギルド', 'ファン同士で勝たせるチーム設計'],
              [Rocket, 'ブースト', '短時間イベントで逆転を演出'],
              [Lock, '限定コンテンツ', 'ボイス・動画・メッセージで収益化']
            ].map(([Icon, title, text]) => (
              <div key={title}>
                <Icon />
                <strong>{title}</strong>
                <small>{text}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sectionHead">
        <h2>全体UI</h2>
        <p>ホーム、発見、ランキング、応援、育成、プロデューサー体験までを一覧で確認できます。</p>
      </section>

      <FullStoryboard />
    </main>
  )
}
