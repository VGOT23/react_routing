import { Link } from 'react-router-dom';

const features = [
  {
    icon: '⚡',
    title: 'Lightning Fast',
    desc: 'Built with Vite and React for instant hot-module reloading and blazing fast production builds.',
  },
  {
    icon: '🧭',
    title: 'Smart Routing',
    desc: 'React Router v7 handles all navigation seamlessly — no full page reloads, just smooth transitions.',
  },
  {
    icon: '🎨',
    title: 'Modern Design',
    desc: 'Clean, minimal UI with thoughtful typography, spacing, and a refined dark color palette.',
  },
  {
    icon: '📦',
    title: 'Component-Based',
    desc: 'Every piece of UI is a reusable, self-contained React component — easy to maintain and scale.',
  },
  {
    icon: '🔒',
    title: 'Production Ready',
    desc: 'Structured for real-world projects with a clean folder layout and scalable architecture.',
  },
  {
    icon: '🌐',
    title: 'SPA Behavior',
    desc: 'Single Page Application — the browser never reloads, giving users a native app-like experience.',
  },
];

const stats = [
  { number: '6+', label: 'Core Concepts' },
  { number: '3', label: 'Pages & Routes' },
  { number: '100%', label: 'Client-Side' },
  { number: '0', label: 'Page Reloads' },
];

export default function Home() {
  return (
    <div className="page">
      {/* HERO */}
      <section className="home-hero">
        <div className="hero-glow" />

        <div className="hero-badge">
          <span />
          React Router v7 · Vite · Modern UI
        </div>

        <h1 className="hero-title">
          <span className="line1">Navigate the</span>
          <span className="line2">Future of Web</span>
        </h1>

        <p className="hero-sub">
          A clean, modern React application demonstrating client-side routing,
          component architecture, and SPA behavior — built for learning and beyond.
        </p>

        <div className="hero-actions">
          <Link to="/about" className="btn-primary">Explore About →</Link>
          <a
            href="https://reactrouter.com"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            React Router Docs
          </a>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="stats-inner">
          {stats.map((s) => (
            <div key={s.label}>
              <span className="stat-number">{s.number}</span>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section">
        <p className="section-label">What's Inside</p>
        <h2 className="section-title">Everything you need<br />to get started</h2>
        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card animate" key={f.title} style={{ animationDelay: `${i * 0.07}s` }}>
              <span className="feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}