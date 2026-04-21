// V7 — tech-clean fusion (iter 3)
// Hero: taller, independent (180/160 pad, 112px H1 two-line), no more pipeline ribbon
// Trisurface (01): "One DEX. Three surfaces." — bridge
// Execution (02): "Spot. Perps. Prediction." — 3 rows w/ V6 mocks, 1-line + · strip
// Growth (03): V5 referral + staggered reveal + signal sweep + counter tick-up
// Deploy (04): 4-step timeline + CLI + proof strip (staggered reveal)
// Close (05): V4 2-col tail + Powered-by watermark
// Sequential numbering 01–05. 1fr 3fr header grid unified across sections.
// Defense moments: §4 Task-engine REAL TXN (Swap row). §2 pipeline removed.

// ---------- V7 primitives ----------

function DotStrip({ items }) {
  return (
    <div style={{display:'inline-flex',alignItems:'center',gap:10,flexWrap:'wrap',fontFamily:'var(--font-mono)',fontSize:12,letterSpacing:'.06em',color:'var(--fg-secondary)'}}>
      {items.map((it,i)=> (
        <React.Fragment key={i}>
          <span style={{color:'rgba(145,158,171,.45)'}}>·</span>
          <span>{it}</span>
        </React.Fragment>
      ))}
      <span style={{color:'rgba(145,158,171,.45)'}}>·</span>
    </div>
  );
}

function useReducedMotion() {
  const [r, setR] = React.useState(false);
  React.useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setR(mq.matches);
    const h = () => setR(mq.matches);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, []);
  return r;
}

