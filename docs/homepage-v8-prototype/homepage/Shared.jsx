// Shared primitives for homepage variants

const { useState, useEffect, useRef } = React;

function useInView(opts = {}) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current || seen) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: opts.threshold || 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [seen]);
  return [ref, seen];
}

function Reveal({ children, delay = 0, y = 16 }) {
  const [ref, seen] = useInView();
  return (
    <div ref={ref} style={{
      opacity: seen ? 1 : 0,
      transform: seen ? 'translateY(0)' : `translateY(${y}px)`,
      transition: `opacity .7s var(--ease-out-quint) ${delay}ms, transform .7s var(--ease-out-quint) ${delay}ms`,
    }}>{children}</div>
  );
}

function Chip({ children, icon = '✦' }) {
  return <span className="chip-lime" style={{gap:6}}>{icon && <span style={{color:'#CAFD5C'}}>{icon}</span>}{children}</span>;
}

function Eyebrow({ children }) {
  return <div style={{fontFamily:'var(--font-mono)',fontSize:11,textTransform:'uppercase',letterSpacing:'.14em',color:'var(--fg-secondary)'}}>{children}</div>;
}

function Btn({ children, primary, ghost, size='md', href='#', onClick, icon }) {
  const h = size==='lg'?52:size==='sm'?36:44;
  const base = { height: h, padding: `0 ${size==='lg'?32:24}px`, borderRadius: 9999, fontFamily:'var(--font-sans)', fontWeight:700, fontSize: size==='lg'?15:14, cursor:'pointer', border:0, display:'inline-flex', alignItems:'center', gap:8, whiteSpace:'nowrap' };
  const style = primary
    ? { ...base, background:'#CAFD5C', color:'#000', boxShadow:'0 0 32px rgba(202,253,92,.22)' }
    : ghost
    ? { ...base, background:'transparent', color:'#fff', border:'1px solid rgba(145,158,171,.28)' }
    : { ...base, background:'transparent', color:'#CAFD5C', border:'1px solid #CAFD5C' };
  return <button style={style} onClick={onClick}>{children}{icon}</button>;
}

function HeaderBar({ variant, onVariant, variants }) {
  return (
    <header style={{position:'sticky',top:0,zIndex:50,background:'rgba(0,0,0,.75)',backdropFilter:'blur(12px)',borderBottom:'1px solid rgba(145,158,171,.12)'}}>
      <div style={{maxWidth:1280,margin:'0 auto',padding:'16px 32px',display:'flex',alignItems:'center',gap:24}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <div style={{width:28,height:28,background:'#CAFD5C',borderRadius:6,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'var(--font-display)',fontWeight:800,color:'#000'}}>L</div>
          <div style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:18,letterSpacing:'-.01em'}}>liberfi</div>
        </div>
        <nav style={{display:'flex',gap:24,marginLeft:40,fontFamily:'var(--font-sans)',fontSize:14,color:'var(--fg-secondary)'}}>
          <a style={{color:'inherit',textDecoration:'none'}}>Platform</a>
          <a style={{color:'inherit',textDecoration:'none'}}>Features</a>
          <a style={{color:'inherit',textDecoration:'none'}}>Pricing</a>
          <a style={{color:'inherit',textDecoration:'none'}}>Docs</a>
        </nav>
        <div style={{marginLeft:'auto',display:'flex',gap:8,alignItems:'center'}}>
          {variants && (
            <div style={{display:'flex',gap:2,padding:3,background:'#0B0B0B',border:'1px solid rgba(145,158,171,.16)',borderRadius:9999}}>
              {variants.map(v=> (
                <button key={v.id} onClick={()=>onVariant(v.id)} style={{border:0,background:variant===v.id?'#CAFD5C':'transparent',color:variant===v.id?'#000':'var(--fg-secondary)',fontFamily:'var(--font-mono)',fontSize:11,letterSpacing:'.08em',padding:'6px 12px',borderRadius:9999,cursor:'pointer',fontWeight:600,textTransform:'uppercase',whiteSpace:'nowrap'}}>{v.id} · {v.label}</button>
              ))}
            </div>
          )}
          <button style={{background:'#CAFD5C',color:'#000',border:0,fontFamily:'var(--font-sans)',fontWeight:700,fontSize:13,padding:'0 16px',height:36,borderRadius:9999,cursor:'pointer'}}>Start Free →</button>
        </div>
      </div>
    </header>
  );
}

function FooterBar() {
  return (
    <footer style={{padding:'48px 32px 32px',borderTop:'1px solid rgba(145,158,171,.12)',marginTop:80}}>
      <div style={{maxWidth:1280,margin:'0 auto',display:'flex',justifyContent:'space-between',alignItems:'center',gap:32,flexWrap:'wrap',fontFamily:'var(--font-mono)',fontSize:12,color:'var(--fg-secondary)',letterSpacing:'.04em'}}>
        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          <div style={{width:24,height:24,background:'#CAFD5C',borderRadius:5,display:'flex',alignItems:'center',justifyContent:'center',color:'#000',fontFamily:'var(--font-display)',fontWeight:800,fontSize:14}}>L</div>
          <span>liberfi © 2026 · built on solana</span>
        </div>
        <div>· docs · discord · github · twitter ·</div>
      </div>
    </footer>
  );
}

// Tenant names used across variants — fictional, sensible-sounding crypto projects
const TENANTS = [
  { name:'Moonshot', symbol:'MSHT', tvl:'$2.41M', vol:'$1.08M', days:42 },
  { name:'Parallax',  symbol:'PLXR', tvl:'$1.82M', vol:'$612K',  days:28 },
  { name:'Protocol-9', symbol:'PR9',  tvl:'$964K',  vol:'$418K',  days:14 },
  { name:'Nebula',   symbol:'NBLA', tvl:'$721K',  vol:'$289K',  days:19 },
  { name:'Kelpie',   symbol:'KLPI', tvl:'$532K',  vol:'$178K',  days:8 },
  { name:'Zeroday',  symbol:'ZRD',  tvl:'$412K',  vol:'$124K',  days:5 },
];

Object.assign(window, { useInView, Reveal, Chip, Eyebrow, Btn, HeaderBar, FooterBar, TENANTS });
