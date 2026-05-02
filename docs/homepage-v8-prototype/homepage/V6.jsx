// V6 — Full platform pitch: Swap · Perps · Predict · Discover · Portfolio
// "One app. Every market." Shows the 5-surface product as a single unified loop.

function V6Hero() {
  return (
    <section style={{position:'relative',padding:'120px 32px 64px',overflow:'hidden'}}>
      <div style={{position:'absolute',inset:0,backgroundImage:'radial-gradient(circle at 50% 30%, rgba(202,253,92,.08) 0%, transparent 55%)',pointerEvents:'none'}}/>
      <div style={{maxWidth:1280,margin:'0 auto',position:'relative'}}>
        <div style={{display:'flex',gap:10,alignItems:'center',marginBottom:22,flexWrap:'wrap'}}>
          <Eyebrow>v4.2.1 · Solana · Ethereum · BSC</Eyebrow>
          <span style={{fontFamily:'var(--font-mono)',fontSize:10,color:'#CAFD5C',letterSpacing:'.12em',padding:'3px 8px',background:'rgba(202,253,92,.12)',borderRadius:9999}}>● FIVE PRODUCTS · ONE APP</span>
        </div>
        <h1 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:92,lineHeight:1.02,letterSpacing:'-.02em',margin:0,maxWidth:1180}}>
          One app. <span className="grad-accent">Every market.</span>
        </h1>
        <div style={{display:'grid',gridTemplateColumns:'1.2fr 1fr',gap:64,marginTop:32,alignItems:'end'}}>
          <p style={{fontFamily:'var(--font-sans)',fontSize:18,color:'var(--fg-secondary)',lineHeight:1.6,margin:0,maxWidth:660}}>
            Spot, perps, prediction, discovery, portfolio — unified across Solana, Ethereum and BSC. Deploy your own exchange, or trade every venue from a single keyboard.
          </p>
          <div style={{display:'flex',gap:10,justifyContent:'flex-end',flexWrap:'wrap'}}>
            <Btn primary size="lg">Start trading</Btn>
            <Btn ghost size="lg">Deploy your DEX</Btn>
          </div>
        </div>

        {/* The 5 surfaces as a horizontal strip */}
        <div style={{marginTop:64,border:'1px solid rgba(145,158,171,.16)',borderRadius:16,overflow:'hidden',display:'grid',gridTemplateColumns:'repeat(5, 1fr)'}}>
          {[
            ['01','Swap',       'Aggregated routing across Jupiter, 1inch, PancakeSwap', '$612M · 30d', '#CAFD5C'],
            ['02','Perps',      'Up to 50× · funding every hour · isolated or cross',    '$4.12B OI',   '#00B8D9'],
            ['03','Predict',    'Poly + Kalshi liquidity · UMA / manual resolution',      '1,284 markets','#B58BFF'],
            ['04','Discover',   'GMGN-style scanner · smart money · alerts',              '12M tokens',  '#22C55E'],
            ['05','Portfolio',  'Multi-chain · multi-wallet · unified P&L and tax',       '4 wallets',   '#FFAB00'],
          ].map((p,i)=> (
            <div key={i} style={{padding:20,borderRight:i<4?'1px solid rgba(145,158,171,.08)':'none',display:'flex',flexDirection:'column',gap:8}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <span style={{fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'.14em',color:'var(--fg-secondary)'}}>{p[0]}</span>
                <span style={{width:8,height:8,borderRadius:9999,background:p[4]}}/>
              </div>
              <div style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:22,letterSpacing:'-.01em'}}>{p[1]}</div>
              <div style={{fontFamily:'var(--font-sans)',fontSize:12,color:'var(--fg-secondary)',lineHeight:1.45,minHeight:54}}>{p[2]}</div>
              <div className="tabular" style={{fontFamily:'var(--font-mono)',fontSize:11,color:'#fff',paddingTop:8,borderTop:'1px dashed rgba(145,158,171,.1)'}}>{p[3]}</div>
            </div>
          ))}
        </div>

        {/* Aggregated platform stats */}
        <div style={{marginTop:32,display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:0,border:'1px solid rgba(145,158,171,.12)',borderRadius:12,overflow:'hidden'}}>
          {[
            ['Platform volume · 30d',  '$12.4B',   '+18% mo'],
            ['Active traders · 7d',     '184,210',  '+6.2%'],
            ['Tenants live',            '42',       '+6 this mo'],
            ['Combined TVL',            '$8.92M',   '+$1.4M'],
          ].map((r,i)=> (
            <div key={i} style={{padding:'18px 22px',borderRight:i<3?'1px solid rgba(145,158,171,.08)':'none'}}>
              <div style={{fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'.12em',textTransform:'uppercase',color:'var(--fg-secondary)'}}>{r[0]}</div>
              <div className="tabular" style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:28,marginTop:6}}>{r[1]}</div>
              <div className="tabular" style={{fontFamily:'var(--font-mono)',fontSize:11,color:'#CAFD5C',marginTop:2}}>{r[2]}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Product showcase row — alternating layout with a schematic mock
function ProductRow({ num, title, tag, color, bullets, mock, flip }) {
  return (
    <section style={{padding:'96px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1280,margin:'0 auto',display:'grid',gridTemplateColumns:flip?'1fr 1.1fr':'1.1fr 1fr',gap:64,alignItems:'center'}}>
        <div style={{order:flip?2:1}}>
          <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:16}}>
            <Eyebrow>{`0${num} / 05 · ${tag}`}</Eyebrow>
            <span style={{flex:1,height:1,background:'rgba(145,158,171,.12)',maxWidth:80}}/>
          </div>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:48,lineHeight:1.1,letterSpacing:'-.015em',margin:0,maxWidth:540}}>{title}</h2>
          <ul style={{listStyle:'none',padding:0,margin:'28px 0 0',display:'flex',flexDirection:'column',gap:12}}>
            {bullets.map((b,i)=> (
              <li key={i} style={{display:'grid',gridTemplateColumns:'auto 1fr',gap:14,alignItems:'baseline',paddingBottom:12,borderBottom:i<bullets.length-1?'1px dashed rgba(145,158,171,.1)':'none'}}>
                <span style={{fontFamily:'var(--font-mono)',fontSize:10,color,letterSpacing:'.14em'}}>{`—${String(i+1).padStart(2,'0')}`}</span>
                <div>
                  <div style={{fontFamily:'var(--font-sans)',fontSize:15,fontWeight:600,color:'#fff'}}>{b[0]}</div>
                  <div style={{fontFamily:'var(--font-sans)',fontSize:13,color:'var(--fg-secondary)',marginTop:3,lineHeight:1.5}}>{b[1]}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div style={{order:flip?1:2}}>{mock}</div>
      </div>
    </section>
  );
}

// Schematic mocks (mini previews of each kit)
function SwapMock() {
  return (
    <div style={{background:'linear-gradient(180deg,#131411,#0B0B0B)',border:'1px solid rgba(145,158,171,.16)',borderRadius:14,padding:20}}>
      <div style={{display:'flex',gap:4,padding:3,background:'#000',borderRadius:9999,border:'1px solid rgba(145,158,171,.12)',marginBottom:14}}>
        {['SWAP','LIMIT','PERPS'].map((m,i)=> <span key={m} style={{flex:1,textAlign:'center',padding:'6px 0',borderRadius:9999,background:i===0?'#CAFD5C':'transparent',color:i===0?'#000':'var(--fg-secondary)',fontFamily:'var(--font-sans)',fontSize:11,fontWeight:700,letterSpacing:'.06em'}}>{m}</span>)}
      </div>
      {[['You pay','1250','USDC','#2775CA','$'],['You get','42.81','SOL','linear-gradient(135deg,#9945FF,#14F195)','S']].map((r,i)=>(
        <div key={i} style={{padding:14,background:'#000',borderRadius:10,border:i===1?'1px solid rgba(202,253,92,.24)':'1px solid rgba(145,158,171,.1)',marginBottom:i===0?-8:0}}>
          <div style={{fontFamily:'var(--font-mono)',fontSize:9,color:'var(--fg-secondary)',letterSpacing:'.1em',marginBottom:6}}>{r[0].toUpperCase()}</div>
          <div style={{display:'flex',alignItems:'center',gap:8}}>
            <span className="tabular" style={{flex:1,fontFamily:'var(--font-display)',fontWeight:700,fontSize:24,color:i===1?'#CAFD5C':'#fff'}}>{r[1]}</span>
            <div style={{display:'flex',alignItems:'center',gap:6,padding:'4px 8px',background:'rgba(145,158,171,.08)',borderRadius:9999}}>
              <div style={{width:18,height:18,borderRadius:9999,background:r[3],color:'#000',fontFamily:'var(--font-mono)',fontSize:9,fontWeight:700,display:'flex',alignItems:'center',justifyContent:'center'}}>{r[4]}</div>
              <span style={{fontFamily:'var(--font-sans)',fontWeight:600,fontSize:12}}>{r[2]}</span>
            </div>
          </div>
        </div>
      ))}
      <div style={{height:36,marginTop:14,borderRadius:9999,background:'#CAFD5C',color:'#000',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'var(--font-sans)',fontSize:12,fontWeight:700}}>Swap USDC → SOL</div>
    </div>
  );
}

function PerpsMock() {
  const pts = Array.from({length:48},(_,i)=> 50 + Math.sin(i*.4)*15 + (i/48)*20);
  const mn = Math.min(...pts), mx = Math.max(...pts);
  const path = pts.map((p,i)=> `${i===0?'M':'L'} ${(i/47)*100} ${100-((p-mn)/(mx-mn))*100}`).join(' ');
  return (
    <div style={{background:'#0B0B0B',border:'1px solid rgba(145,158,171,.16)',borderRadius:14,padding:16}}>
      <div style={{display:'flex',alignItems:'baseline',justifyContent:'space-between',marginBottom:8}}>
        <div>
          <div className="tabular" style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:26}}>$192.08</div>
          <div style={{fontFamily:'var(--font-mono)',fontSize:10,color:'var(--fg-secondary)',letterSpacing:'.08em'}}>SOL-USD · PERP · 10×</div>
        </div>
        <div className="tabular" style={{fontFamily:'var(--font-mono)',fontSize:11,color:'#22C55E'}}>+4.68% · 24h</div>
      </div>
      <div style={{position:'relative',height:120,background:'#000',border:'1px solid rgba(145,158,171,.08)',borderRadius:8,overflow:'hidden'}}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
          <defs><linearGradient id="v6p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CAFD5C" stopOpacity=".35"/><stop offset="1" stopColor="#CAFD5C" stopOpacity="0"/></linearGradient></defs>
          <path d={`${path} L 100 100 L 0 100 Z`} fill="url(#v6p)"/>
          <path d={path} fill="none" stroke="#CAFD5C" strokeWidth=".8" vectorEffect="non-scaling-stroke"/>
        </svg>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:6,marginTop:10}}>
        {[['LONG','#22C55E'],['SHORT','#FF8163']].map((s,i)=> <div key={i} style={{padding:'8px 0',borderRadius:6,background:i===0?s[1]:'rgba(145,158,171,.08)',color:i===0?'#000':'var(--fg-secondary)',fontFamily:'var(--font-mono)',fontSize:11,fontWeight:700,letterSpacing:'.08em',textAlign:'center'}}>{s[0]}</div>)}
      </div>
      <div style={{display:'flex',justifyContent:'space-between',marginTop:10,fontFamily:'var(--font-mono)',fontSize:10,color:'var(--fg-secondary)'}}>
        <span>Funding · <span style={{color:'#22C55E'}}>+0.0084%</span></span>
        <span>OI · <span style={{color:'#fff'}}>$812M</span></span>
        <span>Liq · <span style={{color:'#FF8163'}}>$176.20</span></span>
      </div>
    </div>
  );
}

