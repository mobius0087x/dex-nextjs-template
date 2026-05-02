// V1 — quiet-monolith
// Low density. Restrained lime. Proof-first. Problem → Solution arc.

function V1Hero() {
  return (
    <section style={{padding:'160px 32px 120px'}}>
      <div style={{maxWidth:1100,margin:'0 auto'}}>
        <Eyebrow>01 · Liberfi · DEX-as-a-Service</Eyebrow>
        <h1 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:104,lineHeight:1,letterSpacing:'-.03em',margin:'24px 0 0',maxWidth:1040}}>
          Launching a DEX<br/>should take <span className="grad-accent">minutes,</span><br/>not months.
        </h1>
        <div style={{display:'grid',gridTemplateColumns:'1fr auto',gap:60,marginTop:80,alignItems:'end'}}>
          <p style={{fontFamily:'var(--font-sans)',fontSize:18,color:'var(--fg-secondary)',lineHeight:1.6,maxWidth:520,margin:0}}>
            Liberfi is the deploy layer for on-chain exchanges. Audited contracts, on-chain liquidity, and a branded UI — shipped in a single CLI call.
          </p>
          <div style={{display:'flex',gap:10,flexWrap:'wrap',justifyContent:'flex-end'}}>
            <Btn primary size="lg">Start free</Btn>
            <Btn ghost size="lg">Read the thesis</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

function V1Problem() {
  const rows = [
    ['Writing contracts','6–12 weeks',  'Audited core by Liberfi',  '10 min'],
    ['Seeding liquidity', '$25K–250K',   'Bootstrapped pools',       '$0 upfront'],
    ['Building the UI',   '2–3 eng',     'Branded template',         'config only'],
    ['Ongoing ops',       'Your SRE',    'Managed + on-chain',        '0.1% / trade'],
  ];
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1100,margin:'0 auto'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 3fr',gap:80,marginBottom:56}}>
          <Eyebrow>02 · The gap</Eyebrow>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:56,lineHeight:1.05,letterSpacing:'-.02em',margin:0}}>
            Four costs between an idea and a live market.<br/><span style={{color:'var(--fg-secondary)'}}>We removed them.</span>
          </h2>
        </div>
        <div style={{border:'1px solid rgba(145,158,171,.16)',borderRadius:16,overflow:'hidden'}}>
          <div style={{display:'grid',gridTemplateColumns:'1.4fr 1fr 1.4fr 1fr',padding:'14px 24px',background:'#0B0B0B',fontFamily:'var(--font-mono)',fontSize:11,letterSpacing:'.12em',color:'var(--fg-secondary)',textTransform:'uppercase'}}>
            <span>Without Liberfi</span><span>Cost</span><span>With Liberfi</span><span>Cost</span>
          </div>
          {rows.map((r,i)=> (
            <div key={i} style={{display:'grid',gridTemplateColumns:'1.4fr 1fr 1.4fr 1fr',padding:'22px 24px',borderTop:'1px solid rgba(145,158,171,.1)',alignItems:'center',fontFamily:'var(--font-sans)'}}>
              <span style={{color:'var(--fg-secondary)'}}>{r[0]}</span>
              <span className="tabular" style={{fontFamily:'var(--font-mono)',color:'#FF5630'}}>{r[1]}</span>
              <span style={{color:'#fff',fontWeight:600}}>{r[2]}</span>
              <span className="tabular" style={{fontFamily:'var(--font-mono)',color:'#CAFD5C'}}>{r[3]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function V1Tenants() {
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1100,margin:'0 auto'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 3fr',gap:80,alignItems:'baseline'}}>
          <Eyebrow>03 · Shipped</Eyebrow>
          <div>
            <div style={{fontFamily:'var(--font-sans)',fontSize:22,color:'var(--fg-secondary)',lineHeight:1.55,maxWidth:700}}>42 tenants live. <span style={{color:'#fff'}}>$8.9M in combined TVL</span>. Average deployment time under eleven minutes.</div>
            <div style={{marginTop:48,display:'grid',gridTemplateColumns:'repeat(6,1fr)',gap:32,alignItems:'center'}}>
              {TENANTS.map(t=> (
                <div key={t.symbol} style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:22,color:'var(--fg-secondary)',letterSpacing:'-.01em',opacity:.55,transition:'opacity .2s'}} onMouseEnter={e=>e.currentTarget.style.opacity=1} onMouseLeave={e=>e.currentTarget.style.opacity=.55}>{t.name}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function V1How() {
  const steps = [
    ['Configure',   'Symbol, supply, fee split. Four fields.'],
    ['Audit preview','See your exact contracts, pre-audited by Liberfi core.'],
    ['Deploy',      'Signed once. Broadcast to Solana. Irreversible.'],
    ['Live market', 'Your branded DEX at yourdex.io. Traders in minutes.'],
  ];
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1100,margin:'0 auto'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 3fr',gap:80,marginBottom:56}}>
          <Eyebrow>04 · The ten minutes</Eyebrow>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:48,lineHeight:1.1,margin:0,letterSpacing:'-.02em'}}>From empty terminal to live market.</h2>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:0,borderTop:'1px solid rgba(145,158,171,.16)'}}>
          {steps.map((s,i)=> (
            <div key={i} style={{padding:'32px 24px 32px 0',borderRight:i<3?'1px solid rgba(145,158,171,.08)':'none',paddingLeft:i>0?24:0}}>
              <div className="tabular" style={{fontFamily:'var(--font-mono)',fontSize:11,color:'#CAFD5C',letterSpacing:'.14em'}}>0{i+1}</div>
              <div style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:26,marginTop:12}}>{s[0]}</div>
              <div style={{fontFamily:'var(--font-sans)',fontSize:14.5,color:'var(--fg-secondary)',marginTop:10,lineHeight:1.6}}>{s[1]}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop:48,padding:'20px 24px',background:'#0B0B0B',border:'1px solid rgba(145,158,171,.12)',borderRadius:12,fontFamily:'var(--font-mono)',fontSize:14,color:'var(--fg-secondary)'}}>
          <span style={{color:'#CAFD5C'}}>$</span>&nbsp;liberfi deploy --token LBFI --supply 1,000,000 --buyback 20%
        </div>
      </div>
    </section>
  );
}

function V1Close() {
  return (
    <section style={{padding:'160px 32px 120px',textAlign:'center',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:72,lineHeight:1,letterSpacing:'-.02em',margin:'0 0 32px'}}>Your DEX. <span className="grad-accent">Ten minutes.</span></h2>
      <div style={{display:'flex',gap:12,justifyContent:'center'}}>
        <Btn primary size="lg">Start free</Btn>
        <Btn ghost size="lg">Book a call</Btn>
      </div>
    </section>
  );
}

function V1() {
  return <><V1Hero/><V1Problem/><V1Tenants/><V1How/><V1Close/></>;
}

Object.assign(window,{ V1 });
