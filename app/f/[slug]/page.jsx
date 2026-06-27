import { getFunnelBySlug } from '@/lib/db';
import FunnelPlayer from '@/components/FunnelPlayer';
import Link from 'next/link';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const f = getFunnelBySlug(slug);
  return { title: f ? `${f.name} · Prism` : 'Funnel not found' };
}

export default async function PublicFunnel({ params }) {
  const { slug } = await params;
  const funnel = getFunnelBySlug(slug);

  if (!funnel) {
    return (
      <div className="empty" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h2>Funnel not found</h2>
        <Link href="/dashboard" className="btn" style={{ width: 'fit-content', margin: '12px auto' }}>Back to dashboard</Link>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, background: 'radial-gradient(circle at 50% 0%, rgba(108,92,231,.12), transparent 50%), var(--bg)' }}>
      <div style={{ textAlign: 'center' }}>
        <div className="phone" style={{ margin: '0 auto' }}>
          <FunnelPlayer funnel={funnel} mode="live" />
        </div>
        <Link href="/" className="muted" style={{ display: 'inline-block', marginTop: 18, fontSize: 13 }}>⚡ Built with Prism</Link>
      </div>
    </div>
  );
}
