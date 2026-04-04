'use client';

import { useState } from 'react';
import Link from 'next/link';
import '@/styles/nexusai.css';

/* ─── DATA ─── */

const USE_CASE_TABS = [
  {
    label: 'Recruiting',
    suggestions: [
      { icon: '🔍', text: 'Monitor job postings at target companies' },
      { icon: '💰', text: 'Benchmark salary for a specific role' },
      { icon: '📋', text: 'Build a hiring pipeline tracker' },
      { icon: '🤝', text: 'Research a candidate before an interview' },
      { icon: '🗺️', text: 'Build an interactive talent market map' },
    ],
  },
  {
    label: 'Create a prototype',
    suggestions: [
      { icon: '🎨', text: 'Generate a UI wireframe from a description' },
      { icon: '💡', text: 'Create a clickable product prototype' },
      { icon: '🔧', text: 'Build an MVP with AI-powered components' },
      { icon: '📱', text: 'Design a mobile app prototype' },
      { icon: '🚀', text: 'Convert idea to working demo in minutes' },
    ],
  },
  {
    label: 'Build a business',
    suggestions: [
      { icon: '📊', text: 'Create a business plan from scratch' },
      { icon: '💼', text: 'Analyze market opportunity for your idea' },
      { icon: '📈', text: 'Build a financial projection model' },
      { icon: '🌐', text: 'Research competitors in your niche' },
      { icon: '🎯', text: 'Define your go-to-market strategy' },
    ],
  },
  {
    label: 'Help me learn',
    suggestions: [
      { icon: '📚', text: 'Explain machine learning in simple terms' },
      { icon: '🧠', text: 'Create a personalised study plan' },
      { icon: '✍️', text: 'Quiz me on any topic I choose' },
      { icon: '🔬', text: 'Break down a complex research paper' },
      { icon: '🗣️', text: 'Practice a new language with conversation' },
    ],
  },
  {
    label: 'Research',
    suggestions: [
      { icon: '🔭', text: 'Summarise the latest AI research papers' },
      { icon: '📰', text: 'Find and compare sources on a topic' },
      { icon: '🧬', text: 'Analyse scientific data and findings' },
      { icon: '📌', text: 'Create a structured literature review' },
      { icon: '💡', text: 'Generate research hypotheses to test' },
    ],
  },
];

const QUICK_ACTIONS = [
  { icon: '🎨', label: 'Create image' },
  { icon: '🎵', label: 'Generate Audio' },
  { icon: '🎬', label: 'Create video' },
  { icon: '📊', label: 'Create slides' },
  { icon: '📈', label: 'Create Infographs' },
  { icon: '💻', label: 'Code Generation' },
  { icon: '📄', label: 'Document Analysis' },
  { icon: '🌐', label: 'Translate' },
];

const FEATURED_MODELS = [
  {
    icon: '🧠',
    name: 'GPT-5',
    lab: 'OpenAI',
    badge: 'hot',
    desc: 'OpenAI flagship. Native agent use, advanced reasoning, 2M context.',
    tags: ['Flagship', 'Agents', 'Multimodal'],
    rating: '4.9',
    reviews: '4,210',
    price: '$7.50/1M tk',
  },
  {
    icon: '🧠',
    name: 'GPT-5.2',
    lab: 'OpenAI',
    badge: 'new',
    desc: 'Mid-tier GPT-5 variant with improved instruction-following and multimodal support.',
    tags: ['Multimodal', 'Balanced', 'Instruction'],
    rating: '4.8',
    reviews: '2,180',
    price: '$4/1M tk',
  },
  {
    icon: '⚡',
    name: 'GPT-5 Turbo',
    lab: 'OpenAI',
    badge: 'hot',
    desc: 'Fast, cost-effective GPT-5 for high-volume deployments.',
    tags: ['Fast', 'Cost-Effective', 'High-Volume'],
    rating: '4.8',
    reviews: '3,560',
    price: '$2.50/1M tk',
  },
  {
    icon: '👑',
    name: 'Claude Opus 4.6',
    lab: 'Anthropic',
    badge: 'new',
    desc: 'Adaptive Thinking and 1M token context (beta). Most intelligent Claude for coding and agents.',
    tags: ['Agents', 'Coding', 'Long Context'],
    rating: '4.9',
    reviews: '3,890',
    price: '$5/1M tk',
  },
  {
    icon: '⚡',
    name: 'Claude Sonnet 4.6',
    lab: 'Anthropic',
    badge: null,
    desc: 'Ideal for code, data, and content at scale. Fast and highly capable.',
    tags: ['Code', 'Data', 'Content'],
    rating: '4.8',
    reviews: '5,120',
    price: '$3/1M tk',
  },
  {
    icon: '🔬',
    name: 'Gemini 3.1 Pro',
    lab: 'Google DeepMind',
    badge: null,
    desc: 'Deep reasoning and 5M context window. Ideal for ultra-long document analysis.',
    tags: ['Long Context', 'Reasoning', 'Multimodal'],
    rating: '4.7',
    reviews: '2,740',
    price: '$2/1M tk',
  },
];

