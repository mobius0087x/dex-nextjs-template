// V2 — product-tour
// Four pillars: Deploy · Trade · Grow · Monetize. Medium density.

const { useState: useStateV2 } = React;

function V2Hero() {
  return (
    <section style={{position:'relative',padding:'120px 32px 80px',textAlign:'center',overflow:'hidden'}}>
      <div style={{position:'absolute',inset:0,backgroundImage:"url('../assets/hero-blur.webp')",backgroundSize:'cover',backgroundPosition:'center',opacity:.3,zIndex:0}}/>
      <div style={{position:'relative',zIndex:1,maxWidth:1000,margin:'0 auto'}}>
        <Chip>The four pillars of a self-serve DEX</Chip>
        <h1 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:80,lineHeight:1.05,letterSpacing:'-.02em',margin:'28px 0 0'}}>
          Deploy. Trade. Grow. <span className="grad-accent">Monetize.</span>
        </h1>
        <p style={{fontFamily:'var(--font-sans)',fontSize:18,color:'var(--fg-secondary)',marginTop:20,lineHeight:1.55,maxWidth:680,margin:'20px auto 0'}}>
          Liberfi bundles every moving part of a live on-chain exchange into one managed loop — so founders ship, not glue.
        </p>
        <div style={{display:'flex',gap:10,justifyContent:'center',marginTop:32}}>
          <Btn primary size="lg">Start free</Btn>
          <Btn>Watch the 60-sec demo</Btn>
        </div>
        <div style={{marginTop:56,padding:'18px 28px',border:'1px solid rgba(119,145,65,.4)',borderRadius:14,backdropFilter:'blur(35px)',display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:24,textAlign:'left'}}>
          {[['Time to live','10 min'],['Upfront','Free'],['Ownership','100%'],['Fee','0.1%']].map(([l,v],i)=>(
            <div key={i} style={{borderRight:i<3?'1px solid rgba(119,145,65,.4)':'none',paddingRight:12}}>
              <div style={{fontFamily:'var(--font-sans)',fontSize:12,color:'var(--fg-secondary)'}}>{l}</div>
              <div className="tabular" style={{fontFamily:'var(--font-display)',fontWeight:500,fontSize:32,color:'#CAFD5C',marginTop:4}}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pillar({ num, title, subtitle, children, flip }) {
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1.2fr',gap:80,alignItems:'center',direction:flip?'rtl':'ltr'}}>
        <div style={{direction:'ltr'}}>
          <Eyebrow>{`0${num} · Pillar`}</Eyebrow>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:64,lineHeight:1.02,letterSpacing:'-.02em',margin:'16px 0 0'}}>{title}</h2>
          <p style={{fontFamily:'var(--font-sans)',fontSize:17,color:'var(--fg-secondary)',lineHeight:1.65,marginTop:20,maxWidth:440}}>{subtitle}</p>
        </div>
        <div style={{direction:'ltr'}}>{children}</div>
      </div>
    </section>
  );
}

