'use client';
import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { mdToHtml } from '@/lib/markdown';

export default function PostEditor({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const [post, setPost] = useState(null);
  const [saved, setSaved] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`/api/posts/${id}`).then((r) => r.json()).then(setPost);
  }, [id]);

  function patch(next) { setPost(next); setSaved(false); }

  async function save(extra = {}) {
    setSaving(true);
    const payload = { ...post, ...extra };
    const updated = await fetch(`/api/posts/${id}`, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) }).then((r) => r.json());
    setPost(updated);
    setSaving(false);
    setSaved(true);
  }

  async function remove() {
    if (!confirm('Delete this post?')) return;
    await fetch(`/api/posts/${id}`, { method: 'DELETE' });
    router.push('/dashboard/blog');
  }

  if (!post) return <div className="empty" style={{ minHeight: '100vh' }}>Loading editor…</div>;

  const isPub = post.status === 'published';

  return (
    <div>
      <div className="toolbar">
        <Link href="/dashboard/blog" className="btn ghost" style={{ padding: '8px 12px' }}>← Posts</Link>
        <strong style={{ fontSize: 14 }}>Editing post</strong>
        <span className={`tag ${isPub ? 'green' : 'gray'}`}>{post.status}</span>
        <div className="spacer" />
        {isPub && <Link href={`/blog/${post.slug}`} target="_blank" className="btn ghost" style={{ padding: '8px 12px' }}>View ↗</Link>}
        <button className="btn danger" onClick={remove}>Delete</button>
        <button className="btn secondary" onClick={() => save()} disabled={saving || saved}>{saving ? 'Saving…' : saved ? 'Saved' : 'Save'}</button>
        <button className="btn" onClick={() => save({ status: isPub ? 'draft' : 'published' })}>{isPub ? 'Unpublish' : 'Publish'}</button>
      </div>

      <div className="cms-editor">
        {/* Left: metadata + markdown source */}
        <div className="cms-pane left">
          <div className="field">
            <label>Title</label>
            <input value={post.title} onChange={(e) => patch({ ...post, title: e.target.value })} />
          </div>
          <div className="grid grid-2">
            <div className="field">
              <label>Slug</label>
              <input value={post.slug} onChange={(e) => patch({ ...post, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })} />
            </div>
            <div className="field">
              <label>Cover color</label>
              <input type="color" value={post.coverColor || '#6c5ce7'} onChange={(e) => patch({ ...post, coverColor: e.target.value })} style={{ height: 42, padding: 4 }} />
            </div>
          </div>
          <div className="grid grid-2">
            <div className="field">
              <label>Author</label>
              <input value={post.author || ''} onChange={(e) => patch({ ...post, author: e.target.value })} />
            </div>
            <div className="field">
              <label>Tags (comma separated)</label>
              <input value={(post.tags || []).join(', ')} onChange={(e) => patch({ ...post, tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) })} />
            </div>
          </div>
          <div className="field">
            <label>Excerpt</label>
            <textarea rows={2} value={post.excerpt || ''} onChange={(e) => patch({ ...post, excerpt: e.target.value })} />
          </div>
          <div className="field">
            <label>Body (Markdown)</label>
            <textarea className="md" value={post.body} onChange={(e) => patch({ ...post, body: e.target.value })} />
          </div>
        </div>

        {/* Right: live preview */}
        <div className="cms-pane">
          <div className="post-meta mb">PREVIEW</div>
          <div className="post-cover mb" style={{ background: `linear-gradient(135deg, ${post.coverColor || '#6c5ce7'}, var(--bg))` }} />
          <article className="prose" style={{ margin: 0 }}>
            <h1 style={{ fontSize: 32, margin: '0 0 8px' }}>{post.title}</h1>
            <div className="post-meta mb">{post.author} · {(post.tags || []).join(', ')}</div>
            <div dangerouslySetInnerHTML={{ __html: mdToHtml(post.body) }} />
          </article>
        </div>
      </div>
    </div>
  );
}
