// V8 — substance iteration to 0xkey quality (Hero + 10 numbered sections)
// Reuses V7 primitives from window globals: useInView, Reveal, Eyebrow, Btn, TENANTS,
// DotStrip, CountUp, useReducedMotion, RealTxnBadge, GrowCascadeViz, SwapMock, PerpsMock, PredictMock.
//
// Sections:
//   Hero                              — V6 top + Surface switcher 3-pill rotate (6s/pill)
//   01 Markets                        — Spot. Perps. Prediction. (V7 Execution content)
//   02 Where We Win                   — 3 brutalist panels (NEW)
//   03 Three Surfaces                 — Web · SDK · Skill (V7 Trisurface)
//   04 Agent-native                   — dated commands + agent session log (NEW, biggest)
//   05 Task Engine                    — Define/Execute/Verify pipeline + referral cascade
//   06 Deploy                         — 4 steps + CLI + 4 big stats + attestation badge
//   07 Integrations                   — chain + partner mono strip (NEW)
//   08 Templates                      — 6-card hover gallery (NEW, §1 defense)
//   09 FAQs                           — 5 Q&A accordion (NEW)
//   10 Close                          — V4 2-col + Aurora ambient (single ambient on page)

// ---------- V8 primitives ----------

function StorybookIcon() {
  // Lucide-style book-open — matches the "Storybook" surface name.
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  );
}

function CopyIcon({ copied }) {
  if (copied) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
    </svg>
  );
}

function CopyButton({ text, title='copy' }) {
  const [copied, setCopied] = React.useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(()=>setCopied(false), 1400);
    } catch(e) { /* clipboard blocked */ }
  };
  return (
    <button onClick={copy} title={title} aria-label={title} style={{
      border:0,cursor:'pointer',background:'transparent',
      color: copied ? '#CAFD5C' : 'var(--fg-secondary)',
      padding:'6px 8px',borderRadius:8,
      display:'inline-flex',alignItems:'center',gap:6,
      fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'.1em',textTransform:'uppercase',
      transition:'color .16s var(--ease-out), background .16s var(--ease-out)',
    }}
      onMouseEnter={e=>!copied && (e.currentTarget.style.background='rgba(145,158,171,.08)')}
      onMouseLeave={e=>e.currentTarget.style.background='transparent'}
    >
      <CopyIcon copied={copied}/>
      <span>{copied ? 'copied' : 'copy'}</span>
    </button>
  );
}

function SurfaceSwitcher() {
  const surfaces = [
    { key:'web',   label:'Storybook',    cmd:'storybook.liberfi.io',           hedge:null, copyable:false, href:'https://storybook.liberfi.io' },
    { key:'sdk',   label:'SDK · npm',    cmd:'npm i @liberfi/sdk',             hedge:'shipping Q2 · beta', copyable:true },
    { key:'skill', label:'Skill · agent',cmd:'liberfi-skill install dex',      hedge:'shipping Q2 · beta', copyable:true },
  ];
  const [i, setI] = React.useState(0);
  const reduced = useReducedMotion();
  React.useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setI(x => (x+1) % surfaces.length), 6000);
    return () => clearInterval(id);
  }, [reduced]);
  const current = surfaces[i];
  return (
    <div style={{marginTop:48}}>
      <div style={{display:'inline-flex',padding:3,background:'#0B0B0B',border:'1px solid rgba(145,158,171,.16)',borderRadius:9999,gap:2}}>
        {surfaces.map((s,idx)=>(
          <button key={s.key} onClick={()=>setI(idx)} style={{
            border:0,cursor:'pointer',
            fontFamily:'var(--font-mono)',fontSize:11,fontWeight:600,letterSpacing:'.1em',
            padding:'8px 14px',borderRadius:9999,whiteSpace:'nowrap',
            background: idx===i ? '#CAFD5C' : 'transparent',
            color: idx===i ? '#000' : 'var(--fg-secondary)',
            textTransform:'uppercase',
            transition:'background .24s var(--ease-out-quint), color .24s var(--ease-out-quint)',
          }}>{s.label}</button>
        ))}
      </div>
      <div style={{marginTop:16,display:'flex',alignItems:'center',gap:12,fontFamily:'var(--font-mono)',fontSize:13,color:'var(--fg-secondary)',minHeight:32,flexWrap:'wrap'}}>
        {current.href ? (
          <a href={current.href} target="_blank" rel="noopener noreferrer" style={{
            display:'inline-flex',alignItems:'center',gap:8,
            color:'#fff',textDecoration:'none',
            padding:'4px 2px',
            transition:'color .16s var(--ease-out-quint)',
          }}
            onMouseEnter={e=>{e.currentTarget.style.color='#CAFD5C';}}
            onMouseLeave={e=>{e.currentTarget.style.color='#fff';}}
          >
            <StorybookIcon/>
            <span className="tabular">{current.cmd}</span>
            <ExternalLinkIcon/>
          </a>
        ) : (
          <span className="tabular" style={{color:'#fff'}}>
            {current.copyable && <span style={{color:'#CAFD5C',marginRight:6}}>$</span>}
            {current.cmd}
          </span>
        )}
        {current.hedge && (
          <span style={{fontSize:10,color:'#FFAB00',padding:'2px 6px',borderRadius:9999,border:'1px solid rgba(255,171,0,.4)',letterSpacing:'.12em',textTransform:'uppercase',whiteSpace:'nowrap'}}>{current.hedge}</span>
        )}
        {current.copyable && <CopyButton text={current.cmd} title={`copy: ${current.cmd}`}/>}
      </div>
    </div>
  );
}

