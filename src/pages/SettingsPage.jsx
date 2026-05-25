const settings = [
  { title: 'Shell theme', value: 'Midnight slate', detail: 'Optimized for a polished portfolio presentation' },
  { title: 'Route fallback', value: 'Default route resolution', detail: 'Starts at the first accessible path' },
  { title: 'Session source', value: 'Local storage', detail: 'Mock auth state persists between refreshes' },
]

export function SettingsPage() {
  return (
    <div className="page-grid">
      <section className="surface page-header">
        <div>
          <p className="eyebrow">Settings</p>
          <h1>Shell preferences and runtime config</h1>
          <p className="lead">This page exists to show a protected route reserved for privileged access.</p>
        </div>
      </section>

      <section className="cards-grid">
        {settings.map((setting) => (
          <article key={setting.title} className="surface setting-card">
            <p className="eyebrow">{setting.title}</p>
            <strong>{setting.value}</strong>
            <span>{setting.detail}</span>
          </article>
        ))}
      </section>
    </div>
  )
}