function DeployViz() {
  const steps = ['Configure','Liquidity','Deploy','Verify'];
  return (
    <div style={{padding:28,background:'linear-gradient(180deg,#131411 0%,#0B0B0B 100%)',border:'1px solid rgba(145,158,171,.16)',borderRadius:16}}>
      <div style={{display:'flex',alignItems:'center',gap:0,marginBottom:20}}>
        {steps.map((s,i)=>(
          <React.Fragment key={s}>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <div style={{width:28,height:28,borderRadius:9999,background:i<2?'#CAFD5C':'transparent',border:i===2?'2px solid #CAFD5C':i<2?'0':'1px solid rgba(145,158,171,.3)',color:i<2?'#000':i===2?'#CAFD5C':'var(--fg-secondary)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'var(--font-mono)',fontWeight:700,fontSize:12}}>{i<2?'✓':i+1}</div>
              <div style={{fontFamily:'var(--font-sans)',fontSize:12,fontWeight:i<=2?600:500,color:i<=2?'#fff':'var(--fg-secondary)'}}>{s}</div>
            </div>
            {i<3 && <div style={{flex:1,height:1,background:i<2?'#CAFD5C':'rgba(145,158,171,.2)',margin:'0 10px'}}/>}
          </React.Fragment>
        ))}
      </div>
      <div style={{fontFamily:'var(--font-mono)',fontSize:12,color:'var(--fg-secondary)',background:'#000',padding:12,borderRadius:8,border:'1px solid rgba(145,158,171,.08)',lineHeight:1.8}}>
        <div><span style={{color:'#CAFD5C'}}>$</span> liberfi deploy --token LBFI --supply 1M</div>
        <div style={{color:'#22C55E'}}>✓ contracts compiled · ipfs pinned</div>
        <div style={{color:'#22C55E'}}>✓ pool SOL/LBFI seeded · tvl 50K</div>
        <div style={{color:'#FFAB00'}}>● awaiting confirmation · block 38/40</div>
      </div>
    </div>
  );
}

function TradeViz() {
  return (
    <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14}}>
      <div style={{padding:20,background:'linear-gradient(180deg,#131411 0%,#0B0B0B 100%)',border:'1px solid rgba(145,158,171,.16)',borderRadius:14}}>
        <div style={{fontFamily:'var(--font-mono)',fontSize:10,color:'var(--fg-secondary)',letterSpacing:'.12em'}}>SWAP</div>
        <div className="tabular" style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:28,marginTop:10}}>1,250 <span style={{fontSize:14,color:'var(--fg-secondary)'}}>USDC</span></div>
        <div style={{color:'#CAFD5C',fontFamily:'var(--font-mono)',fontSize:16,margin:'6px 0'}}>↓</div>
        <div className="tabular" style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:28,color:'#CAFD5C'}}>42.81 <span style={{fontSize:14,color:'var(--fg-secondary)'}}>SOL</span></div>
        <div style={{fontFamily:'var(--font-mono)',fontSize:11,color:'var(--fg-secondary)',marginTop:12,lineHeight:1.7}}>route · jupiter · 2 hops<br/>slippage · 0.50%<br/>fee · 1.25 USDC</div>
      </div>
      <div style={{padding:20,background:'#050505',border:'1px solid rgba(145,158,171,.12)',borderRadius:14}}>
        <div style={{fontFamily:'var(--font-mono)',fontSize:10,color:'var(--fg-secondary)',letterSpacing:'.12em'}}>DEPTH · SOL / USDC</div>
        {[['ask',29.24,.9],['ask',29.22,.5],['ask',29.21,.3]].map(([s,p,w],i)=>(
          <div key={'a'+i} style={{display:'grid',gridTemplateColumns:'1fr 1fr',fontFamily:'var(--font-mono)',fontSize:11,padding:'2px 0',position:'relative',marginTop:4}}><div style={{position:'absolute',right:0,top:0,bottom:0,width:`${w*100}%`,background:'rgba(255,86,48,.08)'}}/><span className="tabular" style={{color:'#FF5630',position:'relative'}}>{p}</span><span className="tabular" style={{textAlign:'right',position:'relative',color:'var(--fg-secondary)'}}>{(w*20).toFixed(1)}</span></div>
        ))}
        <div className="tabular" style={{padding:'6px 0',fontFamily:'var(--font-display)',fontWeight:700,fontSize:16,color:'#CAFD5C',borderTop:'1px solid rgba(145,158,171,.08)',borderBottom:'1px solid rgba(145,158,171,.08)',margin:'6px 0'}}>29.21</div>
        {[['bid',29.20,.7],['bid',29.19,.95],['bid',29.17,.6]].map(([s,p,w],i)=>(
          <div key={'b'+i} style={{display:'grid',gridTemplateColumns:'1fr 1fr',fontFamily:'var(--font-mono)',fontSize:11,padding:'2px 0',position:'relative'}}><div style={{position:'absolute',right:0,top:0,bottom:0,width:`${w*100}%`,background:'rgba(34,197,94,.08)'}}/><span className="tabular" style={{color:'#22C55E',position:'relative'}}>{p}</span><span className="tabular" style={{textAlign:'right',position:'relative',color:'var(--fg-secondary)'}}>{(w*20).toFixed(1)}</span></div>
        ))}
      </div>
    </div>
  );
}

