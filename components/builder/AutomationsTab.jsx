'use client';
import { useEffect, useState } from 'react';

export default function AutomationsTab({ funnelId }) {
  const [items, setItems] = useState(null);

  async function load() {
    const data = await fetch(`/api/funnels/${funnelId}/automations`).then((r) => r.json());
    setItems(data);
  }
  useEffect(() => { load(); }, [funnelId]);

  async function add() {
    await fetch(`/api/funnels/${funnelId}/automations`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: 'New automation' }) });
    load();
  }

  if (!items) return <div className="empty">Loading automations…</div>;

  return (
    <div className="container" style={{ padding: '28px 24px 60px', maxWidth: 860 }}>
      <div className="row between mb">
        <div>
          <h2 style={{ margin: 0, fontSize: 22 }}>Automations</h2>
          <p className="muted" style={{ margin: 0 }}>Follow-up emails, waits and webhooks that fire when a lead converts — included on every plan.</p>
        </div>
        <button className="btn" onClick={add}>+ New automation</button>
      </div>

      {items.length === 0 ? (
        <div className="empty">No automations yet. Add one to auto-respond to every lead.</div>
      ) : items.map((a) => <AutomationCard key={a.id} auto={a} onChanged={load} />)}
    </div>
  );
}

function AutomationCard({ auto, onChanged }) {
  const [draft, setDraft] = useState(auto);
  const [saved, setSaved] = useState(true);

  function patch(next) { setDraft(next); setSaved(false); }
  async function save() {
    await fetch(`/api/automations/${auto.id}`, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(draft) });
    setSaved(true);
    onChanged();
  }
  async function remove() {
    if (!confirm('Delete this automation?')) return;
    await fetch(`/api/automations/${auto.id}`, { method: 'DELETE' });
    onChanged();
  }
  function setAction(i, next) { patch({ ...draft, actions: draft.actions.map((x, j) => (j === i ? next : x)) }); }
  function addAction(type) {
    const a = type === 'email' ? { type, subject: 'Subject', body: 'Hi {{name}}, …' } : type === 'wait' ? { type, minutes: 1440 } : { type: 'webhook', url: 'https://' };
    patch({ ...draft, actions: [...draft.actions, a] });
  }

  return (
    <div className="card mb">
      <div className="row between wrap">
        <input value={draft.name} onChange={(e) => patch({ ...draft, name: e.target.value })} style={{ width: 260, fontWeight: 700 }} />
        <div className="row">
          <select value={draft.trigger} onChange={(e) => patch({ ...draft, trigger: e.target.value })} style={{ width: 200 }}>
            <option value="lead_created">When a lead is captured</option>
            <option value="funnel_completed">When funnel is completed</option>
          </select>
          <label className="row" style={{ gap: 6, margin: 0 }}>
            <input type="checkbox" style={{ width: 'auto' }} checked={draft.enabled} onChange={(e) => patch({ ...draft, enabled: e.target.checked })} /> Enabled
          </label>
        </div>
      </div>

      <hr className="hr" />
      <strong style={{ fontSize: 13 }}>SEQUENCE</strong>
      <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {draft.actions.map((act, i) => (
          <div key={i} className="block-row">
            <div className="row between mb"><span className="bt">{act.type}</span><button className="palette-btn" style={{ padding: '1px 6px', margin: 0, width: 'auto', color: 'var(--danger)', borderColor: 'var(--danger)' }} onClick={() => patch({ ...draft, actions: draft.actions.filter((_, j) => j !== i) })}>✕</button></div>
            {act.type === 'email' && (
              <>
                <input value={act.subject} onChange={(e) => setAction(i, { ...act, subject: e.target.value })} placeholder="Subject" />
                <textarea style={{ marginTop: 6 }} rows={2} value={act.body} onChange={(e) => setAction(i, { ...act, body: e.target.value })} placeholder="Body — use {{name}}, {{email}}" />
              </>
            )}
            {act.type === 'wait' && (
              <div className="row" style={{ gap: 8 }}>
                <span className="muted" style={{ fontSize: 13 }}>Wait</span>
                <input type="number" style={{ width: 110 }} value={act.minutes} onChange={(e) => setAction(i, { ...act, minutes: +e.target.value })} />
                <span className="muted" style={{ fontSize: 13 }}>minutes</span>
              </div>
            )}
            {act.type === 'webhook' && (
              <input value={act.url} onChange={(e) => setAction(i, { ...act, url: e.target.value })} placeholder="https://your-endpoint.com/hook" />
            )}
          </div>
        ))}
      </div>
      <div className="row" style={{ gap: 6, marginTop: 10 }}>
        <button className="palette-btn" style={{ width: 'auto' }} onClick={() => addAction('email')}>+ Email</button>
        <button className="palette-btn" style={{ width: 'auto' }} onClick={() => addAction('wait')}>+ Wait</button>
        <button className="palette-btn" style={{ width: 'auto' }} onClick={() => addAction('webhook')}>+ Webhook</button>
        <div className="spacer" />
        <button className="btn danger" onClick={remove}>Delete</button>
        <button className="btn" onClick={save} disabled={saved}>{saved ? 'Saved' : 'Save'}</button>
      </div>

      {auto.runs?.length > 0 && (
        <>
          <hr className="hr" />
          <strong style={{ fontSize: 13 }}>RECENT RUNS ({auto.runs.length})</strong>
          <div className="muted" style={{ fontSize: 12, marginTop: 8 }}>
            {auto.runs.slice(0, 3).map((run, i) => (
              <div key={i} style={{ marginBottom: 4 }}>
                ✉ Fired {new Date(run.at).toLocaleString()} → {run.steps.filter((s) => s.type === 'email').map((s) => `“${s.subject}” to ${s.to}`).join('; ') || 'actions executed'}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