function PredictMock() {
  return (
    <div style={{background:'#0B0B0B',border:'1px solid rgba(145,158,171,.16)',borderRadius:14,padding:18}}>
      <div style={{fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'.12em',color:'var(--fg-secondary)',marginBottom:8}}>POLITICS · UMA ORACLE</div>
      <div style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:18,lineHeight:1.3,marginBottom:16,maxWidth:360}}>Will the Fed cut rates by 50bps at the June '26 meeting?</div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,marginBottom:14}}>
        <div style={{padding:'12px 14px',borderRadius:8,border:'1px solid rgba(34,197,94,.4)',background:'rgba(34,197,94,.1)',display:'flex',justifyContent:'space-between',alignItems:'baseline'}}>
          <span style={{fontFamily:'var(--font-mono)',fontSize:10,color:'#22C55E',letterSpacing:'.1em'}}>YES</span>
          <span className="tabular" style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:22,color:'#22C55E'}}>62¢</span>
        </div>
        <div style={{padding:'12px 14px',borderRadius:8,border:'1px solid rgba(255,86,48,.25)',display:'flex',justifyContent:'space-between',alignItems:'baseline'}}>
          <span style={{fontFamily:'var(--font-mono)',fontSize:10,color:'#FF8163',letterSpacing:'.1em'}}>NO</span>
          <span className="tabular" style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:22,color:'#FF8163'}}>38¢</span>
        </div>
      </div>
      <div style={{height:6,borderRadius:3,background:'linear-gradient(to right, #22C55E 0%, #22C55E 62%, rgba(255,86,48,.4) 62%, rgba(255,86,48,.4) 100%)',marginBottom:10}}/>
      <div style={{display:'flex',justifyContent:'space-between',fontFamily:'var(--font-mono)',fontSize:10,color:'var(--fg-secondary)'}}>
        <span>VOL · <span style={{color:'#fff'}}>$4.2M</span></span>
        <span>LIQ · <span style={{color:'#fff'}}>$892K</span></span>
        <span>ENDS · <span style={{color:'#fff'}}>Jun 18</span></span>
      </div>
    </div>
  );
}