const FEATURES = [
  {
    icon: '🧭',
    title: 'Guided Discovery Chat',
    desc: "I'll greet you, ask about your goals, and have a genuine conversation before recommending models. No overwhelming lists.",
  },
  {
    icon: '📐',
    title: 'Prompt Engineering Guide',
    desc: 'Every model includes tailored prompt templates, principles, and examples so you get the best output from day one.',
  },
  {
    icon: '🤖',
    title: 'Agent Builder',
    desc: 'Step-by-step agent creation guides for every model — system prompts, tool configuration, memory setup, deployment.',
  },
  {
    icon: '💰',
    title: 'Flexible Pricing',
    desc: 'Free tiers, pay-per-use, subscriptions, and enterprise plans. Transparent pricing with no hidden fees.',
  },
  {
    icon: '⭐',
    title: 'User Reviews & Ratings',
    desc: 'Verified reviews from real builders, benchmark scores, and detailed I/O specs to help you choose confidently.',
  },
  {
    icon: '🔬',
    title: 'Research Feed',
    desc: 'Daily curated AI research, model releases, and breakthroughs from top labs — straight to your feed.',
  },
];

const AI_LABS = [
  { icon: '🧠', name: 'OpenAI', models: '3 models · GPT-5.4, Sora 2' },
  { icon: '⚡', name: 'Anthropic', models: '3 models · Opus, Sonnet, Haiku' },
  { icon: '🔬', name: 'Google DeepMind', models: '5 models · Gemini 3.1, Veo 3' },
  { icon: '𝕏', name: 'xAI (Grok)', models: '2 models · Grok-4-1, Grok-Imagine' },
  { icon: '💻', name: 'DeepSeek', models: '3 models · V3, V3.2, R1' },
  { icon: '🦙', name: 'Meta (Llama)', models: '2 models · Maverick, Scout' },
  { icon: '🀄', name: 'Alibaba (Qwen)', models: '2 models · Qwen3-Max, Coder' },
  { icon: '🌀', name: 'Mistral', models: '2 models · Devstral 2, Medium 3.1' },
  { icon: '🟢', name: 'NVIDIA NIM', models: '4 models · Nemotron Ultra, Nano' },
  { icon: '🔷', name: 'GLM (Zhipu)', models: '3 models · GLM-5, 4.7, 4.6V' },
  { icon: '🌙', name: 'Moonshot (Kimi)', models: '2 models · k2.5, k2-Thinking' },
];

const COMPARISON_ROWS = [
  { icon: '🧠', name: 'GPT-5.4', lab: 'OpenAI', context: '1.05M', input: '$2.50', output: '$15', multimodal: true, speed: 'fast', bestFor: 'High-precision professional tasks' },
  { icon: '👑', name: 'Claude Opus 4.6', lab: 'Anthropic', context: '200K/1M β', input: '$5', output: '$25', multimodal: true, speed: 'moderate', bestFor: 'Agents, advanced coding' },
  { icon: '⚡', name: 'Claude Sonnet 4.6', lab: 'Anthropic', context: '200K/1M β', input: '$3', output: '$15', multimodal: true, speed: 'fast', bestFor: 'Code, data, content at scale' },
  { icon: '🚀', name: 'Claude Haiku 4.5', lab: 'Anthropic', context: '200K', input: '$1', output: '$5', multimodal: true, speed: 'fastest', bestFor: 'Real-time, high-volume' },
  { icon: '🔬', name: 'Gemini 3.1 Pro', lab: 'Google', context: '2M–5M', input: '$2', output: '$12', multimodal: true, speed: 'moderate', bestFor: 'Deep reasoning, long context' },
  { icon: '⚡', name: 'Gemini 3 Flash', lab: 'Google', context: '1M', input: '$2', output: '$12', multimodal: true, speed: 'moderate', bestFor: 'High-volume chat & coding' },
  { icon: '𝕏', name: 'Grok-4-1', lab: 'xAI', context: '2M', input: '$2.50', output: '$10', multimodal: true, speed: 'fast', bestFor: 'Real-time analysis, X data' },
];

