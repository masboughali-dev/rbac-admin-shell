export const navigationSections = [
  {
    title: 'Workspace',
    items: [
      {
        path: '/dashboard',
        label: 'Dashboard',
        description: 'Executive snapshot and live activity',
        permission: 'dashboard:view',
      },
      {
        path: '/users',
        label: 'Users',
        description: 'People, access, and ownership',
        permission: 'users:view',
      },
      {
        path: '/audit',
        label: 'Audit Log',
        description: 'Traceable system events',
        permission: 'audit:view',
      },
    ],
  },
  {
    title: 'Administration',
    items: [
      {
        path: '/roles',
        label: 'Roles',
        description: 'Permission groups and policies',
        permission: 'roles:manage',
      },
      {
        path: '/settings',
        label: 'Settings',
        description: 'Environment and shell preferences',
        permission: 'settings:manage',
      },
    ],
  },
]

export const routeMetadata = [
  {
    path: '/dashboard',
    label: 'Dashboard',
    permission: 'dashboard:view',
    description: 'Workspace overview',
  },
  {
    path: '/users',
    label: 'Users',
    permission: 'users:view',
    description: 'People and account access',
  },
  {
    path: '/roles',
    label: 'Roles',
    permission: 'roles:manage',
    description: 'Role design and policy mapping',
  },
  {
    path: '/audit',
    label: 'Audit Log',
    permission: 'audit:view',
    description: 'Events and traceability',
  },
  {
    path: '/settings',
    label: 'Settings',
    permission: 'settings:manage',
    description: 'Shell configuration',
  },
  {
    path: '/welcome',
    label: 'Welcome',
    public: true,
    description: 'Public mock auth landing page',
  },
  {
    path: '/access-denied',
    label: 'Access denied',
    public: true,
    description: 'Permission failure state',
  },
  {
    path: '/not-found',
    label: 'Not found',
    public: true,
    description: '404 state',
  },
]
