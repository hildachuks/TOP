'use client';
import { useEffect, useState } from 'react';

export default function AnalyticsTab({ funnelId }) {
  const [a, setA] = useState(null);
  useEffect(() => {
    fetch(`/api/funnels/${funnelId}/analytics`).then((r) => r.json()).then(setA);
  }, [funnelId]);

  if (!a) return <div className="empty">Loading analytics…</div>;

  return (
    <div className="container" style={{ padding: '28px 24px 60px' }}>
      <div className="grid grid-4 mb">
        <Stat n={a.views} l="Visitors" />
        <Stat n={a.completes} l="Conversions" />
        <Stat n={`${a.conversionRate}%`} l="Conversion rate" />
        <Stat n={a.steps.length} l="Steps" />
      </div>

      <div className="card">
        <h3 style={{ fontSize: 18 }}>Step-by-step funnel</h3>
        <p className="muted" style={{ fontSize: 13, marginTop: -4 }}>Where visitors reach and where they drop off.</p>
        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {a.steps.map((s, i) => (
            <div key={s.id}>
              <div className="row between" style={{ fontSize: 13, marginBottom: 5 }}>
                <span><strong>{i + 1}. {s.name}</strong> <span className="muted">· {s.reached} reached</span></span>
                <span className={s.dropoff > 40 ? 'no' : 'muted'} style={{ fontSize: 12 }}>{s.dropoff > 0 ? `−${s.dropoff}% drop` : ''}</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${Math.max(3, s.pctOfStart)}%` }}>{s.pctOfStart}%</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {a.views === 0 && <p className="muted center mt2">No traffic yet. Publish your funnel and share the link to start collecting data.</p>}
    </div>
  );
}

function Stat({ n, l }) {
  return <div className="card stat"><div className="n">{n}</div><div className="l">{l}</div></div>;
}
