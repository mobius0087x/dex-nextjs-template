'use client';

import { monoFont, secondaryFont, primaryFont } from 'src/theme/core/typography';

import { V8 } from './primitives';

// ----------------------------------------------------------------------
// SwapMock — SWAP/LIMIT/PERPS tabs + 2 token fields + swap CTA
// ----------------------------------------------------------------------

export function SwapMock() {
  return (
    <div style={{background:'linear-gradient(180deg,#131411,#0B0B0B)',border:'1px solid rgba(145,158,171,.16)',borderRadius:14,padding:20}}>
      <div style={{display:'flex',gap:4,padding:3,background:'#000',borderRadius:9999,border:'1px solid rgba(145,158,171,.12)',marginBottom:14}}>
        {['SWAP','LIMIT','PERPS'].map((m,i)=>(
          <span key={m} style={{flex:1,textAlign:'center',padding:'6px 0',borderRadius:9999,background:i===0?V8.lime:'transparent',color:i===0?'#000':V8.fgSecondary,fontFamily:primaryFont,fontSize:11,fontWeight:700,letterSpacing:'.06em'}}>{m}</span>
        ))}
      </div>
      {[
        { label:'You pay', amount:'1250',  token:'USDC', bg:'#2775CA', glyph:'$' },
        { label:'You get', amount:'42.81', token:'SOL',  bg:'linear-gradient(135deg,#9945FF,#14F195)', glyph:'S' },
      ].map((r,i)=>(
        <div key={r.label} style={{padding:14,background:'#000',borderRadius:10,border:i===1?`1px solid rgba(202,253,92,.24)`:'1px solid rgba(145,158,171,.1)',marginBottom:i===0?-8:0}}>
          <div style={{fontFamily:monoFont,fontSize:9,color:V8.fgSecondary,letterSpacing:'.1em',marginBottom:6}}>{r.label.toUpperCase()}</div>
          <div style={{display:'flex',alignItems:'center',gap:8}}>
            <span style={{flex:1,fontFamily:secondaryFont,fontWeight:700,fontSize:24,color:i===1?V8.lime:'#fff',fontVariantNumeric:'tabular-nums'}}>{r.amount}</span>
            <div style={{display:'flex',alignItems:'center',gap:6,padding:'4px 8px',background:'rgba(145,158,171,.08)',borderRadius:9999}}>
              <div style={{width:18,height:18,borderRadius:9999,background:r.bg,color:'#000',fontFamily:monoFont,fontSize:9,fontWeight:700,display:'flex',alignItems:'center',justifyContent:'center'}}>{r.glyph}</div>
              <span style={{fontFamily:primaryFont,fontWeight:600,fontSize:12}}>{r.token}</span>
            </div>
          </div>
        </div>
      ))}
      <div style={{height:36,marginTop:14,borderRadius:9999,background:V8.lime,color:'#000',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:primaryFont,fontSize:12,fontWeight:700}}>Swap USDC → SOL</div>
    </div>
  );
}

// ----------------------------------------------------------------------
// PerpsMock — SOL-USD PERP price + lime gradient chart + LONG/SHORT + stats
// ----------------------------------------------------------------------

