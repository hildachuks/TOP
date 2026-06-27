'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Nav from '@/components/Nav';

export default function BlogAdmin() {
  const router = useRouter();
  const [posts, setPosts] = useState(null);

  async function load() {
    setPosts(await fetch('/api/posts').then((r) => r.json()));
  }
  useEffect(() => { load(); }, []);

  async function create() {
    const p = await fetch('/api/posts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ title: 'Untitled post' }) }).then((r) => r.json());
    router.push(`/dashboard/blog/${p.id}`);
  }
  async function remove(id) {
    if (!confirm('Delete this post?')) return;
    await fetch(`/api/posts/${id}`, { method: 'DELETE' });
    load();
  }

  return (
    <>
      <Nav cta={false} />
      <div className="container" style={{ padding: '32px 24px 80px' }}>
        <div className="row between wrap mb">
          <div>
            <div className="row" style={{ gap: 10 }}>
              <Link href="/dashboard" className="muted" style={{ fontSize: 14 }}>Funnels</Link>
              <span className="muted">/</span>
              <span style={{ fontSize: 14 }}>Blog CMS</span>
            </div>
            <h1 style={{ fontSize: 30, margin: '6px 0 0' }}>Blog posts</h1>
            <p className="muted" style={{ margin: '4px 0 0' }}>Write, preview and publish content — Markdown in, styled article out.</p>
          </div>
          <div className="row">
            <Link href="/blog" target="_blank" className="btn ghost">View blog ↗</Link>
            <button className="btn" onClick={create}>+ New post</button>
          </div>
        </div>

        {posts === null ? (
          <div className="empty">Loading…</div>
        ) : posts.length === 0 ? (
          <div className="empty"><p>No posts yet.</p><button className="btn" onClick={create}>Write your first post</button></div>
        ) : (
          <div className="card" style={{ padding: 0, overflowX: 'auto' }}>
            <table className="data">
              <thead><tr><th>Title</th><th>Status</th><th>Tags</th><th>Updated</th><th></th></tr></thead>
              <tbody>
                {posts.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <Link href={`/dashboard/blog/${p.id}`} style={{ fontWeight: 600 }}>{p.title}</Link>
                      <div className="muted" style={{ fontSize: 12 }}>/blog/{p.slug}</div>
                    </td>
                    <td><span className={`tag ${p.status === 'published' ? 'green' : 'gray'}`}>{p.status}</span></td>
                    <td className="muted">{p.tags?.join(', ') || '—'}</td>
                    <td className="muted">{new Date(p.updatedAt).toLocaleDateString()}</td>
                    <td>
                      <div className="row" style={{ gap: 6, justifyContent: 'flex-end' }}>
                        <Link href={`/dashboard/blog/${p.id}`} className="btn secondary" style={{ padding: '6px 12px' }}>Edit</Link>
                        {p.status === 'published' && <Link href={`/blog/${p.slug}`} target="_blank" className="btn ghost" style={{ padding: '6px 12px' }}>↗</Link>}
                        <button className="btn danger" style={{ padding: '6px 12px' }} onClick={() => remove(p.id)}>✕</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
