import Link from 'next/link';
import '@/styles/nexusai.css';

export const metadata = { title: 'Agents — NexusAI' };

export default function AgentsPage() {
  return (
    <div className="nai-page">
      <nav className="nai-nav">
        <Link href="/" className="nai-nav-logo">
          <div className="nai-nav-logo-icon">N</div>
          <span className="nai-nav-logo-text">NexusAI</span>
        </Link>
        <div className="nai-nav-links">
          <Link href="/chat-hub" className="nai-nav-link">Chat Hub</Link>
          <Link href="/marketplace" className="nai-nav-link">Marketplace</Link>
          <Link href="/discover-new" className="nai-nav-link">Discover New</Link>
          <Link href="/agents" className="nai-nav-link" style={{ color: 'var(--nai-text)', fontWeight: 600 }}>Agents</Link>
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
            <div className="nai-coming-soon-icon">🤖</div>
            <span className="nai-coming-soon-badge">Coming Soon</span>
            <h1 className="nai-coming-soon-title">Agents</h1>
            <p className="nai-coming-soon-desc">
              Build, deploy, and manage AI agents without writing a single line of code. Step-by-step
              guides for system prompts, tool configuration, memory setup, and deployment across every
              major model.
            </p>
            <Link href="/" className="nai-coming-soon-home">← Back to Home</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
