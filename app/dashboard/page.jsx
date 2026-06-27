'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Nav from '@/components/Nav';

export default function Dashboard() {
  const router = useRouter();
  const [funnels, setFunnels] = useState([]);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAI, setShowAI] = useState(false);

  async function load() {
    const [f, l] = await Promise.all([
      fetch('/api/funnels').then((r) => r.json()),
      fetch('/api/leads').then((r) => r.json()),
    ]);
    setFunnels(f);
    setLeads(l);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function createBlank() {
    const f = await fetch('/api/funnels', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: 'Untitled funnel' }) }).then((r) => r.json());
    router.push(`/build/${f.id}`);
  }

  async function remove(id) {
    if (!confirm('Delete this funnel and all its leads?')) return;
    await fetch(`/api/funnels/${id}`, { method: 'DELETE' });
    load();
  }

  const totalLeads = leads.length;
  const live = funnels.filter((f) => f.status === 'live').length;

  return (
    <>
      <Nav cta={false} />
      <div className="container" style={{ padding: '32px 24px 80px' }}>
        <div className="row between wrap mb">
          <div>
            <h1 style={{ fontSize: 30, margin: 0 }}>Your funnels</h1>
            <p className="muted" style={{ margin: '4px 0 0' }}>Build, launch and optimize mobile funnels.</p>
          </div>
          <div className="row">
            <Link href="/dashboard/blog" className="btn ghost">📝 Blog CMS</Link>
            <button className="btn secondary" onClick={() => setShowAI((v) => !v)}>✨ Generate with AI</button>
            <button className="btn" onClick={createBlank}>+ New funnel</button>
          </div>
        </div>

        <div className="grid grid-4 mb">
          <Stat n={funnels.length} l="Funnels" />
          <Stat n={live} l="Live" />
          <Stat n={totalLeads} l="Total leads" />
          <Stat n={`${avgConv(funnels, leads)}%`} l="Avg. conversion" />
        </div>

        {showAI && <AIPanel onCreated={(id) => router.push(`/build/${id}`)} />}

        {loading ? (
          <div className="empty">Loading…</div>
        ) : funnels.length === 0 ? (
          <div className="empty">
            <p>No funnels yet.</p>
            <button className="btn" onClick={createBlank}>Create your first funnel</button>
          </div>
        ) : (
          <div className="grid grid-3">
            {funnels.map((f) => {
              const fl = leads.filter((l) => l.funnelId === f.id).length;
              return (
                <div className="card fcard" key={f.id}>
                  <Link href={`/build/${f.id}`}>
                    <div className="thumb" style={{ background: `linear-gradient(135deg, ${f.theme?.accent || '#6c5ce7'}, #14141f)` }}>
                      <div className="mini" />
                    </div>
                  </Link>
                  <div className="row between">
                    <strong>{f.name}</strong>
                    <span className={`tag ${f.status === 'live' ? 'green' : 'gray'}`}>{f.status}</span>
                  </div>
                  <div className="muted" style={{ fontSize: 13 }}>{f.steps.length} steps · {fl} leads</div>
                  <div className="row" style={{ gap: 8 }}>
                    <Link href={`/build/${f.id}`} className="btn secondary" style={{ flex: 1 }}>Edit</Link>
                    {f.status === 'live' && <Link href={`/f/${f.slug}`} className="btn ghost" target="_blank">Open ↗</Link>}
                    <button className="btn danger" onClick={() => remove(f.id)} title="Delete">✕</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

function Stat({ n, l }) {
  return <div className="card stat"><div className="n">{n}</div><div className="l">{l}</div></div>;
}

function avgConv(funnels, leads) {
  if (!funnels.length) return 0;
  // Rough: leads per funnel as a proxy; real per-funnel conv is on the analytics tab.
  const completed = leads.filter((l) => l.completed).length;
  return funnels.length ? Math.min(99, Math.round((completed / Math.max(1, funnels.length * 40)) * 100)) : 0;
}

function AIPanel({ onCreated }) {
  const [description, setDescription] = useState('');
  const [goal, setGoal] = useState('leads');
  const [busy, setBusy] = useState(false);

  async function generate() {
    if (!description.trim()) return;
    setBusy(true);
    const f = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ description, goal, save: true }),
    }).then((r) => r.json());
    setBusy(false);
    onCreated(f.id);
  }

  return (
    <div className="banner mb">
      <h3 style={{ fontSize: 18, marginBottom: 12 }}>✨ Generate a funnel with AI</h3>
      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr auto', gap: 12, alignItems: 'end' }}>
        <div>
          <label>Describe your business / offer</label>
          <input placeholder="e.g. Online fitness coaching for busy professionals" value={description} onChange={(e) => setDescription(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && generate()} />
        </div>
        <div>
          <label>Goal</label>
          <select value={goal} onChange={(e) => setGoal(e.target.value)}>
            <option value="leads">Capture leads</option>
            <option value="booking">Book calls</option>
            <option value="sale">Drive a sale</option>
            <option value="waitlist">Build a waitlist</option>
          </select>
        </div>
        <button className="btn" onClick={generate} disabled={busy || !description.trim()}>{busy ? 'Generating…' : 'Generate →'}</button>
      </div>
      <p className="muted" style={{ fontSize: 13, margin: '12px 0 0' }}>Creates a complete multi-step funnel with copy, questions and a capture step. Edit anything after.</p>
    </div>
  );
}
