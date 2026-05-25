const roles = [
  {
    name: 'Analyst',
    description: 'Default access for operational work.',
    permissions: ['dashboard:view', 'users:view', 'audit:view'],
  },
  {
    name: 'Admin',
    description: 'Expanded access for system management.',
    permissions: ['dashboard:view', 'users:view', 'roles:manage', 'audit:view', 'settings:manage'],
  },
]

export function RolesPage() {
  return (
    <div className="page-grid">
      <section className="surface page-header">
        <div>
          <p className="eyebrow">Roles</p>
          <h1>Permission groups and policy mapping</h1>
          <p className="lead">A lightweight structure for describing access boundaries without business complexity.</p>
        </div>
      </section>

      <section className="cards-grid">
        {roles.map((role) => (
          <article key={role.name} className="surface role-card">
            <p className="eyebrow">{role.name}</p>
            <h2>{role.description}</h2>
            <div className="chip-row">
              {role.permissions.map((permission) => (
                <span key={permission} className="chip">
                  {permission}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
