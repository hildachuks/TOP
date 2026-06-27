'use client';
import { useEffect, useState, use } from 'react';
import Link from 'next/link';
import BuildTab from '@/components/builder/BuildTab';
import AnalyticsTab from '@/components/builder/AnalyticsTab';
import LeadsTab from '@/components/builder/LeadsTab';
import AutomationsTab from '@/components/builder/AutomationsTab';
import ShareTab from '@/components/builder/ShareTab';

export default function Builder({ params }) {
  const { id } = use(params);
  const [funnel, setFunnel] = useState(null);
  const [tab, setTab] = useState('build');
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`/api/funnels/${id}`).then((r) => r.json()).then(setFunnel);
  }, [id]);

  function update(next) {
    setFunnel(next);
    setDirty(true);
  }

  async function save() {
    setSaving(true);
    await fetch(`/api/funnels/${id}`, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(funnel) });
    setSaving(false);
    setDirty(false);
  }

  async function togglePublish() {
    const next = { ...funnel, status: funnel.status === 'live' ? 'draft' : 'live' };
    setFunnel(next);
    await fetch(`/api/funnels/${id}`, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(next) });
    setDirty(false);
  }

  if (!funnel) return <div className="empty" style={{ minHeight: '100vh' }}>Loading builder…</div>;

  return (
    <div>
      <div className="toolbar">
        <Link href="/dashboard" className="btn ghost" style={{ padding: '8px 12px' }}>← Funnels</Link>
        <input
          value={funnel.name}
          onChange={(e) => update({ ...funnel, name: e.target.value })}
          style={{ width: 280, fontWeight: 700 }}
        />
        <span className={`tag ${funnel.status === 'live' ? 'green' : 'gray'}`}>{funnel.status}</span>
        <div className="pill-tabs" style={{ marginLeft: 12 }}>
          {['build', 'analytics', 'leads', 'automations', 'share'].map((t) => (
            <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{cap(t)}</button>
          ))}
        </div>
        <div className="spacer" />
        {funnel.status === 'live' && (
          <Link href={`/f/${funnel.slug}`} target="_blank" className="btn ghost" style={{ padding: '8px 12px' }}>Preview ↗</Link>
        )}
        <button className="btn secondary" onClick={save} disabled={saving || !dirty}>{saving ? 'Saving…' : dirty ? 'Save' : 'Saved'}</button>
        <button className="btn" onClick={togglePublish}>{funnel.status === 'live' ? 'Unpublish' : 'Publish'}</button>
      </div>

      {tab === 'build' && <BuildTab funnel={funnel} update={update} />}
      {tab === 'analytics' && <AnalyticsTab funnelId={id} />}
      {tab === 'leads' && <LeadsTab funnelId={id} />}
      {tab === 'automations' && <AutomationsTab funnelId={id} />}
      {tab === 'share' && <ShareTab funnel={funnel} />}
    </div>
  );
}

function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
