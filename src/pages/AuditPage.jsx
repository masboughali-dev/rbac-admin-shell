const events = [
  'Permission check resolved for /dashboard',
  'Navigation config filtered with search query "user"',
  'Mock session restored from localStorage',
  'Access denied state computed for privileged route',
]

export function AuditPage() {
  return (
    <div className="page-grid">
      <section className="surface page-header">
        <div>
          <p className="eyebrow">Audit Log</p>
          <h1>Traceable events and permission checks</h1>
          <p className="lead">A clean placeholder for observability, compliance, or security audit surfaces.</p>
        </div>
      </section>

      <section className="surface timeline-panel">
        {events.map((event, index) => (
          <div key={event} className="timeline-item">
            <span className="timeline-index">{String(index + 1).padStart(2, '0')}</span>
            <p>{event}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
