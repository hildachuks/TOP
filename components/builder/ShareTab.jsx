'use client';
import { useEffect, useState } from 'react';

export default function ShareTab({ funnel }) {
  const [origin, setOrigin] = useState('');
  // Resolve the public origin on the client.
  useEffect(() => { setOrigin(window.location.origin); }, []);

  const url = `${origin}/f/${funnel.slug}`;
  const embed = `<iframe src="${url}" style="width:390px;height:760px;border:0;border-radius:32px" title="${funnel.name}"></iframe>`;

  return (
    <div className="container" style={{ padding: '28px 24px 60px', maxWidth: 760 }}>
      <h2 style={{ fontSize: 22 }}>Share & embed</h2>
      {funnel.status !== 'live' && (
        <div className="banner mb">⚠️ This funnel is a <strong>draft</strong>. Publish it (top right) before sharing the link publicly.</div>
      )}

      <Copyable label="Public link" value={url} />
      <Copyable label="Embed code" value={embed} multiline />

      <div className="card mt2">
        <h3 style={{ fontSize: 16 }}>Open API</h3>
        <p className="muted" style={{ fontSize: 14 }}>Pull leads programmatically — no closed integration list, no per-contact fees.</p>
        <pre style={{ background: 'var(--panel-2)', padding: 14, borderRadius: 10, overflowX: 'auto', fontSize: 13 }}>{`GET ${origin}/api/funnels/${funnel.id}/leads
GET ${origin}/api/funnels/${funnel.id}/analytics`}</pre>
      </div>
    </div>
  );
}

function Copyable({ label, value, multiline }) {
  const [copied, setCopied] = useState(false);
  function copy() {
    navigator.clipboard?.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }
  return (
    <div className="field">
      <label>{label}</label>
      <div className="row" style={{ alignItems: 'flex-start' }}>
        {multiline
          ? <textarea readOnly rows={3} value={value} />
          : <input readOnly value={value} />}
        <button className="btn secondary" onClick={copy} style={{ whiteSpace: 'nowrap' }}>{copied ? '✓ Copied' : 'Copy'}</button>
      </div>
    </div>
  );
}
