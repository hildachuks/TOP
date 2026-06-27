import Link from 'next/link';

export default function Nav({ cta = true }) {
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <Link href="/" className="logo">
          <span className="logo-mark" />
          Prism
        </Link>
        <div className="nav-links">
          <Link href="/#features">Features</Link>
          <Link href="/#compare">vs Perspective</Link>
          <Link href="/#pricing">Pricing</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/dashboard">Dashboard</Link>
          {cta && <Link href="/dashboard" className="btn">Start free</Link>}
        </div>
      </div>
    </nav>
  );
}
