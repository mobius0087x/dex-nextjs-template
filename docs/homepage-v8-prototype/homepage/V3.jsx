// V3 — live-demo
// Split hero with interactive config widget. Loud, ticker, animated numerals.

function V3Ticker() {
  const items = ['● 42 tenants live','$8.92M total TVL','14,208 trades today','MSHT +12.4%','PLXR +4.8%','NBLA +19.1%','ZRD new · 5d','PR9 +8.2%','KLPI +2.3%'];
  const loop = [...items, ...items];
  return (
    <div style={{borderBottom:'1px solid rgba(202,253,92,.24)',borderTop:'1px solid rgba(202,253,92,.24)',background:'rgba(202,253,92,.04)',padding:'8px 0',overflow:'hidden'}}>
      <div style={{display:'inline-flex',gap:40,animation:'tick 40s linear infinite',whiteSpace:'nowrap',fontFamily:'var(--font-mono)',fontSize:12,color:'#CAFD5C',letterSpacing:'.04em'}}>
        {loop.map((t,i)=><span key={i}>{t}</span>)}
      </div>
      <style>{`@keyframes tick{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </div>
  );
}

function DemoWidget() {
  const [sym,setSym] = React.useState('LBFI');
  const [supply,setSupply] = React.useState('1000000');
  const [buyback,setBuyback] = React.useState(20);
  const fmt = n => Number(n||0).toLocaleString();
  const color = `oklch(75% 0.22 ${Math.abs(hash(sym)%360)})`;
  function hash(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return h;}
  return (
    <div style={{padding:28,background:'linear-gradient(180deg,#131411 0%,#0B0B0B 100%)',border:'1px solid rgba(202,253,92,.3)',borderRadius:20,boxShadow:'0 0 80px rgba(202,253,92,.12)',width:'100%'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',marginBottom:18}}>
        <span className="chip-lime"><span style={{color:'#CAFD5C'}}>✦</span>Live preview</span>
        <span style={{fontFamily:'var(--font-mono)',fontSize:10,color:'#22C55E',letterSpacing:'.14em'}}>● CONFIG VALID</span>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:14}}>
        <label style={{display:'flex',flexDirection:'column',gap:4}}>
          <span style={{fontFamily:'var(--font-mono)',fontSize:10,textTransform:'uppercase',letterSpacing:'.12em',color:'var(--fg-secondary)'}}>Symbol</span>
          <input value={sym} onChange={e=>setSym(e.target.value.toUpperCase().slice(0,5))} style={{background:'#000',color:'#fff',border:'1px solid rgba(145,158,171,.2)',borderRadius:8,padding:'10px 12px',fontFamily:'var(--font-mono)',fontSize:14,outline:'none'}}/>
        </label>
        <label style={{display:'flex',flexDirection:'column',gap:4}}>
          <span style={{fontFamily:'var(--font-mono)',fontSize:10,textTransform:'uppercase',letterSpacing:'.12em',color:'var(--fg-secondary)'}}>Total supply</span>
          <input value={supply} onChange={e=>setSupply(e.target.value.replace(/[^\d]/g,''))} style={{background:'#000',color:'#fff',border:'1px solid rgba(145,158,171,.2)',borderRadius:8,padding:'10px 12px',fontFamily:'var(--font-mono)',fontSize:14,outline:'none'}}/>
        </label>
      </div>
      <label style={{display:'flex',flexDirection:'column',gap:8,marginBottom:20}}>
        <div style={{display:'flex',justifyContent:'space-between'}}>
          <span style={{fontFamily:'var(--font-mono)',fontSize:10,textTransform:'uppercase',letterSpacing:'.12em',color:'var(--fg-secondary)'}}>Buyback ratio</span>
          <span className="tabular" style={{fontFamily:'var(--font-mono)',fontSize:12,color:'#CAFD5C'}}>{buyback}%</span>
        </div>
        <input type="range" min="0" max="50" value={buyback} onChange={e=>setBuyback(+e.target.value)} style={{accentColor:'#CAFD5C'}}/>
      </label>
      <div style={{padding:18,background:'#000',border:'1px solid rgba(145,158,171,.12)',borderRadius:12,display:'flex',gap:16,alignItems:'center'}}>
        <div style={{width:56,height:56,borderRadius:14,background:color,color:'#000',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'var(--font-display)',fontWeight:800,fontSize:20}}>{sym.slice(0,2)||'?'}</div>
        <div style={{flex:1}}>
          <div style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:22,letterSpacing:'-.01em'}}>{sym||'TOKEN'}</div>
          <div className="tabular" style={{fontFamily:'var(--font-mono)',fontSize:12,color:'var(--fg-secondary)',marginTop:2}}>{fmt(supply)} supply · {buyback}% buyback · Solana</div>
        </div>
        <span style={{fontFamily:'var(--font-mono)',fontSize:10,color:'#CAFD5C',letterSpacing:'.14em',background:'rgba(202,253,92,.12)',padding:'4px 8px',borderRadius:9999}}>READY</span>
      </div>
      <Btn primary size="lg" icon="→"><span style={{marginRight:4}}>Deploy {sym||'token'}</span></Btn>
    </div>
  );
}

function V3Hero() {
  return (
    <section style={{padding:'80px 32px 60px'}}>
      <div style={{maxWidth:1280,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1.05fr',gap:64,alignItems:'center'}}>
        <div>
          <Chip>Live · type to preview</Chip>
          <h1 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:80,lineHeight:1.02,letterSpacing:'-.02em',margin:'20px 0 0'}}>
            Your token.<br/>Your DEX.<br/><span className="grad-accent">60 seconds.</span>
          </h1>
          <p style={{fontFamily:'var(--font-sans)',fontSize:17,color:'var(--fg-secondary)',lineHeight:1.6,marginTop:24,maxWidth:460}}>
            Type a symbol on the right. Watch the preview update in real time. When it looks right — deploy it. For real. On Solana. In minutes.
          </p>
          <div style={{marginTop:28,display:'flex',gap:10}}>
            <Btn primary size="lg">Connect & deploy</Btn>
            <Btn ghost size="lg">Skip to docs</Btn>
          </div>
        </div>
        <DemoWidget/>
      </div>
    </section>
  );
}

function V3Tenants() {
  return (
    <section style={{padding:'80px 32px'}}>
      <div style={{maxWidth:1280,margin:'0 auto'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',marginBottom:24,flexWrap:'wrap',gap:16}}>
          <div><Eyebrow>Shipped this month</Eyebrow><h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:44,margin:'8px 0 0',letterSpacing:'-.02em'}}>Live tenants <span className="grad-accent">today</span></h2></div>
          <span style={{fontFamily:'var(--font-mono)',fontSize:11,color:'var(--fg-secondary)',letterSpacing:'.12em'}}>● REFRESHED · JUST NOW</span>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16}}>
          {TENANTS.slice(0,3).map((t,i)=>(
            <div key={t.symbol} style={{padding:20,background:'linear-gradient(180deg,#131411 0%,#0B0B0B 100%)',border:'1px solid rgba(145,158,171,.14)',borderRadius:14,display:'flex',flexDirection:'column',gap:14,aspectRatio:'4/3'}}>
              <div style={{display:'flex',alignItems:'center',gap:10}}>
                <div style={{width:36,height:36,borderRadius:9,background:i===0?'#FF5630':i===1?'#00B8D9':'#CAFD5C',color:'#000',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'var(--font-display)',fontWeight:800,fontSize:14}}>{t.symbol.slice(0,2)}</div>
                <div>
                  <div style={{fontFamily:'var(--font-sans)',fontWeight:700,fontSize:16}}>{t.name}</div>
                  <div style={{fontFamily:'var(--font-mono)',fontSize:11,color:'var(--fg-secondary)'}}>{t.symbol.toLowerCase()}.liberfi.xyz</div>
                </div>
                <span style={{marginLeft:'auto',fontFamily:'var(--font-mono)',fontSize:10,color:'#22C55E',padding:'3px 8px',background:'rgba(34,197,94,.12)',borderRadius:9999,letterSpacing:'.1em'}}>● LIVE</span>
              </div>
              <div style={{flex:1,background:'#000',borderRadius:8,border:'1px solid rgba(145,158,171,.08)',padding:14,display:'flex',flexDirection:'column',justifyContent:'flex-end',position:'relative',overflow:'hidden'}}>
                <svg viewBox="0 0 100 40" preserveAspectRatio="none" style={{position:'absolute',inset:0,width:'100%',height:'100%',opacity:.6}}>
                  <path d={`M 0 ${30-i*4} ${Array.from({length:20},(_,k)=>`L ${k*5} ${25+Math.sin(k*0.7+i)*6+(i-1)*2}`).join(' ')}`} fill="none" stroke="#CAFD5C" strokeWidth=".6" vectorEffect="non-scaling-stroke"/>
                </svg>
                <div style={{position:'relative',display:'flex',gap:16,fontFamily:'var(--font-mono)',fontSize:11}}>
                  <div><div style={{color:'var(--fg-secondary)'}}>TVL</div><div className="tabular" style={{color:'#fff',fontSize:15,fontWeight:600}}>{t.tvl}</div></div>
                  <div><div style={{color:'var(--fg-secondary)'}}>24h</div><div className="tabular" style={{color:'#CAFD5C',fontSize:15,fontWeight:600}}>{t.vol}</div></div>
                  <div><div style={{color:'var(--fg-secondary)'}}>Live</div><div className="tabular" style={{color:'#fff',fontSize:15,fontWeight:600}}>{t.days}d</div></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function V3Features() {
  const feats = [
    ['ic-swap','Spot & aggregated swaps','Jupiter-class routing on day one.'],
    ['ic-liquidity','Perpetuals','50× via Hyperliquid-compatible markets.'],
    ['ic-defi','Referrals','3-level on-chain, paid in the base asset.'],
    ['ic-security','Audited core','Reproducible builds + signed contracts.'],
    ['ic-analytics','Real-time analytics','Per-trader, per-pool, per-referral.'],
    ['ic-token','Buyback & burn','Every trade reduces circulating supply.'],
  ];
  return (
    <section style={{padding:'80px 32px',background:'#050505'}}>
      <div style={{maxWidth:1280,margin:'0 auto'}}>
        <Eyebrow>Bundled capabilities</Eyebrow>
        <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:44,margin:'8px 0 32px',letterSpacing:'-.02em'}}>Six things you <span className="grad-accent">don't</span> have to build.</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:14}}>
          {feats.map(([ic,t,s])=>(
            <div key={t} style={{padding:22,background:'#0B0B0B',border:'1px solid rgba(145,158,171,.12)',borderRadius:12,display:'flex',flexDirection:'column',gap:12}}>
              <div style={{width:40,height:40,borderRadius:10,background:'rgba(202,253,92,.08)',display:'flex',alignItems:'center',justifyContent:'center'}}><img src={`../assets/icons/${ic}.svg`} style={{width:22,height:22}}/></div>
              <div style={{fontFamily:'var(--font-sans)',fontWeight:700,fontSize:16}}>{t}</div>
              <div style={{fontFamily:'var(--font-sans)',fontSize:13.5,color:'var(--fg-secondary)',lineHeight:1.55}}>{s}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function V3Close() {
  return (
    <section style={{padding:'120px 32px',textAlign:'center'}}>
      <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:68,lineHeight:1,letterSpacing:'-.02em',margin:'0 0 24px'}}>Stop <span className="grad-accent">planning</span>. Start deploying.</h2>
      <div style={{fontFamily:'var(--font-mono)',color:'var(--fg-secondary)',fontSize:13,marginBottom:28,letterSpacing:'.06em'}}>· no credit card · no smart-contract audit · no front-end team ·</div>
      <Btn primary size="lg">Deploy your first token →</Btn>
    </section>
  );
}

function V3() {
  return <>
    <V3Ticker/>
    <V3Hero/>
    <V3Tenants/>
    <V3Features/>
    <V3Close/>
  </>;
}

Object.assign(window,{ V3 });