const BRUTAL_GRADIENTS = {
  lime:   'linear-gradient(to right, #FFFFFF 0%, #CAFC60 100%)',
  cyan:   'linear-gradient(to right, #FFFFFF 0%, #00B8D9 100%)',
  violet: 'linear-gradient(to right, #FFFFFF 0%, #8E33FF 100%)',
};
function BrutalistPanel({ num, claim, accent, context, delayMs=0, tone='lime' }) {
  const [ref, seen] = useInView({threshold:0.3});
  const [pre, post] = accent ? claim.split(accent) : [claim, ''];
  const gradStyle = {
    background: BRUTAL_GRADIENTS[tone],
    WebkitBackgroundClip:'text',
    backgroundClip:'text',
    WebkitTextFillColor:'transparent',
    color:'transparent',
  };
  // Italic + background-clip:text clips the italic's right-side overhang.
  // paddingRight extends the clip box; negative marginRight cancels the layout shift
  // so following text keeps its original position.
  const italicOverhangFix = { paddingRight:'0.12em', marginRight:'-0.12em' };
  return (
    <div ref={ref} style={{
      display:'grid',gridTemplateColumns:'1fr 3fr',gap:64,alignItems:'center',
      padding:'56px 0 64px',borderTop: num>1 ? '1px solid rgba(145,158,171,.12)' : 'none',
      opacity: seen ? 1 : 0,
      transform: seen ? 'translateY(0)' : 'translateY(12px)',
      transition: `opacity .55s cubic-bezier(.22,1,.36,1) ${delayMs}ms, transform .55s cubic-bezier(.22,1,.36,1) ${delayMs}ms`,
    }}>
      <div className="tabular" style={{...gradStyle,...italicOverhangFix,fontFamily:'var(--font-display)',fontWeight:800,fontStyle:'italic',fontSize:'6.5rem',lineHeight:1,letterSpacing:'-.04em'}}>
        {String(num).padStart(2,'0')}
      </div>
      <div>
        <h3 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:40,lineHeight:1.1,letterSpacing:'-.02em',margin:0}}>
          {pre}{accent && <span style={{...gradStyle,...italicOverhangFix,fontStyle:'italic'}}>{accent}</span>}{post}
        </h3>
        <div style={{marginTop:14,fontFamily:'var(--font-mono)',fontSize:12,color:'var(--fg-secondary)',letterSpacing:'.04em',lineHeight:1.6}}>
          {context}
        </div>
      </div>
    </div>
  );
}

