import Link from 'next/link';
import '@/styles/nexusai.css';

export const metadata = { title: 'Marketplace — NexusAI' };

export default function MarketplacePage() {
  return (
    <div className="nai-page">
      <nav className="nai-nav">
        <Link href="/" className="nai-nav-logo">
          <div className="nai-nav-logo-icon">N</div>
          <span className="nai-nav-logo-text">NexusAI</span>
        </Link>
        <div className="nai-nav-links">
          <Link href="/chat-hub" className="nai-nav-link">Chat Hub</Link>
          <Link href="/marketplace" className="nai-nav-link" style={{ color: 'var(--nai-text)', fontWeight: 600 }}>Marketplace</Link>
          <Link href="/discover-new" className="nai-nav-link">Discover New</Link>
          <Link href="/agents" className="nai-nav-link">Agents</Link>
        </div>
        <div className="nai-nav-actions">
          <button className="nai-nav-lang">🌐 EN ▾</button>
          <Link href="/sign-in" className="nai-btn-signin">Sign in</Link>
          <Link href="/get-started" className="nai-btn-cta">Get Started →</Link>
        </div>
      </nav>

      <main className="nai-main">
        <div className="nai-coming-soon">
          <div className="nai-coming-soon-inner">
            <div className="nai-coming-soon-icon">🛒</div>
            <span className="nai-coming-soon-badge">Coming Soon</span>
            <h1 className="nai-coming-soon-title">Marketplace</h1>
            <p className="nai-coming-soon-desc">
              Browse, compare, and access 525+ AI models from every major lab. Filter by use case,
              price, speed, and capabilities. Start using the world&apos;s best AI models with one click.
            </p>
            <Link href="/" className="nai-coming-soon-home">← Back to Home</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