function CountUp({ to, run, delay=0, duration=700 }) {
  const [n, setN] = React.useState(0);
  const reduced = useReducedMotion();
  React.useEffect(() => {
    if (!run) return;
    if (reduced) { setN(to); return; }
    let raf;
    const start = performance.now() + delay;
    const tick = (now) => {
      const t = Math.min(Math.max(now - start, 0) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(to * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to, delay, duration, reduced]);
  return <>{n}</>;
}

function RealTxnBadge() {
  return (
    <span style={{fontFamily:'var(--font-mono)',fontSize:9,letterSpacing:'.14em',color:'#CAFD5C',padding:'2px 6px',borderRadius:9999,border:'1px solid rgba(202,253,92,.5)',whiteSpace:'nowrap'}}>● REAL TXN</span>
  );
}

function TrisurfaceCard({ num, tag, title, description, cta }) {
  return (
    <div style={{padding:28,border:'1px solid rgba(145,158,171,.16)',borderRadius:16,background:'linear-gradient(180deg,#131411 0%,#0B0B0B 100%)',display:'flex',flexDirection:'column',gap:16,minHeight:240}}>
      <div style={{fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'.14em',color:'var(--fg-secondary)',textTransform:'uppercase'}}>{num} · {tag}</div>
      <h3 style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:24,margin:0,letterSpacing:'-.01em'}}>{title}</h3>
      <p style={{fontFamily:'var(--font-sans)',fontSize:14,color:'var(--fg-secondary)',lineHeight:1.55,margin:0,flex:1}}>{description}</p>
      <div style={{fontFamily:'var(--font-mono)',fontSize:12,color:'#CAFD5C',letterSpacing:'.02em'}}>{cta} →</div>
    </div>
  );
}

function GrowCascadeViz() {
  const [ref, seen] = useInView({threshold: 0.3});
  const levels = [
    { tag:'L1', pct:30, note:'direct' },
    { tag:'L2', pct:10, note:'1 hop'  },
    { tag:'L3', pct:5,  note:'2 hops' },
  ];
  return (
    <div ref={ref} style={{border:'1px solid rgba(145,158,171,.16)',borderRadius:16,padding:24,background:'#050505',overflow:'hidden'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'.14em',color:'var(--fg-secondary)',textTransform:'uppercase',marginBottom:20}}>
        <span>Referral payout · per trade</span>
        <span>On-chain · instant</span>
      </div>
      <div style={{display:'flex',alignItems:'stretch'}}>
        {levels.map((lvl,i)=>(
          <React.Fragment key={lvl.tag}>
            <div style={{
              flex:1,padding:'20px 16px',
              border:'1px solid rgba(145,158,171,.16)',borderRadius:12,
              background:'#000',
              transition:'opacity .5s var(--ease-out-quint), transform .5s var(--ease-out-quint)',
              transitionDelay: seen ? `${i*160}ms` : '0ms',
              opacity: seen ? 1 : 0,
              transform: seen ? 'translateY(0)' : 'translateY(12px)',
            }}>
              <div style={{fontFamily:'var(--font-mono)',fontSize:10,color:'var(--fg-secondary)',letterSpacing:'.14em',textTransform:'uppercase'}}>{lvl.tag}</div>
              <div className="tabular" style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:36,marginTop:6,letterSpacing:'-.02em',color:'#CAFD5C',lineHeight:1}}>
                <CountUp run={seen} to={lvl.pct} delay={i*160+300}/><span style={{fontSize:22}}>%</span>
              </div>
              <div style={{fontFamily:'var(--font-mono)',fontSize:10,color:'var(--fg-secondary)',marginTop:6}}>{lvl.note}</div>
            </div>
            {i < levels.length-1 && (
              <div style={{width:44,position:'relative',display:'flex',alignItems:'center',flex:'0 0 44px'}}>
                <div style={{flex:1,height:1,background:'rgba(145,158,171,.2)'}}/>
                <div className="v7-grow-pulse" style={{
                  position:'absolute',top:'50%',left:0,width:8,height:8,borderRadius:9999,
                  background:'#CAFD5C',boxShadow:'0 0 14px rgba(202,253,92,.8)',
                  transform:'translateY(-50%)',
                  animation: seen ? `v7-grow-sweep 560ms ${500+i*240}ms var(--ease-out) both` : 'none',
                }}/>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      <div style={{marginTop:22,paddingTop:16,borderTop:'1px dashed rgba(145,158,171,.14)',display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16}}>
        {[
          ['Red-packet',   'configurable'],
          ['Mirror-trade', 'social signal'],
          ['Analytics',    'real-time'],
        ].map((it,i)=>(
          <div key={i} style={{fontFamily:'var(--font-mono)',fontSize:11,display:'flex',justifyContent:'space-between',gap:8}}>
            <span style={{color:'#fff'}}>{it[0]}</span>
            <span className="tabular" style={{color:'var(--fg-secondary)'}}>{it[1]}</span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes v7-grow-sweep {
          0%   { left: 0%;   opacity: 0; }
          30%  { opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .v7-grow-pulse { animation: none !important; opacity: 0 !important; }
        }
      `}</style>
    </div>
  );
}

// ---------- V7 sections ----------

function V7Hero() {
  return (
    <section style={{padding:'180px 32px 160px'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{display:'flex',gap:10,alignItems:'center',marginBottom:28,flexWrap:'wrap'}}>
          <Eyebrow>v4.2.1 · Solana mainnet · no-code defi builder</Eyebrow>
          <span style={{fontFamily:'var(--font-mono)',fontSize:10,color:'#22C55E',letterSpacing:'.12em',padding:'3px 8px',background:'rgba(34,197,94,.12)',borderRadius:9999,whiteSpace:'nowrap'}}>● REPRODUCIBLE BUILD</span>
        </div>
        <h1 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:112,lineHeight:1,letterSpacing:'-.035em',margin:0}}>
          Build DeFi.<br/><span className="grad-accent" style={{fontStyle:'italic'}}>Any surface.</span>
        </h1>
        <div style={{display:'grid',gridTemplateColumns:'1.2fr 1fr',gap:64,marginTop:64,alignItems:'end'}}>
          <p style={{fontFamily:'var(--font-sans)',fontSize:18,color:'var(--fg-secondary)',lineHeight:1.6,margin:0,maxWidth:560}}>
            Launch a DEX from the web, an SDK, or an agent.
          </p>
          <div style={{display:'flex',gap:10,justifyContent:'flex-end',flexWrap:'wrap'}}>
            <Btn primary size="lg">Start Building Free</Btn>
            <Btn ghost size="lg">Watch Demo</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

function V7Trisurface() {
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 3fr',gap:80,marginBottom:48,alignItems:'baseline'}}>
          <Eyebrow>01 · how it works</Eyebrow>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:48,lineHeight:1.08,letterSpacing:'-.02em',margin:0}}>
            One DEX. <span className="grad-accent">Three surfaces.</span>
          </h2>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:24}}>
          <TrisurfaceCard
            num="01" tag="Web Studio"
            title="No-code, browser-first."
            description="Pick a template. Set fees. Deploy to a subdomain."
            cta="Open the builder"
          />
          <TrisurfaceCard
            num="02" tag="SDK · npm"
            title="Type-safe, self-hosted."
            description="Install @liberfi/sdk. Same contracts, your codebase."
            cta="Read the SDK docs"
          />
          <TrisurfaceCard
            num="03" tag="Skill · agent"
            title="Prompt-first, agent-native."
            description="liberfi-skill install dex. Your agent deploys and operates."
            cta="Install the skill"
          />
        </div>
      </div>
    </section>
  );
}

function V7ExecutionRow({ num, tag, title, subhead, strip, mock, flip, badge }) {
  return (
    <div style={{display:'grid',gridTemplateColumns:flip?'1fr 1.1fr':'1.1fr 1fr',gap:56,alignItems:'center',padding:'40px 0 48px',borderTop:num>1?'1px dashed rgba(145,158,171,.14)':'none'}}>
      <div style={{order:flip?2:1,minWidth:0}}>
        <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:14,flexWrap:'wrap'}}>
          <span style={{fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'.14em',color:'var(--fg-secondary)',textTransform:'uppercase'}}>0{num} · {tag}</span>
          {badge}
        </div>
        <h3 style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:34,lineHeight:1.1,letterSpacing:'-.015em',margin:0}}>{title}</h3>
        <p style={{fontFamily:'var(--font-sans)',fontSize:15,color:'var(--fg-secondary)',lineHeight:1.6,margin:'14px 0 18px',maxWidth:420}}>{subhead}</p>
        <DotStrip items={strip}/>
      </div>
      <div style={{order:flip?1:2,minWidth:0}}>{mock}</div>
    </div>
  );
}

function V7Execution() {
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 3fr',gap:80,marginBottom:24,alignItems:'baseline'}}>
          <Eyebrow>02 · where we win</Eyebrow>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:56,lineHeight:1.02,letterSpacing:'-.025em',margin:0}}>
            Spot. Perps. <span className="grad-accent">Prediction.</span>
          </h2>
        </div>
        <V7ExecutionRow
          num={1} tag="swap"
          title="Aggregated spot."
          subhead="42 venues routed. Anti-MEV on by default."
          strip={['Jupiter','1inch','PancakeSwap','Jito','Flashbots']}
          badge={<RealTxnBadge/>}
          mock={<SwapMock/>}
        />
        <V7ExecutionRow
          num={2} tag="perps" flip
          title="Perps via Hyperliquid."
          subhead="50× · hourly funding · on-chain. No gas wars."
          strip={['isolated','cross','TP/SL','24 markets','4 chains']}
          mock={<PerpsMock/>}
        />
        <V7ExecutionRow
          num={3} tag="predict"
          title="Prediction, UMA-resolved."
          subhead="Binary or multi-outcome. Orderbook-style liquidity."
          strip={['Poly','Kalshi','1% maker/taker','propose your own']}
          mock={<PredictMock/>}
        />
      </div>
    </section>
  );
}

function V7Growth() {
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 3fr',gap:80,marginBottom:56,alignItems:'baseline'}}>
          <Eyebrow>03 · grow</Eyebrow>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:48,lineHeight:1.08,letterSpacing:'-.02em',margin:0}}>
            Growth engines that <span className="grad-accent">execute.</span>
          </h2>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1.1fr',gap:72,alignItems:'center'}}>
          <p style={{fontFamily:'var(--font-sans)',fontSize:16,color:'var(--fg-secondary)',lineHeight:1.6,margin:0,maxWidth:440}}>
            Referrals pay out per trade. Red-packet campaigns, mirror-trade signals, and per-referrer analytics — the incentive layer, on-chain.
          </p>
          <GrowCascadeViz/>
        </div>
      </div>
    </section>
  );
}

function V7Deploy() {
  const [ref, seen] = useInView({threshold: 0.2});
  const steps = [
    ['Pick a template',   'Spot · perps-terminal · prediction-market · 5 more'],
    ['Configure',         'Symbol, supply, fee split — four fields, no code'],
    ['Audit preview',     'See your exact contracts. Hashes match the registry.'],
    ['Signed deploy',     'One transaction. Solana mainnet. Irreversible, reproducible.'],
  ];
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 3fr',gap:80,marginBottom:48,alignItems:'baseline'}}>
          <Eyebrow>04 · deploy</Eyebrow>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:48,lineHeight:1.08,letterSpacing:'-.02em',margin:0}}>
            Idea to live in <span className="grad-accent">ten minutes.</span>
          </h2>
        </div>
        <div ref={ref} style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:0,borderTop:'1px solid rgba(145,158,171,.16)'}}>
          {steps.map((s,i)=>(
            <div key={i} style={{
              padding:'32px 24px 32px 0',
              borderRight:i<3?'1px solid rgba(145,158,171,.08)':'none',
              paddingLeft:i>0?24:0,
              opacity: seen ? 1 : 0,
              transform: seen ? 'translateY(0)' : 'translateY(10px)',
              transition: `opacity .55s var(--ease-out-quint) ${i*110}ms, transform .55s var(--ease-out-quint) ${i*110}ms`,
            }}>
              <div className="tabular" style={{fontFamily:'var(--font-mono)',fontSize:11,color:'#CAFD5C',letterSpacing:'.14em'}}>0{i+1}</div>
              <div style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:22,marginTop:12,letterSpacing:'-.01em'}}>{s[0]}</div>
              <div style={{fontFamily:'var(--font-sans)',fontSize:14,color:'var(--fg-secondary)',marginTop:10,lineHeight:1.55}}>{s[1]}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop:40,padding:'20px 24px',background:'#050505',border:'1px solid rgba(145,158,171,.12)',borderRadius:12,fontFamily:'var(--font-mono)',fontSize:14,color:'var(--fg-secondary)',overflowX:'auto'}}>
          <span style={{color:'#CAFD5C'}}>$</span>&nbsp;liberfi deploy --template perps-terminal --symbol LBFI --fee 0.1
        </div>
        <div style={{marginTop:20,fontFamily:'var(--font-mono)',fontSize:11,color:'var(--fg-secondary)',letterSpacing:'.08em',textAlign:'center'}}>
          · 10m 42s mean · p99 12m 08s · 167 deploys · 0 rollbacks ·
        </div>
      </div>
    </section>
  );
}

function V7Close() {
  return (
    <section style={{padding:'140px 32px 120px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1100,margin:'0 auto'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:64,alignItems:'center'}}>
          <div>
            <Eyebrow>05 · ship</Eyebrow>
            <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:60,lineHeight:1.02,letterSpacing:'-.025em',margin:'16px 0 0'}}>
              Start Building.<br/><span className="grad-accent" style={{fontStyle:'italic'}}>Any surface.</span>
            </h2>
          </div>
          <div>
            <p style={{fontFamily:'var(--font-sans)',fontSize:16,color:'var(--fg-secondary)',lineHeight:1.65,margin:0,maxWidth:420}}>
              Dry deploy on devnet. Verify hashes. Then pick a surface — web, SDK, or agent — and ship.
            </p>
            <div style={{marginTop:28,display:'flex',gap:10,flexWrap:'wrap'}}>
              <Btn primary>Start Building Free</Btn>
              <Btn ghost>github/liberfi</Btn>
              <Btn ghost>Watch Demo</Btn>
            </div>
          </div>
        </div>
        <div style={{marginTop:80,textAlign:'center',fontFamily:'var(--font-mono)',fontSize:11,color:'var(--fg-secondary)',letterSpacing:'.08em'}}>
          · Powered by Liberfi ·
        </div>
      </div>
    </section>
  );
}

function V7() {
  return <>
    <V7Hero/>
    <V7Trisurface/>
    <V7Execution/>
    <V7Growth/>
    <V7Deploy/>
    <V7Close/>
  </>;
}

Object.assign(window, { V7 });