function AgentSessionLog() {
  const [ref, seen] = useInView({threshold:0.25});
  const reduced = useReducedMotion();
  const lines = [
    { pre:'task',     body:'deploy a perps DEX for LBFI token' },
    { pre:'plan',     body:"liberfi.deploy({ template: 'perps-terminal', ... })" },
    { pre:'policy',   body:'allow  ·  fee cap 0.1%  ·  chain solana', tone:'success' },
    { pre:'contract', body:'0x7fa5…c1e2  ✓ matches registry', tone:'success' },
    { pre:'signed',   body:'5bxK…  ·  block 42  ·  2.3s', tone:'signal' },
    { pre:'live',     body:'lbfi.solana.liberfi.app', tone:'signal' },
  ];
  // Typewriter for row 0 body only; remaining rows fade-in staggered
  const [typed, setTyped] = React.useState('');
  React.useEffect(() => {
    if (!seen) return;
    if (reduced) { setTyped(lines[0].body); return; }
    const full = lines[0].body;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(full.slice(0,i));
      if (i >= full.length) clearInterval(id);
    }, 22);
    return () => clearInterval(id);
  }, [seen, reduced]);
  const typeDone = typed.length >= lines[0].body.length;
  return (
    <div ref={ref} style={{
      border:'1px solid rgba(145,158,171,.16)',borderRadius:14,background:'#050505',overflow:'hidden',
      fontFamily:'var(--font-mono)',fontSize:12.5,lineHeight:1.75,
    }}>
      <div style={{padding:'12px 18px',borderBottom:'1px solid rgba(145,158,171,.08)',display:'flex',justifyContent:'space-between',color:'var(--fg-secondary)',fontSize:10,letterSpacing:'.14em',textTransform:'uppercase'}}>
        <span>Simulated session · shipping Q2 2026</span>
        <span style={{color:'#22C55E'}}>● ACTIVE</span>
      </div>
      <div style={{padding:'20px 18px',display:'flex',flexDirection:'column',gap:8}}>
        {lines.map((ln,idx)=>{
          const isRow0 = idx === 0;
          const rowSeen = isRow0 ? seen : (seen && typeDone);
          const staggerBase = typeDone ? 0 : 600; // wait for typewriter
          const delay = isRow0 ? 0 : staggerBase + (idx-1)*280;
          const toneColor = ln.tone==='success' ? '#22C55E' : ln.tone==='signal' ? '#CAFD5C' : '#fff';
          return (
            <div key={idx} style={{
              display:'flex',gap:10,alignItems:'baseline',whiteSpace:'nowrap',overflow:'hidden',
              opacity: rowSeen ? 1 : 0,
              transform: rowSeen ? 'translateX(0)' : 'translateX(-6px)',
              transition: `opacity .4s var(--ease-out) ${delay}ms, transform .4s var(--ease-out) ${delay}ms`,
            }}>
              <span style={{color:'#CAFD5C'}}>▸</span>
              <span style={{color:'var(--fg-secondary)',textTransform:'uppercase',fontSize:10,letterSpacing:'.14em',width:74,display:'inline-block'}}>{ln.pre}</span>
              <span style={{color:toneColor}}>{isRow0 ? typed : ln.body}</span>
            </div>
          );
        })}
        {/* Cursor line */}
        <div style={{display:'flex',gap:10,alignItems:'baseline',opacity: (seen && typeDone) ? 1 : 0,transition:'opacity .3s var(--ease-out) 2400ms'}}>
          <span style={{color:'#CAFD5C'}}>▸</span>
          <span className="v8-agent-cursor" style={{width:9,height:15,background:'#CAFD5C',display:'inline-block',marginLeft:82}}/>
        </div>
      </div>
      <style>{`
        .v8-agent-cursor { animation: v8-cursor-blink 1s steps(2) infinite; }
        @media (prefers-reduced-motion: reduce) {
          .v8-agent-cursor { animation: none !important; }
        }
        @keyframes v8-cursor-blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}

function TaskPipelineViz() {
  const [ref, seen] = useInView({threshold:0.3});
  const stations = [
    { label:'Define',  sub:'on-chain condition' },
    { label:'Execute', sub:'user or agent fills' },
    { label:'Verify',  sub:'pay on confirmation' },
  ];
  return (
    <div ref={ref} style={{border:'1px solid rgba(145,158,171,.12)',borderRadius:12,padding:'18px 20px',background:'#050505',marginBottom:18}}>
      <div style={{fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'.14em',color:'var(--fg-secondary)',textTransform:'uppercase',marginBottom:14}}>
        Task pipeline · per-task atom
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr auto 1fr auto 1fr',alignItems:'center',gap:12}}>
        {stations.map((s,i)=>(
          <React.Fragment key={s.label}>
            <div style={{
              textAlign:'center',
              opacity: seen ? 1 : 0,
              transform: seen ? 'translateY(0)' : 'translateY(8px)',
              transition: `opacity .4s var(--ease-out-quint) ${i*140}ms, transform .4s var(--ease-out-quint) ${i*140}ms`,
            }}>
              <div style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:18,letterSpacing:'-.01em'}}>{s.label}</div>
              <div style={{fontFamily:'var(--font-mono)',fontSize:10,color:'var(--fg-secondary)',marginTop:4,letterSpacing:'.04em'}}>{s.sub}</div>
            </div>
            {i<stations.length-1 && (
              <div style={{width:32,height:1,background:'rgba(145,158,171,.28)'}}/>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function IntegrationStrip() {
  const chains = [
    { name:'Solana',   src:'../assets/integrations/chain-sol.svg' },
    { name:'Ethereum', src:'../assets/integrations/chain-eth.svg' },
    { name:'BSC',      src:'../assets/integrations/chain-bnb.svg' },
    { name:'Tron',     src:'../assets/integrations/chain-trx.svg',  soon:true },
    { name:'Base',     src:'../assets/integrations/chain-base.svg', soon:true },
  ];
  const partners = [
    { name:'Hyperliquid', src:'../assets/integrations/partner-hl.svg' },
    { name:'Jupiter',     src:'../assets/integrations/partner-jup.svg' },
    { name:'Polymarket',  src:'../assets/integrations/partner-poly.svg' },
    { name:'Kalshi',      src:'../assets/integrations/partner-kalshi.svg' },
    { name:'UMA',         src:'../assets/integrations/partner-uma.svg' },
  ];
  const Cell = ({ name, src, mono, soon }) => (
    <div style={{
      display:'inline-flex',alignItems:'center',gap:10,
      fontFamily: mono ? 'var(--font-mono)' : 'var(--font-display)',
      fontSize: mono ? 13 : 17, fontWeight: mono ? 500 : 700,
      color: 'var(--fg-secondary)', opacity: soon ? .45 : .6,
      letterSpacing: mono ? '.08em' : '-.01em',
      padding:'8px 14px',cursor:'default',
      transition:'opacity .2s var(--ease-out), color .2s var(--ease-out)',
    }}
      onMouseEnter={e=>{e.currentTarget.style.opacity=1;e.currentTarget.style.color='#fff';}}
      onMouseLeave={e=>{e.currentTarget.style.opacity=soon?.45:.6;e.currentTarget.style.color='var(--fg-secondary)';}}
    >
      <img src={src} alt="" width={mono?22:24} height={mono?22:24} style={{display:'block',flexShrink:0,filter:soon?'grayscale(.4)':'none'}}/>
      <span>{name}</span>
      {soon && (
        <span style={{fontFamily:'var(--font-mono)',fontSize:9,color:'#FFAB00',padding:'1px 6px',borderRadius:9999,border:'1px solid rgba(255,171,0,.4)',letterSpacing:'.12em',textTransform:'uppercase',whiteSpace:'nowrap'}}>soon</span>
      )}
    </div>
  );
  const Row = ({ label, items, mono }) => (
    <div style={{display:'flex',alignItems:'center',gap:12,flexWrap:'wrap'}}>
      <span style={{fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'.14em',color:'var(--fg-secondary)',textTransform:'uppercase',minWidth:72}}>{label}</span>
      <div style={{flex:1,display:'flex',alignItems:'center',gap:4,flexWrap:'wrap',justifyContent:'center'}}>
        {items.map(it=><Cell key={it.name} mono={mono} {...it}/>)}
      </div>
    </div>
  );
  return (
    <div style={{border:'1px solid rgba(145,158,171,.12)',borderRadius:16,padding:'24px 32px',background:'#050505',display:'flex',flexDirection:'column',gap:16}}>
      <Row label="Chains"   items={chains}/>
      <div style={{height:1,background:'rgba(145,158,171,.08)'}}/>
      <Row label="Partners" items={partners} mono/>
    </div>
  );
}

function TemplateCard({ name, note, tag, accent='#CAFD5C' }) {
  const [hover, setHover] = React.useState(false);
  const rgbaAccent = (a) => {
    // Convert hex to rgba with alpha
    const h = accent.replace('#','');
    const r = parseInt(h.substring(0,2),16), g = parseInt(h.substring(2,4),16), b = parseInt(h.substring(4,6),16);
    return `rgba(${r},${g},${b},${a})`;
  };
  return (
    <div
      onMouseEnter={()=>setHover(true)}
      onMouseLeave={()=>setHover(false)}
      style={{
        padding:'22px 20px',
        border: hover ? `1px solid ${rgbaAccent(.55)}` : '1px solid rgba(145,158,171,.16)',
        borderRadius:12,
        background: hover ? rgbaAccent(.04) : '#050505',
        transition:'border-color .16s var(--ease-out), background .16s var(--ease-out)',
        cursor:'pointer',minHeight:120,display:'flex',flexDirection:'column',justifyContent:'space-between',
      }}
    >
      <div>
        <div style={{fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'.14em',color: hover?accent:'var(--fg-secondary)',textTransform:'uppercase',transition:'color .16s var(--ease-out)'}}>● {tag}</div>
        <div style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:20,marginTop:8,letterSpacing:'-.01em'}}>{name}</div>
      </div>
      <div style={{fontFamily:'var(--font-mono)',fontSize:11,color:'var(--fg-secondary)',marginTop:12,lineHeight:1.5}}>{note}</div>
    </div>
  );
}

function FAQItem({ q, a }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{borderBottom:'1px solid rgba(145,158,171,.12)'}}>
      <button
        onClick={()=>setOpen(x=>!x)}
        style={{
          width:'100%',padding:'22px 0',display:'flex',alignItems:'center',justifyContent:'space-between',gap:16,
          background:'transparent',border:0,cursor:'pointer',textAlign:'left',
          fontFamily:'var(--font-display)',fontWeight:700,fontSize:20,color:'#fff',letterSpacing:'-.01em',
        }}>
        <span>{q}</span>
        <span style={{fontFamily:'var(--font-mono)',fontSize:20,color:open?'#CAFD5C':'var(--fg-secondary)',transform:open?'rotate(45deg)':'rotate(0)',transition:'transform .2s var(--ease-out), color .2s var(--ease-out)'}}>+</span>
      </button>
      <div style={{
        overflow:'hidden',
        maxHeight: open ? 240 : 0,
        transition:'max-height .28s var(--ease-out)',
      }}>
        <div style={{padding:'0 0 22px',fontFamily:'var(--font-sans)',fontSize:15,color:'var(--fg-secondary)',lineHeight:1.65,maxWidth:680}}>{a}</div>
      </div>
    </div>
  );
}

// ---------- V8 sections ----------

function V8CloseBackground() {
  // Ports liberfi.io bottom-CTA bg — full-bleed ready.mp4 loop.
  const videoRef = React.useRef(null);
  const reduced = useReducedMotion();
  React.useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (reduced) { v.pause(); v.currentTime = 0; }
    else { v.play().catch(() => {}); }
  }, [reduced]);
  return (
    <div aria-hidden="true" style={{position:'absolute',inset:0,pointerEvents:'none',overflow:'hidden'}}>
      <video
        ref={videoRef}
        autoPlay loop muted playsInline
        preload="auto"
        style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',opacity:0.75}}
      >
        <source src="../assets/ready.mp4" type="video/mp4"/>
      </video>
      {/* Top fade — blends seamlessly from preceding FAQs section */}
      <div style={{
        position:'absolute',left:0,right:0,top:0,height:180,
        background:'linear-gradient(180deg, #000 0%, transparent 100%)',
      }}/>
    </div>
  );
}

function V8HeroBackground() {
  // Ports the liberfi.io live hero backdrop — full-bleed looping mp4
  // (fiber-optic light trails). Muted + autoplay + loop matches prod behavior.
  // Reduced-motion guard pauses at frame 0 (first frame acts as poster).
  const videoRef = React.useRef(null);
  const reduced = useReducedMotion();
  React.useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (reduced) { v.pause(); v.currentTime = 0; }
    else { v.play().catch(() => {}); }
  }, [reduced]);
  return (
    <div aria-hidden="true" style={{position:'absolute',inset:0,pointerEvents:'none',overflow:'hidden'}}>
      <video
        ref={videoRef}
        autoPlay loop muted playsInline
        preload="auto"
        style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',opacity:0.9}}
      >
        <source src="../assets/top.mp4" type="video/mp4"/>
      </video>
      {/* Bottom fade — keeps the transition into next section clean */}
      <div style={{
        position:'absolute',left:0,right:0,bottom:0,height:240,
        background:'linear-gradient(180deg, transparent 0%, #000 100%)',
      }}/>
    </div>
  );
}

function V8Hero() {
  return (
    <section style={{padding:'180px 32px 120px',position:'relative',overflow:'hidden'}}>
      <V8HeroBackground/>
      <div style={{maxWidth:1200,margin:'0 auto',position:'relative',zIndex:1}}>
        <h1 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:112,lineHeight:1,letterSpacing:'-.035em',margin:0}}>
          Your DEX,<br/><span className="grad-accent" style={{fontStyle:'italic'}}>Live in Minutes.</span>
        </h1>
        <div style={{display:'grid',gridTemplateColumns:'1.2fr 1fr',gap:64,marginTop:56,alignItems:'end'}}>
          <p style={{fontFamily:'var(--font-sans)',fontSize:18,color:'var(--fg-secondary)',lineHeight:1.6,margin:0,maxWidth:560}}>
            Launch a DEX from the web, a CLI, or an agent.
          </p>
          <div style={{display:'flex',gap:10,justifyContent:'flex-end',flexWrap:'wrap'}}>
            <Btn primary size="lg">Start Building Free</Btn>
            <Btn ghost size="lg">Launch App</Btn>
          </div>
        </div>
        <SurfaceSwitcher/>
      </div>
    </section>
  );
}

function V8ExecutionRow({ num, tag, tagColor, title, subhead, strip, mock, flip, badge }) {
  const [ref, seen] = useInView({threshold:0.2});
  return (
    <div ref={ref} style={{
      display:'grid',gridTemplateColumns:flip?'1fr 1.1fr':'1.1fr 1fr',gap:56,alignItems:'center',
      padding:'40px 0 48px',borderTop:num>1?'1px dashed rgba(145,158,171,.14)':'none',
      opacity: seen ? 1 : 0,
      transform: seen ? 'translateY(0)' : 'translateY(10px)',
      transition: `opacity .55s var(--ease-out-quint), transform .55s var(--ease-out-quint)`,
    }}>
      <div style={{order:flip?2:1,minWidth:0,textAlign:flip?'right':'left'}}>
        <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:14,flexWrap:'wrap',justifyContent:flip?'flex-end':'flex-start'}}>
          <span style={{fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'.14em',color: tagColor || 'var(--fg-secondary)',textTransform:'uppercase'}}>● {tag}</span>
          {badge}
        </div>
        <h3 style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:34,lineHeight:1.1,letterSpacing:'-.015em',margin:0}}>{title}</h3>
        <p style={{fontFamily:'var(--font-sans)',fontSize:15,color:'var(--fg-secondary)',lineHeight:1.6,margin:'14px 0 18px',maxWidth:420,marginLeft:flip?'auto':0}}>{subhead}</p>
        <DotStrip items={strip}/>
      </div>
      <div style={{order:flip?1:2,minWidth:0}}>{mock}</div>
    </div>
  );
}

function V8Markets() {
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{textAlign:'center',marginBottom:56}}>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:56,lineHeight:1.02,letterSpacing:'-.025em',margin:0}}>
            Spot. Perps. <span className="grad-accent">Prediction.</span>
          </h2>
        </div>
        <V8ExecutionRow num={1} tag="swap"    tagColor="#CAFD5C" title="Aggregated spot."         subhead="42 venues routed. Anti-MEV on by default." strip={['Jupiter','1inch','PancakeSwap','Jito','Flashbots']} badge={<RealTxnBadge/>} mock={<SwapMock/>}/>
        <V8ExecutionRow num={2} tag="perps"   tagColor="#00B8D9" title="Perps via Hyperliquid."   subhead="50× · hourly funding · on-chain. No gas wars." strip={['isolated','cross','TP/SL','24 markets','4 chains']} mock={<PerpsMock/>} flip/>
        <V8ExecutionRow num={3} tag="predict" tagColor="#B58BFF" title="Prediction, UMA-resolved."subhead="Binary or multi-outcome. Orderbook-style liquidity." strip={['Polymarket','Kalshi','propose your own']} mock={<PredictMock/>}/>
      </div>
    </section>
  );
}

function V8WhereWeWin() {
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{textAlign:'center',marginBottom:56}}>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:48,lineHeight:1.08,letterSpacing:'-.02em',margin:0}}>
            Three claims. <span className="grad-accent">No overlap.</span>
          </h2>
        </div>
        <div>
          <BrutalistPanel tone="lime"   num={1} claim="Agent-native from day one." accent="Agent-native" context="Your DEX installs as a Skill. Deploy and route — with the permission boundaries you set." delayMs={0}/>
          <BrutalistPanel tone="cyan"   num={2} claim="You own the brand. We run the infra." accent="brand" context="Custom subdomain. Audited contracts. 0.1% platform fee — nothing else." delayMs={150}/>
          <BrutalistPanel tone="violet" num={3} claim="Growth pays from trades, not grants." accent="trades" context="L1/L2/L3 referrals on every fill. No token emission. No airdrop lottery." delayMs={300}/>
        </div>
      </div>
    </section>
  );
}

function TrisurfaceCardV8({ tag, tagColor, title, desc, cta, cmd, hedge, copyable, href, icon }) {
  const ref = React.useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  const ctaCommon = {fontFamily:'var(--font-mono)',fontSize:12,color:'#CAFD5C',textDecoration:'none',display:'inline-flex',alignItems:'center',gap:6};
  return (
    <div ref={ref} onMouseMove={onMove} className="v8-tris-card" style={{
      padding:24,border:'1px solid rgba(145,158,171,.16)',borderRadius:16,
      background:'linear-gradient(180deg,#131411 0%,#0B0B0B 100%)',
      display:'flex',flexDirection:'column',gap:10,minHeight:220,
      position:'relative',overflow:'hidden',cursor:'default',
    }}>
      <div aria-hidden="true" className="v8-tris-glow" style={{
        position:'absolute',inset:0,pointerEvents:'none',opacity:0,
        background:'radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(202,253,92,.09), transparent 65%)',
        transition:'opacity .3s var(--ease-out)',
      }}/>
      <div style={{position:'relative',display:'flex',flexDirection:'column',gap:10,height:'100%'}}>
        <div style={{fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'.14em',color:tagColor || 'var(--fg-secondary)',textTransform:'uppercase',display:'flex',alignItems:'center',gap:6}}>
          <span>● {tag}</span>
          {icon && <span style={{display:'inline-flex',color:tagColor || 'inherit'}}>{icon}</span>}
        </div>
        <h3 style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:24,margin:0,letterSpacing:'-.01em'}}>{title}</h3>
        <p style={{fontFamily:'var(--font-sans)',fontSize:14,color:'var(--fg-secondary)',lineHeight:1.55,margin:0,flex:1}}>{desc}</p>
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" style={{padding:'10px 12px',background:'#000',border:'1px solid rgba(145,158,171,.12)',borderRadius:8,fontFamily:'var(--font-mono)',fontSize:11,color:'#fff',display:'flex',alignItems:'center',justifyContent:'space-between',gap:8,textDecoration:'none',transition:'border-color .16s var(--ease-out-quint)'}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(202,253,92,.5)';}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(145,158,171,.12)';}}
          >
            <span style={{display:'inline-flex',alignItems:'center',gap:8,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',flex:1}}>
              {icon && <span style={{color:tagColor || '#CAFD5C',flexShrink:0}}>{icon}</span>}
              <span className="tabular" style={{overflow:'hidden',textOverflow:'ellipsis'}}>{cmd}</span>
            </span>
            <span style={{color:'var(--fg-secondary)',display:'inline-flex'}}><ExternalLinkIcon/></span>
          </a>
        ) : (
          <div style={{padding:'10px 12px',background:'#000',border:'1px solid rgba(145,158,171,.12)',borderRadius:8,fontFamily:'var(--font-mono)',fontSize:11,color:'#fff',display:'flex',alignItems:'center',justifyContent:'space-between',gap:8}}>
            <span className="tabular" style={{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',flex:1}}>
              {copyable && <span style={{color:'#CAFD5C',marginRight:4}}>$</span>}{cmd}
            </span>
            {hedge && <span style={{fontSize:9,color:'#FFAB00',padding:'1px 6px',borderRadius:9999,border:'1px solid rgba(255,171,0,.4)',letterSpacing:'.12em',textTransform:'uppercase',whiteSpace:'nowrap'}}>beta</span>}
            {copyable && <CopyButton text={cmd} title={`copy: ${cmd}`}/>}
          </div>
        )}
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" style={ctaCommon}>{cta} →</a>
        ) : (
          <div style={ctaCommon}>{cta} →</div>
        )}
      </div>
    </div>
  );
}

function V8ThreeSurfaces() {
  const cards = [
    { tag:'Storybook',     tagColor:'#CAFD5C', title:'No-code, browser-first.',      desc:'Pick a template. Set fees. Deploy to a subdomain.',                  cta:'Open Storybook',      cmd:'storybook.liberfi.io',           hedge:null,                copyable:false, href:'https://storybook.liberfi.io', icon:<StorybookIcon/> },
    { tag:'SDK · npm',     tagColor:'#00B8D9', title:'Type-safe. Bring your own hosting.', desc:'Install @liberfi/sdk. Same contracts, your codebase.',            cta:'Read the SDK docs',   cmd:'npm i @liberfi/sdk',             hedge:'shipping Q2 · beta',copyable:true },
    { tag:'Skill · agent', tagColor:'#B58BFF', title:'Prompt-first, agent-native.',  desc:'liberfi-skill install dex. Your agent deploys and operates.',        cta:'Install the skill',   cmd:'liberfi-skill install dex',      hedge:'shipping Q2 · beta',copyable:true },
  ];
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{textAlign:'center',marginBottom:56}}>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:48,lineHeight:1.08,letterSpacing:'-.02em',margin:0}}>
            One DEX. <span className="grad-accent">Three surfaces.</span>
          </h2>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:24}}>
          {cards.map(c=><TrisurfaceCardV8 key={c.tag} {...c}/>)}
        </div>
      </div>
      <style>{`
        .v8-tris-card:hover .v8-tris-glow { opacity: 1; }
        @media (prefers-reduced-motion: reduce) {
          .v8-tris-glow { display: none; }
        }
      `}</style>
    </section>
  );
}

function V8Agent() {
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{textAlign:'center',marginBottom:56}}>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:56,lineHeight:1.02,letterSpacing:'-.025em',margin:0}}>
            Built for <span className="grad-accent" style={{fontStyle:'italic'}}>agents.</span>
          </h2>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1.2fr',gap:64,alignItems:'start'}}>
          <div>
            <p style={{fontFamily:'var(--font-sans)',fontSize:16,color:'var(--fg-secondary)',lineHeight:1.65,margin:0,maxWidth:460}}>
              Your DEX as a skill — not an afterthought. Npm-published, MCP-native, agent-readable. From day one.
            </p>
            <div style={{marginTop:28}}>
              <div style={{fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'.14em',color:'var(--fg-secondary)',textTransform:'uppercase',marginBottom:10}}>Commands</div>
              {[
                { cmd:'$ npm i @liberfi/sdk',        hedge:'shipping Q2 · beta' },
                { cmd:'$ liberfi-skill install dex', hedge:'shipping Q2 · beta' },
              ].map((it,i)=>(
                <div key={i} style={{padding:'10px 14px',background:'#050505',border:'1px solid rgba(145,158,171,.12)',borderRadius:8,fontFamily:'var(--font-mono)',fontSize:12.5,color:'#fff',display:'flex',alignItems:'center',justifyContent:'space-between',gap:10,marginBottom:8}}>
                  <span className="tabular">{it.cmd}</span>
                  <span style={{fontSize:9,color:'#FFAB00',padding:'1px 6px',borderRadius:9999,border:'1px solid rgba(255,171,0,.4)',letterSpacing:'.12em',textTransform:'uppercase',whiteSpace:'nowrap'}}>{it.hedge}</span>
                </div>
              ))}
            </div>
            <div style={{marginTop:22}}>
              <div style={{fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'.14em',color:'var(--fg-secondary)',textTransform:'uppercase',marginBottom:10}}>Attributes</div>
              <div style={{display:'flex',flexDirection:'column',gap:6}}>
                <DotStrip items={['type-safe','tree-shakable','< 50KB gzipped']}/>
                <DotStrip items={['MCP-compatible','JSON contract','no wrapper code']}/>
                <DotStrip items={['deterministic JSON','no wrapper code']}/>
              </div>
            </div>
            <div style={{marginTop:28}}>
              <Btn size="md">Join the agent-native beta →</Btn>
            </div>
          </div>
          <AgentSessionLog/>
        </div>
      </div>
    </section>
  );
}

function V8TaskEngine() {
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{textAlign:'center',marginBottom:56}}>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:48,lineHeight:1.08,letterSpacing:'-.02em',margin:0}}>
            Growth that <span className="grad-accent">executes.</span>
          </h2>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1.1fr',gap:72,alignItems:'center'}}>
          <div>
            <p style={{fontFamily:'var(--font-sans)',fontSize:16,color:'var(--fg-secondary)',lineHeight:1.6,margin:'0 0 18px',maxWidth:440}}>
              Tasks resolve an on-chain condition — a swap, a deposit, a hold. Not a "follow on Twitter" quest. Referrals pay out per trade, on-chain, instant.
            </p>
            <TaskPipelineViz/>
            <div style={{marginTop:18}}>
              <DotStrip items={['on-chain conditions','per-task atom','no quest checkbox']}/>
            </div>
          </div>
          <GrowCascadeViz/>
        </div>
      </div>
    </section>
  );
}

function V8DeployStep({ idx, title, desc, cliPrompt, cliBody, seen }) {
  const delay = idx * 140;
  return (
    <div style={{
      display:'grid',gridTemplateColumns:'64px 1fr 1.3fr',gap:24,alignItems:'flex-start',
      padding:'28px 0',position:'relative',
      opacity: seen ? 1 : 0,
      transform: seen ? 'translateY(0)' : 'translateY(10px)',
      transition: `opacity .5s var(--ease-out-quint) ${delay}ms, transform .5s var(--ease-out-quint) ${delay}ms`,
    }}>
      {/* Step number — sits on the continuous backbone line via bg */}
      <div style={{position:'relative',zIndex:1,display:'flex',alignItems:'center',justifyContent:'center',height:48}}>
        <div className="tabular" style={{
          width:48,height:48,borderRadius:9999,
          border: seen ? '1px solid rgba(202,253,92,.5)' : '1px solid rgba(145,158,171,.24)',
          background:'#000',
          color: seen ? '#CAFD5C' : 'var(--fg-secondary)',
          fontFamily:'var(--font-mono)',fontSize:12,fontWeight:700,letterSpacing:'.1em',
          display:'flex',alignItems:'center',justifyContent:'center',
          boxShadow: seen ? '0 0 18px rgba(202,253,92,.18)' : 'none',
          transition:`border-color .35s var(--ease-out-quint) ${delay+200}ms, color .35s var(--ease-out-quint) ${delay+200}ms, box-shadow .35s var(--ease-out-quint) ${delay+200}ms`,
        }}>
          0{idx+1}
        </div>
      </div>
      {/* Title + desc */}
      <div style={{paddingTop:8}}>
        <div style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:22,letterSpacing:'-.01em'}}>{title}</div>
        <div style={{fontFamily:'var(--font-sans)',fontSize:14,color:'var(--fg-secondary)',marginTop:8,lineHeight:1.55}}>{desc}</div>
      </div>
      {/* Per-step CLI */}
      <div style={{
        padding:'12px 16px',background:'#050505',border:'1px solid rgba(145,158,171,.12)',borderRadius:10,
        fontFamily:'var(--font-mono)',fontSize:12,color:'var(--fg-secondary)',
        overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',
      }}>
        <span style={{color: cliPrompt === '✓' ? '#22C55E' : '#CAFD5C',marginRight:6}}>{cliPrompt}</span>
        <span className="tabular">{cliBody}</span>
      </div>
    </div>
  );
}

function V8Deploy() {
  const [ref, seen] = useInView({threshold:0.15});
  const [statsRef, statsSeen] = useInView({threshold:0.3});
  const steps = [
    { title:'Pick a template', desc:'Spot · perps-terminal · prediction-market · 5 more',           cliPrompt:'$', cliBody:'liberfi init --template perps-terminal' },
    { title:'Configure',       desc:'Symbol, supply, fee split — four fields, no code',             cliPrompt:'$', cliBody:'set --symbol LBFI --fee 0.1 --supply 1e9' },
    { title:'Audit preview',   desc:'See your exact contracts. Hashes match the registry.',         cliPrompt:'✓', cliBody:'0x7fa5…c1e2 matches registry · Trail of Bits · Q4 25' },
    { title:'Signed deploy',   desc:'One transaction. Solana mainnet. Irreversible, reproducible.', cliPrompt:'✓', cliBody:'5bxK… · block 42 · 2.3s · live at lbfi.solana.liberfi.app' },
  ];
  const stats = [
    { label:'Deploy time',  val:10,   suffix:'min',  note:'mean · p99 12m' },
    { label:'Upfront cost', val:0,    prefix:'$',    note:'no credit card' },
    { label:'Ownership',    val:100,  suffix:'%',    note:'brand · contracts · fees' },
    { label:'Platform fee', val:0.1,  suffix:'%',    note:'per trade' },
  ];
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{textAlign:'center',marginBottom:56}}>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:48,lineHeight:1.08,letterSpacing:'-.02em',margin:0}}>
            Idea to live in <span className="grad-accent">ten minutes.</span>
          </h2>
        </div>
        {/* Vertical timeline */}
        <div ref={ref} style={{maxWidth:960,margin:'0 auto 72px',position:'relative'}}>
          {/* Backbone line */}
          <div style={{position:'absolute',left:32,top:52,bottom:52,width:1,background:'rgba(145,158,171,.16)'}}/>
          {steps.map((s,i)=>(
            <V8DeployStep key={i} idx={i} seen={seen} {...s}/>
          ))}
        </div>
        {/* 4 big stats — proof row (absorbs copy deck §07 Why Liberfi) */}
        <div ref={statsRef} style={{marginTop:40,display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:0,border:'1px solid rgba(145,158,171,.12)',borderRadius:16,overflow:'hidden'}}>
          {stats.map((s,i)=>(
            <div key={i} style={{padding:28,borderRight:i<3?'1px solid rgba(145,158,171,.08)':'none'}}>
              <div style={{fontFamily:'var(--font-mono)',fontSize:10,letterSpacing:'.14em',color:'var(--fg-secondary)',textTransform:'uppercase'}}>{s.label}</div>
              <div className="tabular" style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:40,marginTop:8,letterSpacing:'-.02em',color:'#CAFD5C',lineHeight:1}}>
                {s.prefix}<CountUp run={statsSeen} to={s.val} duration={700} delay={i*90}/>{s.suffix && <span style={{fontSize:22,marginLeft:2}}>{s.suffix}</span>}
              </div>
              <div style={{fontFamily:'var(--font-mono)',fontSize:11,color:'var(--fg-secondary)',marginTop:6}}>{s.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function V8Integrations() {
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{textAlign:'center',marginBottom:48}}>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:48,lineHeight:1.08,letterSpacing:'-.02em',margin:'0 auto',maxWidth:800}}>
            Every chain. <span className="grad-accent">One SDK.</span>
          </h2>
          <p style={{fontFamily:'var(--font-sans)',fontSize:15,color:'var(--fg-secondary)',margin:'16px auto 0',maxWidth:560,lineHeight:1.6}}>
            Liberfi routes spot through aggregators, perps through Hyperliquid, and prediction markets through UMA oracles. Same skill, same SDK, every market.
          </p>
        </div>
        <IntegrationStrip/>
      </div>
    </section>
  );
}

function V8Templates() {
  const templates = [
    { name:'spot-dex',         tag:'template',       note:'AMM · aggregated routing · anti-MEV',  accent:'#CAFD5C' },
    { name:'perps-terminal',   tag:'template',       note:'Hyperliquid-backed · 50× leverage',    accent:'#00B8D9' },
    { name:'prediction-room',  tag:'template',       note:'UMA-resolved · binary + multi',        accent:'#B58BFF' },
    { name:'launchpad',        tag:'template',       note:'token mint · vesting · referrals',     accent:'#FFAB00' },
    { name:'meme-factory',     tag:'template',       note:'zero-setup pools · bonding curve',     accent:'#22C55E' },
    { name:'dao-treasury',     tag:'template',       note:'multisig · on-chain payroll',          accent:'#00B8D9' },
  ];
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{textAlign:'center',marginBottom:48}}>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:48,lineHeight:1.08,letterSpacing:'-.02em',margin:'0 auto'}}>
            Ship by <span className="grad-accent">lunch.</span>
          </h2>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16}}>
          {templates.map(t=>(
            <TemplateCard key={t.name} name={t.name} note={t.note} tag={t.tag} accent={t.accent}/>
          ))}
        </div>
        <div style={{marginTop:32,textAlign:'center',fontFamily:'var(--font-mono)',fontSize:12,color:'#CAFD5C'}}>
          Browse all templates →
        </div>
      </div>
    </section>
  );
}

function V8FAQs() {
  const faqs = [
    { q:'What is Liberfi?',
      a:'Liberfi is a no-code defi site builder — the web3 landing page builder that ships a full trading stack (spot, perps, prediction) in ten minutes. It is a defi site builder for teams who would rather operate a market than build the plumbing.' },
    { q:'Do I need smart-contract experience?',
      a:'No. The core contracts are audited and pre-deployed. You configure parameters and sign once. No solidity, no rust.' },
    { q:'What does "agent-native" mean in practice?',
      a:'With the Skill installed, an agent can fork a template, configure fees and tokens, and deploy — end to end — given the right permissions. No wrapper code, deterministic JSON output.' },
    { q:'Who owns the contracts, the brand, the users?',
      a:'You do. Liberfi is the deploy layer and the upgrade path. Your subdomain, your contracts, your fees. 0.1% platform fee per trade is the only charge.' },
    { q:'What chains are supported?',
      a:'Solana mainnet today. Ethereum and BSC shipping Q2 · beta. Perps route through Hyperliquid from day one.' },
    { q:'How do I get growth without an airdrop?',
      a:'Trades pay. L1/L2/L3 referrals (30 / 10 / 5%) on every fill, on-chain, instant. Plus red-packet campaigns and mirror-trade signals.' },
  ];
  return (
    <section style={{padding:'112px 32px',borderTop:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{textAlign:'center',marginBottom:48}}>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:48,lineHeight:1.08,letterSpacing:'-.02em',margin:0}}>
            <span className="grad-accent">Questions.</span>
          </h2>
        </div>
        <div style={{maxWidth:860,margin:'0 auto'}}>
          {faqs.map((f,i)=><FAQItem key={i} q={f.q} a={f.a}/>)}
        </div>
      </div>
    </section>
  );
}

function V8Close() {
  return (
    <section style={{padding:'160px 32px 120px',borderTop:'1px solid rgba(145,158,171,.12)',position:'relative',overflow:'hidden'}}>
      <V8CloseBackground/>
      <div style={{maxWidth:900,margin:'0 auto',position:'relative',zIndex:1,textAlign:'center'}}>
        <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:72,lineHeight:1.02,letterSpacing:'-.03em',margin:0}}>
          Start Building.<br/><span className="grad-accent" style={{fontStyle:'italic'}}>Any surface.</span>
        </h2>
        <p style={{fontFamily:'var(--font-sans)',fontSize:18,color:'#fff',lineHeight:1.55,margin:'36px auto 0',maxWidth:560,fontWeight:600}}>
          Free tier. No credit card. Live in 10 minutes.
        </p>
        <p style={{fontFamily:'var(--font-sans)',fontSize:14,color:'var(--fg-secondary)',lineHeight:1.65,margin:'12px auto 0',maxWidth:520}}>
          Dry deploy on devnet first, verify hashes, then pick a surface and ship.
        </p>
        <div style={{marginTop:36,display:'flex',gap:10,flexWrap:'wrap',justifyContent:'center'}}>
          <Btn primary size="lg">Start Building Free</Btn>
          <Btn ghost size="lg">Launch App</Btn>
        </div>
        <div style={{marginTop:96,fontFamily:'var(--font-mono)',fontSize:11,color:'var(--fg-secondary)',letterSpacing:'.08em'}}>
          · Powered by Liberfi ·
        </div>
      </div>
    </section>
  );
}

function V8() {
  return <>
    <V8Hero/>
    <V8ThreeSurfaces/>
    <V8Markets/>
    <V8WhereWeWin/>
    <V8Agent/>
    <V8TaskEngine/>
    <V8Deploy/>
    <V8Integrations/>
    <V8Templates/>
    <V8FAQs/>
    <V8Close/>
  </>;
}

Object.assign(window, { V8 });
