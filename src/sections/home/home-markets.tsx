'use client';

import Stack from '@mui/material/Stack';

import { monoFont, secondaryFont, primaryFont } from 'src/theme/core/typography';

import { V8, DotStrip, RealTxnBadge, useInView } from './_v8/primitives';
import { SwapMock, PerpsMock, PredictMock } from './_v8/mocks';

// ----------------------------------------------------------------------
// V8 Markets — Spot. Perps. Prediction. with 3 mocks
// ----------------------------------------------------------------------

export function HomeMarkets() {
  return (
    <Stack component="section" sx={{ py: 14, borderTop: `1px solid ${V8.dividerSoft}`, bgcolor: 'background.default' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', width: '100%', boxSizing: 'border-box' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <h2 style={{ fontFamily: secondaryFont, fontWeight: 800, fontSize: 'clamp(36px, 5vw, 56px)', lineHeight: 1.02, letterSpacing: '-.025em', margin: 0, color: '#fff' }}>
            Spot. Perps. <span className="grad-accent">Prediction.</span>
          </h2>
        </div>
        <ExecutionRow num={1} tag="swap" tagColor={V8.lime} title="Aggregated spot." subhead="42 venues routed. Anti-MEV on by default." strip={['Jupiter', '1inch', 'PancakeSwap', 'Jito', 'Flashbots']} badge={<RealTxnBadge />} mock={<SwapMock />} />
        <ExecutionRow num={2} tag="perps" tagColor={V8.cyan} flip title="Perps via Hyperliquid." subhead="50× · hourly funding · on-chain. No gas wars." strip={['isolated', 'cross', 'TP/SL', '24 markets', '4 chains']} mock={<PerpsMock />} />
        <ExecutionRow num={3} tag="predict" tagColor="#B58BFF" title="Prediction, UMA-resolved." subhead="Binary or multi-outcome. Orderbook-style liquidity." strip={['Polymarket', 'Kalshi', 'propose your own']} mock={<PredictMock />} />
      </div>
    </Stack>
  );
}

type ExecutionRowProps = {
  num: number;
  tag: string;
  tagColor?: string;
  title: string;
  subhead: string;
  strip: string[];
  mock: React.ReactNode;
  flip?: boolean;
  badge?: React.ReactNode;
};

function ExecutionRow({ num, tag, tagColor, title, subhead, strip, mock, flip, badge }: ExecutionRowProps) {
  const [ref, seen] = useInView<HTMLDivElement>(0.2);
  return (
    <div
      ref={ref}
      style={{
        display: 'grid',
        gridTemplateColumns: flip ? '1fr 1.1fr' : '1.1fr 1fr',
        gap: 56,
        alignItems: 'center',
        padding: '40px 0 48px',
        borderTop: num > 1 ? `1px dashed rgba(145,158,171,.14)` : 'none',
        opacity: seen ? 1 : 0,
        transform: seen ? 'translateY(0)' : 'translateY(10px)',
        transition: `opacity .55s ${V8.easeOutQuint}, transform .55s ${V8.easeOutQuint}`,
      }}
    >
      <div style={{ order: flip ? 2 : 1, minWidth: 0, textAlign: flip ? 'right' : 'left' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, flexWrap: 'wrap', justifyContent: flip ? 'flex-end' : 'flex-start' }}>
          <span style={{ fontFamily: monoFont, fontSize: 10, letterSpacing: '.14em', color: tagColor || V8.fgSecondary, textTransform: 'uppercase' }}>● {tag}</span>
          {badge}
        </div>
        <h3 style={{ fontFamily: secondaryFont, fontWeight: 700, fontSize: 34, lineHeight: 1.1, letterSpacing: '-.015em', margin: 0, color: '#fff' }}>{title}</h3>
        <p style={{ fontFamily: primaryFont, fontSize: 15, color: V8.fgSecondary, lineHeight: 1.6, margin: '14px 0 18px', maxWidth: 420, marginLeft: flip ? 'auto' : 0 }}>{subhead}</p>
        <DotStrip items={strip} />
      </div>
      <div style={{ order: flip ? 1 : 2, minWidth: 0 }}>{mock}</div>
    </div>
  );
}
