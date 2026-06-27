import Link from 'next/link';
import { notFound } from 'next/navigation';
import Nav from '@/components/Nav';
import { getPostBySlug } from '@/lib/db';
import { mdToHtml } from '@/lib/markdown';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getPostBySlug(slug);
  return { title: p ? `${p.title} · Prism Blog` : 'Post not found', description: p?.excerpt };
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post || post.status !== 'published') notFound();

  return (
    <>
      <Nav cta={false} />
      <div className="post-cover" style={{ height: 220, borderRadius: 0, background: `linear-gradient(135deg, ${post.coverColor || '#6c5ce7'}, var(--bg))` }} />
      <article className="container" style={{ padding: '36px 24px 90px' }}>
        <div className="prose">
          <Link href="/blog" className="muted" style={{ fontSize: 14 }}>← All posts</Link>
          <div className="post-meta" style={{ marginTop: 18 }}>{fmt(post.publishedAt)} · {post.author} · {post.tags?.join(', ')}</div>
          <h1 style={{ fontSize: 40, margin: '8px 0 24px' }}>{post.title}</h1>
          <div dangerouslySetInnerHTML={{ __html: mdToHtml(post.body) }} />
        </div>
        <div className="prose" style={{ marginTop: 50 }}>
          <div className="banner">
            <strong>Build a funnel like the ones in this post.</strong>
            <div className="mt"><Link href="/dashboard" className="btn">Start free →</Link></div>
          </div>
        </div>
      </article>
    </>
  );
}

function fmt(ts) {
  if (!ts) return '';
  return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
