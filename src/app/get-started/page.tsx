import Link from 'next/link';
import '@/styles/nexusai.css';

export const metadata = { title: 'Get Started — NexusAI' };

export default function GetStartedPage() {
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
          <Link href="/agents" className="nai-nav-link">Agents</Link>
        </div>
        <div className="nai-nav-actions">
          <button className="nai-nav-lang">🌐 EN ▾</button>
          <Link href="/sign-in" className="nai-btn-signin">Sign in</Link>
        </div>
      </nav>

      <main className="nai-main">
        <div className="nai-coming-soon">
          <div className="nai-coming-soon-inner">
            <div className="nai-coming-soon-icon">🚀</div>
            <span className="nai-coming-soon-badge">Coming Soon</span>
            <h1 className="nai-coming-soon-title">Get Started</h1>
            <p className="nai-coming-soon-desc">
              Create your free NexusAI account and get instant access to 347+ AI models. No credit
              card required. Start discovering the perfect AI model for your needs in minutes.
            </p>
            <Link href="/" className="nai-coming-soon-home">← Back to Home</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
