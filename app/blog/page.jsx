import Link from 'next/link';
import Nav from '@/components/Nav';
import { listPosts } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Blog · Prism', description: 'Playbooks on mobile funnels, conversion and automation.' };

export default function BlogIndex() {
  const posts = listPosts({ publishedOnly: true });
  return (
    <>
      <Nav cta={false} />
      <div className="container blog-hero">
        <h1 style={{ fontSize: 38 }}>The Prism Blog</h1>
        <p className="muted" style={{ fontSize: 18 }}>Playbooks on mobile funnels, conversion and automation.</p>
      </div>
      <div className="container" style={{ paddingBottom: 80 }}>
        {posts.length === 0 ? (
          <div className="empty">No posts published yet.</div>
        ) : (
          <div className="grid grid-3" style={{ marginTop: 24 }}>
            {posts.map((p) => (
              <Link href={`/blog/${p.slug}`} key={p.id} className="card post-card">
                <div className="post-cover" style={{ background: `linear-gradient(135deg, ${p.coverColor || '#6c5ce7'}, #14141f)` }} />
                <div className="body">
                  <div className="post-meta mb">{fmt(p.publishedAt)} · {p.tags?.join(', ')}</div>
                  <h3>{p.title}</h3>
                  <p className="muted" style={{ fontSize: 14, margin: 0 }}>{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

function fmt(ts) {
  if (!ts) return '';
  return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