const TRENDING = [
  {
    label: '🆕 Just Released',
    lab: 'Anthropic',
    title: 'Claude Opus 4.6 & Sonnet 4.6',
    desc: 'Adaptive Thinking and 1M token context (beta) mark a major leap in agent capability. Now the most intelligent Claude for coding and agentic tasks.',
  },
  {
    label: '🔥 Hot',
    lab: 'Google DeepMind',
    title: 'Gemini 3.1 Pro — Thought Signatures',
    desc: 'Thought Signatures bring new transparency to deep reasoning. 5M context window makes it the go-to for ultra-long document analysis.',
  },
  {
    label: '🤖 Agent Use',
    lab: 'OpenAI',
    title: 'GPT-5.4 — Native agent use',
    desc: 'GPT-5.4 introduces native agent use, letting it operate browsers, apps, and files autonomously with improved reasoning efficiency.',
  },
  {
    label: '⚡ Real-Time',
    lab: 'xAI',
    title: 'Grok-4-1 Fast — 4-Agent Architecture',
    desc: "Grok's 4-agent architecture with real-time X (Twitter) data access and 2M context makes it unique for real-time analysis tasks.",
  },
];

const BUDGETS = [
  {
    icon: '🆓',
    tier: 'Free & Open Source',
    desc: 'Llama 4 Maverick, Llama 4 Scout, DeepSeek-V3, DeepSeek-R1 — self-host with zero API cost.',
    cta: '6 models available →',
  },
  {
    icon: '💸',
    tier: 'Budget — Under $0.50/1M',
    desc: 'Gemini 3.1 Flash-Lite, Mistral Medium, Nemotron Nano — best performance per dollar.',
    cta: '9 models available →',
  },
  {
    icon: '⚖️',
    tier: 'Mid-Range — $1–$5/1M',
    desc: 'Claude Sonnet 4.6, Claude Haiku 4.5, Gemini 3.1 Pro, GPT-5.4, Qwen3-Max.',
    cta: '11 models available →',
  },
  {
    icon: '🏆',
    tier: 'Premium — $5+/1M',
    desc: 'Claude Opus 4.6, Sora 2 Pro, gpt-image-1.5 — top-tier quality for demanding workloads.',
    cta: '5 models available →',
  },
];

const USE_CASES = [
  { icon: '💻', title: 'Code Generation', models: 'Claude Opus 4.6, Devstral 2, GPT-5.4, Qwen3-Coder', cta: 'Start building →' },
  { icon: '🎨', title: 'Image Generation', models: 'gpt-image-1.5, Grok-Imagine-Pro, Gemini Flash Image', cta: 'Create images →' },
  { icon: '🤖', title: 'AI Agents', models: 'GPT-5.4, Claude Opus 4.6, kimi-k2.5, Grok-4-1', cta: 'Build agents →' },
  { icon: '📄', title: 'Document Analysis', models: 'Claude Sonnet 4.6, Gemini 3.1 Pro, Nemotron Ultra', cta: 'Analyse docs →' },
  { icon: '🎬', title: 'Video Generation', models: 'Sora 2 Pro, Veo 3.1, Grok-Imagine-Video', cta: 'Create video →' },
  { icon: '🔊', title: 'Voice & Audio', models: 'Gemini-TTS, ElevenLabs, Whisper v3', cta: 'Add voice →' },
  { icon: '🌍', title: 'Multilingual / Translation', models: 'Qwen3-Max (119 langs), Gemini 3.1 Flash-Lite, GLM-4.7', cta: 'Go multilingual →' },
  { icon: '🔢', title: 'Math & Research', models: 'DeepSeek-R1, QwQ-32B, Gemini 3.1 Pro', cta: 'Start researching →' },
];

/* ─── HELPERS ─── */

function SpeedBadge({ speed }: { speed: string }) {
  if (speed === 'fast') return <span className="nai-speed-fast">🟢 Fast</span>;
  if (speed === 'fastest') return <span className="nai-speed-fastest">⚡ Fastest</span>;
  return <span className="nai-speed-moderate">🟠 Moderate</span>;
}

/* ─── PAGE ─── */