export function PerpsMock() {
  const pts = Array.from({ length: 48 }, (_, i) => 50 + Math.sin(i * 0.4) * 15 + (i / 48) * 20);
  const mn = Math.min(...pts);
  const mx = Math.max(...pts);
  const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${(i / 47) * 100} ${100 - ((p - mn) / (mx - mn)) * 100}`).join(' ');
  return (
    <div style={{background:'#0B0B0B',border:'1px solid rgba(145,158,171,.16)',borderRadius:14,padding:16}}>
      <div style={{display:'flex',alignItems:'baseline',justifyContent:'space-between',marginBottom:8}}>
        <div>
          <div style={{fontFamily:secondaryFont,fontWeight:800,fontSize:26,fontVariantNumeric:'tabular-nums'}}>$192.08</div>
          <div style={{fontFamily:monoFont,fontSize:10,color:V8.fgSecondary,letterSpacing:'.08em'}}>SOL-USD · PERP · 10×</div>
        </div>
        <div style={{fontFamily:monoFont,fontSize:11,color:V8.success,fontVariantNumeric:'tabular-nums'}}>+4.68% · 24h</div>
      </div>
      <div style={{position:'relative',height:120,background:'#000',border:'1px solid rgba(145,158,171,.08)',borderRadius:8,overflow:'hidden'}}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
          <defs>
            <linearGradient id="v8-perps-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={V8.lime} stopOpacity=".35"/>
              <stop offset="1" stopColor={V8.lime} stopOpacity="0"/>
            </linearGradient>
          </defs>
          <path d={`${path} L 100 100 L 0 100 Z`} fill="url(#v8-perps-grad)"/>
          <path d={path} fill="none" stroke={V8.lime} strokeWidth=".8" vectorEffect="non-scaling-stroke"/>
        </svg>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:6,marginTop:10}}>
        {[['LONG', V8.success], ['SHORT', '#FF8163']].map(([label, color], i) => (
          <div key={label} style={{padding:'8px 0',borderRadius:6,background:i===0?color:'rgba(145,158,171,.08)',color:i===0?'#000':V8.fgSecondary,fontFamily:monoFont,fontSize:11,fontWeight:700,letterSpacing:'.08em',textAlign:'center'}}>{label}</div>
        ))}
      </div>
      <div style={{display:'flex',justifyContent:'space-between',marginTop:10,fontFamily:monoFont,fontSize:10,color:V8.fgSecondary}}>
        <span>Funding · <span style={{color:V8.success}}>+0.0084%</span></span>
        <span>OI · <span style={{color:'#fff'}}>$812M</span></span>
        <span>Liq · <span style={{color:'#FF8163'}}>$176.20</span></span>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// PredictMock — YES/NO binary market with UMA oracle label
// ----------------------------------------------------------------------

export function PredictMock() {
  return (
    <div style={{background:'#0B0B0B',border:'1px solid rgba(145,158,171,.16)',borderRadius:14,padding:18}}>
      <div style={{fontFamily:monoFont,fontSize:10,letterSpacing:'.12em',color:V8.fgSecondary,marginBottom:8}}>POLITICS · UMA ORACLE</div>
      <div style={{fontFamily:secondaryFont,fontWeight:700,fontSize:18,lineHeight:1.3,marginBottom:16,maxWidth:360}}>Will the Fed cut rates by 50bps at the June ’26 meeting?</div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,marginBottom:14}}>
        <div style={{padding:'12px 14px',borderRadius:8,border:`1px solid rgba(34,197,94,.4)`,background:'rgba(34,197,94,.1)',display:'flex',justifyContent:'space-between',alignItems:'baseline'}}>
          <span style={{fontFamily:monoFont,fontSize:10,color:V8.success,letterSpacing:'.1em'}}>YES</span>
          <span style={{fontFamily:secondaryFont,fontWeight:800,fontSize:22,color:V8.success,fontVariantNumeric:'tabular-nums'}}>62¢</span>
        </div>
        <div style={{padding:'12px 14px',borderRadius:8,border:'1px solid rgba(255,86,48,.25)',display:'flex',justifyContent:'space-between',alignItems:'baseline'}}>
          <span style={{fontFamily:monoFont,fontSize:10,color:'#FF8163',letterSpacing:'.1em'}}>NO</span>
          <span style={{fontFamily:secondaryFont,fontWeight:800,fontSize:22,color:'#FF8163',fontVariantNumeric:'tabular-nums'}}>38¢</span>
        </div>
      </div>
      <div style={{height:6,borderRadius:3,background:`linear-gradient(to right, ${V8.success} 0%, ${V8.success} 62%, rgba(255,86,48,.4) 62%, rgba(255,86,48,.4) 100%)`,marginBottom:10}}/>
      <div style={{display:'flex',justifyContent:'space-between',fontFamily:monoFont,fontSize:10,color:V8.fgSecondary}}>
        <span>VOL · <span style={{color:'#fff'}}>$4.2M</span></span>
        <span>LIQ · <span style={{color:'#fff'}}>$892K</span></span>
        <span>ENDS · <span style={{color:'#fff'}}>Jun 18</span></span>
      </div>
    </div>
  );
}
