import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { AuthProvider, useAuth } from './auth/AuthProvider.jsx'
import { navigationSections } from './config/route-metadata.js'
import { routeDefinitions } from './config/routes.js'
import { AppShell } from './components/AppShell.jsx'
import { resolveDefaultPath, navigateTo, usePathname } from './utils/routing.js'
import { hasPermission } from './utils/permissions.js'
import { AccessDeniedPage } from './pages/AccessDeniedPage.jsx'
import { NotFoundPage } from './pages/NotFoundPage.jsx'
import { WelcomePage } from './pages/WelcomePage.jsx'

function AppRouter() {
  const pathname = usePathname()
  const { user, status } = useAuth()

  useEffect(() => {
    if (status !== 'ready') {
      return
    }

    if (!user && pathname !== '/welcome') {
      navigateTo('/welcome', { replace: true })
      return
    }

    if (pathname === '/') {
      navigateTo(resolveDefaultPath(user), { replace: true })
    }
  }, [pathname, status, user])

  const route = useMemo(
    () => routeDefinitions.find((definition) => definition.path === pathname) ?? null,
    [pathname],
  )

  if (status !== 'ready') {
    return (
      <main className="boot-screen">
        <div className="boot-card">
          <p className="eyebrow">RBAC Admin Shell</p>
          <h1>Bootstrapping mock session</h1>
          <p>Loading a seeded auth profile and route permissions.</p>
        </div>
      </main>
    )
  }

  if (!user) {
    return <WelcomePage />
  }

  if (!route) {
    return (
      <AppShell navigationSections={navigationSections}>
        <NotFoundPage />
      </AppShell>
    )
  }

  if (route.public) {
    const RouteComponent = route.component

    if (route.path === '/welcome' || !user) {
      return <RouteComponent />
    }

    return (
      <AppShell navigationSections={navigationSections}>
        <RouteComponent />
      </AppShell>
    )
  }

  if (route.permission && !hasPermission(user, route.permission)) {
    return (
      <AppShell navigationSections={navigationSections}>
        <AccessDeniedPage route={route} />
      </AppShell>
    )
  }

  const RouteComponent = route.component

  return (
    <AppShell navigationSections={navigationSections}>
      <RouteComponent />
    </AppShell>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  )
}

export default App