function DiscoverMock() {
  const rows = [
    ['PEPEBOT','SOL','24s','$18.4K','+412%','#CAFD5C','pos'],
    ['CAPYBARA','SOL','1m','$6.2K','+214%','#FFAB00','pos'],
    ['DOGGOV2','ETH','2m','$42.1K','+88%','#8E33FF','pos'],
    ['MOONGIRL','BSC','4m','$2.8K','-18%','#FF8163','neg'],
    ['ANUBIS','SOL','8m','$118K','+642%','#00B8D9','pos'],
  ];
  return (
    <div style={{background:'#0B0B0B',border:'1px solid rgba(145,158,171,.16)',borderRadius:14,overflow:'hidden'}}>
      <div style={{padding:'12px 14px',display:'flex',justifyContent:'space-between',alignItems:'center',borderBottom:'1px solid rgba(145,158,171,.08)'}}>
        <div style={{fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'.1em',color:'#CAFD5C'}}>● NEW PAIRS · LIVE</div>
        <div style={{fontFamily:'var(--font-mono)',fontSize:10,color:'var(--fg-secondary)'}}>12M · 5 rows</div>
      </div>
      {rows.map((r,i)=>(
        <div key={i} style={{display:'grid',gridTemplateColumns:'auto 1.4fr .8fr 1fr 1fr .8fr auto',gap:10,padding:'10px 14px',alignItems:'center',borderBottom:i<rows.length-1?'1px solid rgba(145,158,171,.04)':'none'}}>
          <div style={{width:22,height:22,borderRadius:5,background:`${r[5]}22`,border:`1px solid ${r[5]}44`,color:r[5],fontFamily:'var(--font-display)',fontWeight:800,fontSize:10,display:'flex',alignItems:'center',justifyContent:'center'}}>{r[0].slice(0,2)}</div>
          <span style={{fontFamily:'var(--font-sans)',fontSize:12,fontWeight:600}}>{r[0]}</span>
          <span style={{fontFamily:'var(--font-mono)',fontSize:9,padding:'1px 5px',borderRadius:3,background:'rgba(145,158,171,.08)',color:'var(--fg-secondary)',justifySelf:'start'}}>{r[1]}</span>
          <span className="tabular" style={{fontFamily:'var(--font-mono)',fontSize:10,color:'#CAFD5C'}}>{r[2]}</span>
          <span className="tabular" style={{fontFamily:'var(--font-mono)',fontSize:11,textAlign:'right',color:'var(--fg-secondary)'}}>{r[3]}</span>
          <span className="tabular" style={{fontFamily:'var(--font-mono)',fontSize:11,fontWeight:700,textAlign:'right',color:r[6]==='pos'?'#22C55E':'#FF8163'}}>{r[4]}</span>
          <span style={{padding:'3px 8px',borderRadius:4,background:'#CAFD5C',color:'#000',fontFamily:'var(--font-mono)',fontSize:9,fontWeight:700,letterSpacing:'.08em'}}>BUY</span>
        </div>
      ))}
    </div>
  );
}

