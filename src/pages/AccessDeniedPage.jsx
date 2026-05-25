import { useAuth } from '../auth/AuthProvider.jsx'
import { navigateTo, resolveDefaultPath } from '../utils/routing.js'

export function AccessDeniedPage({ route }) {
  const { user, setRole } = useAuth()

  return (
    <section className="surface status-page">
      <p className="eyebrow">Access denied</p>
      <h1>{route?.label ?? 'This route is protected.'}</h1>
      <p className="lead">
        Your current mock session does not include the permission required for
        this screen.
      </p>

      <div className="status-actions">
        <button type="button" className="action-button" onClick={() => navigateTo(resolveDefaultPath(user), { replace: true })}>
          Go to my default route
        </button>
        <button type="button" onClick={() => setRole('admin')}>
          Switch to admin
        </button>
      </div>
    </section>
  )
}
