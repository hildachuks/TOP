'use client';
import { useEffect, useState } from 'react';

export default function LeadsTab({ funnelId }) {
  const [leads, setLeads] = useState(null);
  useEffect(() => {
    fetch(`/api/funnels/${funnelId}/leads`).then((r) => r.json()).then(setLeads);
  }, [funnelId]);

  if (!leads) return <div className="empty">Loading leads…</div>;

  // Collect the union of data keys (excluding internal _answers) for columns.
  const keys = Array.from(new Set(leads.flatMap((l) => Object.keys(l.data || {}).filter((k) => !k.startsWith('_'))))).slice(0, 5);

  function exportCsv() {
    const cols = ['createdAt', ...keys, 'completed'];
    const rows = leads.map((l) => cols.map((c) => {
      if (c === 'createdAt') return new Date(l.createdAt).toISOString();
      if (c === 'completed') return l.completed ? 'yes' : 'no';
      return JSON.stringify(l.data?.[c] ?? '');
    }).join(','));
    const csv = [cols.join(','), ...rows].join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const a = document.createElement('a');
    a.href = url; a.download = 'leads.csv'; a.click();
  }

  return (
    <div className="container" style={{ padding: '28px 24px 60px' }}>
      <div className="row between mb">
        <div><h2 style={{ margin: 0, fontSize: 22 }}>Leads</h2><p className="muted" style={{ margin: 0 }}>{leads.length} captured</p></div>
        <button className="btn secondary" onClick={exportCsv} disabled={!leads.length}>Export CSV</button>
      </div>
      {leads.length === 0 ? (
        <div className="empty">No leads yet. Share your funnel to start capturing.</div>
      ) : (
        <div className="card" style={{ padding: 0, overflowX: 'auto' }}>
          <table className="data">
            <thead>
              <tr>
                <th>Date</th>
                {keys.map((k) => <th key={k}>{k}</th>)}
                <th>Status</th>
                <th>Quiz answers</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((l) => (
                <tr key={l.id}>
                  <td className="muted">{new Date(l.createdAt).toLocaleDateString()}</td>
                  {keys.map((k) => <td key={k}>{String(l.data?.[k] ?? '—')}</td>)}
                  <td>{l.completed ? <span className="tag green">completed</span> : <span className="tag gray">partial</span>}</td>
                  <td className="muted" style={{ fontSize: 12 }}>{summarizeAnswers(l.data?._answers)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function summarizeAnswers(ans) {
  if (!ans || typeof ans !== 'object') return '—';
  const vals = Object.values(ans).map((v) => Array.isArray(v) ? v.join('/') : v).filter(Boolean);
  return vals.length ? vals.join(' · ') : '—';
}
