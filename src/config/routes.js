import { routeMetadata } from './route-metadata.js'
import { DashboardPage } from '../pages/DashboardPage.jsx'
import { UsersPage } from '../pages/UsersPage.jsx'
import { RolesPage } from '../pages/RolesPage.jsx'
import { AuditPage } from '../pages/AuditPage.jsx'
import { SettingsPage } from '../pages/SettingsPage.jsx'
import { AccessDeniedPage } from '../pages/AccessDeniedPage.jsx'
import { NotFoundPage } from '../pages/NotFoundPage.jsx'
import { WelcomePage } from '../pages/WelcomePage.jsx'

const componentByPath = {
  '/dashboard': DashboardPage,
  '/users': UsersPage,
  '/roles': RolesPage,
  '/audit': AuditPage,
  '/settings': SettingsPage,
  '/welcome': WelcomePage,
  '/access-denied': AccessDeniedPage,
  '/not-found': NotFoundPage,
}

export { navigationSections } from './route-metadata.js'

export const routeDefinitions = routeMetadata.map((route) => ({
  ...route,
  component: componentByPath[route.path],
}))
