import Link from 'next/link';
import Nav from '@/components/Nav';

const FEATURES = [
  { icon: '📱', title: 'Mobile-first builder', desc: 'Drag-and-drop interactive funnels designed for the 80% of paid traffic that is mobile. Sub-second load times.' },
  { icon: '✨', title: 'AI funnel generation', desc: 'Describe your business and goal — get a complete, on-brand funnel with copy, questions and a capture step in seconds.' },
  { icon: '🔀', title: 'Conditional branching', desc: 'Route visitors down different paths based on their answers. Personalize the journey, not just the headline.' },
  { icon: '✉️', title: 'Built-in automation', desc: 'Email follow-ups, waits and webhooks fire the moment a lead converts — on every plan, not just the top tier.' },
  { icon: '🧪', title: 'A/B testing', desc: 'Test headlines, steps and themes. Promote the winner with one click. No external tools needed.' },
  { icon: '📊', title: 'Step-by-step analytics', desc: 'See exactly where visitors drop off with per-step conversion and drop-off rates, live.' },
  { icon: '👥', title: 'Built-in CRM', desc: 'Every lead and every answer captured and searchable. Export or sync anywhere.' },
  { icon: '🔌', title: 'Open API & webhooks', desc: 'Not 13 closed integrations — an open webhook + REST API so you connect anything, including Zapier and Make.' },
];

const COMPARE = [
  ['Mobile-first interactive funnels', true, true],
  ['AI funnel generation', true, true],
  ['Drag-and-drop builder', true, true],
  ['Conditional branching / logic', true, 'Limited'],
  ['Built-in email automation', 'All plans', 'Top tier only'],
  ['A/B testing', true, 'Higher tiers'],
  ['Free tier (no card)', true, false],
  ['Open API + unlimited webhooks', true, '~13 integrations'],
  ['Self-hostable / open codebase', true, false],
  ['Per-contact overage fees', 'None', '€0.25 / contact'],
];

const PRICING = [
  { name: 'Free', price: '€0', tagline: 'For your first funnel', features: ['1 funnel', 'Unlimited leads', 'AI generation', 'Built-in automation', 'Analytics & CRM'], cta: 'Start free', highlight: false },
  { name: 'Pro', price: '€39', tagline: 'For growing teams', features: ['Unlimited funnels', '5 team seats', 'A/B testing', 'Conditional branching', 'Remove Prism badge', 'Priority support'], cta: 'Start 14-day trial', highlight: true },
  { name: 'Agency', price: '€129', tagline: 'For agencies & whitelabel', features: ['Everything in Pro', 'Unlimited seats', 'Full whitelabel', 'Client workspaces', 'Open API access', 'No overage fees ever'], cta: 'Talk to us', highlight: false },
];

export default function Home() {
  return (
    <>
      <Nav />
      <header className="hero">
        <div className="glow" />
        <div className="container">
          <span className="tag">An improved, open take on Perspective.co</span>
          <h1>Funnels that convert on the device that matters: the phone</h1>
          <p className="sub">
            Prism is a mobile-first interactive funnel builder with AI generation, conditional logic,
            built-in email automation, A/B testing and analytics — without the gated features or contact overage fees.
          </p>
          <div className="row" style={{ justifyContent: 'center', gap: 14 }}>
            <Link href="/dashboard" className="btn lg">Build a funnel free →</Link>
            <Link href="/f/fit-coach" className="btn lg ghost">See a live funnel</Link>
          </div>
          <p className="muted" style={{ marginTop: 16, fontSize: 14 }}>No credit card · Live demo data included</p>
        </div>
      </header>

      <section className="section" id="features">
        <div className="container">
          <h2>Everything Perspective does — plus what it gates or skips</h2>
          <p className="lead">The core funnel-building experience marketers love, with the gaps closed.</p>
          <div className="grid grid-4">
            {FEATURES.map((f) => (
              <div className="card" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <h3 style={{ fontSize: 17 }}>{f.title}</h3>
                <p className="muted" style={{ fontSize: 14, margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="compare" style={{ background: 'var(--panel)' }}>
        <div className="container">
          <h2>Prism vs Perspective</h2>
          <p className="lead">Same category. Fewer walls.</p>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <table className="compare">
              <thead>
                <tr><th>Capability</th><th className="prism">Prism</th><th>Perspective</th></tr>
              </thead>
              <tbody>
                {COMPARE.map(([label, prism, persp]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td className="prism">{cell(prism)}</td>
                    <td>{cell(persp)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted center" style={{ fontSize: 13, marginTop: 14 }}>
            Comparison based on publicly documented Perspective plans and reviews (G2, Capterra) as of 2026.
          </p>
        </div>
      </section>

      <section className="section" id="pricing">
        <div className="container">
          <h2>Honest, flat pricing</h2>
          <p className="lead">A real free tier. No per-contact overages. No automation paywall.</p>
          <div className="grid grid-3">
            {PRICING.map((p) => (
              <div className="card" key={p.name} style={p.highlight ? { borderColor: 'var(--accent)', boxShadow: '0 0 0 1px var(--accent)' } : {}}>
                {p.highlight && <span className="tag">Most popular</span>}
                <h3 style={{ fontSize: 22, marginTop: p.highlight ? 12 : 0 }}>{p.name}</h3>
                <div style={{ fontSize: 38, fontWeight: 800, letterSpacing: '-.03em' }}>{p.price}<span className="muted" style={{ fontSize: 15, fontWeight: 500 }}>/mo</span></div>
                <p className="muted" style={{ fontSize: 14 }}>{p.tagline}</p>
                <hr className="hr" />
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 14 }}>
                  {p.features.map((f) => <li key={f} style={{ padding: '6px 0' }}><span style={{ color: 'var(--accent-2)' }}>✓</span> {f}</li>)}
                </ul>
                <Link href="/dashboard" className={`btn full ${p.highlight ? '' : 'secondary'}`} style={{ marginTop: 18 }}>{p.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="section center" style={{ borderTop: '1px solid var(--border)', paddingBottom: 40 }}>
        <div className="container">
          <div className="logo" style={{ justifyContent: 'center', marginBottom: 10 }}><span className="logo-mark" /> Prism</div>
          <p className="muted" style={{ fontSize: 14 }}>A demo product built to show an improved take on Perspective.co. Not affiliated with Perspective.</p>
          <div className="row" style={{ justifyContent: 'center', gap: 20, marginTop: 14 }}>
            <Link href="/dashboard" className="muted">Dashboard</Link>
            <Link href="/f/fit-coach" className="muted">Live funnel demo</Link>
            <Link href="/#compare" className="muted">Comparison</Link>
          </div>
        </div>
      </footer>
    </>
  );
}

function cell(v) {
  if (v === true) return <span className="yes">✓</span>;
  if (v === false) return <span className="no">✗</span>;
  return <span className="muted">{v}</span>;
}
