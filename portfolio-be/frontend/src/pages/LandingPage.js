import React from 'react';

const skillGroups = [
  {
    title: 'Frontend',
    items: ['React.js', 'JavaScript', 'HTML5/CSS3', 'Responsive Design', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    items: ['Python/FastAPI', 'Node.js', 'Rust/Axum', 'RESTful APIs', 'Postgres', 'GCP'],
  },
  {
    title: 'Tools',
    items: ['Git version control', 'Docker', 'Linux/Unix'],
  },
];

const focusAreas = ['Full-stack delivery', 'AI-enabled products', 'Backend architecture'];

const LandingPage = () => {
  return (
    <div className="page-shell page-shell--centered">
      <div className="page-shell__content landing-content">
        <section className="panel panel--padded section-stack landing-panel">
          <div className="hero-layout landing-hero">
            <div className="landing-intro">
              <div className="landing-brand-row">
                <div className="landing-monogram">MGS</div>
                <div className="landing-meta">
                  <span className="landing-meta-label">Portfolio</span>
                  <span className="landing-meta-text">Engineering, product thinking, and practical AI</span>
                </div>
              </div>

              <div className="eyebrow">Software engineer</div>

              <h1 className="page-title">Max Gaspers Scott</h1>
              <p className="page-subtitle">
                Full-stack engineer building maintainable products, practical AI tools, and scalable systems.
              </p>

              <div className="landing-chip-row">
                {focusAreas.map((area) => (
                  <span key={area} className="landing-chip">{area}</span>
                ))}
              </div>

              <div className="cta-row">
                <a
                  className="button-link"
                  href="https://github.com/max-gaspers-scott"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View GitHub
                </a>
                <a
                  className="button-link button-link--secondary"
                  href="mailto:gaspersscottma@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get in touch
                </a>
              </div>

              <h2 className="section-title">Overview</h2>
              <p className="page-copy landing-copy">
                I am a full-stack developer with expertise in building maintainable and scalable code, and building end-to-end feature in response to user pain points.
              </p>
              <p className="page-copy landing-copy">
                My experience spans across web development, API design, and software architecture. I enjoy creating usefull aplications and implementing innovative solutions.
              </p>

              <div className="status-bar">
                <span>Current focus: Product-minded engineering</span>
                <span>Availability: Open to opportunities</span>
              </div>
            </div>

            <div className="info-card landing-highlight-card">
              <div className="landing-card-label">What I bring</div>
              <h4>Core strengths</h4>
              <p className="landing-highlight-note">
                Thoughtful product execution paired with strong backend and systems fundamentals.
              </p>
              <ul className="bullet-list">
                <li>Full-stack product delivery from concept to deployment</li>
                <li>Backend systems and API design with scalability in mind</li>
                <li>Strong emphasis on maintainability, iteration, and user feedback</li>
              </ul>
            </div>
          </div>

          <div className="info-grid landing-skills-grid">
            {skillGroups.map((group) => (
              <div key={group.title} className="info-card">
                <h4>{group.title}</h4>
                <ul className="bullet-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default LandingPage;
