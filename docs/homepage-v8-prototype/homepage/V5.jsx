// V5 — fusion: product-tour pillars + manifest-style listings
// Combines V2's 4 sticky pillars with V4's tenant / contract / numbers tables.

function V5Hero() {
  return (
    <section style={{position:'relative',padding:'120px 32px 80px',overflow:'hidden'}}>
      <div style={{position:'absolute',inset:0,backgroundImage:'radial-gradient(circle at 50% 35%, rgba(202,253,92,.06) 0%, transparent 55%)',pointerEvents:'none'}}/>
      <div style={{maxWidth:1200,margin:'0 auto',position:'relative'}}>
        <div style={{display:'flex',gap:10,alignItems:'center',marginBottom:20,flexWrap:'wrap'}}>
          <Eyebrow>v4.2.1 · solana mainnet · audited 2026-03</Eyebrow>
          <span style={{fontFamily:'var(--font-mono)',fontSize:10,color:'#22C55E',letterSpacing:'.12em',padding:'3px 8px',background:'rgba(34,197,94,.12)',borderRadius:9999,whiteSpace:'nowrap'}}>● REPRODUCIBLE BUILD</span>
        </div>
        <h1 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:84,lineHeight:1.02,letterSpacing:'-.02em',margin:0,maxWidth:1080}}>
          Deploy. Trade. Grow. <span className="grad-accent">Monetize.</span>
        </h1>
        <div style={{display:'grid',gridTemplateColumns:'1.2fr 1fr',gap:64,marginTop:36,alignItems:'end'}}>
          <p style={{fontFamily:'var(--font-sans)',fontSize:17,color:'var(--fg-secondary)',lineHeight:1.65,margin:0,maxWidth:620}}>
            Four audited contracts, four product pillars, one CLI. Liberfi bundles every moving part of an on-chain exchange into a single managed loop — so founders ship, not glue.
          </p>
          <div style={{display:'flex',gap:10,justifyContent:'flex-end',flexWrap:'wrap'}}>
            <Btn primary size="lg">Start free</Btn>
            <Btn ghost size="lg">View the stack</Btn>
          </div>
        </div>
        <div style={{marginTop:56,border:'1px solid rgba(145,158,171,.16)',borderRadius:16,overflow:'hidden'}}>
          {[
            ['01 · Live tenants','42','+6 this month'],
            ['02 · Combined TVL','$8.92M','+$1.40M · 30d'],
            ['03 · Mean deploy time','10m 42s','p99 · 12m 08s'],
            ['04 · Uptime · 90d','99.98%','SLA · 99.9%'],
          ].map((r,i)=> (
            <div key={i} style={{display:'grid',gridTemplateColumns:'1.4fr 1fr 1fr',padding:'18px 24px',borderTop:i===0?'none':'1px solid rgba(145,158,171,.08)',alignItems:'baseline'}}>
              <div style={{fontFamily:'var(--font-mono)',fontSize:11,letterSpacing:'.12em',textTransform:'uppercase',color:'var(--fg-secondary)'}}>{r[0]}</div>
              <div className="tabular" style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:28,letterSpacing:'-.01em'}}>{r[1]}</div>
              <div className="tabular" style={{fontFamily:'var(--font-mono)',fontSize:12,color:'#CAFD5C'}}>{r[2]}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function V5PillarRow({ num, total, title, subtitle, manifest, viz, flip }) {
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{display:'flex',alignItems:'baseline',gap:16,marginBottom:40,flexWrap:'wrap'}}>
          <Eyebrow>{`0${num} / 0${total} · Pillar`}</Eyebrow>
          <span style={{flex:1,height:1,background:'rgba(145,158,171,.12)',minWidth:80,alignSelf:'center'}}/>
          <span style={{fontFamily:'var(--font-mono)',fontSize:11,color:'var(--fg-secondary)',letterSpacing:'.1em'}}>{title.toUpperCase()}</span>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1.1fr',gap:72,alignItems:'start',direction:flip?'rtl':'ltr'}}>
          <div style={{direction:'ltr',position:'sticky',top:100,alignSelf:'start'}}>
            <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:64,lineHeight:1.02,letterSpacing:'-.02em',margin:0}}>{title}</h2>
            <p style={{fontFamily:'var(--font-sans)',fontSize:17,color:'var(--fg-secondary)',lineHeight:1.65,marginTop:20,maxWidth:440}}>{subtitle}</p>
            <div style={{marginTop:32,border:'1px solid rgba(145,158,171,.14)',borderRadius:12,overflow:'hidden'}}>
              <div style={{padding:'12px 18px',background:'#0B0B0B',fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'.14em',color:'var(--fg-secondary)',textTransform:'uppercase',display:'flex',justifyContent:'space-between'}}>
                <span>Manifest</span><span>{manifest.length} items</span>
              </div>
              {manifest.map((m,i)=> (
                <div key={i} style={{display:'grid',gridTemplateColumns:'20px 1fr auto',gap:14,padding:'14px 18px',borderTop:'1px solid rgba(145,158,171,.08)',alignItems:'center',fontFamily:'var(--font-mono)',fontSize:12.5}}>
                  <span style={{color:'#CAFD5C'}}>{m.ok?'✓':'●'}</span>
                  <span style={{color:'#fff',fontFamily:'var(--font-sans)',fontSize:13.5}}>{m.label}</span>
                  <span className="tabular" style={{color:'var(--fg-secondary)'}}>{m.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{direction:'ltr'}}>{viz}</div>
        </div>
      </div>
    </section>
  );
}

function V5Tenants() {
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{display:'flex',alignItems:'baseline',gap:16,marginBottom:32,flexWrap:'wrap'}}>
          <Eyebrow>05 · In production</Eyebrow>
          <span style={{flex:1,height:1,background:'rgba(145,158,171,.12)',minWidth:80,alignSelf:'center'}}/>
          <span style={{fontFamily:'var(--font-mono)',fontSize:11,color:'var(--fg-secondary)',letterSpacing:'.1em'}}>TENANTS</span>
        </div>
        <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:48,letterSpacing:'-.02em',margin:'0 0 32px',lineHeight:1.08,maxWidth:760}}>Six tenants, six shapes. <span style={{color:'var(--fg-secondary)'}}>All running the same core.</span></h2>
        <div style={{border:'1px solid rgba(145,158,171,.12)',borderRadius:16,overflow:'hidden'}}>
          <div style={{display:'grid',gridTemplateColumns:'1.6fr .9fr .9fr .9fr .8fr 1fr',padding:'14px 24px',background:'#0B0B0B',fontFamily:'var(--font-mono)',fontSize:11,letterSpacing:'.12em',color:'var(--fg-secondary)',textTransform:'uppercase'}}>
            <span>Tenant</span><span>Symbol</span><span>TVL</span><span>24h vol</span><span>Days</span><span>Core</span>
          </div>
          {TENANTS.map((t,i)=>(
            <div key={t.symbol} style={{display:'grid',gridTemplateColumns:'1.6fr .9fr .9fr .9fr .8fr 1fr',padding:'20px 24px',borderTop:'1px solid rgba(145,158,171,.08)',alignItems:'center',fontFamily:'var(--font-sans)',fontSize:14}}>
              <div style={{display:'flex',gap:10,alignItems:'center'}}>
                <div style={{width:28,height:28,borderRadius:7,background:['#FF5630','#00B8D9','#CAFD5C','#FFAB00','#9945FF','#22C55E'][i%6],color:'#000',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'var(--font-display)',fontWeight:800,fontSize:11}}>{t.symbol.slice(0,2)}</div>
                <span style={{fontWeight:600}}>{t.name}</span>
              </div>
              <span className="tabular" style={{fontFamily:'var(--font-mono)',color:'var(--fg-secondary)'}}>{t.symbol}</span>
              <span className="tabular" style={{fontFamily:'var(--font-mono)'}}>{t.tvl}</span>
              <span className="tabular" style={{fontFamily:'var(--font-mono)',color:'#CAFD5C'}}>{t.vol}</span>
              <span className="tabular" style={{fontFamily:'var(--font-mono)',color:'var(--fg-secondary)'}}>{t.days}d</span>
              <span style={{fontFamily:'var(--font-mono)',fontSize:11,color:'#22C55E',whiteSpace:'nowrap'}}>✓ v4.2.1</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function V5Contracts() {
  const rows = [
    ['liberfi-core',       '0x7Fa5…C1e2', 'Trail of Bits · Q4 25', 'v4.2.1'],
    ['liberfi-router',     '0x1C9b…Aa08', 'OtterSec · Q1 26',      'v4.2.1'],
    ['liberfi-fee-split',  '0x4dE2…91fB', 'OtterSec · Q1 26',      'v4.1.0'],
    ['liberfi-incentive',  '0x9Abc…0012', 'Trail of Bits · Q1 26', 'v4.2.0'],
  ];
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{display:'flex',alignItems:'baseline',gap:16,marginBottom:32,flexWrap:'wrap'}}>
          <Eyebrow>06 · Audited core</Eyebrow>
          <span style={{flex:1,height:1,background:'rgba(145,158,171,.12)',minWidth:80,alignSelf:'center'}}/>
          <span style={{fontFamily:'var(--font-mono)',fontSize:11,color:'var(--fg-secondary)',letterSpacing:'.1em'}}>CONTRACTS</span>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 2fr',gap:64,alignItems:'end',marginBottom:32}}>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:44,letterSpacing:'-.02em',margin:0,lineHeight:1.05}}>Four contracts run everything.</h2>
          <div style={{fontFamily:'var(--font-sans)',color:'var(--fg-secondary)',fontSize:15,lineHeight:1.65,maxWidth:480,justifySelf:'end'}}>Reproducible builds, signed releases, hashes verifiable on-chain. Read the source. Diff the audit. Then ship.</div>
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

function V5Close() {
  return (
    <section style={{padding:'140px 32px 120px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1100,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:48,alignItems:'center'}}>
        <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:56,lineHeight:1.05,letterSpacing:'-.02em',margin:0}}>Ship the loop.<br/><span className="grad-accent">Ten minutes.</span></h2>
        <div>
          <div style={{fontFamily:'var(--font-sans)',fontSize:16,color:'var(--fg-secondary)',lineHeight:1.65}}>Run a dry deploy against devnet. Verify the hashes. Then ship for real.</div>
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

function V5() {
  return <>
    <V5Hero/>
    <V5PillarRow num={1} total={4} title="Deploy" flip={false}
      subtitle="Your token, liquidity pool, and branded UI — signed in one transaction. Reproducible. Audited core. Zero glue code."
      manifest={[
        {ok:true,label:'Token mint + metadata',value:'spl-token'},
        {ok:true,label:'Pool initialization',value:'pair · auto'},
        {ok:true,label:'Branded template',value:'config · no-code'},
        {ok:true,label:'CI / signed release',value:'reproducible'},
      ]}
      viz={<DeployViz/>}
    />
    <V5PillarRow num={2} total={4} title="Trade" flip
      subtitle="Spot, perps, aggregation, and prediction markets — routable on day one. Your traders get every venue; you get every fee."
      manifest={[
        {ok:true,label:'Spot AMM + orderbook',value:'built-in'},
        {ok:true,label:'Aggregated routing',value:'jupiter-class'},
        {ok:true,label:'Perpetuals via Hyperliquid',value:'50× max'},
        {ok:true,label:'Prediction markets',value:'opt-in'},
      ]}
      viz={<TradeViz/>}
    />
    <V5PillarRow num={3} total={4} title="Grow" flip={false}
      subtitle="On-chain referrals, red-packet campaigns, social-trading signals. The incentive layer other platforms make you build."
      manifest={[
        {ok:true,label:'L1 / L2 / L3 referrals',value:'30 / 10 / 5 %'},
        {ok:true,label:'Red-packet campaigns',value:'configurable'},
        {ok:true,label:'Social-trading signals',value:'mirror-trade'},
        {ok:true,label:'Per-referrer analytics',value:'real-time'},
      ]}
      viz={<GrowViz/>}
    />
    <V5PillarRow num={4} total={4} title="Monetize" flip
      subtitle="90% of every trade fee flows back to you. Optional buyback, burn, and staking — composable and on-chain."
      manifest={[
        {ok:true,label:'90 / 10 tenant-platform split',value:'per trade'},
        {ok:true,label:'Buyback + burn',value:'0–50% · tunable'},
        {ok:true,label:'Staking / LP subsidies',value:'optional'},
        {ok:true,label:'Weekly treasury report',value:'auto'},
      ]}
      viz={<MonetizeViz/>}
    />
    <V5Tenants/>
    <V5Contracts/>
    <V5Close/>
  </>;
}

Object.assign(window,{ V5 });
