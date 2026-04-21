// V4 — infra-proof
// Technical, quiet-luxury. Architecture diagram hero. Hard numbers.

function V4Hero() {
  return (
    <section style={{padding:'100px 32px 80px',position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',inset:0,backgroundImage:'radial-gradient(circle at 50% 40%, rgba(202,253,92,.06) 0%, transparent 60%)',pointerEvents:'none'}}/>
      <div style={{maxWidth:1200,margin:'0 auto',position:'relative'}}>
        <div style={{display:'flex',gap:10,alignItems:'center',marginBottom:24}}>
          <Eyebrow>v4.2.1 · solana mainnet · audited 2026-03</Eyebrow>
          <span style={{fontFamily:'var(--font-mono)',fontSize:10,color:'#22C55E',letterSpacing:'.12em',padding:'3px 8px',background:'rgba(34,197,94,.12)',borderRadius:9999}}>● REPRODUCIBLE BUILD</span>
        </div>
        <h1 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:72,lineHeight:1.02,letterSpacing:'-.02em',margin:0,maxWidth:960}}>
          The infrastructure layer for<br/>self-serve <span className="grad-accent">on-chain exchanges.</span>
        </h1>
        <p style={{fontFamily:'var(--font-sans)',fontSize:17,color:'var(--fg-secondary)',lineHeight:1.65,marginTop:28,maxWidth:640}}>
          Four audited contracts. One CLI. Any token, any liquidity profile, any fee split — deployed to Solana in a single signed transaction.
        </p>
        <div style={{marginTop:48}}>
          <V4Arch/>
        </div>
      </div>
    </section>
  );
}

function V4Arch() {
  const Node = ({x,y,w=160,h=56,title,sub,accent})=> (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill={accent?'rgba(202,253,92,.06)':'#0B0B0B'} stroke={accent?'#CAFD5C':'rgba(145,158,171,.24)'}/>
      <text x={x+12} y={y+22} fontFamily="Public Sans" fontSize="12" fontWeight="700" fill={accent?'#CAFD5C':'#fff'}>{title}</text>
      <text x={x+12} y={y+40} fontFamily="JetBrains Mono" fontSize="10" fill="#919EAB">{sub}</text>
    </g>
  );
  return (
    <div style={{border:'1px solid rgba(145,158,171,.16)',borderRadius:16,padding:'24px 0',background:'#050505'}}>
      <div style={{padding:'0 24px 12px',display:'flex',justifyContent:'space-between',fontFamily:'var(--font-mono)',fontSize:10,color:'var(--fg-secondary)',letterSpacing:'.14em'}}><span>SYSTEM · LIBERFI CORE</span><span>MEAN E2E · 428 ms</span></div>
      <svg viewBox="0 0 1100 260" style={{width:'100%',height:'auto',display:'block'}}>
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#CAFD5C"/></marker>
        </defs>
        <Node x={30} y={20} title="Tenant" sub="CLI · dashboard"/>
        <Node x={30} y={100} title="End user" sub="wallet · swap"/>
        <Node x={30} y={180} title="KOL / referrer" sub="growth"/>
        <Node x={280} y={20} title="Config service" sub="rust · idempotent" accent/>
        <Node x={280} y={100} title="Router" sub="aggregation · ms-latency" accent/>
        <Node x={280} y={180} title="Incentive engine" sub="L1/L2/L3 · on-chain"/>
        <Node x={540} y={20} title="Contract factory" sub="audited · reproducible"/>
        <Node x={540} y={100} title="Fee distributor" sub="90/10 split"/>
        <Node x={540} y={180} title="Analytics sink" sub="clickhouse · streaming"/>
        <Node x={800} y={20} w={260} title="Solana mainnet" sub="spl-token · 4 programs" accent/>
        <Node x={800} y={100} w={260} title="Hyperliquid" sub="perps · 50× leverage"/>
        <Node x={800} y={180} w={260} title="Reporting" sub="per-tenant dashboards"/>
        <g stroke="#CAFD5C" strokeOpacity=".7" fill="none" strokeWidth="1" markerEnd="url(#arr)">
          <path d="M190 48 L280 48"/><path d="M190 128 L280 128"/><path d="M190 208 L280 208"/>
          <path d="M440 48 L540 48"/><path d="M440 128 L540 128"/><path d="M440 208 L540 208"/>
          <path d="M700 48 L800 48"/><path d="M700 128 L800 128"/><path d="M700 208 L800 208"/>
        </g>
      </svg>
    </div>
  );
}

