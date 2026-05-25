import { useMemo, useState } from 'react'
import { useAuth } from '../auth/AuthProvider.jsx'
import { navigationSections } from '../config/route-metadata.js'
import { hasPermission } from '../utils/permissions.js'
import { navigateTo, usePathname } from '../utils/routing.js'

function NavSection({ section, user, pathname, onNavigate }) {
  return (
    <section className="sidebar-section" aria-label={section.title}>
      <p className="sidebar-section-title">{section.title}</p>
      <div className="sidebar-links">
        {section.items.map((item) => {
          const active = pathname === item.path
          const locked = !hasPermission(user, item.permission)

          return (
            <button
              key={item.path}
              type="button"
              className={`nav-item ${active ? 'active' : ''} ${locked ? 'locked' : ''}`}
              onClick={() => onNavigate(item.path)}
              aria-current={active ? 'page' : undefined}
            >
              <span className="nav-item-copy">
                <span className="nav-item-label-row">
                  <span className="nav-item-label">{item.label}</span>
                  {locked ? <span className="nav-badge">Locked</span> : null}
                </span>
                <span className="nav-item-description">{item.description}</span>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export function AppShell({ children, navigationSections: sections = navigationSections }) {
  const pathname = usePathname()
  const { user, setRole, clearSession } = useAuth()
  const [query, setQuery] = useState('')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const filteredSections = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    if (!normalizedQuery) {
      return sections
    }

    return sections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => {
          const haystack = `${item.label} ${item.description}`.toLowerCase()
          return haystack.includes(normalizedQuery)
        }),
      }))
      .filter((section) => section.items.length > 0)
  }, [query, sections])

  const handleNavigate = (path) => {
    navigateTo(path)
    setIsSidebarOpen(false)
  }

  return (
    <div className="shell">
      <aside id="app-sidebar" className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="brand-block">
          <div className="brand-mark">RBAC</div>
          <div>
            <p className="eyebrow">Admin Shell</p>
            <h1>rbac-admin-shell</h1>
          </div>
        </div>

        <div className="sidebar-panel">
          <label className="search-field">
            <span className="sr-only">Search navigation</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search navigation"
            />
          </label>

          <div className="session-card">
            <p className="session-label">Mock session</p>
            <strong>{user?.name}</strong>
            <span>{user?.roleLabel}</span>
            <div className="session-actions">
              <button type="button" onClick={() => setRole('analyst')}>
                Analyst
              </button>
              <button type="button" onClick={() => setRole('admin')}>
                Admin
              </button>
              <button
                type="button"
                className="ghost"
                onClick={() => {
                  clearSession()
                  navigateTo('/welcome', { replace: true })
                }}
              >
                Sign out
              </button>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {filteredSections.length > 0 ? (
            filteredSections.map((section) => (
              <NavSection key={section.title} section={section} user={user} pathname={pathname} onNavigate={handleNavigate} />
            ))
          ) : (
            <div className="sidebar-empty">
              <strong>No matches</strong>
              <span>Try a different route name or reset the search.</span>
            </div>
          )}
        </nav>
      </aside>

      <div className="shell-main">
        <header className="topbar">
          <button
            type="button"
            className="menu-button"
            onClick={() => setIsSidebarOpen((current) => !current)}
            aria-expanded={isSidebarOpen}
            aria-controls="app-sidebar"
          >
            Menu
          </button>

          <div className="topbar-copy">
            <p className="eyebrow">Protected navigation</p>
            <h2>{pathname === '/' ? 'Resolving default route' : pathname}</h2>
          </div>

          <div className="topbar-meta">
            <span className="topbar-chip">{user?.roleLabel}</span>
          </div>
        </header>

        <main className="content-panel">{children}</main>
      </div>

      <button
        type="button"
        className={`backdrop ${isSidebarOpen ? 'visible' : ''}`}
        onClick={() => setIsSidebarOpen(false)}
        aria-label="Close navigation"
      />
    </div>
  )
}
