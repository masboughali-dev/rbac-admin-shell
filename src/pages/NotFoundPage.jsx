import { navigateTo, resolveDefaultPath } from '../utils/routing.js'
import { useAuth } from '../auth/AuthProvider.jsx'

export function NotFoundPage() {
  const { user } = useAuth()

  return (
    <section className="surface status-page">
      <p className="eyebrow">Not found</p>
      <h1>The requested screen does not exist.</h1>
      <p className="lead">This shell keeps the 404 state clean and predictable, even for direct URL visits.</p>

      <div className="status-actions">
        <button type="button" className="action-button" onClick={() => navigateTo(resolveDefaultPath(user), { replace: true })}>
          Return to dashboard
        </button>
      </div>
    </section>
  )
}