export default function HomePage() {
  const [activeTab, setActiveTab] = useState(0);
  const [inputVal, setInputVal] = useState('');

  const currentTab = USE_CASE_TABS[activeTab];

  return (
    <div className="nai-page">
      {/* ── NAVBAR ── */}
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
          <Link href="/get-started" className="nai-btn-cta">Get Started →</Link>
        </div>
      </nav>

      <main className="nai-main">
        {/* ── HERO ── */}
        <section className="nai-hero">
          <div className="nai-container" style={{ textAlign: 'center' }}>
            <div className="nai-hero-badge">
              <span className="nai-hero-badge-dot" />
              347 models live · Updated daily
            </div>

            <h1 className="nai-hero-title">
              Find your perfect{' '}
              <span>AI model</span>
              <br />
              with guided discovery
            </h1>

            <p className="nai-hero-subtitle">
              You don&apos;t need to know anything about AI to get started. Just click the box
              below — we&apos;ll do the rest together. ✨
            </p>

            {/* Chat box */}
            <div className="nai-chatbox-wrap">
              <div className="nai-chatbox-input-row">
                <input
                  className="nai-chatbox-input"
                  placeholder="Click here and type anything — or just say hi! 🎙️"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                />
                <button className="nai-chatbox-btn-add" title="Attach">+</button>
                <button className="nai-chatbox-btn-circle" title="Voice">●</button>
              </div>

              <div className="nai-chatbox-toolbar">
                {['🖼️', '🔗', '📧', '👤', '🎬', '💬'].map((icon, i) => (
                  <button key={i} className="nai-chatbox-tool">{icon}</button>
                ))}
                <button className="nai-chatbox-tool-agent">🤖 Agent +</button>
                <button className="nai-chatbox-submit">🔍 Let&apos;s go</button>
              </div>

              <div className="nai-usecase-tabs">
                {USE_CASE_TABS.map((tab, i) => (
                  <button
                    key={i}
                    className={`nai-usecase-tab${activeTab === i ? ' active' : ''}`}
                    onClick={() => setActiveTab(i)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="nai-usecase-suggestions">
                {currentTab.suggestions.map((s, i) => (
                  <button
                    key={i}
                    className="nai-suggestion-item"
                    onClick={() => setInputVal(s.text)}
                  >
                    <span>{s.icon}</span>
                    <span>{s.text}</span>
                    <span className="nai-suggestion-arrow">→</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick action pills */}
            <div className="nai-quick-actions">
              {QUICK_ACTIONS.map((qa, i) => (
                <button key={i} className="nai-quick-pill">
                  {qa.icon} {qa.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ── FEATURED MODELS ── */}
        <section className="nai-section nai-alt">
          <div className="nai-container">
            <div className="nai-section-header">
              <h2 className="nai-section-title">Featured Models</h2>
              <Link href="/marketplace" className="nai-link-arrow">Browse all 525 →</Link>
            </div>
            <div className="nai-models-grid">
              {FEATURED_MODELS.map((model, i) => (
                <div key={i} className="nai-model-card">
                  <div className="nai-model-card-header">
                    <div className="nai-model-icon">{model.icon}</div>
                    <div className="nai-model-info">
                      <div className="nai-model-name">{model.name}</div>
                      <div className="nai-model-lab">{model.lab}</div>
                    </div>
                    {model.badge === 'hot' && (
                      <span className="nai-model-badge nai-badge-hot">Hot</span>
                    )}
                    {model.badge === 'new' && (
                      <span className="nai-model-badge nai-badge-new">New</span>
                    )}
                  </div>
                  <p className="nai-model-desc">{model.desc}</p>
                  <div className="nai-model-tags">
                    {model.tags.map((tag) => (
                      <span key={tag} className="nai-tag">{tag}</span>
                    ))}
                  </div>
                  <div className="nai-model-footer">
                    <span className="nai-model-rating">
                      ★★★★ {model.rating} ({model.reviews})
                    </span>
                    <span className="nai-model-price">{model.price}</span>
                    <Link href="/marketplace" className="nai-model-try">Try →</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── BUILT FOR EVERY BUILDER ── */}
        <section className="nai-section">
          <div className="nai-container">
            <div className="nai-section-header">
              <h2 className="nai-section-title">Built for every builder</h2>
            </div>
            <div className="nai-features-grid">
              {FEATURES.map((f, i) => (
                <div key={i} className="nai-feature-card">
                  <div className="nai-feature-icon">{f.icon}</div>
                  <h3 className="nai-feature-title">{f.title}</h3>
                  <p className="nai-feature-desc">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── BROWSE BY AI LAB ── */}
        <section className="nai-section nai-alt">
          <div className="nai-container">
            <div className="nai-section-header">
              <h2 className="nai-section-title">Browse by AI Lab</h2>
              <Link href="/discover-new" className="nai-link-arrow">See all labs →</Link>
            </div>
            <div className="nai-labs-grid">
              {AI_LABS.map((lab, i) => (
                <div key={i} className="nai-lab-card">
                  <div className="nai-lab-icon">{lab.icon}</div>
                  <div>
                    <div className="nai-lab-name">{lab.name}</div>
                    <div className="nai-lab-count">{lab.models}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FLAGSHIP MODEL COMPARISON ── */}
        <section className="nai-section">
          <div className="nai-container">
            <div className="nai-section-header">
              <h2 className="nai-section-title">Flagship Model Comparison</h2>
              <Link href="/marketplace" className="nai-link-arrow">Compare all →</Link>
            </div>
            <p className="nai-table-desc">
              Side-by-side view of the leading models across all major labs. Input/Output prices per
              1M tokens.
            </p>
            <div className="nai-table-wrap">
              <table className="nai-table">
                <thead>
                  <tr>
                    <th>Model</th>
                    <th>Lab</th>
                    <th>Context</th>
                    <th>Input $/1M</th>
                    <th>Output $/1M</th>
                    <th>Multimodal</th>
                    <th>Speed</th>
                    <th>Best For</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row, i) => (
                    <tr key={i}>
                      <td>
                        <div className="nai-table-model-cell">
                          <span>{row.icon}</span>
                          <span style={{ fontWeight: 600 }}>{row.name}</span>
                        </div>
                      </td>
                      <td>{row.lab}</td>
                      <td>{row.context}</td>
                      <td>{row.input}</td>
                      <td>{row.output}</td>
                      <td>{row.multimodal ? '✅' : '—'}</td>
                      <td>
                        <SpeedBadge speed={row.speed} />
                      </td>
                      <td style={{ color: 'var(--nai-text-muted)', maxWidth: 200 }}>
                        {row.bestFor}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── TRENDING THIS WEEK ── */}
        <section className="nai-section nai-alt">
          <div className="nai-container">
            <div className="nai-section-header">
              <h2 className="nai-section-title">🔥 Trending This Week</h2>
              <Link href="/discover-new" className="nai-link-arrow">View research feed →</Link>
            </div>
            <div className="nai-trending-grid">
              {TRENDING.map((item, i) => (
                <div key={i} className="nai-trending-card">
                  <div className="nai-trending-label">{item.label}</div>
                  <div className="nai-trending-lab">{item.lab}</div>
                  <h3 className="nai-trending-title">{item.title}</h3>
                  <p className="nai-trending-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FIND MODELS BY BUDGET ── */}
        <section className="nai-section">
          <div className="nai-container">
            <div className="nai-section-header">
              <h2 className="nai-section-title">Find Models by Budget</h2>
            </div>
            <div className="nai-budget-grid">
              {BUDGETS.map((b, i) => (
                <div key={i} className="nai-budget-card">
                  <div className="nai-budget-icon">{b.icon}</div>
                  <h3 className="nai-budget-tier">{b.tier}</h3>
                  <p className="nai-budget-desc">{b.desc}</p>
                  <Link href="/marketplace" className="nai-budget-cta">
                    {b.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── QUICK-START BY USE CASE ── */}
        <section className="nai-section nai-alt">
          <div className="nai-container">
            <div className="nai-section-header">
              <h2 className="nai-section-title">Quick-Start by Use Case</h2>
            </div>
            <div className="nai-usecase-grid">
              {USE_CASES.map((uc, i) => (
                <div key={i} className="nai-usecase-card">
                  <div className="nai-usecase-card-icon">{uc.icon}</div>
                  <h3 className="nai-usecase-card-title">{uc.title}</h3>
                  <p className="nai-usecase-card-models">{uc.models}</p>
                  <Link href="/marketplace" className="nai-usecase-card-cta">
                    {uc.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── NEWSLETTER ── */}
        <section className="nai-newsletter">
          <div className="nai-container">
            <p className="nai-newsletter-eyebrow">Stay ahead of the curve</p>
            <h2 className="nai-newsletter-title">
              New models drop every week.
              <br />
              Don&apos;t miss a release.
            </h2>
            <p className="nai-newsletter-subtitle">
              Get a curated weekly digest: new model releases, benchmark comparisons, pricing changes,
              and prompt engineering tips — straight to your inbox.
            </p>
            <div className="nai-newsletter-form">
              <input
                type="email"
                className="nai-newsletter-input"
                placeholder="you@example.com"
              />
              <button className="nai-newsletter-btn">Subscribe free →</button>
            </div>
            <p className="nai-newsletter-note">
              No spam. Unsubscribe any time. Trusted by 82K+ builders.
            </p>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="nai-footer">
          <div className="nai-container">
            <p className="nai-footer-text">
              © 2026 NexusAI · All rights reserved ·{' '}
              <Link href="#" className="nai-footer-link">
                Terms
              </Link>{' '}
              ·{' '}
              <Link href="#" className="nai-footer-link">
                Privacy
              </Link>
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
