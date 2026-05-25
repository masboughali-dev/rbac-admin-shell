const users = [
  { name: 'Mina Patel', role: 'Support Lead', status: 'Active', access: 'users:view' },
  { name: 'Owen Brooks', role: 'Security Analyst', status: 'Active', access: 'audit:view' },
  { name: 'Rina Flores', role: 'Product Ops', status: 'Pending', access: 'dashboard:view' },
]

export function UsersPage() {
  return (
    <div className="page-grid">
      <section className="surface page-header">
        <div>
          <p className="eyebrow">Users</p>
          <h1>Account access and ownership</h1>
          <p className="lead">A placeholder workspace for people management and provisioning flows.</p>
        </div>
        <button type="button" className="action-button">
          Invite user
        </button>
      </section>

      <section className="surface table-panel">
        <div className="table-head">
          <span>Name</span>
          <span>Role</span>
          <span>Status</span>
          <span>Primary access</span>
        </div>
        {users.map((user) => (
          <div key={user.name} className="table-row">
            <strong>{user.name}</strong>
            <span>{user.role}</span>
            <span>{user.status}</span>
            <span className="muted">{user.access}</span>
          </div>
        ))}
      </section>
    </div>
  )
}