function GrowViz() {
  return (
    <div style={{padding:28,background:'linear-gradient(180deg,#131411 0%,#0B0B0B 100%)',border:'1px solid rgba(145,158,171,.16)',borderRadius:16,position:'relative',minHeight:260}}>
      <div style={{fontFamily:'var(--font-mono)',fontSize:10,color:'var(--fg-secondary)',letterSpacing:'.12em'}}>REFERRAL TREE · L1/L2/L3</div>
      <svg viewBox="0 0 420 200" style={{width:'100%',marginTop:16}}>
        <g stroke="rgba(202,253,92,.3)" fill="none" strokeWidth="1">
          <path d="M210 30 L100 90 M210 30 L210 90 M210 30 L320 90"/>
          <path d="M100 90 L60 160 M100 90 L140 160 M210 90 L180 160 M210 90 L240 160 M320 90 L290 160 M320 90 L360 160"/>
        </g>
        <circle cx="210" cy="30" r="14" fill="#CAFD5C"/>
        <text x="210" y="34" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#000" fontWeight="700">YOU</text>
        {[100,210,320].map((x,i)=>(<g key={i}><circle cx={x} cy="90" r="10" fill="#131411" stroke="#CAFD5C"/><text x={x} y="93" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="8" fill="#CAFD5C">L1</text></g>))}
        {[60,140,180,240,290,360].map((x,i)=>(<g key={i}><circle cx={x} cy="160" r="7" fill="#131411" stroke="rgba(145,158,171,.4)"/></g>))}
      </svg>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12,marginTop:16,fontFamily:'var(--font-mono)',fontSize:11}}>
        <div><div style={{color:'var(--fg-secondary)'}}>L1 share</div><div className="tabular" style={{color:'#CAFD5C',fontSize:16,fontWeight:600}}>30%</div></div>
        <div><div style={{color:'var(--fg-secondary)'}}>L2 share</div><div className="tabular" style={{color:'#CAFD5C',fontSize:16,fontWeight:600}}>10%</div></div>
        <div><div style={{color:'var(--fg-secondary)'}}>L3 share</div><div className="tabular" style={{color:'#CAFD5C',fontSize:16,fontWeight:600}}>5%</div></div>
      </div>
    </div>
  );
}

function MonetizeViz() {
  return (
    <div style={{padding:28,background:'linear-gradient(180deg,#131411 0%,#0B0B0B 100%)',border:'1px solid rgba(145,158,171,.16)',borderRadius:16}}>
      <div style={{fontFamily:'var(--font-mono)',fontSize:10,color:'var(--fg-secondary)',letterSpacing:'.12em'}}>FEE FLOW · PER $1,000 TRADE</div>
      <div style={{marginTop:20,display:'flex',flexDirection:'column',gap:10}}>
        {[['Trader pays','$1.00','trade fee',100,'#fff'],['To you','$0.90','tenant share',90,'#CAFD5C'],['To Liberfi','$0.10','platform share',10,'var(--fg-secondary)']].map(([l,v,s,w,c],i)=>(
          <div key={i} style={{display:'flex',alignItems:'center',gap:12}}>
            <div style={{width:100,fontFamily:'var(--font-sans)',fontSize:13,color:c}}>{l}</div>
            <div style={{flex:1,height:24,background:'#000',borderRadius:4,position:'relative'}}><div style={{width:`${w}%`,height:'100%',background:c==='#CAFD5C'?'#CAFD5C':c==='#fff'?'rgba(255,255,255,.25)':'rgba(145,158,171,.3)',borderRadius:4}}/></div>
            <div className="tabular" style={{fontFamily:'var(--font-mono)',fontSize:13,color:c,width:60,textAlign:'right'}}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{marginTop:16,fontFamily:'var(--font-mono)',fontSize:11,color:'var(--fg-secondary)',lineHeight:1.7}}>90% of every trade flows to the tenant · buyback + burn · staking rewards · LP subsidies · all configurable.</div>
    </div>
  );
}

function V2Close() {
  return (
    <section style={{padding:'120px 32px',textAlign:'center',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <Chip>Ship the loop</Chip>
      <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:64,letterSpacing:'-.02em',margin:'20px 0 28px',lineHeight:1.05}}>Four pillars. <span className="grad-accent">One platform.</span></h2>
      <div style={{display:'flex',gap:12,justifyContent:'center'}}><Btn primary size="lg">Start building free →</Btn><Btn ghost size="lg">Docs</Btn></div>
    </section>
  );
}

function V2() {
  return <>
    <V2Hero/>
    <Pillar num={1} title="Deploy" subtitle="Your token contract, liquidity pool, and branded UI — signed in one transaction. Reproducible builds. Audited core. Zero glue code.">
      <DeployViz/>
    </Pillar>
    <Pillar num={2} flip title="Trade" subtitle="Spot, perps, aggregation, and prediction markets — all routable on day one. Your traders get every venue; you get every fee.">
      <TradeViz/>
    </Pillar>
    <Pillar num={3} title="Grow" subtitle="On-chain referrals, red-packet campaigns, social-trading signals. The incentive layer other platforms make you build.">
      <GrowViz/>
    </Pillar>
    <Pillar num={4} flip title="Monetize" subtitle="99% of every trade fee flows back to you. Optional buyback, burn, and staking — composable and on-chain.">
      <MonetizeViz/>
    </Pillar>
    <V2Close/>
  </>;
}

Object.assign(window,{ V2, DeployViz, TradeViz, GrowViz, MonetizeViz });
