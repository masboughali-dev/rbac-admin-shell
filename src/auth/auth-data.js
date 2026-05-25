export const SESSION_KEY = 'rbac-admin-shell.session'

export const roleDefinitions = {
  analyst: {
    label: 'Analyst',
    description: 'Default mock user with access to core workspace views.',
    permissions: ['dashboard:view', 'users:view', 'audit:view'],
  },
  admin: {
    label: 'Admin',
    description: 'Expanded access for privileged routes and system settings.',
    permissions: [
      'dashboard:view',
      'users:view',
      'roles:manage',
      'audit:view',
      'settings:manage',
    ],
  },
}

export const defaultRole = 'analyst'

export function buildSession(roleKey = defaultRole) {
  const role = roleDefinitions[roleKey] ?? roleDefinitions[defaultRole]

  return {
    user: {
      id: `mock-${roleKey}`,
      name: roleKey === 'admin' ? 'Avery Chen' : 'Jordan Silva',
      email: roleKey === 'admin' ? 'avery@rbac-shell.dev' : 'jordan@rbac-shell.dev',
      roleKey,
      roleLabel: role.label,
      permissions: [...role.permissions],
    },
  }
}

export function readStoredSession() {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY)
    if (!raw) {
      return null
    }

    const parsed = JSON.parse(raw)
    if (!parsed?.user?.roleKey) {
      return null
    }

    return buildSession(parsed.user.roleKey)
  } catch {
    return null
  }
}

export function storeSession(session) {
  try {
    if (!session) {
      window.localStorage.removeItem(SESSION_KEY)
      return
    }

    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  } catch {
    // Intentionally ignore storage failures in the mock auth layer.
  }
}
