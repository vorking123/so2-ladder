import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  const [tab, setTab] = React.useState('首页');
  const [queue, setQueue] = React.useState(false);
  const tabs = ['首页','天梯排名','排行榜','比赛规则'];
  return <div className="app">
    <header><div className="brand"><span className="mark">S</span><div><b>SO2 PREMIER</b><small>对峙2 · 玩家竞技天梯</small></div></div>
      <nav>{tabs.map(t=><button className={tab===t?'active':''} onClick={()=>setTab(t)} key={t}>{t}</button>)}</nav>
      <button className="login" onClick={()=>alert('登录功能需要接入 Supabase Auth 后启用')}>登录 / 注册</button>
    </header>
    <main>
      <section className="hero"><div className="eyebrow">COMMUNITY COMPETITIVE PLATFORM</div><h1>证明你的实力。<br/><em>登上天梯之巅。</em></h1>
      <p>为 Standoff 2 玩家打造的社区竞技平台。网站负责匹配与记录，玩家在游戏内自行组队、进入比赛。</p>
      <div className="actions"><button className="primary" onClick={()=>{setTab('天梯排名');setQueue(true)}}>开始匹配</button><button className="secondary" onClick={()=>setTab('比赛规则')}>了解规则</button></div>
      <div className="stats"><div><b>5v5</b><small>竞技模式</small></div><div><b>RANKED</b><small>积分天梯</small></div><div><b>COMMUNITY</b><small>玩家社区</small></div></div></section>
      <section className="panel"><div className="panel-head"><div><span className="eyebrow">SEASON 01</span><h2>{tab}</h2></div><span className="status">● 系统原型</span></div>
      {tab==='首页' && <div className="cards"><article><span>01</span><h3>公平匹配</h3><p>根据玩家段位与积分寻找实力接近的对手。</p></article><article><span>02</span><h3>段位系统</h3><p>通过比赛结果累计或扣除天梯积分。</p></article><article><span>03</span><h3>战绩记录</h3><p>逐步建设个人资料、比赛历史与排行榜。</p></article></div>}
      {tab==='天梯排名' && <><div className="queue"><div><b>5v5 天梯匹配</b><p>匹配成功后，双方玩家根据页面提示自行进入游戏创建比赛。</p></div><button className={queue?'secondary':'primary'} onClick={()=>setQueue(!queue)}>{queue?'取消匹配':'进入匹配队列'}</button></div>{queue&&<p className="notice">演示状态：真实队列需连接后端 Redis 与匹配服务。</p>}</>}
      {tab==='排行榜' && <div className="empty">排行榜将在接入数据库和比赛结算后显示。</div>}
      {tab==='比赛规则' && <ul className="rules"><li>平台负责组织匹配，不会自动操作或创建官方游戏房间。</li><li>匹配成功后，玩家自行进入 Standoff 2 完成比赛。</li><li>双方按平台规则提交比分，并通过确认流程核验结果。</li><li>严禁作弊、恶意弃赛、伪造战绩与骚扰行为。</li></ul>}
      </section>
    </main><footer>SO2 PREMIER · 非官方玩家社区项目，与 Standoff 2 游戏发行商无隶属关系。</footer>
  </div>;
}
createRoot(document.getElementById('root')).render(<App />);
