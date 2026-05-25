import { useEffect, useState } from 'react'
import { routeMetadata } from '../config/route-metadata.js'
import { canAccessRoute } from './permissions.js'

export function normalizePath(pathname = '/') {
  const raw = pathname.split('?')[0].split('#')[0]
  if (!raw || raw === '/') {
    return '/'
  }

  return `/${raw.replace(/^\/+|\/+$/g, '')}`
}

export function findRouteByPath(pathname) {
  const normalized = normalizePath(pathname)
  return routeMetadata.find((route) => route.path === normalized) ?? null
}

export function resolveDefaultPath(user) {
  const accessibleRoute = routeMetadata.find(
    (route) =>
      canAccessRoute(user, route) &&
      route.path !== '/welcome' &&
      route.path !== '/access-denied' &&
      route.path !== '/not-found',
  )

  return accessibleRoute?.path ?? '/access-denied'
}

export function navigateTo(pathname, { replace = false } = {}) {
  const target = normalizePath(pathname)

  if (replace) {
    window.history.replaceState({}, '', target)
  } else {
    window.history.pushState({}, '', target)
  }

  window.dispatchEvent(new Event('rbac:navigate'))
}

export function usePathname() {
  const [pathname, setPathname] = useState(() => normalizePath(window.location.pathname))

  useEffect(() => {
    const handleLocationChange = () => {
      setPathname(normalizePath(window.location.pathname))
    }

    window.addEventListener('popstate', handleLocationChange)
    window.addEventListener('rbac:navigate', handleLocationChange)

    return () => {
      window.removeEventListener('popstate', handleLocationChange)
      window.removeEventListener('rbac:navigate', handleLocationChange)
    }
  }, [])

  return pathname
}
