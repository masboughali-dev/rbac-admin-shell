import { useAuth } from '../auth/AuthProvider.jsx'
import { navigateTo, resolveDefaultPath } from '../utils/routing.js'

export function WelcomePage() {
  const { restoreSession } = useAuth()

  return (
    <main className="welcome-screen">
      <section className="surface welcome-card">
        <p className="eyebrow">Public mock auth bootstrap</p>
        <h1>rbac-admin-shell</h1>
        <p className="lead">
          A lightweight React admin shell focused on protected routes,
          permission-aware navigation, and a clean portfolio-ready structure.
        </p>

        <div className="welcome-grid">
          <article>
            <strong>What it shows</strong>
            <span>Searchable navigation, route guards, and layout responsiveness.</span>
          </article>
          <article>
            <strong>How it works</strong>
            <span>Mock auth restores a seeded session so the shell can boot instantly.</span>
          </article>
        </div>

        <div className="status-actions">
          <button
            type="button"
            className="action-button"
            onClick={() => {
              const session = restoreSession('analyst')
              navigateTo(resolveDefaultPath(session.user), { replace: true })
            }}
          >
            Load analyst session
          </button>
          <button
            type="button"
            onClick={() => {
              const session = restoreSession('admin')
              navigateTo(resolveDefaultPath(session.user), { replace: true })
            }}
          >
            Load admin session
          </button>
        </div>
      </section>
    </main>
  )
}
