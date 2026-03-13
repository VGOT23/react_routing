import { Link } from 'react-router-dom';

const values = [
  {
    icon: '🎯',
    title: 'Purpose-Driven',
    desc: 'Every design decision has a reason. Clean code, clear structure, intentional UI choices.',
  },
  {
    icon: '📚',
    title: 'Built to Learn',
    desc: 'This project is a hands-on playground for mastering React Router and modern frontend patterns.',
  },
  {
    icon: '🔁',
    title: 'Iterative Growth',
    desc: 'Start simple, layer complexity. From basic routes to protected paths and lazy loading.',
  },
  {
    icon: '🤝',
    title: 'Open & Extensible',
    desc: 'Designed to be forked, modified, and extended. A solid foundation for any React project.',
  },
];

const team = [
  { initials: 'AK', name: 'Aryan Kumar', role: 'Frontend Dev' },
  { initials: 'SM', name: 'Sara Mehta', role: 'UI Designer' },
  { initials: 'RJ', name: 'Raj Joshi', role: 'React Engineer' },
  { initials: 'NP', name: 'Nidhi Patel', role: 'Fullstack Dev' },
];

export default function About() {
  return (
    <div className="page">
      <div className="about-hero">
        <span className="about-eyebrow">About this project</span>
        <h1 className="about-title">
          Built with care,<br />
          <em>shipped with purpose.</em>
        </h1>
        <p className="about-lead">
          This is a modern React SPA built to demonstrate routing, component structure,
          and clean UI design. It's more than a demo — it's a starting point for real projects.
        </p>
        <div className="about-divider" />
      </div>

      <div className="about-body">
        {/* VALUES */}
        <div className="about-grid">
          {values.map((v) => (
            <div className="about-card" key={v.title}>
              <span className="about-card-icon">{v.icon}</span>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>

        {/* TECH STACK */}
        <div style={{ marginBottom: '3rem' }}>
          <p className="section-label">Tech Stack</p>
          <h2 className="section-title" style={{ fontSize: '1.6rem', marginBottom: '1.25rem' }}>
            What powers this app
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {['React 19', 'React Router v7', 'Vite 6', 'CSS Variables', 'Google Fonts', 'ES Modules'].map((tech) => (
              <span
                key={tech}
                style={{
                  padding: '0.4rem 1rem',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '50px',
                  fontSize: '0.82rem',
                  color: 'var(--text-soft)',
                  fontWeight: 500,
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* TEAM */}
        <div className="team-section">
          <p className="section-label">The Team</p>
          <h2>Meet the builders</h2>
          <div className="team-grid" style={{ marginTop: '1.25rem' }}>
            {team.map((m) => (
              <div className="team-card" key={m.name}>
                <div className="team-avatar">{m.initials}</div>
                <div className="team-info">
                  <h4>{m.name}</h4>
                  <span>{m.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div
          style={{
            marginTop: '3.5rem',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            padding: '2.5rem',
            textAlign: 'center',
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.5rem',
              fontWeight: 700,
              marginBottom: '0.75rem',
            }}
          >
            Ready to explore?
          </h3>
          <p style={{ color: 'var(--text-soft)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
            Head back to the home page and see the full feature set in action.
          </p>
          <Link to="/" className="btn-primary">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}