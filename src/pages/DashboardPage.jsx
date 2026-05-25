function StatCard({ label, value, detail }) {
  return (
    <article className="surface stat-card">
      <p>{label}</p>
      <strong>{value}</strong>
      <span>{detail}</span>
    </article>
  )
}

export function DashboardPage() {
  const metrics = [
    { label: 'Protected routes', value: '5', detail: 'Permission-gated app surfaces' },
    { label: 'Navigation sections', value: '2', detail: 'Config-driven sidebar groups' },
    { label: 'Bootstrap time', value: '450ms', detail: 'Mock auth session resolution' },
  ]

  return (
    <div className="page-grid">
      <section className="hero surface">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Portfolio-grade admin shell for permission-aware apps.</h1>
          <p className="lead">
            This workspace focuses on the structural pieces recruiters care about:
            route protection, responsive navigation, mock auth, and a clean config
            layer for future product growth.
          </p>
        </div>

        <div className="hero-aside">
          <div className="mini-panel">
            <span>Current focus</span>
            <strong>Route orchestration</strong>
          </div>
          <div className="mini-panel">
            <span>Architecture</span>
            <strong>JavaScript + React</strong>
          </div>
        </div>
      </section>

      <section className="metrics-grid">
        {metrics.map((metric) => (
          <StatCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="surface info-panel">
        <div>
          <p className="eyebrow">Implementation notes</p>
          <h2>Built to stay small, readable, and easy to extend.</h2>
        </div>
        <ul className="bullet-list">
          <li>Routes are defined in a single config file and resolved from `window.location`.</li>
          <li>Navigation is filtered from the same metadata used for routing.</li>
          <li>Auth state is mocked, persisted, and switchable for demos.</li>
        </ul>
      </section>
    </div>
  )
}