function V4Proof() {
  const stats = [
    ['Live tenants','42','+6 this month'],
    ['Combined TVL','$8.92M','+$1.40M 30d'],
    ['Deploys shipped','167','0 rollbacks'],
    ['Mean deploy time','10m 42s','p99 · 12m 08s'],
    ['Audited contracts','4 / 4','last · 2026-03-14'],
    ['Uptime · 90d','99.98%','SLA · 99.9%'],
  ];
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 3fr',gap:80,marginBottom:48,alignItems:'baseline'}}>
          <Eyebrow>02 · Provable</Eyebrow>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:48,margin:0,letterSpacing:'-.02em',lineHeight:1.1}}>Numbers you can verify.<br/><span style={{color:'var(--fg-secondary)'}}>On-chain, and reproducible.</span></h2>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:0,border:'1px solid rgba(145,158,171,.12)',borderRadius:16,overflow:'hidden'}}>
          {stats.map((s,i)=>(
            <div key={s[0]} style={{padding:32,borderRight:i%3<2?'1px solid rgba(145,158,171,.08)':'none',borderTop:i>=3?'1px solid rgba(145,158,171,.08)':'none'}}>
              <div style={{fontFamily:'var(--font-mono)',fontSize:11,textTransform:'uppercase',letterSpacing:'.14em',color:'var(--fg-secondary)'}}>{s[0]}</div>
              <div className="tabular" style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:40,marginTop:10,letterSpacing:'-.02em'}}>{s[1]}</div>
              <div className="tabular" style={{fontFamily:'var(--font-mono)',fontSize:12,color:'#CAFD5C',marginTop:4}}>{s[2]}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function V4Cases() {
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 3fr',gap:80,marginBottom:40,alignItems:'baseline'}}>
          <Eyebrow>03 · In production</Eyebrow>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:44,margin:0,letterSpacing:'-.02em'}}>Six tenants, six different shapes.</h2>
        </div>
        <div style={{border:'1px solid rgba(145,158,171,.12)',borderRadius:16,overflow:'hidden'}}>
          <div style={{display:'grid',gridTemplateColumns:'1.6fr 1fr 1fr 1fr 1fr 1fr',padding:'14px 24px',background:'#0B0B0B',fontFamily:'var(--font-mono)',fontSize:11,letterSpacing:'.12em',color:'var(--fg-secondary)',textTransform:'uppercase'}}>
            <span>Tenant</span><span>Symbol</span><span>TVL</span><span>24h vol</span><span>Days live</span><span>Audit</span>
          </div>
          {TENANTS.map((t,i)=>(
            <div key={t.symbol} style={{display:'grid',gridTemplateColumns:'1.6fr 1fr 1fr 1fr 1fr 1fr',padding:'20px 24px',borderTop:'1px solid rgba(145,158,171,.08)',alignItems:'center',fontFamily:'var(--font-sans)',fontSize:14}}>
              <div style={{display:'flex',gap:10,alignItems:'center'}}>
                <div style={{width:28,height:28,borderRadius:7,background:['#FF5630','#00B8D9','#CAFD5C','#FFAB00','#9945FF','#22C55E'][i%6],color:'#000',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'var(--font-display)',fontWeight:800,fontSize:11}}>{t.symbol.slice(0,2)}</div>
                <span style={{fontWeight:600}}>{t.name}</span>
              </div>
              <span className="tabular" style={{fontFamily:'var(--font-mono)',color:'var(--fg-secondary)'}}>{t.symbol}</span>
              <span className="tabular" style={{fontFamily:'var(--font-mono)'}}>{t.tvl}</span>
              <span className="tabular" style={{fontFamily:'var(--font-mono)',color:'#CAFD5C'}}>{t.vol}</span>
              <span className="tabular" style={{fontFamily:'var(--font-mono)',color:'var(--fg-secondary)'}}>{t.days}d</span>
              <span style={{fontFamily:'var(--font-mono)',fontSize:11,color:'#22C55E'}}>✓ core v4.2.1</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function V4Contracts() {
  const rows = [
    ['liberfi-core',       '0x7Fa5…C1e2', 'Trail of Bits · Q4 25', 'v4.2.1'],
    ['liberfi-router',     '0x1C9b…Aa08', 'OtterSec · Q1 26',      'v4.2.1'],
    ['liberfi-fee-split',  '0x4dE2…91fB', 'OtterSec · Q1 26',      'v4.1.0'],
    ['liberfi-incentive',  '0x9Abc…0012', 'Trail of Bits · Q1 26', 'v4.2.0'],
  ];
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 3fr',gap:80,marginBottom:40,alignItems:'baseline'}}>
          <Eyebrow>04 · Audited core</Eyebrow>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:44,margin:0,letterSpacing:'-.02em'}}>The four contracts that run everything.</h2>
        </div>
        <div style={{border:'1px solid rgba(145,158,171,.12)',borderRadius:16,overflow:'hidden',fontFamily:'var(--font-mono)',fontSize:12}}>
          {rows.map((r,i)=>(
            <div key={r[0]} style={{display:'grid',gridTemplateColumns:'2fr 1.6fr 2fr 1fr',padding:'18px 24px',borderTop:i===0?'none':'1px solid rgba(145,158,171,.08)',alignItems:'center'}}>
              <span style={{color:'#CAFD5C'}}>{r[0]}</span>
              <span className="tabular" style={{color:'var(--fg-secondary)'}}>{r[1]}</span>
              <span style={{color:'#fff'}}>{r[2]}</span>
              <span className="tabular" style={{color:'var(--fg-secondary)',textAlign:'right'}}>{r[3]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function V4Close() {
  return (
    <section style={{padding:'140px 32px 120px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1100,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:48,alignItems:'center'}}>
        <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:56,lineHeight:1.05,letterSpacing:'-.02em',margin:0}}>Ready when you need <span className="grad-accent">proof</span>, not promises.</h2>
        <div>
          <div style={{fontFamily:'var(--font-sans)',fontSize:16,color:'var(--fg-secondary)',lineHeight:1.65}}>Run a dry deploy against devnet. Read the source. Verify the hashes. Then ship.</div>
          <div style={{marginTop:24,display:'flex',gap:10,flexWrap:'wrap'}}>
            <Btn primary>Start free</Btn>
            <Btn ghost>github/liberfi</Btn>
            <Btn ghost>audit reports</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

function V4() {
  return <><V4Hero/><V4Proof/><V4Cases/><V4Contracts/><V4Close/></>;
}

Object.assign(window,{ V4 });