function PortfolioMock() {
  return (
    <div style={{background:'linear-gradient(180deg,#131411,#0B0B0B)',border:'1px solid rgba(145,158,171,.16)',borderRadius:14,padding:20}}>
      <div style={{fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'.12em',color:'var(--fg-secondary)'}}>TOTAL NET WORTH</div>
      <div className="tabular" style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:38,marginTop:4}}>$593,454.82</div>
      <div className="tabular" style={{fontFamily:'var(--font-mono)',fontSize:12,color:'#22C55E',marginTop:2}}>+$18,420 · +3.21% · 24h</div>
      <div style={{display:'flex',height:10,borderRadius:4,overflow:'hidden',marginTop:18}}>
        <div style={{width:'41.8%',background:'#CAFD5C'}}/>
        <div style={{width:'36.2%',background:'#627EEA'}}/>
        <div style={{width:'18.2%',background:'#F0B90B'}}/>
        <div style={{width:'3.8%',background:'#919EAB'}}/>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:8,marginTop:14}}>
        {[['SOL','41.8%','#CAFD5C'],['ETH','36.2%','#627EEA'],['BSC','18.2%','#F0B90B'],['USD','3.8%','#919EAB']].map((c,i)=>(
          <div key={i} style={{padding:'8px 10px',background:'#000',borderRadius:6,border:'1px solid rgba(145,158,171,.06)'}}>
            <div style={{display:'flex',alignItems:'center',gap:6}}><span style={{width:6,height:6,borderRadius:2,background:c[2]}}/><span style={{fontFamily:'var(--font-mono)',fontSize:10,color:'var(--fg-secondary)'}}>{c[0]}</span></div>
            <div className="tabular" style={{fontFamily:'var(--font-mono)',fontSize:12,fontWeight:600,marginTop:3}}>{c[1]}</div>
          </div>
        ))}
      </div>
      <div style={{marginTop:16,paddingTop:14,borderTop:'1px dashed rgba(145,158,171,.12)',display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10}}>
        {[['SPOT','$412K'],['PERPS','$84K'],['PRED','$12K']].map((k,i)=>(
          <div key={i}>
            <div style={{fontFamily:'var(--font-mono)',fontSize:9,color:'var(--fg-secondary)',letterSpacing:'.08em'}}>{k[0]}</div>
            <div className="tabular" style={{fontFamily:'var(--font-mono)',fontSize:13,fontWeight:700,marginTop:2}}>{k[1]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function V6DeployBand() {
  return (
    <section style={{padding:'96px 32px',borderTop:'1px solid rgba(145,158,171,.12)',background:'radial-gradient(ellipse at 50% 0%, rgba(202,253,92,.05) 0%, transparent 60%)'}}>
      <div style={{maxWidth:1280,margin:'0 auto',textAlign:'center'}}>
        <Eyebrow>FOR FOUNDERS</Eyebrow>
        <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:56,lineHeight:1.05,letterSpacing:'-.02em',margin:'16px 0 20px'}}>Or ship your own — in 10 minutes.</h2>
        <p style={{fontFamily:'var(--font-sans)',fontSize:17,color:'var(--fg-secondary)',maxWidth:640,margin:'0 auto 40px',lineHeight:1.6}}>
          The same five surfaces, whitelabeled. Your brand, your fees, your token gating. Audited contracts, reproducible builds, SOC-2 hosting.
        </p>
        <div style={{display:'flex',gap:10,justifyContent:'center',flexWrap:'wrap'}}>
          <Btn primary size="lg">Deploy your DEX</Btn>
          <Btn ghost size="lg">See tenants · 42 live</Btn>
        </div>
      </div>
    </section>
  );
}

function V6() {
  return <>
    <V6Hero/>
    <ProductRow num={1} title="Aggregated spot, across every chain." tag="SWAP" color="#CAFD5C" bullets={[
      ['One routing engine', 'Jupiter, 1inch, PancakeSwap and 42 other venues — best price, guaranteed.'],
      ['Anti-MEV on by default', 'Jito bundles on Solana. Flashbots on ETH/BSC. Your fills, not searchers.'],
      ['Limit orders + DCA',     'Sign once. We watch the mempool.'],
    ]} mock={<SwapMock/>}/>
    <ProductRow num={2} title="Perps with funding, not gas wars." tag="PERPS" color="#00B8D9" flip bullets={[
      ['Up to 50× leverage',   'Isolated or cross margin · partial closes · TP/SL built into the ticket.'],
      ['Funding every hour',   'Transparent rates, on-chain. No dark-pool surprises.'],
      ['24 markets · 4 chains','BTC, ETH, SOL, HYPE and every major alt. One collateral pool.'],
    ]} mock={<PerpsMock/>}/>
    <ProductRow num={3} title="Prediction markets, your way." tag="PREDICT" color="#B58BFF" bullets={[
      ['Poly + Kalshi liquidity','Orderbook-style with UMA or manual resolution — binary or multi-outcome.'],
      ['Low fees, fast settle',  '1% maker/taker. Resolves in minutes once oracle reports.'],
      ['Create your own',        'Propose a market. If it clears review, it goes live the same day.'],
    ]} mock={<PredictMock/>}/>
    <ProductRow num={4} title="Find the next 100× before anyone tweets it." tag="DISCOVER" color="#22C55E" flip bullets={[
      ['New-pairs feed',      'Every LP-added token on Solana, Ethereum, BSC — seconds after mint.'],
      ['Smart-money tracker', 'Wallets ranked by realized PnL. Mirror trades with one click.'],
      ['Risk signals',        'Rug checks, dev-wallet movement, LP locks, concentration — all in one column.'],
    ]} mock={<DiscoverMock/>}/>
    <ProductRow num={5} title="Every position, every chain, one ledger." tag="PORTFOLIO" color="#FFAB00" bullets={[
      ['Multi-wallet aggregation','Read-only or signing. Group by strategy. Watch cold wallets from your phone.'],
      ['Realized vs unrealized',  'Broken down by spot / perps / prediction / LP · tax-ready CSV export.'],
      ['Cross-chain P&L',          'Solana, Ethereum, BSC — rolled up to a single line.'],
    ]} mock={<PortfolioMock/>}/>
    <V6DeployBand/>
  </>;
}
