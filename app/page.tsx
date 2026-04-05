import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="ambient-glow"></div>
      <div className="ambient-glow cyan"></div>

      <nav className="navbar">
        <a href="/" className="nav-logo">
          Aura
        </a>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#models">Models</a>
          <a href="#pricing">Pricing</a>
          <a href="#docs">Documentation</a>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="badge">v2.0 Beta Available</div>
          <h1 className="hero-title">Intelligence, Refined.</h1>
          <p className="hero-subtitle">
            Integrate the most powerful, context-aware foundational models into your applications with our low-latency API. Build the next generation of AI products.
          </p>
          <div className="cta-group">
            <a href="#start" className="btn btn-primary">
              Start Building Free
            </a>
            <a href="#docs" className="btn btn-secondary">
              Read the Docs
            </a>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="features-section">
          <h2 className="section-title">Why Build with Aura</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3 className="feature-title">Ultra Low Latency</h3>
              <p className="feature-desc">
                Experience sub-50ms inference times. Our globally distributed architecture ensures your applications respond in real-time, every time.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🧠</div>
              <h3 className="feature-title">Massive Context</h3>
              <p className="feature-desc">
                Process up to 2M tokens context window. Feed entire codebases or libraries of books for unparalleled contextual intelligence.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3 className="feature-title">Enterprise Grade Security</h3>
              <p className="feature-desc">
                Your data is never used for training. End-to-end encryption and SOC2 compliance ensure your intellectual property remains yours.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔌</div>
              <h3 className="feature-title">Drop-in Replacement</h3>
              <p className="feature-desc">
                Our OpenAI-compatible API endpoints mean you can switch to Aura with zero code changes. Just update your base URL and key.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💸</div>
              <h3 className="feature-title">Cost Efficient</h3>
              <p className="feature-desc">
                Priced at a fraction of competitors. Scale your workloads without worrying about exponential infrastructure costs.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3 className="feature-title">Advanced Observability</h3>
              <p className="feature-desc">
                Built-in dashboards. Track token usage, latency percentiles, and error rates down to the individual request level.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
